import type { ReactNode } from 'react';

const PY_KEYWORDS = new Set([
  'import',
  'from',
  'as',
  'def',
  'return',
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'not',
  'and',
  'or',
  'is',
  'None',
  'True',
  'False',
  'with',
  'try',
  'except',
  'finally',
  'class',
  'lambda',
  'pass',
  'break',
  'continue',
  'yield',
  'assert',
  'raise',
  'global',
  'nonlocal',
  'self',
]);

export function renderPythonTokens(text: string, keyPrefix = 'py'): ReactNode[] {
  const tokenRegex =
    /(#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/gm;
  const result: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = '';
    if (token.startsWith('#')) {
      cls = 'text-slate-400 italic';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      cls = 'text-emerald-300';
    } else if (/^\d/.test(token)) {
      cls = 'text-amber-300';
    } else if (PY_KEYWORDS.has(token)) {
      cls = 'font-semibold text-sky-300';
    } else if (text[match.index + token.length] === '(') {
      cls = 'text-violet-300';
    }

    if (cls) {
      result.push(
        <span key={`${keyPrefix}-${idx++}`} className={cls}>
          {token}
        </span>
      );
    } else {
      result.push(token);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex));
  }
  return result;
}

function renderInlineCodeSegments(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 3) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="inline rounded border border-slate-200/90 bg-slate-100 px-1 py-px font-mono text-[0.86em] font-semibold text-blue-800 break-words dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function renderBoldInnerSegments(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*(?:`[^`]+`|[^\s*])(?:`[^`]+`|[^*\n])*?(?:`[^`]+`|[^\s*])\*|\*(?:`[^`]+`|[^\s*])\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 3) {
      return (
        <code
          key={`${keyPrefix}-bc-${idx}`}
          className="inline rounded border border-slate-200/90 bg-slate-100 px-1 py-px font-mono text-[0.86em] font-semibold text-blue-800 break-words dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
      return (
        <em key={`${keyPrefix}-bi-${idx}`} className="italic">
          {renderInlineCodeSegments(part.slice(1, -1), `${keyPrefix}-bi-${idx}`)}
        </em>
      );
    }
    return part;
  });
}

/**
 * Split semicolon-separated `dataMechanism` examples into separate lines while
 * keeping semicolons inside `backticks` intact (e.g. `` `x = None; x is None → True` ``).
 */
export function splitDataMechanismLines(text: string): string[] {
  const result: string[] = [];
  let buf = '';
  let inBacktick = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '`') {
      inBacktick = !inBacktick;
      buf += ch;
      continue;
    }
    if (!inBacktick && ch === '\n') {
      const trimmed = buf.trim().replace(/\.$/, '');
      if (trimmed) result.push(trimmed);
      buf = '';
      continue;
    }
    if (!inBacktick && ch === ';' && (text[i + 1] === ' ' || i === text.length - 1)) {
      const trimmed = buf.trim();
      if (trimmed) result.push(trimmed);
      buf = '';
      continue;
    }
    buf += ch;
  }
  const tail = buf.trim();
  if (tail) result.push(tail);
  return result.length > 0 ? result : [text];
}

/**
 * Split a single transformation line into vertical steps on `→` outside backticks,
 * also cleaning a trailing period immediately after a closing backtick.
 */
export function splitTransformSteps(line: string): string[] {
  const steps: string[] = [];
  let buf = '';
  let inBacktick = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '`') {
      inBacktick = !inBacktick;
      buf += ch;
      continue;
    }
    if (!inBacktick && ch === '→') {
      const trimmed = buf.trim();
      if (trimmed) steps.push(trimmed);
      buf = '';
      continue;
    }
    buf += ch;
  }
  const tail = buf.trim().replace(/(`\s*)\.$/, '$1');
  if (tail) steps.push(tail);
  return steps.length > 0 ? steps : [line];
}

/**
 * Render prompt text with inline **bold** and `backtick` code spans
 * and strip internal tags such as [Code Tracing] / [Biến thể].
 */
export function renderInlinePrompt(text: string): ReactNode[] {
  const cleaned = text.replace(/^\s*\[(Code Tracing|Biến thể|Trace|Bug|Concept)\]\s*/i, '');
  const tokenRegex =
    /(`[^`]+`|\*\*(?:`[^`]+`|[^*]|\*(?!\*))+?\*\*|\*(?:`[^`]+`|[^\s*])(?:`[^`]+`|[^*\n])*?(?:`[^`]+`|[^\s*])\*(?!\*)|\*(?:`[^`]+`|[^\s*])\*(?!\*))/g;
  const result: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(cleaned)) !== null) {
    if (match.index > lastIndex) {
      result.push(cleaned.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 3) {
      result.push(
        <code
          key={`c-${idx++}`}
          className="inline rounded border border-slate-200/90 bg-slate-100 px-1 py-px font-mono text-[0.86em] font-semibold text-blue-800 break-words dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**') && token.length >= 5) {
      const inner = token.slice(2, -2);
      result.push(
        <strong key={`b-${idx++}`} className="font-bold">
          {renderBoldInnerSegments(inner, `b-${idx}`)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length >= 3) {
      const inner = token.slice(1, -1);
      result.push(
        <em key={`i-${idx++}`} className="italic">
          {renderInlineCodeSegments(inner, `i-${idx}`)}
        </em>
      );
    } else {
      result.push(token);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < cleaned.length) {
    result.push(cleaned.slice(lastIndex));
  }
  return result;
}

const CLAUSE_ABBREVIATIONS = new Set(['vd', 'eg', 'ie', 'etc', 'tp', 'st']);

function splitTopLevel(
  text: string,
  predicate: (src: string, idx: number, current: string) => boolean,
): string[] {
  const parts: string[] = [];
  let current = '';
  let inCode = false;
  let inBold = false;
  let parenDepth = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '`') {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (!inCode && ch === '*' && text[i + 1] === '*') {
      inBold = !inBold;
      current += '**';
      i += 1;
      continue;
    }
    if (!inCode && !inBold) {
      if (ch === '(') parenDepth += 1;
      else if (ch === ')' && parenDepth > 0) parenDepth -= 1;
      else if (parenDepth === 0 && predicate(text, i, current)) {
        const piece = current.trim();
        if (piece) parts.push(piece);
        current = '';
        while (i + 1 < text.length && text[i + 1] === ' ') i += 1;
        continue;
      }
    }
    current += ch;
  }

  const last = current.trim();
  if (last) parts.push(last);
  return parts;
}

/**
 * Split dense prose into bullet items on newlines, top-level semicolons,
 * sentence-ending periods, or long comma-separated API clauses
 * (ignoring delimiters inside `...` backticks, `**...**`, or `(...)`).
 */
function splitCardClauses(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (trimmed.includes('\n')) {
    return trimmed
      .split(/\n+/)
      .map((s) => s.replace(/^\s*[-•]\s*/, '').trim())
      .filter(Boolean);
  }

  const semiParts = splitTopLevel(trimmed, (s, i) => s[i] === ';');
  if (semiParts.length > 1) return semiParts;

  const dotParts = splitTopLevel(trimmed, (s, i, cur) => {
    if (s[i] !== '.' || s[i + 1] !== ' ') return false;
    if (i > 0 && s[i - 1] === '.') return false;
    const wordMatch = /([A-Za-zÀ-ỹ0-9_]+)$/.exec(cur);
    if (wordMatch) {
      const w = wordMatch[1].toLowerCase();
      if (CLAUSE_ABBREVIATIONS.has(w) || /^\d+$/.test(w)) return false;
    }
    return true;
  });

  const finalParts: string[] = [];
  for (const dp of dotParts) {
    if (dp.length > 120) {
      const apiParts = splitTopLevel(dp, (s, i, cur) => {
        if (s[i] !== ',' || s[i + 1] !== ' ' || s[i + 2] !== '`') return false;
        if (cur.trim().length < 25) return false;
        const restMatch = /^`[^`]+`\s+([^.,;]+)/.exec(s.slice(i + 2));
        if (!restMatch) return false;
        return restMatch[1].trim().split(/\s+/).length >= 2;
      });
      finalParts.push(...apiParts);
    } else {
      finalParts.push(dp);
    }
  }
  return finalParts;
}

/**
 * Render structured card text: multi-clause descriptions become a scannable
 * bullet list while single-clause text renders as a clean paragraph.
 */
export function renderStructuredCardText(text: string): ReactNode {
  const items = splitCardClauses(text);
  if (items.length <= 1) {
    return <p className="text-sm leading-[1.7]">{renderInlinePrompt(text)}</p>;
  }
  return (
    <ul className="space-y-1.5 text-sm leading-[1.7]">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-[0.58em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-45"
          />
          <span className="min-w-0 flex-1">{renderInlinePrompt(item)}</span>
        </li>
      ))}
    </ul>
  );
}
