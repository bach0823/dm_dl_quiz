import type {
      DifficultyLevel,
      McqQuestion,
      NotebookId,
      TopicCategory,
} from "./types";

/**
 * Bộ sinh Biến thể Tham số (Parameterized Variants) cho Replay Pool (3-4+ lượt/chủ đề).
 * Mỗi template sinh ra các biến thể toán học/shape chính xác kèm 3 phương án nhiễu hợp lý,
 * tự xáo trộn vị trí đáp án theo roundSeed và đảm bảo 0 trùng lặp trong options.
 */

interface VariantBuilder {
      templateId: string;
      topic: TopicCategory;
      notebookId: NotebookId;
      difficulty: DifficultyLevel;
      prerequisites: string[];
      assesses?: string[];
      variantCount: number;
      build: (
            variantIdx: number,
      ) => Omit<
            McqQuestion,
            | "id"
            | "notebookId"
            | "difficulty"
            | "topic"
            | "questionType"
            | "prerequisites"
      >;
}

function rotateOptions(
      correct: string,
      distractors: [string, string, string],
      targetIndex: number,
): { options: string[]; correctIndex: number } {
      const idx = ((targetIndex % 4) + 4) % 4;
      const options = [
            ...distractors.slice(0, idx),
            correct,
            ...distractors.slice(idx),
      ];
      return { options, correctIndex: idx };
}

const VARIANT_BUILDERS: VariantBuilder[] = [
      // === 1. PYTHON BRIDGE ===
      {
            templateId: "var-py-axis",
            topic: "numpy_math",
            notebookId: "shared",
            difficulty: "basic",
            prerequisites: ["u-2-4-1", "u-2-1-1"],
            assesses: ["u-2-4-1"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { r: 10, c: 4, axis: 1, op: "mean" },
                        { r: 10, c: 4, axis: 0, op: "mean" },
                        { r: 32, c: 8, axis: 1, op: "sum" },
                        { r: 32, c: 8, axis: 0, op: "sum" },
                        { r: 64, c: 12, axis: 1, op: "mean" },
                        { r: 64, c: 12, axis: 0, op: "sum" },
                  ];
                  const { r, c, axis, op } = cases[v % cases.length];
                  const outLen = axis === 1 ? r : c;
                  const otherLen = axis === 1 ? c : r;
                  const correct = `Mảng 1D có shape (${outLen},) gồm ${outLen} giá trị`;
                  const d1 = `Mảng 1D có shape (${otherLen},) gồm ${otherLen} giá trị`;
                  const d2 = `Ma trận 2D có shape (${c}, ${r}) bị chuyển vị`;
                  const d3 = `Một số thực duy nhất tính trên toàn bộ ${r * c} ô`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v,
                  );
                  return {
                        prompt: `[Biến thể Trace] Cho ma trận \`arr\` có shape \`(${r}, ${c})\`. Kết quả của \`arr.${op}(axis=${axis})\` có kích thước nào?`,
                        codeSnippet: `arr = np.random.rand(${r}, ${c})\nres = arr.${op}(axis=${axis})`,
                        options,
                        correctIndex,
                        explanation: `axis=${axis} gộp dọc theo chiều ${axis} (${axis === 1 ? `${c} cột` : `${r} hàng`}), nên kết quả giữ lại chiều còn lại có ${outLen} phần tử.`,
                  };
            },
      },
      {
            templateId: "var-py-argsort",
            topic: "numpy_math",
            notebookId: "urbansound8k",
            difficulty: "basic",
            prerequisites: ["u-2-4-3", "u-2-2-3"],
            assesses: ["u-2-4-3"],
            variantCount: 6,
            build: (v) => {
                  const arrays = [
                        [0.1, 0.6, 0.25, 0.05],
                        [0.5, 0.1, 0.15, 0.25],
                        [0.05, 0.2, 0.65, 0.1],
                        [0.15, 0.3, 0.05, 0.5],
                        [0.45, 0.35, 0.15, 0.05],
                        [0.08, 0.12, 0.3, 0.5],
                  ];
                  const arr = arrays[v % arrays.length];
                  const k = (v % 2) + 2; // 2 or 3
                  const sortedDesc = arr
                        .map((val, idx) => ({ val, idx }))
                        .sort((a, b) => b.val - a.val);
                  const topIdx = sortedDesc.slice(0, k).map((x) => x.idx);
                  const bottomIdx = [...sortedDesc]
                        .reverse()
                        .slice(0, k)
                        .map((x) => x.idx);
                  const topVals = sortedDesc
                        .slice(0, k)
                        .map((x) => x.val.toFixed(2));
                  const revTop = [...topIdx].reverse();

                  const correct = `array([${topIdx.join(", ")}])`;
                  const d1 = `array([${bottomIdx.join(", ")}])`;
                  const d2 = `array([${topVals.join(", ")}])`;
                  const d3 = `array([${revTop.join(", ")}])`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 1,
                  );
                  return {
                        prompt: `[Biến thể Trace] Cho \`probs = np.array([${arr.join(", ")}])\`. Kết quả của \`np.argsort(probs)[::-1][:${k}]\` là gì?`,
                        codeSnippet: `probs = np.array([${arr.join(", ")}])\ntop_k = np.argsort(probs)[::-1][:${k}]`,
                        options,
                        correctIndex,
                        explanation: `argsort trả về chỉ số tăng dần; [::-1] đảo ngược thành giảm dần và [:${k}] lấy ${k} vị trí có xác suất lớn nhất.`,
                  };
            },
      },
      {
            templateId: "var-py-scinot",
            topic: "python_core",
            notebookId: "shared",
            difficulty: "basic",
            prerequisites: ["u-0-1-4b"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        {
                              lit: "1e-4",
                              dec: "0.0001",
                              w1: "0.001",
                              w2: "0.00001",
                              w3: "-0.0001",
                        },
                        {
                              lit: "5e-4",
                              dec: "0.0005",
                              w1: "0.005",
                              w2: "0.00005",
                              w3: "-0.0005",
                        },
                        {
                              lit: "2e-3",
                              dec: "0.002",
                              w1: "0.02",
                              w2: "0.0002",
                              w3: "-0.002",
                        },
                        {
                              lit: "1e-5",
                              dec: "0.00001",
                              w1: "0.0001",
                              w2: "0.000001",
                              w3: "-0.00001",
                        },
                        {
                              lit: "4e-4",
                              dec: "0.0004",
                              w1: "0.004",
                              w2: "0.00004",
                              w3: "-0.0004",
                        },
                        {
                              lit: "7e-3",
                              dec: "0.007",
                              w1: "0.07",
                              w2: "0.0007",
                              w3: "-0.007",
                        },
                  ];
                  const c = cases[v % cases.length];
                  const { options, correctIndex } = rotateOptions(
                        c.dec,
                        [c.w1, c.w2, c.w3],
                        v + 2,
                  );
                  return {
                        prompt: `[Biến thể] Giá trị \`lr = ${c.lit}\` viết dưới dạng số thập phân là bao nhiêu?`,
                        codeSnippet: `lr = ${c.lit}`,
                        options,
                        correctIndex,
                        explanation: `Ký hiệu khoa học a*10^(-b): dịch dấu phẩy thập phân sang trái theo số mũ âm sau chữ e.`,
                  };
            },
      },

      // === 2. PYTORCH CNN ===
      {
            templateId: "var-pt-convblock",
            topic: "pytorch_cnn",
            notebookId: "urbansound8k",
            difficulty: "advanced",
            prerequisites: ["u-2-1-1", "u-8-2-1", "u-8-2-2"],
            assesses: ["u-8-2-1", "u-8-2-2"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { b: 16, ic: 1, oc: 32, h: 128, w: 172 },
                        { b: 32, ic: 32, oc: 64, h: 64, w: 86 },
                        { b: 32, ic: 64, oc: 128, h: 32, w: 43 },
                        { b: 8, ic: 3, oc: 64, h: 224, w: 224 },
                        { b: 64, ic: 128, oc: 256, h: 16, w: 20 },
                        { b: 24, ic: 1, oc: 16, h: 64, w: 100 },
                  ];
                  const { b, ic, oc, h, w } = cases[v % cases.length];
                  const oh = Math.floor(h / 2);
                  const ow = Math.floor(w / 2);
                  const correct = `(${b}, ${oc}, ${oh}, ${ow})`;
                  const d1 = `(${b}, ${oc}, ${h}, ${w})`;
                  const d2 = `(${b}, ${ic}, ${oh}, ${ow})`;
                  const d3 = `(${oc}, ${b}, ${oh}, ${ow})`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 3,
                  );
                  return {
                        prompt: `[Biến thể Trace] Tensor \`x\` có shape \`(${b}, ${ic}, ${h}, ${w})\` đi qua \`ConvBlock(${ic}, ${oc}, 0.1)\` (gồm \`Conv2d(padding=1)\` và \`MaxPool2d(2, 2)\`). Shape đầu ra là gì?`,
                        codeSnippet: `import torch\nimport torch.nn as nn\nx = torch.randn(${b}, ${ic}, ${h}, ${w})\nblock = nn.Sequential(nn.Conv2d(${ic}, ${oc}, 3, padding=1), nn.BatchNorm2d(${oc}), nn.ReLU(), nn.MaxPool2d(2, 2), nn.Dropout2d(0.1))\nout = block(x)\nprint(out.shape)`,
                        options,
                        correctIndex,
                        explanation: `Conv2d đổi số kênh từ ${ic} -> ${oc} và giữ nguyên (H, W) nhờ padding=1; MaxPool2d(2, 2) giảm đôi hai chiều cuối thành (${oh}, ${ow}).`,
                  };
            },
      },
      {
            templateId: "var-pt-gap",
            topic: "pytorch_cnn",
            notebookId: "urbansound8k",
            difficulty: "advanced",
            prerequisites: ["u-8-1-2f", "u-8-2-2d"],
            assesses: ["u-8-1-2f", "u-8-2-2d"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { b: 16, c: 128, h: 8, w: 10 },
                        { b: 32, c: 256, h: 8, w: 10 },
                        { b: 64, c: 512, h: 7, w: 7 },
                        { b: 8, c: 64, h: 16, w: 21 },
                        { b: 24, c: 256, h: 4, w: 5 },
                        { b: 12, c: 320, h: 10, w: 12 },
                  ];
                  const { b, c, h, w } = cases[v % cases.length];
                  const correct = `(${b}, ${c})`;
                  const d1 = `(${b}, ${c * h * w})`;
                  const d2 = `(${b}, ${c}, 1, 1)`;
                  const d3 = `(${c}, ${b})`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v,
                  );
                  return {
                        prompt: `[Biến thể Trace] Tensor \`x\` shape \`(${b}, ${c}, ${h}, ${w})\` đi qua \`AdaptiveAvgPool2d((1, 1))\` rồi \`torch.flatten(x, 1)\`. Shape cuối cùng là gì?`,
                        codeSnippet: `import torch\nimport torch.nn as nn\nfeat = torch.randn(${b}, ${c}, ${h}, ${w})\nx = nn.AdaptiveAvgPool2d((1, 1))(feat)\nout = torch.flatten(x, 1)\nprint(out.shape)`,
                        options,
                        correctIndex,
                        explanation: `AdaptiveAvgPool2d((1, 1)) nén (${h}, ${w}) về (1, 1) cho từng kênh, sau đó flatten(x, 1) giữ nguyên batch ${b} và duỗi thành (${b}, ${c}).`,
                  };
            },
      },
      {
            templateId: "var-pt-steps",
            topic: "pytorch_cnn",
            notebookId: "general",
            difficulty: "basic",
            prerequisites: ["u-8-1-4b", "u-8-3-1c"],
            assesses: ["u-8-1-4b", "u-8-3-1c"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { n: 320, bs: 32 },
                        { n: 640, bs: 64 },
                        { n: 1200, bs: 60 },
                        { n: 480, bs: 16 },
                        { n: 960, bs: 32 },
                        { n: 500, bs: 25 },
                  ];
                  const { n, bs } = cases[v % cases.length];
                  const steps = n / bs;
                  const correct = `${steps} lần`;
                  const d1 = `1 lần`;
                  const d2 = `${n} lần`;
                  const d3 = `${bs} lần`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 1,
                  );
                  return {
                        prompt: `[Biến thể Trace] Tập train có \`${n}\` mẫu, dùng \`DataLoader(..., batch_size=${bs})\`. Trong 1 epoch, \`optimizer.step()\` chạy bao nhiêu lần?`,
                        codeSnippet: `from torch.utils.data import DataLoader\ntrain_ds = range(${n})\nloader = DataLoader(train_ds, batch_size=${bs}, shuffle=True)\nprint(len(loader))`,
                        options,
                        correctIndex,
                        explanation: `Mỗi batch cập nhật trọng số 1 lần; ${n} / ${bs} = ${steps} batch trong mỗi epoch.`,
                  };
            },
      },

      // === 3. LIBROSA AUDIO ===
      {
            templateId: "var-lib-melspec",
            topic: "librosa_audio",
            notebookId: "urbansound8k",
            difficulty: "intermediate",
            prerequisites: ["u-2-1-1", "u-7-1-2"],
            assesses: ["u-7-1-2"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { dur: 4, sr: 22050, mels: 128, hop: 512 },
                        { dur: 4, sr: 22050, mels: 64, hop: 512 },
                        { dur: 4, sr: 22050, mels: 128, hop: 256 },
                        { dur: 2, sr: 16000, mels: 80, hop: 256 },
                        { dur: 3, sr: 22050, mels: 64, hop: 512 },
                        { dur: 5, sr: 16000, mels: 128, hop: 512 },
                  ];
                  const { dur, sr, mels, hop } = cases[v % cases.length];
                  const totalSamples = dur * sr;
                  const cols = Math.floor(totalSamples / hop) + 1;
                  const correct = `\`(${mels}, ${cols})\``;
                  const d1 = `\`(${hop}, ${mels})\``;
                  const d2 = `\`(1, ${totalSamples})\``;
                  const d3 = `\`(${cols}, ${mels})\``;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 2,
                  );
                  return {
                        prompt: `[Biến thể Trace] Đoạn audio ${dur} giây ở \`sr=${sr}\` (${totalSamples} mẫu) đi qua \`melspectrogram(..., n_mels=${mels}, hop_length=${hop})\` (với \`center=True\` mặc định). Shape mảng NumPy trả về là gì?`,
                        codeSnippet: `mels = librosa.feature.melspectrogram(y=waveform, sr=${sr}, n_mels=${mels}, hop_length=${hop})`,
                        options,
                        correctIndex,
                        explanation: `Chiều 0 bằng n_mels (${mels}), chiều 1 (khi center=True) là số khung thời gian (${totalSamples} // ${hop}) + 1 = ${cols}.`,
                  };
            },
      },
      {
            templateId: "var-lib-fixlen",
            topic: "librosa_audio",
            notebookId: "urbansound8k",
            difficulty: "intermediate",
            prerequisites: ["u-7-1-1", "u-7-1-1b"],
            assesses: ["u-7-1-1b"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { cur: 44100, target: 88200 },
                        { cur: 110250, target: 88200 },
                        { cur: 32000, target: 64000 },
                        { cur: 80000, target: 64000 },
                        { cur: 66150, target: 88200 },
                        { cur: 96000, target: 88200 },
                  ];
                  const { cur, target } = cases[v % cases.length];
                  const diff = Math.abs(target - cur);
                  const isPad = cur < target;
                  const correct = isPad
                        ? `Đệm thêm ${diff} số 0 vào cuối để đủ ${target} mẫu`
                        : `Cắt bớt ${diff} mẫu ở cuối để còn đúng ${target} mẫu`;
                  const d1 = isPad
                        ? `Cắt bớt ${diff} mẫu ở cuối để còn đúng ${target} mẫu`
                        : `Đệm thêm ${diff} số 0 vào cuối để đủ ${target} mẫu`;
                  const d2 = `Thay đổi tốc độ phát sao cho khớp ${target} mẫu`;
                  const d3 = "Báo lỗi `ValueError`";
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 3,
                  );
                  return {
                        prompt: `[Biến thể Trace] Mảng \`waveform\` hiện có \`${cur}\` mẫu. Khi gọi \`librosa.util.fix_length(waveform, size=${target})\`, hàm làm gì?`,
                        codeSnippet: `fixed = librosa.util.fix_length(waveform, size=${target})`,
                        options,
                        correctIndex,
                        explanation: isPad
                              ? `${cur} < ${target} nên fix_length đệm thêm ${diff} phần tử 0 ở cuối.`
                              : `${cur} > ${target} nên fix_length cắt bỏ ${diff} phần tử dư ở cuối.`,
                  };
            },
      },
      {
            templateId: "var-lib-mfcc-dim",
            topic: "librosa_audio",
            notebookId: "urbansound8k",
            difficulty: "intermediate",
            prerequisites: ["u-7-1-2", "u-7-1-2b", "u-2-4-1"],
            assesses: ["u-7-1-2b"],
            variantCount: 6,
            build: (v) => {
                  const nMfccs = [13, 20, 32, 40, 48, 64];
                  const n = nMfccs[v % nMfccs.length];
                  const correct = `Vector 1D \`(${2 * n},)\``;
                  const d1 = `Vector 1D \`(${n},)\``;
                  const d2 = `Ma trận 2D \`(${n}, 2)\``;
                  const d3 = `Ma trận 2D \`(${2 * n}, time_steps)\``;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v,
                  );
                  return {
                        prompt: `[Biến thể Trace] Với \`n_mfcc=${n}\`, lệnh \`np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\` tạo ra vector đầu ra kích thước bao nhiêu?`,
                        codeSnippet: `mfcc = librosa.feature.mfcc(y=w, sr=22050, n_mfcc=${n})\nvec = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])`,
                        options,
                        correctIndex,
                        explanation: `mean(axis=1) và std(axis=1) đều cho vector ${n} chiều; ghép nối lại thành ${n} + ${n} = ${2 * n} chiều.`,
                  };
            },
      },

      // === 4. SCIKIT-LEARN ML ===
      {
            templateId: "var-sk-grid",
            topic: "sklearn_ml",
            notebookId: "income_prediction",
            difficulty: "intermediate",
            prerequisites: ["u-6-4-2"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { p1: 3, p2: 2, cv: 5 },
                        { p1: 4, p2: 3, cv: 5 },
                        { p1: 2, p2: 4, cv: 3 },
                        { p1: 5, p2: 2, cv: 4 },
                        { p1: 3, p2: 3, cv: 5 },
                        { p1: 4, p2: 2, cv: 10 },
                  ];
                  const { p1, p2, cv } = cases[v % cases.length];
                  const combos = p1 * p2;
                  const total = combos * cv;
                  const correct = `${total} lần`;
                  const d1 = `${combos} lần`;
                  const sumWrong =
                        p1 + p2 + cv === combos ? combos + cv : p1 + p2 + cv;
                  const d2 = `${sumWrong} lần`;
                  const d3 = `${cv} lần`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 1,
                  );
                  return {
                        prompt: `[Biến thể Trace] Nếu \`param_grid\` có tham số thứ nhất gồm ${p1} giá trị, tham số thứ hai gồm ${p2} giá trị và dùng \`cv=${cv}\`, \`GridSearchCV\` chạy tổng cộng bao nhiêu lần fit (chưa tính refit cuối)?`,
                        codeSnippet: `grid = GridSearchCV(clf, param_grid, cv=${cv})`,
                        options,
                        correctIndex,
                        explanation: `Mỗi trong ${combos} tổ hợp siêu tham số được huấn luyện trên ${cv} fold -> ${combos} × ${cv} = ${total} lần fit.`,
                  };
            },
      },
      {
            templateId: "var-sk-split",
            topic: "sklearn_ml",
            notebookId: "income_prediction",
            difficulty: "intermediate",
            prerequisites: ["u-6-1-3"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { n: 1000, ts: 0.2 },
                        { n: 1000, ts: 0.3 },
                        { n: 2000, ts: 0.25 },
                        { n: 500, ts: 0.2 },
                        { n: 800, ts: 0.25 },
                        { n: 1200, ts: 0.3 },
                  ];
                  const { n, ts } = cases[v % cases.length];
                  const testN = Math.round(n * ts);
                  const trainN = n - testN;
                  const correct = `X_train: ${trainN} dòng, X_test: ${testN} dòng`;
                  const d1 = `X_train: ${testN} dòng, X_test: ${trainN} dòng`;
                  const d2 = `X_train: ${n} dòng, X_test: ${testN} dòng`;
                  const d3 = `X_train: ${n / 2} dòng, X_test: ${n / 2} dòng`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 2,
                  );
                  return {
                        prompt: `[Biến thể Trace] Dữ liệu \`X\` có ${n} dòng. Sau lệnh \`train_test_split(X, y, test_size=${ts})\`, kích thước hai tập là bao nhiêu?`,
                        codeSnippet: `X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=${ts}, random_state=42)`,
                        options,
                        correctIndex,
                        explanation: `test_size=${ts} dành ${Math.round(ts * 100)}% (${testN} dòng) cho tập test, phần còn lại (${trainN} dòng) cho tập train.`,
                  };
            },
      },
      {
            templateId: "var-sk-val-pick",
            topic: "sklearn_ml",
            notebookId: "urbansound8k",
            difficulty: "intermediate",
            prerequisites: ["u-6-4-1b"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        {
                              c: ["C=1", "C=10", "C=50"],
                              tr: [0.72, 0.91, 0.99],
                              va: [0.68, 0.76, 0.71],
                              best: 1,
                              over: 2,
                              under: 0,
                        },
                        {
                              c: ["depth=5", "depth=12", "depth=30"],
                              tr: [0.81, 0.89, 0.98],
                              va: [0.79, 0.75, 0.7],
                              best: 0,
                              over: 2,
                              under: 1,
                        },
                        {
                              c: ["lr=1e-4", "lr=3e-4", "lr=3e-3"],
                              tr: [0.74, 0.88, 0.93],
                              va: [0.71, 0.79, 0.84],
                              best: 2,
                              over: 1,
                              under: 0,
                        },
                        {
                              c: ["C=0.5", "C=5", "C=100"],
                              tr: [0.74, 0.86, 0.99],
                              va: [0.73, 0.81, 0.74],
                              best: 1,
                              over: 2,
                              under: 0,
                        },
                        {
                              c: ["depth=4", "depth=8", "depth=25"],
                              tr: [0.82, 0.87, 0.97],
                              va: [0.8, 0.78, 0.71],
                              best: 0,
                              over: 2,
                              under: 1,
                        },
                        {
                              c: ["n=50", "n=200", "n=500"],
                              tr: [0.78, 0.88, 0.93],
                              va: [0.75, 0.81, 0.85],
                              best: 2,
                              over: 1,
                              under: 0,
                        },
                  ];
                  const item = cases[v % cases.length];
                  const overfitIdx = item.over;
                  const underIdx = item.under;
                  const correct = `\`${item.c[item.best]}\``;
                  const d1 = `\`${item.c[overfitIdx]}\``;
                  const d2 = `\`${item.c[underIdx]}\``;
                  const correctIndex = (v + 3) % 3;
                  const options = [d1, d2];
                  options.splice(correctIndex, 0, correct);
                  return {
                        prompt: `[Biến thể] Thử 3 cấu hình cho ra cặp (Train, Val) lần lượt là ${item.c.map((n, i) => `${n}: (${item.tr[i]}, ${item.va[i]})`).join("; ")}. Nên chọn cấu hình nào?`,
                        options,
                        correctIndex,
                        explanation: `Trong các cấu hình thử nghiệm, chọn cấu hình có điểm Validation cao nhất (${item.va[item.best]}); tránh dùng điểm Train (${item.tr[overfitIdx]}) khi Val thấp hơn (${item.va[overfitIdx]}) vì đó là dấu hiệu overfit.`,
                  };
            },
      },

      // === 5. PANDAS DM ===
      {
            templateId: "var-pd-quantile",
            topic: "pandas_dm",
            notebookId: "income_prediction",
            difficulty: "intermediate",
            prerequisites: ["u-4-2-4"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { q1: 30000, q2: 70000, p: 25000, ans: 0 },
                        { q1: 30000, q2: 70000, p: 50000, ans: 1 },
                        { q1: 30000, q2: 70000, p: 90000, ans: 2 },
                        { q1: 28000, q2: 65000, p: 28000, ans: 0 },
                        { q1: 28000, q2: 65000, p: 65000, ans: 1 },
                        { q1: 35000, q2: 80000, p: 81000, ans: 2 },
                  ];
                  const { q1, q2, p, ans } = cases[v % cases.length];
                  const labelsDesc = ["Nhãn `0`", "Nhãn `1`", "Nhãn `2`"];
                  const correct = labelsDesc[ans];
                  const others = labelsDesc.filter((_, i) => i !== ans);
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [others[0], others[1], "`NaN`"],
                        v,
                  );
                  return {
                        prompt: `[Biến thể Trace] Dùng ranh giới cố định \`[0, ${q1}, ${q2}, 100000]\` với \`pd.cut\`. Giá trị PERNP=${p} nhận nhãn nào?`,
                        codeSnippet: `import pandas as pd\nresult = pd.cut(pd.Series([${p}]), bins=[0, ${q1}, ${q2}, 100000], labels=[0, 1, 2])`,
                        options,
                        correctIndex,
                        explanation: `\`pd.cut\` dùng các mốc giá trị cố định; mặc định khoảng đóng ở bên phải, nên ranh giới ${q1} thuộc khoảng đầu, ${q2} thuộc khoảng giữa, còn ${p} được gán nhãn ${ans}.`,
                  };
            },
      },
      {
            templateId: "var-pd-loc-iloc",
            topic: "pandas_dm",
            notebookId: "general",
            difficulty: "intermediate",
            prerequisites: ["u-4-1-3"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { method: "loc", a: 0, b: 3 },
                        { method: "iloc", a: 0, b: 3 },
                        { method: "loc", a: 1, b: 5 },
                        { method: "iloc", a: 1, b: 5 },
                        { method: "loc", a: 2, b: 6 },
                        { method: "iloc", a: 2, b: 6 },
                  ];
                  const { method, a, b } = cases[v % cases.length];
                  const count = method === "loc" ? b - a + 1 : b - a;
                  const altCount = method === "loc" ? b - a : b - a + 1;
                  const correct = `${count} dòng`;
                  const d1 = `${altCount} dòng`;
                  const d2 = `${b + 2} dòng`;
                  const d3 = `1 dòng`;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 1,
                  );
                  return {
                        prompt: `[Biến thể Trace] DataFrame \`df\` có index mặc định \`0, 1, 2, ..., 9\`. Lệnh \`df.${method}[${a}:${b}]\` trả về bao nhiêu dòng?`,
                        codeSnippet: `sub = df.${method}[${a}:${b}]`,
                        options,
                        correctIndex,
                        explanation: `.loc cắt theo nhãn (bao gồm cả điểm cuối ${b} -> ${b - a + 1} dòng); .iloc cắt theo vị trí Python (không gồm ${b} -> ${b - a} dòng).`,
                  };
            },
      },
      {
            templateId: "var-pd-map-nan",
            topic: "pandas_dm",
            notebookId: "general",
            difficulty: "intermediate",
            prerequisites: ["u-4-3-1"],
            variantCount: 6,
            build: (v) => {
                  const cases = [
                        { s: [1, 2, 3, 4], keys: [1, 2], nans: 2 },
                        { s: [1, 2, 3, 9, 10], keys: [1, 3], nans: 3 },
                        { s: [10, 20, 30], keys: [10, 20, 30], nans: 0 },
                        { s: [5, 6, 7, 8], keys: [5], nans: 3 },
                        { s: [1, 1, 2, 99], keys: [1, 2], nans: 1 },
                        { s: [2, 4, 6, 8], keys: [2, 8], nans: 2 },
                  ];
                  const { s, keys, nans } = cases[v % cases.length];
                  const mapObj = `{${keys.map((k) => `${k}: "OK"`).join(", ")}}`;
                  const correct = `${nans} giá trị \`NaN\``;
                  const d1 = `${nans === 0 ? 1 : 0} giá trị \`NaN\``;
                  const d2 = `${nans === s.length - nans ? s.length : s.length - nans} giá trị \`NaN\``;
                  const d3 = `Báo lỗi \`KeyError\``;
                  const { options, correctIndex } = rotateOptions(
                        correct,
                        [d1, d2, d3],
                        v + 2,
                  );
                  return {
                        prompt: `[Biến thể Trace] Cho \`s = pd.Series([${s.join(", ")}])\` và \`m = ${mapObj}\`. Kết quả \`s.map(m)\` chứa bao nhiêu giá trị \`NaN\`?`,
                        codeSnippet: `s = pd.Series([${s.join(", ")}])\nres = s.map(${mapObj})`,
                        options,
                        correctIndex,
                        explanation: `Series.map(dict) biến mọi phần tử không có trong khóa từ điển thành NaN (có ${nans} phần tử không khớp).`,
                  };
            },
      },
];

/**
 * Sinh toàn bộ các câu hỏi Biến thể Tham số cho một lượt luyện tập (hoặc toàn bộ biến thể để audit).
 * @param roundIndex Lượt làm bài (0, 1, 2, ...): mỗi lượt chọn biến thể khác nhau cho mỗi template.
 */
export function generateParameterizedRoundMcqs(roundIndex = 0): McqQuestion[] {
      return VARIANT_BUILDERS.map((builder) => {
            const variantIdx = roundIndex % builder.variantCount;
            const built = builder.build(variantIdx);
            return {
                  id: `${builder.templateId}-r${variantIdx}`,
                  notebookId: builder.notebookId,
                  difficulty: builder.difficulty,
                  topic: builder.topic,
                  questionType: "trace",
                  prerequisites: builder.prerequisites,
                  assesses: builder.assesses ?? builder.prerequisites,
                  ...built,
            };
      });
}

/**
 * Sinh toàn bộ 90 biến thể (15 templates × 6 biến thể) dùng cho Replay Pool hoặc kiểm định.
 */
export function generateAllParameterizedVariants(): McqQuestion[] {
      const all: McqQuestion[] = [];
      for (const builder of VARIANT_BUILDERS) {
            for (let v = 0; v < builder.variantCount; v++) {
                  const built = builder.build(v);
                  all.push({
                        id: `${builder.templateId}-v${v}`,
                        notebookId: builder.notebookId,
                        difficulty: builder.difficulty,
                        topic: builder.topic,
                        questionType: "trace",
                        prerequisites: builder.prerequisites,
                        assesses: builder.assesses ?? builder.prerequisites,
                        ...built,
                  });
            }
      }
      return all;
}
