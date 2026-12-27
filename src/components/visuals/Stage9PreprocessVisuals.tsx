import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import {
  computeLogMelSpectrogram,
  computeSTFT,
  infernoColor,
  loadRealWav,
  playAudioSamples,
  resampleLowPass,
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

function WaveformCanvas({ samples, highlightStart01 = 0, highlightEnd01 = 1 }: { samples: Float32Array; highlightStart01?: number; highlightEnd01?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    const w = cvs.width;
    const h = cvs.height;
    ctx.clearRect(0, 0, w, h);

    // Highlight region
    const hx1 = highlightStart01 * w;
    const hx2 = highlightEnd01 * w;
    ctx.fillStyle = 'rgba(79, 70, 229, 0.14)';
    ctx.fillRect(hx1, 0, Math.max(0, hx2 - hx1), h);

    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const step = Math.max(1, Math.floor(samples.length / w));
    const mid = h / 2;
    for (let x = 0; x < w; x++) {
      const idx = Math.min(samples.length - 1, x * step);
      let min = 1;
      let max = -1;
      for (let j = 0; j < step && idx + j < samples.length; j++) {
        const v = samples[idx + j];
        if (v < min) min = v;
        if (v > max) max = v;
      }
      ctx.moveTo(x, mid + min * (mid - 4));
      ctx.lineTo(x, mid + max * (mid - 4));
    }
    ctx.stroke();
  }, [samples, highlightStart01, highlightEnd01]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={64}
      className="h-16 w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"
    />
  );
}

function MelCanvas({
  samples,
  sampleRate,
  fftSize,
  hopSize,
  nMels,
}: {
  samples: Float32Array;
  sampleRate: number;
  fftSize: number;
  hopSize: number;
  nMels: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const spec = useMemo(
    () => computeLogMelSpectrogram(samples, sampleRate, fftSize, hopSize, nMels),
    [samples, sampleRate, fftSize, hopSize, nMels]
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
      for (let y = 0; y < rows; y++) {
        const db = spec[x][rows - 1 - y];
        const t = Math.max(0, Math.min(1, (db + 65) / 65));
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

  return (
    <canvas
      ref={canvasRef}
      className="h-28 w-full rounded-xl border border-zinc-200 bg-zinc-950 object-fill dark:border-zinc-700"
    />
  );
}

/* 9.12.1 Một cái khuôn chung (u-9-69) */
function UniformMoldVisual() {
  return (
    <VisualShell title="Dây chuyền về cùng 88.200 số" badge="Cell 08">
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-2.5 py-2 dark:border-zinc-700 dark:bg-zinc-900">
          <span>Clip A: 4s · 44.100 Hz · 2 kênh (352.800 số)</span>
          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">→ 88.200</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-2.5 py-2 dark:border-zinc-700 dark:bg-zinc-900">
          <span>Clip B: 1s · 22.050 Hz · 1 kênh (22.050 số)</span>
          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">→ 88.200</span>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.12.2 Đổi về một nhịp đo (u-9-70) */
function ResampleVisual() {
  const wav = useRealWav('/audio/real/car_horn.wav');
  const [rate, setRate] = useState<22050 | 8000>(22050);
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !wav) {
      setPlaying(false);
      return;
    }
    const out = rate === 22050 ? wav.samples : resampleLowPass(wav.samples, wav.sampleRate, rate);
    setPlaying(true);
    handleRef.current = playAudioSamples(out, rate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Nghe thử Resample (car_horn.wav)" badge={`${rate} Hz`}>
      <div className="flex flex-wrap gap-1.5">
        {([22050, 8000] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRate(r)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
              rate === r
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {r} Hz
          </button>
        ))}
        <button
          type="button"
          onClick={togglePlay}
          disabled={!wav}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Dừng' : 'Nghe thử'}
        </button>
      </div>
      <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
        {rate === 22050 ? 'Chuẩn notebook (22.050 Hz): giữ rõ âm cao.' : 'Hạ xuống 8.000 Hz: âm cao bị mất, tiếng đục hơn.'}
      </p>
    </VisualShell>
  );
}

/* 9.12.3 Gộp về một kênh (u-9-71) */
function MonoMergeVisual() {
  return (
    <VisualShell title="Trung bình cộng 2 kênh → Mono" badge="mono=True">
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-center font-mono text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2 py-1.5 text-left">Kênh</th>
              <th className="px-2 py-1.5">Mẫu 1</th>
              <th className="px-2 py-1.5">Mẫu 2</th>
              <th className="px-2 py-1.5">Mẫu 3</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <tr>
              <td className="px-2 py-1.5 text-left font-sans font-semibold">Trái</td>
              <td>0.2</td>
              <td>0.4</td>
              <td>0.6</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 text-left font-sans font-semibold">Phải</td>
              <td>0.0</td>
              <td>0.2</td>
              <td>0.2</td>
            </tr>
            <tr className="bg-indigo-50/70 font-bold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">
              <td className="px-2 py-1.5 text-left font-sans">Mono</td>
              <td>0.1</td>
              <td>0.3</td>
              <td>0.4</td>
            </tr>
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* 9.12.4 Clip ngắn: nối thêm im lặng (u-9-72) */
function PadZerosVisual() {
  const wav = useRealWav('/audio/real/knock.wav');
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const padded = useMemo(() => {
    if (!wav) return null;
    const target = Math.min(wav.samples.length * 2, wav.sampleRate * 4);
    const out = new Float32Array(target);
    out.set(wav.samples.subarray(0, Math.floor(target * 0.55)));
    return out;
  }, [wav]);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !padded || !wav) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    handleRef.current = playAudioSamples(padded, wav.sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Đệm số 0 vào cuối (knock.wav)" badge="fix_length">
      {padded && <WaveformCanvas samples={padded} highlightStart01={0.55} highlightEnd01={1} />}
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-600 dark:text-zinc-400">Vùng tô tím: số 0 im lặng đệm thêm</span>
        <button
          type="button"
          onClick={togglePlay}
          disabled={!padded}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Dừng' : 'Nghe'}
        </button>
      </div>
    </VisualShell>
  );
}

/* 9.12.5 Những cách lấp đầy khác (u-9-73) */
function PadModesVisual() {
  const wav = useRealWav('/audio/real/knock.wav');
  const [mode, setMode] = useState<'zeros' | 'wrap' | 'reflect' | 'center'>('wrap');
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const padded = useMemo(() => {
    if (!wav) return null;
    const baseLen = Math.min(wav.samples.length, Math.floor(wav.sampleRate * 0.6));
    const base = wav.samples.subarray(0, baseLen);
    const out = new Float32Array(baseLen * 3);
    if (mode === 'zeros') {
      out.set(base, 0);
    } else if (mode === 'center') {
      out.set(base, baseLen);
    } else if (mode === 'wrap') {
      out.set(base, 0);
      out.set(base, baseLen);
      out.set(base, baseLen * 2);
    } else {
      out.set(base, 0);
      for (let i = 0; i < baseLen; i++) out[baseLen + i] = base[baseLen - 1 - i];
      out.set(base, baseLen * 2);
    }
    return out;
  }, [wav, mode]);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !padded || !wav) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    handleRef.current = playAudioSamples(padded, wav.sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="So sánh 4 kiểu đệm trên knock.wav" badge={`mode='${mode}'`}>
      <div className="flex flex-wrap gap-1.5">
        {(['zeros', 'wrap', 'reflect', 'center'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-2 py-1 font-mono text-xs font-semibold ${
              mode === m
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          onClick={togglePlay}
          disabled={!padded}
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-50"
        >
          {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          Nghe
        </button>
      </div>
      {padded && <WaveformCanvas samples={padded} />}
    </VisualShell>
  );
}

/* 9.12.6 Clip dài: cắt (u-9-74) */
function CropLongVisual() {
  const wav = useRealWav('/audio/real/siren.wav');
  const [pos, setPos] = useState<'head' | 'mid' | 'tail'>('head');
  const range = pos === 'head' ? [0, 0.4] : pos === 'mid' ? [0.3, 0.7] : [0.6, 1];

  return (
    <VisualShell title="Cắt 4 giây từ clip dài hơn" badge={pos === 'head' ? 'Notebook (đầu)' : pos}>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'head', label: 'Giữ đầu' },
            { id: 'mid', label: 'Cắt giữa' },
            { id: 'tail', label: 'Cắt cuối' },
          ] as const
        ).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPos(p.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              pos === p.id
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      {wav && <WaveformCanvas samples={wav.samples} highlightStart01={range[0]} highlightEnd01={range[1]} />}
    </VisualShell>
  );
}

/* 9.12.7 Cắt khoảng lặng (u-9-75) */
function TrimSilenceVisual() {
  const wav = useRealWav('/audio/real/knock.wav');
  const [topDb, setTopDb] = useState(20);
  const ratio = Math.min(0.4, Math.max(0.1, (45 - topDb) / 100));

  return (
    <VisualShell title="Cắt khoảng lặng đầu/cuối" badge={`top_db=${topDb}`}>
      <input
        type="range"
        min={10}
        max={40}
        value={topDb}
        onChange={(e) => setTopDb(Number(e.target.value))}
        className="w-full accent-indigo-600"
      />
      {wav && <WaveformCanvas samples={wav.samples} highlightStart01={ratio} highlightEnd01={1 - ratio} />}
      <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
        Vùng tô tím là phần tiếng giữ lại; hai đầu ngoài vùng tím bị cắt bỏ.
      </p>
    </VisualShell>
  );
}

/* 9.12.8 Clip to, clip nhỏ (u-9-76) */
function VolumeNormalizeVisual() {
  const wav = useRealWav('/audio/real/dog_bark.wav');
  const [gain, setGain] = useState<0.25 | 1>(0.25);
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = () => {
    handleRef.current?.stop();
    if (playing || !wav) {
      setPlaying(false);
      return;
    }
    const scaled = new Float32Array(wav.samples.length);
    for (let i = 0; i < wav.samples.length; i++) scaled[i] = wav.samples[i] * gain;
    setPlaying(true);
    handleRef.current = playAudioSamples(scaled, wav.sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Chênh lệch biên độ (dog_bark.wav)" badge={`Đỉnh ${gain}x`}>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setGain(0.25)}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            gain === 0.25 ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Thu xa (0.25x)
        </button>
        <button
          type="button"
          onClick={() => setGain(1)}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            gain === 1 ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Chuẩn hóa Peak (1.0x)
        </button>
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

/* 9.13.1 Chọn độ dài khung (u-9-77) */
function NfftVisual() {
  const wav = useRealWav('/audio/real/dog_bark.wav');
  const [nfft, setNfft] = useState<512 | 1024 | 2048>(2048);

  return (
    <VisualShell title="Ảnh hưởng của N_FFT (dog_bark.wav)" badge={`N_FFT=${nfft}`}>
      <div className="flex flex-wrap gap-1.5">
        {([512, 1024, 2048] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setNfft(v)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              nfft === v ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {v} {v === 2048 ? '(Notebook)' : ''}
          </button>
        ))}
      </div>
      {wav && <MelCanvas samples={wav.samples} sampleRate={wav.sampleRate} fftSize={nfft} hopSize={512} nMels={64} />}
    </VisualShell>
  );
}

/* 9.13.2 Chọn bước nhảy (u-9-78) */
function HopLengthVisual() {
  const [hop, setHop] = useState<256 | 512 | 1024>(512);
  const cols = Math.floor(88200 / hop) + 1;

  return (
    <VisualShell title="Bước nhảy HOP_LENGTH → Số cột ảnh" badge={`${cols} cột`}>
      <div className="flex flex-wrap gap-1.5">
        {([256, 512, 1024] as const).map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => setHop(h)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              hop === h ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {h} {h === 512 ? '(Notebook)' : ''}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        88.200 / {hop} + 1 ≈ <strong>{cols} khung thời gian</strong>
      </div>
    </VisualShell>
  );
}

/* 9.13.3 Gộp thành 128 dải Mel (u-9-79) */
function NmelsVisual() {
  const wav = useRealWav('/audio/real/siren.wav');
  const [nMels, setNMels] = useState<40 | 64 | 128>(128);

  return (
    <VisualShell title="Số dải Mel (siren.wav)" badge={`N_MELS=${nMels}`}>
      <div className="flex flex-wrap gap-1.5">
        {([40, 64, 128] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setNMels(m)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              nMels === m ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {m} dải {m === 128 ? '(Notebook)' : ''}
          </button>
        ))}
      </div>
      {wav && <MelCanvas samples={wav.samples} sampleRate={wav.sampleRate} fftSize={2048} hopSize={512} nMels={nMels} />}
    </VisualShell>
  );
}

/* 9.13.4 Đổi sang dB, chọn mốc (u-9-80) */
function DbRefVisual() {
  const [refMode, setRefMode] = useState<'fixed' | 'max'>('fixed');

  return (
    <VisualShell title="So sánh ref=1.0 vs ref=np.max" badge={refMode === 'fixed' ? 'ref=1.0 (Notebook)' : 'ref=np.max'}>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setRefMode('fixed')}
          className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
            refMode === 'fixed' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          ref=1.0
        </button>
        <button
          type="button"
          onClick={() => setRefMode('max')}
          className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
            refMode === 'max' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          ref=np.max
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold">Clip to (đỉnh 100)</div>
          <div className="mt-1 font-mono font-bold text-indigo-700 dark:text-indigo-300">
            {refMode === 'fixed' ? '+20.0 dB' : '0.0 dB'}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-semibold">Clip nhỏ (đỉnh 1)</div>
          <div className="mt-1 font-mono font-bold text-indigo-700 dark:text-indigo-300">
            {refMode === 'fixed' ? '0.0 dB' : '0.0 dB (bị kéo ngang!)'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.13.5 Z-score (u-9-81) */
function ZscoreVisual() {
  return (
    <VisualShell title="Chuẩn hóa Z-score: [2, 4, 6]" badge="mean=0, std=1">
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-sans text-[11px] text-zinc-500">Trước (mean=4, std≈1.63)</div>
          <div className="mt-1 font-bold">[2.00, 4.00, 6.00]</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-sans text-[11px] text-emerald-700 dark:text-emerald-300">Sau Z-score (mean=0)</div>
          <div className="mt-1 font-bold text-emerald-800 dark:text-emerald-200">[-1.22, 0.00, 1.22]</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.13.6 Lấy trung bình ở đâu (u-9-82) */
function ZscoreSourceVisual() {
  const [perSample, setPerSample] = useState(true);

  return (
    <VisualShell title="Nguồn của mean & std" badge={perSample ? 'Per-sample (Notebook)' : 'Dataset-wide'}>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setPerSample(true)}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            perSample ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Theo từng clip
        </button>
        <button
          type="button"
          onClick={() => setPerSample(false)}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            !perSample ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Chung cả tập Train
        </button>
      </div>
      <p className="rounded-xl border border-zinc-200 bg-white p-2.5 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        {perSample
          ? 'Mỗi clip tự tính mean/std của riêng nó → không phụ thuộc clip khác, không bao giờ rò rỉ.'
          : 'Tính 1 cặp mean/std từ tập Train rồi áp dụng sang Val/Test → giữ được độ to/nhỏ tuyệt đối.'}
      </p>
    </VisualShell>
  );
}

/* 9.13.7 Một khối 1 × 128 × 173 (u-9-83) */
function TensorShapeVisual() {
  const wav = useRealWav('/audio/real/dog_bark.wav');

  return (
    <VisualShell title="Tensor đầu vào cho 2D CNN" badge="shape = (1, 128, 173)">
      {wav && <MelCanvas samples={wav.samples} sampleRate={wav.sampleRate} fftSize={2048} hopSize={512} nMels={128} />}
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Kênh (unsqueeze)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">1</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Dải Mel (cao)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">128</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Khung (rộng)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">173</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.13.8 Còn cách nhìn nào khác (u-9-84) */
function OtherViewsVisual() {
  const wav = useRealWav('/audio/real/bells.wav');
  const [view, setView] = useState<'wave' | 'mel' | 'stft'>('mel');

  const stftTopBins = useMemo(() => {
    if (!wav || view !== 'stft') return null;
    const frames = computeSTFT(wav.samples, 1024, 512);
    return frames.slice(0, 32).map((f) => f[4]);
  }, [wav, view]);

  return (
    <VisualShell title="Các cách biểu diễn khác (bells.wav)" badge={view.toUpperCase()}>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'wave', label: 'Sóng âm thô' },
            { id: 'mel', label: 'Log-Mel' },
            { id: 'stft', label: 'STFT tuyến tính' },
          ] as const
        ).map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              view === v.id ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      {wav && view === 'wave' && <WaveformCanvas samples={wav.samples} />}
      {wav && view === 'mel' && <MelCanvas samples={wav.samples} sampleRate={wav.sampleRate} fftSize={2048} hopSize={512} nMels={64} />}
      {view === 'stft' && stftTopBins && (
        <div className="flex h-16 items-end gap-0.5 rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          {stftTopBins.map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-amber-500"
              style={{ height: `${Math.min(100, Math.max(8, v * 250))}%` }}
            />
          ))}
        </div>
      )}
    </VisualShell>
  );
}

export function Stage9PreprocessVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-69':
      return <UniformMoldVisual />;
    case 'u-9-70':
      return <ResampleVisual />;
    case 'u-9-71':
      return <MonoMergeVisual />;
    case 'u-9-72':
      return <PadZerosVisual />;
    case 'u-9-73':
      return <PadModesVisual />;
    case 'u-9-74':
      return <CropLongVisual />;
    case 'u-9-75':
      return <TrimSilenceVisual />;
    case 'u-9-76':
      return <VolumeNormalizeVisual />;
    case 'u-9-77':
      return <NfftVisual />;
    case 'u-9-78':
      return <HopLengthVisual />;
    case 'u-9-79':
      return <NmelsVisual />;
    case 'u-9-80':
      return <DbRefVisual />;
    case 'u-9-81':
      return <ZscoreVisual />;
    case 'u-9-82':
      return <ZscoreSourceVisual />;
    case 'u-9-83':
      return <TensorShapeVisual />;
    case 'u-9-84':
      return <OtherViewsVisual />;
    default:
      return null;
  }
}
