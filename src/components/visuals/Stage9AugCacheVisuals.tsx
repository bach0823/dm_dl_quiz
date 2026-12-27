import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Shuffle, Square } from 'lucide-react';
import {
  computeLogMelSpectrogram,
  infernoColor,
  loadRealWav,
  playAudioSamples,
  synthSteadyNoise,
  type PlaybackHandle,
} from '../../lib/audioDsp';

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

function useRealWav(url: string) {
  const [data, setData] = useState<{ samples: Float32Array; sampleRate: number } | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadRealWav(url)
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [url]);
  return data;
}

function SpecCanvas({
  samples,
  sampleRate,
  timeMask,
  freqMask,
  pitchOffset = 0,
  stretchRate = 1,
}: {
  samples: Float32Array;
  sampleRate: number;
  timeMask?: [number, number];
  freqMask?: [number, number];
  pitchOffset?: number;
  stretchRate?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spec = useMemo(
    () => computeLogMelSpectrogram(samples, sampleRate, 1024, 512, 48),
    [samples, sampleRate]
  );

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs || spec.length === 0) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    const cols = spec.length;
    const rows = spec[0].length;
    cvs.width = cols;
    cvs.height = rows;
    const img = ctx.createImageData(cols, rows);
    for (let x = 0; x < cols; x++) {
      const srcX = Math.min(cols - 1, Math.max(0, Math.floor(x * stretchRate)));
      for (let y = 0; y < rows; y++) {
        const srcY = Math.min(rows - 1, Math.max(0, y + pitchOffset));
        const inTimeMask = timeMask && x >= timeMask[0] && x < timeMask[1];
        const inFreqMask = freqMask && y >= freqMask[0] && y < freqMask[1];
        const db = spec[srcX][rows - 1 - srcY];
        const t = inTimeMask || inFreqMask ? 0 : Math.max(0, Math.min(1, (db + 65) / 65));
        const [r, g, b] = inTimeMask || inFreqMask ? [20, 20, 28] : infernoColor(t);
        const p = (y * cols + x) * 4;
        img.data[p] = r;
        img.data[p + 1] = g;
        img.data[p + 2] = b;
        img.data[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [spec, timeMask, freqMask, pitchOffset, stretchRate]);

  return (
    <canvas
      ref={canvasRef}
      className="h-24 w-full rounded-xl border border-zinc-200 bg-zinc-950 object-fill dark:border-zinc-700"
    />
  );
}

/* 9.14.1 Nghe một lần rồi thuộc (u-9-85) */
function OverfitVisual() {
  const [varied, setVaried] = useState(true);

  return (
    <VisualShell title="Học vẹt 1 bản vs Học nhiều biến thể" badge={varied ? 'Đa dạng hơn' : 'Học thuộc lòng'}>
      <button
        type="button"
        onClick={() => setVaried((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {varied ? 'Xem kiểu lặp 1 bản' : 'Thêm biến thể'}
      </button>
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        {(varied ? ['0.85x chậm', '1.0x gốc', '+1.5 cung'] : ['1.0x gốc', '1.0x gốc', '1.0x gốc']).map((lbl, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            Lượt {idx + 1}: {lbl}
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.14.2 Tăng cường dữ liệu (u-9-86) */
function DefaultAugVisual() {
  const [flags, setFlags] = useState({ stretch: true, pitch: true, spec: true });
  const mult = 1 + (flags.stretch ? 1 : 0) + (flags.pitch ? 1 : 0);

  return (
    <VisualShell title="Cấu hình DEFAULT_AUG" badge={`Train ×${mult} mẫu`}>
      <div className="flex flex-wrap gap-1.5 text-xs">
        {(
          [
            { k: 'stretch', label: 'time_stretch' },
            { k: 'pitch', label: 'pitch_shift' },
            { k: 'spec', label: 'specaugment' },
          ] as const
        ).map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => setFlags((f) => ({ ...f, [item.k]: !f[item.k] }))}
            className={`rounded-lg px-2.5 py-1 font-mono font-semibold ${
              flags[item.k]
                ? 'bg-emerald-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400'
            }`}
          >
            {item.label}: {flags[item.k] ? 'True' : 'False'}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white px-2.5 py-2 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        Số mẫu train = 7.079 × {mult} = <strong>{(7079 * mult).toLocaleString('vi-VN')}</strong> mẫu
      </div>
    </VisualShell>
  );
}

/* 9.14.3 Chỉ làm trên bài tập (u-9-87) */
function TrainOnlyAugVisual() {
  return (
    <VisualShell title="Chỉ augment trên TRAIN_FOLDS (1–8)" badge="Cell 09">
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">Train (1–8)</div>
          <div className="font-mono text-[11px] font-bold">7.079 × 3 = 21.237</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Val (9)</div>
          <div className="font-mono text-[11px]">816 × 1 (gốc)</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Test (10)</div>
          <div className="font-mono text-[11px]">837 × 1 (gốc)</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.14.4 Kéo nhanh, kéo chậm (u-9-88) */
function TimeStretchVisual() {
  const wav = useRealWav('/audio/real/dog_bark.wav');
  const [rate, setRate] = useState(1.0);
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !wav) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    handleRef.current = playAudioSamples(wav.samples, wav.sampleRate, {
      playbackRate: rate,
      onEnded: () => setPlaying(false),
    });
  };

  return (
    <VisualShell title="Time Stretch (dog_bark.wav)" badge={`rate = ${rate.toFixed(2)}x`}>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="range"
          min={0.8}
          max={1.2}
          step={0.05}
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="min-w-[140px] flex-1 accent-indigo-600"
        />
        <button
          type="button"
          onClick={togglePlay}
          disabled={!wav}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          Nghe
        </button>
      </div>
      {wav && <SpecCanvas samples={wav.samples} sampleRate={wav.sampleRate} stretchRate={rate} />}
    </VisualShell>
  );
}

/* 9.14.5 Nâng giọng, hạ giọng (u-9-89) */
function PitchShiftVisual() {
  const wav = useRealWav('/audio/real/siren.wav');
  const [steps, setSteps] = useState<-2 | 0 | 2>(0);
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !wav) {
      setPlaying(false);
      return;
    }
    const factor = Math.pow(2, steps / 12);
    setPlaying(true);
    handleRef.current = playAudioSamples(wav.samples, wav.sampleRate, {
      playbackRate: factor,
      onEnded: () => setPlaying(false),
    });
  };

  return (
    <VisualShell title="Pitch Shift (siren.wav)" badge={`n_steps = ${steps > 0 ? `+${steps}` : steps}`}>
      <div className="flex flex-wrap gap-1.5">
        {([-2, 0, 2] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSteps(s)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              steps === s ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {s > 0 ? `+${s}` : s} cung
          </button>
        ))}
        <button
          type="button"
          onClick={togglePlay}
          disabled={!wav}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          Nghe
        </button>
      </div>
      {wav && <SpecCanvas samples={wav.samples} sampleRate={wav.sampleRate} pitchOffset={steps * 3} />}
    </VisualShell>
  );
}

/* 9.14.6 Che bớt ảnh (u-9-90) */
function SpecAugmentVisual() {
  const wav = useRealWav('/audio/real/dog_bark.wav');
  const [seed, setSeed] = useState(1);

  const timeMask: [number, number] = [(seed * 17) % 35, ((seed * 17) % 35) + 12];
  const freqMask: [number, number] = [(seed * 11) % 30, ((seed * 11) % 30) + 10];

  return (
    <VisualShell title="SpecAugment trên Log-Mel thật" badge="Che thời gian + tần số">
      <button
        type="button"
        onClick={() => setSeed((s) => s + 1)}
        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        <Shuffle className="h-3 w-3" /> Che ngẫu nhiên lại
      </button>
      {wav && (
        <SpecCanvas samples={wav.samples} sampleRate={wav.sampleRate} timeMask={timeMask} freqMask={freqMask} />
      )}
    </VisualShell>
  );
}

/* 9.14.7 Những phép khác (u-9-91) */
function OtherAugVisual() {
  const wav = useRealWav('/audio/real/car_horn.wav');
  const [kind, setKind] = useState<'noise' | 'shift' | 'mixup'>('noise');
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !wav) {
      setPlaying(false);
      return;
    }
    const len = wav.samples.length;
    const out = new Float32Array(len);
    if (kind === 'noise') {
      const noise = synthSteadyNoise(len / wav.sampleRate, wav.sampleRate, 9, 0.25);
      for (let i = 0; i < len; i++) out[i] = wav.samples[i] * 0.85 + noise[i] * 0.15;
    } else if (kind === 'shift') {
      const shift = Math.floor(len * 0.35);
      for (let i = 0; i < len; i++) out[i] = wav.samples[(i + shift) % len];
    } else {
      for (let i = 0; i < len; i++) out[i] = wav.samples[i] * 0.6 + wav.samples[len - 1 - i] * 0.4;
    }
    setPlaying(true);
    handleRef.current = playAudioSamples(out, wav.sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Nghe thử các phép mở rộng" badge={kind}>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'noise', label: 'Thêm tạp âm' },
            { id: 'shift', label: 'Dịch thời gian' },
            { id: 'mixup', label: 'Mixup' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setKind(m.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              kind === m.id ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {m.label}
          </button>
        ))}
        <button
          type="button"
          onClick={togglePlay}
          disabled={!wav}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          Nghe
        </button>
      </div>
    </VisualShell>
  );
}

/* 9.15.1 Đừng tính lại mãi (u-9-92) */
function CacheSpeedVisual() {
  return (
    <VisualShell title="Tính lại mỗi lượt vs Cache ra .pt" badge="Cell 12">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-2.5 dark:border-rose-500/40 dark:bg-rose-950/30">
          <div className="font-semibold text-rose-800 dark:text-rose-300">Không cache</div>
          <div className="mt-1 font-mono text-sm font-bold">~45 phút / lượt</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold text-emerald-800 dark:text-emerald-300">Đọc file .pt</div>
          <div className="mt-1 font-mono text-sm font-bold">Vài giây / lượt</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.15.2 Lưu cho gọn (u-9-93) */
function Float16SizeVisual() {
  return (
    <VisualShell title="Dung lượng ~22.890 file cache" badge="spec.half()">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">float32 (32-bit)</div>
          <div className="font-mono text-sm font-bold">~86 KB/ảnh · ~1.9 GB</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="text-[11px] text-emerald-700 dark:text-emerald-300">float16 (16-bit)</div>
          <div className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-200">~43 KB/ảnh · ~0.95 GB</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.15.3 Làm trước hay làm tại chỗ (u-9-94) */
function OfflineVsOnlineVisual() {
  return (
    <VisualShell title="Offline (trước train) vs Online (lúc học)" badge="Cell 09 & 13">
      <div className="space-y-1.5 text-xs">
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-2 dark:border-amber-500/40 dark:bg-amber-950/30">
          <strong>Offline (1 lần):</strong> time_stretch + pitch_shift → lưu cố định thành file <code>.pt</code>.
        </div>
        <div className="rounded-xl border border-indigo-300 bg-indigo-50/70 p-2 dark:border-indigo-500/40 dark:bg-indigo-950/30">
          <strong>Online (mỗi mẫu):</strong> SpecAugment → che ngẫu nhiên trực tiếp trên tensor trong RAM.
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.15.4 Dataset (u-9-95) */
const SAMPLE_DRAWERS = [
  { idx: 0, file: 'fold1_100032_orig.pt', label: 'dog_bark (3)' },
  { idx: 1, file: 'fold1_100032_stretch.pt', label: 'dog_bark (3)' },
  { idx: 2, file: 'fold1_100032_pitch.pt', label: 'dog_bark (3)' },
];

function DatasetDrawerVisual() {
  const [idx, setIdx] = useState(0);
  const item = SAMPLE_DRAWERS[idx];

  return (
    <VisualShell title="CachedUrbanSoundDataset[idx]" badge="len = 21.237">
      <div className="flex gap-1.5">
        {SAMPLE_DRAWERS.map((d) => (
          <button
            key={d.idx}
            type="button"
            onClick={() => setIdx(d.idx)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              idx === d.idx ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            idx = {d.idx}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div>File: <strong>{item.file}</strong></div>
        <div className="mt-1 text-indigo-700 dark:text-indigo-300">Trả về: (tensor (1, 128, 173), "{item.label}")</div>
      </div>
    </VisualShell>
  );
}

/* 9.15.5 DataLoader (u-9-96) */
function DataLoaderVisual() {
  const [shuffle, setShuffle] = useState(true);
  const items = shuffle
    ? ['dog_bark', 'siren', 'car_horn', 'drilling', 'gun_shot', 'children']
    : ['dog_bark', 'dog_bark', 'dog_bark', 'siren', 'siren', 'siren'];

  return (
    <VisualShell title="DataLoader gom Batch (BATCH_SIZE=32)" badge={shuffle ? 'shuffle=True' : 'shuffle=False'}>
      <button
        type="button"
        onClick={() => setShuffle((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {shuffle ? 'Thử tắt shuffle' : 'Bật shuffle=True'}
      </button>
      <div className="flex flex-wrap gap-1.5">
        {items.map((lbl, i) => (
          <span
            key={i}
            className="rounded-lg border border-zinc-200 bg-white px-2 py-1 font-mono text-[11px] font-semibold dark:border-zinc-700 dark:bg-zinc-900"
          >
            {lbl}
          </span>
        ))}
      </div>
    </VisualShell>
  );
}

export function Stage9AugCacheVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-85':
      return <OverfitVisual />;
    case 'u-9-86':
      return <DefaultAugVisual />;
    case 'u-9-87':
      return <TrainOnlyAugVisual />;
    case 'u-9-88':
      return <TimeStretchVisual />;
    case 'u-9-89':
      return <PitchShiftVisual />;
    case 'u-9-90':
      return <SpecAugmentVisual />;
    case 'u-9-91':
      return <OtherAugVisual />;
    case 'u-9-92':
      return <CacheSpeedVisual />;
    case 'u-9-93':
      return <Float16SizeVisual />;
    case 'u-9-94':
      return <OfflineVsOnlineVisual />;
    case 'u-9-95':
      return <DatasetDrawerVisual />;
    case 'u-9-96':
      return <DataLoaderVisual />;
    default:
      return null;
  }
}
