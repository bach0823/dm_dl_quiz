import { EXTRACTED_NOTEBOOKS } from '../extractedNotebooks';
import { McqQuestion } from './types';

export const CURATED_MCQ_QUESTIONS: McqQuestion[] = [
  // === CƠ BẢN: PYTHON TRONG NOTEBOOK ===
  {
    id: 'mcq-py-1',
    notebookId: 'urbansound8k',
    cellIndex: 8,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-unpack'],
    prompt: 'Trong đoạn code dưới đây, biến "_" dùng để làm gì?',
    codeSnippet: 'waveform, _ = librosa.load(file_path, sr=SAMPLE_RATE, mono=True)',
    options: [
      'Nhận và bỏ qua giá trị sample rate thứ hai mà hàm trả về',
      'Bắt buộc thư viện librosa chỉ trả về duy nhất mảng sóng âm',
      'Khai báo biến toàn cục lưu đường dẫn tới tệp âm thanh gốc',
      'Tạo một mảng NumPy rỗng để lọc bỏ tạp âm của tệp wav',
    ],
    correctIndex: 0,
    explanation:
      'librosa.load() luôn trả về tuple gồm 2 phần tử: (mảng_sóng, sample_rate). Trong Python, dấu "_" là quy ước đặt tên cho biến nhận giá trị không cần dùng.',
  },
  {
    id: 'mcq-py-2',
    notebookId: 'income_prediction',
    cellIndex: 7,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-dictcomp'],
    prompt: 'Biểu thức {column: {} for column in CODE_COLUMNS} tạo ra cấu trúc dữ liệu gì?',
    codeSnippet: 'CODE_COLUMNS = ["SEX", "MAR", "ENG"]\ndict_values = {column: {} for column in CODE_COLUMNS}',
    options: [
      'Một list chứa ba chuỗi tên cột theo thứ tự khai báo',
      'Một dict có mỗi key là tên cột và value là dict rỗng riêng',
      'Một set lọc ra các giá trị duy nhất từ bảng DataFrame',
      'Một tuple lồng nhau cố định không thể thêm phần tử mới',
    ],
    correctIndex: 1,
    explanation:
      'Đây là Dictionary Comprehension: duyệt từng tên cột trong CODE_COLUMNS để tạo cặp key: {} tương ứng.',
  },
  {
    id: 'mcq-py-3',
    notebookId: 'urbansound8k',
    cellIndex: 10,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-star-unpack'],
    prompt: 'Dấu * trước STRETCH_RATE_RANGE có tác dụng gì khi gọi random.uniform?',
    codeSnippet: 'STRETCH_RATE_RANGE = (0.85, 1.15)\nrate = random.uniform(*STRETCH_RATE_RANGE)',
    options: [
      'Nhân giá trị ngẫu nhiên sinh ra với tuple STRETCH_RATE_RANGE',
      'Ép kiểu kết quả trả về từ hàm uniform thành số nguyên',
      'Bung tuple (0.85, 1.15) thành 2 đối số rời cho random.uniform',
      'Truyền nguyên cả tuple (0.85, 1.15) thành đối số duy nhất',
    ],
    correctIndex: 2,
    explanation:
      'Toán tử * (unpacking) giải nén các phần tử trong tuple/list thành từng đối số riêng lẻ truyền vào hàm.',
  },
  {
    id: 'mcq-py-4',
    notebookId: 'income_prediction',
    cellIndex: 35,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-star-unpack'],
    prompt: 'Cú pháp **cm_args trong lời gọi hàm ConfusionMatrixDisplay.from_predictions làm gì?',
    codeSnippet: 'cm_args = dict(labels=LABELS, cmap="Blues", colorbar=False)\nConfusionMatrixDisplay.from_predictions(y_test, pred_cart_a, ax=ax[0, 0], **cm_args)',
    options: [
      'Tính bình phương giá trị các ô trong ma trận nhầm lẫn',
      'Ghi đè toàn bộ tham số của biểu đồ ax[0, 0] bằng None',
      'Tự động bỏ qua mọi tham số có giá trị boolean là False',
      'Bung các cặp key-value trong cm_args thành tham số đặt tên',
    ],
    correctIndex: 3,
    explanation:
      'Toán tử ** bung dictionary thành labels=LABELS, cmap="Blues", colorbar=False để tái sử dụng gọn gàng cho nhiều biểu đồ.',
  },
  {
    id: 'mcq-py-5',
    notebookId: 'urbansound8k',
    cellIndex: 10,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-slice3d', 'fc-beg-shape'],
    prompt: 'Phép gán augmented[:, :, start_step:start_step + mask_len] = 0.0 tác động lên chiều nào của tensor 3D (1, n_mels, time)?',
    codeSnippet: 'augmented[:, :, start_step:start_step + mask_len] = 0.0',
    options: [
      'Cắt trên chiều thời gian (axis 2), giữ nguyên toàn bộ kênh và tần số',
      'Xóa toàn bộ phần tử nằm ở chiều đầu tiên của tensor (axis 0)',
      'Chỉ đặt lại một điểm ảnh duy nhất tại tọa độ gốc (0, 0)',
      'Đảo ngược thứ tự toàn bộ các dải tần số n_mels theo chiều dọc',
    ],
    correctIndex: 0,
    explanation:
      'Dấu ":" ở vị trí 0 và 1 nghĩa là lấy hết toàn bộ channel và tần số; lát cắt start_step:start_step+mask_len chỉ nằm ở chiều cuối (thời gian).',
  },
  {
    id: 'mcq-py-6',
    notebookId: 'urbansound8k',
    cellIndex: 21,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-oop-super'],
    prompt: 'Vì sao trong __init__ của lớp kế thừa nn.Module (như ConvBlock) luôn phải gọi super().__init__()?',
    codeSnippet: 'class ConvBlock(nn.Module):\n    def __init__(self, in_channels, out_channels, dropout):\n        super().__init__()',
    options: [
      'Tải tự động bộ trọng số đã huấn luyện sẵn từ kho PyTorch Hub',
      'Chạy hàm khởi tạo của lớp cha để đăng ký các layer bên trong',
      'Giải phóng toàn bộ bộ nhớ đệm trên GPU trước khi dựng mạng mới',
      'Biên dịch trước các phép tính Python sang mã C++ để chạy nhanh',
    ],
    correctIndex: 1,
    explanation:
      'nn.Module quản lý danh sách tham số (parameters) và submodule thông qua cấu trúc được tạo trong __init__() của chính nó.',
  },
  {
    id: 'mcq-py-7',
    notebookId: 'urbansound8k',
    cellIndex: 15,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-py-dunder'],
    prompt: 'Khi một lớp cài đặt __len__ và __getitem__, ta có thể làm gì với đối tượng ds tạo từ lớp đó?',
    codeSnippet: 'class CachedUrbanSoundDataset(Dataset):\n    def __len__(self): return len(self.samples)\n    def __getitem__(self, idx): ...',
    options: [
      'Tự động xuất toàn bộ dữ liệu bên trong đối tượng ra tệp .csv',
      'Chạy song song tác vụ nạp dữ liệu trên nhiều máy chủ khác nhau',
      'Dùng được len(ds) xem số mẫu và ds[idx] lấy mẫu tại vị trí idx',
      'Ép kiểu trực tiếp đối tượng lớp Dataset thành một số nguyên',
    ],
    correctIndex: 2,
    explanation:
      '__len__ và __getitem__ là hai phương thức đặc biệt (dunder methods) giúp DataLoader biết kích thước tập dữ liệu và lấy từng mẫu theo chỉ số.',
  },
  {
    id: 'mcq-py-8',
    notebookId: 'income_prediction',
    cellIndex: 4,
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z00-fstring', 'fc-beg-shape'],
    prompt: 'Trong f-string f"{df.shape[0]:,} dòng", phần ":," có ý nghĩa gì?',
    codeSnippet: 'print(f"Đã nạp dữ liệu: {df.shape[0]:,} dòng, {df.shape[1]} cột.")',
    options: [
      'Làm tròn giá trị số thực chính xác đến hai chữ số thập phân',
      'Chuyển đổi kiểu dữ liệu số nguyên sang danh sách nhiều phần tử',
      'Nối thêm một dấu phẩy ngăn cách ở cuối chuỗi kết quả',
      'Chèn dấu phẩy phân cách hàng nghìn cho số lớn dễ đọc hơn',
    ],
    correctIndex: 3,
    explanation:
      'Định dạng :, trong f-string giúp hiển thị số lớn dễ đọc hơn với dấu phẩy ngăn cách mỗi 3 chữ số.',
  },

  // === TRUNG CẤP: PANDAS & DATA MINING ===
  {
    id: 'mcq-pd-1',
    notebookId: 'income_prediction',
    cellIndex: 8,
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Điều kiện invalid = df[column].notna() & ~df[column].isin(valid_keys) tìm ra những dòng nào?',
    codeSnippet: 'invalid = df[column].notna() & ~df[column].isin(dict_values[column].keys())',
    options: [
      'Các dòng không rỗng nhưng chứa mã nằm ngoài từ điển hợp lệ',
      'Các dòng đang bị thiếu dữ liệu gốc dưới dạng giá trị NaN',
      'Các dòng chứa mã hợp lệ đã khai báo trong từ điển cột',
      'Toàn bộ các dòng có giá trị bằng không trong cột đang xét',
    ],
    correctIndex: 0,
    explanation:
      '.notna() loại bỏ ô trống, dấu "~" đảo ngược kết quả .isin(...), nên biểu thức chọn các giá trị khác rỗng nhưng sai danh mục.',
  },
  {
    id: 'mcq-pd-2',
    notebookId: 'income_prediction',
    cellIndex: 14,
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Vì sao chuỗi lệnh df.groupby("SCHL").agg(...).reset_index() cần gọi .reset_index() ở cuối?',
    codeSnippet: 'education_summary = (\n    df.groupby("SCHL").agg(so_nguoi=("PERNP", "size")).reset_index()\n)',
    options: [
      'Để loại bỏ toàn bộ các dòng dữ liệu trùng lặp trong DataFrame',
      'Để đưa cột "SCHL" từ index quay lại thành cột dữ liệu thường',
      'Để sắp xếp lại cột thu nhập theo thứ tự giảm dần từ trên xuống',
      'Để chuyển đổi toàn bộ bảng kết quả DataFrame sang dictionary',
    ],
    correctIndex: 1,
    explanation:
      'Mặc định groupby() đặt khóa nhóm ("SCHL") làm index của bảng kết quả; .reset_index() biến nó thành cột thông thường để dễ truy cập education_summary["SCHL"].',
  },
  {
    id: 'mcq-pd-3',
    notebookId: 'income_prediction',
    cellIndex: 17,
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Đoạn code raw_label.split("-")[0].strip() xử lý chuỗi nhãn như thế nào?',
    codeSnippet: 'group_key = raw_label.split("-")[0].strip()',
    options: [
      'Thay thế toàn bộ dấu "-" trong chuỗi nhãn bằng khoảng trắng',
      'Lấy riêng phần văn bản đứng phía sau dấu "-" đầu tiên',
      'Cắt chuỗi tại dấu "-", lấy phần đầu và xóa khoảng trắng thừa',
      'Ghép toàn bộ các từ trong nhãn lại thành một chuỗi viết hoa',
    ],
    correctIndex: 2,
    explanation:
      'Ví dụ "ENG-Software Developer" -> split("-") cho ["ENG", "Software Developer"] -> [0] lấy "ENG" -> strip() xóa khoảng trắng thừa.',
  },
  {
    id: 'mcq-pd-4',
    notebookId: 'income_prediction',
    cellIndex: 25,
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Vì sao notebook tính q1, q2 (tam phân vị) chỉ trên data["PERNP"].iloc[train_rows] thay vì toàn bộ data?',
    codeSnippet: 'q1 = data["PERNP"].iloc[train_rows].quantile(1 / 3)\nq2 = data["PERNP"].iloc[train_rows].quantile(2 / 3)',
    options: [
      'Vì dữ liệu tập test ban đầu không có cột thu nhập PERNP',
      'Vì hàm .quantile() chỉ hỗ trợ tính trên tối đa 70% số dòng',
      'Để tăng tốc độ tính toán phân vị nhanh hơn gấp mười lần',
      'Để tránh rò rỉ dữ liệu phân phối từ tập test vào ngưỡng nhãn',
    ],
    correctIndex: 3,
    explanation:
      'Trong học máy, mọi thống kê suy ra từ dữ liệu (như ngưỡng chia nhóm, mean/std) đều phải chỉ tính trên tập train để tập test giữ tính khách quan.',
  },
  {
    id: 'mcq-pd-5',
    notebookId: 'income_prediction',
    cellIndex: 25,
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'concept',
    prerequisites: ['fc-pd-groupby-agg'],
    prompt: 'Mục đích của .reindex(LABELS, fill_value=0) sau .value_counts() là gì?',
    codeSnippet: 'labels.iloc[train_rows].value_counts().reindex(LABELS, fill_value=0)',
    options: [
      'Giữ đủ các nhãn [0, 1, 2] theo đúng thứ tự, nhãn vắng điền 0',
      'Loại bỏ các nhãn có số lượng đếm bằng 0 khỏi bảng thống kê',
      'Chuyển đổi các mã nhãn số nguyên thành nhãn chuỗi văn bản',
      'Sắp xếp các nhãn thu nhập theo tần suất xuất hiện giảm dần',
    ],
    correctIndex: 0,
    explanation:
      'value_counts() chỉ trả về các nhãn xuất hiện trong dữ liệu; .reindex(LABELS, fill_value=0) giữ bảng thống kê đầy đủ và đồng bộ giữa train và test.',
  },

  // === TRUNG CẤP: SCIKIT-LEARN & ML ===
  {
    id: 'mcq-sk-1',
    notebookId: 'income_prediction',
    cellIndex: 28,
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Tham số scoring="f1_macro" trong GridSearchCV có ý nghĩa gì?',
    codeSnippet: 'grid_cart_a = GridSearchCV(\n    DecisionTreeClassifier(criterion="gini", random_state=RANDOM_STATE),\n    cart_params, cv=folds, scoring="f1_macro", n_jobs=1,\n)',
    options: [
      'Chỉ tối ưu hóa độ chính xác tổng thể trên lớp đông mẫu nhất',
      'Chọn cấu hình theo trung bình cộng F1-score của từng lớp',
      'Bỏ qua bước Cross-Validation để huấn luyện nhanh hơn nhiều',
      'Cố định độ sâu tối đa của cây quyết định bằng một tầng duy nhất',
    ],
    correctIndex: 1,
    explanation:
      'Macro-F1 tính F1 riêng cho mỗi lớp rồi lấy trung bình cộng, giúp phản ánh công bằng hiệu năng trên cả các lớp ít mẫu.',
  },
  {
    id: 'mcq-sk-2',
    notebookId: 'income_prediction',
    cellIndex: 28,
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Thuộc tính grid_cart_a.best_estimator_ trả về gì sau khi fit?',
    codeSnippet: 'grid_cart_a.fit(x_train_a, y_train)\ncart_a = grid_cart_a.best_estimator_\npred_cart_a = cart_a.predict(x_test_a)',
    options: [
      'Giá trị điểm số F1 cao nhất đạt được dưới dạng số thực',
      'Từ điển chứa tên và giá trị các siêu tham số tốt nhất',
      'Mô hình cây quyết định tốt nhất đã fit xong trên tập train',
      'Ma trận nhầm lẫn đánh giá kết quả dự đoán trên tập test',
    ],
    correctIndex: 2,
    explanation:
      'best_estimator_ là đối tượng mô hình tốt nhất (có thể gọi .predict() ngay), còn best_score_ là điểm CV và best_params_ là dict tham số.',
  },
  {
    id: 'mcq-sk-3',
    notebookId: 'urbansound8k',
    cellIndex: 19,
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-beg-splits'],
    prompt: 'Vì sao baseline SVM trong UrbanSound8K dùng Pipeline([("scaler", StandardScaler()), ("svm", SVC(...))])?',
    codeSnippet: 'Pipeline([("scaler", StandardScaler()), ("svm", SVC(...))])',
    options: [
      'Để tự động chuyển đổi tệp âm thanh WAV thành ảnh phổ PNG',
      'Để nhân đôi số lượng mẫu âm thanh có trong tập huấn luyện',
      'Vì lớp SVC sẽ báo lỗi nếu thiếu tên bước đặt là "scaler"',
      'Để chuẩn hóa đặc trưng MFCC gắn gọn vào quy trình đánh giá',
    ],
    correctIndex: 3,
    explanation:
      'SVM rất nhạy với thang đo đặc trưng. Gói StandardScaler vào Pipeline giúp quy trình chuẩn hóa + phân loại gắn liền nhau và không bị rò rỉ dữ liệu.',
  },

  // === TRUNG CẤP: LIBROSA & AUDIO ===
  {
    id: 'mcq-lib-1',
    notebookId: 'urbansound8k',
    cellIndex: 8,
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    questionType: 'concept',
    prerequisites: ['fc-lib-mel'],
    prompt: 'Vì sao hàm load_and_preprocess_waveform phải gọi librosa.util.fix_length(waveform, size=TARGET_SAMPLES)?',
    codeSnippet: 'waveform, _ = librosa.load(file_path, sr=SAMPLE_RATE, mono=True)\nreturn librosa.util.fix_length(waveform, size=TARGET_SAMPLES)',
    options: [
      'Cố định độ dài mọi clip về 4 giây để đồng bộ kích thước batch',
      'Trộn hai kênh âm thanh stereo thành một kênh mono duy nhất',
      'Khuếch đại âm lượng của tệp nhỏ nhất lên mức cực đại chuẩn',
      'Lọc bỏ hoàn toàn tạp âm nền môi trường xung quanh đoạn thu',
    ],
    correctIndex: 0,
    explanation:
      'Các clip UrbanSound8K có độ dài khác nhau (<= 4s). fix_length cắt bớt hoặc đệm thêm số 0 để tất cả có đúng TARGET_SAMPLES mẫu.',
  },
  {
    id: 'mcq-lib-2',
    notebookId: 'urbansound8k',
    cellIndex: 8,
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    questionType: 'concept',
    prerequisites: ['fc-lib-mel'],
    prompt: 'Phép tính (log_mels - log_mels.mean()) / (log_mels.std() + 1e-6) thực hiện kỹ thuật gì?',
    codeSnippet: 'norm_spec = (log_mels - log_mels.mean()) / (log_mels.std() + 1e-6)',
    options: [
      'Chuyển đổi kiểu dữ liệu toàn bộ ma trận sang số nguyên 64-bit',
      'Chuẩn hóa Z-score cho từng mẫu và tránh chia cho 0 nhờ 1e-6',
      'Lọc bỏ toàn bộ dải tần số nằm cao hơn ngưỡng 1e-6 Hz',
      'Nén ảnh phổ spectrogram đầu vào về đúng kích thước 1×1',
    ],
    correctIndex: 1,
    explanation:
      'Z-score normalization giúp dữ liệu đầu vào ổn định cho mạng neural; 1e-6 (epsilon) ngăn lỗi ZeroDivisionError nếu đoạn âm thanh hoàn toàn im lặng.',
  },
  {
    id: 'mcq-lib-3',
    notebookId: 'urbansound8k',
    cellIndex: 18,
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    questionType: 'concept',
    prerequisites: ['fc-beg-axis-dim', 'fc-beg-shape', 'fc-lib-mfcc'],
    prompt: 'Khi mfcc có shape (40, time), kết quả của np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)]) có kích thước bao nhiêu?',
    codeSnippet: 'mfcc = librosa.feature.mfcc(y=waveform, sr=SAMPLE_RATE, n_mfcc=40, ...)\nvec = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])',
    options: [
      'Ma trận 2 chiều có kích thước chính xác là (40, 2)',
      'Vector 1 chiều chỉ gồm đúng 40 phần tử trung bình',
      'Vector 1 chiều gồm 80 phần tử ghép từ mean và std',
      'Ma trận 2 chiều có kích thước phụ thuộc thời gian (80, time)',
    ],
    correctIndex: 2,
    explanation:
      'mean(axis=1) cho vector 40 chiều, std(axis=1) cho vector 40 chiều; np.concatenate nối 2 vector thành 80 chiều.',
  },

  // === NÂNG CAO: PYTORCH & 2D CNN ===
  {
    id: 'mcq-pt-1',
    notebookId: 'urbansound8k',
    cellIndex: 21,
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Vì sao nn.Conv2d trong ConvBlock đặt tham số bias=False?',
    codeSnippet: 'nn.Conv2d(in_channels, out_channels, kernel_size=3, padding=1, bias=False),\nnn.BatchNorm2d(out_channels),',
    options: [
      'Vì PyTorch không hỗ trợ tham số bias khi kernel_size bằng 3',
      'Để tắt hoàn toàn hàm kích hoạt phi tuyến ReLU phía sau khối',
      'Để giảm kích thước chiều cao và chiều rộng ảnh đi một nửa',
      'Vì BatchNorm2d ngay sau đã trừ mean và tự có tham số dịch chuyển',
    ],
    correctIndex: 3,
    explanation:
      'Khi dùng Conv2d -> BatchNorm2d, phép trừ trung bình của BatchNorm làm mất tác dụng của bias trong Conv2d; đặt bias=False tiết kiệm tham số.',
  },
  {
    id: 'mcq-pt-2',
    notebookId: 'urbansound8k',
    cellIndex: 21,
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'trace',
    prerequisites: ['fc-beg-shape', 'fc-pt-gap'],
    prompt: 'Nếu đầu vào của self.global_pool = nn.AdaptiveAvgPool2d((1, 1)) có shape (32, 256, 8, 10), đầu ra sau khi qua cả global_pool và torch.flatten(x, 1) sẽ có shape nào?',
    codeSnippet: 'x = self.global_pool(self.features(x))\nreturn self.classifier(torch.flatten(x, 1))',
    options: [
      '(32, 256)',
      '(32, 20480)',
      '(32, 256, 1, 1)',
      '(1, 256)',
    ],
    correctIndex: 0,
    explanation:
      'AdaptiveAvgPool2d((1, 1)) đưa (32, 256, 8, 10) về (32, 256, 1, 1), sau đó torch.flatten(x, 1) duỗi từ chiều 1 để được (32, 256).',
  },
  {
    id: 'mcq-pt-3',
    notebookId: 'urbansound8k',
    cellIndex: 24,
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-tensor'],
    prompt: 'Trong train_one_epoch, phép tính loss_sum += loss.item() * specs.size(0) nhân thêm specs.size(0) để làm gì?',
    codeSnippet: 'loss_sum += loss.item() * specs.size(0)\n...\nreturn loss_sum / total, correct / total',
    options: [
      'Để phóng đại giá trị loss giúp độ lớn gradient tăng nhanh hơn',
      'Nhân thêm batch size để tính chính xác tổng loss cả epoch',
      'Vì PyTorch bắt buộc nhân giá trị loss với số kênh của ảnh',
      'Để sao chép giá trị hàm mất mát từ bộ nhớ CPU sang GPU',
    ],
    correctIndex: 1,
    explanation:
      'Batch cuối cùng của epoch có thể nhỏ hơn BATCH_SIZE; nhân với specs.size(0) rồi chia tổng số mẫu total cho ra loss trung bình chính xác của cả epoch.',
  },
  {
    id: 'mcq-pt-4',
    notebookId: 'urbansound8k',
    cellIndex: 24,
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-pt-eval-nograd', 'fc-py-with-decorator'],
    prompt: 'Decorator @torch.no_grad() trên hàm evaluate_model có tác dụng gì?',
    codeSnippet: '@torch.no_grad()\ndef evaluate_model(model, loader, criterion):',
    options: [
      'Tự động chuyển mô hình về chế độ huấn luyện train() khi gọi',
      'Xóa toàn bộ trọng số mô hình trên GPU sau khi chạy xong',
      'Tắt lưu đồ thị tính gradient trong hàm để giảm bộ nhớ RAM',
      'Ép hàm mất mát CrossEntropyLoss luôn trả về giá trị bằng 0',
    ],
    correctIndex: 2,
    explanation:
      'Khi đánh giá hoặc suy luận không cần backpropagation, @torch.no_grad() giúp không lưu các tensor trung gian cho đạo hàm.',
  },
  {
    id: 'mcq-pt-5',
    notebookId: 'urbansound8k',
    cellIndex: 47,
    difficulty: 'advanced',
    topic: 'pytorch_cnn',
    questionType: 'concept',
    prerequisites: ['fc-beg-shape', 'fc-pt-unsqueeze'],
    prompt: 'Vì sao trong predict_audio_file phải gọi .unsqueeze(0) lần nữa lên kết quả của compute_log_mel_spectrogram(waveform)?',
    codeSnippet: 'spec_input = compute_log_mel_spectrogram(waveform).unsqueeze(0).to(DEVICE)',
    options: [
      'Vì phương thức .to(DEVICE) chỉ chấp nhận đầu vào tensor 4D',
      'Để nhân đôi độ phân giải tần số và thời gian của phổ âm thanh',
      'Để ép kiểu dữ liệu của tensor spectrogram sang torch.long',
      'Để thêm chiều Batch=1 (từ 3D thành 4D) khớp đầu vào Conv2d',
    ],
    correctIndex: 3,
    explanation:
      'nn.Conv2d luôn kỳ vọng đầu vào 4D (Batch, Channel, Height, Width); khi dự đoán 1 file lẻ phải thêm chiều Batch=1 ở vị trí 0.',
  },
];

/**
 * Sinh thêm các câu hỏi nhận diện toàn bộ đoạn InputCell (coverMode: 'full')
 * theo quy tắc của ipynb-quiz-capacitor-apk: phủ 100% các đoạn code từ hai notebook.
 */
export function buildFullCellSegmentMcqs(): McqQuestion[] {
  const segmentQuestions: McqQuestion[] = [];
  for (const nb of EXTRACTED_NOTEBOOKS) {
    const codeCells = nb.cells.filter((c) => c.cellType === 'code' && c.segments.length > 0);
    for (let i = 0; i < codeCells.length; i++) {
      const cell = codeCells[i];
      for (const seg of cell.segments) {
        // Pick up to 3 distractor sections from other cells in the same notebook
        const otherSections = Array.from(
          new Set(
            codeCells
              .filter((other) => other.section !== cell.section)
              .map((other) => other.section),
          ),
        ).slice(0, 3);

        if (otherSections.length < 3) continue;

        const options = [cell.section, ...otherSections];
        // Deterministic rotation based on cellIndex & segmentIndex so answer isn't always index 0
        const rotateBy = (cell.cellIndex + seg.segmentIndex) % options.length;
        const rotated = [
          ...options.slice(rotateBy),
          ...options.slice(0, rotateBy),
        ];
        const correctIndex = rotated.indexOf(cell.section);

        segmentQuestions.push({
          id: `seg-${nb.id}-c${cell.cellIndex}-s${seg.segmentIndex}`,
          notebookId: nb.id,
          cellIndex: cell.cellIndex,
          segmentLabel: `Đoạn ${seg.segmentIndex}/${seg.totalSegments} (Dòng ${seg.startLine}–${seg.endLine})`,
          difficulty: nb.id === 'urbansound8k' ? 'intermediate' : 'basic',
          topic: nb.id === 'urbansound8k' ? 'pytorch_cnn' : 'pandas_dm',
          prompt: `Đoạn code dưới đây (Cell ${cell.cellIndex}, Đoạn ${seg.segmentIndex}/${seg.totalSegments}: Dòng ${seg.startLine}–${seg.endLine}) thuộc bước nào trong ${nb.fileName}?`,
          codeSnippet: seg.code,
          options: rotated,
          correctIndex,
          explanation: `Đoạn này nằm ở Cell ${cell.cellIndex} thuộc mục "${cell.section}" của ${nb.fileName}.`,
        });
      }
    }
  }
  return segmentQuestions;
}
