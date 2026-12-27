# Rubric Kiểm Định Title-to-Content Coverage

- **Chặng dạy code (Stage 0–8):** Bảo đảm mọi lời hứa trong tiêu đề (`term`) được giảng trong `meaning`, có ví dụ code chạy được và có bài tập kiểm tra.
- **Chặng đọc hiểu notebook (Stage 9):** Chỉ yêu cầu **mọi ý nêu trong tiêu đề (`term`) được giải thích đầy đủ trong `meaning`**; không bắt buộc ví dụ code, output hay bài tập.

## 1. Quy trình kiểm tra 5 bước cho mỗi Flashcard (áp dụng Stage 0–8)

Với từng thành phần $C_i$ được nêu trong `term` (tách theo dấu phẩy, `&`, `/`, `vs`, hoặc tên hàm/từ khóa):

| Tiêu chí | Yêu cầu đạt | Không đạt (Phải sửa hoặc tách thẻ) |
| :--- | :--- | :--- |
| **1. Giải thích ở nội dung chính** | $C_i$ được giải thích trực tiếp trong `meaning` (bản chất là gì, hoạt động ra sao). | $C_i$ chỉ có tên trong `term`/`signature`, hoặc chỉ nhắc trong `beginnerGotcha`/`why`/`realWorldLink`. |
| **2. Ví dụ cụ thể** | $C_i$ được gọi hoặc sử dụng rõ ràng trong `exampleFromNotebook`. | Ví dụ chỉ minh họa 1–2 hàm trong khi tiêu đề liệt kê 4–5 hàm. |
| **3. Cơ chế & Output** | `dataMechanism` và `exampleOutput` cho thấy kết quả trước → sau của $C_i$. | Không có output hoặc output không thể hiện tác dụng của $C_i$. |
| **4. Trường hợp dễ sai** | `beginnerGotcha` nêu ít nhất 1 bẫy thực tế liên quan tới thẻ (hoặc ranh giới giữa cặp đối chiếu). | Bẫy nói về chủ đề khác hoặc chỉ lặp lại định nghĩa. |
| **5. Kiểm tra vận dụng** | Có ít nhất 1 câu hỏi (`mcq`/`fill_blank`/`reorder`) kiểm tra cách dùng đúng của $C_i$ (không ép quota cố định, nhưng không để thành phần tiêu đề hoàn toàn vắng mặt ở phần thực hành của bài). | Tiêu đề dạy cặp đối chiếu A vs B nhưng toàn bộ bài tập chỉ hỏi A. |

## 2. Dấu hiệu bắt buộc phải tách thẻ

- Tiêu đề chứa **≥ 3 hàm/cơ chế độc lập** không tạo thành 1 cặp đối chiếu tự nhiên (vd: `len, type, isinstance, abs, round, min, max, print` hoặc `sorted, enumerate, zip, sum, any, all`).
- Độ dài `meaning` vượt quá ngưỡng đọc nhanh (> 4–5 ý rời rạc) vì phải gánh nhiều API khác nhau.
- Ví dụ `exampleFromNotebook` phải ghép nhiều đoạn rời rạc để "cho có mặt" đủ các hàm trên tiêu đề.

## 3. Cách tách thẻ an toàn (không vỡ liên kết)

1. Giữ ID gốc `u-X-Y-Z` cho khái niệm gốc/quan trọng nhất của nhóm để bảo toàn các `prerequisites` hiện có.
2. Tạo ID mới dạng hậu tố (`u-X-Y-Zb`, `u-X-Y-Zc`) hoặc số nối tiếp trong cùng `lessonGroup`.
3. Cập nhật `prerequisites` của các câu hỏi, walkthrough, và `ConceptVisual` để trỏ chính xác về ID thẻ mới nếu câu hỏi đó kiểm tra khái niệm vừa tách.
