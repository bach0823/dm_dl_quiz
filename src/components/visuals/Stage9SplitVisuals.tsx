import { useState } from 'react';
import { Lock } from 'lucide-react';

function VisualShell({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-500/30 dark:bg-indigo-950/25">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          {title}
        </span>
        {badge && (
          <span className="rounded-full border border-indigo-200 bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/40 dark:bg-zinc-900 dark:text-indigo-300">
            {badge}
          </span>
        )}
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

/* 9.11.1 Cất đề trước đã (u-9-62) */
function LockTestVisual() {
  const [locked, setLocked] = useState(true);

  return (
    <VisualShell title="Khóa tập Test trước mọi thao tác" badge="8.732 clip">
      <button
        type="button"
        onClick={() => setLocked((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {locked ? 'Mở khóa thử (không nên)' : 'Khóa tập Test lại'}
      </button>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">Train</div>
          <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-200">7.079 clip</div>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-2 dark:border-amber-500/40 dark:bg-amber-950/30">
          <div className="font-bold text-amber-800 dark:text-amber-300">Val</div>
          <div className="font-mono text-[11px] text-amber-700 dark:text-amber-200">816 clip</div>
        </div>
        <div
          className={`rounded-xl border p-2 ${
            locked
              ? 'border-zinc-400 bg-zinc-200/80 dark:border-zinc-600 dark:bg-zinc-800'
              : 'border-rose-400 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40'
          }`}
        >
          <div className="flex items-center justify-center gap-1 font-bold text-zinc-900 dark:text-zinc-100">
            {locked && <Lock className="h-3 w-3" />} Test
          </div>
          <div className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
            {locked ? 'Đã khóa (837)' : 'Bị nhìn trộm!'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.11.2 Xáo trộn rồi chia (u-9-63) */
function RandomShuffleLeakVisual() {
  const [shuffled, setShuffled] = useState(true);
  const slices = ['Đoạn 1 (fsID 100032)', 'Đoạn 2 (fsID 100032)', 'Đoạn 3 (fsID 100032)', 'Đoạn 4 (fsID 100032)'];

  return (
    <VisualShell title="Cùng 1 bản ghi gốc fsID=100032" badge={shuffled ? 'Bị xé sang cả 2 phía' : 'Giữ chung 1 phía'}>
      <button
        type="button"
        onClick={() => setShuffled((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {shuffled ? 'Thử giữ chung một nhóm' : 'Xem cách xáo trộn ngẫu nhiên'}
      </button>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-indigo-200 bg-white p-2 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="mb-1 font-bold text-indigo-700 dark:text-indigo-300">Train</div>
          {(shuffled ? [slices[0], slices[2]] : slices).map((s) => (
            <div key={s} className="truncate font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
              • {s}
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-rose-200 bg-white p-2 dark:border-rose-500/30 dark:bg-zinc-900">
          <div className="mb-1 font-bold text-rose-700 dark:text-rose-300">Test</div>
          {shuffled ? (
            [slices[1], slices[3]].map((s) => (
              <div key={s} className="truncate font-mono text-[11px] text-rose-700 dark:text-rose-300">
                • {s} (cùng gốc!)
              </div>
            ))
          ) : (
            <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">Không lẫn fsID 100032</div>
          )}
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.11.3 Rò rỉ dữ liệu (u-9-64) */
function DataLeakageScoreVisual() {
  return (
    <VisualShell title="Điểm minh họa: Rò rỉ vs Thực tế" badge="Cảnh báo điểm ảo">
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div>
          <div className="flex justify-between font-semibold text-rose-700 dark:text-rose-300">
            <span>Xáo trộn ngẫu nhiên (rò rỉ fsID)</span>
            <span className="font-mono">96% (ảo)</span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div className="h-2.5 rounded-full bg-rose-500" style={{ width: '96%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between font-semibold text-emerald-700 dark:text-emerald-300">
            <span>Chia theo ngăn chuẩn (không rò rỉ)</span>
            <span className="font-mono">78% (thật)</span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div className="h-2.5 rounded-full bg-emerald-500" style={{ width: '78%' }} />
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.11.4 Dùng các ngăn có sẵn (u-9-65) */
const FOLD_COUNTS = [873, 888, 925, 990, 936, 823, 838, 806, 816, 837];

function FoldSplitVisual() {
  return (
    <VisualShell title="10 ngăn chính thức của UrbanSound8K" badge="Cell 03 · 8.732 clip">
      <div className="grid grid-cols-5 gap-1.5 text-center text-[11px]">
        {FOLD_COUNTS.map((cnt, idx) => {
          const fold = idx + 1;
          const role = fold <= 8 ? 'Train' : fold === 9 ? 'Val' : 'Test';
          const cls =
            fold <= 8
              ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200'
              : fold === 9
              ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200'
              : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200';
          return (
            <div key={fold} className={`rounded-lg border p-1.5 ${cls}`}>
              <div className="font-bold">F{fold}</div>
              <div className="font-mono text-[10px]">{cnt}</div>
              <div className="text-[9px] font-semibold uppercase">{role}</div>
            </div>
          );
        })}
      </div>
    </VisualShell>
  );
}

/* 9.11.5 Group split (u-9-66) */
function GroupSplitVisual() {
  const [useGroup, setUseGroup] = useState(true);
  const groups = [
    { name: 'Nhóm A (3 clip)', color: 'bg-indigo-500', side: 'Train' },
    { name: 'Nhóm B (2 clip)', color: 'bg-emerald-500', side: useGroup ? 'Train' : 'Train + Test' },
    { name: 'Nhóm C (2 clip)', color: 'bg-amber-500', side: useGroup ? 'Test' : 'Train + Test' },
  ];

  return (
    <VisualShell title="Giữ nguyên nhóm (GroupShuffleSplit)" badge="groups=df['fsID']">
      <button
        type="button"
        onClick={() => setUseGroup((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {useGroup ? 'Thử bỏ Group split' : 'Bật Group split'}
      </button>

      <div className="space-y-1.5">
        {groups.map((g) => (
          <div
            key={g.name}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
          >
            <span className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
              <span className={`h-2.5 w-2.5 rounded-full ${g.color}`} />
              {g.name}
            </span>
            <span
              className={`font-mono text-[11px] font-bold ${
                g.side.includes('+') ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {g.side}
            </span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.11.6 Stratified split (u-9-67) */
function StratifiedVisual() {
  const [stratified, setStratified] = useState(true);

  return (
    <VisualShell title="Giữ tỷ lệ lớp hiếm (gun_shot ~4.3%)" badge="stratify=df['class']">
      <button
        type="button"
        onClick={() => setStratified((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {stratified ? 'Tắt stratify' : 'Bật stratify'}
      </button>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Tỷ lệ gun_shot (Train)</div>
          <div className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
            {stratified ? '4.3%' : '5.1%'}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Tỷ lệ gun_shot (Test)</div>
          <div className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
            {stratified ? '4.3%' : '1.2%'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.11.7 Cross-validation (u-9-68) */
const CV_SCORES = [74, 78, 72, 76, 79, 73, 77, 75, 71, 75];

function CrossValidationVisual() {
  const [activeFold, setActiveFold] = useState(0);

  return (
    <VisualShell title="Xoay vòng 10 lần thi (10-Fold CV)" badge={`Lần ${activeFold + 1}/10: ${CV_SCORES[activeFold]}%`}>
      <div className="grid grid-cols-5 gap-1.5 text-center text-[11px]">
        {CV_SCORES.map((sc, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveFold(idx)}
            className={`rounded-lg border p-1.5 font-mono transition ${
              activeFold === idx
                ? 'border-rose-500 bg-rose-600 font-bold text-white'
                : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            <div>F{idx + 1}</div>
            <div className="text-[10px]">{sc}%</div>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-indigo-200 bg-white px-2.5 py-2 text-xs dark:border-indigo-500/30 dark:bg-zinc-900">
        Trung bình 10 lần: <strong className="font-mono text-indigo-700 dark:text-indigo-300">75.0% ± 2.4%</strong> (bấm từng fold để đổi đề thi).
      </div>
    </VisualShell>
  );
}

export function Stage9SplitVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-62':
      return <LockTestVisual />;
    case 'u-9-63':
      return <RandomShuffleLeakVisual />;
    case 'u-9-64':
      return <DataLeakageScoreVisual />;
    case 'u-9-65':
      return <FoldSplitVisual />;
    case 'u-9-66':
      return <GroupSplitVisual />;
    case 'u-9-67':
      return <StratifiedVisual />;
    case 'u-9-68':
      return <CrossValidationVisual />;
    default:
      return null;
  }
}
