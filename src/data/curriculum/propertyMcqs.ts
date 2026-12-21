import type { McqQuestion } from './types';

/**
 * Sololearn-style property & multi-select MCQs ("Chọn tất cả đáp án đúng")
 * with concise, structurally balanced propositions across Chặng 0 → 7.
 */
export const PROPERTY_MCQS: McqQuestion[] = [
  // === CHẶNG 0 ===
  {
    id: 'mcq-prop-py-fn',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z00-def-return'],
    prompt: 'Chọn tất cả các phát biểu đúng về hàm `def` và lệnh `return` trong Python:',
    options: [
      'Hàm dùng `return` trả về giá trị cho biến gán',
      'Hàm thiếu `return` luôn trả về giá trị `None`',
      'Lệnh `print()` bên trong hàm tự động trả về số',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Chỉ `return` mới đưa kết quả về cho nơi gọi. Nếu không có `return`, kể cả khi có `print()`, hàm vẫn trả về `None`.',
  },
  {
    id: 'mcq-prop-py-tuple',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-tuple'],
    prompt: 'Chọn tất cả các tính chất đúng của `tuple` trong Python:',
    options: [
      'Không thể gán sửa phần tử bên trong tại chỗ',
      'Truy cập được phần tử bằng chỉ mục `[0]`',
      'Thay đổi kích thước bằng hàm `.append()`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`tuple` đọc phần tử qua `[index]` như `list`, nhưng bất biến (immutable) nên không sửa phần tử hay dùng `.append()`.',
  },
  {
    id: 'mcq-prop-py-exc',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-exceptions'],
    prompt: 'Chọn tất cả các tính chất đúng về `try / except / finally` trong Python:',
    options: [
      'Khối `except` chỉ chạy khi `try` gặp lỗi',
      'Khối `finally` luôn chạy dù có lỗi hay không',
      'Khối `else` chỉ chạy khi `try` phát sinh lỗi',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`except` bắt lỗi từ `try`; `finally` chạy trong mọi trường hợp để dọn dẹp; còn `else` chỉ chạy khi `try` không lỗi.',
  },
  {
    id: 'mcq-prop-py-props',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-property', 'fc-pyi-cls-static'],
    prompt: 'Chọn tất cả các phát biểu đúng về `@property` và `@classmethod`:',
    options: [
      '`@property` đọc được như thuộc tính không dấu `()`',
      '`@classmethod` nhận lớp hiện tại làm tham số `cls`',
      '`@staticmethod` luôn bắt buộc có tham số `self`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`@property` truy cập không cần `()`, `@classmethod` nhận `cls`, còn `@staticmethod` không nhận cả `self` lẫn `cls`.',
  },

  // === CHẶNG 1: NUMPY & VIZ ===
  {
    id: 'mcq-prop-np-slice',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-np-slice2d'],
    prompt: 'Chọn tất cả các phát biểu đúng về cắt mảng 2D và Boolean Mask trong NumPy:',
    options: [
      '`arr[r, c]` lấy theo thứ tự hàng trước cột sau',
      '`arr[arr > 0]` trả về mảng các số thỏa điều kiện',
      '`arr[0:2, :]` lấy đủ 3 hàng đầu tiên của bảng',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Trong NumPy 2D, trục `0` là hàng và trục `1` là cột; `0:2` chỉ lấy hàng `0` và `1` (2 hàng, dừng trước `2`).',
  },
  {
    id: 'mcq-prop-np-bcast',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-np-broadcast'],
    prompt: 'Chọn tất cả các phép toán hợp lệ nhờ cơ chế Broadcasting của NumPy:',
    options: [
      'Cộng 1 số đơn với toàn bộ ma trận 2 chiều',
      'Trừ vector hàng `(1, 4)` khỏi ma trận `(50, 4)`',
      'Cộng trực tiếp mảng `(3, 2)` với mảng `(4, 5)`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Broadcasting tự giãn kích thước bằng `1` hoặc số vô hướng; `(3, 2)` và `(4, 5)` lệch cả hai chiều nên sẽ lỗi `ValueError`.',
  },
  {
    id: 'mcq-prop-np-keepdims',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-np2-keepdims'],
    prompt: 'Cho mảng `m` có shape `(10, 4)`. Chọn tất cả các kết quả đúng khi dùng `keepdims=True`:',
    options: [
      '`m.mean(axis=1, keepdims=True)` có shape `(10, 1)`',
      '`m.mean(axis=0, keepdims=True)` có shape `(1, 4)`',
      'Luôn trả về mảng 1 chiều có shape `(10,)`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`keepdims=True` giữ lại chiều vừa gộp ở kích thước `1` để có thể trừ/chia broadcasting trực tiếp với ma trận ban đầu.',
  },
  {
    id: 'mcq-prop-viz-mpl',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-mpl-plot'],
    prompt: 'Chọn tất cả các lệnh đúng để trang trí đồ thị Matplotlib:',
    options: [
      '`ax.set(title="...", xlabel="...")` đặt nhãn gọn',
      '`ax.legend()` chỉ hiện nhãn khi vẽ có `label=`',
      '`fig.savefig(...)` bắt buộc gọi sau `plt.show()`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`plt.show()` đóng figure hiện tại nên `savefig` luôn phải đặt TRƯỚC `plt.show()`.',
  },

  // === CHẶNG 2–3: PYTHON BRIDGE & PANDAS ===
  {
    id: 'mcq-prop-py-scinot',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-beg-scinot'],
    prompt: 'Chọn tất cả các cặp viết giá trị BẰNG NHAU trong Python:',
    options: [
      '`1e-3` và `0.001`',
      '`1e-6` và `0.000001`',
      '`3e-4` và `0.003`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`1e-3 = 0.001` và `1e-6 = 0.000001`; còn `3e-4` bằng `0.0003` (4 chữ số thập phân, không phải `0.003`).',
  },
  {
    id: 'mcq-prop-pd-mask',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'confusable',
    prerequisites: ['fc-pd-isin-notna'],
    prompt: 'Chọn tất cả các biểu thức lọc Series Pandas HỢP LỆ (không báo lỗi Ambiguous truth value):',
    options: [
      '`df["AGE"].notna() & (df["AGE"] >= 18)`',
      '`~df["COW"].isin([8, 9])`',
      '`df["AGE"].notna() and (df["AGE"] >= 18)`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Trong Pandas bắt buộc dùng toán tử từng phần tử `&`, `|`, `~` và bọc từng vế trong ngoặc; dùng `and`/`or`/`not` sẽ báo lỗi.',
  },
  {
    id: 'mcq-prop-pd-clean',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-gen-fillna-drop'],
    prompt: 'Chọn tất cả các phát biểu đúng về làm sạch dữ liệu thiếu trong Pandas:',
    options: [
      '`.fillna(val)` giữ lại các hàng và thay ô thiếu',
      '`.dropna()` xóa bỏ các hàng chứa giá trị `NaN`',
      '`.drop(columns=[...])` tự sửa bảng mà không cần gán',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`.fillna` giữ hàng, `.dropna` bỏ hàng chứa `NaN`, còn `.drop(...)` mặc định trả về bảng mới nên cần gán `df = df.drop(...)`.',
  },

  // === CHẶNG 4: SKLEARN ===
  {
    id: 'mcq-prop-skl-leak',
    notebookId: 'shared',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'spot_bug',
    prerequisites: ['fc-beg-splits', 'fc-sk-split'],
    prompt: 'Chọn tất cả các thao tác ĐÚNG quy tắc tránh rò rỉ dữ liệu (Data Leakage):',
    options: [
      'Chia tập `train / test` trước mọi bước biến đổi',
      'Chỉ gọi `.fit()` hoặc `.fit_transform()` trên `train`',
      'Gọi `.fit(X_test)` để chuẩn hóa sát với đề thi thật',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Không bao giờ gọi `.fit()` trên tập `test`; chỉ được dùng `.transform(X_test)` theo tham số đã học từ `train`.',
  },
  {
    id: 'mcq-prop-skl-coltrans',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-gen-coltransformer'],
    prompt: 'Chọn tất cả các lợi ích khi gom `ColumnTransformer` và model vào một `Pipeline`:',
    options: [
      'Áp phép biến đổi riêng cho cột số và cột chữ',
      'Tránh rò rỉ dữ liệu khi chạy `GridSearchCV` chéo',
      'Loại bỏ hoàn toàn nhu cầu chia tập `train / test`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`ColumnTransformer` xử lý từng nhóm cột; bọc chung trong `Pipeline` giúp `GridSearchCV` fit lại bộ biến đổi đúng trong từng fold CV.',
  },

  // === CHẶNG 5: LIBROSA ===
  {
    id: 'mcq-prop-lib-mel',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    questionType: 'concept',
    prerequisites: ['fc-lib-mel'],
    prompt: 'Chọn tất cả các tác dụng đúng trong chuỗi `melspectrogram` → `power_to_db` → `Z-score`:',
    options: [
      '`melspectrogram` biến sóng 1D thành bảng 2 chiều',
      '`power_to_db` thu hẹp biên độ số quá lớn/nhỏ về dB',
      '`Z-score` tự động cắt ngắn thời lượng file âm thanh',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`melspectrogram` đổi sang 2D tần số × thời gian, `power_to_db` nén thang năng lượng, còn việc cố định thời lượng do `fix_length` làm.',
  },
  {
    id: 'mcq-prop-lib-aug',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    questionType: 'spot_bug',
    prerequisites: ['fc-lib-aug'],
    prompt: 'Chọn tất cả các nguyên tắc đúng khi dùng Data Augmentation cho bài toán âm thanh:',
    options: [
      'Chỉ áp dụng trên tập huấn luyện (`train`)',
      'Cắt lại độ dài chuẩn sau khi chạy `time_stretch`',
      'Bật augmentation cho cả tập `test` để tăng điểm',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      'Augmentation chỉ dùng khi huấn luyện để tăng đa dạng; tập validation/test phải giữ nguyên dữ liệu sạch.',
  },

  // === CHẶNG 6: PYTORCH ===
  {
    id: 'mcq-prop-pt-cnn',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-pt-convblock', 'fc-pt-gap'],
    prompt: 'Chọn tất cả các phát biểu đúng về lớp `Conv2d` và `AdaptiveAvgPool2d((1, 1))`:',
    options: [
      'Tensor ảnh đi vào `Conv2d` có 4 chiều `[B, C, H, W]`',
      '`AdaptiveAvgPool2d((1, 1))` nén chiều `(H, W)` về `1×1`',
      '`Conv2d` bắt buộc ảnh màu RGB có đúng 3 kênh',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`Conv2d` nhận mọi số kênh `in_channels` (như `1` kênh spectrogram hoặc `3` kênh RGB); `AdaptiveAvgPool2d((1, 1))` nén không gian về `(B, C, 1, 1)`.',
  },
  {
    id: 'mcq-prop-pt-logit',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-logit-softmax'],
    prompt: 'Chọn tất cả các phát biểu đúng về `logits` và `Softmax` khi phân loại 10 lớp:',
    options: [
      '`logits` là điểm thô trước khi đổi sang xác suất',
      'Tổng các giá trị sau `Softmax` theo `dim=1` bằng `1.0`',
      '`CrossEntropyLoss` yêu cầu gọi `Softmax` trước đó',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`CrossEntropyLoss` đã tích hợp sẵn LogSoftmax bên trong nên phải truyền thẳng `logits` thô, không gọi `Softmax` trước.',
  },

  // === CHẶNG 7: STDLIB & UTILS ===
  {
    id: 'mcq-prop-std-seed',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-libx-random-time', 'fc-libx-path-os'],
    prompt: 'Chọn tất cả các phát biểu đúng về `pathlib.Path` và `random.seed`:',
    options: [
      'Nối đường dẫn gọn bằng toán tử `/` trên `Path`',
      'Cố định `random.seed(42)` giúp lặp lại kết quả giống nhau',
      '`random.shuffle(arr)` trả về list mới đã xáo trộn',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`Path` nối thư mục bằng `/`; `random.seed` cố định chuỗi ngẫu nhiên; còn `random.shuffle(arr)` sửa tại chỗ và trả về `None`.',
  },
];
