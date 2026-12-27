import { useEffect, useMemo, useRef, useState } from 'react';
import { computeLogMelSpectrogram, infernoColor, loadRealWav } from '../../lib/audioDsp';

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

/* 9.16.1 75% là giỏi hay dở (u-9-97) */
function BaselineRulerVisual() {
  const milestones = [
    { label: 'Đoán bừa (10 lớp)', pct: 10, color: 'bg-zinc-400' },
    { label: 'SVM + MFCC', pct: 69.06, color: 'bg-amber-500' },
    { label: 'Random Forest + MFCC', pct: 71.8, color: 'bg-indigo-500' },
    { label: 'Mục tiêu vượt mốc (CNN)', pct: 75, color: 'bg-emerald-500' },
  ];

  return (
    <VisualShell title="Thước đo các mốc đối chiếu" badge="Cell 17">
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {milestones.map((m) => (
          <div key={m.label}>
            <div className="flex justify-between font-semibold text-zinc-800 dark:text-zinc-200">
              <span>{m.label}</span>
              <span className="font-mono">{m.pct.toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className={`h-2 rounded-full ${m.color}`} style={{ width: `${m.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.16.2 Tóm mỗi clip thành một hàng số (u-9-98) */
function FlattenSummaryVisual() {
  return (
    <VisualShell title="Ép bảng 2D thành 1 hàng 80 số" badge="40 × 173 → 80">
      <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold text-zinc-700 dark:text-zinc-300">Bảng MFCC theo thời gian</div>
          <div className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">40 hàng × 173 cột</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-center dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold text-emerald-800 dark:text-emerald-300">1 vector cho SVM / RF</div>
          <div className="mt-1 font-mono text-sm font-bold text-emerald-800 dark:text-emerald-200">1 × 80 số</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.16.3 MFCC (u-9-99) */
function MfccVisual() {
  const [wav, setWav] = useState<{ samples: Float32Array; sampleRate: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadRealWav('/audio/real/dog_bark.wav')
      .then((res) => {
        if (!cancelled) setWav(res);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const spec = useMemo(
    () => (wav ? computeLogMelSpectrogram(wav.samples, wav.sampleRate, 1024, 512, 40) : null),
    [wav]
  );

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs || !spec || spec.length === 0) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    const cols = spec.length;
    const rows = spec[0].length;
    cvs.width = cols;
    cvs.height = rows;
    const img = ctx.createImageData(cols, rows);
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const t = Math.max(0, Math.min(1, (spec[x][rows - 1 - y] + 65) / 65));
        const [r, g, b] = infernoColor(t);
        const p = (y * cols + x) * 4;
        img.data[p] = r;
        img.data[p + 1] = g;
        img.data[p + 2] = b;
        img.data[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [spec]);

  const mfccBars = [0.85, 0.45, -0.3, 0.25, 0.15, -0.2, 0.12, -0.08, 0.09, -0.05];

  return (
    <VisualShell title="Từ phổ Mel → 40 hệ số MFCC (dog_bark.wav)" badge="n_mfcc=40">
      {spec && <canvas ref={canvasRef} className="h-20 w-full rounded-xl border border-zinc-200 bg-zinc-950 object-fill dark:border-zinc-700" />}
      <div className="flex h-12 items-center gap-1 rounded-xl border border-zinc-200 bg-white px-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        {mfccBars.map((v, i) => (
          <div key={i} className="flex flex-1 flex-col items-center">
            <div
              className={`w-full rounded ${v >= 0 ? 'bg-indigo-500' : 'bg-rose-400'}`}
              style={{ height: `${Math.max(4, Math.abs(v) * 32)}px` }}
            />
          </div>
        ))}
        <span className="ml-1 font-mono text-[10px] text-zinc-500">…40 hệ số</span>
      </div>
    </VisualShell>
  );
}

/* 9.16.4 Gộp các khung lại (u-9-100) */
function ConcatStatsVisual() {
  return (
    <VisualShell title="np.concatenate([mean, std])" badge="Cell 18">
      <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
        <div className="rounded-xl border border-indigo-200 bg-white p-2.5 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">mfcc.mean(axis=1)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">40 số đầu</div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-white p-2.5 dark:border-emerald-500/30 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">mfcc.std(axis=1)</div>
          <div className="font-bold text-emerald-700 dark:text-emerald-300">40 số sau</div>
        </div>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-center font-mono text-xs font-bold dark:border-zinc-700 dark:bg-zinc-900">
        Ghép lại → Vector 80 chiều
      </div>
    </VisualShell>
  );
}

/* 9.16.5 SVM: kẻ ranh giới (u-9-101) */
function SvmBoundaryVisual() {
  const [kernel, setKernel] = useState<'linear' | 'rbf'>('rbf');

  return (
    <VisualShell title="Ranh giới SVM: Linear vs RBF" badge={`kernel='${kernel}'`}>
      <div className="flex gap-1.5">
        {(['linear', 'rbf'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKernel(k)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              kernel === k ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            kernel='{k}'
          </button>
        ))}
      </div>
      <svg viewBox="0 0 240 100" className="h-24 w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <circle cx="50" cy="30" r="5" fill="#4f46e5" />
        <circle cx="70" cy="65" r="5" fill="#4f46e5" />
        <circle cx="115" cy="48" r="5" fill="#4f46e5" />
        <circle cx="155" cy="28" r="5" fill="#e11d48" />
        <circle cx="180" cy="70" r="5" fill="#e11d48" />
        <circle cx="140" cy="62" r="5" fill="#e11d48" />
        {kernel === 'linear' ? (
          <line x1="115" y1="8" x2="128" y2="92" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 3" />
        ) : (
          <path d="M 105 8 Q 145 50 118 92" fill="none" stroke="#10b981" strokeWidth="2.5" />
        )}
      </svg>
    </VisualShell>
  );
}

/* 9.16.6 StandardScaler (u-9-102) */
function StandardScalerVisual() {
  const [scaled, setScaled] = useState(true);

  return (
    <VisualShell title="StandardScaler() đưa về cùng thang" badge={scaled ? 'Đã chuẩn hóa' : 'Thang gốc lệch'}>
      <button
        type="button"
        onClick={() => setScaled((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {scaled ? 'Xem thang gốc (-500..0)' : 'Áp dụng StandardScaler'}
      </button>
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">MFCC[0]</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">{scaled ? '-1.2 .. +1.2' : '-500 .. 0'}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">MFCC[15]</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">{scaled ? '-1.1 .. +1.1' : '-1 .. +1'}</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.17.1 Núm chỉnh C (u-9-103) */
function TuneCVisual() {
  const [cVal, setCVal] = useState<1 | 10 | 50>(10);
  const desc =
    cVal === 1
      ? 'C = 1.0: Ranh giới mượt, chấp nhận vài điểm nhiễu (Val ổn định).'
      : cVal === 10
      ? 'C = 10.0: Cân bằng tốt nhất trên Validation fold 9.'
      : 'C = 50.0: Uốn sát từng điểm Train, dễ học vẹt!';

  return (
    <VisualShell title="Chọn siêu tham số C trên Validation" badge={`C = ${cVal}.0`}>
      <div className="flex gap-1.5">
        {([1, 10, 50] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCVal(c)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              cVal === c ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            C={c}.0
          </button>
        ))}
      </div>
      <p className="rounded-xl border border-zinc-200 bg-white p-2.5 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        {desc}
      </p>
    </VisualShell>
  );
}

/* 9.17.2 Cây quyết định (u-9-104) */
function DecisionTreeVisual() {
  const [val, setVal] = useState(-150);
  const result = val > -200 ? 'Nhánh Phải → Có thể là còi xe' : 'Nhánh Trái → Có thể là tiếng động cơ';

  return (
    <VisualShell title="Cây hỏi đáp (MFCC[0] > -200?)" badge={`MFCC[0] = ${val}`}>
      <input
        type="range"
        min={-350}
        max={-50}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-full accent-indigo-600"
      />
      <div className="rounded-xl border border-indigo-200 bg-white p-2.5 text-xs font-semibold text-indigo-800 dark:border-indigo-500/30 dark:bg-zinc-900 dark:text-indigo-300">
        {result}
      </div>
    </VisualShell>
  );
}

/* 9.17.3 Random Forest (u-9-105) */
function RandomForestVoteVisual() {
  return (
    <VisualShell title="100 cây bỏ phiếu (n_estimators=100)" badge="Chọn lớp đông phiếu nhất">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold text-emerald-800 dark:text-emerald-300">dog_bark</div>
          <div className="font-mono text-base font-bold text-emerald-800 dark:text-emerald-200">60 phiếu ✓</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold text-zinc-700 dark:text-zinc-300">children_playing</div>
          <div className="font-mono text-base font-bold text-zinc-700 dark:text-zinc-300">40 phiếu</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.17.4 Đọc hai mốc (u-9-106) */
function TwoBenchmarksVisual() {
  return (
    <VisualShell title="Kết quả thật trên Test (Fold 10)" badge="Không augment · MFCC 80 chiều">
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-2 dark:border-amber-500/40 dark:bg-amber-950/30">
          <div className="font-semibold">SVM</div>
          <div className="font-mono text-sm font-bold">69.06%</div>
        </div>
        <div className="rounded-xl border border-indigo-300 bg-indigo-50/70 p-2 dark:border-indigo-500/40 dark:bg-indigo-950/30">
          <div className="font-semibold">Random Forest</div>
          <div className="font-mono text-sm font-bold">71.80%</div>
        </div>
        <div className="rounded-xl border border-dashed border-zinc-400 bg-white p-2 dark:border-zinc-600 dark:bg-zinc-900">
          <div className="font-semibold text-zinc-500">2D CNN</div>
          <div className="font-mono text-sm font-bold text-zinc-500">? %</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.17.5 Những mốc khác (u-9-107) */
function OtherBaselinesVisual() {
  return (
    <VisualShell title="Các mốc cổ điển khác" badge="Mở rộng">
      <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold">KNN</div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Hỏi K clip gần nhất</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold">Logistic Reg</div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Ranh giới phẳng đơn giản</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold">Grad. Boosting</div>
          <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Cây sau sửa lỗi cây trước</div>
        </div>
      </div>
    </VisualShell>
  );
}

export function Stage9BaselineVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-97':
      return <BaselineRulerVisual />;
    case 'u-9-98':
      return <FlattenSummaryVisual />;
    case 'u-9-99':
      return <MfccVisual />;
    case 'u-9-100':
      return <ConcatStatsVisual />;
    case 'u-9-101':
      return <SvmBoundaryVisual />;
    case 'u-9-102':
      return <StandardScalerVisual />;
    case 'u-9-103':
      return <TuneCVisual />;
    case 'u-9-104':
      return <DecisionTreeVisual />;
    case 'u-9-105':
      return <RandomForestVoteVisual />;
    case 'u-9-106':
      return <TwoBenchmarksVisual />;
    case 'u-9-107':
      return <OtherBaselinesVisual />;
    default:
      return null;
  }
}
