import type { NotebookCell } from '../data/extractedNotebooks';
import type { CardTier, DifficultyLevel, NotebookId, QuestionType, TopicCategory } from '../data/curriculum';

export const CURRENT_CURRICULUM_VERSION = 2;

export type ShellMode = 'path' | 'sandbox';
export type LearningMode = 'walkthrough' | 'mcq' | 'fill_blank' | 'flashcards';

export interface StoredCustomNotebook {
  id: string;
  title: string;
  fileName: string;
  description: string;
  cells: NotebookCell[];
}

export interface AppFilters {
  notebook: NotebookId | 'all';
  topic: TopicCategory | 'all';
  difficulty: DifficultyLevel | 'all';
  questionType: QuestionType | 'all';
  tier?: CardTier | 'all';
}

export interface McqSessionState {
  roundIndex: number;
  segmentMode: boolean;
  includeParameterized: boolean;
  currentIdx: number;
  answersById: Record<string, number>;
}

export interface FillBlankSessionState {
  currentIdx: number;
  answersById: Record<string, { value: string; isCorrect: boolean }>;
}

export interface WalkthroughSessionState {
  selectedWalkthroughId: string;
  viewTab: 'annotated' | 'raw_cells';
  rawNotebookId: string;
  rawCellIndex: number;
  visitedIds: string[];
}

export type RoadmapScope = 'all' | 'income_prediction' | 'urbansound8k';

export interface PathProgressState {
  roadmapScope: RoadmapScope;
  coreOnly: boolean;
  activeLessonId: string | null;
  completedLessonIds: string[];
  stepIndexByLesson: Record<string, number>;
  stepKeyByLesson: Record<string, string>;
  roundByLesson: Record<string, number>;
  curriculumVersion: number;
}

export type FlashcardMasteryStatus =
  | 'viewed'
  | 'understood'
  | 'needs_review'
  | 'mastered'
  | 'known'
  | 'learning';

export type NormalizedMasteryStatus =
  | 'unseen'
  | 'viewed'
  | 'understood'
  | 'needs_review'
  | 'mastered';

export function normalizeMasteryStatus(
  status: FlashcardMasteryStatus | undefined
): NormalizedMasteryStatus {
  if (!status) return 'unseen';
  if (status === 'known' || status === 'mastered') return 'mastered';
  if (status === 'learning' || status === 'needs_review') return 'needs_review';
  if (status === 'understood') return 'understood';
  if (status === 'viewed') return 'viewed';
  return 'unseen';
}

export const MASTERY_META: Record<
  NormalizedMasteryStatus,
  { label: string; pillClass: string }
> = {
  unseen: {
    label: 'Chưa xem',
    pillClass: 'border-slate-200 bg-slate-100 text-slate-600',
  },
  viewed: {
    label: 'Đã xem',
    pillClass: 'border-sky-200 bg-sky-50 text-sky-700',
  },
  understood: {
    label: 'Đã hiểu',
    pillClass: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  },
  needs_review: {
    label: 'Cần ôn lại',
    pillClass: 'border-amber-300 bg-amber-50 text-amber-800',
  },
  mastered: {
    label: 'Đã thành thạo',
    pillClass: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  },
};

export interface PersistedAppState {
  shellMode: ShellMode;
  activeMode: LearningMode;
  filters: AppFilters;
  mcq: McqSessionState;
  fillBlank: FillBlankSessionState;
  flashcardMastery: Record<string, FlashcardMasteryStatus>;
  walkthrough: WalkthroughSessionState;
  path: PathProgressState;
  customNotebooks: StoredCustomNotebook[];
}

export const DEFAULT_APP_STATE: PersistedAppState = {
  shellMode: 'path',
  activeMode: 'walkthrough',
  filters: {
    notebook: 'all',
    topic: 'all',
    difficulty: 'all',
    questionType: 'all',
    tier: 'all',
  },
  mcq: {
    roundIndex: 0,
    segmentMode: false,
    includeParameterized: true,
    currentIdx: 0,
    answersById: {},
  },
  fillBlank: {
    currentIdx: 0,
    answersById: {},
  },
  flashcardMastery: {},
  walkthrough: {
    selectedWalkthroughId: '',
    viewTab: 'annotated',
    rawNotebookId: 'urbansound8k',
    rawCellIndex: 0,
    visitedIds: [],
  },
  path: {
    roadmapScope: 'all',
    coreOnly: false,
    activeLessonId: null,
    completedLessonIds: [],
    stepIndexByLesson: {},
    stepKeyByLesson: {},
    roundByLesson: {},
    curriculumVersion: CURRENT_CURRICULUM_VERSION,
  },
  customNotebooks: [],
};

const DB_NAME = 'dl_dm_quiz_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';
const STATE_KEY = 'persisted_app_state_v1';

const memoryFallback = new Map<string, PersistedAppState>();

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB open error'));
  });
}

function mergeWithDefaults(raw: Partial<PersistedAppState> | undefined | null): PersistedAppState {
  if (!raw) return structuredClone(DEFAULT_APP_STATE);
  return {
    shellMode: raw.shellMode ?? DEFAULT_APP_STATE.shellMode,
    activeMode: raw.activeMode ?? DEFAULT_APP_STATE.activeMode,
    filters: { ...DEFAULT_APP_STATE.filters, ...(raw.filters ?? {}) },
    mcq: {
      ...DEFAULT_APP_STATE.mcq,
      ...(raw.mcq ?? {}),
      answersById: { ...(raw.mcq?.answersById ?? {}) },
    },
    fillBlank: {
      ...DEFAULT_APP_STATE.fillBlank,
      ...(raw.fillBlank ?? {}),
      answersById: { ...(raw.fillBlank?.answersById ?? {}) },
    },
    flashcardMastery: { ...(raw.flashcardMastery ?? {}) },
    walkthrough: {
      ...DEFAULT_APP_STATE.walkthrough,
      ...(raw.walkthrough ?? {}),
      visitedIds: Array.isArray(raw.walkthrough?.visitedIds) ? [...raw.walkthrough.visitedIds] : [],
    },
    path: {
      roadmapScope:
        raw.path?.roadmapScope === 'income_prediction' ||
        raw.path?.roadmapScope === 'urbansound8k'
          ? raw.path.roadmapScope
          : 'all',
      coreOnly: Boolean(raw.path?.coreOnly),
      activeLessonId: raw.path?.activeLessonId ?? null,
      completedLessonIds: Array.isArray(raw.path?.completedLessonIds)
        ? [...raw.path.completedLessonIds]
        : [],
      stepIndexByLesson: { ...(raw.path?.stepIndexByLesson ?? {}) },
      stepKeyByLesson: { ...(raw.path?.stepKeyByLesson ?? {}) },
      roundByLesson: { ...(raw.path?.roundByLesson ?? {}) },
      curriculumVersion:
        typeof raw.path?.curriculumVersion === 'number' ? raw.path.curriculumVersion : 1,
    },
    customNotebooks: Array.isArray(raw.customNotebooks) ? raw.customNotebooks : [],
  };
}

export async function loadPersistedState(): Promise<PersistedAppState> {
  try {
    const db = await openDb();
    return await new Promise<PersistedAppState>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        resolve(mergeWithDefaults(req.result as Partial<PersistedAppState> | undefined));
      };
      req.onerror = () => {
        resolve(mergeWithDefaults(memoryFallback.get(STATE_KEY)));
      };
    });
  } catch {
    return mergeWithDefaults(memoryFallback.get(STATE_KEY));
  }
}

export async function savePersistedState(state: PersistedAppState): Promise<void> {
  memoryFallback.set(STATE_KEY, state);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error ?? new Error('IndexedDB write error'));
    });
  } catch {
    // Keep in-memory fallback when IndexedDB is blocked
  }
}

export async function clearPersistedState(): Promise<void> {
  memoryFallback.delete(STATE_KEY);
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // Ignore cleanup errors
  }
}
