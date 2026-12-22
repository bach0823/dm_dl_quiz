# Review Notes — Chỗ chưa chắc & Danh sách bài quá dài

Tài liệu ghi nhận các quyết định ít thay đổi nhất trong quá trình rà soát từng chặng và danh sách các bài đang có > 7 thẻ (chờ duyệt tách `lessonId` về sau).

## 1. Ghi chú theo chặng (chỗ chưa chắc, chọn phương án ít thay đổi nhất)

### Stage 0
- `u-0-1-1c` (`input()`): `exampleOutput` giữ `"Tuoi: 20\nNam sau: 21"` (khớp màn hình gõ tay trong terminal thực); trong `dataMechanism` và comment đầu `exampleFromNotebook` ghi rõ `20` là giá trị do người dùng gõ từ bàn phím (lưu ý khi test pipe non-TTY không echo `20`).
- `u-0-1-2` vs `u-0-3-3`: Đã tách `isinstance(x, (int, float))` ra khỏi `u-0-1-2` và `q-0-1-2-b2`, giữ phần kiểm tra đa kiểu tuple hoàn chỉnh tại `u-0-3-3` (`0.3.2`) sau khi người học đã biết `tuple`.
- `u-0-1-3d` (`float("inf")`): Đã tách khỏi `u-0-1-1f` sang `0.1b` ngay sau thẻ phép so sánh `u-0-1-3e` (`==, !=, <, <=, >, >=`), giữ câu `q-0-1-1-b` và `fb-0-1-1` đi theo `u-0-1-3d` mà không đổi ID câu hỏi cũ.
- `u-0-1-4c`: Giữ `.isascii()` và `"²"` trong `meaning`/`dataMechanism` (bỏ `advancedNote` trên thẻ này) vì bài tự viết code `cp-0-1-clean` trực tiếp kiểm tra `.isascii()` với `"²"`.

## 2. Danh sách bài quá dài (> 7 thẻ — chưa đổi `lessonId`)
- **Stage 0:** `0.1` (`12` thẻ), `0.1b` (`10` thẻ), `0.3` (`10` thẻ), `0.4c` (`9` thẻ).
