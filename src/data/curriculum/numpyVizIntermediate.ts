import type { CellWalkthrough, FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Chặng 1 (Intermediate):
 * - Bài 1.2: NumPy Intermediate (view vs copy, np.where, np.unique, np.clip, keepdims, * vs @, expand_dims/squeeze)
 * - Mở rộng Bài 1.3: Matplotlib & Seaborn (scatter/imshow, tick_params/savefig, boxplot/barplot/hue + Walkthrough)
 */

// === BÀI 1.2: NUMPY INTERMEDIATE ===
export const NUMPY_INT_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-np2-view-copy',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'NumPy: Slice là View (chung bộ nhớ) vs .copy()',
    signature: 'sub = arr[:2] (view)  ·  safe = arr[:2].copy() (bản sao)',
    exampleFromNotebook:
      'arr = np.array([10, 20, 30])\nsub = arr[:2]\nsub[0] = 999\nprint(arr)         # [999, 20, 30]  <- mảng gốc BỊ SỬA THEO!\n\nsafe = arr[:2].copy()\nsafe[0] = -1\nprint(arr)         # [999, 20, 30]  <- an toàn',
    meaning:
      'Khác với Python `list` (slice tạo bản sao mới), slice của NumPy trả về một **view** trỏ chung vùng nhớ với mảng gốc để tiết kiệm RAM. Muốn tách rời hoàn toàn phải gọi `.copy()`.',
    beginnerGotcha:
      'Bug rất khó tìm: sửa `sub[0]` trong hàm tiền xử lý làm hỏng luôn mảng `X_train` gốc nếu quên `.copy()`.',
  },
  {
    id: 'fc-np2-where',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'np.where(condition, x, y)',
    signature: 'np.where(cond, value_if_true, value_if_false)',
    exampleFromNotebook:
      'scores = np.array([45, 72, 90, 50])\nlabels = np.where(scores >= 50, "Pass", "Fail")\nprint(labels)   # ["Fail" "Pass" "Pass" "Pass"]\n\n# Dùng 1 đối số để lấy vị trí index thỏa điều kiện:\nidx = np.where(scores >= 70)[0]   # [1 2]',
    meaning:
      'Là phiên bản `if/else` chạy cùng lúc trên toàn bộ mảng NumPy mà không cần viết vòng `for`.',
    beginnerGotcha:
      'Khi gọi `np.where(cond)` chỉ 1 đối số, nó trả về **tuple** các mảng index nên thường phải viết `[0]` ở cuối cho mảng 1D.',
  },
  {
    id: 'fc-np2-unique',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'np.unique(..., return_counts=True)',
    signature: 'vals, counts = np.unique(arr, return_counts=True)',
    exampleFromNotebook:
      'y = np.array([0, 1, 0, 0, 2, 1])\nvals, counts = np.unique(y, return_counts=True)\nprint(vals)     # [0 1 2]\nprint(counts)   # [3 2 1]  (lớp 0 có 3 mẫu, lớp 1 có 2, lớp 2 có 1)',
    meaning:
      'Tìm các giá trị duy nhất đã sắp xếp tăng dần; bật `return_counts=True` để đếm luôn số lần xuất hiện của từng nhãn (tương tự `value_counts()` trong Pandas).',
    beginnerGotcha:
      'Không có `return_counts=True` hàm chỉ trả về 1 mảng `vals` duy nhất; viết `vals, counts = np.unique(y)` sẽ gây ValueError.',
  },
  {
    id: 'fc-np2-clip',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'np.clip(arr, min_val, max_val)',
    signature: 'np.clip(arr, a_min, a_max)',
    exampleFromNotebook:
      'probs = np.array([-0.1, 0.2, 0.8, 1.3])\nsafe = np.clip(probs, 0.0, 1.0)\nprint(safe)   # [0.  0.2 0.8 1. ]',
    meaning:
      'Ép mọi giá trị nhỏ hơn `a_min` thành `a_min` và lớn hơn `a_max` thành `a_max`. Rất hay dùng để tránh log(0), giới hạn outlier hoặc kẹp pixel ảnh trong `[0, 255]`.',
    beginnerGotcha:
      '`np.clip` không xóa phần tử vượt ngưỡng — nó giữ nguyên kích thước mảng và kẹp giá trị về 2 đầu biên.',
  },
  {
    id: 'fc-np2-keepdims',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'keepdims=True (Giữ chiều khi gộp)',
    signature: 'arr.mean(axis=1, keepdims=True)',
    exampleFromNotebook:
      'm = np.array([[10, 20], [30, 50]])   # shape (2, 2)\nrow_mean = m.mean(axis=1)            # shape (2,)    -> [15, 40]\nrow_keep = m.mean(axis=1, keepdims=True)  # shape (2, 1) -> [[15], [40]]\n\n# Trừ trung bình từng hàng cực gọn nhờ broadcasting:\ncentered = m - row_keep              # [[-5, 5], [-10, 10]]',
    meaning:
      'Mặc định `.mean(axis=1)` làm biến mất trục 1 (`(2, 2)` → `(2,)`). Bật `keepdims=True` giữ lại trục 1 bằng kích thước `1` (`(2, 1)`) để broadcasting trừ đúng từng hàng.',
    beginnerGotcha:
      'Nếu viết `m - m.mean(axis=1)` với shape `(2, 2) - (2,)`, NumPy sẽ trừ theo **cột** (sai ý!) thay vì trừ theo hàng.',
  },
  {
    id: 'fc-np2-matmul',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Phép nhân * (element-wise) vs @ (matrix multiply)',
    signature: 'A * B (từng ô)  ·  A @ B (nhân ma trận)',
    exampleFromNotebook:
      'A = np.array([[1, 2], [3, 4]])  # (2, 2)\nB = np.array([[5, 6], [7, 8]])  # (2, 2)\nprint(A * B)   # [[5, 12], [21, 32]]   (nhân từng vị trí tương ứng)\nprint(A @ B)   # [[19, 22], [43, 50]]  (nhân ma trận hàng × cột)',
    meaning:
      '`*` nhân hai phần tử cùng vị trí `(i, j)`. `@` (hoặc `np.matmul`) là phép nhân ma trận đại số tuyến tính — lõi của tầng Linear trong Neural Network (`X @ W + b`).',
    beginnerGotcha:
      'Với nhân ma trận `A @ B`, số cột của `A` bắt buộc bằng số hàng của `B`: `(m, k) @ (k, n)` → `(m, n)`.',
  },
  {
    id: 'fc-np2-dims',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'np.expand_dims & np.squeeze (Thêm / bỏ chiều 1)',
    signature: 'np.expand_dims(x, axis=0)  ·  np.squeeze(x)',
    exampleFromNotebook:
      'img = np.zeros((28, 28))           # shape (28, 28)\nbatch = np.expand_dims(img, axis=0)# shape (1, 28, 28)\nback  = np.squeeze(batch)          # shape (28, 28)  (bỏ mọi chiều = 1)',
    meaning:
      '`expand_dims` chèn thêm 1 chiều có kích thước `1` (tương đương `.unsqueeze()` trong PyTorch). `squeeze` loại bỏ các chiều kích thước `1` dư thừa.',
    beginnerGotcha:
      'Gọi `np.squeeze(x)` không truyền `axis=` có thể vô tình xóa luôn chiều `batch=1` khi dự đoán 1 ảnh duy nhất.',
  },
];

export const NUMPY_INT_MCQS: McqQuestion[] = [
  {
    id: 'mcq-np2-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-np2-view-copy'],
    prompt: 'Cho `a = np.array([1, 2, 3])`, `b = a[:2]`, `b[0] = 99`. Giá trị của `a` sau đó là gì?',
    options: [
      '`array([99, 2, 3])`',
      '`array([1, 2, 3])`',
      '`array([99, 2])`',
      'Lỗi `ValueError`',
    ],
    correctIndex: 0,
    explanation: 'Trong NumPy, slicing tạo ra một view trỏ chung dữ liệu với `a`. Muốn tách rời phải gọi `a[:2].copy()`.',
  },
  {
    id: 'mcq-np2-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-np2-where'],
    prompt: 'Kết quả của `np.where(np.array([10, 60, 40]) >= 50, 1, 0)` là gì?',
    options: [
      '`array([10, 60, 40])`',
      '`array([0, 1, 0])`',
      '`(array([1]),)`',
      '`array([1, 0, 1])`',
    ],
    correctIndex: 1,
    explanation: 'Chỉ phần tử `60` thỏa `>= 50` nên nhận `1`; `10` và `40` nhận `0` → `[0, 1, 0]`.',
  },
  {
    id: 'mcq-np2-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-np2-keepdims'],
    prompt: 'Cho `m` có shape `(2, 2)`. Để trừ trung bình của **từng hàng** cho chính hàng đó, cách viết nào ĐÚNG?',
    options: [
      '`m - m.mean(axis=0)`',
      '`m - m.mean()`',
      '`m - m.mean(axis=1, keepdims=True)`',
      '`m - m.mean(axis=1)`',
    ],
    correctIndex: 2,
    explanation: '`keepdims=True` giữ shape `(2, 1)` để broadcasting trừ dọc theo từng hàng. Nếu thiếu `keepdims=True`, `(2, 2) - (2,)` sẽ trừ theo cột.',
  },
  {
    id: 'mcq-np2-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-np2-matmul'],
    prompt: 'Cho ma trận `X` có shape `(32, 128)` và `W` có shape `(128, 10)`. Shape của `X @ W` là gì?',
    options: [
      '`(128, 128)`',
      '`(32, 128)`',
      'Lỗi shape không khớp',
      '`(32, 10)`',
    ],
    correctIndex: 3,
    explanation: 'Nhân ma trận `(m, k) @ (k, n)` cho kết quả `(m, n)`: `(32, 128) @ (128, 10)` → `(32, 10)`.',
  },
  {
    id: 'mcq-np2-5',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-np2-dims'],
    prompt: 'Khi dự đoán 1 ảnh có shape `(1, 1, 28, 28)` (batch=1), gọi `np.squeeze(x)` không có `axis=` gây hệ quả gì?',
    options: [
      'Xóa cả chiều 1 thành `(28, 28)`',
      'Giữ nguyên shape `(1, 1, 28, 28)`',
      'Báo lỗi `TypeError` do có 2 chiều 1',
      'Đổi ảnh sang 3 kênh màu `(3, 28, 28)`',
    ],
    correctIndex: 0,
    explanation: '`np.squeeze(x)` mặc định bỏ **tất cả** chiều có độ dài 1, nên dễ làm mất chiều batch=1 khi inference.',
  },
];

export const NUMPY_INT_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-np2-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-np2-clip'],
    prompt: 'Kẹp mọi giá trị của `probs` nằm trong đoạn `[0.0, 1.0]`:',
    codeTemplate: 'safe = np.___BLANK___(probs, 0.0, 1.0)',
    answer: 'clip',
    choices: ['clip', 'clamp', 'cut', 'mask'],
    hint: 'Phương thức cắt gọn hai đầu biên trong NumPy (khác với tên `clamp` ở PyTorch).',
    explanation: '`np.clip(arr, a_min, a_max)` giới hạn hai đầu biên mà giữ nguyên kích thước mảng.',
  },
  {
    id: 'fb-np2-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-np2-unique'],
    prompt: 'Lấy cả danh sách nhãn duy nhất và số lượng từng nhãn trong mảng `y`:',
    codeTemplate: 'vals, counts = np.unique(y, ___BLANK___=True)',
    answer: 'return_counts',
    choices: ['return_counts', 'counts', 'count_values', 'with_counts'],
    hint: 'Tham số boolean bắt đầu bằng `return_`.',
    explanation: '`return_counts=True` khiến `np.unique` trả về cặp `(vals, counts)`.',
  },
];

// === MỞ RỘNG BÀI 1.3: MATPLOTLIB & SEABORN ĐẦY ĐỦ HƠN ===
export const VIZ_INT_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-viz2-scatter-imshow',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Matplotlib: ax.scatter & ax.imshow',
    signature: 'ax.scatter(x, y, alpha=0.5)  ·  ax.imshow(img, cmap="gray")',
    exampleFromNotebook:
      'fig, axes = plt.subplots(1, 2, figsize=(9, 4))\naxes[0].scatter(df["age"], df["income"], alpha=0.4)   # biểu đồ điểm 2D\naxes[1].imshow(spec_2d, cmap="magma", aspect="auto")  # ảnh 2D / spectrogram\nplt.tight_layout()',
    meaning:
      '`scatter` vẽ từng cặp `(x, y)` để xem mối liên hệ 2 biến số (`alpha` chỉnh độ trong suốt). `imshow` hiển thị mảng 2D/3D dạng hình ảnh (như ảnh xám, ảnh RGB, Mel-Spectrogram).',
    beginnerGotcha:
      'PyTorch lưu ảnh dạng `(C, H, W)`, còn `plt.imshow` đòi `(H, W, C)` — cần `.permute(1, 2, 0)` trước khi vẽ ảnh màu PyTorch.',
  },
  {
    id: 'fc-viz2-ticks-save',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'tick_params(rotation=45) & plt.savefig',
    signature: 'ax.tick_params(axis="x", rotation=45)  ·  plt.savefig("out.png", dpi=150, bbox_inches="tight")',
    exampleFromNotebook:
      'ax.tick_params(axis="x", rotation=45)                 # xoay nhãn dài khỏi đè nhau\nplt.savefig("result.png", dpi=150, bbox_inches="tight")  # lưu file ảnh sắc nét',
    meaning:
      '`rotation=45` xoay nghiêng chữ trục x khi tên lớp dài. `bbox_inches="tight"` trong `savefig` tự mở rộng khung cắt để không bị cụt nhãn khi lưu ra file ảnh.',
    beginnerGotcha:
      'Phải gọi `plt.savefig(...)` **TRƯỚC** `plt.show()`; gọi sau sẽ lưu ra file ảnh trắng trơn.',
  },
  {
    id: 'fc-viz2-box-bar-hue',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Seaborn: boxplot, barplot & tham số hue=',
    signature: 'sns.boxplot(data=df, x="group", y="val", hue="sex")',
    exampleFromNotebook:
      '# boxplot: thấy median (vạch giữa), khoảng IQR (hộp) và outlier (chấm ngoài)\nsns.boxplot(data=df, x="education", y="income", hue="gender")\n\n# barplot: vẽ giá trị trung bình của cột số y theo từng nhóm x\nsns.barplot(data=df, x="education", y="income")',
    meaning:
      '`countplot` chỉ **đếm số dòng**; `barplot` tính **trung bình của cột `y`** theo từng nhóm `x`; `boxplot` cho thấy trung vị và các outlier. `hue=` tách thêm màu theo một cột phân loại phụ.',
    beginnerGotcha:
      'Nhầm `countplot` (không nhận `y`) với `barplot` (cần cả `x` và `y` là cột số).',
  },
];

export const VIZ_INT_MCQS: McqQuestion[] = [
  {
    id: 'mcq-viz2-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-viz2-box-bar-hue'],
    prompt: 'Khi muốn xem **trung vị và các điểm ngoại lai (outlier)** của cột số `"income"` theo từng nhóm `"education"`, nên dùng hàm Seaborn nào?',
    options: [
      '`sns.countplot`',
      '`sns.boxplot`',
      '`sns.heatmap`',
      '`sns.lineplot`',
    ],
    correctIndex: 1,
    explanation: '`sns.boxplot` hiển thị trung vị (đường giữa hộp), tứ phân vị (IQR) và các outlier nằm ngoài râu hộp.',
  },
  {
    id: 'mcq-viz2-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-viz2-ticks-save'],
    prompt: 'Một bạn gọi `plt.show()` rồi mới gọi `plt.savefig("chart.png")`. Kết quả file `chart.png` bị gì?',
    options: [
      'Ảnh rõ nét gấp đôi bình thường',
      'Bị lỗi `FileNotFoundError`',
      'Ảnh trắng trơn do figure đã đóng',
      'Tự động xoay nhãn trục 45 độ',
    ],
    correctIndex: 2,
    explanation: '`plt.show()` reset figure sau khi hiển thị. Luôn gọi `plt.savefig(..., bbox_inches="tight")` trước `plt.show()`.',
  },
  {
    id: 'mcq-viz2-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-libx-mpl-fig'],
    prompt: 'Gọi `fig, ax = plt.subplots(1, 1)` rồi viết `ax[0].plot(x, y)` sẽ gặp lỗi gì?',
    options: [
      '`TypeError` vì `ax` là 1 `Axes` đơn',
      'Vẽ ra 2 biểu đồ chồng lên nhau',
      'Tự tách thành `subplots(1, 2)`',
      'Không lỗi, `ax[0]` luôn chạy được',
    ],
    correctIndex: 0,
    explanation: 'Chỉ khi lưới có ≥ 2 ô (vd `subplots(1, 2)`) thì `axes` mới là mảng để đánh chỉ số `axes[0]`.',
  },
];

export const VIZ_INT_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-viz2-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-viz2-ticks-save'],
    prompt: 'Lưu biểu đồ ra file `"chart.png"` sao cho không bị cắt chữ nhãn trục:',
    codeTemplate: 'plt.savefig("chart.png", dpi=150, ___BLANK___="tight")',
    answer: 'bbox_inches',
    choices: ['bbox_inches', 'tight_layout', 'padding', 'crop'],
    hint: 'Tham số của `savefig` bắt đầu bằng `bbox_`.',
    explanation: '`bbox_inches="tight"` tự cắt vừa khít nội dung kể cả các nhãn xoay nghiêng hoặc tiêu đề dài.',
  },
  {
    id: 'fb-viz2-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-viz2-scatter-imshow'],
    prompt: 'Hiển thị mảng 2D `spec_2d` dạng hình ảnh/phổ tần số trong ô `ax`:',
    codeTemplate: 'ax.___BLANK___(spec_2d, cmap="magma", aspect="auto")',
    answer: 'imshow',
    choices: ['imshow', 'plot', 'scatter', 'bar'],
    hint: 'Tên hàm viết tắt của `image show`.',
    explanation: '`ax.imshow()` vẽ mảng 2D/3D dưới dạng ảnh (heatmap pixel / spectrogram).',
  },
];

export const VIZ_WALKTHROUGHS: CellWalkthrough[] = [
  {
    id: 'wt-viz-complete',
    notebookId: 'general',
    cellIndex: 1,
    title: 'Pipeline vẽ biểu đồ hoàn chỉnh (Matplotlib + Seaborn)',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    prerequisites: ['fc-libx-mpl-fig', 'fc-viz2-ticks-save', 'fc-viz2-box-bar-hue'],
    summary:
      'Mẫu code chuẩn khi khám phá dữ liệu (EDA) trong dự án thực tế: tạo khung 2 ô, vẽ countplot bên trái, boxplot bên phải, xoay nhãn, căn lề và lưu ảnh.',
    lines: [
      {
        lineNumber: 1,
        code: 'fig, axes = plt.subplots(1, 2, figsize=(12, 4))',
        meaning: 'Tạo một khung hình tổng (fig) kích thước 12×4 inch và chia làm 2 ô biểu đồ ngang: axes[0] là ô trái, axes[1] là ô phải.',
        why: 'Thay vì vẽ 2 hình rời rạc khó so sánh, tạo sẵn 1 hàng 2 cột giúp đặt hai biểu đồ cạnh nhau trên cùng một khung ảnh.',
        stateBefore: 'Chưa có khung biểu đồ nào',
        stateAfter: 'fig: 1 tờ giấy 12×4 inch\naxes = [ô_trái, ô_phải]  # axes[0], axes[1]',
        syntaxBreakdown: 'Tuple unpacking: fig (tờ giấy), axes (mảng 2 ô axes[0], axes[1]).',
        dataShapeOrType: '(Figure, ndarray[Axes, Axes])',
      },
      {
        lineNumber: 2,
        code: 'sns.countplot(data=df, x="class_name", hue="split", ax=axes[0])',
        meaning: 'Đếm số dòng dữ liệu của từng lớp (trục x="class_name"), tách màu cột theo tập train/val/test (hue="split") và vẽ vào ô bên trái (ax=axes[0]).',
        why: 'Kiểm tra xem các lớp có bị mất cân bằng số lượng mẫu không và tỷ lệ chia train/val/test giữa các lớp có đều không.',
        stateBefore: 'axes[0] đang là ô trống',
        stateAfter: 'axes[0] hiển thị biểu đồ cột đếm số mẫu từng lớp, mỗi lớp có 3 cột màu (train/val/test)',
        syntaxBreakdown: 'Truyền ax=axes[0] để Seaborn vẽ đúng vào ô trái của Matplotlib.',
        dataShapeOrType: 'Axes plot',
      },
      {
        lineNumber: 3,
        code: 'axes[0].tick_params(axis="x", rotation=45)',
        meaning: 'Xoay nghiêng các nhãn chữ dưới trục X của ô bên trái (axes[0]) góc 45°.',
        why: 'Tên lớp dài (ví dụ "air_conditioner", "street_music") đặt ngang sẽ dính chữ vào nhau; xoay nghiêng 45° giúp đọc rõ từng nhãn.',
        stateBefore: 'Nhãn trục X nằm ngang 0°, đè chữ lên nhau',
        stateAfter: 'Nhãn trục X của axes[0] nghiêng 45°, tách bạch rõ ràng',
        syntaxBreakdown: 'Method gọi trên đúng đối tượng ô trái axes[0].',
      },
      {
        lineNumber: 4,
        code: 'sns.boxplot(data=df, x="class_name", y="duration", ax=axes[1])',
        meaning: 'Vẽ biểu đồ hộp so sánh phân bố thời lượng (y="duration") của từng lớp (x="class_name") vào ô bên phải (ax=axes[1]).',
        why: 'Nhìn nhanh trung vị (median), độ trải dữ liệu (IQR) và các điểm bất thường (outlier) của từng lớp xem có file nào quá ngắn hoặc quá dài bất thường không.',
        stateBefore: 'axes[1] đang là ô trống',
        stateAfter: 'axes[1] hiển thị hộp boxplot phân bố duration cho từng lớp',
        syntaxBreakdown: 'boxplot nhận cả x (nhóm) và y (cột số).',
        dataShapeOrType: 'Axes plot',
      },
      {
        lineNumber: 5,
        code: 'plt.tight_layout()',
        meaning: 'Tự động căn chỉnh khoảng cách giữa các ô biểu đồ và mép hình.',
        why: 'Nếu không gọi hàm này, nhãn số trục Y của ô phải (axes[1]) dễ đè vào phần biểu đồ của ô trái (axes[0]).',
        stateBefore: 'Khoảng đệm mặc định, chữ hai ô có thể sát hoặc đè nhau',
        stateAfter: 'Hai ô biểu đồ tự giãn khoảng cách vừa khít, không đè chữ',
        syntaxBreakdown: 'Hàm căn lề tự động của pyplot.',
      },
      {
        lineNumber: 6,
        code: 'plt.savefig("eda.png", dpi=150, bbox_inches="tight")',
        meaning: 'Xuất toàn bộ khung hình thành file ảnh "eda.png" với độ nét 150 DPI, tự nới mép vừa khít chữ.',
        why: 'Phải gọi savefig TRƯỚC plt.show() vì show() sẽ đóng/làm trống figure hiện tại (gọi sau sẽ ra ảnh trắng). Tham số bbox_inches="tight" tránh bị xén mất phần chữ đã xoay 45°.',
        stateBefore: 'Hình chỉ đang nằm trong RAM',
        stateAfter: 'Đã ghi file "eda.png" xuống ổ đĩa với trọn vẹn nhãn trục',
        syntaxBreakdown: 'bbox_inches="tight" giữ trọn vẹn nhãn xoay nghiêng.',
      },
      {
        lineNumber: 7,
        code: 'plt.show()',
        meaning: 'Hiển thị biểu đồ lên màn hình/notebook và kết thúc phiên vẽ của hình hiện tại.',
        why: 'Đặt ở dòng cuối cùng sau khi đã vẽ, căn lề và lưu file xong.',
        stateBefore: 'Hình đã hoàn thiện và lưu xuống đĩa',
        stateAfter: 'Biểu đồ hiện lên màn hình notebook',
        syntaxBreakdown: 'Luôn đặt cuối cùng sau savefig.',
      },
    ],
  },
];
