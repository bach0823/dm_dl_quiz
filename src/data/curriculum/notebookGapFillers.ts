import type { FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

export const NB_GAP_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-gap-str-fmt',
    notebookId: 'shared',
    topic: 'python_bridge',
    difficulty: 'intermediate',
    term: 'Xử lý chuỗi (.split, .strip) & định dạng f-string',
    signature: 's.split("-")[0].strip()  ·  f"{lr:.1e}"  ·  f"{x:,.0f}"  ·  f"{name:<18}"',
    exampleFromNotebook:
      'raw = "ENG-Software - Dev"\nkey = raw.split("-")[0].strip()   # "ENG"\n\nprint(f"lr={0.001:.1e}")          # lr=1.0e-03\nprint(f"pay={45200:,.0f}")        # pay=45,200\nprint(f"{\'dog\':<8}|")             # dog     |',
    meaning:
      '• .split("-") cắt chuỗi tại dấu - thành list; [0] lấy mảnh đầu.\n• .strip() xóa khoảng trắng thừa ở 2 đầu chuỗi.\n• :.1e in số theo dạng khoa học (1 chữ số sau dấu chấm).\n• :,.0f thêm dấu phẩy ngăn nghìn và làm tròn 0 số lẻ.\n• :<18 căn lề trái trong khung rộng 18 ký tự để in bảng thẳng hàng.',
    beginnerGotcha:
      'Quên .strip() sau .split("-") sẽ để lại khoảng trắng thừa như "ENG " làm so khớp key trong dict hoặc groupby() bị sai nhóm.',
  },
  {
    id: 'fc-gap-pandas-clean',
    notebookId: 'income_prediction',
    topic: 'pandas_dm',
    difficulty: 'intermediate',
    term: 'Pandas thực chiến: to_numeric, astype, apply, set_index, rename, idxmin, nlargest & | ~',
    signature: 'pd.to_numeric(s, errors="raise")  ·  s.astype(str)  ·  df.rename(columns=...)',
    exampleFromNotebook:
      'vals = pd.to_numeric(df["AGEP"], errors="raise")\nbad = (vals < 0) | (vals > 120) | (vals % 1 != 0)\ncodes = table.set_index("raw_code")["group_code"]\nbest_row = df_tuning["best_val_loss"].idxmin()\ntop10 = pd.Series(imp, index=cols).nlargest(10)',
    meaning:
      '• pd.to_numeric(..., errors="raise"): ép cột về dạng số; gặp chữ lỗi sẽ báo lỗi ngay thay vì lặng lẽ biến thành NaN.\n• Toán tử trên Series Pandas dùng & (VÀ), | (HOẶC), ~ (PHỦ ĐỊNH) — luôn bọc từng điều kiện trong ngoặc (...).\n• vals % 1 != 0 kiểm tra số không nguyên (có phần thập phân).\n• .set_index("col") đưa cột thành chỉ mục để tra cứu nhanh.\n• .idxmin() trả về chỉ mục hàng có giá trị nhỏ nhất; .nlargest(10) lấy top 10 giá trị lớn nhất.',
    beginnerGotcha:
      'Dùng `or`/`and`/`not` trực tiếp giữa hai cột Pandas sẽ lỗi ValueError: The truth value of a Series is ambiguous. Phải dùng `|` / `&` / `~`.',
  },
  {
    id: 'fc-gap-torch-audio-env',
    notebookId: 'urbansound8k',
    topic: 'pytorch_cnn',
    difficulty: 'intermediate',
    term: 'PyTorch/Audio: .clone(), ReLU(inplace), os.environ, cudnn & fix_length',
    signature: 'spec.clone()  ·  nn.ReLU(inplace=True)  ·  librosa.util.fix_length(wav, size=N)',
    exampleFromNotebook:
      'aug = spec.clone()                                # bản sao Tensor độc lập\ntorch.backends.cudnn.deterministic = True         # kết quả lặp lại ổn định\nwav = librosa.util.fix_length(wav, size=88200)    # cắt/đệm 0 đúng 88200 mẫu\ncache = os.path.join(os.environ.get("LOCALAPPDATA", "."), "cache")',
    meaning:
      '• spec.clone(): tạo bản sao riêng của PyTorch Tensor (tương tự .copy() trong NumPy) để sửa augmentation mà không làm hỏng tensor gốc.\n• nn.ReLU(inplace=True): ghi đè kết quả trực tiếp lên bộ nhớ cũ để tiết kiệm RAM/VRAM.\n• librosa.util.fix_length(wav, size=N): audio dài hơn N sẽ bị cắt, ngắn hơn N sẽ được đệm số 0.\n• cudnn.deterministic=True / benchmark=False giúp kết quả train lặp lại giống nhau khi cố định seed.\n• os.environ.get("KEY", ".") đọc biến môi trường của hệ điều hành, không có thì dùng mặc định ".".',
    beginnerGotcha:
      'Gán aug = spec không tạo bản sao: khi bạn gán aug[:, :, 0:10] = 0 thì spec gốc cũng bị xóa về 0 theo.',
  },
  {
    id: 'fc-gap-ml-params',
    notebookId: 'shared',
    topic: 'sklearn_ml',
    difficulty: 'intermediate',
    term: 'Trực giác tham số ML: SVC, gini, f1_macro, feature_importances_ & n_jobs',
    signature: 'SVC(kernel="rbf", C=1.0, gamma="scale")  ·  criterion="gini"  ·  scoring="f1_macro"',
    exampleFromNotebook:
      'svm = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10, gamma="scale"))\nrf = RandomForestClassifier(n_estimators=200, n_jobs=-1)\nimp = pd.Series(rf.feature_importances_, index=X.columns)',
    meaning:
      '• make_pipeline(A(), B()) là bản viết tắt của Pipeline([("a", A()), ("b", B())]).\n• SVC kernel="rbf" tạo ranh giới cong; C càng lớn mô hình càng cố phân loại đúng từng điểm train (dễ overfit); gamma điều chỉnh độ uốn quanh từng điểm.\n• criterion="gini" đo mức độ "lẫn nhãn" trong một nút cây quyết định (0 = thuần 1 lớp).\n• f1_macro tính F1 trung bình ĐỀU cho từng lớp (không thiên vị lớp đông mẫu).\n• feature_importances_ cho biết mức độ đóng góp của từng cột vào dự đoán của cây/rừng; n_jobs=-1 dùng toàn bộ nhân CPU.',
    beginnerGotcha:
      'SVC rất nhạy với thang đo dữ liệu: quên StandardScaler() trước SVC khiến các cột có số lớn át hoàn toàn các cột có số nhỏ.',
  },
  {
    id: 'fc-gap-mpl-extra',
    notebookId: 'shared',
    topic: 'python_bridge',
    difficulty: 'intermediate',
    term: 'Matplotlib nâng cao: squeeze=False, barh/bar_label, setp & specshow',
    signature: 'plt.subplots(1, n, squeeze=False)  ·  ax.bar_label(bars, fmt="{:,.0f}")',
    exampleFromNotebook:
      '_, axes = plt.subplots(1, 3, squeeze=False)   # axes luôn là mảng 2D [hàng, cột]\nplt.setp(ax.get_xticklabels(), rotation=15, ha="right")\nfor bar in bars:\n    ax.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 1, "ok")',
    meaning:
      '• squeeze=False ép plt.subplots() luôn trả về mảng axes 2D ngay cả khi chỉ có 1 hàng hoặc 1 cột (tránh lỗi IndexError khi viết axes[0, i]).\n• plt.setp(ax.get_xticklabels(), ...) chỉnh đồng loạt nhãn trục X (xoay góc, căn phải).\n• bar.get_height() / get_x() / get_width() lấy kích thước từng cột vẽ để đặt chữ số lên đỉnh cột.\n• ax.bar_label(bars, fmt=...) là cách gọn hơn để gắn nhãn số cho biểu đồ cột ngang plt.barh().',
    beginnerGotcha:
      'Không có squeeze=False, khi num_show=1 thì plt.subplots(1, 1) trả về 1 object ax đơn chứ không phải mảng -> axes[0, 0] sẽ báo TypeError.',
  },
];

export const NB_GAP_MCQS: McqQuestion[] = [
  {
    id: 'mcq-gap-1',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'pandas_dm',
    questionType: 'spot_bug',
    prerequisites: ['fc-gap-pandas-clean'],
    prompt: 'Biểu thức lọc lỗi nào dưới đây viết ĐÚNG cú pháp Pandas để tìm giá trị âm hoặc vượt 120?',
    codeSnippet: 'vals = pd.to_numeric(df["AGEP"], errors="raise")',
    options: [
      'bad = (vals < 0) or (vals > 120)',
      'bad = (vals < 0) | (vals > 120)',
      'bad = vals < 0 | vals > 120',
      'bad = not (0 <= vals <= 120)',
    ],
    correctIndex: 1,
    explanation:
      'Trong Pandas phải dùng `|` thay vì `or`, và bọc từng điều kiện trong ngoặc tròn `(vals < 0) | (vals > 120)` để tránh sai thứ tự ưu tiên toán tử.',
  },
  {
    id: 'mcq-gap-2',
    notebookId: 'urbansound8k',
    difficulty: 'intermediate',
    topic: 'pytorch_cnn',
    questionType: 'confusable',
    prerequisites: ['fc-gap-torch-audio-env'],
    prompt: 'Tại sao Cell Data Augmentation viết `augmented = spec.clone()` thay vì `augmented = spec`?',
    codeSnippet: 'augmented = spec.clone()\naugmented[:, :, start:end] = 0.0',
    options: [
      'Chuyển dữ liệu từ NumPy array sang PyTorch Tensor',
      'Tạo bản sao riêng để không sửa nhầm tensor gốc',
      'Đẩy tensor từ CPU lên GPU trước khi xử lý tiếp',
      'Python cấm dùng dấu = trực tiếp cho biến `spec`',
    ],
    correctIndex: 1,
    explanation:
      '`.clone()` tạo bản sao vùng nhớ mới cho Tensor. Nếu chỉ gán `augmented = spec`, việc ghi đè `0.0` sẽ sửa luôn tensor gốc.',
  },
  {
    id: 'mcq-gap-3',
    notebookId: 'shared',
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    questionType: 'concept',
    prerequisites: ['fc-gap-ml-params'],
    prompt: 'Trong `GridSearchCV`, chọn `scoring="f1_macro"` có ý nghĩa gì khi các lớp mất cân bằng?',
    codeSnippet: 'GridSearchCV(model, param_grid, cv=5, scoring="f1_macro")',
    options: [
      'Chỉ đo độ chính xác trên lớp chiếm nhiều mẫu nhất',
      'Tính F1 riêng cho từng lớp rồi lấy trung bình đều giữa các lớp',
      'Đo mức độ lẫn nhãn giống tiêu chí gini tại nút gốc',
      'Giảm thời gian chạy bằng cách bỏ qua các lớp ít mẫu',
    ],
    correctIndex: 1,
    explanation:
      '`f1_macro` đối xử bình đẳng mọi lớp (lớp ít mẫu nặng ngang lớp nhiều mẫu), giúp mô hình không chỉ tối ưu theo lớp đa số.',
  },
];

export const NB_GAP_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-gap-1',
    notebookId: 'income_prediction',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    prerequisites: ['fc-gap-str-fmt'],
    prompt: 'Điền phương thức cắt bỏ khoảng trắng thừa ở 2 đầu chuỗi sau khi `.split("-")`:',
    codeTemplate: 'key = raw_label.split("-")[0].___BLANK___()',
    answer: 'strip',
    choices: ['strip', 'trim', 'clean', 'split'],
    hint: 'Trong Python, hàm xóa khoảng trắng đầu/cuối không tên là trim().',
    explanation: '`.strip()` xóa dấu cách/xuống dòng thừa ở đầu và cuối chuỗi.',
  },
  {
    id: 'fb-gap-2',
    notebookId: 'shared',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    prerequisites: ['fc-gap-mpl-extra'],
    prompt: 'Điền tham số để `plt.subplots` luôn trả về mảng 2D `axes[row, col]` kể cả khi chỉ có 1 biểu đồ:',
    codeTemplate: 'fig, axes = plt.subplots(1, num_show, ___BLANK___=False)',
    answer: 'squeeze',
    choices: ['squeeze', 'flatten', 'sharex', 'tight'],
    hint: 'Từ tiếng Anh có nghĩa là "ép gọn/nén chiều thừa".',
    explanation: '`squeeze=False` giữ nguyên shape 2D `(rows, cols)` cho mảng `axes`.',
  },
  {
    id: 'fb-gap-multi-1',
    notebookId: 'income_prediction',
    cellIndex: 25,
    difficulty: 'intermediate',
    topic: 'sklearn_ml',
    prerequisites: ['fc-beg-splits'],
    inputMode: 'token-bank',
    prompt: 'Điền đủ 2 ô để gán nhãn 3 mức thu nhập (nhớ thứ tự hạ từ 2 xuống 1 rồi mới xuống 0):',
    codeTemplate: 'labels = pd.Series(2, index=data.index)\nlabels[data["PERNP"] <= q2] = ___BLANK___\nlabels[data["PERNP"] <= q1] = ___BLANK___',
    answer: '1 | 0',
    blanks: [
      { id: 'b1', answer: '1', hint: 'Nhóm thu nhập trung bình (Middle).' },
      { id: 'b2', answer: '0', hint: 'Nhóm thu nhập thấp (Low).' },
    ],
    choices: ['1', '0', '2', '-1'],
    hint: 'Mọi dòng ban đầu đều là 2; gán <= q2 thành 1 trước, rồi mới gán <= q1 thành 0.',
    explanation: 'Nếu gán `0` trước rồi mới gán `1`, nhóm thu nhập thấp (`<= q1`) cũng thỏa `<= q2` nên sẽ bị ghi đè mất thành `1`.',
  },
  {
    id: 'fb-gap-multi-2',
    notebookId: 'urbansound8k',
    cellIndex: 8,
    difficulty: 'intermediate',
    topic: 'librosa_audio',
    prerequisites: ['fc-dp-fixlen-sr'],
    inputMode: 'free-typing',
    prompt: 'Tự gõ 2 ô để đọc file âm thanh ở tốc độ cố định và bỏ qua giá trị `sr` trả về trùng với `SAMPLE_RATE`:',
    codeTemplate: 'waveform, ___BLANK___ = librosa.___BLANK___(file_path, sr=SAMPLE_RATE, mono=True)',
    answer: '_ | load',
    blanks: [
      { id: 'b1', answer: '_', acceptedAnswers: ['_sr', 'sr'], hint: 'Quy ước Python hứng biến bỏ qua.' },
      { id: 'b2', answer: 'load', hint: 'Tên hàm đọc file .wav của librosa.' },
    ],
    choices: ['_', 'load', 'read', 'sr'],
    hint: 'Ô 1 là biến quy ước gạch dưới để bỏ qua; ô 2 là hàm đọc file âm thanh của `librosa`.',
    explanation: '`librosa.load(...)` luôn trả về cặp `(waveform, sr)`. Vì đã ép `sr=SAMPLE_RATE`, ta dùng `_` để bỏ qua giá trị `sr` thứ hai.',
  },
];
