import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, Square, XCircle } from 'lucide-react';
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

/* -------------------------------------------------------------------------- */
/* 9.8.1 File không mở được (u-9-44)                                           */
/* -------------------------------------------------------------------------- */
const REAL_PIPELINE_CLIPS = [
  { id: 1, name: 'dog_bark.wav', url: '/audio/real/dog_bark.wav', label: 'Chó sủa (fold 5)', ok: true },
  { id: 2, name: 'car_horn.wav', url: '/audio/real/car_horn.wav', label: 'Còi xe (fold 1)', ok: true },
  { id: 3, name: 'corrupt_3000.wav', url: '', label: 'File hỏng header', ok: false },
  { id: 4, name: 'siren.wav', url: '/audio/real/siren.wav', label: 'Còi hụ (fold 2)', ok: true },
];

function FailFastVisual() {
  const [mode, setMode] = useState<'fail_fast' | 'skip'>('fail_fast');
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [errorClip, setErrorClip] = useState<string | null>(null);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => {
    return () => {
      handleRef.current?.stop();
    };
  }, []);

  const handlePlayClip = async (clip: (typeof REAL_PIPELINE_CLIPS)[number]) => {
    handleRef.current?.stop();
    if (playingId === clip.id) {
      setPlayingId(null);
      return;
    }
    setErrorClip(null);
    if (!clip.ok) {
      setErrorClip(clip.name);
      return;
    }
    try {
      const { samples, sampleRate } = await loadRealWav(clip.url);
      setPlayingId(clip.id);
      handleRef.current = playAudioSamples(samples, sampleRate, { onEnded: () => setPlayingId(null) });
    } catch {
      setErrorClip(clip.name);
    }
  };

  const loadedCount = mode === 'fail_fast' ? 2 : 3;

  return (
    <VisualShell title="Mô phỏng đọc file âm thanh" badge="Cell 07 · Fail-fast">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setMode('fail_fast')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
            mode === 'fail_fast'
              ? 'bg-rose-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Dừng ngay (Fail-fast)
        </button>
        <button
          type="button"
          onClick={() => setMode('skip')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
            mode === 'skip'
              ? 'bg-amber-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Bỏ qua ngầm (try/except)
        </button>
      </div>

      <div className="space-y-1.5">
        {REAL_PIPELINE_CLIPS.map((clip) => {
          const blocked = mode === 'fail_fast' && clip.id === 4;
          const isErr = !clip.ok;
          return (
            <div
              key={clip.id}
              className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-xs ${
                isErr
                  ? 'border-rose-300 bg-rose-50 dark:border-rose-500/40 dark:bg-rose-950/30'
                  : blocked
                  ? 'border-zinc-200 bg-zinc-100/80 opacity-60 dark:border-zinc-800 dark:bg-zinc-900/50'
                  : 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                  {isErr ? (
                    <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  <span className="truncate">{clip.name}</span>
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {blocked ? 'Chưa chạy tới (đã dừng ở file #3)' : clip.label}
                </p>
              </div>
              <button
                type="button"
                disabled={blocked}
                onClick={() => handlePlayClip(clip)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[11px] font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-500/40 dark:bg-indigo-950/50 dark:text-indigo-300"
              >
                {playingId === clip.id ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {playingId === clip.id ? 'Dừng' : clip.ok ? 'Nghe' : 'Thử đọc'}
              </button>
            </div>
          );
        })}
      </div>

      {errorClip && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-2.5 py-2 text-[11px] text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200">
          <code>librosa.load('{errorClip}')</code> → <strong>SoundfileError</strong>: dừng ngay để bạn sửa đường dẫn/file.
        </div>
      )}

      <p className="text-xs text-zinc-700 dark:text-zinc-300">
        {mode === 'fail_fast' ? (
          <>
            <strong>Fail-fast:</strong> Dừng ngay ở clip #3, báo rõ tên file hỏng. Không train thiếu dữ liệu ngầm.
          </>
        ) : (
          <>
            <strong>Bỏ qua ngầm:</strong> Đọc được {loadedCount}/4 clip, mất 1 clip mà không có cảnh báo rõ ràng.
          </>
        )}
      </p>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.8.2 Ô trống (u-9-45)                                                     */
/* -------------------------------------------------------------------------- */
const MISSING_ROWS = [
  { name: 'An', age: '25', job: 'giáo viên', salary: '7' },
  { name: 'Bình', age: '', job: 'thợ điện', salary: '6' },
  { name: 'Chi', age: '31', job: 'N/A', salary: '5' },
  { name: 'Dũng', age: '40', job: 'thợ điện', salary: '-1' },
];

function MissingCountVisual() {
  const [detectHidden, setDetectHidden] = useState(false);

  const isMissing = (val: string) => {
    if (val === '') return true;
    return detectHidden && (val === 'N/A' || val === '-1');
  };

  const ageMissing = MISSING_ROWS.filter((r) => isMissing(r.age)).length;
  const jobMissing = MISSING_ROWS.filter((r) => isMissing(r.job)).length;
  const salaryMissing = MISSING_ROWS.filter((r) => isMissing(r.salary)).length;

  return (
    <VisualShell title="Đếm ô trống & mã ẩn" badge="df.isna().sum()">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setDetectHidden(false)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            !detectHidden
              ? 'bg-indigo-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Chỉ đếm ô rỗng
        </button>
        <button
          type="button"
          onClick={() => setDetectHidden(true)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            detectHidden
              ? 'bg-indigo-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Bắt cả mã ẩn (N/A, -1)
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2.5 py-1.5">Người</th>
              <th className="px-2.5 py-1.5">Tuổi</th>
              <th className="px-2.5 py-1.5">Nghề</th>
              <th className="px-2.5 py-1.5">Lương</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MISSING_ROWS.map((r) => (
              <tr key={r.name}>
                <td className="px-2.5 py-1.5 font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</td>
                {[r.age, r.job, r.salary].map((val, idx) => {
                  const miss = isMissing(val);
                  return (
                    <td
                      key={idx}
                      className={`px-2.5 py-1.5 font-mono ${
                        miss
                          ? 'bg-rose-100 font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          : 'text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {val === '' ? 'NaN' : val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Tuổi thiếu</div>
          <div className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">{ageMissing}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Nghề thiếu</div>
          <div className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">{jobMissing}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Lương thiếu</div>
          <div className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">{salaryMissing}</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.8.3 Vì sao thiếu (u-9-46)                                                */
/* -------------------------------------------------------------------------- */
const WHY_CASES = [
  {
    id: 'mcar',
    label: 'Quên nhập (tình cờ)',
    type: 'MCAR — Ngẫu nhiên hoàn toàn',
    effect: 'Xóa dòng hoặc điền trung vị đều ít làm lệch bộ dữ liệu.',
  },
  {
    id: 'mar',
    label: 'Người mới chưa có kinh nghiệm',
    type: 'MAR — Phụ thuộc cột khác',
    effect: 'Cần nhìn thêm cột tuổi/chức vụ để điền đúng nhóm.',
  },
  {
    id: 'mnar',
    label: 'Thu nhập cao ngại khai lương',
    type: 'MNAR — Thiếu có quy luật riêng',
    effect: 'Nếu điền trung bình chung sẽ kéo lương người giàu xuống thấp giả tạo.',
  },
];

function WhyMissingVisual() {
  const [selected, setSelected] = useState(0);
  const item = WHY_CASES[selected];

  return (
    <VisualShell title="Phân loại lý do thiếu" badge="MCAR / MAR / MNAR">
      <div className="flex flex-wrap gap-1.5">
        {WHY_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              selected === idx
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-indigo-200 bg-white p-2.5 text-xs dark:border-indigo-500/30 dark:bg-zinc-900">
        <div className="font-bold text-indigo-700 dark:text-indigo-300">{item.type}</div>
        <p className="mt-1 text-zinc-700 dark:text-zinc-300">{item.effect}</p>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.8.4 Ba ngả đường (u-9-47)                                                */
/* -------------------------------------------------------------------------- */
function ThreePathsVisual() {
  const [amount, setAmount] = useState<'few' | 'many'>('few');
  const [meaningful, setMeaningful] = useState(false);

  const recommendation = meaningful
    ? { path: 'Giữ nguyên / Đánh dấu', desc: 'Việc bỏ trống mang tín hiệu riêng — thêm cột đánh dấu hoặc dùng mô hình chịu NaN.' }
    : amount === 'few'
    ? { path: 'Xóa dòng hoặc cột', desc: 'Thiếu ít và tình cờ: xóa gọn mà không mất nhiều thông tin.' }
    : { path: 'Điền giá trị ước lượng', desc: 'Thiếu nhiều ở cột quan trọng: điền mean, median, mode hoặc KNN.' };

  return (
    <VisualShell title="Sơ đồ chọn hướng xử lý" badge="3 ngả đường">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setAmount('few')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            amount === 'few'
              ? 'bg-indigo-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Thiếu ít (&lt;5%)
        </button>
        <button
          type="button"
          onClick={() => setAmount('many')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            amount === 'many'
              ? 'bg-indigo-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Thiếu nhiều
        </button>
        <button
          type="button"
          onClick={() => setMeaningful((v) => !v)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            meaningful
              ? 'bg-amber-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {meaningful ? 'Có ý nghĩa riêng ✓' : 'Thiếu ngẫu nhiên'}
        </button>
      </div>
      <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-2.5 text-xs dark:border-emerald-500/40 dark:bg-emerald-950/30">
        <div className="font-bold text-emerald-800 dark:text-emerald-300">Gợi ý: {recommendation.path}</div>
        <p className="mt-1 text-emerald-900/80 dark:text-emerald-200/90">{recommendation.desc}</p>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.8.5 Xóa dòng (u-9-48)                                                    */
/* -------------------------------------------------------------------------- */
const DROPNA_ROWS = [
  { name: 'An', age: '25', job: 'giáo viên', salary: '7' },
  { name: 'Bình', age: null, job: 'thợ điện', salary: '6' },
  { name: 'Chi', age: '31', job: null, salary: '5' },
  { name: 'Dũng', age: '40', job: 'thợ điện', salary: null },
];

function DropnaVisual() {
  const [mode, setMode] = useState<'all' | 'salary'>('all');

  const isDropped = (r: (typeof DROPNA_ROWS)[number]) =>
    mode === 'all' ? !r.age || !r.job || !r.salary : !r.salary;

  const kept = DROPNA_ROWS.filter((r) => !isDropped(r)).length;

  return (
    <VisualShell title="So sánh dropna()" badge={`Còn ${kept}/4 dòng`}>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setMode('all')}
          className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
            mode === 'all'
              ? 'bg-rose-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          df.dropna()
        </button>
        <button
          type="button"
          onClick={() => setMode('salary')}
          className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
            mode === 'salary'
              ? 'bg-emerald-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          dropna(subset=['luong'])
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2.5 py-1.5">Người</th>
              <th className="px-2.5 py-1.5">Tuổi</th>
              <th className="px-2.5 py-1.5">Nghề</th>
              <th className="px-2.5 py-1.5">Lương</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {DROPNA_ROWS.map((r) => {
              const dropped = isDropped(r);
              return (
                <tr
                  key={r.name}
                  className={dropped ? 'bg-rose-50/90 line-through opacity-60 dark:bg-rose-950/40' : ''}
                >
                  <td className="px-2.5 py-1.5 font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</td>
                  <td className="px-2.5 py-1.5 font-mono text-zinc-700 dark:text-zinc-300">{r.age ?? 'NaN'}</td>
                  <td className="px-2.5 py-1.5 text-zinc-700 dark:text-zinc-300">{r.job ?? 'NaN'}</td>
                  <td className="px-2.5 py-1.5 font-mono text-zinc-700 dark:text-zinc-300">{r.salary ?? 'NaN'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.8.6 Xóa cột (u-9-49)                                                     */
/* -------------------------------------------------------------------------- */
function DropColumnVisual() {
  const [strategy, setStrategy] = useState<'drop_rows' | 'drop_col'>('drop_col');

  return (
    <VisualShell title="1000 dòng · Cột so_fax trống 95%" badge="drop(columns=...)">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setStrategy('drop_rows')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            strategy === 'drop_rows'
              ? 'bg-rose-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Xóa dòng thiếu
        </button>
        <button
          type="button"
          onClick={() => setStrategy('drop_col')}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            strategy === 'drop_col'
              ? 'bg-emerald-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Xóa cột so_fax
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Số dòng giữ lại</div>
          <div className={`font-mono text-base font-bold ${strategy === 'drop_rows' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {strategy === 'drop_rows' ? '50 / 1000' : '1000 / 1000'}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Cột so_fax</div>
          <div className="font-mono text-sm font-bold text-zinc-800 dark:text-zinc-200">
            {strategy === 'drop_rows' ? 'Giữ (mất 95% mẫu)' : 'Đã bỏ (an toàn)'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.1 Điền giá trị có nghĩa (u-9-50)                                       */
/* -------------------------------------------------------------------------- */
function MeaningfulFillVisual() {
  const [filled, setFilled] = useState(true);

  return (
    <VisualShell title="Điền giá trị có nghĩa vs vô lý" badge="fillna()">
      <button
        type="button"
        onClick={() => setFilled((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {filled ? 'Xem trước khi điền' : 'Điền giá trị 0'}
      </button>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 text-xs dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-semibold text-emerald-800 dark:text-emerald-300">Cột tiền mua (hợp lý)</div>
          <div className="mt-1 font-mono text-sm font-bold text-emerald-900 dark:text-emerald-200">
            {filled ? 'NaN → 0 VNĐ' : 'NaN (không mua gì)'}
          </div>
        </div>
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-2.5 text-xs dark:border-rose-500/40 dark:bg-rose-950/30">
          <div className="flex items-center gap-1 font-semibold text-rose-800 dark:text-rose-300">
            <AlertTriangle className="h-3.5 w-3.5" /> Cột tuổi (vô lý)
          </div>
          <div className="mt-1 font-mono text-sm font-bold text-rose-900 dark:text-rose-200">
            {filled ? 'NaN → 0 tuổi (trẻ sơ sinh!)' : 'NaN (chưa khai tuổi)'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.2 Điền trung bình (u-9-51)                                             */
/* -------------------------------------------------------------------------- */
function MeanFillVisual() {
  const [fillDung, setFillDung] = useState(true);
  const bars = [
    { name: 'An', val: 7, isFilled: false },
    { name: 'Bình', val: 6, isFilled: false },
    { name: 'Chi', val: 5, isFilled: false },
    { name: 'Dũng', val: fillDung ? 6 : 0, isFilled: true },
  ];

  return (
    <VisualShell title="Điền trung bình (Mean = 6)" badge="(7 + 6 + 5) / 3 = 6">
      <button
        type="button"
        onClick={() => setFillDung((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {fillDung ? 'Ẩn giá trị điền' : 'Điền mean = 6 cho Dũng'}
      </button>

      <div className="relative flex h-28 items-end gap-3 rounded-xl border border-zinc-200 bg-white px-4 pb-2 pt-4 dark:border-zinc-700 dark:bg-zinc-900">
        <div
          className="pointer-events-none absolute left-2 right-2 border-t-2 border-dashed border-amber-500"
          style={{ bottom: `${(6 / 8) * 80 + 24}px` }}
        >
          <span className="rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-800 dark:bg-amber-900/70 dark:text-amber-200">
            mean = 6
          </span>
        </div>
        {bars.map((b) => (
          <div key={b.name} className="flex flex-1 flex-col items-center gap-1">
            <div
              className={`w-full max-w-[38px] rounded-t-md transition-all ${
                b.isFilled
                  ? fillDung
                    ? 'bg-emerald-500'
                    : 'border-2 border-dashed border-rose-400 bg-transparent'
                  : 'bg-indigo-500'
              }`}
              style={{ height: `${b.val > 0 ? (b.val / 8) * 80 : 22}px` }}
            />
            <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
              {b.name} ({b.val > 0 ? b.val : '?'})
            </span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.3 Điền trung vị (u-9-52)                                               */
/* -------------------------------------------------------------------------- */
function MedianFillVisual() {
  const [outlier, setOutlier] = useState(100);
  const nums = [5, 6, 7, outlier];
  const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
  const sorted = [...nums].sort((a, b) => a - b);
  const median = (sorted[1] + sorted[2]) / 2;

  return (
    <VisualShell title="Mean vs Median khi có ngoại lai" badge={`Dãy: 5, 6, 7, ${outlier}`}>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-zinc-700 dark:text-zinc-300">
          <span>Kéo giá trị thứ 4 (ngoại lai):</span>
          <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{outlier}</span>
        </div>
        <input
          type="range"
          min={8}
          max={100}
          value={outlier}
          onChange={(e) => setOutlier(Number(e.target.value))}
          className="w-full accent-indigo-600"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-2.5 dark:border-rose-500/40 dark:bg-rose-950/30">
          <div className="text-[11px] text-rose-700 dark:text-rose-300">Mean (bị kéo lệch)</div>
          <div className="font-mono text-base font-bold text-rose-800 dark:text-rose-200">{mean.toFixed(1)}</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Median (ổn định)</div>
          <div className="font-mono text-base font-bold text-emerald-800 dark:text-emerald-200">{median.toFixed(1)}</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.4 Điền giá trị hay gặp nhất (u-9-53)                                   */
/* -------------------------------------------------------------------------- */
function ModeFillVisual() {
  const [filled, setFilled] = useState(true);
  const electricianCount = filled ? 3 : 2;

  return (
    <VisualShell title="Đếm tần suất cột chữ (Mode)" badge="mode()[0] = 'thợ điện'">
      <button
        type="button"
        onClick={() => setFilled((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {filled ? 'Bỏ điền mode cho Chi' : "Điền 'thợ điện' cho Chi"}
      </button>

      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div>
          <div className="flex justify-between font-semibold text-zinc-800 dark:text-zinc-200">
            <span>thợ điện</span>
            <span className="font-mono">{electricianCount}</span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-2.5 rounded-full bg-indigo-600 transition-all"
              style={{ width: `${(electricianCount / 3) * 100}%` }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between font-semibold text-zinc-800 dark:text-zinc-200">
            <span>giáo viên</span>
            <span className="font-mono">1</span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div className="h-2.5 rounded-full bg-zinc-400" style={{ width: '33%' }} />
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.5 Điền theo dòng thời gian (u-9-54)                                    */
/* -------------------------------------------------------------------------- */
function TimeSeriesFillVisual() {
  const [method, setMethod] = useState<'ffill' | 'bfill' | 'interp'>('interp');
  const midVal = method === 'ffill' ? 25 : method === 'bfill' ? 29 : 27;

  return (
    <VisualShell title="Chuỗi nhiệt độ: 25, ?, 29" badge={`s.${method === 'interp' ? 'interpolate()' : `${method}()`}`}>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'ffill', label: 'ffill (25)' },
            { id: 'bfill', label: 'bfill (29)' },
            { id: 'interp', label: 'interpolate (27)' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMethod(m.id)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
              method === m.id
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">10:00</div>
          <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">25°C</div>
        </div>
        <div className="rounded-xl border border-indigo-400 bg-indigo-50 p-2 dark:border-indigo-500 dark:bg-indigo-950/50">
          <div className="text-[11px] text-indigo-700 dark:text-indigo-300">11:00 (điền)</div>
          <div className="font-mono text-sm font-bold text-indigo-800 dark:text-indigo-200">{midVal}°C</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">12:00</div>
          <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">29°C</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.9.6 Đoán riêng cho từng dòng (u-9-55)                                    */
/* -------------------------------------------------------------------------- */
const KNN_NEIGHBORS = [
  { name: 'Thợ điện A', age: 39, salary: 8 },
  { name: 'Thợ điện B', age: 40, salary: 9 },
  { name: 'Thợ điện C', age: 41, salary: 10 },
  { name: 'Giáo viên D', age: 25, salary: 7 },
];

function KnnImputerVisual() {
  const [k, setK] = useState(3);
  const chosen = KNN_NEIGHBORS.slice(0, k);
  const avg = chosen.reduce((s, r) => s + r.salary, 0) / chosen.length;

  return (
    <VisualShell title="KNNImputer cho Dũng (40 tuổi)" badge={`n_neighbors=${k}`}>
      <div className="flex items-center gap-2 text-xs">
        <span className="font-semibold text-zinc-700 dark:text-zinc-300">Chọn số láng giềng k:</span>
        {[1, 2, 3].map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => setK(val)}
            className={`rounded-lg px-2.5 py-1 font-mono font-bold ${
              k === val
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {val}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {KNN_NEIGHBORS.map((r, idx) => {
          const active = idx < k;
          return (
            <div
              key={r.name}
              className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-xs ${
                active
                  ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-500/40 dark:bg-emerald-950/30'
                  : 'border-zinc-200 bg-white opacity-60 dark:border-zinc-700 dark:bg-zinc-900'
              }`}
            >
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {r.name} ({r.age} tuổi)
              </span>
              <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">Lương: {r.salary}</span>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-white px-2.5 py-2 text-xs dark:border-indigo-500/30 dark:bg-zinc-900">
        Trung bình {k} người giống nhất → Điền cho Dũng: <strong className="font-mono text-indigo-700 dark:text-indigo-300">{avg.toFixed(1)}</strong>
      </div>
    </VisualShell>
  );
}

export function Stage9CleaningVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-44':
      return <FailFastVisual />;
    case 'u-9-45':
      return <MissingCountVisual />;
    case 'u-9-46':
      return <WhyMissingVisual />;
    case 'u-9-47':
      return <ThreePathsVisual />;
    case 'u-9-48':
      return <DropnaVisual />;
    case 'u-9-49':
      return <DropColumnVisual />;
    case 'u-9-50':
      return <MeaningfulFillVisual />;
    case 'u-9-51':
      return <MeanFillVisual />;
    case 'u-9-52':
      return <MedianFillVisual />;
    case 'u-9-53':
      return <ModeFillVisual />;
    case 'u-9-54':
      return <TimeSeriesFillVisual />;
    case 'u-9-55':
      return <KnnImputerVisual />;
    case 'u-9-56':
      return <MissingIndicatorVisual />;
    case 'u-9-57':
      return <TrainOnlyStatVisual />;
    case 'u-9-58':
      return <MissingLabelVisual />;
    case 'u-9-59':
      return <DuplicateVisual />;
    case 'u-9-60':
      return <BadLabelVisual />;
    case 'u-9-61':
      return <ClassImbalanceVisual />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 9.10.1 Giữ lại và đánh dấu (u-9-56)                                        */
/* -------------------------------------------------------------------------- */
function MissingIndicatorVisual() {
  const [marked, setMarked] = useState(true);

  return (
    <VisualShell title="Thêm cột đánh dấu thiếu" badge="isna().astype(int)">
      <button
        type="button"
        onClick={() => setMarked((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {marked ? 'Chỉ điền median (mất dấu)' : 'Thêm cột đánh dấu + điền median'}
      </button>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2.5 py-1.5">Người</th>
              <th className="px-2.5 py-1.5">Lương</th>
              {marked && <th className="px-2.5 py-1.5 text-indigo-700 dark:text-indigo-300">thieu_luong</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <tr>
              <td className="px-2.5 py-1.5 font-semibold">Chi</td>
              <td className="px-2.5 py-1.5 font-mono">5</td>
              {marked && <td className="px-2.5 py-1.5 font-mono">0</td>}
            </tr>
            <tr>
              <td className="px-2.5 py-1.5 font-semibold">Dũng</td>
              <td className="px-2.5 py-1.5 font-mono">6 (median)</td>
              {marked && (
                <td className="bg-amber-50 px-2.5 py-1.5 font-mono font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                  1 (từng trống)
                </td>
              )}
            </tr>
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.10.2 Tính từ đâu (u-9-57)                                                */
/* -------------------------------------------------------------------------- */
function TrainOnlyStatVisual() {
  const [leak, setLeak] = useState(false);

  return (
    <VisualShell title="Tính mean từ đâu?" badge={leak ? 'Sai: lộ đề' : 'Đúng: chỉ từ Train'}>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setLeak(false)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            !leak
              ? 'bg-emerald-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Chỉ tính trên Train
        </button>
        <button
          type="button"
          onClick={() => setLeak(true)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
            leak
              ? 'bg-rose-600 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Tính trên cả bảng
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-indigo-200 bg-white p-2 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="font-bold text-indigo-700 dark:text-indigo-300">Train</div>
          <div className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
            {leak ? 'Trộn với Test' : 'Tính mean = 6.0'}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Val</div>
          <div className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
            {leak ? 'Đã góp vào mean' : 'Nhận 6.0 ←'}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold text-zinc-800 dark:text-zinc-200">Test</div>
          <div className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
            {leak ? 'Đã lộ đề!' : 'Nhận 6.0 ←'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.10.3 Thiếu nhãn (u-9-58)                                                 */
/* -------------------------------------------------------------------------- */
function MissingLabelVisual() {
  const [playing, setPlaying] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = async () => {
    handleRef.current?.stop();
    if (playing) {
      setPlaying(false);
      return;
    }
    const { samples, sampleRate } = await loadRealWav('/audio/real/siren.wav');
    setPlaying(true);
    handleRef.current = playAudioSamples(samples, sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Nghe clip thật để gán lại nhãn" badge="Audio CC0">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="text-xs">
          <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100">clip_unknown_042.wav</div>
          <div className="text-[11px] text-zinc-500">Nhãn hiện tại: NaN (trống)</div>
        </div>
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
        >
          {playing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Dừng' : 'Nghe clip'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['dog_bark', 'siren', 'car_horn'].map((lbl) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setPicked(lbl)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
              picked === lbl
                ? lbl === 'siren'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {picked && (
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {picked === 'siren' ? 'Chính xác: tiếng còi hụ (siren).' : 'Chưa khớp — hãy bấm nghe lại clip.'}
        </p>
      )}
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.10.4 Trùng lặp (u-9-59)                                                  */
/* -------------------------------------------------------------------------- */
const DUP_ROWS = [
  { file: '100032-3-0-0.wav', fsID: '100032', cls: 'dog_bark', type: 'Gốc' },
  { file: '100032-3-0-0.wav', fsID: '100032', cls: 'dog_bark', type: 'Trùng hệt' },
  { file: 'copy_dog_louder.wav', fsID: '100032', cls: 'dog_bark', type: 'Trùng fsID' },
];

function DuplicateVisual() {
  const [dedup, setDedup] = useState(false);
  const visible = dedup ? [DUP_ROWS[0]] : DUP_ROWS;

  return (
    <VisualShell title="Phát hiện trùng lặp & trùng fsID" badge="drop_duplicates()">
      <button
        type="button"
        onClick={() => setDedup((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white"
      >
        {dedup ? 'Hiện cả bản trùng' : 'Lọc theo nội dung & fsID'}
      </button>

      <div className="space-y-1">
        {visible.map((r, i) => (
          <div
            key={`${r.file}-${i}`}
            className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-xs ${
              i > 0
                ? 'border-amber-300 bg-amber-50/80 dark:border-amber-500/40 dark:bg-amber-950/30'
                : 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{r.file}</span>
            <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
              fsID: {r.fsID} · {r.type}
            </span>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.10.5 Nhãn sai và giá trị vô lý (u-9-60)                                  */
/* -------------------------------------------------------------------------- */
function BadLabelVisual() {
  const [playing, setPlaying] = useState(false);
  const [fixed, setFixed] = useState(false);
  const handleRef = useRef<PlaybackHandle | null>(null);

  useEffect(() => () => handleRef.current?.stop(), []);

  const togglePlay = async () => {
    handleRef.current?.stop();
    if (playing) {
      setPlaying(false);
      return;
    }
    const { samples, sampleRate } = await loadRealWav('/audio/real/dog_bark.wav');
    setPlaying(true);
    handleRef.current = playAudioSamples(samples, sampleRate, { onEnded: () => setPlaying(false) });
  };

  return (
    <VisualShell title="Soi lỗi giá trị vô lý & nhãn sai" badge="Kiểm tra nguồn">
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between rounded-xl border border-rose-300 bg-rose-50/70 px-2.5 py-2 dark:border-rose-500/40 dark:bg-rose-950/30">
          <span>
            Dòng bảng: <strong>Tuổi = {fixed ? '50 (đã sửa)' : '500 (vô lý)'}</strong>
          </span>
          <button
            type="button"
            onClick={() => setFixed((v) => !v)}
            className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white"
          >
            {fixed ? 'Hoàn tác' : 'Sửa / Lọc'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50/70 px-2.5 py-2 dark:border-amber-500/40 dark:bg-amber-950/30">
          <span>
            Clip âm thanh · Nhãn ghi: <strong className="font-mono">{fixed ? 'dog_bark ✓' : 'car_horn (?)'}</strong>
          </span>
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white"
          >
            {playing ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? 'Dừng' : 'Nghe kiểm tra'}
          </button>
        </div>
      </div>
    </VisualShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.10.6 Lớp lệch (u-9-61)                                                   */
/* -------------------------------------------------------------------------- */
function ClassImbalanceVisual() {
  const [mode, setMode] = useState<'raw' | 'weight' | 'oversample'>('raw');
  const rows = [
    { cls: 'dog_bark', count: 1000, weight: '0.87x', overCount: 1000 },
    { cls: 'car_horn', count: 429, weight: '2.04x', overCount: 1000 },
    { cls: 'gun_shot', count: 374, weight: '2.33x', overCount: 1000 },
  ];

  return (
    <VisualShell title="Lệch lớp trong UrbanSound8K" badge="Dữ liệu thật">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'raw', label: 'Giữ nguyên' },
            { id: 'weight', label: 'Class weight' },
            { id: 'oversample', label: 'Oversampling (Train)' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              mode === m.id
                ? 'bg-indigo-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {rows.map((r) => {
          const val = mode === 'oversample' ? r.overCount : r.count;
          return (
            <div key={r.cls}>
              <div className="flex justify-between font-mono">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{r.cls}</span>
                <span className="text-zinc-600 dark:text-zinc-300">
                  {val} clip {mode === 'weight' ? `· phạt ${r.weight}` : ''}
                </span>
              </div>
              <div className="mt-1 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div className="h-2 rounded-full bg-indigo-600 transition-all" style={{ width: `${(val / 1000) * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </VisualShell>
  );
}
