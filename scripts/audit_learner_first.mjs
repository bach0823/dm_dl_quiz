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
    taughtByCardIds: ['u-0-1-1', 'u-0-1-1b', 'u-0-1-1f'],
  },
  {
    key: 'len_type_isinstance',
    label: 'len / type / isinstance',
    regex: /\b(len|type|isinstance)\s*\(/,
    taughtByCardIds: ['u-0-1-2', 'u-0-1-2d'],
  },
  {
    key: 'abs_round_min_max',
    label: 'abs / round / min / max',
    regex: /\b(abs|round|min|max)\s*\(/,
    taughtByCardIds: ['u-0-1-2', 'u-0-1-2b', 'u-0-1-2g'],
  },
  {
    key: 'fstring',
    label: 'f-string',
    regex: /\bf(["'])/,
    taughtByCardIds: ['u-0-1-4', 'u-0-1-4b'],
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
    taughtByCardIds: ['u-0-2-2', 'u-0-2-2e'],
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
    taughtByCardIds: ['u-0-3-1c', 'u-0-3-1j', 'u-0-3-2'],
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
    taughtByCardIds: ['u-0-3-4', 'u-0-3-4e', 'u-0-3-4b'],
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
    taughtByCardIds: ['u-0-3-6', 'u-0-3-6b'],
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
    taughtByCardIds: ['u-0-4-5', 'u-0-4-5e', 'u-0-4-5b', 'u-0-4-5d'],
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
    taughtByCardIds: ['u-1-2-4', 'u-1-2-4b', 'u-1-2-5', 'u-1-2-5b', 'u-1-2-6'],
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
    taughtByCardIds: ['u-1-4-2', 'u-1-4-2a'],
  },
  {
    key: 'classmethod_staticmethod_property',
    label: '@classmethod / @staticmethod / @property',
    regex: /@(classmethod|staticmethod|property)\b/,
    taughtByCardIds: ['u-1-4-4', 'u-1-4-5', 'u-1-4-6'],
  },
  // Stage 2-8 Core APIs
  {
    key: 'math_isclose',
    label: 'math.isclose()',
    regex: /\bmath\.isclose\s*\(/,
    taughtByCardIds: ['u-0-1-2c'],
  },
  {
    key: 'yield_from',
    label: 'yield from',
    regex: /\byield\s+from\b/,
    taughtByCardIds: ['u-1-2-1d'],
  },
  {
    key: 'abc_abstractmethod',
    label: 'abc.ABC / @abstractmethod',
    regex: /(@abstractmethod\b|\bclass\s+\w+\(ABC\))/,
    taughtByCardIds: ['u-1-4-2b'],
  },
  {
    key: 'collections_deque',
    label: 'collections.deque / namedtuple',
    regex: /\b(deque|namedtuple)\s*\(/,
    taughtByCardIds: ['u-1-3-1h'],
  },
  {
    key: 'subprocess_run',
    label: 'subprocess.run()',
    regex: /\bsubprocess\.run\s*\(/,
    taughtByCardIds: ['u-1-3-1i'],
  },
  {
    key: 'np_transpose_axes',
    label: 'np.transpose(arr, axes)',
    regex: /\bnp\.transpose\s*\(/,
    taughtByCardIds: ['u-2-2-1e'],
  },
  {
    key: 'np_round_allclose',
    label: 'np.round() / np.allclose()',
    regex: /\bnp\.(round|allclose)\s*\(/,
    taughtByCardIds: ['u-2-1-4c'],
  },
  {
    key: 'pd_missing_stats',
    label: '.isna().sum() / .mode()',
    regex: /(\.isna\s*\(\)\.sum\s*\(|\.\bmode\s*\()/,
    taughtByCardIds: ['u-4-2-2d'],
  },
  {
    key: 'pd_fillna_dropna',
    label: '.fillna() / .dropna()',
    regex: /\.(fillna|dropna)\s*\(/,
    taughtByCardIds: ['u-4-2-2b'],
  },
  {
    key: 'sns_figure_level',
    label: 'sns.relplot / displot / catplot',
    regex: /\bsns\.(relplot|displot|catplot)\s*\(/,
    taughtByCardIds: ['u-5-1-4'],
  },
  {
    key: 'sk_simple_imputer',
    label: 'SimpleImputer',
    regex: /\bSimpleImputer\s*\(/,
    taughtByCardIds: ['u-6-1-3c'],
  },
  {
    key: 'sk_cross_val',
    label: 'cross_val_score / cross_validate',
    regex: /\b(cross_val_score|cross_validate)\s*\(/,
    taughtByCardIds: ['u-6-4-1c'],
  },
  {
    key: 'sk_metrics_fn',
    label: 'accuracy_score / precision_score / recall_score / f1_score',
    regex: /\b(accuracy_score|precision_score|recall_score|f1_score)\s*\(/,
    taughtByCardIds: ['u-6-4-4e'],
  },
  {
    key: 'torch_tensor_ops',
    label: 'torch.Tensor / torch.randn',
    regex: /\btorch\.(Tensor|tensor|randn|ones|zeros)\s*\(/,
    taughtByCardIds: ['u-8-1-2', 'u-8-1-2d', 'u-8-1-2e'],
  },
  {
    key: 'torch_conv2d',
    label: 'nn.Conv2d',
    regex: /\bnn\.Conv2d\s*\(/,
    taughtByCardIds: ['u-8-2-1'],
  },
  {
    key: 'torch_dataloader',
    label: 'DataLoader',
    regex: /\bDataLoader\s*\(/,
    taughtByCardIds: ['u-8-3-1', 'u-8-3-1c'],
  },
];

// Thẻ đọc hiểu (Stage 9) không dạy cú pháp: không bắt buộc code ví dụ và dòng ma trận.
const isReadingCard = (card) => card.stageOrder === 9 && !card.exampleFromNotebook;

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
      if (!isReadingCard(card) && (!card.exampleFromNotebook || card.exampleFromNotebook.trim().length < 8)) {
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

    const tokenRx = /(`[^`]+`|\*\*(?:`[^`]+`|[^*]|\*(?!\*))+?\*\*|\*(?:`[^`]+`|[^\s*])(?:`[^`]+`|[^*\n])*?(?:`[^`]+`|[^\s*])\*(?!\*)|\*(?:`[^`]+`|[^\s*])\*(?!\*))/g;
    const checkBoldRender = (itemId, field, raw) => {
      if (!raw) return;
      const remainder = raw.replace(tokenRx, '');
      if (remainder.includes('**')) {
        issues.push({ kind: 'render_bold_mismatch', stage: bundle.stageOrder, id: itemId, detail: `Cú pháp in đậm \`${field}\` còn sót ** chưa đóng/khớp` });
      }
    };
    for (const c of bundle.cards) {
      for (const f of ['meaning', 'why', 'dataMechanism', 'beginnerGotcha', 'advancedNote', 'realWorldLink']) {
        checkBoldRender(c.id, f, c[f]);
      }
    }
    for (const q of [...bundle.mcqs, ...bundle.fillBlanks, ...(bundle.reorders ?? []), ...(bundle.codePractices ?? [])]) {
      if (!Array.isArray(q.assesses) || q.assesses.length === 0) {
        issues.push({ kind: 'missing_assesses', stage: bundle.stageOrder, id: q.id, detail: 'Thiếu khai báo assesses trực tiếp' });
      }
      for (const f of ['prompt', 'explanation', 'hint']) {
        checkBoldRender(q.id, f, q[f]);
      }
      if (q.options) {
        q.options.forEach((opt, idx) => checkBoldRender(`${q.id}#opt${idx}`, 'option', opt));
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
    for (const q of [...b.mcqs, ...b.fillBlanks, ...b.reorders, ...(b.codePractices ?? [])]) {
      if (seenQ.has(q.id)) duplicateIds.push(`q:${q.id}`);
      seenQ.add(q.id);
      for (const p of q.prerequisites ?? []) {
        if (!cardById.has(p)) {
          brokenPrereqs.push({ id: q.id, missingPrereq: p });
        }
      }
    }
  }

  // Check card example forward-references across Stage 0-8
  const cardIndexMap = new Map(allCards.map((c, idx) => [c.id, idx]));
  for (let i = 0; i < allCards.length; i++) {
    const card = allCards[i];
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
          if (!lesson.isModuleQuiz) {
            const codeText =
              step.kind === 'mcq'
                ? `${q.prompt}\n${q.codeSnippet ?? ''}\n${q.options.join('\n')}`
                : step.kind === 'fill_blank'
                ? `${q.prompt}\n${q.codeTemplate}`
                : step.kind === 'reorder'
                ? `${q.prompt}\n${q.correctLines.join('\n')}`
                : `${q.prompt}\n${q.starterCode}\n${q.solutionCode}`;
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

function runCoverageMatrixAudit(stageBundles, walkthroughs) {
  const matrixPath = path.resolve(ROOT, 'docs/curriculum_coverage_matrix.md');
  const errors = [];
  const rowsWithoutExercises = [];
  const untestedTokensByRow = [];
  const allCards = stageBundles.flatMap((b) =>
    b.cards.map((c) => ({ ...c, stageOrder: b.stageOrder }))
  );
  const cardById = new Map(allCards.map((c) => [c.id, c]));

  const exerciseById = new Map();
  const assessedCardIds = new Set();

  const extractExText = (item, kind) => {
    if (kind === 'mcq') {
      return [item.prompt, item.codeSnippet, ...(item.options ?? []), item.explanation].filter(Boolean).join('\n');
    }
    if (kind === 'fb') {
      return [
        item.prompt,
        item.codeTemplate,
        item.answer,
        ...(item.acceptedAnswers ?? []),
        ...(item.choices ?? []),
        ...(item.blanks ?? []).flatMap((bl) => [bl.answer, ...(bl.acceptedAnswers ?? [])]),
        item.explanation,
      ]
        .filter(Boolean)
        .join('\n');
    }
    if (kind === 'reorder') {
      return [item.prompt, ...(item.correctLines ?? []), item.explanation].filter(Boolean).join('\n');
    }
    if (kind === 'code') {
      return [item.prompt, item.starterCode, item.solutionCode, item.explanation].filter(Boolean).join('\n');
    }
    return [
      item.title,
      item.summary,
      ...(item.lines ?? []).flatMap((l) => [l.code, l.meaning, l.syntaxBreakdown]),
    ]
      .filter(Boolean)
      .join('\n');
  };

  for (const b of stageBundles) {
    for (const [kind, list] of [
      ['mcq', b.mcqs],
      ['fb', b.fillBlanks],
      ['reorder', b.reorders ?? []],
      ['code', b.codePractices ?? []],
    ]) {
      for (const q of list) {
        const directIds = q.assesses ?? q.prerequisites ?? [];
        for (const aid of q.assesses ?? []) {
          if (!cardById.has(aid)) {
            errors.push({ kind: 'broken_assesses_id', id: q.id, detail: `assesses trỏ tới thẻ không tồn tại: ${aid}` });
          }
        }
        exerciseById.set(q.id, { assessedCardIds: directIds, text: extractExText(q, kind) });
        for (const cid of directIds) assessedCardIds.add(cid);
      }
    }
  }
  for (const wt of walkthroughs) {
    const directIds = wt.assesses ?? wt.prerequisites ?? [];
    for (const aid of wt.assesses ?? []) {
      if (!cardById.has(aid)) {
        errors.push({ kind: 'broken_assesses_id', id: wt.id, detail: `assesses trỏ tới thẻ không tồn tại: ${aid}` });
      }
    }
    exerciseById.set(wt.id, { assessedCardIds: directIds, text: extractExText(wt, 'wt') });
    for (const cid of directIds) assessedCardIds.add(cid);
  }

  const cardsWithoutExercises = allCards
    .filter((c) => !assessedCardIds.has(c.id))
    .map((c) => c.id);

  if (!fs.existsSync(matrixPath)) {
    errors.push({
      kind: 'missing_coverage_matrix',
      id: 'docs/curriculum_coverage_matrix.md',
      detail: 'Thiếu file ma trận bao phủ docs/curriculum_coverage_matrix.md',
    });
    return {
      rowCount: 0,
      coreRowCount: 0,
      extensionRowCount: 0,
      coveredCardCount: 0,
      totalCards: allCards.length,
      cardsWithoutExercises,
      rowsWithoutExercises,
      untestedTokensByRow,
      untestedExampleTokensCount: 0,
      errors,
    };
  }

  const lines = fs.readFileSync(matrixPath, 'utf8').split(/\r?\n/);
  const rowLines = lines.filter((l) => /^\|\s*M-S\d+-\d+[a-z]?\s*\|/.test(l));
  const coveredStages = new Set();
  const mappedCardIds = new Set();
  let coreRowCount = 0;
  let extensionRowCount = 0;

  for (const line of rowLines) {
    const cols = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length < 10) {
      errors.push({ kind: 'malformed_matrix_row', id: line.slice(0, 24), detail: `Dòng bảng thiếu cột (${cols.length}/10)` });
      continue;
    }
    const [rowId, stageStr, levelCell, , , meaningTokenCell, exampleTokenCell, sourceCell, cardCell, exerciseCell] = cols;
    const stageOrder = Number(stageStr);
    coveredStages.add(stageOrder);

    if (levelCell !== 'Core' && levelCell !== 'Extension') {
      errors.push({ kind: 'matrix_invalid_level', id: rowId, detail: `Cấp độ "${levelCell}" phải là Core hoặc Extension` });
    } else if (levelCell === 'Core') {
      coreRowCount++;
    } else {
      extensionRowCount++;
    }

    if (!sourceCell || sourceCell === '-') {
      errors.push({ kind: 'matrix_missing_source', id: rowId, detail: 'Thiếu nguồn đối chiếu cụ thể' });
    }

    const cardIds = cardCell
      .replace(/`/g, '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s && s !== '-');
    const rowCards = [];
    for (const cid of cardIds) {
      const card = cardById.get(cid);
      if (!card) {
        errors.push({ kind: 'matrix_missing_card', id: rowId, detail: `Thẻ ${cid} không tồn tại` });
        continue;
      }
      if (card.stageOrder !== stageOrder) {
        errors.push({
          kind: 'matrix_wrong_stage_card',
          id: rowId,
          detail: `Thẻ ${cid} thuộc Stage ${card.stageOrder}, không phải Stage ${stageOrder}`,
        });
      }
      const isExtCard = stageOrder === 8 ? card.tier === 'later' : card.term.includes('[Mở rộng]') || card.lessonGroup === '1.5';
      if (levelCell === 'Core' && isExtCard) {
        errors.push({
          kind: 'matrix_level_mismatch',
          id: rowId,
          detail: `Thẻ mở rộng ${cid} đang nằm trong nhóm Core`,
        });
      }
      if (levelCell === 'Extension' && !isExtCard) {
        errors.push({
          kind: 'matrix_level_mismatch',
          id: rowId,
          detail: `Thẻ cốt lõi ${cid} đang nằm trong nhóm Extension`,
        });
      }
      if (mappedCardIds.has(cid)) {
        errors.push({ kind: 'matrix_duplicate_card', id: rowId, detail: `Thẻ ${cid} bị ánh xạ lặp trong ma trận` });
      }
      mappedCardIds.add(cid);
      rowCards.push(card);
    }

    // Check 1: Theory explanation in meaning ONLY
    const meaningText = rowCards.map((c) => c.meaning ?? '').join('\n');
    const meaningTokens = meaningTokenCell
      .replace(/`/g, '')
      .split(';')
      .map((t) => t.trim())
      .filter(Boolean);
    for (const tok of meaningTokens) {
      if (!meaningText.includes(tok)) {
        errors.push({
          kind: 'matrix_missing_in_meaning',
          id: rowId,
          detail: `Token lý thuyết "${tok}" chưa được giải thích trực tiếp trong meaning của [${cardIds.join(', ')}]`,
        });
      }
    }

    // Check 2: Runnable demonstration in exampleFromNotebook ONLY
    const exampleText = rowCards.map((c) => c.exampleFromNotebook ?? '').join('\n');
    const exampleTokens = exampleTokenCell
      .replace(/`/g, '')
      .split(';')
      .map((t) => t.trim())
      .filter(Boolean);
    for (const tok of exampleTokens) {
      if (!exampleText.includes(tok)) {
        errors.push({
          kind: 'matrix_missing_in_example',
          id: rowId,
          detail: `Token thực hành "${tok}" chưa xuất hiện trong exampleFromNotebook của [${cardIds.join(', ')}]`,
        });
      }
    }

    // Check 3: Direct exercise assessment & exercise token coverage
    const rowCardSet = new Set(cardIds);
    const exIds = exerciseCell
      .replace(/`/g, '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s && s !== '-');

    const validExTexts = [];
    if (exIds.length === 0) {
      rowsWithoutExercises.push(rowId);
    } else {
      for (const eid of exIds) {
        const ex = exerciseById.get(eid);
        if (!ex) {
          errors.push({ kind: 'matrix_unknown_exercise', id: rowId, detail: `Bài tập ${eid} không tồn tại` });
          continue;
        }
        const assessesRow = ex.assessedCardIds.some((cid) => rowCardSet.has(cid));
        if (!assessesRow) {
          errors.push({
            kind: 'matrix_unrelated_exercise',
            id: rowId,
            detail: `Bài tập ${eid} không đánh giá trực tiếp thẻ nào trong [${cardIds.join(', ')}] (assesses/prereqs=${JSON.stringify(ex.assessedCardIds)})`,
          });
        }
        validExTexts.push(ex.text);
      }
    }

    const joinedExText = validExTexts.join('\n');
    const untestedTokens = exampleTokens.filter((tok) => !joinedExText.includes(tok));
    if (untestedTokens.length > 0) {
      untestedTokensByRow.push({
        rowId,
        stageOrder,
        level: levelCell,
        testedCount: exampleTokens.length - untestedTokens.length,
        totalTokens: exampleTokens.length,
        untestedTokens,
      });
    }
  }

  for (const b of stageBundles) {
    if (!coveredStages.has(b.stageOrder) && !b.cards.every(isReadingCard)) {
      errors.push({ kind: 'matrix_missing_stage', id: `stage_${b.stageOrder}`, detail: `Ma trận thiếu Stage ${b.stageOrder}` });
    }
  }
  for (const c of allCards) {
    if (!mappedCardIds.has(c.id) && !isReadingCard(c)) {
      errors.push({ kind: 'matrix_unmapped_card', id: c.id, detail: `Thẻ ${c.id} (Stage ${c.stageOrder}) chưa được ánh xạ vào ma trận` });
    }
  }

  const untestedExampleTokensCount = untestedTokensByRow.reduce((sum, r) => sum + r.untestedTokens.length, 0);

  return {
    rowCount: rowLines.length,
    coreRowCount,
    extensionRowCount,
    coveredCardCount: mappedCardIds.size,
    totalCards: allCards.length,
    cardsWithoutExercises,
    rowsWithoutExercises,
    untestedTokensByRow,
    untestedExampleTokensCount,
    errors,
  };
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
    const matrix = runCoverageMatrixAudit(ALL_STAGE_BUNDLES, STAGE_WALKTHROUGHS);
    const titleReviewStage0_1 = titleReview.filter((r) => r.stageOrder <= 1);
    const titleReviewStage2_8 = titleReview.filter((r) => r.stageOrder >= 2);

    const report = {
      summary: {
        totalStages: ALL_STAGE_BUNDLES.length,
        totalCards: quality.cardCount,
        stage0Cards: ALL_STAGE_BUNDLES[0].cards.length,
        stage1Cards: ALL_STAGE_BUNDLES[1].cards.length,
        coverageMatrixRows: `${matrix.rowCount} (Core=${matrix.coreRowCount}, Extension=${matrix.extensionRowCount})`,
        coverageMappedCards: `${matrix.coveredCardCount}/${matrix.totalCards}`,
        coverageMatrixErrors: matrix.errors.length,
        untestedExampleTokensInExercises: matrix.untestedExampleTokensCount,
        cardsWithoutExercises: matrix.cardsWithoutExercises.length,
        titleToContentReviewStage0_1: titleReviewStage0_1.length,
        titleToContentReviewStage2_8: titleReviewStage2_8.length,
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
      coverageMatrix: matrix,
    };

    const jsonMode = process.argv.includes('--json');
    if (jsonMode) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log('=== LEARNER-FIRST CURRICULUM AUDIT SUMMARY ===');
      console.log(JSON.stringify(report.summary, null, 2));
      if (titleReviewStage0_1.length > 0) {
        console.log('\n--- [A1] Title-to-Content Review Queue (Stage 0-1) ---');
        for (const r of titleReviewStage0_1) {
          console.log(`  [${r.cardId}] ${r.term} | missingMeaning=${JSON.stringify(r.missingInMeaning)} | missingExample=${JSON.stringify(r.missingInExample)}`);
        }
      }
      if (titleReviewStage2_8.length > 0) {
        console.log('\n--- [A2] Title-to-Content Review Queue (Stage 2-8, Top 30) ---');
        for (const r of titleReviewStage2_8.slice(0, 30)) {
          console.log(`  [S${r.stageOrder}][${r.cardId}] ${r.term} | missingMeaning=${JSON.stringify(r.missingInMeaning)} | missingExample=${JSON.stringify(r.missingInExample)}`);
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
      if (matrix.errors.length > 0) {
        console.log('\n--- [F] Coverage Matrix Errors ---');
        for (const m of matrix.errors) {
          console.log(`  [${m.kind}][${m.id}] ${m.detail}`);
        }
      }
      if (matrix.untestedTokensByRow.length > 0) {
        console.log('\n--- [G] Untested Example Tokens in Direct Exercises ---');
        for (const u of matrix.untestedTokensByRow) {
          console.log(`  [${u.rowId}][S${u.stageOrder}][${u.level}] tested=${u.testedCount}/${u.totalTokens} | untested=${JSON.stringify(u.untestedTokens)}`);
        }
      }
    }

    const blockingErrors =
      dep.duplicateIds.length +
      dep.brokenPrereqs.length +
      dep.forwardRefs.length +
      dep.sequenceIssues.length +
      reg.length +
      matrix.errors.length +
      // Thẻ đọc hiểu Stage 9 chưa có câu hỏi (sẽ bổ sung sau).
      matrix.cardsWithoutExercises.filter((c) => !String(c.id ?? c).startsWith('u-9-')).length +
      quality.issues.filter((i) =>
        ['non_pure_python_example', 'non_pure_python_question', 'blank_count_mismatch', 'missing_answer_in_choices', 'fb_leak', 'duplicate_options', 'trace_opt_explanation', 'render_bold_mismatch', 'missing_assesses'].includes(i.kind)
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
