import { useEffect, useRef, useState } from 'react';
import { Volume2, Square, Lock, Unlock, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { loadRealWav, playAudioSamples, type PlaybackHandle } from '../../lib/audioDsp';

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

function useAudioPlayer() {
  const handleRef = useRef<PlaybackHandle | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const stop = () => {
    handleRef.current?.stop();
    handleRef.current = null;
    setActiveKey(null);
  };

  const play = (key: string, samples: Float32Array, sampleRate: number) => {
    if (activeKey === key) {
      stop();
      return;
    }
    handleRef.current?.stop();
    setActiveKey(key);
    handleRef.current = playAudioSamples(samples, sampleRate, {
      onEnded: () => {
        handleRef.current = null;
        setActiveKey(null);
      },
    });
  };

  useEffect(() => () => handleRef.current?.stop(), []);
  return { activeKey, play };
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

// ---------------------------------------------------------------------------
// 9.1.1 (u-9-1): Nghe và gọi tên — 3 clip thật tự đoán trước khi hiện tên
// ---------------------------------------------------------------------------
function GuessThreeClipsVisual() {
  const audio = useAudioPlayer();
  const dog = useRealWav('/audio/real/dog_bark.wav');
  const horn = useRealWav('/audio/real/car_horn.wav');
  const siren = useRealWav('/audio/real/siren.wav');

  const items = [
    { key: 'c1', label: 'Clip A', wav: horn, answer: 'Còi xe (car_horn)', desc: 'Hai hồi còi rõ' },
    { key: 'c2', label: 'Clip B', wav: dog, answer: 'Chó sủa (dog_bark)', desc: 'Nhịp sủa ngắn' },
    { key: 'c3', label: 'Clip C', wav: siren, answer: 'Còi hụ (siren)', desc: 'Cao độ lên xuống' },
  ];

  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <VisualShell title="Nghe thử 3 clip thật — tự đoán trước khi mở tên" badge="Âm thanh thật · CC0">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {items.map((it) => {
          const isPlaying = audio.activeKey === it.key;
          const isShown = Boolean(revealed[it.key]);
          return (
            <div
              key={it.key}
              className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-zinc-100">{it.label}</span>
                <button
                  type="button"
                  disabled={!it.wav}
                  onClick={() => it.wav && audio.play(it.key, it.wav.samples, it.wav.sampleRate)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                    isPlaying ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isPlaying ? <Square className="h-3 w-3 fill-current" /> : <Volume2 className="h-3 w-3" />}
                  <span>{isPlaying ? 'Dừng' : 'Nghe'}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setRevealed((p) => ({ ...p, [it.key]: !p[it.key] }))}
                className={`w-full rounded-lg border px-2 py-1.5 text-left font-semibold transition ${
                  isShown
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {isShown ? `${it.answer} · ${it.desc}` : 'Bấm để xem đáp án'}
              </button>
            </div>
          );
        })}
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.2 (u-9-2): Đầu vào, đầu ra, lớp và nhãn
// ---------------------------------------------------------------------------
const TEN_CLASSES = [
  'air_conditioner',
  'car_horn',
  'children_playing',
  'dog_bark',
  'drilling',
  'engine_idling',
  'gun_shot',
  'jackhammer',
  'siren',
  'street_music',
];

function InputOutputClassesVisual() {
  const [selectedClip, setSelectedClip] = useState(1);
  const samples = [
    { name: 'clip_01.wav (3,2s)', activeClass: 3 },
    { name: '100648-1-0-0.wav (4,0s)', activeClass: 1 },
    { name: 'clip_99.wav (2,1s)', activeClass: 8 },
  ];
  const active = samples[selectedClip];

  return (
    <VisualShell title="Sơ đồ: Clip ≤4s → Mô hình → 1 trong 10 lớp" badge="Theo Cell 03 & 05">
      <div className="flex flex-wrap gap-1.5">
        {samples.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setSelectedClip(idx)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              selectedClip === idx
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col items-stretch gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs sm:flex-row sm:items-center dark:border-zinc-700 dark:bg-zinc-900">
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-2 text-center font-mono font-bold text-blue-800 dark:border-blue-500/40 dark:bg-blue-950/40 dark:text-blue-300">
          Đầu vào<br />88.200 mẫu
        </div>
        <div className="text-center font-bold text-slate-400">→</div>
        <div className="rounded-lg border border-indigo-300 bg-indigo-600 px-3 py-2 text-center font-bold text-white">
          UrbanSoundCNN
        </div>
        <div className="text-center font-bold text-slate-400">→</div>
        <div className="grid flex-1 grid-cols-2 gap-1">
          {TEN_CLASSES.map((c, idx) => (
            <div
              key={c}
              className={`truncate rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                idx === active.activeClass
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {idx}: {c}
            </div>
          ))}
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.3 (u-9-3): Vì sao không viết luật
// ---------------------------------------------------------------------------
function WhyNotRulesVisual() {
  const [step, setStep] = useState(0);
  const rules = [
    { rule: 'Luật 1: Nếu tiếng to và ngắn → Súng', breaker: 'Bị phá bởi: tiếng đóng cửa, pháo, tiếng gõ mạnh.' },
    { rule: 'Luật 2: Thêm điều kiện tần số thấp → Động cơ', breaker: 'Bị phá bởi: máy lạnh (cũng ù tần số thấp → nhầm 21 lần!).' },
    { rule: 'Luật 3: Thêm đếm số nhịp → Chó sủa', breaker: 'Bị phá bởi: trẻ con hét ngắt quãng hoặc chó sủa 1 tiếng.' },
  ];

  return (
    <VisualShell title="Thử viết luật thủ công — mỗi luật lại gặp ngoại lệ" badge="Minh họa khái niệm">
      <div className="space-y-1.5">
        {rules.slice(0, step + 1).map((r, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-mono font-bold text-slate-800 dark:text-zinc-200">{r.rule}</div>
            <div className="mt-1 flex items-center gap-1 text-rose-700 dark:text-rose-400">
              <XCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{r.breaker}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % rules.length)}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          {step < rules.length - 1 ? 'Thêm luật sửa sai →' : 'Quay lại luật 1'}
        </button>
        <span className="text-[11px] text-slate-600 dark:text-zinc-400">
          Càng vá luật càng phình to, vẫn không bao hết tiếng thật.
        </span>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.4 (u-9-4): Đoán, so, sửa — Núm vặn & kim loss tụt dần (tính thật)
// ---------------------------------------------------------------------------
function GuessCompareFixVisual() {
  const [weights, setWeights] = useState<[number, number]>([0.1, -0.2]);
  const [stepCount, setStepCount] = useState(0);
  // Target: x = [1.0, 0.5] -> logit = w0*1 + w1*0.5; target class 0 with sigmoid-like BCE/CE toy loss
  const logit = weights[0] * 1.0 + weights[1] * 0.5;
  const prob = 1 / (1 + Math.exp(-logit));
  const loss = -Math.log(Math.max(prob, 1e-6));

  const trainOneStep = () => {
    // Real gradient descent step on -log(sigmoid(w0*1 + w1*0.5))
    const grad = prob - 1; // d(loss)/d(logit)
    const lr = 0.6;
    setWeights(([w0, w1]) => [
      Number((w0 - lr * grad * 1.0).toFixed(2)),
      Number((w1 - lr * grad * 0.5).toFixed(2)),
    ]);
    setStepCount((c) => c + 1);
  };

  return (
    <VisualShell title="Mô phỏng 1 bước học: Đoán → So (Loss) → Sửa trọng số" badge="Tính toán thật">
      <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono">
            w = [{weights[0].toFixed(2)}, {weights[1].toFixed(2)}] · Xác suất đúng: <strong>{(prob * 100).toFixed(1)}%</strong>
          </div>
          <div className="font-mono font-bold text-rose-600 dark:text-rose-400">
            Loss = {loss.toFixed(3)}
          </div>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-rose-500 transition-all"
            style={{ width: `${Math.min(100, (loss / 1.5) * 100)}%` }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={trainOneStep}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700"
            >
              Bấm học 1 bước (lần {stepCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setWeights([0.1, -0.2]);
                setStepCount(0);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-zinc-300"
            >
              <RotateCcw className="h-3 w-3" /> Đặt lại
            </button>
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.5 (u-9-5): Để dành đề thi — 3 hộp Train / Val / Test có ổ khóa
// ---------------------------------------------------------------------------
function ThreeBoxesSplitVisual() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <VisualShell title="Chia 8.732 clip theo 10 fold chuẩn" badge="Số liệu thật Cell 16">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-2.5 dark:border-blue-500/40 dark:bg-blue-950/30">
          <div className="font-bold text-blue-900 dark:text-blue-200">1. Train (Fold 1–8)</div>
          <div className="mt-1 font-mono text-blue-800 dark:text-blue-300">7.079 gốc → 21.237 (×3 aug)</div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">Học & chỉnh trọng số</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-500/40 dark:bg-amber-950/30">
          <div className="font-bold text-amber-900 dark:text-amber-200">2. Validation (Fold 9)</div>
          <div className="mt-1 font-mono text-amber-800 dark:text-amber-300">816 clip</div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">Thi thử để chọn lr & early stop</div>
        </div>
        <button
          type="button"
          onClick={() => setUnlocked((v) => !v)}
          className={`rounded-xl border p-2.5 text-left transition ${
            unlocked
              ? 'border-rose-300 bg-rose-50 dark:border-rose-500/40 dark:bg-rose-950/30'
              : 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/30'
          }`}
        >
          <div className="flex items-center justify-between font-bold text-slate-900 dark:text-zinc-100">
            <span>3. Test (Fold 10)</span>
            {unlocked ? <Unlock className="h-3.5 w-3.5 text-rose-600" /> : <Lock className="h-3.5 w-3.5 text-emerald-600" />}
          </div>
          <div className="mt-1 font-mono text-slate-800 dark:text-zinc-200">837 clip</div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
            {unlocked ? 'Đã mở khóa: chỉ được chấm 1 lần cuối (Cell 30)!' : 'Đang khóa: bấm để mở cuối cùng'}
          </div>
        </button>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.6 (u-9-6): Chấm điểm bằng accuracy — Bảng 4 clip bấm từng dòng để chấm
// ---------------------------------------------------------------------------
function AccuracyTableVisual() {
  const rows = [
    { id: 1, truth: 'chó', pred: 'chó', ok: true },
    { id: 2, truth: 'còi', pred: 'còi', ok: true },
    { id: 3, truth: 'khoan', pred: 'chó', ok: false },
    { id: 4, truth: 'chó', pred: 'chó', ok: true },
  ];
  const [graded, setGraded] = useState<boolean[]>([true, false, false, false]);
  const gradedCount = graded.filter(Boolean).length;
  const correctCount = rows.filter((r, i) => graded[i] && r.ok).length;
  const pct = gradedCount === 0 ? 0 : Math.round((correctCount / gradedCount) * 100);

  return (
    <VisualShell title="Bấm từng dòng để chấm accuracy" badge="Tính toán thật">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {rows.map((r, i) => {
          const isGraded = graded[i];
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setGraded((p) => p.map((v, idx) => (idx === i ? !v : v)))}
              className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-2 text-left last:border-b-0 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60"
            >
              <span>
                Clip {r.id}: Thật <strong>{r.truth}</strong> · Máy đoán <strong>{r.pred}</strong>
              </span>
              {isGraded ? (
                r.ok ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Đúng
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                    <XCircle className="h-3.5 w-3.5" /> Sai
                  </span>
                )
              ) : (
                <span className="text-slate-400">Bấm chấm</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-zinc-300">
        <span>
          Đã chấm: {correctCount}/{gradedCount} đúng → Accuracy = <strong>{pct}%</strong>
        </span>
        <button
          type="button"
          onClick={() => setGraded([true, true, true, true])}
          className="text-indigo-700 hover:underline dark:text-indigo-300"
        >
          Chấm cả 4 dòng
        </button>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.7 (u-9-7): Học thuộc — Hai đường điểm theo thời gian
// ---------------------------------------------------------------------------
function OverfitCurvesVisual() {
  const [mode, setMode] = useState<'overfit' | 'good' | 'underfit'>('overfit');
  const curves = {
    overfit: {
      label: 'Học thuộc (Overfit): Train 99% · Val 62%',
      train: [35, 58, 76, 88, 95, 99],
      val: [33, 52, 64, 65, 63, 62],
    },
    good: {
      label: 'Học tốt (cần hướng tới): Train 84% · Val 76%',
      train: [32, 50, 64, 74, 80, 84],
      val: [30, 48, 61, 70, 74, 76],
    },
    underfit: {
      label: 'Chưa học được (Underfit): Train 28% · Val 25%',
      train: [15, 20, 24, 26, 27, 28],
      val: [14, 19, 22, 24, 25, 25],
    },
  };
  const cur = curves[mode];
  const toPts = (arr: number[]) =>
    arr.map((v, i) => `${20 + i * 54},${90 - (v / 100) * 76}`).join(' ');

  return (
    <VisualShell title="So sánh điểm Train vs Validation qua thời gian" badge="Minh họa khái niệm">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'overfit', label: 'Overfit' },
            { id: 'good', label: 'Học tốt' },
            { id: 'underfit', label: 'Underfit' },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setMode(b.id)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              mode === b.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-1 text-[11px] font-bold text-slate-700 dark:text-zinc-300">{cur.label}</div>
        <svg viewBox="0 0 310 96" className="h-auto w-full">
          <line x1="20" y1="90" x2="295" y2="90" className="stroke-slate-300 dark:stroke-zinc-700" />
          <polyline fill="none" strokeWidth="2.2" className="stroke-blue-600 dark:stroke-blue-400" points={toPts(cur.train)} />
          <polyline
            fill="none"
            strokeWidth="2.2"
            strokeDasharray="4 3"
            className="stroke-amber-500"
            points={toPts(cur.val)}
          />
        </svg>
        <div className="flex gap-4 text-[11px]">
          <span className="font-semibold text-blue-600 dark:text-blue-400">— Train</span>
          <span className="font-semibold text-amber-600 dark:text-amber-400">-- Validation</span>
        </div>
      </div>
    </VisualShell>
  );
}

// ---------------------------------------------------------------------------
// 9.1.8 (u-9-8): Bản đồ 5 chặng (tái sử dụng)
// ---------------------------------------------------------------------------
export function FiveStageRoadmapVisual({ activeStage = 0 }: { activeStage?: number }) {
  const [picked, setPicked] = useState(activeStage);
  const stages = [
    { label: '1. Tiếng', cell: 'File .wav (Cell 05)', detail: '8.732 clip đô thị, 10 lớp, độ dài ≤ 4s.' },
    { label: '2. Số', cell: 'load_and_preprocess_waveform (Cell 08)', detail: 'Mono 22.050 Hz, cố định 88.200 mẫu.' },
    { label: '3. Ảnh', cell: 'compute_log_mel_spectrogram (Cell 08)', detail: 'Ảnh Log-Mel (1, 128, 173) chuẩn hóa Z-score.' },
    { label: '4. Mô hình', cell: 'UrbanSoundCNN (Cell 21)', detail: '4 khối ConvBlock (422.506 tham số).' },
    { label: '5. Tên', cell: 'predict_audio_file (Cell 47)', detail: 'Softmax ra Top-3 lớp kèm xác suất.' },
  ];

  return (
    <VisualShell title="Bản đồ 5 chặng của notebook UrbanSound8K" badge="Theo toàn bộ NB">
      <div className="flex flex-wrap items-center gap-1.5">
        {stages.map((s, idx) => (
          <div key={s.label} className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPicked(idx)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                picked === idx
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {s.label}
            </button>
            {idx < stages.length - 1 && <span className="text-slate-400">→</span>}
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{stages[picked].cell}:</span>{' '}
        <span className="text-slate-700 dark:text-zinc-300">{stages[picked].detail}</span>
      </div>
    </VisualShell>
  );
}

export function Stage9Lesson91Visual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-1':
      return <GuessThreeClipsVisual />;
    case 'u-9-2':
      return <InputOutputClassesVisual />;
    case 'u-9-3':
      return <WhyNotRulesVisual />;
    case 'u-9-4':
      return <GuessCompareFixVisual />;
    case 'u-9-5':
      return <ThreeBoxesSplitVisual />;
    case 'u-9-6':
      return <AccuracyTableVisual />;
    case 'u-9-7':
      return <OverfitCurvesVisual />;
    case 'u-9-8':
      return <FiveStageRoadmapVisual activeStage={0} />;
    default:
      return null;
  }
}
