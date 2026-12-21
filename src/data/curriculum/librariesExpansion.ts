import type { FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Hai chặng mở rộng chống overfit vào 2 notebook mẫu:
 * 1. NumPy & Trực quan hóa (numpy, matplotlib, seaborn)
 * 2. Thư viện chuẩn Python & Tiện ích ML/DL (pathlib/os, json, random, time, warnings, collections, re, tqdm, argparse, PIL/torchvision)
 */

// ============================================================
// CỤM 1: NUMPY & TRỰC QUAN HÓA (MATPLOTLIB / SEABORN)
// ============================================================

export const NUMPY_VIZ_FLASHCARDS: FlashcardItem[] = [
  // --- NumPy ---
  {
    id: 'fc-libx-np-create',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'NumPy: Tạo mảng (array, zeros, ones, arange, linspace)',
    signature: 'np.array(...)  ·  np.zeros(shape)  ·  np.arange(start, stop, step)',
    exampleFromNotebook:
      'import numpy as np\na = np.array([1, 2, 3])          # [1 2 3]\nz = np.zeros((2, 3))             # ma trận 2×3 toàn số 0.0\no = np.ones((2, 2))              # ma trận 2×2 toàn số 1.0\nr = np.arange(0, 10, 2)          # [0 2 4 6 8] (như range)\nl = np.linspace(0, 1, 5)         # [0.   0.25 0.5  0.75 1.  ] (5 điểm đều nhau)',
    meaning:
      '`np.array` chuyển list sang mảng tính toán nhanh. `zeros`/`ones` tạo mảng khởi tạo sẵn; `arange` tạo dãy bước nhảy cố định; `linspace(a, b, n)` chia đều `n` điểm từ `a` đến `b`.',
    beginnerGotcha:
      '`np.zeros((2, 3))` cần cặp ngoặc tròn kép `((2, 3))` vì tham số đầu là 1 `tuple` shape.',
  },
  {
    id: 'fc-libx-np-reshape',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'NumPy: .shape, .dtype & .reshape(-1, ...)',
    signature: 'arr.shape  ·  arr.dtype  ·  arr.reshape(rows, cols)',
    exampleFromNotebook:
      'x = np.arange(6)           # [0 1 2 3 4 5], shape (6,), dtype int64\nm = x.reshape(2, 3)        # [[0 1 2], [3 4 5]], shape (2, 3)\nauto = x.reshape(-1, 2)    # shape (3, 2)  (-1 = tự tính chiều còn lại)\nf = x.astype(np.float32)   # đổi kiểu sang float32',
    meaning:
      '`.dtype` cho biết kiểu số của mảng (`int64`, `float32`, `bool`). `.reshape()` đổi hình dạng mảng mà giữ nguyên tổng số phần tử; dùng `-1` để NumPy tự tính chiều đó.',
    beginnerGotcha:
      'Tổng số phần tử trước và sau `reshape` phải bằng nhau (mảng 6 phần tử không thể `reshape(2, 4)`).',
  },
  {
    id: 'fc-libx-np-slice2d',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'NumPy: Cắt mảng 2D & Boolean Mask',
    signature: 'arr[row, col]  ·  arr[:, 1]  ·  arr[arr > 0]',
    exampleFromNotebook:
      'm = np.array([[10, 20, 30],\n              [40, 50, 60]])\nprint(m[0, 2])      # 30         (hàng 0, cột 2)\nprint(m[:, 1])      # [20 50]    (mọi hàng, cột 1)\nprint(m[m > 30])    # [40 50 60] (chỉ giữ phần tử > 30)',
    meaning:
      'Dùng dấu phẩy `[hàng, cột]` để lấy phần tử hoặc cắt cả cột (`[:, 1]`). Boolean mask `m[m > 30]` lọc nhanh toàn bộ phần tử thỏa điều kiện.',
    beginnerGotcha:
      'Trong NumPy nên viết `m[0, 2]` thay vì `m[0][2]` để cắt đa chiều rõ ràng và nhanh hơn.',
  },
  {
    id: 'fc-libx-np-broadcast',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'NumPy: Phép toán theo phần tử & Broadcasting',
    signature: 'arr * 2  ·  (arr - mean) / std',
    exampleFromNotebook:
      'x = np.array([10, 20, 30])\nprint(x * 2)                # [20 40 60]  (nhân từng phần tử)\nprint((x - x.mean()) / x.std())  # [-1.22, 0.0, 1.22]  (Z-score)\n\n# Broadcasting: cộng 1 vector (3,) vào từng hàng của ma trận (2, 3)\nmat = np.array([[1, 2, 3], [4, 5, 6]])\nprint(mat + np.array([10, 20, 30]))  # [[11 22 33], [14 25 36]]',
    meaning:
      'Khác với Python `list` (`[1, 2] * 2` → `[1, 2, 1, 2]`), NumPy tính toán trực tiếp trên từng phần tử. Broadcasting tự nhân rộng mảng nhỏ để khớp mảng lớn khi cộng/trừ/nhân.',
    beginnerGotcha:
      'Với list thường `[10, 20] + 5` sẽ báo lỗi TypeError; phải chuyển thành `np.array` trước.',
  },
  {
    id: 'fc-libx-np-axis-cat',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'NumPy: concatenate, stack & argsort',
    signature: 'np.concatenate([a, b], axis=0)  ·  np.stack([a, b])  ·  np.argsort(x)',
    exampleFromNotebook:
      'a = np.array([1, 2])\nb = np.array([3, 4])\nprint(np.concatenate([a, b]))  # [1 2 3 4]        (nối dài — shape (4,))\nprint(np.stack([a, b]))        # [[1 2], [3 4]]   (tạo chiều mới — shape (2, 2))\n\nscores = np.array([0.2, 0.9, 0.5])\nprint(np.argsort(scores))      # [0 2 1] (index xếp tăng dần)',
    meaning:
      '`concatenate` nối các mảng trên chiều có sẵn; `stack` xếp chồng tạo thêm 1 chiều mới (ví dụ gom nhiều ảnh thành 1 batch). `argsort` trả về thứ tự index đã sắp xếp.',
    beginnerGotcha:
      '`np.argsort` trả về CHỈ SỐ (index), không phải giá trị đã sắp xếp (`np.sort` mới trả về giá trị).',
  },

  // --- Matplotlib & Seaborn ---
  {
    id: 'fc-libx-mpl-fig',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Matplotlib: Figure & Axes (plt.subplots)',
    signature: 'fig, axes = plt.subplots(nrows, ncols, figsize=(w, h))',
    exampleFromNotebook:
      'import matplotlib.pyplot as plt\n\n# Tạo 1 khung hình lớn 10×4 inch gồm 2 biểu đồ cạnh nhau:\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\naxes[0].plot([1, 2, 3], [2, 4, 6])  # vẽ vào ô bên trái\naxes[1].bar(["A", "B"], [5, 8])     # vẽ vào ô bên phải\nplt.tight_layout()\nplt.show()',
    meaning:
      '`fig` (Figure) là toàn bộ tờ giấy vẽ; `axes` là từng ô biểu đồ con bên trong. `plt.tight_layout()` tự căn khoảng cách để chữ/tiêu đề không đè lên nhau.',
    beginnerGotcha:
      'Với `plt.subplots(1, 1)`, `axes` là 1 ô đơn (không viết `axes[0]`). Chỉ khi có ≥ 2 ô mới truy cập `axes[0]`, `axes[1]`.',
  },
  {
    id: 'fc-libx-mpl-plot',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Matplotlib: Đặt tiêu đề, nhãn trục & legend',
    signature: 'ax.set_title(...)  ·  ax.set_xlabel(...)  ·  ax.legend()',
    exampleFromNotebook:
      'fig, ax = plt.subplots(figsize=(6, 4))\nax.plot([1, 2, 3], [0.8, 0.5, 0.3], label="train_loss")\nax.plot([1, 2, 3], [0.9, 0.6, 0.4], label="val_loss")\nax.set_title("Loss Curve")\nax.set_xlabel("Epoch")\nax.set_ylabel("Loss")\nax.legend()   # hiện hộp chú thích label',
    meaning:
      'Khi vẽ theo hướng object (`ax`), các lệnh đặt tên bắt đầu bằng `set_` (`set_title`, `set_xlabel`, `set_ylabel`). Muốn hiện chú thích đường vẽ phải gắn `label=...` và gọi `ax.legend()`.',
    beginnerGotcha:
      'Nếu không gọi `ax.legend()`, tham số `label="..."` sẽ không hiển thị trên biểu đồ.',
  },
  {
    id: 'fc-libx-sns-count',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Seaborn: countplot & histplot',
    signature: 'sns.countplot(data=df, x="col")  ·  sns.histplot(data=df, x="num_col")',
    exampleFromNotebook:
      'import seaborn as sns\n\n# Đếm số lượng từng nhãn phân loại (cột chữ / class):\nsns.countplot(data=df, x="label", ax=axes[0])\n\n# Xem phân phối tần suất của một cột số (vd: tuổi, độ dài âm thanh):\nsns.histplot(data=df, x="age", bins=20, ax=axes[1])',
    meaning:
      '`countplot` dùng cho dữ liệu rời rạc (đếm bao nhiêu mẫu mỗi lớp); `histplot` chia cột số liên tục thành `bins` khoảng để xem dữ liệu phân bố dày hay thưa.',
    beginnerGotcha:
      '`countplot` tự đếm số dòng — không cần truyền trục `y=` (muốn vẽ cột với giá trị `y` có sẵn thì dùng `sns.barplot`).',
  },
  {
    id: 'fc-libx-sns-heat',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Seaborn: heatmap (Ma trận tương quan / nhầm lẫn)',
    signature: 'sns.heatmap(matrix, annot=True, fmt="d", cmap="Blues")',
    exampleFromNotebook:
      'cm = np.array([[45, 5],\n               [3, 47]])\nsns.heatmap(cm, annot=True, fmt="d", cmap="Blues")',
    meaning:
      '`heatmap` tô màu bảng 2D theo độ lớn giá trị. `annot=True` in luôn con số lên từng ô; `fmt="d"` định dạng số nguyên (`fmt=".2f"` cho số thực 2 chữ số thập phân).',
    beginnerGotcha:
      'Truyền bảng số thực (vd ma trận tương quan `df.corr()`) mà giữ `fmt="d"` sẽ báo ValueError — phải đổi thành `fmt=".2f"`.',
  },
];

export const NUMPY_VIZ_MCQS: McqQuestion[] = [
  {
    id: 'mcq-libx-np-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-libx-np-reshape'],
    prompt: 'Cho `x = np.arange(12)`. Kết quả `.shape` của `x.reshape(-1, 4)` là gì?',
    options: ['`(4, 3)`', '`(3, 4)`', '`(12, 4)`', '`(4, -1)`'],
    correctIndex: 1,
    explanation: 'Tổng số phần tử là `12`. Đặt số cột là `4`, `-1` khiến NumPy tự tính số hàng là `12 / 4 = 3`, ra shape `(3, 4)`.',
  },
  {
    id: 'mcq-libx-np-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-libx-np-slice2d'],
    prompt: 'Cho `m = np.array([[10, 20, 30], [40, 50, 60]])`. Lệnh `m[:, 1]` trả về gì?',
    options: [
      '`array([40, 50, 60])`',
      '`array([10, 20, 30])`',
      '`array([20, 50])`',
      '`20`',
    ],
    correctIndex: 2,
    explanation: 'Dấu `:` ở vị trí hàng nghĩa là lấy mọi hàng; `1` ở vị trí cột lấy cột thứ 1 (index bắt đầu từ 0) → `[20, 50]`.',
  },
  {
    id: 'mcq-libx-np-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-libx-np-axis-cat'],
    prompt: 'Khác nhau giữa `np.concatenate([a, b])` và `np.stack([a, b])` khi `a`, `b` đều có shape `(2,)` là gì?',
    options: [
      '`concatenate` trả về `(4,)`, còn `stack` tạo chiều mới `(2, 2)`',
      '`concatenate` trả về `(2, 2)`, còn `stack` trả về `(4,)`',
      'Cả hai hàm luôn trả về cùng một shape `(4,)`',
      '`concatenate` chỉ dùng cho list, `stack` dùng cho bảng',
    ],
    correctIndex: 0,
    explanation: '`concatenate` giữ nguyên số chiều (`(2,)` + `(2,)` → `(4,)`); `stack` thêm 1 chiều mới (`(2,)` + `(2,)` → `(2, 2)`).',
  },
  {
    id: 'mcq-libx-mpl-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-libx-mpl-plot'],
    prompt: 'Người mới viết `ax.plot(epochs, losses, label="train_loss")` nhưng hộp chú thích (`legend`) không hiện ra. Cần thêm lệnh gì?',
    options: ['`ax.legend()`', '`ax.show_labels()`', '`plt.label(True)`', '`ax.set_legend_text()`'],
    correctIndex: 0,
    explanation: 'Tham số `label=...` chỉ gắn tên cho đường vẽ; phải gọi `ax.legend()` thì hộp chú thích mới hiển thị.',
  },
  {
    id: 'mcq-libx-sns-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-libx-sns-heat'],
    prompt: 'Khi vẽ ma trận tương quan chứa số thực `corr = df.corr()` bằng `sns.heatmap(corr, annot=True, fmt="d")`, lỗi gì xảy ra?',
    options: [
      'Hình vẽ tự ẩn toàn bộ màu nền của ô',
      'Lỗi `ValueError` vì `fmt="d"` chỉ nhận số nguyên',
      'Seaborn tự chuyển số thực sang chuỗi JSON',
      'Không lỗi, `fmt="d"` in 2 chữ số thập phân',
    ],
    correctIndex: 1,
    explanation: '`fmt="d"` dành cho số nguyên (như Confusion Matrix). Với ma trận số thực như `df.corr()`, cần dùng `fmt=".2f"`.',
  },
];

export const NUMPY_VIZ_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-libx-np-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-np-broadcast'],
    prompt: 'Tính Z-score cho mảng NumPy `x` (trừ trung bình rồi chia cho độ lệch chuẩn):',
    codeTemplate: 'z = (x - x.mean()) / x.___BLANK___()',
    answer: 'std',
    choices: ['std', 'var', 'sum', 'len'],
    hint: 'Phương thức tính độ lệch chuẩn (standard deviation).',
    explanation: 'Công thức chuẩn hóa Z-score là `(x - mean) / std`.',
  },
  {
    id: 'fb-libx-np-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-np-axis-cat'],
    prompt: 'Lấy thứ tự index của các phần tử tăng dần trong mảng `scores`:',
    codeTemplate: 'order = np.___BLANK___(scores)',
    answer: 'argsort',
    choices: ['argsort', 'sort', 'argmax', 'reshape'],
    hint: 'Hàm NumPy trả về mảng chỉ số đã sắp xếp (bắt đầu bằng `arg`).',
    explanation: '`np.argsort` trả về index xếp theo thứ tự tăng dần; `np.sort` trả về giá trị.',
  },
  {
    id: 'fb-libx-mpl-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-mpl-fig'],
    prompt: 'Tạo 1 figure gồm 1 hàng và 2 cột ô biểu đồ:',
    codeTemplate: 'fig, axes = plt.___BLANK___(1, 2, figsize=(10, 4))',
    answer: 'subplots',
    choices: ['subplots', 'figure', 'subplot2', 'grid'],
    hint: 'Hàm trả về cặp `(fig, axes)` ở số nhiều.',
    explanation: '`plt.subplots(1, 2)` tạo nhanh lưới 1×2 ô biểu đồ và trả về `(fig, axes)`.',
  },
  {
    id: 'fb-libx-sns-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-sns-count'],
    prompt: 'Vẽ biểu đồ đếm số lượng mẫu theo từng lớp ở cột `"label"`:',
    codeTemplate: 'sns.___BLANK___(data=df, x="label")',
    answer: 'countplot',
    choices: ['countplot', 'heatmap', 'lineplot', 'boxplot'],
    hint: 'Tên hàm Seaborn bắt đầu bằng `count`.',
    explanation: '`sns.countplot` tự đếm số dòng cho mỗi giá trị rời rạc trong cột `x`.',
  },
];

// ============================================================
// CỤM 2: THƯ VIỆN CHUẨN PYTHON & TIỆN ÍCH ML/DL NGOÀI NOTEBOOK
// ============================================================

export const STDLIB_UTILS_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-libx-path-os',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'pathlib.Path vs os.path (Đọc/duyệt file)',
    signature: 'Path("data") / "a.wav"  ·  p.glob("*.wav")  ·  p.stem / p.suffix',
    exampleFromNotebook:
      'from pathlib import Path\nfolder = Path("data/audio")\nfolder.mkdir(parents=True, exist_ok=True)\n\nfor p in folder.glob("*.wav"):\n    print(p.name, p.stem, p.suffix)  # cat.wav  cat  .wav',
    meaning:
      '`Path` giúp nối đường dẫn bằng dấu `/` an toàn trên Windows/Linux/Mac, tìm file theo mẫu bằng `.glob("*.wav")`, lấy tên không đuôi (`.stem`) và đuôi file (`.suffix`).',
    beginnerGotcha:
      'Khác với `os.path.join("a", "b")`, phép nối `"a" / "b"` chỉ chạy khi vế trái là đối tượng `Path`, không chạy với chuỗi `str`.',
  },
  {
    id: 'fc-libx-json',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'json.dump / json.load (Lưu config & metric)',
    signature: 'json.dump(data, f, indent=2)  ·  data = json.load(f)',
    exampleFromNotebook:
      'import json\nmetrics = {"acc": 0.91, "f1": 0.89}\nwith open("metrics.json", "w", encoding="utf-8") as f:\n    json.dump(metrics, f, indent=2)\n\nwith open("metrics.json", "r", encoding="utf-8") as f:\n    loaded = json.load(f)   # {"acc": 0.91, "f1": 0.89}',
    meaning:
      'Dùng để lưu dictionary/list (như tham số train, điểm đánh giá) ra file văn bản `.json` dễ đọc và nạp lại sau.',
    beginnerGotcha:
      'Nhớ phân biệt: `dump`/`load` làm việc với **file**; `dumps`/`loads` (có chữ `s` = string) làm việc với **chuỗi str**.',
  },
  {
    id: 'fc-libx-random-time',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'random (seed, choice, shuffle) & time.time()',
    signature: 'random.seed(42)  ·  random.shuffle(list)  ·  t0 = time.time()',
    exampleFromNotebook:
      'import random, time\nrandom.seed(42)                  # cố định kết quả ngẫu nhiên\nitems = [1, 2, 3, 4]\nrandom.shuffle(items)            # xáo trộn trực tiếp items\n\nt0 = time.time()\n# ... chạy huấn luyện ...\nprint(f"Elapsed: {time.time() - t0:.2f}s")',
    meaning:
      '`random.seed(42)` giúp kết quả ngẫu nhiên lặp lại y hệt mỗi lần chạy; `time.time()` lấy mốc thời gian tính bằng giây để đo thời gian chạy một epoch hoặc cell.',
    beginnerGotcha:
      '`random.shuffle(items)` sửa trực tiếp list gốc và trả về `None` — không viết `items = random.shuffle(items)`.',
  },
  {
    id: 'fc-libx-collections',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'collections: Counter & defaultdict',
    signature: 'Counter(items)  ·  defaultdict(list)',
    exampleFromNotebook:
      'from collections import Counter, defaultdict\nlabels = ["cat", "dog", "cat", "cat"]\nprint(Counter(labels))            # Counter({"cat": 3, "dog": 1})\n\ngroups = defaultdict(list)\ngroups["cat"].append("img1.jpg")  # tự tạo [] nếu key chưa có',
    meaning:
      '`Counter` đếm tần suất xuất hiện của từng phần tử trong 1 dòng. `defaultdict(list)` tự khởi tạo `[]` khi truy cập key mới thay vì báo `KeyError`.',
    beginnerGotcha:
      'Đừng dùng dict thường `{}` rồi gọi `d[k].append(...)` khi chưa kiểm tra `k in d`, vì sẽ gặp KeyError.',
  },
  {
    id: 'fc-libx-warnings-re',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'warnings & re (Regex cơ bản)',
    signature: 'warnings.filterwarnings("ignore")  ·  re.findall(pattern, text)',
    exampleFromNotebook:
      'import warnings, re\nwarnings.filterwarnings("ignore")  # ẩn cảnh báo dài khi in output\n\ntext = "fold3_epoch12_acc0.91.pt"\nnums = re.findall(r"\\d+", text)     # ["3", "12", "0", "91"]  (mọi cụm chữ số)',
    meaning:
      '`warnings.filterwarnings("ignore")` tắt các cảnh báo không nghiêm trọng cho log gọn gàng. `re.findall(r"\\d+", text)` trích các cụm ký tự theo mẫu từ tên file hoặc văn bản.',
    beginnerGotcha:
      'Luôn đặt tiền tố `r"..."` (raw string) trước regex để Python không hiểu nhầm dấu `\\` thành ký tự thoát.',
  },
  {
    id: 'fc-libx-tqdm',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'tqdm (Thanh tiến độ vòng lặp)',
    signature: 'for batch in tqdm(loader, desc="Train"): ...',
    exampleFromNotebook:
      'from tqdm import tqdm\nfor x, y in tqdm(train_loader, desc="Epoch 1"):\n    ...  # hiện thanh: Epoch 1: 100%|████████| 50/50 [00:12<00:00]',
    meaning:
      'Bọc bất kỳ vòng lặp nào (list, `range`, `DataLoader`) trong `tqdm(...)` để hiển thị thanh phần trăm, tốc độ và thời gian còn lại ước tính.',
    beginnerGotcha:
      'Không in quá nhiều `print(...)` bên trong vòng lặp `tqdm` vì sẽ làm thanh tiến độ bị lặp dòng.',
  },
  {
    id: 'fc-libx-argparse',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'argparse (Tham số dòng lệnh cho file .py)',
    signature: 'parser = argparse.ArgumentParser()  ·  parser.add_argument("--lr", type=float)',
    exampleFromNotebook:
      'import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument("--epochs", type=int, default=10)\nparser.add_argument("--lr", type=float, default=1e-3)\nargs = parser.parse_args()\n# Chạy: python train.py --epochs 20 --lr 3e-4  -> args.epochs=20, args.lr=0.0003',
    meaning:
      'Cho phép truyền cấu hình (`--epochs`, `--lr`, `--data_dir`) ngay khi chạy script `python train.py` mà không phải mở code sửa tay.',
    beginnerGotcha:
      'Trong notebook `.ipynb`, gọi `parser.parse_args()` không đối số có thể lỗi do Jupyter tự truyền cờ nội bộ `-f`.',
  },
  {
    id: 'fc-libx-pil-tv',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'PIL.Image & torchvision.transforms',
    signature: 'Image.open(path).convert("RGB")  ·  transforms.Compose([...])',
    exampleFromNotebook:
      'from PIL import Image\nfrom torchvision import transforms\n\nimg = Image.open("cat.jpg").convert("RGB")\ntf = transforms.Compose([\n    transforms.Resize((224, 224)),\n    transforms.ToTensor(),          # đổi sang Tensor (3, 224, 224), chia 255 về [0, 1]\n])\ntensor = tf(img)',
    meaning:
      'Cặp đôi chuẩn cho bài toán ảnh PyTorch: `PIL.Image.open` đọc file ảnh, `Compose` xâu chuỗi các bước đổi kích thước/chuẩn hóa và chuyển sang Tensor `(C, H, W)`.',
    beginnerGotcha:
      'Nhớ gọi `.convert("RGB")` để tránh lỗi số kênh khi gặp ảnh xám (1 kênh) hoặc PNG có kênh trong suốt RGBA (4 kênh).',
  },
];

export const STDLIB_UTILS_MCQS: McqQuestion[] = [
  {
    id: 'mcq-libx-std-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-libx-random-time'],
    prompt: 'Dòng code `items = random.shuffle(items)` gây ra lỗi/kết quả bất ngờ gì?',
    options: [
      '`items` trở thành `None`',
      'List được nhân đôi kích thước',
      'Tạo ra một `tuple` cố định',
      'List được sắp xếp tăng dần',
    ],
    correctIndex: 0,
    explanation: '`random.shuffle(items)` xáo trộn tại chỗ (in-place) và trả về `None`, nên không gán ngược lại vào `items`.',
  },
  {
    id: 'mcq-libx-std-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-libx-json'],
    prompt: 'Sự khác nhau giữa `json.dump()` và `json.dumps()` là gì?',
    options: [
      '`dump` chỉ lưu số nguyên, `dumps` lưu số thực',
      '`dump` ghi ra file, còn `dumps` trả về chuỗi JSON',
      '`dumps` nhanh gấp đôi nên dùng để ghi trực tiếp file',
      'Hai hàm hoàn toàn giống hệt nhau về đầu ra',
    ],
    correctIndex: 1,
    explanation: 'Chữ `s` ở cuối `dumps` / `loads` nghĩa là **string**: thao tác trên chuỗi JSON trong bộ nhớ thay vì file trên đĩa.',
  },
  {
    id: 'mcq-libx-std-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-libx-collections'],
    prompt: 'Kết quả của `Counter(["cat", "dog", "cat", "cat"])` là gì?',
    options: [
      '`["cat", "dog"]`',
      '`Counter({"cat": 2, "dog": 2})`',
      '`Counter({"cat": 3, "dog": 1})`',
      '`Counter({"cat": 1, "dog": 3})`',
    ],
    correctIndex: 2,
    explanation: '`Counter` đếm số lần xuất hiện của từng phần tử: `"cat"` có 3 lần, `"dog"` có 1 lần.',
  },
  {
    id: 'mcq-libx-std-4',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-argparse'],
    prompt: 'Mục đích chính của `argparse.ArgumentParser()` trong file `train.py` là gì?',
    options: [
      'Chuyển mô hình PyTorch sang định dạng ONNX',
      'Tự động vẽ biểu đồ `loss` sau mỗi epoch',
      'Đọc nhanh file `.csv` lớn hơn `pandas.read_csv`',
      'Đọc các tùy chọn dòng lệnh khi chạy script Python',
    ],
    correctIndex: 3,
    explanation: '`argparse` cho phép thay đổi cấu hình huấn luyện trực tiếp từ terminal khi chạy `python train.py --epochs 20 --lr 3e-4`.',
  },
  {
    id: 'mcq-libx-std-5',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-libx-pil-tv'],
    prompt: 'Vì sao khi đọc ảnh bằng Pillow cho mạng CNN 3 kênh màu, người ta thường viết `Image.open(path).convert("RGB")`?',
    options: [
      'Để mọi ảnh đều có đúng 3 kênh màu RGB',
      'Để nén dung lượng file ảnh xuống 1/10 trên đĩa',
      'Để đổi định dạng file từ `.png` sang `.jpg`',
      'Vì `Image.open` trả về âm thanh nếu thiếu lệnh này',
    ],
    correctIndex: 0,
    explanation: 'Tập ảnh thực tế có thể lẫn ảnh xám (1 kênh) hoặc PNG trong suốt (4 kênh); `.convert("RGB")` ép tất cả về đúng 3 kênh.',
  },
];

export const STDLIB_UTILS_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-libx-std-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-path-os'],
    prompt: 'Tìm tất cả các file có đuôi `.wav` trong thư mục `folder` (đối tượng `Path`):',
    codeTemplate: 'files = list(folder.___BLANK___("*.wav"))',
    answer: 'glob',
    choices: ['glob', 'find', 'search', 'list'],
    hint: 'Phương thức của `pathlib.Path` tìm file theo mẫu wildcard `*.wav`.',
    explanation: '`folder.glob("*.wav")` duyệt mọi file khớp mẫu `.wav` trong thư mục `folder`.',
  },
  {
    id: 'fb-libx-std-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-collections'],
    prompt: 'Tạo dictionary tự động khởi tạo list rỗng `[]` khi gặp key mới:',
    codeTemplate: 'groups = ___BLANK___(list)',
    answer: 'defaultdict',
    choices: ['defaultdict', 'Counter', 'dict', 'OrderedDict'],
    hint: 'Lớp trong module `collections` nhận kiểu mặc định làm đối số.',
    explanation: '`defaultdict(list)` tự động tạo `[]` khi truy cập một key chưa tồn tại, tránh lỗi `KeyError`.',
  },
  {
    id: 'fb-libx-std-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-tqdm'],
    prompt: 'Bọc `train_loader` để hiển thị thanh tiến độ khi duyệt batch:',
    codeTemplate: 'for x, y in ___BLANK___(train_loader, desc="Train"):\n    pass',
    answer: 'tqdm',
    choices: ['tqdm', 'enumerate', 'zip', 'range'],
    hint: 'Thư viện hiển thị thanh tiến độ phổ biến nhất trong Python ML/DL.',
    explanation: '`tqdm(iterable, desc=...)` in thanh phần trăm, số bước/giây và ETA trực tiếp trên terminal/notebook.',
  },
];
