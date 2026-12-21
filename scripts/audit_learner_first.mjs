import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const ROOT = process.cwd();
const TMP_OUT = path.join(ROOT, '.tmp_audit_bundle.mjs');

async function loadAppModules() {
  const entryCode = `
    export { ALL_STAGE_BUNDLES, STAGE_FLASHCARDS, STAGE_MCQS, STAGE_FILL_BLANKS, STAGE_REORDERS, STAGE_WALKTHROUGHS } from './src/data/curriculum/stages/index.ts';
    export { generateParameterizedRoundMcqs } from './src/data/curriculum/parameterizedGenerators.ts';
    export { ANNOTATED_NOTEBOOKS } from './src/data/annotatedNotebooks.ts';
    export { buildRoadmapStages } from './src/lib/roadmap.ts';
  `;
  await esbuild.build({
    stdin: {
      contents: entryCode,
      resolveDir: ROOT,
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: TMP_OUT,
    logLevel: 'silent',
  });
  const mod = await import(`${pathToFileURL(TMP_OUT).href}?t=${Date.now()}`);
  return mod;
}

// Concept rules: API / syntax pattern -> minimum concept description and card IDs that teach it
// We resolve actual card position dynamically by matching card.term / card.signature / card.id
const CONCEPT_DETECTORS = [
  {
    key: 'external_libs_in_pure_python',
    label: 'Thư viện ngoài Python thuần (numpy/pandas/torch/plt/sns/sklearn/librosa)',
    regex: /\b(np|pd|plt|sns|torch|nn|librosa|sklearn)\s*\./,
    purePythonForbidden: true,
  },
  {
    key: 'int_float_str_bool',
    label: 'Kiểu cơ bản & ép kiểu (int/float/str/bool)',
    regex: /\b(int|float|str|bool)\s*\(/,
    taughtByCardIds: ['u-0-1-1', 'u-0-1-1b'],
  },
  {
    key: 'len_type_isinstance',
    label: 'len / type / isinstance',
    regex: /\b(len|type|isinstance)\s*\(/,
    taughtByCardIds: ['u-0-1-2'],
  },
  {
    key: 'abs_round_min_max',
    label: 'abs / round / min / max',
    regex: /\b(abs|round|min|max)\s*\(/,
    taughtByCardIds: ['u-0-1-2', 'u-0-1-2b'],
  },
  {
    key: 'fstring',
    label: 'f-string',
    regex: /\bf(["'])/,
    taughtByCardIds: ['u-0-1-4'],
  },
  {
    key: 'if_elif_else',
    label: 'if / elif / else',
    regex: /^\s*(if|elif)\b/m,
    taughtByCardIds: ['u-0-2-1'],
  },
  {
    key: 'for_loop',
    label: 'Vòng lặp for / range',
    regex: /\bfor\s+[a-zA-Z_]\w*(?:\s*,\s*[a-zA-Z_]\w*)*\s+in\b/,
    taughtByCardIds: ['u-0-2-2'],
  },
  {
    key: 'while_loop',
    label: 'Vòng lặp while',
    regex: /^\s*while\b/m,
    taughtByCardIds: ['u-0-2-2', 'u-0-2-2b', 'u-0-2-2c'],
  },
  {
    key: 'list_append_extend',
    label: 'list .append() / .extend()',
    regex: /\.(append|extend)\s*\(/,
    taughtByCardIds: ['u-0-3-1', 'u-0-3-1e'],
  },
  {
    key: 'sort_sorted',
    label: '.sort() / sorted()',
    regex: /(\.sort\s*\(|\bsorted\s*\()/,
    taughtByCardIds: ['u-0-3-1', 'u-0-3-1b', 'u-0-3-2'],
  },
  {
    key: 'sum_any_all',
    label: 'sum() / any() / all()',
    regex: /\b(sum|any|all)\s*\(/,
    taughtByCardIds: ['u-0-3-1c', 'u-0-3-2'],
  },
  {
    key: 'split_join',
    label: '.split() / .join()',
    regex: /\.(split|join)\s*\(/,
    taughtByCardIds: ['u-0-3-1d'],
  },
  {
    key: 'enumerate_zip',
    label: 'enumerate() / zip()',
    regex: /\b(enumerate|zip)\s*\(/,
    taughtByCardIds: ['u-0-3-2', 'u-0-3-2b'],
  },
  {
    key: 'tuple_unpack',
    label: 'tuple()',
    regex: /\btuple\s*\(/,
    taughtByCardIds: ['u-0-3-3'],
  },
  {
    key: 'dict_methods',
    label: 'dict .get() / .setdefault() / .items()',
    regex: /\.(get|setdefault|items|keys|values)\s*\(/,
    taughtByCardIds: ['u-0-3-4', 'u-0-3-4b'],
  },
  {
    key: 'set_builtin',
    label: 'set()',
    regex: /\bset\s*\(/,
    taughtByCardIds: ['u-0-3-5', 'u-0-3-4b'],
  },
  {
    key: 'copy_deepcopy',
    label: 'copy.copy / copy.deepcopy',
    regex: /\b(deepcopy|copy\.copy)\s*\(/,
    taughtByCardIds: ['u-0-3-6', 'u-0-3-5b'],
  },
  {
    key: 'def_func',
    label: 'Định nghĩa hàm def',
    regex: /^\s*def\s+[a-zA-Z_]\w*\s*\(/m,
    taughtByCardIds: ['u-0-4-1'],
  },
  {
    key: 'assert_stmt',
    label: 'assert',
    regex: /^\s*assert\b/m,
    taughtByCardIds: ['u-0-4-2b'],
  },
  {
    key: 'try_except',
    label: 'try / except / raise',
    regex: /^\s*(try:|except\b|raise\b)/m,
    taughtByCardIds: ['u-0-4-4', 'u-0-4-4c', 'u-0-4-4d'],
  },
  {
    key: 'with_open',
    label: 'with open(...)',
    regex: /\bwith\s+open\s*\(/,
    taughtByCardIds: ['u-0-4-4b'],
  },
  {
    key: 'csv_json',
    label: 'csv.reader / json.load(s)/dump(s)',
    regex: /\b(csv\.reader|json\.(load|loads|dump|dumps))\s*\(/,
    taughtByCardIds: ['u-0-4-6b', 'u-0-4-6c'],
  },
  {
    key: 'pathlib_os',
    label: 'Path(...) / os.path',
    regex: /(\bPath\s*\(|\bos\.path\.|\bos\.environ\.get)/,
    taughtByCardIds: ['u-0-4-5', 'u-0-4-5b', 'u-0-4-5d'],
  },
  {
    key: 'lambda_expr',
    label: 'lambda',
    regex: /\blambda\b/,
    taughtByCardIds: ['u-1-1-2'],
  },
  {
    key: 'iter_next',
    label: 'iter() / next()',
    regex: /\b(iter|next)\s*\(/,
    taughtByCardIds: ['u-1-2-1'],
  },
  {
    key: 'yield_gen',
    label: 'yield',
    regex: /\byield\b/,
    taughtByCardIds: ['u-1-2-1', 'u-1-2-1b'],
  },
  {
    key: 'map_filter',
    label: 'map() / filter()',
    regex: /\b(map|filter)\s*\(/,
    taughtByCardIds: ['u-1-2-2'],
  },
  {
    key: 'functools_contextlib',
    label: 'functools / contextlib',
    regex: /\b(lru_cache|partial|contextmanager|wraps)\b/,
    taughtByCardIds: ['u-1-2-4', 'u-1-2-5', 'u-1-2-5b', 'u-1-2-6'],
  },
  {
    key: 'dataclass_decorator',
    label: '@dataclass',
    regex: /@dataclass\b/,
    taughtByCardIds: ['u-1-3-4'],
  },
  {
    key: 'class_def',
    label: 'class OOP',
    regex: /^\s*class\s+[A-Z]\w*/m,
    taughtByCardIds: ['u-1-4-1'],
  },
  {
    key: 'super_call',
    label: 'super()',
    regex: /\bsuper\s*\(/,
    taughtByCardIds: ['u-1-4-2'],
  },
  {
    key: 'classmethod_staticmethod_property',
    label: '@classmethod / @staticmethod / @property',
    regex: /@(classmethod|staticmethod|property)\b/,
    taughtByCardIds: ['u-1-4-4', 'u-1-4-5', 'u-1-4-6'],
  },
];

function extractTitleTokens(term, signature) {
  const tokens = new Set();
  const combined = `${term} ${signature}`;
  // Extract dotted or plain Python identifiers/calls only (ASCII, no Vietnamese diacritics)
  const fnMatches = combined.matchAll(/(?<![a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF])([a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*)\s*\(/g);
  for (const m of fnMatches) {
    const name = m[1];
    if (!['f', 'cls', 'self', 'a', 'b', 's', 'd', 'x'].includes(name)) tokens.add(name);
  }
  const dotMatches = combined.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_]*)/g);
  for (const m of dotMatches) {
    if (m[1] !== 'py') tokens.add(m[1]);
  }
  const atMatches = combined.matchAll(/@([a-zA-Z_][a-zA-Z0-9_]*)/g);
  for (const m of atMatches) tokens.add(`@${m[1]}`);
  const kwList = ['==', 'is', 'and', 'or', 'not', '//', '%', '**', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'def', 'return', 'assert', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'yield', '*args', '**kwargs', 'nonlocal', 'global', 'class', 'super'];
  for (const kw of kwList) {
    const esc = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = /^[a-zA-Z]/.test(kw) ? new RegExp(`\\b${esc}\\b`) : new RegExp(esc);
    if (re.test(term)) tokens.add(kw);
  }
  return [...tokens];
}

function runTitleToContentAudit(stageBundles) {
  const reviewQueue = [];
  for (const bundle of stageBundles) {
    if (bundle.stageOrder > 1) continue;
    for (const card of bundle.cards) {
      const titleTokens = extractTitleTokens(card.term, '');
      const missingInMeaning = [];
      const missingInExample = [];
      for (const tok of titleTokens) {
        const cleanTok = tok.replace(/^\./, '');
        if (!card.meaning.includes(cleanTok) && !card.meaning.includes(tok)) {
          missingInMeaning.push(tok);
        }
        if (!card.exampleFromNotebook.includes(cleanTok) && !card.exampleFromNotebook.includes(tok)) {
          missingInExample.push(tok);
        }
      }
      if (missingInMeaning.length > 0 || missingInExample.length > 0 || titleTokens.length >= 4) {
        reviewQueue.push({
          stageOrder: bundle.stageOrder,
          cardId: card.id,
          unitCode: card.unitCode,
          term: card.term,
          titleTokenCount: titleTokens.length,
          titleTokens,
          missingInMeaning,
          missingInExample,
        });
      }
    }
  }
  return reviewQueue;
}

function runContentQualityAudit(stageBundles, allParamMcqs) {
  const issues = [];
  const allCards = stageBundles.flatMap((b) => b.cards);
  const cardById = new Map(allCards.map((c) => [c.id, c]));

  for (const bundle of stageBundles) {
    for (const card of bundle.cards) {
      if (!card.meaning || card.meaning.trim().length < 35) {
        issues.push({ kind: 'thin_meaning', stage: bundle.stageOrder, id: card.id, detail: `meaning length=${card.meaning?.length ?? 0}` });
      }
      if (!card.exampleFromNotebook || card.exampleFromNotebook.trim().length < 8) {
        issues.push({ kind: 'missing_example', stage: bundle.stageOrder, id: card.id, detail: 'exampleFromNotebook quá ngắn/trống' });
      }
      if (card.exampleFromNotebook.includes('print(') && (!card.exampleOutput || !card.exampleOutput.trim())) {
        issues.push({ kind: 'missing_output', stage: bundle.stageOrder, id: card.id, detail: 'Ví dụ có print() nhưng thiếu exampleOutput' });
      }
      if (bundle.stageOrder <= 1 && /\b(np|pd|plt|sns|torch|nn|librosa|sklearn)\s*\./.test(card.exampleFromNotebook)) {
        issues.push({ kind: 'non_pure_python_example', stage: bundle.stageOrder, id: card.id, detail: 'Ví dụ ở Stage 0/1 dùng thư viện ngoài Python thuần' });
      }
    }

    for (const q of bundle.mcqs) {
      if (!q.explanation || q.explanation.trim().length < 20) {
        issues.push({ kind: 'thin_explanation', stage: bundle.stageOrder, id: q.id, detail: 'Thiếu hoặc explanation quá ngắn' });
      }
      const uniqueOpts = new Set(q.options.map((o) => o.trim()));
      if (uniqueOpts.size !== q.options.length) {
        issues.push({ kind: 'duplicate_options', stage: bundle.stageOrder, id: q.id, detail: 'options có phần tử trùng lặp' });
      }
      if (q.questionType === 'trace') {
        for (const opt of q.options) {
          if (/\b(vì|bởi vì|do đó)\b/i.test(opt)) {
            issues.push({ kind: 'trace_opt_explanation', stage: bundle.stageOrder, id: q.id, detail: `Option chứa mệnh đề giải thích: ${opt}` });
          }
        }
      }
      if (bundle.stageOrder <= 1) {
        const text = `${q.prompt}\n${q.codeSnippet ?? ''}\n${q.options.join('\n')}`;
        if (/\b(np|pd|plt|sns|torch|nn|librosa|sklearn)\s*\./.test(text)) {
          issues.push({ kind: 'non_pure_python_question', stage: bundle.stageOrder, id: q.id, detail: 'Câu hỏi Stage 0/1 dùng thư viện ngoài Python thuần' });
        }
      }
    }

    for (const fb of bundle.fillBlanks) {
      if (!fb.explanation || fb.explanation.trim().length < 20) {
        issues.push({ kind: 'thin_explanation', stage: bundle.stageOrder, id: fb.id, detail: 'Thiếu hoặc explanation quá ngắn' });
      }
      const phCount = (fb.codeTemplate.match(/___BLANK___/g) ?? []).length;
      if (fb.blanks && fb.blanks.length > 0) {
        if (phCount !== fb.blanks.length) {
          issues.push({ kind: 'blank_count_mismatch', stage: bundle.stageOrder, id: fb.id, detail: `placeholders=${phCount} != blanks=${fb.blanks.length}` });
        }
      } else {
        if (phCount !== 1) {
          issues.push({ kind: 'blank_count_mismatch', stage: bundle.stageOrder, id: fb.id, detail: `Single blank nhưng có ${phCount} placeholders` });
        }
        if (!fb.choices.includes(fb.answer)) {
          issues.push({ kind: 'missing_answer_in_choices', stage: bundle.stageOrder, id: fb.id, detail: `answer "${fb.answer}" không nằm trong choices` });
        }
      }
      const ansToken = fb.answer.trim();
      if (ansToken.length >= 2) {
        const esc = ansToken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const leakRe = new RegExp(`\`${esc}\``);
        if (leakRe.test(fb.prompt) || leakRe.test(fb.hint ?? '')) {
          issues.push({ kind: 'fb_leak', stage: bundle.stageOrder, id: fb.id, detail: `Prompt/hint lộ token đáp án \`${ansToken}\`` });
        }
      }
      if (bundle.stageOrder <= 1) {
        const text = `${fb.prompt}\n${fb.codeTemplate}`;
        if (/\b(np|pd|plt|sns|torch|nn|librosa|sklearn)\s*\./.test(text)) {
          issues.push({ kind: 'non_pure_python_question', stage: bundle.stageOrder, id: fb.id, detail: 'FillBlank Stage 0/1 dùng thư viện ngoài' });
        }
      }
    }
  }

  for (const q of allParamMcqs) {
    const uniqueOpts = new Set(q.options.map((o) => o.trim()));
    if (uniqueOpts.size !== q.options.length) {
      issues.push({ kind: 'param_duplicate_options', stage: -1, id: q.id, detail: 'Parameterized options trùng lặp' });
    }
  }

  // Distribution check for Stage 0 & 1 single-choice MCQs
  const dist = { 0: 0, 1: 0, 2: 0, 3: 0 };
  for (const b of stageBundles) {
    for (const q of b.mcqs) {
      if (!q.correctIndices && q.correctIndex >= 0 && q.correctIndex <= 3) {
        dist[q.correctIndex]++;
      }
    }
  }

  return { issues, cardCount: cardById.size, correctIndexDist: dist };
}

function runDependencyAndSequenceAudit(stageBundles, buildRoadmap) {
  const allCards = stageBundles.flatMap((b) => b.cards);
  const cardById = new Map(allCards.map((c) => [c.id, c]));
  const duplicateIds = [];
  const brokenPrereqs = [];
  const forwardRefs = [];
  const sequenceIssues = [];

  const seenCard = new Set();
  for (const c of allCards) {
    if (seenCard.has(c.id)) duplicateIds.push(`card:${c.id}`);
    seenCard.add(c.id);
  }
  const seenQ = new Set();
  for (const b of stageBundles) {
    for (const q of [...b.mcqs, ...b.fillBlanks, ...b.reorders]) {
      if (seenQ.has(q.id)) duplicateIds.push(`q:${q.id}`);
      seenQ.add(q.id);
      for (const p of q.prerequisites ?? []) {
        if (!cardById.has(p)) {
          brokenPrereqs.push({ id: q.id, missingPrereq: p });
        }
      }
    }
  }

  // Check card example forward-references inside Stage 0 & 1
  const cardIndexMap = new Map(allCards.map((c, idx) => [c.id, idx]));
  for (let i = 0; i < allCards.length; i++) {
    const card = allCards[i];
    if ((card.stageOrder ?? 0) > 1) continue;
    for (const det of CONCEPT_DETECTORS) {
      if (det.purePythonForbidden) continue;
      if (det.regex.test(card.exampleFromNotebook)) {
        const minTeacherIdx = Math.min(
          ...(det.taughtByCardIds ?? [])
            .map((id) => cardIndexMap.get(id))
            .filter((x) => x !== undefined)
        );
        if (Number.isFinite(minTeacherIdx) && i < minTeacherIdx) {
          forwardRefs.push({
            where: `card:${card.id}`,
            stage: card.stageOrder,
            concept: det.label,
            detail: `Ví dụ thẻ ${card.id} dùng ${det.label} trước thẻ dạy (${det.taughtByCardIds.join(', ')})`,
          });
        }
      }
    }
  }

  // Check all 3 roadmap scopes for sequence & forward-reference on questions
  for (const scope of ['all', 'income_prediction', 'urbansound8k']) {
    const roadmap = buildRoadmap(0, scope);
    const unlockedCards = new Set();

    for (const stage of roadmap) {
      for (const lesson of stage.lessons) {
        for (const step of lesson.steps) {
          if (step.kind === 'flashcard') {
            unlockedCards.add(step.card.id);
            continue;
          }
          if (step.kind === 'walkthrough') {
            for (const p of step.walkthrough.prerequisites ?? []) {
              if (!unlockedCards.has(p) && cardById.has(p)) {
                sequenceIssues.push({
                  scope,
                  lessonId: lesson.id,
                  stepKey: step.key,
                  detail: `Walkthrough xuất hiện trước prerequisite ${p}`,
                });
              }
            }
            continue;
          }
          const q = step.question;
          for (const p of q.prerequisites ?? []) {
            if (!unlockedCards.has(p) && cardById.has(p)) {
              sequenceIssues.push({
                scope,
                lessonId: lesson.id,
                stepKey: step.key,
                detail: `Câu hỏi (${q.id}) xuất hiện trước thẻ prerequisite ${p}`,
              });
            }
          }
          if (stage.order <= 1 && !lesson.isModuleQuiz) {
            const codeText =
              step.kind === 'mcq'
                ? `${q.prompt}\n${q.codeSnippet ?? ''}\n${q.options.join('\n')}`
                : step.kind === 'fill_blank'
                ? `${q.prompt}\n${q.codeTemplate}`
                : `${q.prompt}\n${q.correctLines.join('\n')}`;
            for (const det of CONCEPT_DETECTORS) {
              if (det.purePythonForbidden) continue;
              if (det.regex.test(codeText)) {
                const isTaughtYet = (det.taughtByCardIds ?? []).some((id) => unlockedCards.has(id));
                const teacherExistsInScope = (det.taughtByCardIds ?? []).some((id) =>
                  roadmap.some((st) =>
                    st.lessons.some((ls) =>
                      ls.steps.some((s) => s.kind === 'flashcard' && s.card.id === id)
                    )
                  )
                );
                if (teacherExistsInScope && !isTaughtYet) {
                  forwardRefs.push({
                    where: `${scope}:${lesson.id}:${q.id}`,
                    stage: stage.order,
                    concept: det.label,
                    detail: `Câu hỏi dùng ${det.label} trước khi thẻ dạy (${det.taughtByCardIds.join(', ')}) xuất hiện`,
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  return { duplicateIds, brokenPrereqs, forwardRefs, sequenceIssues };
}

function runRegressionAudit(stageBundles, walkthroughs, annotatedNotebooks, buildRoadmap) {
  const errors = [];
  const allCards = stageBundles.flatMap((b) => b.cards);
  const cardIds = new Set(allCards.map((c) => c.id));

  for (const wt of walkthroughs) {
    for (const p of wt.prerequisites ?? []) {
      if (!cardIds.has(p)) {
        errors.push({ kind: 'wt_broken_prereq', id: wt.id, detail: `Walkthrough prereq ${p} không tồn tại` });
      }
    }
  }

  for (const c of allCards) {
    if (!c.realWorldLink) continue;
    const matches = [...c.realWorldLink.matchAll(/\b(us|income)\s+C(\d+)/g)];
    for (const m of matches) {
      const nbKey = m[1] === 'us' ? 'urbansound8k_cnn' : 'income_prediction';
      const cellNum = Number(m[2]);
      const found = annotatedNotebooks[nbKey].data.cells.some((cell) => cell.cell === cellNum);
      if (!found) {
        errors.push({ kind: 'broken_nb_shortcut', id: c.id, detail: `Shortcut ${m[0]} không tồn tại trong ${nbKey}` });
      }
    }
  }

  for (const scope of ['all', 'income_prediction', 'urbansound8k']) {
    const rm = buildRoadmap(0, scope);
    if (rm.length === 0) errors.push({ kind: 'empty_roadmap', id: scope, detail: 'Roadmap rỗng' });
    for (const st of rm) {
      for (const ls of st.lessons) {
        if (ls.steps.length === 0) {
          errors.push({ kind: 'empty_lesson', id: `${scope}:${ls.id}`, detail: 'Bài học có 0 bước' });
        }
      }
    }
  }
  return errors;
}

async function main() {
  try {
    const {
      ALL_STAGE_BUNDLES,
      STAGE_WALKTHROUGHS,
      generateParameterizedRoundMcqs,
      ANNOTATED_NOTEBOOKS,
      buildRoadmapStages,
    } = await loadAppModules();

    const paramMcqs = generateParameterizedRoundMcqs(0);
    const titleReview = runTitleToContentAudit(ALL_STAGE_BUNDLES);
    const quality = runContentQualityAudit(ALL_STAGE_BUNDLES, paramMcqs);
    const dep = runDependencyAndSequenceAudit(ALL_STAGE_BUNDLES, buildRoadmapStages);
    const reg = runRegressionAudit(ALL_STAGE_BUNDLES, STAGE_WALKTHROUGHS, ANNOTATED_NOTEBOOKS, buildRoadmapStages);

    const report = {
      summary: {
        totalStages: ALL_STAGE_BUNDLES.length,
        totalCards: quality.cardCount,
        stage0Cards: ALL_STAGE_BUNDLES[0].cards.length,
        stage1Cards: ALL_STAGE_BUNDLES[1].cards.length,
        titleToContentReviewQueue: titleReview.length,
        contentQualityIssues: quality.issues.length,
        duplicateIds: dep.duplicateIds.length,
        brokenPrereqs: dep.brokenPrereqs.length,
        forwardRefs: dep.forwardRefs.length,
        sequenceIssues: dep.sequenceIssues.length,
        regressionErrors: reg.length,
        correctIndexDist: quality.correctIndexDist,
      },
      titleReview,
      qualityIssues: quality.issues,
      dep,
      regressionErrors: reg,
    };

    const jsonMode = process.argv.includes('--json');
    if (jsonMode) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log('=== LEARNER-FIRST CURRICULUM AUDIT SUMMARY ===');
      console.log(JSON.stringify(report.summary, null, 2));
      if (titleReview.length > 0) {
        console.log('\n--- [A] Title-to-Content Review Queue (Stage 0-1) ---');
        for (const r of titleReview) {
          console.log(`  [${r.cardId}] ${r.term} | missingMeaning=${JSON.stringify(r.missingInMeaning)} | missingExample=${JSON.stringify(r.missingInExample)}`);
        }
      }
      if (dep.forwardRefs.length > 0) {
        console.log('\n--- [B] Forward References (Top 30) ---');
        for (const f of dep.forwardRefs.slice(0, 30)) {
          console.log(`  [${f.where}] ${f.detail}`);
        }
      }
      if (dep.sequenceIssues.length > 0) {
        console.log('\n--- [C] Learning Sequence Issues (Top 30) ---');
        for (const s of dep.sequenceIssues.slice(0, 30)) {
          console.log(`  [${s.scope}:${s.lessonId}] ${s.detail}`);
        }
      }
      if (quality.issues.length > 0) {
        console.log('\n--- [D] Content Quality Issues (Top 30) ---');
        for (const q of quality.issues.slice(0, 30)) {
          console.log(`  [${q.kind}][S${q.stage}][${q.id}] ${q.detail}`);
        }
      }
      if (reg.length > 0) {
        console.log('\n--- [E] Regression Errors ---');
        for (const e of reg) {
          console.log(`  [${e.kind}][${e.id}] ${e.detail}`);
        }
      }
    }

    const blockingErrors =
      dep.duplicateIds.length +
      dep.brokenPrereqs.length +
      dep.forwardRefs.length +
      dep.sequenceIssues.length +
      reg.length +
      quality.issues.filter((i) =>
        ['non_pure_python_example', 'non_pure_python_question', 'blank_count_mismatch', 'missing_answer_in_choices', 'fb_leak', 'duplicate_options', 'trace_opt_explanation'].includes(i.kind)
      ).length;

    if (process.argv.includes('--strict') && blockingErrors > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (fs.existsSync(TMP_OUT)) {
      fs.unlinkSync(TMP_OUT);
    }
  }
}

main();
