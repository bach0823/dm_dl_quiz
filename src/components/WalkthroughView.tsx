import { useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  FileCode2,
  FolderPlus,
  Layers,
  Trash2,
} from 'lucide-react';
import type { CellWalkthrough, FlashcardItem } from '../data/curriculum';
import { EXTRACTED_NOTEBOOKS } from '../data/extractedNotebooks';
import { DIFFICULTY_META, NOTEBOOK_META, TOPIC_META } from '../lib/curriculumHelper';
import { parseCustomIpynb } from '../lib/notebookParser';
import { renderPythonTokens } from '../lib/pythonHighlight';
import type { StoredCustomNotebook, WalkthroughSessionState } from '../lib/storage';
import { CodeBlock } from './CodeBlock';
import { AnnotatedNotebookExplorer } from './AnnotatedNotebookExplorer';
import { PrerequisitePills } from './PrerequisiteDrawer';
import { WalkthroughLineDetails } from './WalkthroughLineDetails';

interface WalkthroughViewProps {
  walkthroughs: CellWalkthrough[];
  state: WalkthroughSessionState;
  customNotebooks: StoredCustomNotebook[];
  onChangeState: (next: WalkthroughSessionState) => void;
  onAddCustomNotebook: (nb: StoredCustomNotebook) => void;
  onRemoveCustomNotebook: (id: string) => void;
  onOpenPrerequisite: (card: FlashcardItem) => void;
  onResetFilters: () => void;
}

export function WalkthroughView({
  walkthroughs,
  state,
  customNotebooks,
  onChangeState,
  onAddCustomNotebook,
  onRemoveCustomNotebook,
  onOpenPrerequisite,
  onResetFilters,
}: WalkthroughViewProps) {
  const [selectedLineIdx, setSelectedLineIdx] = useState<number>(0);
  const [expandAllLines, setExpandAllLines] = useState<boolean>(true);
  const [showRoadmap60, setShowRoadmap60] = useState<boolean>(true);
  const [importError, setImportError] = useState<string>('');

  const activeWt =
    walkthroughs.find((w) => w.id === state.selectedWalkthroughId) ?? walkthroughs[0] ?? null;

  const activeWtIdx = activeWt ? walkthroughs.findIndex((w) => w.id === activeWt.id) : -1;

  const markVisited = (id: string) => {
    const visited = state.visitedIds.includes(id) ? state.visitedIds : [...state.visitedIds, id];
    onChangeState({ ...state, selectedWalkthroughId: id, visitedIds: visited });
    setSelectedLineIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allNotebooks = [
    ...EXTRACTED_NOTEBOOKS.map((n) => ({ ...n, isCustom: false as const })),
    ...customNotebooks.map((n) => ({ ...n, isCustom: true as const })),
  ];

  const activeRawNotebook =
    allNotebooks.find((n) => n.id === state.rawNotebookId) ?? allNotebooks[0];

  const codeAndMarkdownCells = activeRawNotebook.cells;
  const activeRawCell =
    codeAndMarkdownCells.find((c) => c.cellIndex === state.rawCellIndex) ??
    codeAndMarkdownCells[0];

  const handleImportIpynb = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = parseCustomIpynb(file.name, text);
      onAddCustomNotebook(parsed);
      onChangeState({
        ...state,
        viewTab: 'raw_cells',
        rawNotebookId: parsed.id,
        rawCellIndex: parsed.cells[0]?.cellIndex ?? 0,
      });
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Không đọc được tệp .ipynb');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowRoadmap60(true)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              showRoadmap60
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>60 Cell chú thích (2 Notebook)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowRoadmap60(false);
              onChangeState({ ...state, viewTab: 'annotated' });
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              !showRoadmap60 && state.viewTab === 'annotated'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>{walkthroughs.length} Cell phân tích sâu</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowRoadmap60(false);
              onChangeState({ ...state, viewTab: 'raw_cells' });
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              !showRoadmap60 && state.viewTab === 'raw_cells'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileCode2 className="h-4 w-4" />
            <span>Xem &amp; Nhập file .ipynb</span>
          </button>
        </div>

        {!showRoadmap60 && state.viewTab === 'annotated' && activeWt && (
          <button
            type="button"
            onClick={() => setExpandAllLines((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{expandAllLines ? 'Thu gọn 3 lớp' : 'Mở đủ 3 lớp'}</span>
          </button>
        )}
      </div>

      {showRoadmap60 ? (
        <AnnotatedNotebookExplorer />
      ) : state.viewTab === 'annotated' ? (
        walkthroughs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              Không có bài Walkthrough nào khớp với bộ lọc hiện tại.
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
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <aside className="space-y-2 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Danh sách bài đọc
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Đã đọc {state.visitedIds.filter((id) => walkthroughs.some((w) => w.id === id)).length}/
                    {walkthroughs.length}
                  </span>
                </div>
                <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1 lg:max-h-[680px]">
                  {walkthroughs.map((wt) => {
                    const isSelected = activeWt?.id === wt.id;
                    const isVisited = state.visitedIds.includes(wt.id);
                    const topicMeta = TOPIC_META[wt.topic];
                    const diffMeta = DIFFICULTY_META[wt.difficulty];

                    return (
                      <button
                        key={wt.id}
                        type="button"
                        onClick={() => markVisited(wt.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${topicMeta.pillClass}`}>
                            {topicMeta.short}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${diffMeta.pillClass}`}>
                              {diffMeta.label}
                            </span>
                            {isVisited && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{wt.title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {NOTEBOOK_META[wt.notebookId].label} · Cell #{wt.cellIndex} · {wt.lines.length} dòng
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {activeWt && (
              <section className="space-y-4 lg:col-span-8">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${NOTEBOOK_META[activeWt.notebookId].badgeClass}`}>
                      {NOTEBOOK_META[activeWt.notebookId].label}
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TOPIC_META[activeWt.topic].pillClass}`}>
                      {TOPIC_META[activeWt.topic].label}
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_META[activeWt.difficulty].pillClass}`}>
                      {DIFFICULTY_META[activeWt.difficulty].label}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
                      Cell #{activeWt.cellIndex}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">{activeWt.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeWt.summary}</p>

                  {activeWt.prerequisites && activeWt.prerequisites.length > 0 && (
                    <div className="mt-3 border-t border-slate-100 pt-3">
                      <PrerequisitePills
                        prerequisiteIds={activeWt.prerequisites}
                        onSelectCard={onOpenPrerequisite}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {activeWt.lines.map((line, idx) => {
                    const isFocused = selectedLineIdx === idx;
                    const showDetails = expandAllLines || isFocused;
                    return (
                      <div
                        key={`${activeWt.id}-${line.lineNumber}-${idx}`}
                        onClick={() => setSelectedLineIdx(idx)}
                        className={`cursor-pointer overflow-hidden rounded-2xl border transition ${
                          isFocused
                            ? 'border-blue-500 bg-white shadow-md ring-1 ring-blue-500/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 bg-slate-900 px-4 py-2.5 text-slate-100">
                          <div className="flex min-w-0 flex-1 items-start gap-3">
                            <span className="mt-0.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded bg-slate-800 px-1.5 font-mono text-xs font-semibold text-blue-300">
                              L{line.lineNumber}
                            </span>
                            <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[13px] leading-6 text-slate-100">
                              {renderPythonTokens(line.code, `wt-${idx}`)}
                            </code>
                          </div>
                          <ChevronRight
                            className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition ${
                              showDetails ? 'rotate-90 text-blue-400' : ''
                            }`}
                          />
                        </div>

                        {showDetails && <WalkthroughLineDetails line={line} />}
                      </div>
                    );
                  })}
                </div>

                <div className="sticky bottom-0 z-10 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
                  <button
                    type="button"
                    disabled={activeWtIdx <= 0}
                    onClick={() => {
                      const prev = walkthroughs[activeWtIdx - 1];
                      if (prev) markVisited(prev.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Cell trước</span>
                  </button>
                  <span className="font-mono text-xs font-bold text-slate-600">
                    {activeWtIdx + 1}/{walkthroughs.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeWtIdx + 1 >= walkthroughs.length}
                    onClick={() => {
                      const next = walkthroughs[activeWtIdx + 1];
                      if (next) markVisited(next.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                  >
                    <span>Cell tiếp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            )}
          </div>
        )
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              {allNotebooks.map((nb) => {
                const selected = nb.id === activeRawNotebook.id;
                return (
                  <div key={nb.id} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeState({
                          ...state,
                          rawNotebookId: nb.id,
                          rawCellIndex: nb.cells[0]?.cellIndex ?? 0,
                        })
                      }
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                        selected
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {nb.title} ({nb.cells.filter((c) => c.cellType === 'code').length} code)
                    </button>
                    {nb.isCustom && (
                      <button
                        type="button"
                        onClick={() => onRemoveCustomNotebook(nb.id)}
                        className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-600 hover:bg-rose-100"
                        aria-label={`Xóa notebook ${nb.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <label className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:text-sm">
              <FolderPlus className="h-4 w-4" />
              <span>Mở file .ipynb khác</span>
              <input
                type="file"
                accept="*/*"
                onChange={handleImportIpynb}
                style={{ opacity: 0, position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}
              />
            </label>
          </div>

          {importError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {importError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:col-span-4">
              <div className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                {activeRawNotebook.fileName} · {codeAndMarkdownCells.length} Cells
              </div>
              <div className="max-h-[380px] space-y-1.5 overflow-y-auto pr-1 lg:max-h-[640px]">
                {codeAndMarkdownCells.map((cell) => {
                  const isCurrent = activeRawCell?.cellIndex === cell.cellIndex;
                  return (
                    <button
                      key={`${activeRawNotebook.id}-${cell.cellIndex}`}
                      type="button"
                      onClick={() => onChangeState({ ...state, rawCellIndex: cell.cellIndex })}
                      className={`w-full rounded-xl border p-2.5 text-left transition ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-800">
                          Cell #{cell.cellIndex} ({cell.cellType})
                        </span>
                        {cell.segments.length > 0 && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                            {cell.segments.length} đoạn
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-500">{cell.section}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeRawCell && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                    Cell #{activeRawCell.cellIndex} · {activeRawCell.cellType.toUpperCase()}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{activeRawCell.section}</h3>
                </div>

                {activeRawCell.cellType === 'markdown' ? (
                  <div className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
                    {activeRawCell.source}
                  </div>
                ) : activeRawCell.segments.length > 0 ? (
                  <div className="space-y-4">
                    {activeRawCell.segments.map((seg) => (
                      <div key={seg.segmentIndex} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                          <span>
                            Đoạn {seg.segmentIndex}/{seg.totalSegments} (Dòng {seg.startLine}–{seg.endLine})
                          </span>
                        </div>
                        <CodeBlock code={seg.code} showLineNumbers startLine={seg.startLine} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <CodeBlock code={activeRawCell.source} showLineNumbers />
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
