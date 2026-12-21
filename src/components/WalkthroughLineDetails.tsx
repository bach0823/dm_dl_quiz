import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import type { WalkthroughLine } from '../data/curriculum';
import type { AnnotatedLine } from '../data/annotatedNotebooks';
import { renderInlinePrompt } from '../lib/pythonHighlight';

interface WalkthroughLineDetailsProps {
  line: WalkthroughLine;
}

export function WalkthroughLineDetails({ line }: WalkthroughLineDetailsProps) {
  const [openTerm, setOpenTerm] = useState<string | null>(null);
  const [showTechDetails, setShowTechDetails] = useState(false);
  const activeDomain = line.domainTerms?.find((t) => t.term === openTerm) ?? null;

  return (
    <div className="space-y-2.5 border-t border-slate-100 bg-white p-4">
      <p className="text-sm font-medium leading-relaxed text-slate-900">{line.meaning}</p>

      {line.why && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs leading-relaxed text-amber-950">
          <strong className="font-bold text-amber-800">Tại sao phải làm bước này? </strong>
          {line.why}
        </div>
      )}

      {line.domainTerms && line.domainTerms.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700">
            <BookOpen className="h-3 w-3" />
            <span>Chưa rõ từ nào?</span>
          </span>
          {line.domainTerms.map((item) => {
            const isSelected = openTerm === item.term;
            return (
              <button
                key={item.term}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenTerm(isSelected ? null : item.term);
                }}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold transition ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100'
                }`}
              >
                ? {item.term}
              </button>
            );
          })}
          {activeDomain && (
            <div className="mt-1.5 w-full rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-sm leading-relaxed text-slate-800">
              <strong className="font-mono text-indigo-800">{activeDomain.term}:</strong>{' '}
              {activeDomain.plainMeaning}
            </div>
          )}
        </div>
      )}

      {(line.stateBefore || line.stateAfter) && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {line.stateBefore && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Trước khi chạy
              </span>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-slate-700">
                {line.stateBefore}
              </pre>
            </div>
          )}
          {line.stateAfter && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2.5">
              <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                <ArrowRight className="h-3 w-3" />
                Sau khi chạy
              </span>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-emerald-950">
                {line.stateAfter}
              </pre>
            </div>
          )}
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowTechDetails((v) => !v);
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-slate-800"
        >
          {showTechDetails ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
          <span>
            {showTechDetails ? 'Ẩn cú pháp Python & Shape' : 'Xem cú pháp Python & Shape'}
          </span>
        </button>

        {showTechDetails && (
          <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
            <p>
              <strong className="text-blue-700">Cú pháp:</strong> {line.syntaxBreakdown}
            </p>
            {line.dataShapeOrType && (
              <p>
                <strong className="text-slate-800">Kiểu / Shape:</strong>{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-900">
                  {line.dataShapeOrType}
                </code>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Shared renderer for an annotated notebook line (explanation, why, and before/after state).
 */
export function AnnotatedLineDetails({ line }: { line: AnnotatedLine }) {
  if (!line.exp && !line.why && !line.stateBefore && !line.stateAfter) return null;
  return (
    <div className="space-y-2 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
      {line.exp && <div>{renderInlinePrompt(line.exp)}</div>}
      {line.why && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-950">
          <strong className="font-bold text-amber-800">Tại sao? </strong>
          {line.why}
        </div>
      )}
      {(line.stateBefore || line.stateAfter) && (
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {line.stateBefore && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Trước khi chạy
              </span>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-700">
                {line.stateBefore}
              </pre>
            </div>
          )}
          {line.stateAfter && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1.5">
              <span className="mb-0.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                <ArrowRight className="h-3 w-3" />
                Sau khi chạy
              </span>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-emerald-950">
                {line.stateAfter}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
