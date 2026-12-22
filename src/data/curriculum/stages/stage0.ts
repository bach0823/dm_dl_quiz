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
                  title: "Biến, Traceback đầu tiên, Kiểu cơ bản & Toán dựng sẵn",
                  subtitle: "Chú thích #, print(), biến =, đọc Traceback (NameError), đặt tên, 5 kiểu gốc, ép kiểu, bool(), input(), type/isinstance, len, abs/min/max, round() & import math.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.1b",
                  title: "Toán tử, Định danh, Logic & Xử lý Chuỗi",
                  subtitle: "Toán tử // % **, so sánh, sai số float, == vs is, inf, logic ngắn mạch, chỉ mục & cắt lát chuỗi, phương thức làm sạch/tìm kiếm & f-string.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.2",
                  title: "Điều khiển Luồng & Vòng lặp Cơ bản",
                  subtitle: "Rẽ nhánh if/elif/else, biểu thức ternary, for & +=, range(), while, break/continue/pass & vòng lặp else.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.3",
                  title: "Cấu trúc Dữ liệu Tuần tự: List, Chuỗi & Tuple",
                  subtitle: "list, .append/.extend, xóa/chèn, .sort/sorted, sum, any/all, .split/.join, tuple, unpacking, enumerate & zip.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.3b",
                  title: "Dictionary, Set, Hashable & Mô hình Bộ nhớ",
                  subtitle: "dict cơ bản & lồng nhau, .get vs .setdefault, set, mutable vs immutable, hashable & copy/deepcopy.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.4",
                  title: "Hàm, Tham số & Phạm vi Biến (Local/Global)",
                  subtitle: "def & return, tham số/mặc định, positional/keyword, bẫy buf=[], Local/Global, UnboundLocalError & Đệ quy.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "0.4b",
                  title: "Assert & Xử lý Ngoại lệ",
                  subtitle: "assert, try/except, raise ValueError, nhánh else/finally & phân cấp Exception.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "0.4c",
                  title: "Đường dẫn, File I/O, Context Manager, CSV & JSON",
                  subtitle: "File/Folder/Path, Path & mkdir, open/read/write/encoding, with open, os.path, os.environ, csv & json.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-0-1-0",
                  unitCode: "0.1.0",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Chú thích (#) & Lệnh in print()",
                  signature: "# chú thích | print(a, b)",
                  meaning: '• Chữ đứng sau `#` trên cùng dòng là ghi chú cho người đọc, Python bỏ qua hoàn toàn.\n• `print(...)` hiển thị chữ (trong ngoặc kép `"..."`) hoặc số ra màn hình.\n• Viết `print("An", 10)` để in nhiều giá trị trên một dòng, tự cách nhau bằng dấu cách.',
                  why: "Để vừa ghi lại ý nghĩa code cho con người đọc vừa xem được giá trị máy tính xử lý.",
                  dataMechanism:
                        '1. Dòng `# Dong nay khong chay` bắt đầu bằng `#` nên Python bỏ qua.\n2. `print("An", 10)` in `An`, một dấu cách, rồi `10` (bỏ qua ghi chú cuối dòng).\n3. `print("#1")` nằm trong ngoặc kép nên in đúng chữ `#1`.',
                  exampleFromNotebook:
                        '# Dong nay khong chay\nprint("An", 10)  # ghi chu cuoi dong\n# print("Bo qua dong nay")\nprint("#1")',
                  exampleOutput: "An 10\n#1",
                  beginnerGotcha:
                        'Đặt dấu `#` bên trong ngoặc kép như `print("#1")` thì `#` trở thành ký tự chữ bình thường, không còn là chú thích.',
                  realWorldLink:
                        "Xuất hiện ở đầu mọi đoạn code Python để giải thích mục đích từng bước và in kết quả kiểm tra.",
            },
            {
                  id: "u-0-1-1",
                  unitCode: "0.1.1",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Biến là nhãn tên & Phép gán (=)",
                  signature: "steps = 10 | steps = 20",
                  meaning: "• Nếu muốn dùng lại một giá trị ở nhiều dòng sau, ta đặt cho nó một tên gọi gọi là **biến**.\n• Lệnh `steps = 10` gắn nhãn tên `steps` trỏ tới giá trị `10` (dấu `=` là gán nhãn, không phải so sánh).\n• Khi gán lại `steps = 20`, nhãn `steps` bỏ giá trị cũ và chuyển sang trỏ tới `20`.",
                  why: "Lưu dữ liệu theo tên gợi nhớ và cập nhật giá trị mới qua từng bước chạy.",
                  dataMechanism:
                        "1. `steps = 10` gắn nhãn `steps` tới `10` nên `print(steps)` in `10`.\n2. `steps = 20` dời nhãn `steps` sang `20` nên `print(steps)` in `20`.",
                  exampleFromNotebook:
                        "steps = 10\nprint(steps)\nsteps = 20\nprint(steps)",
                  exampleOutput: "10\n20",
                  beginnerGotcha:
                        "Tên biến luôn đứng bên trái dấu `=`: viết ngược `10 = steps` sẽ báo lỗi cú pháp ngay lập tức.",
                  realWorldLink:
                        "Dùng trong bước cấu hình của dự án UrbanSound8K CNN để đặt tên các tham số chạy.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-0-4-3b",
                  unitCode: "0.1.2",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Đọc thông báo lỗi (Traceback) với NameError",
                  signature:
                        'Traceback (most recent call last): File "main.py", line 2 -> NameError',
                  meaning: "• Khi gõ nhầm tên biến chưa từng gắn giá trị, Python dừng lại và in **Traceback** (bản báo lỗi chỉ ra chỗ sai).\n• Đọc từ **dưới lên trên**: dòng cuối nêu loại lỗi (`NameError`: tên biến chưa được đặt giá trị).\n• Dòng `File ..., line N` ngay phía trên chỉ đúng tên file và số dòng xảy ra lỗi.",
                  why: "Giúp bạn nhìn ngay ra mình sai ở dòng nào và sai lỗi gì thay vì hoảng khi thấy chữ đỏ.",
                  dataMechanism:
                        "Giả sử file `main.py` có 2 dòng:\n1. `step = 10`\n2. `print(steps)` (gõ dư chữ `s`) → Python in:\n`Traceback (most recent call last):`\n`  File \"main.py\", line 2, in <module>`\n`    print(steps)`\n`NameError: name 'steps' is not defined`\n→ Sửa lại đúng tên `step` thì code chạy bình thường.",
                  exampleFromNotebook: "step = 10\nprint(total)",
                  exampleOutput:
                        "Traceback (most recent call last):\n  File \"u-0-4-3b\", line 2, in <module>\n    print(total)\nNameError: name 'total' is not defined",
                  exampleExpectedError: {
                        type: "NameError",
                        message: "name 'total' is not defined",
                  },
                  beginnerGotcha:
                        "Đừng đọc dòng đầu tiên của Traceback trước; hãy nhìn thẳng vào **dòng cuối cùng** để biết loại lỗi, rồi nhìn dòng `line ...` ngay phía trên.",
                  advancedNote:
                        "Nếu nhiều hàm gọi lồng nhau, Traceback liệt kê từ điểm gọi ngoài cùng đi xuống tới dòng lỗi trực tiếp ở dưới cùng (`most recent call last`). Với lỗi cú pháp, dấu chỉ lỗi đôi khi nằm ngay sau dòng thiếu dấu ngoặc.",
                  realWorldLink:
                        "Kỹ năng chẩn đoán bắt buộc mỗi khi code Python dừng bất ngờ ở mọi bài tập và notebook.",
            },
            {
                  id: "u-0-1-1e",
                  unitCode: "0.1.3",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Quy tắc đặt tên biến & Hằng số",
                  signature: "step_2 = 10 | _ok = 20 | SAMPLE_RATE = 22050",
                  meaning: "• Tên biến chỉ gồm chữ cái, chữ số và `_`, không bắt đầu bằng số và phân biệt hoa/thường (`age` khác `Age`).\n• Không đặt trùng từ khóa dựng sẵn của Python (`if`, `for`, `class`, `None`, `True`).\n• Giá trị cố định không đổi khi chạy gọi là **hằng số**, quy ước viết hoa toàn bộ (`SAMPLE_RATE = 22050`).",
                  why: "Tránh lỗi vi phạm cú pháp (`SyntaxError`) trước khi chạy và nhìn phát biết ngay đâu là cấu hình cố định.",
                  dataMechanism:
                        "1. `step_2 = 10` và `_ok = 20` hợp lệ.\n2. `SAMPLE_RATE = 22050` viết hoa toàn bộ theo quy ước hằng số.\n3. Tên `2step` (bắt đầu bằng số) và `class` (trùng từ khóa) bị Python chặn trước khi chạy (`SyntaxError`).",
                  exampleFromNotebook:
                        "step_2 = 10\n_ok = 20\nSAMPLE_RATE = 22050\n# 2step = 10  -> SyntaxError (bat dau bang so)\n# class = 10  -> SyntaxError (trung tu khoa)\nprint(step_2, _ok, SAMPLE_RATE)",
                  exampleOutput: "10 20 22050",
                  beginnerGotcha:
                        "Tên bắt đầu bằng số (`2step = 10`), có dấu cách (`my age = 10`) hoặc trùng từ khóa (`class = 10`) đều làm Python dừng với `SyntaxError` (lỗi viết sai quy tắc cú pháp).",
                  realWorldLink:
                        "Áp dụng khi khai báo các hằng số cấu hình viết hoa toàn bộ trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-0-1-1d",
                  unitCode: "0.1.4",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "5 kiểu dữ liệu cơ bản (int, float, str, bool, None)",
                  signature:
                        'age = 25 | rate = 0.5 | label = "cat" | is_ready = True | cache = None',
                  meaning: '• `int` là số nguyên (`25`, `-3`, `0`); `float` là số thực có dấu chấm (`0.5`, `3.14`).\n• `str` là chữ nằm trong ngoặc kép `"..."` hoặc ngoặc đơn `\'...\'` (`"cat"`, `"25"`).\n• `bool` chỉ nhận `True` hoặc `False` (viết hoa chữ đầu); `None` biểu thị chưa có giá trị.',
                  why: "Giúp máy phân biệt số để tính toán với chữ để hiển thị, và đánh dấu trạng thái đúng/sai hay chưa có dữ liệu.",
                  dataMechanism:
                        '1. `age = 25` (`int`), `rate = 0.5` (`float`), `label = "cat"` (`str`).\n2. `is_ready = True` (`bool`), `cache = None` (`NoneType` — kiểu riêng của `None`).\n3. `print(...)` in lần lượt cả 5 giá trị ra một dòng.',
                  exampleFromNotebook:
                        'age = 25\nrate = 0.5\nlabel = "cat"\nis_ready = True\ncache = None\nprint(age, rate, label, is_ready, cache)',
                  exampleOutput: "25 0.5 cat True None",
                  beginnerGotcha:
                        'Chữ `"25"` (`str`) khác số `25` (`int`): viết `"25" + 1` gây `TypeError` (lỗi cộng/dùng sai kiểu dữ liệu). Viết thường `true` hoặc `none` sẽ báo `NameError`.',
                  realWorldLink:
                        "Nền tảng phân biệt dữ liệu chữ khi đọc bảng Income Prediction và khởi tạo biến cache bằng `None` ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [8] },
                        { nbId: "urbansound8k_cnn", cells: [16] },
                  ],
            },
            {
                  id: "u-0-1-1b",
                  unitCode: "0.1.5",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Ép kiểu cơ bản (int(), float(), str())",
                  signature: 'int("25") | int(3.9) | float("3.14") | str(25)',
                  meaning: '• `int(x)` đổi chữ số như `"25"` thành số nguyên `25` để cộng trừ (`+`) được, hoặc cắt bỏ phần lẻ của số thực (`int(3.9)` thành `3`).\n• `float(x)` đổi chuỗi hoặc số nguyên sang số thực (`float("3.14")` thành `3.14`).\n• `str(x)` đổi số thành chuỗi chữ (`str(25)` thành `"25"`).',
                  why: "Chữ đọc từ file hoặc bàn phím là `str` nên không cộng toán học được cho tới khi ép sang `int` hoặc `float`.",
                  dataMechanism:
                        '1. `age = int("25")` đổi `"25"` thành số `25`, sau đó `age + 5` cộng hai số được `30`.\n2. `int(3.9)` cắt phần `.9` thành `3` (không làm tròn lên `4`).\n3. `float("3.14")` thành `3.14`; `str(25)` thành chuỗi `"25"`.',
                  exampleFromNotebook:
                        'age = int("25")\ncut = int(3.9)\nrate = float("3.14")\nlabel = str(25)\nprint(age + 5, cut, rate, label)',
                  exampleOutput: "30 3 3.14 25",
                  beginnerGotcha:
                        'Gọi `int("3.5")` báo `ValueError` (lỗi giá trị chuỗi không hợp lệ cho `int` vì chứa dấu `.`); cần viết `int(float("3.5"))`.',
                  realWorldLink:
                        "Dùng khi đọc mã số dạng chữ từ file CSV của Income Prediction rồi đổi sang số nguyên.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-1-1f",
                  unitCode: "0.1.6",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Ép kiểu đúng/sai với bool()",
                  signature: 'bool("0") | bool("") | bool(0) | bool(None)',
                  meaning: '• `bool(x)` đổi bất kỳ giá trị nào sang `True` hoặc `False`.\n• Số `0`, `0.0`, chuỗi rỗng `""` và `None` cho `False` (gọi là giá trị Falsy).\n• Mọi số khác `0` và mọi chuỗi có ít nhất 1 ký tự (kể cả `"0"`, `"False"`) đều cho `True` (Truthy).',
                  why: "Biết trước Python coi giá trị nào là đúng hay sai khi sau này viết câu điều kiện.",
                  dataMechanism:
                        '1. `bool("0")` → `True` vì `"0"` có 1 ký tự (không rỗng).\n2. `bool("")` → `False` (chuỗi rỗng); `bool(0)` → `False`; `bool(None)` → `False`.',
                  exampleFromNotebook:
                        'print(bool("0"), bool(""), bool(0), bool(None))',
                  exampleOutput: "True False False False",
                  beginnerGotcha:
                        'Chuỗi `"0"` và `"False"` có ký tự bên trong nên `bool("0")` trả `True`, không phải `False`.',
                  realWorldLink:
                        "Nền tảng cho kiểm tra chuỗi rỗng trong các bước lọc dữ liệu và điều kiện logic.",
            },
            {
                  id: "u-0-1-1c",
                  unitCode: "0.1.7",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Nhận dữ liệu từ bàn phím với input()",
                  signature: 'raw = input("Tuoi: ") | age = int(raw)',
                  meaning: "• `input(loi_nhac)` in lời nhắc ra màn hình rồi dừng chờ người dùng gõ từ bàn phím và nhấn Enter.\n• `input(...)` **luôn trả về chuỗi (`str`)**, ngay cả khi người dùng gõ số `20`.\n• Muốn cộng trừ số học với dữ liệu vừa nhập, phải ép qua `int(...)` hoặc `float(...)`.",
                  why: "Giúp chương trình nhận dữ liệu động từ người dùng thay vì gắn cứng trong code.",
                  dataMechanism:
                        'Khi chạy, người dùng tự gõ số `20` (màn hình hiện `Tuoi: 20`) rồi Enter:\n1. `raw = input("Tuoi: ")` nhận chuỗi `"20"`.\n2. `age = int(raw)` đổi `"20"` sang số `20`.\n3. `print("Nam sau:", age + 1)` in dòng thứ hai `Nam sau: 21`.',
                  exampleFromNotebook:
                        '# Khi chay, nguoi dung go so 20 roi nhan Enter\nraw = input("Tuoi: ")\nage = int(raw)\nprint("Nam sau:", age + 1)',
                  exampleOutput: "Tuoi: 20\nNam sau: 21",
                  beginnerGotcha:
                        'Viết thẳng `input("Tuoi: ") + 1` sẽ báo `TypeError` vì `input()` trả về `str`, không cộng trực tiếp với số `1` được.',
                  realWorldLink:
                        "Hàm chuẩn trong Python CLI để thử nghiệm các tình huống đầu vào khác nhau.",
            },
            {
                  id: "u-0-1-2",
                  unitCode: "0.1.8",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Kiểm tra kiểu dữ liệu (type & isinstance)",
                  signature:
                        "type(x) | isinstance(42, int) | isinstance(text, int)",
                  meaning: "• `type(x)` cho biết kiểu dữ liệu chính xác hiện tại của `x` (vd `<class 'str'>`).\n• `isinstance(x, kieu)` kiểm tra `x` có thuộc kiểu đó không và trả về `True` hoặc `False`.\n• Kiểm tra kiểu trước khi tính giúp chặn sớm lỗi truyền nhầm chữ thay cho số.",
                  why: "Phát hiện sớm biến đang giữ sai kiểu dữ liệu trước khi phép tính phía sau bị lỗi.",
                  dataMechanism:
                        "1. `text = \"Male\"` là chuỗi nên `type(text)` ra `<class 'str'>`.\n2. `isinstance(42, int)` trả `True`; `isinstance(text, int)` trả `False`.",
                  exampleFromNotebook:
                        'text = "Male"\nprint(type(text))\nprint(isinstance(42, int), isinstance(text, int))',
                  exampleOutput: "<class 'str'>\nTrue False",
                  beginnerGotcha:
                        'Không bọc tên kiểu trong ngoặc kép: viết `isinstance(42, "int")` báo `TypeError`; phải viết `int`, `float`, `str` không ngoặc.',
                  advancedNote:
                        "`isinstance(True, int)` trả về `True` vì trong Python kiểu `bool` kế thừa từ `int` (`True` ứng `1`, `False` ứng `0`).",
                  realWorldLink:
                        "Dùng `isinstance(...)` trong UrbanSound8K CNN để kiểm tra kiểu cấu hình truyền vào.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-0-1-2d",
                  unitCode: "0.1.9",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Đếm độ dài chuỗi với len()",
                  signature: 'len("Data Lab") | len("")',
                  meaning: '• `len(s)` đếm tổng số ký tự có trong chuỗi `s`.\n• Mọi ký tự đều được đếm kể cả dấu cách (`len("a b")` bằng `3`).\n• Chuỗi rỗng `""` không có ký tự nào nên có độ dài `0`.',
                  why: "Kiểm tra chuỗi có đủ độ dài hay đang rỗng trước khi trích xuất phần bên trong.",
                  dataMechanism:
                        '1. `"Data Lab"` có 7 chữ cái và 1 dấu cách → `len(text)` là `8`.\n2. `""` không có ký tự nào → `len(empty)` là `0`.',
                  exampleFromNotebook:
                        'text = "Data Lab"\nempty = ""\nprint(len(text), len(empty))',
                  exampleOutput: "8 0",
                  beginnerGotcha:
                        "Gọi `len(123)` hoặc `len(True)` sẽ báo `TypeError` vì số và `bool` không có độ dài để đếm.",
                  realWorldLink:
                        "Dùng `len(...)` trong Income Prediction để kiểm tra số phần tử của một dòng dữ liệu.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-1-2b",
                  unitCode: "0.1.10",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Giá trị tuyệt đối & Cực trị (abs, min, max)",
                  signature: "abs(-7) | min(4, 9, 2) | max(4, 9, 2)",
                  meaning: "• `abs(x)` trả về giá trị không âm của `x` (bỏ dấu trừ nếu là số âm).\n• `min(a, b, ...)` tìm và trả về giá trị nhỏ nhất trong các số truyền vào.\n• `max(a, b, ...)` tìm và trả về giá trị lớn nhất trong các số truyền vào.",
                  why: "Đo khoảng cách chênh lệch không cần xét âm/dương và tìm nhanh giá trị biên nhỏ nhất, lớn nhất.",
                  dataMechanism:
                        "1. `abs(-7)` bỏ dấu `-` thành `7`; `abs(5)` vẫn là `5`.\n2. Với bộ số `(4, 9, 2)`: `min(4, 9, 2)` chọn `2`, còn `max(4, 9, 2)` chọn `9`.",
                  exampleFromNotebook:
                        "print(abs(-7), abs(5))\nprint(min(4, 9, 2), max(4, 9, 2))",
                  exampleOutput: "7 5\n2 9",
                  beginnerGotcha:
                        'Truyền lẫn số và chuỗi như `min(1, "a")` sẽ báo `TypeError` vì Python không so sánh trực tiếp chữ với số.',
                  realWorldLink:
                        "Dùng để đo sai số tuyệt đối và lấy giá trị biên trong các bước xử lý bảng số liệu.",
            },
            {
                  id: "u-0-1-2g",
                  unitCode: "0.1.11",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Làm tròn round() & Quy tắc .5 chẵn",
                  signature: "round(3.14159, 2) | round(2.5) | round(3.5)",
                  meaning: "• `round(x, ndigits)` làm tròn số `x` giữ lại `ndigits` chữ số sau dấu phẩy.\n• Nếu bỏ `ndigits` (`round(x)`), Python làm tròn về số nguyên gần nhất.\n• Riêng số nằm chính giữa như `.5`, Python đưa về **số chẵn gần nhất** (`round(2.5)` → `2`, `round(3.5)` → `4`).",
                  why: "Hiển thị kết quả phần trăm hay điểm số gọn đẹp và tránh bị bất ngờ bởi quy tắc làm tròn đuôi `.5`.",
                  dataMechanism:
                        "1. `round(3.14159, 2)` giữ 2 số lẻ thành `3.14`.\n2. `round(2.5)` chọn số chẵn gần nhất là `2`; `round(3.5)` chọn số chẵn gần nhất là `4`.",
                  exampleFromNotebook:
                        "print(round(3.14159, 2))\nprint(round(2.5), round(3.5))",
                  exampleOutput: "3.14\n2 4",
                  beginnerGotcha:
                        "Nhiều bạn đoán `round(2.5)` ra `3`, nhưng Python dùng làm tròn chẵn (banker's rounding) nên `round(2.5)` là `2`, còn `round(3.5)` là `4`.",
                  advancedNote:
                        "Khi có `ndigits`, `round(7, 2)` vẫn giữ kiểu `int` (`7`), còn `round(7.0, 2)` giữ kiểu `float` (`7.0`). Ngoài ra sai số số thực nhị phân khiến đôi khi số nhìn như `.x5` lại làm tròn hơi khác ở phần lẻ sâu.",
                  realWorldLink:
                        "Dùng `round(..., 2)` và `round(..., 4)` khi trình bày bảng kết quả đánh giá trong Income Prediction.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [10, 37] },
                  ],
            },
            {
                  id: "u-0-1-2e",
                  unitCode: "0.1.12",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Nạp mô-đun có sẵn (import math / from ... import ...) & sqrt, floor, ceil",
                  signature:
                        "import math | from math import sqrt | math.floor(3.9) | math.ceil(3.1)",
                  meaning: "• Nhiều hàm dựng sẵn nằm trong gói thư viện gọi là **mô-đun** (`math`).\n• Dùng `import math` rồi gọi `math.floor(3.9)` (làm tròn xuống `3`), `math.ceil(3.1)` (làm tròn lên `4`), `math.sqrt(16)` (căn bậc hai `4.0`).\n• Hoặc viết `from math import sqrt` để lấy thẳng hàm `sqrt` ra dùng không cần tiền tố `math.`.",
                  why: "Tận dụng bộ công cụ toán học chuẩn xác có sẵn của Python mà không phải tự lập trình lại.",
                  dataMechanism:
                        "1. `import math` nạp cả mô-đun `math` để gọi `math.floor(3.9)` → `3` và `math.ceil(3.1)` → `4`.\n2. `from math import sqrt` kéo riêng hàm `sqrt` về → `sqrt(16)` trả `4.0`.",
                  exampleFromNotebook:
                        "import math\nfrom math import sqrt\nprint(sqrt(16), math.floor(3.9), math.ceil(3.1))",
                  exampleOutput: "4.0 3 4",
                  beginnerGotcha:
                        "Quên dòng `import math` (hoặc gọi `floor(3.9)` khi chỉ viết `import math` thiếu `math.`) sẽ báo `NameError`.",
                  advancedNote:
                        "Cách chạy Python bên ngoài bài học: lưu code vào file `main.py` rồi chạy `python main.py` trong terminal; dùng Jupyter/Colab để chạy từng ô cell; cài thêm gói ngoài thư viện chuẩn bằng lệnh `pip install ten_goi` trong terminal.",
                  realWorldLink:
                        "Cách nạp mô-đun `import ...` và `from ... import ...` được dùng xuyên suốt mọi file Python và các thư viện ở giai đoạn sau.",
            },
            {
                  id: "u-0-1-3",
                  unitCode: "0.1b.1",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Toán tử số học (/, //, %, **)",
                  signature: "6 / 2 | 2105 // 100 | 2105 % 100 | 1024 ** 2",
                  meaning: "• Phép nhân dùng dấu `*` (`2 * 3` bằng `6`); phép chia `/` luôn trả số thực `float` (`6 / 2` thành `3.0`).\n• `//` chia lấy phần nguyên (làm tròn xuống tới số nguyên gần nhất); `%` lấy phần dư.\n• `**` là lũy thừa (`1024 ** 2` nghĩa là `1024` nhân `1024`).",
                  why: "Gom nhóm mã số bằng `//`, lấy phần dư kiểm tra chia hết bằng `%` và tính lũy thừa nhanh bằng `**`.",
                  dataMechanism:
                        "1. `2105 // 100` chia lấy phần nguyên được `21`.\n2. `2105 % 100` lấy phần dư được `5`.\n3. `1024 ** 2` tính `1024 * 1024` bằng `1048576`.",
                  exampleFromNotebook:
                        "raw_code = 2105\ngroup_id = raw_code // 100\nrem = raw_code % 100\nmem_kb = 1024 ** 2\nprint(group_id, rem, mem_kb)",
                  exampleOutput: "21 5 1048576",
                  beginnerGotcha:
                        "Với số âm, `-7 // 2` tính `-3.5` rồi làm tròn xuống thành `-4` (không phải `-3`). Ngoài ra `6 / 2` luôn ra `3.0` (`float`), khác `6 // 2` ra `3` (`int`).",
                  realWorldLink:
                        "Dùng `raw_code // 100` để gom nhóm mã ngành trong Income Prediction và `1024 ** 2` để tính dung lượng bộ nhớ ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [19] },
                        { nbId: "urbansound8k_cnn", cells: [4] },
                  ],
            },
            {
                  id: "u-0-1-3e",
                  unitCode: "0.1b.2",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Phép so sánh giá trị (==, !=, <, <=, >, >=)",
                  signature: "a == b | a != b | a < b | a >= b",
                  meaning: "• Phép so sánh kiểm tra quan hệ giữa hai giá trị và trả về `True` hoặc `False`.\n• `==` kiểm tra bằng nhau, `!=` kiểm tra khác nhau (khác với dấu `=` đơn dùng để gán biến).\n• `<`, `<=`, `>`, `>=` kiểm tra nhỏ hơn, nhỏ hơn hoặc bằng, lớn hơn, lớn hơn hoặc bằng.",
                  why: "Xác định đúng/sai trước khi lọc dữ liệu hay quyết định rẽ nhánh.",
                  dataMechanism:
                        "1. `25.5 % 1` cho phần dư `0.5`; so sánh `0.5 != 0` trả về `True`.\n2. `5 == 5.0` là `True` vì cùng giá trị 5; `0.25 < 1.0` là `True`; `10 >= 20` là `False`.",
                  exampleFromNotebook:
                        "has_fraction = (25.5 % 1) != 0\nprint(has_fraction, 5 == 5.0, 0.25 < 1.0, 10 >= 20)",
                  exampleOutput: "True True True False",
                  beginnerGotcha:
                        'Viết nhầm `=` đơn khi muốn kiểm tra bằng (như `5 = 5.0`) gây `SyntaxError`. So sánh số với chuỗi như `5 < "10"` gây `TypeError`.',
                  realWorldLink:
                        "Dùng để kiểm tra cột số có phần lẻ thập phân (`% 1 != 0`) trong bước làm sạch dữ liệu Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [9] }],
            },
            {
                  id: "u-0-1-2c",
                  unitCode: "0.1b.3",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "Sai số số thực & math.isclose()",
                  signature: "import math | math.isclose(0.1 + 0.2, 0.3)",
                  meaning: "• Máy tính lưu `float` theo hệ nhị phân nên nhiều số thập phân chỉ lưu xấp xỉ (`0.1 + 0.2` thành `0.30000000000000004`).\n• Vì thế phép `0.1 + 0.2 == 0.3` cho kết quả `False` ngoài dự kiến.\n• Dùng `math.isclose(a, b)` để kiểm tra hai số thực có gần bằng nhau trong ngưỡng sai số rất nhỏ hay không.",
                  why: "Tránh điều kiện kiểm tra bằng nhau trên `float` bị sai lệch do sai số nhị phân.",
                  dataMechanism:
                        "1. `raw_sum = 0.1 + 0.2` giữ `0.30000000000000004`.\n2. `raw_sum == 0.3` so khớp chính xác tuyệt đối nên ra `False`.\n3. `math.isclose(raw_sum, 0.3)` bỏ qua chênh lệch cực nhỏ nên ra `True`.",
                  exampleFromNotebook:
                        "import math\nraw_sum = 0.1 + 0.2\nprint(raw_sum)\nprint(raw_sum == 0.3, math.isclose(raw_sum, 0.3))",
                  exampleOutput: "0.30000000000000004\nFalse True",
                  beginnerGotcha:
                        "Không dùng `==` để kiểm tra bằng nhau sau khi cộng trừ số thực `float`; hãy dùng `math.isclose(a, b)`.",
                  realWorldLink:
                        "Nền tảng hiểu nguyên lý vì sao sau này NumPy có `np.allclose` khi kiểm tra ma trận số thực.",
            },
            {
                  id: "u-0-1-3b",
                  unitCode: "0.1b.4",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "So sánh giá trị vs Định danh (== vs is)",
                  signature: "a == b vs a is b | x is None | x is not None",
                  meaning: "• `==` so sánh giá trị bên trong (hai danh sách `a = [1, 2]` và `b = [1, 2]` có nội dung giống nhau nên `a == b` là `True`).\n• `is` (và phủ định `is not`) kiểm tra hai tên có cùng trỏ tới **một đối tượng duy nhất** trong bộ nhớ không (`a is b` là `False` vì tạo thành 2 danh sách riêng).\n• Toàn chương trình chỉ có một đối tượng `None` duy nhất, nên luôn kiểm tra bằng `x is None` hoặc `x is not None`.",
                  why: "Phân biệt hai biến giống nhau về nội dung với việc thực sự trỏ chung một vùng nhớ, và kiểm tra `None` đúng chuẩn.",
                  dataMechanism:
                        "1. `x = None` → `x is None` là `True`.\n2. `a = [1, 2]` và `b = [1, 2]` tạo 2 danh sách tách biệt chứa cùng giá trị → `a == b` là `True`, nhưng `a is b` là `False`.\n3. `c = a` gán thêm tên `c` trỏ chung `a` → `a is c` là `True`.",
                  exampleFromNotebook:
                        "x = None\na = [1, 2]\nb = [1, 2]\nc = a\nprint(x is None, a == b, a is b, a is c)",
                  exampleOutput: "True True False True",
                  beginnerGotcha:
                        "Chỉ dùng `is` / `is not` cho `None`; để kiểm tra hai số hay hai chuỗi có bằng nhau không, luôn dùng `==`.",
                  realWorldLink:
                        "Dùng mẫu kiểm tra `aug is not None` trong UrbanSound8K CNN khi kiểm tra tham số tùy chọn.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-0-1-3d",
                  unitCode: "0.1b.5",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: 'Mốc dương vô cực float("inf") trong so sánh',
                  signature:
                        'best_loss = float("inf") | current_loss < best_loss',
                  meaning: '• `float("inf")` tạo giá trị dương vô cực (`inf`), lớn hơn mọi số thực thông thường.\n• Khi tìm giá trị nhỏ nhất (như sai số thấp nhất), ta đặt mốc ban đầu là `float("inf")` để lần so sánh đầu `current_loss < best_loss` luôn cho `True`.',
                  why: "Tránh đặt nhầm mốc `0.0` làm điều kiện nhỏ hơn luôn sai với mọi số dương.",
                  dataMechanism:
                        '1. `best_loss = float("inf")` gắn giá trị dương vô cực.\n2. `0.25 < inf` trả về `True`.',
                  exampleFromNotebook:
                        'best_loss = float("inf")\ncurrent_loss = 0.25\nprint(current_loss < best_loss, best_loss)',
                  exampleOutput: "True inf",
                  beginnerGotcha:
                        "Nếu đặt nhầm `best_loss = 0.0` khi tìm `loss` nhỏ nhất, mọi giá trị dương đều khiến `current_loss < 0.0` ra `False` và không bao giờ cập nhật được.",
                  realWorldLink:
                        'Khởi tạo mốc `best_val_loss = float("inf")` trước vòng lặp huấn luyện trong UrbanSound8K CNN.',
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-0-1-3c",
                  unitCode: "0.1b.6",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Biểu thức Logic & Dừng sớm (and, or, not)",
                  signature: "cond1 and cond2 | cond1 or cond2 | not cond",
                  meaning: "• `not cond` đảo đúng/sai; `A and B` đòi hỏi cả hai đúng; `A or B` cần ít nhất một vế đúng (theo quy tắc `bool()`).\n• Python đọc từ trái sang phải và **dừng sớm**: với `A and B`, nếu `A` sai thì dừng ngay trả **`A`**, ngược lại trả **`B`**.\n• Với `A or B`, nếu `A` đúng thì dừng ngay trả **`A`**, ngược lại trả **`B`**.",
                  why: "Viết điều kiện bảo vệ như `x is not None and (10 / x) > 2` mà không lo lỗi chia cho `None` nhờ vế trái dừng sớm.",
                  dataMechanism:
                        '1. `x = None`: `x is not None` ra `False`, `and` dừng ngay (không chạy `10 / x`) và trả `False`.\n2. `"" or "default_mode"`: `""` là Falsy nên `or` chạy tiếp vế phải và trả `"default_mode"`.\n3. `not False` trả `True`.',
                  exampleFromNotebook:
                        'x = None\nsafe = x is not None and (10 / x) > 2\nfallback = "" or "default_mode"\nprint(safe, fallback, not False)',
                  exampleOutput: "False default_mode True",
                  beginnerGotcha:
                        '`and` và `or` trả về chính giá trị quyết định (`A` hoặc `B`): `"a" or "b"` trả `"a"` chứ không phải `True`.',
                  realWorldLink:
                        "Dùng để ghép điều kiện kiểm tra độ dài an toàn khi đọc từng hàng dữ liệu trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-1-4",
                  unitCode: "0.1b.7",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Chỉ mục chuỗi (s[i])",
                  signature: "s[0] | s[-1]",
                  meaning: "• Mỗi ký tự trong chuỗi có một vị trí đánh số gọi là **chỉ mục (index)**, đếm từ `0` bên trái (`s[0]` là ký tự đầu).\n• Có thể đếm ngược từ bên phải bằng số âm: `s[-1]` luôn lấy ký tự cuối cùng.\n• Thao tác `s[i]` chỉ đọc ký tự, không làm thay đổi chuỗi gốc.",
                  why: "Lấy nhanh ký tự đầu, ký tự cuối hoặc ký tự tại một vị trí xác định trong mã dữ liệu.",
                  dataMechanism:
                        'Với `code = "ENG-042"` (vị trí `0..6`):\n1. `code[0]` lấy ký tự vị trí `0` là `"E"`.\n2. `code[-1]` lấy ký tự cuối cùng là `"2"`; `code[4]` là `"0"`.',
                  exampleFromNotebook:
                        'code = "ENG-042"\nprint(code[0], code[4], code[-1])',
                  exampleOutput: "E 0 2",
                  beginnerGotcha:
                        "Vị trí đếm từ `0` nên chuỗi 7 ký tự chỉ có chỉ mục `0..6`; đọc vượt biên (`code[99]`) sẽ báo `IndexError`.",
                  realWorldLink:
                        "Kỹ năng nền tảng dùng chung cho mọi kiểu tuần tự từ chuỗi tới `list`, `NumPy` và `tensor`.",
            },
            {
                  id: "u-0-1-4f",
                  unitCode: "0.1b.8",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Cắt lát chuỗi (s[start:stop] & s[::-1])",
                  signature: "s[start:stop] | s[:3] | s[4:] | s[::-1]",
                  meaning: "• `s[start:stop]` cắt ra chuỗi con từ vị trí `start` đến **trước `stop`** (lấy `start`, dừng trước `stop`).\n• Bỏ `start` (`s[:3]`) là lấy từ đầu; bỏ `stop` (`s[4:]`) là lấy tới hết chuỗi.\n• Thêm bước nhảy thứ ba `s[start:stop:step]`: viết `s[::-1]` đi lùi mỗi bước `-1` để đảo ngược chuỗi.",
                  why: "Tách nhanh phần tiền tố, phần đuôi hoặc đảo ngược chuỗi chỉ trong một biểu thức ngắn.",
                  dataMechanism:
                        'Với `code = "ENG-042"`:\n1. `code[0:3]` (và `code[:3]`) lấy vị trí `0, 1, 2` thành `"ENG"` (bỏ vị trí `3`).\n2. `code[4:]` lấy từ vị trí `4` tới hết thành `"042"`.\n3. `"AB"[::-1]` đi ngược từ cuối về đầu thành `"BA"`.',
                  exampleFromNotebook:
                        'code = "ENG-042"\nprint(code[0:3], code[:3], code[4:], "AB"[::-1])',
                  exampleOutput: "ENG ENG 042 BA",
                  beginnerGotcha:
                        "Mốc `stop` luôn **không được lấy** (`code[0:3]` lấy `0, 1, 2`, không gồm vị trí `3`), nhưng cắt vượt biên (`code[4:99]`) không báo lỗi mà tự dừng ở cuối.",
                  realWorldLink:
                        "Nền tảng trực tiếp cho thao tác slicing mảng 1D/2D ở NumPy và tensor PyTorch.",
            },
            {
                  id: "u-0-1-4c",
                  unitCode: "0.1b.9",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Phương thức chuỗi, Tính bất biến & .strip()",
                  signature: "clean = raw.strip()",
                  meaning: "• Hàm gắn riêng cho một đối tượng và gọi bằng dấu chấm `s.ten(...)` gọi là **phương thức (method)**.\n• `str` là kiểu **bất biến** (không sửa đổi nội dung trực tiếp được), nên mọi phương thức chuỗi đều trả về **chuỗi mới**.\n• `s.strip()` cắt sạch khoảng trắng và ký tự xuống dòng thừa ở hai đầu chuỗi.",
                  why: "Dữ liệu đọc từ file thực tế hay dính dấu cách thừa hai đầu khiến so sánh bị sai.",
                  dataMechanism:
                        '1. `raw = "  042  "` có độ dài `7`.\n2. `clean = raw.strip()` tạo chuỗi mới `"042"` (độ dài `3`), còn `raw` gốc vẫn là `"  042  "` (độ dài `7`).',
                  exampleFromNotebook:
                        'raw = "  042  "\nclean = raw.strip()\nprint(len(raw), len(clean), clean)',
                  exampleOutput: "7 3 042",
                  beginnerGotcha:
                        "Gọi `raw.strip()` mà quên gán lại (`raw = raw.strip()`) làm kết quả bị vứt bỏ vì `raw` gốc không hề đổi.",
                  realWorldLink:
                        "Bước làm sạch nhãn thô trước khi kiểm tra chữ số trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-1-4g",
                  unitCode: "0.1b.10",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Kiểm tra nội dung chuỗi (.isdigit() & .isascii())",
                  signature: "s.isdigit() | s.isascii()",
                  meaning: '• Trước khi gọi `int(s)`, ta cần kiểm tra chuỗi có thực sự chỉ chứa chữ số hợp lệ hay không để tránh lỗi `ValueError`.\n• `s.isdigit()` trả `True` nếu chuỗi không rỗng và mọi ký tự là chữ số (theo Unicode, gồm cả chữ số đặc biệt như `"²"`).\n• `s.isascii()` trả `True` nếu toàn bộ ký tự nằm trong bảng mã ASCII chuẩn; ghép `s.isdigit() and s.isascii()` để lọc chặt chữ số `0`–`9`.',
                  why: "Lọc an toàn chuỗi chữ số sạch trước khi ép sang `int` mà không làm sập chương trình.",
                  dataMechanism:
                        '1. `"042".isdigit()` và `"042".isascii()` đều là `True`.\n2. `"-1".isdigit()` là `False` (vì có dấu `-`).\n3. `"²".isdigit()` là `True`, nhưng `"²".isascii()` là `False` nên tránh được lỗi khi gọi `int("²")`.',
                  exampleFromNotebook:
                        'print("042".isdigit(), "-1".isdigit())\nprint("042".isascii(), "²".isdigit(), "²".isascii())',
                  exampleOutput: "True False\nTrue True False",
                  beginnerGotcha:
                        '`"-1".isdigit()` và `"3.5".isdigit()` đều trả về `False` vì dấu `-` và dấu `.` không phải ký tự chữ số.',
                  realWorldLink:
                        "Mở khóa bước kiểm tra `row[4].isdigit()` khi đọc file danh mục của Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-1-4d",
                  unitCode: "0.1b.11",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: 'Ký tự thoát (\\n, \\t) & Chuỗi thô (r"...")',
                  signature: '"dong1\\ndong2" | r"C:\\new\\data"',
                  meaning: '• Trong chuỗi thường, dấu `\\` bắt đầu một ký tự đặc biệt (**escape character**): `\\n` là xuống dòng, `\\t` là dấu Tab.\n• Đôi khi đường dẫn Windows chứa chữ như `C:\\new\\data` lại có sẵn cặp `\\n` khiến Python tưởng bạn muốn xuống dòng.\n• Đặt chữ `r` ngay trước dấu nháy (`r"C:\\new\\data"`) tạo **chuỗi thô (raw string)** giữ nguyên từng dấu `\\` đúng nghĩa đen.',
                  why: "Biết cách xuống dòng khi định dạng chữ và tránh lỗi đường dẫn Windows bị hỏng bởi `\\n`, `\\t`.",
                  dataMechanism:
                        '1. `"A\\nB"` tự ngắt xuống dòng giữa `A` và `B`.\n2. `r"C:\\new\\data"` có tiền tố `r` nên không ngắt dòng mà in nguyên `C:\\new\\data`.',
                  exampleFromNotebook:
                        'two_lines = "A\\nB"\nraw_win = r"C:\\new\\data"\nprint(two_lines)\nprint(raw_win)',
                  exampleOutput: "A\nB\nC:\\new\\data",
                  beginnerGotcha:
                        'Viết `"C:\\new\\data"` thiếu tiền tố `r` sẽ biến `\\n` thành xuống dòng giữa đường dẫn.',
                  realWorldLink:
                        'Hiểu `\\n` khi ghi/đọc file văn bản ở bài `0.4c` và tiền tố `r"..."` trong biểu thức chính quy ở GĐ 1.',
            },
            {
                  id: "u-0-1-4h",
                  unitCode: "0.1b.12",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Ghép (+), Lặp (*) & Tìm chuỗi con (in)",
                  signature: 'a + b | s * 4 | "Lab" in msg',
                  meaning: '• Phép `+` giữa hai chuỗi dùng để nối nối tiếp nhau (`"AI" + "-" + "Lab"` → `"AI-Lab"`).\n• Phép `*` giữa chuỗi và số nguyên lặp lại chuỗi nhiều lần (`"=" * 4` → `"===="`).\n• Toán tử `sub in s` kiểm tra chuỗi `s` có chứa chuỗi con `sub` không (`True` hoặc `False`).',
                  why: "Nối nhãn đơn giản, tạo dòng phân cách và kiểm tra nhanh chuỗi có chứa từ khóa cần tìm hay không.",
                  dataMechanism:
                        '1. `"AI" + "-" + "Lab"` nối thành `"AI-Lab"`.\n2. `"=" * 4` lặp thành `"===="`.\n3. `"Lab" in msg` kiểm tra `"Lab"` nằm trong `"AI-Lab"` nên trả `True`.',
                  exampleFromNotebook:
                        'msg = "AI" + "-" + "Lab"\nline = "=" * 4\nprint(msg, line, "Lab" in msg)',
                  exampleOutput: "AI-Lab ==== True",
                  beginnerGotcha:
                        'Không dùng `+` nối chuỗi với số (`"age=" + 20` báo `TypeError`); hãy đổi số sang chuỗi bằng `str(20)` hoặc dùng f-string.',
                  realWorldLink:
                        "Thao tác cơ bản để kiểm tra từ khóa trong tên cột/tên file ở mọi bước tiền xử lý.",
            },
            {
                  id: "u-0-1-4e",
                  unitCode: "0.1b.13",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Biến đổi chữ: .lower(), .upper(), .replace()",
                  signature: 's.lower() | s.upper() | s.replace("_", "-")',
                  meaning: "• `.lower()` đổi toàn bộ chữ cái thành chữ thường; `.upper()` đổi thành chữ hoa.\n• `.replace(old, new)` thay toàn bộ các đoạn `old` xuất hiện trong chuỗi thành `new`.\n• Nhớ tính bất biến của chuỗi: cả ba đều **trả về chuỗi mới**, không tự sửa biến gốc.",
                  why: "Chuẩn hóa tên file về cùng chữ thường trước khi so sánh và thay thế dấu phân cách không đồng nhất.",
                  dataMechanism:
                        '1. `raw = "Cat_01.WAV"` → `low = raw.lower()` thành `"cat_01.wav"` (`raw` vẫn giữ nguyên).\n2. `low.replace("_", "-")` tạo `"cat-01.wav"`; `"ok".upper()` tạo `"OK"`.',
                  exampleFromNotebook:
                        'raw = "Cat_01.WAV"\nlow = raw.lower()\nprint(low, low.replace("_", "-"), "ok".upper())',
                  exampleOutput: "cat_01.wav cat-01.wav OK",
                  beginnerGotcha:
                        'Viết `raw.replace("_", "-")` mà không gán vào biến mới thì giá trị `raw` không hề thay đổi.',
                  realWorldLink:
                        "Chuẩn hóa tên tệp và là nền tảng trực tiếp cho nhóm `.str.*` của Pandas ở GĐ 4.",
            },
            {
                  id: "u-0-1-4i",
                  unitCode: "0.1b.14",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Tìm kiếm & Đếm chuỗi con (.startswith, .endswith, .find, .count)",
                  signature:
                        's.startswith("cat") | s.endswith(".wav") | s.find("x") | s.count("a")',
                  meaning: "• `.startswith(p)` và `.endswith(q)` kiểm tra chuỗi có bắt đầu bằng `p` hoặc kết thúc bằng `q` không (`True`/`False`).\n• `.find(sub)` tìm vị trí xuất hiện đầu tiên của `sub` trong chuỗi (trả `-1` nếu không tìm thấy).\n• `.count(sub)` đếm số lần `sub` xuất hiện không chồng lấp trong chuỗi.",
                  why: "Lọc nhanh đúng đuôi file `.wav`/`.csv`, tìm vị trí ký tự phân cách và đếm số lần xuất hiện từ khóa.",
                  dataMechanism:
                        'Với `name = "cat_audio_01.wav"`:\n1. `.startswith("cat")` và `.endswith(".wav")` đều ra `True`.\n2. `.find("audio")` ra `4` (bắt đầu từ chỉ mục 4); `.count("a")` đếm được `3` chữ `"a"`.',
                  exampleFromNotebook:
                        'name = "cat_audio_01.wav"\nprint(name.startswith("cat"), name.endswith(".wav"), name.find("audio"), name.count("a"))',
                  exampleOutput: "True True 4 3",
                  beginnerGotcha:
                        '`.find("z")` trả về `-1` khi không thấy, không phải `False` (và lưu ý `bool(-1)` là `True`!). Chỉ cần kiểm tra có chứa hay không thì dùng `"z" in s`.',
                  realWorldLink:
                        "Dùng lọc định dạng file âm thanh/bảng dữ liệu và làm nền cho xử lý chuỗi Pandas.",
            },
            {
                  id: "u-0-1-4b",
                  unitCode: "0.1b.15",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Định dạng chuỗi với f-string (:, | :.1e | :.2f | :<N)",
                  signature:
                        'f"{val:,}" | f"{lr:.1e}" | f"{acc:.2f}" | f"{name:<5}"',
                  meaning: '• Đặt chữ `f` trước dấu nháy (`f"..."`) để chèn thẳng giá trị biến vào trong `{...}`.\n• Thêm dấu `:` sau tên biến để định dạng số: `:,` thêm dấu phẩy hàng nghìn, `:.2f` giữ 2 số lẻ, `:.1e` hiển thị ký hiệu khoa học.\n• `:<5` căn lề trái trong khung rộng `5` ký tự (tự đệm dấu cách bên phải cho thẳng cột).',
                  why: "In số liệu báo cáo đẹp, gọn và thẳng cột mà không cần nối cộng `+ str(...)`.",
                  dataMechanism:
                        "Với `rows = 270123`, `lr = 0.0003`, `acc = 0.876`: `{rows:,}` → `270,123`; `{lr:.1e}` → `3.0e-04`; `{acc:.2f}` → `0.88`; `{'cat':<5}` → `'cat  '`.",
                  exampleFromNotebook:
                        "rows = 270123\nlr = 0.0003\nacc = 0.876\nprint(f\"{rows:,} | lr={lr:.1e} | acc={acc:.2f} | {'cat':<5}|\")",
                  exampleOutput: "270,123 | lr=3.0e-04 | acc=0.88 | cat  |",
                  beginnerGotcha:
                        "Quên chữ `f` ở đầu chuỗi khiến Python in nguyên chữ `{rows:,}`. Dùng `:,` cho biến chuỗi (`str`) thay vì số sẽ báo `ValueError`.",
                  realWorldLink:
                        "Dùng để in số dòng dữ liệu trong Income Prediction và định dạng bảng nhật ký huấn luyện ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [5] },
                        { nbId: "urbansound8k_cnn", cells: [26, 48] },
                  ],
            },
            {
                  id: "u-0-2-1",
                  unitCode: "0.2.1",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Rẽ nhánh có điều kiện: if / elif / else & Thụt lề",
                  signature: "if cond1: ... elif cond2: ... else: ...",
                  meaning: "• Để code xử lý khác nhau tùy điều kiện, dùng `if`, `elif` (viết tắt *else if*) và `else`.\n• Cuối dòng điều kiện đặt dấu `:`, các dòng thụt vào 4 dấu cách bên dưới là khối lệnh thuộc nhánh đó.\n• Python kiểm tra từ trên xuống và chạy **duy nhất nhánh đúng đầu tiên**, bỏ qua mọi nhánh sau.",
                  why: "Tách riêng trường hợp đặc biệt khỏi quy tắc chung dựa trên dữ liệu thực tế.",
                  dataMechanism:
                        'Với `raw_code = 2500`:\n1. `raw_code == 9920` là `False` → bỏ qua.\n2. `elif raw_code >= 2100:` là `True` → gán `label = "PREFIX_21+"` và dừng không xét `else:`.',
                  exampleFromNotebook:
                        'raw_code = 2500\nif raw_code == 9920:\n    label = "SPECIAL_9920"\nelif raw_code >= 2100:\n    label = "PREFIX_21+"\nelse:\n    label = "OTHER"\nprint(label)',
                  exampleOutput: "PREFIX_21+",
                  beginnerGotcha:
                        "Đặt điều kiện rộng (`>= 2100`) đứng trước điều kiện hẹp (`== 9920`) thì nhánh hẹp bên dưới sẽ không bao giờ chạy tới!",
                  realWorldLink:
                        "Dùng nhánh `if raw_code == 9920:` để tách mã ngành đặc biệt trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [18] }],
            },
            {
                  id: "u-0-2-1b",
                  unitCode: "0.2.2",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "Biểu thức điều kiện 1 dòng (Ternary: A if cond else B)",
                  signature: "val = A if cond else B",
                  meaning: "• Khi chỉ cần chọn một trong hai giá trị để gán vào biến, viết `A if cond else B` cho gọn.\n• Đọc là: lấy `A` nếu `cond` đúng, ngược lại lấy `B`.\n• Khác khối `if/else`, đây là một biểu thức tính ra giá trị trực tiếp nên gán được vào biến.",
                  why: 'Chọn nhanh cấu hình (như `"cuda"` hay `"cpu"`) trên một dòng gọn gàng.',
                  dataMechanism:
                        '1. `has_gpu = False` → chọn vế sau `else` là `"cpu"`.\n2. `score = 85`: `score >= 50` là `True` → chọn vế trước `if` là `"Pass"`.',
                  exampleFromNotebook:
                        'has_gpu = False\nmode = "cuda" if has_gpu else "cpu"\nscore = 85\nstatus = "Pass" if score >= 50 else "Fail"\nprint(mode, status)',
                  exampleOutput: "cpu Pass",
                  beginnerGotcha:
                        "Cả `A` và `B` bắt buộc phải là giá trị (biểu thức), không đặt lệnh gán như `x = 1` vào giữa (gây `SyntaxError`).",
                  advancedNote:
                        "Tránh lồng nhiều `A if ... else B if ...` trên cùng một dòng vì rất khó đọc; lúc đó hãy dùng khối `if/elif/else`.",
                  realWorldLink:
                        "Dùng để chọn tự động GPU hay CPU trên một dòng trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-0-2-2",
                  unitCode: "0.2.3",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Vòng lặp for & Phép cộng dồn +=",
                  signature: "for ch in text: ... | count += 1",
                  meaning: "• Vòng lặp `for x in seq:` lần lượt lấy từng phần tử trong dãy `seq` gán vào `x` rồi chạy khối lệnh thụt lề.\n• Mỗi lượt lặp chạy xong, Python tự động chuyển sang phần tử kế tiếp cho đến hết dãy.\n• `count += 1` là cách viết tắt của `count = count + 1` (tương tự `*=`, `-=`).",
                  why: "Tự động xử lý từng ký tự hay phần tử mà không phải lặp lại nhiều dòng code giống nhau.",
                  dataMechanism:
                        '1. `for ch in "AI":` lần lượt gán `ch = "A"` (in `A`, `count` thành `1`) rồi `ch = "I"` (in `I`, `count` thành `2`).\n2. Hết chuỗi, thoát vòng `for` và in `2`.',
                  exampleFromNotebook:
                        'count = 0\nfor ch in "AI":\n    print("Char:", ch)\n    count += 1\nprint("Count:", count)',
                  exampleOutput: "Char: A\nChar: I\nCount: 2",
                  beginnerGotcha:
                        "Quên dấu `:` cuối dòng `for` hoặc quên thụt lề thân lặp sẽ gây `SyntaxError`/`IndentationError`.",
                  advancedNote:
                        "Trong Python, biến lặp (`ch`) vẫn tồn tại bên ngoài thân `for` sau khi chạy xong và giữ giá trị ở lượt cuối cùng.",
                  realWorldLink:
                        "Dùng để duyệt từng dòng file trong Income Prediction và chạy qua các lượt huấn luyện ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [8] },
                        { nbId: "urbansound8k_cnn", cells: [26] },
                  ],
            },
            {
                  id: "u-0-2-2e",
                  unitCode: "0.2.4",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Hàm tạo dãy số range()",
                  signature:
                        "range(stop) | range(start, stop) | range(start, stop, step)",
                  meaning: "• Khi muốn vòng `for` chạy đúng `N` lần theo số đếm, dùng `range(...)` để sinh dãy số nguyên.\n• `range(3)` sinh `0, 1, 2`; `range(1, 4)` sinh từ `start` đến **trước `stop`** (`1, 2, 3`).\n• `range(0, 6, 2)` tăng mỗi bước thêm `step = 2` thành `0, 2, 4` (không gồm `6`).",
                  why: "Điều khiển số vòng lặp biết trước (như lặp qua 10 epoch hoặc đếm theo bước nhảy cố định).",
                  dataMechanism:
                        "1. `range(0, 6, 2)` lần lượt sinh `0`, `2`, `4` (dừng trước `6`).\n2. Biến `total` cộng dồn `0 + 0 + 2 + 4` cho kết quả `6`.",
                  exampleFromNotebook:
                        'total = 0\nfor i in range(0, 6, 2):\n    total += i\n    print("i:", i)\nprint("Total:", total)',
                  exampleOutput: "i: 0\ni: 2\ni: 4\nTotal: 6",
                  beginnerGotcha:
                        "Giá trị `stop` luôn **không được bao gồm**: `range(1, 5)` chỉ chạy `1, 2, 3, 4` chứ không chạy tới `5`.",
                  realWorldLink:
                        "Dùng trong vòng lặp `for epoch in range(...)` khi huấn luyện mô hình ở UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-0-2-2b",
                  unitCode: "0.2.5",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Vòng lặp while (Lặp khi còn đúng điều kiện)",
                  signature: "while cond: ...",
                  meaning: "• Dùng `while` khi chưa biết trước số lần lặp, chỉ biết lặp tiếp **chừng nào điều kiện còn đúng (`True`)**.\n• Mỗi vòng, Python kiểm tra điều kiện; nếu `True` thì chạy thân lặp rồi quay lên kiểm tra lại.\n• Bên trong thân `while` phải cập nhật biến điều kiện để tiến tới lúc điều kiện thành `False`.",
                  why: "Lặp lại thao tác đến khi đạt ngưỡng (như giảm dần sai số hoặc chờ người dùng nhập đúng).",
                  dataMechanism:
                        "1. Khởi tạo `loss = 8`, `steps = 0`.\n2. `8 > 2` (`True`) → `loss = 4`, `steps = 1`.\n3. `4 > 2` (`True`) → `loss = 2`, `steps = 2`.\n4. `2 > 2` (`False`) → thoát `while`.",
                  exampleFromNotebook:
                        'loss = 8\nsteps = 0\nwhile loss > 2:\n    loss = loss // 2\n    steps += 1\n    print("step:", steps, "loss:", loss)',
                  exampleOutput: "step: 1 loss: 4\nstep: 2 loss: 2",
                  beginnerGotcha:
                        "Quên cập nhật biến điều kiện bên trong thân `while` sẽ tạo **vòng lặp vô tận** làm chương trình bị treo.",
                  realWorldLink:
                        "Nền tảng cho các vòng lặp đợi điều kiện hội tụ hoặc đọc luồng dữ liệu chưa biết độ dài.",
            },
            {
                  id: "u-0-2-2c",
                  unitCode: "0.2.6",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Điều khiển vòng lặp: break vs continue (và pass)",
                  signature: "break | continue | pass",
                  meaning: "• `continue` bỏ qua phần còn lại của **lượt hiện tại** và nhảy lên đầu vòng lặp sang lượt kế tiếp.\n• `break` thoát hẳn khỏi **toàn bộ vòng lặp** ngay lập tức.\n• `pass` là lệnh giữ chỗ rỗng không làm gì cả (dùng khi chưa viết nội dung cho một nhánh thụt lề).",
                  why: "Dùng `continue` để bỏ qua dòng dữ liệu lỗi và `break` để dừng sớm ngay khi mô hình hết cải thiện.",
                  dataMechanism:
                        "Với `for n in range(1, 5)`:\n1. `n = 1`: gặp `pass` (không làm gì) → in `1`.\n2. `n = 2`: gặp `continue` → bỏ qua `print`, nhảy lên `n = 3` (in `3`).\n3. `n = 4`: gặp `break` → thoát luôn vòng `for`.",
                  exampleFromNotebook:
                        'for n in range(1, 5):\n    if n == 1:\n        pass\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print("n =", n)',
                  exampleOutput: "n = 1\nn = 3",
                  beginnerGotcha:
                        "Nhầm `pass` với `continue`: `pass` không hề bỏ qua dòng `print` bên dưới; ngoài ra `break` chỉ thoát khỏi vòng lặp trong cùng chứa nó.",
                  realWorldLink:
                        "Dùng `break` để dừng sớm (Early Stopping) trong vòng lặp huấn luyện của UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-0-2-2d",
                  unitCode: "0.2.7",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "Nhánh else của vòng lặp (for...else / while...else)",
                  signature: "for x in seq: ... else: ...",
                  meaning: "• Khối `else:` gắn ngay sau `for` hoặc `while` chỉ chạy khi vòng lặp kết thúc tự nhiên mà **không hề gặp `break`**.\n• Nếu vòng lặp bị ngắt giữa chừng bằng `break`, Python bỏ qua khối `else:`.\n• Hữu ích khi viết vòng lặp tìm kiếm để xử lý trường hợp tìm hết mà không thấy.",
                  why: "Viết logic tìm kiếm gọn sạch mà không cần thêm biến cờ `found = False`.",
                  dataMechanism:
                        "1. Vòng `for` duyệt `1, 2, 3`, không số nào bằng `5` nên không gặp `break` → chạy `else:` in `5 not found`.\n2. Vòng `while` chạm `n == 3` gặp `break` → thoát luôn và bỏ qua `else:`.",
                  exampleFromNotebook:
                        'for x in range(1, 4):\n    if x == 5:\n        break\nelse:\n    print("5 not found")\n\nn = 1\nwhile n < 5:\n    if n == 3:\n        print("Stopped at 3")\n        break\n    n += 1\nelse:\n    print("While finished")',
                  exampleOutput: "5 not found\nStopped at 3",
                  beginnerGotcha:
                        "Nhiều bạn hiểu nhầm `for...else` chạy khi vòng lặp chạy 0 lần; thực tế `else:` chỉ hỏi vòng lặp có thoát mà **không chạm `break`** hay không.",
                  realWorldLink:
                        "Mẫu tìm kiếm gọn nhẹ khi kiểm tra điều kiện dừng trong các vòng lặp duyệt dữ liệu.",
            },
            {
                  id: "u-0-3-1",
                  unitCode: "0.3.1",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "list: Tạo, Chỉ mục, Sửa phần tử & Slicing",
                  signature:
                        "xs = [7.0, 8.5] | xs[0] = 7.5 | xs[-1] | xs[start:stop]",
                  meaning: "• `list` (viết trong `[...]`) gom nhiều giá trị có thứ tự vào một biến.\n• Khác với `str`, `list` cho phép sửa trực tiếp phần tử tại một vị trí (`scores[0] = 7.5`).\n• Đọc phần tử (`xs[0]`, `xs[-1]`) và cắt lát (`xs[start:stop]`) hoạt động y hệt chuỗi.",
                  why: "Lưu nhiều điểm số, nhãn hay dòng dữ liệu theo thứ tự để cập nhật và trích xuất từng đoạn.",
                  dataMechanism:
                        "1. `scores = [7.0, 8.5, 9.0]` tạo list 3 số.\n2. `scores[0] = 7.5` đổi phần tử đầu thành `7.5`.\n3. `scores[-1]` là `9.0`; `scores[1:]` tạo list mới `[8.5, 9.0]`.",
                  exampleFromNotebook:
                        'scores = [7.0, 8.5, 9.0]\nscores[0] = 7.5\nprint("all:", scores, "last:", scores[-1], "slice:", scores[1:])',
                  exampleOutput:
                        "all: [7.5, 8.5, 9.0] last: 9.0 slice: [8.5, 9.0]",
                  beginnerGotcha:
                        "Chỉ mục bắt đầu từ `0`, nên đọc `xs[len(xs)]` (vượt ngoài `0..N-1`) sẽ báo `IndexError`.",
                  realWorldLink:
                        "Dùng lưu các cột trong một hàng CSV của Income Prediction và lịch sử kết quả qua các epoch.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-3-1e",
                  unitCode: "0.3.2",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Thêm phần tử vào list: .append(x) vs .extend(other)",
                  signature: "xs.append(x) vs xs.extend(other)",
                  meaning: "• `xs.append(x)` nhét nguyên `x` làm **đúng 1 phần tử mới** ở cuối `xs` (dù `x` là một list khác).\n• `xs.extend(other)` mở `other` ra và đổ **từng phần tử** bên trong nối vào cuối `xs`.\n• Cả hai đều sửa trực tiếp `xs` tại chỗ và **trả về `None`**.",
                  why: "Chọn đúng khi muốn thêm một cụm gộp (`.append`) hay nối từng phần tử từ một lô (`.extend`).",
                  dataMechanism:
                        "1. `a.append([2, 3])` biến `[1]` thành `[1, [2, 3]]` (độ dài `2`).\n2. `b.extend([2, 3])` biến `[1]` thành `[1, 2, 3]` (độ dài `3`).",
                  exampleFromNotebook:
                        'a = [1]\na.append([2, 3])\nb = [1]\nb.extend([2, 3])\nprint("append:", a, "len:", len(a))\nprint("extend:", b, "len:", len(b))',
                  exampleOutput:
                        "append: [1, [2, 3]] len: 2\nextend: [1, 2, 3] len: 3",
                  beginnerGotcha:
                        "Viết `a = a.append(2)` sẽ gán `None` vào `a` và làm mất toàn bộ list! Hãy gọi `a.append(2)` trên một dòng riêng.",
                  advancedNote:
                        "Truyền một số đơn như `b.extend(2)` sẽ báo `TypeError` vì số nguyên không duyệt qua từng phần tử được.",
                  realWorldLink:
                        "Dùng `all_preds.extend(...)` trong UrbanSound8K CNN để gom từng nhãn dự đoán qua các batch.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
            },
            {
                  id: "u-0-3-1f",
                  unitCode: "0.3.3",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Xóa phần tử khỏi list (.pop, .remove, del)",
                  signature: "xs.pop(i) | xs.remove(val) | del xs[i]",
                  meaning: "• `xs.pop(i)` xóa phần tử ở vị trí `i` (bỏ `i` xóa cuối) và **trả về giá trị vừa lấy ra**.\n• `del xs[i]` xóa tại vị trí `i` mà không trả về gì.\n• `xs.remove(val)` tìm và xóa lần xuất hiện **đầu tiên** mang giá trị `val` (trả `None`, lỗi `ValueError` nếu không thấy).",
                  why: "Lấy ra phần tử cần xử lý theo vị trí (`.pop`) hoặc bỏ đi giá trị rác đầu tiên khớp mẫu (`.remove`).",
                  dataMechanism:
                        "1. `xs = [10, 20, 30, 20]`: `xs.pop(1)` rút `20` ở vị trí `1` → còn `[10, 30, 20]`.\n2. `xs.remove(20)` xóa tiếp `20` đầu tiên → `[10, 30]`.\n3. `del xs[0]` xóa vị trí `0` → còn `[30]`.",
                  exampleFromNotebook:
                        "xs = [10, 20, 30, 20]\npopped = xs.pop(1)\nxs.remove(20)\ndel xs[0]\nprint(popped, xs)",
                  exampleOutput: "20 [30]",
                  beginnerGotcha:
                        "Không xóa phần tử khỏi `xs` bên trong vòng `for x in xs:` vì các phần tử sau bị dồn chỉ số làm vòng lặp nhảy cóc; hãy lặp trên bản cắt `xs[:]`.",
                  realWorldLink:
                        "Các thao tác rút và dọn phần tử chuẩn trên `list` trong Python.",
            },
            {
                  id: "u-0-3-1i",
                  unitCode: "0.3.4",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Chèn phần tử (.insert) & Kiểm tra có mặt (in)",
                  signature: "xs.insert(i, x) | x in xs",
                  meaning: "• `xs.insert(i, x)` chèn `x` vào đúng vị trí `i` và đẩy các phần tử từ `i` trở đi lùi sang phải (trả về `None`).\n• Toán tử `x in xs` kiểm tra giá trị `x` có nằm trong `list` `xs` hay không (`True` hoặc `False`).\n• Ghép `x not in xs` để kiểm tra phần tử chưa từng xuất hiện trước khi thêm.",
                  why: "Chèn thêm mục vào giữa danh sách đúng vị trí và tránh thêm trùng phần tử đã có.",
                  dataMechanism:
                        '1. `tags = ["a", "c"]` → `tags.insert(1, "b")` chèn `"b"` vào trước `"c"` thành `["a", "b", "c"]`.\n2. `"b" in tags` cho `True`; `"z" in tags` cho `False`.',
                  exampleFromNotebook:
                        'tags = ["a", "c"]\ntags.insert(1, "b")\nprint(tags, "b" in tags, "z" in tags)',
                  exampleOutput: "['a', 'b', 'c'] True False",
                  beginnerGotcha:
                        "Cũng như `.append()` và `.remove()`, `.insert()` sửa tại chỗ và trả `None`, không gán lại `tags = tags.insert(...)`.",
                  realWorldLink:
                        "Dùng trong bước lọc danh sách nhãn hợp lệ và chuẩn bị thứ tự cột.",
            },
            {
                  id: "u-0-3-1g",
                  unitCode: "0.3.5",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "List 2D (Danh sách lồng nhau grid[r][c])",
                  signature: "grid = [[1, 2], [3, 4]] | grid[r][c]",
                  meaning: "• Một `list` có thể chứa các `list` con để biểu diễn bảng nhiều hàng.\n• Đọc 2 bước từ trái sang: `grid[r]` lấy hàng thứ `r`, rồi `[c]` lấy cột `c` trong hàng đó.\n• Hàng đánh số từ `0` từ trên xuống, cột từ `0` từ trái sang.",
                  why: "Làm quen tọa độ hàng–cột trước khi thao tác bảng dữ liệu NumPy và ảnh.",
                  dataMechanism:
                        "1. `grid = [[1, 2], [3, 4]]`: hàng `0` là `[1, 2]`, hàng `1` là `[3, 4]`.\n2. `grid[1]` lấy `[3, 4]`, rồi `[0]` lấy phần tử đầu là `3`.",
                  exampleFromNotebook:
                        "grid = [[1, 2], [3, 4]]\nprint(grid[1], grid[1][0])",
                  exampleOutput: "[3, 4] 3",
                  beginnerGotcha:
                        "Viết `grid[1, 0]` (dấu phẩy trong 1 cặp ngoặc) gây `TypeError` trên Python `list`; phải viết 2 cặp ngoặc `grid[1][0]`.",
                  realWorldLink:
                        "Bước đệm trước ma trận `matrix[r, c]` ở NumPy và bảng dữ liệu.",
            },
            {
                  id: "u-0-3-1b",
                  unitCode: "0.3.6",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Sắp xếp danh sách: .sort() vs sorted()",
                  signature:
                        "xs.sort(reverse=True) vs new_xs = sorted(xs, reverse=True)",
                  meaning: "• `xs.sort()` sắp xếp **trực tiếp trên `xs`** và **trả về `None`** (truyền `reverse=True` để giảm dần).\n• `sorted(xs)` giữ nguyên `xs` ban đầu và **trả về một `list` mới** đã sắp xếp.\n• Cần giữ nguyên danh sách gốc thì dùng `sorted(xs)`; muốn sửa ngay bản gốc dùng `xs.sort()`.",
                  why: "Xếp hạng kết quả mà không vô tình xóa mất dữ liệu hay ghi đè thành `None`.",
                  dataMechanism:
                        "1. `scores = [0.7, 0.9, 0.5]`.\n2. `ranked = sorted(scores, reverse=True)` tạo `[0.9, 0.7, 0.5]`, `scores` không đổi.\n3. `ret = scores.sort()` đổi `scores` thành `[0.5, 0.7, 0.9]` và trả `ret = None`.",
                  exampleFromNotebook:
                        'scores = [0.7, 0.9, 0.5]\nranked = sorted(scores, reverse=True)\nprint("orig:", scores, "ranked:", ranked)\nret = scores.sort()\nprint("after .sort():", scores, "return:", ret)',
                  exampleOutput:
                        "orig: [0.7, 0.9, 0.5] ranked: [0.9, 0.7, 0.5]\nafter .sort(): [0.5, 0.7, 0.9] return: None",
                  beginnerGotcha:
                        "Viết `a = a.sort()` sẽ gán `None` vào `a` và làm mất toàn bộ danh sách!",
                  realWorldLink:
                        "Dùng `.sort(reverse=True)` để xếp hạng các cặp lớp hay nhầm nhất ở UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [45] }],
            },
            {
                  id: "u-0-3-1c",
                  unitCode: "0.3.7",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Tính tổng dãy số với sum()",
                  signature: "sum(nums) | sum(nums, start=0)",
                  meaning: "• Thay vì viết vòng `for` với biến `total = 0` để cộng dồn, `sum(nums)` cộng toàn bộ các số trong `nums`.\n• Trả về tổng dưới dạng số (`0` nếu danh sách rỗng `[]`).\n• Có thể truyền giá trị khởi đầu ở đối số thứ 2 (`sum([1, 2], 10)` cho `13`).",
                  why: "Tính nhanh tổng điểm, tổng số lượng hoặc trung bình (`sum(xs) / len(xs)`) chỉ trong một hàm ngắn.",
                  dataMechanism:
                        "1. `losses = [0.2, 0.5, 0.3]` → `sum(losses)` cộng `0.2 + 0.5 + 0.3` ra `1.0`.\n2. `sum([])` trả `0`.",
                  exampleFromNotebook:
                        "losses = [0.2, 0.5, 0.3]\nprint(sum(losses), sum([]))",
                  exampleOutput: "1.0 0",
                  beginnerGotcha:
                        'Gọi `sum(["a", "b"])` gây `TypeError` vì `sum()` chỉ dùng cho số; muốn ghép chuỗi hãy dùng `"".join(...)`.',
                  realWorldLink:
                        "Dùng để cộng tổng sai số và đếm tổng số tham số trong các giai đoạn sau.",
            },
            {
                  id: "u-0-3-1j",
                  unitCode: "0.3.8",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Kiểm tra điều kiện trên dãy: any() & all()",
                  signature: "any(flags) | all(flags)",
                  meaning: "• `any(xs)` duyệt từ trái sang phải, trả `True` ngay khi gặp **ít nhất một** phần tử Truthy (đúng); nếu toàn bộ sai mới trả `False`.\n• `all(xs)` trả `True` chỉ khi **tất cả** phần tử đều Truthy; gặp một phần tử Falsy là dừng ngay trả `False`.\n• Rất gọn khi kiểm tra điều kiện toàn cục trên một danh sách giá trị đúng/sai.",
                  why: 'Thay thế vòng lặp gắn biến cờ khi muốn hỏi "có cái nào đúng không?" hay "tất cả đều đúng chưa?".',
                  dataMechanism:
                        "Với `flags = [True, False, True]`:\n1. `any(flags)` gặp `True` ngay vị trí đầu → trả `True`.\n2. `all(flags)` gặp `False` ở vị trí thứ 2 → dừng ngay trả `False`.",
                  exampleFromNotebook:
                        "flags = [True, False, True]\nprint(any(flags), all(flags), any([]), all([]))",
                  exampleOutput: "True False False True",
                  beginnerGotcha:
                        "Với danh sách rỗng `[]`: `any([])` là `False`, nhưng `all([])` lại là `True` (vì không có phần tử nào sai bên trong).",
                  realWorldLink:
                        "Chuẩn bị trực tiếp cho `.any()` / `.all()` khi kiểm tra mặt nạ Boolean trong NumPy.",
            },
            {
                  id: "u-0-3-1d",
                  unitCode: "0.3.9",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Chuyển đổi Chuỗi ↔ List (.split & .join)",
                  signature: "s.split(sep) | sep.join(parts)",
                  meaning: "• `s.split(sep)` cắt chuỗi `s` tại mỗi chỗ có `sep`, trả về một `list` các chuỗi con (bỏ `sep` tự cắt theo khoảng trắng).\n• `sep.join(parts)` làm chiều ngược lại: dùng chuỗi phân cách `sep` nối mọi chuỗi trong `parts` thành một chuỗi duy nhất.\n• Rất tiện để tách dữ liệu ngăn cách bởi dấu `,` hoặc `-` và ghép lại thành chuỗi sạch.",
                  why: "Tách tiền tố từ nhãn ghép và nối nhiều tên cột thành một dòng CSV hoàn chỉnh.",
                  dataMechanism:
                        '1. `"ENG - Civil".split("-")` cắt thành `["ENG ", " Civil"]`, lấy `[0].strip()` ra `"ENG"`.\n2. `",".join(["AGE", "SEX"])` chèn `","` vào giữa thành `"AGE,SEX"`.',
                  exampleFromNotebook:
                        'raw_label = "ENG - Civil"\nprefix = raw_label.split("-")[0].strip()\nheader = ",".join(["AGE", "SEX", "PINCP"])\nprint(prefix, "|", header)',
                  exampleOutput: "ENG | AGE,SEX,PINCP",
                  beginnerGotcha:
                        '`.join()` là phương thức của chuỗi phân cách (`",".join(xs)`), không phải của `list`: viết `xs.join(",")` sẽ báo `AttributeError` (lỗi kiểu đó không có phương thức này).',
                  advancedNote:
                        'Nếu danh sách chứa số như `[1, 2]`, `",".join([1, 2])` báo `TypeError` vì `.join()` chỉ nối chuỗi `str`.',
                  realWorldLink:
                        'Dùng `raw_label.split("-")[0].strip()` để gom nhóm mã nghề nghiệp trong Income Prediction.',
                  realWorldRefs: [{ nbId: "income_prediction", cells: [18] }],
            },
            {
                  id: "u-0-3-3",
                  unitCode: "0.3.10",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "tuple (Bộ cố định), Dấu phẩy (x,) & isinstance đa kiểu",
                  signature:
                        "shape = (128, 173) | single = (3,) | isinstance(x, (int, float))",
                  meaning: "• `tuple` viết bằng ngoặc tròn `(...)`: lưu bộ giá trị theo thứ tự và **không thêm/xóa/sửa** vị trí phần tử được.\n• Vì `(...)` cũng dùng nhóm phép toán, tuple 1 phần tử **bắt buộc có dấu phẩy cuối** `(3,)`.\n• `isinstance(x, (int, float))` kiểm tra `x` có thuộc một trong nhiều kiểu liệt kê trong tuple không.",
                  why: "Bảo vệ cặp kích thước `(cao, rộng)` khỏi bị sửa nhầm và kiểm tra nhiều kiểu số hợp lệ cùng lúc.",
                  dataMechanism:
                        "1. `shape = (128, 173)` tạo tuple 2 phần tử (`shape[0]` là `128`).\n2. `single = (3,)` có `,` nên là `tuple`; `(3)` không dấu phẩy chỉ là `int`.\n3. `isinstance(3.5, (int, float))` trả `True`.",
                  exampleFromNotebook:
                        "shape = (128, 173)\nsingle = (3,)\nnot_tuple = (3)\nprint(shape[0], type(single), type(not_tuple), isinstance(3.5, (int, float)))",
                  exampleOutput: "128 <class 'tuple'> <class 'int'> True",
                  beginnerGotcha:
                        "Viết `(3)` chỉ cho số `3` (`int`), không phải `tuple`; luôn phải viết `(3,)` cho tuple 1 phần tử.",
                  advancedNote:
                        "`tuple` cố định khung con trỏ ngoài: nếu một phần tử bên trong tuple là `list` thì nội dung `list` đó vẫn sửa được.",
                  realWorldLink:
                        "Dùng biểu diễn kích thước ảnh spectrogram `(128, 173)` và kiểm tra `isinstance(x, (int, float))` trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-0-3-3b",
                  unitCode: "0.3.11",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Giải nén Tuple/List (Unpacking) & Biến bỏ qua (_)",
                  signature: "waveform, _ = (data, sr) | a, b = [10, 20]",
                  meaning: "• Khi hàm trả về bộ nhiều giá trị như `(âm_thanh, tần_số)`, đặt nhiều biến bên trái `=` để tách thẳng từng phần tử gọi là **Unpacking**.\n• Phần tử thứ 0 gán vào biến thứ nhất, phần tử thứ 1 gán vào biến thứ hai từ trái sang.\n• Tên biến `_` là tên hợp lệ bình thường, theo quy ước dùng hứng giá trị mà bạn cố tình bỏ qua.",
                  why: "Gán tên rõ nghĩa cho nhiều giá trị trả về mà không phải viết `res[0]`, `res[1]` khó nhớ.",
                  dataMechanism:
                        "1. `pair = ([0.1, -0.2], 22050)` → `waveform, _ = pair` gán `[0.1, -0.2]` vào `waveform` và bỏ qua `22050` vào `_`.\n2. `a, b = [10, 20]` gán `a = 10`, `b = 20`.",
                  exampleFromNotebook:
                        "pair = ([0.1, -0.2], 22050)\nwaveform, _ = pair\na, b = [10, 20]\nprint(len(waveform), a, b)",
                  exampleOutput: "2 10 20",
                  beginnerGotcha:
                        "Số biến bên trái dấu `=` phải khớp chính xác số phần tử bên phải, nếu lệch sẽ báo `ValueError`.",
                  realWorldLink:
                        "Mở khóa `waveform, _ = librosa.load(...)` ở UrbanSound8K CNN và `fig, ax = plt.subplots(...)` trong các bài vẽ đồ thị.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [7, 9] },
                        { nbId: "income_prediction", cells: [13, 38] },
                  ],
            },
            {
                  id: "u-0-3-2",
                  unitCode: "0.3.12",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Đánh số thứ tự khi lặp với enumerate()",
                  signature: "for idx, item in enumerate(xs, start=1): ...",
                  meaning: "• `enumerate(xs)` ghép thêm số thứ tự đếm từ `0` vào từng phần tử thành từng cặp `(chỉ_số, phần_tử)`.\n• Truyền `start=1` (`enumerate(xs, start=1)`) để đếm từ `1` thay vì `0`.\n• Kết quả trả về từ `enumerate(...)` chỉ **duyệt được đúng 1 lượt**; muốn giữ lại dùng nhiều lần hãy bọc `list(...)`.",
                  why: "Vừa có số thứ tự vừa có giá trị trong vòng `for` mà không phải tự tăng biến đếm thủ công.",
                  dataMechanism:
                        "1. `lrs = [0.1, 0.01]` → `enumerate(lrs, start=1)` sinh lần lượt `(1, 0.1)` và `(2, 0.01)`.\n2. `idx, lr` giải nén cặp đó ở mỗi lượt lặp để in `1 0.1` và `2 0.01`.",
                  exampleFromNotebook:
                        "lrs = [0.1, 0.01]\nfor idx, lr in enumerate(lrs, start=1):\n    print(idx, lr)",
                  exampleOutput: "1 0.1\n2 0.01",
                  beginnerGotcha:
                        "Lưu kết quả vào biến `pairs = enumerate(lrs)` rồi duyệt hết 1 lần bằng `list(pairs)` thì lần duyệt thứ hai sẽ rỗng `[]`!",
                  realWorldLink:
                        "Dùng đánh số nhóm nghề từ 1 trong Income Prediction và đánh số tốc độ học thử nghiệm ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [18] },
                        { nbId: "urbansound8k_cnn", cells: [28] },
                  ],
            },
            {
                  id: "u-0-3-2b",
                  unitCode: "0.3.13",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Ghép cặp song song khi lặp với zip()",
                  signature: "for a, b in zip(list_a, list_b): ...",
                  meaning: "• `zip(list_a, list_b)` ghép từng cặp phần tử cùng vị trí từ hai hay nhiều danh sách: `(a[0], b[0])`, `(a[1], b[1])`,...\n• Nếu độ dài các danh sách lệch nhau, `zip` mặc định **dừng ngay theo danh sách ngắn hơn**.\n• Giống `enumerate`, kết quả `zip(...)` cũng chỉ duyệt được **đúng 1 lượt** nếu không bọc `list(...)`.",
                  why: "Duyệt song song hai danh sách tương ứng (như tên lớp và điểm số) mà không cần dùng chỉ số `i`.",
                  dataMechanism:
                        '1. `zip(["A", "B", "C"], [82, 87])` chỉ ghép được 2 cặp `("A", 82)` và `("B", 87)` (bỏ `"C"` vì list điểm chỉ có 2 phần tử).\n2. `for name, score in ...` giải nén và in từng cặp.',
                  exampleFromNotebook:
                        'names = ["A", "B", "C"]\nscores = [82, 87]\nfor name, score in zip(names, scores):\n    print(name, score)',
                  exampleOutput: "A 82\nB 87",
                  beginnerGotcha:
                        "Nếu một danh sách ngắn hơn danh sách kia, `zip(...)` im lặng cắt bỏ phần dư ở danh sách dài; ngoài ra duyệt xong 1 lượt thì đối tượng `zip` sẽ cạn rỗng.",
                  realWorldLink:
                        "Dùng `zip(bars, f1_scores)` để gán nhãn số lên từng cột biểu đồ ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [40, 45] },
                  ],
            },
            {
                  id: "u-0-3-4",
                  unitCode: "0.3b.1",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Dictionary cơ bản ({key: value}, d[k] & in)",
                  signature:
                        'gender_map = {1: "Male", 2: "Female"} | gender_map[1]',
                  meaning: '• `list` chỉ tra bằng số thứ tự `0, 1, 2`. Khi muốn tra cứu trực tiếp theo mã hoặc tên (như `1 → "Male"`), dùng **`dict`** lưu từng cặp `key: value` trong `{...}`.\n• `d[k]` đọc giá trị của khóa `k`; `d[k] = v` thêm mới hoặc ghi đè giá trị nếu `k` đã có.\n• `k in d` kiểm tra khóa `k` có tồn tại trong từ điển hay không (`True`/`False`).',
                  why: "Tra bảng giải mã hoặc lưu cấu hình theo tên khóa rõ nghĩa thay vì nhớ vị trí số.",
                  dataMechanism:
                        '1. `gender_map = {1: "Male"}` tạo dict 1 cặp.\n2. `gender_map[2] = "Female"` thêm cặp mới.\n3. `1 in gender_map` cho `True`; `gender_map[1]` trả `"Male"`.',
                  exampleFromNotebook:
                        'gender_map = {1: "Male"}\ngender_map[2] = "Female"\nprint(1 in gender_map, 9 in gender_map, gender_map[1])',
                  exampleOutput: "True False Male",
                  beginnerGotcha:
                        "Đọc `d[k]` với khóa chưa tồn tại sẽ văng `KeyError`; hãy kiểm tra `k in d` trước hoặc dùng `.get()` ở bài kế tiếp.",
                  realWorldLink:
                        "Dùng lưu bảng giải mã nhãn và ánh xạ lớp `id → tên lớp` trong cả 2 dự án chuyển giao.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [8] },
                        { nbId: "urbansound8k_cnn", cells: [6] },
                  ],
            },
            {
                  id: "u-0-3-4e",
                  unitCode: "0.3b.2",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Dict lồng nhau & Duyệt khóa/cặp (.keys, .items)",
                  signature:
                        'nested["SEX"][1] = "Male" | for k, v in d.items(): ...',
                  meaning: '• Giá trị trong `dict` có thể là một `dict` con khác (như `dict_values["SEX"] = {}`), tạo bảng tra 2 tầng `d[cột][mã]`.\n• `.keys()` cho tập các khóa (cần bọc `list(...)` nếu muốn thành list); `.items()` trả từng cặp `(khóa, giá_trị)` để giải nén thẳng trong `for`.\n• Duyệt `for k, v in d.items():` là cách chuẩn để in hoặc xử lý cả khóa lẫn giá trị.',
                  why: "Lưu từ điển giải mã cho nhiều cột bảng cùng lúc và duyệt gọn toàn bộ cặp khóa–giá trị.",
                  dataMechanism:
                        '1. `dict_values = {"SEX": {}}` khởi tạo trước dict con cho `"SEX"` rồi gán `[1]` và `[2]`.\n2. `list(dict_values.keys())` lấy `[\'SEX\']`; `.items()` của dict con lần lượt trả `(1, "Male")` và `(2, "Female")`.',
                  exampleFromNotebook:
                        'dict_values = {"SEX": {}}\ndict_values["SEX"][1] = "Male"\ndict_values["SEX"][2] = "Female"\nprint("keys:", list(dict_values.keys()))\nfor code, label in dict_values["SEX"].items():\n    print(code, "->", label)',
                  exampleOutput: "keys: ['SEX']\n1 -> Male\n2 -> Female",
                  beginnerGotcha:
                        'Gán thẳng `dict_values["SEX"][1] = "Male"` khi khóa ngoài `"SEX"` chưa được khởi tạo thành `{}` sẽ văng `KeyError: \'SEX\'`.',
                  advancedNote:
                        "`d.keys()` trả về view object (`dict_keys`), không phải `list`, nên `d.keys()[0]` báo `TypeError` nếu chưa bọc `list(d.keys())`.",
                  realWorldLink:
                        "Cấu trúc cốt lõi của `dict_values[col][code] = label` khi giải mã toàn bộ bảng Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-3-4b",
                  unitCode: "0.3b.3",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Truy xuất an toàn: .get() vs .setdefault()",
                  signature:
                        'd.get("k", default) vs d.setdefault("k", default)',
                  meaning: "• `d.get(k, default)` trả giá trị của `k` nếu có; nếu thiếu thì trả `default` và **không sửa `d`** (bỏ `default` trả `None`).\n• `d.setdefault(k, default)` nếu `k` chưa có thì **ghi thêm `k: default` vào `d`** rồi trả giá trị đó.\n• Dùng `.get()` khi chỉ đọc an toàn; dùng `.setdefault()` khi muốn tạo sẵn giá trị khởi đầu nếu thiếu.",
                  why: "Đọc khóa tùy chọn không sợ `KeyError` và khởi tạo nhanh thùng chứa mặc định khi nhóm dữ liệu.",
                  dataMechanism:
                        '1. `cfg = {"lr": 0.001}`: `cfg.get("epochs", 10)` trả `10` nhưng `cfg` giữ nguyên.\n2. `buf = cfg.setdefault("tags", [])` ghi thêm `"tags": []` vào `cfg`, sau đó `buf.append("base")` hiện luôn trong `cfg`.',
                  exampleFromNotebook:
                        'cfg = {"lr": 0.001}\nepochs = cfg.get("epochs", 10)\nprint("after get:", epochs, cfg)\nbuf = cfg.setdefault("tags", [])\nbuf.append("base")\nprint("after setdefault:", cfg)',
                  exampleOutput:
                        "after get: 10 {'lr': 0.001}\nafter setdefault: {'lr': 0.001, 'tags': ['base']}",
                  beginnerGotcha:
                        'Không truyền đối số dự phòng cho `.get("k")` sẽ nhận `None` khi khóa thiếu; nhớ kiểm tra `if val is None:` trước khi tính toán.',
                  realWorldLink:
                        "Dùng `aug.get(...)` và `scale_map.get(...)` đọc cấu hình tùy chọn trong UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [16, 35] },
                  ],
            },
            {
                  id: "u-0-3-4d",
                  unitCode: "0.3b.4",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "Cập nhật, Xóa & Duyệt Giá trị Dict (.values, .pop, .update, del, dict())",
                  signature:
                        "dict(pairs) | d.update(other) | d.pop(k, default) | d.values() | del d[k]",
                  meaning: "• `dict(...)` tạo dict từ danh sách cặp `(k, v)` (giữ nguyên thứ tự chèn); `.update(other)` gộp hoặc ghi đè cặp từ `other` vào `d` tại chỗ.\n• `.pop(k, default)` xóa khóa `k` và **trả về giá trị** (trả `default` nếu thiếu); `del d[k]` xóa thẳng khóa `k`.\n• `.values()` trả về tất cả giá trị đang nằm trong `d`.",
                  why: "Trộn cấu hình mặc định với tùy chỉnh người dùng và rút bỏ an toàn các khóa tạm.",
                  dataMechanism:
                        '1. `d = dict([("a", 1), ("b", 2)])` → `d.update({"b": 20, "c": 3})` cập nhật `"b"` thành `20` và thêm `"c": 3`.\n2. `d.pop("c")` trả `3` và xóa `"c"`; `del d["a"]` xóa `"a"`, còn `list(d.values())` là `[20]`.',
                  exampleFromNotebook:
                        'd = dict([("a", 1), ("b", 2)])\nd.update({"b": 20, "c": 3})\nval_c = d.pop("c")\ndel d["a"]\nprint(val_c, len(d), list(d.values()), d)',
                  exampleOutput: "3 1 [20] {'b': 20}",
                  beginnerGotcha:
                        'Gọi `d.pop("missing")` thiếu giá trị dự phòng sẽ văng `KeyError`; `d.update(...)` sửa tại chỗ và trả `None`.',
                  realWorldLink:
                        "Dùng `dict(enumerate(CLASS_NAMES))` trong UrbanSound8K CNN để tạo bảng ánh xạ id → nhãn âm thanh.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [6] }],
            },
            {
                  id: "u-0-3-5",
                  unitCode: "0.3b.5",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "set (Khử trùng lặp & Phép toán tập hợp)",
                  signature: "empty = set() | A - B | A & B | A | B",
                  meaning: "• `set` (tập hợp) chỉ giữ mỗi phần tử **duy nhất 1 lần**, không có thứ tự hay chỉ mục `s[0]`.\n• Tạo rỗng bằng `set()`, thêm bằng `.add(x)`, kiểm tra nhanh có mặt bằng `x in my_set`.\n• Phép toán hai tập hợp: hiệu `A - B` (có ở A, thiếu ở B), giao `A & B` (chung cả hai), hợp `A | B` (gộp hai tập).",
                  why: "Loại bỏ giá trị trùng và tìm ngay các mã lạ xuất hiện trong dữ liệu nhưng thiếu trong bảng chuẩn.",
                  dataMechanism:
                        "1. `actual = set([11, 21, 11, 99])` tự khử trùng thành `{11, 21, 99}`.\n2. `actual - known` lấy phần riêng `{99}`; `actual & known` lấy `{11, 21}`; `actual | known` gộp cả hai.",
                  exampleFromNotebook:
                        'empty = set()\nactual = set([11, 21, 11, 99])\nknown = {11, 21}\nprint("empty len:", len(empty), "| in:", 11 in known)\nprint("diff:", actual - known, "inter:", sorted(actual & known), "union:", sorted(actual | known))',
                  exampleOutput:
                        "empty len: 0 | in: True\ndiff: {99} inter: [11, 21] union: [11, 21, 99]",
                  beginnerGotcha:
                        "Viết `{}` tạo ra **`dict` rỗng**, KHÔNG phải `set` rỗng (`{}.add(1)` gây `AttributeError`); muốn `set` rỗng phải viết `set()`.",
                  advancedNote:
                        "Tra cứu `x in my_set` có độ phức tạp trung bình `O(1)` (nhanh gần như tức thì kể cả tập rất lớn), nhưng phần tử của `set` bắt buộc phải hashable (học ở `0.3b.7`).",
                  realWorldLink:
                        "Dùng phép trừ tập hợp trong Income Prediction để phát hiện mã ngành lạ chưa có trong bảng tra.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [19] }],
            },
            {
                  id: "u-0-3-6",
                  unitCode: "0.3b.6",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Mô hình bộ nhớ: Mutable vs Immutable & Tham chiếu",
                  signature:
                        "b = a (cùng đối tượng) | list/dict (mutable) vs int/str/tuple (immutable)",
                  meaning: "• Gán `b = a` không sao chép dữ liệu mà chỉ gắn thêm nhãn `b` trỏ tới **cùng đối tượng** với `a`.\n• Kiểu **immutable** (bất biến: `int`, `float`, `str`, `tuple`) không đổi được bên trong; gán `y += 1` trỏ `y` sang số mới nên `x` giữ nguyên.\n• Kiểu **mutable** (khả biến: `list`, `dict`, `set`) sửa trực tiếp nội dung bên trong nên mọi tên biến trỏ chung đều thấy đổi theo.",
                  why: "Giải thích vì sao sửa `b` sau `b = a` lại khiến `a` bị đổi theo khi làm việc với `list` hoặc `dict`.",
                  dataMechanism:
                        "1. `x = 10; y = x; y += 1`: `int` bất biến nên `y` trỏ sang `11`, `x` vẫn `10` (`x is y` là `False`).\n2. `a = [1, 2]; b = a; b.append(3)`: sửa chung 1 list trong RAM nên `a` cũng thành `[1, 2, 3]` (`a is b` là `True`).",
                  exampleFromNotebook:
                        'x = 10\ny = x\ny += 1\na = [1, 2]\nb = a\nb.append(3)\nprint("immutable:", x, y, x is y)\nprint("mutable a:", a, "b:", b, "same:", a is b)',
                  exampleOutput:
                        "immutable: 10 11 False\nmutable a: [1, 2, 3] b: [1, 2, 3] same: True",
                  beginnerGotcha:
                        "Gán `b = a` trên `list` rồi sửa `b[0] = 99` sẽ sửa luôn `a[0]`; phép `b += [3]` trên `list` cũng sửa trực tiếp tại chỗ.",
                  realWorldLink:
                        "Giải thích lý do phải tạo bản sao tách biệt bảng dữ liệu khi xử lý feature ở Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [6, 7] }],
            },
            {
                  id: "u-0-3-4c",
                  unitCode: "0.3b.7",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "later",
                  term: "Tính chất Hashable (Điều kiện làm key dict & phần tử set)",
                  signature:
                        'hash("SEX") | hash((1, 2)) | {[1, 2]: "err"} -> TypeError',
                  meaning: "• Để `dict` và `set` tìm kiếm cực nhanh, Python gọi `hash(x)` biến khóa thành mã số nguyên cố định chỉ tới ngăn nhớ.\n• **Hashable** nghĩa là nội dung không thể đổi sau khi đưa vào `dict`/`set`: `int`, `float`, `str`, `bool`, `None` và `tuple` chỉ chứa phần tử bất biến.\n• Kiểu mutable (`list`, `dict`, `set`) có thể bị sửa nội dung nên bị tắt `hash`; dùng làm key `dict` hay phần tử `set` sẽ báo `TypeError`.",
                  why: "Biết ngay khi nào dùng được `tuple` làm khóa `dict` / phần tử `set` và tránh lỗi `unhashable type`.",
                  dataMechanism:
                        '1. `(0, 1)` và `"status"` đều bất biến → hợp lệ làm khóa cho `coord_map` và `isinstance(hash("status"), int)` là `True`.\n2. `{[0, 1]: "err"}` dùng `list` làm khóa nên văng `TypeError`.',
                  exampleFromNotebook:
                        'coord_map = {(0, 1): "top-right", "status": "ok"}\nprint(coord_map[(0, 1)], isinstance(hash("status"), int))',
                  exampleOutput: "top-right True",
                  beginnerGotcha:
                        "`tuple` có chứa `list` bên trong như `([1, 2], 3)` **vẫn không hashable** và sẽ báo `TypeError` khi làm khóa `dict` hoặc đưa vào `set`.",
                  advancedNote:
                        "Trong Python, `1 == 1.0 == True` và có cùng giá trị `hash`, nên khóa `1` và `True` trong cùng một `dict` sẽ ghi đè lẫn nhau. Ngoài ra `hash(str)` thay đổi ngẫu nhiên mỗi lần khởi động Python.",
                  realWorldLink:
                        "Giải thích triệt để lỗi `TypeError: unhashable type` khi dùng khóa sai kiểu cho `dict` hoặc `set` trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [19] }],
            },
            {
                  id: "u-0-3-6b",
                  unitCode: "0.3b.8",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Sao chép dữ liệu: Shallow (.copy()) vs Deep (copy.deepcopy())",
                  signature: "shallow = a.copy() vs deep = copy.deepcopy(a)",
                  meaning: "• Để tách bản sao `list`/`dict` không dính sửa chung như `b = a`, ta cần sao chép sang đối tượng mới (nạp công cụ từ `import copy`).\n• **Shallow copy (`a.copy()`):** tạo vỏ ngoài mới, nhưng các `list`/`dict` con lồng bên trong **vẫn trỏ chung** với bản gốc.\n• **Deep copy (`copy.deepcopy(a)`):** sao chép toàn bộ mọi tầng lồng bên trong thành các bản mới tách rời 100%.",
                  why: "Ngăn lỗi sửa cấu hình con lồng nhau của thí nghiệm sau làm hỏng luôn cấu hình thí nghiệm trước.",
                  dataMechanism:
                        "1. `orig = [[1, 2]]` → `shallow = orig.copy()` có `shallow[0]` trỏ chung `[1, 2]` với `orig`.\n2. `shallow[0].append(99)` sửa cả `orig` thành `[[1, 2, 99]]`, còn `deep` (`copy.deepcopy`) vẫn là `[[1, 2]]`.",
                  exampleFromNotebook:
                        'import copy\norig = [[1, 2]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\nshallow[0].append(99)\nprint("orig:", orig, "deep:", deep)',
                  exampleOutput: "orig: [[1, 2, 99]] deep: [[1, 2]]",
                  beginnerGotcha:
                        "Cắt lát `b = a[:]` cũng chỉ là **shallow copy** giống `a.copy()`, không tách được các `list`/`dict` lồng từ tầng 2 trở vào.",
                  advancedNote:
                        "`copy.deepcopy` dùng cơ chế đệ quy (học ở bài `0.4.7`) để đi xuyên mọi tầng lồng nhau và tự xử lý vòng tham chiếu.",
                  realWorldLink:
                        "Nền tảng cho việc tách bản sao bảng bằng `.copy()` ở Income Prediction và sao chép tensor bằng `.clone()` ở UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [6, 7] },
                        { nbId: "urbansound8k_cnn", cells: [11] },
                  ],
            },
            {
                  id: "u-0-4-1",
                  unitCode: "0.4.1",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Định nghĩa Hàm (def) & Giá trị trả về (return vs print())",
                  signature: "def double(n): return n * 2 | res = double(5)",
                  meaning: "• Thay vì chép lặp một phép tính nhiều nơi, `def double(n):` đóng gói đoạn code thụt lề (thân hàm) vào một tên duy nhất (`n` là biến chờ nhận đầu vào).\n• Python chỉ **ghi nhớ** khi gặp `def`; thân hàm chỉ chạy lúc gọi như `double(5)`.\n• `return` gửi kết quả về nơi gọi để lưu biến/tính tiếp, còn `print()` chỉ in chữ ra màn hình (hàm thiếu `return` trả về `None`).",
                  why: "Tái sử dụng logic xử lý một nơi duy nhất và hiểu rõ khác biệt giữa hiển thị (`print`) với trả giá trị (`return`).",
                  dataMechanism:
                        "1. `def double(n):` lưu hàm vào RAM (chưa chạy).\n2. `a = double(5)` gán `n = 5`, `return 10` gửi `10` về gán cho `a`.\n3. `b = show(5)` chỉ in `In: 10`, không có `return` nên `b = None`.",
                  exampleFromNotebook:
                        'def double(n):\n    return n * 2\n\ndef show(n):\n    print("In:", n * 2)\n\na = double(5)\nb = show(5)\nprint("a =", a, "| b =", b)',
                  exampleOutput: "In: 10\na = 10 | b = None",
                  beginnerGotcha:
                        "Dùng `print()` thay cho `return` bên trong hàm làm biến nhận kết quả thành `None`; ngoài ra mọi dòng viết sau `return` trong cùng nhánh đều không chạy.",
                  realWorldLink:
                        "Nền tảng đóng gói các bước xử lý dùng lại nhiều lần trong mọi dự án Python.",
            },
            {
                  id: "u-0-4-1a",
                  unitCode: "0.4.2",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Tham số (Parameter), Đối số (Argument) & Giá trị mặc định",
                  signature:
                        'def greet(name, punct="!"): ... | greet("An") | greet("An", "?")',
                  meaning: '• **Parameter (tham số)** là biến chờ ở dòng `def` (`name`, `punct`); **Argument (đối số)** là giá trị thật truyền vào khi gọi (`"An"`).\n• Đặt `punct="!"` tạo **giá trị mặc định**: nếu lúc gọi bỏ qua đối số này, Python tự dùng `"!"`.\n• Khi truyền không ghi tên (`greet("An", "?")`), Python ghép từng đối số theo thứ tự từ trái sang phải.',
                  why: "Cho phép hàm có tùy chọn linh hoạt mà lời gọi thông thường vẫn ngắn gọn nhờ giá trị mặc định.",
                  dataMechanism:
                        'Với `def greet(name, punct="!")`:\n1. `greet("An")`: `name = "An"`, `punct` không truyền nên lấy mặc định `"!"` → `"Hello An!"`.\n2. `greet("An", "?")`: ghép theo thứ tự → `name = "An"`, `punct = "?"` → `"Hello An?"`.',
                  exampleFromNotebook:
                        'def greet(name, punct="!"):\n    print("Hello", name + punct)\n\ngreet("An")\ngreet("An", "?")',
                  exampleOutput: "Hello An!\nHello An?",
                  beginnerGotcha:
                        "Khi định nghĩa hàm, các tham số có `= mặc định` phải đặt **sau** các tham số không có mặc định (`def f(a=1, b):` gây `SyntaxError`).",
                  realWorldLink:
                        "Dùng giá trị mặc định cho lời gọi nạp dữ liệu `ACSDataSource(...)` trong Income Prediction và `librosa.load(...)` trong UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [5] },
                        { nbId: "urbansound8k_cnn", cells: [9] },
                  ],
            },
            {
                  id: "u-0-4-1c",
                  unitCode: "0.4.3",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Positional vs Keyword Arguments & Quy tắc thứ tự",
                  signature:
                        'greet("An", punct="?") | greet(punct=".", name="An")',
                  meaning: "• **Positional argument** truyền giá trị trần, Python ghép theo vị trí từ trái sang phải.\n• **Keyword argument** ghi rõ `tên_tham_số=giá_trị`, Python ghép theo tên nên đổi thứ tự vẫn chạy đúng.\n• Khi trộn cả hai trong cùng một lời gọi, **positional bắt buộc đứng trước keyword**.",
                  why: 'Giúp lời gọi có nhiều tham số cấu hình (`sr=22050`, `encoding="utf-8"`) dễ đọc và không phụ thuộc vị trí.',
                  dataMechanism:
                        '1. `greet(punct=".", name="An")` ghép theo tên → `name="An"`, `punct="."` → `"Hello An."`.\n2. `greet("An", punct="?")` đặt positional `"An"` trước keyword `punct="?"` → hợp lệ.\n3. Viết `greet(name="An", "?")` gây `SyntaxError` vì sau `name="An"` Python không biết `"?"` ghép vào đâu.',
                  exampleFromNotebook:
                        'def greet(name, punct="!"):\n    print("Hello", name + punct)\n\ngreet("An", punct="?")\ngreet(punct=".", name="An")\n# greet(name="An", "?") -> SyntaxError',
                  exampleOutput: "Hello An?\nHello An.",
                  beginnerGotcha:
                        'Đặt positional argument đứng sau keyword argument (như `greet(name="An", "?")`) luôn báo `SyntaxError`.',
                  realWorldLink:
                        "Áp dụng rộng rãi khi truyền từ khóa cấu hình như `librosa.load(path, sr=SAMPLE_RATE)` trong UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [5] },
                        { nbId: "urbansound8k_cnn", cells: [9] },
                  ],
            },
            {
                  id: "u-0-4-1b",
                  unitCode: "0.4.4",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Bẫy tham số mặc định mutable (buf=[] vs buf=None)",
                  signature: "def f(x, buf=None): if buf is None: buf = []",
                  meaning: "• Với `def add_bad(x, buf=[]):`, Python tạo chiếc `list` `[]` **đúng 1 lần lúc đọc lệnh `def`**.\n• Vì `list` là mutable và `.append()` sửa tại chỗ, các lần gọi thiếu `buf` đều dùng lại và dồn tiếp vào **cùng chiếc `list` mặc định đó**.\n• Cách an toàn: đặt mặc định `buf=None`, rồi tạo `buf = []` mới bên trong hàm khi `buf is None`.",
                  why: "Tránh lỗi dữ liệu của lần gọi trước âm thầm dính sang lần gọi sau.",
                  dataMechanism:
                        "1. `a = add_bad(1)` dùng list mặc định và thêm `1` → `[1]`.\n2. `b = add_bad(2)` dùng lại chính list đó thêm `2` → `[1, 2]`, khiến `a` và `b` cùng trỏ một list (`a is b` là `True`).\n3. `add_safe` tạo `[]` mới mỗi khi `buf is None` nên `add_safe(1)` và `add_safe(2)` tách riêng `[1]` và `[2]`.",
                  exampleFromNotebook:
                        'def add_bad(x, buf=[]):\n    buf.append(x)\n    return buf\n\na, b = add_bad(1), add_bad(2)\nprint("bad:", a, b, "same:", a is b)\n\ndef add_safe(x, buf=None):\n    if buf is None: buf = []\n    buf.append(x)\n    return buf\nprint("safe:", add_safe(1), add_safe(2))',
                  exampleOutput: "bad: [1, 2] [1, 2] same: True\nsafe: [1] [2]",
                  beginnerGotcha:
                        "Bẫy này xảy ra với mọi kiểu mutable làm mặc định (`list` `[]`, `dict` `{}`, `set()`); khi sửa hãy dùng `if buf is None:` chứ không dùng `if not buf:` (tránh đè mất `[]` người dùng cố tình truyền).",
                  realWorldLink:
                        "Áp dụng mẫu `if aug is None:` trong hàm tiền xử lý của UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-0-4-2",
                  unitCode: "0.4.5",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Phạm vi biến (Local vs Global) & từ khóa global",
                  signature:
                        "total = 10 (global) | def f(): total = 5 (local) | global total",
                  meaning: "• **Scope (phạm vi)** là vùng code nơi tên biến tồn tại: biến tạo trong hàm gọi là **Local** (mỗi lần gọi có ngăn riêng, hàm khác dùng trùng tên không đè nhau).\n• Biến tạo ngoài mọi hàm gọi là **Global**; thân hàm có thể đọc biến Global nếu bên trong không gán trùng tên.\n• Muốn thân hàm **gán đổi** trực tiếp biến Global ngoài hàm, phải khai báo `global ten_bien` ở đầu hàm.",
                  why: "Giữ các hàm độc lập không ghi đè nhầm biến của nhau, đồng thời biết cách đọc hoặc sửa biến chung khi thật sự cần.",
                  dataMechanism:
                        "1. `first()` (`total = 5`) và `second()` (`total = 20`) có Local riêng nên không đè `total = 10` ngoài hàm.\n2. `read_global()` đọc `10`; `bump_global(5)` có `global total` nên đổi `total` ngoài thành `15`.",
                  exampleFromNotebook:
                        'total = 10\ndef demo_local():\n    total = 99\n    return total\n\ndef read_global():\n    return total\n\ndef bump_global(step):\n    global total\n    total += step\n\nprint(read_global(), demo_local(), total)\nbump_global(5)\nprint("after:", total)',
                  exampleOutput: "10 99 10\nafter: 15",
                  beginnerGotcha:
                        "Lạm dụng `global` làm code khó đoán và khó sửa; phần lớn trường hợp nên truyền qua tham số và trả kết quả bằng `return`.",
                  realWorldLink:
                        "Nền tảng hiểu phạm vi biến trước khi học bẫy `UnboundLocalError` và quy tắc LEGB ở GĐ 1.",
            },
            {
                  id: "u-0-4-2c",
                  unitCode: "0.4.6",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Bẫy UnboundLocalError: Python phân loại Local ra sao?",
                  signature:
                        "def update(): print(total); total = 5  -> UnboundLocalError",
                  meaning: "• Nếu ngoài hàm có `total = 10`, nhưng trong thân hàm có lệnh gán `total = 5` mà không khai báo `global total`, thì lệnh `print(total)` đứng trước đó sẽ báo **`UnboundLocalError`**!\n• Lý do: trước khi chạy, Python quét cả thân hàm; thấy có phép gán `total = ...` nên đánh dấu `total` là **Local cho toàn bộ thân hàm** đó.\n• Khi chạy `print(total)`, biến Local `total` chưa được gán giá trị nên văng lỗi thay vì ra ngoài đọc `10`.",
                  why: "Hiểu vì sao `print(total)` hoặc `total += 1` trong hàm lại báo `UnboundLocalError` và sửa bằng tham số + `return`.",
                  dataMechanism:
                        "1. Nếu viết `def bad(): print(total); total = 5` → `UnboundLocalError` ngay ở dòng `print(total)`.\n2. Cách sửa chuẩn: truyền `total` vào tham số `current`, gán trong hàm rồi `return current`.",
                  exampleFromNotebook:
                        'total = 10\ndef safe_update(current, new_val):\n    print("reading param:", current)\n    current = new_val\n    return current\n\nafter = safe_update(total, 5)\nprint("after:", after, "| outer:", total)',
                  exampleOutput: "reading param: 10\nafter: 5 | outer: 10",
                  beginnerGotcha:
                        "Cả lệnh `total += 1` trong hàm cũng gây `UnboundLocalError` (vì thực chất là đọc `total` rồi gán lại vào `total`) nếu thiếu tham số hoặc `global total`.",
                  realWorldLink:
                        "Tránh lỗi `UnboundLocalError` khi đếm bước hoặc cập nhật trạng thái trong hàm.",
            },
            {
                  id: "u-0-4-3",
                  unitCode: "0.4.7",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Đệ quy nhập môn (Recursion, Base Case & Call Stack)",
                  signature:
                        "def sum_to(n): if n <= 0: return 0; return n + sum_to(n - 1)",
                  meaning: "• **Đệ quy (Recursion)** là kỹ thuật hàm tự gọi lại chính nó với bài toán nhỏ hơn (`sum_to(n - 1)`).\n• Mọi hàm đệ quy phải có **Base Case** (điều kiện dừng, như `n <= 0` trả `0`) để không gọi vô tận.\n• Mỗi lượt gọi có khung nhớ **Call Stack** riêng cho `n`; khi chạm Base Case, kết quả trả ngược dần từ trong ra ngoài.",
                  why: "Giải gọn các bài toán có cấu trúc lặp lồng nhau như tính giai thừa hoặc duyệt thư mục, cây nhiều cấp.",
                  dataMechanism:
                        "`sum_to(3)` chờ `3 + sum_to(2)` → `2 + sum_to(1)` → `1 + sum_to(0)` → chạm Base Case trả `0`. Trả ngược: `1 → 3 → 6`.",
                  exampleFromNotebook:
                        'def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint("sum_to(3) =", sum_to(3), "| sum_to(4) =", sum_to(4))',
                  exampleOutput: "sum_to(3) = 6 | sum_to(4) = 10",
                  beginnerGotcha:
                        "Thiếu Base Case hoặc quên thu nhỏ bài toán sẽ làm đầy Call Stack và văng `RecursionError` (mặc định ~1000 tầng).",
                  advancedNote:
                        "Cũng nhớ đừng quên từ khóa `return` ở nhánh gọi lại (`return n + sum_to(n - 1)`), nếu quên hàm sẽ trả `None` và gây `TypeError`.",
                  realWorldLink:
                        "Nền tảng tư duy duyệt cây quyết định trong Income Prediction và quét thư mục lồng nhiều cấp.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [39] }],
            },
            {
                  id: "u-0-4-2b",
                  unitCode: "0.4b.1",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Kiểm tra giả định nội bộ với assert",
                  signature: 'assert điều_kiện, "thông báo lỗi"',
                  meaning: "• Điều kiện bạn mặc định tin là phải đúng (như danh sách không rỗng) gọi là giả định; `assert` kiểm tra giả định đó ngay trong code.\n• Nếu điều kiện đúng (`True`) thì đi tiếp; nếu sai (`False`) thì dừng ngay và phát sinh `AssertionError` kèm thông báo.\n• `assert` chỉ dành cho kiểm tra nội bộ khi phát triển/test, không dùng chặn dữ liệu nhập từ người dùng.",
                  why: "Chặn ngay sai sót âm thầm tại điểm phát sinh trước khi lỗi lan sang nhiều bước sau.",
                  dataMechanism:
                        "1. `calc_average([8, 9, 10])`: `len(scores) > 0` là `True` nên `assert` cho đi tiếp và tính `27 / 3 = 9.0`.\n2. Nếu truyền `[]`, `assert` ném `AssertionError: scores cannot be empty`.",
                  exampleFromNotebook:
                        'def calc_average(scores):\n    assert len(scores) > 0, "scores cannot be empty"\n    return sum(scores) / len(scores)\n\nprint(calc_average([8, 9, 10]))',
                  exampleOutput: "9.0",
                  beginnerGotcha:
                        "Khi chạy Python bằng cờ tối ưu `python -O`, mọi lệnh `assert` bị bỏ qua hoàn toàn — tuyệt đối không dùng `assert` để kiểm tra dữ liệu người dùng nhập!",
                  realWorldLink:
                        "Dùng để kiểm tra kích thước dữ liệu hoặc batch trong quá trình phát triển ở các giai đoạn sau.",
            },
            {
                  id: "u-0-4-4",
                  unitCode: "0.4b.2",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Ngoại lệ (Exception) & Đón bắt lỗi bằng try / except",
                  signature: "try: val = int(raw) except ValueError: val = 0",
                  meaning: '• Lỗi xảy ra khi chương trình đang chạy (như `int("abc")` văng `ValueError`) gọi là **ngoại lệ (exception)**.\n• Bọc đoạn code dễ lỗi trong `try:`; nếu xảy ra đúng loại lỗi nêu ở `except TenLoi:`, Python nhảy vào nhánh đó xử lý dự phòng thay vì làm sập chương trình.\n• Khác với `SyntaxError` (bị chặn từ lúc đọc cú pháp trước khi chạy), ngoại lệ lúc chạy có thể đón bắt bằng `try / except`.',
                  why: "Giúp chương trình không dừng đột ngột chỉ vì một dòng dữ liệu nhập sai định dạng.",
                  dataMechanism:
                        '1. `try:` chạy `int("abc")` → phát sinh `ValueError`.\n2. Python dừng `try:`, nhảy vào `except ValueError:` in thông báo và gán `num = -1`.\n3. Tiếp tục chạy dòng `print("Result:", -1)`.',
                  exampleFromNotebook:
                        'raw = "abc"\ntry:\n    num = int(raw)\nexcept ValueError:\n    print("Invalid number, using fallback")\n    num = -1\nprint("Result:", num)',
                  exampleOutput: "Invalid number, using fallback\nResult: -1",
                  beginnerGotcha:
                        "Viết `except:` trần (không ghi tên lỗi) sẽ nuốt luôn cả `NameError` lẫn lệnh nhấn `Ctrl+C` dừng chương trình; luôn ghi rõ loại lỗi (như `ValueError`).",
                  realWorldLink:
                        "Nền tảng xử lý dữ liệu bẩn an toàn trước khi học `raise`, `else` và `finally`.",
            },
            {
                  id: "u-0-4-4c",
                  unitCode: "0.4b.3",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Chủ động báo lỗi với raise (ValueError) & as err",
                  signature:
                        'if age < 0: raise ValueError("age cannot be negative")',
                  meaning: '• Khi hàm nhận dữ liệu hợp kiểu nhưng sai miền giá trị (như `age = -5`), dùng `raise ValueError("thông báo")` để chủ động dừng hàm và báo lỗi.\n• Bên ngoài dùng `except ValueError as err:` để hứng đối tượng lỗi vừa ném vào biến `err` và đọc thông báo.\n• Khác `assert`, `raise` luôn chạy ở mọi chế độ kể cả `python -O`.',
                  why: "Ngăn dữ liệu vô lý gây sai lệch kết quả âm thầm và trả lý do lỗi rõ ràng cho nơi gọi hàm.",
                  dataMechanism:
                        '1. `validate_age(20)` trả `20`.\n2. `validate_age(-5)` chạm `raise ValueError(...)`, thoát hàm nhảy vào `except ValueError as err:` và in `"age cannot be negative"`.',
                  exampleFromNotebook:
                        'def validate_age(age):\n    if age < 0:\n        raise ValueError("age cannot be negative")\n    return age\n\ntry:\n    print("valid:", validate_age(20))\n    validate_age(-5)\nexcept ValueError as err:\n    print("caught:", err)',
                  exampleOutput: "valid: 20\ncaught: age cannot be negative",
                  beginnerGotcha:
                        'Quên từ khóa `raise` mà chỉ viết `ValueError("msg")` chỉ tạo đối tượng rồi bỏ qua, không hề ném lỗi dừng hàm.',
                  realWorldLink:
                        "Dùng `raise ValueError(...)` để chặn mã ngành lạ khi kiểm tra bảng Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [19] }],
            },
            {
                  id: "u-0-4-4d",
                  unitCode: "0.4b.4",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Nhánh else & finally trong khối try / except",
                  signature: "try: ... except ...: ... else: ... finally: ...",
                  meaning: "• Nhánh `else:` sau `except` **chỉ chạy khi `try:` không có lỗi nào** (giúp phần code trong `try:` gọn nhỏ, chỉ bọc đúng dòng dễ lỗi).\n• Nhánh `finally:` **luôn luôn chạy** ở cuối bất kể `try:` thành công hay bị nhảy vào `except:`.\n• Thường dùng `finally:` cho bước dọn dẹp bắt buộc (như đóng kết nối hoặc ghi nhận hoàn tất).",
                  why: "Tách sạch code chạy khi thành công (`else`) khỏi bước dọn dẹp luôn chạy (`finally`).",
                  dataMechanism:
                        "1. `safe_div(10, 2)`: không lỗi → bỏ `except`, chạy `else` (`OK: 5`) rồi chạy `finally` (`Done`).\n2. `safe_div(10, 0)`: gặp `ZeroDivisionError` → chạy `except` (`Error: div by 0`), bỏ `else`, vẫn chạy `finally` (`Done`).",
                  exampleFromNotebook:
                        'def safe_div(a, b):\n    try:\n        res = a // b\n    except ZeroDivisionError:\n        print("Error: div by 0")\n    else:\n        print("OK:", res)\n    finally:\n        print("Done")\n\nsafe_div(10, 2)\nsafe_div(10, 0)',
                  exampleOutput: "OK: 5\nDone\nError: div by 0\nDone",
                  beginnerGotcha:
                        "Nhầm `else:` với `finally:`: `else:` chỉ chạy khi **không có lỗi**, còn `finally:` chạy **trong mọi trường hợp** (kể cả khi gặp `return` sớm).",
                  realWorldLink:
                        "Nền tảng xử lý dọn dẹp tài nguyên trước khi học Context Manager `with` tự động đóng file.",
            },
            {
                  id: "u-0-4-4e",
                  unitCode: "0.4b.5",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Phân cấp Lỗi (BaseException vs Exception), Bắt nhiều lỗi & raise lại",
                  signature:
                        "except (ValueError, TypeError) as err: | except Exception: | raise",
                  meaning: "• `BaseException` là lớp gốc cao nhất, gồm cả `KeyboardInterrupt` và `SystemExit`; `Exception` nằm dưới nó và chứa các lỗi chương trình thường gặp như `ValueError`, `TypeError`, `KeyError`. `except Exception:` bắt lỗi thuộc `Exception`, còn `except:` trần có thể bắt cả `KeyboardInterrupt` và `SystemExit`.\n• Đặt nhiều loại lỗi vào tuple `except (ValueError, TypeError):` để xử lý chung một cách.\n• Bên trong `except`, viết `raise` đứng một mình để đẩy tiếp nguyên lỗi gốc ra ngoài sau khi xử lý sơ bộ.",
                  why: "Bắt nhiều loại lỗi gọn gàng mà không nuốt nhầm tín hiệu dừng hệ thống `Ctrl+C`.",
                  dataMechanism:
                        '1. `parse_pos("abc")` gây `ValueError`; `parse_pos(None)` gây `TypeError` — cả hai đều lọt vào `except (ValueError, TypeError):` trả `"bad"`. \n2. `parse_pos("2")` hợp lệ trả `10 // 2 = 5`.',
                  exampleFromNotebook:
                        'def parse_pos(txt):\n    try:\n        n = int(txt)\n        if n <= 0: raise ValueError("<= 0")\n        return 10 // n\n    except (ValueError, TypeError):\n        return "bad"\n\nprint(parse_pos("abc"), parse_pos(None), parse_pos("2"))',
                  exampleOutput: "bad bad 5",
                  beginnerGotcha:
                        "Tránh viết `except:` trần hoặc `except Exception: pass` (nuốt lỗi im lặng), vì khi có bug thật bạn sẽ không thấy Traceback để sửa.",
                  realWorldLink:
                        "Chuẩn phân cấp ngoại lệ Python trước khi tự định nghĩa lớp lỗi kế thừa `Exception` ở GĐ 1.",
            },
            {
                  id: "u-0-4-5c",
                  unitCode: "0.4c.1",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  tier: "core",
                  term: "Khái niệm File, Folder (Thư mục) & Path (Đường dẫn)",
                  signature:
                        "data/notes.txt (tương đối) vs C:/Users/name/data/notes.txt (tuyệt đối)",
                  meaning: "• **File (tệp)** lưu dữ liệu lâu dài trên ổ đĩa (`.txt`, `.csv`, `.wav`); **Folder** (thư mục) chứa và phân loại các file.\n• **Path (đường dẫn)** là chuỗi chỉ vị trí của file/thư mục.\n• **Đường dẫn tương đối** tính từ thư mục hiện tại đang chạy (`data/train.csv`); **đường dẫn tuyệt đối** ghi đầy đủ từ gốc ổ đĩa.",
                  why: "Python cần biết chính xác đường dẫn trên đĩa thì mới tìm đúng file để mở đọc hoặc ghi lưu.",
                  dataMechanism:
                        '1. `rel_path = "data/users.csv"` tính từ thư mục làm việc hiện tại.\n2. `abs_hint = "/content/project/data/users.csv"` bắt đầu từ gốc `/` chỉ vị trí cố định.',
                  exampleFromNotebook:
                        'rel_path = "data/users.csv"\nabs_hint = "/content/project/data/users.csv"\nprint("relative:", rel_path)\nprint("absolute:", abs_hint)',
                  exampleOutput:
                        "relative: data/users.csv\nabsolute: /content/project/data/users.csv",
                  beginnerGotcha:
                        'Windows dùng `\\` còn Linux/macOS dùng `/`; tự ghép đường dẫn bằng chuỗi `+ "/"` dễ hỏng khi chuyển máy — nên dùng `Path` hoặc `os.path`.',
                  realWorldLink:
                        "Kiến thức nền bắt buộc trước khi thao tác file với `Path`, `open()`, `csv` và `json`.",
            },
            {
                  id: "u-0-4-5",
                  unitCode: "0.4c.2",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Pathlib: Đối tượng Path & Toán tử / ghép đường dẫn",
                  signature:
                        'from pathlib import Path | p = Path("out") / "cache" / "log.txt"',
                  meaning: "• `from pathlib import Path` lấy lớp `Path` biến chuỗi đường dẫn thành **đối tượng đường dẫn** tự khớp dấu `/` hoặc `\\` theo hệ điều hành.\n• Khi đứng cạnh `Path`, toán tử `/` không chia số mà **ghép nối thêm thư mục/tên file** rất gọn.\n• Dùng `.name` để lấy tên mục cuối cùng và `.parent` để lấy đường dẫn thư mục cha chứa nó.",
                  why: "Ghép đường dẫn đa nền tảng sạch sẽ và trích tên file / thư mục cha mà không cần tự cắt chuỗi.",
                  dataMechanism:
                        '1. `p = Path("out") / "cache" / "log.txt"` ghép thành đối tượng `out/cache/log.txt`.\n2. `p.name` trả `"log.txt"`; `p.parent.name` trả tên thư mục cha `"cache"`.',
                  exampleFromNotebook:
                        'from pathlib import Path\np = Path("out") / "cache" / "log.txt"\nprint("name:", p.name, "| parent:", p.parent.name)',
                  exampleOutput: "name: log.txt | parent: cache",
                  beginnerGotcha:
                        'Viết `"out" / "cache"` giữa hai chuỗi thường (`str`) sẽ báo `TypeError` — ít nhất vế bên trái phải là `Path(...)`.',
                  realWorldLink:
                        "Dùng `Path(...) / ...` để ghép đường dẫn thư mục cache lưu spectrogram trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [13] }],
            },
            {
                  id: "u-0-4-5e",
                  unitCode: "0.4c.3",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Tạo thư mục an toàn với Path.mkdir(parents=True, exist_ok=True)",
                  signature:
                        'Path("out/cache").mkdir(parents=True, exist_ok=True)',
                  meaning: "• Trước khi lưu file kết quả vào thư mục mới, cần bảo đảm thư mục đó đã tồn tại bằng `.mkdir(...)`.\n• `parents=True` cho phép tự tạo luôn các thư mục cha còn thiếu ở phía trên (`out` rồi tới `cache`).\n• `exist_ok=True` bỏ qua êm đẹp nếu thư mục đã có từ lần chạy trước, không báo lỗi `FileExistsError`.",
                  why: "Chạy lại script lưu kết quả nhiều lần liên tiếp mà không bị crash vì thư mục cha chưa có hoặc thư mục đích đã tồn tại.",
                  dataMechanism:
                        '1. `out_dir = Path("out") / "cache"`.\n2. Gọi `out_dir.mkdir(parents=True, exist_ok=True)` lần 1 tạo đủ thư mục; gọi lại lần 2 vẫn không lỗi và `.exists()` trả `True`.',
                  exampleFromNotebook:
                        'from pathlib import Path\nout_dir = Path("out") / "cache"\nout_dir.mkdir(parents=True, exist_ok=True)\nout_dir.mkdir(parents=True, exist_ok=True)\nprint("exists:", out_dir.exists())',
                  exampleOutput: "exists: True",
                  beginnerGotcha:
                        "Gọi `.mkdir()` mặc định (không có `exist_ok=True`) sẽ văng `FileExistsError` ngay ở lần chạy thứ 2!",
                  realWorldLink:
                        "Dùng `mkdir(parents=True, exist_ok=True)` trước khi xuất bảng và hình ảnh kết quả trong Income Prediction.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [18, 19, 31] },
                  ],
            },
            {
                  id: "u-0-4-6",
                  unitCode: "0.4c.4",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Mở, Ghi & Đóng File: open(), modes r/w/a, write(), close()",
                  signature:
                        'f = open(path, mode="w", encoding="utf-8") | f.write(...) | f.close()',
                  meaning: '• `open(path, mode)` mở tệp và trả về **File Object** để đọc/ghi (mặc định `mode="r"` là chỉ đọc).\n• `mode="w"` (write): tạo mới hoặc **xóa trắng toàn bộ nội dung cũ** nếu tệp đã có; `mode="a"` (append): ghi nối thêm vào cuối.\n• `f.write(s)` ghi chuỗi `s` (không tự thêm `\\n`), sau đó cần gọi `f.close()` để đẩy hết dữ liệu đệm xuống đĩa.',
                  why: "Lưu kết quả xử lý ra tệp lâu dài hoặc ghi nối thêm log qua nhiều lượt chạy.",
                  dataMechanism:
                        '1. `open("demo.txt", "w")` tạo mới (hoặc xóa sạch cũ) và `f.write("A")` ghi `"A"`, rồi `.close()`.\n2. `open("demo.txt", "a")` giữ `"A"` và `f.write("B")` nối cuối thành `"AB"`.',
                  exampleFromNotebook:
                        'f = open("demo_log.txt", "w", encoding="utf-8")\nf.write("A")\nf.close()\n\nf = open("demo_log.txt", "a", encoding="utf-8")\nf.write("B")\nf.close()\nprint("written ok")',
                  exampleOutput: "written ok",
                  beginnerGotcha:
                        'Mở tệp đã có bằng mode `"w"` sẽ **xóa trắng nội dung cũ** ngay lập tức; quên `f.close()` có thể làm mất dữ liệu chưa kịp ghi xuống đĩa.',
                  realWorldLink:
                        "Nền tảng mở file trước khi đọc dữ liệu từ bảng CSV trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-4-6e",
                  unitCode: "0.4c.5",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Đọc File (.read()), Con trỏ EOF & encoding",
                  signature:
                        'f = open(path, "r", encoding="utf-8") | text = f.read()',
                  meaning: '• `f.read()` đọc toàn bộ nội dung còn lại từ vị trí con trỏ hiện tại đến cuối file (**EOF — End Of File**) và trả về `str`.\n• Sau khi đọc hết tới EOF, gọi `f.read()` lần thứ hai sẽ trả về chuỗi rỗng `""`.\n• Luôn truyền `encoding="utf-8"` để đọc/ghi tiếng Việt không lỗi font (dùng `"utf-8-sig"` khi file CSV xuất từ Excel có ký tự ẩn BOM ở đầu).',
                  why: "Hiểu vì sao đọc lại lần 2 bị rỗng và tránh lỗi chữ hay ký tự lạ `\\ufeff` khi mở file tiếng Việt/Excel.",
                  dataMechanism:
                        '1. Ghi `"AB"` vào `"read_demo.txt"` rồi mở lại mode `"r"`.\n2. `f.read()` lần 1 đọc từ đầu tới EOF trả `"AB"`; `f.read()` lần 2 đang đứng sẵn ở EOF nên trả `""` (độ dài `0`).',
                  exampleFromNotebook:
                        'f = open("read_demo.txt", "w", encoding="utf-8")\nf.write("AB")\nf.close()\nf = open("read_demo.txt", "r", encoding="utf-8")\nprint("read 1:", f.read())\nprint("read 2 len:", len(f.read()))\nf.close()',
                  exampleOutput: "read 1: AB\nread 2 len: 0",
                  beginnerGotcha:
                        'Mở tệp chưa tồn tại bằng mode `"r"` sẽ báo `FileNotFoundError`; quên `encoding="utf-8"` trên Windows dễ gây lỗi font hoặc `UnicodeDecodeError`.',
                  realWorldLink:
                        'Dùng `encoding="utf-8-sig"` khi đọc Data Dictionary CSV xuất từ Excel trong Income Prediction.',
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-4-4b",
                  unitCode: "0.4c.6",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "core",
                  term: "Context Manager (with ... as ...): Tự đóng File an toàn",
                  signature:
                        'with open(path, mode, encoding="utf-8") as f: ...',
                  meaning: "• Nếu chỉ dùng `open()` rồi `f.close()`, khi code ở giữa văng lỗi thì dòng `f.close()` phía dưới bị bỏ qua.\n• `with open(...) as f:` mở file gắn vào `f` và **tự động gọi `f.close()`** ngay khi rời khỏi khối thụt lề — kể cả khi bên trong có lỗi hay `return`.\n• Thuộc tính `f.closed` là `False` khi đang ở trong khối `with` và tự chuyển sang `True` khi thoát ra ngoài.",
                  why: "Luôn đóng sạch file an toàn mà không cần viết `try ... finally: f.close()` dài dòng.",
                  dataMechanism:
                        '1. Vào khối `with`: mở `"notes.txt"`, `f.closed` là `False`, ghi `"ready"`.\n2. Hết khối thụt lề: Python tự đóng `f`, nên `f.closed` ngoài khối thành `True`.',
                  exampleFromNotebook:
                        'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("ready")\n    print("inside closed?", f.closed)\n\nprint("outside closed?", f.closed)',
                  exampleOutput: "inside closed? False\noutside closed? True",
                  beginnerGotcha:
                        "Biến `f` vẫn còn tên ngoài khối `with` nhưng file đã đóng; gọi `f.read()` ngoài khối sẽ báo `ValueError: I/O operation on closed file`.",
                  realWorldLink:
                        "Dùng `with open(...)` đọc file từ điển ở Income Prediction và là cùng cơ chế `with torch.no_grad():` trong UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [8] },
                        { nbId: "urbansound8k_cnn", cells: [48] },
                  ],
            },
            {
                  id: "u-0-4-6d",
                  unitCode: "0.4c.7",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Đọc theo dòng (for line in f, .readlines) & Tiện ích Path (.read_text, .glob)",
                  signature:
                        'for line in f: | p.exists() | p.read_text() | p.write_text() | p.glob("*.txt")',
                  meaning: '• `for line in f:` đọc tuần tự **từng dòng** không làm tràn RAM khi file nặng (nhớ `.strip()` bỏ `\\n` cuối dòng); `.readlines()` gom hết thành `list[str]`.\n• Trên đối tượng `Path`: `p.exists()` kiểm tra tồn tại, `p.write_text(...)` / `p.read_text(...)` ghi hoặc đọc gọn 1 dòng.\n• `p.glob("*.txt")` liệt kê các file khớp mẫu nằm trong thư mục `p`.',
                  why: "Đọc file lớn tiết kiệm RAM bằng `for line in f:` và thao tác nhanh file nhỏ qua `Path`.",
                  dataMechanism:
                        "1. `p.write_text(\"line1\\nline2\\n\")` tự mở, ghi và đóng ngay.\n2. `for line in f:` đọc từng dòng và `.strip()` thu `['line1', 'line2']`; `out.glob(\"*.txt\")` tìm thấy file vừa tạo.",
                  exampleFromNotebook:
                        'from pathlib import Path\nout = Path("logs_demo")\nout.mkdir(exist_ok=True)\np = out / "log.txt"\np.write_text("line1\\nline2\\n", encoding="utf-8")\nlines = []\nwith open(p, "r", encoding="utf-8") as f:\n    for line in f:\n        lines.append(line.strip())\nprint(p.exists(), lines, "line1" in p.read_text(encoding="utf-8"), len(list(out.glob("*.txt"))))',
                  exampleOutput: "True ['line1', 'line2'] True 1",
                  beginnerGotcha:
                        '`p.glob("*.txt")` chỉ tìm trong **1 tầng thư mục** hiện tại (muốn tìm đệ quy cả thư mục con phải dùng `p.rglob("*.txt")`); tránh `p.read_text()` cho file nặng hàng trăm MB.',
                  realWorldLink:
                        "Tiền đề quét danh sách tệp `.wav` theo thư mục và xử lý dữ liệu lớn ở GĐ 1.",
            },
            {
                  id: "u-0-4-5b",
                  unitCode: "0.4c.8",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Công cụ đường dẫn cổ điển: os.path (join, splitext, basename, exists)",
                  signature:
                        "os.path.join(...) | os.path.splitext(p) | os.path.basename(p) | os.path.exists(p)",
                  meaning: "• `os.path` (trong `import os`) xử lý đường dẫn dạng chuỗi `str`: `os.path.join(dir, file)` ghép đường dẫn theo hệ điều hành.\n• `os.path.splitext(p)` tách phần tên gốc và đuôi mở rộng `(stem, ext)`; `os.path.basename(p)` lấy tên file cuối cùng.\n• `os.path.exists(p)` trả `True`/`False` kiểm tra đường dẫn có thật trên đĩa không.",
                  why: "Rất nhiều dự án và thư viện ML/DL dùng `os.path` để tạo đường dẫn file cache và kiểm tra file đã có sẵn chưa.",
                  dataMechanism:
                        '1. `p = os.path.join("fold1", "dog.wav")` nối thư mục với tên file.\n2. `os.path.splitext(p)` tách `".wav"`; `os.path.basename(p)` trả `"dog.wav"`; `os.path.exists(p)` trả `False`.',
                  exampleFromNotebook:
                        'import os\np = os.path.join("fold1", "dog.wav")\nstem, ext = os.path.splitext(p)\nprint(stem == os.path.join("fold1", "dog"), "|", ext, "|", os.path.basename(p), "|", os.path.exists(p))',
                  exampleOutput: "True | .wav | dog.wav | False",
                  beginnerGotcha:
                        '`os.path.join` trả về `str` thuần nên không gọi được `.mkdir()`, còn `os.path.splitext("a.tar.gz")` chỉ tách ở dấu chấm cuối cùng thành `("a.tar", ".gz")`.',
                  realWorldLink:
                        "Dùng `os.path.join`, `os.path.exists`, `os.path.splitext` trong pipeline xử lý và lưu cache của UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [13, 48, 49] },
                  ],
            },
            {
                  id: "u-0-4-5d",
                  unitCode: "0.4c.9",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Biến môi trường hệ thống với os.environ.get",
                  signature: 'os.environ.get("KEY", default)',
                  meaning: '• Biến môi trường là các cấu hình do hệ điều hành giữ sẵn bên ngoài Python (như `LOCALAPPDATA` trên Windows hoặc `PATH`); `os.environ` hoạt động giống một `dict`.\n• Kiểm tra tồn tại bằng `"KEY" in os.environ` giống trên `dict`.\n• Dùng `os.environ.get("KEY", default)` để trả về `default` an toàn nếu biến chưa được đặt trên máy khác.',
                  why: "Giúp code chạy thông suốt trên nhiều môi trường (Windows, Linux, Colab) mà không crash vì thiếu biến cục bộ.",
                  dataMechanism:
                        '1. `os.environ.get("MISSING_CACHE_DIR", ".")` tìm không thấy biến nên trả `"."`.\n2. `"PATH" in os.environ` kiểm tra biến hệ thống chuẩn và trả `True`.',
                  exampleFromNotebook:
                        'import os\ncache_dir = os.environ.get("MISSING_CACHE_DIR", ".")\nhas_path = "PATH" in os.environ\nprint("cache:", cache_dir, "| has PATH:", has_path)',
                  exampleOutput: "cache: . | has PATH: True",
                  beginnerGotcha:
                        'Đọc trực tiếp `os.environ["LOCALAPPDATA"]` sẽ văng `KeyError` ngay khi chạy trên Linux hoặc Colab; luôn dùng `.get("KEY", default)`.',
                  realWorldLink:
                        'Dùng `os.environ.get("LOCALAPPDATA", ...)` trong cấu hình thư mục tạm của UrbanSound8K CNN để chạy được cả trên Colab.',
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-0-4-6b",
                  unitCode: "0.4c.10",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Đọc bảng dữ liệu CSV với csv.reader",
                  signature: "reader = csv.reader(f) | for row in reader: ...",
                  meaning: '• File CSV lưu bảng dạng văn bản cách nhau bởi dấu `,`, nhưng ô chữ bên trong có thể chứa dấu phẩy (như `"Male, Adult"`) nên tự dùng `.split(",")` sẽ cắt sai cột.\n• `csv.reader(f)` từ `import csv` đọc từng dòng thành `list[str]` và tự giữ nguyên dấu phẩy nằm trong ngoặc kép `""`.\n• Luôn truyền `newline=""` vào `open(...)` khi dùng `csv.reader(f)` để tránh sinh dòng trống thừa trên Windows.',
                  why: "Đọc chuẩn xác file CSV thực tế mà không bị lệch cột khi dữ liệu có dấu phẩy bên trong.",
                  dataMechanism:
                        "1. Ghi dòng `SEX,1,\"Male, Adult\"` vào `\"dict_sample.csv\"`.\n2. `csv.reader(f)` đọc ra đúng 3 cột `['SEX', '1', 'Male, Adult']` thay vì 4 cột như `.split(\",\")`.",
                  exampleFromNotebook:
                        'import csv\nwith open("dict_sample.csv", "w", encoding="utf-8", newline="") as f:\n    f.write(\'SEX,1,"Male, Adult"\\n\')\nwith open("dict_sample.csv", "r", encoding="utf-8", newline="") as f:\n    for row in csv.reader(f):\n        print(row, "cols:", len(row))',
                  exampleOutput: "['SEX', '1', 'Male, Adult'] cols: 3",
                  beginnerGotcha:
                        'Nếu file CSV xuất từ Excel có ký tự lạ `\\ufeff` ở ô đầu tiên, hãy thêm `encoding="utf-8-sig"` vào `open(...)`.',
                  realWorldLink:
                        "Dùng `csv.reader(f)` để đọc từ điển Data Dictionary CSV trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-0-4-6c",
                  unitCode: "0.4c.11",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  tier: "later",
                  term: "Đọc & Ghi JSON (json.dump/load vs json.dumps/loads)",
                  signature:
                        "json.dump(obj, f) / json.load(f) vs json.dumps(obj) / json.loads(s)",
                  meaning: '• JSON là định dạng chuỗi văn bản trao đổi dữ liệu có cấu trúc (giống `dict`/`list`, khóa luôn dùng nháy kép `""`).\n• Cặp **không `s`** làm việc trực tiếp với **file**: `json.dump(cfg, f)` ghi xuống file, `json.load(f)` đọc từ file.\n• Cặp **có `s`** (`s` = string) làm việc với **chuỗi**: `json.dumps(cfg)` đổi `dict` → `str`, `json.loads(text)` đổi `str` → `dict`.',
                  why: "Lưu cấu hình, kết quả thí nghiệm ra file `.json` hoặc đọc chuỗi JSON từ API.",
                  dataMechanism:
                        '1. `json.dumps(cfg)` tạo chuỗi `str`; `json.loads(text)` chuyển lại thành `dict` đọc được `parsed["epochs"]`.\n2. `json.dump(cfg, f)` ghi xuống `' +
                        '"cfg.json"' +
                        "` rồi `json.load(f)` đọc lại thành `dict`.",
                  exampleFromNotebook:
                        'import json\ncfg = {"lr": 0.001, "epochs": 30}\ntext = json.dumps(cfg)\nparsed = json.loads(text)\nprint("type:", type(text).__name__, "| epochs:", parsed["epochs"])\nwith open("cfg.json", "w", encoding="utf-8") as f: json.dump(cfg, f)\nwith open("cfg.json", "r", encoding="utf-8") as f: loaded = json.load(f)\nprint("from file:", loaded)',
                  exampleOutput:
                        "type: str | epochs: 30\nfrom file: {'lr': 0.001, 'epochs': 30}",
                  beginnerGotcha:
                        "Truyền chuỗi vào `json.load(text)` báo `AttributeError` (`str` không có `.read()`), còn truyền file vào `json.loads(f)` báo `TypeError`.",
                  realWorldLink:
                        "Dùng `json.dumps(...)` khi lưu thông số cấu hình và kết quả đánh giá trong Income Prediction.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [33] }],
            },
      ],
      mcqs: [
            {
                  id: "q-0-1-0-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-0"],
                  assesses: ["u-0-1-0"],
                  prompt: "Đoạn code có chứa chú thích `#` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        '# print(99)\nprint("#3", 10)  # chu thich cuoi dong',
                  options: ["#3 10", "99 #3 10", "#3", "SyntaxError"],
                  correctIndex: 0,
                  explanation:
                        'Dòng `# print(99)` và ghi chú cuối dòng bị Python bỏ qua; còn `#` nằm bên trong ngoặc kép `"#3"` là chữ bình thường nên in ra `#3 10`.',
            },
            {
                  id: "q-0-1-1-assign",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1"],
                  assesses: ["u-0-1-1"],
                  prompt: "Sau khi chạy 3 dòng dưới đây, kết quả in ra màn hình là gì?",
                  codeSnippet: "steps = 10\nsteps = 20\nprint(steps)",
                  options: ["10", "20", "10 20", "SyntaxError"],
                  correctIndex: 1,
                  explanation:
                        "Lệnh `steps = 20` chuyển nhãn `steps` sang giá trị `20` (thay cho `10`), nên `print(steps)` in ra `20`.",
            },
            {
                  id: "q-0-1-1-core",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1d"],
                  assesses: ["u-0-1-1d"],
                  prompt: 'Cho các biến `age = "25"`, `discount = 0.5`, `name = "Mai"`, `active = False`, `result = None`. Kiểu dữ liệu của chúng theo thứ tự là gì?',
                  options: [
                        "`int, float, str, bool, NoneType`",
                        "`str, float, str, bool, NoneType`",
                        "`str, int, str, bool, NoneType`",
                        "`str, float, str, int, NoneType`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`age` là `str` vì `25` được đặt trong dấu ngoặc kép; bốn giá trị sau lần lượt là `float`, `str`, `bool` và `NoneType`.",
            },
            {
                  id: "q-0-1-1b-cast",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1b"],
                  assesses: ["u-0-1-1b"],
                  prompt: "Kết quả in ra của 3 phép ép kiểu `int`, `float` và `str` dưới đây là gì?",
                  codeSnippet:
                        'a = int(3.9)\nb = float("2.5")\nc = str(7)\nprint(a, b, c)',
                  options: ["3 2.5 7", "4 2.5 7", "3 2 7", "4 2 7"],
                  correctIndex: 0,
                  explanation:
                        '`int(3.9)` cắt bỏ phần thập phân thành `3`, `float("2.5")` đổi chuỗi thành số thực `2.5`, và `str(7)` đổi số thành chuỗi `"7"` khi `print` in ra chữ `7`.',
            },
            {
                  id: "q-0-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1b", "u-0-1-1f"],
                  assesses: ["u-0-1-1b", "u-0-1-1f"],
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
                  prerequisites: ["u-0-1-3d"],
                  assesses: ["u-0-1-3d"],
                  prompt: "Giả sử loss không âm, đoạn code khởi tạo mốc tìm giá trị thấp nhất dưới đây có vấn đề gì?",
                  codeSnippet:
                        "best_loss = 0.0\ncurrent_loss = 0.25\nis_better = current_loss < best_loss\nprint(is_better)",
                  options: [
                        "Tên `best_loss` phải viết hoa để Python nhận ra đây là giá trị cấu hình",
                        "Với `current_loss = 0.25`, phép so sánh `0.25 < 0.0` là `False` nên mốc chưa được cập nhật",
                        "Toán tử `<` không so sánh được hai giá trị kiểu `float`",
                        "Cần đổi `current_loss` thành `int` trước khi so sánh với `best_loss`",
                  ],
                  correctIndex: 1,
                  explanation:
                        'Trong ví dụ này, `0.25 < 0.0` là `False`, nên `best_loss` không được cập nhật. Nếu loss không âm, có thể khởi tạo mốc bằng `float("inf")` để giá trị hữu hạn đầu tiên nhỏ hơn mốc.',
            },
            {
                  id: "q-0-1-1c-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1c"],
                  assesses: ["u-0-1-1c"],
                  prompt: "Nếu người dùng gõ `20` rồi nhấn Enter cho lời gọi `input()`, đoạn code sau cho kết quả gì?",
                  codeSnippet: 'age = input("Tuoi: ")\nprint(age + 1)',
                  options: ["21", "201", "TypeError", "ValueError"],
                  correctIndex: 2,
                  explanation:
                        '`input()` luôn trả về chuỗi `str` (`"20"`), nên viết `age + 1` là cộng chữ với số và báo `TypeError` (muốn cộng phải ép `int(age) + 1`).',
            },
            {
                  id: "q-0-1-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2d", "u-0-1-2g"],
                  assesses: ["u-0-1-2d", "u-0-1-2g"],
                  prompt: "Kết quả in ra của hai lời gọi `round` và `len` dưới đây là gì?",
                  codeSnippet: 'print(round(2.5), round(3.5), len("Data"))',
                  options: ["3 3 4", "3 4 4", "2 4 4", "2 3 4"],
                  correctIndex: 2,
                  explanation:
                        'Python dùng banker\'s rounding đưa `.5` về số chẵn gần nhất nên `round(2.5)` ra `2` (không phải `3` như làm tròn thông thường), `round(3.5)` ra `4`, và `"Data"` có 4 ký tự.',
            },
            {
                  id: "q-0-1-3e-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3e"],
                  assesses: ["u-0-1-3e"],
                  prompt: "Đoạn code kiểm tra các phép so sánh dưới đây in ra kết quả nào?",
                  codeSnippet: "print(5 != 6, 10 <= 10, 4 > 9)",
                  options: [
                        "True True False",
                        "False True False",
                        "True False True",
                        "True False False",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`5 != 6` là `True` (khác nhau), `10 <= 10` là `True` (nhỏ hơn hoặc bằng), và `4 > 9` là `False`.",
            },
            {
                  id: "q-0-1-3-a",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3", "u-0-1-3e"],
                  assesses: ["u-0-1-3", "u-0-1-3e"],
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
                  assesses: ["u-0-1-3b", "u-0-1-3c"],
                  prompt: "Chọn tất cả phát biểu đúng về `==`, `is` và short-circuiting trong Python:",
                  options: [
                        "Khi kiểm tra một biến có đúng là `None` hay không, dùng `x is None`",
                        "Trong `False and (10 / 0 > 1)`, biểu thức vế phải không được chạy",
                        "`==` kiểm tra hai biến có cùng trỏ tới một đối tượng trong bộ nhớ hay không",
                        'Biểu thức `"ok" or "fallback"` trả về chuỗi `"ok"` thay vì giá trị `bool`',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "`==` so sánh giá trị bên trong, còn `is` kiểm tra xem hai tên có trỏ cùng một đối tượng hay không. `and` dừng khi vế trái sai; `or` dừng khi vế trái đúng và trả về chính giá trị đó.",
            },
            {
                  id: "q-0-1-4-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-1-2d", "u-0-1-4c"],
                  assesses: ["u-0-1-4c"],
                  prompt: "Đoạn code làm sạch nhãn dưới đây tại sao vẫn in ra độ dài là `7` thay vì `3`?",
                  codeSnippet:
                        'label = "  MGR  "\nlabel.strip()\nprint(len(label), label)',
                  options: [
                        "`.strip()` trả chuỗi mới; `label` vẫn giữ giá trị cũ vì kết quả không được gán lại",
                        "`.strip()` xóa dấu cách ở đầu nhưng không xóa dấu cách ở cuối",
                        "`.strip()` sửa `label` tại chỗ nên `len(label)` phải bằng `3`",
                        "`len(label)` đếm số byte thay vì số ký tự trong chuỗi này",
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
                  assesses: ["u-0-2-1"],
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
                  prerequisites: ["u-0-2-2c", "u-0-2-2d"],
                  assesses: ["u-0-2-2d"],
                  prompt: "Kết quả in ra của vòng lặp `for...else` dưới đây là gì?",
                  codeSnippet:
                        'for i in range(1, 5):\n    if i == 3:\n        break\nelse:\n    print("done")\nprint(i)',
                  options: ["done\n3", "4", "3", "done\n4"],
                  correctIndex: 2,
                  explanation:
                        "Vòng lặp bị ngắt sớm bởi `break` khi `i == 3`, nên khối `else:` không in `done`; biến `i` giữ giá trị `3` ở ngoài vòng lặp vì chương trình chưa chạy tới `4`.",
            },
            {
                  id: "q-0-3-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-3-1e"],
                  assesses: ["u-0-3-1e"],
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
                  assesses: ["u-0-3-1b"],
                  prompt: "Vì sao đoạn code sắp xếp danh sách dưới đây in ra `None`?",
                  codeSnippet:
                        "items = [30, 10, 20]\nitems = items.sort()\nprint(items)",
                  options: [
                        "Hàm `.sort()` sắp xếp tại chỗ và trả về `None`",
                        "Hàm `.sort()` tạo danh sách mới đã sắp xếp, còn danh sách ban đầu giữ nguyên",
                        "Hàm `.sort()` trả về phần tử đầu tiên sau khi sắp xếp",
                        "Gán kết quả `.sort()` vào `items` gây `TypeError` vì thiếu `reverse=True`",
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
                  assesses: ["u-0-3-2"],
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
                  assesses: ["u-0-3-3"],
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
                  assesses: ["u-0-3-4c"],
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
                  prerequisites: ["u-0-3-4", "u-0-3-4e"],
                  assesses: ["u-0-3-4e"],
                  prompt: 'Đoạn code nạp từ điển 2 tầng sau bị lỗi `KeyError: "SEX"` vì lý do nào?',
                  codeSnippet:
                        'dict_values = {}\ndict_values["SEX"][1] = "Male"',
                  options: [
                        'Dùng cú pháp `dict_values.SEX` thay vì tra khóa bằng `dict_values["SEX"]`',
                        "Số nguyên `1` không thể dùng làm khóa của từ điển con",
                        'Cần chuyển `"Male"` thành JSON trước khi lưu vào `dict`',
                        'Khóa ngoài `"SEX"` chưa được thêm vào `dict_values` trước khi truy cập `[1]`',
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
                  assesses: ["u-0-3-5"],
                  prompt: "Đoạn code tạo tập hợp rỗng dưới đây gặp lỗi `AttributeError` vì sao?",
                  codeSnippet: "seen = {}\nseen.add(101)",
                  options: [
                        "`{}` tạo ra `dict` rỗng chứ không phải `set` rỗng",
                        "`set` không cho phép thêm phần tử sau khi đã được tạo",
                        "`.add()` trả về một `set` mới nên cần gán kết quả vào `seen`",
                        "Số nguyên `101` cần được đặt trong list trước khi thêm vào `set`",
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
                  assesses: ["u-0-3-6b"],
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
                  assesses: ["u-0-4-1"],
                  prompt: "Dòng nào được in ra, kể cả giá trị trả về của `calc(4)`?",
                  codeSnippet:
                        'def calc(x):\n    print(x * 3)\n\nres = calc(4)\nprint("res:", res)',
                  options: [
                        "`12\nres: None`",
                        "`12\nres: 12`",
                        "`4\nres: None`",
                        "`None\nres: None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`print(x * 3)` tạo dòng `12` nhưng không trả giá trị cho chỗ gọi; hàm ngầm trả `None`, nên dòng sau là `res: None`.",
            },
            {
                  id: "q-0-4-1-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-1", "u-0-4-1a", "u-0-4-1c"],
                  assesses: ["u-0-4-1c"],
                  prompt: "Lời gọi hàm `greet` nào dưới đây bị lỗi `SyntaxError` khi truyền đối số?",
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
                  assesses: ["u-0-4-1b"],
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
                  prerequisites: ["u-0-4-2", "u-0-4-2c"],
                  assesses: ["u-0-4-2c"],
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
                  assesses: ["u-0-4-2b"],
                  prompt: "Vì sao không nên dùng `assert user_age >= 18` để kiểm tra dữ liệu nhập từ người dùng trong chương trình chạy thật?",
                  options: [
                        "`assert` bắt ngoại lệ đã xảy ra thay vì kiểm tra điều kiện",
                        "Chế độ `python -O` có thể loại bỏ lệnh `assert`, nên lệnh này không phù hợp để xác thực dữ liệu đầu vào",
                        "`assert` không chấp nhận thông báo tùy chỉnh sau dấu phẩy",
                        "Khi điều kiện sai, `assert` trả `False` rồi chương trình tiếp tục",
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
                  assesses: ["u-0-4-3"],
                  prompt: "Kết quả trả về của `calc(4)` là bao nhiêu?",
                  codeSnippet:
                        "def calc(n):\n    if n <= 1:\n        return 1\n    return n + calc(n - 2)\nprint(calc(4))",
                  options: ["5", "10", "7", "6"],
                  correctIndex: 2,
                  explanation:
                        "`calc(4)` trả `4 + calc(2)`, `calc(2)` trả `2 + calc(0)`, và `calc(0)` chạm base case `n <= 1` trả `1`, tổng cộng `4 + 2 + 1 = 7`.",
            },
            {
                  id: "q-0-4-3b-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-3b"],
                  assesses: ["u-0-4-3b"],
                  prompt: "Đọc Traceback từ dưới lên. Dòng nào trong chương trình gây lỗi và tên nào chưa được định nghĩa?\n\n```text\nTraceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    print(steps)\nNameError: name 'steps' is not defined\n```",
                  options: [
                        "Dòng 1: `step` chưa được gán trước khi in",
                        "Dòng 2: tên `steps` chưa được định nghĩa",
                        "Dòng 2: `print` không nhận tên biến",
                        "Dòng 4: tên file `main.py` sai cú pháp Python",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Dòng cuối Traceback cho biết `NameError` do tên `steps`; dòng ngay phía trên trỏ tới dòng 2, nơi `print(steps)` đọc tên đó.",
            },
            {
                  id: "q-0-4-4-try",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4"],
                  assesses: ["u-0-4-4"],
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
                  prerequisites: ["u-0-4-4", "u-0-4-4d"],
                  assesses: ["u-0-4-4d"],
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
                  prerequisites: ["u-0-4-6", "u-0-4-6e"],
                  assesses: ["u-0-4-6", "u-0-4-6e"],
                  prompt: "Chọn tất cả phát biểu đúng về ghi file và đọc CSV có thể chứa BOM:",
                  options: [
                        'Mở tệp có sẵn bằng mode `"w"` sẽ xóa nội dung cũ trước khi ghi',
                        'Mở tệp bằng mode `"a"` sẽ xóa nội dung cũ trước khi ghi',
                        '`f.write("done")` tự thêm ký tự xuống dòng sau chữ `done`',
                        '`encoding="utf-8-sig"` khi đọc có thể bỏ BOM ở đầu file CSV xuất từ Excel',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 3],
                  explanation:
                        'Mode `"w"` xóa nội dung cũ; `"a"` ghi nối thêm. `write()` không tự thêm dòng mới, còn bộ giải mã `utf-8-sig` có thể bỏ BOM khi đọc.',
            },
            {
                  id: "q-0-4-5-a-json",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-4-6c"],
                  assesses: ["u-0-4-6c"],
                  prompt: "Chọn hai phép toán đúng khi chuyển chuỗi JSON thành dữ liệu Python rồi tạo lại chuỗi JSON:",
                  options: [
                        "`json.loads(text)` phân tích chuỗi JSON thành dữ liệu Python",
                        "`json.load(text)` phân tích trực tiếp một chuỗi JSON",
                        "`json.dumps(data)` chuyển dữ liệu Python thành chuỗi JSON",
                        "`json.dump(data, file)` trả chuỗi JSON thay vì ghi vào file",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 2],
                  explanation:
                        "`loads` nhận chuỗi và trả dữ liệu Python; `dumps` tạo chuỗi JSON. Không có chữ `s` thì `load` đọc từ file còn `dump` ghi vào file.",
            },
            {
                  id: "q-0-4-4b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-4-6", "u-0-4-4b"],
                  assesses: ["u-0-4-4b"],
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
                  assesses: ["u-0-4-6"],
                  prompt: "Đoạn code khởi tạo `log.txt` bằng `A`, sau đó ghi đè rồi ghi nối. Nội dung được in ở cuối là gì?",
                  codeSnippet:
                        'f = open("log.txt", "w")\nf.write("A")\nf.close()\nf = open("log.txt", "w")\nf.write("B")\nf.close()\nf = open("log.txt", "a")\nf.write("C")\nf.close()\nf = open("log.txt", "r")\nprint(f.read())\nf.close()',
                  options: ["`ABC`", "`BC`", "`C`", "`AB`"],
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
                  assesses: ["u-0-4-5c"],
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
                  prerequisites: ["u-0-4-5c", "u-0-4-5", "u-0-4-5e"],
                  assesses: ["u-0-4-5e"],
                  prompt: "Thư mục `outputs` chưa tồn tại. Lỗi nào xảy ra ở lần gọi `.mkdir()` thứ hai trong đoạn code?",
                  codeSnippet:
                        'from pathlib import Path\npath = Path("outputs")\npath.mkdir()\npath.mkdir()',
                  options: [
                        "`FileNotFoundError` ở lần đầu vì `.mkdir()` không tự tạo thư mục cha",
                        "`FileExistsError` ở lần thứ hai vì mặc định `exist_ok=False`",
                        "`PermissionError` ở lần đầu vì thư mục đích chưa có quyền đọc",
                        "`TypeError` vì `.mkdir()` cần chuỗi thay vì đối tượng `Path`",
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
                  prerequisites: ["u-0-4-5", "u-0-4-5e"],
                  assesses: ["u-0-4-5e"],
                  prompt: 'Khi thư mục cha `runs` chưa tồn tại, tham số nào giúp `Path("runs/exp1/logs").mkdir(...)` tạo được toàn bộ cây thư mục lồng nhau?',
                  options: [
                        "`exist_ok=True`",
                        "`parents=False`",
                        "`parents=True`",
                        "`mode=0o755`",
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
                  assesses: ["u-0-4-5b"],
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
                  prerequisites: ["u-0-4-5d"],
                  assesses: ["u-0-4-5d"],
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
                  assesses: ["u-0-1-4b"],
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
                  prerequisites: ["u-0-3-2b"],
                  assesses: ["u-0-3-2b"],
                  prompt: "Kết quả in ra của đoạn code dùng `zip` dưới đây là gì?",
                  codeSnippet:
                        'names = ["A", "B", "C"]\nscores = [10, 20]\nprint(list(zip(names, scores)))',
                  options: [
                        "`[('A', 10), ('B', 20)]`",
                        "`[('A', 10), ('B', 20), ('C', None)]`",
                        "`[('A', 'B', 'C'), (10, 20)]`",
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
                  prerequisites: ["u-0-3-3", "u-0-3-3b"],
                  assesses: ["u-0-3-3", "u-0-3-3b"],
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
                  prerequisites: ["u-0-4-4", "u-0-4-4c", "u-0-4-4d"],
                  assesses: ["u-0-4-4c", "u-0-4-4d"],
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
                  prerequisites: ["u-0-1-2b", "u-0-1-2g"],
                  assesses: ["u-0-1-2b", "u-0-1-2g"],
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
                  id: "q-0-3-1g-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1g"],
                  assesses: ["u-0-3-1g"],
                  prompt: "Đoạn code truy cập list 2 chiều dưới đây in ra số nào?",
                  codeSnippet: "grid = [[10, 20], [30, 40]]\nprint(grid[1][0])",
                  options: ["`10`", "`20`", "`30`", "`40`"],
                  correctIndex: 2,
                  explanation:
                        "`grid[1]` lấy hàng thứ hai `[30, 40]`, rồi `[0]` lấy phần tử đầu tiên của hàng đó là `30`.",
            },
            {
                  id: "q-0-3-1-c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1f", "u-0-3-1i"],
                  assesses: ["u-0-3-1f", "u-0-3-1i"],
                  prompt: "Kết quả in ra của đoạn code thao tác trên list `xs` dưới đây là gì?",
                  codeSnippet:
                        'xs = ["a", "c"]\nxs.insert(1, "b")\nremoved = xs.pop(0)\nprint(removed, xs)',
                  options: [
                        "`a ['b', 'c']`",
                        "`b ['a', 'c']`",
                        "`c ['a', 'b']`",
                        "`a ['a', 'b', 'c']`",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`xs.insert(1, "b")` chèn `"b"` vào trước vị trí `1` thành `["a", "b", "c"]`; sau đó `xs.pop(0)` lấy và xóa phần tử đầu `"a"` ra khỏi `xs`, còn lại `["b", "c"]`.',
            },
            {
                  id: "q-0-3-4-c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-4b"],
                  assesses: ["u-0-3-4b"],
                  prompt: "Đoạn code dùng `.setdefault()` trên `dict` dưới đây in ra gì?",
                  codeSnippet:
                        'groups = {}\ngroups.setdefault("A", []).append(1)\ngroups.setdefault("A", []).append(2)\nprint(groups["A"])',
                  options: ["`[2]`", "`[1]`", "`KeyError`", "`[1, 2]`"],
                  correctIndex: 3,
                  explanation:
                        'Lần 1 khóa `"A"` chưa có nên `.setdefault("A", [])` gán `[]` và thêm `1`; lần 2 khóa `"A"` đã tồn tại nên trả về chính list `[1]` đó để thêm `2` thành `[1, 2]`.',
            },
            {
                  id: "q-0-1-1-var",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-1-1e"],
                  assesses: ["u-0-1-1e"],
                  prompt: "Tên biến nào sau đây gây lỗi cú pháp `SyntaxError` trong Python?",
                  options: [
                        "`class = 10`",
                        "`_score = 10`",
                        "`step_2 = 10`",
                        "`MAX_EPOCHS = 10`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`class` là từ khóa dự trữ của Python nên không thể đặt làm tên biến (còn `_score`, `step_2`, `MAX_EPOCHS` đều hợp lệ).",
            },
            {
                  id: "q-0-1-2e-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2e"],
                  assesses: ["u-0-1-2e"],
                  prompt: "Đoạn code nạp mô-đun `math` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        "import math\nprint(math.floor(4.9), math.ceil(4.1), math.sqrt(9))",
                  options: ["`4 5 3.0`", "`5 4 3`", "`4 4 3.0`", "`5 5 3.0`"],
                  correctIndex: 0,
                  explanation:
                        "`math.floor(4.9)` làm tròn xuống `4`, `math.ceil(4.1)` làm tròn lên `5`, còn `math.sqrt(9)` luôn trả số thực `3.0`.",
            },
            {
                  id: "q-0-1-2-b2",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2"],
                  assesses: ["u-0-1-2"],
                  prompt: "Đoạn code dưới đây in ra kết quả nào về kiểu dữ liệu của `x`?",
                  codeSnippet:
                        "x = 3.5\nprint(isinstance(x, float), isinstance(x, int), type(x))",
                  options: [
                        "`False True <class 'float'>`",
                        "`True False <class 'float'>`",
                        "`True False <class 'int'>`",
                        "`False False <class 'float'>`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`3.5` là `float`, nên phép kiểm tra `isinstance(x, float)` là `True`, phép kiểm tra `isinstance(x, int)` là `False`, và `type(x)` cho `<class 'float'>`.",
            },
            {
                  id: "q-0-1-2c-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2c"],
                  assesses: ["u-0-1-2c"],
                  prompt: "Khi chạy hai phép kiểm tra số thực sau trên Python, kết quả in ra là gì?",
                  codeSnippet:
                        "import math\nprint(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))",
                  options: [
                        "`True True`",
                        "`False False`",
                        "`False True`",
                        "`True False`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Do biểu diễn nhị phân, `0.1 + 0.2 == 0.30000000000000004` nên phép `==` ra `False`, còn `math.isclose` kiểm tra sai số xấp xỉ trả `True`.",
            },
            {
                  id: "q-0-1-4-s",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4", "u-0-1-4f"],
                  assesses: ["u-0-1-4", "u-0-1-4f"],
                  prompt: "Đoạn code cắt lát chuỗi dưới đây in ra gì?",
                  codeSnippet: 'tag = "AUDIO-2026"\nprint(tag[0:5], tag[-1])',
                  options: [
                        "`AUDIO- 6`",
                        "`AUDI 2026`",
                        "`AUDIO 2026`",
                        "`AUDIO 6`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`tag[0:5]` lấy chỉ mục `0..4` (bỏ mốc dừng `5` là `'-'`) thành `'AUDIO'`; `tag[-1]` lấy ký tự cuối cùng là `'6'`.",
            },
            {
                  id: "q-0-1-4d-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-1-4d"],
                  assesses: ["u-0-1-4d"],
                  prompt: 'Vì sao đường dẫn Windows nên viết dưới dạng raw string `r"C:\\new\\test"` thay vì chuỗi thường `"C:\\new\\test"`?',
                  options: [
                        "Trong chuỗi thường, `\\n` và `\\t` được hiểu là xuống dòng và tab; raw string giữ dấu gạch chéo nguyên dạng",
                        "Raw string tự đổi dấu `\\` thành `/` khi chạy trên Linux",
                        "Trong chuỗi thường, `\\n` luôn là hai ký tự `\\` và `n`, còn raw string biến nó thành xuống dòng",
                        "Raw string làm chuỗi trở thành dữ liệu có thể sửa từng ký tự tại chỗ",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong chuỗi thường, `\\n` là xuống dòng và `\\t` là tab; thêm tiền tố `r` bảo Python giữ nguyên ký tự `\\` theo nghĩa đen.",
            },
            {
                  id: "q-0-1-4e-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4c", "u-0-1-4e", "u-0-1-4i"],
                  assesses: ["u-0-1-4e", "u-0-1-4i"],
                  prompt: "Đoạn code xử lý chuỗi dưới đây in ra kết quả nào?",
                  codeSnippet:
                        'name = "Dog_01"\nname.replace("_", "-")\nprint(name, name.lower().startswith("dog"))',
                  options: [
                        "`Dog-01 True`",
                        "`Dog_01 True`",
                        "`dog-01 False`",
                        "`Dog_01 False`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Chuỗi bất biến nên `name.replace(...)` không tự gán lại vào `name` (vẫn là `'Dog_01'`), còn `name.lower()` tạm ra `'dog_01'` bắt đầu bằng `'dog'` nên `True`.",
            },
            {
                  id: "q-0-2-2-loop",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2", "u-0-2-2e"],
                  assesses: ["u-0-2-2e"],
                  prompt: "Biến `total` có giá trị bao nhiêu sau khi vòng `for` kết thúc?",
                  codeSnippet:
                        "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
                  options: ["`15`", "`14`", "`10`", "`6`"],
                  correctIndex: 2,
                  explanation:
                        "`range(1, 5)` sinh các số `1, 2, 3, 4` (không gồm `5`), tổng `1 + 2 + 3 + 4 = 10`.",
            },
            {
                  id: "q-0-2-2b-w",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2b"],
                  assesses: ["u-0-2-2b"],
                  prompt: "Vòng lặp `while` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        "n = 1\ntotal = 0\nwhile n < 8:\n    total += n\n    n *= 2\nprint(total, n)",
                  options: ["`15 16`", "`7 4`", "`15 8`", "`7 8`"],
                  correctIndex: 3,
                  explanation:
                        "`n` cộng vào `total` qua 3 lượt `1 + 2 + 4 = 7`; sau lượt `n = 4`, `n *= 2` thành `8` làm điều kiện `8 < 8` sai nên thoát vòng và in `7 8`.",
            },
            {
                  id: "q-0-3-1-idx",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1"],
                  assesses: ["u-0-3-1"],
                  prompt: "Đoạn code thao tác danh sách sau in ra gì?",
                  codeSnippet:
                        "xs = [10, 20, 30, 40]\nxs[1] = 99\nprint(xs[1:3], xs[-1])",
                  options: [
                        "`[99, 30] 40`",
                        "`[99, 30, 40] 40`",
                        "`[20, 30] 30`",
                        "`[99, 20] 40`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`xs[1] = 99` sửa phần tử vị trí `1` thành `99`; lát cắt `xs[1:3]` lấy chỉ mục `1, 2` là `[99, 30]`, còn `xs[-1]` là `40`.",
            },
            {
                  id: "q-0-3-1f-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1f"],
                  assesses: ["u-0-3-1f"],
                  prompt: "Đoạn code dùng `.pop()` và `.remove()` in ra kết quả nào?",
                  codeSnippet:
                        "xs = [5, 10, 15]\na = xs.pop(1)\nb = xs.remove(5)\nprint(a, b, xs)",
                  options: [
                        "`10 None [15]`",
                        "`None 5 [15]`",
                        "`10 5 [15]`",
                        "`5 None [10, 15]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`.pop(1)` xóa vị trí `1` và trả về `10`; `.remove(5)` xóa phần tử giá trị `5` tại chỗ và trả về `None`, để lại `[15]`.",
            },
            {
                  id: "q-0-3-6-alias",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-6"],
                  assesses: ["u-0-3-6"],
                  prompt: "Vì `list` là mutable còn `int` là immutable, đoạn code sau in ra gì?",
                  codeSnippet:
                        "a = [1, 2]\nb = a\nb.append(3)\nx = 10\ny = x\ny += 5\nprint(a, x)",
                  options: [
                        "`[1, 2] 10`",
                        "`[1, 2, 3] 10`",
                        "`[1, 2, 3] 15`",
                        "`[1, 2] 15`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`b = a` trỏ chung vùng nhớ list nên `b.append(3)` làm `a` đổi thành `[1, 2, 3]`; còn `y += 5` gắn lại `y` tới số `15` mới nên `x` vẫn là `10`.",
            },
            {
                  id: "q-0-4-4e-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-4-4e"],
                  assesses: ["u-0-4-4e"],
                  prompt: "Vì sao chuẩn Python khuyến cáo dùng `except Exception:` thay cho `except:` không ghi loại lỗi?",
                  options: [
                        "`except:` bắt `KeyboardInterrupt` nhưng bỏ qua `ValueError`, còn `except Exception:` bắt `ValueError`",
                        "`except Exception:` bắt `SystemExit`, còn `except:` không bắt `SystemExit`",
                        "`except:` có thể bắt `KeyboardInterrupt` và `SystemExit`; `except Exception:` không bắt hai tín hiệu này",
                        "Hai cú pháp bắt cùng nhóm lỗi, nhưng `except Exception:` tự ghi loại lỗi vào traceback",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`KeyboardInterrupt` và `SystemExit` thuộc `BaseException` nhưng không thuộc `Exception`. Vì vậy `except:` trần có thể bắt các tín hiệu này, còn `except Exception:` tập trung vào ngoại lệ thông thường.",
            },
            {
                  id: "q-0-4-6d-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6d"],
                  assesses: ["u-0-4-6d"],
                  prompt: "Khi cần đọc tệp văn bản nặng nhiều GB theo từng dòng mà không làm tràn RAM, cách viết nào phù hợp nhất?",
                  options: [
                        "Gọi `p.read_text()` rồi tách chuỗi bằng `.splitlines()`",
                        "Gọi `f.readlines()` rồi lọc trên list vừa tạo",
                        "Đọc toàn bộ bằng `f.read()` vào một biến chuỗi duy nhất",
                        "Dùng vòng `for line in f:` bên trong `with open(...) as f:`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`for line in f:` đọc tuần tự từng dòng theo luồng, tránh nạp toàn bộ tệp lớn vào RAM cùng lúc như `f.read()`, `f.readlines()` hay `p.read_text()`.",
            },
            {
                  id: "q-0-4-6c-read",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-4", "u-0-4-1", "u-0-4-1c", "u-0-4-6c"],
                  assesses: ["u-0-4-6c"],
                  prompt: "Đọc chương trình nhận danh sách bản ghi, cộng điểm thưởng rồi xuất tóm tắt JSON. Dòng cuối in ra gì?",
                  codeSnippet: `import json

raw_json = '{"items": [{"name": "An", "score": 80}, {"name": "Binh", "score": 90}]}'
def apply_bonus(records, bonus=5):
    totals = {}
    for row in records:
        key = row.get("name", "unknown")
        totals[key] = row.get("score", 0) + bonus
    return totals

data = json.loads(raw_json)
out = apply_bonus(data["items"], bonus=10)
res = json.dumps({"count": len(out), "top": out.get("Binh")})
print(type(res).__name__, res)`,
                  options: [
                        '`dict {"count": 2, "top": 95}`',
                        '`str {"count": 2, "top": 100}`',
                        '`str {"count": 2, "top": 90}`',
                        '`list [{"count": 2, "top": 100}]`',
                  ],
                  correctIndex: 1,
                  explanation:
                        "`json.loads` tạo dict có hai bản ghi; `apply_bonus(..., bonus=10)` ghi điểm của Binh thành `100`. `json.dumps` tạo chuỗi JSON nên tên kiểu là `str`, còn `len(out)` là `2`.",
            },
            {
                  id: "q-0-1-4-idx",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4"],
                  assesses: ["u-0-1-4"],
                  prompt: "Đoạn code đọc chỉ mục chuỗi dưới đây in ra hai ký tự nào?",
                  codeSnippet: 'code = "ML-2026"\nprint(code[0], code[-2])',
                  options: ["`M 2`", "`L 6`", "`M 6`", "`ML 26`"],
                  correctIndex: 0,
                  explanation:
                        "`code[0]` là ký tự đầu tiên `'M'`, còn `code[-2]` đếm ngược 2 bước từ cuối chuỗi là `'2'` (khác `-1` là `'6'`).",
            },
            {
                  id: "q-0-1-4h-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4h"],
                  assesses: ["u-0-1-4h"],
                  prompt: "Kết quả in ra của phép nối, lặp và tìm chuỗi con dưới đây là gì?",
                  codeSnippet:
                        'tag = "py" * 2 + "-ok"\nprint(tag, "py" in tag)',
                  options: [
                        "`py2-ok True`",
                        "`pypy-ok True`",
                        "`pypy-ok False`",
                        "`TypeError`",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`"py" * 2` lặp thành `"pypy"`, nối `"-ok"` ra `"pypy-ok"`, và `"py" in tag` kiểm tra thấy chuỗi con `"py"` nên trả `True`.',
            },
            {
                  id: "q-0-2-2-for",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2"],
                  assesses: ["u-0-2-2"],
                  prompt: "`steps` và biến lặp `ch` có giá trị nào sau khi vòng lặp duyệt hết chuỗi `ML`?",
                  codeSnippet:
                        'steps = 1\nfor ch in "ML":\n    steps += 2\nprint(steps, ch)',
                  options: ["`4 M`", "`5 L`", "`3 L`", "`5 M`"],
                  correctIndex: 1,
                  explanation:
                        'Chuỗi `"ML"` có hai ký tự; mỗi lượt cộng `2` nên `steps` thành `5`, còn `ch` giữ ký tự cuối cùng là `L`.',
            },
            {
                  id: "q-0-3-4-basic",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-4"],
                  assesses: ["u-0-3-4"],
                  prompt: "Đoạn code thao tác `dict` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        'codes = {1: "Cat"}\ncodes[2] = "Dog"\nprint("Dog" in codes, 2 in codes, codes[1])',
                  options: [
                        "`True True Cat`",
                        "`False True Cat`",
                        "`True False Cat`",
                        "`KeyError`",
                  ],
                  correctIndex: 1,
                  explanation:
                        'Toán tử `in` trên `dict` kiểm tra theo **khóa** (không kiểm tra giá trị), nên `"Dog" in codes` là `False` còn `2 in codes` là `True`.',
            },
            {
                  id: "q-0-4-1a-def",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-1", "u-0-4-1a"],
                  assesses: ["u-0-4-1a"],
                  prompt: "Kết quả in ra của hai lời gọi hàm dùng giá trị mặc định dưới đây là gì?",
                  codeSnippet:
                        "def scale(x, factor=2):\n    return x * factor\n\nprint(scale(5), scale(5, 3))",
                  options: ["`10 15`", "`10 10`", "`5 15`", "`TypeError`"],
                  correctIndex: 0,
                  explanation:
                        "`scale(5)` không truyền đối số thứ hai nên dùng mặc định `factor=2` ra `10`; `scale(5, 3)` gán theo vị trí `factor=3` ra `15`.",
            },
            {
                  id: "q-0-1-0-print-apply",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-0"],
                  assesses: ["u-0-1-0"],
                  prompt: "Đoạn code ghi một nhãn log rồi có chú thích cuối dòng. Nội dung nào được hiển thị?",
                  codeSnippet: 'print("batch#4", 2) # print("skip")',
                  options: [
                        "`batch#4 2`",
                        "`batch 4 2`",
                        "`batch#4 2 skip`",
                        "`print(batch#4, 2)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Dấu `#` nằm trong chuỗi nên được in như ký tự thường; dấu `#` sau ngoặc đóng bắt đầu chú thích nên phần `print("skip")` bị bỏ qua.',
            },
            {
                  id: "q-0-1-1-update",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1"],
                  assesses: ["u-0-1-1"],
                  prompt: "Một cấu hình sao chép giới hạn hiện tại sang biến khác, rồi chỉ cập nhật giới hạn đầu. Hai giá trị được in ra theo thứ tự nào?",
                  codeSnippet:
                        "batch_size = 16\nretry_size = batch_size\nbatch_size = 32\nprint(batch_size, retry_size)",
                  options: ["`32 16`", "`32 32`", "`16 16`", "`16 32`"],
                  correctIndex: 0,
                  explanation:
                        "`retry_size = batch_size` gắn `retry_size` với giá trị `16` tại thời điểm đó; gán `32` cho tên `batch_size` không cập nhật tên còn lại.",
            },
            {
                  id: "q-0-4-3b-error-line",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-3b"],
                  assesses: ["u-0-4-3b"],
                  prompt: "Đoạn code dừng với `NameError`. Tên nào ở dòng được báo lỗi chưa từng được gán?",
                  codeSnippet: 'label = "An"\nprint(lable)',
                  options: ["`label`", "`lable`", "`print`", "`An`"],
                  correctIndex: 1,
                  explanation:
                        "Dòng gán tạo tên `label`, nhưng dòng in lại hỏi tên khác là `lable`; dòng cuối của traceback nêu `NameError` cho tên chưa được định nghĩa.",
            },
            {
                  id: "q-0-1-1e-constant",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1e"],
                  assesses: ["u-0-1-1e"],
                  prompt: "Cả bốn tên đều hợp lệ. Tên nào theo quy ước dễ nhận ra là giá trị cấu hình cố định?",
                  options: [
                        "`max_epochs`",
                        "`MAX_EPOCHS`",
                        "`MaxEpochs`",
                        "`maxEpochs`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Python không ép buộc cách viết hằng số, nhưng quy ước viết tên giá trị cố định bằng chữ hoa và dấu gạch dưới như `MAX_EPOCHS`.",
            },
            {
                  id: "q-0-1-1d-none-value",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1d"],
                  assesses: ["u-0-1-1d"],
                  prompt: "Một phép tra cứu chưa có kết quả. Giá trị nào biểu thị rõ rằng biến `result` chưa chứa dữ liệu?",
                  options: ["`0`", '`""`', "`None`", '`"None"`'],
                  correctIndex: 2,
                  explanation:
                        '`None` biểu thị chưa có giá trị. Số `0`, chuỗi rỗng và chuỗi chữ `"None"` đều là những giá trị khác.',
            },
            {
                  id: "q-0-1-1f-falsy",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1f"],
                  assesses: ["u-0-1-1f"],
                  prompt: "Chọn mọi giá trị mà `bool(value)` trả về `False` trong một biểu mẫu nhập liệu.",
                  codeSnippet:
                        'print(bool(0.0), bool("False"), bool(" "), bool(None))',
                  options: ["`0.0`", '`"False"`', '`" "`', "`None`"],
                  correctIndex: 0,
                  correctIndices: [0, 3],
                  explanation:
                        'Số `0.0` và `None` là Falsy. Chuỗi `"False"` vẫn chứa chữ, còn chuỗi có một dấu cách cũng không rỗng nên cả hai là Truthy.',
            },
            {
                  id: "q-0-1-2-type-string",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2"],
                  assesses: ["u-0-1-2"],
                  prompt: "Một chuỗi nhận từ tệp trông giống số thập phân. Hai phép kiểm tra kiểu in ra gì?",
                  codeSnippet:
                        'raw = "3.5"\nprint(isinstance(raw, float), isinstance(raw, str))',
                  options: [
                        "`True False`",
                        "`False True`",
                        "`False False`",
                        "`TypeError`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Các ký tự `3.5` vẫn nằm trong chuỗi nên `raw` có kiểu `str`, không tự chuyển thành `float`; kết quả là `False True`.",
            },
            {
                  id: "q-0-1-2d-length-context",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2d"],
                  assesses: ["u-0-1-2d"],
                  prompt: "Một tên nhãn chỉ gồm một dấu cách. `len` đếm được bao nhiêu ký tự?",
                  codeSnippet: 'label = " "\nprint(len(label))',
                  options: ["`0`", "`1`", "`2`", "`TypeError`"],
                  correctIndex: 1,
                  explanation:
                        "Dấu cách là một ký tự trong chuỗi, dù mắt thường khó nhận ra; vì vậy độ dài của `label` là `1`.",
            },
            {
                  id: "q-0-1-2b-measurement",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2b"],
                  assesses: ["u-0-1-2b"],
                  prompt: "Độ lệch âm và hai biên của danh sách điểm được in ra theo thứ tự nào?",
                  codeSnippet:
                        "offset = -8\nscores = [4, 12, 7]\nprint(abs(offset), min(scores), max(scores))",
                  options: ["`8 4 12`", "`-8 4 12`", "`8 7 12`", "`8 4 7`"],
                  correctIndex: 0,
                  explanation:
                        "`abs(-8)` bỏ dấu âm; `min` và `max` nhận danh sách rồi lần lượt chọn giá trị nhỏ nhất `4` và lớn nhất `12`.",
            },
            {
                  id: "q-0-1-2e-from-import",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-2e"],
                  assesses: ["u-0-1-2e"],
                  prompt: "Đoạn code đã nhập riêng `sqrt`. Lỗi nào xảy ra ở lời gọi thứ hai?",
                  codeSnippet:
                        "from math import sqrt\nprint(sqrt(25))\nprint(math.floor(3.9))",
                  options: [
                        "`NameError` vì tên `math` chưa được nhập",
                        "`TypeError` vì `sqrt` trả về số thực",
                        "`5.0` rồi `3`",
                        "`AttributeError` vì `floor` không có trong `math`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`from math import sqrt` chỉ đưa tên `sqrt` vào phạm vi hiện tại, không tạo tên `math`; dòng đầu in `5.0`, rồi `math.floor(...)` dừng với `NameError`.",
            },
            {
                  id: "q-0-1-3-operators",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3"],
                  assesses: ["u-0-1-3"],
                  prompt: "Một phép tính có cả chia thường lẫn chia lấy phần nguyên với số âm. Kết quả in ra là gì?",
                  codeSnippet: "print(7 / 2, -7 // 2, -7 % 2, 2 ** 3)",
                  options: [
                        "`3.5 -3 1 8`",
                        "`3.5 -4 1 8`",
                        "`3 -4 -1 8`",
                        "`3.5 -4 0 6`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`/` cho số thực `3.5`; `-7 // 2` làm tròn xuống thành `-4` chứ không cắt về `-3`; phần dư là `1`, còn `2 ** 3` là `8`.",
            },
            {
                  id: "q-0-1-3c-not-or",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3c"],
                  assesses: ["u-0-1-3c"],
                  prompt: "Khi `is_ready` là `False`, biểu thức sau có chia cho không hay dừng trước đó?",
                  codeSnippet:
                        "is_ready = False\nresult = is_ready and (1 / 0)\nprint(result)",
                  options: [
                        "`False`",
                        "`ZeroDivisionError`",
                        "`True`",
                        "`None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với `and`, vế trái Falsy đủ để quyết định kết quả; Python trả chính `False` và không chạy phép chia ở vế phải.",
            },
            {
                  id: "q-0-1-4f-reverse",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4f"],
                  assesses: ["u-0-1-4f"],
                  prompt: "Một log ghi các bước bằng dấu `|`. Lát cắt giữa hai dấu phân cách và bản đảo ngược của toàn chuỗi là gì?",
                  codeSnippet:
                        'record = "go|train|done"\nprint(record[3:8], record[::-1])',
                  options: [
                        "`train enod|niart|og`",
                        "`train| enod|niart|og`",
                        "`train enod|train|go`",
                        "`train|done enod|niart|og`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lát `record[3:8]` lấy vị trí 3 đến trước vị trí 8 nên được `train`; bước `[::-1]` đi ngược toàn bộ chuỗi từ ký tự cuối về đầu.",
            },
            {
                  id: "q-0-1-4d-escape-length",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4d"],
                  assesses: ["u-0-1-4d"],
                  prompt: "Một đường dẫn Windows được viết thành chuỗi thường và chuỗi thô. Hai chuỗi có giống hệt nhau không?",
                  codeSnippet: String.raw`normal = "C:\new\test"
raw = r"C:\new\test"
print(normal == raw)`,
                  options: [
                        "`True`",
                        "`False`",
                        "`SyntaxError`",
                        "`TypeError`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Trong chuỗi thường, `\\n` thành xuống dòng và `\\t` thành tab; raw string giữ nguyên các dấu gạch chéo, nên hai giá trị khác nhau.",
            },
            {
                  id: "q-0-1-4h-substring",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4h"],
                  assesses: ["u-0-1-4h"],
                  prompt: "Đoạn code tạo nhãn mô hình rồi kiểm tra một chuỗi con có phân biệt chữ hoa/thường. Kết quả nào được in?",
                  codeSnippet:
                        'name = "cnn" + "-" + "v2"\nprint(name, "v2" in name, "CNN" in name)',
                  options: [
                        "`cnn-v2 True False`",
                        "`cnn-v2 False True`",
                        "`cnn-v2 True True`",
                        "`cnnv2 True False`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Các chuỗi được nối thành `cnn-v2`; phép `in` tìm đúng chuỗi con theo chữ hoa/thường, nên `v2` có mặt nhưng `CNN` không khớp `cnn`.",
            },
            {
                  id: "q-0-1-4b-fixed-decimals",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4b"],
                  assesses: ["u-0-1-4b"],
                  prompt: "Một báo cáo CSV cần luôn có hai chữ số thập phân, kể cả khi chữ số cuối là số 0. Kết quả nào được tạo?",
                  codeSnippet: 'score = 3.5\nprint(f"{score:.2f}")',
                  options: ["`3.5`", "`3.50`", "`3.500`", "`350`"],
                  correctIndex: 1,
                  explanation:
                        "`:.2f` định dạng đúng hai chữ số sau dấu thập phân; Python thêm số `0` cuối để giữ dạng `3.50`.",
            },
            {
                  id: "q-0-1-4b-align",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4b"],
                  assesses: ["u-0-1-4b"],
                  prompt: "Trong báo cáo, trường `train` được căn trái với độ rộng tối thiểu là `3`. Nội dung nào xuất hiện giữa hai dấu `|`?",
                  codeSnippet: 'label = "train"\nprint(f"|{label:<3}|")',
                  options: ["`train`", "`tra`", "` train`", "`train  `"],
                  correctIndex: 0,
                  explanation:
                        "Độ rộng trong format là mức tối thiểu, không cắt chuỗi dài hơn; `train` giữ nguyên và không cần thêm dấu cách.",
            },
            {
                  id: "q-0-2-2e-range-step",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2e"],
                  assesses: ["u-0-2-2e"],
                  prompt: "Một bộ lấy mẫu chọn các hàng bắt đầu từ `2`, cách nhau `3` vị trí và dừng trước `9`. Những chỉ số nào được chọn?",
                  codeSnippet: "for row in range(2, 9, 3):\n    print(row)",
                  options: [
                        "`2\n5\n8`",
                        "`2\n5`",
                        "`2\n5\n8\n11`",
                        "`3\n6\n9`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`range` bắt đầu ở `2`, mỗi lần cộng `3` để tới `5` rồi `8`; giá trị kế tiếp `11` đã vượt mốc dừng `9`.",
            },
            {
                  id: "q-0-3-1-slice-start",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1"],
                  assesses: ["u-0-3-1"],
                  prompt: "Một hàng đợi gồm bốn bước. Lát cắt lấy hai bước ở vị trí `1` và `2` sẽ in gì, kể cả danh sách gốc?",
                  codeSnippet:
                        'queue = ["prep", "fit", "check", "ship"]\npart = queue[1:3]\nprint(part, queue)',
                  options: [
                        "`['fit', 'check'] ['prep', 'fit', 'check', 'ship']`",
                        "`['fit', 'check', 'ship'] ['prep', 'fit', 'check', 'ship']`",
                        "`['fit', 'check'] ['prep']`",
                        "`['prep', 'fit'] ['prep', 'fit', 'check', 'ship']`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chỉ mục bắt đầu `1` được lấy, còn mốc dừng `3` không được lấy; lát cắt tạo list mới nên `queue` vẫn giữ nguyên bốn bước.",
            },
            {
                  id: "q-0-3-1e-append-return",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1", "u-0-3-1e"],
                  assesses: ["u-0-3-1e"],
                  prompt: "Một log sự kiện thêm một nhãn rồi dùng giá trị trả về của `.append`. Dòng cuối hiển thị gì?",
                  codeSnippet:
                        'events = ["loaded"]\nreturned = events.append("saved")\nprint(events[-1], returned)',
                  options: [
                        "`saved ['loaded', 'saved']`",
                        "`saved None`",
                        "`loaded None`",
                        "`None saved`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.append()` thêm `saved` vào cuối list nhưng trả về `None`; `events[-1]` đọc mục cuối mới được thêm.",
            },
            {
                  id: "q-0-3-1c-sum-start",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1c"],
                  assesses: ["u-0-3-1c"],
                  prompt: "Một ví điện tử bắt đầu với số dư `100`; hai giao dịch lần lượt trừ `15` và `5`. Số dư cuối là bao nhiêu?",
                  codeSnippet: "print(sum([-15, -5], 100))",
                  options: ["`80`", "`-20`", "`90`", "`100`"],
                  correctIndex: 0,
                  explanation:
                        "Giá trị bắt đầu là số dư `100`; `sum` cộng hai thay đổi âm vào số đó, thành `100 - 15 - 5 = 80`.",
            },
            {
                  id: "q-0-3-1j-empty",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-1", "u-0-3-1j"],
                  assesses: ["u-0-3-1j"],
                  prompt: "Chưa có bước kiểm tra nào được thêm vào danh sách. Nhánh nào chạy khi chương trình dùng `all` để quyết định có thể phát hành không?",
                  codeSnippet:
                        'checks = []\nif all(checks):\n    print("release")\nelse:\n    print("wait")',
                  options: [
                        "`release`",
                        "`wait`",
                        "`IndexError`",
                        "Không có dòng nào",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với danh sách rỗng, không có phần tử Falsy nào làm `all` thất bại, nên `all(checks)` là `True` và chạy nhánh `release`.",
            },
            {
                  id: "q-0-3-3b-unpack-ignore",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3", "u-0-3-3b"],
                  assesses: ["u-0-3-3b"],
                  prompt: "Một bản ghi chứa tên tệp và tần số. Sau unpacking, đoạn code dùng giá trị được gán vào `_` để đổi đơn vị. Kết quả là gì?",
                  codeSnippet:
                        'filename, _ = ("track.wav", 22050)\nprint(filename, _ / 1000)',
                  options: [
                        "`track.wav 22.05`",
                        "`track.wav None`",
                        "`NameError`",
                        "`22.05 track.wav`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`_` vẫn là tên biến bình thường nên nhận `22050` từ tuple; phép chia cho `1000` cho `22.05`.",
            },
            {
                  id: "q-0-3-2b-iterator-once",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-2b"],
                  assesses: ["u-0-3-2b"],
                  prompt: "Nếu chuyển kết quả `zip` thành list hai lần, dòng cuối in ra gì?",
                  codeSnippet:
                        'pairs = zip([1, 2], ["a", "b"])\nfirst = list(pairs)\nsecond = list(pairs)\nprint(first, second)',
                  options: [
                        "`[(1, 'a'), (2, 'b')] [(1, 'a'), (2, 'b')]`",
                        "`[(1, 'a'), (2, 'b')] []`",
                        "`[(1, 'a')] [(2, 'b')]`",
                        "`[] [(1, 'a'), (2, 'b')]`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Lần chuyển đầu tiêu thụ hai cặp mà `zip` sinh ra. Đối tượng đã cạn nên lần chuyển thứ hai tạo list rỗng.",
            },
            {
                  id: "q-0-4-4-unhandled-typeerror",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4"],
                  assesses: ["u-0-4-4"],
                  prompt: "Đoạn code chỉ bắt `ValueError`. Lỗi nào còn truyền ra ngoài khi `raw` là `None`?",
                  codeSnippet:
                        "raw = None\ntry:\n    number = int(raw)\nexcept ValueError:\n    number = 0",
                  options: [
                        "`ValueError`",
                        "`TypeError`",
                        "`NameError`",
                        "Không có lỗi; `number` là `0`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`int(None)` phát sinh `TypeError`, không phải `ValueError`; nhánh `except ValueError` vì thế không xử lý lỗi này.",
            },
            {
                  id: "q-0-4-5c-context-path",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5c"],
                  assesses: ["u-0-4-5c"],
                  prompt: "Python đang chạy từ thư mục `reports`. Tệp cần đọc nằm trong một thư mục anh em tên `data`. Đường dẫn tương đối nào trỏ tới tệp `train.csv` đó?",
                  options: [
                        "`data/train.csv`",
                        "`../data/train.csv`",
                        "`../../data/train.csv`",
                        "`/data/train.csv`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Từ `reports`, cần đi lên thư mục cha rồi đi xuống `data` để tới `train.csv`; vì vậy đường dẫn bắt đầu bằng `../`.",
            },
            {
                  id: "q-0-4-5-obj",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-5c", "u-0-4-5"],
                  assesses: ["u-0-4-5"],
                  prompt: "Đoạn code tạo đường dẫn bằng `Path` dưới đây in ra gì?",
                  codeSnippet:
                        'from pathlib import Path\np = Path("data") / "raw" / "train.csv"\nprint(p.name, p.parent.name)',
                  options: [
                        "`train raw`",
                        "`train.csv data`",
                        "`train.csv raw`",
                        "`raw train.csv`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`p.name` trả về tên mục cuối cùng là `train.csv`, còn `p.parent` là thư mục cha `data/raw` nên `.parent.name` là `raw`.",
            },
            {
                  id: "q-0-4-5-path-join",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-5"],
                  assesses: ["u-0-4-5"],
                  prompt: "Trong thư mục làm việc trống, đoạn code in ra gì về loại đối tượng, tên mục cuối và trạng thái tồn tại?",
                  codeSnippet:
                        'from pathlib import Path\nroot = Path("runs")\noutput = root / "metrics.csv"\nprint(isinstance(output, Path), output.name, output.exists())',
                  options: [
                        "`True metrics.csv False`",
                        "`False metrics.csv False`",
                        "`True runs False`",
                        "`True metrics.csv True`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Toán tử `/` ghép thành đối tượng `Path`, nên `isinstance` là `True`; `.name` lấy tên cuối `metrics.csv`. Chỉ tạo đối tượng đường dẫn chưa tạo file, nên trong thư mục làm việc trống `.exists()` là `False`.",
            },
            {
                  id: "q-0-4-6-write-concat",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-4b", "u-0-4-6"],
                  assesses: ["u-0-4-6"],
                  prompt: "Một log ghi hai trạng thái, chủ động xuống dòng sau trạng thái đầu. Nội dung đọc lại là gì?",
                  codeSnippet:
                        'with open("run.log", "w", encoding="utf-8") as f:\n    f.write("train\\n")\n    f.write("done")\nwith open("run.log", "r", encoding="utf-8") as f:\n    print(f.read())',
                  options: [
                        "`train\\ndone`",
                        "`traindone`",
                        "`train done`",
                        "`train\\n\\ndone`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Chỉ ký tự xuống dòng được ghi rõ trong chuỗi `"train\\n"` tạo dòng mới; `write("done")` không tự thêm dấu xuống dòng.',
            },
            {
                  id: "q-0-4-6e-encoding",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-6", "u-0-4-6e"],
                  assesses: ["u-0-4-6e"],
                  prompt: "Một tệp có BOM được ghi bằng `utf-8-sig`. So sánh cách đọc bằng `utf-8` và `utf-8-sig`: kết quả nào được in?",
                  codeSnippet:
                        'f = open("note.txt", "w", encoding="utf-8-sig")\nf.write("café")\nf.close()\nf = open("note.txt", "r", encoding="utf-8")\nraw = f.read()\nf.close()\nf = open("note.txt", "r", encoding="utf-8-sig")\nclean = f.read()\nf.close()\nprint(raw == clean, raw[0] == clean[0], len(raw), len(clean))',
                  options: [
                        "`True True 4 4`",
                        "`False False 5 4`",
                        "`False True 5 4`",
                        "`UnicodeDecodeError`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`utf-8-sig` ghi BOM ở đầu file. Đọc bằng `utf-8` giữ BOM thành ký tự đầu, còn `utf-8-sig` bỏ BOM khi đọc; vì thế chuỗi khác nhau, ký tự đầu cũng khác nhau, và độ dài lần lượt là 5 và 4.",
            },
            {
                  id: "q-0-2-2d-natural-end",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-1", "u-0-2-2", "u-0-2-2d"],
                  assesses: ["u-0-2-2d"],
                  prompt: "Một công cụ tìm tệp cấu hình trong danh sách. Nếu không tìm thấy `config.json`, kết quả nào được in?",
                  codeSnippet:
                        'files = ["model.bin", "labels.csv"]\nfor filename in files:\n    if filename == "config.json":\n        print("found")\n        break\nelse:\n    print("missing")',
                  options: [
                        "`missing`",
                        "`found`",
                        "`model.bin\nlabels.csv`",
                        "Không có dòng nào",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Không phần tử nào khớp `config.json`, nên không chạy `break`; vòng lặp kết thúc tự nhiên và khối `else` in `missing`.",
            },
            {
                  id: "q-0-3-1g-mutate-cell",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1g"],
                  assesses: ["u-0-3-1g"],
                  prompt: "Sau khi sửa hàng thứ hai, ma trận và ô ở hàng đầu được in ra thế nào?",
                  codeSnippet:
                        "grid = [[2, 4], [6, 8]]\ngrid[1][0] = 9\nprint(grid, grid[0][1])",
                  options: [
                        "`[[2, 4], [9, 8]] 4`",
                        "`[[2, 4], [6, 9]] 4`",
                        "`[[2, 9], [6, 8]] 4`",
                        "`[[2, 4], [9, 8]] 9`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chỉ mục đầu chọn hàng (`1` là hàng thứ hai), chỉ mục kế chọn cột (`0` là ô đầu của hàng đó). Ô `[0][1]` vẫn là `4`.",
            },
            {
                  id: "q-0-3-4c-list-key-error",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-3-4c"],
                  assesses: ["u-0-3-4c"],
                  prompt: "Vì sao thao tác gán này phát sinh `TypeError`?",
                  codeSnippet: 'cache = {}\nkey = [1, 2]\ncache[key] = "seen"',
                  options: [
                        "`list` mutable nên Python không thể hash nó làm khóa dict",
                        "`dict` chỉ nhận khóa chuỗi nên list bị từ chối",
                        "Khóa dict phải là tuple vì container khác không hợp lệ",
                        "`.setdefault()` phải tạo khóa trước khi gán giá trị",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khóa dict phải hashable và ổn định; list có thể bị sửa nên Python báo `TypeError: unhashable type: 'list'`.",
            },
            {
                  id: "q-0-3-6-mutate-through-parameter",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1e", "u-0-3-4", "u-0-3-6"],
                  assesses: ["u-0-3-6"],
                  prompt: "Một cấu hình lưu danh sách các tập dữ liệu. Sau khi biến `active_splits` thêm nhãn, cấu hình ban đầu chứa gì?",
                  codeSnippet:
                        'config = {"splits": ["train"]}\nactive_splits = config["splits"]\nactive_splits.append("valid")\nprint(config["splits"])',
                  options: [
                        "`['train', 'valid']`",
                        "`['train']`",
                        "`['valid']`",
                        "`None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`active_splits` lấy chính list nằm trong `config["splits"]`, không tạo bản sao; `.append()` sửa list chung nên cấu hình cũng chứa `valid`.',
            },
            {
                  id: "q-0-4-2-read-global",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-3", "u-0-4-1", "u-0-4-2"],
                  assesses: ["u-0-4-2"],
                  prompt: "Hàm tính giới hạn kế tiếp chỉ đọc cấu hình `limit` ở ngoài hàm. Kết quả in ra là gì?",
                  codeSnippet:
                        "limit = 10\ndef next_limit():\n    return limit + 1\n\nprint(next_limit())",
                  options: [
                        "`11`",
                        "`UnboundLocalError`",
                        "`None`",
                        "`NameError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Hàm không gán vào `limit`, nên Python đọc được biến toàn cục `10`; cộng `1` rồi trả về `11`.",
            },
            {
                  id: "q-0-4-2c-conditional-local",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "spot_bug",
                  prerequisites: ["u-0-2-1", "u-0-4-1", "u-0-4-2", "u-0-4-2c"],
                  assesses: ["u-0-4-2c"],
                  prompt: "Chương trình có `limit` mặc định. Vì sao gọi hàm để dùng mặc định vẫn gây lỗi?",
                  codeSnippet:
                        "limit = 10\ndef choose_limit(use_custom):\n    if use_custom:\n        limit = 20\n    return limit\n\nprint(choose_limit(False))",
                  options: [
                        "Python xem `limit` là local; `return` đọc nó trước khi được gán",
                        "Python chạy nhánh `if` dù `use_custom` là `False`",
                        "Hàm không thể đọc biến nào được tạo ngoài thân hàm",
                        "Hàm thiếu `global limit`, nên mọi lần gọi đều trả `None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Vì thân hàm có phép gán `limit = 20`, Python xem `limit` là local trong toàn hàm. Với `False`, nhánh không gán giá trị nên `return limit` gây `UnboundLocalError` thay vì đọc giá trị ngoài hàm.",
            },
            {
                  id: "q-0-4-6e-eof",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-4-6", "u-0-4-6e"],
                  assesses: ["u-0-4-6e"],
                  prompt: "Dòng `print` cuối in ra số nào?",
                  codeSnippet:
                        'f = open("notes.txt", "w", encoding="utf-8")\nf.write("Hello")\nf.close()\nf = open("notes.txt", "r", encoding="utf-8")\nfirst = f.read()\nsecond = f.read()\nf.close()\nprint(len(second))',
                  options: ["`0`", "`1`", "`5`", "`EOFError`"],
                  correctIndex: 0,
                  explanation:
                        "Lần `.read()` đầu lấy toàn bộ `Hello` và đưa con trỏ tới cuối tệp (EOF); lần đọc tiếp theo trả về `''`, nên độ dài in ra là `0`.",
            },
            {
                  id: "q-0-1-4g-ascii",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-4g"],
                  assesses: ["u-0-1-4g"],
                  prompt: "Một biểu mẫu chỉ chấp nhận chữ số ASCII. Ký tự số Ả Rập `٣` có vượt qua phép kiểm tra kết hợp không?",
                  codeSnippet:
                        'value = "٣"\nprint(value.isdigit() and value.isascii())',
                  options: ["`True`", "`False`", "`ValueError`", "`TypeError`"],
                  correctIndex: 1,
                  explanation:
                        "`٣` được `.isdigit()` nhận là chữ số Unicode nhưng không thuộc ASCII; vì vậy điều kiện kết hợp trả `False` và ngăn nhập chữ số ngoài nhóm `0`–`9`.",
            },
            {
                  id: "q-0-2-2-for-values",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2"],
                  assesses: ["u-0-2-2"],
                  prompt: "Một bộ lấy mẫu xử lý từng chỉ số theo thứ tự. Vòng `for` dưới đây in ra những giá trị nào?",
                  codeSnippet: "for value in [2, 4, 6]:\n    print(value + 1)",
                  options: [
                        "`3\n5\n7`",
                        "`2\n4\n6`",
                        "`3\n4\n5\n6\n7`",
                        "`TypeError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mỗi lượt, `value` nhận một phần tử của list theo thứ tự `2`, `4`, `6`; phép cộng trong thân vòng lặp vì thế in `3`, `5`, rồi `7`.",
            },
            {
                  id: "q-0-2-2c-pass",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-2-2c"],
                  assesses: ["u-0-2-2c"],
                  prompt: "Một vòng lặp đi qua các mã trạng thái `w` (wait), `r` (ready), `e` (error) và ghi log vào chuỗi. Chuỗi `checked` cuối cùng là gì?",
                  codeSnippet:
                        'checked = ""\nfor status in "wre":\n    if status == "w":\n        pass\n    elif status == "e":\n        checked += "retry|"\n    else:\n        checked += "READY|"\n    checked += "checked|"\nprint(checked)',
                  options: [
                        "`checked|READY|checked|retry|checked|`",
                        "`READY|checked|retry|checked|`",
                        "`checked|`",
                        "`w|READY|e|checked|`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Ở lượt `w`, `pass` không làm gì nên phép nối `checked += "checked|"` bên dưới vẫn chạy. Lượt `r` nối `READY|` rồi `checked|`; lượt `e` nối `retry|` rồi `checked|`.',
            },
            {
                  id: "q-0-3-1f-del",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-1f"],
                  assesses: ["u-0-3-1f"],
                  prompt: "Một bộ dữ liệu bỏ hai cột ở giữa bằng lát cắt với `del`. Danh sách cột nào còn lại?",
                  codeSnippet:
                        'columns = ["id", "age", "salary", "label"]\ndel columns[1:3]\nprint(columns)',
                  options: [
                        "`['id', 'label']`",
                        "`['id', 'salary', 'label']`",
                        "`['age', 'salary']`",
                        "`['id', 'age', 'salary', 'label']`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lát cắt `[1:3]` chọn vị trí `1` và `2`, nhưng không lấy mốc dừng `3`; `del` xóa `age` và `salary`, còn `id` và `label`.",
            },
            {
                  id: "q-0-3-4-lookup",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-3-4"],
                  assesses: ["u-0-3-4"],
                  prompt: "Sau khi tăng số epoch, hai phép `in` dưới đây có kiểm tra khóa hay giá trị trong cấu hình?",
                  codeSnippet:
                        'settings = {"epochs": 5, "mode": "fast"}\nsettings["epochs"] = settings["epochs"] + 1\nprint("fast" in settings, "mode" in settings, settings["epochs"])',
                  options: [
                        "`False True 6`",
                        "`True False 6`",
                        "`False True 5`",
                        "`KeyError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Với `dict`, `in` kiểm tra khóa chứ không tìm kiếm giá trị: `"fast"` là giá trị nên `False`, còn `"mode"` là khóa nên `True`; epoch được cập nhật thành `6`.',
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
                  prerequisites: ["u-0-1-3d"],
                  assesses: ["u-0-1-3d"],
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
                  prerequisites: ["u-0-1-2g"],
                  assesses: ["u-0-1-2g"],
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
                  assesses: ["u-0-1-3b"],
                  prompt: "Kiểm tra tham số `aug` có khác rỗng (`None`) một cách chuẩn xác trước khi áp dụng tăng cường dữ liệu:",
                  codeTemplate: "use_aug = aug ___BLANK___ None",
                  answer: "is not",
                  choices: ["is not", "!=", "not in", "is"],
                  hint: "Toán tử kiểm tra định danh phủ định dành riêng cho đối tượng rỗng duy nhất.",
                  explanation:
                        "Luôn dùng `is` hoặc `is not` khi đối chiếu với `None` vì đây là phép kiểm tra định danh với đối tượng `None` duy nhất trong Python.",
            },
            {
                  id: "fb-0-1-4",
                  notebookId: "income_prediction",
                  cellIndex: 8,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-4g"],
                  assesses: ["u-0-1-4g"],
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
                  prerequisites: ["u-0-2-1b"],
                  assesses: ["u-0-2-1b"],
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
                  prerequisites: ["u-0-2-2c"],
                  assesses: ["u-0-2-2c"],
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
                  prerequisites: ["u-0-1-4c", "u-0-3-1d"],
                  assesses: ["u-0-1-4c", "u-0-3-1d"],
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
                  assesses: ["u-0-3-2"],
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
                  assesses: ["u-0-3-3"],
                  prompt: "Tạo một tuple chỉ chứa duy nhất số nguyên `1` và kiểm tra kiểu đa lựa chọn:",
                  codeTemplate:
                        "single = (1___BLANK___)\nis_num = isinstance(single, (int, float))",
                  answer: ",",
                  choices: [",", ";", ":", "."],
                  hint: "Ký tự phân cách bắt buộc để Python phân biệt tuple một phần tử với dấu ngoặc thường.",
                  explanation:
                        "Dấu phẩy cuối `(1,)` tạo tuple một phần tử. `isinstance(single, (int, float))` kiểm tra đúng biến đó và cho kết quả `False` vì `single` là tuple.",
            },
            {
                  id: "fb-0-3-4",
                  notebookId: "urbansound8k",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4b"],
                  assesses: ["u-0-3-4b"],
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
                  assesses: ["u-0-3-5"],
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
                        "Ép hai dãy sang `set(...)` cho phép dùng phép hiệu `A - B` để tìm nhanh các phần tử có trong `actual_codes` nhưng chưa có trong `known_codes`.",
            },
            {
                  id: "fb-0-3-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-6b"],
                  assesses: ["u-0-3-6b"],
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
                  prerequisites: ["u-0-4-1", "u-0-4-1a", "u-0-4-1c"],
                  assesses: ["u-0-4-1", "u-0-4-1a", "u-0-4-1c"],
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
                  assesses: ["u-0-4-1b"],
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
                  assesses: ["u-0-4-2"],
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
                  assesses: ["u-0-4-2b"],
                  prompt: "Sau khi tạo danh sách mã từ cấu hình, kiểm tra giả định nội bộ rằng danh sách không rỗng:",
                  codeTemplate:
                        '___BLANK___ len(codes) > 0, "Danh sach ma khong duoc rong"',
                  answer: "assert",
                  choices: ["assert", "raise", "print", "return"],
                  hint: "Từ khóa kiểm tra giả định nội bộ phát sinh AssertionError khi điều kiện sai.",
                  explanation:
                        "`assert condition, message` kiểm tra một giả định nội bộ và phát sinh `AssertionError` nếu điều kiện là `False`; không dùng nó để xác thực dữ liệu do người dùng nhập.",
            },
            {
                  id: "fb-0-4-4",
                  notebookId: "income_prediction",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-4", "u-0-4-4c"],
                  assesses: ["u-0-4-4c"],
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
                  prerequisites: [
                        "u-0-4-6",
                        "u-0-4-6e",
                        "u-0-4-4b",
                        "u-0-4-6b",
                  ],
                  assesses: ["u-0-4-6b"],
                  prompt: 'Mở tệp CSV bằng bảng mã xử lý BOM Excel với `newline=""` chuẩn rồi tạo bộ đọc từng hàng dạng list:',
                  codeTemplate:
                        'with open(path, encoding="utf-8-sig", ___BLANK___="") as file:\n    reader = csv.___BLANK___(file)',
                  answer: "newline",
                  blanks: [
                        {
                              id: "b1",
                              answer: "newline",
                              hint: "Tham số ngăn Python tự chuyển đổi \\r\\n thành \\n trước khi CSV parser đọc",
                        },
                        {
                              id: "b2",
                              answer: "reader",
                              hint: "Hàm trong module csv đọc từng dòng thành list các chuỗi",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "newline",
                        "reader",
                        "DictWriter",
                        "delimiter",
                        "loads",
                  ],
                  hint: 'Dùng `newline=""` khi mở file CSV và gọi `csv.reader(file)`.',
                  explanation:
                        '`open(..., newline="")` giao toàn quyền tách dòng chuẩn cho `csv.reader(file)` (tránh sinh dòng trắng trên Windows).',
            },
            {
                  id: "fb-0-4-4b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-6", "u-0-4-4b"],
                  assesses: ["u-0-4-4b"],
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
                  assesses: ["u-0-4-6c"],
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
                  prerequisites: ["u-0-4-5", "u-0-4-5e"],
                  assesses: ["u-0-4-5", "u-0-4-5e"],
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
                  assesses: ["u-0-4-5b"],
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
                  prerequisites: ["u-0-1-1b", "u-0-1-3b"],
                  assesses: ["u-0-1-1b", "u-0-1-3b"],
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
                  id: "fb-0-1-1c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-1c", "u-0-1-1b"],
                  assesses: ["u-0-1-1c"],
                  prompt: "Đọc số lượng mẫu từ bàn phím và ép sang số nguyên trước khi nhân đôi:",
                  codeTemplate:
                        'raw = ___BLANK___("So luong: ")\ncount = ___BLANK___(raw)\nprint(count * 2)',
                  answer: "input",
                  blanks: [
                        {
                              id: "b1",
                              answer: "input",
                              hint: "Hàm chờ người dùng gõ từ bàn phím",
                        },
                        {
                              id: "b2",
                              answer: "int",
                              hint: "Hàm ép chuỗi chữ số sang số nguyên",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["input", "int", "print", "str", "len"],
                  hint: "Dùng hàm nhập từ bàn phím rồi ép kiểu về số nguyên.",
                  explanation:
                        "`input(...)` đọc chuỗi từ bàn phím, sau đó `int(raw)` chuyển thành số nguyên để tính `count * 2`.",
            },
            {
                  id: "fb-0-2-1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-1"],
                  assesses: ["u-0-2-1"],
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
                  prerequisites: ["u-0-2-2c"],
                  assesses: ["u-0-2-2c"],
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
                  assesses: ["u-0-3-1c", "u-0-3-1d"],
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
                  assesses: ["u-0-4-6b"],
                  prompt: "Tạo bộ đọc CSV từ file `f`; mỗi lượt lặp nhận một hàng dạng `list[str]`:",
                  codeTemplate: "reader = csv.___BLANK___(f)",
                  answer: "reader",
                  choices: ["reader", "load", "loads", "read"],
                  hint: "Hàm trong module `csv` đọc từng hàng thành danh sách chuỗi.",
                  explanation:
                        "`csv.reader(f)` tạo một iterator; mỗi lượt lặp trả về một hàng dưới dạng `list[str]`. Bộ đọc cũng giữ đúng dấu phẩy nằm trong ô được bao bằng ngoặc kép.",
            },
            {
                  id: "fb-0-1-2c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-2c"],
                  assesses: ["u-0-1-2c"],
                  prompt: "Kiểm tra hai số thực gần bằng nhau an toàn với sai số nhị phân bằng mô-đun `math`:",
                  codeTemplate:
                        "import math\nok = math.___BLANK___(0.1 + 0.2, 0.3)",
                  answer: "isclose",
                  choices: ["isclose", "equal", "approx", "round"],
                  hint: "Hàm kiểm tra hai số thực gần bằng nhau trong thư viện chuẩn `math`.",
                  explanation:
                        "`math.isclose(0.1 + 0.2, 0.3)` trả về `True` dù phép `==` trả `False` do biểu diễn dấu phẩy động.",
            },
            {
                  id: "fb-0-1-4e",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-4c", "u-0-1-4e"],
                  assesses: ["u-0-1-4e"],
                  prompt: "Đổi chuỗi về chữ thường rồi thay dấu gạch dưới `_` thành dấu gạch ngang `-`:",
                  codeTemplate:
                        'slug = raw.strip().___BLANK___().___BLANK___("_", "-")',
                  answer: "lower",
                  blanks: [
                        {
                              id: "b1",
                              answer: "lower",
                              hint: "Chuyển toàn bộ ký tự về chữ thường",
                        },
                        {
                              id: "b2",
                              answer: "replace",
                              hint: "Thay thế chuỗi con cũ bằng chuỗi mới",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["lower", "replace", "strip", "split", "find"],
                  hint: "Gọi liên tiếp phương thức chuyển chữ thường và thay thế chuỗi.",
                  explanation:
                        '`.lower()` đổi chữ hoa sang thường, rồi `.replace("_", "-")` trả về chuỗi mới đã đổi ký tự phân cách.',
            },
            {
                  id: "fb-0-2-2-while",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-2b"],
                  assesses: ["u-0-2-2b"],
                  prompt: "Hoàn thiện vòng lặp chạy lại khi `attempts` còn nhỏ hơn `3`:",
                  codeTemplate:
                        "attempts = 0\n___BLANK___ attempts < 3:\n    attempts += 1",
                  answer: "while",
                  choices: ["while", "for", "if", "elif"],
                  hint: "Từ khóa lặp dựa trên một điều kiện đúng/sai thay vì duyệt dãy cho sẵn.",
                  explanation:
                        "`while attempts < 3:` tiếp tục chạy thân vòng lặp chừng nào biểu thức điều kiện còn đúng.",
            },
            {
                  id: "fb-0-3-1b-sort",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "confusable",
                  prerequisites: ["u-0-3-1b", "u-0-3-1j"],
                  assesses: ["u-0-3-1b", "u-0-3-1j"],
                  prompt: "Tạo bản sao danh sách đã xếp giảm dần mà không sửa `scores` gốc, đồng thời kiểm tra danh sách cờ `flags` có ít nhất 1 `True` và tất cả đều `True`:",
                  codeTemplate:
                        "ranked = ___BLANK___(scores, reverse=True)\nhas_top = ___BLANK___(flags)\nall_ok = ___BLANK___(flags)",
                  answer: "sorted",
                  blanks: [
                        {
                              id: "b1",
                              answer: "sorted",
                              hint: "Hàm trả về list mới đã sắp xếp, giữ nguyên gốc",
                        },
                        {
                              id: "b2",
                              answer: "any",
                              hint: "Đúng nếu có ít nhất 1 phần tử đúng",
                        },
                        {
                              id: "b3",
                              answer: "all",
                              hint: "Đúng nếu mọi phần tử đều đúng",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["sorted", "any", "all", "sort", "sum"],
                  hint: "Ba hàm dựng sẵn trả về list mới và giá trị boolean tổng hợp.",
                  explanation:
                        "`sorted(...)` giữ nguyên `scores` ban đầu, `any(...)` kiểm tra có ít nhất một giá trị đúng, còn `all(...)` đòi hỏi mọi giá trị đều đúng.",
            },
            {
                  id: "fb-0-3-4-items",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4", "u-0-3-4e"],
                  assesses: ["u-0-3-4e"],
                  prompt: "Duyệt lấy đồng thời từng cặp `(khóa, giá_trị)` trong từ điển `cfg`:",
                  codeTemplate:
                        "for k, v in cfg.___BLANK___():\n    print(k, v)",
                  answer: "items",
                  choices: ["items", "keys", "values", "get"],
                  hint: "Phương thức của dict trả về các cặp (key, value).",
                  explanation:
                        "`cfg.items()` trả về từng bộ `(key, value)` để giải nén vào `k, v` trong mỗi lượt lặp.",
            },
            {
                  id: "fb-0-3-4d",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4d"],
                  assesses: ["u-0-3-4d"],
                  prompt: 'Gộp cấu hình `extra` vào `cfg` rồi lấy và xóa an toàn khóa `"temp"` (trả `0` nếu thiếu):',
                  codeTemplate:
                        'cfg.___BLANK___(extra)\ntemp_val = cfg.___BLANK___("temp", 0)',
                  answer: "update",
                  blanks: [
                        {
                              id: "b1",
                              answer: "update",
                              hint: "Trộn thêm các cặp từ dict khác vào cfg",
                        },
                        {
                              id: "b2",
                              answer: "pop",
                              hint: "Xóa khóa và trả về giá trị kèm mặc định",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["update", "pop", "get", "setdefault", "remove"],
                  hint: "Cặp phương thức trộn dict và rút khóa an toàn.",
                  explanation:
                        '`cfg.update(extra)` cập nhật tại chỗ từ `extra`; `cfg.pop("temp", 0)` vừa xóa khóa vừa trả giá trị (hoặc `0` nếu thiếu).',
            },
            {
                  id: "fb-0-4-4e",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-4e"],
                  assesses: ["u-0-4-4e"],
                  prompt: "Bắt đồng thời hai loại lỗi `ValueError` và `TypeError` trong cùng một nhánh `except`:",
                  codeTemplate:
                        "try:\n    n = int(raw)\nexcept ___BLANK___:\n    n = 0",
                  answer: "(ValueError, TypeError)",
                  choices: [
                        "(ValueError, TypeError)",
                        "[ValueError, TypeError]",
                        "ValueError or TypeError",
                        "BaseException",
                  ],
                  hint: "Trong Python, nhiều lớp ngoại lệ phải nhóm thành một tuple.",
                  explanation:
                        "Cú pháp `except (ValueError, TypeError):` yêu cầu gói các lớp lỗi trong một `tuple`.",
            },
            {
                  id: "fb-0-4-6d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-5", "u-0-4-6d"],
                  assesses: ["u-0-4-6d"],
                  prompt: 'Tìm tất cả file `.txt` trong thư mục `Path("logs")` và đọc nội dung của từng file đó:',
                  codeTemplate:
                        'for p in Path("logs").___BLANK___("*.txt"):\n    txt = p.___BLANK___(encoding="utf-8")',
                  answer: "glob",
                  blanks: [
                        {
                              id: "b1",
                              answer: "glob",
                              hint: "Tìm tệp khớp mẫu trong thư mục hiện tại",
                        },
                        {
                              id: "b2",
                              answer: "read_text",
                              hint: "Đọc toàn bộ văn bản từ đối tượng Path",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "glob",
                        "read_text",
                        "rglob",
                        "write_text",
                        "exists",
                  ],
                  hint: "Hai phương thức gắn trên đối tượng `Path` của `pathlib`.",
                  explanation:
                        '`Path.glob("*.txt")` liệt kê các tệp khớp mẫu trong thư mục, còn `p.read_text(...)` mở, đọc toàn bộ text và tự đóng tệp.',
            },
            {
                  id: "fb-0-3-1i",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-1", "u-0-3-1i"],
                  assesses: ["u-0-3-1i"],
                  prompt: 'Chèn `"mid"` vào vị trí `1` của danh sách `tags` rồi kiểm tra `"mid"` có trong `tags` không:',
                  codeTemplate:
                        'tags.___BLANK___(1, "mid")\nhas_mid = "mid" ___BLANK___ tags',
                  answer: "insert",
                  blanks: [
                        {
                              id: "b1",
                              answer: "insert",
                              hint: "Phương thức chèn phần tử vào chỉ mục chỉ định",
                        },
                        {
                              id: "b2",
                              answer: "in",
                              hint: "Toán tử kiểm tra phần tử có thuộc list không",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["insert", "in", "append", "is", "pop"],
                  hint: "Phương thức chèn vào giữa danh sách và toán tử kiểm tra có mặt.",
                  explanation:
                        '`tags.insert(1, "mid")` chèn vào vị trí 1 tại chỗ, còn `"mid" in tags` trả về `True`.',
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
                  assesses: ["u-0-4-3"],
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
                  prerequisites: [
                        "u-0-4-5",
                        "u-0-4-5e",
                        "u-0-4-6",
                        "u-0-4-4b",
                        "u-0-4-5d",
                        "u-0-4-6c",
                  ],
                  assesses: ["u-0-4-5d", "u-0-4-6c"],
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
            {
                  id: "ro-0-2-2b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-2-2b"],
                  assesses: ["u-0-2-2b"],
                  prompt: "Sắp xếp 5 dòng sau để viết vòng lặp `while` cộng dồn các số `1, 2, 3` vào `total`:",
                  correctLines: [
                        "total = 0",
                        "i = 1",
                        "while i <= 3:",
                        "    total += i",
                        "    i += 1",
                  ],
                  hint: "Khởi tạo tổng và biến đếm riêng, mở điều kiện `while`, cộng vào `total` rồi tăng `i` cuối thân lặp.",
                  explanation:
                        "Khởi tạo `total` và `i` trước vòng lặp; mỗi lượt cộng `i` vào tổng rồi tăng `i` để điều kiện tiến tới lúc sai.",
            },
            {
                  id: "ro-0-4-6d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-4-4b", "u-0-4-6d"],
                  assesses: ["u-0-4-6d"],
                  prompt: "Sắp xếp 4 dòng sau để đọc từng dòng từ `log.txt` bằng Context Manager và lưu dòng sạch không rỗng:",
                  correctLines: [
                        "lines = []",
                        'with open("log.txt", "r", encoding="utf-8") as f:',
                        "    for line in f:",
                        "        if line.strip(): lines.append(line.strip())",
                  ],
                  hint: "Tạo list kết quả, mở file bằng `with`, duyệt `for line in f:`, rồi lọc và lưu dòng đã `.strip()`.",
                  explanation:
                        "`for line in f:` đọc tuần tự từng dòng mà không nạp hết file lớn vào RAM.",
            },
            {
                  id: "ro-0-1-4e",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-1-4c", "u-0-1-4e", "u-0-1-4i"],
                  assesses: ["u-0-1-4e", "u-0-1-4i"],
                  prompt: "Sắp xếp 4 dòng để làm sạch tên tệp, tìm vị trí dấu chấm rồi dùng vị trí đó kiểm tra file có phần mở rộng:",
                  correctLines: [
                        'raw = "  Model Report.txt  "',
                        'clean = raw.strip().lower().replace(" ", "_")',
                        'dot_pos = clean.find(".")',
                        "has_extension = dot_pos >= 0",
                  ],
                  hint: "Tạo chuỗi gốc, làm sạch nó, rồi tìm vị trí dấu chấm trước khi kiểm tra chỉ số vừa tìm.",
                  explanation:
                        "`raw` phải tồn tại trước khi tạo `clean`; `.find()` cần chuỗi đã làm sạch và trả chỉ số dấu chấm; phép so sánh cuối dùng `dot_pos` để xác định có tìm thấy dấu chấm hay không.",
            },
            {
                  id: "ro-0-3-4d",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "concept",
                  prerequisites: ["u-0-3-4", "u-0-3-4d"],
                  assesses: ["u-0-3-4d"],
                  prompt: "Sắp xếp 4 dòng sau để tạo từ điển cấu hình, cập nhật thêm khóa, rút khóa tạm an toàn và tính tổng giá trị các khóa còn lại:",
                  correctLines: [
                        "cfg = dict(lr=1, epochs=5, tmp=99)",
                        'cfg.update({"epochs": 10})',
                        'old_tmp = cfg.pop("tmp", 0)',
                        "total_nums = sum(cfg.values())",
                  ],
                  hint:
                        "Khởi tạo `cfg` trước, cập nhật bằng `.update()`, rút `" +
                        '"tmp"' +
                        "` bằng `.pop()`, rồi mới cộng `.values()`.",
                  explanation:
                        '`cfg` khởi tạo → `.update({"epochs": 10})` đổi `epochs` thành `10` → `.pop("tmp", 0)` xóa `"tmp"` → `sum(cfg.values())` cộng các giá trị còn lại (`1 + 10 = 11`).',
            },
      ],
      codePractices: [
            {
                  id: "cp-0-1-clean",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  prerequisites: ["u-0-1-3c", "u-0-1-4c", "u-0-1-4g"],
                  assesses: ["u-0-1-4c", "u-0-1-4g"],
                  prompt: "Cho sẵn chuỗi `raw`: hãy làm sạch khoảng trắng hai đầu lưu vào biến `clean`, và kiểm tra `clean` có phải toàn chữ số ASCII chuẩn không lưu vào `is_valid` (`bool`).",
                  starterCode:
                        '# Cho sẵn biến raw\nclean = ""\nis_valid = False\n',
                  solutionCode:
                        "clean = raw.strip()\nis_valid = clean.isdigit() and clean.isascii()\n",
                  testCases: [
                        {
                              label: "Chuỗi số có khoảng trắng",
                              setupCode: 'raw = "  25  "',
                              callCode: "(clean, is_valid)",
                              expected: ["25", true],
                        },
                        {
                              label: "Chuỗi âm không phải chữ số",
                              setupCode: 'raw = " -5 "',
                              callCode: "(clean, is_valid)",
                              expected: ["-5", false],
                        },
                        {
                              label: "Ký tự số ngoài ASCII (²)",
                              setupCode: 'raw = "²"',
                              callCode: "(clean, is_valid)",
                              expected: ["²", false],
                        },
                  ],
                  hint: "Dùng `clean = raw.strip()`, rồi `is_valid = clean.isdigit() and clean.isascii()`.",
                  explanation:
                        "`.strip()` trả chuỗi mới không làm đổi `raw`; kiểm tra cả `.isdigit()` lẫn `.isascii()` giúp loại `" +
                        '"-5"' +
                        "` và ký tự Unicode như `" +
                        '"²"' +
                        "`.",
            },
            {
                  id: "cp-0-2-count",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  prerequisites: ["u-0-2-1", "u-0-2-2"],
                  assesses: ["u-0-2-1", "u-0-2-2"],
                  prompt: "Cho sẵn danh sách `scores` và ngưỡng `passing`: hãy dùng vòng `for` và `if` để đếm số điểm đạt từ `passing` trở lên lưu vào biến `count`.",
                  starterCode:
                        "count = 0\n# Duyệt từng điểm trong scores và tăng count nếu x >= passing\n",
                  solutionCode:
                        "count = 0\nfor x in scores:\n    if x >= passing:\n        count += 1\n",
                  testCases: [
                        {
                              label: "Ngưỡng 50",
                              setupCode:
                                    "scores = [40, 50, 75, 49, 90]; passing = 50",
                              callCode: "count",
                              expected: 3,
                        },
                        {
                              label: "Ngưỡng 80",
                              setupCode: "scores = [60, 80, 85]; passing = 80",
                              callCode: "count",
                              expected: 2,
                        },
                        {
                              label: "Danh sách rỗng",
                              setupCode: "scores = []; passing = 50",
                              callCode: "count",
                              expected: 0,
                        },
                  ],
                  hint: "Dùng `for x in scores:` kết hợp `if x >= passing: count += 1`.",
                  explanation:
                        "Vòng lặp `for` đi qua từng phần tử, câu lệnh `if x >= passing:` cộng thêm `1` vào biến đếm `count`.",
            },
            {
                  id: "cp-0-3-words",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  prerequisites: ["u-0-1-4e", "u-0-3-1", "u-0-3-1d"],
                  assesses: ["u-0-3-1d"],
                  prompt: 'Cho sẵn chuỗi `text`: hãy chuẩn hóa thành slug chữ thường nối bằng `"-"` và gán vào biến `slug` (dùng `.lower()`, `.split()` và `"-".join(...)`).',
                  starterCode:
                        'slug = ""\n# Chuyển chữ thường, tách từ và ghép bằng "-"\n',
                  solutionCode:
                        'words = text.lower().split()\nslug = "-".join(words)\n',
                  testCases: [
                        {
                              label: "Nhiều dấu cách thừa",
                              setupCode: 'text = "  Data   Mining  "',
                              callCode: "slug",
                              expected: "data-mining",
                        },
                        {
                              label: "Một từ duy nhất",
                              setupCode: 'text = "Python"',
                              callCode: "slug",
                              expected: "python",
                        },
                        {
                              label: "Chuỗi toàn khoảng trắng",
                              setupCode: 'text = "   "',
                              callCode: "slug",
                              expected: "",
                        },
                  ],
                  hint: 'Gọi `.split()` không đối số tự cắt bỏ mọi khoảng trắng thừa ở hai đầu và giữa các từ; sau đó dùng `"-".join(...)`.',
                  explanation:
                        '`text.lower().split()` tách sạch mọi khoảng trắng liên tiếp thành list các từ chữ thường, còn `"-".join(words)` nối lại bằng gạch ngang.',
            },
            {
                  id: "cp-0-3b-freq",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  prerequisites: ["u-0-2-2", "u-0-3-4", "u-0-3-4b"],
                  assesses: ["u-0-3-4", "u-0-3-4b"],
                  prompt: "Cho sẵn danh sách chuỗi `tags`: hãy tạo từ điển `counts` để đếm số lần mỗi nhãn xuất hiện.",
                  starterCode:
                        "counts = {}\n# Đếm tần suất từng nhãn trong tags vào counts\n",
                  solutionCode:
                        "counts = {}\nfor t in tags:\n    counts[t] = counts.get(t, 0) + 1\n",
                  testCases: [
                        {
                              label: "Nhiều nhãn lặp lại",
                              setupCode:
                                    'tags = ["py", "ml", "py", "dl", "py"]',
                              callCode: "counts",
                              expected: { py: 3, ml: 1, dl: 1 },
                        },
                        {
                              label: "Danh sách rỗng",
                              setupCode: "tags = []",
                              callCode: "counts",
                              expected: {},
                        },
                        {
                              label: "Mỗi nhãn 1 lần",
                              setupCode: 'tags = ["a", "b"]',
                              callCode: "counts",
                              expected: { a: 1, b: 1 },
                        },
                  ],
                  hint: "Xử lý từng nhãn một; lần đầu cần bắt đầu từ số đếm ban đầu, các lần sau tăng số đếm hiện có thêm một.",
                  explanation:
                        "`counts.get(t, 0)` trả về `0` nếu `t` chưa có trong từ điển, sau đó cộng `1` và lưu lại vào `counts[t]`.",
            },
            {
                  id: "cp-0-4-clamp",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  prerequisites: ["u-0-2-1", "u-0-4-1", "u-0-4-1a", "u-0-4-1c"],
                  assesses: ["u-0-4-1", "u-0-4-1a", "u-0-4-1c"],
                  prompt: "Giả sử `low <= high`. Viết hàm `clamp(val, low=0, high=100)` để trả `low` nếu `val` thấp hơn biên dưới, trả `high` nếu cao hơn biên trên, còn lại trả `val`.",
                  starterCode:
                        "def clamp(val, low=0, high=100):\n    # Viết điều kiện kẹp giá trị và return\n    pass\n",
                  solutionCode:
                        "def clamp(val, low=0, high=100):\n    if val < low:\n        return low\n    if val > high:\n        return high\n    return val\n",
                  testCases: [
                        {
                              label: "Nhỏ hơn ngưỡng dưới mặc định",
                              callCode: "clamp(-5)",
                              expected: 0,
                        },
                        {
                              label: "Lớn hơn ngưỡng trên mặc định",
                              callCode: "clamp(150)",
                              expected: 100,
                        },
                        {
                              label: "Nằm trong khoảng",
                              callCode: "clamp(42)",
                              expected: 42,
                        },
                        {
                              label: "Đúng bằng biên dưới",
                              callCode: "clamp(10, low=10, high=20)",
                              expected: 10,
                        },
                        {
                              label: "Đúng bằng biên trên",
                              callCode: "clamp(20, low=10, high=20)",
                              expected: 20,
                        },
                        {
                              label: "Keyword arguments tùy chỉnh",
                              callCode: "clamp(15, low=10, high=20)",
                              expected: 15,
                        },
                  ],
                  hint: "So sánh giá trị với từng biên theo thứ tự; nếu không vượt khỏi đoạn thì giữ nguyên giá trị.",
                  explanation:
                        "Với điều kiện `low <= high`, hai phép so sánh xử lý các giá trị ngoài đoạn và trả nguyên giá trị ở trong đoạn, kể cả khi bằng một biên. Tham số mặc định cho phép gọi ngắn `clamp(-5)`; có thể truyền keyword để đổi khoảng.",
            },
            {
                  id: "cp-0-4b-safediv",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  prerequisites: ["u-0-1-2g", "u-0-4-1", "u-0-4-4", "u-0-4-4c"],
                  assesses: ["u-0-4-4c"],
                  prompt: 'Viết hàm `safe_ratio(a, b)`: nếu `b == 0` hãy chủ động ném `raise ValueError("b cannot be zero")`, ngược lại trả về `round(a / b, 2)`.',
                  starterCode:
                        "def safe_ratio(a, b):\n    # Kiểm tra b == 0 và ném ValueError, ngược lại trả round(a / b, 2)\n    pass\n",
                  solutionCode:
                        'def safe_ratio(a, b):\n    if b == 0:\n        raise ValueError("b cannot be zero")\n    return round(a / b, 2)\n',
                  testCases: [
                        {
                              label: "Phép chia hợp lệ",
                              callCode: "safe_ratio(10, 4)",
                              expected: 2.5,
                        },
                        {
                              label: "Làm tròn 2 chữ số",
                              callCode: "safe_ratio(1, 3)",
                              expected: 0.33,
                        },
                        {
                              label: "Mẫu số bằng 0 phải ném ValueError",
                              callCode: "safe_ratio(5, 0)",
                              expected: null,
                              expectedError: "ValueError",
                        },
                  ],
                  hint: "Đặt `if b == 0: raise ValueError(...)` ở đầu hàm để chặn đầu vào không hợp lệ trước khi chia.",
                  explanation:
                        "Chủ động kiểm tra điều kiện và `raise ValueError(...)` giúp thông báo lỗi rõ ràng ngay khi nhận tham số sai miền giá trị.",
            },
      ],
};
