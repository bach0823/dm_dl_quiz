# Tiêu chí Chặng Đọc hiểu Notebook (Stage 9)

Chặng đọc hiểu notebook có đích là **giúp người học hiểu notebook làm gì, vì sao, theo mạch tư duy nào, và kết quả nói lên điều gì** — khác với chặng dạy code (Stage 0–8).

## 1. Chín tiêu chí bắt buộc

1. **Người chưa biết lĩnh vực vẫn theo được:** Giải thích bằng ngôn ngữ đời thường, có các thẻ nền về đề tài trước khi đi vào thao tác kỹ thuật.
2. **Đúng thứ tự công việc của notebook:** Bám theo quy trình thực tế từ đầu đến cuối; không dùng khái niệm, ký hiệu hay bước sau trước khi giải thích chúng (và không nhảy cóc cell).
3. **Mỗi thẻ một ý, dẫn dắt tự nhiên:** Đi từ vấn đề đang gặp dẫn tới cách giải quyết; không gắn mục "Vì sao" cứng nhắc cho mọi thẻ.
4. **Chỗ khó có ví dụ tính tay:** Với phép toán hoặc cơ chế dễ mơ hồ (như biến đổi âm thanh, tích chập, loss, F1), minh họa bằng vài con số nhỏ tính tay được.
5. **Nhiều hướng xử lý khi gặp vấn đề:** Nêu các hướng xử lý khả dĩ và khi nào chọn; **chỉ đi sâu hướng notebook dùng**, các hướng khác nêu ngắn gọn, **tối đa 2–3 hướng đáng biết** (xem ví dụ tại [missing-data-multi-approach-example.md](./missing-data-multi-approach-example.md)).
6. **Code không bắt buộc:** Chỉ thêm code khi giúp đọc hiểu notebook. Nếu có code, đoạn code đó **phải là trích nguyên từ một cell trong notebook (ghi rõ số cell)** hoặc **là ví dụ tự đủ, chạy được và có output** — không chấp nhận đoạn code tự viết dùng biến chưa khai báo. **Phần giải thích đặt sau code** (giải thích hết các token mới xuất hiện trong đoạn code đó).
7. **Nối tới cell đã kiểm tra:** Thẻ nói về việc notebook làm phải gắn/nối tới đúng cell đã mở kiểm tra trực tiếp trong file `.ipynb`.
8. **Trung thực với số liệu notebook:** Mọi con số lấy đúng từ output thật của notebook; **tách bạch rõ** (a) việc notebook làm, (b) kiến thức bổ sung và (c) suy đoán/giải thích thêm; không nói quá kết quả (vd không suy diễn augmentation có ích khi điểm test bằng nhau trên 1 lần chạy).
9. **Minh họa khớp thẻ và có thể xem lại:** Số liệu/hình ảnh trong minh họa phải khớp đúng con số trong thẻ, dùng dữ liệu thật khi minh họa dữ liệu thật, và phải được mở ra kiểm tra lại trên giao diện thực tế.

## 2. Khác biệt với Chặng dạy code (Stage 0–8)

- **Title-to-Content:** Chỉ yêu cầu mọi ý nêu trong `term` được giải thích rõ trong `meaning`; không bắt buộc `exampleFromNotebook`, `exampleOutput` hay câu hỏi đi kèm nếu thẻ không cần.
- **Không khuôn cứng 6 lớp:** Không ép mọi thẻ phải đủ `why`, `signature`, `exampleFromNotebook`, `advancedNote`.
