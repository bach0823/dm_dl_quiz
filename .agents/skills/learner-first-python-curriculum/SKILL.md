---
name: learner-first-python-curriculum
description: >-
      Quy trình thiết kế, tái cấu trúc và kiểm định hệ thống giảng dạy Python từ nền tảng
      đến Intermediate theo hướng First-Time Learner First (viết cho người lần đầu tiếp xúc,
      Teach Before Use, Define Before Explain, giải thích vấn đề và cơ chế trước cú pháp,
      ví dụ dẫn dắt tuần tự, tách biệt nội dung cốt lõi vs Notebook Transfer Lab).
      Kích hoạt khi biên soạn, đánh giá hoặc nâng cấp curriculum, flashcard, câu hỏi thực hành
      hoặc kiểm định chất lượng giảng dạy.
---

# Learner-First Python Curriculum Design & Audit (First-Time Learner First)

## 1. Định vị sản phẩm & Đối tượng học

Sản phẩm được xây dựng để **dạy Python từ nền tảng đến mức Intermediate thực chiến** cho người học **có thể chưa từng tiếp xúc với khái niệm đang được giới thiệu**:

- **Stage 0 (Python Foundations):** Xây dựng nền tảng đủ vững.
- **Stage 1 (Python Intermediate):** Trọng tâm chính của giáo trình Python.
- **Stage 2–8 (Data Science, ML & DL Ecosystem):** Mở rộng kiến thức ứng dụng (`NumPy`, `Matplotlib`, `Pandas`, `Seaborn`, `Scikit-learn`, `Librosa`, `PyTorch`).
- **Notebook Transfer Lab (`Income Prediction`, `UrbanSound8K CNN`):** Chỉ dùng để kiểm chứng khả năng đọc hiểu và vận dụng sau khi học. Không thu hẹp giáo trình vào hai Notebook.
- **Nhất quán định vị:** Tên sản phẩm, trang đầu, outcome của stage và liên kết notebook phải thể hiện rõ giáo trình là nội dung được dạy; notebook là bài chuyển giao, không phải đích đến hay giới hạn chương trình.

### Điều tuyệt đối không được mặc định về người học

- Không mặc định người học biết thuật ngữ chuyên môn chỉ vì nó xuất hiện trong một câu giải thích.
- Không mặc định người học hiểu cú pháp chỉ vì đã nhìn thấy một đoạn code tương tự.
- Không mặc định người học biết cơ chế bên trong chỉ vì đã được cung cấp định nghĩa.
- Không mặc định người học có thể tự suy ra kiến thức còn thiếu từ một ví dụ hoặc tự tra Google.

> **Bỏ quy tắc quota cứng:** Không đặt số lượng flashcard hay số câu hỏi làm thước đo chất lượng chính. Chỉ tách/thêm thẻ khi một đơn vị có nhiều mục tiêu học tập không thể giảng rõ trong một nội dung hợp lý.

---

## 2. Sáu Nguyên Tắc Thiết Kế Nội Dung (First-Time Learner First)

1. **Teach Before Use:** Không dùng một khái niệm chưa dạy để giải thích khái niệm mới (vd không giải thích `*args` bằng _"thu thập positional arguments thành tuple"_ nếu người học chưa biết positional argument và tuple). Phải kiểm tra kiến thức nền đã dạy ở đâu; nếu chưa dạy, giới thiệu trước hoặc giải thích đủ ngay tại chỗ.
2. **Define Before Explain:** Khi lần đầu sử dụng một thuật ngữ chuyên môn (`parameter`, `argument`, `return value`, `mutable`, `iteration`, `scope`...), phải giải thích rõ thuật ngữ đó là gì trước khi dùng nó như kiến thức đã biết.
3. **Explain the Why Before the Syntax:** Luôn dẫn từ vấn đề/hạn chế đang gặp trước khi đưa cú pháp mới (tại sao cần nó? nếu không có nó thì vướng gì?).
4. **Explain the Mechanism:** Không chỉ nói API làm được gì; phải chỉ rõ dữ liệu đầu vào, hành vi thực thi bên trong, sự thay đổi trạng thái và kết quả đầu ra.
5. **No Conceptual Jump:** Không nhảy từ ví dụ tối thiểu sang ví dụ phức tạp thiếu bước trung gian. Nếu đoạn code ghép nhiều khái niệm, phải giới thiệu từng khái niệm, phân tích các thành phần và thứ tự thực thi trước khi ghép lại.
6. **Example Must Teach:** Ví dụ không phải vật trang trí. Xây dựng ví dụ theo tiến trình hợp lý (tối thiểu → minh họa cơ chế → làm rõ trường hợp dễ nhầm → vận dụng khi cần) và **giải thích cả lý do xuất hiện output**, không chỉ in output ra.

### Độ đúng kỹ thuật xuyên suốt

First-time learner friendly không thể đạt được bằng cách làm câu văn dễ đọc nếu nội dung kỹ thuật sai hoặc nói quá mức bảo đảm. Khi viết hoặc audit, hãy phân biệt rõ:

- **Quy tắc đảm bảo** với hành vi phụ thuộc kiểu dữ liệu, phiên bản thư viện, hệ điều hành, backend, thiết bị hoặc cấu hình. Tránh các từ tuyệt đối như “luôn”, “mọi”, “bắt buộc” nếu điều kiện áp dụng chưa được nêu.
- **Mô hình giản lược để dạy** với quy tắc thực tế. Có thể dùng trực giác đơn giản, nhưng phải đánh dấu giới hạn trước khi nó khiến người học suy ra điều sai.
- **API được nhắc tên** với API đã thực sự được dạy. Mọi API trong ví dụ phải có kiến thức tiên quyết đã học hoặc được giải thích đủ ngay tại chỗ.

Ví dụ và output phải khớp với nhau và với hành vi của Python/thư viện trong điều kiện đã nêu. Kiểm tra cả kiểu dữ liệu, thứ tự thực thi, trạng thái trước/sau và các tác động phụ; không dùng kết quả phụ thuộc triển khai như thể đó là bảo đảm của ngôn ngữ. Nếu ví dụ có nhiều bước, chỉ rõ bước nào tạo ra kết quả đang giải thích. Không để lại văn bản nháp, câu tự hỏi của người biên soạn hoặc giả định môi trường không được nói rõ trong nội dung học.

Đây là nguyên tắc kiểm chứng, không phải yêu cầu mọi thẻ phải có cùng cấu trúc hay cùng số lượng ví dụ.

---

## 3. Khung Tư Duy 7 Bước Khi Biên Soạn Bài Giảng

Dùng trình tự sau làm khung tư duy khi viết nội dung (không biến thành 7 mục cứng nhắc bắt buộc xuất hiện trên mọi flashcard):

1. **Đưa ra vấn đề:** Tình huống hoặc khó khăn thực tế mà kiến thức mới giải quyết.
2. **Giới thiệu khái niệm:** Giải thích bằng ngôn ngữ tự nhiên ("Nó là gì?") trước định nghĩa kỹ thuật.
3. **Giải thích bản chất & cơ chế:** Nó đại diện cho gì, thành phần nào tham gia, hoạt động từng bước thế nào.
4. **Giới thiệu cú pháp:** Chỉ rõ từng phần (tên hàm/từ khóa, dấu câu, tham số/đối số, đầu vào, đầu ra/tác động phụ).
5. **Ví dụ dẫn dắt:** Đi từ đơn giản đến rõ bẫy, giải thích đầu vào → từng bước chạy → output → vì sao ra output đó.
6. **Phân biệt & tránh nhầm lẫn:** So sánh với khái niệm dễ lẫn (`append` vs `extend`, `sort` vs `sorted`, `==` vs `is`, `return` vs `print`, parameter vs argument) khi thực sự có giá trị sư phạm.
7. **Vận dụng:** Đặt nhiệm vụ nhỏ dựa đúng trên kiến thức vừa dạy.

### Quy tắc Title-to-Content Coverage

Mọi thành phần xuất hiện trong tiêu đề (`term`) đều phải được giải thích bản chất/cơ chế trong nội dung chính (`meaning`), có ví dụ minh họa và có bài tập kiểm tra (xem [title-to-content-rubric.md](./references/title-to-content-rubric.md)). Không chấp nhận một API chỉ nằm ở `beginnerGotcha`, `why` hoặc `realWorldLink` mà coi là đã dạy.

---

## 4. Những Điều Cấm Khi Viết Nội Dung

- Không biến flashcard thành danh sách định nghĩa khô khan.
- Không giải thích sơ sài bằng _"rất đơn giản"_, _"chỉ cần nhớ rằng"_, _"Python tự xử lý"_.
- Không dùng ví dụ phức tạp (hoặc thư viện ngoài ở Stage 0–1) làm ví dụ đầu tiên.
- Không nhồi nhiều mục chỉ để đối phó checklist, nhưng cũng không ép ngắn bằng cách cắt mất phần giải thích cần thiết.
- Không nhồi mã scaffolding/getter nội bộ (như `.get_offsets()`, `.get_width()`, `.get_size_inches()`, `.to_dict("records")`, `io.BytesIO`/`seek(0)` dư thừa) vào `exampleFromNotebook` chỉ để ép in `stdout` khi những hàm/thuộc tính đó chưa được giảng và không phải kiến thức nền của bài.

### Quy tắc xác định phạm vi kiến thức nền bắt buộc (4 nguồn + Tiêu chí tác vụ + Đủ các hướng & biến thể)

Không tự nghĩ danh sách API hoặc sao chép máy móc mọi lệnh trong notebook; phải đối chiếu qua 4 nguồn: (1) giáo trình chuẩn, (2) tài liệu chính thức của thư viện, (3) tác vụ thực tế của lĩnh vực, và (4) bài toán thực hành kiểm chứng. Áp dụng tiêu chí: *nếu thiếu kiến thức này, người học không thể tự thực hiện một công việc nằm trong mục tiêu của chặng thì kiến thức đó bắt buộc phải có mặt và đứng đúng thứ tự tiên quyết* (ví dụ quy trình xử lý dữ liệu thiếu trong Pandas phải đủ `.isna()` → đánh giá `.isna().sum()` → `.dropna()` / `.fillna()` kết hợp `.mean()`, `.median()`, `.mode()[0]`). Đánh dấu rõ phần nâng cao/mở rộng thay vì trộn vào phần nền.

- **Không bó hẹp vào một hàm duy nhất của notebook (Đủ các hướng & biến thể thay thế):** Với mỗi bài toán/tác vụ thực tế, không chỉ dạy đúng mỗi hàm hay tham số mà notebook tham chiếu đã gọi. Phải trình bày đủ **các hướng giải quyết khác nhau và các biến thể thay thế phổ biến**, nêu rõ điều kiện áp dụng và đánh đổi của từng hướng. Ví dụ chuẩn (xem chi tiết tại [missing-data-multi-approach-example.md](./references/missing-data-multi-approach-example.md), trích từ bài **9.8–9.10**): khi dạy xử lý khuyết thiếu, ngoài `fillna(0/mean/median/mode)` phải dạy cả `dropna` (xóa dòng), `drop(columns=...)` (xóa cột), `ffill`/`bfill`/`interpolate`, `KNNImputer`, và giữ dấu vết bằng cột đánh dấu (`isna().astype(int)`).

---

## 5. Hệ Thống 6 Kiểm Toán Nội Dung (First-Time Learner Audits)

Chi tiết rubric kiểm định xem [first-time-learner-audit.md](./references/first-time-learner-audit.md). Không kết luận nội dung đạt chuẩn chỉ dựa vào đếm keyword hay kiểm tra ID `prerequisites`:

1. **A. First-time Learner Audit:** Đọc từng câu từ góc nhìn người chưa biết khái niệm; bắt mọi câu trả lời "tự đoán/tra Google".
2. **B. Concept Introduction Audit:** Liệt kê mọi thuật ngữ, API, cú pháp, cơ chế mới trong bài; kiểm tra đã dạy trước đó chưa hoặc có giải thích đủ tại chỗ không.
3. **C. Explanation Depth Audit:** Phân biệt 6 mức độ (`chỉ nhắc tên` → `đưa định nghĩa` → `giải thích bản chất` → `giải thích cơ chế` → `minh họa ví dụ` → `hướng dẫn vận dụng`). Không chấm "đã dạy" chỉ vì từ khóa xuất hiện trong `meaning` hay đoạn code.
4. **D. Example Walkthrough Audit:** Kiểm tra ví dụ không chứa cú pháp/API chưa giới thiệu, không nhảy bước, code thực sự minh họa điều thẻ tuyên bố, và output khớp với code lẫn điều kiện môi trường đã nêu. Xem lại các khẳng định phụ thuộc kiểu dữ liệu/phiên bản/backend để tránh biến một trường hợp thường gặp thành quy tắc tuyệt đối.
5. **E. Learning Continuity Audit:** Đọc liên tiếp các thẻ theo đúng thứ tự hiển thị trên app để phát hiện bước nhảy kiến thức giữa hai thẻ kề nhau hoặc thuật ngữ bị bỏ lửng.
6. **F. Practical Comprehension Audit:** Kiểm tra xem người học có tự làm được một nhiệm vụ nhỏ dựa trên bài học hay không, không dùng việc nhớ đáp án MCQ làm bằng chứng duy nhất.

---

## 6. Quy Trình Audit Toàn Giáo Trình & Kiểm Chứng Kỹ Thuật

### A. Thứ tự audit thực tế (không biến thành mẫu 7–8 mục cứng cho mọi thẻ)

1. **Đọc trực tiếp source of truth:** Kiểm tra `git status` trước khi sửa; đọc `src/data/curriculum/stages/stage0.ts`–`stage8.ts`, `index.ts`, `walkthroughs.ts`, `walkthroughMapper.ts`, `annotatedNotebooks.json` và các component thực sự render (`FlashcardView.tsx`, `LessonPlayer.tsx`, `RoadmapView.tsx`, `index.html`, `manifest.webmanifest`) thay vì dựa vào handoff hay tóm tắt cũ.
2. **Phân tách `Core` vs `Extension` và `assesses` vs `prerequisites`:**
   - Gắn nhãn rõ các thẻ/bài `[Mở rộng]` là `Extension` trong ma trận bao phủ (`docs/curriculum_coverage_matrix.md`) để tách bạch với kiến thức `Core` bắt buộc.
   - Không suy diễn câu hỏi chỉ ghi `prerequisites` là đang trực tiếp kiểm tra mọi thẻ trong mảng đó: tách trường **`assesses`** (`src/data/curriculum/types.ts`) để ghi chính xác thẻ/kiến thức bài tập trực tiếp kiểm tra, khác với `prerequisites` (kiến thức nền cần biết trước).
3. **Kiểm toán độc lập & Ma trận bao phủ 3 tầng (chống tự tham chiếu vòng):**
   - Không dùng chính `docs/curriculum_coverage_matrix.md` làm bằng chứng duy nhất rằng chương trình đã đủ rộng và sâu. Khi kiểm toán, luôn đối chiếu độc lập 3 chiều: **(1) tài liệu chính thức từng thư viện**, **(2) tác vụ thực tế của lĩnh vực**, và **(3) nội dung + bài tập thực thi được trong mã nguồn**.
   - Trong `scripts/audit_learner_first.mjs`, kiểm tra độc lập 3 tầng cho từng dòng ma trận:
     - *Tầng lý thuyết (`meaning`):* bắt buộc token phải được giải thích trực tiếp trong `.meaning` (không chấp nhận chỉ nhắc ở `term`, `why` hay `beginnerGotcha`).
     - *Tầng thực hành mẫu (`example`):* bắt buộc token code phải xuất hiện trong `.exampleFromNotebook` chạy được.
     - *Tầng bài tập (`exercise`):* bắt buộc bài tập liên kết phải đánh giá trực tiếp thẻ của nhóm (`assesses ?? prerequisites`), và báo cáo minh bạch mọi token thực hành chưa có bài tập kiểm tra trực tiếp.
   - Đối chiếu [annotatedNotebooks.json](../../src/data/annotatedNotebooks.json) với [walkthroughs.ts](../../src/data/curriculum/walkthroughs.ts) để `cellIndex` và từng dòng code trích dẫn khớp đúng cell thực tế.
4. **Audit thủ công theo góc nhìn người mới học:** Đọc liên tiếp mọi thẻ trong phạm vi, bắt thuật ngữ/cú pháp/API chưa dạy xuất hiện trong ví dụ hoặc lời giải thích, mâu thuẫn giữa `dataMechanism`/`beginnerGotcha` và `exampleFromNotebook` (vd ví dụ chọn lọc đặc trưng lại chạy trên toàn tập chưa chia trong khi `beginnerGotcha` cảnh báo cấm rò rỉ), và câu hỏi hỏi trước khi dạy. Chỉ sửa/tách khi có lý do sư phạm rõ ràng.
5. **Kiểm chứng thực thi Python & môi trường:**
   - Chạy toàn bộ `exampleFromNotebook` trong một tiến trình Python duy nhất (dùng backend `Agg` cho Matplotlib và thư mục tạm có `ignore_cleanup_errors=True` nếu có `memmap` trên Windows) để so khớp `stdout`, `stderr`, kiểu dữ liệu và ngoại lệ với `exampleOutput`.
   - Ghi rõ phiên bản thư viện/hệ điều hành/thiết bị khi hành vi phụ thuộc môi trường (vd: dấu ngăn cách `os.path.join` Windows vs Linux/macOS, `Pandas 3.x` `str`/`datetime64[us]` vs `2.x` `object`/`datetime64[ns]`, `NumPy 2.x` `np.float64(...)` và `eig(...).eigenvalues`, `logging` ghi ra `stderr`, `torch.amp.autocast("cuda")` trên GPU thực, `torch.load` `weights_only=True` từ PyTorch 2.6+).
   - Kiểm tra cả các ví dụ dùng hàm ngẫu nhiên (`random_state` / `seed`) và thời gian chạy (`time.time()`) để không gắn cứng output bất định như thể là hằng số đảm bảo.
6. **Sửa an toàn, giữ nguyên định danh tiến độ:** Giữ nguyên ID thẻ/câu hỏi, `prerequisites`, schema lưu trữ và mastery identity trừ khi bắt buộc (nếu cần đổi phải báo rủi ro trước). Sửa tối thiểu đúng dòng lỗi để tránh format churn.
7. **Kiểm tra quiz có trọng điểm:** Ưu tiên sửa câu hỏi mâu thuẫn trực tiếp với bài, hỏi trước khi dạy (vd `fb-1-2-1` dùng `yield` trên prerequisite `u-1-2-1`), đáp án/giải thích sai, hoặc lệch schema (`___BLANK___`, `blanks`, `correctLines`). Khi thiết kế hoặc rà soát bộ câu hỏi, chủ động cân nhắc dạng **Spot the bug / tìm lỗi trong code** như một dạng kiểm tra năng lực debug, bên cạnh câu hỏi khái niệm, vận dụng và dự đoán output; không áp quota cứng cho từng thẻ.
   - Đưa một đoạn code ngắn có lỗi thực tế người mới dễ mắc, rồi yêu cầu xác định dòng/giả định sai và chọn hoặc nêu cách sửa tối thiểu. Ưu tiên lỗi logic, trạng thái, kiểu dữ liệu, shape, thứ tự thao tác hoặc API đã được dạy; không biến câu hỏi thành trò tìm lỗi chính tả hay mẹo cú pháp vô lý.
   - Mặc định chỉ có **một lỗi mục tiêu** và một cách sửa tốt nhất; nếu cố ý có nhiều lỗi, đề phải yêu cầu rõ tìm tất cả. Cung cấp đủ ngữ cảnh để đáp án không phụ thuộc vào giả định ngầm; không để prompt, độ dài đáp án hoặc từ ngữ vô tình tiết lộ lỗi.
   - Chỉ dùng kiến thức đã dạy trong nội dung chính của thẻ hiện tại hoặc thẻ trước; không dựa vào `advancedNote` hay kiến thức ở bài sau. Không chép ví dụ trên thẻ rồi đổi số. Giải thích phải nối rõ lỗi → cơ chế gây ra kết quả/ngoại lệ → cách sửa, và chạy code để xác nhận khi có thể.
   - Không để hầu hết câu hỏi mới chỉ là dự đoán output đơn giản: chọn dạng tìm lỗi khi nó đo được một kỹ năng debug có ý nghĩa, nhưng giữ đa dạng góc hỏi và không thêm câu chỉ để đủ số lượng.
8. **Kiểm định kỹ thuật & báo cáo minh bạch:**
   - **Concept Dependency Graph** ([concept-dependency-graph.md](./references/concept-dependency-graph.md)): Không hỏi trước khi dạy trên mọi dạng bài (`MCQ`, `Fill-in-the-blank`, `Reorder`, `Parameterized`, `Walkthrough`, `Module Quiz`, `Spiral Review`) và cả 3 chế độ roadmap (`all`, `income_prediction`, `urbansound8k`).
   - **Trạng thái nắm vững (`storage.ts`):** Phân biệt `unseen`, `viewed`, `understood`, `needs_review`, `mastered`. Không gắn `mastered` chỉ từ 1 câu trả lời đúng hay thao tác chuyển thẻ.
   - Chạy `node scripts/audit_learner_first.mjs --strict`, `npx tsc --noEmit`, `npm run build`, `git diff --check`, và kiểm thử trình duyệt (Playwright nếu có).
   - **Phân biệt rõ 5 tầng bằng chứng trong báo cáo:** (1) đọc mã nguồn trực tiếp, (2) chạy script Python/audit tự động, (3) build TypeScript/Vite, (4) kiểm thử thực tế trên trình duyệt, (5) phản hồi từ người học thật. Không bao giờ lấy kết quả `0 issues` của script hay build xanh làm bằng chứng rằng người học mới đã hiểu.
