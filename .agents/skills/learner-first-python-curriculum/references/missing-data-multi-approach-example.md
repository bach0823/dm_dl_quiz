# Ví dụ về cách nêu nhiều hướng xử lý (Tham chiếu từ Bài 9.8–9.10)

Tài liệu này trích cấu trúc từ bài **9.8–9.10** (`u-9-44` → `u-9-61`) để minh họa riêng **tiêu chí "nhiều hướng xử lý" của chặng đọc hiểu**: khi gặp một vấn đề trong quy trình, nêu các hướng có thể chọn và khi nào chọn, đi sâu hướng notebook dùng, các hướng khác nêu ngắn (tối đa 2–3 hướng đáng biết).

> **Lưu ý phạm vi:** Đây **chỉ là ví dụ cho phần "nhiều hướng xử lý"**, **không phải khuôn bắt buộc** mọi thẻ phải có `signature`, `exampleFromNotebook` hay `advancedNote`.

---

## 1. Cách dẫn từ vấn đề sang các hướng lựa chọn (`9.8` → `9.10`)

1. **Đặt vấn đề trước (`9.8.1`–`9.8.4`):**
   - Nêu tình huống thực tế (file hỏng không mở được, bảng có ô trống, hoặc vì sao thiếu).
   - Ở `9.8.1` (notebook dùng *fail-fast*): đi sâu hướng notebook chọn (dừng ngay khi lỗi), nêu ngắn 2 hướng khác (ghi log rồi đi tiếp khi dữ liệu triệu file; kiểm tra header trước).
   - Ở `9.8.4` (khuyết thiếu bảng): tóm tắt 3 hướng chính **Xóa** / **Điền** / **Giữ nguyên** trước khi xem từng cách.
2. **Đi sâu vừa đủ theo mức độ cần biết (`9.8.5`–`9.10`):**
   - **Xóa (`dropna`, `drop` cột):** nêu khi nào mất ít dữ liệu hoặc cột trống quá nhiều.
   - **Điền (`fillna` giá trị có nghĩa / `mean` / `median` / `mode` / `ffill` / `KNN`):** nêu ranh giới khi nào chọn cách nào (vd dữ liệu lệch chọn `median` thay `mean`; chuỗi thời gian tránh `bfill` nếu đang dự báo tương lai).
   - **Giữ lại và đánh dấu (`isna().astype(int)`) / Chống rò rỉ:** chỉ tính thống kê điền trên tập `train` rồi mới áp sang `val`/`test`.

---

## 2. Nguyên tắc áp dụng lại
- Chỉ liệt kê **tối đa 2–3 hướng đáng biết** ngoài hướng của notebook, viết ngắn gọn để không làm loãng mạch đọc hiểu.
- Không ép thẻ phải có code nếu diễn đạt bằng lời/bảng/minh họa đã đủ rõ. Nếu thẻ có đưa code thì đặt code trước, giải thích hết các thành phần mới ở ngay sau đó.
