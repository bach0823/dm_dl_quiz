import { renderCardText } from './CardText';
import { useEffect, useState } from 'react';
import { BookOpen, X, AlertTriangle } from 'lucide-react';
import type { FlashcardItem } from '../data/curriculum';
import { DIFFICULTY_META, FLASHCARD_MAP, TIER_META, TOPIC_META } from '../lib/curriculumHelper';
import { parseRealWorldLink } from '../lib/realWorldLinkHelper';
import { renderInlinePrompt, renderStructuredCardText } from '../lib/pythonHighlight';
import { CodeBlock } from './CodeBlock';
import { ConceptVisual } from './ConceptVisual';
import { DataMechanismBox } from './DataMechanismBox';

interface PrerequisitePillsProps {
  prerequisiteIds?: string[];
  onSelectCard: (card: FlashcardItem) => void;
}

export function PrerequisitePills({ prerequisiteIds, onSelectCard }: PrerequisitePillsProps) {
  if (!prerequisiteIds || prerequisiteIds.length === 0) return null;

  const resolvedCards = prerequisiteIds
    .map((id) => FLASHCARD_MAP.get(id))
    .filter((card): card is FlashcardItem => Boolean(card));

  if (resolvedCards.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
        <BookOpen className="h-3.5 w-3.5" />
        Kiến thức nền:
      </span>
      {resolvedCards.map((card) => (
        <button
          key={card.id}
          type="button"
          onClick={() => onSelectCard(card)}
          className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 transition hover:border-blue-400 hover:bg-blue-100"
        >
          <span>{card.term}</span>
        </button>
      ))}
    </div>
  );
}

interface PrerequisiteDrawerProps {
  card: FlashcardItem | null;
  onClose: () => void;
}

export function PrerequisiteDrawer({ card, onClose }: PrerequisiteDrawerProps) {
  const [revealExampleOutput, setRevealExampleOutput] = useState(false);
  const [hasRevealedOutputOnce, setHasRevealedOutputOnce] = useState(false);

  useEffect(() => {
    setRevealExampleOutput(false);
    setHasRevealedOutputOnce(false);
  }, [card?.id]);

  if (!card) return null;

  const hasOutput = Boolean(card.exampleOutput || card.exampleImage);

  const topicMeta = TOPIC_META[card.topic];
  const diffMeta = DIFFICULTY_META[card.difficulty];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-[1px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Thẻ kiến thức nền: ${card.term}`}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:max-w-xl sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${topicMeta.pillClass}`}>
                {topicMeta.label}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${diffMeta.pillClass}`}>
                {diffMeta.label}
              </span>
              {card.tier && (
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TIER_META[card.tier].pillClass}`}>
                  {TIER_META[card.tier].label}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900">{card.term}</h3>
            <p className="mt-0.5 font-mono text-xs text-slate-500">{card.signature}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Đóng thẻ kiến thức nền"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3.5">
          <div className="rounded-r-xl border-l-4 border-slate-300 bg-slate-50/70 px-3.5 py-2.5">
            <h4 className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              1. Bản chất &amp; Trực giác
            </h4>
            <div className="text-slate-800">{renderCardText(card.meaning, !card.exampleFromNotebook || card.topic === 'urbansound_reading')}</div>
          </div>

          {card.why && (
            <details
              key={card.id}
              className="group rounded-r-xl border-l-4 border-sky-400 bg-sky-50/60 px-3.5 py-2"
            >
              <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-sky-800">
                2. Tại sao tồn tại? (bấm xem)
              </summary>
              <div className="mt-1.5 text-sky-950">{renderStructuredCardText(card.why)}</div>
            </details>
          )}

          <div className="space-y-2">
            <h4 className="px-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              3. Code ví dụ &amp; Cơ chế
            </h4>
            {card.exampleFromNotebook && <CodeBlock code={card.exampleFromNotebook} compact />}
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

          <ConceptVisual cardId={card.id} />

          <div className="rounded-r-xl border-l-4 border-amber-400 bg-amber-50/70 px-3.5 py-2.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>4. Quy tắc ngầm &amp; Bẫy dễ sai</span>
            </div>
            <div className="text-amber-950">{renderCardText(card.beginnerGotcha, !card.exampleFromNotebook || card.topic === 'urbansound_reading')}</div>
          </div>

          {card.advancedNote && (
            <details
              key={`${card.id}-adv`}
              className="rounded-r-xl border-l-4 border-violet-400 bg-violet-50/60 px-3.5 py-2"
            >
              <summary className="cursor-pointer select-none text-[11px] font-bold uppercase tracking-wider text-violet-800">
                Mở rộng &amp; Ghi chú nâng cao (tùy chọn)
              </summary>
              <div className="mt-1.5 text-violet-950">
                {renderStructuredCardText(card.advancedNote)}
              </div>
            </details>
          )}

          {(card.realWorldLink || (card.realWorldRefs && card.realWorldRefs.length > 0)) && (() => {
            const { cleanText, refs } = parseRealWorldLink(card.realWorldLink ?? '', card.realWorldRefs);
            return (
              <details
                key={`${card.id}-rw`}
                className="rounded-r-xl border-l-4 border-emerald-400 bg-emerald-50/60 px-3.5 py-2.5"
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
      </div>
    </div>
  );
}
