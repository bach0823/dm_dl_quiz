import {
  ALL_STAGE_BUNDLES,
  STAGE_WALKTHROUGHS_WITH_GROUP,
  generateParameterizedRoundMcqs,
  type CellWalkthrough,
  type CodePracticeQuestion,
  type DifficultyLevel,
  type FillBlankQuestion,
  type FlashcardItem,
  type McqQuestion,
  type ReorderQuestion,
  type StageDataBundle,
  type TopicCategory,
} from '../data/curriculum';

import type { RoadmapScope } from './storage';

export type LessonStep =
  | { kind: 'flashcard'; key: string; card: FlashcardItem }
  | { kind: 'walkthrough'; key: string; walkthrough: CellWalkthrough }
  | { kind: 'mcq'; key: string; question: McqQuestion }
  | { kind: 'fill_blank'; key: string; question: FillBlankQuestion }
  | { kind: 'reorder'; key: string; question: ReorderQuestion }
  | { kind: 'code_practice'; key: string; question: CodePracticeQuestion };

export interface RoadmapLesson {
  id: string;
  stageId: string;
  stageOrder: number;
  lessonOrder: number;
  code: string;
  title: string;
  subtitle: string;
  topic: TopicCategory;
  difficulty: DifficultyLevel;
  isModuleQuiz?: boolean;
  steps: LessonStep[];
}

export interface RoadmapStage {
  id: string;
  order: number;
  topic: TopicCategory;
  title: string;
  description: string;
  outcome: string;
  lessons: RoadmapLesson[];
}

/**
 * Xen kẽ từng thẻ lý thuyết với tối đa 3 câu thực hành ngay bên dưới (1 thẻ → 1–3 câu).
 * Bảo toàn thứ tự mở khóa trong cùng một bài: mỗi câu chỉ xuất hiện sau khi các thẻ prerequisite của nó đã xuất hiện.
 */
function getQuestionAssessedIds(q: {
  assesses?: string[];
  prerequisites?: string[];
}): string[] {
  return q.assesses && q.assesses.length > 0 ? q.assesses : (q.prerequisites ?? []);
}

function buildInterleavedSteps(
  cards: FlashcardItem[],
  walkthroughs: CellWalkthrough[],
  mcqs: McqQuestion[],
  fillBlanks: FillBlankQuestion[],
  reorders: ReorderQuestion[] = [],
  codePractices: CodePracticeQuestion[] = []
): LessonStep[] {
  const quizQueue: LessonStep[] = [];
  const maxQ = Math.max(mcqs.length, fillBlanks.length, reorders.length);
  for (let i = 0; i < maxQ; i++) {
    if (i < mcqs.length) {
      quizQueue.push({ kind: 'mcq', key: `mcq:${mcqs[i].id}`, question: mcqs[i] });
    }
    if (i < fillBlanks.length) {
      quizQueue.push({ kind: 'fill_blank', key: `fb:${fillBlanks[i].id}`, question: fillBlanks[i] });
    }
    if (i < reorders.length) {
      quizQueue.push({ kind: 'reorder', key: `ro:${reorders[i].id}`, question: reorders[i] });
    }
  }

  const cardIdSet = new Set(cards.map((c) => c.id));
  const shownCardIds = new Set<string>();
  const usedQuizKeys = new Set<string>();
  const steps: LessonStep[] = [];

  const isUnlocked = (q: LessonStep): boolean => {
    if (q.kind !== 'mcq' && q.kind !== 'fill_blank' && q.kind !== 'reorder') return true;
    const prereqs = q.question.prerequisites ?? [];
    for (const p of prereqs) {
      if (cardIdSet.has(p) && !shownCardIds.has(p)) {
        return false;
      }
    }
    return true;
  };

  for (const card of cards) {
    steps.push({ kind: 'flashcard', key: `fc:${card.id}`, card });
    shownCardIds.add(card.id);

    const matching: LessonStep[] = [];
    for (const q of quizQueue) {
      if (
        !usedQuizKeys.has(q.key) &&
        (q.kind === 'mcq' || q.kind === 'fill_blank' || q.kind === 'reorder') &&
        getQuestionAssessedIds(q.question).includes(card.id) &&
        isUnlocked(q)
      ) {
        matching.push(q);
      }
    }
    const kindOrder: Record<string, number> = { fill_blank: 0, mcq: 1, reorder: 2 };
    matching.sort((a, b) => (kindOrder[a.kind] ?? 9) - (kindOrder[b.kind] ?? 9));

    if (matching.length > 0) {
      for (const picked of matching.slice(0, 3)) {
        usedQuizKeys.add(picked.key);
        steps.push(picked);
      }
    } else {
      const fallbackIdx = quizQueue.findIndex((q) => !usedQuizKeys.has(q.key) && isUnlocked(q));
      if (fallbackIdx >= 0) {
        const picked = quizQueue[fallbackIdx];
        usedQuizKeys.add(picked.key);
        steps.push(picked);
      }
    }
  }

  for (const wt of walkthroughs) {
    steps.push({ kind: 'walkthrough', key: `wt:${wt.id}`, walkthrough: wt });
  }

  for (const q of quizQueue) {
    if (!usedQuizKeys.has(q.key)) {
      steps.push(q);
    }
  }
  for (const cp of codePractices) {
    steps.push({ kind: 'code_practice', key: `cp:${cp.id}`, question: cp });
  }

  return steps;
}

function resolveQuestionLessonGroup(
  prerequisites: string[] | undefined,
  cardGroupById: Map<string, string>,
  groupOrderMap: Map<string, number>,
  fallbackGroup: string
): string {
  if (!prerequisites || prerequisites.length === 0) return fallbackGroup;
  let bestGroup = '';
  let bestOrder = -1;
  for (const p of prerequisites) {
    const grp = cardGroupById.get(p);
    if (!grp) continue;
    const order = groupOrderMap.get(grp) ?? -1;
    if (order >= bestOrder) {
      bestOrder = order;
      bestGroup = grp;
    }
  }
  return bestGroup || fallbackGroup;
}

function filterCardsByScope(cards: FlashcardItem[], scope: RoadmapScope): FlashcardItem[] {
  if (scope === 'all') return cards;
  return cards.filter((c) => c.notebookId === scope || c.notebookId === 'shared');
}

function collectNativeOrGeneralCardIds(
  questions: Array<{ notebookId: string; prerequisites?: string[] }>,
  keptCardIds: Set<string>,
  scope: RoadmapScope
): Set<string> {
  const result = new Set<string>();
  if (scope === 'all') return result;
  const otherNb = scope === 'income_prediction' ? 'urbansound8k' : 'income_prediction';
  for (const q of questions) {
    if (
      q.notebookId !== otherNb &&
      q.prerequisites &&
      q.prerequisites.length > 0 &&
      q.prerequisites.every((p) => keptCardIds.has(p))
    ) {
      for (const p of q.prerequisites) {
        result.add(p);
      }
    }
  }
  return result;
}

function filterQuestionsByScope<
  T extends { notebookId: string; prerequisites?: string[] }
>(
  questions: T[],
  keptCardIds: Set<string>,
  scope: RoadmapScope,
  nativeOrGeneralCardIds: Set<string>
): T[] {
  const valid = questions.filter(
    (q) =>
      q.prerequisites &&
      q.prerequisites.length > 0 &&
      q.prerequisites.every((p) => keptCardIds.has(p))
  );
  if (scope === 'all') return valid;

  const otherNb = scope === 'income_prediction' ? 'urbansound8k' : 'income_prediction';
  return valid.filter((q) => {
    if (q.notebookId !== otherNb) return true;
    return (q.prerequisites ?? []).some((p) => !nativeOrGeneralCardIds.has(p));
  });
}

function buildStageFromBundle(
  bundle: StageDataBundle,
  roundByLesson: Record<string, number>,
  scope: RoadmapScope,
  keptCardIds: Set<string>
): RoadmapStage | null {
  const activeCards = filterCardsByScope(bundle.cards, scope);
  if (activeCards.length === 0) return null;

  const cardGroupById = new Map<string, string>();
  const groupOrderMap = new Map<string, number>();

  bundle.lessons.forEach((def, idx) => {
    groupOrderMap.set(def.groupCode, idx);
  });

  for (const card of activeCards) {
    if (card.lessonGroup) {
      cardGroupById.set(card.id, card.lessonGroup);
    }
  }

  const fallbackGroup = bundle.lessons[bundle.lessons.length - 1]?.groupCode ?? `${bundle.stageOrder}.1`;

  const mcqsByGroup = new Map<string, McqQuestion[]>();
  const fillBlanksByGroup = new Map<string, FillBlankQuestion[]>();
  const reordersByGroup = new Map<string, ReorderQuestion[]>();
  const codePracticesByGroup = new Map<string, CodePracticeQuestion[]>();
  const cardsByGroup = new Map<string, FlashcardItem[]>();

  for (const def of bundle.lessons) {
    mcqsByGroup.set(def.groupCode, []);
    fillBlanksByGroup.set(def.groupCode, []);
    reordersByGroup.set(def.groupCode, []);
    codePracticesByGroup.set(def.groupCode, []);
    cardsByGroup.set(def.groupCode, []);
  }

  for (const card of activeCards) {
    const grp = card.lessonGroup && cardsByGroup.has(card.lessonGroup) ? card.lessonGroup : fallbackGroup;
    cardsByGroup.get(grp)?.push(card);
  }

  const nativeOrGeneralCardIds = collectNativeOrGeneralCardIds(
    [...bundle.mcqs, ...bundle.fillBlanks, ...bundle.reorders, ...(bundle.codePractices ?? [])],
    keptCardIds,
    scope
  );
  const scopedMcqs = filterQuestionsByScope(bundle.mcqs, keptCardIds, scope, nativeOrGeneralCardIds);
  const scopedFillBlanks = filterQuestionsByScope(bundle.fillBlanks, keptCardIds, scope, nativeOrGeneralCardIds);
  const scopedReorders = filterQuestionsByScope(bundle.reorders, keptCardIds, scope, nativeOrGeneralCardIds);
  const scopedCodePractices = filterQuestionsByScope(bundle.codePractices ?? [], keptCardIds, scope, nativeOrGeneralCardIds);

  for (const q of scopedMcqs) {
    const grp = resolveQuestionLessonGroup(getQuestionAssessedIds(q), cardGroupById, groupOrderMap, fallbackGroup);
    mcqsByGroup.get(grp)?.push(q);
  }

  for (const q of scopedFillBlanks) {
    const grp = resolveQuestionLessonGroup(getQuestionAssessedIds(q), cardGroupById, groupOrderMap, fallbackGroup);
    fillBlanksByGroup.get(grp)?.push(q);
  }

  for (const q of scopedReorders) {
    const grp = resolveQuestionLessonGroup(getQuestionAssessedIds(q), cardGroupById, groupOrderMap, fallbackGroup);
    reordersByGroup.get(grp)?.push(q);
  }

  for (const q of scopedCodePractices) {
    const grp = resolveQuestionLessonGroup(getQuestionAssessedIds(q), cardGroupById, groupOrderMap, fallbackGroup);
    codePracticesByGroup.get(grp)?.push(q);
  }

  const activeDefs = bundle.lessons.filter(
    (def) => (cardsByGroup.get(def.groupCode)?.length ?? 0) > 0
  );

  const lessons: RoadmapLesson[] = activeDefs.map((def, idx) => {
    const lessonId = `${bundle.id}_${def.groupCode.replace('.', '_')}`;
    const roundIdx = roundByLesson[lessonId] ?? 0;

    const lessonCards = cardsByGroup.get(def.groupCode) ?? [];
    const lessonStaticMcqs = mcqsByGroup.get(def.groupCode) ?? [];
    const rawParamMcqs = generateParameterizedRoundMcqs(roundIdx).filter((q) => {
      if (q.topic !== bundle.topic) return false;
      const grp = resolveQuestionLessonGroup(getQuestionAssessedIds(q), cardGroupById, groupOrderMap, fallbackGroup);
      return grp === def.groupCode;
    });
    const lessonParamMcqs = filterQuestionsByScope(
      rawParamMcqs,
      keptCardIds,
      scope,
      nativeOrGeneralCardIds
    );
    const lessonFillBlanks = fillBlanksByGroup.get(def.groupCode) ?? [];
    const lessonReorders = reordersByGroup.get(def.groupCode) ?? [];
    const lessonCodePractices = codePracticesByGroup.get(def.groupCode) ?? [];
    const lessonWalkthroughs = STAGE_WALKTHROUGHS_WITH_GROUP.filter(
      (entry) =>
        entry.stageOrder === bundle.stageOrder &&
        entry.lessonGroup === def.groupCode &&
        (scope === 'all' || entry.walkthrough.notebookId === scope)
    ).map((entry) => entry.walkthrough);

    return {
      id: lessonId,
      stageId: bundle.id,
      stageOrder: bundle.stageOrder,
      lessonOrder: idx + 1,
      code: def.groupCode,
      title: def.title,
      subtitle: def.subtitle,
      topic: bundle.topic,
      difficulty: def.difficulty,
      steps: buildInterleavedSteps(
        lessonCards,
        lessonWalkthroughs,
        [...lessonStaticMcqs, ...lessonParamMcqs],
        lessonFillBlanks,
        lessonReorders,
        lessonCodePractices
      ),
    };
  });

  return {
    id: bundle.id,
    order: bundle.stageOrder,
    topic: bundle.topic,
    title: bundle.title,
    description: bundle.description,
    outcome: bundle.outcome,
    lessons,
  };
}

export function buildRoadmapStages(
  roundByLesson: Record<string, number> = {},
  scope: RoadmapScope = 'all'
): RoadmapStage[] {
  const globalKeptCardIds = new Set<string>();
  for (const bundle of ALL_STAGE_BUNDLES) {
    for (const c of filterCardsByScope(bundle.cards, scope)) {
      globalKeptCardIds.add(c.id);
    }
  }
  const baseStages = ALL_STAGE_BUNDLES.map((bundle) =>
    buildStageFromBundle(bundle, roundByLesson, scope, globalKeptCardIds)
  ).filter((s): s is RoadmapStage => s !== null);
  return attachModuleQuizAndSpiralReview(baseStages, roundByLesson);
}

function isQuizStep(step: LessonStep): step is Extract<LessonStep, { kind: 'mcq' | 'fill_blank' | 'reorder' }> {
  return step.kind === 'mcq' || step.kind === 'fill_blank' || step.kind === 'reorder';
}

function cloneQuizStepWithScope(step: LessonStep, scopePrefix: string): LessonStep {
  if (!isQuizStep(step)) return step;
  return {
    ...step,
    key: `${scopePrefix}:${step.key}`,
    question: {
      ...step.question,
      id: `${scopePrefix}:${step.question.id}`,
    },
  } as LessonStep;
}

function quizStepPriority(step: Extract<LessonStep, { kind: 'mcq' | 'fill_blank' | 'reorder' }>): number {
  if (step.kind === 'reorder') return 0;
  if (step.kind === 'fill_blank' && step.question.blanks && step.question.blanks.length > 0) return 1;
  if (step.kind === 'mcq' && step.question.correctIndices && step.question.correctIndices.length > 0) return 2;
  if (
    step.question.questionType === 'spot_bug' ||
    step.question.questionType === 'trace' ||
    step.question.questionType === 'confusable'
  ) {
    return 3;
  }
  if (step.kind === 'fill_blank') return 4;
  return 5;
}

function attachModuleQuizAndSpiralReview(
  stages: RoadmapStage[],
  roundByLesson: Record<string, number> = {}
): RoadmapStage[] {
  const priorQuizPools: { stageOrder: number; steps: LessonStep[] }[] = [];

  return stages.map((stage, stageIdx) => {
    const quizRound = roundByLesson[`${stage.id}_quiz`] ?? 0;

    const lessonBuckets = stage.lessons
      .map((lesson) => {
        const items = lesson.steps.filter(isQuizStep);
        const sorted = [...items].sort((a, b) => quizStepPriority(a) - quizStepPriority(b));
        if (sorted.length > 1 && quizRound > 0) {
          const shift = (quizRound * 2) % sorted.length;
          return [...sorted.slice(shift), ...sorted.slice(0, shift)];
        }
        return sorted;
      })
      .filter((bucket) => bucket.length > 0);

    const stageQuizSteps = lessonBuckets.flat();
    const stageTarget = Math.min(
      stageQuizSteps.length,
      Math.max(6, Math.min(11, Math.ceil(stageQuizSteps.length * 0.3)))
    );

    const pickedStageSteps: LessonStep[] = [];
    const seen = new Set<string>();
    const bucketOffsets = lessonBuckets.map(() => 0);

    let madeProgress = true;
    while (pickedStageSteps.length < stageTarget && madeProgress) {
      madeProgress = false;
      for (let b = 0; b < lessonBuckets.length; b++) {
        if (pickedStageSteps.length >= stageTarget) break;
        const bucket = lessonBuckets[b];
        while (bucketOffsets[b] < bucket.length) {
          const candidate = bucket[bucketOffsets[b]];
          bucketOffsets[b] += 1;
          if (!seen.has(candidate.key)) {
            seen.add(candidate.key);
            pickedStageSteps.push(cloneQuizStepWithScope(candidate, `mq:${stage.id}`));
            madeProgress = true;
            break;
          }
        }
      }
    }

    const spiralSteps: LessonStep[] = [];
    let updatedLessons = stage.lessons;
    if (stageIdx > 0 && priorQuizPools.length > 0) {
      const moduleSpiralTarget = stageIdx <= 2 ? 2 : Math.min(3, priorQuizPools.length);
      const totalSpiralNeeded = moduleSpiralTarget + 1;
      const priorOffsets = priorQuizPools.map((pool, pIdx) =>
        pool.steps.length > 0 ? (stageIdx * 3 + quizRound * 2 + pIdx) % pool.steps.length : 0
      );

      let spiralRoundProgress = true;
      while (spiralSteps.length < totalSpiralNeeded && spiralRoundProgress) {
        spiralRoundProgress = false;
        for (let pIdx = 0; pIdx < priorQuizPools.length; pIdx++) {
          if (spiralSteps.length >= totalSpiralNeeded) break;
          const pool = priorQuizPools[pIdx].steps;
          if (pool.length === 0) continue;
          for (let tries = 0; tries < pool.length; tries++) {
            const idx = (priorOffsets[pIdx] + tries) % pool.length;
            const candidate = pool[idx];
            if (!seen.has(candidate.key)) {
              seen.add(candidate.key);
              spiralSteps.push(candidate);
              priorOffsets[pIdx] = (idx + 1) % pool.length;
              spiralRoundProgress = true;
              break;
            }
          }
        }
      }

      if (spiralSteps.length > 0 && updatedLessons.length > 0) {
        const inlineCandidate = spiralSteps.shift()!;
        const lastIdx = updatedLessons.length - 1;
        updatedLessons = updatedLessons.map((lesson, idx) =>
          idx === lastIdx
            ? {
                ...lesson,
                steps: [
                  ...lesson.steps,
                  cloneQuizStepWithScope(inlineCandidate, `inline-spiral:${stage.id}`),
                ],
              }
            : lesson
        );
      }
    }

    priorQuizPools.push({ stageOrder: stage.order, steps: stageQuizSteps });

    const scopedSpiralSteps = spiralSteps.map((s) =>
      cloneQuizStepWithScope(s, `spiral:${stage.id}`)
    );
    const moduleQuizSteps = [...pickedStageSteps, ...scopedSpiralSteps];
    if (moduleQuizSteps.length === 0) return stage;

    const lastOrder =
      updatedLessons[updatedLessons.length - 1]?.lessonOrder ?? updatedLessons.length;
    const quizLesson: RoadmapLesson = {
      id: `${stage.id}_quiz`,
      stageId: stage.id,
      stageOrder: stage.order,
      lessonOrder: lastOrder + 1,
      code: `${stage.order}.${lastOrder + 1}`,
      title: `Tổng kết Chặng ${stage.order}: Kiểm tra toàn chặng`,
      subtitle:
        scopedSpiralSteps.length > 0
          ? `${pickedStageSteps.length} câu phủ đều ${stage.lessons.length} bài Chặng ${stage.order} + ${scopedSpiralSteps.length} câu ôn liên chặng từ kiến thức trước.`
          : `${pickedStageSteps.length} câu tổng hợp phủ đều toàn bộ ${stage.lessons.length} bài của Chặng ${stage.order}.`,
      topic: stage.topic,
      difficulty: 'intermediate',
      isModuleQuiz: true,
      steps: moduleQuizSteps,
    };

    return {
      ...stage,
      lessons: [...updatedLessons, quizLesson],
    };
  });
}

export function findNextRecommendedLesson(
  stages: RoadmapStage[],
  completedLessonIds: string[]
): RoadmapLesson | null {
  const completedSet = new Set(completedLessonIds);
  for (const stage of stages) {
    for (const lesson of stage.lessons) {
      if (!completedSet.has(lesson.id)) {
        return lesson;
      }
    }
  }
  return stages[0]?.lessons[0] ?? null;
}

export function findLessonById(stages: RoadmapStage[], lessonId: string | null): RoadmapLesson | null {
  if (!lessonId) return null;
  for (const stage of stages) {
    for (const lesson of stage.lessons) {
      if (lesson.id === lessonId) return lesson;
    }
  }
  return null;
}
