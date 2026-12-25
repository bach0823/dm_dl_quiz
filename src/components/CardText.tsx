import type { ReactNode } from 'react';
import { renderInlinePrompt, renderStructuredCardText } from '../lib/pythonHighlight';

/** Thẻ đọc hiểu (không có code ví dụ) được trình bày theo đoạn, danh sách và bảng. */
export function renderCardText(text: string, isReading: boolean): ReactNode {
  if (!isReading) return renderStructuredCardText(text);
  const blocks = text.split(/\n\s*\n/).flatMap(splitBlock);
  return <div className="space-y-3 text-[15px] leading-[1.75]">{blocks.map(renderBlock)}</div>;
}

type Block = { kind: 'table' | 'ul' | 'ol' | 'p'; lines: string[] };

const kindOf = (line: string): Block['kind'] =>
  line.startsWith('|') ? 'table' : /^- /.test(line) ? 'ul' : /^\d+\. /.test(line) ? 'ol' : 'p';

function splitBlock(chunk: string): Block[] {
  const out: Block[] = [];
  for (const line of chunk.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const kind = kindOf(line);
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.lines.push(line);
    else out.push({ kind, lines: [line] });
  }
  return out;
}

const cells = (row: string) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

function renderBlock(block: Block, key: number): ReactNode {
  if (block.kind === 'table') {
    const [head, ...body] = block.lines.filter((l) => !/^[|\s:-]+$/.test(l)).map(cells);
    return (
      <div key={key} className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-100">
            <tr>{head.map((c, i) => <th key={i} className="px-3 py-2 font-bold">{renderInlinePrompt(c)}</th>)}</tr>
          </thead>
          <tbody>
            {body.map((row, r) => (
              <tr key={r} className="border-t border-slate-200">
                {row.map((c, i) => <td key={i} className="px-3 py-2 align-top">{renderInlinePrompt(c)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.kind === 'p') {
    return <p key={key}>{renderInlinePrompt(block.lines.join(' '))}</p>;
  }
  const List = block.kind === 'ul' ? 'ul' : 'ol';
  return (
    <List key={key} className={`space-y-1.5 pl-5 ${block.kind === 'ul' ? 'list-disc' : 'list-decimal'}`}>
      {block.lines.map((l, i) => <li key={i}>{renderInlinePrompt(l.replace(/^(- |\d+\. )/, ''))}</li>)}
    </List>
  );
}
