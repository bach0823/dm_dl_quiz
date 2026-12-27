import { useState } from 'react';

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

/* 9.24.1 Bật tắt từng thứ (u-9-141) */
function AblationTogglesVisual() {
  const [stretch, setStretch] = useState(true);
  const [pitch, setPitch] = useState(true);
  const [spec, setSpec] = useState(true);
  const mult = 1 + (stretch ? 1 : 0) + (pitch ? 1 : 0);

  return (
    <VisualShell title="Công tắc Ablation Study" badge={`Train ${mult}x (${(7079 * mult).toLocaleString('vi-VN')})`}>
      <div className="flex flex-wrap gap-1.5 text-xs">
        <button
          type="button"
          onClick={() => setStretch((v) => !v)}
          className={`rounded-lg px-2.5 py-1 font-mono font-semibold ${
            stretch ? 'bg-emerald-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          stretch: {stretch ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          onClick={() => setPitch((v) => !v)}
          className={`rounded-lg px-2.5 py-1 font-mono font-semibold ${
            pitch ? 'bg-emerald-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          pitch: {pitch ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          onClick={() => setSpec((v) => !v)}
          className={`rounded-lg px-2.5 py-1 font-mono font-semibold ${
            spec ? 'bg-emerald-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          SpecAugment: {spec ? 'ON' : 'OFF'}
        </button>
      </div>
    </VisualShell>
  );
}

/* 9.24.2 Kết quả bất ngờ (u-9-142) */
function AblationBarsVisual() {
  const rows = [
    { name: '1. Không augment (1x)', acc: 75.75, color: 'bg-rose-500' },
    { name: '2. Chỉ SpecAugment (1x)', acc: 72.28, color: 'bg-amber-500' },
    { name: '3. Chỉ Time stretch (2x)', acc: 72.76, color: 'bg-emerald-500' },
    { name: '4. Chỉ Pitch shift (2x)', acc: 73.6, color: 'bg-purple-500' },
    { name: '5. Đủ 3 kỹ thuật (3x)', acc: 75.75, color: 'bg-indigo-600' },
  ];

  return (
    <VisualShell title="Kết quả thật 5 cấu hình Ablation (Cell 32–34)" badge="Fold 10">
      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex justify-between font-semibold">
              <span>{r.name}</span>
              <span className="font-mono">{r.acc.toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className={`h-2 rounded-full ${r.color}`} style={{ width: `${r.acc}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.24.3 Tính cả cái giá (u-9-143) */
function ComputeCostVisual() {
  return (
    <VisualShell title="Tổng lượt xử lý mẫu (Số mẫu × Số epoch)" badge="Gấp ~1.5x">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold">Không augment</div>
          <div className="mt-1 font-mono text-[11px] text-zinc-500">7.079 × 42 epoch</div>
          <div className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">~297.318 lượt</div>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-2.5 dark:border-amber-500/40 dark:bg-amber-950/30">
          <div className="font-semibold text-amber-900 dark:text-amber-200">Đủ 3 kỹ thuật</div>
          <div className="mt-1 font-mono text-[11px] text-amber-700 dark:text-amber-300">21.237 × 21 epoch</div>
          <div className="font-mono text-sm font-bold text-amber-900 dark:text-amber-100">~445.977 lượt</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.24.4 Chưa kết luận được gì chắc (u-9-144) */
function NoiseRangeVisual() {
  const rows = [
    { name: 'Không aug', acc: 75.75 },
    { name: 'SpecAug', acc: 72.28 },
    { name: 'Stretch', acc: 72.76 },
    { name: 'Pitch', acc: 73.6 },
    { name: 'Đủ 3 phép', acc: 75.75 },
  ];

  return (
    <VisualShell title="Biên độ nhiễu 1–3% (Minh họa 1 seed / 1 fold)" badge="Cell 31">
      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between font-mono">
            <span className="font-sans font-semibold">{r.name}</span>
            <span>
              {r.acc.toFixed(2)}% <span className="text-zinc-400">(±2.5% minh họa)</span>
            </span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.24.5 Đường học bản không augment (u-9-145) */
function NoAugCurveVisual() {
  return (
    <VisualShell title="Không augment (42 epoch) vs Chính (21 epoch)" badge="Cell 35–36">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-2.5 dark:border-rose-500/40 dark:bg-rose-950/30">
          <div className="font-bold text-rose-800 dark:text-rose-300">Không augment</div>
          <div className="mt-1 text-[11px]">Train loss xuống rất sâu, Val loss đi ngang ~0.92 (42 epoch).</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">Đủ 3 phép (Chính)</div>
          <div className="mt-1 text-[11px]">Val loss đạt đáy 0.7550, dừng sớm ở epoch 21.</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.25.1 Tách con số 75,75 (u-9-146) */
const REAL_CLASS_F1 = [
  { cls: 'gun_shot', f1: 92.75, n: 32 },
  { cls: 'street_music', f1: 84.62, n: 100 },
  { cls: 'car_horn', f1: 82.14, n: 33 },
  { cls: 'jackhammer', f1: 81.37, n: 96 },
  { cls: 'dog_bark', f1: 79.02, n: 100 },
  { cls: 'drilling', f1: 76.04, n: 100 },
  { cls: 'engine_idling', f1: 73.22, n: 93 },
  { cls: 'children_playing', f1: 68.85, n: 100 },
  { cls: 'siren', f1: 68.12, n: 83 },
  { cls: 'air_conditioner', f1: 64.0, n: 100 },
];

function SplitAccuracyVisual() {
  return (
    <VisualShell title="F1-score thật từng lớp (837 clip test)" badge="Cell 38–39">
      <div className="space-y-1 rounded-xl border border-zinc-200 bg-white p-2.5 text-[11px] dark:border-zinc-700 dark:bg-zinc-900">
        {REAL_CLASS_F1.map((r) => (
          <div key={r.cls} className="flex items-center gap-2 font-mono">
            <span className="w-28 truncate font-semibold">{r.cls}</span>
            <div className="h-2 flex-1 rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-2 rounded-full ${r.f1 >= 80 ? 'bg-emerald-500' : r.f1 >= 70 ? 'bg-indigo-500' : 'bg-rose-500'}`}
                style={{ width: `${r.f1}%` }}
              />
            </div>
            <span className="w-12 text-right">{r.f1.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.25.2 Precision (u-9-147) */
function PrecisionVisual() {
  return (
    <VisualShell title="Precision của car_horn = 23 / 23 = 100%" badge="Cell 38">
      <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-xs dark:border-emerald-500/40 dark:bg-emerald-950/30">
        <div>
          Mạng hô <code>car_horn</code> <strong>23 lần</strong> → cả <strong>23 lần</strong> đều đúng là còi xe.
        </div>
        <div className="mt-1 font-mono font-bold text-emerald-800 dark:text-emerald-200">
          Precision = 23 / 23 = 1.0000 (100%)
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.25.3 Recall (u-9-148) */
function RecallVisual() {
  return (
    <VisualShell title="Recall của car_horn = 23 / 33 = 69.70%" badge="Cell 38">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold text-emerald-800 dark:text-emerald-300">Tìm đúng</div>
          <div className="font-mono text-base font-bold">23 / 33 clip</div>
        </div>
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-2.5 dark:border-rose-500/40 dark:bg-rose-950/30">
          <div className="font-semibold text-rose-800 dark:text-rose-300">Bị bỏ sót</div>
          <div className="font-mono text-base font-bold">10 clip (~30%)</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.25.4 F1 và support (u-9-149) */
function F1CalculatorVisual() {
  const [p, setP] = useState(100);
  const [r, setR] = useState(70);
  const f1 = p + r > 0 ? (2 * p * r) / (p + r) : 0;
  const avg = (p + r) / 2;

  return (
    <VisualShell title="F1 = 2×P×R / (P + R)" badge={`F1 = ${f1.toFixed(1)}%`}>
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-20 font-mono">P = {p}%</span>
          <input type="range" min={10} max={100} value={p} onChange={(e) => setP(Number(e.target.value))} className="flex-1 accent-indigo-600" />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-20 font-mono">R = {r}%</span>
          <input type="range" min={10} max={100} value={r} onChange={(e) => setR(Number(e.target.value))} className="flex-1 accent-indigo-600" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-indigo-200 bg-white p-2 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="font-sans text-[10px] text-zinc-500">F1 (điều hòa)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">{f1.toFixed(1)}%</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-sans text-[10px] text-zinc-500">Trung bình cộng</div>
          <div className="font-bold text-zinc-600 dark:text-zinc-400">{avg.toFixed(1)}%</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.25.5 Gộp mười lớp (u-9-150) */
function MacroVsWeightedVisual() {
  return (
    <VisualShell title="Macro avg vs Weighted avg (Cell 38)" badge="837 clip test">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-indigo-200 bg-white p-2.5 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="font-bold text-indigo-700 dark:text-indigo-300">Macro avg F1</div>
          <div className="mt-1 font-mono text-base font-bold">0.7701</div>
          <div className="text-[11px] text-zinc-500">10 lớp ngang quyền nhau</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Weighted avg F1</div>
          <div className="mt-1 font-mono text-base font-bold">0.7552</div>
          <div className="text-[11px] text-zinc-500">Nhân trọng số theo support</div>
        </div>
      </div>
    </VisualShell>
  );
}

export function Stage9EvalVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-141':
      return <AblationTogglesVisual />;
    case 'u-9-142':
      return <AblationBarsVisual />;
    case 'u-9-143':
      return <ComputeCostVisual />;
    case 'u-9-144':
      return <NoiseRangeVisual />;
    case 'u-9-145':
      return <NoAugCurveVisual />;
    case 'u-9-146':
      return <SplitAccuracyVisual />;
    case 'u-9-147':
      return <PrecisionVisual />;
    case 'u-9-148':
      return <RecallVisual />;
    case 'u-9-149':
      return <F1CalculatorVisual />;
    case 'u-9-150':
      return <MacroVsWeightedVisual />;
    default:
      return null;
  }
}
