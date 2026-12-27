import { useEffect, useMemo, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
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

/* 9.18.1 Để máy tự tìm dấu hiệu (u-9-108) */
function EndToEndCompareVisual() {
  return (
    <VisualShell title="80 số viết tay vs Nguyên ảnh phổ 2D" badge="Cell 20">
      <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Baseline (80 số MFCC)</div>
          <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
            Gộp trung bình qua thời gian → mất nhịp lặp đều của tiếng khoan.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">2D CNN (1 × 128 × 173)</div>
          <p className="mt-1 text-[11px] text-emerald-900/80 dark:text-emerald-200/90">
            Tự học ô lọc dò vạch dọc, vệt ngang ngay trên ảnh phổ.
          </p>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.18.2 Ô soi trượt trên ảnh (u-9-109) */
function ConvFilterRealVisual() {
  const [wav, setWav] = useState<{ samples: Float32Array; sampleRate: number } | null>(null);
  const [filterMode, setFilterMode] = useState<'orig' | 'horiz' | 'vert'>('horiz');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadRealWav('/audio/real/siren.wav')
      .then((res) => {
        if (!cancelled) setWav(res);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const spec = useMemo(
    () => (wav ? computeLogMelSpectrogram(wav.samples, wav.sampleRate, 1024, 512, 48) : null),
    [wav]
  );

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs || !spec || spec.length < 3) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    const cols = spec.length;
    const rows = spec[0].length;
    cvs.width = cols;
    cvs.height = rows;
    const img = ctx.createImageData(cols, rows);
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const val = spec[x][rows - 1 - y];
        let t = Math.max(0, Math.min(1, (val + 65) / 65));
        if (filterMode === 'horiz' && y > 0 && y < rows - 1) {
          const diff = Math.abs(spec[x][rows - 1 - (y + 1)] - spec[x][rows - 1 - (y - 1)]);
          t = Math.min(1, diff / 22);
        } else if (filterMode === 'vert' && x > 0 && x < cols - 1) {
          const diff = Math.abs(spec[x + 1][rows - 1 - y] - spec[x - 1][rows - 1 - y]);
          t = Math.min(1, diff / 22);
        }
        const [r, g, b] = infernoColor(t);
        const p = (y * cols + x) * 4;
        img.data[p] = r;
        img.data[p + 1] = g;
        img.data[p + 2] = b;
        img.data[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [spec, filterMode]);

  return (
    <VisualShell title="Tích chập 2D trên ảnh phổ thật (siren.wav)" badge={filterMode}>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'orig', label: 'Ảnh gốc' },
            { id: 'horiz', label: 'Lọc mép ngang' },
            { id: 'vert', label: 'Lọc vạch dọc' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setFilterMode(m.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              filterMode === m.id ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      {spec && (
        <canvas
          ref={canvasRef}
          className="h-24 w-full rounded-xl border border-zinc-200 bg-zinc-950 object-fill dark:border-zinc-700"
        />
      )}
    </VisualShell>
  );
}

/* 9.18.3 Số trong ô do máy học (u-9-110) */
function LearnableKernelVisual() {
  const [trained, setTrained] = useState(true);
  const weights = trained ? [-1, -1, -1, 0, 0, 0, 1, 1, 1] : [0.2, -0.4, 0.1, -0.1, 0.5, -0.3, 0.2, 0.1, -0.2];

  return (
    <VisualShell title="Ô lọc 3 × 3 tự học (kernel_size=3)" badge={trained ? 'Sau khi học (dò ngang)' : 'Khởi tạo ngẫu nhiên'}>
      <button
        type="button"
        onClick={() => setTrained((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {trained ? 'Xem lúc mới khởi tạo' : 'Cập nhật sau khi học'}
      </button>
      <div className="mx-auto grid w-36 grid-cols-3 gap-1 font-mono text-xs">
        {weights.map((w, i) => (
          <div
            key={i}
            className={`rounded-lg border py-1.5 text-center font-bold ${
              w > 0.4
                ? 'border-emerald-400 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200'
                : w < -0.4
                ? 'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-200'
                : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {w > 0 ? `+${w}` : w}
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.18.4 Nhiều ô, nhiều kênh (u-9-111) */
function MultiChannelVisual() {
  return (
    <VisualShell title="1 ảnh vào → 32 kênh đặc trưng ra" badge="out_channels=32">
      <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]">
        <div className="rounded-xl border border-indigo-300 bg-indigo-50 p-2 font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
          Kênh 1 (ngang)
        </div>
        <div className="rounded-xl border border-indigo-300 bg-indigo-50 p-2 font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
          Kênh 2 (dọc)
        </div>
        <div className="rounded-xl border border-indigo-300 bg-indigo-50 p-2 font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
          Kênh 3 (chéo)
        </div>
        <div className="rounded-xl border border-dashed border-zinc-400 bg-white p-2 font-bold text-zinc-600 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
          … +29 kênh
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.18.5 ReLU (u-9-112) */
function ReluVisual() {
  const inputs = [-10, -2, 0, 3, 8];

  return (
    <VisualShell title="ReLU: max(0, x)" badge="Bỏ phần âm">
      <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
        {inputs.map((v, i) => {
          const out = Math.max(0, v);
          return (
            <div key={i} className="rounded-xl border border-zinc-200 bg-white p-1.5 dark:border-zinc-700 dark:bg-zinc-900">
              <div className="text-[11px] text-zinc-500">{v}</div>
              <div className={`mt-0.5 font-bold ${v < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                → {out}
              </div>
            </div>
          );
        })}
      </div>
    </VisualShell>
  );
}

/* 9.18.6 BatchNorm (u-9-113) */
function BatchNormVisual() {
  return (
    <VisualShell title="BatchNorm2d: giữ số trong tầm" badge="mean=0, std=1">
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-sans text-[11px] text-zinc-500">Trước BatchNorm</div>
          <div className="mt-1 font-bold">[100, 200, 300]</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-sans text-[11px] text-emerald-700 dark:text-emerald-300">Sau BatchNorm</div>
          <div className="mt-1 font-bold text-emerald-800 dark:text-emerald-200">[-1.22, 0.00, 1.22]</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.18.7 MaxPool (u-9-114) */
function MaxPoolVisual() {
  const grid = [
    [1, 3, 0, 0],
    [2, 9, 0, 1],
    [4, 0, 7, 2],
    [1, 1, 3, 5],
  ];
  const pooled = [9, 1, 4, 7];

  return (
    <VisualShell title="MaxPool2d(2, 2): lưới 4×4 → 2×2" badge="Giảm 4× số ô">
      <div className="grid grid-cols-2 gap-3 items-center">
        <div className="grid grid-cols-4 gap-1 font-mono text-xs">
          {grid.flat().map((v, idx) => {
            const isMax = v === 9 || (idx === 3 && v === 1) || v === 4 || v === 7;
            return (
              <div
                key={idx}
                className={`rounded border py-1 text-center ${
                  isMax
                    ? 'border-indigo-400 bg-indigo-100 font-bold text-indigo-900 dark:bg-indigo-900/60 dark:text-indigo-200'
                    : 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
                }`}
              >
                {v}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-1.5 font-mono text-xs">
          {pooled.map((v, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-emerald-400 bg-emerald-100 py-2 text-center font-bold text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200"
            >
              {v}
            </div>
          ))}
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.19.1 Dropout (u-9-115) */
function DropoutVisual() {
  const [seed, setSeed] = useState(1);
  const channels = Array.from({ length: 8 }, (_, i) => ((i + seed) * 7) % 10 < 3);

  return (
    <VisualShell title="Dropout2d lúc Train (tắt ngẫu nhiên kênh)" badge="Eval: bật 100%">
      <button
        type="button"
        onClick={() => setSeed((s) => s + 1)}
        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        <Shuffle className="h-3 w-3" /> Lượt học mới
      </button>
      <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]">
        {channels.map((off, i) => (
          <div
            key={i}
            className={`rounded-lg border py-1.5 font-semibold ${
              off
                ? 'border-zinc-300 bg-zinc-200/70 text-zinc-400 line-through dark:border-zinc-700 dark:bg-zinc-800'
                : 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-200'
            }`}
          >
            Kênh {i + 1}
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.19.2 Một khối, rồi bốn khối (u-9-116) */
function FourBlocksVisual() {
  const stages = [
    { name: 'Đầu vào', shape: '1 × 128 × 173' },
    { name: 'ConvBlock 1', shape: '32 × 64 × 86' },
    { name: 'ConvBlock 2', shape: '64 × 32 × 43' },
    { name: 'ConvBlock 3', shape: '128 × 16 × 21' },
    { name: 'ConvBlock 4', shape: '256 × 8 × 10' },
  ];

  return (
    <VisualShell title="4 khối ConvBlock nối tiếp" badge="Kênh tăng, ảnh nhỏ dần">
      <div className="space-y-1">
        {stages.map((s) => (
          <div
            key={s.name}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
          >
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">{s.name}</span>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{s.shape}</span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.19.3 Gộp còn 256 số (u-9-117) */
function GlobalAvgPoolVisual() {
  return (
    <VisualShell title="AdaptiveAvgPool2d((1, 1))" badge="256 × 8 × 10 → 256">
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-sans text-[11px] text-zinc-500">Bảng mẫu [1, 3, 5, 7]</div>
          <div className="mt-1 font-bold">4 số</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-center dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-sans text-[11px] text-emerald-700 dark:text-emerald-300">Trung bình</div>
          <div className="mt-1 font-bold text-emerald-800 dark:text-emerald-200">4.0</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.19.4 Ra mười điểm số (u-9-118) */
function LogitsVisual() {
  const scores = [
    { cls: 'car_horn', val: 2.0 },
    { cls: 'dog_bark', val: 1.0 },
    { cls: 'drilling', val: 0.0 },
    { cls: 'siren', val: -0.4 },
  ];

  return (
    <VisualShell title="Điểm thô (Logits) đầu ra" badge="Cao nhất = Dự đoán">
      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {scores.map((s, idx) => (
          <div key={s.cls} className="flex items-center justify-between font-mono">
            <span className={idx === 0 ? 'font-bold text-emerald-700 dark:text-emerald-300' : 'text-zinc-700 dark:text-zinc-300'}>
              {s.cls}
            </span>
            <span className={idx === 0 ? 'font-bold text-emerald-700 dark:text-emerald-300' : 'text-zinc-600 dark:text-zinc-400'}>
              {s.val.toFixed(1)} {idx === 0 ? '← Chọn' : ''}
            </span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.19.5 Mạng to cỡ nào (u-9-119) */
function ParamCountVisual() {
  return (
    <VisualShell title="Quy mô tham số (Cell 22)" badge="422,506 tham số">
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold">UrbanSoundCNN</div>
          <div className="font-mono font-bold text-emerald-800 dark:text-emerald-200">0.42M</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold">ResNet-18</div>
          <div className="font-mono font-bold">11.7M</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold">ResNet-50</div>
          <div className="font-mono font-bold">25.6M</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.19.6 Những kiểu mạng khác (u-9-120) */
function OtherNetsVisual() {
  const nets = [
    { name: 'CNN 1D', desc: 'Đọc thẳng sóng âm thô' },
    { name: 'CRNN', desc: 'CNN + nhớ trình tự thời gian' },
    { name: 'Transfer', desc: 'Mượn mạng học sẵn trên kho lớn' },
    { name: 'Transformer', desc: 'Liên hệ các đoạn ở xa nhau' },
  ];

  return (
    <VisualShell title="4 hướng kiến trúc khác" badge="Mở rộng">
      <div className="grid grid-cols-2 gap-2 text-xs">
        {nets.map((n) => (
          <div key={n.name} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-bold text-indigo-700 dark:text-indigo-300">{n.name}</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">{n.desc}</div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

export function Stage9CnnVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-108':
      return <EndToEndCompareVisual />;
    case 'u-9-109':
      return <ConvFilterRealVisual />;
    case 'u-9-110':
      return <LearnableKernelVisual />;
    case 'u-9-111':
      return <MultiChannelVisual />;
    case 'u-9-112':
      return <ReluVisual />;
    case 'u-9-113':
      return <BatchNormVisual />;
    case 'u-9-114':
      return <MaxPoolVisual />;
    case 'u-9-115':
      return <DropoutVisual />;
    case 'u-9-116':
      return <FourBlocksVisual />;
    case 'u-9-117':
      return <GlobalAvgPoolVisual />;
    case 'u-9-118':
      return <LogitsVisual />;
    case 'u-9-119':
      return <ParamCountVisual />;
    case 'u-9-120':
      return <OtherNetsVisual />;
    default:
      return null;
  }
}
