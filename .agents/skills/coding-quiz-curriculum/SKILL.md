---
name: coding-quiz-curriculum
description: >-
  Quy trình thiết kế, mở rộng và kiểm định kho câu hỏi & kiến thức lập trình/ML/DL
  (Walkthrough, MCQ, Fill-in-the-blank, Flashcards) dành cho người mới biết Python cơ bản,
  đảm bảo chống overfitting vào file mẫu, cân bằng dạng bài tư duy sâu, Replay Pool và kiểm tra không rò rỉ đáp án.
  Kích hoạt khi người dùng yêu cầu xây dựng, đánh giá hoặc nâng cấp ngân hàng câu hỏi học code từ .ipynb hoặc .py.
---

# Coding Quiz Curriculum Design & Audit

## 1. Kiến trúc 3 tầng cho người mới (Beginner-First, đa lĩnh vực)
1. **Tầng cầu nối & thứ tự phụ thuộc (gốc → ngọn):** Thiết kế tầng giải mã cú pháp trung gian và khái niệm nền của **ngôn ngữ/lĩnh vực đích** trước khi đi sâu vào API thư viện chuyên ngành — không nhảy cóc dạy ngọn trước gốc.
   - *Bước vỡ lòng (`0.0`) nếu người học chưa biết lập trình:* dạy biến, `str`/`int`/`float`/`bool`, `print()`, `# comment`, `list`, chỉ mục `[0]`/`[-1]`, `.append()`, `def`/`return`, `f"..."`, `NameError`/`TypeError` **trước** khi vào `import`, `tuple`, `class`.
   - *Ví dụ với Python + ML/DL:* dạy `import`/`as`, `obj.attr` vs `obj.method()`, positional vs keyword args, `tuple` vs `list` (và `(3,)`), slicing 1D, comprehension đặt cạnh vòng `for`, `class`/`object`/`__init__`/`self`, `None` vs `NaN`, `mean`/`median`/`std` **trước** khi sang kế thừa `super().__init__()`, magic methods, `.shape` 1D–4D, `axis`/`dim`, `lambda`, `1e-6`, `Tensor`, `Train/Val/Test`, `Batch/Epoch`, `Logit/Softmax`.
   - *Chia phần (`Phần 1/N..N/N`) theo `prerequisites`:* không chia đều `cards` / `mcqs` / `fillBlanks` / `walkthroughs` độc lập theo `idx % partCount` (gây lỗi "Hỏi trước khi Dạy"). Chia `cards` tuần tự trước, map `card.id -> partIdx`, xếp câu hỏi/walkthrough vào `max(partIdx)` của prerequisite tương ứng, và trong `buildInterleavedSteps` chỉ lấy câu hỏi fallback khi `isUnlocked(q)` (không phụ thuộc thẻ đứng sau trong bài).
2. **Mở sẵn thẻ học lần đầu & nhịp vi mô (`1 Khái niệm → 2–3 Kiểm tra ngay`):**
   - Trong chế độ Lộ trình lần đầu, mở sẵn nội dung thẻ (`Kiến thức cần nắm`) thay vì úp thẻ bắt đoán trước khi học (chỉ dùng úp/lật ở chế độ ôn tập tự do).
   - Không gộp nhiều hàm vào 1 thẻ; đặt tối đa **`2–3` câu khớp `prerequisites`** xuất hiện **ngay liền sau thẻ** theo bậc thang (`fill_blank` nhớ cú pháp → `mcq` trace/tính chất/`spot_bug` → `reorder`) thay vì giới hạn cứng 1 câu/thẻ đẩy các câu sau xuống cuối bài. Khi phân bổ cho bài độc lập, lọc theo tập `cardId` của bài thay vì `.slice(0, N)` cứng dễ làm rơi câu mới.
   - **Tách thẻ đơn khái niệm & khung đối chiếu 4 bước (`Anchor → Contrast → Use Case → Syntax`):** khi 1 thẻ gộp ≥ 2 cơ chế độc lập (vd `_x/__x` + `@classmethod` + `@staticmethod` + `@property`), tách thành thẻ riêng có ≥ 2 câu kiểm tra đúng nhánh đó — chi tiết xem [scope-and-single-concept-audit.md](./references/scope-and-single-concept-audit.md).
3. **Ví dụ đầu vào → đầu ra, lớp "Tại sao?" (`why`) & ngôn ngữ chuẩn:**
   - Mọi thẻ/walkthrough quan trọng phải có trường **`why?: string` (*Tại sao phải làm bước này?*)** giải thích mục đích thiết kế và hệ quả nếu bỏ/sửa — tránh dạy vẹt cú pháp. Với biến bỏ qua `_` (vd `waveform, _ = librosa.load(..., sr=SAMPLE_RATE)`), nêu rõ hàm trả về cặp gì, vì sao trùng hằng số nên bỏ qua, và khi nào mới phải giữ.
   - Mọi thẻ phải có ví dụ Python thuần kèm kết quả/shape trước → sau rõ ràng (ưu tiên số cụ thể siêu nhỏ như `[0.2, 0.5, 0.1] → [0.2, 0.5, 0.1, 0, 0]`); không lồng thuật ngữ chuyên ngành mới chưa giải thích (`logarit`, `độ lệch chuẩn`, `epsilon`, `float32`) vào `plainMeaning`/`stateBefore`/`stateAfter`.
   - **Sơ đồ trực quan tối giản (`ConceptVisual`):** chỉ dùng hộp dán nhãn và số cụ thể đơn giản (hộp biến, dãy ô chỉ mục `0..N / -1`, bảng `2×2` chỉ mũi tên `axis=0/1`), tránh hình trang trí phức tạp khó hiểu hơn chữ.
   - Dùng **tên biến/hàm/thuật ngữ code tiếng Anh chuẩn** (`greet`, `add_sub`, `Cat`, `attr`, `method`, `salaries`), lời giải thích bằng tiếng Việt ngắn gọn.
4. **Walkthrough theo Block code & từng dòng + liên kết tiên quyết (`prerequisites`):**
   - Với khối lệnh ghép (`def`, `class`, `with`, `for`, `while`, `if`, `try`), hiển thị **`Tổng quan theo Block code`** (`title`, `summary`, `why`, `example`) để người học thấy toàn cảnh trước khi đọc từng dòng đơn lẻ.
   - Mỗi dòng code giải thích ưu tiên luồng đọc gọn từ trên xuống: (1) *Ý nghĩa đơn giản* + *Tại sao?*, (2) *Chip `? term` đời thường*, (3) *Trước → Sau bằng ví dụ số*, (4) *Cú pháp Python & Shape* (thu gọn mặc định).
   - **100% Walkthrough đủ `why`, `stateBefore`/`stateAfter` & `prerequisites` khớp nội dung:** Mọi dòng quan trọng trong `ALL_WALKTHROUGHS` phải giải thích tường minh từng biến/chỉ mục (vd `dict_values`, `row[1]`, `row[4]`, `row[6]`), kèm ví dụ `stateBefore` → `stateAfter` cụ thể và gắn đúng `prerequisites` đã học (không gắn nhầm thẻ không liên quan).
   - Mọi câu Quiz và Walkthrough phải gắn ID Flashcard nền tảng để người mới xem lại đúng chỗ hổng khi bị vướng.
   - **Giải phẫu cấu trúc dữ liệu mẫu cho biểu thức đa tầng & đồng bộ toàn bộ:** Mọi dòng gán/truy xuất lồng nhiều tầng (`dict_values[row[1]][int(row[4])] = row[6]`) phải kèm mẫu dữ liệu thực (`row = [...]`, cấu trúc `dict` 2 tầng) chỉ rõ từng khóa/chỉ mục trỏ tới thành phần nào và liệt kê đủ thẻ nền liên quan (kể cả `open()`, ép kiểu). Khi cải thiện cách giải thích hoặc minh họa cho 1 cell mẫu, bắt buộc rà quét và áp dụng đồng bộ cho **100% cell cùng loại** trong kho (không dừng ở 1 cell).
5. **Quy trình thiết kế Đề cương Top-Down (Zero → Intermediate) & Bất biến thứ tự (`Gốc → Ngọn`):**
   - **Xuất phát từ tài liệu chính thức, không Bottom-Up từ file mẫu:** Chốt đề cương theo tài liệu / User Guide chính thức của từng công nghệ (`Python`, `NumPy`, `Matplotlib/Seaborn`, `Pandas`, `Scikit-learn 6 trụ cột`, `SciPy`, `Librosa`, `PyTorch`) tới mức Intermediate thực chiến (xem [intermediate-audit-checklist.md](./references/intermediate-audit-checklist.md)), sau đó đối chiếu phủ 100% file mẫu.
   - **Cấu trúc 5 phần cho mỗi đơn vị (`1 khái niệm` hoặc `1 cặp đối xứng`):** `(1) Bản chất & trực giác` → `(2) Tại sao tồn tại` → `(3) Cơ chế dữ liệu (Trước → Sau)` → `(4) Quy tắc ngầm & Bẫy` → `(5) Liên hệ thực tế`.
   - **Bất biến phụ thuộc giữa mục `1–4` và mục `5`:** Toàn bộ nội dung giảng, ví dụ minh họa và bẫy ở mục `1–4` tuyệt đối không sử dụng cú pháp, kiểu dữ liệu hoặc thuật ngữ chưa dạy ở các bài trước đó; chỉ mục `5. Liên hệ thực tế` mới được tham chiếu tiến tới cell notebook hoặc giai đoạn sau.
   - **Không "dạy tủ" theo đoạn code test:** Khi dùng đoạn code bên ngoài để kiểm chứng, đối chiếu về trụ cột kiến thức và quy tắc tổng quát tương ứng (vd quy ước thuộc tính hậu tố `_` của `sklearn`, `np.dot` 1D·2D → `(1,)`, duyệt `for` trên mảng 2D theo trục `0`), không chép nguyên văn test case vào nội dung giảng.

## 2. Chống Overfitting & Dồn câu hỏi ("Tập Train -> Tập Test")
- **Tách riêng chế độ thuộc bố cục gốc:** Nếu có bài nhận diện đoạn code theo mục lục file mẫu (vd: `buildFullCellSegmentMcqs`), tách riêng khỏi bộ câu hỏi hiểu bản chất.
- **Tỷ lệ Transfer (`general` ≥ 20–25%):** Xen kẽ câu hỏi dùng tên biến/bài toán mới và cấu trúc file độc lập (vd: script `.py` với `if __name__ == "__main__":`, `state_dict()`).
- **Giới hạn mật độ trùng lặp theo đoạn & khái niệm (Overlap & Coverage Cap):**
  - Không giới hạn cứng theo số `cell` vì một cell có thể dài 50–100 dòng chứa nhiều hàm/ý tưởng. Thay vào đó, tính giới hạn theo **phân đoạn (~10–15 dòng logic hoặc 1 hàm/`class` con)**: tối đa **2–3 câu Quiz / 1 đoạn**, và trung bình **~2–3 câu Quiz / 1 khái niệm duy nhất (`unique concept`)** (khác dạng bài, vd: 1 Flashcard + 1 MCQ + 1 Điền khuyết).
  - Theo dõi **tỷ lệ phủ file nguồn**: đảm bảo câu hỏi phân bổ đều qua các phần/chương thay vì dồn toàn bộ vào một nhóm đoạn quen mặt.
- **Xác minh tài liệu chính thức:** Tra cứu tài liệu chính thức của thư viện/ngôn ngữ đích cho chữ ký hàm và lỗi hay gặp trước khi viết đáp án.

## 3. Cân bằng chủ đề, độ khó, Replay Pool & Dạng bài tư duy sâu
- **Ngưỡng chủ đề & Chống cạn pool khi làm lại (Replay Pool):**
  - Kho tĩnh tối thiểu **15–25 câu Quiz/chủ đề** (đủ cho 4–5 lượt làm tổng hợp toàn kho hoặc 1–2 lượt riêng từng chủ đề).
  - Nếu ứng dụng hỗ trợ luyện riêng từng chủ đề nhiều lượt (3–4 lượt × 15 câu/lượt): cần mở rộng kho tĩnh lên **45–60 câu/chủ đề** HOẶC thiết kế **Biến thể hóa tham số (Parameterized Variants)** cho các câu `trace` và `fill_blank` (tự động đổi kích thước tensor/mảng, `batch_size`, `axis`, ngưỡng `q1/q2`, và xáo trộn vị trí `options`) để người học không nhớ vẹt con số hay vị trí đáp án ở lượt làm lại.
- **Phân tầng độ khó (`difficulty`):** Khi hướng tới người mới, đảm bảo tối thiểu **25–30% `basic`** làm bước đệm trước khi tăng dần `intermediate` và `advanced`.
- **Độ sâu `basic → intermediate` cho từng mảng nền:** Không chỉ nhặt vài hàm trong file mẫu; phủ đủ tầng Intermediate cho Python thuần (`dict.get()`, `set`, file I/O `r/w/a`, `map/filter`, `*args/**kwargs`, `yield`, decorator, `try/except/finally/raise`, magic methods, `@classmethod`/`@staticmethod`/`@property`), `NumPy` (`view` vs `.copy()`, `np.where`, `np.unique(..., return_counts=True)`, `np.clip`, `keepdims=True`, `*` vs `@`, `expand_dims`/`squeeze`), `Matplotlib/Seaborn` (`subplots`, `scatter`/`imshow`, `tick_params`, `savefig(bbox_inches="tight")`, `countplot`/`barplot`/`boxplot`/`hue`/`heatmap`), và các tiện ích phổ biến (`pathlib`, `json`, `random`, `collections`, `re`, `tqdm`, `argparse`, `PIL/torchvision`).
- **Tỷ lệ dạng bài (`questionType`):** Đạt tối thiểu **~30% câu tư duy sâu** thay vì chỉ hỏi định nghĩa (`concept`):
  - `trace`: đọc-chạy tay 3–5 dòng để tính kết quả, giá trị biến hoặc `.shape`.
  - `spot_bug`: bắt lỗi thực tế người mới hay gặp (toán tử sai ngữ cảnh, thiếu bước reset/khởi tạo, lệch kiểu/thiết bị, data leakage, sửa view hỏng mảng gốc, `fmt="d"` trên số thực, `open("w")` ghi đè log).
  - `confusable`: đối chiếu các cặp API/cú pháp dễ dùng lẫn lộn trong cùng ngữ cảnh.
- **Điền khuyết nhiều ô (`multi-blank`) & đa dạng biến thể (`reorder`, `multi_select`):**
  - **`token-bank` (click-to-fill từ khay đáp án có sẵn):** ưu tiên cho `basic` hoặc câu nhiều ô dài — bấm chip để thả vào ô đang chọn (tự nhảy ô kế tiếp), bấm lại ô đã điền để rút token về khay. **Luôn xáo trộn cố định `choices` theo `question.id` (`shuffleDeterministic`) khi render**, không giữ nguyên thứ tự khai báo khiến đáp án nằm ở `choices[0]`.
  - **`free-typing` (tự gõ trực tiếp):** ưu tiên cho `intermediate`/`advanced` — tự gõ trực tiếp vào từng ô `<input>` inline trong đoạn code (không lộ gợi ý đáp án sẵn).
  - **`ReorderQuestion` (sắp xếp thứ tự dòng code) & `multi_select` (`correctIndices?: number[]`):** xen kẽ trong bài học và dùng để kiểm tra thứ tự quy trình (`train_test_split` trước `StandardScaler`, `zero_grad → backward → step`). Với `multi_select`, dùng nhãn **`Chọn tất cả đáp án đúng`** với **3–4 mệnh đề ngắn ngang độ dài** kiểm tra tính chất/điều kiện của khái niệm — **tuyệt đối không ghi lộ số lượng ô phải chọn**.
- **`Module Quiz` cuối chặng (đủ lượng, phủ đều toàn chặng, tách `question.id`) & Phủ đủ nhánh:**
  - Quy mô đề xuất **`15–20` câu trong chặng** (~40–45% tổng câu thực hành của chặng, tối thiểu `15` nếu chặng đủ nguồn) + **`2–4` câu ôn liên chặng** (tổng **~18–24 câu/`Module Quiz`**), không cắt cứng `6` câu.
  - Bốc câu theo vòng tròn (**round-robin qua tất cả các bài thường trong chặng**) thay vì nhặt tuần tự từ đầu mảng, ưu tiên dạng tư duy sâu (`reorder` → `multi-blank` → `multi_select` → `spot_bug`/`trace`/`confusable` → `fill_blank` → `mcq`) và xoay offset theo lượt làm lại (`roundByLesson`).
  - Luôn **tách scope `question.id`** (`mq:<stageId>:<id>`, `spiral:<stageId>:<id>`, `inline-spiral:<stageId>:<id>`) khi nhân bản câu sang `Module Quiz` / `Spiral Review` để không bị điền sẵn hoặc ghi đè tiến độ của bài học thường.
  - Phủ đủ mọi nhánh vừa dạy trên thẻ (vd dạy `open()` với `r`/`w`/`a` thì bài tập phải kiểm tra đủ cả 3 mode, tránh dạy 3 mà chỉ hỏi 1).
- **Đáp án nhiễu, Ngữ cảnh câu hỏi & Giải thích chuẩn (`Distractors & Explanation`):**
  - Không viết prompt cụt thiếu lời gọi hàm/output hoặc chèn thuật ngữ chưa giải thích (vd `"factory method"`).
  - 3 phương án sai của câu `concept`/`trace` phải là lỗi nhầm thực tế (nhầm trục `axis`, nhầm hàm tương tự, lỗi quên bước), tránh phương án vô lý dễ loại trừ. **Tuyệt đối không chèn lời giải thích vào riêng `options[correctIndex]`** khiến đáp án đúng dài/chi tiết hơn hẳn 3 phương án nhiễu; mọi giải thích chỉ đặt ở `explanation`. Với câu hỏi kết quả/output/shape (`trace`), `options` **chỉ chứa giá trị, shape hoặc tên lỗi ngắn gọn** — không chèn mệnh đề giải thích (`"vì ..."`, `"(do ...)"`) vào 4 phương án (chỉ giữ mệnh đề đầy đủ cho câu `concept` / `multi_select` dạng phát biểu).
  - Trường `explanation` nêu rõ *vì sao đáp án đúng hợp lệ* và *điểm sai của phương án dễ nhầm*; trường `hint` chỉ gợi ý hướng tư duy/vai trò cú pháp, không chứa từ khóa đáp án.
- **Đồng bộ 100% metadata:** Mọi item trong kho phải gắn đủ `questionType`, `difficulty` và `prerequisites` (không bỏ sót file cũ khi bổ sung file mới).

## 4. Kiểm định định lượng bắt buộc (trước khi bàn giao)
Chạy script kiểm tra tự động trên toàn bộ kho dữ liệu để xác nhận:
1. **Phân bổ `correctIndex` MCQ:** Chia đều giữa `0, 1, 2, 3` (tuyệt đối không để dồn về một chỉ số).
2. **Không rò rỉ đáp án & Thiên lệch độ dài (No Leakage / Length Bias):**
   - `0` câu điền khuyết chứa nguyên từ khóa đáp án (kể cả token 1 ký tự trong backtick như `` `w` ``, `` `a` ``, `` `r` ``) trong `prompt` hoặc `hint`; `0` câu `spot_bug` ghi lộ nguyên nhân lỗi trong `prompt`; `0` trùng lặp `options` qua toàn bộ các vòng biến thể; `0` walkthrough thiếu `why` hoặc `stateBefore`/`stateAfter`.
   - Kiểm tra `codeSnippet` / comment trong code không vô tình ghi lộ đáp án của câu MCQ/Điền khuyết.
   - Cân bằng cấu trúc và độ dài 4 phương án trong `options`: tỷ lệ câu có đáp án đúng dài nhất tuyệt đối **≤ 35–40%** và tỷ lệ độ dài trung bình (đáp án đúng / trung bình 3 nhiễu) **≤ 1.35x**.
3. **Toàn vẹn cấu trúc Điền khuyết (`Fill-in-the-blank`, 1 ô hoặc nhiều ô):**
   - Dạng 1 ô: `answer` có mặt trong `choices`; `choices` không trùng lặp; `codeTemplate` chứa đúng **1** placeholder `___BLANK___` (0 câu gõ nhầm `___` hoặc rỗng).
   - Dạng nhiều ô (`multi-blank`): dùng **`blanks?: FillBlankSlot[]`** (mỗi phần tử `{ id, answer, acceptedAnswers?, hint? }`) kèm `inputMode?: 'token-bank' | 'free-typing'`; số placeholder `___BLANK___` trong `codeTemplate` phải **bằng đúng** `blanks.length`. Khi chấm, đối chiếu **độc lập từng ô** để tô xanh ô đúng và tô hồng/đỏ đúng ô sai.
4. **Không nhảy cóc, không lộ Markdown thô & Toàn vẹn tham chiếu:**
   - Mọi câu thực hành trong một bài chỉ hỏi khái niệm đã giới thiệu ở thẻ của bài đó hoặc các bài đứng trước.
   - Render inline `` `code` `` thành thẻ `<code>` trên **mọi** vùng text (`prompt`, **4 phương án A–D**, `meaning`, `beginnerGotcha`, `explanation`), không lộ dấu backtick thô, dấu `**` thô hay nhãn nội bộ (`[Code Tracing]`, `[Biến thể]`).
   - `0` ID `prerequisites` trỏ sai hoặc thiếu; **`0` thẻ lý thuyết còn `0` hoặc `1` câu kiểm tra** trên toàn bộ lộ trình (`100%` thẻ đạt **`≥ 2` câu**); `0` ID trùng lặp ở cấp thẻ/câu hỏi; kiểm tra `Module Quiz` mỗi chặng phủ **100% bài thường** có câu thực hành trong chặng, đạt **≥ 15 câu** (khi tổng câu chặng ≥ 15) và **`0` câu dùng chung `question.id` với bài thường**; kiểm tra ánh xạ **`cellIndex` (0-based) vs số `cell` tài liệu chú thích (1-based)** để đảm bảo `0` liên kết shortcut bị lệch/gãy; `0` mục thiếu `questionType`; `npx tsc --noEmit` (hoặc công cụ kiểm tra schema tương ứng) thoát mã `0`.
5. **Kiểm định Biến thể Tham số (nếu có):** Chạy thử toàn bộ tổ hợp của bộ sinh biến thể để xác nhận `options` không chứa phần tử trùng lặp, đáp án đúng khớp kết quả tính toán thực tế, và `correctIndex` được xáo trộn đều.
6. **Kiểm định AST 100% file mẫu & thứ tự phụ thuộc Đề cương:**
   - Chạy script phân tích AST trích toàn bộ `Builtins`/`Methods`/`Attrs`/`Cell` của file mẫu nguồn (`annotatedNotebooks.json` hoặc `.ipynb`) để xác nhận `100%` lời gọi API và số cell tham chiếu khớp chính xác với đề cương/bộ thẻ (không sót API như `.nunique()`, `.tolist()`, `ax.set()`, `plt.rcParams`, `cudnn.*`, không gán nhầm số cell).
   - Xác nhận `0` tham chiếu ngược (forward-reference) trong mục `1–4` và rà soát độc lập theo đầy đủ trụ cột ở [intermediate-audit-checklist.md](./references/intermediate-audit-checklist.md) thay vì chỉ kiểm trên một đoạn code test đơn lẻ.
7. **Kiểm định đa phạm vi (`all` / `nb1` / `nb2`) & quét regex ký hiệu chưa dạy:** ngoài kiểm tra mảng `prerequisites`, chạy script quét regex symbol của thẻ ẩn/đứng sau trên `prompt + codeSnippet + codeTemplate + options` của cả câu tĩnh lẫn `parameterizedGenerators` (`var-*`), gom `nativeOrGeneralCardIds` xuyên cả `mcqs + fillBlanks + reorders` trước khi xét fallback `otherNb`, và dùng `globalKeptCardIds` xuyên chặng. Chi tiết: [scope-and-single-concept-audit.md](./references/scope-and-single-concept-audit.md).
