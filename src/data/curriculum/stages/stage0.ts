import type { StageDataBundle } from "./types";

export const STAGE_0_BUNDLE: StageDataBundle = {
      stageOrder: 0,
      id: "stage_0_python_core",
      topic: "python_core",
      title: "Giai đoạn 0: Python Nền tảng & Cơ chế Bộ nhớ",
      description:
            "Làm chủ từ gốc: biến/tham chiếu, 5 kiểu cơ bản, == vs is, chuỗi/f-string, vòng lặp, list/tuple/dict/set, hashable, mutable vs copy/deepcopy, Local vs Global, đệ quy, ngoại lệ/with và file I/O.",
      outcome: "Đọc thông suốt cú pháp Python nền tảng, hiểu đúng bộ nhớ trước khi sang Intermediate & OOP.",
      lessons: [
            {
                  groupCode: "0.1",
                  title: "Biến, Kiểu cơ bản, Built-ins Vô hướng & Định danh",
                  subtitle: "Tham chiếu biến, 5 kiểu gốc, == vs is, toán tử // % **, f-string & cắt chuỗi.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.2",
                  title: "Điều khiển Luồng & Vòng lặp Cơ bản",
                  subtitle: "Rẽ nhánh if/elif/else, biểu thức ternary, for/while/range/break/continue/else.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.3",
                  title: "Cấu trúc Dữ liệu, Hashable & Mô hình Bộ nhớ",
                  subtitle: "list, .split/.join, enumerate/zip, tuple, dict, hashable, set, mutable vs copy/deepcopy.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.4",
                  title: "Hàm, Phạm vi Local/Global, Đệ quy, Ngoại lệ & File I/O",
                  subtitle: "def & bẫy default mutable, Local/Global, assert, recursion, try/finally/with, Path & csv/json.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-0-1-1",
                  unitCode: "0.1.1",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biến tham chiếu, Hằng số & 5 kiểu cơ bản (int, float, str, bool, None)",
                  signature:
                        'x = int("1") | best = float("inf") | flag = bool("0") | empty = None',
                  meaning: 'Khi viết chương trình, ta cần lưu giữ dữ liệu (tuổi, tên, điểm số) để dùng lại ở nhiều dòng sau.\n• **Biến (variable) & phép gán `=`:** Trong Python, `age = 25` **không phải** phép so sánh bằng trong toán học, mà là lệnh **gán**: tạo giá trị `25` trong bộ nhớ RAM rồi dán nhãn tên `age` trỏ tới giá trị đó.\n• **Hằng số (constant):** Là giá trị cấu hình cố định không muốn đổi trong lúc chạy; theo quy ước, lập trình viên viết hoa toàn bộ tên như `SAMPLE_RATE = 22050` (`UPPER_SNAKE_CASE`).\n• **5 kiểu dữ liệu cơ bản:**\n  - `int` (số nguyên): `25`, `-3`, `0`.\n  - `float` (số thực có dấu chấm thập phân): `3.14`, `0.0`. Đặc biệt `float("inf")` biểu thị **dương vô cực** (lớn hơn mọi số thường), dùng làm mốc khởi tạo khi đi tìm giá trị nhỏ nhất.\n  - `str` (chuỗi ký tự nằm trong nháy `"..."` hoặc `\'...\'`): `"25"`, `"An"`, `""` (chuỗi rỗng).\n  - `bool` (đúng/sai): chỉ có 2 giá trị `True` hoặc `False`.\n  - `None` (giá trị rỗng duy nhất): biểu thị "chưa có dữ liệu".\n• **Ép kiểu (type casting):** Chữ `"25"` (`str`) không thể cộng trừ như số `25` (`int`). Ta dùng `int("25")` để đổi sang số nguyên, `float(...)` sang số thực, và `bool(...)` để kiểm tra tính đúng/sai (mọi chuỗi **không rỗng** kể cả `"0"` đều cho `True`; chuỗi rỗng `""` và số `0` cho `False`).',
                  why: 'Phân biệt rõ chữ `"25"` với số `25`, hiểu biến là nhãn tham chiếu trong RAM để không bị rối khi sao chép dữ liệu sau này.',
                  dataMechanism:
                        '1. `raw_age = "25"` → tạo chuỗi `"25"` (`str`), dán nhãn `raw_age`.\n2. `age = int(raw_age)` → chuyển `"25"` thành số nguyên `25` (`int`).\n3. `best_loss = float("inf")` → tạo mốc dương vô cực (`inf`).\n4. `SAMPLE_RATE = 22050` → lưu hằng số cấu hình `22050`.\n5. `is_valid = bool("0")` → vì `"0"` có 1 ký tự (không rỗng), `bool("0")` trả về `True`.\n6. `print(...)` (sẽ học kỹ ở bài 0.1.2) in các giá trị ra màn hình: `25`, kết quả so sánh `best_loss > 999999` (`True`), và `True`.',
                  exampleFromNotebook:
                        'raw_age = "25"\nage = int(raw_age)\nbest_loss = float("inf")\nSAMPLE_RATE = 22050\nis_valid = bool("0")\nprint(age, best_loss > 999999, is_valid)',
                  exampleOutput: "25 True True",
                  beginnerGotcha:
                        '`bool("False")` trả về `True` vì `"False"` là chuỗi có 5 ký tự (không rỗng)! Ngoài ra `int("3.5")` báo lỗi `ValueError` (chuỗi có dấu chấm không ép thẳng sang `int` được), còn `int(3.9)` cắt bỏ phần thập phân thành `3` chứ không làm tròn lên `4`.',
                  realWorldLink:
                        'Áp dụng khi đổi chữ số đọc từ bảng thành số nguyên (`"1"` → `int("1")`, `income` C8), đặt hằng số viết hoa cố định (`us` C4) và đặt mốc sai số lớn vô cùng `float("inf")` để tìm mức thấp nhất (`us` C26).',
            },
            {
                  id: "u-0-1-2",
                  unitCode: "0.1.2",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Kiểm tra kiểu & Độ dài (type, isinstance, len, print)",
                  signature:
                        'type(x) | isinstance(42, int) | len("Male") | print(a, b)',
                  meaning: "Khi đọc dữ liệu từ bên ngoài, ta thường không biết chắc một biến đang giữ chữ (`str`) hay số (`int`), chuỗi dài bao nhiêu ký tự, hoặc giá trị bên trong đang là gì. Python cung cấp sẵn các **hàm dựng sẵn (built-in functions)** — gọi bằng cách viết `tên_hàm(giá_trị)`:\n• `print(a, b, ...)`: in một hoặc nhiều giá trị ra màn hình, tự động chèn một dấu cách giữa các giá trị và xuống dòng ở cuối.\n• `type(x)`: trả về **kiểu dữ liệu chính xác** của `x` (ví dụ `<class 'str'>`).\n• `isinstance(val, Kieu)`: hỏi *\"giá trị `val` có thuộc kiểu `Kieu` không?\"* → trả về `True` hoặc `False`.\n• `len(s)`: đếm **độ dài** (số ký tự trong chuỗi `str`, tính cả dấu cách; sau này dùng cho cả tập hợp nhiều phần tử).",
                  why: "Giúp kiểm tra hợp lệ kiểu dữ liệu đầu vào trước khi tính toán và theo dõi giá trị trung gian khi chạy thử.",
                  dataMechanism:
                        "1. `text = \"Male\"` → tạo chuỗi 4 ký tự `M-a-l-e`.\n2. `type(text)` trả về `<class 'str'>`; `len(text)` đếm được `4` ký tự → dòng 1 in `<class 'str'> 4`.\n3. `isinstance(42, int)` kiểm tra `42` có phải `int` không → `True`; `isinstance(\"Male\", int)` → `False` → dòng 2 in `True False`.",
                  exampleFromNotebook:
                        'text = "Male"\nprint(type(text), len(text))\nprint(isinstance(42, int), isinstance(text, int))',
                  exampleOutput: "<class 'str'> 4\nTrue False",
                  beginnerGotcha:
                        'Gọi `len(123)` sẽ báo `TypeError` (lỗi sai kiểu dữ liệu) vì một con số không có "độ dài" để đếm như chuỗi. Ngoài ra `isinstance(True, int)` trả về `True` vì trong Python kiểu `bool` được xây dựng dựa trên `int` (`True` là `1`, `False` là `0`).',
                  realWorldLink:
                        "Mở khóa `len(...)` kiểm tra độ dài dòng dữ liệu (`income` C8) và `isinstance(...)` kiểm tra kiểu đầu vào (`us` C16).",
            },
            {
                  id: "u-0-1-2b",
                  unitCode: "0.1.2b",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Hàm toán học dựng sẵn (abs, round, min, max)",
                  signature:
                        "abs(-7) | round(3.14159, 2) | min(a, b) | max(a, b)",
                  meaning: "Thay vì tự viết công thức kiểm tra số âm hay tìm số lớn nhất, Python dựng sẵn 4 hàm tính toán phổ biến:\n• `abs(x)`: trả về **trị tuyệt đối** (bỏ dấu âm, giữ khoảng cách tới `0`, vd `abs(-7)` là `7`).\n• `round(x, ndigits)`: **làm tròn** số `x` đến độ chính xác `ndigits`; khi có `ndigits`, kết quả giữ kiểu số của đầu vào: `round(7, 2)` trả `int` `7`, còn `round(7.0, 2)` trả `float` `7.0`. Nếu bỏ `ndigits`, kết quả luôn là số nguyên gần nhất; ở đúng giữa hai số (`.5`), Python làm tròn về số chẵn gần nhất (banker's rounding).\n• `min(a, b, ...)` và `max(a, b, ...)`: nhận từ 2 giá trị trở lên (hoặc một dãy số) và trả về giá trị **nhỏ nhất** / **lớn nhất**.",
                  why: "Dùng để tính độ lệch không âm, làm tròn chỉ số gọn gàng khi báo cáo và lấy giá trị biên an toàn.",
                  dataMechanism:
                        "1. `abs(-7)` bỏ dấu trừ thành `7`; `round(3.14159, 2)` giữ 2 chữ số thập phân thành `3.14` → dòng 1 in `7 3.14`.\n2. `round(2.5)`: nằm chính giữa `2` và `3`, số chẵn gần nhất là `2`; `round(3.5)`: nằm giữa `3` và `4`, số chẵn gần nhất là `4` → dòng 2 in `2 4`.\n3. `min(4, 9)` chọn `4`, `max(4, 9)` chọn `9` → dòng 3 in `4 9`.",
                  exampleFromNotebook:
                        "print(abs(-7), round(3.14159, 2))\nprint(round(2.5), round(3.5))\nprint(min(4, 9), max(4, 9))",
                  exampleOutput: "7 3.14\n2 4\n4 9",
                  beginnerGotcha:
                        "Rất nhiều người mới nghĩ `round(2.5)` ra `3`. Thực tế Python dùng banker's rounding đưa `.5` về số chẵn gần nhất (`2.5` → `2`, `3.5` → `4`) để tránh làm lệch tổng khi làm tròn hàng loạt.",
                  realWorldLink:
                        "Mở khóa `round(..., 2)` / `round(..., 4)` làm tròn bảng kết quả (`income` C10, C37) và `min(...)`/`max(...)` chuẩn hóa biên.",
            },
            {
                  id: "u-0-1-3",
                  unitCode: "0.1.3",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Toán tử số học (//, %, **)",
                  signature: "code // 100 | val % 1 != 0 | 1024 ** 2",
                  meaning: 'Trong Python, phép chia thông thường `/` **luôn trả về `float`** (ngay cả `6 / 2` cũng thành `3.0`). Khi cần lấy nguyên phần thương, phần dư hoặc lũy thừa, ta dùng 3 toán tử:\n• `//` (**chia lấy phần nguyên**): chia hai số rồi làm tròn **xuống** tới số nguyên gần nhất (ví dụ `2105 // 100` được `21`).\n• `%` (**chia lấy phần dư**): trả về phần còn thừa sau phép chia (ví dụ `25.5 % 1` dư `0.5`). Kết hợp với toán tử so sánh `!=` ("khác"): `(val % 1) != 0` kiểm tra số có phần lẻ thập phân hay không.\n• `**` (**lũy thừa**): `a ** b` là `a` mũ `b` (ví dụ `2 ** 3 = 8`, `1024 ** 2 = 1048576`).',
                  why: "Dùng `//` để gom nhóm mã số theo hàng trăm, `% 1 != 0` để phát hiện số thực có phần lẻ thập phân, và `**` để tính dung lượng bộ nhớ hoặc bình phương.",
                  dataMechanism:
                        '1. `raw_code = 2105` → `2105 // 100` được `21` (vì `2105 = 21 * 100 + 5`) → `group_id = 21`.\n2. `25.5 % 1` dư `0.5`; so sánh `0.5 != 0` ("0.5 có khác 0 không?") → `True` → `has_fraction = True`.\n3. `1024 ** 2` tính `1024 * 1024` → `mem_kb = 1048576`.\n4. `print` in ra `21 True 1048576`.',
                  exampleFromNotebook:
                        "raw_code = 2105\ngroup_id = raw_code // 100\nhas_fraction = (25.5 % 1) != 0\nmem_kb = 1024 ** 2\nprint(group_id, has_fraction, mem_kb)",
                  exampleOutput: "21 True 1048576",
                  beginnerGotcha:
                        "Khác với `/` luôn trả `float`, `//` giữ kiểu `int` nếu cả hai số đều là `int`. Với số âm, `-7 // 2` tính `-3.5` rồi làm tròn **xuống** hướng về âm vô cực thành `-4` (không phải `-3`).",
                  realWorldLink:
                        "Mở khóa `raw_code // 100` gom nhóm ngành (`income` C19), `values % 1 != 0` kiểm tra tuổi (`income` C9) và `1024**2` VRAM (`us` C4).",
            },
            {
                  id: "u-0-1-3b",
                  unitCode: "0.1.3b",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "So sánh giá trị vs Định danh (== vs is)",
                  signature: "a == b vs a is b | x is None | x is not None",
                  meaning: 'Ở bài `0.1.1`, ta biết biến là nhãn dán trỏ tới đối tượng trong RAM. Hai biến khác nhau có thể chứa giá trị giống hệt nhau, hoặc cùng trỏ vào một đối tượng duy nhất:\n• `==` (và phủ định `!=`): so sánh **giá trị bên trong** (ví dụ `5 == 5.0` là `True` vì cùng giá trị 5).\n• `is` (và phủ định `is not`): so sánh **định danh bộ nhớ** — hỏi *"hai nhãn biến có đang trỏ tới cùng một đối tượng duy nhất trong RAM không?"*\n• **Tại sao phải dùng `is None`:** Trong toàn bộ chương trình Python chỉ có **duy nhất một** đối tượng `None`. Vì vậy dùng `x is None` hoặc `x is not None` luôn chính xác tuyệt đối.',
                  why: 'Kiểm tra `x is None` an toàn tuyệt đối và giúp phân biệt rõ "giống giá trị" với "cùng một vật thể trong RAM".',
                  dataMechanism:
                        "1. `x = None` → `x` trỏ vào đối tượng `None` duy nhất → `x is None` trả `True`.\n2. `a = 1000` (`int`) và `b = 1000.0` (`float`) là hai đối tượng khác kiểu trong RAM nhưng mang cùng giá trị số 1000.\n3. `a == b` so sánh giá trị → `True`; `a is b` kiểm tra chúng có phải cùng một đối tượng không → `False`.\n4. `print` in `True True False`.",
                  exampleFromNotebook:
                        "x = None\na = 1000\nb = 1000.0\nprint(x is None, a == b, a is b)",
                  exampleOutput: "True True False",
                  beginnerGotcha:
                        "Dùng `is` / `is not` để kiểm tra `None`, không để so sánh giá trị số hay chuỗi. Việc hai số hoặc chuỗi có cùng định danh có thể phụ thuộc cách triển khai và ngữ cảnh; hãy dùng `==` để so sánh giá trị.",
                  realWorldLink:
                        "Mở khóa mẫu kiểm tra `aug is not None` (`us` C16) và `if x is None:` trong các hàm xử lý dữ liệu.",
            },
            {
                  id: "u-0-1-3c",
                  unitCode: "0.1.3c",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biểu thức Logic & Short-circuiting (and, or, not)",
                  signature: "cond1 and cond2 | cond1 or cond2 | not cond",
                  meaning: 'Khi cần gộp nhiều điều kiện kiểm tra lại với nhau, Python dùng 3 toán tử logic dựa trên tính đúng/sai (**Truthiness**: `False`, `None`, `0`, `""` bị coi là sai/Falsy; số khác `0`, chuỗi khác rỗng, `True` là đúng/Truthy):\n• `not cond`: đảo ngược đúng ↔ sai (`not False` → `True`).\n• `A and B`: đúng khi **cả hai** đều đúng.\n• `A or B`: đúng khi **ít nhất một** vế đúng.\n• **Cơ chế ngắn mạch (Short-circuiting):** Python đọc từ trái sang phải và **dừng ngay lập tức** khi đã biết chắc kết quả, không chạy vế phải nữa:\n  - Với `A and B`: nếu `A` sai → dừng ngay, trả về `A` (không chạy `B`).\n  - Với `A or B`: nếu `A` đúng → dừng ngay, trả về `A` (không chạy `B`).',
                  why: "Cho phép viết biểu thức bảo vệ an toàn trên 1 dòng như `x is not None and (10 / x) > 2`: khi `x` là `None`, Python dừng ngay ở vế trái nên không bị lỗi chia cho `None`.",
                  dataMechanism:
                        '1. `x = None` → kiểm tra `x is not None` cho `False`.\n2. Gặp `and`: vì vế trái đã `False`, Python **ngắn mạch** dừng ngay, không chạy `(10 / x) > 2` (tránh lỗi `TypeError`) → `safe = False`.\n3. `"" or "default_mode"`: vế trái `""` là Falsy nên Python phải đi tiếp sang vế phải và trả về `"default_mode"` → `fallback = "default_mode"`.\n4. `not False` đảo thành `True` → in `False default_mode True`.',
                  exampleFromNotebook:
                        'x = None\nsafe = x is not None and (10 / x) > 2\nfallback = "" or "default_mode"\nprint(safe, fallback, not False)',
                  exampleOutput: "False default_mode True",
                  beginnerGotcha:
                        'Trong Python, `and` và `or` trả về **chính giá trị toán hạng quyết định** (ví dụ `"a" or "b"` trả `"a"` chứ không phải `True`; `"" or "b"` trả `"b"`), chứ không ép mọi kết quả về `bool`.',
                  realWorldLink:
                        "Mở khóa các điều kiện ghép an toàn như `len(row) >= 7 and row[6]` (`income` C8).",
            },
            {
                  id: "u-0-1-4",
                  unitCode: "0.1.4",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Chuỗi (str), Cắt lát (s[a:b]) & Làm sạch (.strip, .isdigit)",
                  signature: "s[0:3] | s.strip() | s.isdigit()",
                  meaning: "Dữ liệu chữ đọc từ file thường dính khoảng trắng thừa hoặc cần trích một phần mã.\n• **Chỉ mục (index) & Cắt lát (slicing):** Mỗi ký tự trong chuỗi `str` có số thứ tự bắt đầu từ **`0`** (`s[0]` là ký tự đầu tiên). Cú pháp `s[start:stop]` cắt lấy đoạn từ vị trí `start` đến **trước `stop`** (không gồm `stop`); viết gọn `s[:2]` nghĩa là từ đầu đến trước vị trí `2`.\n• **Phương thức (method) trên chuỗi:** Khác với hàm `len(s)`, phương thức gắn sau dấu chấm `s.tên(...)`. Vì `str` là kiểu **bất biến (immutable — không sửa trực tiếp được)**, phương thức biến đổi nội dung như `strip()` trả về chuỗi mới; phương thức kiểm tra như `isdigit()` trả về `bool`:\n  - `s.strip()`: xóa khoảng trắng và ký tự xuống dòng thừa ở hai đầu chuỗi.\n  - `s.isdigit()`: trả về `True` nếu chuỗi không rỗng và mọi ký tự đều được Unicode xem là chữ số. Điều này không đảm bảo `int(s)` chấp nhận được mọi chuỗi như vậy; xem lưu ý bên dưới.",
                  why: "Làm sạch khoảng trắng thừa ở nhãn thô và kiểm tra sơ bộ chuỗi trước khi thử chuyển thành số nguyên bằng `int(...)`.",
                  dataMechanism:
                        '1. `raw = "  042  "` có khoảng trắng ở hai đầu.\n2. `clean = raw.strip()` tạo chuỗi mới `"042"` (bỏ khoảng trắng hai đầu).\n3. `"042".isdigit()` kiểm tra từng ký tự `0`, `4`, `2` đều là chữ số → `True`.\n4. `clean[:2]` lấy từ chỉ mục `0` đến trước `2` (vị trí `0` là `"0"`, vị trí `1` là `"4"`) → `"04"`.\n5. `print` in `042 True 04`.',
                  exampleFromNotebook:
                        'raw = "  042  "\nclean = raw.strip()\nprint(clean, clean.isdigit(), clean[:2])',
                  exampleOutput: "042 True 04",
                  beginnerGotcha:
                        'Gọi `raw.strip()` mà quên gán lại (`clean = raw.strip()`) sẽ làm kết quả sạch biến mất vì `raw` gốc không hề thay đổi. Dấu `-` và `.` không phải chữ số nên `"-1".isdigit()` và `"3.5".isdigit()` đều là `False`. Lưu ý: `"²".isdigit()` là `True`, nhưng `int("²")` gây `ValueError`; nếu chỉ chấp nhận chữ số ASCII, kiểm tra thêm `s.isascii()` (kiểm tra mọi ký tự có thuộc bảng ASCII).',
                  realWorldLink:
                        "Mở khóa `row[4].isdigit()` (`income` C8) và làm sạch chuỗi nhãn trong bước tiền xử lý.",
            },
            {
                  id: "u-0-1-4b",
                  unitCode: "0.1.4b",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Định dạng chuỗi với f-string (:, | :.1e | :.2f | :<N)",
                  signature:
                        'f"{val:,}" | f"{lr:.1e}" | f"{acc:.2f}" | f"{name:<10}"',
                  meaning: 'Nếu ghép chữ với số bằng dấu `+` (như `"rows: " + rows`), Python sẽ báo `TypeError` vì không cộng `str` với `int` được. **f-string** (`f"..."`) giải quyết bằng cách đặt chữ `f` trước dấu nháy và nhúng thẳng biến vào trong `{...}`, kèm quy cách định dạng sau dấu `:`:\n• `{val:,}`: tự thêm dấu phẩy ngăn cách hàng nghìn (`270123` → `270,123`).\n• `{lr:.1e}`: hiển thị theo ký hiệu khoa học với 1 chữ số thập phân (`0.0003 = 3.0 × 10⁻⁴` → `3.0e-04`).\n• `{acc:.2f}`: làm tròn hiển thị đúng 2 chữ số sau dấu phẩy (`0.876` → `0.88`).\n• `{name:<5}`: căn lề trái trong khung rộng 5 ký tự (đệm thêm dấu cách ở bên phải cho đủ độ rộng).',
                  why: "In bảng log huấn luyện và báo cáo tổng kết thẳng hàng, dễ đọc với các con số quá lớn hoặc quá nhỏ.",
                  dataMechanism:
                        '1. `rows = 270123`, `lr = 0.0003`, `acc = 0.876`.\n2. `{rows:,}` định dạng thành `"270,123"`.\n3. `{lr:.1e}` định dạng thành `"3.0e-04"`.\n4. `{acc:.2f}` định dạng thành `"0.88"`.\n5. `{\'cat\':<5}` đệm thêm 2 dấu cách bên phải `"cat"` cho đủ 5 ký tự thành `"cat  "`.\n6. Kết quả in ra: `270,123 | lr=3.0e-04 | acc=0.88 | cat  |`.',
                  exampleFromNotebook:
                        "rows = 270123\nlr = 0.0003\nacc = 0.876\nprint(f\"{rows:,} | lr={lr:.1e} | acc={acc:.2f} | {'cat':<5}|\")",
                  exampleOutput: "270,123 | lr=3.0e-04 | acc=0.88 | cat  |",
                  beginnerGotcha:
                        "Quên chữ `f` trước dấu nháy kép sẽ khiến Python in nguyên văn chữ `{rows:,}` như chuỗi thường. Dùng `:,` cho biến kiểu `str` thay vì số sẽ gây `ValueError`.",
                  realWorldLink:
                        'Mở khóa `f"{df.shape[0]:,}"` (`income` C5), `f"lr={lr:.1e}"` (`us` C26) và `f"{name:<18}"` (`us` C48).',
            },
            {
                  id: "u-0-2-1",
                  unitCode: "0.2.1",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Rẽ nhánh if / elif / else & Biểu thức 1 dòng (Ternary)",
                  signature:
                        "if cond1: ... elif cond2: ... else: ... | val = A if cond else B",
                  meaning: 'Chương trình không phải lúc nào cũng chạy thẳng từ trên xuống dưới; ta cần rẽ hướng tùy theo điều kiện dữ liệu.\n• **Cấu trúc `if / elif / else`:** Mỗi nhánh kết thúc bằng dấu `:`, các dòng bên dưới **thụt lề 4 dấu cách** để báo cho Python biết chúng thuộc về nhánh đó.\n  - `if điều_kiện_1:` kiểm tra đầu tiên (dùng các phép so sánh `==`, `!=`, `>=`, `<=`, `>`, `<`).\n  - `elif điều_kiện_2:` (viết tắt của *else if*) chỉ được kiểm tra nếu mọi nhánh phía trên đều sai.\n  - `else:` nhánh dự phòng cuối cùng khi tất cả điều kiện trên đều sai.\n• **Thứ tự từ trên xuống:** Python chọn **duy nhất nhánh đúng đầu tiên** rồi bỏ qua toàn bộ các nhánh còn lại bên dưới.\n• **Biểu thức 1 dòng (Ternary):** `A if cond else B` ("chọn `A` nếu `cond` đúng, ngược lại chọn `B`") giúp gán giá trị gọn trên 1 dòng thay vì viết `if/else` 4 dòng.',
                  why: "Xử lý ngoại lệ mã đặc biệt tách riêng khỏi quy tắc chung và chọn nhanh cấu hình thiết bị chạy động theo điều kiện phần cứng.",
                  dataMechanism:
                        '1. `raw_code = 2500`: kiểm tra `2500 == 9920` (`False`) → bỏ qua nhánh `if`.\n2. Xuống `elif 2500 >= 2100` (`True`) → gán `label = "PREFIX_21+"` và **bỏ qua** nhánh `else`.\n3. `has_gpu = False` → trong `"cuda" if has_gpu else "cpu"`, vì `has_gpu` là `False` nên chọn vế sau `else` → `mode = "cpu"`.\n4. `print` in ra `PREFIX_21+ cpu`.',
                  exampleFromNotebook:
                        'raw_code = 2500\nif raw_code == 9920:\n    label = "SPECIAL_9920"\nelif raw_code >= 2100:\n    label = "PREFIX_21+"\nelse:\n    label = "OTHER"\nhas_gpu = False\nmode = "cuda" if has_gpu else "cpu"\nprint(label, mode)',
                  exampleOutput: "PREFIX_21+ cpu",
                  beginnerGotcha:
                        "Trong chuỗi `if / elif / else`, chỉ duy nhất nhánh đúng **đầu tiên** được chạy (khác với viết nhiều `if` nối tiếp nhau có thể chạy nhiều nhánh). Nếu đặt điều kiện rộng (`>= 2100`) đứng trước điều kiện hẹp (`== 9920`), nhánh hẹp bên dưới sẽ không bao giờ chạy tới!",
                  realWorldLink:
                        'Mở khóa nhánh `if raw_code == 9920:` (`income` C18) và `DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")` (`us` C4).',
            },
            {
                  id: "u-0-2-2",
                  unitCode: "0.2.2",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Vòng lặp for & range()",
                  signature:
                        "for x in seq: ... | for i in range(start, stop, step): ...",
                  meaning: "Nếu cần lặp lại một thao tác 100 lần (như cộng dồn hoặc duyệt từng dòng dữ liệu), ta không thể chép tay 100 dòng code.\n• **Vòng lặp `for`:** Lần lượt lấy từng phần tử trong dãy `seq`, gán vào biến lặp `x` rồi chạy toàn bộ khối lệnh **thụt lề** bên dưới.\n• **Hàm `range(...)` sinh dãy số nguyên:**\n  - `range(stop)`: sinh từ `0` đến **trước `stop`** (vd `range(3)` → `0, 1, 2`).\n  - `range(start, stop)`: sinh từ `start` đến **trước `stop`** (vd `range(1, 4)` → `1, 2, 3`, không gồm `4`).\n  - `range(start, stop, step)`: tăng mỗi bước thêm `step` (vd `range(0, 6, 2)` → `0, 2, 4`).\n• **Phép gán cộng dồn `+=`:** `total += step` là cách viết tắt của `total = total + step`.",
                  why: "Tự động hóa thao tác lặp lại theo số bước biết trước như lặp qua các epoch huấn luyện hoặc duyệt từng dòng dữ liệu.",
                  dataMechanism:
                        "1. `total = 0`, `range(1, 4)` lần lượt sinh `1`, `2`, `3`.\n2. Lượt 1 (`step = 1`): `total` thành `0 + 1 = 1`, in `Step: 1`.\n3. Lượt 2 (`step = 2`): `total` thành `1 + 2 = 3`, in `Step: 2`.\n4. Lượt 3 (`step = 3`): `total` thành `3 + 3 = 6`, in `Step: 3`.\n5. Hết dãy `range(1, 4)` → thoát vòng lặp, in `Total: 6`.",
                  exampleFromNotebook:
                        'total = 0\nfor step in range(1, 4):\n    total += step\n    print("Step:", step)\nprint("Total:", total)',
                  exampleOutput: "Step: 1\nStep: 2\nStep: 3\nTotal: 6",
                  beginnerGotcha:
                        "Trong Python, biến lặp (`step`) vẫn tồn tại bên ngoài thân `for` sau khi vòng lặp kết thúc và giữ giá trị cuối cùng (`3`). `range(1, 5)` dừng ở `4` chứ không bao gồm `5`.",
                  realWorldLink:
                        "Mở khóa vòng lặp duyệt qua các `epoch` huấn luyện (`us` C26) và duyệt qua các dòng file CSV (`income` C8).",
            },
            {
                  id: "u-0-2-2b",
                  unitCode: "0.2.2b",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Vòng lặp while & Điều khiển (break, continue, for...else)",
                  signature:
                        "while cond: ... | break | continue | for ...: ... else:",
                  meaning: "Không phải lúc nào ta cũng biết trước số lần lặp như `for` (ví dụ: lặp đến khi đạt điều kiện dừng). Ta dùng `while` và các lệnh điều khiển luồng lặp:\n• **`while điều_kiện:`** lặp đi lặp lại khối thụt lề **chừng nào điều kiện còn đúng (`True`)**; mỗi lượt xong quay lại kiểm tra lại điều kiện.\n• **`continue`:** bỏ qua phần lệnh còn lại bên dưới của **lượt hiện tại**, nhảy ngay lên đầu vòng lặp sang lượt kế tiếp.\n• **`break`:** **thoát hẳn** khỏi vòng lặp ngay lập tức, không chạy thêm lượt nào nữa.\n• **`for ... else:` (hoặc `while ... else:`):** khối `else:` gắn với vòng lặp **chỉ chạy khi vòng lặp kết thúc bình thường mà KHÔNG gặp `break`**. (Lệnh `pass` là lệnh giữ chỗ rỗng không làm gì, giúp khối thụt lề hợp lệ).",
                  why: "Dùng `continue` để bỏ qua dòng dữ liệu lỗi, `break` để dừng sớm ngay khi mô hình hết cải thiện, và `while` khi chờ điều kiện hội tụ.",
                  dataMechanism:
                        "1. `n = 0`: vào `while n < 4`:\n   - Lượt 1 (`n` thành `1`): không gặp `continue`/`break` → in `while n = 1`.\n   - Lượt 2 (`n` thành `2`): gặp `if n == 2: continue` → bỏ qua `print`, nhảy lên `while`.\n   - Lượt 3 (`n` thành `3`): in `while n = 3`.\n   - Lượt 4 (`n` thành `4`): gặp `if n == 4: break` → thoát hẳn `while`.\n2. Vòng `for ep in range(1, 3)` chạy qua `1`, `2` với `pass` mà không hề gặp `break`, nên khối `else:` phía dưới được chạy và in `for finished without break`.",
                  exampleFromNotebook:
                        'n = 0\nwhile n < 4:\n    n += 1\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print("while n =", n)\nfor ep in range(1, 3):\n    pass\nelse:\n    print("for finished without break")',
                  exampleOutput:
                        "while n = 1\nwhile n = 3\nfor finished without break",
                  beginnerGotcha:
                        'Người mới hay nhầm `for...else` nghĩa là "nếu vòng lặp không chạy lần nào thì vào `else`"; thực chất `else:` chỉ bị bỏ qua khi vòng lặp **bị ngắt bởi `break`**. Dùng `while` mà quên cập nhật biến điều kiện (như `n += 1`) sẽ gây **vòng lặp vô tận** làm treo chương trình.',
                  realWorldLink:
                        "Mở khóa dừng sớm Early Stopping dùng `break` (`us` C26) và bỏ qua dòng trống dùng `continue`.",
            },
            {
                  id: "u-0-3-1",
                  unitCode: "0.3.1",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "list: Chỉ mục, Slicing & Thêm phần tử (.append vs .extend)",
                  signature:
                        "xs[0] | xs[-1] | xs[1:3] | xs.append(x) vs xs.extend(other)",
                  meaning: "Nếu có 100 điểm số, ta không thể tạo 100 biến `s1, s2, ..., s100`. **`list` (danh sách)** đặt trong ngoặc vuông `[...]` cho phép gom nhiều giá trị có thứ tự vào một biến duy nhất và **có thể sửa/thêm/xóa trực tiếp (mutable)**.\n• **Chỉ mục (indexing) & Cắt lát (slicing):**\n  - Đếm từ đầu bắt đầu ở `0` (`xs[0]` là phần tử đầu tiên).\n  - Đếm từ cuối dùng số âm (`xs[-1]` là phần tử cuối cùng).\n  - `xs[start:stop]` cắt ra **một `list` mới** từ `start` đến trước `stop` (`xs[1:]` lấy từ vị trí `1` tới hết).\n• **Thêm phần tử vào cuối — `.append(x)` vs `.extend(other)`:**\n  - `xs.append(x)`: nhét nguyên `x` làm **đúng 1 phần tử mới** ở cuối `xs` (dù `x` là một `list` con).\n  - `xs.extend(other)`: mở hộp `other`, lấy **từng phần tử** bên trong đổ nối tiếp vào cuối `xs`.",
                  why: "Lưu dãy giá trị nhiều phần tử và phân biệt rõ khi nào cần thêm 1 phần tử đơn lẻ (`.append`) với khi nào cần gộp toàn bộ kết quả từ một lô dữ liệu (`.extend`).",
                  dataMechanism:
                        "1. `a = [1]` → `a.append([2, 3])` nhét cả `[2, 3]` thành 1 phần tử → `a` là `[1, [2, 3]]`, `len(a)` là `2`.\n2. `b = [1]` → `b.extend([2, 3])` đổ từng số `2` và `3` vào cuối → `b` là `[1, 2, 3]`, `len(b)` là `3`.\n3. `b[-1]` lấy phần tử cuối là `3`; `b[1:]` cắt từ vị trí `1` tới hết là `[2, 3]`.",
                  exampleFromNotebook:
                        'a = [1]\na.append([2, 3])\nb = [1]\nb.extend([2, 3])\nprint(a, "len:", len(a))\nprint(b, "last:", b[-1], "slice:", b[1:])',
                  exampleOutput:
                        "[1, [2, 3]] len: 2\n[1, 2, 3] last: 3 slice: [2, 3]",
                  beginnerGotcha:
                        "`[1, 2] * 2` tạo `[1, 2, 1, 2]` (nhân bản nối dài danh sách), không phải nhân từng số với 2! Truy cập `xs[len(xs)]` gây `IndexError` vì danh sách dài `N` chỉ có chỉ mục từ `0` đến `N - 1`.",
                  realWorldLink:
                        "Mở khóa `len(row) >= 7 and row[6]` (`income` C8) và `all_preds.extend(...)` (`us` C25).",
            },
            {
                  id: "u-0-3-1b",
                  unitCode: "0.3.1b",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Sắp xếp danh sách: .sort() vs sorted()",
                  signature:
                        "xs.sort(reverse=True) vs new_xs = sorted(xs, reverse=True)",
                  meaning: "Khi cần xếp danh sách tăng dần hoặc giảm dần (thêm tùy chọn `reverse=True`), Python có 2 cách với hành vi bộ nhớ trái ngược nhau:\n• **`xs.sort()`:** Sắp xếp **trực tiếp tại chỗ (in-place)** lên chính danh sách `xs` (làm thay đổi thứ tự bên trong `xs`) và **trả về `None`** (để báo hiệu nó đã sửa xong bản gốc chứ không tạo bản mới).\n• **`sorted(xs)`:** Giữ nguyên `xs` ban đầu không đổi và tạo **một `list` mới** đã sắp xếp (hàm này dùng được cho cả chuỗi, tuple, set).",
                  why: "Chọn đúng giữa tiết kiệm bộ nhớ khi sửa danh sách tại chỗ (`.sort()`) và bảo toàn danh sách gốc khi cần so sánh hoặc dùng lại (`sorted()`).",
                  dataMechanism:
                        "1. `scores = [0.7, 0.9, 0.5]`.\n2. `ranked = sorted(scores, reverse=True)` → tạo list mới `[0.9, 0.7, 0.5]` gán cho `ranked`; `scores` gốc vẫn là `[0.7, 0.9, 0.5]`.\n3. `ret = scores.sort()` → sắp xếp tăng dần ngay trên `scores` thành `[0.5, 0.7, 0.9]`, còn giá trị trả về `ret` là `None`.",
                  exampleFromNotebook:
                        'scores = [0.7, 0.9, 0.5]\nranked = sorted(scores, reverse=True)\nprint("orig:", scores, "ranked:", ranked)\nret = scores.sort()\nprint("after .sort():", scores, "return:", ret)',
                  exampleOutput:
                        "orig: [0.7, 0.9, 0.5] ranked: [0.9, 0.7, 0.5]\nafter .sort(): [0.5, 0.7, 0.9] return: None",
                  beginnerGotcha:
                        "Viết `a = a.sort()` là lỗi kinh điển: `.sort()` sửa xong rồi trả về `None`, phép gán `a = None` sẽ xóa mất tham chiếu tới danh sách và biến `a` thành `None`!",
                  realWorldLink:
                        "Mở khóa `confused_pairs.sort(reverse=True)` (`us` C45) và chuẩn bị cho `sorted(..., key=...)` ở GĐ 1.",
            },
            {
                  id: "u-0-3-1c",
                  unitCode: "0.3.1c",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Hàm tổng hợp trên tập hợp (sum, any, all)",
                  signature: "sum(nums) | any(flags) | all(flags)",
                  meaning: "Thay vì phải viết vòng `for` với biến đếm `total = 0` hay `flag = True` mỗi khi kiểm tra một danh sách, Python có sẵn 3 hàm tổng hợp:\n• `sum(xs)`: cộng tổng tất cả các số trong `xs`.\n• `any(xs)`: duyệt từ trái sang phải, trả về `True` ngay khi gặp **ít nhất một** phần tử Truthy (đúng); nếu toàn bộ đều Falsy thì trả `False`.\n• `all(xs)`: trả về `True` chỉ khi **tất cả** các phần tử đều Truthy; nếu gặp một phần tử Falsy là dừng ngay và trả `False`.",
                  why: "Thay thế các vòng `for` đếm tổng hoặc kiểm tra điều kiện toàn cục chỉ bằng một lời gọi hàm ngắn gọn, rõ nghĩa.",
                  dataMechanism:
                        "1. `losses = [0.2, 0.5, 0.3]` → `sum(losses)` cộng `0.2 + 0.5 + 0.3` ra `1.0`.\n2. `flags = [True, False, True]`:\n   - `any(flags)`: gặp `True` ngay phần tử đầu → trả `True`.\n   - `all(flags)`: gặp `False` ở phần tử thứ 2 → dừng ngay trả `False`.\n3. `print` in `1.0 True False`.",
                  exampleFromNotebook:
                        "losses = [0.2, 0.5, 0.3]\nflags = [True, False, True]\nprint(sum(losses), any(flags), all(flags))",
                  exampleOutput: "1.0 True False",
                  beginnerGotcha:
                        'Với danh sách rỗng `[]`: `any([])` trả về `False` (không có phần tử nào đúng), nhưng `all([])` lại trả về `True` (vì không có phần tử nào sai). Gọi `sum(["a", "b"])` gây `TypeError` vì `sum` chỉ dùng cho số.',
                  realWorldLink:
                        "Mở khóa tính tổng tham số và kiểm tra điều kiện nhanh trên danh sách ở các giai đoạn sau.",
            },
            {
                  id: "u-0-3-1d",
                  unitCode: "0.3.1d",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Chuyển đổi Chuỗi ↔ List (.split & .join)",
                  signature: "s.split(sep) | sep.join(parts)",
                  meaning: "Dữ liệu bảng văn bản (như file CSV) thường lưu nhiều cột trong một dòng chữ cách nhau bởi dấu `,` hoặc `-`. Ta cần tách chuỗi thành `list` để xử lý và ghép lại khi xuất kết quả:\n• **`s.split(sep)`:** Cắt chuỗi `s` tại mỗi chỗ có dấu phân cách `sep`, trả về một `list` các chuỗi con. (Nếu gọi `s.split()` không truyền `sep`, Python tự cắt theo mọi khoảng trắng).\n• **`sep.join(parts)`:** Làm chiều ngược lại: lấy chuỗi phân cách `sep` làm keo dán, nối mọi chuỗi trong `parts` thành **một chuỗi duy nhất**.",
                  why: 'Tách tiền tố mã nghề nghiệp từ nhãn CSV thô (`"MGR - Chief".split("-")[0]`) và ghép danh sách tên cột thành dòng tiêu đề CSV.',
                  dataMechanism:
                        '1. `raw_label = "ENG - Civil"`.\n2. `raw_label.split("-")` cắt tại `"-"` → `["ENG ", " Civil"]`.\n3. `[0]` lấy phần tử đầu `"ENG "`, rồi `.strip()` xóa dấu cách thừa → `prefix = "ENG"`.\n4. `",".join(["AGE", "SEX", "PINCP"])` chèn `","` vào giữa 3 chuỗi → `header = "AGE,SEX,PINCP"`.\n5. `print` in `ENG | AGE,SEX,PINCP`.',
                  exampleFromNotebook:
                        'raw_label = "ENG - Civil"\nprefix = raw_label.split("-")[0].strip()\nheader = ",".join(["AGE", "SEX", "PINCP"])\nprint(prefix, "|", header)',
                  exampleOutput: "ENG | AGE,SEX,PINCP",
                  beginnerGotcha:
                        '`.join()` là phương thức của **chuỗi phân cách** (`",".join(xs)`), không phải của `list` (viết `xs.join(",")` gây `AttributeError`). Nếu trong `xs` có số `int` (như `[1, 2]`), `",".join(xs)` sẽ báo `TypeError` vì chỉ nối được `str`.',
                  realWorldLink:
                        'Mở khóa `raw_label.split("-")[0].strip()` (`income` C18) để gom nhóm mã nghề nghiệp.',
            },
            {
                  id: "u-0-3-2",
                  unitCode: "0.3.2",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "enumerate & zip trong vòng lặp",
                  signature: "enumerate(xs, start=1) | zip(list_a, list_b)",
                  meaning: "Khi dùng `for x in xs:`, ta có giá trị `x` nhưng lại thiếu số thứ tự; hoặc khi cần duyệt cùng lúc 2 danh sách song song, viết `for i in range(len(a)):` rất rườm rà và dễ lệch chỉ số.\n• **`enumerate(xs, start=1)`:** Tự động gắn số thứ tự (mặc định từ `0`, hoặc truyền `start=1`) đi kèm từng phần tử của `xs`, sinh ra từng cặp `(số_thứ_tự, phần_tử)`.\n• **`zip(list_a, list_b)`:** Ghép từng cặp phần tử nằm cùng vị trí từ nhiều danh sách song song (`(a[0], b[0])`, `(a[1], b[1])`...).\n• **Tách cặp ngay trong `for`:** Viết `for idx, lr in enumerate(...)` cho phép tách thẳng 2 giá trị của mỗi cặp vào 2 biến `idx` và `lr` (cơ chế `tuple` và unpacking sẽ học kỹ ở bài `0.3.3`).",
                  why: "Loại bỏ biến đếm `idx += 1` thủ công và duyệt song song nhiều danh sách gọn gàng, an toàn.",
                  dataMechanism:
                        '1. `lrs = [1e-3, 3e-4]` (ký hiệu khoa học của số thực: `1e-3` là `0.001`, `3e-4` là `0.0003`).\n2. `enumerate(lrs, start=1)` sinh cặp `(1, 0.001)` rồi `(2, 0.0003)` → in `1 0.001` và `2 0.0003`.\n3. `zip(["A", "B"], [82, 87])` ghép thành `("A", 82)` và `("B", 87)` → in `A 82` và `B 87`.',
                  exampleFromNotebook:
                        'lrs = [1e-3, 3e-4]\nfor idx, lr in enumerate(lrs, start=1):\n    print(idx, lr)\nfor name, score in zip(["A", "B"], [82, 87]):\n    print(name, score)',
                  exampleOutput: "1 0.001\n2 0.0003\nA 82\nB 87",
                  beginnerGotcha:
                        "Đối tượng do `enumerate` và `zip` trả về hoạt động như băng cassette chạy một chiều — chỉ **duyệt được đúng 1 lượt**: duyệt xong lần 1 thì lần 2 sẽ cạn rỗng (muốn giữ lại dùng nhiều lần phải bọc `list(...)`). Mặc định `zip` dừng theo danh sách ngắn hơn.",
                  realWorldLink:
                        "Mở khóa `enumerate(group_order, start=1)` (`income` C18), `enumerate(tuning_lrs, 1)` (`us` C28), `zip(bars, f1_scores)` (`us` C40) và `zip(x, y)` (`us` C45).",
            },
            {
                  id: "u-0-3-3",
                  unitCode: "0.3.3",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "tuple, Unpacking, Biến bỏ qua _ & isinstance đa kiểu",
                  signature:
                        "shape = (128, 173) | single = (3,) | a, _ = pair | isinstance(x, (int, float))",
                  meaning: "Khi lưu dữ liệu cố định không được phép vô tình thêm/xóa (như tọa độ `(x, y)` hay kích thước ảnh `(cao, rộng)`), ta dùng **`tuple`** (viết bằng ngoặc tròn `(...)`) thay vì `list`.\n• **`tuple` bất biến cấu trúc:** Không có `.append()` hay gán đổi phần tử `t[0] = ...`.\n• **Giải nén (Unpacking):** Gán một `tuple` (hoặc `list`) vào nhiều biến cùng lúc ở vế trái `=`, số biến phải khớp số phần tử.\n• **Biến bỏ qua `_`:** `_` là một tên biến hợp lệ nhưng theo quy ước dùng để hứng giá trị mà ta chủ động bỏ qua không dùng tới.\n• **`isinstance(val, (int, float))`:** Kiểm tra `val` có thuộc **một trong các kiểu** liệt kê trong `tuple` không.",
                  why: "Nhiều hàm trả về đồng thời 2–3 kết quả ghép cặp; dùng unpacking giúp tách biến trực tiếp và dùng `_` để báo rõ giá trị dư cố tình không dùng.",
                  dataMechanism:
                        "1. `single_axis = (3,)` → có dấu phẩy `,` nên Python tạo `tuple` gồm 1 phần tử là `3` (`type` là `<class 'tuple'>`).\n2. `waveform, _ = ([0.1, -0.2], 22050)` → giải nén phần tử đầu `[0.1, -0.2]` vào `waveform` (`len` = `2`), còn `22050` gán vào biến bỏ qua `_`.\n3. `isinstance(3.5, (int, float))` → `3.5` là `float` nên thuộc `(int, float)` → `True`.\n4. `print` in `<class 'tuple'> 2 True`.",
                  exampleFromNotebook:
                        "single_axis = (3,)\nwaveform, _ = ([0.1, -0.2], 22050)\nprint(type(single_axis), len(waveform), isinstance(3.5, (int, float)))",
                  exampleOutput: "<class 'tuple'> 2 True",
                  beginnerGotcha:
                        "Vì ngoặc tròn `(...)` còn dùng để nhóm phép toán như `(3 + 2) * 4`, viết `(3)` chỉ tạo ra số `3` (`int`)! Bắt buộc phải có dấu phẩy cuối `(3,)` mới thành `tuple` 1 phần tử. Ngoài ra `tuple` chỉ cố định khung ngoài: nếu chứa `list` bên trong thì `list` đó vẫn sửa được.",
                  realWorldLink:
                        "Mở khóa `waveform, _ = librosa.load(...)` (`us` C9), `fig, axes = plt.subplots(...)` (`income` C13; `us` C7) và `_, ax = plt.subplots(...)` (`income` C38).",
            },
            {
                  id: "u-0-3-4",
                  unitCode: "0.3.4",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Dictionary cơ bản, Dict lồng nhau & .keys() / .items()",
                  signature:
                        'd["k"] = v | nested[col][code] = val | for k, v in d.items(): ...',
                  meaning: '`list` chỉ tra cứu bằng số thứ tự `0, 1, 2`. Khi muốn tra cứu tức thì bằng tên hoặc mã có ý nghĩa (như `"SEX"` → bảng giải mã giới tính, `1` → `"Male"`), ta dùng **`dict` (từ điển)** lưu các cặp `key: value` trong ngoặc nhọn `{...}`.\n• **Đọc & ghi:** `d[key]` lấy giá trị theo khóa; `d[key] = val` thêm cặp mới hoặc ghi đè nếu `key` đã có.\n• **Dict lồng nhau (nested dict):** Giá trị của một khóa có thể là một `dict` con khác (như `dict_values["SEX"] = {}`), cho phép truy cập 2 tầng `d[khóa_ngoài][khóa_trong]`.\n• **Duyệt `dict`:** `.keys()` trả về các khóa; `.items()` trả về từng cặp `(key, value)` để giải nén thẳng trong vòng `for`.',
                  why: 'Lưu bảng giải mã nhiều cấp như `dict_values["SEX"][1] = "Male"` và duyệt đồng thời cả khóa lẫn giá trị.',
                  dataMechanism:
                        '1. `dict_values = {"SEX": {}}` tạo dict ngoài có khóa `"SEX"` trỏ tới một dict con rỗng `{}`.\n2. `dict_values["SEX"][1] = "Male"` và `[2] = "Female"` điền 2 cặp vào dict con.\n3. `list(dict_values.keys())` cho `[\'SEX\']`.\n4. `for code, label in dict_values["SEX"].items():` lần lượt giải nén `(1, "Male")` và `(2, "Female")` → in `1 -> Male` và `2 -> Female`.',
                  exampleFromNotebook:
                        'dict_values = {"SEX": {}}\ndict_values["SEX"][1] = "Male"\ndict_values["SEX"][2] = "Female"\nprint("keys:", list(dict_values.keys()))\nfor code, label in dict_values["SEX"].items():\n    print(code, "->", label)',
                  exampleOutput: "keys: ['SEX']\n1 -> Male\n2 -> Female",
                  beginnerGotcha:
                        'Truy cập `d["missing"]` khi khóa chưa có, hoặc gán thẳng `d["SEX"][1] = "Male"` khi khóa ngoài `"SEX"` chưa được khởi tạo thành `{}`, đều văng lỗi `KeyError` (lỗi không tìm thấy khóa).',
                  realWorldLink:
                        "Mở khóa `dict_values[row[1]][int(row[4])] = row[6]` (`income` C8) và `dict(enumerate(CLASS_NAMES))` (`us` C6).",
            },
            {
                  id: "u-0-3-4b",
                  unitCode: "0.3.4b",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Truy xuất an toàn: .get() vs .setdefault()",
                  signature:
                        'd.get("k", default) vs d.setdefault("k", default)',
                  meaning: "Để tránh chương trình sập vì `KeyError` khi đọc một khóa có thể vắng mặt trong `dict`, Python cung cấp 2 phương thức an toàn:\n• **`d.get(key, default)` (chỉ đọc):** Nếu `key` có trong `d` → trả về giá trị tương ứng; nếu thiếu → trả về `default` và **giữ nguyên `d` không thay đổi**.\n• **`d.setdefault(key, default)` (đọc + tự tạo nếu thiếu):** Nếu `key` đã có → trả về giá trị đang có; nếu thiếu → **ghi thêm `key: default` vào `d`** rồi trả về chính `default` đó.",
                  why: "Đọc cấu hình tùy chọn an toàn không sợ `KeyError` (`.get`), hoặc tự khởi tạo thùng chứa rỗng `[]`/`{}` trong `dict` ngay lần đầu gặp khóa mới (`.setdefault`).",
                  dataMechanism:
                        '1. `cfg = {"lr": 0.001}`.\n2. `cfg.get("epochs", 10)` không thấy `"epochs"` nên trả `10`, nhưng `cfg` vẫn giữ nguyên `{\'lr\': 0.001}`.\n3. `buf = cfg.setdefault("tags", [])` thấy thiếu `"tags"` nên tạo `"tags": []` trong `cfg` và trả về tham chiếu tới chính chiếc `list` đó gán vào `buf`.\n4. `buf.append("baseline")` thêm `"baseline"` vào chiếc `list` chung đó → `cfg` thành `{\'lr\': 0.001, \'tags\': [\'baseline\']}`.',
                  exampleFromNotebook:
                        'cfg = {"lr": 0.001}\nepochs = cfg.get("epochs", 10)\nprint("after get:", epochs, cfg)\nbuf = cfg.setdefault("tags", [])\nbuf.append("baseline")\nprint("after setdefault:", cfg)',
                  exampleOutput:
                        "after get: 10 {'lr': 0.001}\nafter setdefault: {'lr': 0.001, 'tags': ['baseline']}",
                  beginnerGotcha:
                        'Không truyền đối số thứ 2 cho `.get("missing")` thì mặc định trả về `None`. Ngoài ra, khi gọi `d.setdefault("k", [])`, đối tượng `[]` luôn được tạo trước rồi mới kiểm tra khóa — trong vòng lặp rất lớn nên kiểm tra `if k not in d:` trước để đỡ tốn bộ nhớ.',
                  realWorldLink:
                        "Mở khóa `aug.get(...)` (`us` C16) và `scale_map.get(...)` (`us` C35).",
            },
            {
                  id: "u-0-3-4c",
                  unitCode: "0.3.4c",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Tính chất Hashable (Điều kiện làm key của dict & phần tử set)",
                  signature:
                        'hash("SEX") | hash((1, 2)) | {[1, 2]: "err"} -> TypeError',
                  meaning: "Tại sao `dict` tìm khóa cực nhanh ngay cả khi chứa hàng triệu cặp? Vì bên trong `dict` dùng hàm `hash(x)` biến khóa thành một **mã số nguyên cố định** (giống mã vạch chỉ đúng ngăn chứa trong RAM).\n• **Hashable (băm được):** Một đối tượng chỉ có mã băm cố định suốt vòng đời khi nội dung nó **không thể thay đổi (bất biến)** — gồm `int`, `float`, `str`, `bool`, `None` và `tuple` (chỉ chứa phần tử bất biến).\n• **Unhashable (không băm được):** `list`, `dict`, `set` có thể sửa nội dung sau khi tạo (nếu cho làm khóa, khi sửa nội dung thì mã băm đổi và `dict` sẽ mất dấu ngăn chứa), nên Python **cấm** dùng chúng làm key của `dict` hoặc phần tử của `set`.",
                  why: "Hiểu điều kiện này giúp bạn biết ngay tại sao có thể dùng `(row, col)` (`tuple`) làm khóa cho `dict`, còn `[row, col]` (`list`) thì không.",
                  dataMechanism:
                        '1. `coord_map = {(0, 1): "top-right", "status": "ok"}`: `(0, 1)` là `tuple` chỉ chứa `int` và `"status"` là `str` → đều hashable nên hợp lệ.\n2. `coord_map[(0, 1)]` băm `(0, 1)` tìm ngay `"top-right"`.\n3. `hash("status") != 0` trả về `True` (chứng minh `"status"` có mã băm số nguyên).\n4. Nếu thử `{[0, 1]: "err"}` sẽ văng `TypeError: unhashable type: \'list\'`.',
                  exampleFromNotebook:
                        'coord_map = {(0, 1): "top-right", "status": "ok"}\nprint(coord_map[(0, 1)], hash("status") != 0)',
                  exampleOutput: "top-right True",
                  beginnerGotcha:
                        "Một `tuple` như `([1, 2], 3)` tuy bên ngoài là `tuple` nhưng lại chứa `list` mutable bên trong nên **vẫn không hashable** và không làm key `dict` được.",
                  realWorldLink:
                        "Giải thích triệt để lỗi `TypeError: unhashable type` khi dùng khóa sai kiểu cho `dict` hoặc `set` (`income` C19).",
            },
            {
                  id: "u-0-3-5",
                  unitCode: "0.3.5",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "set (Khử trùng lặp & Phép toán tập hợp)",
                  signature: "empty = set() | A - B | A & B | A | B",
                  meaning: "Khi cần lọc bỏ giá trị trùng lặp hoặc kiểm tra nhóm phần tử nào có mặt ở tập A mà thiếu ở tập B, dùng `list` sẽ rất chậm và dài dòng.\n• **`set` (tập hợp):** Lưu các phần tử **duy nhất** (tự động loại bỏ trùng lặp), **không có thứ tự/chỉ mục**, và mọi phần tử bên trong bắt buộc phải **hashable** (như khóa của `dict`).\n• **Tạo `set`:** Viết `{11, 21}` khi có sẵn phần tử, hoặc `set(...)` để chuyển từ `list`/tạo tập hợp rỗng `set()`.\n• **Phép toán tập hợp:** Hiệu `A - B` (có ở A nhưng không có ở B), giao `A & B` (có ở cả hai), hợp `A | B` (gộp cả hai). Kiểm tra `x in my_set` chạy với thời gian gần như không đổi dù tập lớn hay nhỏ (`O(1)`).",
                  why: "Loại bỏ phần tử trùng lặp và tìm ngay các mã lạ xuất hiện trong dữ liệu thực tế nhưng chưa từng khai báo trong từ điển chuẩn bằng hiệu hai tập hợp.",
                  dataMechanism:
                        "1. `actual = set([11, 21, 99])` tạo tập `{11, 21, 99}`.\n2. `known = {11, 21}`.\n3. Phép hiệu `actual - known` giữ lại các phần tử thuộc `actual` mà không nằm trong `known` → `{99}`.\n4. `print` in `{99}`.",
                  exampleFromNotebook:
                        "actual = set([11, 21, 99])\nknown = {11, 21}\nunknown = actual - known\nprint(unknown)",
                  exampleOutput: "{99}",
                  beginnerGotcha:
                        "Viết `{}` tạo ra **`dict` rỗng**, KHÔNG phải `set` rỗng (`{}.add(1)` báo `AttributeError`). Muốn tạo `set` rỗng bắt buộc viết `set()`. Ngoài ra `set` không có thứ tự nên `s[0]` báo `TypeError`.",
                  realWorldLink:
                        'Mở khóa kiểm tra mã ngành `FOD1P` lạ: `set(df[col].dropna().unique()) - set(table["raw_code"])` (`income` C19).',
            },
            {
                  id: "u-0-3-6",
                  unitCode: "0.3.6",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Mô hình bộ nhớ: Mutable vs Immutable & Tham chiếu biến",
                  signature:
                        "b = a (trỏ cùng vùng nhớ) | str/tuple (immutable) vs list/dict (mutable)",
                  meaning: "Ở bài `0.1.1` ta biết biến là nhãn dán trỏ tới đối tượng trong RAM. Khi gán `b = a`, Python **không sao chép dữ liệu** mà chỉ dán thêm nhãn `b` trỏ tới **cùng một đối tượng** với `a`. Kết quả khi sửa đổi phụ thuộc vào bản chất của đối tượng đó:\n• **Immutable (bất biến):** `int`, `float`, `str`, `tuple` không thể sửa nội dung tại chỗ; phép biến đổi luôn tạo đối tượng mới (nên `y = x; y = y + 1` chỉ dời nhãn `y` sang đối tượng mới, `x` không đổi).\n• **Mutable (khả biến):** `list`, `dict`, `set` cho phép thêm/xóa/sửa trực tiếp nội dung bên trong cùng vùng nhớ đó — nên mọi nhãn khác đang trỏ chung vào nó đều thấy sự thay đổi!",
                  why: "Giải thích vì sao sửa phần tử của `b` sau khi gán `b = a` lại làm `a` bị đổi theo dù ta không hề đụng vào biến `a`.",
                  dataMechanism:
                        "1. `a = [1, 2]` tạo đối tượng list `[1, 2]` trong RAM, dán nhãn `a`.\n2. `b = a` dán thêm nhãn `b` trỏ vào **chính đối tượng list đó**.\n3. `b.append(3)` sửa trực tiếp đối tượng list chung thành `[1, 2, 3]`.\n4. Kiểm tra `a` cũng thấy `[1, 2, 3]`, và `a is b` trả về `True` vì cùng trỏ một đối tượng.",
                  exampleFromNotebook:
                        'a = [1, 2]\nb = a\nb.append(3)\nprint("a:", a, "b:", b, "same:", a is b)',
                  exampleOutput: "a: [1, 2, 3] b: [1, 2, 3] same: True",
                  beginnerGotcha:
                        "Khi học sang Hàm (`0.4`), truyền một `list` hoặc `dict` vào hàm rồi gọi `.append()` (thêm) hoặc `.pop()` (lấy và xóa phần tử) bên trong hàm cũng sẽ sửa thẳng đối tượng gốc bên ngoài!",
                  realWorldLink:
                        "Giải thích bản chất tham chiếu trước khi làm việc với bản sao bảng dữ liệu (`income` C6, C7).",
            },
            {
                  id: "u-0-3-6b",
                  unitCode: "0.3.6b",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Sao chép dữ liệu: Shallow copy (.copy()) vs Deep copy (copy.deepcopy())",
                  signature: "shallow = a.copy() vs deep = copy.deepcopy(a)",
                  meaning: "Khi muốn tách bản sao độc lập cho `list`/`dict` để không làm hỏng bản gốc, ta có 2 mức sao chép (dùng `import copy` để nạp module `copy` dựng sẵn):\n• **Bản sao nông — `a.copy()` (Shallow copy):** Tạo một lớp vỏ ngoài mới, nhưng các `list`/`dict` con lồng bên trong **vẫn trỏ chung vùng nhớ** với bản gốc.\n• **Bản sao sâu — `copy.deepcopy(a)` (Deep copy):** Sao chép đệ quy toàn bộ mọi tầng lồng bên trong, tạo ra các đối tượng con hoàn toàn mới và tách rời 100% khỏi bản gốc.",
                  why: "Ngăn lỗi sửa nhầm cấu hình con lồng nhau giữa các lần chạy thử nghiệm độc lập.",
                  dataMechanism:
                        "1. `orig = [[1, 2]]` (một list ngoài chứa 1 list con `[1, 2]`).\n2. `shallow = orig.copy()` tạo vỏ ngoài mới, nhưng `shallow[0]` vẫn trỏ chung vào list con `[1, 2]` của `orig`.\n3. `deep = copy.deepcopy(orig)` tạo cả vỏ ngoài mới lẫn list con `[1, 2]` mới hoàn toàn.\n4. `shallow[0].append(99)` sửa list con chung → `orig` đổi thành `[[1, 2, 99]]`, còn `deep` vẫn nguyên là `[[1, 2]]`.",
                  exampleFromNotebook:
                        'import copy\norig = [[1, 2]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\nshallow[0].append(99)\nprint("orig:", orig, "deep:", deep)',
                  exampleOutput: "orig: [[1, 2, 99]] deep: [[1, 2]]",
                  beginnerGotcha:
                        "Cắt lát `b = a[:]` cũng chỉ là **shallow copy** giống `a.copy()`, không tách được các `list`/`dict` lồng ở tầng 2 trở vào.",
                  realWorldLink:
                        "Mở khóa tư duy tách bản sao cho `detailed.copy()` (`income` C6, C7) và `spec.clone()` (`us` C11).",
            },
            {
                  id: "u-0-4-1",
                  unitCode: "0.4.1",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Hàm (def), return vs print() & Tham số vs Đối số",
                  signature: "def double(n): return n * 2 | res = double(5)",
                  meaning: "Giả sử bạn cần nhân đôi một con số ở 5 chỗ khác nhau. Nếu chép lại phép tính `x * 2` ở cả 5 nơi, khi muốn đổi thành nhân ba bạn phải đi sửa cả 5 chỗ.\n**Hàm (function)** là cách đặt một cái tên cho đoạn code đó để tái sử dụng.\n• **Cấu trúc `def`:** viết `def double(n):` kết thúc bằng `:`. Các dòng thụt lề bên dưới là **thân hàm** (những lệnh thuộc về hàm).\n• **Định nghĩa vs Chạy hàm:** khi Python đọc qua `def double(n):`, nó chỉ **ghi nhớ** hàm chứ **chưa chạy** thân hàm. Thân hàm chỉ chạy khi bạn gọi `double(5)`.\n• **Tham số (`parameter`) vs Đối số (`argument`):** `n` đặt ở dòng `def` là **tham số** (ô chờ nhận giá trị). `5` truyền vào lúc gọi `double(5)` là **đối số** (giá trị thật đưa vào ô chờ).\n• **`return` vs `print()`:** `return` gửi giá trị kết quả ra khỏi hàm về đúng chỗ vừa gọi để lưu vào biến hoặc tính tiếp. `print()` chỉ in chữ lên màn hình chứ **không trả giá trị về**; hàm không có `return` mặc định trả về `None`.",
                  why: "Giúp gom đoạn code lặp lại vào một nơi duy nhất để dễ sửa và dễ đọc hơn.",
                  dataMechanism:
                        "1. Python đọc `def double(n):` → lưu hàm `double` vào bộ nhớ (chưa chạy thân).\n2. Khi chạy `a = double(5)`: Python nhảy vào thân `double`, gán đối số `5` vào tham số `n` (`n = 5`) → tính `5 * 2 = 10` → gặp `return 10` thì thoát hàm, trả `10` về thay thế cho `double(5)` → `a` nhận `10`.\n3. Khi chạy `b = show(5)` (hàm chỉ gọi `print(5 * 2)`, không có `return`): màn hình in `10`, nhưng hàm kết thúc mà không gửi gì về nên `b` nhận `None`.",
                  exampleFromNotebook:
                        'def double(n):\n    return n * 2\n\ndef show(n):\n    print("In:", n * 2)\n\na = double(5)\nb = show(5)\nprint("a =", a, "| b =", b)',
                  exampleOutput: "In: 10\na = 10 | b = None",
                  beginnerGotcha:
                        "Rất nhiều người mới dùng `print()` thay cho `return` bên trong hàm, dẫn đến biến nhận kết quả bị thành `None` và không cộng trừ tiếp được. Ngoài ra mọi dòng viết sau `return` trong cùng nhánh sẽ không chạy vì hàm thoát ngay tại `return`.",
                  realWorldLink:
                        "Nền tảng để đóng gói các bước xử lý dữ liệu dùng lại nhiều lần.",
            },
            {
                  id: "u-0-4-1a",
                  unitCode: "0.4.2",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Tham số mặc định, Đối số Vị trí (Positional) & Có tên (Keyword)",
                  signature:
                        'def greet(name, punct="!"): ... | greet("An") | greet("An", "?") | greet(punct=".", name="An")',
                  meaning: 'Ở bài trước, **parameter (tham số)** là biến chờ ở dòng `def`, còn **argument (đối số)** là giá trị truyền vào lúc gọi hàm. Khi hàm có từ 2 tham số trở lên như `def greet(name, punct="!"):`, Python ghép đối số vào tham số theo 3 cách:\n• **Default value (giá trị mặc định):** `punct="!"` nghĩa là nếu lúc gọi không truyền giá trị cho `punct`, Python tự lấy `"!"`.\n• **Positional argument (đối số vị trí):** truyền giá trị không ghi tên; Python đếm theo thứ tự từ trái sang phải.\n• **Keyword argument (đối số có tên):** ghi rõ `tên_tham_số=giá_trị`; Python ghép đúng theo tên nên đổi thứ tự vẫn chạy đúng.',
                  why: "Giúp lời gọi đơn giản thật ngắn gọn nhờ giá trị mặc định, còn lời gọi nhiều tùy chọn thì rõ ràng từng tên tham số.",
                  dataMechanism:
                        'Với `def greet(name, punct="!")`:\n• `greet("An")` → `name = "An"`, `punct = "!"` (dùng giá trị mặc định) → `"Hello An!"`.\n• `greet("An", "?")` → `name = "An"`, `punct = "?"` (ghép theo vị trí 1 và 2) → `"Hello An?"`.\n• `greet(punct=".", name="An")` → `name = "An"`, `punct = "."` (ghép theo tên) → `"Hello An."`.',
                  exampleFromNotebook:
                        'def greet(name, punct="!"):\n    print("Hello", name + punct)\n\ngreet("An")\ngreet("An", "?")\ngreet(punct=".", name="An")',
                  exampleOutput: "Hello An!\nHello An?\nHello An.",
                  beginnerGotcha:
                        'Nếu trộn cả hai cách trong một lời gọi, **positional argument bắt buộc đứng trước keyword argument**. Viết `greet(name="An", "?")` sẽ gây `SyntaxError` (lỗi cú pháp — Python dừng ngay trước khi chạy vì sau khi bạn đã chỉ tên `name="An"`, Python không biết giá trị `"?"` đứng trơ trọi phía sau phải đếm vào vị trí nào).',
                  realWorldLink:
                        "Mở khóa cách gọi keyword argument trong `ACSDataSource(...)` (`income` C5) và `librosa.load(..., sr=...)` (`us` C9).",
            },
            {
                  id: "u-0-4-1b",
                  unitCode: "0.4.3",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Bẫy tham số mặc định có thể sửa tại chỗ (buf=[] vs buf=None)",
                  signature: "def f(x, buf=None): if buf is None: buf = []",
                  meaning: "`list` là đối tượng có thể thay đổi nội dung bên trong (**mutable**), và `.append(x)` sửa trực tiếp chính `list` hiện có chứ không tạo `list` mới.\nKhi viết `def add_bad(x, buf=[]):`, Python tạo ra chiếc `list` rỗng `[]` **đúng một lần vào lúc chạy câu lệnh `def`**. Sau đó, mỗi lần gọi hàm mà không truyền `buf`, Python **tái sử dụng lại chính chiếc `list` mặc định đó**.\nCách viết an toàn: đặt mặc định `buf=None`, rồi tạo `buf = []` mới bên trong thân hàm mỗi khi `buf is None`.",
                  why: "Tránh lỗi dữ liệu của lần gọi trước âm thầm dính sang lần gọi sau khi không truyền đối số mặc định.",
                  dataMechanism:
                        "Theo dõi `def add_bad(x, buf=[]): buf.append(x); return buf`:\n1. Lúc chạy `def add_bad`: Python tạo 1 list rỗng `L = []` gắn làm mặc định cho `buf`.\n2. `a = add_bad(1)` (không truyền `buf`): `.append(1)` sửa chính `L` thành `[1]`. Biến `a` nhận tham chiếu trỏ tới `L`.\n3. `b = add_bad(2)` (không truyền `buf`): Python dùng lại chính `L` (đang là `[1]`), `.append(2)` sửa `L` thành `[1, 2]`. Biến `b` cũng trỏ tới `L`!\n4. Kết quả: cả `a` và `b` đều trỏ vào cùng một `L` nên `a` cũng hiển thị `[1, 2]` (đây là thay đổi nội dung của `L`, không phải gán lại biến `a`).\n• Với `print(add_bad(1), add_bad(2))`: cả hai lời gọi chạy xong trước khi `print` hiển thị, nên cả hai cùng in trạng thái cuối `[1, 2]`.",
                  exampleFromNotebook:
                        'def add_bad(x, buf=[]):\n    buf.append(x)\n    return buf\n\na = add_bad(1)\nb = add_bad(2)\nprint("a:", a, "| b:", b)\n\ndef add_safe(x, buf=None):\n    if buf is None:\n        buf = []\n    buf.append(x)\n    return buf\n\nprint("safe:", add_safe(1), add_safe(2))',
                  exampleOutput: "a: [1, 2] | b: [1, 2]\nsafe: [1] [2]",
                  beginnerGotcha:
                        "Không được nhầm rằng Python tạo lại giá trị mặc định ở mỗi lần gọi — nó luôn giữ nguyên đối tượng mặc định được tạo lúc `def`. Đặt `buf=None` rồi tạo `buf = []` bên trong thân hàm đảm bảo mỗi lần gọi thiếu `buf` đều có một list mới.",
                  realWorldLink:
                        "Mở khóa mẫu an toàn `aug = aug if aug is not None else DEFAULT_AUG` (`us` C16).",
            },
            {
                  id: "u-0-4-2",
                  unitCode: "0.4.4",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Phạm vi biến (Local vs Global), global & UnboundLocalError",
                  signature:
                        "total = 10 (module scope) | def f(): total = 5 (local) | global total",
                  meaning: "**Scope (phạm vi tên)** là vùng code nơi một tên có thể được tra cứu.\n• **Local:** tên thuộc về một lần gọi hàm và chỉ dùng trong hàm đó; hai hàm có tên Local `total` riêng biệt thì không ảnh hưởng lẫn nhau.\n• **Module scope:** tên như `total = 10` được gắn ở cấp file/module, bên ngoài hàm. Một hàm có thể đọc tên này nếu không có Local cùng tên; đây không phải biến toàn cục dùng chung cho mọi module.\n• **Phân loại Local và `UnboundLocalError`:** khi biên dịch hàm, Python xét toàn bộ khối hàm. Bất kỳ thao tác nào ràng buộc tên trong đó (như tham số, phép gán, biến đích của `for`, `import` hoặc định nghĩa hàm/lớp) khiến tên đó được xem là Local trong cả hàm, trừ khi có khai báo `global`/`nonlocal`. Vì vậy đọc `total` trước khi Local đó nhận giá trị gây `UnboundLocalError`, thay vì đọc `total` ở module scope.\n• **`global total`:** khai báo rằng tên `total` trong hàm trỏ tới tên ở module scope; cần khai báo này để gán lại tên đó (ví dụ `total += step`). Nó không tạo biến mới, và thường không cần chỉ để đọc biến module.",
                  why: "Giữ các hàm độc lập nhau khi đặt tên biến tạm và hiểu rõ nguyên nhân gây lỗi `UnboundLocalError`.",
                  dataMechanism:
                        "1. **Hai hàm độc lập:** `first()` có `total = 0; total += 5` và `second()` có `total = 0; total += 20` → hai `total` nằm ở hai scope Local riêng nên trả `5` và `20`.\n2. **Local vs Global:** `total = 10` ở ngoài, trong `demo_local()` gán `total = 99` → hàm trả `99`, `total` ở ngoài vẫn là `10`.\n3. **Gây lỗi `UnboundLocalError`:**\n`total = 10`\n`def update():`\n`    print(total)`\n`    total = 5`\n`update()`\n→ Vì có `total = 5` trong thân `update()`, Python phân loại `total` là biến Local cho **cả hàm** `update()`. Khi chạy tới `print(total)`, biến Local `total` chưa được gán giá trị nên báo `UnboundLocalError` (thay vì lấy `total = 10` ở ngoài).\n4. **Dùng `global`:** thêm `global total` trong `bump_global` để sửa trực tiếp biến `total` ở ngoài thành `15`.",
                  exampleFromNotebook:
                        'def first():\n    total = 0\n    total += 5\n    return total\n\ndef second():\n    total = 0\n    total += 20\n    return total\n\ntotal = 10\ndef demo_local():\n    total = 99\n    return total\n\ndef bump_global(step):\n    global total\n    total += step\n\nprint("first/second:", first(), second())\nprint("demo_local/global:", demo_local(), total)\nbump_global(5)\nprint("after bump_global:", total)',
                  exampleOutput:
                        "first/second: 5 20\ndemo_local/global: 99 10\nafter bump_global: 15",
                  beginnerGotcha:
                        "Lạm dụng `global` làm hàm phụ thuộc ngầm vào biến bên ngoài rất khó theo dõi. Thông thường nên truyền giá trị vào qua parameter và trả kết quả mới bằng `return`.",
                  realWorldLink:
                        "Nền tảng kiểm soát biến trong hàm trước khi viết chương trình nhiều hàm.",
            },
            {
                  id: "u-0-4-2b",
                  unitCode: "0.4.5",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Kiểm tra giả định nội bộ với assert",
                  signature: 'assert điều_kiện, "thông báo lỗi"',
                  meaning: "Khi lập trình, ta thường ngầm tin rằng một điều kiện chắc chắn đúng (ví dụ điểm số phải `>= 0` hoặc danh sách không được rỗng) — điều kiện ta tin là đúng đó gọi là **giả định**, và `assert` là lệnh **khẳng định giả định** ngay trong code.\n• Nếu điều kiện đúng (`True`): chương trình đi tiếp bình thường, không làm gì thêm.\n• Nếu điều kiện sai (`False`): Python dừng ngay lập tức và phát sinh lỗi `AssertionError` kèm thông báo giải thích.\n• **Dùng đúng mục đích:** `assert` kiểm tra giả định nội bộ khi phát triển/kiểm thử. Với dữ liệu người dùng hoặc file ngoài, hãy dùng một `if` thông thường; nếu cần báo lỗi, `raise` (chủ động phát sinh ngoại lệ) như `raise ValueError(...)`. `assert` có thể bị bỏ qua khi chạy với `python -O`.",
                  why: "Phát hiện lỗi âm thầm (như danh sách rỗng hoặc giá trị âm vô lý) ngay tại điểm phát sinh thay vì để sai số lan sang nhiều bước sau.",
                  dataMechanism:
                        '`assert score >= 0, "score must be >= 0"`:\n• `score = 8` → `8 >= 0` là `True` → chạy tiếp.\n• `score = -2` → `-2 >= 0` là `False` → dừng ngay với `AssertionError: score must be >= 0`.',
                  exampleFromNotebook:
                        'def calc_average(scores):\n    assert len(scores) > 0, "scores cannot be empty"\n    return sum(scores) / len(scores)\n\nprint(calc_average([8, 9, 10]))',
                  exampleOutput: "9.0",
                  beginnerGotcha:
                        "Tuyệt đối không dùng `assert` để chặn dữ liệu nhập sai từ người dùng ngoài: khi chạy Python với cờ tối ưu `python -O`, toàn bộ các dòng `assert` sẽ bị bỏ qua hoàn toàn!",
                  realWorldLink:
                        "Mở khóa kiểm tra giả định kích thước batch/mảng dữ liệu ở `GĐ 2` và `GĐ 8`.",
            },
            {
                  id: "u-0-4-3",
                  unitCode: "0.4.6",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đệ quy nhập môn (Recursion, Base Case & Call Stack)",
                  signature:
                        "def sum_to(n): if n <= 0: return 0; return n + sum_to(n - 1)",
                  meaning: 'Bình thường ta tính tổng `1 + 2 + 3` bằng vòng `for`. Một cách nghĩ khác là: tổng tới `3` bằng `3 + (tổng tới 2)`, tổng tới `2` bằng `2 + (tổng tới 1)`, và tổng tới `0` bằng `0`.\n**Đệ quy (Recursion)** là kỹ thuật một hàm tự gọi lại chính nó trên phiên bản bài toán nhỏ hơn:\n• **Base Case (điều kiện dừng):** trường hợp nhỏ nhất có đáp án ngay, **không gọi lại** nữa (vd `n <= 0` trả về `0`).\n• **Recursive Case (bước gọi lại):** tách 1 phần nhỏ và gọi lại hàm với bài toán nhỏ hơn (`n + sum_to(n - 1)`) để tiến dần tới Base Case.\n• **Call Stack (ngăn xếp lời gọi):** mỗi lần gọi hàm, Python xếp thêm một "khung nhớ tạm" ghi lại giá trị `n` của lượt đó; khi chạm Base Case, Python mới lần lượt trả kết quả ngược từ trên xuống dưới.',
                  why: "Giúp biểu diễn tự nhiên các bài toán mà bước lớn được định nghĩa ngay từ phiên bản nhỏ hơn của chính nó (như tính giai thừa, duyệt thư mục nhiều tầng).",
                  dataMechanism:
                        "Theo dõi `sum_to(3)`:\n1. Gọi `sum_to(3)` → chờ `3 + sum_to(2)` (xếp khung `n=3`).\n2. Gọi `sum_to(2)` → chờ `2 + sum_to(1)` (xếp khung `n=2`).\n3. Gọi `sum_to(1)` → chờ `1 + sum_to(0)` (xếp khung `n=1`).\n4. Gọi `sum_to(0)` → chạm Base Case trả `0`.\n5. Trả ngược về: `1 + 0 = 1` → `2 + 1 = 3` → `3 + 3 = 6`.",
                  exampleFromNotebook:
                        'def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint("sum_to(3) =", sum_to(3))\nprint("sum_to(4) =", sum_to(4))',
                  exampleOutput: "sum_to(3) = 6\nsum_to(4) = 10",
                  beginnerGotcha:
                        "Nếu thiếu Base Case hoặc gọi lại không thu nhỏ bài toán (vd viết `sum_to(n)` thay vì `sum_to(n - 1)`), hàm gọi mãi không dừng làm đầy Call Stack và báo `RecursionError: maximum recursion depth exceeded` (mặc định ~1000 tầng).",
                  realWorldLink:
                        "Nền tảng tư duy phân rã bài toán và duyệt cấu trúc cây quyết định (`income` C39) hoặc thư mục lồng nhiều cấp.",
            },
            {
                  id: "u-0-4-4",
                  unitCode: "0.4.7",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Ngoại lệ (Exception): Lỗi lúc chạy & try / except",
                  signature: "try: val = int(raw) except ValueError: val = 0",
                  meaning: 'Python biểu diễn lỗi bằng các **ngoại lệ (exceptions)**. `SyntaxError` là ngoại lệ được phát hiện khi Python phân tích cú pháp (ví dụ quên dấu `:`), trước khi phần code sai được thực thi; `ValueError` có thể phát sinh lúc chạy, chẳng hạn `int("abc")`. Nếu không được xử lý, ngoại lệ sẽ làm chương trình dừng tại điểm lỗi.\n• **`try:`** bọc đoạn code có nguy cơ phát sinh lỗi.\n• **`except TenLoi:`** đón bắt đúng loại lỗi đó để xử lý dự phòng mà không sập chương trình.',
                  why: "Giúp chương trình không bị dừng đột ngột khi gặp một dòng dữ liệu nhập sai định dạng.",
                  dataMechanism:
                        'Với `raw = "abc"`:\n1. Vào khối `try:` chạy `int("abc")` → phát sinh `ValueError`.\n2. Python dừng phần còn lại của `try:`, nhảy ngay sang khối `except ValueError:` gán `num = -1`.\n3. Chương trình chạy tiếp bình thường xuống dòng `print(num)`.',
                  exampleFromNotebook:
                        'raw = "abc"\ntry:\n    num = int(raw)\nexcept ValueError:\n    print("Invalid number, using fallback")\n    num = -1\nprint("Result:", num)',
                  exampleOutput: "Invalid number, using fallback\nResult: -1",
                  beginnerGotcha:
                        "Viết `except:` trần (không ghi tên lỗi) sẽ nuốt luôn cả lỗi gõ sai tên biến (`NameError`) lẫn thao tác nhấn `Ctrl+C` dừng chương trình. Luôn ghi rõ tên lỗi cần bắt (như `ValueError`).",
                  realWorldLink:
                        "Nền tảng xử lý dữ liệu bẩn an toàn trước khi kết hợp `raise`, `else` và `finally`.",
            },
            {
                  id: "u-0-4-4c",
                  unitCode: "0.4.8",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Chủ động báo lỗi (raise) & Nhánh else / finally",
                  signature:
                        'raise ValueError("...") | try: ... except ...: ... else: ... finally: ...',
                  meaning: "`ValueError` là loại ngoại lệ dùng khi kiểu dữ liệu đúng nhưng **giá trị không hợp lệ** (vd tuổi bằng `-5`).\n• **`raise`:** lập trình viên chủ động phát sinh lỗi ngay lập tức để ngăn dữ liệu sai đi tiếp vào tính toán.\n• **`else:`** trong khối `try/except` chỉ chạy khi khối `try` **thành công không có lỗi**.\n• **`finally:`** **luôn luôn chạy** ở cuối cùng dù `try` thành công hay bị nhảy vào `except` — rất hữu ích cho công việc dọn dẹp (như đóng kết nối hoặc ghi nhận kết thúc).",
                  why: "Ngăn dữ liệu vô lý gây sai lệch kết quả âm thầm và bảo đảm bước dọn dẹp luôn được thực thi.",
                  dataMechanism:
                        "• Khi `age = -5`: `if age < 0:` chạy `raise ValueError(...)` → nhảy vào `except` → bỏ qua `else` → cuối cùng chạy `finally`.\n• Khi `age = 20`: `try` không lỗi → bỏ qua `except` → chạy `else` → cuối cùng chạy `finally`.",
                  exampleFromNotebook:
                        'def check_age(age):\n    try:\n        if age < 0:\n            raise ValueError("age cannot be negative")\n    except ValueError as err:\n        print("Error:", err)\n    else:\n        print("Valid age:", age)\n    finally:\n        print("Check finished")\n\ncheck_age(-5)\ncheck_age(20)',
                  exampleOutput:
                        "Error: age cannot be negative\nCheck finished\nValid age: 20\nCheck finished",
                  beginnerGotcha:
                        "Nhầm `else:` của `try` với `finally:`: `else:` chỉ chạy khi **không có lỗi**, còn `finally:` chạy trong **mọi trường hợp** (kể cả khi có lỗi hoặc gặp `return`).",
                  realWorldLink:
                        "Mở khóa `raise ValueError(...)` (`income` C19) để chặn mã nghề nghiệp lạ ngay lúc nạp dữ liệu.",
            },
            {
                  id: "u-0-4-5c",
                  unitCode: "0.4.9",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Khái niệm File, Folder (Thư mục) & Path (Đường dẫn)",
                  signature:
                        "data/notes.txt (tương đối) vs C:/Users/name/data/notes.txt (tuyệt đối)",
                  meaning: '• **File (tệp):** nơi lưu trữ dữ liệu lâu dài trên ổ đĩa (như file chữ `.txt`, bảng `.csv`, âm thanh `.wav`), không bị mất khi tắt chương trình.\n• **Folder / Directory (thư mục):** ngăn chứa dùng để sắp xếp các file và thư mục con.\n• **Path (đường dẫn):** chuỗi chỉ vị trí của một file/thư mục trên máy.\n  - **Đường dẫn tương đối (relative):** tính từ thư mục hiện tại đang chạy code (vd `"data/train.csv"`).\n  - **Đường dẫn tuyệt đối (absolute):** ghi đủ từ gốc ổ đĩa (vd `"C:/project/data/train.csv"` hoặc `"/home/user/data/train.csv"`).',
                  why: "Chương trình Python không tự đoán file nằm ở đâu trên ổ cứng — phải có đường dẫn đúng thì mới mở đọc hoặc ghi lưu được.",
                  dataMechanism:
                        'Thư mục hiện tại là `project/` chứa thư mục con `data/` và file `data/users.csv` → đường dẫn tương đối `"data/users.csv"` trỏ đúng tới file đó.',
                  exampleFromNotebook:
                        'rel_path = "data/users.csv"\nabs_hint = "/content/project/data/users.csv"\nprint("relative:", rel_path)\nprint("absolute:", abs_hint)',
                  exampleOutput:
                        "relative: data/users.csv\nabsolute: /content/project/data/users.csv",
                  beginnerGotcha:
                        'Windows dùng dấu `\\` còn Linux/macOS dùng dấu `/`. Nếu tự nối chuỗi bằng `+ "\\\\"` hoặc `+ "/"` rất dễ hỏng khi chuyển máy; vì vậy Python có `pathlib` và `os.path` để xử lý tự động.',
                  realWorldLink:
                        "Nền tảng bắt buộc trước khi dùng `Pathlib`, `open()`, `os.path`, `csv` và `json`.",
            },
            {
                  id: "u-0-4-5",
                  unitCode: "0.4.10",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Pathlib: Ghép đường dẫn & Tạo thư mục (Path, /, .mkdir)",
                  signature:
                        'Path("data") / "sub" | Path("a/b").mkdir(parents=True, exist_ok=True)',
                  meaning: "`Path` (từ module `pathlib`) biến đường dẫn thành một **đối tượng thông minh** thay vì chuỗi chữ bình thường.\n• **Toán tử `/`:** khi đứng cạnh `Path`, dấu `/` **không phải phép chia số học**, mà là phép nối thêm thư mục con hoặc tên file đúng chuẩn của từng hệ điều hành (Windows lẫn Linux).\n• **`.name` và `.parent`:** lấy tên mục cuối cùng và đường dẫn thư mục cha chứa nó.\n• **`.mkdir(parents=True, exist_ok=True)`:** tạo thư mục mới; `parents=True` tự tạo luôn các thư mục cha còn thiếu, `exist_ok=True` không báo lỗi nếu thư mục đã có sẵn.",
                  why: "Tránh lỗi dấu gạch chéo khi chạy khác hệ điều hành và tránh lỗi `FileExistsError` / `FileNotFoundError` khi tạo thư mục lưu kết quả.",
                  dataMechanism:
                        '`out_dir = Path("out") / "cache"` → tạo đối tượng đường dẫn `out/cache`; gọi `.mkdir(parents=True, exist_ok=True)` → tạo thư mục `out` rồi `out/cache`, chạy lại lần 2 vẫn êm.',
                  exampleFromNotebook:
                        'from pathlib import Path\nout_dir = Path("out") / "cache"\nout_dir.mkdir(parents=True, exist_ok=True)\nprint("name:", out_dir.name, "| parent:", out_dir.parent)',
                  exampleOutput: "name: cache | parent: out",
                  beginnerGotcha:
                        'Gọi `.mkdir()` không truyền `exist_ok=True` sẽ báo `FileExistsError` ngay ở lần chạy thứ 2. Thử dùng `/` giữa hai chuỗi thường (`"out" / "cache"`) cũng gây `TypeError` — ít nhất vế trái phải là `Path(...)`.',
                  realWorldLink:
                        "Mở khóa `Path.mkdir(parents=True, exist_ok=True)` (`income` C18, C19, C31) và ghép `Path` lưu cache (`us` C13).",
            },
            {
                  id: "u-0-4-6",
                  unitCode: "0.4.11",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc & Ghi File văn bản (open, File Object, r/w/a & encoding)",
                  signature:
                        'f = open(path, mode, encoding="utf-8") | f.write(...) | f.read() | f.close()',
                  meaning: '`open(path, mode, encoding=...)` mở một tệp trên đĩa và trả về một **File Object** (đối tượng kết nối để đọc/ghi dữ liệu và nhớ vị trí đang đọc).\n• **Mode `"w"` (write):** mở để ghi mới (tạo tệp nếu chưa có, **xóa trắng nội dung cũ** nếu tệp đã tồn tại).\n• **Mode `"a"` (append):** ghi nối thêm vào cuối tệp cũ.\n• **Mode `"r"` (read):** chỉ đọc; báo `FileNotFoundError` nếu tệp chưa tồn tại.\n• **`encoding="utf-8"` / `"utf-8-sig"`:** quy định bảng mã ký tự (`utf-8-sig` tự bỏ ký tự ẩn BOM ở đầu file CSV xuất từ Excel).\n• **Con trỏ đọc & EOF:** khi đọc `f.read()`, con trỏ di chuyển từ đầu đến cuối file (EOF), nên đọc tiếp lần 2 sẽ nhận chuỗi rỗng `""`. Sau khi dùng xong phải gọi `f.close()`.',
                  why: "Lưu kết quả lâu dài xuống ổ đĩa và đọc lại đúng chữ tiếng Việt không lỗi font.",
                  dataMechanism:
                        '1. `f = open("demo.txt", "w")` → file thành rỗng → `f.write("A")` → file chứa `"A"` → `f.close()`.\n2. `f = open("demo.txt", "a")` → `f.write("B")` → nối cuối thành `"AB"` → `f.close()`.\n3. `f = open("demo.txt", "r")` → `f.read()` đọc `"AB"`, gọi tiếp `f.read()` lần 2 trả `""` (độ dài `0`, vì đã chạm EOF) → `f.close()`.',
                  exampleFromNotebook:
                        'f = open("demo_log.txt", "w", encoding="utf-8")\nf.write("A")\nf.close()\n\nf = open("demo_log.txt", "a", encoding="utf-8")\nf.write("B")\nf.close()\n\nf = open("demo_log.txt", "r", encoding="utf-8")\nprint("read 1:", f.read())\nprint("read 2 len:", len(f.read()))\nf.close()',
                  exampleOutput: "read 1: AB\nread 2 len: 0",
                  beginnerGotcha:
                        'Mở tệp bằng `"w"` sẽ **xóa trắng toàn bộ dữ liệu cũ** ngay lúc mở! Nếu quên `f.close()` khi ghi, dữ liệu có thể chưa kịp đẩy hết xuống ổ đĩa.',
                  realWorldLink:
                        "Nền tảng bắt buộc trước khi dùng khối `with open(...)` ở bài kế tiếp và đọc dictionary CSV (`income` C8).",
            },
            {
                  id: "u-0-4-4b",
                  unitCode: "0.4.12",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Context Manager (with ... as ...): Tự động đóng File an toàn",
                  signature:
                        'with open(path, mode, encoding="utf-8") as f: ...',
                  meaning: "Ở bài trước, ta phải tự gọi `f.close()` sau khi `open()`. Nhưng nếu code ở giữa gặp lỗi, dòng `f.close()` bên dưới sẽ bị bỏ qua khiến file bị khóa hoặc rò rỉ tài nguyên (muốn an toàn phải bọc `try ... finally: f.close()` khá dài).\n**Context Manager (`with`)** giải quyết gọn vấn đề đó: `with open(...) as f:` mở file gắn vào biến `f` lúc vào khối thụt lề, và **tự động đóng file** ngay khi thoát khỏi khối thụt lề — kể cả khi bên trong có lỗi hay `return` sớm.",
                  why: "Đảm bảo tài nguyên luôn được đóng dọn sạch sẽ mà không cần viết `try/finally` lặp đi lặp lại.",
                  dataMechanism:
                        '1. Vào dòng `with open("notes.txt", "w") as f:` → mở file gắn vào `f` (`f.closed` là `False`).\n2. Chạy các dòng thụt lề bên trong (`f.write("ready")`).\n3. Hết khối thụt lề (hoặc gặp lỗi) → Python tự gọi đóng `f` ngay lập tức (`f.closed` thành `True`).',
                  exampleFromNotebook:
                        'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("ready")\n    print("inside closed?", f.closed)\n\nprint("outside closed?", f.closed)',
                  exampleOutput: "inside closed? False\noutside closed? True",
                  beginnerGotcha:
                        "Biến `f` vẫn còn tồn tại ngoài khối `with`, nhưng luồng file bên trong đã đóng — nếu cố gọi `f.read()` hoặc `f.write()` ở ngoài khối `with` sẽ báo `ValueError: I/O operation on closed file`.",
                  realWorldLink:
                        "Mở khóa `with open(...)` (`income` C8) và chuẩn bị cho `with torch.no_grad():` (`us` C48).",
            },
            {
                  id: "u-0-4-5b",
                  unitCode: "0.4.13",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Công cụ đường dẫn cổ điển: os.path & os.environ.get",
                  signature:
                        'os.path.join(...) | os.path.splitext/basename/exists | os.environ.get("KEY", default)',
                  meaning: 'Trước khi có `pathlib`, Python dùng module `os.path` để xử lý đường dẫn dạng chuỗi `str`:\n• `os.path.join(dir, file)` ghép thư mục và tên file theo đúng dấu ngăn cách của hệ điều hành.\n• `os.path.splitext(p)` tách phần tên gốc và phần đuôi mở rộng thành cặp `(stem, ext)`.\n• `os.path.basename(p)` lấy tên file cuối cùng trong đường dẫn.\n• `os.path.exists(p)` trả về `True`/`False` kiểm tra file hoặc thư mục có tồn tại trên đĩa không.\n• *(Mở rộng cho môi trường chạy)* `os.environ.get("KEY", default)` đọc biến cấu hình hệ thống của máy tính, trả `default` nếu biến đó chưa được đặt.',
                  why: "Nhiều dự án và thư viện ML/DL vẫn dùng `os.path` để nối đường dẫn cache, tách đuôi `.wav` và đọc thư mục hệ thống như `LOCALAPPDATA`.",
                  dataMechanism:
                        '`p = os.path.join("fold1", "dog.wav")` → `"fold1/dog.wav"` (hoặc `\\\\` trên Windows) → `os.path.splitext(p)` tách `("fold1/dog", ".wav")` → `os.path.basename(p)` lấy `"dog.wav"`.',
                  exampleFromNotebook:
                        'import os\np = os.path.join("fold1", "dog.wav")\nstem, ext = os.path.splitext(p)\nname = os.path.basename(p)\nlocal_dir = os.environ.get("MISSING_ENV", ".")\nprint(stem, "|", ext, "|", name, "|", local_dir)',
                  exampleOutput:
                        "fold1/dog | .wav | dog.wav | .  # Linux/macOS; trên Windows dấu ngăn cách là fold1\\dog",
                  beginnerGotcha:
                        '`os.path.splitext("a.tar.gz")` chỉ tách ở dấu chấm **cuối cùng** thành `("a.tar", ".gz")`. Đọc `os.environ["KEY"]` trực tiếp sẽ báo `KeyError` nếu biến chưa đặt, nên luôn dùng `.get("KEY", default)`.',
                  realWorldLink:
                        "Mở khóa `os.environ.get`, `os.path.join`, `os.path.exists`, `os.path.splitext` (`us` C4, C13, C48, C49).",
            },
            {
                  id: "u-0-4-6b",
                  unitCode: "0.4.14",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc bảng dữ liệu CSV với csv.reader",
                  signature: "reader = csv.reader(f) | for row in reader: ...",
                  meaning: '**CSV (Comma-Separated Values)** là định dạng tệp văn bản lưu bảng dữ liệu: mỗi dòng là **một hàng**, các cột trong hàng thường cách nhau bởi dấu phẩy `,`.\nNếu tự cắt dòng bằng `line.split(",")`, một ô chữ chứa dấu phẩy như `"Male, Adult"` sẽ bị cắt nhầm làm đôi thành 2 cột!\n`csv.reader(f)` nhận một **file object** đang mở và đọc từng hàng thành `list[str]`, tự hiểu cặp ngoặc kép `""` để giữ nguyên dấu phẩy nằm bên trong một ô.',
                  why: "Đọc chuẩn xác các bảng danh mục và dữ liệu CSV thực tế mà không bị lệch cột khi nội dung ô có chứa dấu phẩy.",
                  dataMechanism:
                        "Dòng CSV `SEX,1,\"Male, Adult\"`:\n• Dùng `.split(\",\")` → `['SEX', '1', '\"Male', ' Adult\"']` (sai thành 4 cột!).\n• Dùng `csv.reader(f)` → `['SEX', '1', 'Male, Adult']` (đúng 3 cột).",
                  exampleFromNotebook:
                        'import csv\nwith open("dict_sample.csv", "w", encoding="utf-8", newline="") as f:\n    f.write(\'SEX,1,"Male, Adult"\\n\')\n\nwith open("dict_sample.csv", "r", encoding="utf-8") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row, "cols:", len(row))',
                  exampleOutput: "['SEX', '1', 'Male, Adult'] cols: 3",
                  beginnerGotcha:
                        'Trên Windows, khi mở file cho module `csv` nên truyền `newline=""` vào `open(...)` để tránh bị thêm dòng trống thừa. Nếu file CSV xuất từ Excel, thêm `encoding="utf-8-sig"` để không bị dính ký tự lạ `\\ufeff` ở cột đầu tiên.',
                  realWorldLink:
                        "Mở khóa `csv.reader(f)` đọc Data Dictionary CSV (`income` C8).",
            },
            {
                  id: "u-0-4-6c",
                  unitCode: "0.4.15",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc & Ghi JSON (json.dump/load vs json.dumps/loads)",
                  signature:
                        "json.dump(obj, f) / json.load(f) vs json.dumps(obj) / json.loads(s)",
                  meaning: '**JSON** là định dạng văn bản chuẩn để lưu và trao đổi dữ liệu có cấu trúc (nhìn rất giống `dict` và `list` trong Python, nhưng chỉ là **chuỗi chữ thuần** với khóa luôn dùng nháy kép `""`). Để xử lý bằng code Python, ta cần chuyển qua lại giữa **chuỗi/file JSON** và **đối tượng Python (`dict`/`list`)**:\n• **Cặp không có `s` (`dump` / `load`):** làm việc trực tiếp với **file object** (`json.dump(cfg, f)` ghi xuống file; `json.load(f)` đọc từ file).\n• **Cặp có `s` (`dumps` / `loads`, `s` = string):** làm việc với **chuỗi `str`** (`json.dumps(cfg)` đổi `dict` → chuỗi JSON; `json.loads(text)` đổi chuỗi JSON → `dict`).',
                  why: "Lưu cấu hình thử nghiệm, tham số mô hình ra file `.json` hoặc gửi nhận dữ liệu giữa các chương trình khác nhau.",
                  dataMechanism:
                        '• `text = json.dumps({"lr": 0.001})` → `\'{"lr": 0.001}\'` (kiểu `str`, không tra cứu `text["lr"]` được).\n• `cfg = json.loads(text)` → `{"lr": 0.001}` (kiểu `dict`, đọc được `cfg["lr"]`).\n• Với file: dùng `json.dump(cfg, f)` để ghi và `json.load(f)` để đọc lại.',
                  exampleFromNotebook:
                        'import json\ncfg = {"lr": 0.001, "epochs": 30}\ntext = json.dumps(cfg)\nparsed = json.loads(text)\nprint("text type:", type(text).__name__, "| epochs:", parsed["epochs"])\n\nwith open("cfg.json", "w", encoding="utf-8") as f:\n    json.dump(cfg, f)\nwith open("cfg.json", "r", encoding="utf-8") as f:\n    loaded = json.load(f)\nprint("from file:", loaded)',
                  exampleOutput:
                        "text type: str | epochs: 30\nfrom file: {'lr': 0.001, 'epochs': 30}",
                  beginnerGotcha:
                        "Nhầm `json.load(text)` (đưa chuỗi vào hàm đọc file) sẽ báo `AttributeError: 'str' object has no attribute 'read'`; ngược lại `json.loads(f)` (đưa file vào hàm đọc chuỗi) sẽ báo `TypeError`.",
                  realWorldLink:
                        "Mở khóa `json.dumps(...)` xuất kết quả cấu hình (`income` C33) và lưu metadata thử nghiệm.",
            },
      ],
      mcqs: [
            {
                  id: "q-0-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1"],
                  prompt: "Đoạn code sau in ra kết quả nào?",
                  codeSnippet:
                        'a = bool("0")\nb = bool("")\nc = int(3.9)\nprint(a, b, c)',
                  options: [
                        "True False 3",
                        "False False 4",
                        "True True 3",
                        "False True 4",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Chuỗi `"0"` không rỗng nên `bool("0")` là `True` (nhiều bạn nhầm `"0"` là `0` nên chọn `False`), chuỗi rỗng `""` cho `False`, còn `int(3.9)` cắt bỏ phần thập phân thành `3` chứ không làm tròn lên `4`.',
            },
            {
                  id: "q-0-1-1-b",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-1-1"],
                  prompt: "Đoạn code khởi tạo mốc tìm giá trị mất mát thấp nhất dưới đây có lỗi logic ở đâu?",
                  codeSnippet:
                        "best_loss = 0.0\ncurrent_loss = 0.25\nis_better = current_loss < best_loss\nprint(is_better)",
                  options: [
                        "Tên biến `best_loss` phải đặt theo chuẩn viết hoa toàn bộ",
                        "Khởi tạo `best_loss = 0.0` nên `current_loss < best_loss` luôn sai",
                        "Không thể so sánh hai biến kiểu `float` bằng toán tử `<`",
                        "Phải ép `0.25` thành `int` trước khi so sánh nhỏ hơn",
                  ],
                  correctIndex: 1,
                  explanation:
                        'Giá trị `loss` luôn dương nên so với mốc `0.0` sẽ không bao giờ nhỏ hơn; cần khởi tạo bằng `float("inf")` để lần so sánh đầu tiên luôn là `True`.',
            },
            {
                  id: "q-0-1-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2", "u-0-1-2b"],
                  prompt: "Kết quả in ra của hai lời gọi `round` và `len` dưới đây là gì?",
                  codeSnippet: 'print(round(2.5), round(3.5), len("Data"))',
                  options: ["3 3 4", "3 4 4", "2 4 4", "2 3 4"],
                  correctIndex: 2,
                  explanation:
                        'Python dùng banker\'s rounding đưa `.5` về số chẵn gần nhất nên `round(2.5)` ra `2` (không phải `3` như làm tròn thông thường), `round(3.5)` ra `4`, và `"Data"` có 4 ký tự.',
            },
            {
                  id: "q-0-1-3-a",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3"],
                  prompt: "Giá trị của `group_key` và `has_decimal` sau khi chạy là bao nhiêu?",
                  codeSnippet:
                        "raw_code = 2105\ngroup_key = raw_code // 100\nhas_decimal = (24.0 % 1) != 0\nprint(group_key, has_decimal)",
                  options: ["5 True", "21 True", "21.05 False", "21 False"],
                  correctIndex: 3,
                  explanation:
                        "`2105 // 100` chia lấy phần nguyên ra `21` (khác `/` ra `21.05` và `%` ra phần dư `5`), còn `24.0 % 1` cho `0.0` nên `!= 0` là `False`.",
            },
            {
                  id: "q-0-1-3-b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-3b", "u-0-1-3c"],
                  prompt: "Chọn tất cả phát biểu đúng về `==`, `is` và short-circuiting trong Python:",
                  options: [
                        "Luôn dùng `is None` / `is not None` để kiểm tra đối tượng rỗng",
                        "Trong `False and (10 / 0 > 1)`, biểu thức vế phải không được chạy",
                        "`==` kiểm tra hai biến có cùng trỏ một địa chỉ bộ nhớ hay không",
                        'Biểu thức `"ok" or "fallback"` trả về chuỗi `"ok"` thay vì giá trị `bool`',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        '`==` so sánh giá trị bên trong còn `is` mới kiểm tra cùng đối tượng trong bộ nhớ (nên phát biểu 3 sai); `is None`, ngắn mạch `False and ...` và `"ok" or "fallback"` trả về `"ok"` đều đúng chuẩn Python.',
            },
            {
                  id: "q-0-1-4-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-1-4"],
                  prompt: "Đoạn code làm sạch nhãn dưới đây tại sao vẫn in ra chuỗi còn khoảng trắng thừa?",
                  codeSnippet:
                        'label = "  MGR  "\nlabel.strip()\nprint("|" + label + "|")',
                  options: [
                        "`str` bất biến nên `.strip()` trả chuỗi mới mà chưa gán lại",
                        "Phép nối chuỗi `+` tự động chèn thêm dấu cách ở hai đầu chuỗi",
                        'Thiếu tham số `chars=" "` truyền tường minh vào `.strip()`',
                        "Hàm `.strip()` chỉ xóa khoảng trắng ở đầu bên trái chuỗi",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Vì `str` bất biến (không sửa tại chỗ), lời gọi `label.strip()` tạo chuỗi mới `"MGR"` rồi bị bỏ qua nếu không viết `label = label.strip()`. `.strip()` mặc định xóa khoảng trắng ở cả hai đầu, không cần truyền `" "`.',
            },
            {
                  id: "q-0-2-1-a",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-1"],
                  prompt: "Đoạn rẽ nhánh dưới đây in ra kết quả gì khi `score = 85`?",
                  codeSnippet:
                        'score = 85\nif score >= 50:\n    grade = "Pass"\nelif score >= 80:\n    grade = "High"\nelse:\n    grade = "Fail"\nprint(grade)',
                  options: ["Pass High", "Pass", "High", "Fail"],
                  correctIndex: 1,
                  explanation:
                        'Trong `if/elif/else`, nhánh đúng đầu tiên (`score >= 50`) chạy ngay (`"Pass"`) và bỏ qua toàn bộ các nhánh phía sau (nên không chạy `elif score >= 80` để ra `"High"` hay `"Pass High"`).',
            },
            {
                  id: "q-0-2-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2b"],
                  prompt: "Kết quả in ra của vòng lặp `for...else` dưới đây là gì?",
                  codeSnippet:
                        'for i in range(1, 5):\n    if i == 3:\n        break\nelse:\n    print("done")\nprint(i)',
                  options: ["done\n3", "4", "3", "done\n4"],
                  correctIndex: 2,
                  explanation:
                        "Vòng lặp bị ngắt sớm bởi `break` khi `i == 3`, do đó khối `else:` không chạy (bỏ phương án có `done`) và biến `i` giữ giá trị `3` ở ngoài vòng lặp (chưa chạy tới `4`).",
            },
            {
                  id: "q-0-3-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-3-1"],
                  prompt: "Đoạn code dưới đây cho `len(a)` và `len(b)` lần lượt bằng bao nhiêu?",
                  codeSnippet:
                        "a = [10]\na.append([20, 30])\nb = [10]\nb.extend([20, 30])\nprint(len(a), len(b))",
                  options: ["3 3", "2 2", "3 2", "2 3"],
                  correctIndex: 3,
                  explanation:
                        "`.append([20, 30])` nhét cả danh sách làm đúng 1 phần tử (`len(a) == 2`), còn `.extend([20, 30])` đổ từng phần tử `20`, `30` vào cuối (`len(b) == 3`, không phải `2` hay `3 3`).",
            },
            {
                  id: "q-0-3-1-b",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-3-1b"],
                  prompt: "Vì sao đoạn code sắp xếp danh sách dưới đây in ra `None`?",
                  codeSnippet:
                        "items = [30, 10, 20]\nitems = items.sort()\nprint(items)",
                  options: [
                        "Hàm `.sort()` sửa trực tiếp tại chỗ và trả về `None`",
                        "Danh sách phải có ít nhất 4 phần tử mới gọi được `.sort()`",
                        "Thiếu tham số `reverse=False` khi gọi `.sort()`",
                        "Hàm `.sort()` chỉ sắp xếp được danh sách chuỗi chữ",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`.sort()` thay đổi danh sách tại chỗ và trả về `None`, vì vậy gán lại `items = items.sort()` làm mất tham chiếu tới danh sách cũ.",
            },
            {
                  id: "q-0-3-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 28,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-2"],
                  prompt: "Kết quả in ra ở dòng cuối cùng của đoạn code sau là gì?",
                  codeSnippet:
                        "lrs = [1e-3, 3e-4]\npairs = enumerate(lrs, start=1)\nfirst_pass = list(pairs)\nsecond_pass = list(pairs)\nprint(len(first_pass), len(second_pass))",
                  options: ["1 0", "2 0", "2 2", "2 1"],
                  correctIndex: 1,
                  explanation:
                        "Đối tượng trả về từ `enumerate` chỉ duyệt được một lượt nên sau `list(pairs)` lần đầu (`2` phần tử), lần duyệt thứ hai sẽ cạn rỗng (`0`, không phải `2 2`).",
            },
            {
                  id: "q-0-3-3-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-3"],
                  prompt: "Kiểu dữ liệu của `a` và `b` lần lượt in ra là gì?",
                  codeSnippet: "a = (5)\nb = (5,)\nprint(type(a), type(b))",
                  options: [
                        "<class 'int'> <class 'int'>",
                        "<class 'tuple'> <class 'int'>",
                        "<class 'int'> <class 'tuple'>",
                        "<class 'tuple'> <class 'tuple'>",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`(5)` chỉ là cặp ngoặc bao số nguyên (`<class 'int'>`), bắt buộc phải có dấu phẩy `(5,)` mới tạo `tuple` một phần tử (`<class 'tuple'>`).",
            },
            {
                  id: "q-0-3-4-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4", "u-0-3-4c"],
                  prompt: "Chọn tất cả kiểu dữ liệu có thể dùng làm khóa (key) trong `dict` của Python:",
                  options: [
                        '`"SEX"` (`str`)',
                        "`[1, 2]` (`list`)",
                        '`(1, "train")` (`tuple` chỉ chứa phần tử bất biến)',
                        '`{"a": 1}` (`dict`)',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 2],
                  explanation:
                        "Khóa của `dict` phải hashable (bất biến như `str`, `int`, `tuple` gồm các phần tử bất biến); `list` và `dict` là mutable nên không hashable.",
            },
            {
                  id: "q-0-3-4-b",
                  notebookId: "income_prediction",
                  cellIndex: 8,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-3-4", "u-0-3-4c"],
                  prompt: 'Đoạn code nạp từ điển 2 tầng sau bị lỗi `KeyError: "SEX"` ở dòng nào?',
                  codeSnippet:
                        'dict_values = {}\ndict_values["SEX"][1] = "Male"',
                  options: [
                        "Tên biến `dict_values` trùng từ khóa dành riêng của Python",
                        "Khóa bên trong không được phép dùng số nguyên `1` làm key",
                        'Giá trị `"Male"` chưa được ép kiểu sang định dạng chuỗi JSON',
                        'Khóa `"SEX"` chưa khởi tạo `{}` trước khi gán chỉ số `[1]`',
                  ],
                  correctIndex: 3,
                  explanation:
                        '`dict_values` lúc đầu hoàn toàn rỗng nên truy xuất `dict_values["SEX"]` trước khi gán `dict_values["SEX"] = {}` sẽ văng `KeyError`.',
            },
            {
                  id: "q-0-3-5-a",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-3-5"],
                  prompt: "Đoạn code tạo tập hợp rỗng dưới đây gặp lỗi `AttributeError` vì sao?",
                  codeSnippet: "seen = {}\nseen.add(101)",
                  options: [
                        "`{}` tạo ra `dict` rỗng chứ không phải `set` rỗng",
                        "Phải viết `{}` với dấu cách `{ }` mới tạo thành `set`",
                        "`set` không cho phép thêm phần tử sau khi khởi tạo",
                        "Hàm `.add()` chỉ nhận chuỗi chứ không nhận số nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong Python `{}` luôn là `dict` rỗng không có phương thức `.add()`; muốn tạo `set` rỗng bắt buộc phải gọi `set()`.",
            },
            {
                  id: "q-0-3-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-6b"],
                  prompt: "Đoạn code sau in ra giá trị của `orig` là gì?",
                  codeSnippet:
                        "import copy\norig = [[1, 2]]\na = orig.copy()\nb = copy.deepcopy(orig)\na[0].append(3)\nb[0].append(99)\nprint(orig)",
                  options: [
                        "[[1, 2, 99]]",
                        "[[1, 2, 3]]",
                        "[[1, 2]]",
                        "[[1, 2, 3, 99]]",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.copy()` chỉ sao chép lớp vỏ ngoài nên `a[0]` và `orig[0]` vẫn trỏ chung một list con, còn `deepcopy` tách rời hoàn toàn `b[0]`.",
            },
            {
                  id: "q-0-4-1-ret",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-4-1"],
                  prompt: "Đoạn code phân biệt `print()` và `return` dưới đây in ra `res` bằng bao nhiêu?",
                  codeSnippet:
                        'def calc(x):\n    print(x * 3)\n\nres = calc(4)\nprint("res:", res)',
                  options: ["res: 12", "res: 4", "res: None", "NameError"],
                  correctIndex: 2,
                  explanation:
                        "`print(12)` chỉ hiện số `12` lên màn hình chứ không gửi giá trị về chỗ gọi hàm. Vì `calc` không có lệnh `return`, Python mặc định trả về `None` cho `res` (nên `res: 12` là nhầm lẫn phổ biến).",
            },
            {
                  id: "q-0-4-1-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-1", "u-0-4-1a"],
                  prompt: "Lời gọi hàm `greet` nào dưới đây bị lỗi `SyntaxError` vì đặt keyword arg đứng trước positional arg?",
                  codeSnippet:
                        'def greet(name, punct="!"):\n    return f"Hello {name}{punct}"',
                  options: [
                        '`greet(punct=".", name="An")`',
                        '`greet("An")`',
                        '`greet(name="An", "?")`',
                        '`greet("An", punct="?")`',
                  ],
                  correctIndex: 2,
                  explanation:
                        'Khi trộn hai cách truyền đối số, positional argument phải đứng trước keyword argument. Trong `greet(name="An", "?")`, sau khi đã chỉ tên `name="An"`, Python không biết `"?"` phải ghép vào vị trí nào nên dừng với `SyntaxError`.',
            },
            {
                  id: "q-0-4-1b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-1b"],
                  prompt: "Kết quả in ra sau hai lần gọi hàm dùng tham số mặc định `[]` là gì?",
                  codeSnippet:
                        "def collect(x, buf=[]):\n    buf.append(x)\n    return buf\nprint(collect(1))\nprint(collect(2))",
                  options: [
                        "[1, 2]\n[1, 2]",
                        "TypeError",
                        "[1]\n[2]",
                        "[1]\n[1, 2]",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Chiếc list `[]` mặc định được tạo 1 lần lúc `def collect`, nên `collect(1)` sửa list thành `[1]` và in `[1]`, sau đó `collect(2)` dùng lại chính list đó thêm `2` thành `[1, 2]` và in `[1, 2]` (khác với lưu hai biến rồi mới in sau cùng).",
            },
            {
                  id: "q-0-4-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-2"],
                  prompt: "Chuyện gì xảy ra khi chạy đoạn code sau?",
                  codeSnippet:
                        "total = 10\ndef update():\n    print(total)\n    total = 5\nupdate()",
                  options: ["UnboundLocalError", "None", "10", "5"],
                  correctIndex: 0,
                  explanation:
                        "Khi chuẩn bị hàm `update()`, Python thấy phép gán `total = 5` nên xác định `total` là biến Local trong toàn thân hàm đó (không dùng `total = 10` ở Global). Lúc chạy `print(total)`, biến Local `total` chưa được gán giá trị nên báo `UnboundLocalError`.",
            },
            {
                  id: "q-0-4-2b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-2b"],
                  prompt: "Vì sao không nên dùng `assert user_age >= 18` để chặn dữ liệu nhập sai từ người dùng trên môi trường chạy thật?",
                  options: [
                        "Từ khóa `assert` chỉ hoạt động bên trong thân vòng lặp `for`",
                        "Khi chạy Python với cờ `python -O`, mọi lệnh `assert` bị bỏ qua",
                        "Lệnh `assert` chỉ kiểm tra được chuỗi chữ chứ không kiểm tra số",
                        "Lệnh `assert` tự động sửa `user_age` thành `18` thay vì báo lỗi",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Chế độ tối ưu `-O` (optimize) có thể loại bỏ các câu lệnh `assert`, nên chúng không đáng tin cậy để kiểm tra dữ liệu đầu vào trong chương trình chạy thật.",
            },
            {
                  id: "q-0-4-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-3"],
                  prompt: "Kết quả trả về của `calc(4)` là bao nhiêu?",
                  codeSnippet:
                        "def calc(n):\n    if n <= 1:\n        return 1\n    return n + calc(n - 2)\nprint(calc(4))",
                  options: ["5", "10", "7", "6"],
                  correctIndex: 2,
                  explanation:
                        "`calc(4)` trả `4 + calc(2)`, `calc(2)` trả `2 + calc(0)`, và `calc(0)` chạm base case `n <= 1` trả `1`, tổng cộng `4 + 2 + 1 = 7`.",
            },
            {
                  id: "q-0-4-4-try",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4"],
                  prompt: "Đoạn code xử lý lỗi nhập chuỗi chữ khi gọi `int(...)` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        'try:\n    n = int("abc")\nexcept ValueError:\n    n = 0\nprint(n)',
                  options: ["0", "ValueError", '"abc"', "None"],
                  correctIndex: 0,
                  explanation:
                        '`int("abc")` phát sinh `ValueError`, Python nhảy ngay vào nhánh `except ValueError:` gán `n = 0` và tiếp tục chạy `print(0)`.',
            },
            {
                  id: "q-0-4-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4", "u-0-4-4c"],
                  prompt: "Thứ tự các dòng in ra của khối `try / except / else / finally` khi `val = 10` là gì?",
                  codeSnippet:
                        'val = 10\ntry:\n    res = 20 // val\nexcept ZeroDivisionError:\n    print("E")\nelse:\n    print("OK")\nfinally:\n    print("F")',
                  options: ["E\nF", "OK", "F", "OK\nF"],
                  correctIndex: 3,
                  explanation:
                        "Vì `try` không phát sinh ngoại lệ nên nhánh `except` được bỏ qua, nhánh `else` (`OK`) chạy và sau đó `finally` (`F`) luôn chạy.",
            },
            {
                  id: "q-0-4-5-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-4-6", "u-0-4-6c"],
                  prompt: "Chọn tất cả phát biểu đúng về `json` và mở file trong Python:",
                  options: [
                        "`json.dumps(d)` chuyển `dict` thành chuỗi JSON để lưu hoặc truyền tải",
                        "`json.loads(s)` đọc trực tiếp từ đối tượng file đang mở chứ không nhận `str`",
                        'Mở file với mode `"w"` sẽ xóa trắng toàn bộ nội dung đang có trước khi ghi',
                        '`encoding="utf-8-sig"` giúp loại bỏ ký tự BOM `\\ufeff` ở đầu file CSV xuất từ Excel',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 2, 3],
                  explanation:
                        "`json.loads(s)` phân tích từ chuỗi (`s`), còn `json.load(f)` mới đọc trực tiếp từ đối tượng file.",
            },
            {
                  id: "q-0-4-4b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-6", "u-0-4-4b"],
                  prompt: 'Chuyện gì xảy ra khi chạy dòng `print(f.read())` ở ngay bên dưới khối `with open("data.txt") as f:`?',
                  options: [
                        "Báo lỗi `ValueError` vì luồng file `f` đã tự đóng khi rời khối `with`",
                        "Đọc lại toàn bộ nội dung file bình thường vì `f` vẫn còn trong phạm vi biến",
                        "Trả về `None` do biến `f` đã bị xóa khỏi bộ nhớ sau khối `with`",
                        'Tự động mở lại file `"data.txt"` rồi trả về chuỗi rỗng',
                  ],
                  correctIndex: 0,
                  explanation:
                        "Biến `f` vẫn tồn tại nhưng khối `with` đã gọi đóng tài nguyên ngay lúc thoát thụt lề, nên thao tác I/O tiếp theo bị `ValueError: I/O operation on closed file`.",
            },
            {
                  id: "q-0-4-6-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-6"],
                  prompt: 'Cho file `log.txt` đang chứa `"A"`. Sau khi chạy đoạn code dưới đây, nội dung cuối cùng của file là gì?',
                  codeSnippet:
                        'f = open("log.txt", "w")\nf.write("B")\nf.close()\nf = open("log.txt", "a")\nf.write("C")\nf.close()',
                  options: ['"ABC"', '"BC"', '"C"', '"AB"'],
                  correctIndex: 1,
                  explanation:
                        'Mode `"w"` xóa trắng `"A"` và ghi `"B"`, sau đó mode `"a"` ghi nối `"C"` vào cuối thành `"BC"`.',
            },
            {
                  id: "q-0-4-5c-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5c"],
                  prompt: "Đường dẫn nào dưới đây là **đường dẫn tương đối** (tính từ thư mục hiện tại đang chạy code)?",
                  options: [
                        "`C:/Users/An/project/data.csv`",
                        "`/home/an/project/data.csv`",
                        "`data/train.csv`",
                        "`D:/datasets/audio.wav`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Đường dẫn tương đối không bắt đầu từ gốc ổ đĩa (`C:/` hoặc `/`) mà đi từ thư mục hiện tại (như `data/train.csv`).",
            },
            {
                  id: "q-0-4-5-path-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-5c", "u-0-4-5"],
                  prompt: "Chạy đoạn code dưới đây **2 lần liên tiếp** sẽ gặp lỗi gì?",
                  codeSnippet:
                        'from pathlib import Path\nPath("outputs").mkdir()',
                  options: [
                        "`KeyError` vì `Path` thiếu khóa cấu hình",
                        "`FileExistsError` ở lần chạy thứ 2 do thiếu `exist_ok=True`",
                        '`ValueError` vì tên thư mục `"outputs"` không có đuôi file',
                        "`TypeError` vì `.mkdir()` bắt buộc truyền đường dẫn chuỗi",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Lần 1 tạo thư mục `outputs` thành công; lần 2 thư mục đã tồn tại nên `.mkdir()` mặc định (`exist_ok=False`) văng `FileExistsError`.",
            },
            {
                  id: "q-0-4-5-path-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5"],
                  prompt: 'Khi thư mục cha `runs` chưa tồn tại, tham số nào giúp `Path("runs/exp1/logs").mkdir(...)` tạo được toàn bộ cây thư mục lồng nhau?',
                  options: [
                        "`recursive=True`",
                        "`exist_ok=True`",
                        "`parents=True`",
                        "`create_all=True`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`parents=True` cho phép `.mkdir()` tự tạo các thư mục cha còn thiếu (`runs`, `exp1`); `exist_ok=True` chỉ bỏ qua lỗi nếu thư mục đích đã tồn tại.",
            },
            {
                  id: "q-0-4-5b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-5b"],
                  prompt: "Đoạn code dưới đây in ra kết quả nào?",
                  codeSnippet:
                        'import os\np = "fold1/dog.wav"\nstem, ext = os.path.splitext(p)\nprint(stem, ext, os.path.basename(p))',
                  options: [
                        "`fold1 dog.wav .wav`",
                        "`fold1/dog .wav dog.wav`",
                        "`dog .wav fold1/dog.wav`",
                        "`fold1/dog wav dog`",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`os.path.splitext("fold1/dog.wav")` giữ nguyên phần đường dẫn trước dấu chấm cuối thành `("fold1/dog", ".wav")`, còn `os.path.basename` trích tên file cuối `"dog.wav"`.',
            },
            {
                  id: "q-0-4-5b-b",
                  notebookId: "urbansound8k",
                  cellIndex: 4,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-4-5b"],
                  prompt: 'Khi chạy trên Linux hoặc Colab (nơi không có biến môi trường `LOCALAPPDATA`), sự khác biệt giữa `os.environ["LOCALAPPDATA"]` và `os.environ.get("LOCALAPPDATA", ".")` là gì?',
                  options: [
                        'Cách 1 trả về `None`, cách 2 trả về `""`',
                        'Cả hai đều tạo thư mục `"."` trên ổ đĩa',
                        'Cách 1 báo lỗi `KeyError`, cách 2 trả về giá trị dự phòng `"."`',
                        'Cách 1 trả về `"."`, cách 2 báo lỗi `ValueError`',
                  ],
                  correctIndex: 2,
                  explanation:
                        'Truy cập trực tiếp `os.environ["KEY"]` văng `KeyError` nếu biến chưa đặt, còn `.get("KEY", ".")` trả an toàn về `"."`.',
            },
            {
                  id: "q-0-1-4-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4b"],
                  prompt: "Đoạn code định dạng f-string dưới đây in ra kết quả nào?",
                  codeSnippet:
                        'n = 270123\nlr = 0.0003\nprint(f"{n:,} | {lr:.1e}")',
                  options: [
                        "`270123 | 0.0003`",
                        "`270,123 | 0.0`",
                        "`270,123 | 3.0e-04`",
                        "`270.123 | 3e-4`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`:,` thêm dấu phẩy phân cách hàng nghìn thành `270,123`, còn `:.1e` định dạng ký hiệu khoa học với 1 chữ số thập phân thành `3.0e-04`.",
            },
            {
                  id: "q-0-3-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-2"],
                  prompt: "Kết quả in ra của đoạn code dùng `zip` dưới đây là gì?",
                  codeSnippet:
                        'names = ["A", "B", "C"]\nscores = [10, 20]\nprint(list(zip(names, scores)))',
                  options: [
                        '`[("A", 10), ("B", 20)]`',
                        '`[("A", 10), ("B", 20), ("C", None)]`',
                        '`[("A", "B", "C"), (10, 20)]`',
                        "`ValueError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`zip` ghép từng cặp phần tử cùng vị trí và mặc định dừng ngay khi danh sách ngắn hơn (`scores`, độ dài `2`) kết thúc.",
            },
            {
                  id: "q-0-3-3-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-3"],
                  prompt: "Đoạn code unpacking và kiểm tra kiểu dưới đây in ra gì?",
                  codeSnippet:
                        "pair = (12, 0.5)\nx, _ = pair\nprint(x, isinstance(x, (int, float)))",
                  options: [
                        "`(12, 0.5) True`",
                        "`0.5 True`",
                        "`12 False`",
                        "`12 True`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Unpacking `x, _ = pair` gán `12` vào `x` và bỏ qua `0.5`; `isinstance(12, (int, float))` trả về `True` vì `12` thuộc một trong hai kiểu trong tuple.",
            },
            {
                  id: "q-0-4-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4", "u-0-4-4c"],
                  prompt: "Đoạn code xử lý ngoại lệ dưới đây in ra các dòng nào theo đúng thứ tự?",
                  codeSnippet:
                        'try:\n    val = -1\n    if val < 0:\n        raise ValueError("neg")\nexcept ValueError:\n    print("E")\nelse:\n    print("OK")\nfinally:\n    print("END")',
                  options: ["E\nOK\nEND", "E\nEND", "OK\nEND", "END"],
                  correctIndex: 1,
                  explanation:
                        "`raise ValueError` kích hoạt nhánh `except` (in `E`) và bỏ qua `else` (`else` chỉ chạy khi không có lỗi), cuối cùng `finally` luôn chạy (in `END`).",
            },
            {
                  id: "q-0-1-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2b"],
                  prompt: "Đoạn code dùng các hàm dựng sẵn dưới đây in ra kết quả nào?",
                  codeSnippet:
                        "a = -3\nprint(abs(a), min(a, 7, 2), max(a, 7, 2), round(3.456, 1))",
                  options: [
                        "`-3 -3 7 3.5`",
                        "`3 2 7 3.4`",
                        "`3 -3 7 3.5`",
                        "`3 -3 7 3.4`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`abs(-3)` bỏ dấu âm thành `3` (không phải `-3`), `min(-3, 7, 2)` chọn `-3`, `max(-3, 7, 2)` chọn `7`, và `round(3.456, 1)` làm tròn 1 chữ số thập phân thành `3.5` (không phải `3.4`).",
            },
            {
                  id: "q-0-3-1-c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1"],
                  prompt: "Giá trị của `a` và `b` sau khi chạy đoạn code dưới đây là gì?",
                  codeSnippet:
                        "a = [1, 2]\nb = [1, 2]\na.append([3, 4])\nb.extend([3, 4])\nprint(len(a), len(b))",
                  options: ["`4 4`", "`3 3`", "`4 3`", "`3 4`"],
                  correctIndex: 3,
                  explanation:
                        "`.append([3, 4])` nhét nguyên list làm **1 phần tử** cuối (`len == 3`), còn `.extend([3, 4])` đổ **2 phần tử** vào cuối (`len == 4`).",
            },
            {
                  id: "q-0-3-4-c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-4b"],
                  prompt: "Đoạn code dùng `.setdefault()` trên `dict` dưới đây in ra gì?",
                  codeSnippet:
                        'groups = {}\ngroups.setdefault("A", []).append(1)\ngroups.setdefault("A", []).append(2)\nprint(groups["A"])',
                  options: ["`[2]`", "`[1]`", "`KeyError`", "`[1, 2]`"],
                  correctIndex: 3,
                  explanation:
                        'Lần 1 khóa `"A"` chưa có nên `.setdefault("A", [])` gán `[]` và thêm `1`; lần 2 khóa `"A"` đã tồn tại nên trả về chính list `[1]` đó để thêm `2` thành `[1, 2]`.',
            },
      ],
      fillBlanks: [
            {
                  id: "fb-0-1-1",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1"],
                  prompt: "Khởi tạo mốc mất mát ban đầu bằng giá trị dương vô cực trước vòng lặp theo dõi mô hình tốt nhất:",
                  codeTemplate: "best_val_loss = float(___BLANK___)",
                  answer: '"inf"',
                  acceptedAnswers: ["'inf'", '"inf"'],
                  choices: ['"inf"', '"nan"', '"0.0"', '"max"'],
                  hint: "Chuỗi 3 chữ cái biểu thị vô cực truyền vào hàm ép số thực.",
                  explanation:
                        '`float("inf")` luôn lớn hơn mọi số thực hữu hạn, giúp điều kiện `val_loss < best_val_loss` kích hoạt chính xác ở epoch đầu tiên.',
            },
            {
                  id: "fb-0-1-2",
                  notebookId: "income_prediction",
                  cellIndex: 37,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-2b"],
                  prompt: "Làm tròn giá trị `accuracy` tới 2 chữ số sau dấu thập phân bằng hàm dựng sẵn:",
                  codeTemplate: "score = ___BLANK___(accuracy, 2)",
                  answer: "round",
                  choices: ["round", "abs", "len", "isinstance"],
                  hint: "Hàm dựng sẵn nhận số và số chữ số thập phân muốn giữ lại.",
                  explanation:
                        "`round(x, ndigits)` làm tròn số thực theo số chữ số thập phân chỉ định.",
            },
            {
                  id: "fb-0-1-3",
                  notebookId: "urbansound8k",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-1-3b"],
                  prompt: "Kiểm tra tham số `aug` có khác rỗng (`None`) một cách chuẩn xác trước khi áp dụng tăng cường dữ liệu:",
                  codeTemplate: "use_aug = aug ___BLANK___ None",
                  answer: "is not",
                  choices: ["is not", "!=", "not in", "is"],
                  hint: "Toán tử kiểm tra định danh phủ định dành riêng cho đối tượng rỗng duy nhất.",
                  explanation:
                        "Luôn dùng `is` hoặc `is not` khi đối chiếu với `None` để tránh bị ảnh hưởng bởi các lớp định nghĩa lại `==`.",
            },
            {
                  id: "fb-0-1-4",
                  notebookId: "income_prediction",
                  cellIndex: 8,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-4"],
                  prompt: "Kiểm tra sơ bộ `code_text` có phải chuỗi không rỗng gồm các ký tự được Unicode xem là chữ số hay không:",
                  codeTemplate: "is_valid = code_text.___BLANK___()",
                  answer: "isdigit",
                  choices: ["isdigit", "strip", "len", "int"],
                  hint: "Phương thức chuỗi kiểm tra chữ số theo quy tắc Unicode; kết quả không đảm bảo mọi ký tự chuyển được bằng `int()`.",
                  explanation:
                        '`.isdigit()` kiểm tra chuỗi không rỗng và mọi ký tự đều được Unicode xem là chữ số. Không phải mọi ký tự như vậy đều chuyển được bằng `int()`; ví dụ `"²".isdigit()` là `True` nhưng `int("²")` gây `ValueError`.',
            },
            {
                  id: "fb-0-2-1",
                  notebookId: "urbansound8k",
                  cellIndex: 4,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-1"],
                  prompt: 'Hoàn thiện biểu thức điều kiện 1 dòng chọn thiết bị `"cuda"` khi có GPU, ngược lại chọn `"cpu"`:',
                  codeTemplate:
                        'mode = "cuda" ___BLANK___ has_gpu ___BLANK___ "cpu"',
                  answer: "if",
                  blanks: [
                        {
                              id: "b1",
                              answer: "if",
                              hint: "Từ khóa kiểm tra điều kiện đứng sau giá trị đúng",
                        },
                        {
                              id: "b2",
                              answer: "else",
                              hint: "Từ khóa cho nhánh dự phòng đứng trước giá trị sai",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["if", "else", "elif", "when", "and"],
                  hint: "Cú pháp biểu thức chọn một dòng trong Python gồm cặp từ khóa điều kiện.",
                  explanation:
                        "Biểu thức `A if condition else B` đánh giá `condition` để trả về `A` hoặc `B` trên một dòng.",
            },
            {
                  id: "fb-0-2-2",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-2b"],
                  prompt: "Thoát hẳn khỏi vòng lặp huấn luyện ngay khi bộ đếm không cải thiện chạm ngưỡng dừng sớm:",
                  codeTemplate:
                        "for epoch in range(1, max_epochs + 1):\n    if bad_epochs >= patience:\n        ___BLANK___",
                  answer: "break",
                  choices: ["break", "continue", "pass", "else"],
                  hint: "Từ khóa kết thúc toàn bộ vòng lặp hiện tại ngay lập tức.",
                  explanation:
                        "`break` thoát hẳn vòng lặp `for`, khác với `continue` chỉ nhảy sang lượt kế tiếp.",
            },
            {
                  id: "fb-0-3-1",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-1d"],
                  prompt: "Tách chuỗi theo dấu gạch ngang, lấy phần tiền tố đầu tiên và xóa khoảng trắng hai đầu:",
                  codeTemplate:
                        'group_key = raw_label.___BLANK___("-")[0].___BLANK___()',
                  answer: "split",
                  blanks: [
                        {
                              id: "b1",
                              answer: "split",
                              hint: "Tách chuỗi thành list theo ký tự phân cách",
                        },
                        {
                              id: "b2",
                              answer: "strip",
                              hint: "Cắt khoảng trắng thừa ở hai đầu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["split", "strip", "join", "sort", "extend"],
                  hint: "Phương thức đầu cắt chuỗi thành danh sách, phương thức sau dọn khoảng trắng hai đầu.",
                  explanation:
                        '`.split("-")` chia chuỗi thành danh sách tại dấu `-`, `[0]` lấy phần tử đầu và `.strip()` bỏ khoảng trắng hai đầu.',
            },
            {
                  id: "fb-0-3-2",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-2"],
                  prompt: "Duyệt danh sách `groups` kèm số thứ tự đếm bắt đầu từ `1`:",
                  codeTemplate:
                        "for number, key in ___BLANK___(groups, start=1):\n    group_codes[key] = number",
                  answer: "enumerate",
                  choices: ["enumerate", "zip", "range", "sorted"],
                  hint: "Hàm dựng sẵn ghép chỉ số tăng dần vào từng phần tử khi lặp.",
                  explanation:
                        "`enumerate(iterable, start=1)` sinh từng cặp `(số_thứ_tự, phần_tử)` bắt đầu từ 1.",
            },
            {
                  id: "fb-0-3-3",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-3"],
                  prompt: "Tạo một tuple chỉ chứa duy nhất số nguyên `1` và kiểm tra kiểu đa lựa chọn:",
                  codeTemplate:
                        "single = (1___BLANK___)\nis_num = isinstance(val, (int, float))",
                  answer: ",",
                  choices: [",", ";", ":", "."],
                  hint: "Ký tự phân cách bắt buộc để Python phân biệt tuple một phần tử với dấu ngoặc thường.",
                  explanation:
                        "Dấu phẩy cuối `(1,)` buộc Python tạo `tuple` có 1 phần tử thay vì số nguyên `1`.",
            },
            {
                  id: "fb-0-3-4",
                  notebookId: "urbansound8k",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4b"],
                  prompt: 'Tra cứu khóa `"rate"` trong `cfg` mà trả về `1.0` nếu khóa không tồn tại (không phát sinh lỗi):',
                  codeTemplate: 'rate = cfg.___BLANK___("rate", 1.0)',
                  answer: "get",
                  choices: ["get", "setdefault", "items", "keys"],
                  hint: "Phương thức đọc an toàn của dict nhận tên khóa và giá trị dự phòng.",
                  explanation:
                        "`dict.get(key, default)` trả về giá trị mặc định nếu `key` vắng mặt và giữ nguyên `cfg`.",
            },
            {
                  id: "fb-0-3-5",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-5"],
                  prompt: "Tìm các mã có trong danh sách `actual_codes` nhưng chưa có trong `known_codes`:",
                  codeTemplate:
                        "unknown = ___BLANK___(actual_codes) - ___BLANK___(known_codes)",
                  answer: "set",
                  blanks: [
                        {
                              id: "b1",
                              answer: "set",
                              hint: "Chuyển dãy thực tế sang tập hợp phần tử duy nhất",
                        },
                        {
                              id: "b2",
                              answer: "set",
                              hint: "Chuyển dãy chuẩn sang tập hợp để thực hiện phép hiệu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["set", "dict", "list", "tuple"],
                  hint: "Cấu trúc tập hợp không trùng lặp hỗ trợ phép trừ `-`.",
                  explanation:
                        "Ép hai dãy sang `set(...)` cho phép dùng phép hiệu `A - B` tìm ngay phần tử thừa trong `O(N)`.",
            },
            {
                  id: "fb-0-3-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-6b"],
                  prompt: "Sao chép hoàn toàn một cấu trúc `dict` có chứa nhiều `list` lồng bên trong để tách rời bộ nhớ:",
                  codeTemplate:
                        "import copy\ncloned = copy.___BLANK___(nested_cfg)",
                  answer: "deepcopy",
                  choices: ["deepcopy", "copy", "clone", "duplicate"],
                  hint: "Hàm trong module `copy` nhân bản đệ quy mọi lớp con bên trong.",
                  explanation:
                        "`copy.deepcopy(...)` nhân bản cả lớp ngoài lẫn mọi cấu trúc mutable lồng bên trong.",
            },
            {
                  id: "fb-0-4-1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-1", "u-0-4-1a"],
                  prompt: 'Định nghĩa hàm `greet` nhận tên người dùng và trả chuỗi chào, sau đó gọi bằng keyword argument `punct="?"`:',
                  codeTemplate:
                        '___BLANK___ greet(name, punct="!"):\n    ___BLANK___ f"Hello {name}{punct}"\nmsg = greet(punct="?", ___BLANK___="An")',
                  answer: "def",
                  blanks: [
                        {
                              id: "b1",
                              answer: "def",
                              hint: "Từ khóa định nghĩa hàm trong Python",
                        },
                        {
                              id: "b2",
                              answer: "return",
                              hint: "Từ khóa trả giá trị kết quả ra khỏi hàm",
                        },
                        {
                              id: "b3",
                              answer: "name",
                              hint: "Tên tham số đầu tiên khi truyền bằng keyword argument",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["def", "return", "name", "yield", "punct"],
                  hint: "Từ khóa tạo hàm, trả kết quả và tên tham số đầu tiên.",
                  explanation:
                        '`def` tạo hàm, `return` trả kết quả và truyền `name="An"` theo tên cho phép đặt `punct="?"` ở trước.',
            },
            {
                  id: "fb-0-4-1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-1b"],
                  prompt: "Sửa khai báo tham số mặc định sau để mỗi lần gọi hàm đều dùng một danh sách sạch mới:",
                  codeTemplate:
                        "def record_item(val, bucket=___BLANK___):\n    if bucket is None:\n        bucket = []\n    bucket.append(val)\n    return bucket",
                  answer: "None",
                  choices: ["None", "[]", "{}", "()"],
                  hint: "Đối tượng rỗng duy nhất của Python làm giá trị giữ chỗ an toàn.",
                  explanation:
                        "Dùng `None` làm mặc định rồi tạo `[]` bên trong thân hàm giúp tránh lỗi dùng chung danh sách qua nhiều lần gọi.",
            },
            {
                  id: "fb-0-4-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-2"],
                  prompt: "Khai báo để hàm `inc` được phép cộng trực tiếp vào biến đếm `steps` ở phạm vi file bên ngoài:",
                  codeTemplate:
                        "steps = 0\ndef inc():\n    ___BLANK___ steps\n    steps += 1",
                  answer: "global",
                  choices: ["global", "local", "return", "assert"],
                  hint: "Từ khóa cho phép gán lại biến ở phạm vi file (Global) từ bên trong hàm.",
                  explanation:
                        "Thiếu `global steps`, phép gán `steps += 1` khiến Python coi `steps` là biến Local chưa có giá trị và gây `UnboundLocalError`.",
            },
            {
                  id: "fb-0-4-2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-2b"],
                  prompt: "Dừng chương trình ngay với thông báo lỗi rõ ràng nếu điều kiện kiểm tra dữ liệu bị sai:",
                  codeTemplate:
                        '___BLANK___ len(codes) > 0, "Danh sach ma khong duoc rong"',
                  answer: "assert",
                  choices: ["assert", "raise", "print", "return"],
                  hint: "Từ khóa kiểm tra giả định nội bộ phát sinh AssertionError khi điều kiện sai.",
                  explanation:
                        "`assert condition, message` kiểm tra giả định khi phát triển và dừng ngay nếu `condition` là `False`.",
            },
            {
                  id: "fb-0-4-4",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-4", "u-0-4-4c"],
                  prompt: "Chủ động phát sinh `ValueError` khi tập `unknown` không rỗng:",
                  codeTemplate:
                        'if unknown:\n    ___BLANK___ ValueError(f"Unknown codes: {unknown}")',
                  answer: "raise",
                  choices: ["raise", "assert", "except", "return"],
                  hint: "Từ khóa ném ra một ngoại lệ tường minh trong Python.",
                  explanation:
                        "`raise ValueError(...)` dừng thực thi có kiểm soát và truyền thông báo lỗi rõ ràng.",
            },
            {
                  id: "fb-0-4-5",
                  notebookId: "income_prediction",
                  cellIndex: 8,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6", "u-0-4-4b", "u-0-4-6b"],
                  prompt: "Mở file CSV có ký tự BOM từ Excel bằng khối ngữ cảnh tự đóng an toàn:",
                  codeTemplate:
                        '___BLANK___ open(path, encoding=___BLANK___, newline="") as file:\n    reader = csv.reader(file)',
                  answer: "with",
                  blanks: [
                        {
                              id: "b1",
                              answer: "with",
                              hint: "Từ khóa quản lý ngữ cảnh tự đóng file khi thoát khối",
                        },
                        {
                              id: "b2",
                              answer: '"utf-8-sig"',
                              hint: "Bảng mã UTF-8 tự bỏ ký tự BOM \\ufeff đầu file",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "with",
                        '"utf-8-sig"',
                        '"ascii"',
                        "try",
                        '"latin-1"',
                  ],
                  hint: "Kết hợp cú pháp ngữ cảnh mở file và tên bảng mã xử lý BOM.",
                  explanation:
                        '`with open(..., encoding="utf-8-sig")` bảo đảm đóng luồng file an toàn và bỏ ký tự `\\ufeff` ở cột đầu.',
            },
            {
                  id: "fb-0-4-4b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6", "u-0-4-4b"],
                  prompt: "Dùng trình quản lý ngữ cảnh để file tự đóng an toàn kể cả khi gặp lỗi bên trong:",
                  codeTemplate:
                        '___BLANK___ open("cfg.json", encoding="utf-8") ___BLANK___ f:\n    data = f.read()',
                  answer: "with",
                  blanks: [
                        {
                              id: "b1",
                              answer: "with",
                              hint: "Từ khóa mở ngữ cảnh tự động dọn dẹp tài nguyên",
                        },
                        {
                              id: "b2",
                              answer: "as",
                              hint: "Từ khóa gắn đối tượng mở được vào biến f",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["with", "as", "try", "for", "in"],
                  hint: "Cú pháp Context Manager chuẩn trong Python.",
                  explanation:
                        "`with ... as f:` tự động đóng `f` ngay khi thoát khỏi khối thụt lề.",
            },
            {
                  id: "fb-0-4-6",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6c"],
                  prompt: "Chuyển đổi chuỗi văn bản JSON `raw` thành từ điển Python `cfg`:",
                  codeTemplate: "cfg = json.___BLANK___(raw)",
                  answer: "loads",
                  choices: ["loads", "load", "dumps", "dump"],
                  hint: "Hàm đọc JSON từ chuỗi ký tự (load string).",
                  explanation:
                        "`json.loads(str)` phân tích chuỗi JSON thành `dict`/`list`, còn `json.load(file)` đọc từ đối tượng file.",
            },
            {
                  id: "fb-0-4-5-path",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5"],
                  prompt: "Ghép đường dẫn con bằng `Path` và tạo thư mục `out/eda` (tạo luôn thư mục cha, không báo lỗi nếu đã tồn tại):",
                  codeTemplate:
                        'out_dir = Path("out") / "eda"\nout_dir.___BLANK___(parents=True, ___BLANK___=True)',
                  answer: "mkdir",
                  blanks: [
                        {
                              id: "b1",
                              answer: "mkdir",
                              hint: "Phương thức tạo thư mục của pathlib.Path",
                        },
                        {
                              id: "b2",
                              answer: "exist_ok",
                              hint: "Tham số cho phép bỏ qua nếu thư mục đã có sẵn",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "mkdir",
                        "exist_ok",
                        "makedirs",
                        "exists",
                        "overwrite",
                  ],
                  hint: "Gọi phương thức tạo thư mục của `Path` và bật cờ bỏ qua khi thư mục đã tồn tại.",
                  explanation:
                        "`Path.mkdir(parents=True, exist_ok=True)` tạo đủ thư mục cha và không ném `FileExistsError` khi chạy lại.",
            },
            {
                  id: "fb-0-4-5b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5b"],
                  prompt: "Ghép đường dẫn file cache bằng `os.path` và kiểm tra file đó đã tồn tại trên đĩa hay chưa:",
                  codeTemplate:
                        'cache_file = os.path.___BLANK___(cache_dir, "spec.npy")\nif os.path.___BLANK___(cache_file):\n    print("Hit")',
                  answer: "join",
                  blanks: [
                        {
                              id: "b1",
                              answer: "join",
                              hint: "Hàm nối thư mục và tên file theo chuẩn hệ điều hành",
                        },
                        {
                              id: "b2",
                              answer: "exists",
                              hint: "Hàm trả True nếu đường dẫn đã có trên đĩa",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["join", "exists", "splitext", "basename", "mkdir"],
                  hint: "Dùng hàm nối đường dẫn và hàm kiểm tra tồn tại trong `os.path`.",
                  explanation:
                        "`os.path.join` ghép đường dẫn an toàn đa nền tảng, còn `os.path.exists` kiểm tra file hoặc thư mục có tồn tại không.",
            },
            {
                  id: "fb-0-1-1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1", "u-0-1-3b"],
                  prompt: 'Ép chuỗi `"42"` đọc từ file văn bản thành số nguyên và kiểm tra biến `cache` chưa có dữ liệu (`None`):',
                  codeTemplate:
                        'count = ___BLANK___("42")\nis_empty = cache ___BLANK___ None',
                  answer: "int",
                  blanks: [
                        {
                              id: "b1",
                              answer: "int",
                              hint: "Kiểu số nguyên dùng để ép chuỗi chữ số",
                        },
                        {
                              id: "b2",
                              answer: "is",
                              hint: "Dùng toán tử kiểm tra `cache` có phải chính đối tượng `None` hay không, thay vì so sánh giá trị.",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["int", "is", "str", "==", "float"],
                  hint: "Dùng hàm đổi chuỗi số thành số nguyên, rồi kiểm tra `cache` có phải chính đối tượng `None` hay không.",
                  explanation:
                        '`int("42")` chuyển chuỗi thành số nguyên `42`, còn kiểm tra `None` luôn dùng toán tử `is`.',
            },
            {
                  id: "fb-0-2-1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-1"],
                  prompt: "Hoàn thiện cấu trúc rẽ nhánh nhiều điều kiện loại trừ lẫn nhau trong Python:",
                  codeTemplate:
                        'if score >= 80:\n    grade = "A"\n___BLANK___ score >= 50:\n    grade = "B"\n___BLANK___:\n    grade = "C"',
                  answer: "elif",
                  blanks: [
                        {
                              id: "b1",
                              answer: "elif",
                              hint: "Từ khóa kiểm tra điều kiện kế tiếp khi nhánh trước sai",
                        },
                        {
                              id: "b2",
                              answer: "else",
                              hint: "Nhánh mặc định cuối cùng khi mọi điều kiện đều sai",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["elif", "else", "if", "otherwise", "then"],
                  hint: "Cặp từ khóa nhánh phụ và nhánh mặc định của `if`.",
                  explanation:
                        "`elif` kiểm tra điều kiện tiếp theo nếu các nhánh trên đều sai, và `else` xử lý trường hợp còn lại.",
            },
            {
                  id: "fb-0-2-2b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-2b"],
                  prompt: "Bỏ qua các bước có giá trị `x < 0` để chuyển ngay sang vòng lặp kế tiếp mà không thoát hẳn vòng `for`:",
                  codeTemplate:
                        "for x in values:\n    if x < 0:\n        ___BLANK___\n    total += x",
                  answer: "continue",
                  choices: ["continue", "break", "pass", "else"],
                  hint: "Từ khóa nhảy qua phần thân còn lại của lượt lặp hiện tại.",
                  explanation:
                        "`continue` bỏ qua phần code phía dưới trong lượt hiện tại và sang phần tử tiếp theo, khác `break` thoát hẳn vòng lặp.",
            },
            {
                  id: "fb-0-3-1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-1c", "u-0-3-1d"],
                  prompt: 'Nối các phần tử trong danh sách `cols` thành một chuỗi cách nhau bởi dấu phẩy `","` và tính tổng danh sách số `nums`:',
                  codeTemplate:
                        'header = ",".___BLANK___(cols)\ntotal = ___BLANK___(nums)',
                  answer: "join",
                  blanks: [
                        {
                              id: "b1",
                              answer: "join",
                              hint: "Phương thức của chuỗi dùng để ghép danh sách chuỗi",
                        },
                        {
                              id: "b2",
                              answer: "sum",
                              hint: "Hàm dựng sẵn cộng tổng mọi phần tử số trong list",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["join", "sum", "split", "extend", "len"],
                  hint: "Phương thức chuỗi nối list và hàm tính tổng các số.",
                  explanation:
                        '`",".join(cols)` nối các chuỗi thành `"c1,c2,..."`, còn `sum(nums)` cộng toàn bộ phần tử số.',
            },
            {
                  id: "fb-0-4-6b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6b"],
                  prompt: "Tạo bộ đọc từng dòng CSV thành `list[str]` từ đối tượng file `f` đang mở:",
                  codeTemplate: "reader = csv.___BLANK___(f)",
                  answer: "reader",
                  choices: ["reader", "load", "loads", "read"],
                  hint: "Hàm trong module `csv` đọc từng hàng thành danh sách chuỗi.",
                  explanation:
                        "`csv.reader(f)` tách chuẩn các dòng CSV (kể cả chuỗi có dấu phẩy nằm trong ngoặc kép) thành `list[str]`.",
            },
      ],
      reorders: [
            {
                  id: "ro-0-4-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-3"],
                  prompt: "Sắp xếp 4 dòng sau để viết hàm đệ quy tính tổng `1 + 2 + ... + n` có điều kiện dừng hợp lệ:",
                  correctLines: [
                        "def sum_to(n):",
                        "    if n <= 0:",
                        "        return 0",
                        "    return n + sum_to(n - 1)",
                  ],
                  hint: "Khai báo hàm ở dòng đầu, kiểm tra Base Case trước rồi mới gọi lại đệ quy.",
                  explanation:
                        "Luôn kiểm tra điều kiện dừng (`n <= 0`) trước khi gọi đệ quy `sum_to(n - 1)` để tránh `RecursionError`.",
            },
            {
                  id: "ro-0-4-5",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-5", "u-0-4-6", "u-0-4-5b", "u-0-4-6c"],
                  prompt: "Sắp xếp 4 dòng sau để đọc thư mục cache từ biến môi trường, tạo thư mục và ghi file JSON:",
                  correctLines: [
                        'root = Path(os.environ.get("LOCALAPPDATA", "."))',
                        'out_dir = root / "cache"',
                        "out_dir.mkdir(parents=True, exist_ok=True)",
                        'with open(out_dir / "meta.json", "w") as f: json.dump({"ok": True}, f)',
                  ],
                  hint: "Lấy biến môi trường trước, ghép đường dẫn con, tạo thư mục rồi mới mở file để ghi.",
                  explanation:
                        "Phải tạo thư mục tồn tại trước (`mkdir(..., parents=True, exist_ok=True)`) rồi mới mở file bên trong để ghi.",
            },
      ],
};
