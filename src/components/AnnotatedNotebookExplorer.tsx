import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  Terminal,
} from 'lucide-react';
import {
  ANNOTATED_NOTEBOOK_LIST,
  ANNOTATED_NOTEBOOKS,
  type AnnotatedCell,
} from '../data/annotatedNotebooks';
import { groupLinesIntoBlocks } from '../data/annotatedBlocks';
import { renderInlinePrompt, renderPythonTokens } from '../lib/pythonHighlight';
import { AnnotatedLineDetails } from './WalkthroughLineDetails';

const PRIORITY_BADGE: Record<number, string> = {
  1: 'border-rose-200 bg-rose-50 text-rose-700',
  2: 'border-amber-200 bg-amber-50 text-amber-800',
  3: 'border-slate-200 bg-slate-100 text-slate-700',
};

export function AnnotatedNotebookExplorer() {
  const [notebookId, setNotebookId] = useState<'urbansound8k_cnn' | 'income_prediction'>(
    'urbansound8k_cnn'
  );
  const [priorityFilter, setPriorityFilter] = useState<number | 'all'>('all');
  const [sessionFilter, setSessionFilter] = useState<number | 'all'>('all');
  const [recallMode, setRecallMode] = useState(false);
  const [showCharts, setShowCharts] = useState(false);
  const [selectedCellNum, setSelectedCellNum] = useState<number | null>(null);
  const [openDrills, setOpenDrills] = useState<Record<number, boolean>>({});

  const bundle = ANNOTATED_NOTEBOOKS[notebookId];

  const filteredCells = useMemo(() => {
    return bundle.data.cells.filter((c) => {
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
      if (sessionFilter !== 'all' && c.session !== sessionFilter) return false;
      return true;
    });
  }, [bundle, priorityFilter, sessionFilter]);

  const activeIdx = filteredCells.findIndex((c) => c.cell === selectedCellNum);
  const safeActiveIdx = activeIdx >= 0 ? activeIdx : 0;
  const activeCell: AnnotatedCell | null = filteredCells[safeActiveIdx] ?? null;

  const detectedBlocks = useMemo(() => {
    if (!activeCell) return [];
    return groupLinesIntoBlocks(`${notebookId}:${activeCell.cell}`, activeCell.lines);
  }, [notebookId, activeCell]);

  const goToCellByIndex = (nextIdx: number) => {
    const target = filteredCells[nextIdx];
    if (!target) return;
    setSelectedCellNum(target.cell);
    setOpenDrills({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchNotebook = (nextId: 'urbansound8k_cnn' | 'income_prediction') => {
    setNotebookId(nextId);
    setPriorityFilter('all');
    setSessionFilter('all');
    setSelectedCellNum(null);
    setOpenDrills({});
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {ANNOTATED_NOTEBOOK_LIST.map((nb) => {
              const active = nb.id === notebookId;
              return (
                <button
                  key={nb.id}
                  type="button"
                  onClick={() => switchNotebook(nb.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {nb.shortName} ({nb.data.cells.length} cell)
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRecallMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                recallMode
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {recallMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{recallMode ? 'Đang ẩn giải thích (Tự nhớ)' : 'Chế độ Tự nhớ'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCharts((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>{showCharts ? 'Ẩn bảng sửa biểu đồ' : 'Bảng sửa biểu đồ'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="text-xs font-bold text-slate-500">Ưu tiên:</span>
          {(['all', 1, 2, 3] as const).map((p) => (
            <button
              key={String(p)}
              type="button"
              onClick={() => {
                setPriorityFilter(p);
                setSelectedCellNum(null);
                setOpenDrills({});
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                priorityFilter === p
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {p === 'all' ? 'Tất cả' : `Ưu tiên ${p}`}
            </button>
          ))}

          <span className="ml-2 text-xs font-bold text-slate-500">Buổi:</span>
          <select
            value={sessionFilter}
            onChange={(e) => {
              const v = e.target.value;
              setSessionFilter(v === 'all' ? 'all' : Number(v));
              setSelectedCellNum(null);
              setOpenDrills({});
            }}
            aria-label="Lọc theo buổi học"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="all">Tất cả buổi ({bundle.data.cells.length} cell)</option>
            {bundle.data.sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {showCharts && bundle.data.chartCheatsheet.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">
              {bundle.chartsTitle}
            </h4>
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1.5 pr-3 font-semibold">Muốn sửa gì?</th>
                  <th className="py-1.5 pr-3 font-semibold">Cú pháp</th>
                  <th className="py-1.5 font-semibold">Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {bundle.data.chartCheatsheet.map((row, i) => (
                  <tr key={i} className="border-b border-slate-200/70 last:border-b-0">
                    <td className="py-2 pr-3 font-medium text-slate-800">{row.task}</td>
                    <td className="py-2 pr-3">
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-blue-700">
                        {row.syntax}
                      </code>
                    </td>
                    <td className="py-2 text-slate-600">{renderInlinePrompt(row.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <aside className="max-h-[70vh] space-y-2 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:col-span-4">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {filteredCells.length} cell đã chú thích
          </p>
          {filteredCells.map((cell) => {
            const isActive = activeCell?.cell === cell.cell;
            return (
              <button
                key={cell.cell}
                type="button"
                onClick={() => {
                  setSelectedCellNum(cell.cell);
                  setOpenDrills({});
                }}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  isActive
                    ? 'border-blue-500 bg-blue-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    Cell #{cell.cell}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      PRIORITY_BADGE[cell.priority] ?? PRIORITY_BADGE[3]
                    }`}
                  >
                    Ưu tiên {cell.priority}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">
                    Buổi {cell.session}
                  </span>
                </div>
                <p className="text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                  {cell.title}
                </p>
              </button>
            );
          })}
        </aside>

        <section className="space-y-4 lg:col-span-8">
          {!activeCell ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Không có cell nào khớp bộ lọc.
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    Cell #{activeCell.cell}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                      PRIORITY_BADGE[activeCell.priority] ?? PRIORITY_BADGE[3]
                    }`}
                  >
                    Ưu tiên {activeCell.priority}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    Buổi {activeCell.session} · {activeCell.section}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                  {activeCell.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {renderInlinePrompt(activeCell.summary)}
                </p>
                {activeCell.concepts.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeCell.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-800"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {detectedBlocks.length > 0 && !recallMode && (
                <div className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                      Tổng quan theo Block code ({detectedBlocks.length} khối)
                    </span>
                    <span className="text-[11px] font-medium text-indigo-700">
                      Đọc ý nghĩa cả khối trước khi xem từng dòng bên dưới
                    </span>
                  </div>
                  <div className="space-y-3">
                    {detectedBlocks.map((blk, bi) => (
                      <div
                        key={`${blk.startLine}-${blk.endLine}-${bi}`}
                        className="overflow-hidden rounded-xl border border-indigo-200 bg-white"
                      >
                        <div className="flex flex-wrap items-center gap-2 border-b border-indigo-100 bg-indigo-50/70 px-3.5 py-2">
                          <span className="rounded bg-indigo-700 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                            Block L{blk.startLine}–L{blk.endLine}
                          </span>
                          <span className="text-xs font-bold text-slate-900 sm:text-sm">
                            {blk.header}
                          </span>
                        </div>
                        <pre className="m-0 overflow-x-auto bg-slate-900 px-3.5 py-2.5 font-mono text-xs leading-5 text-slate-100">
                          {blk.lines.map((l, li) => (
                            <div key={li} className="whitespace-pre-wrap break-words">
                              <span className="mr-2.5 inline-block w-6 select-none text-right text-slate-500">
                                {l.n}
                              </span>
                              {renderPythonTokens(l.code, `blk-${bi}-${li}`)}
                            </div>
                          ))}
                        </pre>
                        {blk.curated ? (
                          <div className="space-y-2 p-3.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                            <p>{renderInlinePrompt(blk.curated.summary)}</p>
                            {blk.curated.why && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                                <strong className="text-amber-800">Tại sao? </strong>
                                {renderInlinePrompt(blk.curated.why)}
                              </div>
                            )}
                            {blk.curated.example && (
                              <pre className="m-0 whitespace-pre-wrap break-words rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 font-mono text-xs text-emerald-950">
                                {blk.curated.example}
                              </pre>
                            )}
                          </div>
                        ) : (
                          <div className="p-3 text-xs text-slate-600">
                            Gồm {blk.lines.length} dòng chạy liên tiếp (xem giải thích chi tiết từng dòng bên dưới).
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {activeCell.lines.map((line, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <div className="flex items-start gap-2.5 bg-slate-900 px-3.5 py-2 text-slate-100">
                      <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded bg-slate-800 px-1 font-mono text-[10px] font-bold text-blue-300">
                        {line.n}
                      </span>
                      <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-5">
                        {renderPythonTokens(line.code, `ann-${activeCell.cell}-${i}`)}
                      </code>
                    </div>
                    {!recallMode && <AnnotatedLineDetails line={line} />}
                  </div>
                ))}
              </div>

              {activeCell.outputs.length > 0 && (
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Kết quả đầu ra mẫu</span>
                  </div>
                  {activeCell.outputs.map((out, i) => (
                    <pre
                      key={i}
                      className="m-0 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-white p-2.5 font-mono text-xs text-slate-800"
                    >
                      {out.text}
                    </pre>
                  ))}
                </div>
              )}

              {activeCell.drills.length > 0 && (
                <div className="space-y-2 border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Luyện ứng biến sửa code ({activeCell.drills.length})</span>
                  </div>
                  {activeCell.drills.map((drill, i) => {
                    const isOpen = !!openDrills[i];
                    return (
                      <div
                        key={i}
                        className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDrills((prev) => ({ ...prev, [i]: !prev[i] }))
                          }
                          className="flex w-full items-start justify-between gap-2 text-left text-xs font-semibold text-slate-900 sm:text-sm"
                        >
                          <span>{renderInlinePrompt(drill.q)}</span>
                          {isOpen ? (
                            <ChevronUp className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          ) : (
                            <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="mt-2 rounded-lg border border-indigo-200 bg-white p-2.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                            {renderInlinePrompt(drill.a)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="sticky bottom-0 z-10 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
                <button
                  type="button"
                  disabled={safeActiveIdx <= 0}
                  onClick={() => goToCellByIndex(safeActiveIdx - 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Cell trước</span>
                </button>
                <span className="font-mono text-xs font-bold text-slate-600">
                  {safeActiveIdx + 1}/{filteredCells.length}
                </span>
                <button
                  type="button"
                  disabled={safeActiveIdx + 1 >= filteredCells.length}
                  onClick={() => goToCellByIndex(safeActiveIdx + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <span>Cell tiếp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
