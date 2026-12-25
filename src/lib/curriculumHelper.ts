import {
  STAGE_FILL_BLANKS,
  STAGE_FLASHCARDS,
  STAGE_MCQS,
  STAGE_REORDERS,
  STAGE_WALKTHROUGHS,
  buildFullCellSegmentMcqs,
  generateParameterizedRoundMcqs,
  type CardTier,
  type CellWalkthrough,
  type DifficultyLevel,
  type FillBlankQuestion,
  type FlashcardItem,
  type McqQuestion,
  type NotebookId,
  type QuestionType,
  type ReorderQuestion,
  type TopicCategory,
} from '../data/curriculum';
import type { AppFilters } from './storage';

export const ALL_FLASHCARDS: FlashcardItem[] = [...STAGE_FLASHCARDS];

export const FLASHCARD_MAP: Map<string, FlashcardItem> = new Map(
  ALL_FLASHCARDS.map((fc) => [fc.id, fc]),
);

export const ALL_STATIC_MCQS: McqQuestion[] = [...STAGE_MCQS];

export const ALL_REORDER_QUESTIONS: ReorderQuestion[] = [...STAGE_REORDERS];

export const ALL_FILL_BLANKS: FillBlankQuestion[] = [...STAGE_FILL_BLANKS];

export const ALL_WALKTHROUGHS: CellWalkthrough[] = [...STAGE_WALKTHROUGHS];

export const VISIBLE_TOPIC_KEYS: TopicCategory[] = [
  'python_core',
  'python_intermediate',
  'numpy_math',
  'matplotlib_viz',
  'pandas_dm',
  'seaborn_viz',
  'sklearn_ml',
  'librosa_audio',
  'pytorch_cnn',
  'urbansound_reading',
];

export const SEGMENT_LAYOUT_MCQS: McqQuestion[] = buildFullCellSegmentMcqs();

export const TOPIC_META: Record<TopicCategory, { label: string; short: string; pillClass: string }> = {
  python_core: {
    label: 'GĐ 0: Python Nền tảng',
    short: 'Python Nền tảng',
    pillClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
  python_intermediate: {
    label: 'GĐ 1: Python Intermediate',
    short: 'Python Int & OOP',
    pillClass: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
  },
  numpy_math: {
    label: 'GĐ 2: NumPy & Toán nền',
    short: 'NumPy',
    pillClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  matplotlib_viz: {
    label: 'GĐ 3: Matplotlib',
    short: 'Matplotlib',
    pillClass: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  pandas_dm: {
    label: 'GĐ 4: Pandas & DM',
    short: 'Pandas',
    pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  seaborn_viz: {
    label: 'GĐ 5: Seaborn & EDA',
    short: 'Seaborn',
    pillClass: 'bg-lime-50 text-lime-800 border-lime-200 dark:bg-lime-950/60 dark:text-lime-300 dark:border-lime-800',
  },
  sklearn_ml: {
    label: 'GĐ 6: Scikit-learn & SciPy',
    short: 'Sklearn & SciPy',
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  librosa_audio: {
    label: 'GĐ 7: Librosa Audio',
    short: 'Librosa',
    pillClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  },
  pytorch_cnn: {
    label: 'GĐ 8: PyTorch Deep Learning',
    short: 'PyTorch',
    pillClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
  urbansound_reading: {
    label: 'GĐ 9: Đọc hiểu UrbanSound8K',
    short: 'Đọc hiểu UrbanSound',
    pillClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  },
  python_bridge: {
    label: 'Python Bridge',
    short: 'Python cơ bản',
    pillClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
};

export const DIFFICULTY_META: Record<DifficultyLevel, { label: string; pillClass: string; order: number }> = {
  basic: {
    label: 'Cơ bản',
    pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    order: 0,
  },
  intermediate: {
    label: 'Trung cấp',
    pillClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    order: 1,
  },
  advanced: {
    label: 'Nâng cao',
    pillClass: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
    order: 2,
  },
};

export const TIER_META: Record<CardTier, { label: string; pillClass: string }> = {
  core: {
    label: 'Cốt lõi',
    pillClass: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  },
  later: {
    label: 'Học sau',
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
};

export const NOTEBOOK_META: Record<NotebookId, { label: string; badgeClass: string }> = {
  urbansound8k: { label: 'UrbanSound8K CNN', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' },
  income_prediction: { label: 'Income Prediction', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' },
  shared: { label: 'Dùng chung 2 notebook', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800' },
  general: { label: 'Bài tập mở rộng', badgeClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800' },
};

export const QUESTION_TYPE_META: Record<QuestionType, { label: string; hint: string }> = {
  concept: { label: 'Khái niệm', hint: 'Hiểu bản chất hàm & API' },
  trace: { label: 'Trace Shape / Giá trị', hint: 'Tính toán giá trị & tensor shape' },
  spot_bug: { label: 'Tìm lỗi sai', hint: 'Nhận diện bug hay gặp khi đọc/sửa code' },
  confusable: { label: 'Phân biệt dễ nhầm', hint: 'So sánh 2 hàm/tham số dễ lẫn' },
};

/**
 * Interleave items across notebooks/topics inside each difficulty tier so learners
 * progress from basic -> intermediate -> advanced without clustering identical files together.
 */
export function interleaveByDifficultyAndSource<
  T extends { difficulty: DifficultyLevel; notebookId: NotebookId; topic: TopicCategory }
>(items: T[]): T[] {
  const tiers: DifficultyLevel[] = ['basic', 'intermediate', 'advanced'];
  const result: T[] = [];

  for (const tier of tiers) {
    const tierItems = items.filter((item) => item.difficulty === tier);
    const buckets = new Map<string, T[]>();
    for (const item of tierItems) {
      const key = `${item.notebookId}:${item.topic}`;
      const list = buckets.get(key);
      if (list) {
        list.push(item);
      } else {
        buckets.set(key, [item]);
      }
    }
    const keys = Array.from(buckets.keys());
    let hasMore = true;
    while (hasMore) {
      hasMore = false;
      for (const key of keys) {
        const list = buckets.get(key);
        if (list && list.length > 0) {
          result.push(list.shift()!);
          hasMore = true;
        }
      }
    }
  }

  return result;
}

function resolveTopicFilter(topic: AppFilters['topic']): AppFilters['topic'] {
  return topic === 'python_bridge' ? 'all' : topic;
}

export function getFilteredMcqs(
  filters: AppFilters,
  options: { roundIndex: number; segmentMode: boolean; includeParameterized: boolean }
): McqQuestion[] {
  const effectiveTopic = resolveTopicFilter(filters.topic);
  if (options.segmentMode) {
    return SEGMENT_LAYOUT_MCQS.filter((q) => {
      if (filters.notebook !== 'all' && q.notebookId !== filters.notebook) return false;
      if (effectiveTopic !== 'all' && q.topic !== effectiveTopic) return false;
      if (filters.difficulty !== 'all' && q.difficulty !== filters.difficulty) return false;
      return true;
    });
  }

  const paramQuestions = options.includeParameterized ? generateParameterizedRoundMcqs(options.roundIndex) : [];
  const combined = [...paramQuestions, ...ALL_STATIC_MCQS];

  const filtered = combined.filter((q) => {
    if (filters.notebook !== 'all' && q.notebookId !== filters.notebook) return false;
    if (effectiveTopic !== 'all' && q.topic !== effectiveTopic) return false;
    if (filters.difficulty !== 'all' && q.difficulty !== filters.difficulty) return false;
    if (filters.questionType !== 'all' && (q.questionType ?? 'concept') !== filters.questionType) return false;
    return true;
  });

  return interleaveByDifficultyAndSource(filtered);
}

export function getFilteredFillBlanks(filters: AppFilters): FillBlankQuestion[] {
  const effectiveTopic = resolveTopicFilter(filters.topic);
  const filtered = ALL_FILL_BLANKS.filter((q) => {
    if (filters.notebook !== 'all' && q.notebookId !== filters.notebook) return false;
    if (effectiveTopic !== 'all' && q.topic !== effectiveTopic) return false;
    if (filters.difficulty !== 'all' && q.difficulty !== filters.difficulty) return false;
    if (filters.questionType !== 'all' && (q.questionType ?? 'concept') !== filters.questionType) return false;
    return true;
  });
  return interleaveByDifficultyAndSource(filtered);
}

export function getFilteredFlashcards(filters: AppFilters): FlashcardItem[] {
  const effectiveTopic = resolveTopicFilter(filters.topic);
  const filtered = ALL_FLASHCARDS.filter((fc) => {
    if (filters.notebook !== 'all' && fc.notebookId !== filters.notebook) return false;
    if (effectiveTopic !== 'all' && fc.topic !== effectiveTopic) return false;
    if (filters.difficulty !== 'all' && fc.difficulty !== filters.difficulty) return false;
    if (filters.tier && filters.tier !== 'all' && (fc.tier ?? 'core') !== filters.tier) return false;
    return true;
  });
  return interleaveByDifficultyAndSource(filtered);
}

export function getFilteredWalkthroughs(filters: AppFilters): CellWalkthrough[] {
  const effectiveTopic = resolveTopicFilter(filters.topic);
  const filtered = ALL_WALKTHROUGHS.filter((wt) => {
    if (filters.notebook !== 'all' && filters.notebook !== 'shared' && wt.notebookId !== filters.notebook) return false;
    if (effectiveTopic !== 'all' && wt.topic !== effectiveTopic) return false;
    if (filters.difficulty !== 'all' && wt.difficulty !== filters.difficulty) return false;
    return true;
  });
  return [...filtered].sort(
    (a, b) => DIFFICULTY_META[a.difficulty].order - DIFFICULTY_META[b.difficulty].order
  );
}

/**
 * Deterministic Fisher-Yates shuffle seeded by question ID so fill-blank
 * answer chips never cluster at index 0.
 */
export function shuffleDeterministic<T>(items: readonly T[], seedKey: string): T[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;
  let h = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    h ^= seedKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
