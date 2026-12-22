# Kế hoạch Tái cấu trúc Thẻ kiến thức & Lộ trình (`dm_dl_quiz`) — Bản chốt v2

> Tài liệu khảo sát & kế hoạch đã chốt phương án (chưa sửa mã nguồn hay dữ liệu `stage0..8.ts`).  
> Đối chiếu trực tiếp trên toàn bộ **321 thẻ hiện tại**, toàn bộ câu hỏi tĩnh, `parameterizedGenerators.ts`, `walkthroughMapper.ts`, `roadmap.ts`, `storage.ts`, `realWorldLinkHelper.ts`, `ConceptVisual.tsx`, `LessonPlayer.tsx`, `FlashcardView.tsx` và `scripts/audit_learner_first.mjs`.

---

## 1. Quy trình Thực thi Trọn từng Stage (Không làm rải rác giữa các Stage)

### Bước 0 (Hạ tầng dùng chung — làm 1 lần trước Stage 0, kiểm tra `npm run build` pass)
1. **Kiểu dữ liệu `FlashcardItem` (`src/data/curriculum/types.ts`):**
   - Thêm `tier?: 'core' | 'later'` (bắt buộc đủ `'core' | 'later'` sau khi hoàn tất Stage 8; script audit sẽ kiểm tra bắt buộc với các stage đã xử lý).
   - Thêm `realWorldRefs?: Array<{ nbId: 'income_prediction' | 'urbansound8k_cnn'; cells: number[] }>` để lưu liên kết cell sạch tách khỏi phần văn bản hiển thị.
2. **Hiển thị nhãn `tier` & bộ lọc Đường học Cốt lõi (`LessonPlayer.tsx`, `FlashcardView.tsx`, `RoadmapView.tsx`):**
   - Hiển thị nhãn `Cốt lõi` / `Học sau` trên thẻ.
   - Bổ sung chế độ/bộ lọc **Cốt lõi** (ẩn thẻ `later` và ẩn các câu hỏi đòi hỏi thẻ `later`), bảo đảm đường học Cốt lõi đi trọn 100%.
3. **Sửa `parseRealWorldLink` (`src/lib/realWorldLinkHelper.ts`):**
   - Hỗ trợ đọc từ `card.realWorldRefs` (và giữ fallback regex cũ cho các stage chưa tới lượt viết lại) sao cho khi xóa bỏ toàn bộ `` `us` C16 `` / `` `income` C8 `` khỏi `realWorldLink`, các nút `"Xem ... · Cell #..."` trong `LessonPlayer.tsx` vẫn hoạt động đầy đủ.
4. **Cơ chế Migration tiến độ & Nhãn `"Mới"` (`src/lib/storage.ts`, `src/App.tsx`, `src/lib/roadmap.ts`, `src/components/RoadmapView.tsx`, `src/components/LessonPlayer.tsx`):** (Chi tiết tại Mục 3).
5. **Viết script kiểm tra bổ sung (`scripts/verify_curriculum_integrity.mjs`):**
   - Kiểm tra: (a) trùng `id` thẻ/câu hỏi, (b) tham chiếu gãy (`prerequisites`, `assesses`, `walkthroughMapper`, `parameterizedGenerators`, `ConceptVisual`, `realWorldRefs`), (c) câu hỏi mở khóa trước thẻ cần thiết trên mọi scope và riêng chế độ `core`, (d) không có thẻ/câu hỏi `core` nào phụ thuộc thẻ `later`, (e) đối chiếu `exampleOutput` bằng Python chạy thật (ghi rõ nếu thiếu thư viện/GPU/file).

### Vòng lặp Chuẩn cho Từng Stage (Stage 0 → Stage 1 → ... → Stage 8)
Với mỗi Stage, làm **trọn gói trong cùng 1 lượt** theo đúng 6 bước trước khi commit và chờ duyệt sang Stage tiếp:
1. **Tách thẻ `core`** (chỉ tách thẻ `core` có từ 2 ý cần luyện riêng; thẻ `later` giữ nguyên không tách; không tách mẩu quá nhỏ).
2. **Sắp xếp thứ tự** mảng `cards` theo đúng danh sách chốt tại Mục 4 và đánh lại `unitCode` theo thứ tự mới (giữ nguyên `id` cũ và `lessonGroup` gốc trừ các thẻ được chỉ định dời bài ở Mục 4).
3. **Gán `tier: 'core' | 'later'`** cho 100% thẻ trong stage.
4. **Viết lại nội dung thẻ**: 1 ý chính/thẻ; mở đầu bằng vấn đề/ví dụ quen thuộc rồi mới tới thuật ngữ; `meaning` tối đa 3 ý ngắn (mỗi ý 1 câu ngắn); ví dụ cố gắng `< 10` dòng và chạy thật để lấy `exampleOutput`; 1 bẫy quan trọng nhất ở `beginnerGotcha`; chi tiết phụ chuyển sang `advancedNote` (không xóa kiến thức); chuyển mã notebook ở `realWorldLink` sang `realWorldRefs` và viết lại lời tự nhiên.
5. **Sửa & viết lại bộ câu hỏi của Stage** dựa trên bộ thẻ hiện tại (mỗi thẻ tách mới có ít nhất 1 câu hỏi `assesses`; sửa toàn bộ lỗi đã xác minh ở Mục 7; kiểm tra `prerequisites` & `assesses` không mở khóa sớm và đường `core` đi trọn).
6. **Kiểm tra & Commit riêng Stage:** chạy `npm run build`, `node scripts/audit_learner_first.mjs`, `node scripts/verify_curriculum_integrity.mjs`, chạy Python verify `exampleOutput`, cập nhật `docs/curriculum_coverage_matrix.md` cho stage đó, báo cáo số thẻ sửa/tách/chuyển, lỗi còn lại, phần chưa làm, rồi `commit` riêng stage và dừng chờ duyệt.

---

## 2. Rà soát Tham chiếu `id`, `unitCode`, `lessonGroup`

- **Khóa không được đổi:** `FlashcardItem.id`, Question `id`, và danh sách `bundle.lessons[*].groupCode` (vì `roadmap.ts:298` tạo `lessonId = ${bundle.id}_${def.groupCode.replace('.', '_')}`, là khóa của `completedLessonIds`, `stepIndexByLesson`, `roundByLesson` trong `storage.ts:47-50`).
- **Đánh lại `unitCode`:** `unitCode` chỉ hiển thị ở `FlashcardView.tsx:239`, `LessonPlayer.tsx:821-823` và `audit_learner_first.mjs:370`. Đánh lại `unitCode` tuần tự theo thứ tự thẻ mới trong từng bài không phá bất kỳ tham chiếu nào.
- **Các file tham chiếu ngoài `stages/*.ts` phải đồng bộ khi tách/dời/gán tier:**
  - `src/data/curriculum/stages/walkthroughMapper.ts`
  - `src/data/curriculum/parameterizedGenerators.ts`
  - `src/components/ConceptVisual.tsx`
  - `scripts/audit_learner_first.mjs` (`CONCEPT_DETECTORS`, dòng `646` check shortcut, dòng `818` check Extension)
  - `docs/curriculum_coverage_matrix.md`

---

## 3. Phương án Migration Tiến độ & Nhãn `"Mới"`

Dựa trên cơ chế lưu trữ thực tế trong `src/lib/storage.ts` (`PersistedAppState`), `src/App.tsx` và `src/components/LessonPlayer.tsx`:

1. **Giữ nguyên 100% `flashcardMastery` của người học cũ:**
   - Do toàn bộ thẻ gốc giữ nguyên `id` (phần tách mới nhận `id` mới), `flashcardMastery[cardId]` trong IndexedDB được giữ nguyên vẹn khi nâng cấp phiên bản.
2. **Đánh dấu `"Mới"` cho thẻ mới hoặc thẻ chuyển từ bài khác vào bài đã hoàn thành:**
   - Quan sát thực tế tại `LessonPlayer.tsx:464-472`: mỗi thẻ người học đã đi qua trong bài học đều có `flashcardMastery[card.id]` khác `'unseen'` (`'viewed'`, `'understood'`, `'needs_review'`, `'mastered'`).
   - Do đó, khi `completedLessonIds.includes(lesson.id)` **và** có thẻ trong `lesson.steps` mang trạng thái `normalizeMasteryStatus(flashcardMastery[card.id]) === 'unseen'` (trường hợp thẻ mới tách có `id` mới, hoặc thẻ chuyển từ bài chưa học sang bài đã học xong):
     - Trên `RoadmapView.tsx`: giữ nguyên trạng thái đã hoàn thành trong `completedLessonIds` (không xóa thành tích cũ), đồng thời hiển thị badge phụ `"X thẻ mới"` trên card bài học.
     - Trên `LessonPlayer.tsx` (và `FlashcardView.tsx` khi xem thẻ đó): hiển thị thêm badge `"Mới"` bên cạnh pill trạng thái cho đến khi người học bấm `"Đã xem"` / `"Đã hiểu, tiếp tục"` / đánh dấu trạng thái (lúc đó `flashcardMastery[card.id]` rời `'unseen'`, nhãn `"Mới"` tự động biến mất).
3. **Migration `stepIndexByLesson`:**
   - Thêm trường tùy chọn `stepKeyByLesson?: Record<string, string>` (lưu `currentStep.key`, ví dụ `"fc:u-0-1-1"` hoặc `"mcq:q-0-1-1-assign"`) và `curriculumVersion?: number` vào `PathProgressState` (`src/lib/storage.ts:45-51`).
   - Khi người học lưu vị trí bước trong `LessonPlayer.tsx`, `App.tsx` lưu song song `stepIndexByLesson[lessonId] = stepIndex` và `stepKeyByLesson[lessonId] = stepKey`.
   - Khi ứng dụng khởi tạo xong `stages` trong `App.tsx` mà phát hiện `state.path.curriculumVersion < CURRENT_CURRICULUM_VERSION`:
     - Với mọi `lesson` có `stepIndexByLesson[lesson.id] > 0`:
       - Nếu `completedLessonIds.includes(lesson.id)`: đặt lại `stepIndexByLesson[lesson.id] = 0` và xóa `stepKeyByLesson[lesson.id]` (khớp hành vi `App.tsx:643-646`).
       - Nếu bài chưa hoàn thành: ưu tiên tìm `idx = lesson.steps.findIndex((s) => s.key === stepKeyByLesson?.[lesson.id])`. Nếu tìm thấy (`idx >= 0`), cập nhật `stepIndexByLesson[lesson.id] = idx`. Nếu là dữ liệu v1 cũ chưa có `stepKeyByLesson`, tìm bước `flashcard` đầu tiên trong `lesson.steps` có `flashcardMastery[card.id]` là `'unseen'`; nếu mọi thẻ đều đã xem hoặc chưa xem thẻ nào, kẹp an toàn về `Math.min(oldIdx, lesson.steps.length - 1)`.
     - Cập nhật `curriculumVersion = CURRENT_CURRICULUM_VERSION` (migration chỉ chạy 1 lần mỗi khi tăng version).
4. **Migration `roundByLesson` & `completedLessonIds`:**
   - Do toàn bộ `groupCode` hiện có của 9 chặng (`0.1`..`8.3`) được giữ nguyên, `lessonId` không đổi nên `completedLessonIds` và `roundByLesson[lessonId]` tiếp tục khớp 1-1 mà không bị mất.
   - Bổ sung bảng `LEGACY_LESSON_ID_MAP: Record<string, string[]>` trong `migratePathProgress` như lớp bảo vệ chuẩn: khi gặp `lessonId` cũ không còn tồn tại thì ánh xạ sang danh sách `lessonId` mới tương ứng cho cả `completedLessonIds` và `roundByLesson`.

---

## 4. Quy tắc Tách thẻ & Danh sách Thứ tự Cuối cùng theo `id` (Stage 0 → Stage 8)

> Quy ước ký hiệu: `[MỚI]` là thẻ được tách ra từ thẻ gốc (hoặc bổ sung chỗ thiếu nền tảng); `(dời bài)` là thẻ giữ `id` cũ nhưng chuyển `lessonGroup` để hết dùng trước khi dạy. Toàn bộ thẻ `later` giữ nguyên không tách.

### Stage 0 — Python Nền tảng & Cơ chế Bộ nhớ

**Thẻ `core` được tách (11 thẻ gốc → +11 thẻ mới, cộng 0 thẻ nhỏ như `pass` hay `#`):**
1. `u-0-1-2b` (`abs`, `min`, `max`) → thêm `u-0-1-2g` (`round()` & quy tắc làm tròn `.5` chẵn)
2. `u-0-1-4` (chỉ mục chuỗi `s[i]`) → thêm `u-0-1-4f` (cắt lát `s[start:stop]` & `s[::-1]`)
3. `u-0-1-4c` (phương thức chuỗi, tính bất biến & `.strip()`) → thêm `u-0-1-4g` (`.isdigit()` & `.isascii()`)
4. `u-0-1-4d` (ký tự thoát `\n` & chuỗi thô `r"..."`) → thêm `u-0-1-4h` (`+`, `*`, kiểm tra chuỗi con `in`)
5. `u-0-1-4e` (`.lower()`, `.upper()`, `.replace()`) → thêm `u-0-1-4i` (`.startswith()`, `.find()`, `.count()`)
6. `u-0-2-2` (vòng lặp `for x in seq:` & `+=`) → thêm `u-0-2-2e` (`range(start, stop, step)`)
7. `u-0-3-1f` (xóa phần tử `.pop()`, `.remove()`, `del`) → thêm `u-0-3-1i` (chèn `.insert()` & kiểm tra `in`)
8. `u-0-3-1c` (`sum()`) → thêm `u-0-3-1j` (`any()` & `all()`)
9. `u-0-3-2` (`enumerate()`) → thêm `u-0-3-2b` (`zip()` & bẫy duyệt 1 lượt)
10. `u-0-3-4` (`dict` cơ bản `{k: v}`, `d[k]`, `in`) → thêm `u-0-3-4e` (`dict` lồng nhau & `.keys()`, `.items()`)
11. `u-0-4-1a` (Parameter, đối số & giá trị mặc định) → thêm `u-0-4-1c` (Positional vs Keyword & quy tắc thứ tự)
12. `u-0-4-5` (`Path` & toán tử `/`) → thêm `u-0-4-5e` (`.mkdir(parents=True, exist_ok=True)`)
13. `u-0-4-6` (`open()`, modes `r/w/a`, `write()`, `close()`) → thêm `u-0-4-6e` (`read()`, con trỏ EOF & `encoding`)

*(Lưu ý sửa nội dung đặc biệt ở Stage 0: `u-0-1-0` giữ gọn `#` + `print()` và dời `pip`/Colab sang `u-0-1-2e` & `0.4c`; `u-0-1-1d` / `0.1.1c` thống nhất dùng `is_ready`; `u-0-1-3b` `== vs is` đổi `1000`/`1000.0` sang 2 `list` cùng giá trị `[1, 2]`; `u-0-1-2e` dạy cả `import math` và `from math import sqrt`; `u-0-4-3b` Traceback đặt ngay sau `u-0-1-1` dùng ví dụ `NameError`.)*

**Thứ tự cuối cùng Stage 0 (79 thẻ = 57 `core` + 22 `later`):**
- **Bài `0.1`:**
  1. `u-0-1-0` (`0.1.0`, `core`) — Chú thích `#` & `print()`
  2. `u-0-1-1` (`0.1.1`, `core`) — Biến là nhãn tên & phép gán `=`
  3. **`u-0-4-3b`** (`0.1.2`, `core`, dời từ `0.4b`) — Đọc Python Traceback (ví dụ `NameError` ngay sau biến)
  4. `u-0-1-1e` (`0.1.3`, `core`) — Quy tắc đặt tên biến & Hằng số
  5. `u-0-1-1d` (`0.1.4`, `core`) — 5 kiểu dữ liệu cơ bản (`int`, `float`, `str`, `bool`, `None`; thống nhất biến `is_ready`)
  6. `u-0-1-1b` (`0.1.5`, `core`) — Ép kiểu `int()`, `float()`, `str()` (giới thiệu phép `+` số học đơn giản trước khi dùng)
  7. `u-0-1-1f` (`0.1.6`, `core`) — Ép kiểu đúng/sai `bool()`
  8. `u-0-1-1c` (`0.1.7`, `core`) — Nhập dữ liệu `input()`
  9. `u-0-1-2` (`0.1.8`, `core`) — `type()` & `isinstance()`
  10. `u-0-1-2d` (`0.1.9`, `core`) — `len()` trên chuỗi
  11. `u-0-1-2b` (`0.1.10`, `core`) — `abs()`, `min()`, `max()`
  12. `u-0-1-2g` `[MỚI]` (`0.1.11`, `core`) — Làm tròn `round()` & quy tắc `.5` chẵn
  13. `u-0-1-2e` (`0.1.12`, `core`) — Nạp mô-đun (`import math`, `from ... import ...`) & `sqrt/floor/ceil` (đặt hướng dẫn `pip`/chạy file ở `advancedNote`)
- **Bài `0.1b`:**
  14. `u-0-1-3` (`0.1b.1`, `core`) — Toán tử `//`, `%`, `**`
  15. `u-0-1-3e` (`0.1b.2`, `core`) — Phép so sánh `==`, `!=`, `<`, `<=`, `>`, `>=`
  16. **`u-0-1-2c`** (`0.1b.3`, `later`, dời từ `0.1` vào sau `==`) — Sai số số thực & `math.isclose()`
  17. `u-0-1-3b` (`0.1b.4`, `core`) — `==` vs `is` (dùng 2 `list` `[1, 2]` + `x is None`)
  18. `u-0-1-3d` (`0.1b.5`, `later`) — Mốc `float("inf")` trong so sánh
  19. `u-0-1-3c` (`0.1b.6`, `core`) — Logic & Short-circuiting (`and`, `or`, `not`)
  20. `u-0-1-4` (`0.1b.7`, `core`) — Chỉ mục chuỗi `s[i]`
  21. `u-0-1-4f` `[MỚI]` (`0.1b.8`, `core`) — Cắt lát chuỗi `s[start:stop]` & `s[::-1]`
  22. `u-0-1-4c` (`0.1b.9`, `core`) — Phương thức chấm `.`, tính bất biến & `.strip()`
  23. `u-0-1-4g` `[MỚI]` (`0.1b.10`, `core`) — Kiểm tra nội dung `.isdigit()` & `.isascii()`
  24. `u-0-1-4d` (`0.1b.11`, `core`) — Ký tự thoát `\n` & chuỗi thô `r"..."`
  25. `u-0-1-4h` `[MỚI]` (`0.1b.12`, `core`) — Ghép `+`, lặp `*` & tìm con `in`
  26. `u-0-1-4e` (`0.1b.13`, `core`) — `.lower()`, `.upper()`, `.replace()`
  27. `u-0-1-4i` `[MỚI]` (`0.1b.14`, `core`) — `.startswith()`, `.find()`, `.count()`
  28. `u-0-1-4b` (`0.1b.15`, `core`) — `f-string` (`:,`, `:.1e`, `:.2f`, `:<N`)
- **Bài `0.2`:**
  29. `u-0-2-1` (`0.2.1`, `core`) — `if / elif / else` & thụt lề
  30. `u-0-2-1b` (`0.2.2`, `later`) — Biểu thức điều kiện 1 dòng (Ternary)
  31. `u-0-2-2` (`0.2.3`, `core`) — Vòng lặp `for` & `+=`
  32. `u-0-2-2e` `[MỚI]` (`0.2.4`, `core`) — Hàm tạo dãy `range()`
  33. `u-0-2-2b` (`0.2.5`, `core`) — Vòng lặp `while`
  34. `u-0-2-2c` (`0.2.6`, `core`) — `break`, `continue` & `pass`
  35. `u-0-2-2d` (`0.2.7`, `later`) — Nhánh `else` của vòng lặp (`for...else`)
- **Bài `0.3`:**
  36. `u-0-3-1` (`0.3.1`, `core`) — `list`: Tạo, chỉ mục, sửa & slicing
  37. `u-0-3-1e` (`0.3.2`, `core`) — `.append()` vs `.extend()`
  38. `u-0-3-1f` (`0.3.3`, `core`) — `.pop()`, `.remove()`, `del`
  39. `u-0-3-1i` `[MỚI]` (`0.3.4`, `core`) — `.insert()` & `x in xs`
  40. `u-0-3-1g` (`0.3.5`, `later`) — List 2D `grid[r][c]`
  41. `u-0-3-1b` (`0.3.6`, `core`) — `.sort()` vs `sorted()`
  42. `u-0-3-1c` (`0.3.7`, `core`) — `sum()`
  43. `u-0-3-1j` `[MỚI]` (`0.3.8`, `core`) — `any()` & `all()`
  44. `u-0-3-1d` (`0.3.9`, `core`) — `.split()` & `.join()`
  45. `u-0-3-3` (`0.3.10`, `core`) — `tuple` & dấu phẩy `(x,)`
  46. `u-0-3-3b` (`0.3.11`, `core`) — Unpacking & biến `_`
  47. `u-0-3-2` (`0.3.12`, `core`) — `enumerate()`
  48. `u-0-3-2b` `[MỚI]` (`0.3.13`, `core`) — `zip()` & bẫy duyệt 1 lượt
- **Bài `0.3b`:**
  49. `u-0-3-4` (`0.3b.1`, `core`) — `dict` cơ bản (`{k: v}`, `d[k]`, `in`)
  50. `u-0-3-4e` `[MỚI]` (`0.3b.2`, `core`) — `dict` lồng nhau & `.keys()`, `.items()`
  51. `u-0-3-4b` (`0.3b.3`, `core`) — `.get()` vs `.setdefault()`
  52. `u-0-3-4d` (`0.3b.4`, `later`) — `dict()`, `.update()`, `.pop()`, `.values()`, `del`
  53. `u-0-3-5` (`0.3b.5`, `core`) — `set` (trước `u-0-3-4c`)
  54. `u-0-3-6` (`0.3b.6`, `later`) — Mutable vs Immutable & tham chiếu (trước `u-0-3-4c`)
  55. `u-0-3-4c` (`0.3b.7`, `later`) — Tính chất Hashable
  56. `u-0-3-6b` (`0.3b.8`, `later`) — Shallow `.copy()` vs `copy.deepcopy()`
- **Bài `0.4`:**
  57. `u-0-4-1` (`0.4.1`, `core`) — `def` & `return` vs `print()`
  58. `u-0-4-1a` (`0.4.2`, `core`) — Tham số, đối số & giá trị mặc định
  59. `u-0-4-1c` `[MỚI]` (`0.4.3`, `core`) — Positional vs Keyword arguments & quy tắc thứ tự
  60. `u-0-4-1b` (`0.4.4`, `later`) — Bẫy tham số mặc định mutable `buf=[]` vs `buf=None`
  61. `u-0-4-2` (`0.4.5`, `later`) — Phạm vi Local vs Global & `global`
  62. `u-0-4-2c` (`0.4.6`, `later`) — Bẫy `UnboundLocalError`
  63. `u-0-4-3` (`0.4.7`, `later`) — Đệ quy nhập môn
- **Bài `0.4b`:**
  64. `u-0-4-2b` (`0.4b.1`, `later`) — `assert`
  65. `u-0-4-4` (`0.4b.2`, `core`) — Ngoại lệ & `try / except`
  66. `u-0-4-4c` (`0.4b.3`, `later`) — `raise ValueError(...)` & `as err`
  67. `u-0-4-4d` (`0.4b.4`, `later`) — Nhánh `else` & `finally`
  68. `u-0-4-4e` (`0.4b.5`, `later`) — `BaseException vs Exception`, bắt nhiều lỗi & ném lại `raise`
- **Bài `0.4c`:**
  69. `u-0-4-5c` (`0.4c.1`, `core`) — File, Folder & Path
  70. `u-0-4-5` (`0.4c.2`, `core`) — `Path` & toán tử `/`
  71. `u-0-4-5e` `[MỚI]` (`0.4c.3`, `core`) — `.mkdir(parents=True, exist_ok=True)`
  72. `u-0-4-6` (`0.4c.4`, `core`) — `open()`, modes `r/w/a`, `write()`, `close()`
  73. `u-0-4-6e` `[MỚI]` (`0.4c.5`, `core`) — `read()`, con trỏ EOF & `encoding`
  74. `u-0-4-4b` (`0.4c.6`, `core`) — Context Manager `with open(...) as f:`
  75. `u-0-4-6d` (`0.4c.7`, `later`) — `for line in f`, `.readlines()` & `Path.read_text/glob`
  76. `u-0-4-5b` (`0.4c.8`, `later`) — `os.path`
  77. `u-0-4-5d` (`0.4c.9`, `later`) — `os.environ.get`
  78. `u-0-4-6b` (`0.4c.10`, `later`) — `csv.reader`
  79. `u-0-4-6c` (`0.4c.11`, `later`) — `json` (`dump/load` vs `dumps/loads`)

### Stage 1 — Python Intermediate, OOP & Concurrency

**Thẻ `core` được tách / thêm mới (8 thẻ tách + 1 thẻ nền `u-1-3-3a`):**
1. `u-1-2-4` (Decorator `@`) → `u-1-2-4b` (`@functools.wraps`)
2. `u-1-4-1b` (`obj.attr` vs `obj.method()`) → `u-1-4-1c` (Method Chaining `return self`)
3. `u-1-4-2` (Kế thừa & `super().__init__()`) → `u-1-4-2a` (Overriding & `super().method()`)
4. `u-1-3-1` (Module & các dạng `import`) → `u-1-3-1a` (`if __name__ == "__main__":`)
5. `u-1-3-1b` (`collections.Counter`) → `u-1-3-1n` (`collections.defaultdict`)
6. `u-1-3-1d` (`re` cơ bản & `re.search`) → `u-1-3-1d2` (`re.findall` & `re.sub`)
7. `u-1-3-2` (`itertools.chain`, `islice`) → `u-1-3-2b` (`itertools.product`)
8. `u-1-3-3a` `[MỚI]` — Type Hints cơ bản (`x: int`, `-> str`, `list[int]`, `T | None`) đặt trước `@dataclass`
9. `u-1-3-6` (`unittest`/`pytest` cơ bản) → `u-1-3-6c` (So sánh số thực `assertAlmostEqual` & `pytest.approx`)

**Thứ tự cuối cùng Stage 1 (63 thẻ = 46 `core` + 17 `later`):**
- **Bài `1.1`:** `u-1-1-1` (`1.1.1`, `core`) → `u-1-1-1b` (`1.1.2`, `core`) → `u-1-1-2` (`1.1.3`, `core`) → `u-1-1-3` (`1.1.4`, `core`) → `u-1-1-3b` (`1.1.5`, `core`)
- **Bài `1.2`:** `u-1-2-1` (`1.2.1`, `core`) → `u-1-2-1b` (`1.2.2`, `core`) → `u-1-2-1c` (`1.2.3`, `core`) → `u-1-2-2` (`1.2.4`, `core`) → `u-1-2-1d` (`1.2.5`, `later`)
- **Bài `1.2b`:** `u-1-2-3` (`1.2b.1`, `core`) → `u-1-2-3b` (`1.2b.2`, `core`) → `u-1-2-3c` (`1.2b.3`, `later`) → `u-1-2-4` (`1.2b.4`, `core`) → `u-1-2-4b` `[MỚI]` (`1.2b.5`, `core`) → `u-1-2-5` (`1.2b.6`, `later`) → `u-1-2-5b` (`1.2b.7`, `later`) → `u-1-2-6` (`1.2b.8`, `core`)
- **Bài `1.3`:** `u-1-4-1` (`1.3.1`, `core`) → `u-1-4-1b` (`1.3.2`, `core`) → `u-1-4-1c` `[MỚI]` (`1.3.3`, `core`) → `u-1-4-2` (`1.3.4`, `core`) → `u-1-4-2a` `[MỚI]` (`1.3.5`, `core`) → `u-1-4-4b` (`1.3.6`, `core`) → `u-1-4-4` (`1.3.7`, `core`) → `u-1-4-5` (`1.3.8`, `core`) → `u-1-4-6` (`1.3.9`, `core`) → `u-1-4-2b` (`1.3.10`, `later`) → `u-1-4-2c` (`1.3.11`, `later`)
- **Bài `1.3b`:** `u-1-4-3` (`1.3b.1`, `core`) → `u-1-4-3e` (`1.3b.2`, `later`) → `u-1-4-3f` (`1.3b.3`, `later`) → `u-1-4-3b` (`1.3b.4`, `core`) → `u-1-4-3c` (`1.3b.5`, `core`) → `u-1-4-3d` (`1.3b.6`, `later`)
- **Bài `1.4`:** `u-1-3-1` (`1.4.1`, `core`) → `u-1-3-1a` `[MỚI]` (`1.4.2`, `core`) → `u-1-3-1g` (`1.4.3`, `later`) → `u-1-3-1b` (`1.4.4`, `core`) → `u-1-3-1n` `[MỚI]` (`1.4.5`, `core`) → `u-1-3-1h` (`1.4.6`, `later`) → `u-1-3-1j` (`1.4.7`, `later`) → `u-1-3-1c` (`1.4.8`, `core`) → `u-1-3-1e` (`1.4.9`, `core`) → `u-1-3-1f` (`1.4.10`, `core`) → `u-1-3-1d` (`1.4.11`, `core`) → `u-1-3-1d2` `[MỚI]` (`1.4.12`, `core`) → `u-1-3-2` (`1.4.13`, `core`) → `u-1-3-2b` `[MỚI]` (`1.4.14`, `core`) → `u-1-3-1i` (`1.4.15`, `later`)
- **Bài `1.4b`:** `u-1-3-3` (`1.4b.1`, `core`) → `u-1-3-3a` `[MỚI]` (`1.4b.2`, `core`) → `u-1-3-3b` (`1.4b.3`, `later`) → `u-1-3-4` (`1.4b.4`, `core`) → `u-1-3-5` (`1.4b.5`, `core`) → `u-1-3-6` (`1.4b.6`, `core`) → `u-1-3-6c` `[MỚI]` (`1.4b.7`, `core`) → `u-1-3-6b` (`1.4b.8`, `later`) → `u-1-3-7` (`1.4b.9`, `core`) → `u-1-3-7b` (`1.4b.10`, `core`)
- **Bài `1.5`:** `u-1-5-1` (`1.5.1`, `later`) → `u-1-5-1b` (`1.5.2`, `later`) → `u-1-5-2` (`1.5.3`, `later`)

### Stage 2 — NumPy & Toán nền Không gian Đa chiều

**Thẻ `core` được tách (11 thẻ):**
1. `u-2-1-1` (`np.array` vs `list`) → `u-2-1-1a` (`.ndim`, `.shape`, `.size`, `.dtype`)
2. `u-2-1-3` (`np.random.default_rng`) → `u-2-1-3b` (`np.random.seed` & `randint`)
3. `u-2-1-4b` (`.astype()`) → `u-2-1-4d` (`.nbytes` & `float16`)
4. `u-2-2-1` (`.reshape(-1)`) → `u-2-2-1e` (`.T` & `np.transpose`)
5. `u-2-2-1b` (`expand_dims`, `np.newaxis`/`None`) → `u-2-2-1f` (`np.squeeze`)
6. `u-2-2-2` (`concatenate`, `vstack`, `hstack`) → `u-2-2-2d` (`np.stack`)
7. `u-2-2-3` (Truy cập & cắt lát 2D) → `u-2-2-3d` (Cơ chế View vs `.copy()`)
8. `u-2-2-3c` (Fancy Indexing `arr[[0, 2]]`) → `u-2-2-3e` (Lọc mảng bằng Boolean Mask `arr[mask]`)
9. `u-2-3-1` (Toán tử từng phần tử `+ - * / //`) → `u-2-3-1c` (Ufuncs `abs/sqrt/exp/log`)
10. `u-2-4-4` (`nan`/`inf` & `isnan`/`isinf`) → `u-2-4-4d` (`nanmean` & `nan_to_num`)
11. `u-2-4-4c` (`np.median`, `np.quantile`) → `u-2-4-4e` (`np.log1p`)

**Thứ tự cuối cùng Stage 2 (52 thẻ = 40 `core` + 12 `later`):**
- **Bài `2.1`:** `u-2-1-1` (`2.1.1`, `core`) → `u-2-1-1a` `[MỚI]` (`2.1.2`, `core`) → `u-2-1-1b` (`2.1.3`, `core`) → `u-2-1-2` (`2.1.4`, `core`) → `u-2-1-2b` (`2.1.5`, `core`) → `u-2-1-2c` (`2.1.6`, `later`)
- **Bài `2.1b`:** `u-2-1-3` (`2.1b.1`, `core`) → `u-2-1-3b` `[MỚI]` (`2.1b.2`, `core`) → `u-2-1-4` (`2.1b.3`, `core`) → `u-2-1-4b` (`2.1b.4`, `core`) → `u-2-1-4d` `[MỚI]` (`2.1b.5`, `core`) → `u-2-1-4c` (`2.1b.6`, `core`)
- **Bài `2.2`:** **`u-2-2-3`** (`2.2.1`, `core`, dời từ `2.2b`) → **`u-2-2-3d`** `[MỚI]` (`2.2.2`, `core`) → `u-2-2-1` (`2.2.3`, `core`) → `u-2-2-1e` `[MỚI]` (`2.2.4`, `core`) → `u-2-2-1c` (`2.2.5`, `later`) → `u-2-2-1b` (`2.2.6`, `core`) → `u-2-2-1f` `[MỚI]` (`2.2.7`, `core`) → `u-2-2-1d` (`2.2.8`, `core`) → `u-2-2-2` (`2.2.9`, `core`) → `u-2-2-2d` `[MỚI]` (`2.2.10`, `core`) → `u-2-2-2b` (`2.2.11`, `later`) → `u-2-2-2c` (`2.2.12`, `later`)
- **Bài `2.2b`:** `u-2-2-3b` (`2.2b.1`, `later`) → `u-2-2-3c` (`2.2b.2`, `core`)
- **Bài `2.3`:** `u-2-3-1` (`2.3.1`, `core`) → `u-2-3-1c` `[MỚI]` (`2.3.2`, `core`) → `u-2-3-2` (`2.3.3`, `core`) → **`u-2-4-0`** (`2.3.4`, `core`, dời lên từ `2.4`) → **`u-2-4-1`** (`2.3.5`, `core`, dời lên từ `2.4`) → `u-2-3-3` (`2.3.6`, `core`) → **`u-2-2-3e`** `[MỚI]` (`2.3.7`, `core`) → `u-2-3-3b` (`2.3.8`, `core`)
- **Bài `2.3b`:** `u-2-3-1b` (`2.3b.1`, `core`) → `u-2-3-4` (`2.3b.2`, `later`) → `u-2-3-4b` (`2.3b.3`, `later`) → `u-2-3-4c` (`2.3b.4`, `later`) → `u-2-3-5` (`2.3b.5`, `later`)
- **Bài `2.4`:** `u-2-4-2` (`2.4.1`, `core`) → `u-2-4-2c` (`2.4.2`, `later`) → `u-2-4-2b` (`2.4.3`, `core`) → `u-2-4-2d` (`2.4.4`, `core`) → `u-2-4-3a` (`2.4.5`, `core`) → `u-2-4-3` (`2.4.6`, `core`)
- **Bài `2.4b`:** `u-2-4-4` (`2.4b.1`, `core`) → `u-2-4-4d` `[MỚI]` (`2.4b.2`, `core`) → `u-2-4-4b` (`2.4b.3`, `core`) → `u-2-4-4c` (`2.4b.4`, `core`) → `u-2-4-4e` `[MỚI]` (`2.4b.5`, `core`) → **`u-2-1-5`** (`2.4b.6`, `later`, `meshgrid` dời từ `2.1b`) → `u-2-4-5` (`2.4b.7`, `later`)

### Stage 3 — Trực quan hóa với Matplotlib

**Thẻ `core` được tách (5 thẻ):**
1. `u-3-1-1c` (`plt.plot(x, y)` một đường) → `u-3-1-1f` (nhiều đường, `linestyle`, `marker`, `color`)
2. `u-3-1-1` (state-machine & `plt.figure`) → `u-3-1-1e` (`plt.rcParams`)
3. `u-3-1-3` (`title`, `xlabel`, `ylabel`) → `u-3-1-3e` (`label` & `plt.legend`)
4. `u-3-1-3b` (`plt.bar_label`) → `u-3-1-3g` (`plt.gca()`, `plt.gcf()` & `.invert_yaxis()`)
5. `u-3-2-4b` (2D `ax.imshow` + `colorbar` + `vmin/vmax`) → `u-3-2-4f` (ảnh màu RGB `(H, W, 3)`)

**Thứ tự cuối cùng Stage 3 (30 thẻ = 22 `core` + 8 `later`):**
- **Bài `3.1`:** `u-3-1-1c` (`3.1.1`, `core`) → `u-3-1-1f` `[MỚI]` (`3.1.2`, `core`) → `u-3-1-1b` (`3.1.3`, `core`) → `u-3-1-1d` (`3.1.4`, `core`) → `u-3-1-2` (`3.1.5`, `core`) → `u-3-1-2b` (`3.1.6`, `core`) → `u-3-1-2c` (`3.1.7`, `core`) → `u-3-1-3` (`3.1.8`, `core`) → `u-3-1-3e` `[MỚI]` (`3.1.9`, `core`) → `u-3-1-3c` (`3.1.10`, `core`) → **`u-3-1-1`** (`3.1.11`, `core`) → `u-3-1-1e` `[MỚI]` (`3.1.12`, `core`) → `u-3-1-3b` (`3.1.13`, `core`) → `u-3-1-3g` `[MỚI]` (`3.1.14`, `core`) → `u-3-1-3d` (`3.1.15`, `core`)
- **Bài `3.2`:** `u-3-2-1` (`3.2.1`, `core`) → **`u-3-2-2b`** (`3.2.2`, `core`, `ax.set`) → `u-3-2-2` (`3.2.3`, `core`, `subplots` lưới) → **`u-3-2-4d`** (`3.2.4`, `core`, `tight_layout` & `layout="constrained"`) → `u-3-2-4c` (`3.2.5`, `core`) → `u-3-2-4b` (`3.2.6`, `core`) → `u-3-2-4f` `[MỚI]` (`3.2.7`, `core`) → `u-3-2-1b` (`3.2.8`, `later`) → `u-3-2-2c` (`3.2.9`, `later`) → `u-3-2-3` (`3.2.10`, `later`) → `u-3-2-3b` (`3.2.11`, `later`) → `u-3-2-4` (`3.2.12`, `later`)
- **Bài `3.3`:** `u-3-3-1` (`3.3.1`, `later`) → `u-3-3-2` (`3.3.2`, `later`) → `u-3-3-2b` (`3.3.3`, `later`)

### Stage 4 — Pandas & Xử lý Dữ liệu Bảng

**Thẻ `core` được tách (4 thẻ):**
1. `u-4-1-1` (Tạo `Series`/`DataFrame` & `Index`) → `u-4-1-1d` (`Index Alignment`)
2. `u-4-1-2` (`pd.read_csv`) → `u-4-1-2d` (`df.info()` & `df.describe()`)
3. `u-4-2-1` (Lọc `&`, `|`, `~`) → `u-4-2-1b` (`.isin()`, `.isna()/.notna()` & `df.query()`)
4. `u-4-3-4b` (`pd.merge`) → `u-4-3-4f` (`pd.concat`)

**Thứ tự cuối cùng Stage 4 (41 thẻ = 23 `core` + 18 `later`):**
- **Bài `4.1`:** `u-4-1-1` (`4.1.1`, `core`) → `u-4-1-2` (`4.1.2`, `core`) → `u-4-1-1c` (`4.1.3`, `core`) → `u-4-1-2d` `[MỚI]` (`4.1.4`, `core`) → `u-4-1-2c` (`4.1.5`, `core`) → `u-4-1-3` (`4.1.6`, `core`) → **`u-4-2-1`** (`4.1.7`, `core`, dời từ `4.2`) → `u-4-1-3b` (`4.1.8`, `core`) → `u-4-1-1b` (`4.1.9`, `core`) → **`u-4-1-1d`** `[MỚI]` (`4.1.10`, `core`) → `u-4-1-2b` (`4.1.11`, `core`)
- **Bài `4.2`:** `u-4-2-1b` `[MỚI]` (`4.2.1`, `core`) → `u-4-2-2` (`4.2.2`, `core`) → `u-4-2-2d` (`4.2.3`, `core`) → `u-4-2-2b` (`4.2.4`, `core`) → `u-4-2-2c` (`4.2.5`, `core`) → `u-4-2-3` (`4.2.6`, `core`)
- **Bài `4.2b`:** `u-4-2-3b` (`4.2b.1`, `later`) → `u-4-2-4` (`4.2b.2`, `later`) → `u-4-2-5` (`4.2b.3`, `later`) → `u-4-2-5b` (`4.2b.4`, `later`, khởi tạo bằng `DatetimeIndex`, bỏ `.set_index` trước `4.3`) → `u-4-2-6` (`4.2b.5`, `later`, bỏ `.sort_values` trước `4.3`)
- **Bài `4.3`:** `u-4-3-2` (`4.3.1`, `core`) → `u-4-3-2b` (`4.3.2`, `core`) → `u-4-3-2c` (`4.3.3`, `core`) → `u-4-3-2d` (`4.3.4`, `core`) → `u-4-3-1` (`4.3.5`, `later`) → `u-4-3-1b` (`4.3.6`, `later`) → `u-4-3-1c` (`4.3.7`, `later`) → `u-4-3-1d` (`4.3.8`, `later`) → `u-4-3-3` (`4.3.9`, `later`) → `u-4-3-3b` (`4.3.10`, `later`)
- **Bài `4.3b`:** `u-4-3-4b` (`4.3b.1`, `core`) → `u-4-3-4f` `[MỚI]` (`4.3b.2`, `core`) → `u-4-3-4` (`4.3b.3`, `later`) → `u-4-3-4c` (`4.3b.4`, `later`) → `u-4-3-4d` (`4.3b.5`, `later`) → `u-4-3-5` (`4.3b.6`, `later`) → `u-4-3-6` (`4.3b.7`, `later`) → `u-4-3-6b` (`4.3b.8`, `later`) → `u-4-3-7` (`4.3b.9`, `later`)

### Stage 5 — Seaborn & Trực quan hóa Dữ liệu Bảng

**Thẻ `core` được tách (1 thẻ):**
1. `u-5-1-0` (Long-Form vs Wide-Form) → `u-5-1-0b` (Bộ tham số chung Seaborn `data, x/y, hue, ax, legend=False`)

**Thứ tự cuối cùng Stage 5 (11 thẻ = 9 `core` + 2 `later`):**
- **Bài `5.1`:** `u-5-1-0` (`5.1.1`, `core`) → `u-5-1-1` (`5.1.2`, `core`) → `u-5-1-0b` `[MỚI]` (`5.1.3`, `core`) → `u-5-1-1b` (`5.1.4`, `core`) → `u-5-1-2` (`5.1.5`, `core`) → `u-5-1-2c` (`5.1.6`, `core`) → `u-5-1-2b` (`5.1.7`, `core`) → `u-5-1-2d` (`5.1.8`, `core`) → `u-5-1-3` (`5.1.9`, `core`) → `u-5-1-1c` (`5.1.10`, `later`) → `u-5-1-4` (`5.1.11`, `later`)

### Stage 6 — Scikit-learn & Thống kê SciPy

**Thẻ `core` được tách (10 thẻ):**
1. `u-6-1-3b` (`fit_transform`/`transform` & `StandardScaler`) → `u-6-1-3c` (`SimpleImputer`)
2. `u-6-1-4b` (`OrdinalEncoder`) → `u-6-1-4e` (`OneHotEncoder`)
3. `u-6-2-1` (`LinearRegression`) → `u-6-2-1c` (`LogisticRegression`)
4. `u-6-2-3` (`DecisionTree`) → `u-6-2-3e` (`plot_tree`)
5. `u-6-2-3d` (`RandomForest` & `feature_importances_`) → `u-6-2-3f` (`permutation_importance`)
6. `u-6-2-3b` (`Pipeline` / `make_pipeline`) → `u-6-2-3g` (`ColumnTransformer`)
7. `u-6-4-1` (`KFold` & `StratifiedKFold`) → `u-6-4-1d` (`GroupKFold`)
8. `u-6-4-1b` (Under/Overfitting & `learning_curve`) → `u-6-4-1e` (`validation_curve`)
9. `u-6-4-2` (`GridSearchCV` & `step__param`) → `u-6-4-2b` (`RandomizedSearchCV`)
10. `u-6-4-4` (`confusion_matrix` & `ConfusionMatrixDisplay`) → `u-6-4-4f` (`classification_report`)

*(Các thẻ `later` giữ nguyên không tách: `u-6-1-4d`, `u-6-1-4c`, `u-6-1-5`, `u-6-1-5b`, `u-6-1-5c`, `u-6-2-2`, `u-6-2-2b`, `u-6-2-4`, `u-6-2-4b`, `u-6-2-4c`, `u-6-3-*`, `u-6-4-4d`, `u-6-4-4b`, `u-6-4-5*`.)*

**Thứ tự cuối cùng Stage 6 (54 thẻ = 32 `core` + 22 `later`):**
- **Bài `6.1`:** `u-6-1-2` (`6.1.1`, `core`) → `u-6-1-1b` (`6.1.2`, `core`) → `u-6-1-3` (`6.1.3`, `core`) → `u-6-1-1` (`6.1.4`, `core`) → `u-6-1-3b` (`6.1.5`, `core`) → `u-6-1-3c` `[MỚI]` (`6.1.6`, `core`) → `u-6-1-2b` (`6.1.7`, `core`)
- **Bài `6.1b`:** `u-6-1-4` (`6.1b.1`, `core`) → `u-6-1-4b` (`6.1b.2`, `core`) → `u-6-1-4e` `[MỚI]` (`6.1b.3`, `core`) → `u-6-1-4d` (`6.1b.4`, `later`) → `u-6-1-4c` (`6.1b.5`, `later`) → `u-6-1-5` (`6.1b.6`, `later`)
- **Bài `6.2` (Models + Metrics trước Pipeline/Tuning):** `u-6-2-1` (`6.2.1`, `core`) → `u-6-2-1c` `[MỚI]` (`6.2.2`, `core`) → `u-6-2-1b` (`6.2.3`, `core`) → `u-6-2-3` (`6.2.4`, `core`) → `u-6-2-3e` `[MỚI]` (`6.2.5`, `core`) → `u-6-2-3d` (`6.2.6`, `core`) → `u-6-2-3f` `[MỚI]` (`6.2.7`, `core`) → **`u-6-2-3c`** (`6.2.8`, `core`, `SVC`, dời từ `6.2b`) → `u-6-2-2` (`6.2.9`, `later`) → `u-6-2-2b` (`6.2.10`, `later`) → **`u-6-2-4`** (`6.2.11`, `later`, dời từ `6.2b`) → **`u-6-4-3`** (`6.2.12`, `core`, dời từ `6.4`) → **`u-6-4-4e`** (`6.2.13`, `core`, dời từ `6.4`) → **`u-6-4-4`** (`6.2.14`, `core`, dời từ `6.4`) → **`u-6-4-4f`** `[MỚI]` (`6.2.15`, `core`)
- **Bài `6.2b`:** `u-6-2-3b` (`6.2b.1`, `core`) → `u-6-2-3g` `[MỚI]` (`6.2b.2`, `core`) → **`u-6-1-5b`** (`6.2b.3`, `later`, dời từ `6.1b`) → **`u-6-1-5c`** (`6.2b.4`, `later`, dời từ `6.1b`) → `u-6-2-4b` (`6.2b.5`, `later`)
- **Bài `6.3`:** `u-6-3-1` (`6.3.1`, `later`) → `u-6-3-1b` (`6.3.2`, `later`) → `u-6-3-2` (`6.3.3`, `later`) → `u-6-3-2b` (`6.3.4`, `later`) → `u-6-3-3` (`6.3.5`, `later`) → `u-6-3-3b` (`6.3.6`, `later`) → `u-6-3-4` (`6.3.7`, `later`)
- **Bài `6.4`:** `u-6-4-1` (`6.4.1`, `core`) → `u-6-4-1d` `[MỚI]` (`6.4.2`, `core`) → `u-6-4-1c` (`6.4.3`, `core`) → `u-6-4-1b` (`6.4.4`, `core`) → `u-6-4-1e` `[MỚI]` (`6.4.5`, `core`) → `u-6-4-2` (`6.4.6`, `core`) → `u-6-4-2b` `[MỚI]` (`6.4.7`, `core`) → **`u-6-2-4c`** (`6.4.8`, `later`, `StackingClassifier` dời từ `6.2b` vào sau CV)
- **Bài `6.4b`:** `u-6-4-4c` (`6.4b.1`, `core`) → `u-6-4-4d` (`6.4b.2`, `later`) → `u-6-4-4b` (`6.4b.3`, `later`) → `u-6-4-5` (`6.4b.4`, `later`) → `u-6-4-5c` (`6.4b.5`, `later`) → `u-6-4-5b` (`6.4b.6`, `later`)

### Stage 7 — Xử lý Âm thanh (Librosa)

**Thẻ `core` được tách (1 thẻ):**
1. `u-7-1-3` (`time_stretch`) → `u-7-1-3d` (`pitch_shift`)

**Thứ tự cuối cùng Stage 7 (10 thẻ = 10 `core` + 0 `later`):**
- **Bài `7.1`:** `u-7-1-1` (`7.1.1`, `core`) → `u-7-1-1b` (`7.1.2`, `core`) → `u-7-1-2a` (`7.1.3`, `core`) → `u-7-1-2` (`7.1.4`, `core`) → `u-7-1-2c` (`7.1.5`, `core`) → `u-7-1-2e` (`7.1.6`, `core`)
- **Bài `7.1b`:** `u-7-1-2b` (`7.1b.1`, `core`) → `u-7-1-2d` (`7.1b.2`, `core`) → `u-7-1-3` (`7.1b.3`, `core`) → `u-7-1-3d` `[MỚI]` (`7.1b.4`, `core`)

### Stage 8 — Deep Learning (PyTorch)

**Thẻ `core` được tách (9 thẻ):**
1. `u-8-1-2d` (Tạo Tensor & `torch.manual_seed`) → `u-8-1-2e` (Phép toán & Gộp Tensor)
2. `u-8-1-2a` (`.unsqueeze`/`.squeeze`) → `u-8-1-2f` (`torch.flatten(x, 1)`)
3. `u-8-1-3` (Logits vs `torch.softmax`) → `u-8-1-3c` (`nn.CrossEntropyLoss`)
4. `u-8-1-5` (`StepLR` & `CosineAnnealingLR`) → `u-8-1-5c` (`ReduceLROnPlateau`)
5. `u-8-2-2` (`nn.MaxPool2d`) → `u-8-2-2d` (`nn.AdaptiveAvgPool2d`)
6. `u-8-2-2b` (Khối `Classifier` CNN) → `u-8-2-2e` (Đếm tham số `p.numel()` & `requires_grad`)
7. `u-8-2-2c` (Tự viết `nn.Module` & `forward()`) → `u-8-2-2f` (`nn.ModuleList` & `nn.ModuleDict`)
8. `u-8-3-1` (`Dataset`) → `u-8-3-1c` (`DataLoader`)
9. `u-8-3-3c` (Ablation Study) → `u-8-3-3d` (Error Analysis trên Confusion Matrix)

**Thứ tự cuối cùng Stage 8 (44 thẻ = 33 `core` + 11 `later`):**
- **Bài `8.1`:** `u-8-1-1` (`8.1.1`, `core`) → `u-8-1-2` (`8.1.2`, `core`) → `u-8-1-2d` (`8.1.3`, `core`) → `u-8-1-2e` `[MỚI]` (`8.1.4`, `core`) → `u-8-1-2a` (`8.1.5`, `core`) → `u-8-1-2f` `[MỚI]` (`8.1.6`, `core`) → `u-8-1-2c` (`8.1.7`, `core`) → `u-8-1-2b` (`8.1.8`, `core`) → `u-8-1-3` (`8.1.9`, `core`) → `u-8-1-3c` `[MỚI]` (`8.1.10`, `core`) → `u-8-1-3b` (`8.1.11`, `later`)
- **Bài `8.1b`:** `u-8-1-4` (`8.1b.1`, `core`) → `u-8-1-4b` (`8.1b.2`, `core`) → `u-8-1-4c` (`8.1b.3`, `later`) → `u-8-1-5` (`8.1b.4`, `core`) → `u-8-1-5c` `[MỚI]` (`8.1b.5`, `core`) → `u-8-1-5b` (`8.1b.6`, `later`) → `u-8-1-6` (`8.1b.7`, `later`)
- **Bài `8.2`:** **`u-8-3-1b`** (`8.2.1`, `core`, `model.train()` vs `model.eval()` + `torch.no_grad()`, dời từ `8.3` lên trước `BatchNorm2d` & `Dropout`) → `u-8-2-1` (`8.2.2`, `core`) → `u-8-2-1b` (`8.2.3`, `core`) → `u-8-2-2` (`8.2.4`, `core`) → `u-8-2-2d` `[MỚI]` (`8.2.5`, `core`) → `u-8-2-2a` (`8.2.6`, `core`) → `u-8-2-2b` (`8.2.7`, `core`) → `u-8-2-2e` `[MỚI]` (`8.2.8`, `core`)
- **Bài `8.2b`:** `u-8-2-2c` (`8.2b.1`, `core`) → `u-8-2-2f` `[MỚI]` (`8.2b.2`, `core`) → `u-8-2-3` (`8.2b.3`, `later`) → `u-8-2-3b` (`8.2b.4`, `later`) → `u-8-2-4` (`8.2b.5`, `later`) → `u-8-2-4a` (`8.2b.6`, `later`) → `u-8-2-4b` (`8.2b.7`, `later`)
- **Bài `8.3`:** `u-8-3-1` (`8.3.1`, `core`) → `u-8-3-1c` `[MỚI]` (`8.3.2`, `core`) → `u-8-3-1a` (`8.3.3`, `later`) → `u-8-3-2` (`8.3.4`, `core`) → **`u-7-1-3c`** (`8.3.5`, `core`, cache `float16`, đặt trước `u-7-1-3b`) → **`u-7-1-3b`** (`8.3.6`, `core`, SpecAugment) → `u-8-3-2b` (`8.3.7`, `later`) → `u-8-3-3` (`8.3.8`, `core`) → `u-8-3-3b` (`8.3.9`, `core`) → `u-8-3-3c` (`8.3.10`, `core`) → `u-8-3-3d` `[MỚI]` (`8.3.11`, `core`)

---

## 5. Tổng hợp Khái niệm bị dùng trước khi dạy (Cần sửa khi viết lại từng Stage)

- **Stage 0:** `+` ở `u-0-1-1b` (`age + 5`); `*` ở `u-0-1-3` (`1024 * 1024`); `<` ở `u-0-1-2b` (`abs`); `==` ở `u-0-1-2c` (`isclose`); hàng loạt tên lỗi (`SyntaxError`, `NameError`, `TypeError`, `ValueError`, `IndexError`, `KeyError`) trước thẻ Traceback; `s[::-1]` ở `u-0-1-4d` trước khi dạy step 3 tham số; `pass` ở `u-0-2-1b`; `+=` ở `u-0-2-2`; `mutable` ở `u-0-3-1e` & `u-0-3-4c` và `.copy()` ở `u-0-3-1f` trước `0.3.6`; `set` ở `u-0-3-4c` trước `0.3.5`; `đệ quy` ở `u-0-3-6b` trước `0.4.5`; `O(1)` ở `u-0-3-5`; `from ... import ...` ở `u-0-4-5`; `tempfile` & `.splitlines()` ở `u-0-4-6d`.
- **Stage 1:** `from ... import ...` & `import ... as ...` ở `1.2b` trước `u-1-3-1` (sửa bằng cách dạy `from mod import fn` ngay tại `u-0-1-2e` Stage 0); `str.strip` (`u-1-2-2`), `fn.__name__`/`docstring` (`u-1-2-4`), `.cache_info().currsize` (`u-1-2-5b`), `magic methods` (`u-1-4-4b`) trước `1.3`/`1.3b`; thiếu thẻ Type Hints cơ bản trước `u-1-3-3b` & `u-1-3-4`; `callback`, `*, kw`, `print(..., sep/end)`, `1_000_000`, `int(s, base=16)`, `...`, `issubclass()`, `callable()`, `math.isqrt`, `sys.modules`, `__file__`, `sys.executable`, `stderr/stdout/handler`, `subTest` chưa giải thích trước.
- **Stage 2:** `trục 0`, `o[0, 0]`, `e[:] = 5.0`, `mat[0, 0]`, `"View"`, `spec[None, :, :]` dùng trước `2D Slicing & View/Copy`; cộng/chia mảng (`u-2-1-4`, `u-2-1-4b`, `u-2-1-5`) dùng trước `u-2-3-1` & `u-2-3-2`; `a[a > 20]` dùng trước `u-2-3-3`; `@/dot` & `np.linalg.*` & `einsum` đứng trước `sum/mean` & `axis`; `np.maximum`, `out=a`, `np.ix_`, `np.asarray`, `np.expm1`, `.tolist()` chưa có thẻ dạy.
- **Stage 3:** `u-3-1-1` gọi `plt.plot` trước `u-3-1-1c`; `u-3-1-1b` gọi `plt.subplot` chưa có thẻ dạy; `u-3-1-3d` dùng `fig.savefig` & `"blocking backend"` không giải thích; `u-3-1-3b` dùng `gca/gcf` trước OOP; `u-3-2-2` dùng `set_title` trước `u-3-2-2b`; `u-3-2-1b` dùng `tick_params` trước `u-3-2-4c`; `u-3-2-3` nhắc `tight_layout` trước `u-3-2-4d`; `u-3-2-4*` dùng `layout="constrained"` trước `u-3-2-3`/`u-3-2-4d`.
- **Stage 4:** `lọc`/`mask` nhắc ở `u-4-1-1`, `u-4-1-1b`, `u-4-1-3`, `u-4-1-3b` trước `u-4-2-1`; `.fillna/.dropna` ở `u-4-2-2` trước `u-4-2-2b`; `.set_index()` ở `u-4-2-5b` trước `4.3`; `.sort_values()` ở `u-4-2-6` trước `4.3`; `.equals()`, `.rename()`, `.quantile()`, `.round()`, `.to_dict()`, `describe(include="all")` chưa dạy trong Stage 4.
- **Stage 5:** `u-5-1-0` gọi `sns.countplot` trước `u-5-1-1`, dùng `unstack()` thuộc thẻ `later` `u-4-3-3`, dùng `plt.subplots`; `"bootstrap 95%"`, `"ma trận nhầm lẫn"`, `"epoch"`, `"train/val/test"` chưa giải thích trong phạm vi Stage 5.
- **Stage 6:** `u-6-1-1` & `u-6-1-1b` dùng `X/y`, `StandardScaler`, `DecisionTree`, `KMeans`, `best_params_` trước khi dạy; `u-6-1-2b` dùng `Train/Val` & `Accuracy` trước `u-6-1-3` & `u-6-4-4e`; `u-6-1-5c` dùng `DecisionTreeClassifier` & `feature_importances_` trước `6.2`; `u-6-2-3b` dùng `SVC()` trước `u-6-2-3c`, và cùng `u-6-2-4c` dùng `cv` trước `u-6-4-1`; `u-6-4-2` dùng `scoring="accuracy"` trước `u-6-4-4e`; `"Overfit"` dùng trước `u-6-4-1b`; `dtype=object`, `Euclidean distance`, `f_classif`, `csr_matrix`, `disp.figure_` chưa dạy trước.
- **Stage 7:** `u-7-1-2c` nhắc `Z-score` & `specshow` trước `u-7-1-2e`/`u-7-1-2d`, và `amplitude_to_db` chưa dạy; `u-7-1-2a/7-1-2/7-1-2e/7-1-2b` dùng `CNN`, `gradient`, `loss` của Stage 8 và `np.angle`/`complex64`/`rms`/`zcr`/`spectral_centroid`.
- **Stage 8:** `batch`/`epoch` dùng trước `u-8-3-1`; `torch.manual_seed` dùng ở 10 ví dụ khi mới ở `advancedNote` của `u-8-1-2c`; `model.train()`/`eval()` dùng ở `u-8-2-1b`/`2a`/`3b` trước `u-8-3-1b`; `u-7-1-3b` & `u-8-1-6` nhắc `"cache float16"` trước `u-7-1-3c`; `block[0]`, `torch.full`, `tensor.nbytes`, `tensor.fill_`, `np.fill_diagonal`, `np.unravel_index` chưa dạy trước.

---

## 6. Danh sách Câu hỏi bị ảnh hưởng khi Tách thẻ / Đổi thứ tự / Phân `core`–`later`

1. **Câu hỏi cần chuyển `prerequisites`/`assesses` sang thẻ tách mới:**
   - **Stage 0:** `q-0-1-2-a` & `fb-0-1-2` (`u-0-1-2g`), `q-0-1-2-b` (`u-0-1-2b`, `u-0-1-2g`), `q-0-1-4-s` (`u-0-1-4`, `u-0-1-4f`), `fb-0-1-4` (`u-0-1-4g`), `q-0-1-4d-a` (`u-0-1-4d`), `q-0-1-4e-a` & `ro-0-1-4e` (`u-0-1-4e`, `u-0-1-4i`), `q-0-2-2-loop` (`u-0-2-2`, `u-0-2-2e`), `q-0-3-1-c` (`u-0-3-1f`, `u-0-3-1i`), `fb-0-3-1b-sort` (`u-0-3-1j`), `q-0-3-2-b` (`u-0-3-2b`), `q-0-3-4-b` & `fb-0-3-4-items` (`u-0-3-4e`), `q-0-4-1-a` (`u-0-4-1c`), `fb-0-4-1` & `cp-0-4-clamp` (`u-0-4-1a`, `u-0-4-1c`), `q-0-4-5-path-a` & `q-0-4-5-path-b` (`u-0-4-5e`), `fb-0-4-5-path` & `ro-0-4-5` (`u-0-4-5`, `u-0-4-5e`), `q-0-4-5-a` (`u-0-4-6`, `u-0-4-6e`), `fb-0-4-5` (`u-0-4-6e`).
   - **Stage 1:** `q-1-2-4-a`, `fb-1-2-4`, `ro-1-2-4` (`u-1-2-4b`), `q-1-4-1-a` & `cp-1-3-oop` (`u-1-4-1c`), `fb-1-3-1` (`u-1-3-1a`), `q-1-3-1b-b` (`u-1-3-1n`), `fb-1-3-1d` (`u-1-3-1d2`), `q-1-3-2-a` (`u-1-3-2b`), `q-1-3-3b-a` & `fb-1-3-3b` & `q-1-3-4-a` & `fb-1-3-4` (`u-1-3-3a`), `q-1-3-6-a` & `fb-1-3-6` (`u-1-3-6c`).
   - **Stage 2:** `q-2-1-1-a`, `q-2-1-1b-a`, `fb-2-1-1` (`u-2-1-1a`), `q-2-1-3-a` (`u-2-1-3b`), `q-2-2-1-c` (`u-2-2-1e`), `q-2-2-1-a` (`u-2-2-1f`), `q-2-2-2-a` (`u-2-2-2d`), `q-2-2-3-a`, `fb-2-2-3`, `r-2-2-3` (`u-2-2-3d`), `fb-2-4-4` (`u-2-4-4d`), `q-2-4-4c-read` (`u-2-4-4e`).
   - **Stage 3:** `q-3-1-1-a` (`u-3-1-1e`), `fb-3-1-1` (`u-3-1-1f`), `ro-3-1-3` (`u-3-1-3e`), `q-3-1-3b-a` & `fb-3-1-3` (`u-3-1-3g`), `q-3-2-4b-a` (`u-3-2-4f`).
   - **Stage 4:** `q-4-1-1-a` (`u-4-1-1d`), `q-4-1-2-b` (`u-4-1-2d`), `fb-4-2-1` & `q-4-2-3-query` (`u-4-2-1b`), `fb-4-3-4b-concat` (`u-4-3-4f`).
   - **Stage 5:** `q-5-1-1-a`, `q-5-1-2-b`, `fb-5-1-1`, `fb-5-1-2b`, `fb-5-1-2c`, `ro-5-1-1` (`u-5-1-0b`).
   - **Stage 6:** `q-6-1-3b-mf` (`u-6-1-3c`), `q-6-1-4b-a` & `fb-6-2-3b-ct` (`u-6-1-4e`, `u-6-2-3g`), `q-6-2-1-c` (`u-6-2-1c`), `fb-6-2-3b` (`u-6-2-3e`), `q-6-2-3d-perm` (`u-6-2-3f`), `q-6-4-1-a` (`u-6-4-1d`), `fb-6-4-4` (`u-6-4-4f`).
   - **Stage 7:** `fb-7-1-3-pitch` & `ro-7-1-2` (`u-7-1-3d`).
   - **Stage 8:** `q-8-1-2d-a` & `fb-8-1-2d` (`u-8-1-2e`), `q-8-1-2-a` (`u-8-1-2f`), `q-8-1-3-a` (`u-8-1-3c`), `q-8-1-5-a` & `fb-8-1-5` (`u-8-1-5c`), `fb-8-2-2` (`u-8-2-2d`), `fb-8-2-2b` (`u-8-2-2e`), `q-8-2-2c-ml` (`u-8-2-2f`), `q-8-3-1-b` & `fb-8-3-1` (`u-8-3-1c`), `q-8-3-3c-a` (`u-8-3-3d`).
2. **Thẻ tách mới cần bổ sung tối thiểu 1 câu hỏi `assesses` mới ở GĐ 4–5:**
   `u-0-1-2h`/`u-0-1-2b`, `u-0-1-4h`, `u-0-2-2e`, `u-0-3-1i`, `u-0-4-4e` (`later` sẵn), `u-0-4-6e`, `u-1-3-3a`, `u-1-4-2a`, `u-2-1-4d`, `u-2-2-3e`, `u-2-3-1c`, `u-4-1-2`, `u-5-1-0`, `u-6-1-3b`, `u-6-4-1e`, `u-6-4-2b`, `u-7-1-3`, `u-8-1-2d`, `u-8-1-3`, `u-8-2-2`, `u-8-2-2b`, `u-8-2-2c`, `u-8-3-1`, `u-8-3-3c` (một số thẻ phần 1 sau khi chuyển câu phần 2 đi sẽ thiếu câu hỏi phần 1 và được bổ sung tương ứng).
3. **`parameterizedGenerators.ts`:**
   - `var-pd-quantile` (`u-4-2-4` `later`) và `var-pd-map-nan` (`u-4-3-1` `later`): tự động ẩn khi bật chế độ `core`. Các biến thể còn lại dùng thẻ `core`.

---

## 7. Xác minh Trực tiếp Các Lỗi Thẻ & Câu hỏi (Kiểm tra lại từng cái trong Code)

> Toàn bộ mục dưới đây đã được đối chiếu trực tiếp dòng code trong `stage0.ts`..`stage8.ts` (không suy đoán).

### 7.1. Xác nhận ĐÚNG (Có lỗi thực sự trong code, phải sửa)
1. **`u-0-1-1d` (`unitCode: "0.1.1c"`, `stage0.ts:134-156`):**
   - `signature` (`L143`) viết `ok = True`, trong khi `dataMechanism` (`L148`) và `exampleFromNotebook` (`L150`) viết `is_ready = True`. **Xác nhận lỗi lệch tên biến.**
2. **`u-0-1-3b` (`== vs is`, `stage0.ts:392-413`):**
   - `meaning` (`L402`), `dataMechanism` (`L405`), `exampleFromNotebook` (`L407`) đang dùng `a = 1000` (`int`) và `b = 1000.0` (`float`). Cần đổi sang 2 `list` cùng giá trị (`[1, 2]`) theo yêu cầu. **Xác nhận cần sửa.**
3. **`u-0-1-0` (`stage0.ts:63-86`):**
   - `advancedNote` (`L83`) hướng dẫn chạy `.py`, Jupyter/Colab và `pip install` ngay tại thẻ #1. Cần dời sang chỗ phù hợp hơn. **Xác nhận cần dời.**
4. **`q-0-3-4-b` (`stage0.ts:1933-1953`):**
   - `prerequisites: ["u-0-3-4", "u-0-3-4c"]`, nhưng code (`L1943`: `dict_values = {}; dict_values["SEX"][1] = "Male"`) kiểm tra lỗi `KeyError` do chưa khởi tạo dict con `"SEX"`, không hề kiểm tra Hashable (`u-0-3-4c`, vốn là thẻ `later`). Nếu giữ `u-0-3-4c` sẽ làm đường `core` bị nghẽn. **Xác nhận lỗi prereq thật.**
5. **`q-0-4-3b-a` (`stage0.ts:2106-2125`):**
   - `codeSnippet` (`L2115`) dùng `calc(items)` và `return items[5]` (`IndexError`). Khi dời `u-0-4-3b` lên ngay sau `u-0-1-1` (`0.1`), bắt buộc viết lại dùng `NameError` trên biến + `print()`. **Xác nhận cần viết lại.**
6. **`q-0-4-5-a` (`L2159-2177`), `q-0-4-6c-read` (`L2697-2716`), `ro-0-4-5` (`L3548-3566`) trong `stage0.ts`:**
   - Đều trộn thẻ `core` (`u-0-4-6`, `u-0-4-1`, `u-0-3-4`, `u-0-4-5`) với thẻ `later` (`u-0-4-6c`, `u-0-4-5d`) trong `assesses`. Cần đưa vào `later` (chỉ `assesses` thẻ `later`) và bảo đảm thẻ `core` có câu hỏi `core` riêng. **Xác nhận lỗi trộn tier thật.**
7. **`cp-0-1-clean` (`stage0.ts:3646-3665`):**
   - `prerequisites` và `assesses` là `["u-0-1-1b", "u-0-1-4c"]`, nhưng `solutionCode` (`L3656`) là `clean = raw.strip(); is_valid = clean.isdigit() and clean.isascii()`: **không dùng** ép kiểu `int/float/str` (`u-0-1-1b`), nhưng **có dùng** `and` (`u-0-1-3c`). **Xác nhận lỗi `prerequisites`/`assesses` thật.**
8. **`cp-0-3b-freq` (`stage0.ts:3709-3728`):**
   - `prerequisites: ["u-0-2-2", "u-0-3-4", "u-0-3-5"]`, `assesses: ["u-0-3-4", "u-0-3-5"]`, nhưng `solutionCode` (`L3719`) dùng `counts.get(t, 0) + 1` (`u-0-3-4b`) và **không dùng `set` (`u-0-3-5`)**. **Xác nhận lỗi `prerequisites`/`assesses` thật.**
9. **`cp-0-4b-safediv` (`stage0.ts:3752-3771`):**
   - `assesses: ["u-0-4-4e"]` (phân cấp `BaseException vs Exception`), nhưng `solutionCode` (`L3762`) kiểm tra `if b == 0: raise ValueError(...)` (`u-0-4-4c`) và `round(a / b, 2)` (`u-0-1-2g`). **Xác nhận lỗi `assesses` thật.**
10. **`q-2-4-4c-read` (`stage2.ts:1911-1930`):**
    - `codeSnippet` (`L1920`) gọi `np.asarray(...)`, `np.expm1(...)`, `out[0].tolist()`. Đã grep toàn bộ `stage2.ts`: 3 API này **không xuất hiện ở bất kỳ thẻ nào trong `stage2.ts`**. **Xác nhận lỗi dùng API chưa dạy thật.**
11. **`u-3-1-1b` (`stage3.ts:85-108`):**
    - `L100` gọi `plt.subplot(1, 2, 1)` dù chưa có thẻ dạy `plt.subplot`. **Xác nhận dùng API chưa dạy thật.**
12. **`u-3-2-4` (`L500`), `u-3-2-4c` (`L525`), `u-3-2-4b` (`L577`) trong `stage3.ts`:**
    - Đều truyền `layout="constrained"` trước khi `u-3-2-4d`/`u-3-2-3` giới thiệu nó. **Xác nhận lỗi thứ tự thật.**
13. **`u-4-3-1b` (`stage4.ts:539`) & `fb-4-3-4c` (`stage4.ts:2036-2064`):**
    - Đã grep toàn bộ `stage4.ts`: `.rename(` chỉ nằm trong ví dụ `L539`, không dạy ở thẻ nào; `.round(` chỉ nằm ở ví dụ `L658`, `realWorldLink` `L785`, và là ô trống bắt điền trong `fb-4-3-4c` (`L2055`) mà **không có thẻ Stage 4 nào dạy `.round()`** (dù NumPy `u-2-1-4c` có dạy `arr.round(2)` nhưng `fb-4-3-4c` không liên kết `u-2-1-4c`). **Xác nhận lỗi thật.**
14. **`q-4-3-4b-val` (`stage4.ts:1582-1599`):**
    - `prerequisites` và `assesses` ghi `["u-4-3-2b", "u-4-3-4b"]`, nhưng `prompt` (`L1589`) kiểm tra `s.value_counts(normalize=True)` (thuộc **`u-4-3-2c`**, không phải `u-4-3-2b`). **Xác nhận lỗi ID thật.**
15. **`q-4-3-6-read` (`stage4.ts:1601-1620`):**
    - `prerequisites` và `assesses` ghi `["u-4-2-2", "u-4-3-2", "u-4-3-6b"]`, nhưng `codeSnippet` (`L1610`) **không dùng `chunksize` (`u-4-3-6b`)**, mà dùng `.pipe()` và `.assign()` (`u-4-3-5`, là thẻ `later`). **Xác nhận lỗi ID thật.**
16. **`fb-4-1-1` (`stage4.ts:1624-1659`):**
    - `codeTemplate` (`L1634`) dùng `df[df["AGEP"] >= 18].___BLANK___(...)`, tức dùng lọc Boolean (`u-4-2-1`), nhưng chỉ khai báo `prerequisites: ["u-4-1-1b"]`. **Xác nhận thiếu prerequisite thật.**
17. **`u-5-1-0` (`stage5.ts:20-84`), `fb-5-1-1b` (`stage5.ts:598-626`), `q-5-1-1b-a` (`stage5.ts:442-460`):**
    - `u-5-1-0` gọi `sns.countplot` trước `u-5-1-1` và dùng `groupby().size().unstack()` (`later`).
    - `fb-5-1-1b` bắt điền `kde=True` vào `sns.histplot`, nhưng `u-5-1-1b` không hề dạy `kde=True`.
    - `q-5-1-1b-a` trộn `countplot`/`histplot` (`core`) với `kdeplot` (`later`). **Xác nhận cả 3 lỗi thật.**
18. **`q-5-1-2-b` (`stage5.ts:482-500`) vs `u-5-1-2c` (`stage5.ts:227-261`):**
    - Diễn đạt chính xác: Trong thực tế Seaborn, `sns.barplot` có vẽ thanh sai số mặc định (nên nội dung đáp án ở `q-5-1-2-b` không sai về kỹ thuật thư viện), nhưng `u-5-1-2c` lại đẩy toàn bộ phần error bar xuống `advancedNote` (`L258`: *"không nằm trong ví dụ cơ bản này"*), làm câu hỏi `q-5-1-2-b` (`L492`: *"mặc định... vẽ thanh sai số"*) **kiểm tra trực tiếp chi tiết chỉ nằm trong `advancedNote`**. **Xác nhận mâu thuẫn thẻ–câu hỏi thật** (cần nêu ngắn gọn hành vi mặc định trong `u-5-1-2c` hoặc sửa phương án `q-5-1-2-b` chỉ hỏi mean theo `x`/`y`).
19. **`q-6-4-3-read` (`stage6.ts:1994-2013`):**
    - `prerequisites` và `assesses` ghi `["u-6-2-3b", "u-6-4-3"]`, nhưng `codeSnippet` (`L2003`) chạy `make_classification`, `train_test_split`, `Pipeline`, `GridSearchCV` (`u-6-4-2`), **hoàn toàn không có thước đo hồi quy nào của `u-6-4-3` (MAE/MSE/RMSE/R²)**. **Xác nhận lỗi ID thật.**
20. **`q-8-3-3-read` (`stage8.ts:1515-1534`):**
    - `prerequisites` ghi `["u-8-1-4b", "u-8-3-1a", "u-8-3-2"]`, nhưng `codeSnippet` (`L1524`) chỉ dùng `model.eval()` + `torch.no_grad()` (`u-8-3-1b`), **không dùng `collate_fn` hay `pad_sequence` (`u-8-3-1a`)**. Sửa `u-8-3-1a` → `u-8-3-1b` đưa câu này về đúng đường `core`. **Xác nhận lỗi ID thật.**
21. **Mã notebook thô ngoài chuẩn `parseRealWorldLink`:**
    - `u-7-1-2c.beginnerGotcha` (`stage7.ts:143`): chứa `` `urbansound8k` C9 ``.
    - `q-8-2-2-a.prompt` (`stage8.ts:1190`): chứa `` (`urbansound8k_cnn` C22) ``.
    - `u-4-1-3b.realWorldLink` (`stage4.ts:232`): chứa `trên \`income_prediction\``.
    - `u-6-1-2` (`stage6.ts:127`), `u-6-1-3b` (`L200`), `u-6-4-5` (`L1051`), `u-2-4-2d` (`stage2.ts:1003`): chứa `` `us` `` / `` `income` `` không có `C\d+`. **Xác nhận toàn bộ đúng.**
22. **`u-8-3-3c` (`stage8.ts:883-905`):**
    - `L898` gọi `np.fill_diagonal` và `np.unravel_index`; đã grep toàn bộ `stage2.ts`: 2 hàm này **chưa được dạy ở Stage 2** (`fill_diagonal` cũng không giải thích trong `meaning` của `u-8-3-3c`). **Xác nhận lỗi dùng hàm chưa dạy thật.**

### 7.2. Kiểm tra lại các mục KHÔNG phải lỗi kỹ thuật / Cần điều chỉnh cách hiểu
1. **Đáp án kỹ thuật của `q-5-1-2-b` (`stage5.ts:492`):** bản thân câu mô tả *"sns.barplot mặc định tính trung bình... và vẽ thanh sai số"* là **đúng về hành vi Seaborn** (không phải sai kiến thức thư viện), lỗi thực sự chỉ là sự lệch pha giữa `u-5-1-2c` (đẩy errorbar sang `advancedNote`) và `q-5-1-2-b` (hỏi điều đó).
2. **`u-0-1-3b` (`1000` vs `1000.0`, `stage0.ts:407`):** code `a = 1000; b = 1000.0; print(a == b, a is b)` cho output `True False` hoàn toàn **đúng kỹ thuật** (vì `int` vs `float` luôn khác đối tượng), nhưng chưa đạt mục tiêu sư phạm nên vẫn đổi sang hai `list` cùng giá trị `[1, 2]` theo yêu cầu GĐ 4.
3. **Danh sách lỗi `prerequisites` thiếu của Stage 1 trong khảo sát trước (`q-1-1-2-a`, `q-1-2-2-a`, `q-1-3-4-a`, `fb-1-2-4`, `fb-1-3-4`):**
   - Trong `roadmap.ts:88-97`, `isUnlocked` chỉ chặn **thẻ trong cùng `lessonGroup`** chưa hiện ra (`cardIdSet.has(p) && !shownCardIds.has(p)`). Vì `u-1-1-1` (`1.1`) và `u-1-1-2` (`1.1`) nằm *trước* `1.2` (`q-1-2-2-a`), `q-1-2-2-a` thực tế **không** bị mở khóa sớm theo thứ tự bài! Tuy nhiên để hệ thống `PrerequisitePills` hiển thị đầy đủ thẻ nền cho người học, vẫn sẽ bổ sung rõ `prerequisites` khi sửa Stage 1.
4. **Dữ liệu `Stage 2` `np.round` cho Stage 4 (`fb-4-3-4c`):** trong `stage2.ts`, `u-2-1-4c` đã dạy `arr.round(2)` trên mảng NumPy, nên khái niệm `.round(k)` không hoàn toàn xa lạ từ Stage 0–3, nhưng Pandas `DataFrame.round(n)` chưa được giới thiệu trong `stage4.ts` trước khi `fb-4-3-4c` bắt điền `.round(4)` — do đó vẫn sửa để `u-4-3-4c`/`u-4-3-4e` nhắc rõ `df.round(k)` hoặc sửa ô trống của `fb-4-3-4c` khớp nội dung thẻ.

---

> **Trạng thái:** Đã cập nhật xong [card_refactor_plan.md](file:///d:/individual/documents/DL_DM_quiz/docs/card_refactor_plan.md) theo đủ 7 điểm góp ý; **chưa chỉnh sửa bất kỳ file mã nguồn nào**. Chờ duyệt để bắt đầu **Bước 0 (hạ tầng `tier`, `realWorldRefs`, migration tiến độ, nhãn `"Mới"`, script kiểm tra)** và làm trọn **Stage 0**.
