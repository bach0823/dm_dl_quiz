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
                  title: "Biến, Kiểu cơ bản & Hàm dựng sẵn Vô hướng",
                  subtitle: "Chú thích #, print(), biến =, đặt tên & hằng số, 5 kiểu gốc, ép kiểu, bool/inf, input(), type/isinstance, len, toán học dựng sẵn & math.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.1b",
                  title: "Toán tử, Định danh, Logic & Xử lý Chuỗi",
                  subtitle: "Toán tử // % **, == vs is, and/or/not, cắt lát chuỗi s[a:b], .strip/.isdigit & f-string.",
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
                  title: "Cấu trúc Dữ liệu Tuần tự: List, Chuỗi & Tuple",
                  subtitle: "list, .append/.extend, .sort/sorted, sum/any/all, .split/.join, enumerate/zip & tuple unpacking.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.3b",
                  title: "Dictionary, Set, Hashable & Mô hình Bộ nhớ",
                  subtitle: "dict, .get vs .setdefault, hashable, set, mutable vs immutable & copy/deepcopy.",
                  difficulty: "basic",
            },
            {
                  groupCode: "0.4",
                  title: "Hàm, Tham số & Phạm vi Biến (Local/Global)",
                  subtitle: "def, positional/keyword, bẫy default mutable, Local/Global, UnboundLocalError & Đệ quy.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "0.4b",
                  title: "Assert, Đọc Traceback & Xử lý Ngoại lệ",
                  subtitle: "assert, đọc Python Traceback, try/except, raise & nhánh else/finally.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "0.4c",
                  title: "Đường dẫn, File I/O, Context Manager, CSV & JSON",
                  subtitle: "Path/folder, pathlib, open(r/w/a), with open, os.path, os.environ, csv & json.",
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
                  term: "Chú thích (#) & Lệnh in print()",
                  signature: "# chú thích | print(a, b)",
                  meaning:
                        "• Chú thích `#`: mọi chữ đứng sau dấu `#` trên cùng một dòng bị Python bỏ qua khi chạy.\n• Lệnh `print(...)`: in chữ (viết trong ngoặc kép `\"...\"`) hoặc số ra màn hình.\n• Truyền nhiều giá trị cách nhau bằng dấu phẩy trong `print(\"An\", 10)` để in trên cùng một dòng, cách nhau bởi dấu cách.",
                  why: "Giúp ghi chú giải thích cho người đọc và kiểm tra kết quả ngay trên màn hình.",
                  dataMechanism:
                        "1. Dòng `# Dong nay khong chay` bắt đầu bằng `#` nên Python bỏ qua.\n2. `print(\"An\", 10)` in chữ `An`, dấu cách rồi số `10` (phần `# ghi chu cuoi dong` phía sau bị bỏ qua).\n3. `print(\"#1\")` in ra `#1`.",
                  exampleFromNotebook:
                        '# Dong nay khong chay\nprint("An", 10)  # ghi chu cuoi dong\n# print("Bo qua dong nay")\nprint("#1")',
                  exampleOutput: "An 10\n#1",
                  beginnerGotcha:
                        "Đặt dấu `#` bên trong ngoặc kép như `print(\"#1\")` thì `#` là ký tự chữ bình thường, không phải chú thích.",
                  advancedNote:
                        "• Chạy file `.py`: lưu code vào `main.py` rồi chạy `python main.py` trong terminal (thực thi từ trên xuống dưới).\n• Jupyter / Google Colab: chia code thành từng Cell để chạy thử từng đoạn và xem kết quả bên dưới.\n• Cài thư viện ngoài (`pip`): chạy `pip install ten_goi` trong terminal (hoặc `!pip install ...` trong ô Colab).",
                  realWorldLink:
                        "Mọi file `.py` và mọi ô cell trong notebook đều dùng `#` để chú thích các bước xử lý dữ liệu.",
            },
            {
                  id: "u-0-1-1",
                  unitCode: "0.1.1",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biến là nhãn tên & Phép gán (=)",
                  signature: "steps = 10 | steps = 20",
                  meaning:
                        "• Biến là cái tên gắn vào một giá trị để dùng lại ở các dòng sau.\n• Viết `steps = 10` nghĩa là gắn tên `steps` trỏ tới giá trị `10` (dấu `=` là lệnh gắn tên, không phải so sánh bằng).\n• Khi gắn lại `steps = 20`, tên `steps` bỏ giá trị cũ và chuyển sang trỏ tới `20`.",
                  why: "Lưu giữ dữ liệu theo tên gọi để đọc lại và cập nhật giá trị qua từng bước tính toán.",
                  dataMechanism:
                        "1. `steps = 10` gắn nhãn tên `steps` tới giá trị `10`, nên `print(steps)` đầu tiên in `10`.\n2. `steps = 20` chuyển nhãn `steps` sang giá trị `20`, nên `print(steps)` thứ hai in `20`.",
                  exampleFromNotebook:
                        "steps = 10\nprint(steps)\nsteps = 20\nprint(steps)",
                  exampleOutput: "10\n20",
                  beginnerGotcha:
                        "Tên biến luôn nằm bên trái dấu `=`. Viết ngược `10 = steps` sẽ báo lỗi cú pháp (`SyntaxError`); gọi tên chưa từng gắn giá trị như `print(age)` sẽ báo lỗi chưa có tên (`NameError`).",
                  realWorldLink:
                        "Nền tảng cho cách đặt tên và truyền tham chiếu dữ liệu trong toàn bộ giáo trình (`us` C4).",
            },
            {
                  id: "u-0-1-1e",
                  unitCode: "0.1.1b",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Quy tắc đặt tên biến & Hằng số",
                  signature: "step_2 = 10 | _ok = 20 | SAMPLE_RATE = 22050",
                  meaning:
                        "• Tên biến chỉ dùng chữ cái, chữ số và `_`, không bắt đầu bằng số và phân biệt chữ hoa/thường (`age` khác `Age`).\n• Không được dùng từ khóa có sẵn của Python (`if`, `for`, `class`, `None`, `True`) làm tên biến.\n• Hằng số là giá trị cố định không đổi khi chạy; theo quy ước viết hoa toàn bộ (`SAMPLE_RATE = 22050`).",
                  why: "Giúp đặt tên biến hợp lệ không bị lỗi cú pháp và phân biệt ngay giá trị cấu hình cố định.",
                  dataMechanism:
                        "1. `step_2 = 10` và `_ok = 20` đều dùng chữ cái, chữ số hoặc `_` (không đứng đầu bằng số) nên hợp lệ.\n2. `SAMPLE_RATE = 22050` viết hoa toàn bộ theo quy ước hằng số.\n3. Hai ví dụ sai `2step = 10` và `class = 10` được đặt sau `#` để minh họa lý do lỗi.",
                  exampleFromNotebook:
                        "step_2 = 10\n_ok = 20\nSAMPLE_RATE = 22050\n# 2step = 10  -> loi bat dau bang so\n# class = 10  -> loi trung tu khoa Python\nprint(step_2, _ok, SAMPLE_RATE)",
                  exampleOutput: "10 20 22050",
                  beginnerGotcha:
                        "Đặt tên bắt đầu bằng số (`2step = 10`), chứa dấu cách (`my age = 10`) hoặc trùng từ khóa (`class = 10`) đều báo lỗi `SyntaxError`.",
                  realWorldLink:
                        "Áp dụng khi đặt hằng số cấu hình viết hoa toàn bộ (`us` C4) và đặt tên biến sạch trong mọi dự án.",
            },
            {
                  id: "u-0-1-1d",
                  unitCode: "0.1.1c",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "5 kiểu dữ liệu cơ bản (int, float, str, bool, None)",
                  signature:
                        'age = 25 | rate = 0.5 | label = "cat" | ok = True | cache = None',
                  meaning:
                        "• `int` là số nguyên (`25`, `-3`, `0`); `float` là số thực có dấu chấm thập phân (`0.5`, `3.14`).\n• `str` là chữ đặt trong ngoặc kép `\"...\"` hoặc ngoặc đơn `'...'` (`\"cat\"`, `\"25\"`).\n• `bool` chỉ có `True` hoặc `False` (viết hoa chữ đầu); `None` biểu thị chưa có dữ liệu (kiểu `NoneType`).",
                  why: "Phân biệt chính xác số, chữ, đúng/sai và giá trị trống để tránh cộng nhầm hoặc viết sai trạng thái.",
                  dataMechanism:
                        '1. `age = 25` (`int`), `rate = 0.5` (`float`), `label = "cat"` (`str`).\n2. `is_ready = True` (`bool`), `cache = None` (`NoneType`).\n3. `print(...)` in lần lượt giá trị của cả 5 biến.',
                  exampleFromNotebook:
                        'age = 25\nrate = 0.5\nlabel = "cat"\nis_ready = True\ncache = None\nprint(age, rate, label, is_ready, cache)',
                  exampleOutput: "25 0.5 cat True None",
                  beginnerGotcha:
                        'Chữ `"25"` (có ngoặc kép, kiểu `str`) khác số `25` (`int`): viết `"25" + 1` sẽ báo `TypeError`. Viết thường `true` hoặc `none` sẽ báo `NameError`.',
                  realWorldLink:
                        "Mở khóa phân biệt kiểu dữ liệu bảng (`income` C8) và khởi tạo biến chưa có dữ liệu `None` (`us` C16).",
            },
            {
                  id: "u-0-1-1b",
                  unitCode: "0.1.1d",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Ép kiểu cơ bản (int(), float(), str())",
                  signature: 'int("25") | int(3.9) | float("3.14") | str(25)',
                  meaning:
                        '• `int(x)` đổi chuỗi chữ số như `"25"` thành số nguyên `25`; nếu `x` là số thực (`int(3.9)`), Python cắt bỏ phần lẻ thành `3`.\n• `float(x)` đổi chuỗi hoặc số nguyên sang số thực (`float("3.14")` thành `3.14`).\n• `str(x)` đổi số hoặc giá trị khác thành chuỗi chữ (`str(25)` thành `"25"`).',
                  why: "Chuyển chữ số đọc từ bên ngoài thành số để tính toán, hoặc đổi số thành chữ khi cần ghép văn bản.",
                  dataMechanism:
                        '1. `age = int("25")` đổi chuỗi `"25"` thành số `25`, nên `age + 5` tính được `30`.\n2. `int(3.9)` cắt bỏ phần `.9` thành `3` (không làm tròn lên `4`).\n3. `float("3.14")` thành `3.14`; `str(25)` thành chuỗi `"25"`.',
                  exampleFromNotebook:
                        'age = int("25")\ncut = int(3.9)\nrate = float("3.14")\nlabel = str(25)\nprint(age + 5, cut, rate, label)',
                  exampleOutput: "30 3 3.14 25",
                  beginnerGotcha:
                        'Gọi `int("3.5")` sẽ báo lỗi `ValueError` vì chuỗi có dấu chấm thập phân; cần viết `int(float("3.5"))`.',
                  realWorldLink:
                        'Mở khóa đổi chuỗi CSV `"1"` thành `int("1")` (`income` C8).',
            },
            {
                  id: "u-0-1-1f",
                  unitCode: "0.1.1e",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Ép kiểu đúng/sai với bool()",
                  signature: 'bool("0") | bool("") | bool(0) | bool(None)',
                  meaning:
                        '• `bool(x)` đổi một giá trị bất kỳ sang `True` hoặc `False`.\n• Giá trị `0`, `0.0`, chuỗi rỗng `""` và `None` cho `False`.\n• Các giá trị khác `0` và chuỗi không rỗng (kể cả `"0"`, `"False"`) đều cho `True`.',
                  why: "Biết quy tắc kiểm tra đúng/sai của giá trị rỗng khi viết điều kiện sau này.",
                  dataMechanism:
                        '1. `bool("0")` cho `True` vì `"0"` là chuỗi có 1 ký tự (không rỗng).\n2. `bool("")` cho `False` vì là chuỗi rỗng.\n3. `bool(0)` cho `False` vì là số `0`.',
                  exampleFromNotebook:
                        'print(bool("0"), bool(""), bool(0))',
                  exampleOutput: "True False False",
                  beginnerGotcha:
                        'Chuỗi `"0"` và `"False"` đều không rỗng nên `bool("0")` và `bool("False")` trả về `True`, không phải `False`.',
                  realWorldLink:
                        "Nền tảng cho kiểm tra rỗng trong điều kiện `if` và toán tử logic ở bài sau.",
            },
            {
                  id: "u-0-1-1c",
                  unitCode: "0.1.1f",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Nhận dữ liệu từ bàn phím với input()",
                  signature: 'raw = input("Nhap tuoi: ") | age = int(raw)',
                  meaning:
                        "• `input(loi_nhac)` in dòng nhắc ra màn hình rồi dừng chờ người dùng gõ và nhấn `Enter`.\n• `input(...)` luôn trả về kiểu chuỗi (`str`), kể cả khi người dùng gõ số `20`.\n• Muốn cộng trừ với số, cần ép kiểu bằng `int(...)` hoặc `float(...)`.",
                  why: "Cho phép chương trình nhận dữ liệu trực tiếp từ người dùng thay vì gán cố định.",
                  dataMechanism:
                        'Ví dụ khi chạy, người dùng gõ số `20` (đây là dữ liệu người dùng nhập, không phải do code tự in) rồi nhấn `Enter`:\n1. `raw = input("Tuoi: ")` hiện chữ `Tuoi: ` và nhận chuỗi `"20"` từ số `20` vừa gõ.\n2. `age = int(raw)` đổi `"20"` thành số `20`.\n3. `print("Nam sau:", age + 1)` in dòng thứ hai `Nam sau: 21`.',
                  exampleFromNotebook:
                        '# Vi du luc chay, nguoi dung go so 20 roi nhan Enter\nraw = input("Tuoi: ")\nage = int(raw)\nprint("Nam sau:", age + 1)',
                  exampleOutput: "Tuoi: 20\nNam sau: 21",
                  beginnerGotcha:
                        'Viết thẳng `age = input("Tuoi: ") + 1` sẽ báo `TypeError` vì `input()` trả về `str`, không thể cộng với số `1`.',
                  realWorldLink:
                        "Hàm nhập chuẩn để tự viết và thử nghiệm các kịch bản đầu vào khác nhau trong mọi dự án Python.",
            },
            {
                  id: "u-0-1-2",
                  unitCode: "0.1.2",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Kiểm tra kiểu dữ liệu (type & isinstance)",
                  signature: 'type(x) | isinstance(42, int) | isinstance(text, int)',
                  meaning:
                        "• `type(x)` trả về kiểu dữ liệu chính xác của giá trị `x` (ví dụ `<class 'str'>`).\n• `isinstance(x, Kieu)` kiểm tra `x` có thuộc `Kieu` không và trả về `True` hoặc `False`.\n• Kiểm tra kiểu trước khi tính toán giúp tránh cộng nhầm chữ với số.",
                  why: "Kiểm tra kiểu dữ liệu đầu vào trước khi tính toán để tránh lỗi sai kiểu.",
                  dataMechanism:
                        '1. `text = "Male"` là chuỗi nên `type(text)` trả về `<class \'str\'>`.\n2. `isinstance(42, int)` cho `True`; `isinstance(text, int)` cho `False`.',
                  exampleFromNotebook:
                        'text = "Male"\nprint(type(text))\nprint(isinstance(42, int), isinstance(text, int))',
                  exampleOutput: "<class 'str'>\nTrue False",
                  beginnerGotcha:
                        'Không đặt tên kiểu trong ngoặc kép: viết `isinstance(42, "int")` sẽ báo lỗi `TypeError`; tên kiểu phải viết trần như `int`, `float`, `str`.',
                  advancedNote:
                        "`isinstance(True, int)` trả về `True` vì trong Python kiểu `bool` được xây dựng dựa trên `int` (`True` ứng với `1`, `False` ứng với `0`).",
                  realWorldLink:
                        "Mở khóa `isinstance(...)` kiểm tra kiểu đầu vào (`us` C16).",
            },
            {
                  id: "u-0-1-2d",
                  unitCode: "0.1.2b",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Đếm độ dài chuỗi với len()",
                  signature: 'len("Data Lab") | len("")',
                  meaning:
                        "• `len(s)` đếm số ký tự có trong chuỗi `s`.\n• Mọi ký tự đều được tính kể cả dấu cách (`len(\"a b\")` là `3`), còn chuỗi rỗng `\"\"` có độ dài `0`.",
                  why: "Kiểm tra nhanh độ dài chuỗi hoặc phát hiện chuỗi rỗng trước khi xử lý.",
                  dataMechanism:
                        '1. Chuỗi `"Data Lab"` gồm 7 chữ cái và 1 dấu cách nên `len(text)` trả về `8`.\n2. Chuỗi rỗng `""` không có ký tự nào nên `len(empty)` trả về `0`.',
                  exampleFromNotebook:
                        'text = "Data Lab"\nempty = ""\nprint(len(text), len(empty))',
                  exampleOutput: "8 0",
                  beginnerGotcha:
                        "Gọi `len(123)` hoặc `len(True)` sẽ báo `TypeError` vì con số hay `True`/`False` không có độ dài để đếm.",
                  realWorldLink:
                        "Mở khóa `len(...)` kiểm tra độ dài dòng dữ liệu (`income` C8).",
            },
            {
                  id: "u-0-1-2b",
                  unitCode: "0.1.2c",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Hàm toán học dựng sẵn (abs, round, min, max)",
                  signature: "abs(-7) | round(3.14159, 2) | min(a, b) | max(a, b)",
                  meaning:
                        "• `abs(x)` trả về giá trị không âm (bỏ dấu trừ nếu `x < 0`).\n• `round(x, ndigits)` làm tròn `x` theo `ndigits` chữ số lẻ; nếu bỏ `ndigits` sẽ làm tròn về số nguyên gần nhất, riêng đuôi `.5` đưa về số chẵn gần nhất.\n• `min(a, b, ...)` và `max(a, b, ...)` trả về số nhỏ nhất và lớn nhất trong các giá trị truyền vào.",
                  why: "Tính độ lệch không âm, làm tròn số khi hiển thị và tìm nhanh giá trị nhỏ nhất/lớn nhất.",
                  dataMechanism:
                        "1. `abs(-7)` bỏ dấu trừ thành `7`; `round(3.14159, 2)` giữ 2 chữ số lẻ thành `3.14`.\n2. `round(2.5)` đưa về số chẵn gần nhất là `2`; `round(3.5)` đưa về số chẵn gần nhất là `4`.\n3. `min(4, 9)` chọn `4`, `max(4, 9)` chọn `9`.",
                  exampleFromNotebook:
                        "print(abs(-7), round(3.14159, 2))\nprint(round(2.5), round(3.5))\nprint(min(4, 9), max(4, 9))",
                  exampleOutput: "7 3.14\n2 4\n4 9",
                  beginnerGotcha:
                        'Nhiều người nhầm `round(2.5)` lên `3`, nhưng Python đưa `.5` về số chẵn gần nhất nên `round(2.5)` là `2` và `round(3.5)` là `4`. Gọi `min(1, "a")` sẽ báo `TypeError` vì không so sánh lẫn số và chữ.',
                  advancedNote:
                        "Khi truyền `ndigits`, `round(7, 2)` vẫn giữ kiểu `int` là `7`, còn `round(7.0, 2)` giữ kiểu `float` là `7.0`.",
                  realWorldLink:
                        "Mở khóa `round(..., 2)` / `round(..., 4)` làm tròn bảng kết quả (`income` C10, C37) và `min(...)`/`max(...)` chuẩn hóa biên.",
            },
            {
                  id: "u-0-1-2e",
                  unitCode: "0.1.2d",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Nạp mô-đun có sẵn (import math) & sqrt, floor, ceil",
                  signature: "import math | math.sqrt(16) | math.floor(3.9) | math.ceil(3.1)",
                  meaning:
                        "• Nhiều hàm toán học nằm trong gói có sẵn gọi là mô-đun (`math`).\n• Viết `import math` để nạp gói, sau đó gọi hàm bằng dấu chấm như `math.sqrt(16)`.\n• `math.sqrt(x)` lấy căn bậc hai (trả `float`), `math.floor(x)` làm tròn xuống, `math.ceil(x)` làm tròn lên.",
                  why: "Sử dụng các công cụ toán học trong thư viện chuẩn Python mà không cần tự viết lại công thức.",
                  dataMechanism:
                        "1. `import math` nạp mô-đun `math` để dùng các hàm bên trong.\n2. `math.sqrt(16)` tính căn bậc hai thành `4.0`.\n3. `math.floor(3.9)` làm tròn xuống thành `3`; `math.ceil(3.1)` làm tròn lên thành `4`.",
                  exampleFromNotebook:
                        "import math\nprint(math.sqrt(16), math.floor(3.9), math.ceil(3.1))",
                  exampleOutput: "4.0 3 4",
                  beginnerGotcha:
                        "Quên dòng `import math` hoặc viết thiếu `math.` (viết `sqrt(16)` thay vì `math.sqrt(16)`) đều báo lỗi `NameError`.",
                  realWorldLink:
                        "Nền tảng sử dụng `import` ở toàn bộ giáo trình và các thư viện tính toán ở chặng sau.",
            },
            {
                  id: "u-0-1-2c",
                  unitCode: "0.1.2e",
                  stageOrder: 0,
                  lessonGroup: "0.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Sai số số thực & math.isclose()",
                  signature: "import math | math.isclose(0.1 + 0.2, 0.3)",
                  meaning:
                        "• Máy tính lưu số thực (`float`) theo hệ nhị phân nên nhiều phép tính chỉ ra kết quả xấp xỉ (`0.1 + 0.2` thành `0.30000000000000004`).\n• Vì thế so sánh `0.1 + 0.2 == 0.3` cho kết quả `False`.\n• Dùng `math.isclose(a, b)` (từ `import math`) để kiểm tra hai số thực có gần bằng nhau trong sai số rất nhỏ hay không.",
                  why: "Tránh điều kiện so sánh số thực bị trả về `False` ngoài ý muốn do sai số biểu diễn nhị phân.",
                  dataMechanism:
                        "1. `raw_sum = 0.1 + 0.2` mang giá trị `0.30000000000000004`.\n2. Vì khác `0.3` ở phần lẻ rất nhỏ nên `raw_sum == 0.3` ra `False`.\n3. `math.isclose(raw_sum, 0.3)` kiểm tra gần bằng nên trả `True`.",
                  exampleFromNotebook:
                        "import math\nraw_sum = 0.1 + 0.2\nprint(raw_sum)\nprint(raw_sum == 0.3, math.isclose(raw_sum, 0.3))",
                  exampleOutput: "0.30000000000000004\nFalse True",
                  beginnerGotcha:
                        "Không dùng `==` để kiểm tra bằng nhau giữa hai kết quả tính `float`; hãy dùng `math.isclose(a, b)`.",
                  realWorldLink:
                        "Lý do dùng `math.isclose` trong Python và `np.allclose` khi kiểm tra số thực ở NumPy.",
            },
            {
                  id: "u-0-1-3",
                  unitCode: "0.1.3",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Toán tử số học (//, %, **)",
                  signature: "raw_code // 100 | raw_code % 100 | 1024 ** 2",
                  meaning:
                        "• Phép chia `/` luôn trả về `float` (ngay cả `6 / 2` thành `3.0`).\n• `//` chia lấy phần nguyên (làm tròn xuống tới số nguyên gần nhất, vd `2105 // 100` được `21`); `%` lấy phần dư (`2105 % 100` được `5`).\n• `**` là lũy thừa (`a ** b` là `a` mũ `b`, vd `1024 ** 2 = 1048576`).",
                  why: "Dùng `//` để gom nhóm mã số, `%` lấy phần dư và `**` để tính bình phương hoặc dung lượng bộ nhớ.",
                  dataMechanism:
                        "1. `raw_code = 2105`: `2105 // 100` lấy thương nguyên là `21`; `2105 % 100` lấy phần dư là `5`.\n2. `1024 ** 2` tính `1024 * 1024` bằng `1048576`.",
                  exampleFromNotebook:
                        "raw_code = 2105\ngroup_id = raw_code // 100\nrem = raw_code % 100\nmem_kb = 1024 ** 2\nprint(group_id, rem, mem_kb)",
                  exampleOutput: "21 5 1048576",
                  beginnerGotcha:
                        "Với số âm, `-7 // 2` tính `-3.5` rồi làm tròn xuống thành `-4` (không phải `-3`). Còn `6 / 2` luôn ra `3.0` (`float`), khác `6 // 2` ra `3` (`int`).",
                  realWorldLink:
                        "Mở khóa `raw_code // 100` gom nhóm ngành (`income` C19) và `1024**2` VRAM (`us` C4).",
            },
            {
                  id: "u-0-1-3e",
                  unitCode: "0.1.3b",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Phép so sánh giá trị (==, !=, <, <=, >, >=)",
                  signature: "a == b | a != b | a < b | a >= b",
                  meaning:
                        "• Các phép so sánh trả về `True` hoặc `False`: `==` (bằng), `!=` (khác), `<` (nhỏ hơn), `<=` (nhỏ hơn hoặc bằng), `>` (lớn hơn), `>=` (lớn hơn hoặc bằng).\n• Dùng `=` đơn để gán giá trị, còn `==` đôi để kiểm tra hai giá trị có bằng nhau không.\n• Kết quả `True`/`False` của phép so sánh là nền tảng cho điều kiện `if` sau này.",
                  why: "Kiểm tra điều kiện lớn hơn, nhỏ hơn, bằng hay khác trước khi rẽ nhánh hoặc cập nhật giá trị tốt nhất.",
                  dataMechanism:
                        "1. `25.5 % 1` ra phần dư `0.5`, so sánh `0.5 != 0` trả về `True`.\n2. `5 == 5.0` trả về `True` vì cùng giá trị 5; `0.25 < 1.0` trả về `True`; `10 >= 20` trả về `False`.",
                  exampleFromNotebook:
                        "has_fraction = (25.5 % 1) != 0\nprint(has_fraction, 5 == 5.0, 0.25 < 1.0, 10 >= 20)",
                  exampleOutput: "True True True False",
                  beginnerGotcha:
                        "Viết nhầm `=` đơn trong phép kiểm tra như `5 = 5.0` gây `SyntaxError`. Không so sánh số với chuỗi như `5 < \"10\"` (báo `TypeError`).",
                  realWorldLink:
                        "Mở khóa `values % 1 != 0` (`income` C9) và kiểm tra điều kiện ngưỡng dữ liệu.",
            },
            {
                  id: "u-0-1-3b",
                  unitCode: "0.1.3c",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "So sánh giá trị vs Định danh (== vs is)",
                  signature: "a == b vs a is b | x is None | x is not None",
                  meaning:
                        "• `==` so sánh giá trị bên trong hai biến (`1000 == 1000.0` là `True`).\n• `is` (và phủ định `is not`) kiểm tra hai tên biến có đang trỏ tới **cùng một đối tượng duy nhất** trong RAM không.\n• Trong toàn chương trình chỉ có một đối tượng `None`, nên luôn viết `x is None` hoặc `x is not None`.",
                  why: "Kiểm tra `None` an toàn bằng `is` và phân biệt giống giá trị (`==`) với cùng đối tượng bộ nhớ (`is`).",
                  dataMechanism:
                        "1. `x = None` → `x is None` trả `True`.\n2. `a = 1000` (`int`) và `b = 1000.0` (`float`) cùng giá trị nên `a == b` là `True`, nhưng là 2 đối tượng khác nhau nên `a is b` là `False`; `a is not None` là `True`.",
                  exampleFromNotebook:
                        "x = None\na = 1000\nb = 1000.0\nprint(x is None, a is not None, a == b, a is b)",
                  exampleOutput: "True True True False",
                  beginnerGotcha:
                        "Chỉ dùng `is` / `is not` cho `None`; dùng `==` để so sánh số hoặc chuỗi.",
                  realWorldLink:
                        "Mở khóa mẫu kiểm tra `aug is not None` (`us` C16) và `if x is None:` trong các hàm xử lý dữ liệu.",
            },
            {
                  id: "u-0-1-3d",
                  unitCode: "0.1.3d",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "python_core",
                  term: 'Mốc dương vô cực float("inf") trong so sánh',
                  signature: 'best_loss = float("inf") | current_loss < best_loss',
                  meaning:
                        '• `float("inf")` tạo giá trị dương vô cực (`inf`), lớn hơn mọi số thực thông thường.\n• Khi tìm giá trị nhỏ nhất (như `loss` thấp nhất), ta đặt mốc ban đầu là `float("inf")` để phép so sánh `current_loss < best_loss` ở lần đầu luôn cho `True`.',
                  why: "Tránh chọn nhầm mốc `0.0` làm điều kiện `< best_loss` luôn sai với các số dương.",
                  dataMechanism:
                        '1. `best_loss = float("inf")` gán mốc dương vô cực `inf`.\n2. `current_loss = 0.25` → phép so sánh `0.25 < inf` trả về `True`.',
                  exampleFromNotebook:
                        'best_loss = float("inf")\ncurrent_loss = 0.25\nprint(current_loss < best_loss, best_loss)',
                  exampleOutput: "True inf",
                  beginnerGotcha:
                        "Đặt mốc ban đầu `best_loss = 0.0` khi tìm số nhỏ nhất trong các số dương làm `current_loss < best_loss` luôn `False` và không bao giờ cập nhật được.",
                  realWorldLink:
                        'Đặt mốc `best_val_loss = float("inf")` trước vòng lặp đánh giá mô hình (`us` C26).',
            },
            {
                  id: "u-0-1-3c",
                  unitCode: "0.1.3e",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biểu thức Logic & Short-circuiting (and, or, not)",
                  signature: "cond1 and cond2 | cond1 or cond2 | not cond",
                  meaning:
                        "• `not cond` đảo đúng ↔ sai; `A and B` cần cả hai đúng; `A or B` cần ít nhất một vế đúng (dựa trên quy tắc đúng/sai của `bool()`).\n• Python đọc từ trái sang phải và dừng sớm (ngắn mạch): với `A and B`, nếu `A` sai thì dừng ngay trả về **`A`**, ngược lại chạy tiếp và trả về **`B`**.\n• Với `A or B`, nếu `A` đúng thì dừng ngay trả về **`A`**, ngược lại chạy tiếp và trả về **`B`**.",
                  why: "Viết điều kiện bảo vệ như `x is not None and (10 / x) > 2` mà không bị lỗi chia cho `None` nhờ vế trái dừng sớm.",
                  dataMechanism:
                        '1. `x = None`: `x is not None` cho `False`, gặp `and` nên Python dừng ngay (không chạy `(10 / x) > 2`) và trả `False` vào `safe`.\n2. `"" or "default_mode"`: vế trái `""` sai nên Python đi tiếp sang vế phải và trả `"default_mode"` vào `fallback`.\n3. `not False` trả `True`.',
                  exampleFromNotebook:
                        'x = None\nsafe = x is not None and (10 / x) > 2\nfallback = "" or "default_mode"\nprint(safe, fallback, not False)',
                  exampleOutput: "False default_mode True",
                  beginnerGotcha:
                        '`and` và `or` trả về chính giá trị toán hạng quyết định (`A` hoặc `B`), ví dụ `"a" or "b"` trả `"a"` chứ không phải `True`.',
                  realWorldLink:
                        "Mở khóa các điều kiện ghép an toàn như `len(row) >= 7 and row[6]` (`income` C8).",
            },
            {
                  id: "u-0-1-4",
                  unitCode: "0.1.4",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Chuỗi (str): Chỉ mục (s[i]) & Cắt lát (s[start:stop])",
                  signature: "s[0] | s[-1] | s[start:stop] | s[:3] | s[4:]",
                  meaning:
                        "• Mỗi ký tự trong chuỗi `str` có chỉ mục đếm từ `0` bên trái (`s[0]`), hoặc đếm ngược từ `-1` bên phải (`s[-1]`).\n• Cắt lát `s[start:stop]` tạo chuỗi mới lấy từ `start` đến **trước `stop`** (gồm `start`, không gồm `stop`).\n• Bỏ `start` (`s[:3]`) là lấy từ đầu; bỏ `stop` (`s[4:]`) là lấy tới hết chuỗi.",
                  why: "Trích xuất nhanh tiền tố hoặc phần đuôi từ một chuỗi văn bản.",
                  dataMechanism:
                        'Với `code = "ENG-042"` (chỉ mục `0..6`):\n1. `code[0]` là `"E"`, `code[-1]` là `"2"`.\n2. `code[0:3]` (và `code[:3]`) lấy vị trí `0, 1, 2` (trước `3`) thành `"ENG"`.\n3. `code[4:]` lấy từ vị trí `4` tới hết thành `"042"`.',
                  exampleFromNotebook:
                        'code = "ENG-042"\nprint(code[0], code[-1])\nprint(code[0:3], code[:3], code[4:])',
                  exampleOutput: "E 2\nENG ENG 042",
                  beginnerGotcha:
                        "Truy cập chỉ mục vượt độ dài (`code[99]`) báo `IndexError`; còn cắt lát vượt biên (`code[4:99]`) tự dừng ở cuối chuỗi.",
                  realWorldLink:
                        "Nền tảng cho kỹ thuật slicing dùng chung sau này trên `list`, mảng `NumPy` và `tensor`.",
            },
            {
                  id: "u-0-1-4c",
                  unitCode: "0.1.4b",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Phương thức chuỗi (.strip, .isdigit, .isascii) & Tính bất biến",
                  signature: "s.strip() | s.isdigit() | s.isascii()",
                  meaning:
                        "• Phương thức gọi qua dấu chấm `s.ten(...)`; vì `str` bất biến (không sửa tại chỗ), mọi phương thức chuỗi đều trả về **chuỗi mới**.\n• `s.strip()` xóa khoảng trắng và xuống dòng thừa ở hai đầu chuỗi.\n• `s.isdigit()` kiểm tra toàn bộ ký tự là chữ số; kết hợp `s.isascii()` để loại ký tự số ngoài ASCII như `\"²\"` (vốn làm `int(\"²\")` báo lỗi).",
                  why: "Làm sạch khoảng trắng thừa ở nhãn thô và lọc chặt chuỗi chữ số `0`–`9` trước khi gọi `int(...)`.",
                  dataMechanism:
                        '1. `raw = "  042  "` (`len=7`) → `clean = raw.strip()` tạo `"042"` (`len=3`, `raw` vẫn dài `7`).\n2. `clean.isdigit()` là `True`, `"-1".isdigit()` là `False`.\n3. `clean.isascii()` là `True`, còn `"²".isascii()` là `False`.',
                  exampleFromNotebook:
                        'raw = "  042  "\nclean = raw.strip()\nprint(len(raw), len(clean), clean, clean.isdigit(), "-1".isdigit(), clean.isascii(), "²".isascii())',
                  exampleOutput: "7 3 042 True False True False",
                  beginnerGotcha:
                        'Gọi `raw.strip()` mà quên gán lại (`clean = raw.strip()`) làm kết quả mất đi vì `raw` gốc không đổi. `"-1".isdigit()` và `"3.5".isdigit()` đều trả về `False`.',
                  realWorldLink:
                        "Mở khóa `row[4].isdigit()` (`income` C8) và làm sạch chuỗi nhãn trong bước tiền xử lý.",
            },
            {
                  id: "u-0-1-4d",
                  unitCode: "0.1.4d",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: 'Ghép (+), Lặp (*), Ký tự thoát (\\n, r"...") & Tìm con (in)',
                  signature:
                        'a + b | s * 3 | "\\n" | r"C:\\new\\data" | "sub" in s | s[::-1]',
                  meaning:
                        "• `a + b` nối hai chuỗi; `s * 4` lặp chuỗi `4` lần; `\"sub\" in s` kiểm tra chuỗi con (`True`/`False`); `s[::-1]` đảo ngược chuỗi.\n• Trong chuỗi thường, `\\n` là xuống dòng và `\\t` là tab.\n• Đặt `r` trước dấu nháy (`r\"C:\\new\\data\"`) để giữ nguyên dấu `\\`, tránh biến `\\n` thành xuống dòng.",
                  why: "Tránh lỗi đường dẫn Windows bị biến `\\n` thành xuống dòng và ghép/kiểm tra chuỗi con nhanh.",
                  dataMechanism:
                        '1. `"AI" + "-" + "Lab"` nối thành `"AI-Lab"`; `"=" * 4` lặp thành `"===="`.\n2. `"Lab" in msg` trả `True`; `"AB"[::-1]` đi bước `-1` từ cuối về đầu thành `"BA"`.\n3. `r"C:\\new\\data"` giữ nguyên ký tự `\\`.',
                  exampleFromNotebook:
                        'msg = "AI" + "-" + "Lab"\nline = "=" * 4\nraw_win = r"C:\\new\\data"\nprint(msg, line, "Lab" in msg, "AB"[::-1], raw_win)',
                  exampleOutput: "AI-Lab ==== True BA C:\\new\\data",
                  beginnerGotcha:
                        'Viết `"C:\\new\\data"` thiếu tiền tố `r` làm `\\n` bị hiểu là xuống dòng. Không dùng `+` nối chuỗi với số (`"age=" + 20` báo `TypeError`, phải đổi số qua `str(20)`).',
                  realWorldLink:
                        "Giải thích ký tự `\\n` khi ghi file (`0.4c`) và tiền tố `r\"...\"` trong biểu thức chính quy (`1.4`).",
            },
            {
                  id: "u-0-1-4e",
                  unitCode: "0.1.4e",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biến đổi & Tìm kiếm Chuỗi (.lower, .upper, .replace, .startswith, .find, .count)",
                  signature:
                        's.lower() | s.replace("_", "-") | s.startswith("cat") | s.find("x") | s.count("a")',
                  meaning:
                        "• `.lower()` / `.upper()` chuyển toàn bộ sang chữ thường / chữ hoa (trả về chuỗi mới).\n• `.replace(old, new)` thay toàn bộ `old` thành `new`; `.startswith(p)` / `.endswith(s)` kiểm tra đầu/cuối chuỗi (`True`/`False`).\n• `.find(sub)` trả về chỉ mục đầu tiên tìm thấy (hoặc `-1` nếu không thấy); `.count(sub)` đếm số lần xuất hiện.",
                  why: "Chuẩn hóa tên file về chữ thường, lọc đúng phần mở rộng `.wav`/`.csv` và thay thế ký tự.",
                  dataMechanism:
                        'Với `s = "  Cat_Audio_01.WAV  "`, `.strip().lower()` thành `"cat_audio_01.wav"`; `.startswith("cat")` và `.endswith(".wav")` là `True`; `.replace("_", "-")` thành `"cat-audio-01.wav"`; `.find("audio")` là `4`; `.count("a")` là `3`.',
                  exampleFromNotebook:
                        's = "  Cat_Audio_01.WAV  "\nclean = s.strip().lower()\nprint(clean.startswith("cat"), clean.endswith(".wav"), clean.replace("_", "-"), clean.find("audio"), clean.count("a"))',
                  exampleOutput: "True True cat-audio-01.wav 4 3",
                  beginnerGotcha:
                        "Quên gán lại kết quả sau `.replace(...)` làm biến gốc không đổi. `.find(\"z\")` trả về `-1` khi không thấy (không phải `False`); để kiểm tra có chứa chuỗi con hay không, dùng `\"z\" in s`.",
                  realWorldLink:
                        "Áp dụng trực tiếp khi lọc tên tệp `.wav`/`.csv` và là nền cho nhóm phương thức `.str.*` của Pandas ở GĐ 4.",
            },
            {
                  id: "u-0-1-4b",
                  unitCode: "0.1.4c",
                  stageOrder: 0,
                  lessonGroup: "0.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Định dạng chuỗi với f-string (:, | :.1e | :.2f | :<N)",
                  signature:
                        'f"{val:,}" | f"{lr:.1e}" | f"{acc:.2f}" | f"{name:<5}"',
                  meaning:
                        "• Đặt chữ `f` trước dấu nháy (`f\"...\"`) để nhúng biến vào `{...}` kèm định dạng sau dấu `:`.\n• `{val:,}` thêm dấu phẩy hàng nghìn; `{lr:.1e}` hiển thị ký hiệu khoa học 1 số lẻ; `{acc:.2f}` làm tròn hiển thị 2 số lẻ.\n• `{name:<5}` căn lề trái trong khung rộng `5` ký tự (đệm dấu cách bên phải).",
                  why: "In số liệu gọn, thẳng hàng mà không cần ghép chuỗi bằng `+ str(...)`.",
                  dataMechanism:
                        'Với `rows = 270123`, `lr = 0.0003`, `acc = 0.876`: `{rows:,}` thành `"270,123"`, `{lr:.1e}` thành `"3.0e-04"`, `{acc:.2f}` thành `"0.88"`, `{\'cat\':<5}` đệm 2 dấu cách thành `"cat  "`.',
                  exampleFromNotebook:
                        "rows = 270123\nlr = 0.0003\nacc = 0.876\nprint(f\"{rows:,} | lr={lr:.1e} | acc={acc:.2f} | {'cat':<5}|\")",
                  exampleOutput: "270,123 | lr=3.0e-04 | acc=0.88 | cat  |",
                  beginnerGotcha:
                        "Quên chữ `f` ở đầu chuỗi khiến Python in nguyên chữ `{rows:,}`. Dùng `:,` cho biến chuỗi (`str`) thay vì số sẽ báo `ValueError`.",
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
                  term: "Rẽ nhánh có điều kiện: if / elif / else & Thụt lề",
                  signature:
                        "if cond1: ... elif cond2: ... else: ...",
                  meaning: 'Chương trình không phải lúc nào cũng chạy thẳng từ trên xuống dưới; ta cần rẽ hướng tùy theo điều kiện dữ liệu.\n• **Dấu `:` và Thụt lề (Indentation):** Cuối dòng điều kiện phải có dấu `:`. Tất cả các dòng nằm bên dưới và **thụt vào 4 dấu cách** tạo thành một khối lệnh thuộc về nhánh đó.\n• **Cấu trúc `if / elif / else`:**\n  - `if điều_kiện_1:` kiểm tra đầu tiên (dùng phép so sánh `==`, `!=`, `>=`, `<=`, `>`, `<` hoặc biểu thức đúng/sai).\n  - `elif điều_kiện_2:` (viết tắt của *else if*) chỉ được kiểm tra nếu mọi nhánh phía trên đều sai.\n  - `else:` nhánh dự phòng cuối cùng (không có điều kiện) chạy khi tất cả các nhánh trên đều sai.\n• **Nguyên tắc từ trên xuống:** Python chọn **duy nhất nhánh đúng đầu tiên** rồi bỏ qua toàn bộ các nhánh còn lại bên dưới.',
                  why: "Xử lý tách riêng các trường hợp ngoại lệ khỏi quy tắc chung dựa trên điều kiện dữ liệu.",
                  dataMechanism:
                        'Với `raw_code = 2500`:\n1. Kiểm tra `if 2500 == 9920:` → `False` → bỏ qua nhánh `if`.\n2. Xuống `elif 2500 >= 2100:` → `True` → gán `label = "PREFIX_21+"` và **dừng kiểm tra** các nhánh bên dưới.\n3. Nhánh `else:` bị bỏ qua → `print(label)` in ra `PREFIX_21+`.',
                  exampleFromNotebook:
                        'raw_code = 2500\nif raw_code == 9920:\n    label = "SPECIAL_9920"\nelif raw_code >= 2100:\n    label = "PREFIX_21+"\nelse:\n    label = "OTHER"\nprint(label)',
                  exampleOutput: "PREFIX_21+",
                  beginnerGotcha:
                        "Trong một chuỗi `if / elif / else`, chỉ duy nhất nhánh đúng **đầu tiên** được chạy (khác với viết nhiều lệnh `if` độc lập nối tiếp nhau). Nếu đặt điều kiện rộng (`>= 2100`) đứng trước điều kiện hẹp (`== 9920`), nhánh hẹp bên dưới sẽ không bao giờ chạy tới!",
                  realWorldLink:
                        "Mở khóa nhánh `if raw_code == 9920:` (`income` C18) và xử lý điều kiện phân loại dữ liệu.",
            },
            {
                  id: "u-0-2-1b",
                  unitCode: "0.2.1b",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Biểu thức điều kiện 1 dòng (Ternary: A if cond else B)",
                  signature: "val = A if cond else B",
                  meaning: "Khi chỉ cần **chọn một trong hai giá trị** để gán vào biến tùy theo một điều kiện đúng/sai, viết khối `if/else` 4 dòng khá dài dòng.\n• **Toán tử ba ngôi (Ternary expression):** `A if cond else B` đọc là *\"lấy `A` nếu `cond` đúng, ngược lại lấy `B`\"*.\n• **Khác biệt với khối `if/else`:** Khối `if/else` là câu lệnh điều khiển luồng nhiều dòng; còn `A if cond else B` là một **biểu thức (expression)** tự tính ra một giá trị ngay tại chỗ để gán cho biến hoặc truyền vào hàm.",
                  why: "Chọn nhanh cấu hình thiết bị (`\"cuda\"` hoặc `\"cpu\"`) hoặc giá trị mặc định trên một dòng gọn gàng.",
                  dataMechanism:
                        '1. `has_gpu = False` → Python kiểm tra điều kiện ở giữa (`has_gpu`) trước → `False` → bỏ qua `"cuda"`, chọn vế sau `else` là `"cpu"` → `mode = "cpu"`.\n2. `score = 85` → `score >= 50` là `True` → chọn vế trước `if` là `"Pass"` → `status = "Pass"`.\n3. `print` in ra `cpu Pass`.',
                  exampleFromNotebook:
                        'has_gpu = False\nmode = "cuda" if has_gpu else "cpu"\nscore = 85\nstatus = "Pass" if score >= 50 else "Fail"\nprint(mode, status)',
                  exampleOutput: "cpu Pass",
                  beginnerGotcha:
                        "Cả `A` và `B` trong `A if cond else B` bắt buộc phải là **giá trị/biểu thức**, không thể đặt lệnh gán `x = 1` hay `pass` vào đó (sẽ gây `SyntaxError`). Tránh lồng nhiều `if ... else ...` trên cùng một dòng vì rất khó đọc.",
                  realWorldLink:
                        'Mở khóa `DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")` (`us` C4).',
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
                  meaning: "Nếu cần lặp lại một thao tác 100 lần (như cộng dồn hoặc duyệt từng ký tự/con số), ta không thể chép tay 100 dòng code.\n• **Vòng lặp `for`:** Lần lượt lấy từng phần tử trong dãy `seq` (như một chuỗi ký tự hoặc một dãy số sinh bởi `range(...)`), gán vào biến lặp `x` rồi chạy toàn bộ khối lệnh **thụt lề** bên dưới.\n• **Hàm `range(...)` sinh dãy số nguyên:**\n  - `range(stop)`: sinh từ `0` đến **trước `stop`** (vd `range(3)` → `0, 1, 2`).\n  - `range(start, stop)`: sinh từ `start` đến **trước `stop`** (vd `range(1, 4)` → `1, 2, 3`, không gồm `4`).\n  - `range(start, stop, step)`: tăng mỗi bước thêm `step` (vd `range(0, 6, 2)` → `0, 2, 4`).\n• **Phép gán cộng dồn `+=`:** `total += step` là cách viết tắt của `total = total + step`.",
                  why: "Tự động hóa thao tác lặp lại theo số bước biết trước như lặp qua các epoch huấn luyện hoặc duyệt từng dòng dữ liệu.",
                  dataMechanism:
                        '1. `for ch in "AI":` duyệt lần lượt từng ký tự trong chuỗi `"AI"`, in `Char: A` rồi `Char: I`.\n2. `total = 0`, `range(0, 6, 2)` sinh dãy bắt đầu từ `0`, mỗi bước tăng `step = 2`, dừng trước `6` → lần lượt `0`, `2`, `4`.\n3. Qua 3 lượt cộng dồn (`0 + 0 + 2 + 4`), `total` đạt `6` và in `i: 0`, `i: 2`, `i: 4`, `Total: 6`.',
                  exampleFromNotebook:
                        'for ch in "AI":\n    print("Char:", ch)\ntotal = 0\nfor i in range(0, 6, 2):\n    total += i\n    print("i:", i)\nprint("Total:", total)',
                  exampleOutput: "Char: A\nChar: I\ni: 0\ni: 2\ni: 4\nTotal: 6",
                  beginnerGotcha:
                        "Trong Python, biến lặp (`i`) vẫn tồn tại bên ngoài thân `for` sau khi vòng lặp kết thúc và giữ giá trị cuối cùng (`4`). `range(0, 6, 2)` dừng trước `6` nên không bao gồm `6`.",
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
                  term: "Vòng lặp while (Lặp khi còn đúng điều kiện)",
                  signature: "while cond: ...",
                  meaning: "Khác với `for` lặp theo số phần tử/số bước có sẵn, nhiều lúc ta không biết trước cần lặp bao nhiêu lần — chỉ biết **cần lặp tiếp chừng nào điều kiện còn đúng** (ví dụ: chia đôi cho tới khi số nhỏ hơn ngưỡng, hoặc chờ người dùng nhập đúng).\n• **Cấu trúc `while điều_kiện:`:** Python kiểm tra `điều_kiện`; nếu `True`, chạy hết khối lệnh **thụt lề** bên dưới, rồi quay ngược lên kiểm tra lại `điều_kiện`. Khi `điều_kiện` thành `False`, vòng lặp kết thúc.\n• **Điều kiện thay đổi bên trong:** Bên trong thân `while` phải có lệnh làm thay đổi biến điều kiện để tiến dần tới trạng thái dừng.",
                  why: "Xử lý các bài toán chưa biết trước số bước lặp như giảm dần giá trị đến ngưỡng hội tụ hoặc lặp lại khi chưa đạt yêu cầu.",
                  dataMechanism:
                        "1. Khởi tạo `loss = 8`, `steps = 0`.\n2. Kiểm tra `8 > 2` (`True`) → `loss` giảm còn `4`, `steps` thành `1` → in `step: 1 loss: 4`.\n3. Quay lên kiểm tra `4 > 2` (`True`) → `loss` giảm còn `2`, `steps` thành `2` → in `step: 2 loss: 2`.\n4. Quay lên kiểm tra `2 > 2` (`False`) → thoát vòng `while`.",
                  exampleFromNotebook:
                        'loss = 8\nsteps = 0\nwhile loss > 2:\n    loss = loss // 2\n    steps += 1\n    print("step:", steps, "loss:", loss)',
                  exampleOutput: "step: 1 loss: 4\nstep: 2 loss: 2",
                  beginnerGotcha:
                        "Nếu quên cập nhật biến điều kiện bên trong thân `while` (hoặc điều kiện luôn đúng, như `while True:` mà không thoát ra), chương trình sẽ rơi vào **vòng lặp vô tận** và bị treo!",
                  realWorldLink:
                        "Nền tảng cho các vòng lặp chờ điều kiện hội tụ hoặc đọc luồng dữ liệu chưa biết trước độ dài.",
            },
            {
                  id: "u-0-2-2c",
                  unitCode: "0.2.2c",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Điều khiển vòng lặp: break vs continue (và pass)",
                  signature: "break | continue | pass",
                  meaning: "Khi đang chạy vòng `for` hoặc `while`, đôi khi ta cần bỏ qua một phần tử lỗi hoặc dừng toàn bộ vòng lặp sớm hơn dự kiến:\n• **`continue` (bỏ qua lượt này):** dừng ngay các dòng còn lại bên dưới trong **lượt hiện tại** và nhảy thẳng lên đầu vòng lặp sang lượt kế tiếp.\n• **`break` (thoát hẳn vòng lặp):** chấm dứt ngay lập tức **toàn bộ** vòng lặp hiện tại, không chạy thêm lượt nào nữa.\n• **`pass` (giữ chỗ rỗng):** không làm gì cả và không nhảy bước; chỉ dùng khi cú pháp cần một khối thụt lề hợp lệ nhưng bạn chưa viết code vào đó.",
                  why: "Dùng `continue` để bỏ qua dòng dữ liệu hỏng mà vẫn duyệt tiếp, và `break` để dừng sớm ngay khi mô hình hết cải thiện (Early Stopping).",
                  dataMechanism:
                        'Với `for n in range(1, 6)`:\n1. `n = 1`: vào nhánh `if n == 1:` gặp `pass` (chỉ giữ chỗ rỗng, không nhảy lượt) → tiếp tục chạy `print` bên dưới, in `n = 1`.\n2. `n = 2`: gặp `continue` → bỏ qua `print`, nhảy lên lấy `n = 3`.\n3. `n = 3`: in `n = 3`.\n4. `n = 4`: gặp `break` → thoát hẳn vòng `for` (không bao giờ chạy tới `n = 5`).',
                  exampleFromNotebook:
                        'for n in range(1, 6):\n    if n == 1:\n        pass  # giu cho cho nhanh chua can xu ly\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print("n =", n)',
                  exampleOutput: "n = 1\nn = 3",
                  beginnerGotcha:
                        "Rất dễ nhầm `continue` với `pass`: `pass` không hề bỏ qua code phía dưới nó (nếu thay `continue` bằng `pass`, dòng `print` bên dưới vẫn chạy!). Nếu có 2 vòng lặp lồng nhau, `break` chỉ thoát khỏi vòng lặp **trong cùng** chứa nó.",
                  realWorldLink:
                        "Mở khóa dừng sớm Early Stopping dùng `break` (`us` C26) và bỏ qua dòng trống dùng `continue`.",
            },
            {
                  id: "u-0-2-2d",
                  unitCode: "0.2.2d",
                  stageOrder: 0,
                  lessonGroup: "0.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Nhánh else của vòng lặp (for...else / while...else)",
                  signature: "for x in seq: ... else: ... | while cond: ... else: ...",
                  meaning: "Khi viết vòng lặp để **tìm kiếm một giá trị** và dùng `break` ngay khi tìm thấy, làm sao biết vòng lặp kết thúc là do *đã tìm thấy* hay do *duyệt hết mà không thấy*?\nPython cho phép gắn một khối `else:` ngay sau `for` hoặc `while`:\n• Khối `else:` **chỉ chạy** khi vòng lặp kết thúc **bình thường** (chạy hết dãy hoặc điều kiện `while` thành `False`) mà **KHÔNG gặp `break`**.\n• Nếu vòng lặp bị ngắt giữa chừng bởi **`break`**, Python **bỏ qua** khối `else:`.",
                  why: "Viết logic tìm kiếm gọn gàng mà không cần tạo thêm biến cờ `found = False` bên ngoài vòng lặp.",
                  dataMechanism:
                        '1. Vòng `for` (`range(1, 4)` → `1, 2, 3`): không có số nào bằng `5` nên không hề gặp `break` → chạy hết dãy → vào `else:` in `5 not found`.\n2. Vòng `while` (`n = 1` tăng tới `n < 5`): khi `n == 3`, in `Stopped at 3` rồi gặp `break` → thoát ngay và **bỏ qua** `else:`.',
                  exampleFromNotebook:
                        'for x in range(1, 4):\n    if x == 5:\n        print("Found 5")\n        break\nelse:\n    print("5 not found")\n\nn = 1\nwhile n < 5:\n    if n == 3:\n        print("Stopped at 3")\n        break\n    n += 1\nelse:\n    print("While finished")',
                  exampleOutput: "5 not found\nStopped at 3",
                  beginnerGotcha:
                        'Người mới hay hiểu nhầm `for...else` nghĩa là *"nếu vòng lặp không chạy lần nào thì vào `else`"*. Thực tế `else:` gắn với **sự kiện không gặp `break`** (nên nếu `range(0)` rỗng không chạy lần nào, nó cũng không gặp `break` và vẫn chạy `else:`!).',
                  realWorldLink:
                        "Mẫu tìm kiếm sạch sẽ khi kiểm tra điều kiện dừng trong các vòng lặp duyệt dữ liệu.",
            },
            {
                  id: "u-0-3-1",
                  unitCode: "0.3.1",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "list: Tạo, Chỉ mục (xs[i]), Sửa phần tử & Slicing",
                  signature:
                        "xs = [7.0, 8.5] | xs[0] = 7.5 | xs[-1] | xs[start:stop]",
                  meaning:
                        "• `list` (viết trong `[...]`) gom nhiều giá trị có thứ tự vào một biến; khác với `str`, `list` sửa trực tiếp phần tử tại chỗ được (`scores[0] = 7.5`).\n• Chỉ mục giống `str`: `xs[0]` là phần tử đầu, `xs[-1]` là phần tử cuối.\n• Cắt lát `xs[start:stop]` tạo một `list` mới từ `start` đến trước `stop`.",
                  why: "Lưu trữ và truy cập linh hoạt nhiều giá trị có thứ tự trong cùng một biến.",
                  dataMechanism:
                        '1. `scores = [7.0, 8.5, 9.0]` tạo `list` 3 số.\n2. `scores[0] = 7.5` sửa phần tử đầu thành `[7.5, 8.5, 9.0]`.\n3. `scores[-1]` lấy `9.0`; `scores[1:]` tạo list mới `[8.5, 9.0]`.',
                  exampleFromNotebook:
                        'scores = [7.0, 8.5, 9.0]\nscores[0] = 7.5\nprint("all:", scores, "last:", scores[-1], "slice:", scores[1:])',
                  exampleOutput:
                        "all: [7.5, 8.5, 9.0] last: 9.0 slice: [8.5, 9.0]",
                  beginnerGotcha:
                        "Chỉ mục bắt đầu từ `0`, nên truy cập `xs[len(xs)]` (vượt ngoài `0..N-1`) sẽ báo lỗi `IndexError`.",
                  realWorldLink:
                        "Mở khóa `len(row) >= 7 and row[6]` (`income` C8) và lưu lịch sử điểm số theo từng epoch.",
            },
            {
                  id: "u-0-3-1e",
                  unitCode: "0.3.1b",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Thêm phần tử vào list: .append(x) vs .extend(other)",
                  signature: "xs.append(x) vs xs.extend(other)",
                  meaning: "Vì `list` có thể thay đổi kích thước (mutable), ta thường cần nối thêm dữ liệu mới vào cuối danh sách. Python có 2 phương thức rất dễ nhầm lẫn:\n• **`xs.append(x)`:** Nhét nguyên `x` làm **đúng 1 phần tử mới** ở cuối `xs` (ngay cả khi `x` là một `list` con, nó vẫn nằm gọn thành 1 phần tử lồng nhau).\n• **`xs.extend(other)`:** Mở `other` ra, lấy **từng phần tử** bên trong đổ nối tiếp vào cuối `xs`.\nCả hai phương thức đều sửa trực tiếp `xs` tại chỗ và **trả về `None`**.",
                  why: "Phân biệt rõ khi nào cần thêm 1 phần tử đơn lẻ (`.append`) với khi nào cần gộp toàn bộ các phần tử từ một lô dữ liệu (`.extend`).",
                  dataMechanism:
                        '1. `a = [1]` → `a.append([2, 3])` nhét cả `[2, 3]` làm 1 phần tử thứ hai → `a` thành `[1, [2, 3]]`, `len(a)` là `2`.\n2. `b = [1]` → `b.extend([2, 3])` đổ từng số `2` và `3` vào cuối → `b` thành `[1, 2, 3]`, `len(b)` là `3`.',
                  exampleFromNotebook:
                        'a = [1]\na.append([2, 3])\nb = [1]\nb.extend([2, 3])\nprint("append:", a, "len:", len(a))\nprint("extend:", b, "len:", len(b))',
                  exampleOutput:
                        "append: [1, [2, 3]] len: 2\nextend: [1, 2, 3] len: 3",
                  beginnerGotcha:
                        "Viết `a = a.append(2)` sẽ làm biến `a` bị gán thành `None` và mất danh sách! Chỉ gọi `a.append(2)` trên một dòng riêng (không gán lại). Truyền một số đơn như `b.extend(2)` sẽ báo `TypeError` vì số nguyên không phải dãy phần tử để mở ra.",
                  realWorldLink:
                        "Mở khóa `all_preds.extend(...)` (`us` C25) và gom nhãn dự đoán qua các batch.",
            },
            {
                  id: "u-0-3-1f",
                  unitCode: "0.3.1f",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Xóa, Chèn & Tìm trong List (.pop, .remove, .insert, del, in)",
                  signature:
                        "xs.pop(i) | xs.remove(val) | xs.insert(i, x) | del xs[i] | x in xs",
                  meaning:
                        "• `xs.pop(i)` xóa phần tử tại vị trí `i` (bỏ `i` xóa cuối) và **trả về giá trị vừa lấy ra**; `del xs[i]` xóa tại vị trí `i` nhưng không trả về.\n• `xs.remove(val)` xóa lần xuất hiện đầu tiên có giá trị `val` (trả `None`, lỗi `ValueError` nếu không thấy).\n• `xs.insert(i, x)` chèn `x` vào vị trí `i`; `x in xs` kiểm tra phần tử có nằm trong `list` không (`True`/`False`).",
                  why: "Chèn hoặc xóa phần tử theo vị trí/giá trị và kiểm tra nhanh phần tử có mặt trong danh sách.",
                  dataMechanism:
                        "1. `xs = [10, 20, 30, 20]`: `xs.pop(1)` rút `20` ở vị trí `1` vào `popped` (còn `[10, 30, 20]`).\n2. `xs.remove(20)` xóa tiếp `20` đầu tiên (`[10, 30]`); `xs.insert(1, 99)` chèn vào giữa (`[10, 99, 30]`); `del xs[0]` bỏ `10` thành `[99, 30]`.\n3. `99 in xs` kiểm tra thành `True`.",
                  exampleFromNotebook:
                        'xs = [10, 20, 30, 20]\npopped = xs.pop(1)\nxs.remove(20)\nxs.insert(1, 99)\ndel xs[0]\nprint(popped, xs, 99 in xs)',
                  exampleOutput: "20 [99, 30] True",
                  beginnerGotcha:
                        "Không xóa phần tử trực tiếp khỏi `xs` bên trong vòng `for x in xs:` vì các phần tử phía sau bị dồn chỉ số làm vòng lặp nhảy cóc; hãy duyệt trên bản sao `xs.copy()`.",
                  realWorldLink:
                        "Hoàn thiện bộ thao tác chèn, xóa và kiểm tra thành phần chuẩn trên `list`.",
            },
            {
                  id: "u-0-3-1g",
                  unitCode: "0.3.1g",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "List 2D (Danh sách lồng nhau grid[r][c])",
                  signature: "grid = [[1, 2], [3, 4]] | grid[r][c]",
                  meaning:
                        "• Một `list` có thể chứa các `list` con bên trong để biểu diễn bảng nhiều hàng (`grid = [[1, 2], [3, 4]]`).\n• Đọc 2 bước từ trái sang: `grid[r]` lấy hàng thứ `r`, thêm `[c]` (`grid[r][c]`) lấy phần tử cột `c` trong hàng đó.",
                  why: "Đọc hiểu bảng dữ liệu 2 chiều lồng nhau trước khi làm việc với ma trận NumPy.",
                  dataMechanism:
                        "1. `grid = [[1, 2], [3, 4]]`: hàng `0` là `[1, 2]`, hàng `1` là `[3, 4]`.\n2. `grid[1]` lấy `[3, 4]`, rồi `[0]` lấy phần tử đầu là `3`.",
                  exampleFromNotebook:
                        "grid = [[1, 2], [3, 4]]\nprint(grid[1], grid[1][0])",
                  exampleOutput: "[3, 4] 3",
                  beginnerGotcha:
                        "Viết nhầm `grid[1, 0]` (dùng dấu phẩy trong 1 cặp ngoặc) gây `TypeError` trên Python `list`; phải viết 2 ngoặc `grid[1][0]`.",
                  realWorldLink:
                        "Bước đệm trước khi thao tác bảng `matrix[r, c]` ở NumPy và dữ liệu dạng bảng.",
            },
            {
                  id: "u-0-3-1b",
                  unitCode: "0.3.1c",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Sắp xếp danh sách: .sort() vs sorted()",
                  signature:
                        "xs.sort(reverse=True) vs new_xs = sorted(xs, reverse=True)",
                  meaning:
                        "• `xs.sort()` sắp xếp **trực tiếp tại chỗ** trên `xs` và **trả về `None`** (truyền `reverse=True` để xếp giảm dần).\n• `sorted(xs)` giữ nguyên `xs` ban đầu và trả về một `list` mới đã sắp xếp (dùng được cho các kiểu dãy như `list`, chuỗi).\n• Nếu muốn sửa gốc để tiết kiệm bộ nhớ dùng `.sort()`, cần giữ bản gốc dùng `sorted()`.",
                  why: "Chọn đúng giữa sửa tại chỗ (`.sort()`) và tạo bản mới an toàn (`sorted()`).",
                  dataMechanism:
                        "1. `scores = [0.7, 0.9, 0.5]`.\n2. `ranked = sorted(scores, reverse=True)` tạo `[0.9, 0.7, 0.5]`, `scores` giữ nguyên.\n3. `ret = scores.sort()` đổi `scores` thành `[0.5, 0.7, 0.9]` và trả `ret = None`.",
                  exampleFromNotebook:
                        'scores = [0.7, 0.9, 0.5]\nranked = sorted(scores, reverse=True)\nprint("orig:", scores, "ranked:", ranked)\nret = scores.sort()\nprint("after .sort():", scores, "return:", ret)',
                  exampleOutput:
                        "orig: [0.7, 0.9, 0.5] ranked: [0.9, 0.7, 0.5]\nafter .sort(): [0.5, 0.7, 0.9] return: None",
                  beginnerGotcha:
                        "Viết `a = a.sort()` sẽ gán `None` vào `a` và làm mất toàn bộ danh sách!",
                  realWorldLink:
                        "Mở khóa `confused_pairs.sort(reverse=True)` (`us` C45) và chuẩn bị cho `sorted(..., key=...)` ở GĐ 1.",
            },
            {
                  id: "u-0-3-1c",
                  unitCode: "0.3.1d",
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
                  unitCode: "0.3.1e",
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
                        '`.join()` là phương thức của **chuỗi phân cách** (`",".join(xs)`), không phải của `list` (viết `xs.join(",")` gây `AttributeError` — lỗi đối tượng không có phương thức này). Nếu trong `xs` có số `int` (như `[1, 2]`), `",".join(xs)` sẽ báo `TypeError` vì chỉ nối được `str`.',
                  realWorldLink:
                        'Mở khóa `raw_label.split("-")[0].strip()` (`income` C18) để gom nhóm mã nghề nghiệp.',
            },
            {
                  id: "u-0-3-3",
                  unitCode: "0.3.2",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "tuple (Bộ giá trị cố định), Dấu phẩy (x,) & isinstance đa kiểu",
                  signature:
                        "shape = (128, 173) | single = (3,) | isinstance(x, (int, float))",
                  meaning: "Khi lưu dữ liệu cố định không được phép vô tình thêm/xóa (như tọa độ `(x, y)` hay kích thước ảnh `(cao, rộng)`), ta dùng **`tuple`** (viết bằng ngoặc tròn `(...)`) thay vì `list`.\n• **`tuple` bất biến cấu trúc:** Hỗ trợ đọc theo chỉ mục (`shape[0]`) và slicing như `list`, nhưng **không có** `.append()` hay gán đổi phần tử `t[0] = ...`.\n• **Quy tắc tạo `tuple` 1 phần tử:** Vì dấu ngoặc tròn `(...)` còn dùng để nhóm phép toán, `tuple` chỉ có 1 phần tử **bắt buộc** phải có dấu phẩy ở cuối `(3,)`.\n• **`isinstance(val, (int, float))`:** Kiểm tra `val` có thuộc **một trong các kiểu** liệt kê trong `tuple` `(int, float)` không.",
                  why: "Bảo vệ cấu trúc dữ liệu cố định khỏi bị sửa nhầm và truyền nhiều kiểu hợp lệ cùng lúc vào `isinstance(...)`.",
                  dataMechanism:
                        "1. `shape = (128, 173)` → tạo `tuple` 2 phần tử; `shape[0]` lấy `128`.\n2. `single = (3,)` có dấu phẩy `,` nên là `<class 'tuple'>`, còn `not_tuple = (3)` chỉ là số nguyên `<class 'int'>`.\n3. `isinstance(3.5, (int, float))` kiểm tra `3.5` có phải `int` hoặc `float` không → `True`.",
                  exampleFromNotebook:
                        "shape = (128, 173)\nsingle = (3,)\nnot_tuple = (3)\nprint(shape[0], type(single), type(not_tuple), isinstance(3.5, (int, float)))",
                  exampleOutput: "128 <class 'tuple'> <class 'int'> True",
                  beginnerGotcha:
                        "Viết `(3)` chỉ tạo ra số `3` (`int`), không phải `tuple`! Bắt buộc phải có dấu phẩy `(3,)` mới thành `tuple` 1 phần tử. Ngoài ra `tuple` chỉ cố định khung ngoài: nếu phần tử bên trong nó là một `list` thì `list` đó vẫn sửa được.",
                  realWorldLink:
                        "Mở khóa biểu diễn kích thước ảnh/spectrogram `shape = (128, 173)` và kiểm tra kiểu số `isinstance(x, (int, float))` (`us` C16).",
            },
            {
                  id: "u-0-3-3b",
                  unitCode: "0.3.2b",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Giải nén Tuple/List (Unpacking) & Biến bỏ qua (_)",
                  signature: "a, b = pair | waveform, _ = (data, sr)",
                  meaning: "Nhiều hàm trong Python trả về một `tuple` chứa 2–3 kết quả ghép chung (ví dụ `(âm_thanh, tần_số_mẫu)`). Thay vì viết `wave = res[0]; sr = res[1]` dễ nhầm chỉ số, ta dùng **Unpacking**:\n• **Unpacking (Giải nén):** Đặt nhiều biến ở vế trái dấu `=`, Python tự tách từng phần tử của `tuple` (hoặc `list`) gán tương ứng từ trái sang phải vào các biến đó.\n• **Biến bỏ qua `_`:** `_` là một tên biến hợp lệ bình thường trong Python, nhưng theo quy ước dùng để hứng giá trị ở vị trí mà ta **chủ động bỏ qua không dùng tới**.",
                  why: "Tách các kết quả trả về thành những biến có tên rõ nghĩa và báo rõ cho người đọc biết phần nào cố tình không sử dụng.",
                  dataMechanism:
                        "1. `pair = ([0.1, -0.2], 22050)`.\n2. `waveform, _ = pair` tách phần tử 0 (`[0.1, -0.2]`) vào `waveform` (`len` = `2`) và bỏ qua `22050` vào `_`.\n3. `a, b = [10, 20]` giải nén `list` 2 phần tử vào `a = 10` và `b = 20`.\n4. `print` in `2 10 20`.",
                  exampleFromNotebook:
                        "pair = ([0.1, -0.2], 22050)\nwaveform, _ = pair\na, b = [10, 20]\nprint(len(waveform), a, b)",
                  exampleOutput: "2 10 20",
                  beginnerGotcha:
                        "Số biến bên trái dấu `=` phải khớp chính xác số phần tử bên phải; nếu thiếu hoặc thừa biến sẽ báo `ValueError: not enough/too many values to unpack`.",
                  realWorldLink:
                        "Mở khóa `waveform, _ = librosa.load(...)` (`us` C9), `fig, axes = plt.subplots(...)` (`income` C13; `us` C7) và `_, ax = plt.subplots(...)` (`income` C38).",
            },
            {
                  id: "u-0-3-2",
                  unitCode: "0.3.3",
                  stageOrder: 0,
                  lessonGroup: "0.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "enumerate & zip trong vòng lặp",
                  signature: "enumerate(xs, start=1) | zip(list_a, list_b)",
                  meaning:
                        "• `enumerate(xs, start=1)` gắn số thứ tự (mặc định từ `0`, hoặc truyền `start=1`) cho từng phần tử thành cặp `(số_thứ_tự, phần_tử)`.\n• `zip(list_a, list_b)` ghép từng cặp phần tử cùng vị trí từ nhiều danh sách (`(a[0], b[0])`, `(a[1], b[1])`, dừng theo danh sách ngắn hơn).\n• Kết quả trả về từ `enumerate` và `zip` chỉ duyệt được **đúng 1 lượt** (duyệt hết sẽ cạn rỗng; cần giữ lại để duyệt nhiều lần phải bọc `list(...)`).",
                  why: "Loại bỏ biến đếm thủ công và duyệt song song nhiều danh sách gọn gàng cùng unpacking.",
                  dataMechanism:
                        '1. `lrs = [0.1, 0.01]`: `enumerate(lrs, start=1)` sinh `(1, 0.1)` và `(2, 0.01)` rồi giải nén vào `idx, lr`.\n2. `zip(["A", "B"], [82, 87])` ghép `("A", 82)` và `("B", 87)` rồi giải nén vào `name, score`.',
                  exampleFromNotebook:
                        'lrs = [0.1, 0.01]\nfor idx, lr in enumerate(lrs, start=1):\n    print(idx, lr)\nfor name, score in zip(["A", "B"], [82, 87]):\n    print(name, score)',
                  exampleOutput: "1 0.1\n2 0.01\nA 82\nB 87",
                  beginnerGotcha:
                        "Duyệt xong một lần (hoặc gọi `list(pairs)` xong) thì lần duyệt thứ hai sẽ rỗng `[]`; muốn giữ lại nhiều lần hãy lưu vào `list(...)`.",
                  realWorldLink:
                        "Mở khóa `enumerate(group_order, start=1)` (`income` C18), `enumerate(tuning_lrs, 1)` (`us` C28), `zip(bars, f1_scores)` (`us` C40) và `zip(x, y)` (`us` C45).",
            },
            {
                  id: "u-0-3-4",
                  unitCode: "0.3.4",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Dictionary cơ bản, Dict lồng nhau & .keys() / .items()",
                  signature:
                        'd["k"] = v | nested[col][code] = val | for k, v in d.items(): ...',
                  meaning: '`list` chỉ tra cứu bằng số thứ tự `0, 1, 2`. Khi muốn tra cứu tức thì bằng tên hoặc mã có ý nghĩa (như `"SEX"` → bảng giải mã giới tính, `1` → `"Male"`), ta dùng **`dict` (từ điển)** lưu các cặp `key: value` trong ngoặc nhọn `{...}`.\n• **Đọc, ghi & kiểm tra khóa:** `d[key]` lấy giá trị theo khóa; `d[key] = val` thêm cặp mới hoặc ghi đè nếu `key` đã có; `key in d` kiểm tra khóa có tồn tại trong `dict` hay không (`True`/`False`).\n• **Dict lồng nhau (nested dict):** Giá trị của một khóa có thể là một `dict` con khác (như `dict_values["SEX"] = {}`), cho phép truy cập 2 tầng `d[khóa_ngoài][khóa_trong]`.\n• **Duyệt `dict`:** `.keys()` trả về một **view object** (`dict_keys`, không phải `list` nên không truy cập chỉ mục `d.keys()[0]` được; muốn thành danh sách thực thụ cần bọc `list(d.keys())`); `.items()` trả về từng cặp `(key, value)` để giải nén thẳng trong vòng `for`.',
                  why: 'Lưu bảng giải mã nhiều cấp như `dict_values["SEX"][1] = "Male"` và duyệt đồng thời cả khóa lẫn giá trị.',
                  dataMechanism:
                        '1. `dict_values = {"SEX": {}}` tạo dict ngoài có khóa `"SEX"` trỏ tới một dict con rỗng `{}`.\n2. `dict_values["SEX"][1] = "Male"` và `[2] = "Female"` điền 2 cặp vào dict con.\n3. `dict_values.keys()` trả về view object `dict_keys([\'SEX\'])`, nên bọc `list(dict_values.keys())` để chuyển thành danh sách `[\'SEX\']`.\n4. `for code, label in dict_values["SEX"].items():` lần lượt giải nén `(1, "Male")` và `(2, "Female")` → in `1 -> Male` và `2 -> Female`.',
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
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Truy xuất an toàn: .get() vs .setdefault()",
                  signature:
                        'd.get("k", default) vs d.setdefault("k", default)',
                  meaning: "Để tránh chương trình sập vì `KeyError` khi đọc một khóa có thể vắng mặt trong `dict`, Python cung cấp 2 phương thức an toàn:\n• **`d.get(key, default)` (chỉ đọc):** Nếu `key` có trong `d` → trả về giá trị tương ứng; nếu thiếu → trả về `default` và **giữ nguyên `d` không thay đổi**.\n• **`d.setdefault(key, default)` (đọc + tự tạo nếu thiếu):** Nếu `key` đã có → trả về giá trị đang có; nếu thiếu → **ghi thêm `key: default` vào `d`** rồi trả về chính `default` đó.",
                  why: "Đọc cấu hình tùy chọn an toàn không sợ `KeyError` (`.get`), hoặc tự khởi tạo thùng chứa rỗng `[]`/`{}` trong `dict` ngay lần đầu gặp khóa mới (`.setdefault`).",
                  dataMechanism:
                        '1. `cfg = {"lr": 0.001}`.\n2. `cfg.get("epochs", 10)` không thấy `"epochs"` nên trả `10`, nhưng `cfg` vẫn giữ nguyên `{\'lr\': 0.001}`.\n3. `buf = cfg.setdefault("tags", [])` thấy thiếu `"tags"` nên tạo `"tags": []` trong `cfg` và trả về chính chiếc `list` vừa gắn vào khóa `"tags"` đó.\n4. `buf.append("baseline")` thêm `"baseline"` vào chiếc `list` chung đó → `cfg` thành `{\'lr\': 0.001, \'tags\': [\'baseline\']}` (cơ chế dùng chung vùng nhớ sẽ học kỹ ở bài `0.3.6`).',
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
                  id: "u-0-3-4d",
                  unitCode: "0.3.4d",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Cập nhật, Xóa & Duyệt Giá trị Dict (.values, .pop, .update, del, dict())",
                  signature:
                        'dict(pairs) | d.update(other) | d.pop(k, default) | d.values() | del d[k]',
                  meaning: "Ngoài tra cứu khóa an toàn bằng `.get`, `dict` có bộ công cụ khởi tạo, gộp và xóa cặp khóa–giá trị:\n• **`dict(...)`:** khởi tạo từ danh sách cặp `(key, val)` như `dict([(\"a\", 1), (\"b\", 2)])` hoặc `dict(enumerate(names))` (từ Python 3.7+, `dict` **giữ nguyên thứ tự chèn**).\n• **`d.update(other)`:** gộp thêm hoặc **ghi đè** các cặp khóa–giá trị từ `other` vào `d` tại chỗ.\n• **`d.pop(k, default)` & `del d[k]`:** `.pop(k)` xóa khóa `k` và **trả về giá trị** (truyền `default` để không lỗi `KeyError` khi thiếu); `del d[k]` xóa thẳng khóa `k`.\n• **`d.values()` & `len(d)`:** `.values()` trả về tất cả giá trị trong `d`; `len(d)` trả về số lượng khóa hiện có.",
                  why: "Trộn cấu hình mặc định với cấu hình người dùng bằng `.update()`, trích xuất sạch khóa tạm bằng `.pop()` và hiểu `dict(enumerate(...))`.",
                  dataMechanism:
                        '`d = dict([("a", 1), ("b", 2)])` tạo `{\'a\': 1, \'b\': 2}`; `d.update({"b": 20, "c": 3})` ghi đè `"b"` thành `20` và thêm `"c": 3`; `d.pop("c")` xóa `"c"` trả `3`; `del d["a"]` xóa `"a"`, còn lại `len(d) == 1` với `list(d.values()) == [20]`.',
                  exampleFromNotebook:
                        'd = dict([("a", 1), ("b", 2)])\nd.update({"b": 20, "c": 3})\nval_c = d.pop("c")\ndel d["a"]\nprint(val_c, len(d), list(d.values()), d)',
                  exampleOutput: "3 1 [20] {'b': 20}",
                  beginnerGotcha:
                        "Gọi `d.pop(\"missing\")` không có đối số dự phòng sẽ báo `KeyError` — hãy viết `d.pop(\"missing\", None)` giống `.get`. Lưu ý `d.update(...)` trả về `None`, không gán lại vào biến.",
                  realWorldLink:
                        "Mở khóa `dict(enumerate(CLASS_NAMES))` (`us` C6) và trộn cấu hình tham số hàm.",
            },
            {
                  id: "u-0-3-4c",
                  unitCode: "0.3.4c",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Tính chất Hashable (Điều kiện làm key của dict)",
                  signature:
                        'hash("SEX") | hash((1, 2)) | {[1, 2]: "err"} -> TypeError',
                  meaning: "Để `dict` tìm khóa cực nhanh dù chứa hàng triệu cặp, Python dùng `hash(x)` biến khóa thành một **mã số nguyên cố định** chỉ tới đúng ngăn nhớ trong RAM.\n• **Hashable (băm được):** Giá trị băm và phép so sánh `==` không đổi sau khi đưa vào `dict` — với kiểu có sẵn, đó là kiểu **bất biến** (`int`, `float`, `str`, `bool`, `None` và `tuple` chỉ chứa phần tử bất biến).\n• **Unhashable (không băm được):** Kiểu **mutable** như `list`, `dict`, `set` có thể đổi nội dung nên bị tắt `hash` (đưa làm key `dict` hay phần tử `set` sẽ báo `TypeError`).",
                  why: "Biết ngay tại sao có thể dùng `(row, col)` (`tuple`) làm khóa cho `dict`, còn `[row, col]` (`list`) thì không.",
                  dataMechanism:
                        '`coord_map = {(0, 1): "top-right", "status": "ok"}` hợp lệ vì `(0, 1)` và `"status"` đều hashable; `isinstance(hash("status"), int)` trả `True`. Thử `{[0, 1]: "err"}` văng `TypeError: unhashable type: \'list\'`.',
                  exampleFromNotebook:
                        'coord_map = {(0, 1): "top-right", "status": "ok"}\nprint(coord_map[(0, 1)], isinstance(hash("status"), int))',
                  exampleOutput: "top-right True",
                  beginnerGotcha:
                        "Một `tuple` như `([1, 2], 3)` tuy bên ngoài là `tuple` nhưng chứa `list` mutable bên trong nên **vẫn không hashable** và không làm key `dict` được.",
                  advancedNote:
                        "Trong Python, `1 == 1.0 == True` và chúng có cùng `hash`, nên trong cùng một `dict`, khóa `1` và `True` sẽ khớp cùng một chỗ và ghi đè lẫn nhau. Ngoài ra `hash(str)` được ngẫu nhiên hóa theo phiên chạy Python nên không cố định giữa các lần chạy.",
                  realWorldLink:
                        "Giải thích triệt để lỗi `TypeError: unhashable type` khi dùng khóa sai kiểu cho `dict` hoặc `set` (`income` C19).",
            },
            {
                  id: "u-0-3-5",
                  unitCode: "0.3.5",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "set (Khử trùng lặp & Phép toán tập hợp)",
                  signature: "empty = set() | A - B | A & B | A | B",
                  meaning: "Khi cần lọc bỏ trùng lặp hoặc đối chiếu hai nhóm phần tử nhanh chóng:\n• **`set` (tập hợp):** Lưu phần tử **duy nhất**, **không có thứ tự/chỉ mục**, mọi phần tử phải **hashable**.\n• **Tạo & Thêm (`set()`, `.add(x)`):** Viết `{11, 21}` khi có sẵn phần tử, `set(...)` để ép kiểu hoặc tạo tập rỗng `set()`, và `s.add(x)` để thêm phần tử.\n• **Kiểm tra & Phép toán tập hợp:** `x in my_set` kiểm tra thuộc tính (`O(1)`). Hiệu `A - B` (có ở A, thiếu ở B), giao `A & B` (chung cả hai), hợp `A | B` (gộp cả hai).",
                  why: "Loại bỏ trùng lặp và tìm ngay mã lạ có trong dữ liệu nhưng thiếu trong từ điển chuẩn bằng phép hiệu tập hợp.",
                  dataMechanism:
                        '`empty = set()` rỗng (`len == 0`). `actual = set([11, 21, 11, 99])` khử trùng còn `{11, 21, 99}`; `11 in known` là `True`. `actual - known → {99}`, `actual & known → {11, 21}`, `actual | known → {11, 21, 99}`.',
                  exampleFromNotebook:
                        'empty = set()\nactual = set([11, 21, 11, 99])\nknown = {11, 21}\nprint("empty len:", len(empty), "| in:", 11 in known)\nprint("diff:", actual - known, "inter:", sorted(actual & known), "union:", sorted(actual | known))',
                  exampleOutput: "empty len: 0 | in: True\ndiff: {99} inter: [11, 21] union: [11, 21, 99]",
                  beginnerGotcha:
                        "Viết `{}` tạo ra **`dict` rỗng**, KHÔNG phải `set` rỗng (`{}.add(1)` báo `AttributeError`). Muốn tạo `set` rỗng bắt buộc viết `set()`. Ngoài ra `set` không có thứ tự nên `s[0]` báo `TypeError`.",
                  realWorldLink:
                        'Mở khóa kiểm tra mã ngành `FOD1P` lạ: `set(df[col].dropna().unique()) - set(table["raw_code"])` (`income` C19).',
            },
            {
                  id: "u-0-3-6",
                  unitCode: "0.3.6",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Mô hình bộ nhớ: Mutable vs Immutable & Tham chiếu biến",
                  signature:
                        "b = a (trỏ cùng vùng nhớ) | str/tuple (immutable) vs list/dict (mutable)",
                  meaning: "Ở bài `0.1.1` ta biết biến là nhãn dán trỏ tới đối tượng trong RAM. Khi gán `b = a`, Python **không sao chép dữ liệu** mà chỉ dán thêm nhãn `b` trỏ tới **cùng một đối tượng** với `a`. Kết quả khi sửa đổi phụ thuộc vào bản chất của đối tượng đó:\n• **Immutable (bất biến):** `int`, `float`, `str`, `tuple` không thể sửa nội dung tại chỗ; phép biến đổi luôn tạo đối tượng mới (nên `y = x; y = y + 1` chỉ dời nhãn `y` sang đối tượng mới, `x` không đổi).\n• **Mutable (khả biến):** `list`, `dict`, `set` cho phép thêm/xóa/sửa trực tiếp nội dung bên trong cùng vùng nhớ đó — nên mọi nhãn khác đang trỏ chung vào nó đều thấy sự thay đổi!",
                  why: "Giải thích vì sao sửa phần tử của `b` sau khi gán `b = a` lại làm `a` bị đổi theo dù ta không hề đụng vào biến `a`.",
                  dataMechanism:
                        "1. Nhánh **immutable**: `x = 10`, `y = x` cùng trỏ tới số `10`; khi chạy `y += 1`, vì `int` bất biến nên Python tạo số `11` mới và dời nhãn `y` sang `11`, còn `x` giữ nguyên `10` (`x is y` là `False`).\n2. Nhánh **mutable**: `a = [1, 2]`, `b = a` cùng trỏ vào một đối tượng list duy nhất trong RAM.\n3. `b.append(3)` sửa trực tiếp đối tượng list chung thành `[1, 2, 3]` → cả `a` và `b` đều thấy `[1, 2, 3]` (`a is b` là `True`).",
                  exampleFromNotebook:
                        'x = 10\ny = x\ny += 1\na = [1, 2]\nb = a\nb.append(3)\nprint("immutable:", x, y, x is y)\nprint("mutable a:", a, "b:", b, "same:", a is b)',
                  exampleOutput: "immutable: 10 11 False\nmutable a: [1, 2, 3] b: [1, 2, 3] same: True",
                  beginnerGotcha:
                        "Viết `b = a` rồi sửa `b[0] = 99` sẽ làm đổi cả `a[0]` vì chung vùng nhớ; phép `b += [3]` trên `list` cũng sửa trực tiếp tại chỗ chứ không tạo list mới.",
                  realWorldLink:
                        "Giải thích bản chất tham chiếu trước khi làm việc với bản sao bảng dữ liệu (`income` C6, C7).",
            },
            {
                  id: "u-0-3-6b",
                  unitCode: "0.3.6b",
                  stageOrder: 0,
                  lessonGroup: "0.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Sao chép dữ liệu: Shallow copy (.copy()) vs Deep copy (copy.deepcopy())",
                  signature: "shallow = a.copy() vs deep = copy.deepcopy(a)",
                  meaning: "Khi muốn tách bản sao độc lập cho `list`/`dict` để không làm hỏng bản gốc, ta có 2 mức sao chép (dùng lệnh `import copy` để nạp bộ công cụ `copy` có sẵn của Python):\n• **Bản sao nông — `a.copy()` (Shallow copy):** Tạo một lớp vỏ ngoài mới, nhưng các `list`/`dict` con lồng bên trong **vẫn trỏ chung vùng nhớ** với bản gốc.\n• **Bản sao sâu — `copy.deepcopy(a)` (Deep copy):** Sao chép đệ quy toàn bộ mọi tầng lồng bên trong, tạo ra các đối tượng con hoàn toàn mới và tách rời 100% khỏi bản gốc.",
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
                  term: "Định nghĩa Hàm (def) & Giá trị trả về (return vs print())",
                  signature: "def double(n): return n * 2 | res = double(5)",
                  meaning: "Thay vì chép lại cùng một phép tính `x * 2` ở 5 chỗ khác nhau, **Hàm (`def`)** đóng gói đoạn code vào một tên duy nhất để tái sử dụng.\n• **Cấu trúc `def double(n):`:** `n` là biến chờ nhận đầu vào; các dòng **thụt lề** bên dưới là **thân hàm**.\n• **Định nghĩa vs Gọi hàm:** khi Python đọc `def double(n):`, nó chỉ **ghi nhớ** hàm chứ **chưa chạy** thân hàm; thân hàm chỉ chạy khi gọi `double(5)`.\n• **`return` vs `print()`:** `return` gửi giá trị kết quả về chỗ gọi để lưu vào biến/tính tiếp; `print()` chỉ hiện chữ ra màn hình (hàm thiếu `return` mặc định trả về `None`).",
                  why: "Giúp gom đoạn code lặp lại vào một nơi duy nhất để dễ sửa và hiểu rõ sự khác biệt giữa hiển thị kết quả (`print`) với trả kết quả cho code phía sau (`return`).",
                  dataMechanism:
                        "1. `def double(n):` lưu hàm vào RAM (chưa chạy).\n2. `a = double(5)` gán `n = 5`, tính `10`, rồi `return 10` gửi kết quả về thay cho `double(5)` → `a = 10`.\n3. `b = show(5)` chỉ in `In: 10`, không có `return` nên `b = None`.",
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
                  term: "Tham số (Parameter), Mặc định & Đối số (Positional vs Keyword)",
                  signature:
                        'def greet(name, punct="!"): ... | greet("An") | greet("An", "?") | greet(punct=".", name="An")',
                  meaning: 'Khi truyền dữ liệu vào hàm, ta cần phân biệt hai khái niệm:\n• **Parameter (tham số)** là biến chờ khai báo ở dòng `def` (`name`, `punct`); **Argument (đối số)** là giá trị thật truyền vào lúc gọi hàm (`"An"`, `"?"`).\nKhi hàm có nhiều tham số như `def greet(name, punct="!"):`, Python ghép đối số vào tham số theo 3 cách:\n• **Default value (giá trị mặc định):** `punct="!"` nghĩa là nếu lúc gọi không truyền giá trị cho `punct`, Python tự lấy `"!"`.\n• **Positional argument (đối số vị trí):** truyền giá trị không ghi tên; Python đếm theo thứ tự từ trái sang phải.\n• **Keyword argument (đối số có tên):** ghi rõ `tên_tham_số=giá_trị`; Python ghép đúng theo tên nên đổi thứ tự vẫn chạy đúng.',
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
                        '1. Lúc chạy `def add_bad(x, buf=[]):`: Python tạo 1 list rỗng `L = []` gắn làm mặc định cho `buf`.\n2. `a = add_bad(1)` (thiếu `buf`): `.append(1)` sửa `L` thành `[1]`, trả `L` cho `a`.\n3. `b = add_bad(2)` (thiếu `buf`): Python dùng lại chính `L` đang có `[1]`, `.append(2)` sửa `L` thành `[1, 2]`, trả `L` cho `b`. Vì `a` và `b` cùng trỏ tới `L`, nên `a` cũng là `[1, 2]` và `a is b` là `True`.\n4. Với `add_safe(x, buf=None)`: cả hai lần gọi đều thấy `buf is None` nên mỗi lần tạo một `list` `[]` mới độc lập → in `safe: [1] [2]`.',
                  exampleFromNotebook:
                        'def add_bad(x, buf=[]):\n    buf.append(x)\n    return buf\n\na = add_bad(1)\nb = add_bad(2)\nprint("a:", a, "| b:", b, "| same:", a is b)\n\ndef add_safe(x, buf=None):\n    if buf is None:\n        buf = []\n    buf.append(x)\n    return buf\n\nprint("safe:", add_safe(1), add_safe(2))',
                  exampleOutput: "a: [1, 2] | b: [1, 2] | same: True\nsafe: [1] [2]",
                  beginnerGotcha:
                        "Bẫy này xảy ra với mọi kiểu mutable dùng làm mặc định (`list` `[]`, `dict` `{}`, `set()`), không riêng gì `list`! Khi kiểm tra trong `add_safe`, hãy viết `if buf is None:` thay vì `if not buf:`, vì nếu người dùng cố tình truyền vào một list rỗng `buf=[]`, `if not buf:` sẽ lầm tưởng chưa truyền và tạo list mới đè mất.",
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
                  term: "Phạm vi biến (Local vs Global) & từ khóa global",
                  signature:
                        "total = 10 (module scope) | def f(): total = 5 (local) | global total",
                  meaning:
                        "**Scope (phạm vi tên)** là vùng code nơi một tên biến tồn tại và có thể được tra cứu.\n• **Biến Local:** tên được tạo bên trong một lần gọi hàm và chỉ sống trong phạm vi hàm đó; hai hàm khác nhau có biến Local trùng tên `total` hoàn toàn không đè lên nhau.\n• **Biến Global (Module scope):** tên như `total = 10` nằm ở ngoài mọi hàm (cấp file). Hàm có thể **đọc** biến này nếu bên trong hàm không tự định nghĩa biến Local trùng tên.\n• **Từ khóa `global total`:** khi thực sự muốn hàm **gán đổi** trực tiếp giá trị biến nằm ngoài hàm (ví dụ `total += step`), phải khai báo `global total` ở đầu thân hàm.",
                  why: "Giữ các hàm độc lập không vô tình làm hỏng biến của nhau, đồng thời biết cách đọc hoặc cập nhật biến dùng chung khi thực sự cần.",
                  dataMechanism:
                        "1. **Hai hàm độc lập:** `first()` tạo `total = 5` riêng, `second()` tạo `total = 20` riêng → không đè nhau.\n2. **Đọc trực tiếp Global vs Local che khuất Global:** `total = 10` ở ngoài; `read_global()` không gán `total` bên trong nên đọc trực tiếp `10` từ Global, còn `demo_local()` gán `total = 99` chỉ tạo biến Local mới trong hàm và giữ nguyên `total = 10` bên ngoài.\n3. **Dùng `global`:** `bump_global(5)` khai báo `global total` rồi cộng `5` → biến `total` bên ngoài đổi từ `10` thành `15`.",
                  exampleFromNotebook:
                        'def first():\n    total = 0\n    total += 5\n    return total\n\ndef second():\n    total = 0\n    total += 20\n    return total\n\ntotal = 10\ndef read_global():\n    return total\n\ndef demo_local():\n    total = 99\n    return total\n\ndef bump_global(step):\n    global total\n    total += step\n\nprint("first/second:", first(), second())\nprint("read/local/global:", read_global(), demo_local(), total)\nbump_global(5)\nprint("after bump_global:", total)',
                  exampleOutput:
                        "first/second: 5 20\nread/local/global: 10 99 10\nafter bump_global: 15",
                  beginnerGotcha:
                        "Lạm dụng `global` khiến hàm phụ thuộc ngầm vào biến bên ngoài và rất khó kiểm soát. Thông thường nên truyền giá trị qua parameter và trả kết quả bằng `return`.",
                  realWorldLink:
                        "Nền tảng kiểm soát phạm vi biến trước khi học bẫy `UnboundLocalError` và viết chương trình nhiều hàm.",
            },
            {
                  id: "u-0-4-2c",
                  unitCode: "0.4.4b",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Bẫy UnboundLocalError: Python phân loại Local như thế nào?",
                  signature:
                        "def update(): print(total); total = 5  -> UnboundLocalError",
                  meaning:
                        "Một lỗi rất dễ làm người mới bất ngờ: biến `total = 10` đã có sẵn ở ngoài hàm, nhưng khi vào hàm chỉ viết thêm `total = 5` ở cuối thì dòng `print(total)` ở trên lại báo **`UnboundLocalError`**!\n• **Cơ chế phân loại biến Local trước khi chạy:** Trước khi thực thi thân hàm `update()`, Python đọc lướt toàn bộ thân hàm đó; vì nhìn thấy phép gán `total = 5`, Python đánh dấu tên `total` là **biến Local trong toàn bộ thân hàm đó** (trừ khi bạn khai báo `global total`), không chỉ tính từ dòng gán trở xuống.\n• **Vì sao báo lỗi:** Lúc chạy `print(total)`, Python tìm biến Local `total`, nhưng dòng `total = 5` chưa chạy tới nên biến Local chưa có giá trị → ném `UnboundLocalError` thay vì lấy `10` ở ngoài.",
                  why: "Biết vì sao Python không tự nhảy ra ngoài lấy biến Global khi trong hàm có gán cùng tên, và biết cách sửa bằng truyền tham số hoặc `global`.",
                  dataMechanism:
                        "Đoạn code gây lỗi:\n`total = 10`\n`def bad_update():`\n`    print(total)  # lỗi! total đã bị gắn nhãn Local cả hàm`\n`    total = 5`\nCách sửa sạch (không sửa biến ngoài): truyền `current` vào hàm và trả về giá trị mới qua `return`.",
                  exampleFromNotebook:
                        'total = 10\ndef safe_update(current, new_val):\n    print("reading param:", current)\n    current = new_val\n    return current\n\nafter = safe_update(total, 5)\nprint("after:", after, "| outer total:", total)',
                  exampleOutput: "reading param: 10\nafter: 5 | outer total: 10",
                  beginnerGotcha:
                        "Lỗi này xảy ra với cả lệnh viết tắt `total += 1` (vì `total += 1` thực chất đọc `total` cũ rồi gán lại vào `total`!) nếu thiếu `global total` hoặc không truyền qua tham số.",
                  realWorldLink:
                        "Tránh lỗi `UnboundLocalError` khi đếm bước hoặc cập nhật trạng thái trong hàm.",
            },
            {
                  id: "u-0-4-3",
                  unitCode: "0.4.5",
                  stageOrder: 0,
                  lessonGroup: "0.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đệ quy nhập môn (Recursion, Base Case & Call Stack)",
                  signature:
                        "def sum_to(n): if n <= 0: return 0; return n + sum_to(n - 1)",
                  meaning: 'Thay cho vòng `for`, **Đệ quy (Recursion)** giải bài toán bằng cách chia thành phần hiện tại ghép với chính hàm đó trên bài toán nhỏ hơn (`sum_to(3) = 3 + sum_to(2)`):\n• **Base Case (điều kiện dừng):** trường hợp nhỏ nhất có đáp án ngay, không gọi lại nữa (`n <= 0` trả `0`).\n• **Recursive Case (bước gọi lại):** gọi lại hàm với bài toán thu nhỏ (`sum_to(n - 1)`) tiến về Base Case.\n• **Call Stack (ngăn xếp lời gọi):** mỗi lượt gọi giữ một khung nhớ Local riêng cho giá trị `n` của lượt đó; khi chạm Base Case, Python trả kết quả ngược từ lượt trong cùng ra ngoài.',
                  why: "Giúp biểu diễn tự nhiên các bài toán mà bước lớn được định nghĩa ngay từ phiên bản nhỏ hơn của chính nó (như tính giai thừa, duyệt thư mục nhiều tầng).",
                  dataMechanism:
                        "`sum_to(3)` mở khung `n=3` chờ `3 + sum_to(2)` → khung `n=2` chờ `2 + sum_to(1)` → khung `n=1` chờ `1 + sum_to(0)` → `sum_to(0)` chạm Base Case trả `0`. Trả ngược: `1+0=1 → 2+1=3 → 3+3=6`.",
                  exampleFromNotebook:
                        'def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint("sum_to(3) =", sum_to(3))\nprint("sum_to(4) =", sum_to(4))',
                  exampleOutput: "sum_to(3) = 6\nsum_to(4) = 10",
                  beginnerGotcha:
                        "Có 2 lỗi kinh điển:\n1. Thiếu Base Case hoặc quên thu nhỏ bài toán (viết `sum_to(n)` thay vì `sum_to(n - 1)`) làm đầy Call Stack và báo `RecursionError: maximum recursion depth exceeded` (mặc định ~1000 tầng).\n2. Quên chữ `return` trước `n + sum_to(n - 1)` làm hàm trả về `None` và gây `TypeError`.",
                  realWorldLink:
                        "Nền tảng tư duy phân rã bài toán và duyệt cấu trúc cây quyết định (`income` C39) hoặc thư mục lồng nhiều cấp.",
            },
            {
                  id: "u-0-4-2b",
                  unitCode: "0.4.6",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Kiểm tra giả định nội bộ với assert",
                  signature: 'assert điều_kiện, "thông báo lỗi"',
                  meaning: "Khi lập trình, ta thường ngầm tin rằng một điều kiện chắc chắn đúng (ví dụ điểm số phải `>= 0` hoặc danh sách không được rỗng) — điều kiện ta tin là đúng đó gọi là **giả định**, và `assert` là lệnh **khẳng định giả định** ngay trong code.\n• Nếu điều kiện đúng (`True`): chương trình đi tiếp bình thường, không làm gì thêm.\n• Nếu điều kiện sai (`False`): Python dừng ngay lập tức và phát sinh lỗi `AssertionError` kèm thông báo giải thích.\n• **Dùng đúng mục đích:** `assert` chỉ dùng kiểm tra giả định nội bộ lúc phát triển/kiểm thử (còn kiểm tra dữ liệu đầu vào từ người dùng hay file ngoài sẽ dùng `if` kết hợp chủ động báo lỗi ở bài `0.4.9`).",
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
                  id: "u-0-4-3b",
                  unitCode: "0.4.7",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  term: "Đọc thông báo lỗi (Traceback) trong Python",
                  signature: "Traceback (most recent call last): File ..., line ... -> LoaiLoi: mo ta",
                  meaning:
                        "Khi code gặp lỗi và dừng, Python in ra một đoạn gọi là **Traceback** (dấu vết lời gọi). Người mới thường hoảng khi thấy nhiều dòng chữ đỏ, nhưng thực ra đọc Traceback rất đơn giản nếu đọc **từ dưới lên trên**:\n• **Dòng cuối cùng (quan trọng nhất):** cho biết **Tên loại lỗi** (`ValueError`, `NameError`, `TypeError`, `IndexError`,...) kèm mô tả ngắn gọn nguyên nhân.\n• **Các dòng `File ..., line N, in ten_ham` ngay phía trên:** chỉ chính xác **tên file** và **số dòng** đang chạy lúc lỗi xảy ra.\n• **Vì sao nhiều dòng `File ...`?** Nếu hàm A gọi hàm B rồi B bị lỗi, Python liệt kê theo thứ tự từ điểm gọi ngoài cùng xuống tới dòng gây lỗi trực tiếp ở cuối cùng (`most recent call last`).",
                  why: "Giúp bạn tự định vị chính xác lỗi nằm ở dòng nào và lỗi thuộc loại gì thay vì đoán mò.",
                  dataMechanism:
                        'Ví dụ một Traceback thu gọn:\n`Traceback (most recent call last):`\n`  File "app.py", line 5, in <module>`\n`    val = int("abc")`\n`ValueError: invalid literal for int() with base 10: \'abc\'`\n→ Đọc dòng cuối: lỗi là `ValueError` vì `"abc"` không đổi sang số nguyên được; nhìn lên trên: xảy ra tại `line 5` file `app.py`.',
                  exampleFromNotebook:
                        'def parse_count(text):\n    # Neu truyen "abc", traceback se chi vao dong int(text)\n    return int(text)\n\nprint(parse_count("42"))',
                  exampleOutput: "42",
                  beginnerGotcha:
                        "Với lỗi cú pháp (`SyntaxError`), đôi khi nguyên nhân thật (như quên đóng ngoặc `)` hay thiếu dấu `:`) nằm ở **ngay dòng phía trên** dòng có mũi tên `^` chỉ tới.",
                  realWorldLink:
                        "Kỹ năng chẩn đoán lỗi đầu tiên trước khi bọc `try / except` để xử lý ngoại lệ ở bài kế tiếp.",
            },
            {
                  id: "u-0-4-4",
                  unitCode: "0.4.8",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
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
                  unitCode: "0.4.9",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Chủ động báo lỗi với raise (ValueError)",
                  signature: 'if age < 0: raise ValueError("age cannot be negative")',
                  meaning: "`try / except` dùng để **đón bắt** lỗi phát sinh; nhưng nhiều khi chính hàm của bạn nhận phải dữ liệu đầu vào vô lý (kiểu số `int` thì đúng, nhưng giá trị tuổi lại là `-5`). Nếu cứ âm thầm chạy tiếp sẽ gây sai lệch kết quả.\n• **`ValueError`:** Là loại ngoại lệ chuẩn của Python dùng khi kiểu dữ liệu hợp lệ nhưng **giá trị không hợp lệ**.\n• **Từ khóa `raise`:** Chủ động ném ra ngoại lệ ngay lập tức, dừng hàm hiện tại và truyền thông báo lỗi về cho nơi gọi hàm xử lý (bằng `try / except`).\n• **`except ValueError as err:`:** Khi đón bắt ngoại lệ, thêm `as err` để hứng chính đối tượng lỗi vừa xảy ra vào biến `err`, giúp đọc hoặc in ra nội dung thông báo lỗi.\n• **Khác với `assert`:** `raise` luôn luôn chạy kể cả khi bật cờ tối ưu `python -O`, nên là cách chuẩn để chặn dữ liệu đầu vào sai.",
                  why: "Ngăn dữ liệu vô lý gây sai lệch kết quả âm thầm và trả thông báo lỗi rõ ràng về cho nơi gọi hàm.",
                  dataMechanism:
                        '1. `validate_age(20)`: `20 < 0` là `False` → trả về `20` → in `valid: 20`.\n2. `validate_age(-5)`: `-5 < 0` là `True` → chạy `raise ValueError("age cannot be negative")` → thoát hàm ngay, nhảy vào `except ValueError as err:` ở bên ngoài → in `caught: age cannot be negative`.',
                  exampleFromNotebook:
                        'def validate_age(age):\n    if age < 0:\n        raise ValueError("age cannot be negative")\n    return age\n\ntry:\n    print("valid:", validate_age(20))\n    validate_age(-5)\nexcept ValueError as err:\n    print("caught:", err)',
                  exampleOutput:
                        "valid: 20\ncaught: age cannot be negative",
                  beginnerGotcha:
                        "Quên từ khóa `raise` mà chỉ viết `ValueError(\"msg\")` sẽ chỉ tạo một đối tượng lỗi rồi bỏ đi chứ không hề dừng hàm! Tuyệt đối không dùng `assert` thay `raise` để kiểm tra dữ liệu người dùng.",
                  realWorldLink:
                        "Mở khóa `raise ValueError(...)` (`income` C19) để chặn mã nghề nghiệp lạ ngay lúc nạp dữ liệu.",
            },
            {
                  id: "u-0-4-4d",
                  unitCode: "0.4.9b",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Nhánh else & finally trong khối try / except",
                  signature:
                        "try: ... except ...: ... else: ... finally: ...",
                  meaning: "Ngoài `try` và `except`, khối bắt lỗi còn có 2 nhánh tùy chọn giúp tách rạch ròi logic thành công và bước dọn dẹp:\n• **`else:`** **chỉ chạy khi khối `try` hoàn thành suôn sẻ mà KHÔNG có lỗi nào** (giúp giữ khối `try` thật nhỏ, chỉ bọc đúng dòng dễ lỗi thay vì vô tình bắt nhầm lỗi từ code xử lý phía sau).\n• **`finally:`** **luôn luôn chạy** ở cuối cùng trong mọi tình huống — dù `try` thành công hay bị nhảy vào `except` — rất hữu ích cho công việc dọn dẹp (như đóng kết nối hoặc ghi nhận kết thúc).",
                  why: "Tránh bọc quá nhiều code vào `try` và bảo đảm bước dọn dẹp tài nguyên luôn được thực thi.",
                  dataMechanism:
                        "• `safe_div(10, 2)`: `10 // 2 = 5` không lỗi → bỏ qua `except` → chạy `else` (in `OK: 5`) → chạy `finally` (in `Done`).\n• `safe_div(10, 0)`: `10 // 0` gây `ZeroDivisionError` → nhảy vào `except` (in `Error: div by 0`) → bỏ qua `else` → vẫn chạy `finally` (in `Done`).",
                  exampleFromNotebook:
                        'def safe_div(a, b):\n    try:\n        res = a // b\n    except ZeroDivisionError:\n        print("Error: div by 0")\n    else:\n        print("OK:", res)\n    finally:\n        print("Done")\n\nsafe_div(10, 2)\nsafe_div(10, 0)',
                  exampleOutput:
                        "OK: 5\nDone\nError: div by 0\nDone",
                  beginnerGotcha:
                        "Nhầm `else:` của `try` với `finally:`: `else:` chỉ chạy khi **không có lỗi**, còn `finally:` chạy trong **mọi trường hợp** (kể cả khi có lỗi hoặc gặp `return` sớm).",
                  realWorldLink:
                        "Nền tảng xử lý ngoại lệ an toàn trước khi học Context Manager `with` tự động dọn dẹp tài nguyên.",
            },
            {
                  id: "u-0-4-4e",
                  unitCode: "0.4.9c",
                  stageOrder: 0,
                  lessonGroup: "0.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Phân cấp Lỗi (Exception vs BaseException), Bắt nhiều lỗi & Ném lại (raise)",
                  signature:
                        "except (ValueError, TypeError) as err: | except Exception: | raise",
                  meaning: "Không phải mọi lỗi trong Python đều ngang hàng nhau — chúng xếp thành **cây kế thừa** (sẽ học kỹ OOP ở GĐ 1):\n• **`BaseException`** là gốc trên cùng, bao gồm cả tín hiệu dừng hệ thống như `KeyboardInterrupt` (khi người dùng nhấn `Ctrl+C`) và `SystemExit`.\n• **`Exception`** nằm bên dưới `BaseException`, chứa toàn bộ lỗi chương trình thường gặp (`ValueError`, `TypeError`, `KeyError`, `ZeroDivisionError`, `FileNotFoundError`).\n• **Bắt nhiều loại lỗi:** Đặt bộ nhiều loại lỗi vào tuple `except (ValueError, TypeError) as err:` để xử lý cùng một cách gọn gàng.\n• **Ném lại lỗi (`raise` đứng một mình):** Bên trong khối `except`, viết `raise` không đối số để **ghi nhận log rồi đẩy tiếp nguyên lỗi gốc ra ngoài** thay vì nuốt lỗi.",
                  why: "Nếu viết `except:` trần (không ghi tên lỗi), bạn sẽ bắt nhầm cả `Ctrl+C` (`KeyboardInterrupt`) làm chương trình không dừng được! Luôn ghi rõ loại lỗi hoặc tối đa `except Exception:`.",
                  dataMechanism:
                        "`parse_pos(\"abc\")` gặp `ValueError` từ `int(\"abc\")`, `parse_pos(None)` gặp `TypeError` từ `int(None)` — cả hai đều lọt vào nhánh `except (ValueError, TypeError):` in `bad input`; còn `parse_pos(\"2\")` không lỗi trả `10 // 2 = 5`.",
                  exampleFromNotebook:
                        'def parse_pos(txt):\n    try:\n        n = int(txt)\n        if n <= 0:\n            raise ValueError("must be > 0")\n        return 10 // n\n    except (ValueError, TypeError):\n        return "bad input"\n\nprint(parse_pos("abc"), parse_pos(None), parse_pos("2"))',
                  exampleOutput: "bad input bad input 5",
                  beginnerGotcha:
                        "Tuyệt đối tránh viết `except:` trần hoặc `except Exception: pass` (nuốt lỗi im lặng), vì khi code hỏng thật bạn sẽ không thấy traceback nào để sửa.",
                  realWorldLink:
                        "Chuẩn xử lý lỗi Python Official Tutorial §8 và nền tảng cho tạo lớp lỗi tùy biến ở GĐ 1.",
            },
            {
                  id: "u-0-4-5c",
                  unitCode: "0.4.10",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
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
                  unitCode: "0.4.11",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Pathlib: Ghép đường dẫn & Tạo thư mục (Path, /, .mkdir)",
                  signature:
                        'Path("data") / "sub" | Path("a/b").mkdir(parents=True, exist_ok=True)',
                  meaning: "`Path` (từ `from pathlib import Path`, lấy công cụ `Path` từ thư viện chuẩn `pathlib`) biến đường dẫn thành một **đối tượng thông minh** thay vì chuỗi chữ bình thường.\n• **Toán tử `/`:** khi đứng cạnh `Path`, dấu `/` **không phải phép chia số học**, mà là phép nối thêm thư mục con hoặc tên file đúng chuẩn của từng hệ điều hành (Windows lẫn Linux).\n• **`.name` và `.parent`:** lấy tên mục cuối cùng và đường dẫn thư mục cha chứa nó.\n• **`.mkdir(parents=True, exist_ok=True)`:** tạo thư mục mới; `parents=True` tự tạo luôn các thư mục cha còn thiếu, `exist_ok=True` không báo lỗi nếu thư mục đã có sẵn.",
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
                  unitCode: "0.4.12",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc & Ghi File văn bản (open, File Object, r/w/a & encoding)",
                  signature:
                        'f = open(path, mode="r", encoding="utf-8") | f.write(...) | f.read() | f.close()',
                  meaning: '`open(path, mode="r", encoding=...)` mở một tệp trên đĩa và trả về một **File Object** (đối tượng kết nối để đọc/ghi dữ liệu và nhớ vị trí đang đọc). Nếu không truyền `mode`, Python **mặc định chọn `"r"`** (chỉ đọc).\n• **Mode `"w"` (write):** mở để ghi mới (tạo tệp nếu chưa có, **xóa trắng nội dung cũ** nếu tệp đã tồn tại).\n• **Mode `"a"` (append):** ghi nối thêm vào cuối tệp cũ.\n• **Mode `"r"` (read):** chỉ đọc; báo `FileNotFoundError` nếu tệp chưa tồn tại.\n• **`f.write(s)`:** ghi chuỗi `s` vào file và **không tự thêm ký tự xuống dòng** `\\n` (cần xuống dòng phải tự ghi `"\\n"`).\n• **`encoding="utf-8"` / `"utf-8-sig"`:** quy định bảng mã ký tự (`utf-8-sig` tự bỏ ký tự ẩn BOM ở đầu file CSV xuất từ Excel).\n• **Con trỏ đọc & EOF:** khi đọc `f.read()`, con trỏ di chuyển từ đầu đến cuối file (EOF), nên đọc tiếp lần 2 sẽ nhận chuỗi rỗng `""`. Sau khi dùng xong phải gọi `f.close()`.',
                  why: "Lưu kết quả lâu dài xuống ổ đĩa và đọc lại đúng chữ tiếng Việt không lỗi font.",
                  dataMechanism:
                        '1. `f = open("demo_log.txt", "w")` → tạo hoặc xóa trắng file → `f.write("A")` → file chứa `"A"` → `f.close()`.\n2. `f = open("demo_log.txt", "a")` → `f.write("B")` → nối cuối thành `"AB"` → `f.close()`.\n3. `f = open("demo_log.txt", "r")` → `f.read()` đọc `"AB"`, gọi tiếp `f.read()` lần 2 trả `""` (độ dài `0`, vì đã chạm EOF) → `f.close()`.',
                  exampleFromNotebook:
                        'f = open("demo_log.txt", "w", encoding="utf-8")\nf.write("A")\nf.close()\n\nf = open("demo_log.txt", "a", encoding="utf-8")\nf.write("B")\nf.close()\n\nf = open("demo_log.txt", "r", encoding="utf-8")\nprint("read 1:", f.read())\nprint("read 2 len:", len(f.read()))\nf.close()',
                  exampleOutput: "read 1: AB\nread 2 len: 0",
                  beginnerGotcha:
                        'Quên gọi `f.close()` sau khi ghi có thể làm dữ liệu vẫn kẹt trong bộ nhớ đệm chưa kịp đẩy xuống ổ đĩa. Còn mở tệp chưa tồn tại bằng `"r"` sẽ báo `FileNotFoundError`, khác với `"w"` tự tạo mới (và ghi đè mất sạch dữ liệu cũ nếu tệp đã có!).',
                  realWorldLink:
                        "Nền tảng bắt buộc trước khi dùng khối `with open(...)` ở bài kế tiếp và đọc dictionary CSV (`income` C8).",
            },
            {
                  id: "u-0-4-4b",
                  unitCode: "0.4.13",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Context Manager (with ... as ...): Tự động đóng File an toàn",
                  signature:
                        'with open(path, mode, encoding="utf-8") as f: ...',
                  meaning: "Ở bài trước, ta phải tự gọi `f.close()` sau khi `open()`. Nhưng nếu code ở giữa gặp lỗi, dòng `f.close()` bên dưới sẽ bị bỏ qua khiến file bị khóa hoặc rò rỉ tài nguyên (muốn an toàn phải bọc `try ... finally: f.close()` khá dài).\n**Context Manager (`with`)** giải quyết gọn vấn đề đó: `with open(...) as f:` mở file gắn vào biến `f` lúc vào khối thụt lề, và **tự động đóng file** ngay khi thoát khỏi khối thụt lề — kể cả khi bên trong có lỗi hay `return` sớm.\n• **Kiểm tra trạng thái `f.closed`:** thuộc tính `f.closed` có giá trị `False` khi file đang mở bên trong khối `with`, và chuyển sang `True` ngay khi thoát khỏi khối `with`.",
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
                  id: "u-0-4-6d",
                  unitCode: "0.4.13b",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc File theo dòng (for line in f, .readlines) & Tiện ích Path (.read_text, .glob)",
                  signature:
                        'for line in f: | f.readlines() | p.exists() | p.read_text() | p.write_text() | p.glob("*.txt")',
                  meaning: "Gọi `f.read()` nạp **toàn bộ tệp lớn** vào một chuỗi trong RAM nên dễ tràn bộ nhớ. Thay vào đó, Python hỗ trợ đọc từng dòng và thao tác nhanh qua `Path`:\n• **`for line in f:`** Đọc lần lượt **từng dòng** từ tệp đang mở mà không nạp cả tệp vào RAM (lưu ý mỗi `line` vẫn giữ dấu `\\n` ở cuối nên thường dùng `line.strip()`). Cần gom hết các dòng thành `list[str]` ngay thì dùng `f.readlines()`.\n• **Thao tác nhanh trên `Path`:** `p.exists()` kiểm tra tệp/thư mục tồn tại (`True`/`False`); `p.write_text(s, encoding=\"utf-8\")` và `p.read_text(encoding=\"utf-8\")` tự mở–ghi/đọc–đóng tệp ngắn gọn chỉ trong 1 dòng.\n• **Tìm tệp theo mẫu (`p.glob(\"*.txt\")`):** Liệt kê các đối tượng `Path` khớp mẫu trong thư mục `p`.",
                  why: "Đọc các tệp log/CSV dung lượng lớn tiết kiệm RAM (`for line in f`) và xử lý nhanh các tệp cấu hình nhỏ qua `Path`.",
                  dataMechanism:
                        "`p.write_text(\"line1\\nline2\\n\")` tự mở, ghi 2 dòng rồi đóng ngay. Khối `with open(p, \"r\") as f:` duyệt từng dòng bằng `for line in f:` thu `['line1', 'line2']`, sau đó `p.glob(\"*.txt\")` tìm thấy đúng tệp `log.txt` trong thư mục tạm.",
                  exampleFromNotebook:
                        'from pathlib import Path\nimport tempfile\nwith tempfile.TemporaryDirectory() as tmp:\n    p = Path(tmp) / "log.txt"\n    p.write_text("line1\\nline2\\n", encoding="utf-8")\n    lines = []\n    with open(p, "r", encoding="utf-8") as f:\n        for line in f:\n            lines.append(line.strip())\n    names = []\n    for item in Path(tmp).glob("*.txt"):\n        names.append(item.name)\n    print(p.exists(), lines, len(p.read_text(encoding="utf-8").splitlines()), sorted(names))',
                  exampleOutput: "True ['line1', 'line2'] 2 ['log.txt']",
                  beginnerGotcha:
                        "`p.glob(\"*.txt\")` chỉ quét **1 tầng thư mục hiện tại** (muốn quét đệ quy mọi thư mục con bên dưới phải dùng `p.rglob(\"*.txt\")`). Ngoài ra không nên dùng `p.read_text()` cho tệp nặng hàng trăm MB.",
                  realWorldLink:
                        "Tiền đề để quét tự động tệp `.wav`/`.pt` theo thư mục và xử lý dữ liệu lớn bằng iterator ở GĐ 1.",
            },
            {
                  id: "u-0-4-5b",
                  unitCode: "0.4.14",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Công cụ đường dẫn cổ điển: os.path (join, splitext, basename, exists)",
                  signature:
                        "os.path.join(...) | os.path.splitext(p) | os.path.basename(p) | os.path.exists(p)",
                  meaning: 'Trước khi có `pathlib`, Python dùng module `os.path` (nằm trong module `os`) để xử lý đường dẫn dạng chuỗi `str`:\n• `os.path.join(dir, file)`: ghép thư mục và tên file theo đúng dấu ngăn cách của hệ điều hành.\n• `os.path.splitext(p)`: tách phần tên gốc và phần đuôi mở rộng thành cặp `(stem, ext)`.\n• `os.path.basename(p)`: lấy tên file cuối cùng trong đường dẫn.\n• `os.path.exists(p)`: trả về `True`/`False` kiểm tra file hoặc thư mục có thật sự tồn tại trên ổ đĩa không.',
                  why: "Nhiều dự án và thư viện ML/DL vẫn dùng `os.path` để nối đường dẫn cache, tách đuôi `.wav` và kiểm tra file cache đã tồn tại chưa.",
                  dataMechanism:
                        '1. `p = os.path.join("fold1", "dog.wav")` → ghép thành `"fold1\\\\dog.wav"` trên Windows hoặc `"fold1/dog.wav"` trên Linux/macOS.\n2. `os.path.splitext(p)` tách thành `(stem, ".wav")` với `stem` đúng bằng `os.path.join("fold1", "dog")` (`True` trên mọi hệ điều hành).\n3. `os.path.basename(p)` trích `"dog.wav"`; `os.path.exists(p)` kiểm tra trên đĩa không có file này nên trả về `False`.',
                  exampleFromNotebook:
                        'import os\np = os.path.join("fold1", "dog.wav")\nstem, ext = os.path.splitext(p)\nname = os.path.basename(p)\nexists = os.path.exists(p)\nprint(stem == os.path.join("fold1", "dog"), "|", ext, "|", name, "|", exists)',
                  exampleOutput:
                        "True | .wav | dog.wav | False",
                  beginnerGotcha:
                        '`os.path.splitext("a.tar.gz")` chỉ tách ở dấu chấm **cuối cùng** thành `("a.tar", ".gz")`. Ngoài ra `os.path.join` trả về `str` thuần chứ không phải đối tượng `Path` nên không gọi được `.mkdir()`.',
                  realWorldLink:
                        "Mở khóa `os.path.join`, `os.path.exists`, `os.path.splitext` (`us` C13, C48, C49).",
            },
            {
                  id: "u-0-4-5d",
                  unitCode: "0.4.14b",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Biến môi trường hệ thống với os.environ.get",
                  signature: 'os.environ.get("KEY", default)',
                  meaning: '**Biến môi trường (Environment Variable)** là các cặp khóa–giá trị do hệ điều hành (Windows/Linux/Colab) lưu sẵn bên ngoài chương trình Python — ví dụ đường dẫn thư mục ứng dụng cục bộ (`LOCALAPPDATA`) hoặc khóa API bí mật.\n• **`os.environ`:** hoạt động giống một `dict` chứa toàn bộ biến môi trường của máy đang chạy.\n• **`"KEY" in os.environ`:** dùng toán tử `in` (giống trên `dict`) để kiểm tra tên biến môi trường `"KEY"` có tồn tại trên hệ thống hay không (`True`/`False`).\n• **`os.environ.get("KEY", default)`:** đọc an toàn biến `"KEY"`; nếu máy đó chưa đặt biến này (vd chạy trên Linux/Colab vốn không có `LOCALAPPDATA`), hàm trả về giá trị dự phòng `default` thay vì làm sập chương trình.',
                  why: "Giúp code tự thích nghi khi chạy trên nhiều máy khác nhau (Windows vs Linux/Colab) và đọc cấu hình không ghi cứng vào mã nguồn.",
                  dataMechanism:
                        '1. `os.environ.get("MISSING_CACHE_DIR", ".")` tìm biến `"MISSING_CACHE_DIR"` không thấy → trả về giá trị dự phòng `"."`.\n2. `"PATH" in os.environ` kiểm tra biến hệ thống `"PATH"` có tồn tại không → `True`.',
                  exampleFromNotebook:
                        'import os\ncache_dir = os.environ.get("MISSING_CACHE_DIR", ".")\nhas_path = "PATH" in os.environ\nprint("cache:", cache_dir, "| has PATH:", has_path)',
                  exampleOutput: "cache: . | has PATH: True",
                  beginnerGotcha:
                        'Truy cập trực tiếp `os.environ["LOCALAPPDATA"]` sẽ văng lỗi `KeyError` ngay khi chạy trên Linux/macOS/Colab vì biến này chỉ có trên Windows. Luôn dùng `.get("KEY", default)`!',
                  realWorldLink:
                        "Mở khóa `os.environ.get(\"LOCALAPPDATA\", ...)` (`us` C4) để code chạy thông suốt cả Windows lẫn Colab.",
            },
            {
                  id: "u-0-4-6b",
                  unitCode: "0.4.15",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_core",
                  term: "Đọc bảng dữ liệu CSV với csv.reader",
                  signature: "reader = csv.reader(f) | for row in reader: ...",
                  meaning: '**CSV (Comma-Separated Values)** là định dạng tệp văn bản lưu bảng dữ liệu: mỗi dòng là **một hàng**, các cột trong hàng thường cách nhau bởi dấu phẩy `,`.\nNếu tự cắt dòng bằng `line.split(",")`, một ô chữ chứa dấu phẩy như `"Male, Adult"` sẽ bị cắt nhầm làm đôi thành 2 cột!\n`csv.reader(f)` nhận một **file object** đang mở và đọc từng hàng thành `list[str]`, tự hiểu cặp ngoặc kép `""` để giữ nguyên dấu phẩy nằm bên trong một ô. Khi mở file cho `csv` (nhất là trên Windows), truyền `newline=""` vào `open(...)` để giao toàn quyền xử lý ký tự xuống dòng cho `csv`, tránh tạo dòng trống thừa.',
                  why: "Đọc chuẩn xác các bảng danh mục và dữ liệu CSV thực tế mà không bị lệch cột khi nội dung ô có chứa dấu phẩy.",
                  dataMechanism:
                        "Dòng CSV `SEX,1,\"Male, Adult\"`:\n• Dùng `.split(\",\")` → `['SEX', '1', '\"Male', ' Adult\"']` (sai thành 4 cột!).\n• Dùng `csv.reader(f)` → `['SEX', '1', 'Male, Adult']` (đúng 3 cột).",
                  exampleFromNotebook:
                        'import csv\nwith open("dict_sample.csv", "w", encoding="utf-8", newline="") as f:\n    f.write(\'SEX,1,"Male, Adult"\\n\')\n\nwith open("dict_sample.csv", "r", encoding="utf-8", newline="") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row, "cols:", len(row))',
                  exampleOutput: "['SEX', '1', 'Male, Adult'] cols: 3",
                  beginnerGotcha:
                        'Trên Windows, khi mở file cho module `csv` nên truyền `newline=""` vào `open(...)` để tránh bị thêm dòng trống thừa. Nếu file CSV xuất từ Excel, thêm `encoding="utf-8-sig"` để không bị dính ký tự lạ `\\ufeff` ở cột đầu tiên.',
                  realWorldLink:
                        "Mở khóa `csv.reader(f)` đọc Data Dictionary CSV (`income` C8).",
            },
            {
                  id: "u-0-4-6c",
                  unitCode: "0.4.16",
                  stageOrder: 0,
                  lessonGroup: "0.4c",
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
                        'import json\ncfg = {"lr": 0.001, "epochs": 30}\ntext = json.dumps(cfg)\nparsed = json.loads(text)\nprint("text type:", type(text), "| epochs:", parsed["epochs"])\n\nwith open("cfg.json", "w", encoding="utf-8") as f:\n    json.dump(cfg, f)\nwith open("cfg.json", "r", encoding="utf-8") as f:\n    loaded = json.load(f)\nprint("from file:", loaded)',
                  exampleOutput:
                        "text type: <class 'str'> | epochs: 30\nfrom file: {'lr': 0.001, 'epochs': 30}",
                  beginnerGotcha:
                        "Nhầm `json.load(text)` (đưa chuỗi vào hàm đọc file) sẽ báo `AttributeError: 'str' object has no attribute 'read'`; ngược lại `json.loads(f)` (đưa file vào hàm đọc chuỗi) sẽ báo `TypeError`.",
                  realWorldLink:
                        "Mở khóa `json.dumps(...)` xuất kết quả cấu hình (`income` C33) và lưu metadata thử nghiệm.",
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
                        "Dòng `# print(99)` và ghi chú cuối dòng bị Python bỏ qua; còn `#` nằm bên trong ngoặc kép `\"#3\"` là chữ bình thường nên in ra `#3 10`.",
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
                  prompt: 'Cho `age = "25"`, `rate = 0.5`, `flag = False`, `empty = None`. Kiểu dữ liệu tương ứng của 4 biến là gì?',
                  options: [
                        "int, float, bool, str",
                        "str, float, bool, NoneType",
                        "str, int, str, NoneType",
                        "int, str, bool, float",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`"25"` nằm trong ngoặc kép nên là `str` (không phải `int`), `0.5` là `float`, `False` là `bool`, và `None` là giá trị rỗng `NoneType`.',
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
                  id: "q-0-1-1c-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  questionType: "trace",
                  prerequisites: ["u-0-1-1c"],
                  assesses: ["u-0-1-1c"],
                  prompt: 'Nếu người dùng gõ `20` rồi nhấn Enter cho lời gọi `input()`, đoạn code sau cho kết quả gì?',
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
                  prerequisites: ["u-0-1-2d", "u-0-1-2b"],
                  assesses: ["u-0-1-2d", "u-0-1-2b"],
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
                  options: ["True True False", "False True False", "True False True", "True False False"],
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
                  prerequisites: ["u-0-1-4c"],
                  assesses: ["u-0-1-4c"],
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
                        "Vòng lặp bị ngắt sớm bởi `break` khi `i == 3`, do đó khối `else:` không chạy (bỏ phương án có `done`) và biến `i` giữ giá trị `3` ở ngoài vòng lặp (chưa chạy tới `4`).",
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
                  prerequisites: ["u-0-3-4", "u-0-3-4c"],
                  assesses: ["u-0-3-4"],
                  prompt: 'Đoạn code nạp từ điển 2 tầng sau bị lỗi `KeyError: "SEX"` vì lý do nào?',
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
                  assesses: ["u-0-3-5"],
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
                  assesses: ["u-0-4-1a"],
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
                  prompt: "Khi đọc Traceback dưới đây, dòng lệnh nào trực tiếp gây lỗi và vì sao?",
                  codeSnippet:
                        'Traceback (most recent call last):\n  File "main.py", line 8, in <module>\n    total = calc(items)\n  File "main.py", line 3, in calc\n    return items[5]\nIndexError: list index out of range',
                  options: [
                        'Dòng 8: hàm `calc` không tồn tại',
                        'Dòng 3: truy cập vị trí thứ 5 vượt quá độ dài list',
                        'Dòng 1: cú pháp Python sai dấu ngoặc',
                        'Dòng 8: biến `total` chưa được khai báo',
                  ],
                  correctIndex: 1,
                  explanation:
                        "Đọc Traceback từ dưới lên: dòng cuối báo `IndexError: list index out of range`, ngay phía trên là khung gần nhất (`line 3, in calc` với lệnh `return items[5]`).",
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
                  prerequisites: ["u-0-4-6", "u-0-4-6c"],
                  assesses: ["u-0-4-6", "u-0-4-6c"],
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
                  prerequisites: ["u-0-4-5c", "u-0-4-5"],
                  assesses: ["u-0-4-5"],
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
                  assesses: ["u-0-4-5"],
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
                  prerequisites: ["u-0-3-2"],
                  assesses: ["u-0-3-2"],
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
                  prerequisites: ["u-0-1-2b"],
                  assesses: ["u-0-1-2b"],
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
                  prerequisites: ["u-0-3-1f"],
                  assesses: ["u-0-3-1f"],
                  prompt: "Kết quả in ra của đoạn code thao tác trên list `xs` dưới đây là gì?",
                  codeSnippet:
                        'xs = ["a", "c"]\nxs.insert(1, "b")\nremoved = xs.pop(0)\nprint(removed, xs)',
                  options: [
                        '`a ["b", "c"]`',
                        '`b ["a", "c"]`',
                        '`c ["a", "b"]`',
                        '`a ["a", "b", "c"]`',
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
                  options: ["`class = 10`", "`_score = 10`", "`step_2 = 10`", "`MAX_EPOCHS = 10`"],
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
                  codeSnippet: "import math\nprint(math.floor(4.9), math.ceil(4.1), math.sqrt(9))",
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
                  prompt: "Đoạn code dưới đây in ra kết quả nào?",
                  codeSnippet: 'x = 3.5\nprint(isinstance(x, float), isinstance(x, int), type(x))',
                  options: [
                        "`False True <class 'float'>`",
                        "`True False <class 'float'>`",
                        "`True False <class 'int'>`",
                        "`False False <class 'float'>`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`x = 3.5` là số thực (`float`), nên `isinstance(x, float)` trả `True`, `isinstance(x, int)` trả `False`, còn `type(x)` là `<class 'float'>`.",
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
                  codeSnippet: "import math\nprint(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))",
                  options: ["`True True`", "`False False`", "`False True`", "`True False`"],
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
                  prerequisites: ["u-0-1-4"],
                  assesses: ["u-0-1-4"],
                  prompt: "Đoạn code cắt lát chuỗi dưới đây in ra gì?",
                  codeSnippet: 'tag = "AUDIO-2026"\nprint(tag[0:5], tag[-1])',
                  options: ["`AUDIO- 6`", "`AUDI 2026`", "`AUDIO 2026`", "`AUDIO 6`"],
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
                  prompt: "Vì sao đường dẫn Windows nên viết dưới dạng raw string `r\"C:\\new\\test\"` thay vì chuỗi thường `\"C:\\new\\test\"`?",
                  options: [
                        "Chuỗi thường tự biến `\\n` và `\\t` thành ký tự xuống dòng và tab",
                        "Raw string tự động chạy trên Linux mà không cần thư viện `os`",
                        "Chuỗi thường không hỗ trợ dùng toán tử `in` để kiểm tra chuỗi con",
                        "Raw string giúp chuỗi chuyển sang kiểu có thể sửa từng ký tự tại chỗ",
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
                  prerequisites: ["u-0-1-4c", "u-0-1-4e"],
                  assesses: ["u-0-1-4e"],
                  prompt: "Đoạn code xử lý chuỗi dưới đây in ra kết quả nào?",
                  codeSnippet: 'name = "Dog_01"\nname.replace("_", "-")\nprint(name, name.lower().startswith("dog"))',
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
                  prerequisites: ["u-0-2-2"],
                  assesses: ["u-0-2-2"],
                  prompt: "Biến `total` có giá trị bao nhiêu sau khi vòng `for` kết thúc?",
                  codeSnippet: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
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
                  codeSnippet: "n = 1\ntotal = 0\nwhile n < 8:\n    total += n\n    n *= 2\nprint(total, n)",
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
                  codeSnippet: "xs = [10, 20, 30, 40]\nxs[1] = 99\nprint(xs[1:3], xs[-1])",
                  options: ["`[99, 30] 40`", "`[99, 30, 40] 40`", "`[20, 30] 30`", "`[99, 20] 40`"],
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
                  codeSnippet: "xs = [5, 10, 15]\na = xs.pop(1)\nb = xs.remove(5)\nprint(a, b, xs)",
                  options: ["`10 None [15]`", "`None 5 [15]`", "`10 5 [15]`", "`5 None [10, 15]`"],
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
                  codeSnippet: "a = [1, 2]\nb = a\nb.append(3)\nx = 10\ny = x\ny += 5\nprint(a, x)",
                  options: ["`[1, 2] 10`", "`[1, 2, 3] 10`", "`[1, 2, 3] 15`", "`[1, 2] 15`"],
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
                        "Vì `except:` không bắt được `ValueError` hay `TypeError` phát sinh từ dữ liệu",
                        "Vì `except:` chỉ chạy được một lần trong mỗi hàm xử lý lỗi",
                        "Vì `except:` bắt nhầm cả tín hiệu `KeyboardInterrupt` (Ctrl+C)",
                        "Vì `except:` tự động chạy thêm phần `finally` hai lần liên tiếp nhau",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`KeyboardInterrupt` và `SystemExit` kế thừa trực tiếp `BaseException` (không thuộc `Exception`), nên `except:` trần nuốt cả Ctrl+C khiến khó ngắt chương trình.",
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
                  prerequisites: ["u-0-3-4", "u-0-4-1", "u-0-4-6c"],
                  assesses: ["u-0-4-6c", "u-0-4-1", "u-0-3-4"],
                  prompt: "Đọc đoạn chương trình Python nền tảng hoàn chỉnh bên dưới (nhận JSON cấu hình, cộng điểm thưởng và xuất kết quả). Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'import json\n\nraw_json = \'{"items": [{"name": "An", "score": 80}, {"name": "Binh", "score": 90}]}\'\ndef apply_bonus(records, bonus=5):\n    totals = {}\n    for row in records:\n        key = row.get("name", "unknown")\n        totals[key] = row.get("score", 0) + bonus\n    return totals\n\ndata = json.loads(raw_json)\nout = apply_bonus(data["items"], bonus=10)\nres = json.dumps({"count": len(out), "top": out.get("Binh")})\nprint(type(res).__name__, res)',
                  options: [
                        '`dict {"count": 2, "top": 95}`',
                        '`str {"count": 2, "top": 100}`',
                        '`str {"count": 2, "top": 90}` (vì `bonus=5` ghi đè `10`)',
                        '`list [{"count": 2, "top": 100}]` trên hai dòng',
                  ],
                  correctIndex: 1,
                  explanation:
                        "`json.loads(raw_json)` giải mã chuỗi JSON thành `dict`; lời gọi `apply_bonus(..., bonus=10)` cộng `+10` vào mỗi điểm (`Binh: 90 + 10 = 100`); sau cùng `json.dumps(...)` đóng gói lại thành chuỗi `str` JSON.",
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
                  prerequisites: ["u-0-1-2b"],
                  assesses: ["u-0-1-2b"],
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
                  prerequisites: ["u-0-1-4c"],
                  assesses: ["u-0-1-4c"],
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
                  prerequisites: ["u-0-4-1", "u-0-4-1a"],
                  assesses: ["u-0-4-1", "u-0-4-1a"],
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
                  prerequisites: ["u-0-4-6", "u-0-4-4b", "u-0-4-6b"],
                  assesses: ["u-0-4-6b"],
                  prompt: "Mở tệp CSV bằng bảng mã xử lý BOM Excel với `newline=\"\"` chuẩn rồi tạo bộ đọc từng hàng dạng list:",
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
                  hint: "Dùng `newline=\"\"` khi mở file CSV và gọi `csv.reader(file)`.",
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
                  prerequisites: ["u-0-4-5"],
                  assesses: ["u-0-4-5"],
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
                  prompt: "Tạo bộ đọc từng dòng CSV thành `list[str]` từ đối tượng file `f` đang mở:",
                  codeTemplate: "reader = csv.___BLANK___(f)",
                  answer: "reader",
                  choices: ["reader", "load", "loads", "read"],
                  hint: "Hàm trong module `csv` đọc từng hàng thành danh sách chuỗi.",
                  explanation:
                        "`csv.reader(f)` tách chuẩn các dòng CSV (kể cả chuỗi có dấu phẩy nằm trong ngoặc kép) thành `list[str]`.",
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
                  codeTemplate: "import math\nok = math.___BLANK___(0.1 + 0.2, 0.3)",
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
                  codeTemplate: 'slug = raw.strip().___BLANK___().___BLANK___("_", "-")',
                  answer: "lower",
                  blanks: [
                        { id: "b1", answer: "lower", hint: "Chuyển toàn bộ ký tự về chữ thường" },
                        { id: "b2", answer: "replace", hint: "Thay thế chuỗi con cũ bằng chuỗi mới" },
                  ],
                  inputMode: "token-bank",
                  choices: ["lower", "replace", "strip", "split", "find"],
                  hint: "Gọi liên tiếp phương thức chuyển chữ thường và thay thế chuỗi.",
                  explanation:
                        "`.lower()` đổi chữ hoa sang thường, rồi `.replace(\"_\", \"-\")` trả về chuỗi mới đã đổi ký tự phân cách.",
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
                  codeTemplate: "attempts = 0\n___BLANK___ attempts < 3:\n    attempts += 1",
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
                  prerequisites: ["u-0-3-1b", "u-0-3-1c"],
                  assesses: ["u-0-3-1b", "u-0-3-1c"],
                  prompt: "Tạo bản sao danh sách đã xếp giảm dần mà không sửa `scores` gốc, đồng thời kiểm tra danh sách cờ `flags` có ít nhất 1 `True` và tất cả đều `True`:",
                  codeTemplate:
                        "ranked = ___BLANK___(scores, reverse=True)\nhas_top = ___BLANK___(flags)\nall_ok = ___BLANK___(flags)",
                  answer: "sorted",
                  blanks: [
                        { id: "b1", answer: "sorted", hint: "Hàm trả về list mới đã sắp xếp, giữ nguyên gốc" },
                        { id: "b2", answer: "any", hint: "Đúng nếu có ít nhất 1 phần tử đúng" },
                        { id: "b3", answer: "all", hint: "Đúng nếu mọi phần tử đều đúng" },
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
                  prerequisites: ["u-0-3-4"],
                  assesses: ["u-0-3-4"],
                  prompt: "Duyệt lấy đồng thời từng cặp `(khóa, giá_trị)` trong từ điển `cfg`:",
                  codeTemplate: "for k, v in cfg.___BLANK___():\n    print(k, v)",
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
                  prompt: "Gộp cấu hình `extra` vào `cfg` rồi lấy và xóa an toàn khóa `\"temp\"` (trả `0` nếu thiếu):",
                  codeTemplate: 'cfg.___BLANK___(extra)\ntemp_val = cfg.___BLANK___("temp", 0)',
                  answer: "update",
                  blanks: [
                        { id: "b1", answer: "update", hint: "Trộn thêm các cặp từ dict khác vào cfg" },
                        { id: "b2", answer: "pop", hint: "Xóa khóa và trả về giá trị kèm mặc định" },
                  ],
                  inputMode: "token-bank",
                  choices: ["update", "pop", "get", "setdefault", "remove"],
                  hint: "Cặp phương thức trộn dict và rút khóa an toàn.",
                  explanation:
                        "`cfg.update(extra)` cập nhật tại chỗ từ `extra`; `cfg.pop(\"temp\", 0)` vừa xóa khóa vừa trả giá trị (hoặc `0` nếu thiếu).",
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
                  codeTemplate: "try:\n    n = int(raw)\nexcept ___BLANK___:\n    n = 0",
                  answer: "(ValueError, TypeError)",
                  choices: ["(ValueError, TypeError)", "[ValueError, TypeError]", "ValueError or TypeError", "BaseException"],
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
                  prompt: "Tìm tất cả file `.txt` trong thư mục `Path(\"logs\")` và đọc nội dung của từng file đó:",
                  codeTemplate: 'for p in Path("logs").___BLANK___("*.txt"):\n    txt = p.___BLANK___(encoding="utf-8")',
                  answer: "glob",
                  blanks: [
                        { id: "b1", answer: "glob", hint: "Tìm tệp khớp mẫu trong thư mục hiện tại" },
                        { id: "b2", answer: "read_text", hint: "Đọc toàn bộ văn bản từ đối tượng Path" },
                  ],
                  inputMode: "token-bank",
                  choices: ["glob", "read_text", "rglob", "write_text", "exists"],
                  hint: "Hai phương thức gắn trên đối tượng `Path` của `pathlib`.",
                  explanation:
                        "`Path.glob(\"*.txt\")` liệt kê các tệp khớp mẫu trong thư mục, còn `p.read_text(...)` mở, đọc toàn bộ text và tự đóng tệp.",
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
                  prerequisites: ["u-0-4-5", "u-0-4-6", "u-0-4-4b", "u-0-4-5d", "u-0-4-6c"],
                  assesses: ["u-0-4-5", "u-0-4-5d", "u-0-4-6c"],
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
                  prompt: "Sắp xếp 4 dòng sau để viết vòng lặp `while` cộng dồn các số `1, 2, 3` vào `total`:",
                  correctLines: [
                        "total, i = 0, 1",
                        "while i <= 3:",
                        "    total += i",
                        "    i += 1",
                  ],
                  hint: "Khởi tạo biến đếm trước, mở điều kiện `while`, cộng vào `total` rồi tăng `i` cuối thân lặp.",
                  explanation:
                        "Phải khởi tạo `total, i` trước khi kiểm tra điều kiện `while i <= 3:`, và cập nhật `i += 1` bên trong để vòng lặp dừng đúng.",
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
                  prerequisites: ["u-0-1-4c", "u-0-1-4e"],
                  assesses: ["u-0-1-4e"],
                  prompt: "Sắp xếp 4 dòng sau để làm sạch chuỗi tên tệp thô, thay khoảng trắng bằng gạch dưới rồi kiểm tra tiền tố và vị trí dấu chấm:",
                  correctLines: [
                        'raw = "  Model Report.txt  "',
                        'clean = raw.strip().lower().replace(" ", "_")',
                        'is_model = clean.startswith("model_")',
                        'dot_pos = clean.find(".")',
                  ],
                  hint: "Khai báo chuỗi gốc trước, làm sạch rồi mới kiểm tra `.startswith()` và `.find()`.",
                  explanation:
                        "Chuỗi làm sạch: `raw.strip().lower().replace(\" \", \"_\")` → `\"model_report.txt\"`, sau đó `.startswith(\"model_\")` cho `True` và `.find(\".\")` tìm vị trí dấu chấm.",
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
                        'cfg = dict(lr=1, epochs=5, tmp=99)',
                        'cfg.update({"epochs": 10})',
                        'old_tmp = cfg.pop("tmp", 0)',
                        "total_nums = sum(cfg.values())",
                  ],
                  hint: "Khởi tạo `cfg` trước, cập nhật bằng `.update()`, rút `" + '"tmp"' + "` bằng `.pop()`, rồi mới cộng `.values()`.",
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
                  prerequisites: ["u-0-1-1b", "u-0-1-4c"],
                  assesses: ["u-0-1-1b", "u-0-1-4c"],
                  prompt: 'Cho sẵn chuỗi `raw`: hãy làm sạch khoảng trắng hai đầu lưu vào biến `clean`, và kiểm tra `clean` có phải toàn chữ số ASCII chuẩn không lưu vào `is_valid` (`bool`).',
                  starterCode:
                        '# Cho sẵn biến raw\nclean = ""\nis_valid = False\n',
                  solutionCode:
                        'clean = raw.strip()\nis_valid = clean.isdigit() and clean.isascii()\n',
                  testCases: [
                        { label: "Chuỗi số có khoảng trắng", setupCode: 'raw = "  25  "', callCode: "(clean, is_valid)", expected: ["25", true] },
                        { label: "Chuỗi âm không phải chữ số", setupCode: 'raw = " -5 "', callCode: "(clean, is_valid)", expected: ["-5", false] },
                        { label: "Ký tự số ngoài ASCII (²)", setupCode: 'raw = "²"', callCode: "(clean, is_valid)", expected: ["²", false] },
                  ],
                  hint: "Dùng `clean = raw.strip()`, rồi `is_valid = clean.isdigit() and clean.isascii()`.",
                  explanation:
                        "`.strip()` trả chuỗi mới không làm đổi `raw`; kiểm tra cả `.isdigit()` lẫn `.isascii()` giúp loại `" + '"-5"' + "` và ký tự Unicode như `" + '"²"' + "`.",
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
                        { label: "Ngưỡng 50", setupCode: "scores = [40, 50, 75, 49, 90]; passing = 50", callCode: "count", expected: 3 },
                        { label: "Ngưỡng 80", setupCode: "scores = [60, 80, 85]; passing = 80", callCode: "count", expected: 2 },
                        { label: "Danh sách rỗng", setupCode: "scores = []; passing = 50", callCode: "count", expected: 0 },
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
                        { label: "Nhiều dấu cách thừa", setupCode: 'text = "  Data   Mining  "', callCode: "slug", expected: "data-mining" },
                        { label: "Một từ duy nhất", setupCode: 'text = "Python"', callCode: "slug", expected: "python" },
                        { label: "Chuỗi toàn khoảng trắng", setupCode: 'text = "   "', callCode: "slug", expected: "" },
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
                  prerequisites: ["u-0-2-2", "u-0-3-4", "u-0-3-5"],
                  assesses: ["u-0-3-4", "u-0-3-5"],
                  prompt: "Cho sẵn danh sách chuỗi `tags`: hãy tạo từ điển `counts` đếm số lần xuất hiện của mỗi nhãn (gợi ý dùng `counts.get(t, 0) + 1`).",
                  starterCode:
                        "counts = {}\n# Đếm tần suất từng nhãn trong tags vào counts\n",
                  solutionCode:
                        "counts = {}\nfor t in tags:\n    counts[t] = counts.get(t, 0) + 1\n",
                  testCases: [
                        { label: "Nhiều nhãn lặp lại", setupCode: 'tags = ["py", "ml", "py", "dl", "py"]', callCode: "counts", expected: { py: 3, ml: 1, dl: 1 } },
                        { label: "Danh sách rỗng", setupCode: "tags = []", callCode: "counts", expected: {} },
                        { label: "Mỗi nhãn 1 lần", setupCode: 'tags = ["a", "b"]', callCode: "counts", expected: { a: 1, b: 1 } },
                  ],
                  hint: "Với mỗi `t` trong `tags`, gán `counts[t] = counts.get(t, 0) + 1` để không bị `KeyError` ở lần gặp đầu tiên.",
                  explanation:
                        "`counts.get(t, 0)` trả về `0` nếu `t` chưa có trong từ điển, sau đó cộng `1` và lưu lại vào `counts[t]`.",
            },
            {
                  id: "cp-0-4-clamp",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_core",
                  prerequisites: ["u-0-2-1", "u-0-4-1", "u-0-4-1a"],
                  assesses: ["u-0-4-1", "u-0-4-1a"],
                  prompt: "Viết hàm `clamp(val, low=0, high=100)` kẹp giá trị `val` nằm trong đoạn `[low, high]`: nhỏ hơn `low` thì trả `low`, lớn hơn `high` thì trả `high`, còn lại trả `val`.",
                  starterCode:
                        "def clamp(val, low=0, high=100):\n    # Viết điều kiện kẹp giá trị và return\n    pass\n",
                  solutionCode:
                        "def clamp(val, low=0, high=100):\n    if val < low:\n        return low\n    if val > high:\n        return high\n    return val\n",
                  testCases: [
                        { label: "Nhỏ hơn ngưỡng dưới mặc định", callCode: "clamp(-5)", expected: 0 },
                        { label: "Lớn hơn ngưỡng trên mặc định", callCode: "clamp(150)", expected: 100 },
                        { label: "Nằm trong khoảng", callCode: "clamp(42)", expected: 42 },
                        { label: "Keyword arguments tùy chỉnh", callCode: "clamp(15, low=10, high=20)", expected: 15 },
                  ],
                  hint: "Kiểm tra `if val < low: return low`, tiếp theo `elif val > high: return high`, cuối cùng `return val`.",
                  explanation:
                        "Tham số mặc định `low=0, high=100` giúp gọi ngắn `clamp(-5)` khi dùng khoảng chuẩn hoặc truyền keyword `low=10, high=20` khi cần đổi biên.",
            },
            {
                  id: "cp-0-4b-safediv",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_core",
                  prerequisites: ["u-0-4-1", "u-0-4-4", "u-0-4-4e"],
                  assesses: ["u-0-4-4e"],
                  prompt: 'Viết hàm `safe_ratio(a, b)`: nếu `b == 0` hãy chủ động ném `raise ValueError("b cannot be zero")`, ngược lại trả về `round(a / b, 2)`.',
                  starterCode:
                        "def safe_ratio(a, b):\n    # Kiểm tra b == 0 và ném ValueError, ngược lại trả round(a / b, 2)\n    pass\n",
                  solutionCode:
                        'def safe_ratio(a, b):\n    if b == 0:\n        raise ValueError("b cannot be zero")\n    return round(a / b, 2)\n',
                  testCases: [
                        { label: "Phép chia hợp lệ", callCode: "safe_ratio(10, 4)", expected: 2.5 },
                        { label: "Làm tròn 2 chữ số", callCode: "safe_ratio(1, 3)", expected: 0.33 },
                        { label: "Mẫu số bằng 0 phải ném ValueError", callCode: "safe_ratio(5, 0)", expected: null, expectedError: "ValueError" },
                  ],
                  hint: "Đặt `if b == 0: raise ValueError(...)` ở đầu hàm để chặn đầu vào không hợp lệ trước khi chia.",
                  explanation:
                        "Chủ động kiểm tra điều kiện và `raise ValueError(...)` giúp thông báo lỗi rõ ràng ngay khi nhận tham số sai miền giá trị.",
            },
      ],
};
