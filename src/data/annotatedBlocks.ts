export interface AnnotatedBlockNote {
  startLine: number;
  endLine: number;
  title: string;
  summary: string;
  why?: string;
  example?: string;
}

/**
 * Hand-written plain-Vietnamese explanations for multi-line Python blocks,
 * keyed by `${notebookId}:${cellNumber}`.
 */
export const CURATED_CELL_BLOCKS: Record<string, AnnotatedBlockNote[]> = {
  // ==================== INCOME PREDICTION (10 blocks) ====================
  'income_prediction:8': [
    {
      startLine: 2,
      endLine: 6,
      title: 'Khởi tạo danh sách cột cần tra mã & từ điển rỗng',
      summary:
        'Liệt kê 10 cột phân loại (như giới tính SEX, hôn nhân MAR, nghề nghiệp OCCP...) rồi tạo sẵn một dict rỗng cho từng cột để bước sau đổ bảng giải nghĩa mã số vào.',
      why: 'Trong dữ liệu điều tra dân số, giá trị các cột này chỉ lưu bằng con số (vd SEX=1, MAR=3). Chuẩn bị sẵn ngăn chứa giúp lưu đúng danh sách mã hợp lệ cho từng cột.',
      example: 'dict_values = {"SEX": {}, "MAR": {}, "ENG": {}, ..., "CIT": {}}',
    },
    {
      startLine: 8,
      endLine: 12,
      title: 'Mở file Data Dictionary CSV và nạp toàn bộ cặp mã → tên gọi',
      summary:
        'Toàn bộ khối with open(...) này mở file từ điển, đọc lần lượt từng dòng CSV; hễ gặp dòng định nghĩa giá trị ("VAL") thuộc 1 trong 10 cột trên và là 1 mã số đơn lẻ (không phải khoảng), nó lưu cặp {mã_số: nhãn_tiếng_Anh} vào dict_values.',
      why: 'Đọc từ file từ điển gốc thay vì gõ tay giúp đảm bảo đúng 100% mã hợp lệ của bộ dữ liệu năm 2024; dùng khối `with` để Python tự đóng file ngay khi đọc xong, kể cả khi có lỗi.',
      example:
        'Một dòng CSV hợp lệ: ["VAL", "SEX", "C", "1", "1", "1", "Male"]\n-> Lưu vào: dict_values["SEX"][1] = "Male"',
    },
  ],
  'income_prediction:9': [
    {
      startLine: 10,
      endLine: 16,
      title: 'Soát các cột mã phân loại xem có mã nào nằm ngoài từ điển không',
      summary:
        'Lặp qua từng cột trong 10 cột mã (SEX, MAR, ...), tìm những dòng có dữ liệu nhưng giá trị không nằm trong danh sách mã hợp lệ của dict_values rồi ghi số lỗi vào bảng báo cáo.',
      why: 'Nếu có mã lạ hoặc gõ sai trong dữ liệu gốc, bước gom nhóm và huấn luyện mô hình sau này sẽ sai mà không báo lỗi.',
    },
    {
      startLine: 18,
      endLine: 25,
      title: 'Soát các cột số xem có vượt ngưỡng cho phép hoặc bị số lẻ không',
      summary:
        'Với mỗi cột số và cặp khoảng hợp lệ (low, high), ép kiểu sang số, đánh dấu dòng nhỏ hơn low, lớn hơn high hoặc không phải số nguyên (% 1 != 0) rồi lưu thống kê.',
      why: 'Phát hiện sớm giá trị vô lý (như tuổi âm hoặc 200 tuổi) trước khi đưa vào tính thống kê và huấn luyện mô hình.',
    },
  ],
  'income_prediction:11': [
    {
      startLine: 9,
      endLine: 13,
      title: 'Đếm số dòng vi phạm từng quy tắc logic chéo giữa các cột',
      summary:
        'Chạy qua từng cặp (tên_quy_tắc, mặt_nạ_True_False) trong consistency_checks và cộng tổng số dòng True để in ra báo cáo kiểm tra nhất quán.',
      why: 'Một dòng có thể từng giá trị riêng đều hợp lệ nhưng ghép lại vô lý (vd chưa từng đi làm nhưng lại có thu nhập cao). Khối này giúp phát hiện mâu thuẫn đó.',
    },
  ],
  'income_prediction:18': [
    {
      startLine: 4,
      endLine: 30,
      title: 'Gom nhóm mã nghề nghiệp (OCCP) & ngành (INDP) thành nhóm lớn',
      summary:
        'Với mỗi cột OCCP và INDP, đọc từng mã chi tiết, tách tiền tố trước dấu "-" làm tên nhóm lớn, gán mã số ngắn gọn cho từng nhóm rồi lưu bảng ánh xạ ra file CSV.',
      why: 'Mã gốc có hàng trăm loại quá chi tiết làm cây quyết định dễ học vẹt. Gom về nhóm lớn giúp mô hình dễ khái quát và so sánh trực tiếp giữa bản chi tiết (A) và bản gom nhóm (B).',
    },
  ],
  'income_prediction:19': [
    {
      startLine: 3,
      endLine: 5,
      title: 'Đọc bảng mã ngành học (FOD1P) để chuẩn bị gom nhóm',
      summary:
        'Lặp qua từng cặp (mã_gốc, tên_ngành) trong dict_values["FOD1P"] và trích thông tin cần thiết để dựng bảng ánh xạ nhóm ngành học.',
      why: 'Tương tự nghề nghiệp, chuyên ngành học gốc rất đa dạng nên cần gom nhóm trước khi so sánh đặc trưng.',
    },
    {
      startLine: 23,
      endLine: 26,
      title: 'Xuất từng bảng ánh xạ nhóm ra file CSV và in xác nhận',
      summary:
        'Duyệt qua các bảng ánh xạ trong mappings (OCCP, INDP, FOD1P), lưu thành file CSV riêng để tái sử dụng ở các bước sau và in kích thước từng bảng.',
      why: 'Lưu sẵn bảng ánh xạ giúp đảm bảo cả bước phân tích, bước huấn luyện lẫn báo cáo đều dùng chung một quy tắc gom nhóm.',
    },
  ],
  'income_prediction:23': [
    {
      startLine: 5,
      endLine: 8,
      title: 'Thay mã chi tiết bằng mã nhóm lớn trong bản dữ liệu B',
      summary:
        'Lặp qua mappings, dùng bảng tra cứu để đổi cột mã chi tiết (vd OCCP) sang mã nhóm lớn (vd OCCP_GROUP) trên bản sao grouped.',
      why: 'Giữ nguyên bản dữ liệu A chi tiết và tạo bản B gom nhóm riêng để có thể chạy thí nghiệm so sánh công bằng giữa 2 cách biểu diễn dữ liệu.',
    },
  ],
  'income_prediction:33': [
    {
      startLine: 9,
      endLine: 19,
      title: 'Tổng hợp kết quả CV & Test của 4 mô hình vào 1 bảng so sánh',
      summary:
        'Duyệt qua danh sách (biến_thể, tên_mô_hình, grid, report), gom tham số tốt nhất, điểm CV, accuracy và macro F1 thành một dòng từ điển rồi đẩy vào bảng comparison.',
      why: 'Đặt cả 4 mô hình (CART A/B, RF A/B) trên cùng một bảng đo lường giúp chọn ra mô hình tốt nhất nhanh và khách quan.',
    },
  ],
  'income_prediction:34': [
    {
      startLine: 7,
      endLine: 8,
      title: 'Gắn con số cụ thể lên trên từng nhóm cột biểu đồ',
      summary:
        'Lặp qua từng nhóm cột vẽ (ax.containers) của Matplotlib và gọi bar_label để in giá trị số ngay phía trên đỉnh cột.',
      why: 'Người đọc biểu đồ nhìn được ngay con số chính xác mà không phải tự dóng mắt sang trục tung.',
    },
  ],

  // ==================== URBANSOUND8K CNN (31 blocks) ====================
  'urbansound8k_cnn:4': [
    {
      startLine: 75,
      endLine: 82,
      title: 'Cố định bộ sinh số ngẫu nhiên (seed) cho mọi thư viện',
      summary:
        'Hàm set_seed gán cùng một con số seed cho Python random, NumPy, PyTorch CPU/GPU và bật chế độ tính toán xác định (deterministic) trên cuDNN.',
      why: 'Nếu không cố định seed, mỗi lần chạy lại kết quả chia batch, khởi tạo trọng số và độ chính xác sẽ nhảy khác nhau, rất khó so sánh các thí nghiệm.',
    },
    {
      startLine: 88,
      endLine: 90,
      title: 'In tên card đồ họa và dung lượng VRAM khi có GPU CUDA',
      summary:
        'Nếu máy đang chạy trên GPU ("cuda"), đọc thông tin phần cứng từ PyTorch, đổi dung lượng bộ nhớ từ byte sang MB (chia 1024²) rồi in ra màn hình.',
      why: 'Xác nhận ngay từ đầu notebook đã dùng được GPU hay chưa và còn đủ VRAM cho BATCH_SIZE=32 không.',
    },
  ],
  'urbansound8k_cnn:9': [
    {
      startLine: 1,
      endLine: 4,
      title: 'Đọc file .wav và ép về cùng tốc độ đo & cùng độ dài 4 giây',
      summary:
        'Gọi librosa.load để đổi file âm thanh thành dãy số mono ở sr=SAMPLE_RATE (bỏ qua giá trị sr trả về trùng lặp bằng "_"), sau đó cắt hoặc đệm 0 về đúng TARGET_SAMPLES.',
      why: 'Mạng CNN bắt buộc mọi file đầu vào phải có cùng số lượng điểm số để gom thành batch huấn luyện.',
    },
    {
      startLine: 7,
      endLine: 14,
      title: 'Chuyển sóng âm 1D thành ảnh phổ Log-Mel chuẩn hóa Z-score',
      summary:
        'Tính melspectrogram 2D → đổi sang thang dB (nén số lớn/nhỏ) → chuẩn hóa quanh 0 với +1e-6 → chuyển thành PyTorch Tensor có thêm chiều kênh = 1.',
      why: 'Ảnh 2D giúp mạng 2D CNN nhận diện mẫu trầm–bổng theo thời gian dễ hơn nhiều so với dãy sóng 1D thô; thêm chiều kênh vì Conv2d yêu cầu (C, H, W).',
    },
  ],
  'urbansound8k_cnn:11': [
    {
      startLine: 1,
      endLine: 4,
      title: 'Tăng cường dữ liệu: co giãn tốc độ phát (Time Stretching)',
      summary:
        'Chọn ngẫu nhiên tốc độ trong STRETCH_RATE_RANGE (0.8–1.2), kéo giãn hoặc nén âm thanh mà giữ nguyên cao độ rồi chuẩn hóa lại về đúng độ dài TARGET_SAMPLES.',
      why: 'Tạo thêm biến thể âm thanh nhanh/chậm khác nhau để mô hình không học vẹt đúng tốc độ của tập train.',
    },
    {
      startLine: 7,
      endLine: 9,
      title: 'Tăng cường dữ liệu: nâng/hạ cao độ (Pitch Shifting)',
      summary:
        'Chọn ngẫu nhiên số cung trong PITCH_STEPS_RANGE (-2 đến +2) rồi dịch cao độ đoạn âm thanh mà giữ nguyên thời lượng.',
      why: 'Giúp mô hình nhận ra cùng một loại âm thanh (vd tiếng còi) dù phát trầm hơn hay bổng hơn.',
    },
    {
      startLine: 12,
      endLine: 31,
      title: 'Tăng cường dữ liệu: che ngẫu nhiên dải thời gian & tần số (SpecAugment)',
      summary:
        'Tạo bản sao Tensor độc lập bằng .clone(), rồi ngẫu nhiên tô 0 một dải dọc (thời gian) và/hoặc một dải ngang (tần số) lên ảnh phổ.',
      why: 'Ép mạng CNN không được dựa vào chỉ một đốm sáng duy nhất trên ảnh mà phải nhìn tổng thể âm thanh.',
    },
  ],
  'urbansound8k_cnn:12': [
    {
      startLine: 23,
      endLine: 31,
      title: 'Vẽ song song sóng âm (trái) và ảnh Log-Mel (phải) cho 4 phiên bản',
      summary:
        'Lặp qua 4 phiên bản (Gốc, Time Stretch, Pitch Shift, SpecAugment) để đặt đồ thị waveform bên trái và ảnh phổ spectrogram kèm thanh màu bên phải trên cùng một hàng.',
      why: 'Nhìn trực quan giúp kiểm chứng code augmentation hoạt động đúng trước khi chạy huấn luyện hàng chục phút.',
    },
  ],
  'urbansound8k_cnn:13': [
    {
      startLine: 1,
      endLine: 3,
      title: 'Tạo đường dẫn file cache .pt cho từng clip âm thanh',
      summary:
        'Ghép thư mục CACHE_DIR, số fold, tên file gốc và loại biến thể (orig/stretch/pitch) thành một đường dẫn duy nhất để lưu hoặc đọc lại Tensor.',
      why: 'Tên file chuẩn hóa giúp tìm lại đúng bản đã tính sẵn mà không phải quét thư mục thủ công.',
    },
    {
      startLine: 6,
      endLine: 38,
      title: 'Tính sẵn và lưu cache toàn bộ spectrogram ra ổ cứng',
      summary:
        'Duyệt qua từng file âm thanh trong metadata; nếu chưa có file .pt trên ổ thì tính spectrogram (kèm bản stretch/pitch cho tập train) và lưu bằng torch.save.',
      why: 'Tính spectrogram từ .wav rất chậm nếu lặp lại ở mỗi epoch. Lưu cache 1 lần giúp các epoch sau chỉ việc đọc Tensor thẳng vào mô hình, nhanh hơn gấp nhiều lần.',
    },
  ],
  'urbansound8k_cnn:16': [
    {
      startLine: 1,
      endLine: 27,
      title: 'Lớp Dataset tùy chỉnh đọc spectrogram từ cache & áp SpecAugment',
      summary:
        'Kế thừa torch.utils.data.Dataset với 3 hàm bắt buộc (__init__, __len__, __getitem__): đọc danh sách file theo fold, nạp Tensor .pt và ngẫu nhiên áp SpecAugment khi train.',
      why: 'PyTorch DataLoader yêu cầu đối tượng Dataset có đúng 3 phương thức này để tự động gom mẫu thành từng batch và xáo trộn.',
    },
    {
      startLine: 30,
      endLine: 32,
      title: 'Hàm tạo DataLoader cho tập train (có xáo trộn dữ liệu)',
      summary:
        'Khởi tạo Dataset cho TRAIN_FOLDS với tùy chọn augmentation rồi gói vào DataLoader với BATCH_SIZE và shuffle=True.',
      why: 'Xáo trộn (shuffle=True) mỗi epoch giúp mô hình không bị ảnh hưởng bởi thứ tự file lưu trên ổ cứng.',
    },
    {
      startLine: 35,
      endLine: 40,
      title: 'Hàm tạo cặp DataLoader cho tập validation và test (không xáo trộn)',
      summary:
        'Tạo riêng 2 Dataset tắt hết augmentation cho VAL_FOLD và TEST_FOLD, gói vào DataLoader với shuffle=False.',
      why: 'Khi đánh giá phải giữ nguyên dữ liệu gốc sạch và không xáo trộn để dễ đối chiếu dự đoán với từng file thật.',
    },
  ],
  'urbansound8k_cnn:19': [
    {
      startLine: 1,
      endLine: 13,
      title: 'Trích vector đặc trưng MFCC (mean + std) làm đầu vào baseline',
      summary:
        'Duyệt qua từng file thuộc các fold chỉ định, tính 40 hệ số MFCC theo thời gian rồi ghép trung bình và độ lệch chuẩn thành vector 80 chiều cho mỗi clip.',
      why: 'Mô hình cổ điển (SVM, Random Forest) không đọc trực tiếp ảnh 2D được mà cần một vector số cố định cho từng mẫu để làm mốc so sánh với 2D CNN.',
    },
  ],
  'urbansound8k_cnn:20': [
    {
      startLine: 8,
      endLine: 13,
      title: 'Dò tham số C tốt nhất cho mô hình baseline SVM',
      summary:
        'Lần lượt thử C = 1.0, 10.0, 50.0 với pipeline StandardScaler + SVC(kernel="rbf"), chấm trên tập val và giữ lại mô hình đạt điểm cao nhất.',
      why: 'Chọn siêu tham số trên tập validation (không đụng vào test) giúp so sánh công bằng giữa baseline cổ điển và CNN.',
    },
    {
      startLine: 22,
      endLine: 28,
      title: 'Dò số lượng cây (n_estimators) tốt nhất cho Random Forest',
      summary:
        'Thử n_trees = 100 và 200, huấn luyện trên tập train, đo accuracy trên tập val và cập nhật mô hình Random Forest tốt nhất.',
      why: 'Tìm cấu hình baseline mạnh nhất trước khi khẳng định mạng Deep Learning thực sự vượt trội.',
    },
  ],
  'urbansound8k_cnn:22': [
    {
      startLine: 1,
      endLine: 15,
      title: 'Khối ConvBlock tái sử dụng cho mỗi tầng mạng CNN',
      summary:
        'Gói chuỗi Conv2d(bias=False) → BatchNorm2d → ReLU → MaxPool2d(2, 2) → Dropout2d vào một lớp con của nn.Module để ghép nhiều tầng gọn gàng.',
      why: 'Tránh viết lặp lại cùng 5 dòng lớp mạng 4 lần; tách thành ConvBlock giúp dễ thêm/bớt tầng hoặc đổi tỷ lệ dropout.',
    },
    {
      startLine: 18,
      endLine: 39,
      title: 'Kiến trúc tổng thể mạng UrbanSoundCNN (4 tầng → 10 lớp)',
      summary:
        'Ghép 4 ConvBlock tăng dần số kênh (1→32→64→128→256), thu gọn bản đồ đặc trưng bằng AdaptiveAvgPool2d((1, 1)), làm phẳng rồi đi qua các lớp Linear để ra 10 điểm logit.',
      why: 'AdaptiveAvgPool2d giúp mạng không bị khóa cứng vào chiều rộng ảnh phổ; kể cả khi thời lượng hơi khác, đầu ra trước Linear vẫn cố định đúng 256 số.',
    },
  ],
  'urbansound8k_cnn:25': [
    {
      startLine: 1,
      endLine: 16,
      title: 'Hàm huấn luyện đúng 1 epoch (model.train + backprop)',
      summary:
        'Bật model.train(), lặp qua từng batch: đẩy lên GPU → zero_grad() → dự đoán → tính loss → backward() → optimizer.step(), đồng thời cộng dồn loss và số câu đúng.',
      why: 'Tách thành hàm riêng giúp dùng lại sạch sẽ ở bước tuning learning rate, ablation study và lần train chính mà không copy-paste vòng lặp.',
    },
    {
      startLine: 20,
      endLine: 36,
      title: 'Hàm đánh giá mô hình trên val/test (model.eval + no_grad)',
      summary:
        'Bật model.eval() và tắt tính đạo hàm bằng with torch.no_grad(), lặp qua toàn bộ batch để gom danh sách nhãn thật (y_trues), dự đoán (y_preds) và loss trung bình.',
      why: 'Khi đánh giá tuyệt đối không cập nhật trọng số; torch.no_grad() giúp chạy nhanh hơn và tiết kiệm VRAM đáng kể.',
    },
  ],
  'urbansound8k_cnn:28': [
    {
      startLine: 6,
      endLine: 20,
      title: 'Thử nghiệm nhiều learning rate khác nhau trên tập validation',
      summary:
        'Với từng giá trị lr_val trong tuning_lrs, khởi tạo lại mô hình và huấn luyện thử, sau đó ghi lại best_val_loss và accuracy vào danh sách kết quả.',
      why: 'Learning rate ảnh hưởng lớn nhất đến việc mạng học tốt hay bị phân kỳ; đo thực tế trên validation giúp chọn con số tốt nhất có căn cứ.',
    },
  ],
  'urbansound8k_cnn:33': [
    {
      startLine: 10,
      endLine: 22,
      title: 'Chạy Ablation Study: bật/tắt từng kỹ thuật tăng cường dữ liệu',
      summary:
        'Lần lượt lặp qua các cấu hình augmentation (không aug, chỉ SpecAugment, đủ cả 3...), huấn luyện cùng một kiến trúc CNN và ghi lại kết quả so sánh.',
      why: 'Ablation giúp chứng minh kỹ thuật nào thực sự giúp tăng độ chính xác thay vì bật bừa theo cảm tính.',
    },
  ],
  'urbansound8k_cnn:35': [
    {
      startLine: 22,
      endLine: 24,
      title: 'Gắn nhãn giá trị phần trăm lên trên từng cột biểu đồ ablation',
      summary:
        'Lặp qua từng cột bar trong biểu đồ, lấy chiều cao cột (bar.get_height()) và đặt chữ số chính xác ở chính giữa phía trên đỉnh cột.',
      why: 'Giúp so sánh nhanh mức chênh lệch nhỏ (vd 1–2%) giữa các cấu hình mà không phải ước lượng theo vạch chia.',
    },
  ],
  'urbansound8k_cnn:36': [
    {
      startLine: 7,
      endLine: 12,
      title: 'Vẽ đường loss và accuracy của nhiều thí nghiệm trên cùng đồ thị',
      summary:
        'Duyệt qua danh sách curve_configs (tên, lịch sử train, màu) để vẽ song song đường train/val lên hai trục đồ thị con.',
      why: 'Quan sát hình dạng đường cong giúp phát hiện sớm hiện tượng overfit (train tăng mãi nhưng val đứng yên hoặc giảm).',
    },
    {
      startLine: 16,
      endLine: 18,
      title: 'Định dạng chung nhãn trục, lưới và chú thích cho các đồ thị con',
      summary:
        'Lặp qua từng ax trong axes để bật lưới mờ, chú thích legend và chỉnh lại kích thước dễ đọc.',
      why: 'Tránh lặp lại cùng các dòng trang trí cho từng biểu đồ riêng lẻ.',
    },
  ],
  'urbansound8k_cnn:40': [
    {
      startLine: 13,
      endLine: 14,
      title: 'Gắn điểm F1 trực tiếp lên từng cột của 10 lớp âm thanh',
      summary:
        'Dùng zip(bars, f1_scores) để ghép mỗi cột với điểm F1 tương ứng rồi in số lên bên cạnh/đỉnh cột.',
      why: 'Chỉ ra ngay lớp nào mạng nhận diện tốt nhất và lớp nào kém nhất.',
    },
  ],
  'urbansound8k_cnn:43': [
    {
      startLine: 9,
      endLine: 11,
      title: 'Gắn nhãn giá trị cụ thể lên các cột so sánh cuối',
      summary:
        'Lặp qua từng cột bar để đọc chiều cao và hiển thị con số trực tiếp lên biểu đồ.',
      why: 'Tăng khả năng đọc nhanh số liệu khi đưa biểu đồ vào báo cáo.',
    },
  ],
  'urbansound8k_cnn:45': [
    {
      startLine: 2,
      endLine: 5,
      title: 'Quét ma trận nhầm lẫn để thu thập các cặp lớp bị đoán nhầm',
      summary:
        'Duyệt qua từng lớp thật (true_idx) và lớp dự đoán (pred_idx ≠ true_idx), gom mọi cặp có số lần nhầm > 0 để sắp xếp giảm dần.',
      why: 'Giúp tìm ra đúng điểm yếu lớn nhất của mô hình (vd hay nhầm tiếng khoan với tiếng búa máy).',
    },
    {
      startLine: 9,
      endLine: 10,
      title: 'In top 5 cặp lớp bị nhầm nhiều nhất kèm số thứ tự',
      summary:
        'Dùng enumerate(..., 1) để in lần lượt 5 cặp đầu tiên theo định dạng dễ đọc.',
      why: 'Tập trung phân tích đúng các lỗi phổ biến nhất thay vì đọc cả bảng 10×10.',
    },
  ],
  'urbansound8k_cnn:46': [
    {
      startLine: 2,
      endLine: 21,
      title: 'Xử lý trường hợp không có mẫu sai hoặc vẽ ảnh phổ các mẫu đoán nhầm',
      summary:
        'Nếu mô hình đoán đúng 100% thì in thông báo; ngược lại lấy vài chỉ số sai đầu tiên và vẽ spectrogram kèm nhãn thật/nhãn đoán để kiểm tra bằng mắt.',
      why: 'Đôi khi lỗi đến từ chính file âm thanh bị nhiễu nặng hoặc gán nhãn sai trong dataset chứ không phải do mô hình kém.',
    },
  ],
  'urbansound8k_cnn:48': [
    {
      startLine: 1,
      endLine: 15,
      title: 'Hàm suy luận (predict) hoàn chỉnh cho 1 file âm thanh mới',
      summary:
        'Đọc file .wav → tạo spectrogram → thêm chiều batch & đẩy lên DEVICE → chạy model.eval() với torch.no_grad() → đổi logit thành xác suất bằng softmax → trả về top 3 dự đoán.',
      why: 'Gói toàn bộ pipeline tiền xử lý và dự đoán vào 1 hàm duy nhất để đảm bảo lúc chạy thử thực tế giống hệt lúc huấn luyện.',
    },
  ],
};

export interface AutoDetectedBlock {
  startLine: number;
  endLine: number;
  header: string;
  lines: { n: number; code: string; exp: string }[];
  curated?: AnnotatedBlockNote;
}

const BLOCK_START_RE = /^(async\s+)?(def|class|with|for|while|if|try)\b/;

/**
 * Group consecutive cell lines into readable Python blocks (either curated
 * ranges or auto-detected top-level compound statements).
 */
export function groupLinesIntoBlocks(
  key: string,
  lines: { n: number; code: string; exp: string }[]
): AutoDetectedBlock[] {
  const curatedList = CURATED_CELL_BLOCKS[key] ?? [];
  const blocks: AutoDetectedBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const ln = lines[i];

    // Prefer a curated block starting at or containing this line
    const curated = curatedList.find((b) => ln.n >= b.startLine && ln.n <= b.endLine);
    if (curated) {
      const grouped: { n: number; code: string; exp: string }[] = [];
      while (i < lines.length && lines[i].n <= curated.endLine) {
        grouped.push(lines[i]);
        i += 1;
      }
      blocks.push({
        startLine: grouped[0].n,
        endLine: grouped[grouped.length - 1].n,
        header: curated.title,
        lines: grouped,
        curated,
      });
      continue;
    }

    const trimmed = ln.code.trim();
    const indent = ln.code.length - ln.code.trimStart().length;

    // Auto-detect top-level compound block starting at indent 0
    if (indent === 0 && BLOCK_START_RE.test(trimmed) && trimmed.endsWith(':')) {
      const grouped = [ln];
      let j = i + 1;
      while (j < lines.length) {
        const nextTrim = lines[j].code.trim();
        const nextIndent = lines[j].code.length - lines[j].code.trimStart().length;
        if (nextTrim === '' || nextIndent > 0 || /^(elif|else|except|finally)\b/.test(nextTrim)) {
          grouped.push(lines[j]);
          j += 1;
        } else {
          break;
        }
      }
      while (grouped.length > 1 && grouped[grouped.length - 1].code.trim() === '') {
        grouped.pop();
        j -= 1;
      }
      if (grouped.length > 1) {
        blocks.push({
          startLine: grouped[0].n,
          endLine: grouped[grouped.length - 1].n,
          header: trimmed.replace(/:$/, ''),
          lines: grouped,
        });
        i = j;
        continue;
      }
    }

    i += 1;
  }

  return blocks;
}
