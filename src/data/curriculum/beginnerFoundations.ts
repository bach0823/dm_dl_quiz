import { CellWalkthrough, FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Phần bổ sung lấp 4 khoảng trống cho người mới chỉ biết Python cơ bản:
 * 1. Shape, Axis / Dim & Ký hiệu khoa học (1e-6, 3e-4)
 * 2. Method Chaining (chuỗi dấu chấm) & lambda
 * 3. Khái niệm nền ML/DL (Tensor, Train/Val/Test, Batch/Epoch, Logit vs Softmax)
 * 4. Walkthrough cell mở đầu (import, cấu hình) & file .py độc lập
 */

export const BEGINNER_FOUNDATION_FLASHCARDS: FlashcardItem[] = [
  // 1. Shape, Axis/Dim & 1e-6
  {
    id: 'fc-beg-shape',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Kích thước mảng (.shape) — đọc từ 1D đến 4D',
    signature: '1D: (N,)  ·  2D: (H, W)  ·  3D: (C, H, W)  ·  4D: (B, C, H, W)',
    exampleFromNotebook:
      '# 1D (N,) — danh sách N số:\nscores = np.array([7, 8, 9])          # shape: (3,)\n\n# 2D (H, W) — bảng H hàng × W cột:\ntable = np.zeros((5, 3))              # 5 học sinh, 3 môn -> (5, 3)\n\n# 3D (C, H, W) — 1 ảnh có C lớp màu (RGB = 3 lớp):\nimg = np.zeros((3, 28, 28))           # (3, 28, 28)\n\n# 4D (B, C, H, W) — 1 xấp B tấm ảnh (Batch):\nbatch = np.zeros((16, 3, 28, 28))     # 16 ảnh -> (16, 3, 28, 28)',
    meaning:
      'Ý nghĩa từng chữ cái trong .shape:\n• N = số phần tử trong 1 danh sách (dấu phẩy trong (3,) chỉ để Python hiểu đây là tuple 1 phần tử).\n• H (Height) = số hàng, W (Width) = số cột.\n• C (Channel) = số lớp của 1 ảnh (ảnh xám: 1, ảnh màu RGB: 3).\n• B (Batch) = số ảnh gom chung trong 1 lần xử lý.',
    beginnerGotcha:
      'len(arr) chỉ trả về số đầu tiên (ví dụ số hàng hoặc B). Muốn xem đủ mọi chiều, luôn dùng arr.shape.',
  },
  {
    id: 'fc-beg-axis-dim',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'axis=0 / axis=1 (NumPy, Pandas) & dim= (PyTorch)',
    signature: 'axis=0 (gộp theo dọc / từng cột)  ·  axis=1 (gộp theo ngang / từng hàng)',
    exampleFromNotebook:
      'scores = np.array([[8, 9], [6, 7]])  # 2 học sinh (hàng), 2 môn (cột)\n\nscores.mean(axis=0)  # [7.0, 8.0] -> trung bình từng môn (gộp 2 hàng)\nscores.mean(axis=1)  # [8.5, 6.5] -> trung bình từng học sinh (gộp 2 cột)',
    meaning:
      'Trên bảng 2D (số_hàng, số_cột):\n• axis=0 (chiều dọc): đi từ trên xuống dưới, gộp các hàng lại → kết quả còn số_cột giá trị.\n• axis=1 (chiều ngang): đi từ trái sang phải, gộp các cột lại → kết quả còn số_hàng giá trị.\nTrong PyTorch, cùng ý nghĩa nhưng tham số tên là dim= thay vì axis=.',
    beginnerGotcha:
      'Mẹo nhớ nhanh: axis=k nghĩa là "gộp mất chiều thứ k". Mảng (50, 4) gọi .mean(axis=1) sẽ gộp mất số 4, còn lại (50,).',
  },
  {
    id: 'fc-beg-scinot',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Ký hiệu khoa học trong Python (1e-6, 3e-4)',
    signature: 'aeb = a × 10^b   ·   ae-b = a × 10^(-b)',
    exampleFromNotebook:
      '1e-3  # 0.001     (dịch dấu phẩy trái 3 bước)\n3e-4  # 0.0003    (dịch dấu phẩy trái 4 bước)\n1e-6  # 0.000001  (thường cộng vào mẫu số để tránh chia cho 0)',
    meaning:
      'Dùng để viết gọn số rất nhỏ (như tốc độ học learning rate = 3e-4 hoặc số nhỏ epsilon = 1e-6 tránh lỗi chia cho 0) mà không phải đếm từng số 0.',
    beginnerGotcha:
      'Số viết dạng 1e-6 hoặc 1e3 trong Python luôn là kiểu float (số thực), không phải kiểu int.',
  },

  // 2. Method Chaining & lambda
  {
    id: 'fc-beg-chaining',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Method Chaining (Đọc chuỗi dấu chấm)',
    signature: 'obj.step1().step2().step3()',
    exampleFromNotebook:
      '# Ví dụ Python thuần (đọc từ trái sang phải):\n"  Hello World  ".strip().lower().split()\n# Bước 1 .strip() -> "Hello World"\n# Bước 2 .lower() -> "hello world"\n# Bước 3 .split() -> ["hello", "world"]\n\n# Trong Notebook:\ndf.groupby("SCHL").agg(...).reset_index()',
    meaning:
      'Đọc từ TRÁI sang PHẢI: kết quả của bước trước trở thành đầu vào cho bước ngay sau nó.',
    beginnerGotcha:
      'Nếu một bước trả về None (ví dụ list.sort()), chuỗi gọi tiếp phía sau sẽ báo lỗi AttributeError.',
  },
  {
    id: 'fc-beg-lambda',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Hàm ẩn danh (lambda)',
    signature: 'lambda tham_số: biểu_thức_trả_về',
    exampleFromNotebook:
      '# Viết bằng def bình thường:\ndef cong_1(x): return x + 1\n\n# Viết gọn bằng lambda:\ncong_1 = lambda x: x + 1\nprint(cong_1(5))  # 6\n\n# Trong Pandas:\ndf["income"].apply(lambda x: "High" if x > 50000 else "Low")',
    meaning:
      'Viết nhanh một hàm nhỏ chỉ gồm 1 biểu thức ngay tại chỗ mà không cần đặt tên bằng "def". Hay dùng trong .apply() hoặc sorted(..., key=...).',
    beginnerGotcha:
      'Trong lambda không viết được câu lệnh nhiều dòng hay từ khóa "return" — giá trị biểu thức sau dấu ":" tự động được trả về.',
  },

  // 3. Khái niệm nền ML/DL
  {
    id: 'fc-beg-tensor',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    term: 'Python List vs NumPy Array vs PyTorch Tensor',
    signature: 'list (linh hoạt) → np.ndarray (CPU nhanh) → torch.Tensor (GPU + Autograd)',
    exampleFromNotebook:
      'a = [1, 2, 3]                     # list Python thường\nb = np.array([1, 2, 3])           # NumPy array (tính toán nhanh trên CPU)\nc = torch.tensor(b, dtype=torch.float32)  # PyTorch Tensor (chạy GPU + tự đạo hàm)',
    meaning:
      '• list: chứa được nhiều kiểu dữ liệu lẫn lộn nhưng tính toán chậm.\n• np.ndarray: tính ma trận rất nhanh trên CPU.\n• torch.Tensor: giống NumPy nhưng chạy được trên GPU và tự tính đạo hàm (Autograd).',
    beginnerGotcha:
      'Matplotlib và Scikit-learn chỉ nhận NumPy array; nếu đang là Tensor trên GPU phải gọi .cpu().numpy() trước.',
  },
  {
    id: 'fc-beg-splits',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'sklearn_ml',
    term: 'Train / Validation / Test khác nhau thế nào?',
    signature: 'Train (học) → Validation (chọn cấu hình) → Test (thi cuối kỳ)',
    exampleFromNotebook:
      '# Ví dụ có 1000 mẫu dữ liệu:\n# - Train (700 mẫu):      mô hình học trọng số\n# - Validation (150 mẫu): thử chọn learning rate, max_depth...\n# - Test (150 mẫu):       cất riêng, chỉ chấm 1 lần cuối cùng',
    meaning:
      'Train để mô hình học. Validation để thử và chọn cấu hình/siêu tham số tốt nhất. Test chỉ dùng 1 lần cuối cùng để đo điểm khách quan.',
    beginnerGotcha:
      'Tuyệt đối không nhìn điểm tập Test rồi quay lại sửa tham số mô hình.',
  },
  {
    id: 'fc-beg-batch-epoch',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    term: 'Batch Size & Epoch là gì?',
    signature: '1 Epoch = đi hết tập Train  ·  1 Batch = 1 bó mẫu nạp mỗi bước',
    exampleFromNotebook:
      '# Ví dụ có 320 mẫu, đặt batch_size=32:\n# -> 1 Epoch sẽ chia thành 320 / 32 = 10 batch (10 bước cập nhật trọng số)\nloader = DataLoader(train_ds, batch_size=32, shuffle=True)',
    meaning:
      'Thay vì nạp hết hàng nghìn mẫu vào RAM/GPU cùng lúc, ta chia thành từng bó nhỏ (Batch) để cập nhật trọng số dần. Đi hết tất cả các batch là xong 1 Epoch.',
    beginnerGotcha:
      'Nếu tổng mẫu không chia hết cho batch_size (vd 330 / 32), batch cuối cùng chỉ chứa phần dư (10 mẫu).',
  },
  {
    id: 'fc-beg-logit-softmax',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    term: 'Logit vs Xác suất (Softmax)',
    signature: 'logits = model(x)  →  probs = torch.softmax(logits, dim=1)',
    exampleFromNotebook:
      '# Đầu ra thô của mô hình (có thể âm hoặc > 1):\nlogits = torch.tensor([[2.0, 1.0, 0.1]])\n\n# Qua Softmax -> xác suất từ 0..1, cộng lại bằng 1.0 (100%):\nprobs = torch.softmax(logits, dim=1)\n# -> tensor([[0.659, 0.242, 0.099]])  (65.9% + 24.2% + 9.9% = 100%)',
    meaning:
      'Đầu ra thô của tầng Linear cuối gọi là Logits. Hàm Softmax chuyển các điểm thô đó thành xác suất nằm trong [0, 1] có tổng bằng 100%.',
    beginnerGotcha:
      'Khi chỉ cần tìm lớp có điểm cao nhất (argmax), dùng logits hay probs đều ra cùng kết quả; nhưng khi hiển thị % độ tự tin thì phải qua Softmax.',
  },
];

export const BEGINNER_FOUNDATION_MCQS: McqQuestion[] = [
  {
    id: 'mcq-beg-1',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-axis-dim'],
    prompt: 'Cho ma trận điểm thi `scores` có shape `(50, 4)` (50 học sinh, 4 môn). Lệnh `scores.mean(axis=1)` trả về kết quả có ý nghĩa và kích thước thế nào?',
    codeSnippet: 'scores = np.random.rand(50, 4)\nres = scores.mean(axis=1)',
    options: [
      'Trung bình của 50 học sinh cho từng môn, mảng 1D dài 4 phần tử',
      'Một giá trị số thực duy nhất là trung bình cộng toàn bộ bảng',
      'Trung bình của 4 môn cho từng học sinh, mảng 1D dài 50 phần tử',
      'Một ma trận mới đã chuyển vị có kích thước bằng (4, 50)',
    ],
    correctIndex: 2,
    explanation:
      'axis=1 là tính dọc theo chiều cột (4 môn) cho từng hàng (50 học sinh), nên chiều 1 bị gộp lại và còn mảng 50 phần tử.',
  },
  {
    id: 'mcq-beg-2',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-scinot'],
    prompt: 'Giá trị `3e-4` trong danh sách `tuning_lrs = [3e-4, 1e-3, 3e-3]` tương đương với số thập phân nào?',
    codeSnippet: 'tuning_lrs = [3e-4, 1e-3, 3e-3]',
    options: [
      '-30000',
      '0.003',
      '3 - 4 = -1',
      '0.0003',
    ],
    correctIndex: 3,
    explanation:
      '3e-4 là ký hiệu khoa học của 3 × 10⁻⁴ = 0.0003 (dịch dấu phẩy sang trái 4 chữ số).',
  },
  {
    id: 'mcq-beg-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-chaining'],
    prompt: 'Khi đọc chuỗi lệnh nối tiếp `df.dropna().groupby("city")["sales"].mean()`, thứ tự thực hiện đúng là gì?',
    codeSnippet: 'result = df.dropna().groupby("city")["sales"].mean()',
    options: [
      'Từ trái sang phải: bỏ dòng thiếu, gom city, chọn sales rồi tính mean',
      'Từ phải sang trái: tính trung bình trước rồi mới lọc bỏ dòng thiếu',
      'Chạy song song toàn bộ các hàm trên dữ liệu cùng một thời điểm',
      'Chỉ chạy duy nhất hàm .mean() cuối cùng trên toàn bộ bảng df',
    ],
    correctIndex: 0,
    explanation:
      'Method chaining luôn thực thi tuần tự từ trái sang phải; đầu ra của phương thức trước là đối tượng gọi phương thức sau.',
  },
  {
    id: 'mcq-beg-4',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-lambda'],
    prompt: 'Đoạn code `lambda x: x * 2` tương đương với hàm `def` nào sau đây?',
    codeSnippet: 'double = lambda x: x * 2',
    options: [
      'def double(x): print(x * 2)',
      'def double(x): return x * 2',
      'def double(): return 2',
      'def double(x): x = 2',
    ],
    correctIndex: 1,
    explanation:
      'lambda x: biểu_thức là cách viết rút gọn 1 dòng của hàm nhận tham số x và trả về (return) giá trị biểu thức đó.',
  },
  {
    id: 'mcq-beg-5',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-batch-epoch'],
    prompt: 'Một tập train có 640 mẫu, đặt `batch_size=64` và huấn luyện trong `10 epochs`. Có bao nhiêu lần `optimizer.step()` (cập nhật trọng số) được gọi trong 1 epoch?',
    codeSnippet: 'loader = DataLoader(train_ds, batch_size=64, shuffle=True)',
    options: [
      '1 lần cập nhật duy nhất sau khi đi qua toàn bộ 640 mẫu',
      '640 lần lặp tương ứng với từng mẫu dữ liệu riêng lẻ',
      '10 lần lặp tương ứng với 10 batch trong mỗi epoch',
      '64 lần cập nhật theo đúng kích thước của một batch',
    ],
    correctIndex: 2,
    explanation:
      'Mỗi batch gồm 64 mẫu sẽ chạy 1 bước cập nhật trọng số. 640 mẫu chia thành 10 batch -> 10 bước mỗi epoch.',
  },
  {
    id: 'mcq-beg-6',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Mục đích chính của việc tách riêng tập Validation (hoặc dùng Cross-Validation) khỏi tập Test là gì?',
    options: [
      'Vì Scikit-learn không cho phép đánh giá trực tiếp trên tập Test',
      'Để tăng gấp đôi số lượng mẫu dữ liệu cho quá trình huấn luyện',
      'Vì chỉ tập Validation chứa nhãn thật còn tập Test thì không có',
      'Dùng Validation chọn tham số, giữ Test kín để đánh giá cuối',
    ],
    correctIndex: 3,
    explanation:
      'Nếu dùng tập Test để chọn mô hình tốt nhất thì vô tình ta đã "học theo đề thi". Tập Validation giúp chọn cấu hình mà vẫn giữ Test khách quan.',
  },
];

export const BEGINNER_FOUNDATION_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-beg-1',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-shape'],
    prompt: 'Kiểm tra kích thước các chiều của mảng NumPy hoặc Tensor PyTorch `x`:',
    codeTemplate: 'print("Kích thước dữ liệu:", x.___BLANK___)',
    answer: 'shape',
    choices: ['shape', 'len', 'size', 'type'],
    hint: 'Thuộc tính (không có ngoặc đơn) trả về tuple như (32, 1, 128, 173).',
    explanation: 'x.shape cho biết số phần tử trên từng chiều của mảng/tensor.',
  },
  {
    id: 'fb-beg-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-lambda'],
    prompt: 'Dùng hàm ẩn danh 1 dòng trong .apply() để cộng thêm 10 cho mỗi giá trị cột "bonus":',
    codeTemplate: 'df["bonus_new"] = df["bonus"].apply(___BLANK___ x: x + 10)',
    answer: 'lambda',
    choices: ['lambda', 'def', 'return', 'for'],
    hint: 'Từ khóa tạo hàm 1 dòng không tên trong Python.',
    explanation: 'lambda x: x + 10 tạo hàm nhận từng phần tử x và trả về x + 10.',
  },
  {
    id: 'fb-beg-3',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Biến đổi các giá trị logits thô thành xác suất có tổng bằng 1 theo chiều lớp (dim=1):',
    codeTemplate: 'probs = torch.___BLANK___(logits, dim=1)',
    answer: 'softmax',
    choices: ['softmax', 'argmax', 'flatten', 'relu'],
    hint: 'Hàm chuẩn hóa đầu ra thành phân phối xác suất [0, 1].',
    explanation: 'torch.softmax(logits, dim=1) chuyển điểm thô của từng mẫu thành xác suất từng lớp.',
  },
  {
    id: 'fb-beg-4',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-beg-scinot'],
    prompt: 'Viết learning rate 0.0003 bằng ký hiệu khoa học ngắn gọn trong Python:',
    codeTemplate: 'LEARNING_RATE = ___BLANK___',
    answer: '3e-4',
    acceptedAnswers: ['3e-4', '0.0003'],
    choices: ['3e-4', '3e-3', '3e4', '4e-3'],
    hint: '3 nhân 10 mũ âm 4.',
    explanation: '3e-4 = 3 * 10^(-4) = 0.0003.',
  },
];

export const BEGINNER_FOUNDATION_WALKTHROUGHS: CellWalkthrough[] = [
  {
    id: 'wt-us-cell3',
    notebookId: 'urbansound8k',
    cellIndex: 3,
    title: 'Mở đầu Notebook: Import thư viện & Cấu hình hằng số',
    difficulty: 'basic',
    topic: 'python_bridge',
    prerequisites: ['fc-z0-import'],
    summary:
      'Cách tổ chức phần đầu của một notebook ML/DL: đặt bí danh thư viện (np, pd, nn), viết hoa hằng số cấu hình và tự động chọn CPU/GPU.',
    lines: [
      {
        lineNumber: 6,
        code: 'import librosa',
        meaning: 'Nạp thư viện xử lý âm thanh librosa vào chương trình để gọi qua tên đầy đủ librosa.<hàm>.',
        why: 'Python mặc định không có sẵn hàm đọc/biến đổi sóng âm .wav nên cần nạp gói librosa ở đầu file.',
        stateBefore: 'Chưa dùng được tên librosa (gọi sẽ báo NameError)',
        stateAfter: 'Có thể gọi librosa.load(...), librosa.feature.melspectrogram(...)',
        syntaxBreakdown: 'import tên_thư_viện — khi dùng phải gọi đầy đủ librosa.load(...).',
        dataShapeOrType: 'Module',
      },
      {
        lineNumber: 9,
        code: 'import numpy as np',
        meaning: 'Nạp thư viện tính toán mảng NumPy và đặt tên viết tắt (alias) là "np".',
        why: 'NumPy được gọi lặp đi lặp lại rất nhiều lần trong code ML; đặt bí danh np giúp code ngắn gọn và đúng chuẩn chung của cộng đồng.',
        stateBefore: 'Chưa có biến np trong phạm vi chương trình',
        stateAfter: 'np trỏ tới module numpy -> gọi được np.array(...), np.zeros(...)',
        syntaxBreakdown: 'as np giúp gõ ngắn gọn np.array(...) thay vì numpy.array(...).',
        dataShapeOrType: 'Module alias',
      },
      {
        lineNumber: 13,
        code: 'import torch.nn as nn',
        meaning: 'Nạp riêng gói con chứa các lớp mạng neural (torch.nn) và đặt tên tắt là "nn".',
        why: 'Thay vì mỗi lần tạo tầng lại phải gõ dài dòng torch.nn.Conv2d hay torch.nn.Linear, ta đặt bí danh nn để viết gọn nn.Conv2d, nn.Linear.',
        stateBefore: 'Chỉ mới có torch, chưa có biến tắt nn',
        stateAfter: 'nn trỏ tới torch.nn -> viết được nn.Module, nn.Conv2d(...)',
        syntaxBreakdown: 'Dấu chấm truy cập module con bên trong gói lớn.',
        dataShapeOrType: 'Submodule alias',
      },
      {
        lineNumber: 24,
        code: 'SAMPLE_RATE = 22050',
        meaning: 'Định nghĩa hằng số tần số lấy mẫu âm thanh (22,050 điểm/giây).',
        why: 'Đặt một hằng số duy nhất ở đầu notebook giúp mọi hàm load/xử lý âm thanh phía dưới dùng chung một chuẩn; khi muốn đổi giá trị chỉ cần sửa 1 chỗ.',
        stateBefore: 'Chưa có cấu hình tốc độ lấy mẫu cố định',
        stateAfter: 'SAMPLE_RATE = 22050 (viết HOA toàn bộ báo hiệu đây là hằng số cấu hình)',
        syntaxBreakdown: 'Quy ước PEP8: biến hằng số cấu hình toàn cục viết HOA_GẠCH_DƯỚI (UPPER_SNAKE_CASE).',
        dataShapeOrType: 'int',
      },
      {
        lineNumber: 60,
        code: 'DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")',
        meaning: 'Tự kiểm tra xem máy có card đồ họa NVIDIA (CUDA) hay không: có thì gán DEVICE là "cuda" (GPU), không có thì dùng "cpu".',
        why: 'Viết như vậy để cùng 1 file code có thể chạy mượt trên máy cá nhân không có GPU lẫn máy chủ có GPU mà không cần sửa tay.',
        stateBefore: 'Chưa biết máy hiện tại có GPU hay chỉ có CPU',
        stateAfter: 'Máy có GPU -> DEVICE = device(type="cuda")\nMáy thường -> DEVICE = device(type="cpu")',
        syntaxBreakdown: 'Biểu thức điều kiện 1 dòng: A if điều_kiện else B.',
        dataShapeOrType: 'torch.device',
      },
    ],
  },
  {
    id: 'wt-inc-cell4',
    notebookId: 'income_prediction',
    cellIndex: 4,
    title: 'Mở đầu Notebook: Nạp dữ liệu bảng & In kích thước bằng f-string',
    difficulty: 'basic',
    topic: 'python_bridge',
    prerequisites: ['fc-z0-kwargs', 'fc-z00-fstring', 'fc-beg-shape'],
    summary:
      'Khởi tạo đối tượng tải dữ liệu theo tham số đặt tên, nạp DataFrame và kiểm tra số dòng/số cột ngay lập tức.',
    lines: [
      {
        lineNumber: 2,
        code: 'data_source = ACSDataSource(survey_year="2024", horizon="1-Year", survey="person", root_dir="data/pums")',
        meaning: 'Tạo đối tượng cấu hình nguồn dữ liệu điều tra dân số Mỹ năm 2024, chỉ định nơi lưu tạm ở thư mục "data/pums".',
        why: 'Truyền tham số kèm tên (survey_year=..., root_dir=...) giúp đọc code biết ngay mỗi giá trị có ý nghĩa gì và tránh nhầm thứ tự tham số.',
        stateBefore: 'Chưa có đối tượng kết nối tới nguồn dữ liệu Folktables',
        stateAfter: 'data_source giữ sẵn cấu hình tải dữ liệu năm 2024 vào thư mục data/pums',
        syntaxBreakdown: 'Gọi class với các tham số đặt tên (keyword arguments) để không phải nhớ thứ tự tham số.',
        dataShapeOrType: 'ACSDataSource object',
      },
      {
        lineNumber: 10,
        code: 'df = data_source.get_data(states=["TX"], download=True)',
        meaning: 'Tải (hoặc đọc từ cache nếu đã tải rồi) dữ liệu bang Texas ("TX") về thành một bảng Pandas DataFrame tên là df.',
        why: 'Chuyển dữ liệu thô trên ổ đĩa/mạng thành bảng df (hàng × cột) để các cell sau xử lý bằng Pandas.',
        stateBefore: 'Dữ liệu chỉ mới nằm trong file/mạng, chưa có bảng df trong RAM',
        stateAfter: 'df = DataFrame kích thước (ví dụ 270,000 hàng × 280 cột)',
        syntaxBreakdown: 'states=["TX"] truyền vào một list gồm 1 chuỗi; download=True là cờ boolean.',
        dataShapeOrType: 'pd.DataFrame',
      },
      {
        lineNumber: 11,
        code: 'print(f"Đã nạp dữ liệu: {df.shape[0]:,} dòng, {df.shape[1]} cột.")',
        meaning: 'In ra số dòng (có dấu phẩy ngăn nghìn nhờ ":,") và số cột của bảng df vừa nạp.',
        why: 'Kiểm tra ngay bảng df có bị rỗng (0 dòng) hay thiếu cột không trước khi chạy các bước phân tích tốn thời gian ở sau.',
        stateBefore: 'df.shape = (270123, 280) -> df.shape[0] = 270123, df.shape[1] = 280',
        stateAfter: 'In ra màn hình:\nĐã nạp dữ liệu: 270,123 dòng, 280 cột.',
        syntaxBreakdown: 'f"..." chèn biểu thức trong {}; df.shape[0] là số dòng, ":," thêm dấu phẩy hàng nghìn.',
        dataShapeOrType: 'Console output',
      },
    ],
  },
  {
    id: 'wt-gen-trainpy',
    notebookId: 'general',
    cellIndex: 0,
    title: 'Mẫu file train.py độc lập (Chuyển từ Notebook sang Python Script)',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    prerequisites: ['fc-gen-main', 'fc-beg-tensor'],
    summary:
      'Cấu trúc chuẩn của một file .py thực tế ngoài đời: tách hàm train(), lưu state_dict() và bọc điểm chạy chính bằng if __name__ == "__main__":.',
    lines: [
      {
        lineNumber: 1,
        code: 'def main():',
        meaning: 'Gom toàn bộ quy trình huấn luyện chính vào bên trong một hàm tên main().',
        why: 'Nếu viết code chạy thẳng ở ngoài cùng, mỗi lần file khác "import train" thì máy sẽ tự động train lại từ đầu. Gói vào def main(): giúp tách biệt phần khai báo và phần thực thi.',
        stateBefore: 'Code chạy tự do ngoài cùng rất dễ tự kích hoạt khi import',
        stateAfter: 'Định nghĩa hàm main() (chưa chạy ngay cho tới khi được gọi)',
        syntaxBreakdown: 'Hàm không tham số làm điểm khởi đầu.',
        dataShapeOrType: 'Function',
      },
      {
        lineNumber: 2,
        code: '    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")',
        meaning: 'Tự động chọn GPU ("cuda") nếu máy có card NVIDIA, ngược lại tự lùi về "cpu".',
        why: 'Đảm bảo script train.py không bị lỗi crash khi đem sang máy khác không có GPU.',
        stateBefore: 'Chưa xác định thiết bị chạy Tensor/Model',
        stateAfter: 'device = device("cuda") hoặc device("cpu")',
        syntaxBreakdown: 'Ternary expression truyền vào torch.device(...).',
        dataShapeOrType: 'torch.device',
      },
      {
        lineNumber: 3,
        code: '    torch.save(model.state_dict(), "best_weights.pt")',
        meaning: 'Lưu từ điển trọng số đã học của mô hình (model.state_dict()) ra file "best_weights.pt".',
        why: 'Không nên lưu cả đối tượng model vì rất dễ lỗi đường dẫn class khi chuyển sang máy/thư mục khác. Chỉ lưu state_dict() để nạp lại gọn và an toàn.',
        stateBefore: 'Trọng số đã học chỉ nằm trong RAM của model',
        stateAfter: 'Đã ghi file "best_weights.pt" xuống đĩa (chứa các tensor trọng số)',
        syntaxBreakdown: 'model.state_dict() trả về OrderedDict chứa trọng số.',
        dataShapeOrType: 'File .pt trên đĩa',
      },
      {
        lineNumber: 5,
        code: 'if __name__ == "__main__":\n    main()',
        meaning: 'Kiểm tra nếu file này đang được chạy trực tiếp (python train.py) thì mới gọi main(); nếu đang bị file khác import thì bỏ qua.',
        why: 'Cho phép tái sử dụng hàm/class trong train.py từ file predict.py mà không vô tình kích hoạt lại quá trình huấn luyện.',
        stateBefore: 'Chạy "python train.py" -> __name__ == "__main__"\nChạy "import train" -> __name__ == "train"',
        stateAfter: 'Chỉ chạy main() ở trường hợp chạy trực tiếp "python train.py"',
        syntaxBreakdown: '__name__ là biến hệ thống của Python; khối thụt lề bên dưới gọi main().',
        dataShapeOrType: 'Entry-point guard',
      },
    ],
  },
];
