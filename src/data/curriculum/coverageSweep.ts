import type { FillBlankQuestion, McqQuestion, ReorderQuestion } from './types';

export const SWEEP_MCQS: McqQuestion[] = [
  // 0-quiz coverage: fc-beg-lambda
  {
    id: 'mcq-sw-lambda',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-beg-lambda'],
    prompt: 'Đoạn code dưới đây dùng `lambda` để sắp xếp danh sách theo điểm số. Kết quả in ra là gì?',
    codeSnippet:
      'students = [("An", 7), ("Binh", 9), ("Chi", 8)]\nstudents.sort(key=lambda item: item[1])\nprint(students[0])',
    options: [
      '`("Binh", 9)`',
      '`("An", 7)`',
      '`("Chi", 8)`',
      '`7`',
    ],
    correctIndex: 1,
    explanation:
      '`key=lambda item: item[1]` bảo `.sort()` lấy phần tử thứ 2 (điểm số: `7, 9, 8`) làm khóa sắp tăng dần, nên `("An", 7)` đứng đầu.',
  },
  // 0-quiz coverage: fc-py-dictcomp
  {
    id: 'mcq-sw-dictcomp',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-py-dictcomp'],
    prompt: 'Đoạn code Dictionary Comprehension sau tạo ra `name_to_id` có nội dung gì?',
    codeSnippet:
      'classes = ["dog", "cat", "car"]\nname_to_id = {name: idx for idx, name in enumerate(classes)}\nprint(name_to_id["cat"])',
    options: [
      '`0`',
      '`2`',
      '`1`',
      '`"cat"`',
    ],
    correctIndex: 2,
    explanation:
      '`enumerate(classes)` sinh `(0, "dog"), (1, "cat"), (2, "car")`, nên `name_to_id["cat"]` mang giá trị `1`.',
  },
  // 0-quiz coverage: fc-py-dunder
  {
    id: 'mcq-sw-dunder',
    notebookId: 'urbansound8k',
    cellIndex: 15,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-dunder'],
    prompt: 'Cho class `MyData` dưới đây. Cặp hàm đặc biệt nào được Python tự động gọi khi chạy `len(ds)` và `ds[2]`?',
    codeSnippet:
      'class MyData:\n    def __init__(self, items): self.items = items\n    def __len__(self): return len(self.items)\n    def __getitem__(self, idx): return self.items[idx]\n\nds = MyData([10, 20, 30])\nprint(len(ds), ds[2])',
    options: [
      '`__len__` cho `len(ds)` và `__getitem__` cho `ds[2]`',
      '`__init__` cho `len(ds)` và `__str__` cho `ds[2]`',
      '`__size__` cho `len(ds)` và `__index__` cho `ds[2]`',
      '`__call__` cho `len(ds)` và `__iter__` cho `ds[2]`',
    ],
    correctIndex: 0,
    explanation:
      '`len(ds)` gọi `ds.__len__()` (trả `3`), còn `ds[2]` gọi `ds.__getitem__(2)` (trả `30`). Đây là bộ đôi bắt buộc của PyTorch `Dataset`.',
  },
  // 0-quiz coverage: fc-libx-np-create (multi-select testing zeros/ones/arange/linspace)
  {
    id: 'mcq-sw-np-create',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-libx-np-create'],
    prompt: 'Chọn TẤT CẢ các lệnh NumPy dưới đây tạo ra mảng gồm đúng 4 phần tử `[0, 1, 2, 3]` hoặc `[0., 0., 0., 0.]`:',
    options: [
      '`np.arange(4)`',
      '`np.zeros(4)`',
      '`np.arange(1, 4)`',
      '`np.ones((2, 2))`',
    ],
    correctIndex: 0,
    correctIndices: [0, 1],
    explanation:
      '`np.arange(4)` tạo `[0, 1, 2, 3]`, `np.zeros(4)` tạo 4 số `0.`. Còn `np.arange(1, 4)` chỉ có 3 số `[1, 2, 3]`, và `np.ones((2, 2))` là ma trận 2D số `1.`.',
  },
  // 0-quiz coverage: fc-libx-warnings-re
  {
    id: 'mcq-sw-re',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-libx-warnings-re'],
    prompt: 'Đoạn code dùng `re.search` để trích số fold từ tên file. Kết quả in ra là gì?',
    codeSnippet:
      'import re\nm = re.search(r"fold(\\d+)", "audio_fold12_clip3.wav")\nprint(m.group(1) if m else "none")',
    options: [
      '`"fold12"`',
      '`"3"`',
      '`"12"`',
      '`"none"`',
    ],
    correctIndex: 2,
    explanation:
      'Nhóm ngoặc tròn `(\\d+)` bắt cụm chữ số ngay sau chữ `fold` (`"12"`), còn `m.group(0)` mới lấy cả `"fold12"`.',
  },
  // 0-quiz coverage: fc-gen-main
  {
    id: 'mcq-sw-main',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-gen-main'],
    prompt: 'File `utils.py` viết hàm `train()` và đặt `train()` trực tiếp ở ngoài cùng mà KHÔNG bọc trong `if __name__ == "__main__":`. Điều gì xảy ra khi `predict.py` chạy `import utils`?',
    codeSnippet:
      '# trong utils.py\ndef train(): print("Training 50 epochs...")\ntrain()',
    options: [
      'Không có gì xảy ra cho tới khi gọi `utils.train()`',
      'Hàm `train()` tự động chạy ngay lúc `import utils`',
      'Python báo lỗi `ImportError` do không có khối main',
      'File `utils.py` bị xóa mọi biến sau khi nạp xong',
    ],
    correctIndex: 1,
    explanation:
      'Python thực thi mọi lệnh cấp ngoài cùng khi `import`. Bọc `train()` trong `if __name__ == "__main__":` đảm bảo chỉ chạy khi mở trực tiếp `python utils.py`.',
  },
  // 0-quiz coverage: fc-gen-loss-choice
  {
    id: 'mcq-sw-loss-choice',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'confusable',
    prerequisites: ['fc-gen-loss-choice'],
    prompt: 'Bài toán dự đoán GIÁ NHÀ (con số liên tục như `3.5`, `4.2` tỷ đồng) nên dùng hàm loss PyTorch nào trong 4 lựa chọn sau?',
    options: [
      '`nn.CrossEntropyLoss()`',
      '`nn.BCEWithLogitsLoss()`',
      '`nn.MSELoss()`',
      '`nn.Softmax(dim=1)`',
    ],
    correctIndex: 2,
    explanation:
      'Hồi quy dự đoán số thực liên tục dùng `nn.MSELoss()` (hoặc `nn.L1Loss()`). `CrossEntropyLoss` dành cho phân loại nhiều lớp, `BCEWithLogitsLoss` cho phân loại 2 lớp hoặc đa nhãn.',
  },
  // 0-quiz coverage: fc-gen-transfer-freeze
  {
    id: 'mcq-sw-freeze',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'spot_bug',
    prerequisites: ['fc-gen-transfer-freeze'],
    prompt: 'Khi Transfer Learning muốn giữ nguyên các lớp trích đặc trưng `backbone`, bạn cần đặt thuộc tính nào thành `False` trước khi tạo optimizer?',
    codeSnippet:
      'for param in model.backbone.parameters():\n    param.requires_grad = False\noptimizer = torch.optim.AdamW(\n    filter(lambda p: p.requires_grad, model.parameters()), lr=1e-3\n)',
    options: [
      '`param.is_leaf`',
      '`param.requires_grad`',
      '`model.training`',
      '`optimizer.zero_grad`',
    ],
    correctIndex: 1,
    explanation:
      '`param.requires_grad = False` bảo PyTorch không tính đạo hàm và không cập nhật trọng số phần `backbone`, chỉ huấn luyện phần đầu phân loại mới.',
  },
  // Multi-branch 1-quiz reinforcement: fc-gen-merge-concat
  {
    id: 'mcq-sw-merge-concat',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'confusable',
    prerequisites: ['fc-gen-merge-concat'],
    prompt: 'Muốn ghép 2 bảng `users` và `orders` lại với nhau dựa theo cột mã chung `user_id` (kiểu SQL JOIN), nên dùng hàm nào?',
    codeSnippet: 'res = ___(users, orders, on="user_id", how="inner")',
    options: [
      '`pd.concat`',
      '`pd.merge`',
      '`pd.Series`',
      '`pd.to_numeric`',
    ],
    correctIndex: 1,
    explanation:
      '`pd.merge(..., on="user_id")` khớp các dòng theo giá trị cột khóa chung (giống SQL JOIN); còn `pd.concat` chỉ xếp nối chồng hàng (`axis=0`) hoặc ghép nối cột (`axis=1`).',
  },
];

export const SWEEP_FILL_BLANKS: FillBlankQuestion[] = [
  // 0-quiz coverage: fc-z0-comprehension (multi-blank free-typing)
  {
    id: 'fb-sw-comp',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-comprehension'],
    inputMode: 'free-typing',
    prompt: 'Tự gõ 2 ô để dùng List Comprehension nhân đôi từng số trong `[1, 2, 3]` thành `[2, 4, 6]`:',
    codeTemplate: 'nums = [1, 2, 3]\ndoubled = [x * 2 ___BLANK___ x ___BLANK___ nums]\nprint(doubled)  # [2, 4, 6]',
    answer: 'for | in',
    blanks: [
      { id: 'b1', answer: 'for', hint: 'Từ khóa bắt đầu vòng lặp bên trong ngoặc vuông.' },
      { id: 'b2', answer: 'in', hint: 'Từ khóa nối biến lặp `x` với danh sách `nums`.' },
    ],
    choices: ['for', 'in', 'while', 'if'],
    hint: 'Cấu trúc `[biểu_thức <lặp> biến <trong> danh_sách]`.',
    explanation: '`[x * 2 for x in nums]` duyệt từng `x` trong `nums` và nhân 2 để tạo list mới `[2, 4, 6]`.',
  },
  // 0-quiz coverage: fc-libx-np-create (multi-blank token-bank)
  {
    id: 'fb-sw-np-create',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-libx-np-create'],
    inputMode: 'token-bank',
    prompt: 'Điền đủ 2 hàm NumPy: tạo 5 số cách đều từ `0` đến `1`, và dãy `[0, 2, 4]` theo bước nhảy `2`:',
    codeTemplate:
      'grid = np.___BLANK___(0, 1, 5)      # [0., 0.25, 0.5, 0.75, 1.]\nevens = np.___BLANK___(0, 6, 2)     # [0, 2, 4]',
    answer: 'linspace | arange',
    blanks: [
      { id: 'b1', answer: 'linspace', hint: 'Chia đều đúng 5 điểm gồm cả đầu 0 và cuối 1.' },
      { id: 'b2', answer: 'arange', hint: 'Tạo dãy số theo bước nhảy = 2 (dừng trước 6).' },
    ],
    choices: ['arange', 'linspace', 'zeros', 'ones'],
    hint: 'Hàm chia đều theo số lượng điểm (linear space), và hàm tạo dãy theo bước nhảy (array range).',
    explanation: '`np.linspace(0, 1, 5)` lấy 5 điểm gồm cả `1.0`, còn `np.arange(0, 6, 2)` tăng mỗi bước `+2` và dừng trước `6`.',
  },
  // 0-quiz coverage: fc-gen-zip (multi-blank token-bank)
  {
    id: 'fb-sw-zip',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-gen-zip'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 ô để ghép song song từng cặp `(name, score)` từ hai danh sách cùng lúc:',
    codeTemplate:
      'names = ["An", "Binh"]\nscores = [8, 9]\nfor n, s ___BLANK___ ___BLANK___(names, scores):\n    print(n, s)',
    answer: 'in | zip',
    blanks: [
      { id: 'b1', answer: 'in', hint: 'Từ khóa duyệt phần tử trong vòng `for`.' },
      { id: 'b2', answer: 'zip', hint: 'Hàm ghép từng cặp phần tử từ 2 list.' },
    ],
    choices: ['zip', 'enumerate', 'in', 'range'],
    hint: 'Từ khóa nối biến với iterable trong vòng lặp, và hàm built-in ghép song song nhiều list.',
    explanation: '`zip(names, scores)` ghép `("An", 8)` rồi `("Binh", 9)` để giải nén vào `n, s` ở mỗi vòng lặp.',
  },
  // Multi-branch 1-quiz reinforcement: fc-np2-matmul (* vs @)
  {
    id: 'fb-sw-matmul',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-np2-matmul'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 toán tử khác nhau: nhân từng ô tương ứng và nhân ma trận chuẩn:',
    codeTemplate:
      'a = np.array([[1, 2], [3, 4]])\nb = np.array([[10, 0], [0, 10]])\ncell_by_cell = a ___BLANK___ b\nmat_mul = a ___BLANK___ b',
    answer: '* | @',
    blanks: [
      { id: 'b1', answer: '*', hint: 'Nhân từng phần tử ở đúng cùng vị trí.' },
      { id: 'b2', answer: '@', hint: 'Nhân ma trận (hàng × cột) chuẩn đại số.' },
    ],
    choices: ['*', '@', '**', '//'],
    hint: 'Nhân từng phần tử dùng toán tử nhân thông thường; nhân ma trận dùng ký hiệu "a còng".',
    explanation: '`a * b` nhân từng cặp ô tương ứng; `a @ b` thực hiện phép nhân ma trận chuẩn (tương đương `np.matmul(a, b)`).',
  },
  // Multi-branch 1-quiz reinforcement: fc-np2-dims (expand_dims & squeeze)
  {
    id: 'fb-sw-dims',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-np2-dims'],
    inputMode: 'free-typing',
    prompt: 'Tự gõ 2 ô để thêm 1 chiều ở đầu `(1, 128, 128)` rồi loại bỏ lại các chiều bằng `1`:',
    codeTemplate:
      'img = np.zeros((128, 128))\nbatch_img = np.___BLANK___(img, axis=0)   # (1, 128, 128)\nback_2d = np.___BLANK___(batch_img)        # (128, 128)',
    answer: 'expand_dims | squeeze',
    blanks: [
      { id: 'b1', answer: 'expand_dims', hint: 'Hàm NumPy chèn thêm một trục kích thước 1.' },
      { id: 'b2', answer: 'squeeze', hint: 'Hàm NumPy nén bỏ các trục có kích thước bằng 1.' },
    ],
    choices: ['expand_dims', 'squeeze', 'reshape', 'flatten'],
    hint: 'Ô 1 chèn thêm trục kích thước 1; ô 2 nén bỏ các trục kích thước 1.',
    explanation: '`np.expand_dims(..., axis=0)` thêm chiều 1 ở vị trí 0; `np.squeeze(...)` xóa các chiều có độ dài 1.',
  },
  // Multi-branch 1-quiz reinforcement: fc-libx-json (dump vs load)
  {
    id: 'fb-sw-json',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-libx-json'],
    inputMode: 'token-bank',
    prompt: 'Điền đủ 2 hàm `json`: ghi dict xuống file đang mở và đọc dict từ file lên:',
    codeTemplate:
      'with open("cfg.json", "w") as f: json.___BLANK___({"lr": 1e-3}, f)\nwith open("cfg.json", "r") as f: cfg = json.___BLANK___(f)',
    answer: 'dump | load',
    blanks: [
      { id: 'b1', answer: 'dump', hint: 'Ghi dữ liệu Python vào file JSON đang mở.' },
      { id: 'b2', answer: 'load', hint: 'Đọc file JSON đang mở thành đối tượng Python.' },
    ],
    choices: ['dump', 'dumps', 'load', 'loads'],
    hint: 'Làm việc với đối tượng file `f` không có chữ `s` ở cuối.',
    explanation: '`json.dump(obj, f)` ghi xuống file và `json.load(f)` đọc từ file; còn `dumps`/`loads` (có `s`) làm việc với chuỗi `str`.',
  },
  // Multi-branch 1-quiz reinforcement: fc-gen-fillna-drop (fillna + dropna)
  {
    id: 'fb-sw-fillna',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'confusable',
    prerequisites: ['fc-gen-fillna-drop'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 phương thức Pandas: điền số `0` vào ô thiếu và xóa cột `temp`:',
    codeTemplate:
      'df["bonus"] = df["bonus"].___BLANK___(0)\ndf = df.___BLANK___(columns=["temp"])',
    answer: 'fillna | drop',
    blanks: [
      { id: 'b1', answer: 'fillna', hint: 'Thay thế các ô NaN bằng giá trị chỉ định.' },
      { id: 'b2', answer: 'drop', hint: 'Bỏ cột hoặc hàng khỏi DataFrame.' },
    ],
    choices: ['fillna', 'dropna', 'drop', 'isna'],
    hint: 'Thay giá trị thiếu (không phải xóa dòng); bỏ cột theo tên dùng `columns=...`.',
    explanation: '`.fillna(0)` giữ lại toàn bộ dòng và điền `0` vào ô `NaN`; `.drop(columns=["temp"])` xóa cột `temp`.',
  },
];

export const SWEEP_REORDER_QUESTIONS: ReorderQuestion[] = [
  // Multi-branch 1-quiz reinforcement: fc-gen-device-save (load checkpoint cleanly)
  {
    id: 'ro-sw-pt-save',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-gen-device-save'],
    prompt: 'Sắp xếp đúng thứ tự 4 bước: tạo kiến trúc model, nạp trọng số từ file `best.pt`, đưa lên `DEVICE` và bật chế độ đánh giá:',
    correctLines: [
      'model = UrbanSoundCNN(num_classes=10)',
      'model.load_state_dict(torch.load("best.pt", map_location=DEVICE))',
      'model = model.to(DEVICE)',
      'model.eval()',
    ],
    hint: 'Khởi tạo `model` trống trước → nạp trọng số `load_state_dict` → chuyển thiết bị `.to(DEVICE)` → bật `model.eval()`.',
    explanation:
      '`best.pt` chỉ lưu từ điển trọng số (`state_dict`), nên phải khởi tạo khung `model` trước khi gọi `load_state_dict(...)`.',
  },
];
