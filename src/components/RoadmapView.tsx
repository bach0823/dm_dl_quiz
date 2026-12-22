import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { DIFFICULTY_META, TOPIC_META } from '../lib/curriculumHelper';
import {
  countNewCardsInCompletedLesson,
  type RoadmapLesson,
  type RoadmapStage,
} from '../lib/roadmap';
import type { FlashcardMasteryStatus, PathProgressState, RoadmapScope } from '../lib/storage';

const SCOPE_OPTIONS: Array<{
  value: RoadmapScope;
  label: string;
  desc: string;
}> = [
  { value: 'all', label: 'Đầy đủ', desc: 'Tất cả 9 chặng (Python Nền tảng → Intermediate & Ứng dụng DS/ML/DL)' },
  { value: 'income_prediction', label: 'Chuyển giao NB 1 (Income Prediction)', desc: 'Lọc các bài liên quan bài chuyển giao NB 1' },
  { value: 'urbansound8k', label: 'Chuyển giao NB 2 (UrbanSound8K CNN)', desc: 'Lọc các bài liên quan bài chuyển giao NB 2' },
];

interface RoadmapViewProps {
  stages: RoadmapStage[];
  nextLesson: RoadmapLesson | null;
  pathState: PathProgressState;
  flashcardMastery: Record<string, FlashcardMasteryStatus>;
  roadmapScope: RoadmapScope;
  coreOnly: boolean;
  onChangeScope: (scope: RoadmapScope) => void;
  onToggleCoreOnly: (coreOnly: boolean) => void;
  onStartLesson: (lessonId: string) => void;
}

function summarizeSteps(lesson: RoadmapLesson) {
  let fc = 0;
  let wt = 0;
  let quiz = 0;
  for (const step of lesson.steps) {
    if (step.kind === 'flashcard') fc += 1;
    else if (step.kind === 'walkthrough') wt += 1;
    else quiz += 1;
  }
  const minutes = Math.max(2, Math.round(lesson.steps.length * 0.75));
  return { fc, wt, quiz, minutes };
}

export function RoadmapView({
  stages,
  nextLesson,
  pathState,
  flashcardMastery,
  roadmapScope,
  coreOnly,
  onChangeScope,
  onToggleCoreOnly,
  onStartLesson,
}: RoadmapViewProps) {
  const completedSet = new Set(pathState.completedLessonIds);
  const totalLessons = stages.reduce((acc, s) => acc + s.lessons.length, 0);
  const completedCount = stages.reduce(
    (acc, s) => acc + s.lessons.filter((l) => completedSet.has(l.id)).length,
    0
  );
  const allCompleted = totalLessons > 0 && completedCount === totalLessons;

  const nextSummary = nextLesson ? summarizeSteps(nextLesson) : null;
  const nextSavedStep = nextLesson ? pathState.stepIndexByLesson[nextLesson.id] ?? 0 : 0;

  return (
    <div className="space-y-6">
      {nextLesson && nextSummary && (
        <section className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 text-white shadow-md sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{allCompleted ? 'Ôn tập lại lộ trình' : 'Bài tiếp theo của bạn'}</span>
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-200">
                  Chặng {nextLesson.stageOrder} · {DIFFICULTY_META[nextLesson.difficulty].label}
                </span>
              </div>

              <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Bài {nextLesson.code}: {nextLesson.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                {nextLesson.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-blue-300" />
                  {nextSummary.fc > 0 && `${nextSummary.fc} Từ khóa · `}
                  {nextSummary.wt > 0 && `${nextSummary.wt} Đọc code · `}
                  {nextSummary.quiz} Câu thực hành
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-emerald-300" />
                  ~{nextSummary.minutes} phút
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onStartLesson(nextLesson.id)}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 px-6 py-4 text-base font-bold text-white shadow-lg transition hover:bg-blue-500 active:scale-[0.99] sm:w-auto"
              >
                <Play className="h-5 w-5 fill-current" />
                <span>
                  {nextSavedStep > 0 && !completedSet.has(nextLesson.id)
                    ? `Học tiếp (Bước ${nextSavedStep + 1}/${nextLesson.steps.length})`
                    : 'Bắt đầu học ngay'}
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Phạm vi lộ trình học">
              {SCOPE_OPTIONS.map((opt) => {
                const active = roadmapScope === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    title={opt.desc}
                    onClick={() => onChangeScope(opt.value)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="h-4 w-px bg-slate-200 hidden sm:block" />

            <div className="flex items-center gap-1.5" role="group" aria-label="Chế độ đường học">
              <button
                type="button"
                aria-pressed={!coreOnly}
                onClick={() => onToggleCoreOnly(false)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  !coreOnly
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                Tất cả thẻ
              </button>
              <button
                type="button"
                aria-pressed={coreOnly}
                title="Chỉ hiển thị thẻ Cốt lõi và bài tập không phụ thuộc thẻ Học sau"
                onClick={() => onToggleCoreOnly(true)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  coreOnly
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                Đường học Cốt lõi
              </button>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {coreOnly
              ? 'Chỉ hiện thẻ Cốt lõi & câu hỏi liên quan'
              : SCOPE_OPTIONS.find((o) => o.value === roadmapScope)?.desc}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            {roadmapScope === 'all'
              ? `Lộ trình ${stages.length} chặng (Python Nền tảng → Intermediate & Ứng dụng DS/ML/DL; notebook là bài chuyển giao)`
              : roadmapScope === 'income_prediction'
                ? `Lộ trình lọc theo bài chuyển giao NB 1 · ${stages.length} chặng (${totalLessons} bài)`
                : `Lộ trình lọc theo bài chuyển giao NB 2 · ${stages.length} chặng (${totalLessons} bài)`}
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            Hoàn thành {completedCount}/{totalLessons} bài học
          </span>
        </div>

        <div className="space-y-5">
          {stages.map((stage) => {
            const stageCompletedCount = stage.lessons.filter((l) => completedSet.has(l.id)).length;
            const stageDone =
              stage.lessons.length > 0 && stageCompletedCount === stage.lessons.length;
            const topicMeta = TOPIC_META[stage.topic];

            return (
              <div
                key={stage.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-4 flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold ${
                          stageDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        {stage.order}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${topicMeta.pillClass}`}
                      >
                        {topicMeta.label}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          stage.order <= 1
                            ? 'border-blue-200 bg-blue-50 text-blue-800'
                            : 'border-amber-200 bg-amber-50 text-amber-800'
                        }`}
                      >
                        {stage.order <= 1 ? 'Lõi Python' : 'Mở rộng DS/ML/DL'}
                      </span>
                      {stage.order === 1 && stageDone && (
                        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800">
                          Đạt mốc Python Intermediate
                        </span>
                      )}
                      {stageDone && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Xong chặng
                        </span>
                      )}
                    </div>
                    <h4 className="text-lg font-extrabold text-slate-900">{stage.title}</h4>
                    <p className="text-sm text-slate-600">{stage.description}</p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      <span>Đầu ra: {stage.outcome}</span>
                    </p>
                  </div>

                  <div className="shrink-0 text-xs font-semibold text-slate-500">
                    {stageCompletedCount}/{stage.lessons.length} bài xong
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {stage.lessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const isNext = nextLesson?.id === lesson.id && !isDone;
                    const savedStep = pathState.stepIndexByLesson[lesson.id] ?? 0;
                    const inProgress = !isDone && savedStep > 0;
                    const newCardsCount = countNewCardsInCompletedLesson(
                      lesson,
                      pathState.completedLessonIds,
                      flashcardMastery
                    );
                    const info = summarizeSteps(lesson);

                    let cardBorder =
                      'border-slate-200 bg-slate-50/40 hover:border-blue-400 hover:bg-blue-50/30';
                    if (isNext) {
                      cardBorder =
                        'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500/30 hover:bg-blue-50';
                    } else if (isDone) {
                      cardBorder =
                        'border-emerald-200 bg-emerald-50/40 hover:border-emerald-400';
                    }

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onStartLesson(lesson.id)}
                        className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition ${cardBorder}`}
                      >
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-xs font-bold text-slate-500">
                                Bài {lesson.code}
                              </span>
                              {lesson.isModuleQuiz && (
                                <span className="rounded-full border border-purple-200 bg-purple-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                                  Module Quiz
                                </span>
                              )}
                              {lesson.title.includes('[Mở rộng]') && (
                                <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                                  Mở rộng
                                </span>
                              )}
                            </div>
                            {isDone ? (
                              <div className="flex flex-wrap items-center gap-1">
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Đã xong
                                </span>
                                {newCardsCount > 0 && (
                                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                                    {newCardsCount} thẻ mới
                                  </span>
                                )}
                              </div>
                            ) : isNext || inProgress ? (
                              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                                {inProgress
                                  ? `Đang học (${savedStep + 1}/${lesson.steps.length})`
                                  : 'Tiếp theo'}
                              </span>
                            ) : (
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_META[lesson.difficulty].pillClass}`}
                              >
                                {DIFFICULTY_META[lesson.difficulty].label}
                              </span>
                            )}
                          </div>

                          <h5 className="text-sm font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                            {lesson.title}
                          </h5>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                            {lesson.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-[11px] font-semibold text-slate-500">
                          <span>
                            {lesson.steps.length} bước · ~{info.minutes}p
                          </span>
                          <span className="inline-flex items-center gap-1 text-blue-700">
                            {isDone ? 'Ôn lại' : inProgress ? 'Học tiếp' : 'Vào học'}
                            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
