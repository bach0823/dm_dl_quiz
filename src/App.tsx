import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Code2,
  Compass,
  CreditCard,
  Filter,
  HelpCircle,
  Map as MapIcon,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import type {
  CardTier,
  DifficultyLevel,
  FlashcardItem,
  NotebookId,
  QuestionType,
  TopicCategory,
} from './data/curriculum';
import {
  DIFFICULTY_META,
  NOTEBOOK_META,
  QUESTION_TYPE_META,
  TIER_META,
  TOPIC_META,
  VISIBLE_TOPIC_KEYS,
  getFilteredFillBlanks,
  getFilteredFlashcards,
  getFilteredMcqs,
  getFilteredWalkthroughs,
} from './lib/curriculumHelper';
import {
  buildRoadmapStages,
  findLessonById,
  findNextRecommendedLesson,
  getNewCardIdsInCompletedLessons,
  migratePathProgress,
} from './lib/roadmap';
import {
  CURRENT_CURRICULUM_VERSION,
  DEFAULT_APP_STATE,
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
  type LearningMode,
  type PersistedAppState,
  type StoredCustomNotebook,
} from './lib/storage';
import { FillBlankView } from './components/FillBlankView';
import { FlashcardView } from './components/FlashcardView';
import { LessonPlayer } from './components/LessonPlayer';
import { McqQuizView } from './components/McqQuizView';
import { PrerequisiteDrawer } from './components/PrerequisiteDrawer';
import { RoadmapView } from './components/RoadmapView';
import { WalkthroughView } from './components/WalkthroughView';

const VALID_SANDBOX_MODES = new Set<LearningMode>([
  'walkthrough',
  'mcq',
  'fill_blank',
  'flashcards',
]);

declare global {
  interface Window {
    __handleAppBack?: () => boolean;
  }
}

function buildRouteHash(
  shellMode: PersistedAppState['shellMode'],
  activeLessonId: string | null,
  activeMode: LearningMode
): string {
  if (shellMode === 'path' && activeLessonId) {
    return `#/lesson/${encodeURIComponent(activeLessonId)}`;
  }
  if (shellMode === 'sandbox') {
    return `#/sandbox/${activeMode}`;
  }
  return '#/';
}

function parseRouteHash(hash: string): {
  shellMode: PersistedAppState['shellMode'];
  activeLessonId: string | null;
  activeMode?: LearningMode;
} {
  if (hash.startsWith('#/lesson/')) {
    const rawId = hash.slice('#/lesson/'.length);
    if (rawId) {
      return { shellMode: 'path', activeLessonId: decodeURIComponent(rawId) };
    }
  }
  if (hash.startsWith('#/sandbox/')) {
    const rawMode = hash.slice('#/sandbox/'.length) as LearningMode;
    if (VALID_SANDBOX_MODES.has(rawMode)) {
      return { shellMode: 'sandbox', activeLessonId: null, activeMode: rawMode };
    }
    return { shellMode: 'sandbox', activeLessonId: null };
  }
  return { shellMode: 'path', activeLessonId: null };
}

export function App() {
  const [state, setState] = useState<PersistedAppState>(DEFAULT_APP_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [activePrereqCard, setActivePrereqCard] = useState<FlashcardItem | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [sandboxSearch, setSandboxSearch] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('codelab-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#09090b' : '#f8fafc');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const isPopStateRef = useRef(false);
  const initialHashSyncedRef = useRef(false);
  const backStateRef = useRef<{
    hasPrereqModal: boolean;
    shellMode: PersistedAppState['shellMode'];
    activeLessonId: string | null;
  }>({ hasPrereqModal: false, shellMode: 'path', activeLessonId: null });

  useEffect(() => {
    let active = true;
    loadPersistedState().then((loaded) => {
      if (!active) return;
      const migratedPath =
        loaded.path.curriculumVersion < CURRENT_CURRICULUM_VERSION
          ? migratePathProgress(
              loaded.path,
              buildRoadmapStages(loaded.path.roundByLesson, 'all', false),
              loaded.flashcardMastery
            )
          : loaded.path;
      const hash = window.location.hash;
      if (hash.startsWith('#/lesson/') || hash.startsWith('#/sandbox/')) {
        const parsed = parseRouteHash(hash);
        setState({
          ...loaded,
          shellMode: parsed.shellMode,
          activeMode: parsed.activeMode ?? loaded.activeMode,
          path: { ...migratedPath, activeLessonId: parsed.activeLessonId },
        });
      } else {
        setState({ ...loaded, path: migratedPath });
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePersistedState(state);
  }, [hydrated, state]);

  // Keep refs updated for Android system back button callback
  useEffect(() => {
    backStateRef.current = {
      hasPrereqModal: activePrereqCard !== null,
      shellMode: state.shellMode,
      activeLessonId: state.path.activeLessonId,
    };
  }, [activePrereqCard, state.shellMode, state.path.activeLessonId]);

  // Sync current navigation view with browser hash history
  useEffect(() => {
    if (!hydrated) return;
    const targetHash = buildRouteHash(
      state.shellMode,
      state.path.activeLessonId,
      state.activeMode
    );
    if (!initialHashSyncedRef.current) {
      initialHashSyncedRef.current = true;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      return;
    }
    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, [hydrated, state.shellMode, state.path.activeLessonId, state.activeMode]);

  // Handle browser Back/Forward (popstate) and Android hardware/gesture Back
  useEffect(() => {
    const onPopState = () => {
      setActivePrereqCard(null);
      const parsed = parseRouteHash(window.location.hash);
      isPopStateRef.current = true;
      setState((prev) => ({
        ...prev,
        shellMode: parsed.shellMode,
        activeMode: parsed.activeMode ?? prev.activeMode,
        path: { ...prev.path, activeLessonId: parsed.activeLessonId },
      }));
    };

    window.addEventListener('popstate', onPopState);
    window.__handleAppBack = () => {
      const snap = backStateRef.current;
      if (snap.hasPrereqModal) {
        setActivePrereqCard(null);
        return true;
      }
      if (snap.shellMode === 'path' && snap.activeLessonId !== null) {
        setState((prev) => ({
          ...prev,
          path: { ...prev.path, activeLessonId: null },
        }));
        return true;
      }
      if (snap.shellMode === 'sandbox') {
        setState((prev) => ({
          ...prev,
          shellMode: 'path',
          path: { ...prev.path, activeLessonId: null },
        }));
        return true;
      }
      return false;
    };

    return () => {
      window.removeEventListener('popstate', onPopState);
      delete window.__handleAppBack;
    };
  }, []);

  const stages = useMemo(
    () =>
      buildRoadmapStages(
        state.path.roundByLesson,
        state.path.roadmapScope,
        state.path.coreOnly
      ),
    [state.path.roundByLesson, state.path.roadmapScope, state.path.coreOnly]
  );

  const newCardIds = useMemo(
    () =>
      getNewCardIdsInCompletedLessons(
        stages,
        state.path.completedLessonIds,
        state.flashcardMastery
      ),
    [stages, state.path.completedLessonIds, state.flashcardMastery]
  );

  const allLessonsFlat = useMemo(() => stages.flatMap((s) => s.lessons), [stages]);

  const nextRecommendedLesson = useMemo(
    () => findNextRecommendedLesson(stages, state.path.completedLessonIds),
    [stages, state.path.completedLessonIds]
  );

  const activeLesson = useMemo(
    () => findLessonById(stages, state.path.activeLessonId),
    [stages, state.path.activeLessonId]
  );

  const nextAfterActiveLesson = useMemo(() => {
    if (!activeLesson) return nextRecommendedLesson;
    const idx = allLessonsFlat.findIndex((l) => l.id === activeLesson.id);
    if (idx >= 0 && idx + 1 < allLessonsFlat.length) {
      return allLessonsFlat[idx + 1];
    }
    return null;
  }, [activeLesson, allLessonsFlat, nextRecommendedLesson]);

  // Sandbox mode datasets (only used when user switches to "Tra cứu & Tự do")
  const filteredWalkthroughs = useMemo(
    () => getFilteredWalkthroughs(state.filters),
    [state.filters]
  );
  const searchTerm = sandboxSearch.trim().toLowerCase();

  const filteredMcqs = useMemo(() => {
    const base = getFilteredMcqs(state.filters, state.mcq);
    if (!searchTerm) return base;
    return base.filter(
      (q) =>
        q.prompt.toLowerCase().includes(searchTerm) ||
        (q.codeSnippet ?? '').toLowerCase().includes(searchTerm) ||
        q.explanation.toLowerCase().includes(searchTerm)
    );
  }, [state.filters, state.mcq, searchTerm]);

  const filteredFillBlanks = useMemo(() => {
    const base = getFilteredFillBlanks(state.filters);
    if (!searchTerm) return base;
    return base.filter(
      (q) =>
        q.prompt.toLowerCase().includes(searchTerm) ||
        q.codeTemplate.toLowerCase().includes(searchTerm) ||
        q.answer.toLowerCase().includes(searchTerm)
    );
  }, [state.filters, searchTerm]);

  const filteredFlashcards = useMemo(() => {
    const base = getFilteredFlashcards(state.filters);
    if (!searchTerm) return base;
    return base.filter(
      (fc) =>
        fc.term.toLowerCase().includes(searchTerm) ||
        fc.signature.toLowerCase().includes(searchTerm) ||
        fc.meaning.toLowerCase().includes(searchTerm)
    );
  }, [state.filters, searchTerm]);

  const hasActiveFilters =
    state.filters.notebook !== 'all' ||
    state.filters.topic !== 'all' ||
    state.filters.difficulty !== 'all' ||
    state.filters.questionType !== 'all' ||
    (state.filters.tier ?? 'all') !== 'all' ||
    searchTerm !== '';

  const resetFilters = () => {
    setSandboxSearch('');
    setState((prev) => ({
      ...prev,
      filters: { ...DEFAULT_APP_STATE.filters },
      mcq: { ...prev.mcq, currentIdx: 0 },
      fillBlank: { ...prev.fillBlank, currentIdx: 0 },
    }));
  };

  const handleClearAllProgress = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3500);
      return;
    }
    await clearPersistedState();
    setState(structuredClone(DEFAULT_APP_STATE));
    setConfirmClear(false);
  };

  const updateFilter = <K extends keyof PersistedAppState['filters']>(
    key: K,
    value: PersistedAppState['filters'][K]
  ) => {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, [key]: value },
      mcq: { ...prev.mcq, currentIdx: 0 },
      fillBlank: { ...prev.fillBlank, currentIdx: 0 },
    }));
  };

  const completedLessonsCount = allLessonsFlat.filter((l) =>
    state.path.completedLessonIds.includes(l.id)
  ).length;
  const totalLessonsCount = allLessonsFlat.length;
  const pathPct =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  const lookupSubTabs: Array<{
    id: LearningMode;
    label: string;
    count: number;
    icon: typeof BookOpen;
  }> = [
    { id: 'flashcards', label: 'Từ khóa', count: filteredFlashcards.length, icon: CreditCard },
    { id: 'mcq', label: 'Trắc nghiệm', count: filteredMcqs.length, icon: HelpCircle },
    { id: 'fill_blank', label: 'Điền khuyết', count: filteredFillBlanks.length, icon: Terminal },
  ];
  const isNotebookSection = state.activeMode === 'walkthrough';

  const handleAddCustomNotebook = (nb: StoredCustomNotebook) => {
    setState((prev) => ({
      ...prev,
      customNotebooks: [...prev.customNotebooks, nb],
    }));
  };

  const handleRemoveCustomNotebook = (id: string) => {
    setState((prev) => ({
      ...prev,
      customNotebooks: prev.customNotebooks.filter((n) => n.id !== id),
      walkthrough: {
        ...prev.walkthrough,
        rawNotebookId:
          prev.walkthrough.rawNotebookId === id ? 'urbansound8k' : prev.walkthrough.rawNotebookId,
      },
    }));
  };

  const handleReplayWithNewNumbers = (baseLessonId: string) => {
    setState((prev) => {
      const targetLesson = activeLesson;
      const nextMcqAnswers = { ...prev.mcq.answersById };
      const nextFillAnswers = { ...prev.fillBlank.answersById };
      if (targetLesson) {
        for (const step of targetLesson.steps) {
          if (step.kind === 'mcq') delete nextMcqAnswers[step.question.id];
          if (step.kind === 'fill_blank' || step.kind === 'reorder' || step.kind === 'code_practice') {
            delete nextFillAnswers[step.question.id];
          }
        }
      }
      const nextRound = ((prev.path.roundByLesson[baseLessonId] ?? 0) + 1) % 6;
      const nextStepKeys = { ...prev.path.stepKeyByLesson };
      if (targetLesson) delete nextStepKeys[targetLesson.id];
      return {
        ...prev,
        mcq: { ...prev.mcq, answersById: nextMcqAnswers },
        fillBlank: { ...prev.fillBlank, answersById: nextFillAnswers },
        path: {
          ...prev.path,
          roundByLesson: { ...prev.path.roundByLesson, [baseLessonId]: nextRound },
          stepIndexByLesson: targetLesson
            ? { ...prev.path.stepIndexByLesson, [targetLesson.id]: 0 }
            : prev.path.stepIndexByLesson,
          stepKeyByLesson: nextStepKeys,
        },
      };
    });
  };

  const roadmapScrollYRef = useRef(0);
  const prevActiveLessonIdRef = useRef<string | null>(state.path.activeLessonId);

  useEffect(() => {
    const prevLessonId = prevActiveLessonIdRef.current;
    const currLessonId = state.path.activeLessonId;
    prevActiveLessonIdRef.current = currLessonId;

    if (hydrated && state.shellMode === 'path' && prevLessonId !== null && currLessonId === null) {
      const targetY = roadmapScrollYRef.current;
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      });
    }
  }, [hydrated, state.shellMode, state.path.activeLessonId]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-zinc-950">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm font-semibold text-slate-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Đang tải lộ trình học...
        </div>
      </div>
    );
  }

  // Distraction-free lesson mode when studying a specific lesson
  const isPlayingLesson = state.shellMode === 'path' && activeLesson !== null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {!isPlayingLesson && (
        <header className="border-b border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm dark:bg-blue-600">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
                    Python & Data Lab
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Học Python nền tảng đến Intermediate; notebook là bài chuyển giao
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, shellMode: 'path' }))}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      state.shellMode === 'path'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <MapIcon className="h-4 w-4" />
                    <span>Lộ trình học</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        shellMode: 'sandbox',
                        path: { ...prev.path, activeLessonId: null },
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      state.shellMode === 'sandbox'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Compass className="h-4 w-4" />
                    <span>Tra cứu &amp; Tự do</span>
                  </button>
                </div>

                <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800 sm:flex">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Lộ trình:</span>
                  <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {completedLessonsCount}/{totalLessonsCount} bài ({pathPct}%)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
                  title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" />
                      <span>Sáng</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-slate-600" />
                      <span>Tối</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleClearAllProgress}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    confirmClear
                      ? 'border-rose-500 bg-rose-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{confirmClear ? 'Xác nhận xóa' : 'Đặt lại'}</span>
                </button>
              </div>
            </div>

            {state.shellMode === 'sandbox' && (
              <nav
                className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800 sm:flex sm:flex-wrap"
                aria-label="Mục tra cứu"
              >
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, activeMode: 'walkthrough' }))}
                  className={`inline-flex items-center justify-between gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition sm:justify-start sm:text-sm ${
                    isNotebookSection
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>Notebook Transfer Lab (2 notebook mẫu .ipynb)</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      activeMode: prev.activeMode === 'walkthrough' ? 'flashcards' : prev.activeMode,
                    }))
                  }
                  className={`inline-flex items-center justify-between gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition sm:justify-start sm:text-sm ${
                    !isNotebookSection
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Search className="h-4 w-4 shrink-0" />
                    <span>Kho Từ khóa &amp; Câu hỏi (Ôn nhanh)</span>
                  </span>
                </button>
              </nav>
            )}
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {state.shellMode === 'path' ? (
          activeLesson ? (
            <LessonPlayer
              lesson={activeLesson}
              nextLesson={nextAfterActiveLesson}
              roadmapScope={state.path.roadmapScope}
              completedLessonIds={state.path.completedLessonIds}
              initialStepIndex={state.path.stepIndexByLesson[activeLesson.id] ?? 0}
              mcqAnswers={state.mcq.answersById}
              fillAnswers={state.fillBlank.answersById}
              flashcardMastery={state.flashcardMastery}
              theme={theme}
              onToggleTheme={toggleTheme}
              onSaveStepIndex={(lessonId, stepIndex, stepKey) =>
                setState((prev) => {
                  const nextStepKeys = { ...prev.path.stepKeyByLesson };
                  if (stepKey) {
                    nextStepKeys[lessonId] = stepKey;
                  }
                  return {
                    ...prev,
                    path: {
                      ...prev.path,
                      stepIndexByLesson: {
                        ...prev.path.stepIndexByLesson,
                        [lessonId]: stepIndex,
                      },
                      stepKeyByLesson: nextStepKeys,
                    },
                  };
                })
              }
              onAnswerMcq={(questionId, optionIdx) =>
                setState((prev) => ({
                  ...prev,
                  mcq: {
                    ...prev.mcq,
                    answersById: { ...prev.mcq.answersById, [questionId]: optionIdx },
                  },
                }))
              }
              onAnswerFill={(questionId, value, isCorrect) =>
                setState((prev) => ({
                  ...prev,
                  fillBlank: {
                    ...prev.fillBlank,
                    answersById: {
                      ...prev.fillBlank.answersById,
                      [questionId]: { value, isCorrect },
                    },
                  },
                }))
              }
              onSetFlashcardMastery={(cardId, status) =>
                setState((prev) => ({
                  ...prev,
                  flashcardMastery: { ...prev.flashcardMastery, [cardId]: status },
                }))
              }
              onMarkWalkthroughVisited={(walkthroughId) =>
                setState((prev) => ({
                  ...prev,
                  walkthrough: {
                    ...prev.walkthrough,
                    visitedIds: prev.walkthrough.visitedIds.includes(walkthroughId)
                      ? prev.walkthrough.visitedIds
                      : [...prev.walkthrough.visitedIds, walkthroughId],
                  },
                }))
              }
              onCompleteLesson={(lessonId) =>
                setState((prev) => {
                  const nextStepKeys = { ...prev.path.stepKeyByLesson };
                  delete nextStepKeys[lessonId];
                  return {
                    ...prev,
                    path: {
                      ...prev.path,
                      completedLessonIds: prev.path.completedLessonIds.includes(lessonId)
                        ? prev.path.completedLessonIds
                        : [...prev.path.completedLessonIds, lessonId],
                      stepIndexByLesson: {
                        ...prev.path.stepIndexByLesson,
                        [lessonId]: 0,
                      },
                      stepKeyByLesson: nextStepKeys,
                    },
                  };
                })
              }
              onReplayWithNewNumbers={handleReplayWithNewNumbers}
              onClearMissedAnswers={(mcqIds, fillIds) =>
                setState((prev) => {
                  const nextMcq = { ...prev.mcq.answersById };
                  for (const id of mcqIds) delete nextMcq[id];
                  const nextFill = { ...prev.fillBlank.answersById };
                  for (const id of fillIds) delete nextFill[id];
                  return {
                    ...prev,
                    mcq: { ...prev.mcq, answersById: nextMcq },
                    fillBlank: { ...prev.fillBlank, answersById: nextFill },
                  };
                })
              }
              onGoToLesson={(lessonId) =>
                setState((prev) => ({
                  ...prev,
                  path: { ...prev.path, activeLessonId: lessonId },
                }))
              }
              onExit={() =>
                setState((prev) => ({
                  ...prev,
                  path: { ...prev.path, activeLessonId: null },
                }))
              }
              onOpenPrerequisite={setActivePrereqCard}
            />
          ) : (
            <RoadmapView
              stages={stages}
              nextLesson={nextRecommendedLesson}
              pathState={state.path}
              flashcardMastery={state.flashcardMastery}
              roadmapScope={state.path.roadmapScope}
              coreOnly={state.path.coreOnly}
              onChangeScope={(scope) =>
                setState((prev) => ({
                  ...prev,
                  path: { ...prev.path, roadmapScope: scope, activeLessonId: null },
                }))
              }
              onToggleCoreOnly={(coreOnly) =>
                setState((prev) => ({
                  ...prev,
                  path: { ...prev.path, coreOnly, activeLessonId: null },
                }))
              }
              onStartLesson={(lessonId) => {
                roadmapScrollYRef.current = window.scrollY;
                setState((prev) => ({
                  ...prev,
                  path: { ...prev.path, activeLessonId: lessonId },
                }));
              }}
            />
          )
        ) : (
          <>
            {!isNotebookSection && (
              <section
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                aria-label="Tìm kiếm & Bộ lọc tra cứu"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={sandboxSearch}
                      onChange={(e) => setSandboxSearch(e.target.value)}
                      placeholder="Tìm từ khóa, hàm hoặc cú pháp (vd: .shape, yield, groupby)..."
                      aria-label="Tìm kiếm trong kho từ khóa và câu hỏi"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400 dark:focus:bg-slate-900 sm:text-sm"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {lookupSubTabs.map((sub) => {
                      const SubIcon = sub.icon;
                      const active = state.activeMode === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setState((prev) => ({ ...prev, activeMode: sub.id }))}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-600 dark:bg-blue-600'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          <SubIcon className="h-3.5 w-3.5" />
                          <span>{sub.label}</span>
                          <span className="font-mono text-[11px] opacity-80">({sub.count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Filter className="h-3.5 w-3.5" />
                    <span>Lọc:</span>
                  </div>

                  <select
                    aria-label="Lọc theo nguồn notebook"
                    value={state.filters.notebook}
                    onChange={(e) => updateFilter('notebook', e.target.value as NotebookId | 'all')}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <option value="all">Tất cả nguồn</option>
                    {(Object.keys(NOTEBOOK_META) as NotebookId[]).map((nbKey) => (
                      <option key={nbKey} value={nbKey}>
                        {NOTEBOOK_META[nbKey].label}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Lọc theo chủ đề"
                    value={state.filters.topic}
                    onChange={(e) => updateFilter('topic', e.target.value as TopicCategory | 'all')}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <option value="all">Tất cả chủ đề</option>
                    {VISIBLE_TOPIC_KEYS.map((topicKey) => (
                      <option key={topicKey} value={topicKey}>
                        {TOPIC_META[topicKey].label}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Lọc theo cấp độ"
                    value={state.filters.difficulty}
                    onChange={(e) =>
                      updateFilter('difficulty', e.target.value as DifficultyLevel | 'all')
                    }
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <option value="all">Tất cả cấp độ</option>
                    {(Object.keys(DIFFICULTY_META) as DifficultyLevel[]).map((diffKey) => (
                      <option key={diffKey} value={diffKey}>
                        {DIFFICULTY_META[diffKey].label}
                      </option>
                    ))}
                  </select>

                  {(state.activeMode === 'mcq' || state.activeMode === 'fill_blank') && (
                    <select
                      aria-label="Lọc theo dạng câu hỏi"
                      value={state.filters.questionType}
                      onChange={(e) =>
                        updateFilter('questionType', e.target.value as QuestionType | 'all')
                      }
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <option value="all">Tất cả dạng tư duy</option>
                      {(Object.keys(QUESTION_TYPE_META) as QuestionType[]).map((qtKey) => (
                        <option key={qtKey} value={qtKey}>
                          {QUESTION_TYPE_META[qtKey].label}
                        </option>
                      ))}
                    </select>
                  )}

                  {state.activeMode === 'flashcards' && (
                    <select
                      aria-label="Lọc theo mức độ cốt lõi"
                      value={state.filters.tier ?? 'all'}
                      onChange={(e) =>
                        updateFilter('tier', e.target.value as CardTier | 'all')
                      }
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <option value="all">Tất cả lộ trình</option>
                      {(Object.keys(TIER_META) as CardTier[]).map((tierKey) => (
                        <option key={tierKey} value={tierKey}>
                          {TIER_META[tierKey].label}
                        </option>
                      ))}
                    </select>
                  )}

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
                    >
                      Đặt lại lọc
                    </button>
                  )}
                </div>
              </section>
            )}

            {state.activeMode === 'walkthrough' && (
              <WalkthroughView
                walkthroughs={filteredWalkthroughs}
                state={state.walkthrough}
                customNotebooks={state.customNotebooks}
                onChangeState={(walkthrough) => setState((prev) => ({ ...prev, walkthrough }))}
                onAddCustomNotebook={handleAddCustomNotebook}
                onRemoveCustomNotebook={handleRemoveCustomNotebook}
                onOpenPrerequisite={setActivePrereqCard}
                onResetFilters={resetFilters}
              />
            )}

            {state.activeMode === 'mcq' && (
              <McqQuizView
                questions={filteredMcqs}
                state={state.mcq}
                onChangeState={(mcq) => setState((prev) => ({ ...prev, mcq }))}
                onOpenPrerequisite={setActivePrereqCard}
                onResetFilters={resetFilters}
              />
            )}

            {state.activeMode === 'fill_blank' && (
              <FillBlankView
                questions={filteredFillBlanks}
                state={state.fillBlank}
                onChangeState={(fillBlank) => setState((prev) => ({ ...prev, fillBlank }))}
                onOpenPrerequisite={setActivePrereqCard}
                onResetFilters={resetFilters}
              />
            )}

            {state.activeMode === 'flashcards' && (
              <FlashcardView
                cards={filteredFlashcards}
                mastery={state.flashcardMastery}
                newCardIds={newCardIds}
                onSetMastery={(cardId, status) =>
                  setState((prev) => ({
                    ...prev,
                    flashcardMastery: { ...prev.flashcardMastery, [cardId]: status },
                  }))
                }
                onResetFilters={resetFilters}
              />
            )}
          </>
        )}
      </main>

      <PrerequisiteDrawer card={activePrereqCard} onClose={() => setActivePrereqCard(null)} />
    </div>
  );
}

export default App;
