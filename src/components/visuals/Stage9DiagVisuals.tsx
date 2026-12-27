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

/* 9.22.1 Hai đường kể chuyện (u-9-134) */
function LossCurvesDiagVisual() {
  const [caseId, setCaseId] = useState<'good' | 'overfit' | 'underfit'>('overfit');
  const desc =
    caseId === 'good'
      ? 'Train và Val cùng đi xuống: mạng vẫn đang học tốt, chưa cần dừng.'
      : caseId === 'overfit'
      ? 'Train xuống sâu nhưng Val đi ngang/tăng lên: Overfitting (học thuộc bài).'
      : 'Cả Train và Val đều cao và đi ngang: Underfitting (chưa học được quy luật).';

  return (
    <VisualShell title="Chẩn đoán qua 2 đường Loss" badge="Cell 26">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'good', label: 'Đang học tốt' },
            { id: 'overfit', label: 'Học thuộc (Overfit)' },
            { id: 'underfit', label: 'Chưa học được (Underfit)' },
          ] as const
        ).map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCaseId(c.id)}
            className={`rounded-lg px-2 py-1 text-xs font-semibold ${
              caseId === c.id ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 240 90" className="h-24 w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        {caseId === 'good' && (
          <>
            <path d="M 15 20 Q 110 45 225 72" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
            <path d="M 15 28 Q 110 52 225 76" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 3" />
          </>
        )}
        {caseId === 'overfit' && (
          <>
            <path d="M 15 20 Q 110 55 225 78" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
            <path d="M 15 26 Q 105 58 225 32" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="4 3" />
          </>
        )}
        {caseId === 'underfit' && (
          <>
            <path d="M 15 22 L 225 26" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
            <path d="M 15 28 L 225 31" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 3" />
          </>
        )}
      </svg>
      <p className="text-xs text-zinc-700 dark:text-zinc-300">{desc}</p>
    </VisualShell>
  );
}

/* 9.22.2 Chữa học thuộc (u-9-135) */
function RegularizationVisual() {
  const items = [
    { name: 'Thêm dữ liệu / Augment', desc: 'Tạo biến thể mới để khó nhớ vẹt' },
    { name: 'Tăng Dropout', desc: 'Không cho mạng ỷ lại vào một vài kênh' },
    { name: 'Tăng Weight Decay', desc: 'Kìm không cho trọng số phình quá lớn' },
    { name: 'Dừng sớm (Early Stop)', desc: 'Dừng ngay khi Val loss ngừng giảm' },
  ];

  return (
    <VisualShell title="Các cách kìm Overfitting" badge="Regularization">
      <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
        {items.map((it) => (
          <div key={it.name} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="font-bold text-indigo-700 dark:text-indigo-300">{it.name}</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">{it.desc}</div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.22.3 Chữa chưa học được (u-9-136) */
function UnderfitChecklistVisual() {
  const [checked, setChecked] = useState<number[]>([0]);
  const steps = [
    '1. Soi lại ảnh phổ & nhãn (coi chừng lệch nhãn)',
    '2. Kiểm tra learning rate (quá nhỏ hay quá lớn)',
    '3. Cho chạy thêm epoch',
    '4. Giảm Dropout / Weight Decay nếu kìm quá tay',
    '5. Sau cùng mới tăng số tầng / số kênh mạng',
  ];

  const toggle = (i: number) =>
    setChecked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <VisualShell title="Checklist xử lý Underfitting" badge="Từ rẻ đến đắt">
      <div className="space-y-1">
        {steps.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => toggle(i)}
            className={`flex w-full items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-xs transition ${
              checked.includes(i)
                ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200'
                : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            <span className="font-mono font-bold">{checked.includes(i) ? '[✓]' : '[ ]'}</span>
            <span>{s}</span>
          </button>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.22.4 Thử từng núm (u-9-137) */
function LrTuningTableVisual() {
  const rows = [
    { lr: '3.0e-04', loss: '0.9089', acc: '72.67%', best: false },
    { lr: '1.0e-03', loss: '0.7550', acc: '75.49%', best: true },
    { lr: '3.0e-03', loss: '0.7631', acc: '75.49%', best: false },
  ];

  return (
    <VisualShell title="Kết quả thật Tuning LR (Cell 27)" badge="20 epoch / mức">
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <tr>
              <th className="px-2.5 py-1.5">lr</th>
              <th className="px-2.5 py-1.5">best_val_loss</th>
              <th className="px-2.5 py-1.5">val_acc</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {rows.map((r) => (
              <tr
                key={r.lr}
                className={r.best ? 'bg-emerald-50/80 font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' : ''}
              >
                <td className="px-2.5 py-1.5">{r.lr} {r.best ? '✓' : ''}</td>
                <td className="px-2.5 py-1.5">{r.loss}</td>
                <td className="px-2.5 py-1.5">{r.acc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualShell>
  );
}

/* 9.22.5 Grid vs Random search (u-9-138) */
function GridVsRandomVisual() {
  return (
    <VisualShell title="Grid Search (9 điểm) vs Random Search (5 điểm)" badge="Mở rộng">
      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="mb-1 font-semibold">Grid Search (3×3)</div>
          <svg viewBox="0 0 90 60" className="mx-auto h-14 w-24">
            {[20, 45, 70].flatMap((x) =>
              [15, 30, 45].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#4f46e5" />)
            )}
          </svg>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/60 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="mb-1 font-semibold text-emerald-800 dark:text-emerald-300">Random Search</div>
          <svg viewBox="0 0 90 60" className="mx-auto h-14 w-24">
            {[
              [16, 12],
              [38, 42],
              [55, 20],
              [72, 48],
              [28, 27],
            ].map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="3.5" fill="#10b981" />
            ))}
          </svg>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.23.1 Train bản chính thức (u-9-139) */
function MainTrainTimelineVisual() {
  return (
    <VisualShell title="Huấn luyện chính thức (Cell 29)" badge="best_lr = 1.0e-03">
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Epoch 1</div>
          <div className="font-mono font-bold">Val 1.6902</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/40">
          <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">Epoch 13 (Giữ lại ✓)</div>
          <div className="font-mono font-bold text-emerald-800 dark:text-emerald-200">Val 0.7550 / 75.49%</div>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-2 dark:border-amber-500/40 dark:bg-amber-950/40">
          <div className="text-[10px] text-amber-700 dark:text-amber-300">Epoch 21</div>
          <div className="font-mono font-bold text-amber-800 dark:text-amber-200">Early stopping</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.23.2 Mở đề thi (u-9-140) */
function TestScoreCompareVisual() {
  const bars = [
    { name: 'Đoán bừa (10 lớp)', val: 10, color: 'bg-zinc-400' },
    { name: 'MFCC + SVM', val: 69.06, color: 'bg-amber-500' },
    { name: 'MFCC + Random Forest', val: 71.8, color: 'bg-indigo-500' },
    { name: '2D CNN (Cell 30)', val: 75.75, color: 'bg-emerald-500' },
  ];

  return (
    <VisualShell title="Kết quả thật trên Test Fold 10 (837 clip)" badge="75.75% (~634 clip)">
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {bars.map((b) => (
          <div key={b.name}>
            <div className="flex justify-between font-semibold">
              <span>{b.name}</span>
              <span className="font-mono">{b.val.toFixed(2)}%</span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className={`h-2 rounded-full ${b.color}`} style={{ width: `${b.val}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

export function Stage9DiagVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-134':
      return <LossCurvesDiagVisual />;
    case 'u-9-135':
      return <RegularizationVisual />;
    case 'u-9-136':
      return <UnderfitChecklistVisual />;
    case 'u-9-137':
      return <LrTuningTableVisual />;
    case 'u-9-138':
      return <GridVsRandomVisual />;
    case 'u-9-139':
      return <MainTrainTimelineVisual />;
    case 'u-9-140':
      return <TestScoreCompareVisual />;
    default:
      return null;
  }
}
