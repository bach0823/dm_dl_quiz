import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Grid,
  Layers,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { FlashcardItem, McqQuestion } from '../data/curriculum';
import {
  DIFFICULTY_META,
  NOTEBOOK_META,
  QUESTION_TYPE_META,
  TOPIC_META,
  shuffleDeterministic,
} from '../lib/curriculumHelper';
import type { McqSessionState } from '../lib/storage';
import { CodeBlock } from './CodeBlock';
import { PrerequisitePills } from './PrerequisiteDrawer';
import { renderInlinePrompt } from '../lib/pythonHighlight';

interface McqQuizViewProps {
  questions: McqQuestion[];
  state: McqSessionState;
  onChangeState: (next: McqSessionState) => void;
  onOpenPrerequisite: (card: FlashcardItem) => void;
  onResetFilters: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function McqQuizView({
  questions,
  state,
  onChangeState,
  onOpenPrerequisite,
  onResetFilters,
}: McqQuizViewProps) {
  const [pendingOption, setPendingOption] = useState<number | null>(null);
  const [pendingMultiOptions, setPendingMultiOptions] = useState<number[]>([]);
  const [multiChosenMap, setMultiChosenMap] = useState<Record<string, number[]>>({});
  const [showJumpGrid, setShowJumpGrid] = useState<boolean>(false);
  const optionShuffleSeed = useRef(Math.random().toString(36).slice(2));

  const safeIdx = questions.length === 0 ? 0 : Math.min(state.currentIdx, questions.length - 1);
  const currentQ = questions[safeIdx] ?? null;
  const displayedOptionIndices = useMemo(
    () =>
      currentQ
        ? shuffleDeterministic(
            currentQ.options.map((_, index) => index),
            `${currentQ.id}:${state.roundIndex}:${state.segmentMode}:${optionShuffleSeed.current}`
          )
        : [],
    [currentQ?.id, currentQ?.options.length, state.roundIndex, state.segmentMode]
  );

  useEffect(() => {
    setPendingOption(null);
    setPendingMultiOptions([]);
  }, [currentQ?.id, state.roundIndex, state.segmentMode]);

  const submittedAnswer = currentQ ? state.answersById[currentQ.id] : undefined;
  const isSubmitted = submittedAnswer !== undefined;

  const answeredCount = questions.filter((q) => state.answersById[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => state.answersById[q.id] === q.correctIndex).length;

  const handleSubmit = () => {
    if (!currentQ) return;
    if (currentQ.correctIndices) {
      if (pendingMultiOptions.length === 0) return;
      const expected = [...currentQ.correctIndices].sort((a, b) => a - b);
      const chosen = [...pendingMultiOptions].sort((a, b) => a - b);
      const allCorrect =
        expected.length === chosen.length && expected.every((v, i) => v === chosen[i]);
      setMultiChosenMap((prev) => ({ ...prev, [currentQ.id]: chosen }));
      const storedVal = allCorrect ? currentQ.correctIndex : -1;
      onChangeState({
        ...state,
        currentIdx: safeIdx,
        answersById: { ...state.answersById, [currentQ.id]: storedVal },
      });
      return;
    }
    if (pendingOption === null) return;
    onChangeState({
      ...state,
      currentIdx: safeIdx,
      answersById: { ...state.answersById, [currentQ.id]: pendingOption },
    });
  };

  const handleGoTo = (idx: number) => {
    const bounded = Math.max(0, Math.min(idx, Math.max(0, questions.length - 1)));
    onChangeState({ ...state, currentIdx: bounded });
  };

  const handleNextRound = () => {
    onChangeState({
      ...state,
      roundIndex: (state.roundIndex + 1) % 6,
      currentIdx: 0,
    });
  };

  const handleResetQuizAnswers = () => {
    const nextAnswers = { ...state.answersById };
    for (const q of questions) {
      delete nextAnswers[q.id];
    }
    onChangeState({ ...state, currentIdx: 0, answersById: nextAnswers });
    setPendingOption(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeState({ ...state, segmentMode: false, currentIdx: 0 })}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              !state.segmentMode
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Trắc nghiệm tư duy &amp; chống học vẹt</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeState({ ...state, segmentMode: true, currentIdx: 0 })}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              state.segmentMode
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Ôn bố cục 2 Notebook (123 đoạn)</span>
          </button>
        </div>

        {!state.segmentMode && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={state.includeParameterized}
                onChange={(e) =>
                  onChangeState({ ...state, includeParameterized: e.target.checked, currentIdx: 0 })
                }
                className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
              />
              <span>Biến thể đổi số</span>
            </label>

            {state.includeParameterized && (
              <button
                type="button"
                onClick={handleNextRound}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Lượt biến thể #{state.roundIndex + 1}/6</span>
              </button>
            )}
          </div>
        )}
      </div>

      {questions.length === 0 || !currentQ ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            Không có câu hỏi trắc nghiệm nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 sm:text-sm">
              <span>
                Câu <strong className="text-slate-900">{safeIdx + 1}</strong> / {questions.length}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                Đã làm: <strong className="text-blue-700">{answeredCount}</strong>
              </span>
              <span className="text-slate-300">|</span>
              <span>
                Đúng: <strong className="text-emerald-700">{correctCount}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowJumpGrid((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Bảng câu hỏi</span>
              </button>
              <button
                type="button"
                onClick={handleResetQuizAnswers}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại bộ lọc này</span>
              </button>
            </div>
          </div>

          {showJumpGrid && (
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="mb-2 text-xs font-semibold text-slate-500">
                Chọn nhanh câu hỏi ({questions.length} câu):
              </div>
              <div className="grid max-h-44 grid-cols-6 gap-1.5 overflow-y-auto sm:grid-cols-10 md:grid-cols-12">
                {questions.map((q, idx) => {
                  const ans = state.answersById[q.id];
                  let pill = 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';
                  if (ans !== undefined) {
                    pill =
                      ans === q.correctIndex
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-rose-300 bg-rose-50 text-rose-800';
                  }
                  if (idx === safeIdx) {
                    pill += ' ring-2 ring-blue-600 font-bold';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleGoTo(idx)}
                      className={`rounded-lg border py-1.5 text-xs font-medium transition ${pill}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[currentQ.notebookId].badgeClass}`}>
                {NOTEBOOK_META[currentQ.notebookId].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TOPIC_META[currentQ.topic].pillClass}`}>
                {TOPIC_META[currentQ.topic].label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[currentQ.difficulty].pillClass}`}>
                {DIFFICULTY_META[currentQ.difficulty].label}
              </span>
              {currentQ.questionType && (
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {QUESTION_TYPE_META[currentQ.questionType].label}
                </span>
              )}
              {currentQ.segmentLabel && (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800">
                  {currentQ.segmentLabel}
                </span>
              )}
            </div>

            <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {renderInlinePrompt(currentQ.prompt)}
            </h3>

            {currentQ.prerequisites && currentQ.prerequisites.length > 0 && (
              <div className="mt-3">
                <PrerequisitePills
                  prerequisiteIds={currentQ.prerequisites}
                  onSelectCard={onOpenPrerequisite}
                />
              </div>
            )}

            {currentQ.codeSnippet && (
              <div className="mt-4">
                <CodeBlock code={currentQ.codeSnippet} showLineNumbers />
              </div>
            )}

            {currentQ.correctIndices && (
              <p className="mt-2 text-xs font-bold text-indigo-700">
                Chọn tất cả đáp án đúng
              </p>
            )}

            <div className="mt-4 space-y-2.5">
              {displayedOptionIndices.map((optIdx, displayedIdx) => {
                const opt = currentQ.options[optIdx];
                const isMulti = Boolean(currentQ.correctIndices);
                const isCorrectOpt = isMulti
                  ? currentQ.correctIndices!.includes(optIdx)
                  : optIdx === currentQ.correctIndex;
                const isSelectedPending =
                  !isSubmitted &&
                  (isMulti
                    ? pendingMultiOptions.includes(optIdx)
                    : pendingOption === optIdx);
                const savedMulti =
                  multiChosenMap[currentQ.id] ??
                  (submittedAnswer === currentQ.correctIndex && currentQ.correctIndices
                    ? currentQ.correctIndices
                    : []);
                const isSelectedSubmitted =
                  isSubmitted &&
                  (isMulti ? savedMulti.includes(optIdx) : submittedAnswer === optIdx);

                const isMissedMulti = isMulti && isSubmitted && isCorrectOpt && !isSelectedSubmitted;

                let cardStyle =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                if (isSelectedPending) {
                  cardStyle = 'border-blue-600 bg-blue-50 text-slate-900 ring-1 ring-blue-600';
                } else if (isSubmitted) {
                  if (isMissedMulti) {
                    cardStyle =
                      'border-dashed border-amber-500 bg-amber-50/70 text-amber-950 ring-1 ring-amber-400';
                  } else if (isCorrectOpt) {
                    cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                  } else if (isSelectedSubmitted) {
                    cardStyle = 'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-400';
                  } else {
                    cardStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => {
                      if (isMulti) {
                        setPendingMultiOptions((prev) =>
                          prev.includes(optIdx)
                            ? prev.filter((x) => x !== optIdx)
                            : [...prev, optIdx]
                        );
                      } else {
                        setPendingOption(optIdx);
                      }
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${cardStyle}`}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 bg-white/80 font-mono text-xs font-bold">
                      {isMulti ? (isSelectedPending || isSelectedSubmitted ? '✓' : '') : OPTION_LABELS[displayedIdx]}
                    </span>
                    <span className="flex-1 whitespace-pre-line text-sm leading-relaxed">{renderInlinePrompt(opt)}</span>
                    {isSubmitted && isMissedMulti && (
                      <span className="mt-0.5 shrink-0 rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                        Còn thiếu
                      </span>
                    )}
                    {isSubmitted && isCorrectOpt && !isMissedMulti && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {isSubmitted && isSelectedSubmitted && !isCorrectOpt && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {isSubmitted && (
              <div
                className={`mt-5 rounded-xl border p-4 ${
                  submittedAnswer === currentQ.correctIndex
                    ? 'border-emerald-200 bg-emerald-50/80'
                    : 'border-amber-200 bg-amber-50/80'
                }`}
              >
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                  {submittedAnswer === currentQ.correctIndex ? 'Chính xác' : 'Giải thích đáp án đúng'}
                </div>
                <p className="text-sm leading-relaxed text-slate-800">{renderInlinePrompt(currentQ.explanation)}</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => handleGoTo(safeIdx - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Câu trước</span>
                </button>
                <button
                  type="button"
                  disabled={safeIdx >= questions.length - 1}
                  onClick={() => handleGoTo(safeIdx + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>{isSubmitted ? 'Câu tiếp' : 'Bỏ qua'}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {!isSubmitted ? (
                <button
                  type="button"
                  disabled={
                    currentQ.correctIndices
                      ? pendingMultiOptions.length === 0
                      : pendingOption === null
                  }
                  onClick={handleSubmit}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Kiểm tra đáp án
                </button>
              ) : (
                safeIdx < questions.length - 1 && (
                  <button
                    type="button"
                    onClick={() => handleGoTo(safeIdx + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                  >
                    <span>Sang câu tiếp theo</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
