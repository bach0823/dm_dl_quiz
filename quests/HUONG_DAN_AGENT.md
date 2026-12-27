# Ghép chặng "Đọc hiểu UrbanSound8K"

Bản vá tạo trên commit 0de1b98 của main.

## 1. Áp bản vá
`git apply --3way stage9_urbansound.patch`, rồi chạy `npm run build`, `node scripts/audit_learner_first.mjs --strict`, `node scripts/verify_curriculum_integrity.mjs`. Commit riêng, chưa push.

## 2. Đã có trong bản vá
- `stage9.ts`: 161 thẻ, 28 bài, mỗi bài tối đa 8 thẻ.
- `CardText.tsx`: thẻ đọc hiểu hiện đoạn, danh sách, bảng; ẩn khung chữ ký và code khi trống.
- Chủ đề mới `urbansound_reading`.
- Script audit: thẻ đọc hiểu Stage 9 được miễn code ví dụ, dòng ma trận và câu hỏi. Bỏ miễn câu hỏi khi đã làm bộ câu hỏi.

## 3. VIỆC BẮT BUỘC: làm minh họa
Mỗi thẻ có `illustrationNote` mô tả hình, âm thanh hoặc tương tác cần có. **Người học chưa thấy gì cho đến khi bạn làm.**
- Hiển thị ngay dưới phần nội dung của thẻ, hợp màn hình hẹp, chạy được ở giao diện sáng và tối.
- Hình và sóng âm sinh từ tính toán thật; không vẽ số liệu bịa. Hình chỉ để minh họa thì ghi rõ.
- Âm thanh không tự phát, có nút nghe và mô tả chữ.
- Clip từ UrbanSound8K: kiểm tra điều kiện sử dụng trước khi đưa lên web.
- Ưu tiên: ảnh phổ chạy theo tiếng; sóng và tần số; lưới nghe 10 lớp; bảng xử lý ô trống; convolution; ma trận nhầm lẫn.
- Làm thử bài "Tiếng là gì" trước, dừng cho chủ repo xem.
- Cuối cùng liệt kê id thẻ chưa có minh họa.

## 4. Kiểm tra bằng mắt
Mở vài bài trên bề rộng 390px, cả sáng và tối; mở tab Flashcard và ngăn kiến thức nền với thẻ Stage 9.

## 5. Không làm
Không viết lại nội dung thẻ. Thấy thẻ sai hoặc khó hiểu thì ghi lại id để chủ repo quyết. Câu hỏi làm ở đợt sau.
