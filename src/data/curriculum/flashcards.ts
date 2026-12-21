import { FlashcardItem } from './types';

export const FLASHCARDS: FlashcardItem[] = [
  // === PYTHON BRIDGE (CƠ BẢN) ===
  {
    id: 'fc-py-unpack',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Tuple Unpacking & biến _',
    signature: 'a, _ = (giá_trị_1, giá_trị_2)',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nten, _ = ("An", 9)\nprint(ten)  # "An"  (chỉ lấy phần tử thứ 1)\nprint(_)    # 9     (phần tử thứ 2 không dùng tới)\n\n# Trong Notebook âm thanh:\n# librosa.load(...) trả về cặp (mảng_sóng_âm, 22050)\nwaveform, _ = librosa.load(file_path, sr=22050, mono=True)\n# -> waveform là mảng số thực 1D, _ là số 22050',
    meaning:
      'Khi hàm trả về 1 cặp gồm 2 giá trị (tuple), viết "a, _ = ..." sẽ tách riêng: biến "a" lấy giá trị thứ 1, biến "_" nhận giá trị thứ 2 nhưng báo hiệu "phía sau không dùng tới".',
    beginnerGotcha:
      'Nếu quên ", _" và chỉ viết waveform = librosa.load(...), thì waveform sẽ nhận nguyên cả cặp (mảng_âm_thanh, 22050) thay vì chỉ mảng âm thanh.',
  },
  {
    id: 'fc-py-enumerate',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'enumerate(..., start=1)',
    signature: 'for stt, gia_tri in enumerate(danh_sach, start=1):',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nmon = ["Toán", "Lý", "Hóa"]\nfor stt, ten in enumerate(mon, start=1):\n    print(stt, ten)\n# In ra:\n# 1 Toán\n# 2 Lý\n# 3 Hóa\n\n# Trong Notebook: duyệt các tốc độ học kèm số thứ tự\nfor idx, lr_val in enumerate(tuning_lrs, 1):',
    meaning:
      'Duyệt qua từng phần tử trong danh sách VÀ tự động đếm kèm số thứ tự (mặc định đếm từ 0; truyền start=1 để đếm từ 1).',
    beginnerGotcha:
      'Thứ tự luôn là (số_thứ_tự, giá_trị). Đừng viết ngược thành (lr_val, idx).',
  },
  {
    id: 'fc-py-dictcomp',
    notebookId: 'income_prediction',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Dictionary Comprehension',
    signature: '{key: value for item in list}',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nnames = ["An", "Bình"]\nscores = {name: 0 for name in names}\nprint(scores)  # {"An": 0, "Bình": 0}\n\n# Trong Notebook: tạo dict rỗng riêng cho từng cột\ndict_values = {column: {} for column in CODE_COLUMNS}',
    meaning:
      'Cách viết gọn 1 dòng để tạo dictionary mới bằng vòng lặp for. Với mỗi phần tử, Python tạo một cặp key: value mới.',
    beginnerGotcha:
      'Tránh viết dict.fromkeys(CODE_COLUMNS, {}) vì tất cả key sẽ dùng chung đúng 1 dict rỗng {} (sửa cột này kéo theo sửa cột kia).',
  },
  {
    id: 'fc-py-star-unpack',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Toán tử * và ** khi gọi hàm',
    signature: 'func(*tuple_args, **dict_kwargs)',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\ncap_so = (1, 10)\nrandom.randint(*cap_so)      # tương đương random.randint(1, 10)\n\ntuy_chon = {"sep": "-"}\nprint("A", "B", **tuy_chon)  # tương đương print("A", "B", sep="-")\n\n# Trong Notebook:\nrate = random.uniform(*STRETCH_RATE_RANGE)',
    meaning:
      'Khi gọi hàm:\n• Dấu * bung tuple/list thành từng đối số rời.\n• Dấu ** bung dictionary thành các cặp tên=giá_trị.',
    beginnerGotcha:
      'Nếu quên dấu * ở random.uniform(STRETCH_RATE_RANGE), Python coi cả tuple là đối số thứ 1 và báo lỗi thiếu đối số thứ 2.',
  },
  {
    id: 'fc-py-slice3d',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Slicing mảng nhiều chiều & đảo ngược',
    signature: 'arr[:, :, a:b]  ·  arr[::-1][:3]',
    exampleFromNotebook:
      '# Ví dụ Python thuần (đảo ngược & lấy top 3):\nnums = [10, 40, 20, 50]\nprint(nums[::-1])      # [50, 20, 40, 10] (đảo ngược)\nprint(nums[::-1][:3])  # [50, 20, 40]     (3 phần tử đầu)\n\n# Mảng 3D: dấu ":" nghĩa là "lấy toàn bộ chiều đó"\naugmented[:, :, start:end] = 0.0',
    meaning:
      'Dấu ":" đứng một mình có nghĩa là giữ nguyên toàn bộ chiều đó. "[::-1]" đảo ngược thứ tự danh sách, rồi "[:3]" lấy 3 phần tử đầu tiên.',
    beginnerGotcha:
      'Trong Python, lát cắt a:b luôn lấy từ a đến b-1 (không bao gồm b).',
  },
  {
    id: 'fc-py-oop-super',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'class & super().__init__()',
    signature: 'class LopCon(LopCha):\n    def __init__(self):\n        super().__init__()',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nclass DongVat:\n    def __init__(self, ten):\n        self.ten = ten\n\nclass Meo(DongVat):\n    def __init__(self, ten):\n        super().__init__(ten)  # chạy __init__ của lớp cha trước\n\n# Trong PyTorch: mạng CNN kế thừa từ nn.Module\nclass ConvBlock(nn.Module):\n    def __init__(self, in_channels, out_channels, dropout):\n        super().__init__()',
    meaning:
      'Tạo một lớp (class) mới thừa hưởng sẵn tính năng từ lớp cha. Dòng super().__init__() gọi hàm khởi tạo của lớp cha để thiết lập phần nền trước khi thêm thuộc tính riêng.',
    beginnerGotcha:
      'Trong PyTorch, quên gọi super().__init__() bên trong class kế thừa nn.Module sẽ gây lỗi AttributeError ngay khi khai báo layer.',
  },
  {
    id: 'fc-py-dunder',
    notebookId: 'urbansound8k',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: '__len__ và __getitem__',
    signature: 'def __len__(self): ...  ·  def __getitem__(self, idx): ...',
    exampleFromNotebook:
      '# Ví dụ Python thuần:\nclass HopSo:\n    def __init__(self, data):\n        self.data = data\n    def __len__(self):\n        return len(self.data)      # để gọi được len(hop)\n    def __getitem__(self, idx):\n        return self.data[idx]      # để gọi được hop[0]\n\nhop = HopSo([10, 20, 30])\nprint(len(hop), hop[1])  # 3 20',
    meaning:
      'Hai hàm đặc biệt có 2 dấu gạch dưới ở đầu và cuối. Khi viết 2 hàm này trong một class, đối tượng tạo ra sẽ dùng được len(obj) và truy cập theo chỉ số obj[idx].',
    beginnerGotcha:
      'Thiếu 1 dấu gạch dưới (ví dụ _len_ thay vì __len__) thì Python coi như hàm thường và len(obj) sẽ báo lỗi TypeError.',
  },
  {
    id: 'fc-py-with-decorator',
    notebookId: 'shared',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Context Manager (with) & Decorator (@)',
    signature: 'with open(...) as f:  ·  @ten_decorator',
    exampleFromNotebook:
      '# 1. Khối with: tự đóng file khi chạy xong khối\nwith open("data.txt") as f:\n    noi_dung = f.read()\n\n# 2. Decorator (@): gắn thêm hành vi cho cả hàm bên dưới\n@torch.no_grad()\ndef evaluate_model(model, loader, criterion):\n    ...  # khi hàm chạy, PyTorch không tính gradient',
    meaning:
      '• "with" mở một tài nguyên/chế độ tạm thời rồi tự động dọn dẹp (đóng file, tắt tính toán thừa) khi thoát khỏi khối lệnh.\n• "@decorator" đặt ngay trên "def" để bọc thêm cài đặt cho toàn bộ hàm bên dưới.',
    beginnerGotcha:
      'Mọi dòng lệnh nằm trong khối "with" bắt buộc thụt lề; lệnh ngay dưới dòng "@decorator" phải là "def".',
  },

  // === PANDAS & DATA MINING (TRUNG CẤP) ===
  {
    id: 'fc-pd-groupby-agg',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'groupby().agg(...).reset_index()',
    signature: 'df.groupby("cột_nhóm").agg(tên_mới=("cột_tính", "hàm")).reset_index()',
    exampleFromNotebook:
      '# Bảng gốc df:\n#   SCHL  PERNP\n#   16    50000\n#   16    70000\n#   21    90000\n\ndf.groupby("SCHL").agg(\n    so_nguoi=("PERNP", "size"),\n    thu_nhap_trung_vi=("PERNP", "median"),\n).reset_index()\n# Kết quả:\n#   SCHL  so_nguoi  thu_nhap_trung_vi\n#   16    2         60000.0\n#   21    1         90000.0',
    meaning:
      'Gom các dòng có cùng giá trị ở cột "SCHL", tính thống kê theo nhóm (size = đếm dòng, median = trung vị), rồi .reset_index() đưa "SCHL" trở lại làm cột bình thường.',
    beginnerGotcha:
      'Nếu quên .reset_index(), "SCHL" nằm ở cột chỉ mục (index) nên gọi df["SCHL"] sẽ báo lỗi KeyError.',
  },
  {
    id: 'fc-pd-map',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'Series.map(dict_or_series)',
    signature: 'df["col"].map(bảng_ánh_xạ)',
    exampleFromNotebook:
      '# Ví dụ:\nbang = {1: "Nam", 2: "Nữ"}\ns = pd.Series([1, 2, 1, 9])\ns.map(bang)\n# Kết quả: ["Nam", "Nữ", "Nam", NaN]\n\n# Trong Notebook: đổi mã học vấn thành chữ\neducation_summary["SCHL"].astype(int).map(dict_values["SCHL"])',
    meaning:
      'Tra từng giá trị trong cột qua dictionary (hoặc Series) để đổi từ mã số sang nhãn chữ tương ứng.',
    beginnerGotcha:
      'Giá trị nào không có trong bảng ánh xạ (như số 9 ở ví dụ trên) sẽ tự biến thành NaN (bị thiếu).',
  },
  {
    id: 'fc-pd-isin-notna',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: '.notna() & ~.isin(...)',
    signature: 'df[col].notna() & ~df[col].isin(danh_sach_hop_le)',
    exampleFromNotebook:
      '# Ví dụ:\nhop_le = [1, 2]\ns = pd.Series([1, 9, None, 2])\ns.notna()                  # [True,  True,  False, True]\n~s.isin(hop_le)            # [False, True,  True,  False]\ns.notna() & ~s.isin(hop_le)# [False, True,  False, False]  <- chỉ bắt số 9',
    meaning:
      'Tìm những dòng CÓ dữ liệu (notna) nhưng giá trị đó KHÔNG nằm trong danh sách hợp lệ (dấu ~ là phủ định NOT trên từng dòng).',
    beginnerGotcha:
      'Trong Pandas phải dùng "&", "|", "~" kèm ngoặc đơn () cho từng vế; không dùng từ khóa "and", "or", "not".',
  },
  {
    id: 'fc-pd-quantile-reindex',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: '.quantile() & .reindex(..., fill_value=0)',
    signature: 's.quantile(1/3)  ·  counts.reindex(LABELS, fill_value=0)',
    exampleFromNotebook:
      '# Ví dụ 1 — quantile(0.5) là trung vị, quantile(1/3) là ngưỡng 33%:\npd.Series([10, 20, 30, 40]).quantile(0.5)  # 25.0\n\n# Ví dụ 2 — reindex ép đủ mọi nhãn:\ncounts = pd.Series({0: 5, 2: 3})  # thiếu nhãn 1\ncounts.reindex([0, 1, 2], fill_value=0)\n# Kết quả: {0: 5, 1: 0, 2: 3}',
    meaning:
      'quantile(p) tìm giá trị mốc chia p phần dữ liệu nhỏ nhất. reindex(LABELS, fill_value=0) ép bảng đếm phải đủ mọi nhãn [0, 1, 2], nhãn nào chưa xuất hiện sẽ tự điền 0.',
    beginnerGotcha:
      'Chỉ tính quantile trên train_rows trước khi gán nhãn để tránh rò rỉ dữ liệu (data leakage) từ tập test.',
  },
  {
    id: 'fc-pd-itertuples',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    term: 'df.itertuples(index=False)',
    signature: 'for row in df.itertuples(index=False): row.ten_cot',
    exampleFromNotebook:
      '# Bảng df có 2 cột: fold, classID\nfor row in df.itertuples(index=False):\n    print(row.fold, row.classID)\n# In từng dòng nhanh hơn iterrows():\n# 1 3\n# 2 7',
    meaning:
      'Duyệt từng dòng của DataFrame dưới dạng namedtuple — truy cập giá trị từng cột bằng dấu chấm (row.fold, row.classID), tốc độ nhanh hơn nhiều so với iterrows().',
    beginnerGotcha:
      'index=False bỏ qua cột Index đầu tiên, tránh lệch vị trí nếu unpack trực tiếp từng phần tử của dòng.',
  },

  // === SCIKIT-LEARN & ML (TRUNG CẤP) ===
  {
    id: 'fc-sk-split',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'train_test_split(..., random_state=...)',
    signature: 'train_idx, test_idx = train_test_split(arr, test_size=0.3, random_state=42)',
    exampleFromNotebook:
      '# Ví dụ có 10 phần tử [0..9], lấy 30% làm test:\ntrain_idx, test_idx = train_test_split(np.arange(10), test_size=0.3, random_state=42)\n# -> train_idx có 7 số, test_idx có 3 số (luôn giống nhau nếu giữ random_state=42)',
    meaning:
      'Chia ngẫu nhiên dữ liệu (hoặc mảng chỉ số dòng) thành tập huấn luyện (train) và tập kiểm tra (test) theo tỷ lệ test_size. random_state cố định kết quả chia để chạy lại vẫn ra y hệt.',
    beginnerGotcha:
      'Nếu không truyền random_state, mỗi lần chạy lại notebook sẽ bốc ra bộ train/test khác nhau.',
  },
  {
    id: 'fc-sk-gridsearch',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'GridSearchCV(..., cv=folds, scoring="f1_macro")',
    signature: 'grid = GridSearchCV(model, param_grid, cv=5, scoring="f1_macro")\ngrid.fit(X_train, y_train)',
    exampleFromNotebook:
      '# Thử mọi cặp siêu tham số: 2 × 2 = 4 tổ hợp × 5 fold = 20 lượt train\nparam_grid = {"max_depth": [5, 10], "min_samples_leaf": [1, 5]}\ngrid = GridSearchCV(DecisionTreeClassifier(), param_grid, cv=5, scoring="f1_macro")\ngrid.fit(X_train, y_train)\nbest_model = grid.best_estimator_  # mô hình tốt nhất đã train lại',
    meaning:
      'Tự động thử lần lượt mọi tổ hợp tham số bằng Cross-Validation trên tập train, rồi chọn mô hình đạt điểm cao nhất theo thước đo scoring (ở đây là f1_macro).',
    beginnerGotcha:
      'Chỉ gọi grid.fit(X_train, y_train); tuyệt đối không đưa X_test vào GridSearchCV.',
  },
  {
    id: 'fc-sk-report',
    notebookId: 'shared',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'classification_report(..., output_dict=True)',
    signature: 'classification_report(y_true, y_pred, output_dict=True, zero_division=0)',
    exampleFromNotebook:
      '# Khi output_dict=True, hàm trả về dict để lấy số trực tiếp:\nreport = classification_report(y_test, y_pred, output_dict=True, zero_division=0)\nprint(report["macro avg"]["f1-score"])  # ví dụ: 0.784',
    meaning:
      'Tính Precision, Recall, F1-score cho từng lớp và trung bình. Bật output_dict=True để nhận dictionary thay vì chuỗi văn bản, giúp dễ trích số đưa vào bảng so sánh.',
    beginnerGotcha:
      'zero_division=0 ngăn cảnh báo/lỗi chia cho 0 khi có một lớp không bao giờ được mô hình dự đoán.',
  },
  {
    id: 'fc-sk-joblib',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    term: 'pathlib.Path & joblib.dump',
    signature: 'OUTPUT_DIR.mkdir(parents=True, exist_ok=True)\njoblib.dump(model, path)',
    exampleFromNotebook:
      '# Path dùng dấu "/" để ghép đường dẫn an toàn trên Windows/Linux/Mac:\nOUTPUT_DIR = Path("models")\nOUTPUT_DIR.mkdir(parents=True, exist_ok=True)  # tạo thư mục nếu chưa có\nmodel_path = OUTPUT_DIR / "rf_model.joblib"\njoblib.dump(rf_model, model_path)              # lưu mô hình xuống file',
    meaning:
      'Path nối đường dẫn bằng dấu "/" không cần lo lỗi "\\\\" trên Windows; mkdir(..., exist_ok=True) tạo thư mục mà không lỗi nếu đã tồn tại; joblib.dump lưu mô hình sklearn ra đĩa.',
    beginnerGotcha:
      'Phép nối đường dẫn bằng dấu "/" chỉ chạy khi vế trái là đối tượng Path, không chạy với chuỗi str thường.',
  },

  // === LIBROSA & AUDIO (TRUNG CẤP) ===
  {
    id: 'fc-lib-mel',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    term: 'melspectrogram & power_to_db',
    signature: 'mels = librosa.feature.melspectrogram(y=w, sr=sr, n_mels=128)\nlog_mels = librosa.power_to_db(mels, ref=1.0)',
    exampleFromNotebook:
      '# Đầu vào: sóng âm 1D (ví dụ 4 giây @ 22050 Hz -> shape (88200,))\nmels = librosa.feature.melspectrogram(y=waveform, sr=22050, n_mels=128, n_fft=1024, hop_length=512)\n# -> Đầu ra 2D: shape (128, 173)  (128 dải tần × 173 khung thời gian)\nlog_mels = librosa.power_to_db(mels, ref=1.0)  # đổi sang thang dB',
    meaning:
      'Biến mảng âm thanh 1D thành "bức ảnh 2D" theo tần số (Mel) và thời gian, sau đó power_to_db chuyển năng lượng sang thang logarit (dB) giống cách tai người nghe to/nhỏ.',
    beginnerGotcha:
      'Sau power_to_db nên chuẩn hóa Z-score (trừ mean chia std) để giá trị nằm quanh 0 giúp CNN học ổn định.',
  },
  {
    id: 'fc-lib-aug',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    term: 'time_stretch & pitch_shift',
    signature: 'time_stretch(y, rate=r)  ·  pitch_shift(y, sr=sr, n_steps=s)',
    exampleFromNotebook:
      '# Đổi tốc độ phát nhưng giữ nguyên độ cao (giọng):\nfast = librosa.effects.time_stretch(waveform, rate=1.2)  # nhanh hơn -> mảng ngắn lại\nslow = librosa.effects.time_stretch(waveform, rate=0.8)  # chậm hơn -> mảng dài ra\n\n# Do độ dài đã đổi, phải cắt/đệm lại về đúng TARGET_SAMPLES:\nfixed = librosa.util.fix_length(fast, size=TARGET_SAMPLES)',
    meaning:
      'Hai kỹ thuật tăng cường dữ liệu âm thanh:\n• time_stretch: đổi tốc độ (giữ cao độ).\n• pitch_shift: nâng/hạ cao độ theo nửa cung (giữ tốc độ).',
    beginnerGotcha:
      'rate > 1 là phát nhanh hơn (ngắn đi), rate < 1 là chậm hơn (dài ra). Luôn fix_length sau time_stretch.',
  },
  {
    id: 'fc-lib-mfcc',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    term: 'librosa.feature.mfcc & np.concatenate',
    signature: 'mfcc = librosa.feature.mfcc(y=w, sr=sr, n_mfcc=40)\nnp.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])',
    exampleFromNotebook:
      '# mfcc có shape (40, 173): 40 đặc trưng × 173 khung thời gian\nmean_vec = mfcc.mean(axis=1)  # shape (40,)  — gộp trục thời gian\nstd_vec  = mfcc.std(axis=1)   # shape (40,)  — gộp trục thời gian\nfeat = np.concatenate([mean_vec, std_vec])  # nối lại -> shape (80,)',
    meaning:
      'Trích 40 hệ số MFCC theo thời gian, lấy trung bình và độ lệch chuẩn dọc trục ngang (axis=1) rồi nối thành 1 vector cố định 80 số để đưa vào SVM / RandomForest.',
    beginnerGotcha:
      'axis=1 gộp mất chiều thời gian (173), giữ lại 40 chiều đặc trưng (axis=0).',
  },

  // === PYTORCH & 2D CNN (NÂNG CAO) ===
  {
    id: 'fc-pt-unsqueeze',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    term: 'torch.tensor(...).unsqueeze(0)',
    signature: 'torch.tensor(arr, dtype=torch.float32).unsqueeze(0)',
    exampleFromNotebook:
      '# norm_spec là ảnh 2D: shape (128, 173)\nt = torch.tensor(norm_spec, dtype=torch.float32)\n# -> t.shape là (128, 173)\nt = t.unsqueeze(0)\n# -> t.shape là (1, 128, 173)  (chèn thêm chiều Channel=1 ở vị trí 0)',
    meaning:
      'Chuyển mảng NumPy 2D thành Tensor PyTorch kiểu float32 rồi chèn thêm 1 chiều kênh ở đầu để tạo thành (C, H, W) phù hợp với lớp Conv2d.',
    beginnerGotcha:
      'Conv2d đòi đầu vào 4D (Batch, C, H, W). Trong Dataset mỗi mẫu phải trả ra 3D (C, H, W) để DataLoader tự gom thành 4D.',
  },
  {
    id: 'fc-pt-convblock',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    term: 'Conv2d(bias=False) + BatchNorm2d + Dropout2d',
    signature: 'nn.Conv2d(in_c, out_c, kernel_size=3, padding=1, bias=False)',
    exampleFromNotebook:
      '# Đầu vào: (B, 1, 128, 173)\nnn.Conv2d(1, 32, kernel_size=3, padding=1, bias=False)  # -> (B, 32, 128, 173)\nnn.BatchNorm2d(32)                                       # num_features = 32\nnn.ReLU()\nnn.Dropout2d(0.2)                                        # tắt ngẫu nhiên 20% kênh',
    meaning:
      'Conv2d quét bộ lọc 3×3 (padding=1 giữ nguyên H×W); bias=False vì BatchNorm2d ngay sau đã tự có hệ số cộng dịch; Dropout2d tắt ngẫu nhiên cả bản đồ kênh để giảm overfitting.',
    beginnerGotcha:
      'out_channels của Conv2d (vd: 32) bắt buộc bằng đúng số truyền vào BatchNorm2d(32) ngay sau nó.',
  },
  {
    id: 'fc-pt-gap',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    term: 'AdaptiveAvgPool2d((1, 1)) & torch.flatten(x, 1)',
    signature: 'self.global_pool = nn.AdaptiveAvgPool2d((1, 1))\ntorch.flatten(x, 1)',
    exampleFromNotebook:
      '# Theo dõi shape:\n# x sau Conv:        (B, 256, 8, 10)\nx = self.global_pool(x)   # -> (B, 256, 1, 1)  (ép mọi H×W về 1×1)\nx = torch.flatten(x, 1)   # -> (B, 256)        (giữ B, duỗi 3 chiều sau)\nout = self.classifier(x)  # -> (B, số_lớp)',
    meaning:
      'AdaptiveAvgPool2d((1, 1)) lấy trung bình mỗi bản đồ đặc trưng bất kể kích thước ảnh H×W; torch.flatten(x, 1) duỗi phẳng từ chiều 1 trở đi thành bảng 2D (Batch, Features) trước khi vào Linear.',
    beginnerGotcha:
      'Tham số 1 trong torch.flatten(x, 1) giữ nguyên chiều Batch (chiều 0); nếu viết thiếu sẽ gộp cả batch thành 1 dòng.',
  },
  {
    id: 'fc-pt-train-step',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    term: '5 bước cốt lõi Training Step PyTorch',
    signature: 'zero_grad() → model(x) → criterion(out, y) → backward() → step()',
    exampleFromNotebook:
      'optimizer.zero_grad()              # 1. Xóa gradient cũ của batch trước\noutputs = model(specs)             # 2. Chạy xuôi ra điểm dự đoán\nloss = criterion(outputs, labels)  # 3. Tính mức độ sai (loss)\nloss.backward()                    # 4. Tính gradient (độ dốc)\noptimizer.step()                   # 5. Cập nhật trọng số theo gradient',
    meaning:
      'Vòng lặp cập nhật trọng số lặp lại ở mỗi batch: xóa gradient cũ → dự đoán → tính loss → lan truyền ngược → cập nhật trọng số.',
    beginnerGotcha:
      'Quên optimizer.zero_grad() sẽ làm gradient cộng dồn qua từng batch khiến mô hình cập nhật sai hướng.',
  },
  {
    id: 'fc-pt-eval-nograd',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    term: 'model.eval() + @torch.no_grad()',
    signature: 'model.eval()\nwith torch.no_grad(): ...',
    exampleFromNotebook:
      '@torch.no_grad()  # tắt lưu đồ thị gradient trong suốt hàm này\ndef evaluate_model(model, loader, criterion):\n    model.eval()  # tắt Dropout + khóa thống kê BatchNorm\n    ...',
    meaning:
      '• model.eval() đổi hành vi các lớp Dropout (không tắt nơ-ron nữa) và BatchNorm (dùng trung bình đã học).\n• torch.no_grad() tắt tính gradient để chạy nhanh và tiết kiệm bộ nhớ RAM/VRAM.',
    beginnerGotcha:
      'model.eval() KHÔNG tự tắt tính gradient — luôn cần dùng kèm @torch.no_grad() hoặc with torch.no_grad():.',
  },
];
