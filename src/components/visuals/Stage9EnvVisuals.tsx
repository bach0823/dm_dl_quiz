import { useState } from 'react';
import { Cpu, FolderOpen, FileCode2, Shuffle } from 'lucide-react';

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

// ---------------------------------------------------------------------------
// 9.5.1 (u-9-30): Đồ nghề — Bản đồ 5 chặng gắn tên thư viện
// ---------------------------------------------------------------------------
function LibrariesRoadmapVisual() {
  const [active, setActive] = useState(0);
  const stages = [
    { step: '1. Đọc bảng & tiếng', libs: 'pandas · librosa', detail: 'pandas đọc UrbanSound8K.csv; librosa mở file .wav.' },
    { step: '2. Dãy số', libs: 'NumPy · librosa', detail: 'Chuẩn hóa độ dài 88.200 mẫu và tính toán mảng số.' },
    { step: '3. Ảnh Log-Mel', libs: 'librosa · Matplotlib', detail: 'Đổi sóng thành ảnh (128×173) và vẽ kiểm tra.' },
    { step: '4. Mô hình', libs: 'scikit-learn · PyTorch', detail: 'sklearn cho SVM/Random Forest; PyTorch cho 2D CNN.' },
    { step: '5. Đánh giá', libs: 'sklearn · Seaborn', detail: 'Tính accuracy, classification_report, vẽ heatmap.' },
  ];

  return (
    <VisualShell title="Bản đồ 5 chặng & thư viện phụ trách" badge="Theo Cell 03">
      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, idx) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setActive(idx)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              active === idx
                ? 'border-indigo-500 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {s.step}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{stages[active].libs}</div>
        <div className="mt-1 text-slate-700 dark:text-zinc-300">{stages[active].detail}</div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.5.2 (u-9-31): CPU và GPU — Tuần tự vs Song song
// ---------------------------------------------------------------------------
function CpuVsGpuVisual() {
  const [mode, setMode] = useState<'cpu' | 'gpu'>('gpu');
  const items = Array.from({ length: 16 }, (_, i) => i + 1);

  return (
    <VisualShell title="CPU làm tuần tự vs GPU làm đồng loạt" badge="Minh họa khái niệm">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMode('cpu')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
            mode === 'cpu'
              ? 'bg-amber-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Cpu className="h-3.5 w-3.5" /> CPU (làm từng ô)
        </button>
        <button
          type="button"
          onClick={() => setMode('gpu')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
            mode === 'gpu'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          GPU (cùng lúc cả batch)
        </button>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="grid grid-cols-8 gap-1">
          {items.map((n) => (
            <div
              key={n}
              className={`rounded py-1.5 text-center font-mono text-[11px] font-bold ${
                mode === 'gpu'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : n === 1
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-400 dark:bg-zinc-800 dark:text-zinc-500'
              }`}
            >
              {n}
            </div>
          ))}
        </div>
        <p className="mt-2 text-slate-600 dark:text-zinc-400">
          {mode === 'gpu'
            ? 'GPU (như GTX 1650 trong notebook) nhân hàng nghìn phép tính ma trận của cả 32 ảnh cùng lúc.'
            : 'CPU xử lý tuần tự ít luồng một lúc — vẫn chạy đúng nhưng 1 epoch mất lâu hơn nhiều.'}
        </p>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.5.3 (u-9-32): Để dữ liệu đúng chỗ — Cây thư mục bấm sáng từng khúc
// ---------------------------------------------------------------------------
function DirectoryTreeVisual() {
  const [selected, setSelected] = useState<'csv' | 'wav' | 'cache' | 'ckpt'>('wav');
  const paths = {
    csv: { varName: 'METADATA_CSV', full: './data/UrbanSound8K.csv', parts: ['.', 'data', 'UrbanSound8K.csv'] },
    wav: { varName: 'DATA_DIR + fold5', full: './data/fold5/100032-3-0-0.wav', parts: ['.', 'data', 'fold5', '100032-3-0-0.wav'] },
    cache: { varName: 'CACHE_DIR', full: '%LOCALAPPDATA%/urbansound8k_cache/fold5_100032_orig.pt', parts: ['LOCALAPPDATA', 'urbansound8k_cache', 'fold5_100032_orig.pt'] },
    ckpt: { varName: 'CHECKPOINT_DIR', full: './checkpoints/best_model.pt', parts: ['.', 'checkpoints', 'best_model.pt'] },
  };
  const cur = paths[selected];

  return (
    <VisualShell title="Cây thư mục dự án — bấm để soi từng khúc đường dẫn" badge="Theo Cell 03">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(paths) as Array<keyof typeof paths>).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSelected(k)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              selected === k
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {paths[k].varName}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center gap-1">
          <FolderOpen className="mr-1 h-4 w-4 text-amber-500" />
          {cur.parts.map((part, idx) => (
            <span key={idx} className="inline-flex items-center gap-1">
              <span
                className={`rounded px-1.5 py-0.5 font-bold ${
                  idx === cur.parts.length - 1
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                }`}
              >
                {part}
              </span>
              {idx < cur.parts.length - 1 && <span className="text-slate-400">/</span>}
            </span>
          ))}
        </div>
        <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-zinc-400">
          <FileCode2 className="h-3.5 w-3.5" />
          <span>{cur.full}</span>
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.5.4 (u-9-33): Gom các con số cố định — Đổi sample rate tự tính số mẫu
// ---------------------------------------------------------------------------
function ConstantsBoardVisual() {
  const [sr, setSr] = useState(22050);
  const targetSamples = sr * 4;

  return (
    <VisualShell title="Bảng hằng số: đổi sample rate xem số mẫu 4 giây tự tính lại" badge="Tính toán thật">
      <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-1.5 font-semibold text-slate-600 dark:text-zinc-400">Chọn SAMPLE_RATE (Hz)</div>
        <div className="flex flex-wrap gap-1.5">
          {[8000, 16000, 22050, 44100].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setSr(v)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                sr === v ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {v.toLocaleString('vi-VN')} Hz
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 font-mono text-xs text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200">
        TARGET_SAMPLES = {sr} × 4 = <strong>{targetSamples.toLocaleString('vi-VN')}</strong> mẫu
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.5.5 (u-9-34): Chạy lại cho giống: seed — Bộ bài xáo cùng seed vs khác seed
// ---------------------------------------------------------------------------
function seededShuffle(items: string[], seed: number): string[] {
  const arr = [...items];
  let s = seed >>> 0;
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function SeedShuffleVisual() {
  const deck = ['còi', 'chó', 'súng', 'khoan', 'còi hụ', 'nhạc'];
  const [seedA] = useState(42);
  const [seedB, setSeedB] = useState(42);

  const run1 = seededShuffle(deck, seedA);
  const run2 = seededShuffle(deck, seedB);
  const identical = run1.join(',') === run2.join(',');

  return (
    <VisualShell title="Xáo thứ tự clip: cùng seed vs khác seed" badge="Tính toán thật">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSeedB(42)}
          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            seedB === 42
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Shuffle className="h-3.5 w-3.5" /> Dùng cùng seed = 42
        </button>
        <button
          type="button"
          onClick={() => setSeedB((s) => (s === 42 ? 99 : s + 7))}
          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            seedB !== 42
              ? 'bg-amber-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Shuffle className="h-3.5 w-3.5" /> Đổi sang seed = {seedB === 42 ? 99 : seedB}
        </button>
      </div>
      <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div>
          <span className="font-mono font-bold text-slate-600 dark:text-zinc-400">Lần 1 (seed={seedA}):</span>{' '}
          <span className="font-mono text-slate-900 dark:text-zinc-100">[{run1.join(', ')}]</span>
        </div>
        <div>
          <span className="font-mono font-bold text-slate-600 dark:text-zinc-400">Lần 2 (seed={seedB}):</span>{' '}
          <span className="font-mono text-slate-900 dark:text-zinc-100">[{run2.join(', ')}]</span>
        </div>
        <div
          className={`font-semibold ${
            identical ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
          }`}
        >
          {identical ? '→ Giống hệt nhau: kết quả lặp lại được.' : '→ Thứ tự khác nhau: điểm có thể dao động nhẹ.'}
        </div>
      </div>
    </VisualShell>
  );
}

export function Stage9EnvVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-30':
      return <LibrariesRoadmapVisual />;
    case 'u-9-31':
      return <CpuVsGpuVisual />;
    case 'u-9-32':
      return <DirectoryTreeVisual />;
    case 'u-9-33':
      return <ConstantsBoardVisual />;
    case 'u-9-34':
      return <SeedShuffleVisual />;
    default:
      return null;
  }
}
