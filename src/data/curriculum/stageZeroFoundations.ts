import type { FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Chặng 0 — Nền tảng Python, OOP tối thiểu & Thống kê cơ bản (100% không dính PyTorch/Librosa/Pandas nâng cao).
 * Code dùng tên biến/hàm tiếng Anh chuẩn Python; lời giải thích bằng tiếng Việt ngắn gọn.
 */

export const STAGE_ZERO_FLASHCARDS: FlashcardItem[] = [
  // === PHẦN 0.1: IMPORT, ATTRIBUTE/METHOD, KWARGS, TUPLE & RETURN ===
  {
    id: 'fc-z0-import',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'import, from ... import & as (alias)',
    signature: 'import lib as alias  ·  from lib import item',
    exampleFromNotebook:
      'import math\nprint(math.sqrt(9))        # 3.0\n\nimport numpy as np          # alias ngắn là "np"\nfrom pathlib import Path    # lấy riêng Path ra dùng trực tiếp\nprint(Path("data.csv"))     # data.csv',
    meaning:
      '• `import X`: nạp cả thư viện `X`, gọi qua `X.func()`.\n• `as Y`: đặt tên viết tắt `Y` cho gọn (vd: `numpy` → `np`, `pandas` → `pd`).\n• `from X import Z`: chỉ lấy riêng `Z` để gọi thẳng không cần tiền tố `X.`.',
    beginnerGotcha:
      'Đã viết `import numpy as np` thì phải gọi `np.array(...)`; gọi `numpy.array(...)` sẽ báo NameError.',
  },
  {
    id: 'fc-z0-attr-method',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'obj.attr (attribute) vs obj.method()',
    signature: 'obj.attr (no parens)  ·  obj.method() (with parens)',
    exampleFromNotebook:
      '# Attribute (không ngoặc) -> ĐỌC dữ liệu lưu sẵn:\narr.shape      # ví dụ (2, 3)\ndf.columns     # danh sách tên cột\n\n# Method (có ngoặc) -> CHẠY một hành động / tính toán:\narr.mean()     # tính trung bình\n"hi".upper()   # "HI"',
    meaning:
      '• Attribute (obj.attr, viết tắt của thuộc tính): dữ liệu gắn sẵn trên object, không có `()`.\n• Method (obj.method(), phương thức): hàm thuộc về object, bắt buộc có `()` để chạy.',
    beginnerGotcha:
      'Viết `arr.shape()` sẽ lỗi TypeError vì `shape` là dữ liệu (tuple), không phải hàm; viết `arr.mean` thiếu `()` chỉ trả về mô tả hàm chứ không ra số.',
  },
  {
    id: 'fc-z0-kwargs',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Positional args vs Keyword args (key=value)',
    signature: 'def func(a, b=10): ...  ·  func(5, b=20)',
    exampleFromNotebook:
      'def greet(name, punct="!"):\n    return f"Hello {name}{punct}"\n\nprint(greet("An"))               # "Hello An!"  (dùng default punct="!")\nprint(greet("An", "?"))          # "Hello An?"  (positional args)\nprint(greet(punct=".", name="An"))  # "Hello An."  (keyword args — đổi chỗ vẫn đúng)',
    meaning:
      '• Positional arg (theo vị trí): phải truyền đúng thứ tự khai báo.\n• Keyword arg (`key=value`): ghi rõ tên tham số, không cần nhớ thứ tự — rất phổ biến trong các hàm ML/DL nhiều tùy chọn.',
    beginnerGotcha:
      'Positional arg luôn phải đứng TRƯỚC keyword arg; viết `greet(name="An", "?")` sẽ gây SyntaxError.',
  },
  {
    id: 'fc-z0-tuple',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'tuple vs list (và vì sao (3,) có dấu phẩy)',
    signature: 'list: [1, 2, 3] (mutable)  ·  tuple: (1, 2, 3) (immutable)',
    exampleFromNotebook:
      'nums = [10, 20]    # list: thêm/sửa được\nnums.append(30)    # -> [10, 20, 30]\n\npair = (10, 20)    # tuple: KHÔNG sửa/thêm được\nprint(pair[0])     # 10\n\none = (3,)         # CÓ dấu phẩy -> kiểu tuple (1 phần tử)\nnum = (3)          # KHÔNG dấu phẩy -> chỉ là int 3',
    meaning:
      '`tuple` giống `list` nhưng cố định (immutable), không sửa phần tử được. Python hay dùng `tuple` cho `.shape`, tọa độ hoặc giá trị trả về nhiều phần tử.',
    beginnerGotcha:
      'Trong `(3,)`, dấu phẩy mới là thứ tạo ra `tuple` 1 phần tử — `(3)` chỉ là phép nhóm số 3 bình thường.',
  },
  {
    id: 'fc-z0-return-multi',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'return a, b & Tuple Unpacking',
    signature: 'def func(): return a, b  ·  x, y = func()',
    exampleFromNotebook:
      'def add_sub(a, b):\n    return a + b, a - b   # Python tự gói thành tuple (a+b, a-b)\n\ntotal, diff = add_sub(10, 3)\nprint(total)  # 13\nprint(diff)   # 7\n\nonly_sum, _ = add_sub(10, 3)  # "_" nhận diff nhưng bỏ qua không dùng',
    meaning:
      'Một hàm Python có thể trả về nhiều giá trị cách nhau bằng dấu phẩy. Khi gọi hàm, đặt đúng số biến ở bên trái `=` để tách từng giá trị ra.',
    beginnerGotcha:
      'Số biến bên trái phải khớp đúng số giá trị bên phải (nếu lệch sẽ gặp `ValueError: too many / not enough values to unpack`).',
  },

  // === PHẦN 0.2: SLICING 1D, COMPREHENSION, OOP TỐI THIỂU, NONE/NAN & STATS ===
  {
    id: 'fc-z0-slice1d',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: '1D Slicing (list / array)',
    signature: 'arr[start:end]  ·  arr[-1]  ·  arr[::-1]',
    exampleFromNotebook:
      'arr = [10, 20, 30, 40, 50]  # index: 0, 1, 2, 3, 4\nprint(arr[1:4])   # [20, 30, 40]  (từ index 1 đến trước 4)\nprint(arr[:3])    # [10, 20, 30]  (3 phần tử đầu)\nprint(arr[-1])    # 50            (phần tử cuối)\nprint(arr[::-1])  # [50, 40, 30, 20, 10] (đảo ngược)',
    meaning:
      'Slicing lấy một đoạn con mà không sửa mảng gốc. `arr[start:end]` luôn lấy từ `start` đến `end - 1`.',
    beginnerGotcha:
      'Index bắt đầu từ `0`, và điểm cuối `end` KHÔNG bao giờ được tính (`arr[0:3]` chỉ lấy vị trí 0, 1, 2).',
  },
  {
    id: 'fc-z0-comprehension',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'Comprehension vs vòng for thường',
    signature: '[x*2 for x in nums]  ≡  for loop + append',
    exampleFromNotebook:
      'nums = [1, 2, 3]\n\n# Cách 1 — for loop:\nresult = []\nfor x in nums:\n    result.append(x * 2)\n\n# Cách 2 — List Comprehension (viết gọn 1 dòng):\nresult = [x * 2 for x in nums]\n# Cả hai đều cho: [2, 4, 6]',
    meaning:
      'Comprehension chỉ là cách viết gọn 1 dòng cho mẫu vòng `for` quen thuộc để tạo `list` (`[...]`) hoặc `dict` (`{k: v ...}`).',
    beginnerGotcha:
      'Khi đọc comprehension dài, hãy đọc phần `for ... in ...` ở giữa trước rồi mới nhìn biểu thức đầu dòng.',
  },
  {
    id: 'fc-z0-oop-basics',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'OOP tối thiểu: class, object, __init__ & self',
    signature: 'class Name:\n    def __init__(self, x):\n        self.x = x',
    exampleFromNotebook:
      'class Cat:                    # 1. Blueprint (class)\n    def __init__(self, name): # 2. Auto-runs when creating an object\n        self.name = name      # 3. self = this specific Cat object\n\n    def meow(self):\n        print(self.name, "says meow")\n\nc1 = Cat("Milo")              # 4. Instance (object) created from Cat\nc2 = Cat("Luna")\nc1.meow()                     # Milo says meow\nc2.meow()                     # Luna says meow',
    meaning:
      '• `class`: bản thiết kế (khuôn mẫu).\n• `object` / `instance` (`c1`, `c2`): sản phẩm cụ thể tạo ra từ `class`.\n• `__init__`: hàm tự chạy khi khởi tạo object mới.\n• `self`: đại diện cho chính object đang gọi method.',
    beginnerGotcha:
      'Khi khai báo method trong `class`, tham số đầu luôn là `self`; lúc gọi `c1.meow()` KHÔNG truyền `self` — Python tự gắn `c1` vào.',
  },
  {
    id: 'fc-z0-none-nan',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'None (Python) vs NaN (NumPy / Pandas)',
    signature: 'x is None  ·  np.isnan(val) / pd.isna(val)',
    exampleFromNotebook:
      '# Python thường:\nx = None            # "chưa có giá trị"\nprint(x is None)    # True\n\n# NumPy / Pandas (bảng số):\nimport numpy as np\ny = np.nan          # Not a Number (ô số bị thiếu)\nprint(y == np.nan)  # False! (NaN không bao giờ bằng chính nó)\nprint(np.isnan(y))  # True   (phải dùng isnan / isna)',
    meaning:
      '`None` là giá trị rỗng của Python thuần; `NaN` (Not a Number) đánh dấu ô số bị thiếu trong NumPy/Pandas.',
    beginnerGotcha:
      'Không kiểm tra `NaN` bằng `y == np.nan` vì luôn trả về `False`. Phải dùng `np.isnan(y)` hoặc `df.isna()`.',
  },
  {
    id: 'fc-z0-stats',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    term: 'mean vs median vs std & Z-score',
    signature: 'z = (x - mean) / std',
    exampleFromNotebook:
      'salaries = [10, 10, 12, 100]   # có 1 outlier rất lớn (100)\n# mean   = (10+10+12+100)/4 = 33.0  (bị kéo lệch bởi 100)\n# median = (10+12)/2        = 11.0  (ổn định hơn)\n# std    ≈ 38.7 (càng lớn -> dữ liệu trải càng rộng)\n\n# Z-score đưa mọi cột về mean=0, std=1:\n# z = (x - mean) / std',
    meaning:
      '• `mean`: trung bình cộng (dễ bị kéo lệch bởi giá trị cực lớn/nhỏ — outlier).\n• `median`: trung vị ở giữa sau khi sắp xếp (ổn định với outlier).\n• `std`: độ lệch chuẩn quanh `mean`. Z-score chuẩn hóa các cột về cùng thang đo.',
    beginnerGotcha:
      'Vì vậy với cột thu nhập/tuổi có outlier, người ta hay điền ô thiếu bằng `median` thay vì `mean`.',
  },
];

export const STAGE_ZERO_MCQS: McqQuestion[] = [
  {
    id: 'mcq-z0-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-attr-method'],
    prompt: 'Khi đọc một biến `arr`, sự khác nhau giữa `arr.shape` (không có ngoặc) và `arr.mean()` (có ngoặc) là gì?',
    options: [
      '`arr.shape` là attribute chứa dữ liệu sẵn, còn `arr.mean()` là method cần chạy để tính toán',
      '`arr.shape` chạy nhanh hơn nên Python cho phép bỏ dấu ngoặc đơn khi gọi hàm',
      'Cả hai đều giống nhau, trong Python muốn viết hay bỏ dấu `()` cũng đều hợp lệ',
      '`arr.shape` chỉ dùng cho list thường, còn `arr.mean()` chỉ dùng cho dictionary',
    ],
    correctIndex: 0,
    explanation: 'Attribute (`obj.attr`) lưu thông tin sẵn trên object nên không có `()`. Method (`obj.method()`) là hàm cần thực thi nên bắt buộc có `()`.',
  },
  {
    id: 'mcq-z0-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-z0-tuple'],
    prompt: 'Cho hai biến `a = (5)` và `b = (5,)`. Kiểu dữ liệu (`type`) của `a` và `b` lần lượt là gì?',
    options: [
      'Cả `a` và `b` đều có kiểu `tuple`',
      '`a` là `int`, còn `b` là `tuple` có 1 phần tử',
      '`a` là `list`, còn `b` là `int`',
      '`a` là `tuple`, còn `b` gây lỗi cú pháp SyntaxError',
    ],
    correctIndex: 1,
    explanation: 'Trong Python, dấu phẩy mới là thứ tạo ra `tuple` 1 phần tử. `(5)` chỉ là số nguyên `5` đặt trong ngoặc nhóm.',
  },
  {
    id: 'mcq-z0-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-z0-kwargs'],
    prompt: 'Với hàm `def greet(name, punct="!"):`, lời gọi nào dưới đây gây lỗi SyntaxError?',
    options: [
      '`greet("An")`',
      '`greet(punct="?", name="An")`',
      '`greet(name="An", "?")`',
      '`greet("An", punct=".")`',
    ],
    correctIndex: 2,
    explanation: 'Positional argument luôn phải đứng trước keyword argument (`key=value`). `greet(name="An", "?")` đặt `"?"` sau `name="An"` nên gây SyntaxError.',
  },
  {
    id: 'mcq-z0-4',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-z0-slice1d'],
    prompt: 'Cho `arr = [10, 20, 30, 40, 50]`. Kết quả của `arr[1:4]` là gì?',
    options: [
      '`[10, 20, 30, 40]`',
      '`[20, 30, 40, 50]`',
      '`[10, 20, 30]`',
      '`[20, 30, 40]`',
    ],
    correctIndex: 3,
    explanation: 'Slicing `arr[1:4]` lấy từ index `1` (`20`) đến trước index `4` (`40`), nên kết quả là `[20, 30, 40]`.',
  },
  {
    id: 'mcq-z0-5',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-oop-basics'],
    prompt: 'Trong `class Cat:` có `def __init__(self, name): self.name = name`, từ khóa `self` đại diện cho gì?',
    options: [
      'Chính object (instance `Cat`) đang được tạo ra hoặc đang gọi method',
      'Toàn bộ file Python chứa đoạn code khai báo `class Cat`',
      'Một thư viện mặc định bắt buộc phải import trước khi viết class',
      'Giá trị cuối cùng được trả về sau khi thoát khỏi toàn bộ chương trình',
    ],
    correctIndex: 0,
    explanation: '`self` trỏ tới chính object cụ thể (`c1` hoặc `c2`) để mỗi object lưu attribute riêng (`c1.name` độc lập với `c2.name`).',
  },
  {
    id: 'mcq-z0-6',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-z0-stats'],
    prompt: 'Cho `salaries = [10, 10, 12, 100]` có 1 outlier lớn (`100`). Thống kê nào ít bị kéo lệch hơn?',
    options: [
      '`mean` (33.0) vì luôn tính cả số 100 vào tổng',
      '`median` (11.0) vì chỉ lấy vị trí chính giữa sau khi sắp xếp',
      '`std` (38.7) vì đây là giá trị lớn nhất trong dãy số',
      '`None` vì không tính được trung bình khi có số 100',
    ],
    correctIndex: 1,
    explanation: '`mean` bị outlier `100` kéo lên `33.0`, trong khi `median` giữ ở `11.0` phản ánh mức phổ biến sát hơn.',
  },
  {
    id: 'mcq-z0-kwargs-bug',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-z0-kwargs'],
    prompt: 'Lời gọi hàm `greet` nào dưới đây bị `SyntaxError` do sai quy tắc truyền tham số?',
    codeSnippet: 'def greet(name, punct="!"):\n    return f"Hello {name}{punct}"',
    options: [
      '`greet("An")`',
      '`greet(name="An", "?")`',
      '`greet("An", punct="?")`',
      '`greet(punct=".", name="An")`',
    ],
    correctIndex: 1,
    explanation:
      'Python bắt buộc mọi tham số theo vị trí (`"?"`) phải đứng TRƯỚC tham số có tên (`name="An"`). Viết `greet(name="An", "?")` gây `SyntaxError`.',
  },
  {
    id: 'mcq-z0-tuple-immut',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-z0-tuple'],
    prompt: 'Chạy đoạn code cố sửa phần tử đầu của một `tuple` dưới đây sẽ xảy ra chuyện gì?',
    codeSnippet: 'shape = (128, 173)\nshape[0] = 256',
    options: [
      '`shape` đổi thành `(256, 173)` bình thường',
      'Báo lỗi `TypeError` vì `tuple` cố định không sửa được',
      'Tự động chuyển `shape` sang `list` `[256, 173]`',
      'Xóa phần tử `128` và trả về `(173,)`',
    ],
    correctIndex: 1,
    explanation:
      '`tuple` là kiểu immutable (không sửa đổi tại chỗ được), nên gán `shape[0] = 256` luôn báo `TypeError`.',
  },
  {
    id: 'mcq-z0-comp-equiv',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-z0-comprehension'],
    prompt: 'Biểu thức `[x + 1 for x in [10, 20, 30]]` tạo ra danh sách nào?',
    options: [
      '`[11, 21, 31]`',
      '`[10, 20, 30, 1]`',
      '`[1, 2, 3]`',
      '`31`',
    ],
    correctIndex: 0,
    explanation: 'Vòng lặp cộng `1` vào từng phần tử `10, 20, 30`, tạo ra `[11, 21, 31]`.',
  },
  {
    id: 'mcq-z0-nan-eq',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-z0-none-nan'],
    prompt: 'Cho `y = np.nan`. Kết quả của biểu thức `y == np.nan` và `np.isnan(y)` lần lượt là gì?',
    codeSnippet: 'import numpy as np\ny = np.nan\nprint(y == np.nan, np.isnan(y))',
    options: [
      '`True True`',
      '`False True`',
      '`True False`',
      'Báo lỗi `TypeError`',
    ],
    correctIndex: 1,
    explanation: '`NaN` không bao giờ bằng chính nó nên `y == np.nan` là `False`; phải dùng `np.isnan(y)` mới ra `True`.',
  },
  {
    id: 'mcq-z0-stats-median',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-z0-stats'],
    prompt: 'Với dãy `scores = [5, 7, 100]` (có số ngoại lai `100`), giá trị `median` (trung vị) là bao nhiêu?',
    options: [
      '`5`',
      '`7`',
      '`37.3`',
      '`100`',
    ],
    correctIndex: 1,
    explanation: 'Khi sắp xếp `[5, 7, 100]`, phần tử đứng chính giữa là `7`, không bị `100` kéo lệch như `mean` (`37.3`).',
  },
];

export const STAGE_ZERO_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-z0-1',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-import'],
    prompt: 'Import `numpy` với alias ngắn là `np`:',
    codeTemplate: 'import numpy ___BLANK___ np',
    answer: 'as',
    choices: ['as', 'from', 'to', 'in'],
    hint: 'Từ khóa đặt alias khi import module.',
    explanation: 'Cú pháp `import numpy as np` cho phép gọi ngắn `np.array(...)` thay vì `numpy.array(...)`.',
  },
  {
    id: 'fb-z0-2',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-return-multi'],
    prompt: 'Unpack 2 giá trị trả về từ `add_sub(10, 3)` nhưng bỏ qua giá trị thứ 2:',
    codeTemplate: 'total, ___BLANK___ = add_sub(10, 3)',
    answer: '_',
    choices: ['_', 'skip', 'None', '*'],
    hint: 'Tên biến quy ước cho giá trị trả về không dùng tới.',
    explanation: 'Dấu `_` nhận giá trị thứ 2 để đủ số lượng biến unpack, đồng thời báo hiệu không dùng ở phía sau.',
  },
  {
    id: 'fb-z0-attr-method',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-z0-attr-method'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 ô đúng cú pháp: đọc thuộc tính kích thước (không ngoặc) và gọi phương thức tính trung bình (có ngoặc):',
    codeTemplate:
      's = arr.___BLANK___    # đọc dữ liệu kích thước có sẵn\nm = arr.___BLANK___    # gọi hàm tính trung bình',
    answer: 'shape | mean()',
    blanks: [
      { id: 'b1', answer: 'shape', hint: 'Attribute không có dấu ().' },
      { id: 'b2', answer: 'mean()', hint: 'Method bắt buộc phải có dấu ().' },
    ],
    choices: ['shape', 'shape()', 'mean', 'mean()'],
    hint: 'Dữ liệu sẵn không ngoặc `()`, hàm tính toán phải có ngoặc `()`.',
    explanation: '`.shape` là attribute nên không có `()`; `.mean()` là method nên cần `()` để chạy.',
  },
  {
    id: 'fb-z0-tuple-one',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-z0-tuple'],
    inputMode: 'free-typing',
    prompt: 'Điền ký tự thiếu bên trong ngoặc để `one` thực sự là kiểu `tuple` 1 phần tử (không bị biến thành số `int`):',
    codeTemplate: 'one = (3___BLANK___)\nprint(type(one))   # <class \'tuple\'>',
    answer: ',',
    choices: [',', ';', ':', '.'],
    hint: 'Chỉ một dấu câu nhỏ tạo nên tuple 1 phần tử trong Python.',
    explanation: '`(3)` là số nguyên `3`; thêm dấu phẩy `(3,)` mới tạo tuple 1 phần tử.',
  },
  {
    id: 'fb-z0-3',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-oop-basics'],
    prompt: 'Điền tên method khởi tạo tự chạy khi tạo object mới từ `class Cat`:',
    codeTemplate: 'class Cat:\n    def ___BLANK___(self, name):\n        self.name = name',
    answer: '__init__',
    choices: ['__init__', '_init_', 'start', 'create'],
    hint: 'Có đúng 2 dấu gạch dưới ở đầu và 2 dấu gạch dưới ở cuối.',
    explanation: '`__init__` là constructor tự động chạy ngay khi bạn viết `Cat("Milo")`.',
  },
  {
    id: 'fb-z0-4',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-none-nan'],
    prompt: 'Kiểm tra an toàn xem `y` có phải `NaN` trong NumPy không:',
    codeTemplate: 'import numpy as np\nprint(np.___BLANK___(y))',
    answer: 'isnan',
    choices: ['isnan', 'isnone', 'null', 'equal'],
    hint: 'Hàm NumPy trả về True nếu giá trị là NaN (Not a Number).',
    explanation: 'Vì `y == np.nan` luôn trả về `False`, ta phải dùng `np.isnan(y)` (hoặc `pd.isna(y)` trong Pandas).',
  },
  {
    id: 'fb-z0-5',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-z0-slice1d'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 chỉ mục để lấy 3 phần tử đầu và đảo ngược thứ tự của list `arr`:',
    codeTemplate:
      'arr = [10, 20, 30, 40]\nhead = arr[:___BLANK___]    # [10, 20, 30]\nrev = arr[::___BLANK___]    # [40, 30, 20, 10]',
    answer: '3 | -1',
    blanks: [
      { id: 'b1', answer: '3', hint: 'Lấy index 0, 1, 2 -> dừng trước số mấy?' },
      { id: 'b2', answer: '-1', hint: 'Bước nhảy âm để đảo ngược danh sách.' },
    ],
    choices: ['3', '-1', '2', '0'],
    hint: 'Ô 1 là số lượng phần tử lấy từ đầu; ô 2 là bước nhảy âm đi lùi từng phần tử.',
    explanation: '`arr[:3]` lấy index 0, 1, 2; `arr[::-1]` đi lùi từ cuối lên đầu.',
  },
  {
    id: 'fb-z0-6',
    notebookId: 'general',
    difficulty: 'basic',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-z0-return-multi'],
    inputMode: 'free-typing',
    prompt: 'Tự gõ 2 biến bên trái để tách cặp giá trị (tổng, hiệu) trả về từ `add_sub(8, 2)` sao cho khớp dòng `print`:',
    codeTemplate:
      'def add_sub(a, b): return a + b, a - b\n___BLANK___, ___BLANK___ = add_sub(8, 2)\nprint(total, diff)  # 10 6',
    answer: 'total | diff',
    blanks: [
      { id: 'b1', answer: 'total', hint: 'Biến đầu nhận tổng a + b.' },
      { id: 'b2', answer: 'diff', hint: 'Biến thứ hai nhận hiệu a - b.' },
    ],
    choices: ['total', 'diff', 'sum', '_'],
    hint: 'Nhìn tên 2 biến đang được dùng trong dòng `print(...)` ở cuối.',
    explanation: 'Tuple unpacking gán `total = 10` và `diff = 6` theo đúng thứ tự trả về.',
  },
];
