import { Stage9AugCacheVisual } from './visuals/Stage9AugCacheVisuals';
import { Stage9BaselineVisual } from './visuals/Stage9BaselineVisuals';
import { Stage9CleaningVisual } from './visuals/Stage9CleaningVisuals';
import { Stage9CnnVisual } from './visuals/Stage9CnnVisuals';
import { Stage9DiagVisual } from './visuals/Stage9DiagVisuals';
import { Stage9EdaVisual } from './visuals/Stage9EdaVisuals';
import { Stage9EnvVisual } from './visuals/Stage9EnvVisuals';
import { Stage9EvalVisual } from './visuals/Stage9EvalVisuals';
import { Stage9Lesson91Visual } from './visuals/Stage9Lesson91Visuals';
import { Stage9PreprocessVisual } from './visuals/Stage9PreprocessVisuals';
import { Stage9SoundVisual } from './visuals/Stage9SoundVisuals';
import { Stage9SplitVisual } from './visuals/Stage9SplitVisuals';
import { Stage9SummaryVisual } from './visuals/Stage9SummaryVisuals';
import { Stage9TrainVisual } from './visuals/Stage9TrainVisuals';

interface ConceptVisualProps {
  cardId: string;
}

/**
 * Simple, beginner-first mental-model visuals for foundational cards.
 * Uses concrete numbers and labeled boxes rather than abstract notation.
 */
export function ConceptVisual({ cardId }: ConceptVisualProps) {
  if (cardId.startsWith('u-9-')) {
    return (
      <>
        <Stage9Lesson91Visual cardId={cardId} />
        <Stage9SoundVisual cardId={cardId} />
        <Stage9EnvVisual cardId={cardId} />
        <Stage9EdaVisual cardId={cardId} />
        <Stage9CleaningVisual cardId={cardId} />
        <Stage9SplitVisual cardId={cardId} />
        <Stage9PreprocessVisual cardId={cardId} />
        <Stage9AugCacheVisual cardId={cardId} />
        <Stage9BaselineVisual cardId={cardId} />
        <Stage9CnnVisual cardId={cardId} />
        <Stage9TrainVisual cardId={cardId} />
        <Stage9DiagVisual cardId={cardId} />
        <Stage9EvalVisual cardId={cardId} />
        <Stage9SummaryVisual cardId={cardId} />
      </>
    );
  }
  if (cardId === 'u-0-1-1' || cardId === 'fc-z00-var-print') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Biến là nhãn tên trỏ tới giá trị
        </span>
        <div className="space-y-2 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 py-2">
            <span className="rounded-lg border border-indigo-300 bg-indigo-50 px-2.5 py-1 font-bold text-indigo-800">
              steps
            </span>
            <span className="text-indigo-500">── gán (= 10) →</span>
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-bold text-emerald-300">
              10
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 py-2">
            <span className="rounded-lg border border-indigo-300 bg-indigo-50 px-2.5 py-1 font-bold text-indigo-800">
              steps
            </span>
            <span className="text-indigo-500">── gán lại (= 20) →</span>
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-bold text-emerald-300">
              20
            </span>
            <span className="text-[11px] text-slate-400 line-through">10</span>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-0-4-1' || cardId === 'fc-z00-def-return') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Hàm nhận đầu vào → trả kết quả qua return
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-800">
            Đầu vào: n = 5
          </span>
          <span className="text-indigo-500">→</span>
          <span className="rounded-lg border border-blue-300 bg-blue-600 px-3 py-1.5 font-bold text-white">
            double(n)
          </span>
          <span className="text-indigo-500">→</span>
          <span className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 font-bold text-emerald-900">
            return 10 → gán vào a
          </span>
        </div>
      </div>
    );
  }

  if (cardId === 'u-0-1-4' || cardId === 'fc-z0-slice1d') {
    const chars = ['E', 'N', 'G', '-', '0', '4', '2'];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Chỉ mục đếm từ 0 ở đầu (trái) hoặc từ -1 ở cuối (phải)
        </span>
        <div className="overflow-x-auto pb-1">
          <div className="inline-grid grid-cols-7 gap-1.5 text-center font-mono text-xs">
            {chars.map((ch, idx) => {
              const highlighted = idx === 0 || idx === chars.length - 1;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-blue-700">[{idx}]</span>
                  <div
                    className={`my-0.5 flex h-9 w-10 items-center justify-center rounded-lg border font-bold ${
                      highlighted
                        ? 'border-blue-500 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {ch}
                  </div>
                  <span className="text-[10px] text-slate-500">[{idx - chars.length}]</span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          Ô xanh là code[0] = &quot;E&quot; (vị trí đầu) và code[-1] = &quot;2&quot; (vị trí cuối).
        </p>
      </div>
    );
  }

  if (cardId === 'u-0-1-4f') {
    const chars = ['E', 'N', 'G', '-', '0', '4', '2'];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: code[0:3] lấy từ vị trí 0 và DỪNG TRƯỚC vị trí 3
        </span>
        <div className="overflow-x-auto pb-1">
          <div className="inline-grid grid-cols-7 gap-1.5 text-center font-mono text-xs">
            {chars.map((ch, idx) => {
              const highlighted = idx < 3;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-blue-700">[{idx}]</span>
                  <div
                    className={`my-0.5 flex h-9 w-10 items-center justify-center rounded-lg border font-bold ${
                      highlighted
                        ? 'border-blue-500 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {ch}
                  </div>
                  <span className="text-[10px] text-slate-500">[{idx - chars.length}]</span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          Ô xanh là code[0:3] = &quot;ENG&quot; (lấy vị trí 0, 1, 2 — không lấy vị trí 3 là &quot;-&quot;).
        </p>
      </div>
    );
  }

  if (cardId === 'u-0-3-1' || cardId === 'fc-z00-list-index') {
    const scores = ['7.5', '8.5', '9.0'];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Chỉ mục list đếm từ 0 ở đầu, hoặc -1 từ cuối
        </span>
        <div className="overflow-x-auto pb-1">
          <div className="inline-grid grid-cols-3 gap-2 text-center font-mono text-xs">
            {scores.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-blue-700">[{idx}]</span>
                <div
                  className={`my-0.5 flex h-9 w-14 items-center justify-center rounded-lg border font-bold ${
                    idx === 0 || idx === 2
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {val}
                </div>
                <span className="text-[10px] text-slate-500">[{idx - scores.length}]</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          scores[0] = 7.5 (đầu tiên) · scores[-1] = 9.0 (cuối cùng).
        </p>
      </div>
    );
  }

  if (cardId === 'u-2-1-1' || cardId === 'fc-beg-shape') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: .shape cho biết kích thước 1D vs 2D (hàng × cột)
        </span>
        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="mb-1.5 font-mono font-bold text-indigo-800">1D: (3,)</div>
            <div className="flex gap-1 font-mono">
              {['10', '20', '30'].map((n, i) => (
                <span key={i} className="rounded border border-slate-300 bg-slate-50 px-2 py-1">
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">1 dãy gồm 3 số</p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="mb-1.5 font-mono font-bold text-indigo-800">2D: (2, 3)</div>
            <div className="inline-grid grid-cols-3 gap-1 font-mono">
              {['1', '2', '3', '4', '5', '6'].map((n, i) => (
                <span key={i} className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5">
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">Bảng 2 hàng × 3 cột</p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="mb-1.5 font-mono font-bold text-indigo-800">2D cột: (3, 1)</div>
            <div className="inline-grid grid-cols-1 gap-1 font-mono">
              {['10', '20', '30'].map((n, i) => (
                <span key={i} className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5">
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">Bảng 3 hàng × 1 cột</p>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-2-1-1b') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Xếp chồng bảng 2D thành 3D &amp; 4D
        </span>
        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="mb-1 font-mono font-bold text-indigo-800">3D: (C, H, W)</div>
            <p className="font-mono text-[11px] text-slate-700">
              C = số lớp bảng 2D (vd 3 kênh màu RGB)
              <br />H, W = số hàng × số cột mỗi lớp
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="mb-1 font-mono font-bold text-indigo-800">4D: (B, C, H, W)</div>
            <p className="font-mono text-[11px] text-slate-700">
              B = số mẫu 3D gom thành 1 lô (batch)
              <br />Mỗi mẫu bên trong giữ nguyên (C, H, W)
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-2-4-1' || cardId === 'fc-beg-axis-dim') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: axis=0 gộp dọc (từng cột) · axis=1 gộp ngang (từng hàng)
        </span>
        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5 font-mono">
            <div className="mb-1 font-bold text-blue-700">↓ axis=0 (tính trung bình từng cột)</div>
            <div className="text-slate-700">
              [ 8,  9 ]<br />
              [ 6,  7 ]<br />
              ───────<br />
              <span className="font-bold text-emerald-700">[7.0, 8.0]</span>
            </div>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5 font-mono">
            <div className="mb-1 font-bold text-purple-700">→ axis=1 (tính trung bình từng hàng)</div>
            <div className="text-slate-700">
              [ 8,  9 ] → <span className="font-bold text-emerald-700">8.5</span><br />
              [ 6,  7 ] → <span className="font-bold text-emerald-700">6.5</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-0-3-4' || cardId === 'fc-pyi-dict-methods') {
    const pairs = [
      { k: '1', v: '"Male"' },
      { k: '2', v: '"Female"' },
    ];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: gender_map tra theo khóa (key → value)
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {pairs.map((p) => (
            <div key={p.k} className="flex items-center justify-between rounded-xl border border-indigo-200 bg-white px-3 py-2 font-mono text-xs">
              <span className="font-bold text-indigo-700">{p.k}</span>
              <span className="text-slate-400">→</span>
              <span className="rounded bg-slate-900 px-2 py-0.5 font-bold text-emerald-300">{p.v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cardId === 'u-0-3-4e') {
    const pairs = [
      { k: 'dict_values["SEX"][1]', v: '"Male"' },
      { k: 'dict_values["SEX"][2]', v: '"Female"' },
    ];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Dict lồng nhau đi 2 bước khóa (ngoài → trong)
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {pairs.map((p) => (
            <div key={p.k} className="flex items-center justify-between rounded-xl border border-indigo-200 bg-white px-3 py-2 font-mono text-xs">
              <span className="font-bold text-indigo-700">{p.k}</span>
              <span className="text-slate-400">→</span>
              <span className="rounded bg-slate-900 px-2 py-0.5 font-bold text-emerald-300">{p.v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cardId === 'u-0-3-5' || cardId === 'fc-pyi-sets') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: actual = {'{11, 21, 99}'} và known = {'{11, 21}'}
        </span>
        <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="font-bold text-blue-700">actual - known (Hiệu)</div>
            <div className="mt-1 text-slate-700">{'{99}'}</div>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="font-bold text-emerald-700">actual &amp; known (Giao)</div>
            <div className="mt-1 text-slate-700">{'{11, 21}'}</div>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-white p-2.5">
            <div className="font-bold text-rose-700">actual | known (Hợp)</div>
            <div className="mt-1 text-slate-700">{'{11, 21, 99}'}</div>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-2-2-3' || cardId === 'fc-libx-np-slice2d') {
    const grid = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: arr[0:2, 1:3] = lấy hàng 0..1 và cột 1..2 (ô xanh)
        </span>
        <div className="inline-grid grid-cols-3 gap-1 font-mono text-xs">
          {grid.flatMap((row, r) =>
            row.map((val, c) => {
              const hit = r < 2 && c >= 1;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex h-8 w-10 items-center justify-center rounded border font-bold ${
                    hit
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {val}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  if (cardId === 'u-2-3-2' || cardId === 'fc-libx-np-broadcast') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: + 10 được cộng vào TỪNG Ô của bảng mà không cần vòng lặp
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <div className="rounded-xl border border-indigo-200 bg-white p-2 text-slate-800">
            [ 1, 2 ]<br />[ 3, 4 ]
          </div>
          <span className="font-bold text-indigo-700">+ 10 →</span>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2 font-bold text-emerald-900">
            [ 11, 12 ]<br />[ 13, 14 ]
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-6-1-3' || cardId === 'fc-beg-splits') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Chia 20 mẫu (60% / 20% / 20%) thành 3 phần không trùng nhau
        </span>
        <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5">
            <div className="font-bold text-blue-800">Train (12 mẫu)</div>
            <div className="text-blue-950">Học quy luật (fit)</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5">
            <div className="font-bold text-amber-800">Val (4 mẫu)</div>
            <div className="text-amber-950">Chỉnh tham số (lr, depth)</div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5">
            <div className="font-bold text-rose-800">Test (4 mẫu)</div>
            <div className="text-rose-950">Chấm điểm 1 lần cuối</div>
          </div>
        </div>
      </div>
    );
  }

  if (cardId === 'u-8-1-4') {
    const steps = ['w (requires_grad=True)', 'loss = ...', 'loss.backward()', 'w.grad', 'no_grad: w -= ...', 'w.grad.zero_()'];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Luồng Autograd cho 1 biến trọng số w
        </span>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {steps.map((s, idx) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 font-bold text-indigo-900">
                {s}
              </span>
              {idx < steps.length - 1 && <span className="text-indigo-500">→</span>}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (cardId === 'u-8-1-4b' || cardId === 'fc-pt-train-step') {
    const steps = ['1. zero_grad()', '2. model(x)', '3. loss', '4. backward()', '5. step()'];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-indigo-800">
          Hình dung: Chu trình 5 bước khép kín cho mỗi batch
        </span>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {steps.map((s, idx) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 font-bold text-indigo-900">
                {s}
              </span>
              {idx < steps.length - 1 && <span className="text-indigo-500">→</span>}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
