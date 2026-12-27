# Mẫu chuẩn diễn đạt đa hướng tiếp cận & biến thể (Tham chiếu từ Bài 9.8–9.10)

Tài liệu này trích cấu trúc mẫu từ bài **9.8–9.10** (`u-9-44` → `u-9-61` trong `src/data/curriculum/stages/stage9.ts`) làm chuẩn tham chiếu khi biên soạn kiến thức: **một bài toán/tác vụ không chỉ dạy đúng mỗi hàm notebook sử dụng, mà phải trình bày đủ các hướng xử lý và các biến thể thay thế**, giải thích rõ cơ chế và khi nào chọn hướng nào.

---

## 1. Cấu trúc triển khai theo luồng công việc (`9.8` → `9.10`)

1. **Đặt vấn đề thực tế trước (`9.8.1` — File lỗi / `9.8.2` — Ô trống / `9.8.3` — Vì sao thiếu):**
   - Không nhảy thẳng vào cú pháp.
   - Đưa tình huống thực tế (file hỏng giữa chừng, ô trống `NaN`, hoặc giá trị thiếu ẩn `-1`, `'N/A'`, `''`) và phân loại nguyên nhân (`MCAR` / `MAR` / `MNAR`).
2. **Sơ đồ các hướng lựa chọn (`9.8.4` — Ba ngả đường):**
   - Tóm tắt 3 ngả chính trước khi đi sâu: **Xóa** / **Điền** / **Giữ nguyên**.
3. **Trình bày đủ từng hướng + biến thể trong mỗi hướng:**
   - **Hướng 1 — Xóa (`9.8.5`–`9.8.6`):**
     - Xóa dòng: `df.dropna()`, biến thể `subset=[...]`, `how='all'`, `thresh=k`.
     - Xóa cột: `df.drop(columns=[...])`, biến thể giữ tín hiệu nhị phân `notna().astype(int)` trước khi xóa.
   - **Hướng 2 — Điền (`9.9.1`–`9.9.6`):**
     - Điền giá trị có nghĩa: `fillna(0)` / `fillna('khong_ro')`, biến thể điền nhiều cột bằng `dict`.
     - Điền thống kê số: `mean()` (dữ liệu đều) vs `median()` (tránh ngoại lai kéo lệch), biến thể `SimpleImputer` / `trimmed mean`.
     - Điền cho cột chữ: `mode()[0]`, biến thể `SimpleImputer(strategy='most_frequent')` hoặc nhãn `'khong_ro'`.
     - Điền chuỗi thời gian: `ffill()`, `bfill()`, `interpolate()` (kèm cảnh báo không dùng `bfill`/`interpolate` khi dự báo tương lai).
     - Điền theo dòng tương đồng: `KNNImputer(n_neighbors=...)` (kèm biến thể `IterativeImputer`).
   - **Hướng 3 — Giữ dấu vết & xử lý nâng cao (`9.10.1`–`9.10.6`):**
     - Thêm cột đánh dấu thiếu (`df['thieu_luong'] = df['luong'].isna().astype(int)`) hoặc dùng mô hình nhận thẳng `NaN` (`HistGradientBoosting`, `LightGBM`, `XGBoost`).
     - Chống rò rỉ dữ liệu: chỉ tính `mean`/`median` trên `X_train` rồi điền sang `X_val`, `X_test` (hoặc dùng `Pipeline`).
     - Mở rộng sang các lỗi chất lượng dữ liệu liên quan: thiếu nhãn (`dropna(subset=['class'])`), trùng lặp (`duplicated` / `drop_duplicates`), giá trị vô lý / sai nhãn, lệch lớp (`compute_class_weight('balanced', ...)` vs oversampling / augmentation).

---

## 2. Quy chuẩn trình bày mỗi thẻ
- **Giải thích hết token:** Mọi biến, hàm, phương thức, tham số mới xuất hiện trong `signature` / ví dụ code đều phải được giải thích rõ ràng.
- **Biến thể thay thế (`advancedNote`):** Luôn nêu ít nhất 1–2 biến thể khác của cùng tác vụ (khi nào nên đổi sang biến thể đó, ưu/nhược điểm so với cách chính).
- **Ngắn gọn, dễ quét:** Tách ý bằng gạch đầu dòng và bảng đối chiếu nhỏ thay vì dồn thành một khối chữ dài.
