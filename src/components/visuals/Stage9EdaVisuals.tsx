import { useEffect, useState } from 'react';
import { Volume2, Square, Sparkles } from 'lucide-react';
import { loadRealWav, playAudioSamples } from '../../lib/audioDsp';

interface LoadedAudio {
  samples: Float32Array;
  sampleRate: number;
}

interface MetaRow {
  slice_file_name: string;
  fsID: number;
  start: number;
  end: number;
  salience: number;
  fold: number;
  classID: number;
  className: string;
  audioUrl?: string;
}

const HEAD_ROWS: MetaRow[] = [
  { slice_file_name: '100032-3-0-0.wav', fsID: 100032, start: 0.0, end: 0.317551, salience: 1, fold: 5, classID: 3, className: 'dog_bark', audioUrl: '/audio/real/dog_bark.wav' },
  { slice_file_name: '100263-2-0-117.wav', fsID: 100263, start: 58.5, end: 62.5, salience: 1, fold: 5, classID: 2, className: 'children_playing', audioUrl: '/audio/real/laughing.wav' },
  { slice_file_name: '100263-2-0-121.wav', fsID: 100263, start: 60.5, end: 64.5, salience: 1, fold: 5, classID: 2, className: 'children_playing', audioUrl: '/audio/real/laughing.wav' },
  { slice_file_name: '100263-2-0-126.wav', fsID: 100263, start: 63.0, end: 67.0, salience: 1, fold: 5, classID: 2, className: 'children_playing', audioUrl: '/audio/real/laughing.wav' },
  { slice_file_name: '100263-2-0-137.wav', fsID: 100263, start: 68.5, end: 72.5, salience: 1, fold: 5, classID: 2, className: 'children_playing', audioUrl: '/audio/real/laughing.wav' },
];

const CLASS_STATS: { id: number; name: string; count: number; low?: boolean }[] = [
  { id: 0, name: 'air_conditioner', count: 1000 },
  { id: 2, name: 'children_playing', count: 1000 },
  { id: 3, name: 'dog_bark', count: 1000 },
  { id: 4, name: 'drilling', count: 1000 },
  { id: 5, name: 'engine_idling', count: 1000 },
  { id: 7, name: 'jackhammer', count: 1000 },
  { id: 9, name: 'street_music', count: 1000 },
  { id: 8, name: 'siren', count: 929 },
  { id: 1, name: 'car_horn', count: 429, low: true },
  { id: 6, name: 'gun_shot', count: 374, low: true },
];

const CLASS_NAMES_ORDERED = [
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

const FOLD_COUNTS = [
  { fold: 1, count: 873, gunShot: 35 },
  { fold: 2, count: 888, gunShot: 35 },
  { fold: 3, count: 925, gunShot: 36 },
  { fold: 4, count: 990, gunShot: 38 },
  { fold: 5, count: 936, gunShot: 40 },
  { fold: 6, count: 823, gunShot: 46 },
  { fold: 7, count: 838, gunShot: 51 },
  { fold: 8, count: 806, gunShot: 30 },
  { fold: 9, count: 816, gunShot: 31 },
  { fold: 10, count: 837, gunShot: 32 },
];

function Shell({ title, badge, children }: { title: string; badge: string; children: React.ReactNode }) {
  return (
    <div className="my-3 rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 shadow-sm dark:border-indigo-500/25 dark:bg-[#0d1025]/85">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{title}</span>
        </div>
        <span className="rounded-full border border-indigo-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-950/60 dark:text-indigo-300">
          {badge}
        </span>
      </div>
      {children}
    </div>
  );
}

// u-9-35 (9.6.1): 5 dòng đầu của UrbanSound8K.csv + bấm nghe clip minh họa
function MetadataHeadVisual() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [stopFn, setStopFn] = useState<(() => void) | null>(null);
  const [audioMap, setAudioMap] = useState<Record<string, LoadedAudio>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadRealWav('/audio/real/dog_bark.wav'), loadRealWav('/audio/real/laughing.wav')])
      .then(([dog, laugh]) => {
        if (!cancelled) {
          setAudioMap({
            '/audio/real/dog_bark.wav': dog,
            '/audio/real/laughing.wav': laugh,
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stopFn?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePlay = (idx: number, url?: string) => {
    stopFn?.();
    if (playingIdx === idx) {
      setPlayingIdx(null);
      setStopFn(null);
      return;
    }
    const loaded = url ? audioMap[url] : undefined;
    if (!loaded) return;
    setSelectedIdx(idx);
    setPlayingIdx(idx);
    const handle = playAudioSamples(loaded.samples, loaded.sampleRate, {
      onEnded: () => {
        setPlayingIdx(null);
        setStopFn(null);
      },
    });
    setStopFn(() => handle.stop);
  };

  const active = HEAD_ROWS[selectedIdx];

  return (
    <Shell title="5 dòng đầu thật từ Cell 05 (8.732 dòng)" badge="Output thật · CSV">
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full min-w-[460px] text-left text-[11px] font-mono">
          <thead className="bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2 py-1.5">#</th>
              <th className="px-2 py-1.5">slice_file_name</th>
              <th className="px-2 py-1.5">fsID</th>
              <th className="px-2 py-1.5">fold</th>
              <th className="px-2 py-1.5">class</th>
              <th className="px-2 py-1.5 text-right">Nghe mẫu</th>
            </tr>
          </thead>
          <tbody>
            {HEAD_ROWS.map((row, idx) => {
              const isSelected = selectedIdx === idx;
              const isPlaying = playingIdx === idx;
              return (
                <tr
                  key={row.slice_file_name}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer border-t border-slate-100 dark:border-zinc-800 ${
                    isSelected ? 'bg-indigo-50/80 dark:bg-indigo-950/40' : 'hover:bg-slate-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <td className="px-2 py-1.5 text-slate-500">{idx}</td>
                  <td className="px-2 py-1.5 font-semibold text-slate-800 dark:text-zinc-100">{row.slice_file_name}</td>
                  <td className="px-2 py-1.5 text-slate-600 dark:text-zinc-300">{row.fsID}</td>
                  <td className="px-2 py-1.5 text-slate-600 dark:text-zinc-300">{row.fold}</td>
                  <td className="px-2 py-1.5 text-indigo-700 dark:text-indigo-300">{row.className}</td>
                  <td className="px-2 py-1.5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay(idx, row.audioUrl);
                      }}
                      className="inline-flex items-center gap-1 rounded bg-indigo-600 px-2 py-0.5 text-[10px] font-sans font-semibold text-white hover:bg-indigo-500"
                    >
                      {isPlaying ? <Square className="h-2.5 w-2.5" /> : <Volume2 className="h-2.5 w-2.5" />}
                      {isPlaying ? 'Dừng' : 'Nghe'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-2 rounded-lg bg-white/80 px-2.5 py-2 text-xs text-slate-700 dark:bg-zinc-900/70 dark:text-zinc-300">
        Đường dẫn thật trên đĩa: <code className="font-mono text-indigo-600 dark:text-indigo-300">data/fold{active.fold}/{active.slice_file_name}</code> · Nhãn: <b>{active.className}</b> (<code>classID={active.classID}</code>)
      </div>
    </Shell>
  );
}

// u-9-36 (9.6.2): Phóng to 1 dòng CSV, bấm từng ô xem nghĩa
function RowZoomVisual() {
  const row = HEAD_ROWS[0];
  const cells: { col: string; val: string; desc: string }[] = [
    { col: 'slice_file_name', val: row.slice_file_name, desc: 'Tên file wav nằm trong thư mục fold tương ứng.' },
    { col: 'fsID', val: String(row.fsID), desc: 'Mã bản ghi gốc trên Freesound trước khi cắt.' },
    { col: 'start → end', val: `${row.start}s → ${row.end}s`, desc: 'Đoạn cắt dài 0,32 giây (ngắn hơn 4 giây chuẩn).' },
    { col: 'salience', val: String(row.salience), desc: '1 = tiếng nổi rõ ở tiền cảnh (2 = chìm ở nền).' },
    { col: 'fold', val: String(row.fold), desc: 'Ngăn số 5 trong 10 ngăn có sẵn của bộ dữ liệu.' },
    { col: 'classID', val: String(row.classID), desc: 'Nhãn dạng số (0–9) để đưa vào mạng nơ-ron.' },
    { col: 'class', val: row.className, desc: 'Tên nhãn bằng chữ để người đọc hiểu ngay.' },
  ];
  const [activeCol, setActiveCol] = useState(0);

  return (
    <Shell title="Bấm từng ô trong 1 dòng dữ liệu" badge="Tương tác · 8 cột">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {cells.map((c, idx) => (
          <button
            key={c.col}
            type="button"
            onClick={() => setActiveCol(idx)}
            className={`rounded-lg border p-2 text-left transition ${
              activeCol === idx
                ? 'border-indigo-500 bg-indigo-100/80 dark:border-indigo-400 dark:bg-indigo-950/60'
                : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            <div className="text-[10px] font-mono text-slate-500 dark:text-zinc-400">{c.col}</div>
            <div className="truncate text-xs font-mono font-bold text-slate-800 dark:text-zinc-100">{c.val}</div>
          </button>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs text-slate-700 dark:border-indigo-500/30 dark:bg-zinc-900 dark:text-zinc-200">
        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">{cells[activeCol].col}</span>: {cells[activeCol].desc}
      </div>
    </Shell>
  );
}

// u-9-37 (9.6.3): Ánh xạ classID (0..9) <-> class name
function ClassIdMappingVisual() {
  const [selectedId, setSelectedId] = useState(3);
  return (
    <Shell title="Ánh xạ 0–9 ↔ tên lớp (CLASS_NAMES)" badge="Output thật · Cell 05">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {CLASS_NAMES_ORDERED.map((name, idx) => (
          <button
            key={name}
            type="button"
            onClick={() => setSelectedId(idx)}
            className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left text-xs transition ${
              selectedId === idx
                ? 'border-indigo-500 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
            }`}
          >
            <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${selectedId === idx ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300'}`}>
              {idx}
            </span>
            <span className="truncate font-mono text-[11px]">{name}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 rounded-lg bg-white px-3 py-2 text-xs text-slate-700 dark:bg-zinc-900 dark:text-zinc-300">
        Mô hình trả về số <code className="font-mono font-bold text-indigo-600 dark:text-indigo-300">{selectedId}</code> → tra <code className="font-mono">CLASS_NAMES[{selectedId}]</code> ra chữ <b>{CLASS_NAMES_ORDERED[selectedId]}</b>.
      </div>
    </Shell>
  );
}

// u-9-38 (9.6.4): Một bản ghi gốc fsID 100263 cắt thành nhiều clip
function SameOriginFsIdVisual() {
  const slices = HEAD_ROWS.slice(1);
  const [active, setActive] = useState(0);
  return (
    <Shell title="Một bản ghi gốc (fsID = 100263) cắt thành nhiều clip" badge="Dữ liệu thật · Cell 05">
      <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
          <span>Băng gốc Freesound #100263 (children_playing)</span>
          <span className="font-mono">58.5s → 72.5s</span>
        </div>
        <div className="relative h-7 w-full rounded bg-slate-100 dark:bg-zinc-800">
          {slices.map((s, i) => {
            const leftPct = ((s.start - 58.0) / 15.0) * 100;
            const widthPct = ((s.end - s.start) / 15.0) * 100;
            return (
              <button
                key={s.slice_file_name}
                type="button"
                onClick={() => setActive(i)}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                className={`absolute top-1 bottom-1 rounded text-[10px] font-mono font-bold transition ${
                  active === i
                    ? 'z-10 bg-indigo-600 text-white ring-2 ring-indigo-300'
                    : 'bg-indigo-300/75 text-indigo-950 hover:bg-indigo-400/80 dark:bg-indigo-500/45 dark:text-indigo-100'
                }`}
              >
                #{i + 1}
              </button>
            );
          })}
        </div>
        <div className="mt-2 text-xs text-slate-700 dark:text-zinc-300">
          Clip đang chọn: <code className="font-mono font-semibold text-indigo-600 dark:text-indigo-300">{slices[active].slice_file_name}</code> ({slices[active].start}s–{slices[active].end}s) — cùng micro, cùng tiếng nền với các clip còn lại!
        </div>
      </div>
    </Shell>
  );
}

// u-9-39 (9.6.5): 10 ngăn có sẵn (fold 1..10)
function FoldCabinetsVisual() {
  const [selectedFold, setSelectedFold] = useState(5);
  return (
    <Shell title="10 ngăn cố định (fold 1–10) giữ các clip cùng gốc chung một ngăn" badge="Cấu trúc UrbanSound8K">
      <div className="grid grid-cols-5 gap-1.5">
        {FOLD_COUNTS.map((f) => {
          const isSel = f.fold === selectedFold;
          return (
            <button
              key={f.fold}
              type="button"
              onClick={() => setSelectedFold(f.fold)}
              className={`rounded-lg border p-2 text-center transition ${
                isSel
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
              }`}
            >
              <div className="text-[10px] opacity-80">Fold {f.fold}</div>
              <div className="font-mono text-xs font-bold">{f.count}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-2 rounded-lg bg-white px-3 py-2 text-xs text-slate-700 dark:bg-zinc-900 dark:text-zinc-300">
        <b>Fold {selectedFold}</b>: chứa <b>{FOLD_COUNTS[selectedFold - 1].count}</b> clip. Mọi đoạn cắt từ cùng một bản ghi gốc (<code>fsID</code>) đều bị khóa vào chung 1 fold để không rò sang fold khác.
      </div>
    </Shell>
  );
}

// u-9-40 (9.7.1): Số lượng theo 10 lớp (tô nổi car_horn & gun_shot)
function ClassDistributionVisual() {
  return (
    <Shell title="Số bản ghi theo từng lớp (tổng 8.732)" badge="Biểu đồ Cell 06">
      <div className="space-y-1.5">
        {CLASS_STATS.map((c) => {
          const pct = (c.count / 1000) * 100;
          return (
            <div key={c.name} className="flex items-center gap-2 text-xs">
              <div className="w-28 shrink-0 truncate font-mono text-[11px] text-slate-700 dark:text-zinc-300">{c.name}</div>
              <div className="h-4 flex-1 overflow-hidden rounded bg-slate-200/80 dark:bg-zinc-800">
                <div
                  style={{ width: `${pct}%` }}
                  className={`h-full rounded ${c.low ? 'bg-amber-500 dark:bg-amber-400' : 'bg-indigo-600 dark:bg-indigo-500'}`}
                />
              </div>
              <div className={`w-10 text-right font-mono text-[11px] font-bold ${c.low ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-zinc-300'}`}>
                {c.count}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 text-[11px] text-amber-700 dark:text-amber-300">
        Màu cam: 2 lớp ít mẫu hẳn (<code>car_horn</code> 429, <code>gun_shot</code> 374) — ít hơn hơn một nửa so với 7 lớp đầu.
      </div>
    </Shell>
  );
}

// u-9-41 (9.7.2): Phân bố theo 10 fold + số lượng gun_shot trong mỗi fold
function FoldDistributionVisual() {
  return (
    <Shell title="Số clip theo fold & độ lệch của lớp ít (gun_shot)" badge="Biểu đồ Cell 06">
      <div className="grid grid-cols-10 items-end gap-1 rounded-lg border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        {FOLD_COUNTS.map((f) => (
          <div key={f.fold} className="flex flex-col items-center gap-1">
            <span className="font-mono text-[9px] text-slate-500 dark:text-zinc-400">{f.count}</span>
            <div className="flex h-20 w-full items-end rounded bg-slate-100 dark:bg-zinc-800">
              <div
                style={{ height: `${(f.count / 1000) * 100}%` }}
                className="w-full rounded bg-teal-600 dark:bg-teal-500"
              />
            </div>
            <span className="font-mono text-[10px] font-bold text-slate-700 dark:text-zinc-200">F{f.fold}</span>
            <span className="font-mono text-[9px] text-amber-600 dark:text-amber-400">{f.gunShot}</span>
          </div>
        ))}
      </div>
      <div className="mt-1.5 text-[11px] text-slate-600 dark:text-zinc-400">
        Hàng dưới màu cam là số clip <code>gun_shot</code> trong từng fold (dao động từ 30 đến 51 clip).
      </div>
    </Shell>
  );
}

// u-9-42 (9.7.3): Nghe tận tai clip thật (nổi rõ vs chìm/ồn nền)
function ListenCompareVisual() {
  const [playing, setPlaying] = useState<'fg' | 'bg' | null>(null);
  const [stopFn, setStopFn] = useState<(() => void) | null>(null);
  const [clips, setClips] = useState<{ fg?: LoadedAudio; bg?: LoadedAudio }>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadRealWav('/audio/real/car_horn.wav'), loadRealWav('/audio/real/engine_idling.wav')])
      .then(([fg, bg]) => {
        if (!cancelled) setClips({ fg, bg });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stopFn?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (key: 'fg' | 'bg') => {
    stopFn?.();
    if (playing === key) {
      setPlaying(null);
      setStopFn(null);
      return;
    }
    const audio = clips[key];
    if (!audio) return;
    setPlaying(key);
    const handle = playAudioSamples(audio.samples, audio.sampleRate, {
      onEnded: () => {
        setPlaying(null);
        setStopFn(null);
      },
    });
    setStopFn(() => handle.stop);
  };

  return (
    <Shell title="Nghe đối chiếu tiếng nổi rõ (salience=1) vs tiếng nền" badge="Âm thanh thật · CC0">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-xs font-bold text-slate-800 dark:text-zinc-100">Tiếng nổi ở tiền cảnh</div>
          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">Còi xe (car_horn) — nghe tách bạch</div>
          <button
            type="button"
            onClick={() => toggle('fg')}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            {playing === 'fg' ? <Square className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            {playing === 'fg' ? 'Dừng' : 'Nghe tiền cảnh'}
          </button>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-xs font-bold text-slate-800 dark:text-zinc-100">Tiếng rền lẫn nền</div>
          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">Động cơ nổ máy (engine_idling) — dễ lẫn điều hòa</div>
          <button
            type="button"
            onClick={() => toggle('bg')}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-600 dark:bg-zinc-700"
          >
            {playing === 'bg' ? <Square className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            {playing === 'bg' ? 'Dừng' : 'Nghe tiếng nền'}
          </button>
        </div>
      </div>
    </Shell>
  );
}

// u-9-43 (9.7.4): Độ dài & sample rate không đồng nhất
function FileHeterogeneityVisual() {
  const durations = [
    { label: '< 1 giây', sample: '0.32s (100032-3-0-0.wav)', pct: 18 },
    { label: '1 – 3.9 giây', sample: '2.4s (clip ngắn)', pct: 24 },
    { label: 'Đủ 4.0 giây', sample: '4.0s (100263-2-0-117.wav)', pct: 58 },
  ];
  return (
    <Shell title="Độ dài & định dạng gốc của các file không giống nhau" badge="Lý do phải tiền xử lý">
      <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        {durations.map((d) => (
          <div key={d.label} className="text-xs">
            <div className="mb-0.5 flex justify-between text-[11px]">
              <span className="font-semibold text-slate-700 dark:text-zinc-200">{d.label}</span>
              <span className="font-mono text-slate-500 dark:text-zinc-400">{d.sample}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded bg-slate-100 dark:bg-zinc-800">
              <div style={{ width: `${d.pct}%` }} className="h-full rounded bg-indigo-500" />
            </div>
          </div>
        ))}
        <div className="border-t border-slate-100 pt-2 text-[11px] text-slate-600 dark:border-zinc-800 dark:text-zinc-400">
          Ngoài độ dài, các file còn khác <b>sample rate</b> (16 kHz, 44,1 kHz, 48 kHz…) và <b>số kênh</b> (1 kênh mono hoặc 2 kênh stereo).
        </div>
      </div>
    </Shell>
  );
}

export function Stage9EdaVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-35':
      return <MetadataHeadVisual />;
    case 'u-9-36':
      return <RowZoomVisual />;
    case 'u-9-37':
      return <ClassIdMappingVisual />;
    case 'u-9-38':
      return <SameOriginFsIdVisual />;
    case 'u-9-39':
      return <FoldCabinetsVisual />;
    case 'u-9-40':
      return <ClassDistributionVisual />;
    case 'u-9-41':
      return <FoldDistributionVisual />;
    case 'u-9-42':
      return <ListenCompareVisual />;
    case 'u-9-43':
      return <FileHeterogeneityVisual />;
    default:
      return null;
  }
}
