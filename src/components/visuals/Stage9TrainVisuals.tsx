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

/* 9.20.1 Đoán thử (u-9-121) */
function ForwardVisual() {
  return (
    <VisualShell title="Chiều đi thẳng (Forward)" badge="Cell 24">
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">specs (32 ảnh)</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">(32, 1, 128, 173)</div>
        </div>
        <div className="flex items-center justify-center rounded-xl border border-indigo-300 bg-indigo-50 p-2 font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
          → model →
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="text-[10px] text-emerald-700 dark:text-emerald-300">outputs (logits)</div>
          <div className="font-bold text-emerald-800 dark:text-emerald-200">(32, 10)</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.20.2 Softmax (u-9-122) */
function SoftmaxVisual() {
  const [logitHorn, setLogitHorn] = useState(2.0);
  const logits = [logitHorn, 1.0, 0.0];
  const exps = logits.map((v) => Math.exp(v));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => (e / sum) * 100);
  const names = ['car_horn', 'dog_bark', 'drilling'];

  return (
    <VisualShell title="Softmax: Điểm thô → Phần trăm" badge="Tổng = 100%">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-zinc-700 dark:text-zinc-300">Điểm car_horn:</span>
        <input
          type="range"
          min={-1}
          max={4}
          step={0.5}
          value={logitHorn}
          onChange={(e) => setLogitHorn(Number(e.target.value))}
          className="flex-1 accent-indigo-600"
        />
        <span className="font-mono font-bold">{logitHorn.toFixed(1)}</span>
      </div>
      <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        {names.map((n, i) => (
          <div key={n} className="flex items-center justify-between">
            <span>{n} ({logits[i].toFixed(1)})</span>
            <strong className="text-indigo-700 dark:text-indigo-300">{probs[i].toFixed(1)}%</strong>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.20.3 Cross-entropy (u-9-123) */
function CrossEntropyVisual() {
  const [pct, setPct] = useState(50);
  const loss = -Math.log(pct / 100);

  return (
    <VisualShell title="Phần trăm lớp đúng → Loss" badge={`loss = ${loss.toFixed(2)}`}>
      <div className="flex items-center gap-2 text-xs">
        <span>Đáp án đúng:</span>
        <input
          type="range"
          min={1}
          max={99}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          className="flex-1 accent-indigo-600"
        />
        <span className="font-mono font-bold">{pct}%</span>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex justify-between font-mono">
          <span>Cross-Entropy Loss:</span>
          <strong className={loss > 1.5 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}>
            {loss.toFixed(2)}
          </strong>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.20.4 Gradient (u-9-124) */
function GradientVisual() {
  const [w, setW] = useState(0);
  const loss = (w - 10) ** 2;
  const grad = 2 * (w - 10);

  return (
    <VisualShell title="loss = (w - 10)²" badge={`gradient = ${grad}`}>
      <div className="flex items-center gap-2 text-xs">
        <span>w =</span>
        <input
          type="range"
          min={0}
          max={20}
          value={w}
          onChange={(e) => setW(Number(e.target.value))}
          className="flex-1 accent-indigo-600"
        />
        <span className="font-mono font-bold">{w}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-sans text-[11px] text-zinc-500">Loss hiện tại</div>
          <div className="font-bold">{loss}</div>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-white p-2 dark:border-indigo-500/30 dark:bg-zinc-900">
          <div className="font-sans text-[11px] text-zinc-500">Hướng sửa</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">
            {grad < 0 ? 'Tăng w →' : grad > 0 ? '← Giảm w' : 'Đạt đáy!'}
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.20.5 Lan ngược (u-9-125) */
function BackwardVisual() {
  const [step, setStep] = useState<'zero' | 'back'>('back');

  return (
    <VisualShell title="zero_grad() → backward()" badge="Cell 24">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setStep('zero')}
          className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
            step === 'zero' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          1. zero_grad()
        </button>
        <button
          type="button"
          onClick={() => setStep('back')}
          className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
            step === 'back' ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
          }`}
        >
          2. loss.backward()
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Conv1 grad</div>
          <div className="font-bold">{step === 'zero' ? '0.00' : '-0.12'}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Conv4 grad</div>
          <div className="font-bold">{step === 'zero' ? '0.00' : '-0.45'}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Linear grad</div>
          <div className="font-bold">{step === 'zero' ? '0.00' : '-1.80'}</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.20.6 Bước dài hay ngắn (u-9-126) */
function LearningRateVisual() {
  const [lr, setLr] = useState<0.001 | 0.1 | 1>(0.1);
  const wNew = 0 - lr * -20;
  const lossNew = (wNew - 10) ** 2;

  return (
    <VisualShell title="w_mới = 0 - lr × (-20)" badge={`lr = ${lr}`}>
      <div className="flex gap-1.5">
        {([0.001, 0.1, 1] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setLr(v)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
              lr === v ? 'bg-indigo-600 text-white' : 'border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
          >
            lr = {v}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        w mới = <strong>{wNew}</strong> · Loss mới = <strong>{lossNew.toFixed(1)}</strong>{' '}
        <span className="font-sans text-zinc-500">
          ({lr === 0.001 ? 'gần như đứng yên' : lr === 0.1 ? 'tiến tốt về 10' : 'nhảy vọt qua đích!'})
        </span>
      </div>
    </VisualShell>
  );
}

/* 9.20.7 Optimizer (u-9-127) */
function OptimizerVisual() {
  return (
    <VisualShell title="SGD vs AdamW" badge="Cell 25">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold">SGD thuần</div>
          <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
            Mọi trọng số đi chung một tốc độ; hay dao động zíc-zắc ở khe hẹp.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">AdamW (Notebook)</div>
          <p className="mt-1 text-[11px] text-emerald-900/80 dark:text-emerald-200/90">
            Nhớ lịch sử gradient từng trọng số, đi mượt và hội tụ nhanh.
          </p>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.21.1 Weight decay (u-9-128) */
function WeightDecayVisual() {
  const [wd, setWd] = useState(true);

  return (
    <VisualShell title="Kìm trọng số với WEIGHT_DECAY = 1e-2" badge={wd ? 'Đã bật (1e-2)' : 'Tắt (0)'}>
      <button
        type="button"
        onClick={() => setWd((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {wd ? 'Thử tắt weight_decay' : 'Bật weight_decay = 1e-2'}
      </button>
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        {(wd ? [0.42, 0.31, 0.08] : [4.8, 0.35, 3.9]).map((val, i) => (
          <div key={i} className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="text-[10px] text-zinc-500">w{i + 1}</div>
            <div className={`font-bold ${val > 2 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {val}
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

/* 9.21.2 Epoch loop (u-9-129) */
function EpochLoopVisual() {
  const steps = ['1. zero_grad()', '2. forward()', '3. loss', '4. backward()', '5. step()'];

  return (
    <VisualShell title="1 Batch = 5 bước · 1 Epoch = 664 Batch" badge="21.237 / 32 ≈ 664">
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

/* 9.21.3 Eval mode (u-9-130) */
function EvalModeVisual() {
  const [isEval, setIsEval] = useState(true);

  return (
    <VisualShell title="Công tắc chế độ Train vs Eval" badge={isEval ? 'model.eval() + no_grad' : 'model.train()'}>
      <button
        type="button"
        onClick={() => setIsEval((v) => !v)}
        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {isEval ? 'Chuyển sang model.train()' : 'Chuyển sang model.eval()'}
      </button>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Dropout</div>
          <div className="font-bold">{isEval ? 'Tắt (100%)' : 'Bật (ngẫu nhiên)'}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">BatchNorm</div>
          <div className="font-bold">{isEval ? 'Thống kê lưu' : 'Theo batch'}</div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">Gradient</div>
          <div className="font-bold">{isEval ? 'Không tính' : 'Có tính'}</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.21.4 Scheduler (u-9-131) */
function SchedulerVisual() {
  return (
    <VisualShell title="ReduceLROnPlateau (patience=3, factor=0.5)" badge="Cell 25">
      <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-700 dark:bg-zinc-900">
        <span>1.0e-03</span>
        <span className="text-zinc-400">→ (3 epoch chững) →</span>
        <strong className="text-indigo-700 dark:text-indigo-300">5.0e-04</strong>
        <span className="text-zinc-400">→</span>
        <strong className="text-emerald-700 dark:text-emerald-300">2.5e-04</strong>
      </div>
    </VisualShell>
  );
}

/* 9.21.5 Early stopping (u-9-132) */
function EarlyStoppingVisual() {
  return (
    <VisualShell title="Checkpoint tốt nhất vs Điểm dừng" badge="Lần chạy thật">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">Checkpoint lưu lại</div>
          <div className="font-mono text-sm font-bold">Epoch 13 (val_loss thấp nhất)</div>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-2.5 dark:border-amber-500/40 dark:bg-amber-950/30">
          <div className="font-bold text-amber-800 dark:text-amber-300">Early stopping dừng</div>
          <div className="font-mono text-sm font-bold">Epoch 21 (+8 epoch không tiến)</div>
        </div>
      </div>
    </VisualShell>
  );
}

/* 9.21.6 Loss vs Accuracy (u-9-133) */
function LossVsAccVisual() {
  return (
    <VisualShell title="Cùng đoán đúng nhưng độ tự tin khác nhau" badge="Chọn theo val_loss">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">Mạng A (90% cho đúng)</div>
          <div className="font-mono">Acc: Đúng · Loss: <strong>0.11</strong></div>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="font-bold">Mạng B (40% cho đúng)</div>
          <div className="font-mono">Acc: Đúng · Loss: <strong>0.92</strong></div>
        </div>
      </div>
    </VisualShell>
  );
}

export function Stage9TrainVisual({ cardId }: { cardId: string }) {
  switch (cardId) {
    case 'u-9-121':
      return <ForwardVisual />;
    case 'u-9-122':
      return <SoftmaxVisual />;
    case 'u-9-123':
      return <CrossEntropyVisual />;
    case 'u-9-124':
      return <GradientVisual />;
    case 'u-9-125':
      return <BackwardVisual />;
    case 'u-9-126':
      return <LearningRateVisual />;
    case 'u-9-127':
      return <OptimizerVisual />;
    case 'u-9-128':
      return <WeightDecayVisual />;
    case 'u-9-129':
      return <EpochLoopVisual />;
    case 'u-9-130':
      return <EvalModeVisual />;
    case 'u-9-131':
      return <SchedulerVisual />;
    case 'u-9-132':
      return <EarlyStoppingVisual />;
    case 'u-9-133':
      return <LossVsAccVisual />;
    default:
      return null;
  }
}
