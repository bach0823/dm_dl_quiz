import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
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

/* 9.26.1 Ít mẫu chưa chắc tệ (u-9-151) */
function SupportVsRecallVisual() {
  const rows = [
    { cls: 'gun_shot', support: 32, recall: 100.0, f1: 92.75 },
    { cls: 'car_horn', support: 33, recall: 69.7, f1: 82.14 },
    { cls: 'air_conditioner', support: 100, recall: 56.0, f1: 64.0 },
  ];

  return (
    <VisualShell title="Support ít chưa chắc điểm thấp (Fold 10)" badge="Cell 39">
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2.5 py-1.5">Lớp</th>
              <th className="px-2.5 py-1.5">Clip</th>
              <th className="px-2.5 py-1.5">Recall</th>
              <th className="px-2.5 py-1.5">F1</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {rows.map((r) => (
              <tr key={r.cls}>
                <td className="px-2.5 py-1.5 font-semibold">{r.cls}</td>
                <td className="px-2.5 py-1.5">{r.support}</td>
                <td className="px-2.5 py-1.5">{r.recall.toFixed(1)}%</td>
                <td className="px-2.5 py-1.5 font-bold text-indigo-700 dark:text-indigo-300">{r.f1.toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* 9.26.2 Ma trận nhầm lẫn (u-9-152) */
function ConfusionMatrixVisual() {
  const [norm, setNorm] = useState(true);

  return (
    <VisualShell title="Ma trận nhầm lẫn (Minh họa 2 lớp)" badge={norm ? 'Chuẩn hóa theo hàng' : 'Số đếm'}>
      <button
        type="button"
        onClick={() => setNorm((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {norm ? 'Xem số đếm gốc' : 'Chuẩn hóa theo hàng'}
      </button>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-center font-mono text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2 py-1.5 text-left">Thật \ Đoán</th>
              <th className="px-2 py-1.5">dog_bark</th>
              <th className="px-2 py-1.5">car_horn</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <tr>
              <td className="px-2 py-1.5 text-left font-semibold">dog_bark</td>
              <td className="bg-emerald-100 px-2 py-1.5 font-bold text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">
                {norm ? '0.80' : '8'}
              </td>
              <td className="px-2 py-1.5">{norm ? '0.20' : '2'}</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 text-left font-semibold">car_horn</td>
              <td className="px-2 py-1.5">{norm ? '0.30' : '3'}</td>
              <td className="bg-emerald-100 px-2 py-1.5 font-bold text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">
                {norm ? '0.70' : '7'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* 9.26.3 Ba cặp hay nhầm (u-9-153) */
function ConfusedPairsAudioVisual() {
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const toggle = async (url: string) => {
    handleRef.current?.stop();
    if (playingUrl === url) {
      setPlayingUrl(null);
      return;
    }
    const { samples, sampleRate } = await loadRealWav(url);
    setPlayingUrl(url);
    handleRef.current = playAudioSamples(samples, sampleRate, { onEnded: () => setPlayingUrl(null) });
  };

  const pairs = [
    {
      label: '1. air_conditioner → engine_idling (21 mẫu)',
      urlA: '/audio/real/appliance_hum.wav',
      nameA: 'Máy lạnh',
      urlB: '/audio/real/engine_idling.wav',
      nameB: 'Động cơ',
    },
    {
      label: '2. siren → children_playing (19 mẫu)',
      urlA: '/audio/real/siren.wav',
      nameA: 'Còi hụ',
      urlB: '/audio/real/laughing.wav',
      nameB: 'Tiếng cười/đùa',
    },
  ];

  return (
    <VisualShell title="Top cặp nhầm thật (Cell 44) — Nghe đối chiếu" badge="Audio CC0">
      <div className="space-y-2">
        {pairs.map((p) => (
          <div key={p.label} className="rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{p.label}</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                { url: p.urlA, name: p.nameA },
                { url: p.urlB, name: p.nameB },
              ].map((btn) => (
                <button
                  key={btn.url}
                  type="button"
                  onClick={() => toggle(btn.url)}
                  className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-950/50 dark:text-indigo-300"
                >
                  {playingUrl === btn.url ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  Nghe {btn.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.26.4 Nghe lại rồi mới sửa (u-9-154) */
function WrongSamplesVisual() {
  const samples = [
    { trueLbl: 'car_horn', predLbl: 'gun_shot', note: 'Clip < 0.5s ở đầu, phần sau đệm 0 đồng nhất → giống xung súng.' },
    { trueLbl: 'children_playing', predLbl: 'dog_bark', note: 'Chồng lấn năng lượng ở dải tần trung.' },
    { trueLbl: 'engine_idling', predLbl: 'children_playing', note: 'Có nhiễu nền dải trung–cao lẫn vào âm nền thấp.' },
  ];

  return (
    <VisualShell title="3 mẫu đoán sai đầu tiên (Cell 43 & 45)" badge="Fold 10">
      <div className="space-y-1.5 text-xs">
        {samples.map((s, idx) => (
          <div key={idx} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-mono font-bold text-rose-700 dark:text-rose-300">
              Thật: {s.trueLbl} → Đoán: {s.predLbl}
            </div>
            <div className="mt-0.5 text-[11px] text-zinc-600 dark:text-zinc-400">{s.note}</div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.27.1 Đi đúng dây chuyền cũ (u-9-155) */
function InferencePipelineVisual() {
  const steps = ['1. 22.050 Hz', '2. Mono', '3. 4 giây (88.200)', '4. Log-Mel', '5. Z-score', '6. eval()'];

  return (
    <VisualShell title="Dây chuyền predict_audio_file" badge="Cell 47">
      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
        {steps.map((s) => (
          <span
            key={s}
            className="rounded-lg border border-indigo-200 bg-white px-2 py-1 font-semibold text-indigo-800 dark:border-indigo-500/30 dark:bg-zinc-900 dark:text-indigo-200"
          >
            {s}
          </span>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.27.2 Ba đáp án đầu (u-9-156) */
function Top3PredictVisual() {
  const [playing, setPlaying] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const toggle = async () => {
    handleRef.current?.stop();
    if (playing) {
      setPlaying(false);
      return;
    }
    const { samples, sampleRate } = await loadRealWav('/audio/real/car_horn.wav');
    setPlaying(true);
    handleRef.current = playAudioSamples(samples, sampleRate, { onEnded: () => setPlaying(false) });
  };

  const top3 = [
    { cls: 'car_horn', pct: 51.24, color: 'bg-emerald-500' },
    { cls: 'drilling', pct: 19.79, color: 'bg-amber-500' },
    { cls: 'dog_bark', pct: 14.64, color: 'bg-indigo-400' },
  ];

  return (
    <VisualShell title="Top-3 thật: 100648-1-0-0.wav (Cell 48)" badge="Nhãn thật: car_horn">
      <button
        type="button"
        onClick={toggle}
        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        {playing ? 'Dừng' : 'Nghe car_horn.wav'}
      </button>
      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {top3.map((t, i) => (
          <div key={t.cls}>
            <div className="flex justify-between font-mono">
              <span className="font-semibold">Top {i + 1}: {t.cls}</span>
              <span>{t.pct.toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className={`h-2 rounded-full ${t.color}`} style={{ width: `${t.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.27.3 File dài hơn 4 giây (u-9-157) */
function SlidingWindowVisual() {
  const [agg, setAgg] = useState<'mean' | 'max'>('max');
  const windows = [
    { name: '0–4s', siren: 5 },
    { name: '4–8s', siren: 85 },
    { name: '8–10s (+pad)', siren: 10 },
  ];
  const score = agg === 'mean' ? (5 + 85 + 10) / 3 : 85;

  return (
    <VisualShell title="Gộp nhiều cửa sổ (File 10 giây)" badge={`siren: ${score.toFixed(1)}%`}>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setAgg('mean')}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            agg === 'mean' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Trung bình (Mean)
        </button>
        <button
          type="button"
          onClick={() => setAgg('max')}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            agg === 'max' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          Cực đại (Max)
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        {windows.map((w) => (
          <div key={w.name} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="text-[10px] text-zinc-500">{w.name}</div>
            <div className="font-bold">siren: {w.siren}%</div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.27.4 Tiếng lạ (u-9-158) */
function ConfidenceThresholdVisual() {
  const [thresh, setThresh] = useState(60);
  const probHorn = 51.24;
  const accepted = probHorn >= thresh;

  return (
    <VisualShell title="Ngưỡng tin cậy cho clip car_horn (51.24%)" badge={`Ngưỡng = ${thresh}%`}>
      <input
        type="range"
        min={40}
        max={80}
        step={5}
        value={thresh}
        onChange={(e) => setThresh(Number(e.target.value))}
        className="w-full accent-indigo-600"
      />
      <div
        className={`rounded-xl border p-2.5 text-xs font-semibold ${
          accepted
            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200'
            : 'border-amber-300 bg-amber-50/70 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-200'
        }`}
      >
        {accepted ? `Chấp nhận: car_horn (${probHorn}%)` : `Từ chối → 'unknown' (vì ${probHorn}% < ${thresh}%)`}
      </div>
    </VisualShell>
  );
}

/* 9.28.1 Đã đi qua những gì (u-9-159) */
function JourneySummaryVisual() {
  const steps = ['Sóng âm', 'Log-Mel (1×128×173)', '4× ConvBlock', 'GlobalAvgPool', '75.75% Test'];

  return (
    <VisualShell title="Tổng kết hành trình UrbanSound8K" badge="Cell 49">
      <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
        {steps.map((s) => (
          <span
            key={s}
            className="rounded-lg border border-emerald-300 bg-emerald-50/70 px-2 py-1 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200"
          >
            {s}
          </span>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.28.2 Điều chưa chắc (u-9-160) */
function LimitationsVisual() {
  const limits = [
    'Chỉ thi 1 ngăn (fold 10), 1 seed duy nhất',
    'Chỉ tuning 3 mức lr (20 epoch)',
    'best_lr chọn trên tập có aug rồi dùng cho bản 1x',
    'Augment offline chỉ tạo 1 bản cố định/clip',
    'Z-score từng mẫu làm mất độ to tuyệt đối',
  ];

  return (
    <VisualShell title="5 hạn chế thực nghiệm (Cell 49)" badge="Báo cáo trung thực">
      <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
        {limits.map((l) => (
          <li key={l} className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-900">
            • {l}
          </li>
        ))}
      </ul>
    </VisualShell>
  );
}

/* 9.28.3 Nếu làm tiếp (u-9-161) */
function NextStepsVisual() {
  const nexts = [
    { q: 'Điểm ổn định không?', do: 'Chạy đủ 10-fold CV + nhiều seed' },
    { q: 'Ít dữ liệu quá?', do: 'Transfer learning (PANNs, YAMNet, AST)' },
    { q: 'Cần nhớ trình tự?', do: 'Thử CRNN hoặc Transformer' },
    { q: 'Muốn augment đa dạng?', do: 'Mixup + augment online mỗi epoch' },
  ];

  return (
    <VisualShell title="4 hướng phát triển tiếp theo" badge="Cell 49">
      <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
        {nexts.map((n) => (
          <div key={n.q} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-bold text-indigo-700 dark:text-indigo-300">{n.q}</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">→ {n.do}</div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

export function Stage9SummaryVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-151':
      return <SupportVsRecallVisual />;
    case 'u-9-152':
      return <ConfusionMatrixVisual />;
    case 'u-9-153':
      return <ConfusedPairsAudioVisual />;
    case 'u-9-154':
      return <WrongSamplesVisual />;
    case 'u-9-155':
      return <InferencePipelineVisual />;
    case 'u-9-156':
      return <Top3PredictVisual />;
    case 'u-9-157':
      return <SlidingWindowVisual />;
    case 'u-9-158':
      return <ConfidenceThresholdVisual />;
    case 'u-9-159':
      return <JourneySummaryVisual />;
    case 'u-9-160':
      return <LimitationsVisual />;
    case 'u-9-161':
      return <NextStepsVisual />;
    default:
      return null;
  }
}
