import { renderCardText } from './CardText';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  GripVertical,
  HelpCircle,
  Moon,
  Play,
  RefreshCw,
  RotateCcw,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import type { CellWalkthrough, FlashcardItem, ReorderQuestion } from '../data/curriculum';
import {
  ANNOTATED_NOTEBOOKS,
  type AnnotatedCell,
} from '../data/annotatedNotebooks';
import { groupLinesIntoBlocks } from '../data/annotatedBlocks';
import { EXTRACTED_NOTEBOOKS } from '../data/extractedNotebooks';
import { runCodePracticeTests, type CodePracticeRunSummary } from '../lib/pythonMiniRunner';
import {
  ALL_WALKTHROUGHS,
  DIFFICULTY_META,
  NOTEBOOK_META,
  QUESTION_TYPE_META,
  TIER_META,
  TOPIC_META,
  shuffleDeterministic,
} from '../lib/curriculumHelper';
import {
  renderInlinePrompt,
  renderPythonTokens,
  renderStructuredCardText,
} from '../lib/pythonHighlight';
import { DataMechanismBox } from './DataMechanismBox';
import { parseRealWorldLink } from '../lib/realWorldLinkHelper';
import type { LessonStep, RoadmapLesson } from '../lib/roadmap';
import {
  type FlashcardMasteryStatus,
  MASTERY_META,
  type RoadmapScope,
  normalizeMasteryStatus,
} from '../lib/storage';
import { CodeBlock } from './CodeBlock';
import { ConceptVisual } from './ConceptVisual';
import { PrerequisitePills } from './PrerequisiteDrawer';
import { AnnotatedLineDetails, WalkthroughLineDetails } from './WalkthroughLineDetails';

function getAcceptedReorderOrders(question: ReorderQuestion): string[][] {
  return [question.correctLines, ...(question.acceptedLineOrders ?? [])];
}

function isReorderSequenceCorrect(lines: string[], question: ReorderQuestion): boolean {
  return getAcceptedReorderOrders(question).some(
    (order) => lines.length === order.length && lines.every((line, idx) => line === order[idx])
  );
}

interface LessonPlayerProps {
  lesson: RoadmapLesson;
  nextLesson: RoadmapLesson | null;
  roadmapScope?: RoadmapScope;
  completedLessonIds?: string[];
  initialStepIndex: number;
  mcqAnswers: Record<string, number>;
  fillAnswers: Record<string, { value: string; isCorrect: boolean }>;
  flashcardMastery: Record<string, FlashcardMasteryStatus>;
  onSaveStepIndex: (lessonId: string, stepIndex: number, stepKey?: string) => void;
  onAnswerMcq: (questionId: string, optionIdx: number) => void;
  onAnswerFill: (questionId: string, value: string, isCorrect: boolean) => void;
  onSetFlashcardMastery: (cardId: string, status: FlashcardMasteryStatus) => void;
  onMarkWalkthroughVisited: (walkthroughId: string) => void;
  onCompleteLesson: (lessonId: string) => void;
  onReplayWithNewNumbers: (lessonId: string) => void;
  onClearMissedAnswers: (mcqIds: string[], fillIds: string[]) => void;
  onGoToLesson: (lessonId: string) => void;
  onExit: () => void;
  onOpenPrerequisite: (card: FlashcardItem) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const STEP_BADGE: Record<LessonStep['kind'], string> = {
  flashcard: 'Từ khóa cốt lõi',
  walkthrough: 'Đọc hiểu Cell',
  mcq: 'Trắc nghiệm',
  fill_blank: 'Điền khuyết cú pháp',
  reorder: 'Sắp xếp thứ tự code',
  code_practice: 'Tự viết code',
};

function normalizeToken(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

function findRawNotebookCell(notebookId: string, cellIndex?: number) {
  if (cellIndex === undefined) return null;
  const nb = EXTRACTED_NOTEBOOKS.find((n) => n.id === notebookId);
  if (!nb) return null;
  return nb.cells.find((c) => c.cellIndex === cellIndex) ?? null;
}

function findMatchingWalkthrough(notebookId: string, cellIndex?: number): CellWalkthrough | null {
  if (cellIndex === undefined) return null;
  return (
    ALL_WALKTHROUGHS.find((w) => w.notebookId === notebookId && w.cellIndex === cellIndex) ?? null
  );
}

function findMatchingAnnotatedCell(
  notebookId: string,
  cellIndex?: number
): { nbId: 'urbansound8k_cnn' | 'income_prediction'; cell: AnnotatedCell } | null {
  if (cellIndex === undefined) return null;
  const nbId: 'urbansound8k_cnn' | 'income_prediction' | null =
    notebookId === 'urbansound8k'
      ? 'urbansound8k_cnn'
      : notebookId === 'income_prediction'
      ? 'income_prediction'
      : null;
  if (!nbId) return null;
  // Question cellIndex is 0-based; annotatedNotebooks.json cell number is 1-based.
  const targetCell = cellIndex + 1;
  const found = ANNOTATED_NOTEBOOKS[nbId].data.cells.find((c) => c.cell === targetCell);
  return found ? { nbId, cell: found } : null;
}

function RawCellToggle({
  rawCell,
  open,
  onToggle,
}: {
  rawCell: ReturnType<typeof findRawNotebookCell>;
  open: boolean;
  onToggle: () => void;
}) {
  if (!rawCell) return null;
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
      >
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        <span>
          {open
            ? `Ẩn Cell #${rawCell.cellIndex} gốc`
            : `Xem toàn bộ Cell #${rawCell.cellIndex} gốc (${rawCell.section})`}
        </span>
      </button>
      {open && (
        <div className="mt-2">
          <CodeBlock code={rawCell.source} showLineNumbers compact />
        </div>
      )}
    </div>
  );
}

export function LessonPlayer({
  lesson,
  nextLesson,
  roadmapScope = 'all',
  completedLessonIds = [],
  initialStepIndex,
  mcqAnswers,
  fillAnswers,
  flashcardMastery,
  onSaveStepIndex,
  onAnswerMcq,
  onAnswerFill,
  onSetFlashcardMastery,
  onMarkWalkthroughVisited,
  onCompleteLesson,
  onReplayWithNewNumbers,
  onClearMissedAnswers,
  onGoToLesson,
  onExit,
  onOpenPrerequisite,
  theme,
  onToggleTheme,
}: LessonPlayerProps) {
  const [reviewSteps, setReviewSteps] = useState<LessonStep[] | null>(null);
  const activeSteps = reviewSteps ?? lesson.steps;

  const [stepIdx, setStepIdx] = useState<number>(() =>
    Math.min(Math.max(0, initialStepIndex), Math.max(0, lesson.steps.length - 1))
  );
  const [finished, setFinished] = useState(false);

  // Per-step local interaction states
  const [pendingOption, setPendingOption] = useState<number | null>(null);
  const [pendingMultiOptions, setPendingMultiOptions] = useState<number[]>([]);
  const [fillDraft, setFillDraft] = useState('');
  const [multiDrafts, setMultiDrafts] = useState<string[]>([]);
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [localMultiStatuses, setLocalMultiStatuses] = useState<('idle' | 'correct' | 'wrong')[]>([]);
  const [reorderLines, setReorderLines] = useState<string[]>([]);
  const [reorderDrag, setReorderDrag] = useState<{
    originIdx: number;
    targetIdx: number;
    deltaY: number;
    dragSlotHeight: number;
  } | null>(null);
  const dragSnapshotRef = useRef<{
    originIdx: number;
    targetIdx: number;
    startY: number;
    minDelta: number;
    maxDelta: number;
    originCenterY: number;
    dragSlotHeight: number;
    midpoints: number[];
  } | null>(null);
  const reorderContainerRef = useRef<HTMLDivElement | null>(null);
  const reorderRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [localReorderChecked, setLocalReorderChecked] = useState<{
    lines: string[];
    isCorrect: boolean;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showRawCell, setShowRawCell] = useState(false);
  const [revealExampleOutput, setRevealExampleOutput] = useState(false);
  const [hasRevealedOutputOnce, setHasRevealedOutputOnce] = useState(false);
  const [shortcutWalkthrough, setShortcutWalkthrough] = useState<CellWalkthrough | null>(null);
  const [shortcutAnnotated, setShortcutAnnotated] = useState<{
    nbId: 'urbansound8k_cnn' | 'income_prediction';
    cell: AnnotatedCell;
  } | null>(null);
  const [localFillChecked, setLocalFillChecked] = useState<{
    value: string;
    isCorrect: boolean;
  } | null>(null);
  const [localMcqChecked, setLocalMcqChecked] = useState<number | null>(null);
  const [localMultiMcqChecked, setLocalMultiMcqChecked] = useState<number[] | null>(null);
  const [codeDraft, setCodeDraft] = useState('');
  const [codeRunResult, setCodeRunResult] = useState<CodePracticeRunSummary | null>(null);
  const [showCodeSolution, setShowCodeSolution] = useState(false);

  useEffect(() => {
    setReviewSteps(null);
    const safeStart = Math.min(Math.max(0, initialStepIndex), Math.max(0, lesson.steps.length - 1));
    setStepIdx(safeStart);
    setFinished(false);
  }, [lesson.id, lesson.steps.length]);

  const currentStep = activeSteps[stepIdx] ?? null;
  const optionShuffleSeedRef = useRef(Math.random().toString(36).slice(2));
  const displayedMcqOptionIndices = useMemo(
    () =>
      currentStep?.kind === 'mcq'
        ? shuffleDeterministic(
            currentStep.question.options.map((_, index) => index),
            `${currentStep.question.id}:${optionShuffleSeedRef.current}`
          )
        : [],
    [currentStep?.key]
  );

  useEffect(() => {
    setPendingOption(null);
    setPendingMultiOptions([]);
    setShowHint(false);
    setShowRawCell(false);
    setRevealExampleOutput(false);
    setHasRevealedOutputOnce(false);
    setShortcutWalkthrough(null);
    setShortcutAnnotated(null);
    setActiveBlankIdx(0);
    if (currentStep?.kind === 'mcq') {
      const saved = mcqAnswers[currentStep.question.id];
      setLocalMcqChecked(saved !== undefined ? saved : null);
      if (currentStep.question.correctIndices && saved !== undefined) {
        setLocalMultiMcqChecked(
          saved === currentStep.question.correctIndex ? [...currentStep.question.correctIndices] : []
        );
      } else {
        setLocalMultiMcqChecked(null);
      }
    } else {
      setLocalMcqChecked(null);
      setLocalMultiMcqChecked(null);
    }
    setReorderDrag(null);
    dragSnapshotRef.current = null;
    if (currentStep?.kind === 'reorder') {
      const saved = fillAnswers[currentStep.question.id];
      if (saved?.value) {
        setReorderLines(saved.value.split('\n'));
        setLocalReorderChecked({ lines: saved.value.split('\n'), isCorrect: saved.isCorrect });
      } else {
        const shuffled = shuffleDeterministic(
          currentStep.question.correctLines,
          currentStep.question.id
        );
        // Ensure shuffled order differs from every accepted order when possible
        for (
          let tries = 0;
          tries < shuffled.length && isReorderSequenceCorrect(shuffled, currentStep.question);
          tries++
        ) {
          const first = shuffled.shift();
          if (first !== undefined) shuffled.push(first);
        }
        setReorderLines(shuffled);
        setLocalReorderChecked(null);
      }
    } else {
      setReorderLines([]);
      setLocalReorderChecked(null);
    }
    if (currentStep?.kind === 'fill_blank') {
      const saved = fillAnswers[currentStep.question.id];
      const blanks = currentStep.question.blanks;
      if (blanks && blanks.length > 0) {
        const parsed = saved?.value ? saved.value.split('|').map((s) => s.trim()) : [];
        const initVals = blanks.map((_, i) => parsed[i] ?? '');
        setMultiDrafts(initVals);
        setLocalMultiStatuses(
          saved
            ? blanks.map((slot, i) => {
                const targets = [slot.answer, ...(slot.acceptedAnswers ?? [])].map(normalizeToken);
                return targets.includes(normalizeToken(initVals[i])) ? 'correct' : 'wrong';
              })
            : blanks.map(() => 'idle')
        );
        setFillDraft('');
      } else {
        setMultiDrafts([]);
        setLocalMultiStatuses([]);
        setFillDraft(saved?.value ?? '');
      }
      setLocalFillChecked(saved ?? null);
    } else {
      setFillDraft('');
      setMultiDrafts([]);
      setLocalMultiStatuses([]);
      setLocalFillChecked(null);
    }
    if (currentStep?.kind === 'code_practice') {
      const saved = fillAnswers[currentStep.question.id];
      const initialCode = saved?.value ?? currentStep.question.starterCode;
      setCodeDraft(initialCode);
      setCodeRunResult(saved ? runCodePracticeTests(initialCode, currentStep.question.testCases) : null);
      setShowCodeSolution(false);
    } else {
      setCodeDraft('');
      setCodeRunResult(null);
      setShowCodeSolution(false);
    }
  }, [lesson.id, stepIdx, currentStep?.key, reviewSteps]);

  useEffect(() => {
    if (!shortcutWalkthrough && !shortcutAnnotated) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShortcutWalkthrough(null);
        setShortcutAnnotated(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shortcutWalkthrough, shortcutAnnotated]);

  const resetStepAnswer = () => {
    setPendingOption(null);
    setPendingMultiOptions([]);
    setFillDraft('');
    setMultiDrafts([]);
    setLocalMultiStatuses([]);
    setActiveBlankIdx(0);
    setReorderDrag(null);
    dragSnapshotRef.current = null;
    setLocalReorderChecked(null);
    setShowHint(false);
    setLocalMcqChecked(null);
    setLocalMultiMcqChecked(null);
    setLocalFillChecked(null);
    setCodeDraft('');
    setCodeRunResult(null);
    setShowCodeSolution(false);
  };

  const isQuizStepCorrect = (
    step: Extract<LessonStep, { kind: 'mcq' | 'fill_blank' | 'reorder' | 'code_practice' }>,
    nextMcq: Record<string, number>,
    nextFill: Record<string, { value: string; isCorrect: boolean }>
  ): boolean | null => {
    if (step.kind === 'mcq') {
      const ans = nextMcq[step.question.id];
      if (ans === undefined) return null;
      return ans === step.question.correctIndex;
    }
    const ans = nextFill[step.question.id];
    if (!ans) return null;
    return ans.isCorrect;
  };

  const getQuestionAssessedIds = (q: {
    assesses?: string[];
    prerequisites?: string[];
  }): string[] =>
    q.assesses && q.assesses.length > 0 ? q.assesses : (q.prerequisites ?? []);

  const syncPrereqMasteryFromQuiz = (
    assessedIds: string[] | undefined,
    isCorrect: boolean,
    nextMcq: Record<string, number>,
    nextFill: Record<string, { value: string; isCorrect: boolean }>
  ) => {
    if (!assessedIds || assessedIds.length === 0) return;
    if (!isCorrect) {
      const targets = assessedIds.filter(
        (id) => normalizeMasteryStatus(flashcardMastery[id]) !== 'mastered'
      );
      const toDemote = targets.length > 0 ? targets : [assessedIds[assessedIds.length - 1]];
      for (const cardId of toDemote) {
        onSetFlashcardMastery(cardId, 'needs_review');
      }
      return;
    }

    const primaryTargets = assessedIds;

    for (const cardId of primaryTargets) {
      const current = normalizeMasteryStatus(flashcardMastery[cardId]);
      if (current === 'mastered') continue;

      const cardQuizSteps = lesson.steps.filter(
        (s): s is Extract<LessonStep, { kind: 'mcq' | 'fill_blank' | 'reorder' }> =>
          (s.kind === 'mcq' || s.kind === 'fill_blank' || s.kind === 'reorder') &&
          getQuestionAssessedIds(s.question).includes(cardId)
      );

      const results = cardQuizSteps.map((s) => isQuizStepCorrect(s, nextMcq, nextFill));
      const allAnsweredCorrect = results.length > 0 && results.every((r) => r === true);
      const hasHigherDepth =
        cardQuizSteps.length >= 2 ||
        cardQuizSteps.some(
          (s) =>
            s.question.difficulty === 'intermediate' ||
            s.question.difficulty === 'advanced' ||
            s.kind === 'reorder'
        );

      if (allAnsweredCorrect && hasHigherDepth) {
        onSetFlashcardMastery(cardId, 'mastered');
      } else if (current === 'unseen' || current === 'viewed' || current === 'needs_review') {
        onSetFlashcardMastery(cardId, 'understood');
      }
    }
  };

  const toggleCardBookmark = (cardId: string) => {
    const currentNorm = normalizeMasteryStatus(flashcardMastery[cardId]);
    onSetFlashcardMastery(
      cardId,
      currentNorm === 'needs_review' ? 'viewed' : 'needs_review'
    );
  };

  const advanceStep = (explicitCardStatus?: FlashcardMasteryStatus) => {
    if (!currentStep) return;

    if (currentStep.kind === 'flashcard') {
      const currentNorm = normalizeMasteryStatus(flashcardMastery[currentStep.card.id]);
      if (explicitCardStatus) {
        if (explicitCardStatus === 'needs_review' || currentNorm !== 'mastered') {
          onSetFlashcardMastery(currentStep.card.id, explicitCardStatus);
        }
      } else if (currentNorm === 'unseen') {
        onSetFlashcardMastery(currentStep.card.id, 'viewed');
      }
    } else if (currentStep.kind === 'walkthrough') {
      onMarkWalkthroughVisited(currentStep.walkthrough.id);
    }

    if (stepIdx + 1 >= activeSteps.length) {
      onCompleteLesson(lesson.id);
      setFinished(true);
      return;
    }

    const nextIdx = stepIdx + 1;
    resetStepAnswer();
    setStepIdx(nextIdx);
    if (!reviewSteps) {
      onSaveStepIndex(lesson.id, nextIdx, activeSteps[nextIdx]?.key);
    }
  };

  const handlePrev = () => {
    if (stepIdx <= 0) return;
    const prevIdx = stepIdx - 1;
    resetStepAnswer();
    setStepIdx(prevIdx);
    if (!reviewSteps) {
      onSaveStepIndex(lesson.id, prevIdx, activeSteps[prevIdx]?.key);
    }
  };

  const quizSteps = activeSteps.filter(
    (s) =>
      s.kind === 'mcq' ||
      s.kind === 'fill_blank' ||
      s.kind === 'reorder' ||
      s.kind === 'code_practice'
  );
  const correctQuizCount = quizSteps.filter((s) => {
    if (s.kind === 'mcq') return mcqAnswers[s.question.id] === s.question.correctIndex;
    return fillAnswers[s.question.id]?.isCorrect;
  }).length;
  const missedQuizSteps = quizSteps.filter((s) => {
    if (s.kind === 'mcq') {
      const ans = mcqAnswers[s.question.id];
      return ans !== undefined && ans !== s.question.correctIndex;
    }
    const ans = fillAnswers[s.question.id];
    return ans !== undefined && !ans.isCorrect;
  });

  if (finished) {
    const baseLessonId = lesson.id.replace(/_p\d+$/, '');
    const startMissedReview = () => {
      const mcqIds: string[] = [];
      const fillIds: string[] = [];
      for (const s of missedQuizSteps) {
        if (s.kind === 'mcq') mcqIds.push(s.question.id);
        else if (s.kind === 'fill_blank' || s.kind === 'reorder' || s.kind === 'code_practice') {
          fillIds.push(s.question.id);
        }
      }
      onClearMissedAnswers(mcqIds, fillIds);
      setReviewSteps([...missedQuizSteps]);
      setStepIdx(0);
      setFinished(false);
    };

    return (
      <div className="mx-auto max-w-2xl space-y-5 py-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-9">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Award className="h-8 w-8" />
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            {reviewSteps ? `Hoàn thành ôn lỗi Bài ${lesson.code}` : `Hoàn thành Bài ${lesson.code}`}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900">{lesson.title}</h2>
          <p className="mt-2 text-sm text-slate-600">
            Bạn đã hoàn thành {activeSteps.length} bước học
            {quizSteps.length > 0 && ` · Đúng ${correctQuizCount}/${quizSteps.length} câu thực hành`}.
          </p>

          <div className="mt-7 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
            {missedQuizSteps.length > 0 && (
              <button
                type="button"
                onClick={startMissedReview}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-bold text-amber-900 transition hover:bg-amber-100"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ôn lại {missedQuizSteps.length} câu làm sai</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setReviewSteps(null);
                onReplayWithNewNumbers(baseLessonId);
                setStepIdx(0);
                setFinished(false);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Làm lại với số liệu mới</span>
            </button>

            {nextLesson && nextLesson.id !== lesson.id ? (
              <button
                type="button"
                onClick={() => onGoToLesson(nextLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <span>Sang Bài {nextLesson.code}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onExit}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 underline-offset-4 hover:text-slate-800 hover:underline"
          >
            Quay về lộ trình học
          </button>
        </div>

        {missedQuizSteps.length > 0 && (
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
              Tổng hợp {missedQuizSteps.length} câu cần lưu ý
            </h3>
            {missedQuizSteps.map((step) => {
              if (step.kind === 'mcq') {
                const ansText = step.question.correctIndices
                  ? step.question.correctIndices.map((i) => step.question.options[i]).join(' · ')
                  : step.question.options[step.question.correctIndex];
                return (
                  <div key={step.key} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-sm">
                    <p className="font-semibold text-slate-900">
                      {renderInlinePrompt(step.question.prompt)}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-emerald-800">
                      Đáp án đúng: {renderInlinePrompt(ansText)}
                    </p>
                  </div>
                );
              }
              if (step.kind === 'reorder') {
                return (
                  <div key={step.key} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-sm">
                    <p className="font-semibold text-slate-900">
                      {renderInlinePrompt(step.question.prompt)}
                    </p>
                    <div className="mt-2">
                      <CodeBlock code={step.question.correctLines.join('\n')} showLineNumbers compact />
                    </div>
                  </div>
                );
              }
              if (step.kind === 'fill_blank') {
                return (
                  <div key={step.key} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-sm">
                    <p className="font-semibold text-slate-900">
                      {renderInlinePrompt(step.question.prompt)}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-emerald-800">
                      Đáp án đúng:{' '}
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono">
                        {step.question.answer}
                      </code>
                    </p>
                  </div>
                );
              }
              if (step.kind === 'code_practice') {
                return (
                  <div key={step.key} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-sm">
                    <p className="font-semibold text-slate-900">
                      {renderInlinePrompt(step.question.prompt)}
                    </p>
                    <div className="mt-2">
                      <CodeBlock code={step.question.solutionCode} showLineNumbers compact />
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        )}
      </div>
    );
  }

  if (!currentStep) return null;

  const progressPct = Math.round(((stepIdx + 1) / activeSteps.length) * 100);
  const rawCell =
    currentStep.kind === 'mcq' || currentStep.kind === 'fill_blank'
      ? findRawNotebookCell(currentStep.question.notebookId, currentStep.question.cellIndex)
      : null;
  const matchingWalkthrough =
    currentStep.kind === 'mcq' || currentStep.kind === 'fill_blank'
      ? findMatchingWalkthrough(currentStep.question.notebookId, currentStep.question.cellIndex)
      : null;
  const matchingAnnotated =
    !matchingWalkthrough && (currentStep.kind === 'mcq' || currentStep.kind === 'fill_blank')
      ? findMatchingAnnotatedCell(currentStep.question.notebookId, currentStep.question.cellIndex)
      : null;

  const openCellShortcut = () => {
    if (matchingWalkthrough) {
      setShortcutWalkthrough(matchingWalkthrough);
    } else if (matchingAnnotated) {
      setShortcutAnnotated(matchingAnnotated);
    }
  };
  const shortcutLabel = matchingWalkthrough
    ? `Xem giải thích Cell #${matchingWalkthrough.cellIndex} ngay tại đây`
    : matchingAnnotated
    ? `Xem giải thích Cell #${matchingAnnotated.cell.cell} ngay tại đây`
    : null;

  const submitFillBlank = () => {
    if (!currentStep || currentStep.kind !== 'fill_blank' || localFillChecked) {
      return;
    }
    const blanks = currentStep.question.blanks;
    if (blanks && blanks.length > 0) {
      const allFilled = blanks.every((_, i) => Boolean((multiDrafts[i] ?? '').trim()));
      if (!allFilled) return;
      const statuses = blanks.map((slot, i) => {
        const targets = [slot.answer, ...(slot.acceptedAnswers ?? [])].map(normalizeToken);
        return targets.includes(normalizeToken(multiDrafts[i] ?? ''))
          ? ('correct' as const)
          : ('wrong' as const);
      });
      const isCorrect = statuses.every((s) => s === 'correct');
      const serialized = blanks.map((_, i) => (multiDrafts[i] ?? '').trim()).join(' | ');
      setLocalMultiStatuses(statuses);
      const res = { value: serialized, isCorrect };
      setLocalFillChecked(res);
      onAnswerFill(currentStep.question.id, res.value, res.isCorrect);
      syncPrereqMasteryFromQuiz(
        getQuestionAssessedIds(currentStep.question),
        res.isCorrect,
        mcqAnswers,
        { ...fillAnswers, [currentStep.question.id]: res }
      );
      return;
    }

    if (!fillDraft.trim()) return;
    const targets = [
      currentStep.question.answer,
      ...(currentStep.question.acceptedAnswers ?? []),
    ].map(normalizeToken);
    const isCorrect = targets.includes(normalizeToken(fillDraft));
    const res = { value: fillDraft.trim(), isCorrect };
    setLocalFillChecked(res);
    onAnswerFill(currentStep.question.id, res.value, res.isCorrect);
    syncPrereqMasteryFromQuiz(
      getQuestionAssessedIds(currentStep.question),
      res.isCorrect,
      mcqAnswers,
      { ...fillAnswers, [currentStep.question.id]: res }
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3.5 pb-20 sm:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Thoát lộ trình</span>
        </button>

        <div className="flex min-w-[160px] flex-1 items-center gap-3 px-2">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="shrink-0 font-mono text-xs font-bold text-slate-700">
            {reviewSteps ? `Ôn lỗi ${stepIdx + 1}/${activeSteps.length}` : `Bước ${stepIdx + 1}/${activeSteps.length}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="rounded-xl border border-slate-200 bg-slate-50 p-1.5 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-600" />
              )}
            </button>
          )}
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {STEP_BADGE[currentStep.kind]}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={handlePrev}
          aria-label="Bước trước"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Bước trước</span>
        </button>

        <button
          type="button"
          disabled={stepIdx + 1 >= activeSteps.length}
          onClick={() => advanceStep()}
          aria-label="Bước tiếp"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Bước tiếp</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {currentStep.kind === 'flashcard' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TOPIC_META[currentStep.card.topic].pillClass}`}>
                  {TOPIC_META[currentStep.card.topic].label}
                </span>
                {currentStep.card.unitCode && (
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700">
                    Đơn vị {currentStep.card.unitCode}
                  </span>
                )}
                {currentStep.card.tier && (
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TIER_META[currentStep.card.tier].pillClass}`}>
                    {TIER_META[currentStep.card.tier].label}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(() => {
                  const status = normalizeMasteryStatus(flashcardMastery[currentStep.card.id]);
                  const meta = MASTERY_META[status];
                  const isNewCard = completedLessonIds.includes(lesson.id) && status === 'unseen';
                  return (
                    <>
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.pillClass}`}>
                        {meta.label}
                      </span>
                      {isNewCard && (
                        <span className="inline-flex items-center rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          Mới
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleCardBookmark(currentStep.card.id)}
                        aria-pressed={status === 'needs_review'}
                        aria-label={status === 'needs_review' ? 'Bỏ đánh dấu cần ôn' : 'Đánh dấu cần ôn'}
                        title={status === 'needs_review' ? 'Đang đánh dấu Cần ôn (bấm để bỏ)' : 'Đánh dấu Cần ôn (Bookmark)'}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition ${
                          status === 'needs_review'
                            ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            status === 'needs_review' ? 'fill-amber-500 text-amber-600' : ''
                          }`}
                        />
                        <span>{status === 'needs_review' ? 'Đã lưu ôn' : 'Cần ôn'}</span>
                      </button>
                    </>
                  );
                })()}
                <span className="hidden items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 sm:inline-flex">
                  Kiến thức cần nắm
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold leading-snug text-slate-900 sm:text-2xl">
                  {currentStep.card.term}
                </h3>
                {currentStep.card.signature && (
                <code className="block max-w-full whitespace-pre-wrap break-words rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2 font-mono text-xs font-semibold leading-relaxed text-blue-800 sm:text-[13px]">
                  {currentStep.card.signature}
                </code>
                )}
              </div>

              <div className="border-l-4 border-slate-300 bg-slate-50/80 px-3.5 py-2.5 rounded-r-xl">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {currentStep.card.exampleFromNotebook ? '1. Bản chất & Trực giác' : 'Nội dung'}
                </span>
                <div className="text-slate-800">
                  {renderCardText(currentStep.card.meaning, !currentStep.card.exampleFromNotebook || currentStep.card.topic === 'urbansound_reading')}
                </div>
              </div>

              {currentStep.card.why && (
                <details
                  key={currentStep.card.id}
                  className="group rounded-r-xl border-l-4 border-sky-400 bg-sky-50/60 px-3.5 py-2"
                >
                  <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-sky-800">
                    2. Tại sao tồn tại? (bấm xem)
                  </summary>
                  <div className="mt-1.5 text-sky-950">
                    {renderStructuredCardText(currentStep.card.why)}
                  </div>
                </details>
              )}

              {(() => {
                const card = currentStep.card;
                if (!card.exampleFromNotebook) return null;
                const hasOutput = Boolean(card.exampleOutput || card.exampleImage);
                return (
                  <div className="space-y-2">
                    <span className="block px-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      3. Code ví dụ &amp; Cơ chế
                    </span>
                    <CodeBlock code={card.exampleFromNotebook} compact />
                    {hasOutput && (
                      revealExampleOutput ? (
                        <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 text-emerald-300">
                          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 py-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Output
                            </span>
                            <button
                              type="button"
                              onClick={() => setRevealExampleOutput(false)}
                              className="text-[11px] font-semibold text-slate-400 hover:text-slate-200"
                            >
                              Ẩn Output
                            </button>
                          </div>
                          {card.exampleOutput && (
                            <pre className="code-scroll overflow-x-auto px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
                              {card.exampleOutput}
                            </pre>
                          )}
                          {card.exampleImage && (
                            <div className="border-t border-slate-800/80 bg-white p-2">
                              <img
                                src={card.exampleImage}
                                alt={`Biểu đồ minh họa: ${card.term}`}
                                className="mx-auto max-h-72 w-auto rounded-lg object-contain"
                                loading="lazy"
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setRevealExampleOutput(true);
                            setHasRevealedOutputOnce(true);
                          }}
                          className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/60"
                        >
                          <span>Tự nhẩm kết quả trước khi xem →</span>
                          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                            Xem Output
                          </span>
                        </button>
                      )
                    )}
                    {card.dataMechanism && (!hasOutput || hasRevealedOutputOnce) && (
                      <div className="space-y-1.5 pt-1">
                        <span className="block px-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                          Cơ chế từng bước (Trước → Sau)
                        </span>
                        <DataMechanismBox text={card.dataMechanism} />
                      </div>
                    )}
                  </div>
                );
              })()}

              <ConceptVisual cardId={currentStep.card.id} />

              <div className="border-l-4 border-amber-400 bg-amber-50/70 px-3.5 py-2.5 rounded-r-xl">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{currentStep.card.exampleFromNotebook ? '4. Quy tắc ngầm & Bẫy dễ sai' : 'Chỗ dễ nhầm'}</span>
                </div>
                <div className="text-amber-950">
                  {renderCardText(currentStep.card.beginnerGotcha, !currentStep.card.exampleFromNotebook || currentStep.card.topic === 'urbansound_reading')}
                </div>
              </div>

              {currentStep.card.advancedNote && (
                <details
                  key={`${currentStep.card.id}-adv`}
                  className="rounded-r-xl border-l-4 border-violet-400 bg-violet-50/60 px-3.5 py-2"
                >
                  <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-violet-800">
                    Mở rộng &amp; Ghi chú nâng cao (tùy chọn)
                  </summary>
                  <div className="mt-1.5 text-violet-950">
                    {renderStructuredCardText(currentStep.card.advancedNote)}
                  </div>
                </details>
              )}

              {(currentStep.card.realWorldLink ||
                (currentStep.card.realWorldRefs && currentStep.card.realWorldRefs.length > 0)) && (() => {
                const { cleanText, refs } = parseRealWorldLink(
                  currentStep.card.realWorldLink ?? '',
                  currentStep.card.realWorldRefs
                );
                const visibleRefs =
                  roadmapScope === 'all' ? refs : refs.filter((ref) => ref.nbId === roadmapScope);
                const body = (
                  <>
                    {cleanText && (
                      <p className="text-sm leading-[1.7] text-emerald-950">
                        {renderInlinePrompt(cleanText)}
                      </p>
                    )}
                    {visibleRefs.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {visibleRefs.map((ref) => (
                          <button
                            key={`${ref.nbId}:${ref.cell}`}
                            type="button"
                            title={ref.title}
                            onClick={() => {
                              const found = ANNOTATED_NOTEBOOKS[ref.nbId].data.cells.find(
                                (c) => c.cell === ref.cell
                              );
                              if (found) {
                                setShortcutAnnotated({ nbId: ref.nbId, cell: found });
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-100"
                          >
                            <BookOpen className="h-3 w-3 shrink-0" />
                            <span>
                              Xem {ref.nbLabel} · Cell #{ref.cell}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                );
                return (
                  <details
                    key={`${currentStep.card.id}-rw`}
                    className="rounded-r-xl border-l-4 border-emerald-400 bg-emerald-50/50 px-3.5 py-2.5"
                  >
                    <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      {refs.length > 0 && roadmapScope === 'all'
                        ? '5. Liên hệ Notebook (mở rộng tùy chọn)'
                        : '5. Liên hệ thực tế & Notebook (mở rộng tùy chọn)'}
                    </summary>
                    <div className="mt-2">{body}</div>
                  </details>
                );
              })()}
            </div>
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2.5 shadow-md backdrop-blur-sm sm:px-4 sm:py-3">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              aria-label="Bước trước"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 sm:px-3.5 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Bước trước</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => advanceStep('viewed')}
                className="whitespace-nowrap rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 sm:text-sm"
              >
                Đã xem
              </button>
              <button
                type="button"
                onClick={() => advanceStep('understood')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700 sm:px-4 sm:text-sm"
              >
                <span>Đã hiểu, tiếp tục</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {currentStep.kind === 'walkthrough' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {currentStep.walkthrough.notebookId === 'general' ? (
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  Tổng hợp code vừa học
                </span>
              ) : (
                <>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentStep.walkthrough.notebookId].badgeClass}`}>
                    {NOTEBOOK_META[currentStep.walkthrough.notebookId].label}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
                    Cell #{currentStep.walkthrough.cellIndex}
                  </span>
                </>
              )}
            </div>

            <h3 className="text-xl font-bold text-slate-900">{currentStep.walkthrough.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {currentStep.walkthrough.summary}
            </p>

            {currentStep.walkthrough.prerequisites &&
              currentStep.walkthrough.prerequisites.length > 0 && (
                <div className="mt-3">
                  <PrerequisitePills
                    prerequisiteIds={currentStep.walkthrough.prerequisites}
                    onSelectCard={onOpenPrerequisite}
                  />
                </div>
              )}

            <div className="mt-4">
              <CodeBlock
                code={currentStep.walkthrough.lines.map((l) => l.code).join('\n')}
                showLineNumbers
                compact
              />
            </div>

            <div className="mt-4 space-y-3">
              {currentStep.walkthrough.lines.map((line, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-slate-200">
                  <div className="flex items-start gap-3 bg-slate-900 px-4 py-2.5 text-slate-100">
                    <span className="mt-0.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded bg-slate-800 px-1.5 font-mono text-xs font-semibold text-blue-300">
                      L{line.lineNumber}
                    </span>
                    <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[13px] leading-6">
                      {renderPythonTokens(line.code, `lp-wt-${i}`)}
                    </code>
                  </div>
                  <WalkthroughLineDetails line={line} />
                </div>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Bước trước
            </button>
            <button
              type="button"
              onClick={() => advanceStep()}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
            >
              <span>Đã nắm đoạn code, tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {currentStep.kind === 'mcq' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentStep.question.notebookId].badgeClass}`}>
                {NOTEBOOK_META[currentStep.question.notebookId].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[currentStep.question.difficulty].pillClass}`}>
                {DIFFICULTY_META[currentStep.question.difficulty].label}
              </span>
              {currentStep.question.questionType && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {QUESTION_TYPE_META[currentStep.question.questionType].label}
                </span>
              )}
            </div>

            <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {renderInlinePrompt(currentStep.question.prompt)}
            </h3>

            {currentStep.question.prerequisites &&
              currentStep.question.prerequisites.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PrerequisitePills
                    prerequisiteIds={currentStep.question.prerequisites}
                    onSelectCard={onOpenPrerequisite}
                  />
                  {shortcutLabel && (
                    <button
                      type="button"
                      onClick={openCellShortcut}
                      className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{shortcutLabel}</span>
                    </button>
                  )}
                </div>
              )}

            {!(currentStep.question.prerequisites && currentStep.question.prerequisites.length > 0) &&
              shortcutLabel && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={openCellShortcut}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{shortcutLabel}</span>
                  </button>
                </div>
              )}

            {currentStep.question.codeSnippet && (
              <div className="mt-4">
                <CodeBlock code={currentStep.question.codeSnippet} showLineNumbers />
              </div>
            )}

            {currentStep.question.correctIndices && (
              <p className="mt-2 text-xs font-bold text-indigo-700">
                Chọn tất cả đáp án đúng
              </p>
            )}

            <div className="mt-4 space-y-2.5">
              {displayedMcqOptionIndices.map((optIdx, displayedIdx) => {
                const opt = currentStep.question.options[optIdx];
                const isMultiSelect = Boolean(currentStep.question.correctIndices);
                const submitted = localMcqChecked !== null;
                const isCorrectOpt = isMultiSelect
                  ? currentStep.question.correctIndices!.includes(optIdx)
                  : optIdx === currentStep.question.correctIndex;
                const isPending = !submitted && (
                  isMultiSelect
                    ? pendingMultiOptions.includes(optIdx)
                    : pendingOption === optIdx
                );
                const isChosen =
                  submitted &&
                  (isMultiSelect
                    ? (localMultiMcqChecked ?? []).includes(optIdx)
                    : localMcqChecked === optIdx);

                const isMissedMulti = isMultiSelect && submitted && isCorrectOpt && !isChosen;

                let style = 'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                if (isPending) style = 'border-blue-600 bg-blue-50 ring-1 ring-blue-600';
                else if (submitted) {
                  if (isMissedMulti) {
                    style = 'border-dashed border-amber-500 bg-amber-50/70 text-amber-950 ring-1 ring-amber-400';
                  } else if (isCorrectOpt) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                  } else if (isChosen) {
                    style = 'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-400';
                  } else {
                    style = 'border-slate-200 bg-slate-50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      if (isMultiSelect) {
                        setPendingMultiOptions((prev) =>
                          prev.includes(optIdx)
                            ? prev.filter((x) => x !== optIdx)
                            : [...prev, optIdx]
                        );
                      } else {
                        setPendingOption(optIdx);
                      }
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${style}`}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 bg-white/80 font-mono text-xs font-bold">
                      {isMultiSelect
                        ? isPending || isChosen
                          ? '✓'
                          : ''
                        : OPTION_LABELS[displayedIdx]}
                    </span>
                    <span className="flex-1 whitespace-pre-line text-sm leading-relaxed">{renderInlinePrompt(opt)}</span>
                    {submitted && isMissedMulti && (
                      <span className="mt-0.5 shrink-0 rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                        Còn thiếu
                      </span>
                    )}
                    {submitted && isCorrectOpt && !isMissedMulti && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {submitted && isChosen && !isCorrectOpt && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {localMcqChecked !== null && (
              <div className="mt-5 space-y-3">
                <div
                  className={`rounded-xl border p-4 ${
                    localMcqChecked === currentStep.question.correctIndex
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-amber-200 bg-amber-50'
                  }`}
                >
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                    {localMcqChecked === currentStep.question.correctIndex
                      ? 'Chính xác'
                      : 'Giải thích đáp án đúng'}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">
                    {renderInlinePrompt(currentStep.question.explanation)}
                  </p>
                </div>

                <RawCellToggle
                  rawCell={rawCell}
                  open={showRawCell}
                  onToggle={() => setShowRawCell((v) => !v)}
                />
              </div>
            )}
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Bước trước
            </button>

            {localMcqChecked === null ? (
              <button
                type="button"
                disabled={
                  currentStep.question.correctIndices
                    ? pendingMultiOptions.length === 0
                    : pendingOption === null
                }
                onClick={() => {
                  if (currentStep.question.correctIndices) {
                    if (pendingMultiOptions.length === 0) return;
                    const expected = [...currentStep.question.correctIndices].sort((a, b) => a - b);
                    const chosen = [...pendingMultiOptions].sort((a, b) => a - b);
                    const allCorrect =
                      expected.length === chosen.length &&
                      expected.every((v, i) => v === chosen[i]);
                    setLocalMultiMcqChecked(chosen);
                    const storedVal = allCorrect ? currentStep.question.correctIndex : -1;
                    setLocalMcqChecked(storedVal);
                    onAnswerMcq(currentStep.question.id, storedVal);
                    syncPrereqMasteryFromQuiz(
                      getQuestionAssessedIds(currentStep.question),
                      allCorrect,
                      { ...mcqAnswers, [currentStep.question.id]: storedVal },
                      fillAnswers
                    );
                    return;
                  }
                  if (pendingOption === null) return;
                  setLocalMcqChecked(pendingOption);
                  onAnswerMcq(currentStep.question.id, pendingOption);
                  syncPrereqMasteryFromQuiz(
                    getQuestionAssessedIds(currentStep.question),
                    pendingOption === currentStep.question.correctIndex,
                    { ...mcqAnswers, [currentStep.question.id]: pendingOption },
                    fillAnswers
                  );
                }}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:bg-slate-300"
              >
                Kiểm tra
              </button>
            ) : (
              <button
                type="button"
                onClick={() => advanceStep()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800"
              >
                <span>{stepIdx + 1 >= activeSteps.length ? 'Hoàn thành bài' : 'Tiếp tục'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {currentStep.kind === 'reorder' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentStep.question.notebookId].badgeClass}`}>
                {NOTEBOOK_META[currentStep.question.notebookId].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[currentStep.question.difficulty].pillClass}`}>
                {DIFFICULTY_META[currentStep.question.difficulty].label}
              </span>
            </div>

            <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {renderInlinePrompt(currentStep.question.prompt)}
            </h3>

            {currentStep.question.prerequisites &&
              currentStep.question.prerequisites.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PrerequisitePills
                    prerequisiteIds={currentStep.question.prerequisites}
                    onSelectCard={onOpenPrerequisite}
                  />
                  {shortcutLabel && (
                    <button
                      type="button"
                      onClick={openCellShortcut}
                      className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{shortcutLabel}</span>
                    </button>
                  )}
                </div>
              )}

            <div
              ref={reorderContainerRef}
              className="mt-4 space-y-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-3.5"
            >
              {(() => {
                const seenLines = new Map<string, number>();
                const moveRow = (from: number, to: number) => {
                  setReorderLines((prev) => {
                    if (to < 0 || to >= prev.length || from === to) return prev;
                    const next = [...prev];
                    const [moved] = next.splice(from, 1);
                    next.splice(to, 0, moved);
                    return next;
                  });
                };

                return reorderLines.map((line, lIdx) => {
                  const occ = seenLines.get(line) ?? 0;
                  seenLines.set(line, occ + 1);
                  const isLocked = Boolean(localReorderChecked);
                  const isExactSpot =
                    isLocked &&
                    (Boolean(localReorderChecked?.isCorrect) ||
                      line === currentStep.question.correctLines[lIdx]);
                  const isDragging = reorderDrag?.originIdx === lIdx;

                  let rowTranslateY = 0;
                  if (reorderDrag) {
                    if (isDragging) {
                      rowTranslateY = reorderDrag.deltaY;
                    } else if (
                      reorderDrag.targetIdx <= lIdx &&
                      lIdx < reorderDrag.originIdx
                    ) {
                      rowTranslateY = reorderDrag.dragSlotHeight;
                    } else if (
                      reorderDrag.originIdx < lIdx &&
                      lIdx <= reorderDrag.targetIdx
                    ) {
                      rowTranslateY = -reorderDrag.dragSlotHeight;
                    }
                  }

                  return (
                    <div
                      key={`${line}__${occ}`}
                      ref={(el) => {
                        reorderRowRefs.current[lIdx] = el;
                      }}
                      tabIndex={isLocked ? -1 : 0}
                      onKeyDown={(e) => {
                        if (isLocked) return;
                        if (e.key === 'ArrowUp' && lIdx > 0) {
                          e.preventDefault();
                          moveRow(lIdx, lIdx - 1);
                        } else if (e.key === 'ArrowDown' && lIdx < reorderLines.length - 1) {
                          e.preventDefault();
                          moveRow(lIdx, lIdx + 1);
                        }
                      }}
                      onPointerDown={(e) => {
                        if (isLocked) return;
                        const containerRect = reorderContainerRef.current?.getBoundingClientRect();
                        const rowRects = reorderLines.map((_, idx) =>
                          reorderRowRefs.current[idx]?.getBoundingClientRect()
                        );
                        const originRect = rowRects[lIdx];
                        if (!containerRect || !originRect) return;

                        e.currentTarget.setPointerCapture(e.pointerId);
                        const midpoints = rowRects.map((r) =>
                          r ? r.top + r.height / 2 : originRect.top + originRect.height / 2
                        );
                        const nextRect = rowRects[lIdx + 1];
                        const prevRect = rowRects[lIdx - 1];
                        const gap =
                          nextRect
                            ? nextRect.top - originRect.bottom
                            : prevRect
                            ? originRect.top - prevRect.bottom
                            : 8;
                        const dragSlotHeight = originRect.height + Math.max(0, gap);

                        const minDelta = containerRect.top + 14 - originRect.top;
                        const maxDelta = containerRect.bottom - 14 - originRect.bottom;

                        dragSnapshotRef.current = {
                          originIdx: lIdx,
                          targetIdx: lIdx,
                          startY: e.clientY,
                          minDelta,
                          maxDelta,
                          originCenterY: originRect.top + originRect.height / 2,
                          dragSlotHeight,
                          midpoints,
                        };
                        setReorderDrag({
                          originIdx: lIdx,
                          targetIdx: lIdx,
                          deltaY: 0,
                          dragSlotHeight,
                        });
                      }}
                      onPointerMove={(e) => {
                        const snap = dragSnapshotRef.current;
                        if (isLocked || !snap || snap.originIdx !== lIdx) return;
                        const rawDelta = e.clientY - snap.startY;
                        const clampedDelta = Math.max(snap.minDelta, Math.min(snap.maxDelta, rawDelta));
                        const draggedCenterY = snap.originCenterY + clampedDelta;

                        let targetIdx = snap.originIdx;
                        if (clampedDelta < 0) {
                          for (let i = snap.originIdx - 1; i >= 0; i--) {
                            if (draggedCenterY < snap.midpoints[i]) targetIdx = i;
                          }
                        } else if (clampedDelta > 0) {
                          for (let i = snap.originIdx + 1; i < snap.midpoints.length; i++) {
                            if (draggedCenterY > snap.midpoints[i]) targetIdx = i;
                          }
                        }
                        snap.targetIdx = targetIdx;

                        setReorderDrag({
                          originIdx: snap.originIdx,
                          targetIdx,
                          deltaY: clampedDelta,
                          dragSlotHeight: snap.dragSlotHeight,
                        });
                      }}
                      onPointerUp={(e) => {
                        const snap = dragSnapshotRef.current;
                        if (!snap || snap.originIdx !== lIdx) return;
                        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        }
                        const finalTarget = snap.targetIdx;
                        dragSnapshotRef.current = null;
                        setReorderDrag(null);
                        if (finalTarget !== snap.originIdx) {
                          moveRow(snap.originIdx, finalTarget);
                        }
                      }}
                      onPointerCancel={() => {
                        dragSnapshotRef.current = null;
                        setReorderDrag(null);
                      }}
                      style={
                        isLocked
                          ? undefined
                          : {
                              transform:
                                rowTranslateY !== 0 ? `translateY(${rowTranslateY}px)` : undefined,
                              zIndex: isDragging ? 30 : 1,
                              touchAction: 'none',
                            }
                      }
                      className={`relative flex items-center gap-2 rounded-xl border px-3 py-2.5 ${
                        isLocked
                          ? isExactSpot
                            ? 'border-emerald-500/70 bg-emerald-500/15'
                            : 'border-rose-500/70 bg-rose-500/15'
                          : isDragging
                          ? 'cursor-grabbing select-none border-blue-400 bg-slate-900 shadow-xl ring-1 ring-blue-400/60'
                          : `cursor-grab select-none border-slate-700 bg-slate-800 ${
                              reorderDrag ? 'transition-transform duration-150' : ''
                            } hover:border-slate-500`
                      }`}
                    >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-slate-950 font-mono text-xs font-bold text-slate-400">
                      {lIdx + 1}
                    </span>
                    <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-5 text-slate-100">
                      {renderPythonTokens(line, `ro-${lIdx}`)}
                    </code>
                    {!isLocked && (
                      <GripVertical className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </div>
                );
              });
            })()}
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
              </button>
            </div>

            {showHint && (
              <div className="mt-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-900">
                <strong>Gợi ý:</strong> {currentStep.question.hint}
              </div>
            )}

            {localReorderChecked && (
              <div className="mt-4 space-y-3">
                <div
                  className={`rounded-xl border p-4 ${
                    localReorderChecked.isCorrect
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-rose-200 bg-rose-50'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 text-sm font-bold">
                    {localReorderChecked.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-emerald-800">Đúng thứ tự!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span className="text-rose-800">Thứ tự đúng:</span>
                      </>
                    )}
                  </div>
                  {!localReorderChecked.isCorrect && (
                    <div className="my-2">
                      <CodeBlock
                        code={currentStep.question.correctLines.join('\n')}
                        showLineNumbers
                        compact
                      />
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-slate-800">
                    {renderInlinePrompt(currentStep.question.explanation)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Bước trước
            </button>

            {!localReorderChecked ? (
              <button
                type="button"
                onClick={() => {
                  const isCorrect = isReorderSequenceCorrect(reorderLines, currentStep.question);
                  setLocalReorderChecked({ lines: reorderLines, isCorrect });
                  const val = reorderLines.join('\n');
                  onAnswerFill(currentStep.question.id, val, isCorrect);
                  syncPrereqMasteryFromQuiz(
                    getQuestionAssessedIds(currentStep.question),
                    isCorrect,
                    mcqAnswers,
                    { ...fillAnswers, [currentStep.question.id]: { value: val, isCorrect } }
                  );
                }}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
              >
                Kiểm tra
              </button>
            ) : (
              <button
                type="button"
                onClick={() => advanceStep()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800"
              >
                <span>{stepIdx + 1 >= activeSteps.length ? 'Hoàn thành bài' : 'Tiếp tục'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {currentStep.kind === 'fill_blank' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentStep.question.notebookId].badgeClass}`}>
                {NOTEBOOK_META[currentStep.question.notebookId].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[currentStep.question.difficulty].pillClass}`}>
                {DIFFICULTY_META[currentStep.question.difficulty].label}
              </span>
            </div>

            <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {renderInlinePrompt(currentStep.question.prompt)}
            </h3>

            {currentStep.question.prerequisites &&
              currentStep.question.prerequisites.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PrerequisitePills
                    prerequisiteIds={currentStep.question.prerequisites}
                    onSelectCard={onOpenPrerequisite}
                  />
                  {shortcutLabel && (
                    <button
                      type="button"
                      onClick={openCellShortcut}
                      className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{shortcutLabel}</span>
                    </button>
                  )}
                </div>
              )}

            {!(currentStep.question.prerequisites && currentStep.question.prerequisites.length > 0) &&
              shortcutLabel && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={openCellShortcut}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{shortcutLabel}</span>
                  </button>
                </div>
              )}

            <div className="mt-4">
              {currentStep.question.blanks && currentStep.question.blanks.length > 0 ? (
                <CodeBlock
                  code={currentStep.question.codeTemplate}
                  highlightBlank
                  inlineInput
                  blankValues={multiDrafts}
                  blankStatuses={localMultiStatuses}
                  activeBlankIndex={activeBlankIdx}
                  blankDisabled={Boolean(localFillChecked)}
                  onBlankFocus={setActiveBlankIdx}
                  onMultiBlankChange={(bIdx, val) =>
                    setMultiDrafts((prev) => {
                      const next = [...prev];
                      next[bIdx] = val;
                      return next;
                    })
                  }
                  onBlankSubmit={submitFillBlank}
                  showLineNumbers
                />
              ) : (
                <CodeBlock
                  code={currentStep.question.codeTemplate}
                  highlightBlank
                  inlineInput
                  filledBlankValue={fillDraft}
                  blankDisabled={Boolean(localFillChecked)}
                  blankStatus={
                    !localFillChecked
                      ? 'idle'
                      : localFillChecked.isCorrect
                      ? 'correct'
                      : 'wrong'
                  }
                  onBlankChange={setFillDraft}
                  onBlankSubmit={submitFillBlank}
                  showLineNumbers
                />
              )}
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {currentStep.question.inputMode === 'free-typing' ? (
                  <span className="text-xs font-medium text-slate-600">
                    Gõ trực tiếp đáp án vào từng ô trong khung code phía trên
                    {currentStep.question.blanks ? ` (${currentStep.question.blanks.length} ô)` : ''}.
                  </span>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {shuffleDeterministic(
                      currentStep.question.choices,
                      currentStep.question.id
                    ).map((choice) => {
                      const isMultiQ =
                        currentStep.question.blanks && currentStep.question.blanks.length > 0;
                      const isUsed = isMultiQ
                        ? multiDrafts.includes(choice)
                        : fillDraft === choice;
                      return (
                        <button
                          key={choice}
                          type="button"
                          disabled={Boolean(localFillChecked)}
                          onClick={() => {
                            if (isMultiQ) {
                              const blanksLen = currentStep.question.blanks!.length;
                              const targetIdx =
                                (multiDrafts[activeBlankIdx] ?? '').trim() === ''
                                  ? activeBlankIdx
                                  : multiDrafts.findIndex((v) => !v.trim()) >= 0
                                  ? multiDrafts.findIndex((v) => !v.trim())
                                  : activeBlankIdx;
                              setMultiDrafts((prev) => {
                                const next = [...prev];
                                while (next.length < blanksLen) next.push('');
                                next[targetIdx] = choice;
                                return next;
                              });
                              const nextEmpty = (targetIdx + 1) % blanksLen;
                              setActiveBlankIdx(nextEmpty);
                            } else {
                              setFillDraft(choice);
                            }
                          }}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                            isUsed
                              ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-600'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          } disabled:opacity-60`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
                </button>
              </div>

              {showHint && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-900">
                  <strong>Gợi ý:</strong> {currentStep.question.hint}
                </div>
              )}
            </div>

            {localFillChecked && (
              <div className="mt-5 space-y-3">
                <div
                  className={`rounded-xl border p-4 ${
                    localFillChecked.isCorrect
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-rose-200 bg-rose-50'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 text-sm font-bold">
                    {localFillChecked.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-emerald-800">Chính xác!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span className="text-rose-800">
                          Đáp án đúng:{' '}
                          <code className="rounded bg-white px-1.5 py-0.5">
                            {currentStep.question.answer}
                          </code>
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">
                    {renderInlinePrompt(currentStep.question.explanation)}
                  </p>
                </div>

                <RawCellToggle
                  rawCell={rawCell}
                  open={showRawCell}
                  onToggle={() => setShowRawCell((v) => !v)}
                />
              </div>
            )}
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Bước trước
            </button>

            {!localFillChecked ? (
              <button
                type="button"
                disabled={
                  currentStep.question.blanks && currentStep.question.blanks.length > 0
                    ? !currentStep.question.blanks.every((_, i) =>
                        Boolean((multiDrafts[i] ?? '').trim())
                      )
                    : !fillDraft.trim()
                }
                onClick={submitFillBlank}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:bg-slate-300"
              >
                Kiểm tra
              </button>
            ) : (
              <button
                type="button"
                onClick={() => advanceStep()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800"
              >
                <span>{stepIdx + 1 >= activeSteps.length ? 'Hoàn thành bài' : 'Tiếp tục'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
      {currentStep.kind === 'code_practice' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentStep.question.notebookId].badgeClass}`}>
                {NOTEBOOK_META[currentStep.question.notebookId].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[currentStep.question.difficulty].pillClass}`}>
                {DIFFICULTY_META[currentStep.question.difficulty].label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                <Code2 className="h-3.5 w-3.5" />
                <span>Thực hành tự viết code</span>
              </span>
            </div>

            <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {renderInlinePrompt(currentStep.question.prompt)}
            </h3>

            <div className="mt-4">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Trình soạn thảo Python
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCodeDraft(currentStep.question.starterCode);
                      setCodeRunResult(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Khôi phục khung mẫu</span>
                  </button>
                </div>
              </div>

              <textarea
                aria-label="Trình soạn thảo code Python"
                value={codeDraft}
                onChange={(e) => setCodeDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const target = e.currentTarget;
                    const start = target.selectionStart;
                    const end = target.selectionEnd;
                    const nextVal = codeDraft.slice(0, start) + '    ' + codeDraft.slice(end);
                    setCodeDraft(nextVal);
                    requestAnimationFrame(() => {
                      target.selectionStart = start + 4;
                      target.selectionEnd = start + 4;
                    });
                  }
                }}
                spellCheck={false}
                rows={8}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 font-mono text-sm leading-relaxed text-emerald-200 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {showHint && (
              <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-sm text-sky-950">
                <strong>Gợi ý:</strong> {renderInlinePrompt(currentStep.question.hint)}
              </div>
            )}

            <div className="mt-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Bộ kiểm thử tự động ({currentStep.question.testCases.length} test cases)
              </div>
              {codeRunResult ? (
                <div className="space-y-2">
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-bold ${
                      codeRunResult.allPassed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    {codeRunResult.allPassed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                    <span>
                      Đạt {codeRunResult.passedCount}/{codeRunResult.totalCount} test cases
                      {codeRunResult.allPassed ? ' — Tuyệt vời!' : ' — Hãy kiểm tra lại logic bên dưới'}
                    </span>
                  </div>

                  {codeRunResult.results.map((r, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                        r.passed
                          ? 'border-emerald-200 bg-emerald-50/50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50/50 text-rose-950'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                        <span>
                          {r.passed ? '✓' : '✗'} {r.label}
                        </span>
                        <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-800">
                          {currentStep.question.testCases[i]?.setupCode
                            ? `${currentStep.question.testCases[i].setupCode} → ${r.callCode}`
                            : r.callCode}
                        </code>
                      </div>
                      <div className="mt-1 grid gap-1 font-mono text-[11px] sm:grid-cols-2">
                        <div>Kỳ vọng: <strong>{r.expectedText}</strong></div>
                        <div>Thực tế: <strong>{r.actualText}</strong></div>
                      </div>
                      {r.stdout && (
                        <div className="mt-1 font-mono text-[11px] text-slate-600">
                          stdout: {r.stdout}
                        </div>
                      )}
                      {r.error && (
                        <div className="mt-1 font-mono text-[11px] text-rose-700">
                          {r.error}
                        </div>
                      )}
                    </div>
                  ))}

                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                    {renderInlinePrompt(currentStep.question.explanation)}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCodeSolution((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                  >
                    {showCodeSolution ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    <span>{showCodeSolution ? 'Ẩn lời giải tham khảo' : 'Xem lời giải tham khảo'}</span>
                  </button>

                  {showCodeSolution && (
                    <div className="mt-2">
                      <CodeBlock code={currentStep.question.solutionCode} showLineNumbers compact />
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {currentStep.question.testCases.map((tc, i) => (
                    <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                      <div className="font-semibold text-slate-800">{tc.label}</div>
                      {tc.setupCode && (
                        <code className="mt-1 block font-mono text-[11px] text-slate-600">Đầu vào: {tc.setupCode}</code>
                      )}
                      <code className="mt-0.5 block font-mono text-[11px] text-blue-700">{tc.callCode}</code>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-600">
                        → {tc.expectedError ? `Lỗi ${tc.expectedError}` : JSON.stringify(tc.expected)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={handlePrev}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Bước trước
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!codeDraft.trim()}
                onClick={() => {
                  const summary = runCodePracticeTests(codeDraft, currentStep.question.testCases);
                  setCodeRunResult(summary);
                  onAnswerFill(currentStep.question.id, codeDraft, summary.allPassed);
                  syncPrereqMasteryFromQuiz(
                    getQuestionAssessedIds(currentStep.question),
                    summary.allPassed,
                    mcqAnswers,
                    { ...fillAnswers, [currentStep.question.id]: { value: codeDraft, isCorrect: summary.allPassed } }
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:bg-slate-300"
              >
                <Play className="h-4 w-4" />
                <span>Chạy kiểm thử</span>
              </button>

              {codeRunResult?.allPassed && (
                <button
                  type="button"
                  onClick={() => advanceStep()}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800"
                >
                  <span>{stepIdx + 1 >= activeSteps.length ? 'Hoàn thành bài' : 'Tiếp tục'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {shortcutWalkthrough && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setShortcutWalkthrough(null)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[shortcutWalkthrough.notebookId].badgeClass}`}>
                    {NOTEBOOK_META[shortcutWalkthrough.notebookId].label}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
                    Cell #{shortcutWalkthrough.cellIndex}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900 sm:text-lg">
                  {shortcutWalkthrough.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Đóng giải thích Cell"
                onClick={() => setShortcutWalkthrough(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              <p className="text-sm leading-relaxed text-slate-700">
                {shortcutWalkthrough.summary}
              </p>
              {shortcutWalkthrough.lines.map((line, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-slate-200">
                  <div className="flex items-start gap-3 bg-slate-900 px-4 py-2.5 text-slate-100">
                    <span className="mt-0.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded bg-slate-800 px-1.5 font-mono text-xs font-semibold text-blue-300">
                      L{line.lineNumber}
                    </span>
                    <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[13px] leading-6">
                      {renderPythonTokens(line.code, `sc-wt-${i}`)}
                    </code>
                  </div>
                  <WalkthroughLineDetails line={line} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {shortcutAnnotated && (() => {
        const blocks = groupLinesIntoBlocks(
          `${shortcutAnnotated.nbId}:${shortcutAnnotated.cell.cell}`,
          shortcutAnnotated.cell.lines
        );
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-6"
            onClick={() => setShortcutAnnotated(null)}
          >
            <div
              className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                      Cell #{shortcutAnnotated.cell.cell}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {shortcutAnnotated.nbId === 'urbansound8k_cnn'
                        ? 'UrbanSound8K CNN'
                        : 'Income Prediction'}{' '}
                      · Ưu tiên {shortcutAnnotated.cell.priority}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 sm:text-lg">
                    {shortcutAnnotated.cell.title}
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Đóng giải thích Cell"
                  onClick={() => setShortcutAnnotated(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                <p className="text-sm leading-relaxed text-slate-700">
                  {renderInlinePrompt(shortcutAnnotated.cell.summary)}
                </p>

                {blocks.length > 0 && (
                  <div className="space-y-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-3.5">
                    <span className="block text-xs font-bold uppercase tracking-wider text-indigo-800">
                      Tổng quan theo Block code ({blocks.length} khối)
                    </span>
                    {blocks.map((blk, bi) => (
                      <div key={bi} className="overflow-hidden rounded-xl border border-indigo-200 bg-white">
                        <div className="border-b border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-bold text-slate-900">
                          Block L{blk.startLine}–L{blk.endLine}: {blk.header}
                        </div>
                        {blk.curated && (
                          <div className="space-y-1.5 p-3 text-xs leading-relaxed text-slate-800">
                            <p>{renderInlinePrompt(blk.curated.summary)}</p>
                            {blk.curated.why && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-amber-950">
                                <strong className="text-amber-800">Tại sao? </strong>
                                {renderInlinePrompt(blk.curated.why)}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  {shortcutAnnotated.cell.lines.map((line, i) => (
                    <div key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <div className="flex items-start gap-2.5 bg-slate-900 px-3.5 py-2 text-slate-100">
                        <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded bg-slate-800 px-1 font-mono text-[10px] font-bold text-blue-300">
                          {line.n}
                        </span>
                        <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-5">
                          {renderPythonTokens(line.code, `sc-ann-${i}`)}
                        </code>
                      </div>
                      <AnnotatedLineDetails line={line} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
