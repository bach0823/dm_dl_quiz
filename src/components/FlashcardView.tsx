import { renderCardText } from './CardText';
import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw,
} from 'lucide-react';
import type { FlashcardItem } from '../data/curriculum';
import { DIFFICULTY_META, NOTEBOOK_META, TIER_META, TOPIC_META } from '../lib/curriculumHelper';
import { renderInlinePrompt, renderStructuredCardText } from '../lib/pythonHighlight';
import { DataMechanismBox } from './DataMechanismBox';
import { parseRealWorldLink } from '../lib/realWorldLinkHelper';
import { CodeBlock } from './CodeBlock';
import { ConceptVisual } from './ConceptVisual';

import type { FlashcardMasteryStatus } from '../lib/storage';
import { MASTERY_META, normalizeMasteryStatus } from '../lib/storage';

interface FlashcardViewProps {
  cards: FlashcardItem[];
  mastery: Record<string, FlashcardMasteryStatus>;
  newCardIds?: Set<string>;
  onSetMastery: (cardId: string, status: FlashcardMasteryStatus) => void;
  onResetFilters: () => void;
}

type MasteryFilter = 'all' | 'unmastered' | 'needs_review' | 'known';

export function FlashcardView({
  cards,
  mastery,
  newCardIds,
  onSetMastery,
  onResetFilters,
}: FlashcardViewProps) {
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [revealExampleOutput, setRevealExampleOutput] = useState<boolean>(false);
  const [hasRevealedOutputOnce, setHasRevealedOutputOnce] = useState<boolean>(false);

  const visibleCards = cards.filter((c) => {
    const status = normalizeMasteryStatus(mastery[c.id]);
    if (masteryFilter === 'known') return status === 'mastered';
    if (masteryFilter === 'needs_review') return status === 'needs_review';
    if (masteryFilter === 'unmastered') return status !== 'mastered';
    return true;
  });

  const safeIdx = visibleCards.length === 0 ? 0 : Math.min(currentIdx, visibleCards.length - 1);
  const activeCard = visibleCards[safeIdx] ?? null;

  useEffect(() => {
    setFlipped(false);
    setRevealExampleOutput(false);
    setHasRevealedOutputOnce(false);
  }, [activeCard?.id]);

  const handleMark = (status: FlashcardMasteryStatus) => {
    if (!activeCard) return;
    onSetMastery(activeCard.id, status);
    setFlipped(false);
    if (safeIdx < visibleCards.length - 1) {
      setCurrentIdx(safeIdx + 1);
    }
  };

  const toggleBookmark = () => {
    if (!activeCard) return;
    const currentNorm = normalizeMasteryStatus(mastery[activeCard.id]);
    onSetMastery(
      activeCard.id,
      currentNorm === 'needs_review' ? 'viewed' : 'needs_review'
    );
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeCard) return;
      if (
        e.target instanceof HTMLElement &&
        e.target.closest('button, summary, a, input, select, textarea')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === '1') {
        toggleBookmark();
      } else if (e.key === '2') {
        handleMark('understood');
      } else if (e.key === '3') {
        handleMark('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const knownCount = cards.filter((c) => normalizeMasteryStatus(mastery[c.id]) === 'mastered').length;
  const reviewCount = cards.filter((c) => normalizeMasteryStatus(mastery[c.id]) === 'needs_review').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `Tất cả (${cards.length})` },
              { id: 'unmastered', label: `Chưa thành thạo (${cards.length - knownCount})` },
              { id: 'needs_review', label: `Cần ôn (${reviewCount})` },
              { id: 'known', label: `Thành thạo (${knownCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMasteryFilter(tab.id);
                setCurrentIdx(0);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                masteryFilter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeCard && (
          <div className="text-xs font-semibold text-slate-500">
            Thẻ <strong className="text-slate-900">{safeIdx + 1}</strong> / {visibleCards.length}
            <span className="hidden sm:inline">
              {' '}· Phím tắt:{' '}
              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px]">Space</kbd> lật
            </span>
          </div>
        )}
      </div>

      {visibleCards.length === 0 || !activeCard ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            Không có thẻ nào trong nhóm lọc này.
          </p>
          <button
            type="button"
            onClick={() => {
              setMasteryFilter('all');
              onResetFilters();
            }}
            className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Hiển thị lại tất cả thẻ
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          <div
            onClick={() => setFlipped((v) => !v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.target !== e.currentTarget) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((v) => !v);
              }
            }}
            className="cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[activeCard.notebookId].badgeClass}`}>
                  {NOTEBOOK_META[activeCard.notebookId].label}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TOPIC_META[activeCard.topic].pillClass}`}>
                  {TOPIC_META[activeCard.topic].label}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[activeCard.difficulty].pillClass}`}>
                  {DIFFICULTY_META[activeCard.difficulty].label}
                </span>
                {activeCard.tier && (
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TIER_META[activeCard.tier].pillClass}`}>
                    {TIER_META[activeCard.tier].label}
                  </span>
                )}
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${MASTERY_META[normalizeMasteryStatus(mastery[activeCard.id])].pillClass}`}>
                  {MASTERY_META[normalizeMasteryStatus(mastery[activeCard.id])].label}
                </span>
                {newCardIds?.has(activeCard.id) &&
                  normalizeMasteryStatus(mastery[activeCard.id]) === 'unseen' && (
                    <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      Mới
                    </span>
                  )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark();
                  }}
                  aria-pressed={normalizeMasteryStatus(mastery[activeCard.id]) === 'needs_review'}
                  aria-label={normalizeMasteryStatus(mastery[activeCard.id]) === 'needs_review' ? 'Bỏ đánh dấu cần ôn' : 'Đánh dấu cần ôn'}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                    normalizeMasteryStatus(mastery[activeCard.id]) === 'needs_review'
                      ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      normalizeMasteryStatus(mastery[activeCard.id]) === 'needs_review'
                        ? 'fill-amber-500 text-amber-600'
                        : ''
                    }`}
                  />
                  <span>{normalizeMasteryStatus(mastery[activeCard.id]) === 'needs_review' ? 'Đã lưu ôn' : 'Cần ôn'}</span>
                </button>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{flipped ? 'Mặt sau (Chi tiết)' : 'Mặt trước (Nhấn để lật)'}</span>
                  <span className="sm:hidden">{flipped ? 'Mặt sau' : 'Lật thẻ'}</span>
                </span>
              </div>
            </div>

            {!flipped ? (
              <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {activeCard.term}
                </h3>
                {activeCard.signature && (
                <code className="mt-4 max-w-full whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-sm font-medium text-blue-700">
                  {activeCard.signature}
                </code>
                )}
                <p className="mt-6 text-xs font-medium text-slate-400">
                  {activeCard.exampleFromNotebook ? 'Thử nhớ lại ý nghĩa, ví dụ và lỗi hay gặp trước khi nhấn lật thẻ' : 'Thử tự giải thích ý này trước khi lật thẻ'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeCard.unitCode ? `[${activeCard.unitCode}] ` : ''}
                    {activeCard.term}
                  </h3>
                  <p className="font-mono text-xs text-blue-700">{activeCard.signature}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {activeCard.exampleFromNotebook ? '1. Bản chất & Trực giác' : 'Nội dung'}
                  </div>
                  <div className="text-slate-800">
                    {renderCardText(activeCard.meaning, !activeCard.exampleFromNotebook || activeCard.topic === 'urbansound_reading')}
                  </div>
                </div>

                {activeCard.why && (
                  <details
                    onClick={(e) => e.stopPropagation()}
                    className="group rounded-r-xl border-l-4 border-sky-400 bg-sky-50/60 px-3.5 py-2"
                  >
                    <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-sky-800">
                      2. Tại sao tồn tại? (bấm xem)
                    </summary>
                    <div className="mt-1.5 text-sky-950">
                      {renderStructuredCardText(activeCard.why)}
                    </div>
                  </details>
                )}

                {(() => {
                  if (!activeCard.exampleFromNotebook) return null;
                  const hasOutput = Boolean(activeCard.exampleOutput || activeCard.exampleImage);
                  return (
                    <div className="space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        3. Code ví dụ &amp; Cơ chế
                      </div>
                      <CodeBlock code={activeCard.exampleFromNotebook} compact />
                      {hasOutput && (
                        revealExampleOutput ? (
                          <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 text-emerald-300">
                            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 py-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Output
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setRevealExampleOutput(false);
                                }}
                                className="text-[11px] font-semibold text-slate-400 hover:text-slate-200"
                              >
                                Ẩn Output
                              </button>
                            </div>
                            {activeCard.exampleOutput && (
                              <pre className="code-scroll overflow-x-auto px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
                                {activeCard.exampleOutput}
                              </pre>
                            )}
                            {activeCard.exampleImage && (
                              <div className="border-t border-slate-800/80 bg-white p-2">
                                <img
                                  src={activeCard.exampleImage}
                                  alt={`Biểu đồ minh họa: ${activeCard.term}`}
                                  className="mx-auto max-h-72 w-auto rounded-lg object-contain"
                                  loading="lazy"
                                />
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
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
                      {activeCard.dataMechanism && (!hasOutput || hasRevealedOutputOnce) && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                            Cơ chế từng bước (Trước → Sau)
                          </div>
                          <DataMechanismBox text={activeCard.dataMechanism} />
                        </div>
                      )}
                    </div>
                  );
                })()}

                <div onClick={(e) => e.stopPropagation()}>
                  <ConceptVisual cardId={activeCard.id} />
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>4. Quy tắc ngầm &amp; Bẫy dễ sai</span>
                  </div>
                  <div className="text-amber-950">
                    {renderCardText(activeCard.beginnerGotcha, !activeCard.exampleFromNotebook || activeCard.topic === 'urbansound_reading')}
                  </div>
                </div>

                {activeCard.advancedNote && (
                  <details
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-xl border border-violet-200 bg-violet-50/60 p-3.5"
                  >
                    <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-violet-800">
                      Mở rộng &amp; Ghi chú nâng cao (tùy chọn)
                    </summary>
                    <div className="mt-1.5 text-violet-950">
                      {renderStructuredCardText(activeCard.advancedNote)}
                    </div>
                  </details>
                )}

                {(activeCard.realWorldLink || (activeCard.realWorldRefs && activeCard.realWorldRefs.length > 0)) && (() => {
                  const { cleanText, refs } = parseRealWorldLink(
                    activeCard.realWorldLink ?? '',
                    activeCard.realWorldRefs
                  );
                  return (
                    <details
                      key={`${activeCard.id}-rw`}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5"
                    >
                      <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        {refs.length > 0
                          ? '5. Liên hệ Notebook (mở rộng tùy chọn)'
                          : '5. Liên hệ thực tế & Notebook (mở rộng tùy chọn)'}
                      </summary>
                      {cleanText && (
                        <p className="mt-1.5 text-sm leading-relaxed text-emerald-950">
                          {renderInlinePrompt(cleanText)}
                        </p>
                      )}
                    </details>
                  );
                })()}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIdx(safeIdx - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Thẻ trước</span>
              </button>
              <button
                type="button"
                disabled={safeIdx >= visibleCards.length - 1}
                onClick={() => setCurrentIdx(safeIdx + 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <span>Thẻ sau</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleMark('understood')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-indigo-50 px-3.5 py-2.5 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100"
              >
                <span>Đã hiểu<span className="hidden sm:inline"> (2)</span></span>
              </button>
              <button
                type="button"
                onClick={() => handleMark('mastered')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Check className="h-4 w-4" />
                <span>Thành thạo<span className="hidden sm:inline"> (3)</span></span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
