# Single-Concept Decomposition & Multi-Scope Audit

## 1. Quy tắc tách thẻ đơn khái niệm (tránh nhồi ≥ 2 cơ chế khác bản chất)
- **Dấu hiệu thẻ bị gộp cần tách:** tiêu đề chứa ≥ 2 cơ chế độc lập (vd: `encapsulation` + `@classmethod` + `@staticmethod` + `@property`, `try/except` + `with`, `Iterator` + `Generator`, `Dataset/DataLoader` + `eval()/no_grad()`, `Checkpoint` + `Hooks`, `STFT/Log-Mel` + `MFCC/specshow`).
- **Cách tách an toàn không vỡ liên kết cũ:** giữ nguyên ID gốc (`u-X-Y-Z`) cho khái niệm chính để không gãy `prerequisites` của `walkthrough`, `parameterizedGenerators`, `ConceptVisual`; tạo ID mới dạng hậu tố (`u-X-Y-Zb`) hoặc số nối tiếp (`u-X-Y-(Z+1)`).
- **Khung giảng nối tiếp 4 bước cho khái niệm mở rộng (vd `@classmethod` từ instance method):**
  1. **Anchor:** nhắc lại cơ chế cũ đã học (`obj.method()` truyền đối tượng vào `self`).
  2. **Contrast:** đối chiếu cơ chế mới (`Class.method()` truyền chính lớp vào `cls`).
  3. **Use Case + Trace:** nêu ứng dụng phổ biến (vd factory method `Box.empty()` → `cls = Box` → `Box([])` / `Config.from_dict(d)`).
  4. **Syntax/Decorator:** chốt cú pháp (`@classmethod`) và bẫy hay gặp.
- **Độ phủ bài tập sau khi tách:** mỗi thẻ sau tách phải có **≥ 2 câu hỏi tĩnh bám đúng nhánh đó** (vd thẻ `@classmethod` phải có câu kiểm tra viết/trace `factory method` với `@classmethod` + `cls(...)`, không tính câu hỏi của `@property` hay `@staticmethod` vào độ phủ của nó).

## 2. Quy tắc lọc lộ trình đa phạm vi (`all` / `nb1` / `nb2`)
- **Giữ nguyên `lessonId` giữa các phạm vi:** ẩn các bài/chặng có `0` thẻ khớp `{scope, 'shared'}` nhưng không đổi định dạng `lessonId` để `completedLessonIds` vẫn nhất quán khi đổi qua lại giữa `Đầy đủ`, `NB 1 only`, `NB 2 only`.
- **Tập tiên quyết toàn cục (`globalKeptCardIds`):** tính `globalKeptCardIds` xuyên suốt tất cả các chặng cho `scope` đang chọn (không chỉ trong phạm vi 1 chặng) trước khi lọc câu hỏi tham số hóa (`parameterizedGenerators`) để tránh làm rơi câu có prerequisite xuyên chặng.
- **Lọc fallback `otherNb` trên toàn bộ loại câu hỏi:** gom `nativeOrGeneralCardIds` từ `[...bundle.mcqs, ...bundle.fillBlanks, ...bundle.reorders]` của chặng trước khi xét giữ câu `otherNb`. Chỉ giữ câu `otherNb` nếu thẻ `shared` đó sẽ bị `0` câu thực hành khi bỏ hết `otherNb`; không để lọt câu mang ngữ cảnh đặc thù (`cuda`, `wav`, `metadata` trong NB 1 hoặc `PERNP`/`INCOME_CLASS` trong NB 2) khi thẻ đã có câu thuần/chung.
- **Walkthrough thuần notebook:** khi `scope !== 'all'`, chỉ giữ walkthrough có `walkthrough.notebookId === scope`.

## 3. Kiểm định tự động bắt buộc trên TẤT CẢ phạm vi (`all`, `nb1`, `nb2`)
1. **Không hỏi khái niệm chưa dạy (ẩn ngoài mảng `prerequisites`):** quét regex ký hiệu/API của từng thẻ chưa xuất hiện (hoặc bị ẩn bởi `scope`) trên toàn bộ `prompt + codeSnippet + codeTemplate + options + correctLines` (vd: bắt `GridSearchCV` xuất hiện trước `6.4`, `imshow` trước `3.2.4`, `model.eval()` trước `8.3.1`). Viết regex đủ chặt để tránh false-positive (vd `(?<!np)\.stack\(` tránh khớp `np.stack`, `(?<![A-Za-z0-9_\.])map\(` tránh khớp `Series.map`).
2. **Quét cả `parameterizedGenerators` (`var-*`)** khi kiểm tra:
   - `0` mệnh đề giải thích (`vì`, `bởi vì`, `do đó`) trong 4 phương án của câu `trace`.
   - `0` leak từ khóa đáp án trong `prompt`/`hint`/comment của `FillBlank`.
3. **Cân bằng sau mọi lần thêm/tách câu hỏi:** xoay vòng `options` + `correctIndex` (chỉ áp dụng cho MCQ 1 đáp án, bỏ qua câu có `correctIndices`) để phân bổ đều giữa `0, 1, 2, 3`, rồi đối chiếu `old.options[old.correctIndex] === new.options[new.correctIndex]` xác nhận `0` sai lệch.
