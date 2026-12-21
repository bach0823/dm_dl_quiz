import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { renderPythonTokens } from '../lib/pythonHighlight';

interface CodeBlockProps {
  code: string;
  title?: string;
  showLineNumbers?: boolean;
  startLine?: number;
  highlightBlank?: boolean;
  filledBlankValue?: string;
  inlineInput?: boolean;
  blankDisabled?: boolean;
  blankStatus?: 'idle' | 'correct' | 'wrong';
  onBlankChange?: (val: string) => void;
  onBlankSubmit?: () => void;
  // Multi-blank support
  blankValues?: string[];
  blankStatuses?: ('idle' | 'correct' | 'wrong')[];
  activeBlankIndex?: number;
  onBlankFocus?: (blankIdx: number) => void;
  onMultiBlankChange?: (blankIdx: number, val: string) => void;
  compact?: boolean;
}

export function CodeBlock({
  code,
  title,
  showLineNumbers = false,
  startLine = 1,
  highlightBlank = false,
  filledBlankValue,
  inlineInput = false,
  blankDisabled = false,
  blankStatus = 'idle',
  onBlankChange,
  onBlankSubmit,
  blankValues,
  blankStatuses,
  activeBlankIndex,
  onBlankFocus,
  onMultiBlankChange,
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  const lines = code.split('\n');
  const isMulti = Array.isArray(blankValues);
  let runningBlankIdx = 0;

  const renderLineContent = (line: string, lineIdx: number) => {
    if (!highlightBlank || !line.includes('___BLANK___')) {
      return line ? renderPythonTokens(line, `l${lineIdx}`) : ' ';
    }
    const parts = line.split('___BLANK___');
    return parts.map((part, idx) => {
      let blankElement = null;
      if (idx < parts.length - 1) {
        const currentBlankIdx = runningBlankIdx;
        runningBlankIdx += 1;
        const val = isMulti ? (blankValues?.[currentBlankIdx] ?? '') : (filledBlankValue ?? '');
        const status = isMulti
          ? (blankStatuses?.[currentBlankIdx] ?? 'idle')
          : blankStatus;
        const isActive = isMulti && !blankDisabled && activeBlankIndex === currentBlankIdx;

        blankElement = inlineInput ? (
          <input
            type="text"
            value={val}
            disabled={blankDisabled}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onFocus={() => onBlankFocus?.(currentBlankIdx)}
            onChange={(e) => {
              if (isMulti) {
                onMultiBlankChange?.(currentBlankIdx, e.target.value);
              } else {
                onBlankChange?.(e.target.value);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !blankDisabled) {
                e.preventDefault();
                onBlankSubmit?.();
              }
            }}
            placeholder={isMulti ? `${currentBlankIdx + 1}` : '?'}
            aria-label={isMulti ? `Điền vào ô số ${currentBlankIdx + 1}` : 'Điền vào chỗ trống'}
            style={{
              width: `calc(${Math.max(4, val.length)}ch + 1.75rem)`,
            }}
            className={`mx-1 inline-block rounded-md border px-2 py-0.5 text-center font-mono text-xs font-bold outline-none transition ${
              status === 'correct'
                ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200'
                : status === 'wrong'
                ? 'border-rose-400 bg-rose-500/25 text-rose-200'
                : isActive
                ? 'border-sky-300 bg-sky-500/30 text-white ring-2 ring-sky-400/60'
                : 'border-sky-400 bg-sky-500/20 text-white focus:border-sky-300 focus:ring-2 focus:ring-sky-400/40'
            }`}
          />
        ) : (
          <span className="mx-1 inline-flex items-center rounded border border-amber-400/70 bg-amber-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-200">
            {val && val.trim() ? val : isMulti ? `___${currentBlankIdx + 1}___` : '___?___'}
          </span>
        );
      }

      return (
        <span key={idx}>
          {part ? renderPythonTokens(part, `l${lineIdx}-s${idx}`) : null}
          {blankElement}
        </span>
      );
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-slate-100 shadow-sm dark:border-slate-700 dark:bg-slate-950">
      {title && (
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-3.5 py-2">
          <span className="font-mono text-xs font-medium text-slate-400">{title}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            aria-label="Sao chép đoạn mã"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
          </button>
        </div>
      )}
      <div className={`code-scroll overflow-x-auto ${compact ? 'p-3 text-xs leading-5' : 'p-4 text-[13px] leading-6'}`}>
        <pre className="m-0 font-mono text-slate-100">
          {lines.map((line, i) => (
            <div key={i} className="flex items-start">
              {showLineNumbers && (
                <span className="mr-4 inline-block w-7 shrink-0 select-none text-right text-slate-500">
                  {startLine + i}
                </span>
              )}
              <code className="min-w-0 flex-1 whitespace-pre-wrap break-words">{renderLineContent(line, i)}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
