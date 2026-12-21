import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Grid,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { FillBlankQuestion, FlashcardItem } from '../data/curriculum';
import {
  DIFFICULTY_META,
  NOTEBOOK_META,
  QUESTION_TYPE_META,
  TOPIC_META,
  shuffleDeterministic,
} from '../lib/curriculumHelper';
import type { FillBlankSessionState } from '../lib/storage';
import { CodeBlock } from './CodeBlock';
import { PrerequisitePills } from './PrerequisiteDrawer';

interface FillBlankViewProps {
  questions: FillBlankQuestion[];
  state: FillBlankSessionState;
  onChangeState: (next: FillBlankSessionState) => void;
  onOpenPrerequisite: (card: FlashcardItem) => void;
  onResetFilters: () => void;
}

function normalizeToken(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function FillBlankView({
  questions,
  state,
  onChangeState,
  onOpenPrerequisite,
  onResetFilters,
}: FillBlankViewProps) {
  const [draft, setDraft] = useState<string>('');
  const [multiDrafts, setMultiDrafts] = useState<string[]>([]);
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showJumpGrid, setShowJumpGrid] = useState<boolean>(false);

  const safeIdx = questions.length === 0 ? 0 : Math.min(state.currentIdx, questions.length - 1);
  const currentQ = questions[safeIdx] ?? null;
  const savedResult = currentQ ? state.answersById[currentQ.id] : undefined;
  const isMulti = Boolean(currentQ?.blanks && currentQ.blanks.length > 0);

  useEffect(() => {
    setActiveBlankIdx(0);
    if (currentQ?.blanks && currentQ.blanks.length > 0) {
      const parsed = savedResult?.value ? savedResult.value.split('|').map((s) => s.trim()) : [];
      setMultiDrafts(currentQ.blanks.map((_, i) => parsed[i] ?? ''));
      setDraft('');
    } else {
      setMultiDrafts([]);
      setDraft(savedResult?.value ?? '');
    }
    setShowHint(false);
  }, [currentQ?.id, savedResult?.value]);

  const answeredCount = questions.filter((q) => state.answersById[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => state.answersById[q.id]?.isCorrect).length;

  const checkAnswer = () => {
    if (!currentQ) return;
    if (currentQ.blanks && currentQ.blanks.length > 0) {
      if (!currentQ.blanks.every((_, i) => Boolean((multiDrafts[i] ?? '').trim()))) return;
      const isCorrect = currentQ.blanks.every((slot, i) => {
        const targets = [slot.answer, ...(slot.acceptedAnswers ?? [])].map(normalizeToken);
        return targets.includes(normalizeToken(multiDrafts[i] ?? ''));
      });
      const serialized = currentQ.blanks.map((_, i) => (multiDrafts[i] ?? '').trim()).join(' | ');
      onChangeState({
        ...state,
        currentIdx: safeIdx,
        answersById: {
          ...state.answersById,
          [currentQ.id]: { value: serialized, isCorrect },
        },
      });
      return;
    }

    if (!draft.trim()) return;
    const normalizedInput = normalizeToken(draft);
    const validTargets = [currentQ.answer, ...(currentQ.acceptedAnswers ?? [])].map(normalizeToken);
    const isCorrect = validTargets.includes(normalizedInput);

    onChangeState({
      ...state,
      currentIdx: safeIdx,
      answersById: {
        ...state.answersById,
        [currentQ.id]: { value: draft.trim(), isCorrect },
      },
    });
  };

  const handleGoTo = (idx: number) => {
    const bounded = Math.max(0, Math.min(idx, Math.max(0, questions.length - 1)));
    onChangeState({ ...state, currentIdx: bounded });
  };

  const handleRetryCurrent = () => {
    if (!currentQ) return;
    const nextAnswers = { ...state.answersById };
    delete nextAnswers[currentQ.id];
    onChangeState({ ...state, answersById: nextAnswers });
    setDraft('');
  };

  const handleResetAll = () => {
    const nextAnswers = { ...state.answersById };
    for (const q of questions) delete nextAnswers[q.id];
    onChangeState({ ...state, currentIdx: 0, answersById: nextAnswers });
    setDraft('');
  };

  if (questions.length === 0 || !currentQ) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm font-medium text-slate-600">
          Không có bài điền khuyết nào khớp với bộ lọc hiện tại.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Đặt lại bộ lọc
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 sm:text-sm">
          <span>
            Bài <strong className="text-slate-900">{safeIdx + 1}</strong> / {questions.length}
          </span>
          <span className="text-slate-300">|</span>
          <span>
            Đã kiểm tra: <strong className="text-blue-700">{answeredCount}</strong>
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
            <span>Bảng bài tập</span>
          </button>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Làm lại bộ lọc này</span>
          </button>
        </div>
      </div>

      {showJumpGrid && (
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="grid max-h-40 grid-cols-8 gap-1.5 overflow-y-auto sm:grid-cols-12">
            {questions.map((q, idx) => {
              const res = state.answersById[q.id];
              let pill = 'border-slate-200 bg-slate-50 text-slate-700';
              if (res) {
                pill = res.isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-rose-300 bg-rose-50 text-rose-800';
              }
              if (idx === safeIdx) pill += ' ring-2 ring-blue-600 font-bold';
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
        </div>

        <h3 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
          {currentQ.prompt}
        </h3>

        {currentQ.prerequisites && currentQ.prerequisites.length > 0 && (
          <div className="mt-3">
            <PrerequisitePills
              prerequisiteIds={currentQ.prerequisites}
              onSelectCard={onOpenPrerequisite}
            />
          </div>
        )}

        <div className="mt-4">
          {isMulti ? (
            <CodeBlock
              code={currentQ.codeTemplate}
              highlightBlank
              inlineInput
              blankValues={multiDrafts}
              blankStatuses={
                savedResult
                  ? currentQ.blanks!.map((slot, i) => {
                      const targets = [slot.answer, ...(slot.acceptedAnswers ?? [])].map(normalizeToken);
                      return targets.includes(normalizeToken(multiDrafts[i] ?? ''))
                        ? 'correct'
                        : 'wrong';
                    })
                  : currentQ.blanks!.map(() => 'idle')
              }
              activeBlankIndex={activeBlankIdx}
              blankDisabled={Boolean(savedResult)}
              onBlankFocus={setActiveBlankIdx}
              onMultiBlankChange={(bIdx, val) =>
                setMultiDrafts((prev) => {
                  const next = [...prev];
                  next[bIdx] = val;
                  return next;
                })
              }
              onBlankSubmit={checkAnswer}
              showLineNumbers
            />
          ) : (
            <CodeBlock
              code={currentQ.codeTemplate}
              highlightBlank
              filledBlankValue={draft}
              showLineNumbers
            />
          )}
        </div>

        <div className="mt-4 space-y-3">
          {currentQ.inputMode === 'free-typing' ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600">
                Gõ trực tiếp đáp án vào từng ô trong khung code phía trên
                {currentQ.blanks ? ` (${currentQ.blanks.length} ô)` : ''}.
              </span>
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <HelpCircle className="h-4 w-4" />
                <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-1.5 text-xs font-semibold text-slate-600">
                Chọn nhanh token hoặc tự gõ vào ô:
              </div>
              <div className="flex flex-wrap gap-2">
                {shuffleDeterministic(currentQ.choices, currentQ.id).map((choice) => {
                  const isUsed = isMulti ? multiDrafts.includes(choice) : draft === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={Boolean(savedResult)}
                      onClick={() => {
                        if (isMulti) {
                          const len = currentQ.blanks!.length;
                          const targetIdx =
                            (multiDrafts[activeBlankIdx] ?? '').trim() === ''
                              ? activeBlankIdx
                              : multiDrafts.findIndex((v) => !v.trim()) >= 0
                              ? multiDrafts.findIndex((v) => !v.trim())
                              : activeBlankIdx;
                          setMultiDrafts((prev) => {
                            const next = [...prev];
                            while (next.length < len) next.push('');
                            next[targetIdx] = choice;
                            return next;
                          });
                          setActiveBlankIdx((targetIdx + 1) % len);
                        } else {
                          setDraft(choice);
                        }
                      }}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                        isUsed
                          ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-slate-100'
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!isMulti && (
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={draft}
                disabled={Boolean(savedResult)}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !savedResult) checkAnswer();
                }}
                placeholder="Gõ hoặc chọn đáp án cho chỗ trống ___?___"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-100"
              />
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <HelpCircle className="h-4 w-4" />
                <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
              </button>
            </div>
          )}

          {isMulti && currentQ.inputMode !== 'free-typing' && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <HelpCircle className="h-4 w-4" />
                <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
              </button>
            </div>
          )}

          {showHint && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-900">
              <strong>Gợi ý:</strong> {currentQ.hint}
            </div>
          )}
        </div>

        {savedResult && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              savedResult.isCorrect
                ? 'border-emerald-200 bg-emerald-50/80'
                : 'border-rose-200 bg-rose-50/80'
            }`}
          >
            <div className="mb-1 flex items-center gap-2 text-sm font-bold">
              {savedResult.isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-800">Chính xác!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600" />
                  <span className="text-rose-800">
                    Chưa khớp — Đáp án đúng: <code className="rounded bg-white px-1.5 py-0.5">{currentQ.answer}</code>
                  </span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed text-slate-800">{currentQ.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => handleGoTo(safeIdx - 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Bài trước</span>
            </button>
            <button
              type="button"
              disabled={safeIdx >= questions.length - 1}
              onClick={() => handleGoTo(safeIdx + 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <span>{savedResult ? 'Bài tiếp' : 'Bỏ qua'}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {savedResult && !savedResult.isCorrect && (
              <button
                type="button"
                onClick={handleRetryCurrent}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Thử điền lại
              </button>
            )}
            {!savedResult ? (
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={checkAnswer}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:bg-slate-300"
              >
                Kiểm tra cú pháp
              </button>
            ) : (
              safeIdx < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleGoTo(safeIdx + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
                >
                  <span>Sang bài tiếp theo</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
