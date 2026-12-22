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

## 2. Danh sách bài quá dài (> 7 thẻ — chưa đổi `lessonId`)
- **Stage 0:** `0.1` (`12` thẻ), `0.1b` (`10` thẻ), `0.3` (`10` thẻ), `0.4c` (`9` thẻ).
- **Stage 1:** `1.3` (`9` thẻ), `1.4` (`11` thẻ), `1.4b` (`8` thẻ).
- **Stage 3:** `3.1` (`11` thẻ), `3.2` (`11` thẻ).
- **Stage 4:** `4.1` (`8` thẻ), `4.3` (`10` thẻ), `4.3b` (`8` thẻ).
- **Stage 5:** `5.1` (`10` thẻ).
- **Stage 6:** `6.1b` (`8` thẻ), `6.4` (`8` thẻ).
- **Stage 8:** `8.1` (`8` thẻ), `8.3` (`10` thẻ).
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
