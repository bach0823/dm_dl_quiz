import { FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Kho kiến thức & câu hỏi mở rộng (Transfer & Generalization):
 * Giúp người học không bị overfit vào 2 notebook mẫu, hiểu bản chất để đọc file .py mới
 * và tự thiết kế dự án Pandas / Scikit-learn / PyTorch khác.
 */

export const TRANSFER_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-gen-main',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'if __name__ == "__main__":',
    signature: 'if __name__ == "__main__":\n    main()',
    exampleFromNotebook:
      '# File train.py:\nif __name__ == "__main__":\n    train_model()\n\n# 1) Chạy: python train.py          -> __name__ == "__main__" -> CÓ chạy train_model()\n# 2) Chạy: from train import helper -> __name__ == "train"    -> KHÔNG tự chạy',
    meaning:
      'Chỉ chạy khối lệnh bên trong khi bạn chạy trực tiếp file .py đó. Nếu file khác import nó để mượn hàm, khối này sẽ không tự chạy.',
    beginnerGotcha:
      'Trong notebook (.ipynb) không cần dòng này, nhưng khi tách code ra file .py mà thiếu nó, lúc import từ file khác sẽ bị tự động train lại từ đầu.',
  },
  {
    id: 'fc-gen-listcomp-if',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'List Comprehension kèm điều kiện lọc (if)',
    signature: '[expr for item in items if condition]',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nnums = [1, 2, 3, 4, 5]\nevens = [x for x in nums if x % 2 == 0]\nprint(evens)  # [2, 4]\n\n# Trong project file âm thanh:\nvalid_files = [p for p in all_paths if p.suffix == ".wav"]',
    meaning:
      'Vừa lặp qua danh sách, vừa lọc chỉ giữ lại phần tử thỏa điều kiện if, tạo ra list mới gọn trong 1 dòng.',
    beginnerGotcha:
      'Khi chỉ có if (lọc), "if" nằm ở CUỐI. Khi có cả if-else (đổi giá trị), "a if cond else b" nằm ở ĐẦU trước "for".',
  },
  {
    id: 'fc-gen-zip',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'zip(list_a, list_b)',
    signature: 'for a, b in zip(list_a, list_b):',
    exampleFromNotebook:
      '# Ví dụ cụ thể:\nimage_paths = ["img1.jpg", "img2.jpg", "img3.jpg"]  # 3 phần tử\nlabels      = ["chó", "mèo"]                        # 2 phần tử\npairs = []\n\nfor img_path, label in zip(image_paths, labels):\n    pairs.append((img_path, label))\n\nprint(pairs)\n# [("img1.jpg", "chó"), ("img2.jpg", "mèo")]  <- "img3.jpg" bị bỏ qua',
    meaning:
      'Ghép cặp từng phần tử cùng vị trí (0 với 0, 1 với 1...) từ 2 hay nhiều danh sách để duyệt song song trong cùng một vòng lặp.',
    beginnerGotcha:
      'Nếu 1 list dài 3 và 1 list dài 2, zip() chỉ chạy 2 lần và lặng lẽ bỏ qua phần tử thừa ở list dài hơn (không báo lỗi).',
  },
  {
    id: 'fc-gen-loc-iloc',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'df.loc[...] vs df.iloc[...]',
    signature: 'df.loc[tên_hàng, tên_cột]  ·  df.iloc[vị_trí_hàng, vị_trí_cột]',
    exampleFromNotebook:
      '# Bảng df có 5 dòng (index 0..4), cột ["name", "age", "income"]:\ndf.loc[df["age"] > 18, ["name", "income"]]  # lọc theo điều kiện + TÊN cột\ndf.loc[0:2, "name"]                         # lấy cả dòng 0, 1, 2 (gồm 2)\ndf.iloc[0:2, 0:2]                           # lấy dòng 0, 1 và cột 0, 1 (KHÔNG gồm 2)',
    meaning:
      '.loc chọn theo TÊN nhãn/cột hoặc điều kiện True/False; .iloc chọn theo VỊ TRÍ số nguyên bắt đầu từ 0.',
    beginnerGotcha:
      'df.loc[0:3] lấy CẢ dòng 3 (bao gồm điểm cuối), trong khi df.iloc[0:3] chỉ lấy 0, 1, 2 (không gồm 3).',
  },
  {
    id: 'fc-gen-merge-concat',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'pd.merge() vs pd.concat()',
    signature: 'pd.merge(df1, df2, on="id", how="left")  ·  pd.concat([df1, df2], axis=0)',
    exampleFromNotebook:
      '# merge: ghép theo cột khóa chung (giống SQL JOIN)\n# users: [user_id=1, name="An"], [user_id=2, name="Bình"]\n# orders: [user_id=1, total=50]\nfull_df = pd.merge(users, orders, on="user_id", how="left")\n# -> giữ cả Bình (total=NaN) vì how="left"\n\n# concat: xếp chồng 2 bảng cùng cột theo chiều dọc\nall_rows = pd.concat([df_part1, df_part2], axis=0)',
    meaning:
      'pd.merge() ghép 2 bảng theo cột khóa chung; pd.concat() xếp chồng các bảng theo chiều dọc (axis=0) hoặc dán ngang (axis=1).',
    beginnerGotcha:
      'Nếu không ghi how="left", pd.merge mặc định dùng how="inner" và làm rơi mất các dòng không khớp ở 2 bảng.',
  },
  {
    id: 'fc-gen-fillna-drop',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'Xử lý dữ liệu thiếu & bỏ cột (.fillna, .drop)',
    signature: 'df["col"].fillna(val)  ·  df.drop(columns=["col1", "col2"])',
    exampleFromNotebook:
      '# df["age"] = [20, NaN, 30] -> median là 25\ndf["age"] = df["age"].fillna(df["age"].median())\n# -> [20.0, 25.0, 30.0]\n\n# Bỏ cột nhãn và ID trước khi train:\nX = df.drop(columns=["target", "id"])',
    meaning:
      '.fillna() thay các ô bị thiếu (NaN) bằng giá trị cụ thể; .drop(columns=...) loại bỏ các cột không muốn đưa vào mô hình.',
    beginnerGotcha:
      'Mặc định .drop() và .fillna() KHÔNG sửa trực tiếp df gốc mà trả về bảng mới — phải gán lại (df = df.drop(...)).',
  },
  {
    id: 'fc-gen-fit-transform',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'Nguyên tắc fit_transform() vs transform()',
    signature: 'X_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)',
    exampleFromNotebook:
      '# X_train có mean=10, std=2; X_test có mean=50\nscaler = StandardScaler()\nX_tr = scaler.fit_transform(X_train)  # HỌC mean=10, std=2 từ train rồi biến đổi\nX_te = scaler.transform(X_test)       # DÙNG LẠI mean=10, std=2 của train (không học từ test)',
    meaning:
      'fit_transform() vừa học thống kê (mean, std) vừa biến đổi trên tập train. Trên tập val/test CHỈ gọi .transform() để dùng lại thống kê đã học từ train.',
    beginnerGotcha:
      'Gọi fit_transform() lên tập test là lỗi rò rỉ dữ liệu (data leakage) khiến kết quả đánh giá bị cao giả tạo.',
  },
  {
    id: 'fc-gen-coltransformer',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'ColumnTransformer + Pipeline',
    signature: 'ColumnTransformer([("num", num_pipe, num_cols), ("cat", cat_pipe, cat_cols)])',
    exampleFromNotebook:
      '# Bảng có cột số ["age", "hours"] và cột chữ ["city"]\nprep = ColumnTransformer([\n    ("num", StandardScaler(), ["age", "hours"]),\n    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),\n])\n# Sau prep.fit_transform(X_train): cột số được chuẩn hóa, cột chữ thành các cột 0/1',
    meaning:
      'Áp dụng cách tiền xử lý riêng cho từng nhóm cột (chuẩn hóa cho cột số, mã hóa One-Hot cho cột chữ) rồi tự động nối lại thành 1 ma trận đầu vào.',
    beginnerGotcha:
      'Nên đặt handle_unknown="ignore" cho OneHotEncoder để không bị crash khi tập test gặp giá trị chữ mới chưa từng xuất hiện ở train.',
  },
  {
    id: 'fc-gen-device-save',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    term: 'Device-agnostic & Lưu/Nạp state_dict()',
    signature: 'torch.save(model.state_dict(), path)\nmodel.load_state_dict(torch.load(path, map_location=device))',
    exampleFromNotebook:
      '# Tự chọn GPU ("cuda") nếu có, không thì chạy CPU:\ndevice = torch.device("cuda" if torch.cuda.is_available() else "cpu")\n\n# Lưu chỉ bộ trọng số (nhẹ và an toàn):\ntorch.save(model.state_dict(), "weights.pt")\n\n# Khi nạp lại (kể cả trên máy chỉ có CPU):\nmodel.load_state_dict(torch.load("weights.pt", map_location=device))',
    meaning:
      'Chỉ lưu từ điển trọng số (state_dict) thay vì lưu nguyên object Python để tránh lỗi khi chuyển máy hoặc đổi phiên bản PyTorch.',
    beginnerGotcha:
      'Nếu train trên GPU nhưng nạp trên máy chỉ có CPU mà quên map_location=device, PyTorch sẽ báo RuntimeError.',
  },
  {
    id: 'fc-gen-loss-choice',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    term: 'Chọn Loss Function theo loại bài toán (PyTorch)',
    signature: 'CrossEntropyLoss (nhiều lớp)  ·  BCEWithLogitsLoss (nhị phân)  ·  MSELoss (hồi quy)',
    exampleFromNotebook:
      '# 1. Dự đoán 2 lớp (có/không): output 1 logit\ncriterion = nn.BCEWithLogitsLoss()\n# 2. Dự đoán 10 lớp (nhãn 0..9): output 10 logits\ncriterion = nn.CrossEntropyLoss()\n# 3. Dự đoán số thực (vd giá nhà): output 1 số\ncriterion = nn.MSELoss()',
    meaning:
      '• CrossEntropyLoss: phân loại ≥ 2 lớp (nhãn nguyên 0..C-1).\n• BCEWithLogitsLoss: phân loại nhị phân 0/1.\n• MSELoss: bài toán hồi quy dự đoán số liên tục.',
    beginnerGotcha:
      'Cả CrossEntropyLoss và BCEWithLogitsLoss đã tích hợp sẵn Softmax/Sigmoid bên trong — KHÔNG đặt thêm Softmax/Sigmoid ở tầng cuối model.',
  },
  {
    id: 'fc-gen-transfer-freeze',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    term: 'Đóng băng trọng số (Transfer Learning)',
    signature: 'for p in model.backbone.parameters(): p.requires_grad = False',
    exampleFromNotebook:
      '# 1. Khóa toàn bộ phần thân đã học sẵn (không cập nhật trọng số):\nfor param in resnet.parameters():\n    param.requires_grad = False\n# 2. Thay tầng cuối bằng lớp mới (tự có requires_grad=True):\nresnet.fc = nn.Linear(512, num_classes)',
    meaning:
      'Đặt requires_grad = False để giữ nguyên các bộ lọc đặc trưng đã học từ tập dữ liệu lớn (như ImageNet) và chỉ huấn luyện tầng phân loại cuối cho bài toán mới.',
    beginnerGotcha:
      'Chỉ truyền các tham số còn mở (filter(lambda p: p.requires_grad, model.parameters())) vào optimizer khi fine-tune.',
  },
];

export const TRANSFER_MCQS: McqQuestion[] = [
  {
    id: 'mcq-gen-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-gen-main'],
    prompt: 'Bạn tách hàm `preprocess()` vào file `utils.py`, rồi viết `from utils import preprocess` trong `train.py`. Điều gì xảy ra nếu `utils.py` có code chạy thử ở ngoài mà KHÔNG bọc trong `if __name__ == "__main__":`?',
    codeSnippet: '# utils.py\ndef preprocess(x): return x / 255.0\n\nprint("Đang chạy test...")  # Không nằm trong if __name__ == "__main__":',
    options: [
      'Lệnh print() tự động bị chạy ngay lúc import vào train.py',
      'Python báo lỗi SyntaxError vì không cho code nằm ngoài hàm',
      'Hàm preprocess sẽ bị ẩn và không thể import sang train.py',
      'Khối print() chỉ tự chạy sau khi tệp train.py thực thi xong',
    ],
    correctIndex: 0,
    explanation:
      'Khi import một file .py, Python thực thi toàn bộ file đó từ trên xuống dưới. Bọc phần chạy thử trong `if __name__ == "__main__":` giúp tránh chạy ngoài ý muốn khi import.',
  },
  {
    id: 'mcq-gen-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-gen-listcomp-if'],
    prompt: 'Đọc đoạn code lạ sau và cho biết biến `high_scores` chứa gì?',
    codeSnippet: 'scores = [45, 82, 91, 60, 78]\nhigh_scores = [s for s in scores if s >= 80]',
    options: [
      '[False, True, True, False, False]',
      '[82, 91]',
      '[45, 60, 78]',
      '2',
    ],
    correctIndex: 1,
    explanation:
      'List comprehension có `if s >= 80` ở cuối đóng vai trò bộ lọc, chỉ giữ lại các phần tử thỏa điều kiện.',
  },
  {
    id: 'mcq-gen-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Trong một dự án mới với bảng `df_orders`, đoạn code sau dùng để làm gì?',
    codeSnippet: 'summary = (\n    df_orders.dropna(subset=["amount"])\n    .groupby("customer_id")["amount"]\n    .sum()\n    .reset_index(name="total_spent")\n)',
    options: [
      'Xóa toàn bộ những khách hàng có tổng chi tiêu bằng không',
      'Ghép bảng df_orders với bảng customer_id theo khóa chung',
      'Bỏ đơn thiếu tiền, gom theo khách hàng và tính tổng chi tiêu',
      'Tính trung bình số lượng đơn hàng phát sinh trên mỗi ngày',
    ],
    correctIndex: 2,
    explanation:
      'Đây là mẫu method chaining chuẩn trong Pandas: làm sạch (`dropna`) -> gom nhóm (`groupby`) -> tổng hợp (`sum`) -> đưa về bảng (`reset_index`).',
  },
  {
    id: 'mcq-gen-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Khi chuẩn bị bảng `df` (gồm cột `id`, `age`, `city`, `is_churn`) để huấn luyện mô hình dự đoán `is_churn`, cách tách X và y nào đúng?',
    codeSnippet: 'X = df.drop(columns=["is_churn", "id"])\ny = df["is_churn"]',
    options: [
      'Giữ nguyên cột id trong X để mô hình ghi nhớ từng khách hàng',
      'Chỉ cần gán trực tiếp X = df và y = df["is_churn"] là đủ',
      'Dùng lệnh df.drop(rows=["is_churn"]) để tách riêng cột nhãn',
      'Bỏ cả cột nhãn và cột id khỏi X để tránh rò rỉ hoặc học vẹt',
    ],
    correctIndex: 3,
    explanation:
      'Cột target phải tách riêng ra y, còn cột ID ngẫu nhiên không mang quy luật tổng quát nên cần loại khỏi X.',
  },
  {
    id: 'mcq-gen-5',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Bạn đang làm bài toán dữ liệu dạng bảng có cả cột số (`age`, `salary`) và cột chữ (`city`, `gender`). Trong Scikit-learn, công cụ nào giúp xử lý song song 2 nhóm cột này trong cùng 1 Pipeline?',
    options: [
      'ColumnTransformer ghép StandardScaler và OneHotEncoder',
      'Dùng trực tiếp StandardScaler cho toàn bộ bảng kể cả cột chữ',
      'Dùng lớp AdaptiveAvgPool2d để gộp các cột dữ liệu bảng',
      'Dùng hàm librosa.feature.mfcc để trích đặc trưng từ bảng',
    ],
    correctIndex: 0,
    explanation:
      'ColumnTransformer áp dụng bộ biến đổi riêng cho từng tập cột rồi ghép đầu ra lại thành ma trận đặc trưng hoàn chỉnh.',
  },
  {
    id: 'mcq-gen-6',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'spot_bug',
    prerequisites: ['fc-gen-fit-transform', 'fc-beg-splits'],
    prompt: 'Đoạn code dưới đây mắc lỗi nghiêm trọng gì trong quy trình Machine Learning?',
    codeSnippet: 'scaler = StandardScaler()\nX_all_scaled = scaler.fit_transform(X)\nX_train, X_test, y_train, y_test = train_test_split(X_all_scaled, y, test_size=0.2)',
    options: [
      'StandardScaler trong Scikit-learn không hỗ trợ mảng hai chiều',
      'Rò rỉ dữ liệu vì scaler đã tính mean/std trên cả tập test',
      'Hàm train_test_split bắt buộc giá trị test_size phải bằng 0.5',
      'Không có lỗi gì xảy ra, đây là quy trình chuẩn hóa hoàn chỉnh',
    ],
    correctIndex: 1,
    explanation:
      'Phải `train_test_split` TRƯỚC, sau đó mới `scaler.fit_transform(X_train)` và `scaler.transform(X_test)` (hoặc đưa scaler vào Pipeline).',
  },
  {
    id: 'mcq-gen-7',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Nếu bạn chuyển sang làm bài toán phân loại ảnh RGB (3 kênh màu: Đỏ, Lục, Lam) thay vì ảnh phổ âm thanh 1 kênh, tham số đầu tiên của tầng `nn.Conv2d` đầu tiên phải đổi thành gì?',
    codeSnippet: 'ConvBlock(in_channels=___, out_channels=32, dropout=0.1)',
    options: [
      '1 (vì mọi Conv2d luôn bắt đầu từ 1 kênh)',
      '256 (bằng kích thước vector sau khi flatten)',
      '3 (tương ứng 3 kênh màu R, G, B)',
      '10 (bằng đúng số lượng lớp cần dự đoán)',
    ],
    correctIndex: 2,
    explanation:
      'in_channels của Conv2d đầu tiên luôn phải khớp với số kênh của dữ liệu đầu vào: ảnh xám/spectrogram là 1, ảnh RGB là 3.',
  },
  {
    id: 'mcq-gen-8',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'spot_bug',
    prerequisites: ['fc-pt-gap', 'fc-beg-shape'],
    prompt: 'Khi gặp lỗi `RuntimeError: mat1 and mat2 shapes cannot be multiplied (32x512 and 256x128)` ở tầng `nn.Linear(256, 128)`, bạn cần sửa gì?',
    codeSnippet: 'self.classifier = nn.Sequential(nn.Linear(256, 128), ...)',
    options: [
      'Đổi kích thước batch_size huấn luyện từ 32 thành 256 mẫu',
      'Xóa bỏ lệnh gọi loss.backward() trong vòng lặp huấn luyện',
      'Đổi thuật toán tối ưu hóa từ AdamW sang SGD mặc định',
      'Đổi in_features của nn.Linear từ 256 thành 512 cho khớp',
    ],
    correctIndex: 3,
    explanation:
      'Lỗi cho thấy tensor đi vào có 512 đặc trưng mỗi mẫu (32x512), trong khi Linear đang mong đợi 256 (256x128). Sửa thành nn.Linear(512, 128).',
  },
  {
    id: 'mcq-gen-9',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Bạn làm bài toán phân loại nhị phân (ví dụ: Spam vs Không Spam) và tầng cuối của mạng trả về 1 logit duy nhất `nn.Linear(128, 1)`. Nên dùng hàm loss nào?',
    options: [
      'nn.BCEWithLogitsLoss() cho đầu ra 1 logit bài toán nhị phân',
      'nn.CrossEntropyLoss() dùng khi đầu ra có duy nhất 1 logit',
      'nn.MSELoss() tính sai số bình phương cho bài toán phân loại',
      'nn.AdaptiveAvgPool2d() gộp xác suất ở tầng đầu ra cuối',
    ],
    correctIndex: 0,
    explanation:
      'Khi đầu ra có 1 logit cho bài toán nhị phân, dùng BCEWithLogitsLoss(); nếu đầu ra có 2 logits thì mới dùng CrossEntropyLoss().',
  },
  {
    id: 'mcq-gen-10',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Vì sao khi lưu mô hình PyTorch để dùng lại ở project khác, tài liệu chính thức khuyên dùng `torch.save(model.state_dict(), path)` thay vì `torch.save(model, path)`?',
    options: [
      'torch.save(model, path) không thể lưu được các tầng Conv2d',
      'state_dict nhẹ và độc lập cấu trúc file/class lúc nạp lại',
      'state_dict tự động nén dung lượng tệp trọng số giảm 10 lần',
      'state_dict lưu kèm toàn bộ dữ liệu tập train ở bên trong',
    ],
    correctIndex: 1,
    explanation:
      'Lưu cả đối tượng model dùng pickle gắn chặt với cấu trúc thư mục và tên class lúc lưu; lưu state_dict() linh hoạt và bền vững hơn nhiều.',
  },
];

export const TRANSFER_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-gen-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-gen-main'],
    prompt: 'Bảo vệ đoạn code chạy chính trong file script .py để không bị tự chạy khi file khác import:',
    codeTemplate: 'if ___BLANK___ == "__main__":\n    main()',
    answer: '__name__',
    choices: ['__name__', '__main__', '__init__', 'self'],
    hint: 'Biến đặc biệt của Python có giá trị "__main__" khi file được chạy trực tiếp.',
    explanation: 'Khi chạy trực tiếp file .py, Python gán __name__ = "__main__"; khi bị import, __name__ bằng tên module.',
  },
  {
    id: 'fb-gen-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-gen-zip'],
    prompt: 'Duyệt song song hai danh sách `file_names` và `labels` trong cùng một vòng lặp:',
    codeTemplate: 'for fname, lbl in ___BLANK___(file_names, labels):\n    print(fname, lbl)',
    answer: 'zip',
    choices: ['zip', 'enumerate', 'range', 'map'],
    hint: 'Hàm built-in ghép từng cặp phần tử từ nhiều iterable.',
    explanation: 'zip(a, b) tạo ra các cặp (a[i], b[i]) giúp duyệt song song gọn gàng.',
  },
  {
    id: 'fb-gen-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Điền các giá trị thiếu (NaN) trong cột "income" bằng giá trị trung vị của chính cột đó:',
    codeTemplate: 'df["income"] = df["income"].___BLANK___(df["income"].median())',
    answer: 'fillna',
    choices: ['fillna', 'dropna', 'isna', 'replace'],
    hint: 'Phương thức điền giá trị thay thế cho các ô NaN.',
    explanation: '.fillna(value) thay thế toàn bộ giá trị NaN bằng giá trị được truyền vào.',
  },
  {
    id: 'fb-gen-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Ghép bảng `df_orders` với bảng `df_customers` theo cột khóa chung `customer_id`, giữ lại toàn bộ dòng của `df_orders`:',
    codeTemplate: 'merged = pd.___BLANK___(df_orders, df_customers, on="customer_id", how="left")',
    answer: 'merge',
    choices: ['merge', 'concat', 'groupby', 'join_rows'],
    hint: 'Hàm Pandas tương đương SQL JOIN.',
    explanation: 'pd.merge(..., on="customer_id", how="left") thực hiện Left Join giữa hai DataFrame.',
  },
  {
    id: 'fb-gen-5',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Áp dụng scaler đã fit trên tập train để biến đổi tập test mà KHÔNG tính lại mean/std mới:',
    codeTemplate: 'X_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.___BLANK___(X_test)',
    answer: 'transform',
    choices: ['transform', 'fit_transform', 'fit', 'predict'],
    hint: 'Chỉ biến đổi dữ liệu dựa trên tham số đã học từ X_train.',
    explanation: 'Tập test chỉ gọi .transform(), tuyệt đối không gọi .fit_transform() để tránh data leakage.',
  },
  {
    id: 'fb-gen-6',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Tự động chọn GPU NVIDIA nếu có, ngược lại dùng CPU:',
    codeTemplate: 'device = torch.device("cuda" if torch.___BLANK___.is_available() else "cpu")',
    answer: 'cuda',
    choices: ['cuda', 'gpu', 'device', 'mps'],
    hint: 'Module con trong torch kiểm tra card đồ họa NVIDIA.',
    explanation: 'torch.cuda.is_available() trả về True nếu máy có GPU hỗ trợ CUDA.',
  },
  {
    id: 'fb-gen-7',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Lưu từ điển trọng số mô hình PyTorch xuống file "best_model.pt":',
    codeTemplate: 'torch.save(model.___BLANK___(), "best_model.pt")',
    answer: 'state_dict',
    choices: ['state_dict', 'parameters', 'eval', 'weights'],
    hint: 'Phương thức trả về dictionary chứa toàn bộ trọng số và buffer của mô hình.',
    explanation: 'model.state_dict() trích xuất các tensor trọng số để lưu trữ gọn và độc lập.',
  },
  {
    id: 'fb-gen-8',
    notebookId: 'general',
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Đóng băng các tham số của mô hình `backbone` khi làm Transfer Learning:',
    codeTemplate: 'for param in backbone.parameters():\n    param.___BLANK___ = False',
    answer: 'requires_grad',
    choices: ['requires_grad', 'grad', 'training', 'zero_grad'],
    hint: 'Thuộc tính boolean của Tensor quyết định PyTorch có tính đạo hàm cho nó hay không.',
    explanation: 'Đặt param.requires_grad = False giúp PyTorch bỏ qua tính gradient và không cập nhật lớp đó.',
  },
];
