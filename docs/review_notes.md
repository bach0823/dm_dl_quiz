# Review Notes — Chỗ chưa chắc & Danh sách bài quá dài

Tài liệu ghi nhận các quyết định ít thay đổi nhất trong quá trình rà soát từng chặng và danh sách các bài đang có > 7 thẻ (chờ duyệt tách `lessonId` về sau).

## 1. Ghi chú theo chặng (chỗ chưa chắc, chọn phương án ít thay đổi nhất)

### Stage 0

- `u-0-1-1c` (`input()`): `exampleOutput` giữ `"Tuoi: 20\nNam sau: 21"` (khớp màn hình gõ tay trong terminal thực); trong `dataMechanism` và comment đầu `exampleFromNotebook` ghi rõ `20` là giá trị do người dùng gõ từ bàn phím (lưu ý khi test pipe non-TTY không echo `20`).
- `u-0-1-2` vs `u-0-3-3`: Đã tách `isinstance(x, (int, float))` ra khỏi `u-0-1-2` và `q-0-1-2-b2`, giữ phần kiểm tra đa kiểu tuple hoàn chỉnh tại `u-0-3-3` (`0.3.2`) sau khi người học đã biết `tuple`.
- `u-0-1-3d` (`float("inf")`): Đã tách khỏi `u-0-1-1f` sang `0.1b` ngay sau thẻ phép so sánh `u-0-1-3e` (`==, !=, <, <=, >, >=`), giữ câu `q-0-1-1-b` và `fb-0-1-1` đi theo `u-0-1-3d` mà không đổi ID câu hỏi cũ.
- `u-0-1-4c`: Giữ `.isascii()` và `"²"` trong `meaning`/`dataMechanism` (bỏ `advancedNote` trên thẻ này) vì bài tự viết code `cp-0-1-clean` trực tiếp kiểm tra `.isascii()` với `"²"`.

### Stage 1

- `u-1-2-4`: Chuyển ghi chú decorator có tham số cấu hình (`@repeat(3)`, 3 tầng `def`) sang `advancedNote` (không bị câu hỏi nào kiểm tra) để `beginnerGotcha` tập trung vào `@functools.wraps(fn)`.
- `u-1-3-7b` (`tqdm`): Tách từ ghi chú mở rộng trong `realWorldLink` của `u-1-3-7` thành thẻ riêng để `q-1-3-7-b` kiểm tra kiến thức đã được dạy trực tiếp thay vì ẩn trong phần thu gọn; ví dụ dùng `demo_tqdm` thuần Python chuẩn để chạy kiểm chứng không phụ thuộc gói ngoài.
- `u-1-4-2c` (`__mro__` & `Exception`) và `u-1-4-3f` (`__eq__`, `__lt__`, `__hash__`): Tách từ `u-1-4-2b` và `u-1-4-3e`, đồng thời cập nhật `q-1-4-2b-mro` để gắn đúng `prerequisites`/`assesses` tới cả hai thẻ mới.

### Stage 2

- `ConceptVisual.tsx` (`u-2-1-1` / `u-2-1-1b`): Tách phần minh họa `4D (B, C, H, W)` ra khỏi `u-2-1-1` (nơi mới dạy `1D` và `2D`) sang thẻ `u-2-1-1b` (`3D` & `4D`) để không dùng khái niệm chưa dạy.
- `u-2-3-4`: Chuyển ví dụ `np.linalg.norm(X, axis=1)` sang `advancedNote` để tránh tham chiếu xuôi tới tham số `axis` (dạy ở bài `2.4`), và thay các ký hiệu LaTeX `$...$` trong `stage2.ts` bằng ký tự đọc trực tiếp trên giao diện không bật KaTeX.

### Stage 3

- `u-3-1-3c`: Thay `$\log_{10}(y)$` bằng `log10(y)` để không hiển thị ký hiệu `$` thô trên thẻ.
- `u-3-2-4c`: Chuyển mẹo `set_xticks` / `PercentFormatter` (không có trong ví dụ và không bị câu hỏi nào kiểm tra) sang `advancedNote` để phần chính tập trung vào `tick_params` vs `plt.setp(ax.get_xticklabels(), ...)`.

### Stage 6

- Chuyển toàn bộ ký hiệu LaTeX `$...$` sang văn bản đọc trực tiếp (12 thẻ) và làm gọn `meaning` ở các thẻ dài (`u-6-1-5`, `u-6-2-1`, `u-6-2-1b`, `u-6-2-3`, `u-6-4-3`, `u-6-4-4e`).
- `ConceptVisual.tsx` (`u-6-1-3`): Đồng bộ tỷ lệ minh họa `20 mẫu (60% / 20% / 20%)` (`12 / 4 / 4`) với ví dụ trong `u-6-1-3`.
- `u-6-1-1`: Giữ nguyên ví dụ `StandardScaler`, `DecisionTreeClassifier`, `KMeans` kèm chú thích `# Transformer / # Predictor / # Clusterer` để giữ khung tổng quan `Estimator`, tránh tách rời mục tiêu API chung (phương án ít thay đổi nhất).

### Stage 7

- `u-7-1-1` & `u-7-1-2b`: Làm gọn `meaning` theo cấu trúc bullet ngắn mà vẫn giữ giải thích ngắn cho `librosa.resample` và `zero_crossing_rate` theo yêu cầu độ phủ `M-S7-01`.

### Stage 8

- `ConceptVisual.tsx` (`u-8-1-4` vs `u-8-1-4b`): Tách minh họa chu trình 5 bước Optimizer (`zero_grad → model → loss → backward → step`) sang đúng thẻ `u-8-1-4b`, còn `u-8-1-4` hiển thị luồng Autograd 1 biến (`w → loss → backward → w.grad → no_grad → w.grad.zero_()`).
- Làm gọn `u-8-1-4` và `u-8-1-6` thành các gạch đầu dòng ngắn gọn và thay ký hiệu LaTeX `$...$` ở `u-8-1-3`, `q-8-1-2d-a`, `fb-8-1-2d` bằng ký tự đọc trực tiếp.

- u-8-1-1 | sửa | Bỏ ví dụ XOR chưa được dạy; làm rõ giới hạn của một đường phân chia.
- u-8-1-2 | sửa | Định nghĩa batch/dtype tại chỗ và bỏ lời giải thích chưa được dạy về nhãn.
- u-8-1-2d | sửa | Giải thích `.item()`/`.tolist()` và bỏ seed không cần cho output.
- u-8-1-2a | sửa | Sửa shape flatten thành `(44288,)` và tránh nhắc tầng Linear trước bài MLP.
- u-8-1-2c | sửa | Tách trọng tâm chọn thiết bị khỏi tái lập; làm output ổn định giữa máy CPU/GPU.
- u-8-1-2b | sửa | Tập trung MLP/ReLU; bỏ functional và `inplace` chưa cần thiết.
- u-8-1-3 | sửa | Làm rõ logits/nhãn và chuyển cơ chế số học nâng cao sang `advancedNote`.
- u-8-1-3b | sửa | Phân biệt ngắn gọn MSE/BCE và chuyển chi tiết ổn định số học sang `advancedNote`.
- u-8-1-4 | sửa | Định nghĩa gradient và làm rõ tích lũy/xóa gradient theo từng bước.
- u-8-1-4b | sửa | Giải thích quy trình Optimizer, giữ accumulation ở ghi chú mở rộng và bỏ API thừa trong ví dụ.
- u-8-1-4c | sửa | Giải thích norm/cắt gradient bằng ngôn ngữ trực tiếp, bỏ thuật ngữ lỗi chưa dạy.
- u-8-1-5 | sửa | Sửa cảnh báo scheduler tránh khẳng định `lr` về 0 và nêu rõ lịch theo epoch.
- u-8-1-5b | sửa | Định nghĩa phương sai/fan-in và bỏ API zero-init chưa được dạy.
- u-8-1-6 | sửa | Đưa bfloat16 vào `advancedNote` và làm output không phụ thuộc GPU.
- u-8-2-1 | sửa | Giải thích kernel/stride/padding trực tiếp và rút gọn cơ chế tích chập.
- u-8-2-1b | sửa | Tập trung BatchNorm/ConvBlock; chuyển LayerNorm sang ghi chú nâng cao và bỏ clone/in-place thừa.
- u-8-2-2 | giữ | Cơ chế MaxPool/AdaptiveAvgPool, ví dụ shape và bẫy khớp nhau.
- u-8-2-2a | sửa | Định nghĩa chế độ train/eval và cách Dropout/Dropout2d thay đổi dữ liệu.
- u-8-2-2b | sửa | Bỏ `inplace=True` chưa cần thiết trong ví dụ classifier.
- u-8-2-2c | sửa | Làm rõ đăng ký tầng con, đưa ModuleList/ModuleDict vào ví dụ và bỏ tham chiếu xuôi.
- u-8-2-3 | sửa | Định nghĩa vanishing gradient, làm rõ điều kiện cộng shape và bỏ in-place ReLU.
- u-8-2-3b | sửa | Rút gọn Transfer Learning và thay `.detach().clone()` bằng bản sao đã học.
- u-8-2-4 | sửa | Giới hạn khẳng định về padding/vector và bỏ API sao chép chưa dạy.
- u-8-2-4a | giữ | Trục `(B, T, C)`/`(B, C, T)` và ví dụ transpose nhất quán.
- u-8-2-4b | sửa | Giải thích gates/state và bỏ `randint`/GRU chưa được dạy.
- u-8-3-1 | sửa | Định nghĩa batch/epoch và đưa các tùy chọn DataLoader vào ví dụ.
- u-8-3-1a | giữ | Cơ chế collate/padding, shapes và output minh họa khớp nhau.
- u-8-3-1b | giữ | Phân biệt rõ chế độ train/eval với việc tắt Autograd.
- u-8-3-2 | sửa | Dùng đường dẫn tệp thật, bỏ BytesIO/seek và tránh truy cập thuộc tính nội bộ.
- u-7-1-3b | giữ | SpecAugment minh họa đúng việc clone rồi che vùng phổ.
- u-7-1-3c | sửa | Nêu rõ float16 có mất độ chính xác và bỏ BytesIO/seek khỏi ví dụ.
- u-8-3-2b | sửa | Chỉ lưu shape trong hook, bỏ detach thừa và khẳng định rò VRAM quá mức.
- u-8-3-3 | sửa | Làm output không phụ thuộc thiết bị và sửa bẫy BatchNorm nhận đầu vào 3D.
- u-8-3-3b | giữ | Quy trình patience/restore checkpoint và output nhất quán.
- u-8-3-3c | giữ | Giữ hai công cụ như một nhóm đánh giá mô hình, với cơ chế và ví dụ nhất quán.

## 2. Danh sách bài quá dài (> 7 thẻ — chưa đổi `lessonId`)

- **Stage 0:** `0.1` (`12` thẻ), `0.1b` (`10` thẻ), `0.3` (`10` thẻ), `0.4c` (`9` thẻ).
- **Stage 1:** `1.3` (`9` thẻ), `1.4` (`11` thẻ), `1.4b` (`8` thẻ).
- **Stage 3:** `3.1` (`11` thẻ), `3.2` (`11` thẻ).
- **Stage 4:** `4.1` (`8` thẻ), `4.3` (`10` thẻ), `4.3b` (`8` thẻ).
- **Stage 5:** `5.1` (`10` thẻ).
- **Stage 6:** `6.1b` (`8` thẻ), `6.4` (`8` thẻ).
- **Stage 8:** `8.1` (`8` thẻ), `8.3` (`10` thẻ).

u-6-1-1 | sửa | Làm rõ vòng đời `.fit`, quy ước `_` và các vai trò; tránh tuyệt đối hóa API.
u-6-1-1b | giữ | Hai nhóm `load_*` và `make_*` cùng phục vụ tạo dữ liệu mẫu; ví dụ/output có tính tái lập.
u-6-1-2 | sửa | Bỏ thuật ngữ rò rỉ dữ liệu trước bài chia tập; giữ nguyên ranh giới giữa X và y.
u-6-1-2b | sửa | Sửa khẳng định tuyệt đối rằng dummy model không thể dùng làm dự đoán cuối.
u-6-1-3 | sửa | Thay `np.bincount` bằng `np.unique(..., return_counts=True)` đã học trước đó.
u-6-1-3b | sửa | Sửa giải thích sai về `std=0` và nêu đúng rủi ro fit trên Test.
u-6-1-4 | giữ | So sánh ba scaler tập trung vào ảnh hưởng của ngoại lệ; ví dụ minh họa cùng một dữ liệu.
u-6-1-4b | sửa | Bỏ khuyến nghị OrdinalEncoder cho biến danh nghĩa dùng với cây.
u-6-1-4d | giữ | Cơ chế KNNImputer, chuẩn hóa Train và hoàn nguyên đơn vị nhất quán.
u-6-1-4c | sửa | Nói chính xác giới hạn của mô hình tuyến tính khi chỉ dùng cột gốc.
u-6-1-5 | sửa | Thay API NumPy chưa dạy; bỏ Pipeline/GridSearchCV xuất hiện trước bài tương ứng.
u-6-1-5b | giữ | Giải thích Filter và ví dụ SelectKBest thực hiện cùng mục tiêu chọn cột.
u-6-1-5c | sửa | Dùng cây đã giới thiệu thay LogisticRegression chưa học; giải thích điểm quan trọng.
u-6-2-1 | giữ | Phân biệt hồi quy và phân loại bằng cùng một mô hình tuyến tính được giải thích và minh họa.
u-6-2-1b | sửa | Tránh coi C và alpha là phép đổi số trực tiếp; bỏ khẳng định bắt buộc chuẩn hóa.
u-6-2-2 | giữ | Cơ chế dự đoán theo láng giềng và bẫy thang đo thống nhất.
u-6-2-2b | sửa | Giải thích `theta_` và `var_` ngay tại chỗ trước khi dùng.
u-6-2-3 | giữ | Cây phân loại/hồi quy, tiêu chí tách và ví dụ khớp mục tiêu.
u-6-2-3d | sửa | Chuyển permutation importance sang Validation chưa dùng khi fit; giới hạn phạm vi classifier.
u-6-2-3b | sửa | Giải thích cross-validation tại chỗ và mô tả đúng vị trí fit scaler trong Pipeline.
u-6-2-3c | giữ | SVC/SVR, kernel RBF, C/gamma và chuẩn hóa được giải thích qua ví dụ Pipeline.
u-6-2-4 | sửa | Chuyển XGBoost/LightGBM sang advancedNote; tránh hứa tốc độ tuyệt đối.
u-6-2-4b | giữ | Hard/soft voting được định nghĩa, cơ chế và ví dụ khớp nhau.
u-6-2-4c | sửa | Giảm khẳng định quá mức về overfit; giải thích đúng vai trò out-of-fold.
u-6-3-1 | sửa | Chuẩn hóa được nêu như lựa chọn phụ thuộc thang đo, không phải điều kiện tuyệt đối.
u-6-3-1b | sửa | Làm rõ cách tính silhouette và bỏ tên thuật toán chưa học khỏi gotcha.
u-6-3-2 | sửa | Tránh mô tả KMeans như luôn tạo cụm hình cầu.
u-6-3-2b | giữ | Quy trình gộp cụm, các linkage và ví dụ có cùng mục tiêu.
u-6-3-3 | sửa | Làm rõ chuẩn hóa PCA phụ thuộc đơn vị/thang đo.
u-6-3-3b | sửa | Thay cấm tuyệt đối t-SNE bằng giới hạn dự đoán trên điểm mới.
u-6-3-4 | giữ | Cơ chế cô lập điểm và nhãn `1`/`-1` được giải thích, ví dụ tái lập.
u-6-4-1 | giữ | Ba cách chia fold giải quyết ba nhu cầu riêng; ví dụ thể hiện thứ tự/group rõ.
u-6-4-1c | giữ | Hai hàm CV, kết quả trả về và tránh leakage được giải thích.
u-6-4-1b | giữ | Learning/validation curve nối trực tiếp với underfitting/overfitting.
u-6-4-2 | giữ | Grid/random search, refit, `step__param` và số lượt fit nhất quán.
u-6-4-3 | giữ | Định nghĩa MAE/MSE/RMSE/R² và ví dụ số khớp.
u-6-4-4e | giữ | TP/FP/FN, average và output metric nhất quán.
u-6-4-4 | giữ | Confusion matrix/report, API vẽ và output được giải thích.
u-6-4-4d | giữ | ROC-AUC dùng xác suất và cân trọng số lớp được minh họa đúng.
u-6-4-4b | sửa | Dùng dữ liệu Validation cho ví dụ hiệu chỉnh/ngưỡng, không dự đoán trên dữ liệu đã fit.
u-6-4-4c | sửa | Cảnh báo rõ không nạp file joblib không đáng tin cậy.
u-6-4-5 | giữ | H0/p-value, giới hạn diễn giải và ví dụ kiểm định khớp.
u-6-4-5c | sửa | Giảm khẳng định Spearman miễn nhiễm ngoại lệ; nêu giới hạn thứ hạng.
u-6-4-5b | giữ | Phân biệt mật độ PDF, xác suất PMF, CDF và PPF chính xác.

## Rà soát STAGE 4

u-4-1-1 | sửa | Thu hẹp trọng tâm vào căn chỉnh theo Index và tránh mô tả DataFrame như tập các Series thực thể.
u-4-1-1b | sửa | Nêu rõ `reset_index` trả bảng mới và điều kiện tên cột Index cũ.
u-4-1-1c | sửa | Làm rõ phương thức/thuộc tính, giảm lặp và ghi nhận dtype chuỗi khác phiên bản.
u-4-1-2 | sửa | Giải thích thuật ngữ thống kê và biến thiên output `info()` theo môi trường.
u-4-1-2b | sửa | Tránh gọi kết quả `unique()` là tập hợp; giải thích giá trị thiếu rõ hơn.
u-4-1-2c | sửa | Rút gọn phần giải thích, giữ trọng tâm Series 1D và DataFrame 2D.
u-4-1-3 | sửa | Giới hạn đúng phạm vi khi nói điểm cuối lát `loc` được bao gồm.
u-4-1-3b | sửa | Loại bỏ khẳng định sai về chained assignment; đưa quy tắc an toàn theo mục tiêu.

- u-7-1-1 | sửa | Làm rõ điều kiện Nyquist, mono=False và giả định đầu vào; bỏ API dựng âm chưa học khỏi ví dụ.
- u-7-1-1b | giữ | Đệm/cắt cùng độ dài được giải thích nhất quán; output khớp khi chạy.
- u-7-1-2a | sửa | Nêu kiểu phức phụ thuộc dtype và thay dữ liệu ngẫu nhiên không cần thiết bằng mảng đã học.
- u-7-1-2 | sửa | Giải thích bộ lọc Mel gọn hơn và dùng input NumPy đã học; cập nhật output thực tế.
- u-7-1-2c | sửa | Tách minh họa power_to_db khỏi các API tạo sóng chưa dạy; output khớp.
- u-7-1-2e | giữ | Cơ chế Z-score và trường hợp im lặng nhất quán; output khớp khi chạy.

u-4-2-1 | sửa | Mô tả mask theo từng hàng và phân biệt cú pháp lọc bằng `query`.
u-4-2-2 | sửa | Nêu điều kiện ép kiểu và chuyển giá trị bẩn sang `NaN`.
u-4-2-2d | giữ | Thống kê thiếu và cơ chế `mode()`/`[0]` nhất quán với ví dụ.
u-4-2-2b | sửa | Tránh khẳng định mọi phép tính/mô hình đều không chấp nhận `NaN`.
u-4-2-2c | giữ | `drop` và xóa trùng cùng mục tiêu làm gọn bảng, output rõ.
u-4-2-3 | giữ | Các phép xử lý chuỗi có chung mục tiêu vector hóa trên Series.

- u-7-1-2b | sửa | Định nghĩa MFCC/DCT và cơ chế gộp theo trục; ví dụ không còn hàm sin hoặc số liệu phụ thuộc phiên bản.
- u-7-1-2d | sửa | Giải thích trục thời gian/tần số trực tiếp; bỏ API dựng nhiễu và getter chưa học.
- u-7-1-3 | sửa | Bỏ khẳng định fix_length luôn bắt buộc, làm rõ train/val/test và thay phép đo phổ chưa dạy bằng kiểm tra độ dài.

u-4-2-3b | sửa | Đồng bộ `format` với ngày trong ví dụ và giải thích yêu cầu định dạng.
u-4-2-4 | sửa | Làm rõ biên của `cut`; chuyển cảnh báo train/test chưa dạy sang advancedNote.
u-4-2-5 | giữ | Trật tự thời gian, cơ chế trễ/cửa sổ và output nhất quán.
u-4-2-5b | giữ | Điều kiện DatetimeIndex, chu kỳ và output hợp lệ với ví dụ.
u-4-2-6 | sửa | Giải thích thứ tự category, cách sắp xếp và ý nghĩa mã category.

u-4-3-1 | giữ | `map` và `replace` được so sánh trên cùng dữ liệu; output đúng.
u-4-3-1b | sửa | Thu hẹp thành tra cứu bằng `set_index`; bỏ API đổi tên không cùng trọng tâm.
u-4-3-1c | sửa | Giữ cách giải thích `apply`, nhưng diễn đạt hiệu năng có điều kiện.
u-4-3-1d | sửa | Chuyển API Scikit-learn chưa học khỏi beginnerGotcha.
u-4-3-2 | giữ | Tách–tính–gộp và size/count/median được giải thích bằng ví dụ.
u-4-3-2b | giữ | Phân biệt rõ giá trị cực trị, nhãn Index và vị trí.
u-4-3-2c | giữ | Nêu đúng mục đích đếm tần suất và bổ sung nhãn vắng bằng reindex.
u-4-3-2d | giữ | Ví dụ cho thấy tác động thực tế của `index=False`.
u-4-3-3 | giữ | Cơ chế MultiIndex/unstack/stack và cảnh báo mất thông tin nhất quán.
u-4-3-3b | sửa | Bổ sung giải thích `sort_index()` dùng trong signature/ví dụ.

u-5-1-0 | sửa | Giảm khẳng định tuyệt đối rằng long-form là chuẩn duy nhất.
u-5-1-1 | sửa | Giữ lý do và liên hệ thực tế trong phạm vi đếm nhãn.
u-5-1-1b | sửa | Bỏ kde=True vì KDE được dạy ở thẻ kế tiếp.
u-5-1-1c | sửa | Sửa chuẩn hóa common_norm và chuyển cut sang advancedNote.
u-5-1-2 | sửa | Loại ngữ cảnh Train/Val/Test chưa được dạy trước đó.
u-5-1-2c | sửa | Ví dụ tập trung vào trung bình; errorbar chuyển sang advancedNote.
u-5-1-2b | sửa | Chuyển alpha sang advancedNote, bỏ ngữ cảnh mô hình chưa học.
u-5-1-2d | sửa | Dùng nhóm số đo có thứ tự thay cho thuật ngữ ML chưa dạy.
u-5-1-3 | sửa | Gỡ df.corr và confusion matrix chưa học; giữ trọng tâm heatmap.
u-5-1-4 | sửa | Thu hẹp trọng tâm relplot; API Figure-level khác chuyển sang advancedNote.

u-4-3-4 | sửa | Thêm cảnh báo `fill_value=0` và chuyển đối chiếu `pivot()` sang advancedNote.
u-4-3-4c | sửa | Sửa phạm vi cột được melt và không giả định pivot là phép nghịch đảo.
u-4-3-4b | sửa | Làm rõ `concat(axis=1)` ghép theo Index, không theo khóa `id`; cập nhật ví dụ.
u-4-3-4d | sửa | Giải thích I/O và giảm khẳng định hiệu năng tuyệt đối.
u-4-3-5 | sửa | Bỏ lời hứa tuyệt đối rằng method chaining loại mọi cảnh báo.
u-4-3-6 | sửa | Làm rõ phép đo bộ nhớ sâu/nông, hiệu quả category và downcast.
u-4-3-6b | sửa | Nêu giới hạn tối đa N dòng và điều kiện giải phóng chunk/RAM.
u-4-3-7 | giữ | Phần vẽ Pandas/Matplotlib và output khớp khi chạy.
