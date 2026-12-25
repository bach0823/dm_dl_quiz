import { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Square, Play, RotateCcw, CheckCircle2, HelpCircle } from 'lucide-react';
import {
  computeFFT,
  computeLogMelSpectrogram,
  computeSTFT,
  hzToMel,
  infernoColor,
  loadRealWav,
  playAudioSamples,
  resampleLowPass,
  synthMixed,
  synthSine,
  synthTwoTone,
  type PlaybackHandle,
} from '../../lib/audioDsp';

function useRealWav(url: string) {
  const [data, setData] = useState<{ samples: Float32Array; sampleRate: number } | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadRealWav(url)
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch(() => {
        // fallback handled by caller
      });
    return () => {
      cancelled = true;
    };
  }, [url]);
  return data;
}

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

function PlayButton({
  playing,
  label,
  onClick,
  compact = false,
}: {
  playing: boolean;
  label: string;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border font-semibold transition ${
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs sm:text-sm'
      } ${
        playing
          ? 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-300'
          : 'border-blue-300 bg-blue-600 text-white hover:bg-blue-700 dark:border-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500'
      }`}
    >
      {playing ? <Square className="h-3.5 w-3.5 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
      <span>{playing ? 'Dừng' : label}</span>
    </button>
  );
}

function useAudioPlayer() {
  const handleRef = useRef<PlaybackHandle | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const stop = () => {
    handleRef.current?.stop();
    handleRef.current = null;
    setActiveKey(null);
    setProgress(0);
  };

  const play = (
    key: string,
    samples: Float32Array,
    sampleRate: number,
    options?: { rightSamples?: Float32Array; playbackRate?: number }
  ) => {
    if (activeKey === key) {
      stop();
      return;
    }
    handleRef.current?.stop();
    setActiveKey(key);
    setProgress(0);
    handleRef.current = playAudioSamples(samples, sampleRate, {
      ...options,
      onProgress: (p) => setProgress(p),
      onEnded: () => {
        handleRef.current = null;
        setActiveKey(null);
        setProgress(0);
      },
    });
  };

  useEffect(() => {
    return () => {
      handleRef.current?.stop();
    };
  }, []);

  return { activeKey, progress, play, stop };
}

/** Converts a Float32Array slice into an SVG polyline points string. */
function buildWavePoints(
  samples: Float32Array,
  maxSamples: number,
  width = 320,
  height = 80,
  ampScale = 1
): string {
  const count = Math.min(samples.length, maxSamples);
  if (count <= 1) return '';
  const mid = height / 2;
  const pts: string[] = [];
  const step = Math.max(1, Math.floor(count / 240));
  for (let i = 0; i < count; i += step) {
    const x = (i / (count - 1)) * width;
    const y = mid - samples[i] * ampScale * (mid - 6);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function SpectrogramCanvas({
  matrix,
  mode,
  progress,
  heightClass = 'h-28',
  maxFreqRatio = 1,
}: {
  matrix: number[][]; // [frame][bin]
  mode: 'linear' | 'db' | 'mel';
  progress?: number;
  heightClass?: string;
  maxFreqRatio?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || matrix.length === 0) return;
    const numFrames = matrix.length;
    const totalBins = matrix[0].length;
    const visibleBins = Math.max(1, Math.floor(totalBins * maxFreqRatio));
    canvas.width = numFrames;
    canvas.height = visibleBins;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(numFrames, visibleBins);
    let maxVal = 1e-9;
    if (mode === 'linear') {
      for (let f = 0; f < numFrames; f++) {
        for (let b = 0; b < visibleBins; b++) {
          if (matrix[f][b] > maxVal) maxVal = matrix[f][b];
        }
      }
    }

    for (let f = 0; f < numFrames; f++) {
      for (let b = 0; b < visibleBins; b++) {
        const val = matrix[f][b];
        let norm = 0;
        if (mode === 'linear') {
          norm = val / maxVal;
        } else if (mode === 'db') {
          // matrix holds power or mag; val already in dB [-60..0]
          norm = (val + 60) / 60;
        } else {
          norm = (val + 60) / 60;
        }
        const [r, g, bl] = infernoColor(norm);
        const y = visibleBins - 1 - b;
        const idx = (y * numFrames + f) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = bl;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [matrix, mode, maxFreqRatio]);

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-950 dark:border-zinc-700 ${heightClass}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
      {progress !== undefined && progress > 0 && progress < 1 && (
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]"
          style={{ left: `${progress * 100}%` }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 9.2.1 (u-9-9): Rung động — Loa rung, các chấm không khí dồn giãn
// ---------------------------------------------------------------------------
function VibrationVisual() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const audio = useAudioPlayer();

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      setPhase(t * 2 * Math.PI * 2.5);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const coneOffset = Math.sin(phase) * 5;
  const cols = 14;
  const rows = 4;

  const toggleDemo = () => {
    const next = !running;
    setRunning(next);
    if (next) {
      const buf = synthSine(140, 1.4, 22050, 0.25);
      audio.play('hum', buf, 22050);
    } else {
      audio.stop();
    }
  };

  return (
    <VisualShell title="Minh họa: Loa rung đẩy không khí dồn giãn" badge="Minh họa vật lý">
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <svg viewBox="0 0 320 96" className="h-auto w-full">
          {/* Speaker box */}
          <rect x="8" y="24" width="22" height="48" rx="4" className="fill-slate-700 dark:fill-zinc-600" />
          {/* Vibrating speaker cone */}
          <polygon
            points={`30,30 ${44 + coneOffset},16 ${44 + coneOffset},80 30,66`}
            className="fill-blue-500/80 stroke-blue-700 dark:fill-blue-400/80 dark:stroke-blue-300"
            strokeWidth="1.5"
          />
          {/* Longitudinal air particles */}
          {Array.from({ length: cols }).map((_, c) => {
            const baseX = 62 + c * 18;
            const disp = Math.sin(phase - c * 0.65) * 6;
            const x = baseX + disp;
            const density = Math.cos(phase - c * 0.65);
            return Array.from({ length: rows }).map((__, r) => (
              <circle
                key={`${c}-${r}`}
                cx={x}
                cy={22 + r * 17}
                r={density > 0.25 ? 3.2 : 2.3}
                className={
                  density > 0.25
                    ? 'fill-indigo-600 dark:fill-indigo-400'
                    : 'fill-slate-400 dark:fill-zinc-500'
                }
              />
            ));
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PlayButton playing={running} label="Bật loa rung (140 Hz)" onClick={toggleDemo} compact />
        <span className="text-xs text-slate-600 dark:text-zinc-400">
          Chấm xanh đậm là vùng không khí bị nén lại; chấm nhạt là vùng giãn ra.
        </span>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.2 (u-9-10): Đường sóng — Vỗ tay, đường sóng hiện cùng lúc với tiếng
// ---------------------------------------------------------------------------
function ClapWaveformVisual() {
  const audio = useAudioPlayer();
  const realClap = useRealWav('/audio/real/clap.wav');
  const pts = useMemo(
    () => (realClap ? buildWavePoints(realClap.samples, realClap.samples.length, 320, 84, 1.1) : ''),
    [realClap]
  );
  const isPlaying = audio.activeKey === 'clap';
  const revealPct = isPlaying ? Math.max(0.03, audio.progress) : 1;

  return (
    <VisualShell title="Đường sóng từ bản thu tiếng vỗ tay thật" badge="Âm thanh thật · CC0">
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
        <svg viewBox="0 0 320 84" className="h-auto w-full">
          <defs>
            <clipPath id="clap-reveal">
              <rect x="0" y="0" width={320 * revealPct} height="84" />
            </clipPath>
          </defs>
          <line x1="0" y1="42" x2="320" y2="42" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
          {pts && (
            <polyline
              fill="none"
              strokeWidth="1.2"
              className="stroke-blue-600 dark:stroke-blue-400"
              points={pts}
              clipPath="url(#clap-reveal)"
            />
          )}
          {isPlaying && (
            <line
              x1={320 * revealPct}
              y1="4"
              x2={320 * revealPct}
              y2="80"
              className="stroke-rose-500"
              strokeWidth="1.5"
            />
          )}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PlayButton
          playing={isPlaying}
          label="Nghe vỗ tay thật & vẽ sóng"
          onClick={() => realClap && audio.play('clap', realClap.samples, realClap.sampleRate)}
          compact
        />
        <span className="text-xs text-slate-600 dark:text-zinc-400">
          Mô tả: Mỗi tiếng vỗ tay tạo một mũi nhọn biên độ rồi tắt dần trước nhịp tiếp theo.
        </span>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.3 (u-9-11): Biên độ — Thanh kéo biên độ, sóng cao thấp và tiếng to nhỏ
// ---------------------------------------------------------------------------
function AmplitudeVisual() {
  const [amp, setAmp] = useState(0.6);
  const audio = useAudioPlayer();

  const pts = useMemo(() => {
    const samples = synthSine(300, 0.015, 22050, amp);
    return buildWavePoints(samples, samples.length, 320, 84, 1);
  }, [amp]);

  const handlePlay = () => {
    const buf = synthSine(440, 0.65, 22050, amp * 0.45);
    audio.play('amp', buf, 22050);
  };

  return (
    <VisualShell title="Thanh kéo biên độ (440 Hz)" badge="Tính toán thật">
      <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
        <svg viewBox="0 0 320 84" className="h-auto w-full">
          <line x1="0" y1="42" x2="320" y2="42" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
          <polyline fill="none" strokeWidth="2" className="stroke-indigo-600 dark:stroke-indigo-400" points={pts} />
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex flex-1 items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300">
          <span>Biên độ: {amp.toFixed(2)}</span>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={amp}
            onChange={(e) => setAmp(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </label>
        <PlayButton playing={audio.activeKey === 'amp'} label="Nghe 440 Hz" onClick={handlePlay} compact />
      </div>
      <p className="text-xs text-slate-600 dark:text-zinc-400">
        Mô tả: Kéo lên {amp.toFixed(2)} — đỉnh sóng cao hơn trên trục dọc, tiếng “bíp” 440 Hz vang to hơn.
      </p>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.4 (u-9-12): Tần số — Nghe 200 Hz rồi 2000 Hz; hai sóng cùng khung thời gian
// ---------------------------------------------------------------------------
function FrequencyVisual() {
  const audio = useAudioPlayer();
  const pts200 = useMemo(() => {
    const s = synthSine(200, 0.01, 44100, 0.85);
    return buildWavePoints(s, s.length, 320, 56, 1);
  }, []);
  const pts2000 = useMemo(() => {
    const s = synthSine(2000, 0.01, 44100, 0.85);
    return buildWavePoints(s, s.length, 320, 56, 1);
  }, []);

  return (
    <VisualShell title="So sánh 200 Hz và 2000 Hz trong cùng 10 ms" badge="Tính toán thật">
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
            <span>200 Hz (2 chu kỳ trong 10 ms — trầm)</span>
            <PlayButton
              playing={audio.activeKey === 'f200'}
              label="Nghe 200 Hz"
              onClick={() => audio.play('f200', synthSine(200, 0.7, 22050, 0.35), 22050)}
              compact
            />
          </div>
          <svg viewBox="0 0 320 56" className="h-auto w-full">
            <line x1="0" y1="28" x2="320" y2="28" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
            <polyline fill="none" strokeWidth="2" className="stroke-emerald-600 dark:stroke-emerald-400" points={pts200} />
          </svg>
        </div>
        <div className="border-t border-slate-100 pt-2 dark:border-zinc-800">
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
            <span>2000 Hz (20 chu kỳ trong 10 ms — bổng)</span>
            <PlayButton
              playing={audio.activeKey === 'f2000'}
              label="Nghe 2000 Hz"
              onClick={() => audio.play('f2000', synthSine(2000, 0.7, 22050, 0.25), 22050)}
              compact
            />
          </div>
          <svg viewBox="0 0 320 56" className="h-auto w-full">
            <line x1="0" y1="28" x2="320" y2="28" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
            <polyline fill="none" strokeWidth="1.5" className="stroke-amber-600 dark:stroke-amber-400" points={pts2000} />
          </svg>
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.5 (u-9-13): Đổi đường sóng thành số
// ---------------------------------------------------------------------------
function WaveToNumbersVisual() {
  const [step, setStep] = useState<0 | 1 | 2>(1);
  const sampleCount = 12;
  const values = useMemo(
    () => Array.from({ length: sampleCount }, (_, i) => Math.sin((2 * Math.PI * i) / sampleCount)),
    []
  );
  const curvePts = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const x = 16 + (i / 120) * 288;
      const y = 45 - Math.sin((2 * Math.PI * i) / 120) * 32;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <VisualShell title="Từ sóng liền mạch thành dãy số" badge="Tính toán thật">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 0, label: '1. Sóng liền' },
            { id: 1, label: '2. Chấm đo' },
            { id: 2, label: '3. Chỉ còn dãy số' },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setStep(b.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              step === b.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <svg viewBox="0 0 320 90" className="h-auto w-full">
          <line x1="16" y1="45" x2="304" y2="45" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
          <polyline
            fill="none"
            strokeWidth="2"
            className={`stroke-blue-500 transition-opacity ${step === 2 ? 'opacity-15' : 'opacity-100'}`}
            points={curvePts}
          />
          {step >= 1 &&
            values.map((v, i) => {
              const x = 16 + (i / sampleCount) * 288;
              const y = 45 - v * 32;
              return (
                <g key={i}>
                  <line x1={x} y1="45" x2={x} y2={y} className="stroke-indigo-300 dark:stroke-indigo-600" strokeWidth="1" />
                  <circle cx={x} cy={y} r="3.5" className="fill-indigo-600 dark:fill-indigo-400" />
                </g>
              );
            })}
        </svg>
        <div className="mt-1.5 overflow-x-auto rounded-lg bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] text-slate-700 dark:bg-zinc-950 dark:text-zinc-300">
          [{values.map((v) => v.toFixed(2)).join(', ')}]
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.6 (u-9-14): Sample rate — Cùng một clip phát ở đúng và sai tốc độ
// ---------------------------------------------------------------------------
function SampleRatePlaybackVisual() {
  const audio = useAudioPlayer();
  const realDog = useRealWav('/audio/real/dog_bark.wav');

  return (
    <VisualShell title="Cùng dãy 55.125 số đo (chó sủa thật), phát ở tốc độ khác nhau" badge="Âm thanh thật · CC0">
      <div className="flex flex-wrap gap-2">
        <PlayButton
          playing={audio.activeKey === 'sr1'}
          label="Đúng (22.050 Hz)"
          onClick={() => realDog && audio.play('sr1', realDog.samples, realDog.sampleRate, { playbackRate: 1 })}
          compact
        />
        <PlayButton
          playing={audio.activeKey === 'sr05'}
          label="Chậm 0,5× (11.025 Hz)"
          onClick={() => realDog && audio.play('sr05', realDog.samples, realDog.sampleRate, { playbackRate: 0.5 })}
          compact
        />
        <PlayButton
          playing={audio.activeKey === 'sr2'}
          label="Nhanh 2× (44.100 Hz)"
          onClick={() => realDog && audio.play('sr2', realDog.samples, realDog.sampleRate, { playbackRate: 2 })}
          compact
        />
      </div>
      <p className="text-xs text-slate-600 dark:text-zinc-400">
        Mô tả: Cùng một file chó sủa thật; phát ở 11.025 Hz (0,5×) nghe kéo dài 5s và trầm như chó lớn; phát ở 44.100 Hz (2×) nghe ngắn 1,25s và cao vút.
      </p>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.2.7 (u-9-15): Aliasing — Đo thưa quá thì sao
// ---------------------------------------------------------------------------
function AliasingVisual() {
  const [fs, setFs] = useState(2000);
  const audio = useAudioPlayer();
  const trueFreq = 1500;
  const k = Math.round(trueFreq / fs);
  const aliasFreq = Math.abs(trueFreq - k * fs);

  const windowSec = 0.004; // 4 ms
  const truePts = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = (i / 160) * windowSec;
      const x = (i / 160) * 320;
      const y = 42 - Math.sin(2 * Math.PI * trueFreq * t) * 30;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const aliasPts = useMemo(() => {
    const pts: string[] = [];
    const sign = trueFreq - k * fs < 0 ? -1 : 1;
    for (let i = 0; i <= 160; i++) {
      const t = (i / 160) * windowSec;
      const x = (i / 160) * 320;
      const y = 42 - sign * Math.sin(2 * Math.PI * aliasFreq * t) * 30;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [aliasFreq, k, fs]);

  const sampleDots = useMemo(() => {
    const dots: Array<{ x: number; y: number }> = [];
    const nMax = Math.floor(windowSec * fs);
    for (let n = 0; n <= nMax; n++) {
      const t = n / fs;
      dots.push({
        x: (t / windowSec) * 320,
        y: 42 - Math.sin(2 * Math.PI * trueFreq * t) * 30,
      });
    }
    return dots;
  }, [fs]);

  return (
    <VisualShell title="Sóng thật 1500 Hz khi đo thưa" badge="Tính toán thật">
      <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
        <svg viewBox="0 0 320 84" className="h-auto w-full">
          <line x1="0" y1="42" x2="320" y2="42" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
          <polyline fill="none" strokeWidth="1.2" className="stroke-slate-400/60 dark:stroke-zinc-500/60" points={truePts} />
          <polyline fill="none" strokeWidth="2" className="stroke-rose-500" points={aliasPts} />
          {sampleDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="3.5" className="fill-blue-600 dark:fill-blue-400" />
          ))}
        </svg>
        <div className="mt-1 flex flex-wrap justify-between gap-2 text-[11px] text-slate-600 dark:text-zinc-400">
          <span>Xám: 1500 Hz thật · Chấm xanh: đo {fs} lần/s</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            Đỏ (máy tưởng): {aliasFreq} Hz {fs > 3000 ? '(đủ Nyquist!)' : '(bị aliasing)'}
          </span>
        </div>
      </div>
      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300">
        <span>Sample rate: {fs} Hz</span>
        <input
          type="range"
          min="1600"
          max="4000"
          step="100"
          value={fs}
          onChange={(e) => setFs(Number(e.target.value))}
          className="flex-1 accent-indigo-600"
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <PlayButton
          playing={audio.activeKey === 'true1500'}
          label="Nghe tiếng thật (1500 Hz)"
          onClick={() => audio.play('true1500', synthSine(1500, 0.6, 22050, 0.25), 22050)}
          compact
        />
        <PlayButton
          playing={audio.activeKey === 'alias'}
          label={`Nghe tiếng máy tưởng (${aliasFreq} Hz)`}
          onClick={() => audio.play('alias', synthSine(Math.max(80, aliasFreq), 0.6, 22050, 0.3), 22050)}
          compact
        />
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.1 (u-9-16): Chọn sample rate nào
// ---------------------------------------------------------------------------
function SampleRateCompareVisual() {
  const audio = useAudioPlayer();
  const realBells = useRealWav('/audio/real/bells.wav');
  const s8k = useMemo(
    () => (realBells ? resampleLowPass(realBells.samples, realBells.sampleRate, 8000) : null),
    [realBells]
  );
  const s16k = useMemo(
    () => (realBells ? resampleLowPass(realBells.samples, realBells.sampleRate, 16000) : null),
    [realBells]
  );

  const rows = [
    { key: 'sr8', sr: 8000, nyq: '4.000 Hz', count4s: '32.000 số', buf: s8k, note: 'Mất độ sáng/bổng >4 kHz' },
    { key: 'sr16', sr: 16000, nyq: '8.000 Hz', count4s: '64.000 số', buf: s16k, note: 'Đủ rõ cho giọng nói' },
    { key: 'sr22', sr: 22050, nyq: '11.025 Hz', count4s: '88.200 số', buf: realBells?.samples ?? null, note: 'Notebook chọn mức này' },
  ];

  return (
    <VisualShell title="So sánh 3 mức sample rate trên bản thu tiếng chuông thật" badge="Âm thanh thật · CC0">
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div
            key={r.key}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-zinc-700 dark:bg-zinc-900"
          >
            <div>
              <div className="font-bold text-slate-900 dark:text-zinc-100">
                {r.sr.toLocaleString('vi-VN')} Hz · <span className="font-mono text-indigo-700 dark:text-indigo-300">{r.count4s}</span> / 4s
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-400">
                Giữ tới {r.nyq} · {r.note}
              </div>
            </div>
            <PlayButton
              playing={audio.activeKey === r.key}
              label="Nghe"
              onClick={() => r.buf && realBells && audio.play(r.key, r.buf, realBells.sampleRate)}
              compact
            />
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.2 (u-9-17): File âm thanh — Hộp file có nhãn sample rate và dãy số
// ---------------------------------------------------------------------------
function AudioFileBoxVisual() {
  const [fmt, setFmt] = useState<'wav' | 'mp3'>('wav');
  return (
    <VisualShell title="Bên trong một file âm thanh" badge="Minh họa khái niệm">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setFmt('wav')}
          className={`rounded-lg px-3 py-1 text-xs font-bold ${
            fmt === 'wav'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          clip.wav
        </button>
        <button
          type="button"
          onClick={() => setFmt('mp3')}
          className={`rounded-lg px-3 py-1 text-xs font-bold ${
            fmt === 'mp3'
              ? 'bg-amber-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          clip.mp3
        </button>
      </div>
      <div className="rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-2 flex flex-wrap gap-2 border-b border-slate-200 pb-2 dark:border-zinc-700">
          <span className="rounded bg-blue-100 px-2 py-0.5 font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
            sample_rate = 22050 Hz
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
            channels = 1 (mono)
          </span>
        </div>
        {fmt === 'wav' ? (
          <div className="space-y-1 text-slate-700 dark:text-zinc-300">
            <div className="font-sans text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Giữ nguyên từng số đo gốc (~352 KB cho 4 giây):
            </div>
            <div className="rounded bg-slate-50 p-2 text-[11px] dark:bg-zinc-950">
              [0.000, 0.309, 0.588, 0.809, 0.951, 1.000, 0.951, ...]
            </div>
          </div>
        ) : (
          <div className="space-y-1 text-slate-700 dark:text-zinc-300">
            <div className="font-sans text-xs font-semibold text-amber-700 dark:text-amber-400">
              Nén nhỏ (~35–60 KB): bỏ bớt phần tai khó nghe, không khôi phục lại được.
            </div>
            <div className="rounded bg-slate-50 p-2 text-[11px] dark:bg-zinc-950">
              [khung nén tần số · đã lược bớt chi tiết yếu]
            </div>
          </div>
        )}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.3 (u-9-18): Stereo vs Mono
// ---------------------------------------------------------------------------
function StereoMonoVisual() {
  const audio = useAudioPlayer();
  const [invertRight, setInvertRight] = useState(false);

  const { left, right, mono } = useMemo(() => {
    const l = synthSine(330, 0.7, 22050, 0.35);
    const r = invertRight ? l.map((v) => -v) : synthSine(660, 0.7, 22050, 0.35);
    const m = new Float32Array(l.length);
    for (let i = 0; i < l.length; i++) {
      m[i] = 0.5 * (l[i] + r[i]);
    }
    return { left: l, right: r, mono: m };
  }, [invertRight]);

  const ptsL = useMemo(() => buildWavePoints(left, 280, 320, 40, 2), [left]);
  const ptsR = useMemo(() => buildWavePoints(right, 280, 320, 40, 2), [right]);
  const ptsM = useMemo(() => buildWavePoints(mono, 280, 320, 40, 2), [mono]);

  return (
    <VisualShell title="Stereo (2 kênh) gộp thành Mono: (Trái + Phải) / 2" badge="Tính toán thật">
      <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-2.5 text-[11px] dark:border-zinc-700 dark:bg-zinc-900">
        <div>
          <span className="font-semibold text-blue-700 dark:text-blue-300">Kênh Trái (L): 330 Hz</span>
          <svg viewBox="0 0 320 40" className="h-auto w-full">
            <polyline fill="none" strokeWidth="1.5" className="stroke-blue-500" points={ptsL} />
          </svg>
        </div>
        <div>
          <span className="font-semibold text-emerald-700 dark:text-emerald-300">
            Kênh Phải (R): {invertRight ? '330 Hz ngược pha (-L)' : '660 Hz'}
          </span>
          <svg viewBox="0 0 320 40" className="h-auto w-full">
            <polyline fill="none" strokeWidth="1.5" className="stroke-emerald-500" points={ptsR} />
          </svg>
        </div>
        <div className="border-t border-slate-100 pt-1 dark:border-zinc-800">
          <span className="font-semibold text-indigo-700 dark:text-indigo-300">
            Gộp Mono = (L + R) / 2 {invertRight ? '→ triệt tiêu bằng 0!' : ''}
          </span>
          <svg viewBox="0 0 320 40" className="h-auto w-full">
            <line x1="0" y1="20" x2="320" y2="20" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="3 3" />
            <polyline fill="none" strokeWidth="1.8" className="stroke-indigo-600 dark:stroke-indigo-400" points={ptsM} />
          </svg>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <PlayButton
          playing={audio.activeKey === 'stereo'}
          label="Nghe Stereo (2 kênh)"
          onClick={() => audio.play('stereo', left, 22050, { rightSamples: right })}
          compact
        />
        <PlayButton
          playing={audio.activeKey === 'mono'}
          label="Nghe bản gộp Mono"
          onClick={() => audio.play('mono', mono, 22050)}
          compact
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={invertRight}
            onChange={(e) => setInvertRight(e.target.checked)}
            className="accent-indigo-600"
          />
          <span>Thử bẫy ngược pha</span>
        </label>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.4 (u-9-19): Tiếng thật là nhiều tần số trộn lại
// ---------------------------------------------------------------------------
function MixedFrequenciesVisual() {
  const audio = useAudioPlayer();
  const s200 = useMemo(() => synthSine(200, 0.7, 22050, 0.25), []);
  const s1000 = useMemo(() => synthSine(1000, 0.7, 22050, 0.2), []);
  const sMix = useMemo(
    () =>
      synthMixed(
        [
          { freq: 200, amp: 0.25 },
          { freq: 1000, amp: 0.2 },
        ],
        0.7,
        22050
      ),
    []
  );

  // 15 ms = 331 samples at 22050 Hz
  const pts200 = useMemo(() => buildWavePoints(s200, 331, 320, 44, 2.2), [s200]);
  const pts1000 = useMemo(() => buildWavePoints(s1000, 331, 320, 44, 2.2), [s1000]);
  const ptsMix = useMemo(() => buildWavePoints(sMix, 331, 320, 48, 2.0), [sMix]);

  return (
    <VisualShell title="Trộn 200 Hz + 1000 Hz trong 15 ms" badge="Tính toán thật">
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Sóng 1: 200 Hz</span>
          <PlayButton playing={audio.activeKey === 'm200'} label="Nghe 200 Hz" onClick={() => audio.play('m200', s200, 22050)} compact />
        </div>
        <svg viewBox="0 0 320 44" className="h-auto w-full">
          <polyline fill="none" strokeWidth="1.6" className="stroke-emerald-500" points={pts200} />
        </svg>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 dark:border-zinc-800">
          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">Sóng 2: 1000 Hz</span>
          <PlayButton playing={audio.activeKey === 'm1000'} label="Nghe 1000 Hz" onClick={() => audio.play('m1000', s1000, 22050)} compact />
        </div>
        <svg viewBox="0 0 320 44" className="h-auto w-full">
          <polyline fill="none" strokeWidth="1.4" className="stroke-amber-500" points={pts1000} />
        </svg>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 dark:border-zinc-800">
          <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">Cộng lại: đường ngoằn ngoèo</span>
          <PlayButton playing={audio.activeKey === 'mmix'} label="Nghe trộn" onClick={() => audio.play('mmix', sMix, 22050)} compact />
        </div>
        <svg viewBox="0 0 320 48" className="h-auto w-full">
          <polyline fill="none" strokeWidth="1.8" className="stroke-indigo-600 dark:stroke-indigo-400" points={ptsMix} />
        </svg>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.5 (u-9-20): Thử từng tần số một — Bấm từng cột để nhân và cộng
// ---------------------------------------------------------------------------
function DotProductVisual() {
  const signal = [0, 1, 0, -1];
  const templates = {
    same: { label: 'Cùng nhịp [0, 1, 0, -1]', vals: [0, 1, 0, -1] },
    fast: { label: 'Nhịp nhanh [1, -1, 1, -1]', vals: [1, -1, 1, -1] },
    shifted: { label: 'Lệch 1/4 chu kỳ [1, 0, -1, 0]', vals: [1, 0, -1, 0] },
  } as const;

  const [tplKey, setTplKey] = useState<keyof typeof templates>('same');
  const [revealed, setRevealed] = useState<boolean[]>([true, false, false, false]);

  const tpl = templates[tplKey];
  const products = signal.map((s, i) => s * tpl.vals[i]);
  const runningSum = products.reduce((acc, p, i) => (revealed[i] ? acc + p : acc), 0);

  const toggleCol = (idx: number) => {
    setRevealed((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <VisualShell title="Nhân từng cặp rồi cộng: bấm từng cột" badge="Tính toán thật">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(templates) as Array<keyof typeof templates>).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setTplKey(k);
              setRevealed([true, true, true, true]);
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              tplKey === k
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {templates[k].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
        {signal.map((s, i) => {
          const isOpen = revealed[i];
          const prod = products[i];
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggleCol(i)}
              className={`rounded-xl border p-2 text-center transition ${
                isOpen
                  ? 'border-indigo-400 bg-white shadow-sm dark:border-indigo-500 dark:bg-zinc-900'
                  : 'border-slate-200 bg-slate-100/70 hover:bg-white dark:border-zinc-700 dark:bg-zinc-800'
              }`}
            >
              <div className="text-[10px] text-slate-400">Cột {i + 1}</div>
              <div className="font-bold text-slate-800 dark:text-zinc-200">{s}</div>
              <div className="text-slate-400">× {tpl.vals[i]}</div>
              <div className="mt-1 border-t border-slate-200 pt-1 font-bold text-indigo-700 dark:border-zinc-700 dark:text-indigo-300">
                {isOpen ? `= ${prod}` : '?'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-800 dark:text-zinc-200">
          Tổng các cột đã mở: <span className="rounded bg-indigo-600 px-2 py-0.5 font-mono text-white">{runningSum}</span>
        </span>
        <button
          type="button"
          onClick={() => setRevealed([true, true, true, true])}
          className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
        >
          Mở cả 4 cột
        </button>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.6 (u-9-21): Fourier và phổ — Sóng trộn bên trái, phổ hai đỉnh bên phải
// ---------------------------------------------------------------------------
function FourierSpectrumVisual() {
  const [boost200, setBoost200] = useState(false);
  const audio = useAudioPlayer();
  const sr = 8192;
  const amp200 = boost200 ? 0.5 : 0.25;
  const amp1000 = 0.25;

  const samples = useMemo(
    () =>
      synthMixed(
        [
          { freq: 200, amp: amp200 },
          { freq: 1000, amp: amp1000 },
        ],
        0.5,
        sr
      ),
    [amp200]
  );

  const wavePts = useMemo(() => buildWavePoints(samples, 160, 180, 76, 1.1), [samples]);

  // Real 512-point FFT -> bin resolution = 8192 / 512 = 16 Hz
  const spectrum = useMemo(() => {
    const mags = computeFFT(samples.subarray(512, 1024));
    // Display 0..1600 Hz (bins 0..100)
    return Array.from(mags.subarray(0, 101));
  }, [samples]);

  const maxSpec = Math.max(...spectrum, 0.01);

  return (
    <VisualShell title="FFT thật: Sóng trộn → Phổ hai đỉnh (200 Hz & 1000 Hz)" badge="Tính toán thật">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="mb-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
            Bên trái: Đường sóng theo thời gian
          </div>
          <svg viewBox="0 0 180 76" className="h-auto w-full">
            <line x1="0" y1="38" x2="180" y2="38" className="stroke-slate-200 dark:stroke-zinc-700" strokeDasharray="2 2" />
            <polyline fill="none" strokeWidth="1.5" className="stroke-blue-600 dark:stroke-blue-400" points={wavePts} />
          </svg>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="mb-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
            Bên phải: Phổ tần số (0 – 1600 Hz)
          </div>
          <svg viewBox="0 0 180 76" className="h-auto w-full">
            {spectrum.map((m, i) => {
              const x = (i / 100) * 172 + 4;
              const h = (m / maxSpec) * 58;
              return (
                <rect
                  key={i}
                  x={x}
                  y={64 - h}
                  width="1.6"
                  height={h}
                  className={i >= 10 && i <= 15 ? 'fill-emerald-500' : i >= 60 && i <= 65 ? 'fill-amber-500' : 'fill-indigo-400'}
                />
              );
            })}
            <text x="18" y="74" className="fill-slate-500 text-[8px]">200 Hz</text>
            <text x="102" y="74" className="fill-slate-500 text-[8px]">1000 Hz</text>
          </svg>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={boost200}
            onChange={(e) => setBoost200(e.target.checked)}
            className="accent-indigo-600"
          />
          <span>Tăng 200 Hz gấp đôi</span>
        </label>
        <PlayButton playing={audio.activeKey === 'fft'} label="Nghe sóng trộn" onClick={() => audio.play('fft', samples, sr)} compact />
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.3.7 (u-9-22): Tiếng thay đổi theo thời gian
// ---------------------------------------------------------------------------
function TimeOrderSpectrumVisual() {
  const audio = useAudioPlayer();
  const sr = 8192;
  const clipA = useMemo(() => synthTwoTone(300, 1200, 0.7, sr), []);
  const clipB = useMemo(() => synthTwoTone(1200, 300, 0.7, sr), []);

  const specA = useMemo(() => Array.from(computeFFT(clipA.subarray(0, 4096)).subarray(0, 800)), [clipA]);
  const specB = useMemo(() => Array.from(computeFFT(clipB.subarray(0, 4096)).subarray(0, 800)), [clipB]);

  const toBars = (arr: number[]) => {
    const downsampled: number[] = [];
    for (let i = 0; i < 80; i++) {
      let max = 0;
      for (let j = 0; j < 10; j++) {
        max = Math.max(max, arr[i * 10 + j] ?? 0);
      }
      downsampled.push(max);
    }
    const peak = Math.max(...downsampled, 1e-6);
    return downsampled.map((v) => v / peak);
  };

  const barsA = useMemo(() => toBars(specA), [specA]);
  const barsB = useMemo(() => toBars(specB), [specB]);

  return (
    <VisualShell title="Đảo thứ tự nhưng phổ chung gần như y hệt" badge="Tính toán thật">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {[
          { key: 'a', label: 'Clip A: Trầm → Bổng (300→1200 Hz)', buf: clipA, bars: barsA, color: 'fill-blue-500' },
          { key: 'b', label: 'Clip B: Bổng → Trầm (1200→300 Hz)', buf: clipB, bars: barsB, color: 'fill-violet-500' },
        ].map((item) => (
          <div key={item.key} className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="mb-1.5 flex items-center justify-between gap-1">
              <span className="text-[11px] font-semibold text-slate-700 dark:text-zinc-300">{item.label}</span>
              <PlayButton
                playing={audio.activeKey === item.key}
                label="Nghe"
                onClick={() => audio.play(item.key, item.buf, sr)}
                compact
              />
            </div>
            <svg viewBox="0 0 160 44" className="h-auto w-full">
              {item.bars.map((v, i) => (
                <rect key={i} x={i * 2} y={40 - v * 36} width="1.6" height={v * 36} className={item.color} />
              ))}
            </svg>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.1 (u-9-23): Cắt đoạn chồng nhau — Cửa sổ trượt trên sóng
// ---------------------------------------------------------------------------
function SlidingWindowSTFTVisual() {
  const [frameIdx, setFrameIdx] = useState(0);
  const sr = 8192;
  const sig = useMemo(() => synthTwoTone(350, 1400, 0.5, sr), []);
  const fftSize = 512;
  const hop = 256;
  const totalFrames = Math.min(8, Math.floor((sig.length - fftSize) / hop));
  const safeIdx = Math.min(frameIdx, totalFrames - 1);

  const wavePts = useMemo(() => buildWavePoints(sig, sig.length, 320, 52, 2.2), [sig]);
  const windowLeftPx = ((safeIdx * hop) / sig.length) * 320;
  const windowWidthPx = (fftSize / sig.length) * 320;

  const colSpectrum = useMemo(() => {
    const start = safeIdx * hop;
    const mags = computeFFT(sig.subarray(start, start + fftSize));
    return Array.from(mags.subarray(0, 110));
  }, [sig, safeIdx]);

  const maxM = Math.max(...colSpectrum, 0.01);

  return (
    <VisualShell title="Cửa sổ trượt (STFT): mỗi bước ra 1 cột phổ" badge="Tính toán thật">
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
          Khung #{safeIdx + 1} / {totalFrames} (gối nhau 50%):
        </div>
        <svg viewBox="0 0 320 52" className="h-auto w-full">
          <polyline fill="none" strokeWidth="1.2" className="stroke-slate-400 dark:stroke-zinc-500" points={wavePts} />
          <rect
            x={windowLeftPx}
            y="2"
            width={windowWidthPx}
            height="48"
            rx="3"
            className="fill-indigo-500/25 stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="1.5"
          />
        </svg>
        <div className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
          Cột phổ của khung #{safeIdx + 1}:
        </div>
        <svg viewBox="0 0 320 46" className="h-auto w-full">
          {colSpectrum.map((m, i) => {
            const h = (m / maxM) * 40;
            return <rect key={i} x={i * 2.9} y={42 - h} width="2.2" height={h} className="fill-indigo-600 dark:fill-indigo-400" />;
          })}
        </svg>
      </div>
      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300">
        <span>Trượt khung: {safeIdx + 1}</span>
        <input
          type="range"
          min="0"
          max={totalFrames - 1}
          value={safeIdx}
          onChange={(e) => setFrameIdx(Number(e.target.value))}
          className="flex-1 accent-indigo-600"
        />
      </label>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.2 (u-9-24): Ảnh phổ — Ảnh hiện dần theo tiếng đang phát, có vạch chạy
// ---------------------------------------------------------------------------
function LiveSpectrogramVisual() {
  const audio = useAudioPlayer();
  const realSiren = useRealWav('/audio/real/siren.wav');
  const dbMatrix = useMemo(() => {
    if (!realSiren) return [];
    const frames = computeSTFT(realSiren.samples, 1024, 256);
    let maxP = 1e-12;
    const powers = frames.map((f) =>
      Array.from(f).map((m) => {
        const p = m * m;
        if (p > maxP) maxP = p;
        return p;
      })
    );
    return powers.map((row) => row.map((p) => Math.max(-60, 10 * Math.log10(Math.max(p, 1e-12) / maxP))));
  }, [realSiren]);

  return (
    <VisualShell title="Ảnh phổ (STFT) tính từ bản thu còi hụ thật" badge="Âm thanh thật · CC0">
      <div className="flex items-stretch gap-1.5">
        <div className="flex flex-col justify-between py-0.5 text-[10px] font-mono text-slate-500 dark:text-zinc-400">
          <span>5,5kHz</span>
          <span>2,7kHz</span>
          <span>0 Hz</span>
        </div>
        <div className="flex-1">
          <SpectrogramCanvas
            matrix={dbMatrix}
            mode="db"
            progress={audio.activeKey === 'spec' ? audio.progress : undefined}
            maxFreqRatio={0.5}
            heightClass="h-36"
          />
          <div className="mt-1 flex justify-between text-[10px] font-mono text-slate-500 dark:text-zinc-400">
            <span>0s</span>
            <span>1,25s</span>
            <span>2,5s</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <PlayButton
          playing={audio.activeKey === 'spec'}
          label="Phát còi hụ thật & xem vạch chạy"
          onClick={() => realSiren && audio.play('spec', realSiren.samples, realSiren.sampleRate)}
          compact
        />
        <span className="text-slate-600 dark:text-zinc-400">
          Trục ngang: thời gian · Trục dọc: tần số · Sáng: mạnh (n_fft=1024)
        </span>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.3 (u-9-25): Decibel: làm lộ phần yếu
// ---------------------------------------------------------------------------
function LinearVsDbSpectrogramVisual() {
  const sr = 22050;
  const { linearMat, dbMat } = useMemo(() => {
    // Strong 450 Hz (amp 0.8) + weak 2400 Hz (amp 0.03)
    const sig = synthMixed(
      [
        { freq: 450, amp: 0.8 },
        { freq: 2400, amp: 0.03 },
      ],
      0.8,
      sr
    );
    const frames = computeSTFT(sig, 512, 256);
    let maxP = 1e-12;
    const powers = frames.map((f) =>
      Array.from(f).map((m) => {
        const p = m * m;
        if (p > maxP) maxP = p;
        return p;
      })
    );
    const db = powers.map((row) =>
      row.map((p) => Math.max(-60, 10 * Math.log10(Math.max(p, 1e-12) / maxP)))
    );
    return { linearMat: powers, dbMat: db };
  }, []);

  return (
    <VisualShell title="Tín hiệu gồm 450 Hz mạnh + 2400 Hz rất yếu (0,03×)" badge="Tính toán thật">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-700 dark:text-zinc-300">
            Trước (độ mạnh thô): vạch yếu biến mất
          </div>
          <SpectrogramCanvas matrix={linearMat} mode="linear" maxFreqRatio={0.32} heightClass="h-24" />
        </div>
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            Sau (thang dB): vạch 2400 Hz hiện rõ
          </div>
          <SpectrogramCanvas matrix={dbMat} mode="db" maxFreqRatio={0.32} heightClass="h-24" />
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.4 (u-9-26): Đọc ảnh phổ — Bốn ảnh kèm tiếng + câu đố ghép
// ---------------------------------------------------------------------------
function ReadSpectrogramPatternsVisual() {
  const audio = useAudioPlayer();
  const horn = useRealWav('/audio/real/car_horn.wav');
  const knock = useRealWav('/audio/real/knock.wav');
  const siren = useRealWav('/audio/real/siren.wav');
  const engine = useRealWav('/audio/real/engine_idling.wav');

  const patterns = useMemo(() => {
    const makeDb = (wav: { samples: Float32Array; sampleRate: number } | null) => {
      if (!wav) return [];
      const frames = computeSTFT(wav.samples, 1024, 256);
      let maxP = 1e-12;
      const powers = frames.map((f) =>
        Array.from(f).map((m) => {
          const p = m * m;
          if (p > maxP) maxP = p;
          return p;
        })
      );
      return powers.map((row) =>
        row.map((p) => Math.max(-60, 10 * Math.log10(Math.max(p, 1e-12) / maxP)))
      );
    };

    return [
      { id: 'horiz', name: 'Vệt ngang (Còi xe thật)', wav: horn, db: makeDb(horn) },
      { id: 'vert', name: 'Vạch dọc (Tiếng gõ cửa thật)', wav: knock, db: makeDb(knock) },
      { id: 'wave', name: 'Vệt lượn (Còi hụ thật)', wav: siren, db: makeDb(siren) },
      { id: 'speckle', name: 'Mảng lấm tấm (Động cơ thật)', wav: engine, db: makeDb(engine) },
    ];
  }, [horn, knock, siren, engine]);

  const [mysteryIdx, setMysteryIdx] = useState(2);
  const [guessId, setGuessId] = useState<string | null>(null);
  const mystery = patterns[mysteryIdx];

  return (
    <VisualShell title="4 hình ảnh phổ từ bản thu thật + câu đố ghép tiếng" badge="Âm thanh thật · CC0">
      <div className="grid grid-cols-2 gap-2">
        {patterns.map((p) => (
          <div key={p.id} className="space-y-1 rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <SpectrogramCanvas matrix={p.db} mode="db" maxFreqRatio={0.5} heightClass="h-20" />
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11px] font-semibold text-slate-700 dark:text-zinc-300">{p.name}</span>
              <PlayButton
                playing={audio.activeKey === p.id}
                label="Nghe"
                onClick={() => p.wav && audio.play(p.id, p.wav.samples, p.wav.sampleRate)}
                compact
              />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-white p-2.5 text-xs dark:border-indigo-500/40 dark:bg-zinc-900">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-indigo-800 dark:text-indigo-300">Đố nhanh: Tiếng bí ẩn là ảnh nào?</span>
          <div className="flex gap-1.5">
            <PlayButton
              playing={audio.activeKey === 'mystery'}
              label="Nghe tiếng bí ẩn"
              onClick={() => mystery.wav && audio.play('mystery', mystery.wav.samples, mystery.wav.sampleRate)}
              compact
            />
            <button
              type="button"
              onClick={() => {
                setMysteryIdx((i) => (i + 1) % patterns.length);
                setGuessId(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-zinc-300"
            >
              <RotateCcw className="h-3 w-3" /> Đổi câu
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {patterns.map((p) => {
            const isPicked = guessId === p.id;
            const isCorrect = p.id === mystery.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setGuessId(p.id)}
                className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                  isPicked
                    ? isCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {p.name.split(' (')[0]}
              </button>
            );
          })}
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.5 (u-9-27): Thang Mel — Hai thước song song + ảnh phổ thường vs Log-Mel
// ---------------------------------------------------------------------------
function MelScaleVisual() {
  const realBells = useRealWav('/audio/real/bells.wav');
  const maxHz = 11025;
  const maxMel = hzToMel(maxHz);
  const ticks = [0, 200, 300, 1000, 3000, 8000, 8100, 11025];

  const { linearDb, logMel } = useMemo(() => {
    if (!realBells) return { linearDb: [], logMel: [] };
    const frames = computeSTFT(realBells.samples, 1024, 256);
    let maxP = 1e-12;
    const powers = frames.map((f) =>
      Array.from(f).map((m) => {
        const p = m * m;
        if (p > maxP) maxP = p;
        return p;
      })
    );
    const db = powers.map((row) =>
      row.map((p) => Math.max(-60, 10 * Math.log10(Math.max(p, 1e-12) / maxP)))
    );
    const mel = computeLogMelSpectrogram(realBells.samples, realBells.sampleRate, 1024, 256, 64);
    return { linearDb: db, logMel: mel };
  }, [realBells]);

  return (
    <VisualShell title="Thước Hz vs thước Mel · Ảnh phổ thường vs Log-Mel (chuông thật)" badge="Âm thanh thật · CC0">
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-400">
          Hai thước tần số (0 → 11.025 Hz): vùng thấp được kéo giãn trên Mel
        </div>
        <svg viewBox="0 0 320 68" className="h-auto w-full">
          <text x="4" y="14" className="fill-slate-500 text-[9px] font-bold">Hz</text>
          <line x1="28" y1="12" x2="310" y2="12" className="stroke-slate-400" strokeWidth="1.5" />
          <text x="4" y="54" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-bold">Mel</text>
          <line x1="28" y1="52" x2="310" y2="52" className="stroke-indigo-500" strokeWidth="1.5" />
          {ticks.map((hz) => {
            const xHz = 28 + (hz / maxHz) * 282;
            const xMel = 28 + (hzToMel(hz) / maxMel) * 282;
            return (
              <g key={hz}>
                <line x1={xHz} y1="8" x2={xHz} y2="16" className="stroke-slate-500" strokeWidth="1.2" />
                <line x1={xMel} y1="48" x2={xMel} y2="56" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="1.2" />
                <line x1={xHz} y1="16" x2={xMel} y2="48" className="stroke-indigo-300/70 dark:stroke-indigo-500/40" strokeDasharray="2 2" />
                {(hz === 300 || hz === 1000 || hz === 8000) && (
                  <text x={xMel - 10} y="65" className="fill-indigo-700 dark:fill-indigo-300 text-[8px]">
                    {hz}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-slate-700 dark:text-zinc-300">Ảnh phổ thường (dB)</div>
          <SpectrogramCanvas matrix={linearDb} mode="db" heightClass="h-28" />
        </div>
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">Ảnh Log-Mel (64 dải)</div>
          <SpectrogramCanvas matrix={logMel} mode="mel" heightClass="h-28" />
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.6 (u-9-28): Gặp mười lớp — Lưới 10 ô, nút nghe + ảnh Log-Mel thật
// ---------------------------------------------------------------------------
const REAL_CLASS_CLIPS = [
  { key: 'appliance_hum', label: 'Máy chạy / Ù đều', desc: 'Tương tự máy lạnh', url: '/audio/real/appliance_hum.wav' },
  { key: 'car_horn', label: 'Còi xe', desc: 'Vệt ngang rõ nét', url: '/audio/real/car_horn.wav' },
  { key: 'laughing', label: 'Tiếng cười / chơi', desc: 'Tương tự trẻ con chơi', url: '/audio/real/laughing.wav' },
  { key: 'dog_bark', label: 'Chó sủa', desc: 'Nhịp sủa ngắn dứt khoát', url: '/audio/real/dog_bark.wav' },
  { key: 'chainsaw', label: 'Máy cưa / Khoan', desc: 'Rung dồn tần trung', url: '/audio/real/chainsaw.wav' },
  { key: 'engine_idling', label: 'Động cơ nổ không tải', desc: 'Ù trầm phập phùng', url: '/audio/real/engine_idling.wav' },
  { key: 'fireworks', label: 'Tiếng nổ / Pháo', desc: 'Nổ gắt, vạch dọc rộng', url: '/audio/real/fireworks.wav' },
  { key: 'knock', label: 'Gõ / Đập nhịp', desc: 'Nhát đập tách biệt', url: '/audio/real/knock.wav' },
  { key: 'siren', label: 'Còi hụ', desc: 'Đường lượn lên xuống', url: '/audio/real/siren.wav' },
  { key: 'bells', label: 'Chuông / Nhạc', desc: 'Nhiều họa âm xếp tầng', url: '/audio/real/bells.wav' },
] as const;

function TenClassTile({
  item,
  audio,
}: {
  item: (typeof REAL_CLASS_CLIPS)[number];
  audio: ReturnType<typeof useAudioPlayer>;
}) {
  const wav = useRealWav(item.url);
  const mel = useMemo(
    () => (wav ? computeLogMelSpectrogram(wav.samples, wav.sampleRate, 1024, 256, 48) : []),
    [wav]
  );
  const isPlaying = audio.activeKey === item.key;

  return (
    <div className="flex flex-col justify-between gap-1.5 rounded-xl border border-slate-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
      <div>
        <div className="text-xs font-bold text-slate-900 dark:text-zinc-100">{item.label}</div>
        <div className="text-[10px] text-slate-500 dark:text-zinc-400">{item.desc}</div>
      </div>
      <SpectrogramCanvas
        matrix={mel}
        mode="mel"
        heightClass="h-16"
        progress={isPlaying ? audio.progress : undefined}
      />
      <button
        type="button"
        disabled={!wav}
        onClick={() => wav && audio.play(item.key, wav.samples, wav.sampleRate)}
        className={`inline-flex w-full items-center justify-center gap-1 rounded-lg py-1 text-[11px] font-semibold transition ${
          isPlaying
            ? 'bg-rose-600 text-white'
            : 'bg-slate-100 text-slate-800 hover:bg-blue-600 hover:text-white dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-blue-600'
        }`}
      >
        {isPlaying ? <Square className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current" />}
        <span>{isPlaying ? 'Dừng' : 'Nghe'}</span>
      </button>
    </div>
  );
}

function TenClassesGridVisual() {
  const audio = useAudioPlayer();

  return (
    <VisualShell title="10 lớp âm thanh thật & ảnh Log-Mel" badge="Âm thanh thật · CC0 (ESC-50)">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {REAL_CLASS_CLIPS.map((item) => (
          <TenClassTile key={item.key} item={item} audio={audio} />
        ))}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.4.7 (u-9-29): Vì sao bài này khó — Nghe cặp dễ lẫn, đoán trước khi xem đáp án
// ---------------------------------------------------------------------------
function ConfusablePairsVisual() {
  const audio = useAudioPlayer();
  const engine = useRealWav('/audio/real/engine_idling.wav');
  const chainsaw = useRealWav('/audio/real/chainsaw.wav');

  const pairs = useMemo(
    () => [
      {
        id: 'pair1',
        title: 'Cặp 1: Tiếng máy ù tần số thấp',
        options: ['Máy chạy / Máy lạnh', 'Động cơ nổ không tải'],
        correctIdx: 1,
        wav: engine,
        explain: 'Mẫu đang nghe là Động cơ nổ không tải thật. Trong notebook, máy lạnh bị đoán nhầm thành động cơ nổ không tải 21 lần.',
      },
      {
        id: 'pair2',
        title: 'Cặp 2: Tiếng công trường',
        options: ['Máy cưa / Khoan', 'Tiếng gõ / Đập'],
        correctIdx: 0,
        wav: chainsaw,
        explain: 'Mẫu đang nghe là Máy cưa thật (rung liên tục dải rộng), khác với tiếng gõ tách nhịp.',
      },
    ],
    [engine, chainsaw]
  );

  const [pairIdx, setPairIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const pair = pairs[pairIdx];

  return (
    <VisualShell title="Thử thách cặp dễ lẫn: đoán trước khi xem đáp án" badge="Âm thanh thật · CC0">
      <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-slate-900 dark:text-zinc-100">{pair.title}</span>
          <div className="flex gap-1.5">
            <PlayButton
              playing={audio.activeKey === pair.id}
              label="Nghe mẫu thật"
              onClick={() => pair.wav && audio.play(pair.id, pair.wav.samples, pair.wav.sampleRate)}
              compact
            />
            <button
              type="button"
              onClick={() => {
                setPairIdx((i) => (i + 1) % pairs.length);
                setPicked(null);
              }}
              className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-zinc-300"
            >
              Đổi cặp
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {pair.options.map((opt, idx) => {
            const isPicked = picked === idx;
            const isCorrect = idx === pair.correctIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setPicked(idx)}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-semibold transition ${
                  picked !== null && isCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : isPicked && !isCorrect
                      ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                }`}
              >
                {picked !== null && isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <HelpCircle className="h-3.5 w-3.5 opacity-60" />}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <p className="mt-2 rounded-lg bg-slate-50 p-2 text-slate-700 dark:bg-zinc-950 dark:text-zinc-300">
            {pair.explain}
          </p>
        )}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// Dispatcher for Stage 9 "Tiếng là gì" cards (9.2, 9.3, 9.4)
// ---------------------------------------------------------------------------
export function Stage9SoundVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-9':
      return <VibrationVisual />;
    case 'u-9-10':
      return <ClapWaveformVisual />;
    case 'u-9-11':
      return <AmplitudeVisual />;
    case 'u-9-12':
      return <FrequencyVisual />;
    case 'u-9-13':
      return <WaveToNumbersVisual />;
    case 'u-9-14':
      return <SampleRatePlaybackVisual />;
    case 'u-9-15':
      return <AliasingVisual />;
    case 'u-9-16':
      return <SampleRateCompareVisual />;
    case 'u-9-17':
      return <AudioFileBoxVisual />;
    case 'u-9-18':
      return <StereoMonoVisual />;
    case 'u-9-19':
      return <MixedFrequenciesVisual />;
    case 'u-9-20':
      return <DotProductVisual />;
    case 'u-9-21':
      return <FourierSpectrumVisual />;
    case 'u-9-22':
      return <TimeOrderSpectrumVisual />;
    case 'u-9-23':
      return <SlidingWindowSTFTVisual />;
    case 'u-9-24':
      return <LiveSpectrogramVisual />;
    case 'u-9-25':
      return <LinearVsDbSpectrogramVisual />;
    case 'u-9-26':
      return <ReadSpectrogramPatternsVisual />;
    case 'u-9-27':
      return <MelScaleVisual />;
    case 'u-9-28':
      return <TenClassesGridVisual />;
    case 'u-9-29':
      return <ConfusablePairsVisual />;
    default:
      return null;
  }
}
