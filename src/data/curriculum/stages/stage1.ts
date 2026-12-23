import type { StageDataBundle } from "./types";

export const STAGE_1_BUNDLE: StageDataBundle = {
      stageOrder: 1,
      id: "stage_1_python_intermediate",
      topic: "python_intermediate",
      title: "Giai đoạn 1: Python Intermediate, OOP & Concurrency",
      description:
            "Comprehension, lambda, *args/**kwargs, Iterator/Generator, map/filter, Enclosing & Closures, Decorator, functools, contextlib, OOP đầy đủ & Magic Methods, stdlib, dataclass/logging/pytest/argparse và Concurrency.",
      outcome: "Đọc vững mọi kỹ thuật Python Intermediate, lớp OOP, giao thức dunder và xử lý đồng thời thực chiến.",
      lessons: [
            {
                  groupCode: "1.1",
                  title: "Comprehension, lambda & Đóng/Bung Tham số (*args, **kwargs)",
                  subtitle: "Biểu thức comprehension & scope cục bộ, hàm lambda, sorted(key=...) và đóng gói/bung đối số.",
                  difficulty: "basic",
            },
            {
                  groupCode: "1.2",
                  title: "Iterator, Generator & Xử lý lười",
                  subtitle: "iter/next/StopIteration, hàm generator yield, generator expression và map/filter.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.2b",
                  title: "Scope LEGB, Closures, Decorator & Công cụ Hàm",
                  subtitle: "LEGB/Closure, nonlocal, late-binding, @decorator, @functools.wraps, partial, lru_cache & @contextmanager.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.3",
                  title: "OOP Cốt lõi: class, Kế thừa, Đóng gói & Phương thức",
                  subtitle: "__init__/self, attr vs method, Method Chaining, super(), overriding, _internal, @property, @classmethod & @staticmethod.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.3b",
                  title: "OOP Nâng cao: Magic Methods (Giao thức Dunder)",
                  subtitle: "__len__/__getitem__, __str__/__repr__, __call__ và các giao thức lặp, so sánh, ngữ cảnh.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.4",
                  title: "Mô-đun & Thư viện Chuẩn Cốt lõi",
                  subtitle: "import, __main__, Counter, defaultdict, random, time/warnings, re (search/findall/sub) & itertools.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.4b",
                  title: "Kỹ thuật Phần mềm: Enum, Type Hints, dataclass, Logging, Test & CLI",
                  subtitle: "Enum, Type Hints cơ bản & nâng cao, @dataclass, logging, pytest/unittest, so sánh số thực, argparse & tqdm.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.5",
                  title: "[Mở rộng] Đồng thời & Bất đồng bộ (Thread, Process & Async)",
                  subtitle: "Phần mở rộng nâng cao: GIL & ThreadPoolExecutor, ProcessPoolExecutor và asyncio.",
                  difficulty: "advanced",
            },
      ],
      cards: [
            {
                  id: "u-1-1-1",
                  unitCode: "1.1.1",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "List Comprehension & Phạm vi cục bộ",
                  signature:
                        "[expr for x in xs if cond] | [A if cond else B for x in xs]",
                  meaning:
                        "• Muốn lặp và biến đổi thành `list` mới chỉ trong 1 biểu thức gọn, viết `[expr for x in xs]` thay cho vòng `for` + `.append()`.\n• Dùng `if cond` ở **cuối** để lọc bỏ phần tử; dùng `A if cond else B` **trước `for`** để biến đổi mọi phần tử.\n• Biến lặp `x` bên trong `[...]` có **phạm vi cục bộ riêng**, không làm đổi biến `x` cùng tên bên ngoài.",
                  why: "Khởi tạo, lọc và biến đổi `list` gọn rõ mà không cần biến tạm hay làm đổi biến cùng tên bên ngoài.",
                  dataMechanism:
                        "1. `[x * 10 for x in nums if x > 0]` giữ `x = 99` ở ngoài nguyên vẹn, lọc giữ `3, 5, 3` rồi nhân `10` → `[30, 50, 30]`.\n2. `[x if x > 0 else 0 for x in nums]` giữ cả 4 phần tử và biến `-2` thành `0` → `[0, 3, 5, 3]`.",
                  exampleFromNotebook:
                        'x = 99\nnums = [-2, 3, 5, 3]\npositive = [x * 10 for x in nums if x > 0]\nclamped = [x if x > 0 else 0 for x in nums]\nprint(x, positive, clamped)',
                  exampleOutput: "99 [30, 50, 30] [0, 3, 5, 3]",
                  beginnerGotcha:
                        "Đặt `if` lọc ở cuối không có `else`, còn `A if cond else B` phải đứng **trước `for`** — đặt ngược vị trí sẽ báo `SyntaxError`.",
                  advancedNote:
                        "Không nên lồng quá 2 vòng `for` trong một list comprehension vì rất khó đọc và debug.",
                  realWorldLink:
                        "Dùng trong dự án UrbanSound8K CNN để tạo danh sách loại dữ liệu cần xử lý và nhãn bảng so sánh kết quả.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [13, 35] }],
            },
            {
                  id: "u-1-1-1b",
                  unitCode: "1.1.2",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Dict & Set Comprehension ({k: v for ...} & {expr for ...})",
                  signature: "{k: v for k in ks} | {expr for x in xs if cond}",
                  meaning:
                        "• **Dict Comprehension** `{k: v for x in xs}` có dấu hai chấm `:` giữa khóa `k` và giá trị `v` để dựng nhanh `dict` mới.\n• **Set Comprehension** `{expr for x in xs}` dùng `{...}` nhưng **không có `:`**, tự động khử phần tử trùng thành `set`.\n• Cả hai đều có phạm vi cục bộ riêng cho biến lặp như List Comprehension.",
                  why: "Tạo nhanh từ điển ánh xạ hoặc tập các giá trị duy nhất trong 1 dòng biểu thức.",
                  dataMechanism:
                        "1. `{c: {} for c in cols}` tạo từng khóa `c` trỏ tới một dict con `{}` độc lập.\n2. `{n for n in nums if n > 0}` chỉ giữ số dương và khử `3` bị lặp thành `{3, 5}`.",
                  exampleFromNotebook:
                        'cols = ["SEX", "MAR"]\ndict_values = {c: {} for c in cols}\nnums = [-2, 3, 5, 3]\nunique_pos = {n for n in nums if n > 0}\nprint(dict_values, sorted(unique_pos))',
                  exampleOutput: "{'SEX': {}, 'MAR': {}} [3, 5]",
                  beginnerGotcha:
                        "Viết `{}` một mình tạo ra `dict` rỗng chứ **không phải** `set` rỗng (muốn tạo `set` rỗng phải viết `set()`).",
                  advancedNote:
                        "Trong Dict Comprehension, nếu nhiều phần tử tạo ra cùng một khóa `k`, giá trị đến sau sẽ ghi đè giá trị trước.",
                  realWorldLink:
                        "Dùng trong dự án Income Prediction để khởi tạo bảng ánh xạ rỗng cho các cột mã phân loại.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [8] }],
            },
            {
                  id: "u-1-1-2",
                  unitCode: "1.1.3",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Hàm vô danh lambda & sorted(..., key=lambda ...)",
                  signature:
                        "lambda item: item[1] | sorted(rows, key=lambda r: r[1], reverse=True)",
                  meaning:
                        "• `sorted(rows, key=fn)` cần truyền vào **một hàm** trích xuất khóa so sánh; viết `def` riêng cho biểu thức 1 dòng thường khá rườm rà.\n• `lambda tham_số: biểu_thức` tạo hàm vô danh ngắn trong 1 dòng.\n• Thân `lambda` chỉ tính 1 biểu thức duy nhất và **tự động `return`** kết quả đó.",
                  why: "Truyền nhanh quy tắc trích xuất khóa sắp xếp vào `sorted(..., key=...)` hoặc hàm bậc cao.",
                  dataMechanism:
                        "Python đưa từng cặp `(tên, điểm)` vào `lambda item: item[1]` để lấy số điểm làm khóa so sánh giảm dần (`reverse=True`), trả về danh sách mới đã sắp xếp.",
                  exampleFromNotebook:
                        'f1_rows = [("siren", 0.74), ("dog_bark", 0.91), ("horn", 0.82)]\nranked = sorted(f1_rows, key=lambda item: item[1], reverse=True)\nprint(ranked)',
                  exampleOutput: "[('dog_bark', 0.91), ('horn', 0.82), ('siren', 0.74)]",
                  beginnerGotcha:
                        "Thân `lambda` chỉ chứa **1 biểu thức đơn** — không viết được lệnh gán `=`, vòng `for` hay từ khóa `return` bên trong.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN để sắp xếp điểm F1 từng lớp và trong Income Prediction khi biến đổi dữ liệu.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [40] },
                        { nbId: "income_prediction", cells: [21] },
                  ],
            },
            {
                  id: "u-1-1-3",
                  unitCode: "1.1.4",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Đóng gói Tham số khi Định nghĩa Hàm (*args & **kwargs)",
                  signature: "def f(tag, *args, **kwargs): ...",
                  meaning:
                        "• Khi viết hàm tiện ích nhận số lượng **đối số** không cố định, đặt `*` và `**` ở dòng `def` để gom đầu vào thừa.\n• `*args` gom mọi đối số truyền theo **vị trí** (positional arguments) thành một **`tuple`** tên `args` (mặc định là `()`).\n• `**kwargs` gom mọi đối số truyền theo **tên** `key=val` (keyword arguments) thành một **`dict`** tên `kwargs` (mặc định là `{}`).",
                  why: "Viết hàm linh hoạt nhận số lượng tham số tùy ý và dễ chuyển tiếp toàn bộ tham số sang hàm khác.",
                  dataMechanism:
                        "`\"train\"` khớp `tag`; hai số `10, 20` gom vào tuple `(10, 20)`; `lr=0.01` gom vào dict `{'lr': 0.01}`. Gọi `record(\"eval\")` thì `args=()`, `kwargs={}`.",
                  exampleFromNotebook:
                        'def record(tag, *args, **kwargs):\n    return tag, args, kwargs\nprint(record("train", 10, 20, lr=0.01))\nprint(record("eval"))',
                  exampleOutput: "('train', (10, 20), {'lr': 0.01})\n('eval', (), {})",
                  beginnerGotcha:
                        "Đặt `**kwargs` trước `*args` trong dòng `def` gây `SyntaxError`; trong thân hàm `args` là `tuple` nên không gọi `.append()` được.",
                  advancedNote:
                        "`args` và `kwargs` chỉ là tên đặt theo quy ước. Thứ tự chuẩn trong `def`: tham số vị trí → `*args` → tham số bắt buộc ghi tên (keyword-only) → `**kwargs`.",
                  realWorldLink:
                        "Nền tảng để viết hàm bọc `wrapper(*args, **kwargs)` khi xây dựng Decorator.",
            },
            {
                  id: "u-1-1-3b",
                  unitCode: "1.1.5",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Bung Đối số khi Gọi Hàm (*seq & **cfg)",
                  signature: "span(*bounds) | plot(**cfg)",
                  meaning:
                        "• Ngược với lúc định nghĩa, đặt `*` và `**` trong **lời gọi hàm** để trải (bung) tập dữ liệu sẵn có thành từng đối số rời.\n• `*seq` bung từng phần tử của `list`/`tuple` `seq` thành các **đối số vị trí** theo đúng thứ tự.\n• `**cfg` bung từng cặp `key: value` trong `dict` `cfg` thành các **đối số có tên** `key=value` (như `sep=\"-\"`, `end=\"!\"` của `print()`).",
                  why: "Tái sử dụng dict cấu hình hoặc cặp biên đóng gói sẵn qua nhiều lời gọi hàm mà không phải tách tay từng phần tử.",
                  dataMechanism:
                        "`span(*bounds)` bung `(0.85, 1.15)` thành `span(0.85, 1.15)` → `0.3`; `print(\"A\", \"B\", **cfg)` chạy như `print(\"A\", \"B\", sep=\"-\", end=\"!\")`.",
                  exampleFromNotebook:
                        'def span(low, high):\n    return round(high - low, 2)\nbounds = (0.85, 1.15)\ncfg = {"sep": "-", "end": "!"}\nprint(span(*bounds))\nprint("A", "B", **cfg)',
                  exampleOutput: "0.3\nA-B!",
                  beginnerGotcha:
                        "Bung `**cfg` trong lời gọi mà truyền trùng một khóa ở ngoài (như `f(sep=\" \", **cfg)`) sẽ báo `TypeError: got multiple values for keyword argument`.",
                  advancedNote:
                        "`sep` chỉnh ký tự nối giữa các giá trị trong `print(...)` (mặc định là dấu cách), còn `end` chỉnh ký tự kết thúc dòng (mặc định là xuống dòng `\\n`).",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN khi truyền khoảng tỉ lệ ngẫu nhiên và trong Income Prediction khi truyền dict cấu hình vẽ ma trận nhầm lẫn.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [11] },
                        { nbId: "income_prediction", cells: [36] },
                  ],
            },
            {
                  id: "u-1-2-1",
                  unitCode: "1.2.1",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Iterator (iter / next / StopIteration)",
                  signature:
                        "it = iter(xs) | next(it) | next(it, default) → StopIteration",
                  meaning:
                        "• **Iterable** là đối tượng có thể duyệt tuần tự (như `list`, `str`, file mở); **Iterator** giữ con trỏ vị trí hiện tại để phát từng phần tử mà không nạp hết vào RAM.\n• `iter(xs)` tạo iterator; `next(it)` trả phần tử tiếp theo và dịch con trỏ lên trước.\n• Khi đã cạn phần tử, `next(it)` ném `StopIteration` (hoặc trả `default` nếu viết `next(it, default)`).",
                  why: "Hiểu cơ chế vòng `for` kéo từng phần tử từ luồng dữ liệu lớn và lý do `enumerate`, `zip` chỉ duyệt được 1 lượt.",
                  dataMechanism:
                        "`it = iter([10, 20])`: hai lần `next(it)` đầu trả `10` rồi `20`; lần 3 hết phần tử nên `next(it, \"done\")` trả `\"done\"` thay vì ném `StopIteration`.",
                  exampleFromNotebook:
                        'it = iter([10, 20])\nprint(next(it))\nprint(next(it))\nprint(next(it, "done"))',
                  exampleOutput: "10\n20\ndone",
                  beginnerGotcha:
                        "Iterator chỉ đi một chiều **đúng 1 lượt**: sau khi duyệt hết, `list(it)` trả về `[]` và vòng `for` tiếp theo trên cùng `it` sẽ không chạy.",
                  advancedNote:
                        "Vòng `for` thực chất tự gọi `iter(xs)` rồi lặp `next(it)` cho đến khi gặp `StopIteration`. Cách tự viết giao thức `__iter__`/`__next__` trên `class` được học ở cụm `1.3b`.",
                  realWorldLink:
                        "Giải thích hành vi duyệt 1 lượt của `enumerate`, `zip` trong Income Prediction và cơ chế lấy batch trong UrbanSound8K CNN.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [8] },
                        { nbId: "urbansound8k_cnn", cells: [16] },
                  ],
            },
            {
                  id: "u-1-2-1b",
                  unitCode: "1.2.2",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Generator Function (yield — Tạm dừng & Giữ trạng thái)",
                  signature:
                        "def count_up(n): for i in range(1, n + 1): yield i * 10",
                  meaning:
                        "• Muốn tự tạo luồng phát từng phần tử theo nhu cầu thay vì tạo hết `list` trong RAM, dùng hàm có từ khóa `yield` (**generator function**).\n• Khi gặp `yield`, hàm **tạm dừng**, trả ra 1 giá trị và **giữ nguyên toàn bộ biến cục bộ** để lần `next()` sau chạy tiếp ngay dòng kế tiếp.\n• Khi mới gọi `gen = count_up(3)`, thân hàm chưa chạy mà trả về đối tượng generator (là một iterator).",
                  why: "Sinh chuỗi giá trị hoặc đọc dữ liệu lớn từng phần theo yêu cầu mà không cấp phát bộ nhớ cho toàn bộ dãy.",
                  dataMechanism:
                        "`count_up(3)` tạo `gen` đang chờ trước `for`. Hai lần `next(gen)` nhả `10` rồi `20` (đóng băng `i` ở giữa); `list(gen)` kéo nốt `30` rồi dừng.",
                  exampleFromNotebook:
                        "def count_up(n):\n    for i in range(1, n + 1):\n        yield i * 10\ngen = count_up(3)\nprint(next(gen), next(gen), list(gen))",
                  exampleOutput: "10 20 [30]",
                  beginnerGotcha:
                        "Gọi `count_up(3)` không chạy lệnh bên trong ngay (phải qua `next()` hoặc `for`), và generator đã duyệt cạn thì không lặp lại được.",
                  realWorldLink:
                        "Nền tảng cho luồng sinh batch tuần tự và trình duyệt tham số mô hình trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-1-2-1c",
                  unitCode: "1.2.3",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Generator Expression ((expr for ... if ...) — Tính lười)",
                  signature:
                        "(expr for x in xs if cond) | sum(x for x in xs if x > 0)",
                  meaning:
                        "• Dùng `(...)` thay vì `[...]` tạo ra một **Generator Expression** tính **lười** từng phần tử một khi được yêu cầu, không tạo `list` trung gian trong RAM.\n• Rất hữu ích với dữ liệu lớn (như `1_000_000` — Python dùng dấu `_` phân tách chữ số cho dễ đọc).\n• Khi truyền làm đối số duy nhất vào `sum(...)`, `any(...)`, `all(...)`, có thể bỏ bớt cặp ngoặc ngoài: `sum(x for x in xs if x > 0)`.",
                  why: "Tính tổng, đếm hoặc kiểm tra điều kiện trên dãy lớn với chi phí RAM gần như bằng 0.",
                  dataMechanism:
                        "`g = (x * 2 for x in [1, 2, 3])` tạo generator chưa tính trước; `next(g)` tính phần tử đầu `2`, `list(g)` kéo nốt `[4, 6]`. Dòng 2 `sum(...)` cộng trực tiếp `4 + 6 = 10`.",
                  exampleFromNotebook:
                        "g = (x * 2 for x in [1, 2, 3])\nprint(next(g), list(g))\nprint(sum(x for x in [-1, 4, 6] if x > 0))",
                  exampleOutput: "2 [4, 6]\n10",
                  beginnerGotcha:
                        "Dùng `(...)` tạo ra **generator**, **không phải** `tuple` — gọi `list(g)` lần 2 trên cùng `g` sẽ trả về `[]`.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN để cộng tổng tham số huấn luyện mô hình qua biểu thức `sum(...)`.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [23] }],
            },
            {
                  id: "u-1-2-2",
                  unitCode: "1.2.4",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "map() & filter() (Biến đổi & Lọc lười trên Iterator)",
                  signature: "map(fn, xs) | filter(pred, xs)",
                  meaning:
                        "• **`map(fn, xs)`** trả về iterator áp dụng hàm `fn(x)` lên từng phần tử `x` của `xs` theo kiểu lười (có thể truyền hàm `def`, `lambda`, `int`, hoặc phương thức như `str.strip`).\n• **`filter(pred, xs)`** nhận hàm kiểm tra đúng/sai (`pred`, viết tắt của *predicate*) và chỉ giữ lại các phần tử khiến `pred(x)` có giá trị thật.\n• Cả hai đều chưa chạy ngay cho đến khi vòng `for` hoặc `list(...)` kéo từng phần tử.",
                  why: "Kết nối nhiều bước biến đổi và lọc trên luồng dữ liệu theo kiểu lười hoặc tái sử dụng hàm có sẵn.",
                  dataMechanism:
                        "`cleaned = map(str.strip, raw_nums)` chưa cắt khoảng trắng ngay; khi `list(filter(..., cleaned))` chạy, từng chuỗi được `.strip()` (`\" 2 \"` → `\"2\"`) rồi lọc bằng `.isdigit()` thành `['1', '2', '4']`.",
                  exampleFromNotebook:
                        'raw_nums = ["1", " 2 ", "bad", "4"]\ncleaned = map(str.strip, raw_nums)\ndigits_only = list(filter(lambda s: s.isdigit(), cleaned))\nprint(digits_only)',
                  exampleOutput: "['1', '2', '4']",
                  beginnerGotcha:
                        "`print(map(...))` chỉ hiện `<map object at 0x...>` vì nó là iterator lười — cần bọc `list(...)` hoặc lặp `for` và chỉ duyệt được 1 lượt.",
                  advancedNote:
                        "Truyền `str.strip` không kèm `()` nghĩa là truyền chính hàm xử lý chuỗi để `map` tự gọi `str.strip(s)` cho từng phần tử `s`, tương đương `lambda s: s.strip()`.",
                  realWorldLink:
                        "Nền tảng lập trình hàm Python Intermediate để đọc chuỗi biến đổi dữ liệu.",
            },
            {
                  id: "u-1-2-1d",
                  unitCode: "1.2.5",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Nâng cao Generator: yield from, Luồng vô hạn & Bẫy bool(gen) / len(gen)",
                  signature:
                        "yield from sub_gen() | while True: yield n | bool(gen) -> True",
                  meaning: "Khi xây dựng chuỗi generator lồng nhau hoặc luồng sinh dữ liệu dài bất tận, có 3 kỹ thuật và bẫy quan trọng:\n- **`yield from sub()`:** ủy quyền phát tiếp mọi phần tử từ một iterable/generator con `sub()` mà không cần viết vòng `for x in sub(): yield x`.\n- **Generator vô hạn:** Dùng `while True: yield n; n += 1` để tạo luồng sinh ID/batch chạy mãi theo yêu cầu, chỉ lấy từng bước bằng `next(...)` (không bao giờ truyền vào `list(g)`).\n- **Bẫy `bool(gen)` và `len(gen)`:** Mọi đối tượng generator đều có **`bool(gen) == True`** (ngay cả khi bên trong không còn phần tử nào để phát!) và gọi `len(gen)` sẽ báo **`TypeError`** vì generator tính lười không biết trước tổng số phần tử.",
                  why: "Kết nối nhiều generator con gọn sạch bằng `yield from`, tạo luồng ID/lô dữ liệu không giới hạn kích thước và tránh kiểm tra nhầm generator rỗng bằng `if gen:`.",
                  dataMechanism:
                        "`outer()` dùng `yield from sub()` để phát lần lượt `'a'`, `'b'` từ `sub()` rồi phát tiếp `'c'`. Trước khi duyệt, `bool(g)` là `True` (thậm chí một generator rỗng cũng có `bool == True`); `list(g)` kéo hết 3 phần tử `['a', 'b', 'c']`. `counter()` có vòng `while True:` nhưng nhờ `yield` nên mỗi lần `next(c)` chỉ tiến đúng 1 bước (`1`, rồi `2`).",
                  exampleFromNotebook:
                        'def sub():\n    yield "a"\n    yield "b"\ndef outer():\n    yield from sub()\n    yield "c"\ndef counter():\n    n = 1\n    while True:\n        yield n\n        n += 1\ng = outer()\nc = counter()\nprint(bool(g), list(g), next(c), next(c))',
                  exampleOutput: "True ['a', 'b', 'c'] 1 2",
                  beginnerGotcha:
                        "Kiểm tra generator còn dữ liệu bằng `if gen:` luôn ra `True` (kể cả khi `gen` rỗng hoàn toàn hoặc đã duyệt cạn!). Ngoài ra gọi `list(counter())` trên generator vô hạn sẽ lặp vô tận làm treo/tràn RAM.",
                  realWorldLink:
                        "Cơ chế đọc luồng batch liên tục (`infinite loader`) và ghép chuỗi xử lý stream theo tầng.",
            },
            {
                  id: "u-1-2-3",
                  unitCode: "1.2b.1",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Quy tắc LEGB & Closure (Hàm con nhớ biến Hàm cha)",
                  signature:
                        "L(ocal) → E(nclosing) → G(lobal) → B(uilt-in) | def outer(k): def inner(x): ...",
                  meaning:
                        "• Khi hàm lồng trong hàm, Python tìm tên biến theo 4 tầng **LEGB**: **L**ocal (trong hàm hiện tại) → **E**nclosing (trong hàm cha bao quanh) → **G**lobal (cấp file) → **B**uilt-in (tên dựng sẵn như `len`).\n• **Closure (Bao đóng):** Khi hàm cha `make_multiplier(k)` trả về hàm con `mul` rồi kết thúc, `mul` vẫn **giữ sống biến `k`** của tầng Enclosing gắn theo mình.\n• Mỗi lần gọi hàm cha tạo ra một Closure với vùng biến `k` độc lập.",
                  why: "Tạo các hàm cấu hình sẵn đóng gói giá trị riêng mà không dùng biến toàn cục, làm nền tảng trực tiếp cho Decorator.",
                  dataMechanism:
                        "`triple = make_multiplier(3)` trả về hàm `mul` nhớ `k = 3`; `times10` nhớ `k = 10`. Khi gọi `triple(5)`, hàm cha đã xong nhưng `mul` vẫn đọc `k = 3` ở Enclosing để trả về `15`.",
                  exampleFromNotebook:
                        "def make_multiplier(k):\n    def mul(x):\n        return x * k\n    return mul\ntriple = make_multiplier(3)\ntimes10 = make_multiplier(10)\nprint(triple(5), times10(5))",
                  exampleOutput: "15 50",
                  beginnerGotcha:
                        "Phải phân biệt `return mul` (trả về chính hàm con để gọi sau) với `return mul()` (chạy ngay hàm con và trả kết quả).",
                  realWorldLink:
                        "Nền tảng trực tiếp cho Decorator và các hàm tạo cấu hình động.",
            },
            {
                  id: "u-1-2-3b",
                  unitCode: "1.2b.2",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Sửa biến Enclosing trong Closure với nonlocal",
                  signature:
                        "def outer(): count = 0; def step(): nonlocal count; count += 1",
                  meaning:
                        "• Hàm con chỉ *đọc* biến hàm cha thì chạy bình thường, nhưng nếu gán `count += 1` Python coi `count` là biến Local chưa gán và báo `UnboundLocalError`.\n• Khai báo **`nonlocal count`** ở đầu hàm con báo cho Python sửa trực tiếp biến `count` ở tầng **Enclosing** (hàm cha gần nhất).\n• Khác với `global`: `nonlocal` chỉ tìm trong các hàm cha bao quanh chứ không nhảy ra biến cấp file.",
                  why: "Cho phép Closure cập nhật bộ đếm hoặc trạng thái riêng qua nhiều lần gọi mà vẫn độc lập giữa các thể hiện.",
                  dataMechanism:
                        "`c1 = make_counter()` tạo ô `count = 0` riêng cho `c1` (gọi 2 lần tăng lên `1`, `2`); `c2 = make_counter()` tạo ô `count = 0` mới nên bắt đầu lại từ `1`.",
                  exampleFromNotebook:
                        "def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\nc1 = make_counter()\nc2 = make_counter()\nprint(c1(), c1(), c2())",
                  exampleOutput: "1 2 1",
                  beginnerGotcha:
                        "Dùng `nonlocal x` khi không có hàm cha nào định nghĩa `x` sẽ báo `SyntaxError` ngay (không tự tạo biến mới như `global`).",
                  realWorldLink:
                        "Giải thích cách hàm wrapper lưu bộ đếm lượt gọi hoặc bộ nhớ tạm an toàn giữa các lần chạy.",
            },
            {
                  id: "u-1-2-3c",
                  unitCode: "1.2b.3",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Bẫy Late-Binding trong Closure & Cách khóa giá trị (i=i)",
                  signature:
                        "late = [lambda: i for i in range(3)] | fixed = [lambda i=i: i for i in range(3)]",
                  meaning: "**Vấn đề:** Khi tạo nhiều hàm bên trong một vòng `for` (ví dụ `[lambda: i for i in range(3)]`), người mới thường kỳ vọng gọi từng hàm sẽ in `[0, 1, 2]` — nhưng thực tế lại ra `[2, 2, 2]`!\n**Cơ chế Late-Binding (Gắn kết muộn):** Closure không sao chép *giá trị* của biến `i` lúc tạo hàm, mà chỉ giữ *liên kết tới tên biến `i`* ở phạm vi ngoài và **chỉ đi đọc giá trị của `i` vào lúc hàm thực sự được gọi**. Khi vòng `for` đã chạy xong, biến `i` mang giá trị cuối là `2`, nên cả 3 hàm đều trả về `2`.\n**Cách sửa (`i=i`):** Tham số mặc định của hàm được Python tính **ngay tại thời điểm định nghĩa hàm**. Viết `lambda i=i: i` sẽ chụp cứng giá trị tức thời `0`, `1`, `2` vào tham số Local `i` của từng hàm riêng biệt.",
                  why: "Tránh lỗi kinh điển khi sinh nhiều callback, lambda hoặc hàm xử lý trong vòng lặp `for`.",
                  dataMechanism:
                        "Trong `late`, cả 3 `lambda` cùng trỏ tới một biến `i` duy nhất (kết thúc vòng lặp ở `2`), nên `[f() for f in late]` trả `[2, 2, 2]`. Trong `fixed`, vòng lặp lần lượt tạo 3 hàm với giá trị mặc định khóa sẵn `i=0`, `i=1`, `i=2`, nên `[f() for f in fixed]` trả `[0, 1, 2]`.",
                  exampleFromNotebook:
                        "late = [lambda: i for i in range(3)]\nfixed = [lambda i=i: i for i in range(3)]\nprint([f() for f in late], [f() for f in fixed])",
                  exampleOutput: "[2, 2, 2] [0, 1, 2]",
                  beginnerGotcha:
                        "Bẫy này xảy ra với **mọi** hàm tạo trong vòng `for` (cả `def` lồng bên trong lẫn `lambda`), không chỉ riêng list comprehension.",
                  realWorldLink:
                        "Tránh sai lệch âm thầm khi tạo danh sách callback huấn luyện hoặc nút bấm giao diện trong vòng lặp.",
            },
            {
                  id: "u-1-2-4",
                  unitCode: "1.2b.4",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Decorator cơ bản (@decorator & wrapper)",
                  signature: "def dec(fn): def wrapper(*args, **kwargs): ... | @dec",
                  meaning:
                        "• Muốn gắn thêm hành vi dùng chung (như in log, đo thời gian) trước/sau nhiều hàm mà không sửa code bên trong từng hàm, ta dùng **Decorator**.\n• Decorator là hàm nhận hàm gốc `fn`, dùng Closure `wrapper(*args, **kwargs)` chạy thêm việc rồi gọi `fn(*args, **kwargs)` và trả về `wrapper`.\n• Đặt `@trace_call` ngay trên `def square(x):` là cú pháp viết tắt của `square = trace_call(square)`.",
                  why: "Bổ sung chức năng dùng chung (ghi log, tắt tính đạo hàm khi đánh giá) mà giữ nguyên logic chính gọn sạch.",
                  dataMechanism:
                        "1. Lúc định nghĩa `def square(x):`, Python tự chạy `square = trace_call(square)`.\n2. Khi gọi `square(4)`, ta thực chất gọi `wrapper(4)`: in `Calling` trước, rồi gọi `fn(4)` để trả `16`.",
                  exampleFromNotebook:
                        'def trace_call(fn):\n    def wrapper(*args, **kwargs):\n        print("Calling")\n        return fn(*args, **kwargs)\n    return wrapper\n@trace_call\ndef square(x):\n    return x * x\nprint(square(4))',
                  exampleOutput: "Calling\n16",
                  beginnerGotcha:
                        "Quên `return wrapper` ở cuối decorator (hoặc viết nhầm `return wrapper()`) sẽ biến hàm được trang trí thành `None` và gây `TypeError` khi gọi.",
                  advancedNote:
                        "Nếu muốn viết decorator nhận thêm tham số cấu hình (như `@repeat(3)`), bạn thêm một hàm bọc ngoài nhận `3` và trả về hàm decorator (3 tầng `def` lồng nhau).",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN với decorator `@torch.no_grad()` gắn trên hàm đánh giá mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
            },
            {
                  id: "u-1-2-4b",
                  unitCode: "1.2b.5",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Giữ Metadata cho Hàm Bọc với @functools.wraps",
                  signature: "@functools.wraps(fn) trên def wrapper(*args, **kwargs):",
                  meaning:
                        "• Mỗi hàm Python đều lưu **metadata** (thông tin mô tả chính nó) như `fn.__name__` (tên hàm) và `fn.__doc__` (chuỗi tài liệu docstring dưới dòng `def`).\n• Vì decorator thay `square` bằng `wrapper`, nếu không xử lý thì `square.__name__` bị biến thành `\"wrapper\"` và docstring bị mất.\n• Gắn **`@functools.wraps(fn)`** ngay trên `def wrapper(...)` để sao chép nguyên metadata của `fn` sang `wrapper`.",
                  why: "Giúp debug, đọc log và các công cụ sinh tài liệu nhận đúng tên và mô tả của hàm gốc thay vì hiện `wrapper`.",
                  dataMechanism:
                        "Trong ví dụ, `bad` không dùng `wraps` nên `bad.__name__` là `'wrapper'`; `good` dùng `@functools.wraps(fn)` nên `good.__name__` giữ nguyên `'good'` và `good.__doc__` giữ nguyên `'Binh phuong'`.",
                  exampleFromNotebook:
                        'import functools\ndef raw_dec(fn):\n    def wrapper(*args, **kwargs): return fn(*args, **kwargs)\n    return wrapper\ndef clean_dec(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs): return fn(*args, **kwargs)\n    return wrapper\n@raw_dec\ndef bad(x): return x\n@clean_dec\ndef good(x):\n    """Binh phuong"""\n    return x * x\nprint(bad.__name__, good.__name__, good.__doc__)',
                  exampleOutput: "wrapper good Binh phuong",
                  beginnerGotcha:
                        "Phải truyền đúng hàm gốc `fn` vào `@functools.wraps(fn)` và đặt ngay trên `def wrapper` — viết thiếu `(fn)` sẽ gây `TypeError`.",
                  realWorldLink:
                        "Quy chuẩn bắt buộc khi viết các decorator tái sử dụng trong thư viện Python và framework ML.",
            },
            {
                  id: "u-1-2-5",
                  unitCode: "1.2b.6",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "functools.partial (Khóa trước một phần đối số)",
                  signature:
                        "from functools import partial | fn2 = partial(fn, arg=val)",
                  meaning: "**Vấn đề:** Đôi khi bạn có một hàm tổng quát nhiều tham số như `int(s, base=10)` (chuyển chuỗi `s` sang số nguyên, `base=16` là hệ thập lục phân) hoặc `power(base, exp)`, và muốn tạo nhanh một biến thể đã cố định sẵn một vài đối số hoặc cần truyền vào nơi chỉ nhận hàm 1 tham số.\n**`functools.partial(fn, ...)`** nhận vào hàm gốc `fn` cùng các đối số muốn **đóng băng sẵn**, rồi trả về một hàm mới gọn hơn: khi gọi hàm mới, nó tự gộp các đối số đã khóa với phần đối số bạn truyền thêm và gọi `fn`.",
                  why: "Tái sử dụng hàm tổng quát với cấu hình mặc định cố định mà không cần viết thêm các hàm bọc `def` rườm rà.",
                  dataMechanism:
                        '`parse_hex = partial(int, base=16)` đóng băng `base=16`; khi gọi `parse_hex("ff")`, Python thực thi `int("ff", base=16)` → `255`. Tương tự `square = partial(power, exp=2)` biến `square(5)` thành `power(5, exp=2)` → `25`.',
                  exampleFromNotebook:
                        'from functools import partial\nparse_hex = partial(int, base=16)\ndef power(base, exp): return base ** exp\nsquare = partial(power, exp=2)\nprint(parse_hex("ff"), square(5))',
                  exampleOutput: "255 25",
                  beginnerGotcha:
                        "Nếu bạn khóa một tham số theo **vị trí** (`partial(power, 2)`), giá trị `2` luôn điền vào tham số đầu tiên (`base=2`); muốn khóa tham số phía sau (`exp=2`) thì phải ghi rõ tên `exp=2`.",
                  realWorldLink:
                        "Chuẩn Python Intermediate để cấu hình sẵn callback tiền xử lý hoặc hàm biến đổi có tham số cố định.",
            },
            {
                  id: "u-1-2-5b",
                  unitCode: "1.2b.7",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "@functools.lru_cache (Lưu đệm kết quả hàm)",
                  signature:
                        "@functools.lru_cache(maxsize=128)",
                  meaning: "**Vấn đề:** Hàm đệ quy như `fib(n)` bị gọi lặp lại với cùng đầu vào khiến chương trình rất chậm.\n- **`@functools.lru_cache(maxsize=...)`:** tạo bộ nhớ đệm nội bộ kiểu `dict` lưu kết quả theo bộ đối số; gặp lại đầu vào cũ (cache hit) sẽ trả ngay kết quả.\n- **LRU (Least Recently Used):** vượt `maxsize` sẽ tự xóa mục lâu nhất chưa dùng để tiết kiệm RAM.\n- **`.cache_info()`:** trả về thông tin bộ đệm gồm `hits`, `misses`, `maxsize` và `.currsize` (số mục hiện đang lưu trong cache).",
                  why: "Tăng tốc hàng nghìn lần các hàm đệ quy hoặc tra cứu/tính toán thuần túy lặp lại cùng đầu vào.",
                  dataMechanism:
                        "Khi gắn `@lru_cache(maxsize=64)` lên `fib(n)`, lời gọi `fib(20)` chỉ tính mỗi giá trị `fib(0)..fib(20)` đúng **1 lần** rồi đọc lại từ bộ đệm (21 mục lưu trong `fib.cache_info().currsize`), cho `6765` tức thì thay vì bùng nổ hàng chục nghìn lời gọi đệ quy.",
                  exampleFromNotebook:
                        "from functools import lru_cache\n@lru_cache(maxsize=64)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\nprint(fib(20), fib.cache_info().currsize)",
                  exampleOutput: "6765 21",
                  beginnerGotcha:
                        "Vì cache dùng bảng tra kiểu `dict`, mọi đối số truyền vào hàm gắn `@lru_cache` **bắt buộc phải hashable** (`list` hoặc `dict` sẽ văng `TypeError: unhashable type`). Đặt `maxsize=None` trên luồng đầu vào luôn mới sẽ làm RAM tăng dần không giải phóng.",
                  realWorldLink:
                        "Tối ưu các hàm tra cứu/biến đổi lặp lại trên cùng đầu vào trong pipeline Python.",
            },
            {
                  id: "u-1-2-6",
                  unitCode: "1.2b.8",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "contextlib (@contextmanager)",
                  signature:
                        "@contextmanager def ctx(): try: yield resource finally: cleanup()",
                  meaning:
                        "• Muốn tự tạo khối `with ... as ...:` (đảm bảo thiết lập lúc vào và dọn dẹp lúc ra, kể cả khi gặp lỗi), gắn **`@contextmanager`** (từ `contextlib`) lên hàm generator có **đúng 1 lệnh `yield`**.\n• Code trước `yield` chạy lúc vào khối `with`; giá trị sau `yield` gán cho biến sau `as`.\n• Phần `finally:` sau `yield` luôn chạy lúc thoát khối `with`.",
                  why: "Viết nhanh khối quản lý tài nguyên hoặc trạng thái tạm thời chỉ bằng vài dòng hàm thay vì viết cả một `class`.",
                  dataMechanism:
                        "Vào `with session(\"train\") as s:`, phần trước `yield` in `open train` và giao `{'name': 'train'}` cho `s`; thân `with` in `work train`; khi thoát khối, `finally:` in `close train`.",
                  exampleFromNotebook:
                        'from contextlib import contextmanager\n@contextmanager\ndef session(name):\n    print("open", name)\n    try:\n        yield {"name": name}\n    finally:\n        print("close", name)\nwith session("train") as s:\n    print("work", s["name"])',
                  exampleOutput: "open train\nwork train\nclose train",
                  beginnerGotcha:
                        "Quên bọc `yield` trong `try ... finally` khiến bước dọn dẹp bị bỏ qua nếu khối `with` bên trong phát sinh lỗi.",
                  advancedNote:
                        "Hàm gắn `@contextmanager` lúc chạy phải `yield` đúng 1 lần (rẽ nhánh không tới hoặc `yield` > 1 lần báo `RuntimeError`). Cách viết đầy đủ bằng `class` (`__enter__`/`__exit__`) nằm ở bài `1.3b`.",
                  realWorldLink:
                        "Giải thích cơ chế gọn nhẹ đằng sau các khối ngữ cảnh như `with torch.no_grad():` và timer đo hiệu năng.",
            },
            {
                  id: "u-1-4-1",
                  unitCode: "1.3.1",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "class, object, __init__ & self (Nền tảng OOP)",
                  signature:
                        "class Sample: def __init__(self, name): self.name = name",
                  meaning:
                        "• **`class`** là bản thiết kế gom dữ liệu và hàm xử lý liên quan vào một khuôn mẫu; **`object` (instance)** là một thực thể đúc ra từ `class` đó (như `Sample(\"dog\", 22050)`).\n• **`__init__(self, ...)`** tự động chạy ngay khi tạo đối tượng mới để gán dữ liệu ban đầu lên đối tượng.\n• **`self`** bắt buộc đứng đầu mọi phương thức thường để chỉ **chính đối tượng đang gọi** (Python tự truyền ngầm đối tượng vào `self`).",
                  why: "Đóng gói dữ liệu và hành vi của một thực thể vào một khuôn mẫu rõ ràng để tạo nhiều đối tượng độc lập.",
                  dataMechanism:
                        "`s = Sample(\"dog\", 22050)` cấp phát đối tượng mới rồi gọi `__init__(s, \"dog\", 22050)`, gán `s.name` và `s.sr`. Gọi `s.describe()` tự truyền `s` vào `self` để đọc lại.",
                  exampleFromNotebook:
                        'class Sample:\n    def __init__(self, name, sr):\n        self.name = name\n        self.sr = sr\n    def describe(self):\n        return f"{self.name}@{self.sr}"\ns = Sample("dog", 22050)\nprint(s.name, s.describe())',
                  exampleOutput: "dog dog@22050",
                  beginnerGotcha:
                        "Trong `__init__`, gán `name = name` mà quên `self.name = name` thì biến đó biến mất ngay khi `__init__` kết thúc; quên tham số `self` ở phương thức sẽ gây `TypeError`.",
                  realWorldLink:
                        "Nền tảng để hiểu cách khởi tạo đối tượng nguồn dữ liệu trong Income Prediction và các lớp `Dataset`, `Module` ở GĐ 8.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [5] }],
            },
            {
                  id: "u-1-4-1b",
                  unitCode: "1.3.2",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Thuộc tính (obj.attr) vs Phương thức (obj.method())",
                  signature: "obj.attr | obj.method()",
                  meaning:
                        "• **Thuộc tính (`obj.attr`):** biến dữ liệu gắn trên `self` (như `box.items`). Khi đọc hoặc sửa **không có dấu ngoặc tròn `()`**.\n• **Phương thức (`obj.method()`):** hàm định nghĩa bên trong `class`. Khi gọi **bắt buộc có `()`**; Python tự truyền `obj` vào tham số đầu `self`.\n• Không có `()` sau tên phương thức thì Python chỉ trả về tham chiếu hàm chứ chưa chạy lệnh bên trong.",
                  why: "Phân biệt dứt điểm lúc nào viết `()` và lúc nào không khi làm việc với đối tượng Python và thư viện.",
                  dataMechanism:
                        "`box = Box([10, 20])` gắn thuộc tính `box.items`; `box.count()` gọi phương thức trả về `2`, còn `box.items` đọc thẳng danh sách `[10, 20]`.",
                  exampleFromNotebook:
                        "class Box:\n    def __init__(self, items):\n        self.items = items\n    def count(self):\n        return len(self.items)\nbox = Box([10, 20])\nprint(box.items, box.count())",
                  exampleOutput: "[10, 20] 2",
                  beginnerGotcha:
                        "Gắn nhầm `()` sau thuộc tính dữ liệu (như `box.items()`) gây `TypeError: 'list' object is not callable`.",
                  realWorldLink:
                        "Nền tảng phân biệt thuộc tính dữ liệu (`.shape`, `.columns`) với phương thức xử lý (`.mean()`, `.fit()`) trong NumPy, Pandas và Scikit-learn.",
            },
            {
                  id: "u-1-4-1c",
                  unitCode: "1.3.3",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Method Chaining (return self & nối chuỗi .step1().step2())",
                  signature: "def add(self, x): ...; return self | obj.add(10).add(20)",
                  meaning:
                        "• Phương thức sửa tại chỗ như `list.append()` trả về `None` nên không thể gọi chấm tiếp phía sau.\n• Nếu ở cuối phương thức bạn viết **`return self`** (hoặc trả về đối tượng mới), kết quả trả về vẫn là một đối tượng hợp lệ để gọi nối tiếp phương thức khác.\n• Chuỗi **`a.step1().step2()`** luôn thực thi tuần tự từ **trái sang phải**.",
                  why: "Đọc và viết thành thạo các chuỗi biến đổi dữ liệu liên hoàn trong Pandas và PyTorch.",
                  dataMechanism:
                        "`PipelineBox().add(10)` thêm `10` và `return self` (chính đối tượng `box`); `.add(20)` tiếp tục chạy trên `self` đó bên phải → `box.items == [10, 20]`.",
                  exampleFromNotebook:
                        "class PipelineBox:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        self.items.append(x)\n        return self\nbox = PipelineBox().add(10).add(20)\nprint(box.items)",
                  exampleOutput: "[10, 20]",
                  beginnerGotcha:
                        "Quên `return self` ở phương thức sửa trạng thái làm kết quả thành `None`, khiến bước chấm tiếp theo báo `AttributeError: 'NoneType' object has no attribute ...`.",
                  realWorldLink:
                        "Dùng trong Income Prediction cho chuỗi `.groupby(...).agg(...).reset_index()` và trong UrbanSound8K CNN cho chuỗi biến đổi tensor.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [15] },
                        { nbId: "urbansound8k_cnn", cells: [9] },
                  ],
            },
            {
                  id: "u-1-4-2",
                  unitCode: "1.3.4",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Kế thừa (class Child(Parent)) & super().__init__()",
                  signature:
                        "class Child(Parent): def __init__(self): super().__init__()",
                  meaning:
                        "• Khi lớp mới cần tái sử dụng toàn bộ thuộc tính và phương thức của lớp có sẵn, viết **`class Child(Parent):`** (**kế thừa**).\n• Nếu `Child` tự viết `def __init__` mới, nó sẽ che mất `__init__` của `Parent`.\n• Phải gọi **`super().__init__(...)`** bên trong `Child.__init__` để chạy phần thiết lập nền của lớp cha trước khi gán thuộc tính riêng.",
                  why: "Tái sử dụng trọn vẹn phần khung có sẵn từ lớp nền thư viện (`Dataset`, `nn.Module`) mà chỉ cần viết phần mở rộng riêng.",
                  dataMechanism:
                        "`ScaleStep(\"norm\", 2)` gọi `super().__init__(\"norm\")` để `BaseStep.__init__` gán `self.name = \"norm\"`, sau đó gán tiếp `self.factor = 2`.",
                  exampleFromNotebook:
                        'class BaseStep:\n    def __init__(self, name): self.name = name\nclass ScaleStep(BaseStep):\n    def __init__(self, name, factor):\n        super().__init__(name)\n        self.factor = factor\ns = ScaleStep("norm", 2)\nprint(s.name, s.factor)',
                  exampleOutput: "norm 2",
                  beginnerGotcha:
                        "Quên `super().__init__()` trong `__init__` của lớp con khiến thuộc tính của lớp cha chưa từng được tạo và gây `AttributeError` khi truy cập.",
                  advancedNote:
                        "Ngay trong Python chuẩn, kiểu `bool` cũng kế thừa từ `int`, nên `isinstance(True, int)` là `True` và `True + True == 2`.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN khi mọi lớp `Dataset` và `nn.Module` đều bắt buộc gọi `super().__init__()`.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16, 22] }],
            },
            {
                  id: "u-1-4-2a",
                  unitCode: "1.3.5",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Ghi đè Phương thức (Overriding) & super().method()",
                  signature:
                        "class Child(Parent): def run(self): base = super().run(); ...",
                  meaning:
                        "• **Ghi đè (Overriding):** Lớp con định nghĩa lại một phương thức **cùng tên** với lớp cha để thay thế hoặc tùy biến hành vi khi gọi `child.run()`.\n• Nếu muốn giữ lại kết quả xử lý của lớp cha rồi mới bổ sung thêm bước mới, gọi **`super().ten_method(...)`** ở bên trong.\n• Python luôn ưu tiên tìm phương thức trên lớp con trước; không thấy mới dò lên lớp cha.",
                  why: "Tùy biến từng hành vi cụ thể của lớp cha mà không phải chép lại toàn bộ logic nền.",
                  dataMechanism:
                        "`ScaleStep.run()` gọi `super().run()` chạy `BaseStep.run()` lấy `'Base:norm'`, rồi ghép thêm `'*2'` trả về `'Base:norm*2'`.",
                  exampleFromNotebook:
                        'class BaseStep:\n    def __init__(self, name): self.name = name\n    def run(self): return f"Base:{self.name}"\nclass ScaleStep(BaseStep):\n    def __init__(self, name, factor):\n        super().__init__(name)\n        self.factor = factor\n    def run(self): return f"{super().run()}*{self.factor}"\nprint(ScaleStep("norm", 2).run())',
                  exampleOutput: "Base:norm*2",
                  beginnerGotcha:
                        "Viết nhầm `self.run()` thay vì `super().run()` bên trong phương thức `run` của lớp con sẽ gọi lặp vô tận chính nó và gây `RecursionError`.",
                  realWorldLink:
                        "Nền tảng để hiểu cách lớp con tùy biến hàm `forward()` hoặc `transform()` từ lớp nền của framework ML/DL.",
            },
            {
                  id: "u-1-4-4b",
                  unitCode: "1.3.6",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Quy ước Đóng gói (_internal & Name Mangling __name)",
                  signature: "self._x (quy ước nội bộ) | self.__x → _TenClass__x",
                  meaning:
                        "• Python không có khóa bảo mật chặn truy cập tuyệt đối; đóng gói dữ liệu dựa trên quy ước đặt tên.\n• **`_x`** (1 gạch dưới ở đầu): quy ước báo đây là **chi tiết nội bộ**, bên ngoài không nên sửa trực tiếp dù Python vẫn cho phép đọc/ghi.\n• **`__x`** (2 gạch dưới ở đầu, không có `__` ở cuối): kích hoạt **name mangling** — bên trong `class Box`, Python tự đổi tên thành `_Box__x` để tránh trùng tên với lớp con.",
                  why: "Phân biệt dữ liệu giao diện bên ngoài với chi tiết nội bộ và tránh xung đột tên khi kế thừa.",
                  dataMechanism:
                        "`self._items` giữ nguyên tên `b._items`, còn `self.__tag` bị đổi tên thành `b._Box__tag` (gọi thẳng `b.__tag` ngoài lớp sẽ báo `AttributeError`).",
                  exampleFromNotebook:
                        'class Box:\n    def __init__(self, items):\n        self._items = items\n        self.__tag = "v1"\nb = Box([1, 2, 3])\nprint(b._items, b._Box__tag)',
                  exampleOutput: "[1, 2, 3] v1",
                  beginnerGotcha:
                        "Đừng nhầm `__x` là khóa `private` tuyệt đối: thực chất nó chỉ đổi tên thành `_TenClass__x` (và cũng khác với tên đặc biệt có `__` ở cả hai đầu như `__init__`).",
                  realWorldLink:
                        "Giúp đọc hiểu các thuộc tính nội bộ đặt tên kiểu `coef_` hay `_estimator` trong Pandas, Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-4",
                  unitCode: "1.3.7",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Thuộc tính tính toán & chỉ đọc với @property",
                  signature: "@property def count(self): return len(self._items)",
                  meaning:
                        "• Muốn `box.count` luôn tính động theo dữ liệu hiện tại nhưng đọc gọn như thuộc tính `box.count` (không `()`), gắn **`@property`** lên phương thức.\n• Khi đọc `b.count`, Python tự động gọi hàm `count(self)` ở bên dưới và trả kết quả về.\n• Khi chỉ khai báo `@property`, thuộc tính mặc định là **chỉ đọc** (gán `b.count = 5` sẽ báo `AttributeError`).",
                  why: "Tạo giao diện đọc thuộc tính gọn gàng, luôn đồng bộ theo trạng thái nội bộ và kiểm soát được việc gán đè.",
                  dataMechanism:
                        "Đọc `b.count` lần 1 chạy `len(self._items)` ra `3`; sau khi thêm `4`, đọc `b.count` lần 2 tự tính lại ra `4`.",
                  exampleFromNotebook:
                        "class Box:\n    def __init__(self, items):\n        self._items = items\n    @property\n    def count(self): return len(self._items)\nb = Box([1, 2, 3])\nfirst = b.count\nb._items.append(4)\nprint(first, b.count)",
                  exampleOutput: "3 4",
                  beginnerGotcha:
                        "Gọi `b.count()` có dấu ngoặc `()` gây `TypeError: 'int' object is not callable` vì `@property` đã chạy hàm và trả thẳng con số `3`.",
                  advancedNote:
                        "Khi cần cho phép gán kèm kiểm tra hợp lệ, bạn gắn thêm decorator `@count.setter` ngay dưới phương thức setter.",
                  realWorldLink:
                        "Xuất hiện liên tục ở các thuộc tính tính động và chỉ đọc trong Pandas, Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-5",
                  unitCode: "1.3.8",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Class Method (@classmethod) & Factory Method",
                  signature: "@classmethod def from_dict(cls, d): return cls(**d)",
                  meaning:
                        "• Khác với phương thức thường gọi trên đối tượng và nhận `self`, **`@classmethod`** được gọi thẳng từ **tên lớp** (`Config.from_dict(...)`) và nhận chính **lớp đó** vào tham số đầu **`cls`**.\n• Công dụng chính là viết **Factory Method** — tạo đối tượng mới từ nhiều định dạng đầu vào (như `dict`, chuỗi) qua `return cls(...)`.",
                  why: "Khởi tạo đối tượng linh hoạt từ nhiều nguồn mà không phải nhồi nhiều nhánh `if` vào `__init__`.",
                  dataMechanism:
                        "`Config.from_dict(...)` tự truyền `cls = Config`, nên `cls(0.001, 30)` chạy tương đương `Config(0.001, 30)` và trả về instance mới.",
                  exampleFromNotebook:
                        'class Config:\n    def __init__(self, lr, epochs):\n        self.lr, self.epochs = lr, epochs\n    @classmethod\n    def from_dict(cls, d):\n        return cls(d["lr"], d["epochs"])\ncfg = Config.from_dict({"lr": 0.001, "epochs": 30})\nprint(cfg.lr, cfg.epochs)',
                  exampleOutput: "0.001 30",
                  beginnerGotcha:
                        "Quên tham số đầu `cls` hoặc gọi `Config(...)` cứng tên lớp thay vì `cls(...)` (lớp con kế thừa gọi lại sẽ tạo nhầm kiểu lớp cha).",
                  realWorldLink:
                        "Mẫu thiết kế phổ biến trong `pd.DataFrame.from_dict(...)` và các lớp `Config.from_pretrained(...)`.",
            },
            {
                  id: "u-1-4-6",
                  unitCode: "1.3.9",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Static Method (@staticmethod) vs Class Method",
                  signature: "@staticmethod def is_valid(x): return x >= 0",
                  meaning:
                        "• **Phương thức thường:** nhận `self` (đối tượng) để đọc/sửa dữ liệu riêng của từng instance.\n• **`@classmethod`:** nhận `cls` (lớp) để tạo instance mới hoặc thao tác cấp lớp.\n• **`@staticmethod`:** là hàm tiện ích bình thường đặt gọn trong `class` — **không nhận `self`** và **không nhận `cls`**.",
                  why: "Gom các hàm kiểm tra/tính toán liên quan trực tiếp đến khái niệm của lớp vào cùng namespace cho gọn.",
                  dataMechanism:
                        "`Sample.is_valid_sr(22050)` truyền thẳng `22050` vào `sr` (không chèn thêm `self` hay `cls`), kiểm tra `22050 > 0` → `True`.",
                  exampleFromNotebook:
                        "class Sample:\n    def __init__(self, sr): self.sr = sr\n    @staticmethod\n    def is_valid_sr(sr):\n        return sr > 0\nprint(Sample.is_valid_sr(22050))",
                  exampleOutput: "True",
                  beginnerGotcha:
                        "Viết nhầm `self` vào tham số đầu của hàm `@staticmethod` sẽ làm lời gọi `Sample.is_valid_sr(22050)` gán `22050` vào `self` hoặc lỗi thiếu đối số.",
                  realWorldLink:
                        "Phân biệt rõ `self`, `cls` và `@staticmethod` khi đọc mã nguồn Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-2b",
                  unitCode: "1.3.10",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Lớp Trừu tượng (abc.ABC & @abstractmethod)",
                  signature:
                        "class Base(ABC): @abstractmethod def run(self): ...",
                  meaning: "**Vấn đề:** Khi nhiều thành viên viết các lớp con khác nhau (như nhiều bộ tiền xử lý), bạn muốn ép mọi lớp con đều phải cài một phương thức chuẩn.\n- **`abc.ABC`:** lớp cơ sở đánh dấu khuôn mẫu trừu tượng.\n- **`@abstractmethod`:** gắn lên phương thức bắt buộc lớp con phải ghi đè (thường đặt thân rỗng bằng `pass` hoặc dấu ba chấm `...`); thiếu cài đặt hoặc khởi tạo trực tiếp `Base()` sẽ báo `TypeError`.",
                  why: "Ép buộc mọi lớp cài đặt con tuân thủ đúng giao diện chung (như mọi bộ tiền xử lý đều phải có `.transform()`).",
                  dataMechanism:
                        "`Base` kế thừa `ABC` với `@abstractmethod def run(self)`. `Worker(Base)` cài đầy đủ `run(self)` nên khởi tạo thành công `Worker().run() -> 'ok'`.",
                  exampleFromNotebook:
                        'from abc import ABC, abstractmethod\nclass Base(ABC):\n    @abstractmethod\n    def run(self): ...\nclass Worker(Base):\n    def run(self):\n        return "ok"\nprint(Worker().run())',
                  exampleOutput: "ok",
                  beginnerGotcha:
                        "Cố tạo đối tượng trực tiếp từ lớp trừu tượng `Base()` hoặc lớp con quên cài `@abstractmethod` sẽ ném `TypeError: Can't instantiate abstract class`.",
                  realWorldLink:
                        "Thiết kế giao diện chuẩn cho Transformer/Dataset trong dự án thực chiến.",
            },
            {
                  id: "u-1-4-2c",
                  unitCode: "1.3.11",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Thứ tự Kế thừa (__mro__) & Ngoại lệ Tùy biến (Exception)",
                  signature:
                        "Class.__mro__ | class MyError(Exception): pass",
                  meaning: "Hai cơ chế kế thừa hay dùng khi thiết kế hệ thống lớp:\n- **MRO (`__mro__`):** Khi đa kế thừa `class C(A, B):`, thuộc tính `__mro__` ghi lại thứ tự tìm kiếm phương thức từ trái sang phải (`C -> A -> B -> ...`).\n- **Ngoại lệ tùy biến:** Tạo lớp con kế thừa **`Exception`** (`class CustomErr(Exception): pass`) để đặt tên lỗi mang đúng ngữ nghĩa bài toán thay vì ném chung chung `ValueError` (kiểm tra quan hệ lớp bằng `issubclass(Child, Parent)`).",
                  why: "Hiểu thứ tự `super()` chuyển tiếp khi đa kế thừa và phân loại rõ lỗi nghiệp vụ riêng để `try/except` bắt chính xác.",
                  dataMechanism:
                        "`C.__mro__[:4]` liệt kê thứ tự tìm phương thức `C -> A -> B -> Base`; `CustomErr` là lớp con hợp lệ của `Exception` nên `issubclass(CustomErr, Exception)` trả về `True`.",
                  exampleFromNotebook:
                        'class Base: pass\nclass A(Base): pass\nclass B(Base): pass\nclass C(A, B): pass\nclass CustomErr(Exception): pass\nprint([cls.__name__ for cls in C.__mro__[:4]], issubclass(CustomErr, Exception))',
                  exampleOutput: "['C', 'A', 'B', 'Base'] True",
                  beginnerGotcha:
                        "Khi tạo lỗi tùy biến, phải kế thừa `Exception` chứ không kế thừa `BaseException` (vì `except Exception:` sẽ không bắt được lỗi kế thừa thẳng `BaseException`).",
                  realWorldLink:
                        "Tách biệt lỗi miền nghiệp vụ (`InvalidSampleRateError`) và đọc chuỗi kế thừa framework trong PyTorch/Scikit-learn.",
            },
            {
                  id: "u-1-4-3",
                  unitCode: "1.3b.1",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Magic Methods cho Tập hợp (__len__ & __getitem__)",
                  signature:
                        "len(obj) → __len__(self) | obj[i] → __getitem__(self, idx)",
                  meaning:
                        "• **Magic Methods** (tên dạng `__tên__`) là phương thức Python **tự động gọi** khi bạn dùng cú pháp chuẩn trên đối tượng tự tạo.\n• `len(obj)` tự gọi `obj.__len__()`; `obj[idx]` tự gọi `obj.__getitem__(idx)`.\n• Khi chưa cài `__iter__`, vòng `for` và `list(obj)` cũng có thể duyệt theo chỉ số `0, 1, ...` qua `__getitem__` đến khi gặp `IndexError`.",
                  why: "`__len__` cung cấp tổng số mẫu và `__getitem__` cung cấp truy xuất từng mẫu — giao thức cốt lõi của `Dataset` trong PyTorch.",
                  dataMechanism:
                        "`len(seq)` gọi `__len__()` → `2`; `seq[1]` gọi `__getitem__(1)` → `('b', 1)`; `list(seq)` duyệt chỉ số `0, 1` thành `[('a', 0), ('b', 1)]`.",
                  exampleFromNotebook:
                        'class MiniSequence:\n    def __init__(self, data): self.data = data\n    def __len__(self): return len(self.data)\n    def __getitem__(self, idx): return (self.data[idx], idx)\nseq = MiniSequence(["a", "b"])\nprint(len(seq), seq[1], list(seq))',
                  exampleOutput: "2 ('b', 1) [('a', 0), ('b', 1)]",
                  beginnerGotcha:
                        "Cài `__getitem__` nhưng quên `__len__` khiến `len(obj)` hoặc bộ tải batch cần tổng kích thước báo `TypeError`.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN để xây dựng lớp `Dataset` cho `DataLoader`.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-1-4-3e",
                  unitCode: "1.3b.2",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Giao thức Lặp trên Class (__iter__ & __next__)",
                  signature:
                        "def __iter__(self): ... | def __next__(self): ...",
                  meaning: "**Vấn đề:** Muốn một lớp tự thiết kế hỗ trợ vòng `for` và `list(...)` nhiều lượt độc lập như `list` (không bị cạn sau lượt 1).\n- **`__iter__(self)`:** trả về một **đối tượng Iterator mới** mỗi lần bắt đầu lặp.\n- **`__next__(self)`:** trả về phần tử kế tiếp và ném `StopIteration` khi hết dữ liệu.",
                  why: "Hoàn thiện bài `1.2.1` để tự cài đối tượng lặp lại được nhiều lần cho lớp dữ liệu riêng.",
                  dataMechanism:
                        "`CounterSeq(3)` cài `__iter__(self)` trả về một `CounterIter(3)` mới mỗi lần lặp, nên gọi `list(seq)` hai lần đều cho `[0, 1, 2]` (không bị cạn ở lượt 2).",
                  exampleFromNotebook:
                        'class CounterSeq:\n    def __init__(self, limit):\n        self.limit = limit\n    def __iter__(self):\n        return CounterIter(self.limit)\nclass CounterIter:\n    def __init__(self, limit):\n        self.cur, self.limit = 0, limit\n    def __iter__(self): return self\n    def __next__(self):\n        if self.cur >= self.limit:\n            raise StopIteration\n        val = self.cur\n        self.cur += 1\n        return val\nseq = CounterSeq(3)\nprint(list(seq), list(seq))',
                  exampleOutput: "[0, 1, 2] [0, 1, 2]",
                  beginnerGotcha:
                        "Gom `__iter__` trả `self` chung với `__next__` ngay trên cùng một lớp container làm đối tượng chỉ duyệt được đúng 1 lần rồi rỗng mãi mãi!",
                  realWorldLink:
                        "Hiểu cách `range()`, `dict.keys()`, PyTorch `DataLoader` cho phép duyệt lặp lại nhiều epoch mà không bị cạn sau epoch 1.",
            },
            {
                  id: "u-1-4-3f",
                  unitCode: "1.3b.3",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "So sánh Đối tượng (__eq__, __lt__, __hash__)",
                  signature:
                        "def __eq__(self, other): ... | def __lt__(self, other): ...",
                  meaning: "**Vấn đề:** Mặc định `a == b` trên lớp tự tạo chỉ so sánh xem hai biến có trỏ cùng ô nhớ (`is`) hay không, chứ không so sánh dữ liệu bên trong.\n- **`__eq__(self, other)`:** định nghĩa phép `==` theo giá trị (kiểm tra `isinstance` trước khi so sánh).\n- **`__lt__(self, other)`:** định nghĩa phép `<` để dùng được với `sorted(...)`.\n- **Bẫy `__hash__`:** tự viết `__eq__` làm Python đặt `__hash__ = None` (không đưa được vào `set`/khóa `dict` trừ khi tự cài thêm `__hash__`).",
                  why: "So sánh hai bản ghi cấu hình hoặc điểm tọa độ theo đúng giá trị dữ liệu thay vì địa chỉ RAM.",
                  dataMechanism:
                        "`Point(1, 2) == Point(1, 2)` gọi `__eq__`, kiểm tra đúng kiểu `Point` rồi so sánh cặp `(x, y)` để trả về `True`.",
                  exampleFromNotebook:
                        'class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __eq__(self, other):\n        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)\n    def __lt__(self, other):\n        return (self.x, self.y) < (other.x, other.y)\nprint(Point(1, 2) == Point(1, 2), Point(1, 2) < Point(2, 0))',
                  exampleOutput: "True True",
                  beginnerGotcha:
                        "Tự viết `__eq__` mà quên `__hash__` sẽ khiến `{Point(1, 2)}` báo `TypeError: unhashable type`.",
                  realWorldLink:
                        "Giải thích cách `@dataclass` tự sinh sẵn `__eq__` cho các lớp dữ liệu ở bài `1.4b`.",
            },
            {
                  id: "u-1-4-3b",
                  unitCode: "1.3b.4",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Magic Methods Hiển thị (__str__ vs __repr__)",
                  signature: "str(obj) → __str__ | repr(obj) → __repr__",
                  meaning:
                        "• Mặc định `print(obj)` in chuỗi dạng `<__main__.Sample object at 0x...>`, không thấy dữ liệu bên trong.\n• **`__str__(self)`** tạo chuỗi dễ đọc cho người dùng cuối khi gọi `print(obj)` hoặc `str(obj)`.\n• **`__repr__(self)`** tạo chuỗi mô tả kỹ thuật cho lập trình viên khi gọi `repr(obj)` hoặc in đối tượng nằm bên trong `list`/`dict`.",
                  why: "In log, debug và xem nhanh giá trị đối tượng trong danh sách hay notebook thay cho địa chỉ bộ nhớ.",
                  dataMechanism:
                        "`str(s)` gọi `__str__()` → `'x3'`; `repr(s)` và `print([s])` đều gọi `__repr__()` → `'Scaler(k=3)'`.",
                  exampleFromNotebook:
                        'class Scaler:\n    def __init__(self, k): self.k = k\n    def __str__(self): return f"x{self.k}"\n    def __repr__(self): return f"Scaler(k={self.k})"\ns = Scaler(3)\nprint(str(s), repr(s), [s])',
                  exampleOutput: "x3 Scaler(k=3) [Scaler(k=3)]",
                  beginnerGotcha:
                        "Cài `__str__` mà quên `__repr__` khiến khi in `[s]` vẫn hiện địa chỉ bộ nhớ `<Scaler object at 0x...>`.",
                  advancedNote:
                        "Nếu chỉ muốn viết một hàm hiển thị, hãy ưu tiên viết `__repr__` vì `str(obj)` tự động dùng lại `__repr__` khi thiếu `__str__`.",
                  realWorldLink:
                        "Giúp các lớp cấu hình và mô hình tự in bản tóm tắt rõ ràng khi debug hoặc ghi log.",
            },
            {
                  id: "u-1-4-3c",
                  unitCode: "1.3b.5",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Đối tượng gọi được như hàm (__call__)",
                  signature: "class Scaler: def __call__(self, x): ... | s(5)",
                  meaning:
                        "• **`__call__(self, ...)`** biến một thể hiện (instance) thành đối tượng gọi được bằng dấu ngoặc tròn như một hàm (`s(5)` → `s.__call__(5)`).\n• Hữu ích khi đối tượng vừa lưu trạng thái/tham số lâu dài trên `self`, vừa muốn cú pháp gọi gọn tự nhiên.\n• Hàm dựng sẵn `callable(obj)` trả về `True` nếu `obj` có thể gọi bằng `()`.",
                  why: "Cho phép đối tượng vừa giữ tham số/trọng số trong `self`, vừa gọi trực tiếp như hàm `model(xb)`.",
                  dataMechanism:
                        "`s = Scaler(3)` lưu `self.k = 3`; gọi `s(5)` chạy `s.__call__(5)` → `15`, và `callable(s)` trả `True`.",
                  exampleFromNotebook:
                        "class Scaler:\n    def __init__(self, k): self.k = k\n    def __call__(self, x): return x * self.k\ns = Scaler(3)\nprint(callable(s), s(5), s(10))",
                  exampleOutput: "True 15 30",
                  beginnerGotcha:
                        "Đừng nhầm `__init__` (chạy khi tạo `Scaler(3)` từ tên lớp) với `__call__` (chạy khi gọi `s(5)` trên đối tượng đã tạo).",
                  realWorldLink:
                        "Cơ chế đứng sau mọi phép gọi trực tiếp tầng mạng và mô hình như `model(xb)` trong PyTorch ở GĐ 8.",
            },
            {
                  id: "u-1-4-3d",
                  unitCode: "1.3b.6",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Giao thức Ngữ cảnh cho with (__enter__ & __exit__)",
                  signature:
                        "def __enter__(self): ... | def __exit__(self, exc_type, exc_val, exc_tb): ...",
                  meaning: "**Vấn đề:** Ở bài `1.2b` bạn đã dùng `@contextmanager` cho hàm đơn giản. Khi một lớp đối tượng cần tự hoạt động được trong khối `with obj as x:` (như `open(...)` hay kết nối cơ sở dữ liệu), Python đòi hỏi lớp đó cài cặp magic method:\n- **`__enter__(self)`:** chạy khi bắt đầu vào khối `with`; giá trị `return` của nó được gán cho biến đứng sau `as`.\n- **`__exit__(self, exc_type, exc_val, exc_tb)`:** **luôn chạy khi thoát khối `with`** (cả khi chạy bình thường lẫn khi có ngoại lệ — khi đó 3 tham số nhận thông tin lỗi; nếu không có lỗi, cả 3 là `None`).",
                  why: "Hiểu trọn vẹn giao thức gốc của Python đằng sau câu lệnh `with` để viết các lớp quản lý tài nguyên phức tạp hoặc đọc hiểu các context manager trong thư viện.",
                  dataMechanism:
                        'Khi vào `with Guard("db") as g:`, `__enter__` in `"enter db"` và trả `self` gán vào `g`; thân khối chạy in `"use db"`; khi thoát khối, `__exit__` tự chạy in `"exit db"`.',
                  exampleFromNotebook:
                        'class Guard:\n    def __init__(self, name): self.name = name\n    def __enter__(self):\n        print("enter", self.name)\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("exit", self.name)\nwith Guard("db") as g:\n    print("use", g.name)',
                  exampleOutput: "enter db\nuse db\nexit db",
                  beginnerGotcha:
                        "Trong `__exit__(self, exc_type, exc_val, exc_tb)`, nếu bạn vô tình `return True`, Python sẽ hiểu là *\"lỗi đã được xử lý\"* và **nuốt mất ngoại lệ** xảy ra bên trong khối `with` (thông thường hãy để mặc định trả `None` / `False`).",
                  realWorldLink:
                        "Cơ chế lớp gốc của `open(...)` và các đối tượng ngữ cảnh như `torch.no_grad()`.",
            },
            {
                  id: "u-1-3-1",
                  unitCode: "1.4.1",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Module & Các dạng import (import as, from ... import)",
                  signature: "import mod as alias | from mod import fn",
                  meaning:
                        "• Mỗi file `.py` là một **module** chứa các hàm, biến hoặc lớp có thể tái sử dụng ở file khác.\n• **`import mod`** (hoặc `import mod as alias` để đặt tên viết tắt ngắn) nạp cả module và gọi qua `mod.fn()` / `alias.fn()`.\n• **`from mod import fn`** lấy riêng `fn` vào file hiện tại để gọi thẳng `fn()`.",
                  why: "Chia chương trình thành nhiều file gọn gàng và tận dụng thư viện có sẵn mà không cần chép code.",
                  dataMechanism:
                        "`import math as m` gắn bí danh `m` nên gọi `m.floor(3.7)` → `3`; `from math import sqrt` nhập riêng hàm `sqrt` nên gọi thẳng `sqrt(9)` → `3.0`.",
                  exampleFromNotebook:
                        "import math as m\nfrom math import sqrt\nprint(m.floor(3.7), int(sqrt(9)))",
                  exampleOutput: "3 3",
                  beginnerGotcha:
                        "Tránh để hai file import vòng lẫn nhau (`A` import `B` và `B` lại import `A`) vì dễ gây `ImportError` hoặc `AttributeError` do file chưa chạy xong phần định nghĩa.",
                  advancedNote:
                        "Thư viện chuẩn còn có `math.isqrt(n)` (căn bậc hai phần nguyên, không sai số số thực với số rất lớn). Khi dự án nhiều module, tránh dùng `from mod import *` vì làm rối không biết tên hàm đến từ đâu.",
                  realWorldLink:
                        "Dùng ở phần mở đầu của cả hai notebook Income Prediction và UrbanSound8K CNN để nhập các thư viện phân tích dữ liệu.",
            },
            {
                  id: "u-1-3-1a",
                  unitCode: "1.4.2",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: 'Điểm vào chính if __name__ == "__main__":',
                  signature: 'if __name__ == "__main__": main()',
                  meaning:
                        "• Khi bạn `import helper`, Python **chạy toàn bộ file `helper.py`** từ trên xuống dưới; nếu có lệnh chạy thử ở ngoài cùng, nó sẽ chạy luôn lúc bị `import`.\n• Python tự gán biến đặc biệt `__name__` cho mỗi module: bằng **tên module** (`\"helper\"`) khi bị `import`, và chỉ bằng **`\"__main__\"`** khi bạn **chạy trực tiếp** file đó.\n• Đặt phần chạy thử vào trong **`if __name__ == \"__main__\":`** để tách biệt mã thư viện và phần thực thi chính.",
                  why: "Cho phép một file `.py` vừa chạy độc lập như script, vừa được file khác `import` lại các hàm mà không vô tình kích hoạt phần chạy chính.",
                  dataMechanism:
                        "Khi chạy trực tiếp đoạn script này, `__name__` mang giá trị `'__main__'`, nên nhánh `if __name__ == \"__main__\":` đúng và gọi `run_job()` in `running`.",
                  exampleFromNotebook:
                        'def run_job():\n    return "running"\nprint("module name:", __name__)\nif __name__ == "__main__":\n    print(run_job())',
                  exampleOutput: "module name: __main__\nrunning",
                  beginnerGotcha:
                        "Viết thiếu dấu ngoặc kép thành `if __name__ == __main__:` sẽ báo `NameError`, hoặc đặt nhầm tên biến thành `_name_` chỉ chạy khi kiểm tra sai.",
                  realWorldLink:
                        "Cấu trúc chuẩn bắt buộc ở cuối mọi script Python dùng chung trong dự án và cần thiết khi chạy đa tiến trình.",
            },
            {
                  id: "u-1-3-1g",
                  unitCode: "1.4.3",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Package (__init__.py, Import tương đối), Môi trường ảo (venv) & sys.path",
                  signature:
                        "mypkg/__init__.py | from .core import greet | sys.path | python -m venv .venv | pip freeze",
                  meaning: "Khi dự án có nhiều file `.py`, ta gom vào thư mục gọi là **Package**:\n- **`__init__.py`:** File đánh dấu thư mục là package và làm cổng xuất API công khai (vd `from .core import greet` dùng **import tương đối** dấu chấm `.`, giúp bên ngoài chỉ cần `import mypkg` là dùng được `mypkg.greet()`).\n- **Cách Python tìm module (`sys.path`):** Python dò tuần tự các thư mục trong `sys.path` (thư mục chạy script hiện tại → thư viện chuẩn → gói cài bằng `pip`).",
                  advancedNote:
                        "**Môi trường ảo (`venv`):** Chạy `python -m venv .venv` để cô lập bộ thư viện riêng cho từng dự án, kích hoạt rồi `pip install ...` và lưu phiên bản qua `pip freeze > requirements.txt`. Khi đã import, Python lưu bộ đệm module trong `sys.modules` và gắn thuộc tính `__file__` trỏ tới đường dẫn file gốc trên đĩa.",
                  why: "Tổ chức dự án Python chuyên nghiệp nhiều module mà không đụng lỗi `ModuleNotFoundError` hay xung đột thư viện toàn máy.",
                  dataMechanism:
                        "Ví dụ tạo thư mục tạm `mypkg/` chứa `__init__.py` (chứa `from .core import greet`) và `core.py`, đưa thư mục cha vào `sys.path` rồi `import mypkg`: Python nạp `__init__.py`, giải quyết import tương đối `.core` và trả `mypkg.greet() -> 'hello pkg'`.",
                  exampleFromNotebook:
                        'import sys, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    pkg = Path(tmp) / "mypkg"\n    pkg.mkdir()\n    (pkg / "__init__.py").write_text("from .core import greet\\n", encoding="utf-8")\n    (pkg / "core.py").write_text(\'def greet(): return "hello pkg"\\n\', encoding="utf-8")\n    sys.path.insert(0, tmp)\n    try:\n        import mypkg\n        print(mypkg.greet(), Path(mypkg.__file__).name)\n    finally:\n        sys.path.remove(tmp)\n        sys.modules.pop("mypkg.core", None)\n        sys.modules.pop("mypkg", None)',
                  exampleOutput: "hello pkg __init__.py",
                  beginnerGotcha:
                        "Không bao giờ đặt tên file của bạn trùng với tên thư viện chuẩn/ngoài (như đặt file `random.py` hay `torch.py`) — vì thư mục hiện tại đứng đầu `sys.path`, lệnh `import random` sẽ nạp nhầm chính file của bạn!",
                  realWorldLink:
                        "Đóng gói mã nguồn thành package Python chuẩn (`src/...`), chia sẻ `requirements.txt` tái lập môi trường.",
            },
            {
                  id: "u-1-3-1b",
                  unitCode: "1.4.4",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Đếm tần suất nhanh với collections.Counter",
                  signature: "from collections import Counter | counts = Counter(labels)",
                  meaning:
                        "• Đếm số lần xuất hiện từng phần tử bằng `dict` thường buộc phải viết nhánh `if k not in d:` khá rườm rà.\n• **`Counter(iterable)`** (từ `collections`) tự tạo bảng đếm dạng `{phần_tử: số_lần}` chỉ trong 1 dòng.\n• Đọc khóa chưa từng xuất hiện trên `Counter` trả về **`0`** (không báo `KeyError` và không tự chèn thêm khóa rác).",
                  why: "Thống kê nhanh phân phối nhãn lớp, tần suất từ hoặc giá trị xuất hiện nhiều nhất với `.most_common(k)`.",
                  dataMechanism:
                        "`Counter([\"dog\", \"siren\", \"dog\"])` đếm `'dog': 2`, `'siren': 1`; khi hỏi `counts[\"missing\"]`, nó trả `0` an toàn.",
                  exampleFromNotebook:
                        'from collections import Counter\ncounts = Counter(["dog", "siren", "dog"])\nprint(counts["dog"], counts["missing"], counts.most_common(1))',
                  exampleOutput: "2 0 [('dog', 2)]",
                  beginnerGotcha:
                        "`Counter(\"abc\")` tách từng ký tự `'a', 'b', 'c'` vì `str` là một iterable — muốn đếm cả chuỗi phải bọc trong list `Counter([\"abc\"])`.",
                  realWorldLink:
                        "Thống kê tần suất nhãn lớp trong các bước khám phá dữ liệu âm thanh và phân loại.",
            },
            {
                  id: "u-1-3-1n",
                  unitCode: "1.4.5",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Từ điển tự khởi tạo collections.defaultdict",
                  signature: "from collections import defaultdict | d = defaultdict(list)",
                  meaning:
                        "• Khi gom nhóm dữ liệu (`groups[k].append(x)`) trên `dict` thường, khóa `k` chưa có sẽ gây `KeyError`.\n• **`defaultdict(hàm_tạo)`** nhận vào hàm sinh giá trị mặc định (như `list`, `int`, `set` — truyền tên hàm **không ngoặc `()`**).\n• Khi truy cập khóa chưa tồn tại, nó tự gọi `hàm_tạo()` (vd `list()` → `[]`) rồi gán sẵn vào khóa đó.",
                  why: "Gom nhóm bản ghi theo fold hoặc danh mục gọn sạch mà không cần viết `if k not in d:`.",
                  dataMechanism:
                        "`groups = defaultdict(list)` thấy `'fold1'` chưa có liền gọi `list()` tạo `[]`, rồi `.append(...)` thêm lần lượt `'a.wav'`, `'b.wav'`.",
                  exampleFromNotebook:
                        'from collections import defaultdict\ngroups = defaultdict(list)\ngroups["fold1"].append("a.wav")\ngroups["fold1"].append("b.wav")\nprint(dict(groups))',
                  exampleOutput: "{'fold1': ['a.wav', 'b.wav']}",
                  beginnerGotcha:
                        "Chỉ đọc thử `d[\"missing\"]` trên `defaultdict(list)` cũng sẽ **tự tạo khóa `\"missing\": []`** trong từ điển — muốn kiểm tra mà không chèn, hãy dùng `.get(\"missing\")` hoặc `\"missing\" in d`.",
                  realWorldLink:
                        "Gom nhóm tên tệp mẫu theo từng fold chia dữ liệu hoặc gom kết quả theo nhóm.",
            },
            {
                  id: "u-1-3-1h",
                  unitCode: "1.4.6",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "collections (deque & namedtuple)",
                  signature:
                        'deque([1, 2], maxlen=3) | namedtuple("Point", ["x", "y"])',
                  meaning: "Hai cấu trúc bổ sung trong module `collections` cho hàng đợi hai đầu và bản ghi gọn:\n- **`collections.deque(xs, maxlen=k)`:** hàng đợi thêm/lấy ở cả hai đầu rất nhanh (không phải dịch phần tử như `list.pop(0)`); đặt `maxlen=k` sẽ tự đẩy phần tử cũ nhất ra khi đầy.\n- **`collections.namedtuple`:** tạo lớp `tuple` bất biến nhưng truy cập được trường theo tên (`pt.x`, `pt.y`) thay vì chỉ nhớ chỉ số `pt[0]`.",
                  why: "Xây dựng cửa sổ trượt lịch sử gần nhất (`deque(maxlen=...)`) và đọc bản ghi có tên trường nhẹ RAM (`namedtuple`).",
                  dataMechanism:
                        "`deque([1, 2, 3], maxlen=3)` đầy 3 phần tử nên khi `.append(4)`, số `1` tự bị đẩy ra thành `[2, 3, 4]`. `Point(3, 4)` truy cập qua tên `.x`, `.y`.",
                  exampleFromNotebook:
                        'from collections import deque, namedtuple\nq = deque([1, 2, 3], maxlen=3)\nq.append(4)\nPoint = namedtuple("Point", ["x", "y"])\npt = Point(3, 4)\nprint(list(q), pt.x, pt.y)',
                  exampleOutput: "[2, 3, 4] 3 4",
                  beginnerGotcha:
                        "`namedtuple` bản chất vẫn là `tuple` (bất biến — không gán đè `pt.x = 10` được; muốn sửa trường hãy dùng `@dataclass`).",
                  realWorldLink:
                        "Giải thích kiểu trả về có tên trường khi duyệt từng dòng DataFrame trong UrbanSound8K CNN.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-1-3-1j",
                  unitCode: "1.4.7",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Ngày giờ lịch với datetime & timedelta",
                  signature: "datetime.date(2026, 1, 10) + timedelta(days=5)",
                  meaning: "**Vấn đề:** Cộng trừ ngày tháng bằng số nguyên `int` dễ sai vì tháng có 28–31 ngày.\n- **`datetime.date` / `datetime.datetime`:** biểu diễn ngày và ngày giờ chuẩn lịch.\n- **`datetime.timedelta(days=...)`:** đại diện cho một khoảng thời gian để cộng/trừ chính xác sang ngày mới; xuất chuỗi chuẩn quốc tế bằng `.isoformat()`.",
                  why: "Tính hạn ngày kế tiếp, cộng trừ khoảng thời gian và định dạng mốc ngày an toàn.",
                  dataMechanism:
                        "`datetime.date(2026, 1, 10) + datetime.timedelta(days=5)` cộng chính xác 5 ngày sang `datetime.date(2026, 1, 15)` rồi `.isoformat()` trả về `'2026-01-15'`.",
                  exampleFromNotebook:
                        'import datetime\nd0 = datetime.date(2026, 1, 10)\nd1 = d0 + datetime.timedelta(days=5)\nprint(d1.isoformat())',
                  exampleOutput: "2026-01-15",
                  beginnerGotcha:
                        "Không cộng trực tiếp `datetime.date` với `int` (`d0 + 5` sẽ báo `TypeError`); luôn phải bọc bằng `datetime.timedelta(days=5)`.",
                  realWorldLink:
                        "Chuẩn hóa mốc ngày trước khi làm việc với cột thời gian trong Pandas (`GĐ 4`).",
            },
            {
                  id: "u-1-3-1c",
                  unitCode: "1.4.8",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Mô-đun random & random.seed() (Ngẫu nhiên có tái lập)",
                  signature:
                        "random.seed(42) | random.uniform(a, b) | random.randint(a, b) | random.shuffle(xs)",
                  meaning:
                        "• **`random.seed(42)`** cố định trạng thái khởi đầu của bộ sinh số giả ngẫu nhiên để chạy lại ra đúng kết quả cũ.\n• **`random.uniform(a, b)`** trả về số thực ngẫu nhiên trong `[a, b]`; **`random.randint(a, b)`** trả về số nguyên trong `[a, b]` (**gồm cả `a` và `b`**).\n• **`random.shuffle(xs)`** xáo trộn danh sách **tại chỗ** và trả về `None`.",
                  why: "Đảm bảo thí nghiệm xáo trộn hoặc tạo nhiễu ngẫu nhiên có thể tái lập đúng kết quả ở mỗi lần chạy.",
                  dataMechanism:
                        "`random.seed(42)` khóa dãy sinh số; `shuffle(xs)` đảo `[1, 2, 3]` thành `[2, 1, 3]`; `uniform` ra `0.81` và `randint` ra `3`.",
                  exampleFromNotebook:
                        'import random\nrandom.seed(42)\nxs = [1, 2, 3]\nrandom.shuffle(xs)\nprint(round(random.uniform(0.8, 1.2), 2), random.randint(1, 5), xs)',
                  exampleOutput: "0.81 3 [2, 1, 3]",
                  beginnerGotcha:
                        "`random.shuffle(xs)` sửa trực tiếp tại chỗ và trả về **`None`** (viết `xs = random.shuffle(xs)` sẽ mất dữ liệu). `randint(0, 10)` **gồm cả số `10`**, khác `range(0, 10)`.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN để khóa seed ngẫu nhiên và tạo thông số tăng cường dữ liệu âm thanh.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4, 11, 13] }],
            },
            {
                  id: "u-1-3-1e",
                  unitCode: "1.4.9",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Đo thời gian thực thi với mô-đun time",
                  signature:
                        "t0 = time.perf_counter() | elapsed = time.perf_counter() - t0 | time.time()",
                  meaning:
                        "• **`time.perf_counter()`** trả về bộ đếm thời gian đơn điệu độ phân giải cao (giây), chuẩn nhất để **đo thời lượng chạy** một đoạn code qua `t1 - t0`.\n• **`time.time()`** trả về dấu mốc đồng hồ hệ thống (số giây từ 1970-01-01 UTC), dùng ghi timestamp.\n• Dùng hiệu giữa hai mốc thời gian để xác định bước nào làm chậm pipeline.",
                  why: "Đo chính xác thời lượng xử lý dữ liệu hoặc từng vòng huấn luyện để tối ưu tốc độ.",
                  dataMechanism:
                        "`time.time()` trả mốc thời điểm dương; cặp `t0 = time.perf_counter()` và `time.perf_counter() - t0` đo ra khoảng `elapsed >= 0`.",
                  exampleFromNotebook:
                        'import time\nts = time.time()\nt0 = time.perf_counter()\n_ = sum(range(1000))\nelapsed = time.perf_counter() - t0\nprint("ts > 0:", ts > 0, "| elapsed >= 0:", elapsed >= 0)',
                  exampleOutput: "ts > 0: True | elapsed >= 0: True",
                  beginnerGotcha:
                        "Khi đo hiệu năng (benchmark) nên dùng `time.perf_counter()` thay vì `time.time()` vì đồng hồ hệ thống có thể nhảy ngược khi đồng bộ giờ.",
                  advancedNote:
                        "Tránh gọi `time.sleep(...)` bên trong vòng huấn luyện hay hàm bất đồng bộ `async` nếu không thực sự cần tạm dừng.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN để đo thời gian hoàn thành từng epoch huấn luyện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-1-3-1f",
                  unitCode: "1.4.10",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Kiểm soát cảnh báo với mô-đun warnings",
                  signature:
                        'warnings.warn("...") | warnings.filterwarnings("ignore") | with warnings.catch_warnings(...)',
                  meaning:
                        "• **`warnings.warn(\"...\")`** phát ra cảnh báo phụ mà không làm dừng chương trình như `raise`.\n• **`warnings.filterwarnings(\"ignore\")`** ẩn cảnh báo toàn cục.\n• Bọc **`with warnings.catch_warnings(record=True) as caught:`** kèm **`warnings.simplefilter(\"ignore\")`** để cô lập bộ lọc tạm thời trong khối `with`.",
                  why: "Giữ kết quả thực nghiệm gọn sạch khi thư viện nhắc hàm sắp đổi tên mà vẫn không che mất lỗi thật.",
                  dataMechanism:
                        "Trong khối `catch_warnings(record=True)`, `simplefilter(\"ignore\")` bỏ qua cảnh báo `\"deprecated\"` trước khi ghi nhận nên `len(caught) == 0`.",
                  exampleFromNotebook:
                        'import warnings\nwith warnings.catch_warnings(record=True) as caught:\n    warnings.simplefilter("ignore")\n    warnings.warn("deprecated")\nprint("caught:", len(caught))',
                  exampleOutput: "caught: 0",
                  beginnerGotcha:
                        "Không lạm dụng `warnings.filterwarnings(\"ignore\")` toàn cục từ đầu vì nó che mất cảnh báo quan trọng (như gán nhầm trên bản sao Pandas).",
                  realWorldLink:
                        "Dùng ở phần thiết lập ban đầu của dự án UrbanSound8K CNN để tắt các cảnh báo phụ không ảnh hưởng kết quả.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-1-3-1d",
                  unitCode: "1.4.11",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Biểu thức chính quy cơ bản với re.search()",
                  signature: 'm = re.search(r"\\d+", text)',
                  meaning:
                        "• **Regex (Biểu thức chính quy)** mô tả mẫu chuỗi: `\\d` khớp 1 chữ số `0-9`, `+` là lặp `>= 1` lần nên `\\d+` khớp cả cụm số; luôn dùng **raw string `r\"...\"`** để giữ nguyên `\\`.\n• **`re.search(pattern, s)`** tìm cụm khớp **đầu tiên** bên trong `s` và trả về đối tượng Match (gọi `.group()` lấy chuỗi khớp).\n• Nếu chuỗi không chứa đoạn nào khớp mẫu, `re.search` trả về **`None`**.",
                  why: "Tìm và trích nhanh thông tin có cấu trúc linh hoạt (ID, số fold) khi `.split()` đơn thuần dễ gãy.",
                  dataMechanism:
                        "`re.search(r\"\\d+\", \"fold3_sample42.wav\")` tìm thấy cụm số đầu tiên nên `m.group()` trả `'3'`; với `\"silence.wav\"`, `m` là `None`.",
                  exampleFromNotebook:
                        'import re\nfor name in ["fold3_sample42.wav", "silence.wav"]:\n    m = re.search(r"\\d+", name)\n    print(m.group() if m is not None else "NO_MATCH")',
                  exampleOutput: "3\nNO_MATCH",
                  beginnerGotcha:
                        "Quên kiểm tra `if m is not None:` mà gọi thẳng `re.search(...).group()` sẽ báo `AttributeError: 'NoneType' object has no attribute 'group'` khi không có khớp nào.",
                  realWorldLink:
                        "Dùng để đọc thông tin đánh số hoặc mã định danh nhúng trong tên tệp dữ liệu.",
            },
            {
                  id: "u-1-3-1d2",
                  unitCode: "1.4.12",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Trích tất cả & Thay thế với re.findall() & re.sub()",
                  signature:
                        're.findall(r"\\d+", s) | re.sub(r"\\d+", "X", s)',
                  meaning:
                        "• **`re.findall(pattern, s)`** trả về **`list`** chứa mọi đoạn khớp không chồng lấn tìm thấy trong chuỗi `s` (trả `[]` nếu không thấy).\n• **`re.sub(pattern, repl, s)`** thay thế **tất cả** các đoạn khớp mẫu bằng chuỗi `repl` và trả về chuỗi mới.\n• Lưu ý kết hợp tốt với raw string `r\"...\"` (vd `r\"\\s+\"` khớp mọi khoảng trắng liên tiếp).",
                  why: "Lấy hàng loạt con số/mã từ văn bản hoặc chuẩn hóa chuỗi nhiễu nhanh gấp nhiều lần vòng lặp thủ công.",
                  dataMechanism:
                        "`re.findall(r\"\\d+\", name)` gom đủ `['3', '42']`; `re.sub(r\"\\d+\", \"X\", name)` đổi từng cụm số thành `'X'` cho `'foldX_sampleX.wav'`.",
                  exampleFromNotebook:
                        'import re\nname = "fold3_sample42.wav"\nnums = re.findall(r"\\d+", name)\nclean = re.sub(r"\\d+", "X", name)\nprint(nums, clean)',
                  exampleOutput: "['3', '42'] foldX_sampleX.wav",
                  beginnerGotcha:
                        "`re.findall` luôn trả về danh sách các chuỗi (`['3', '42']`, không phải số `int`) — muốn tính toán tiếp phải ép kiểu bằng `int(...)`.",
                  realWorldLink:
                        "Dùng để tách toàn bộ chỉ số metadata từ tên file và làm sạch văn bản thô trước bước xử lý.",
            },
            {
                  id: "u-1-3-2",
                  unitCode: "1.4.13",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "itertools.chain() & itertools.islice()",
                  signature: "itertools.chain(a, b) | itertools.islice(it, k)",
                  meaning:
                        "• Các hàm trong **`itertools`** hoạt động trên iterator theo kiểu **lười** (xử lý từng phần tử một khi duyệt, dùng xong 1 lượt là cạn).\n• **`itertools.chain(a, b)`** nối nối tiếp nhiều iterable thành **1 luồng duy nhất** mà không tạo list ghép `a + b` tốn RAM.\n• **`itertools.islice(it, k)`** cắt lấy **`k` phần tử đầu** của bất kỳ iterator/generator nào (vì iterator không dùng được `it[:k]`).",
                  why: "Ghép nhiều nguồn dữ liệu và trích một phần đầu của luồng lớn mà không nạp toàn bộ vào RAM.",
                  dataMechanism:
                        "`chain([1, 2], [3, 4])` nối thành `1, 2, 3, 4`; `islice(range(1000), 3)` lấy đúng `0, 1, 2` rồi dừng không duyệt 997 phần tử sau.",
                  exampleFromNotebook:
                        "import itertools\njoined = list(itertools.chain([1, 2], [3, 4]))\nhead = list(itertools.islice(range(1000), 3))\nprint(joined, head)",
                  exampleOutput: "[1, 2, 3, 4] [0, 1, 2]",
                  beginnerGotcha:
                        "Quên ép `list(...)` hoặc lưu iterator kết quả rồi duyệt lần 2 sẽ thấy kết quả rỗng vì iterator chỉ chạy 1 lượt.",
                  realWorldLink:
                        "Dùng khi nối các tập dữ liệu hoặc lấy thử vài lô mẫu đầu từ `DataLoader`.",
            },
            {
                  id: "u-1-3-2b",
                  unitCode: "1.4.14",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Tổ hợp lưới tham số với itertools.product()",
                  signature: "itertools.product(lrs, batch_sizes)",
                  meaning:
                        "• Khi cần thử mọi cặp kết hợp giữa nhiều danh sách cấu hình (vd learning rate × batch size), dùng `for` lồng nhiều tầng rất dài.\n• **`itertools.product(a, b, ...)`** sinh **tích Đề-các** gồm mọi tuple tổ hợp từ từng iterable theo kiểu lười.\n• Tổng số tổ hợp sinh ra bằng tích độ dài các đầu vào (`len(a) × len(b)`).",
                  why: "Sinh gọn lưới thử nghiệm siêu tham số (Grid Search) chỉ trong 1 vòng lặp duy nhất.",
                  dataMechanism:
                        "`itertools.product([0.01, 0.001], [16, 32])` sinh lần lượt `2 × 2 = 4` cặp tuple, bắt đầu bằng `(0.01, 16)` và `(0.01, 32)`.",
                  exampleFromNotebook:
                        "import itertools\ngrid = list(itertools.product([0.01, 0.001], [16, 32]))\nprint(len(grid), grid[:2])",
                  exampleOutput: "4 [(0.01, 16), (0.01, 32)]",
                  beginnerGotcha:
                        "`itertools.product` cũng trả về **iterator dùng 1 lần** và số tổ hợp tăng theo cấp số nhân nếu đưa quá nhiều dãy lớn.",
                  realWorldLink:
                        "Nền tảng Python thuần đằng sau kỹ thuật tìm lưới tham số (`GridSearchCV`) ở GĐ 6.",
            },
            {
                  id: "u-1-3-1i",
                  unitCode: "1.4.15",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Thao tác Tệp Hàng loạt (shutil) & Chạy Lệnh Ngoài (subprocess.run)",
                  signature:
                        "shutil.copy(src, dst) | shutil.rmtree(dir) | subprocess.run(cmd, capture_output=True, text=True, check=True)",
                  meaning: "`pathlib.Path` chỉ tạo/xóa từng file hoặc thư mục rỗng; để sao chép file, xóa nguyên cây thư mục hoặc gọi lệnh terminal khác từ bên trong script Python, ta dùng hai module chuẩn:\n- **`shutil`:** `shutil.copy(src, dst)` sao chép tệp; `shutil.rmtree(dir)` xóa cả thư mục lẫn mọi file/thư mục con bên trong (cẩn thận vì không vào Thùng rác!).\n- **`subprocess.run(args_list, capture_output=True, text=True, check=True)`:** Chạy một tiến trình con an toàn theo danh sách tham số (tránh lỗi chèn shell injection), gom kết quả chuỗi vào `res.stdout` (`text=True`), và tự ném `CalledProcessError` nếu lệnh thất bại (`check=True`).",
                  why: "Tự động hóa pipeline dọn thư mục cache, sao chép mô hình đã train và gọi công cụ dòng lệnh (`ffmpeg`, `git`, `pytest`) từ script Python.",
                  dataMechanism:
                        "`subprocess.run([sys.executable, \"-c\", \"print(2 + 3)\"], ...)` chạy một tiến trình Python con dùng đúng trình thông dịch hiện tại (`sys.executable`), bắt output `'5'` vào `res.stdout`. Bên dưới, `shutil.copy(src, dst)` chép nội dung `'ok'` sang file mới `b.txt`.",
                  exampleFromNotebook:
                        'import shutil, subprocess, sys, tempfile\nfrom pathlib import Path\nres = subprocess.run([sys.executable, "-c", "print(2 + 3)"], capture_output=True, text=True, check=True)\nwith tempfile.TemporaryDirectory() as tmp:\n    src = Path(tmp) / "a.txt"\n    dst = Path(tmp) / "b.txt"\n    src.write_text("ok", encoding="utf-8")\n    shutil.copy(src, dst)\n    print(res.stdout.strip(), dst.read_text(encoding="utf-8"))',
                  exampleOutput: "5 ok",
                  beginnerGotcha:
                        "Tránh truyền chuỗi lệnh kèm `shell=True` khi có đầu vào ngoài để ngăn lỗ hổng command injection; luôn truyền danh sách chuỗi `[cmd, arg1, ...]` và bật `check=True` để không bỏ qua lỗi ngầm của lệnh con.",
                  realWorldLink:
                        "Viết script tự động hóa dọn cache/tạo gói build hoặc chạy quy trình kiểm tra từ Python.",
            },
            {
                  id: "u-1-3-3",
                  unitCode: "1.4b.1",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "enum.Enum (Tập hằng số định danh an toàn)",
                  signature: 'class Split(Enum): TRAIN = "train"; VAL = "val" | Split.TRAIN.value',
                  meaning:
                        "• Dùng chuỗi rời (vd `mode == \"train\"`) dễ gõ nhầm thành `\"trian\"` mà code vẫn chạy sai âm thầm.\n• **`enum.Enum`** gom các lựa chọn cố định vào một lớp; mỗi thành viên (như `Split.TRAIN`) có `.name` (`\"TRAIN\"`) và `.value` (`\"train\"`).\n• Tra `Split(\"train\")` trả về chính đối tượng `Split.TRAIN` — truyền giá trị sai sẽ báo `ValueError` ngay.",
                  why: "Ngăn lỗi gõ sai chính tả giá trị cấu hình ngay lúc chương trình chạy.",
                  dataMechanism:
                        "`Split(\"train\")` khớp đúng giá trị hợp lệ và trả về `Split.TRAIN`, giúp `mode is Split.TRAIN` là `True`.",
                  exampleFromNotebook:
                        'from enum import Enum\nclass Split(Enum):\n    TRAIN = "train"\n    VAL = "val"\n    TEST = "test"\nmode = Split("train")\nprint(mode is Split.TRAIN, mode.name, mode.value)',
                  exampleOutput: "True TRAIN train",
                  beginnerGotcha:
                        "Ở `Enum` thường, `Split.TRAIN == \"train\"` trả về **`False`** vì khác kiểu — muốn so sánh với chuỗi hãy đọc `Split.TRAIN.value`.",
                  realWorldLink:
                        "Chuẩn hóa tên tập dữ liệu chia và nhãn trạng thái theo chuẩn Python Intermediate.",
            },
            {
                  id: "u-1-3-3a",
                  unitCode: "1.4b.2",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Type Hints cơ bản (x: int, -> str, list[int], T | None)",
                  signature: "def greet(name: str, limit: int | None = None) -> str:",
                  meaning:
                        "• **Type Hints** ghi chú kiểu dữ liệu mong đợi cho biến (`xs: list[int]`), tham số (`name: str`) và giá trị trả về (`-> str`).\n• Ký hiệu **`T | None`** (Python 3.10+) cho biết giá trị có thể là kiểu `T` hoặc `None`.\n• Python **không kiểm tra hay ép kiểu lúc chạy** — chúng dùng để giúp người đọc, IDE gợi ý và `@dataclass` ở bài sau đọc kiểu trường.",
                  why: "Đọc hiểu chữ ký hàm thực chiến và chuẩn bị nền tảng khai báo trường cho `@dataclass`.",
                  dataMechanism:
                        "`greet(\"audio_clip\", 5)` nhận chuỗi `str` và `int` (hoặc `None`) để cắt chuỗi theo giới hạn; `xs: list[int]` chú thích danh sách các số nguyên.",
                  exampleFromNotebook:
                        'def greet(name: str, limit: int | None = None) -> str:\n    return name[:limit] if limit is not None else name\nxs: list[int] = [1, 2, 3]\nprint(greet("audio_clip", 5), xs)',
                  exampleOutput: "audio [1, 2, 3]",
                  beginnerGotcha:
                        "Đừng nghĩ Python sẽ tự chặn hay ép kiểu lúc chạy theo Type Hint — ví dụ `def f(x: int):` vẫn chạy khi truyền `2.5` hoặc chuỗi.",
                  advancedNote:
                        "Trên Python 3.9 trở xuống (trước 3.10), thay `int | None` bằng `Optional[int]` nhập từ module `typing`.",
                  realWorldLink:
                        "Xuất hiện khắp nơi trong tài liệu thư viện hiện đại và là cú pháp bắt buộc để khai báo trường `@dataclass`.",
            },
            {
                  id: "u-1-3-3b",
                  unitCode: "1.4b.3",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Type Hints Nâng cao (Callable, TypedDict & Literal)",
                  signature:
                        "fn: Callable[[int], str] | class Row(TypedDict) | Literal['train', 'val']",
                  meaning: "Mở rộng Type Hints từ `typing` cho cấu trúc hàm và dữ liệu phức tạp hơn:\n- **`Callable[[Arg1, ...], Ret]`:** kiểu cho một hàm/callback (hàm được truyền vào hàm khác làm đối số).\n- **`TypedDict`:** cố định tên khóa + kiểu giá trị của `dict`.\n- **`Literal['train', 'val']`:** giới hạn biến chỉ nhận một số hằng cụ thể.",
                  why: "Đọc hiểu chữ ký API thực chiến của mọi thư viện hiện đại.",
                  dataMechanism:
                        "`apply_fn` khai báo nhận callback kiểu `Callable[[str], str]` và `limit: int | None`; `Cfg` kế thừa `TypedDict` chạy như `dict` thường ở runtime (`mode='train'` khớp `Literal['train', 'val']`).",
                  exampleFromNotebook:
                        'from typing import Callable, Literal, TypedDict\nclass Cfg(TypedDict):\n    mode: Literal["train", "val"]\n    lr: float\ndef apply_fn(text: str, fn: Callable[[str], str], limit: int | None = None) -> str:\n    out = fn(text)\n    return out[:limit] if limit is not None else out\ncfg: Cfg = {"mode": "train", "lr": 1e-3}\nprint(apply_fn("audio_clip", str.upper, 5), cfg["mode"])',
                  exampleOutput: "AUDIO train",
                  beginnerGotcha:
                        "Python **không chặn hay ép kiểu** theo Type Hints lúc chạy (`TypedDict` ở runtime vẫn chỉ là `dict` bình thường). Chúng hỗ trợ IDE và công cụ kiểm tra tĩnh như `mypy`.",
                  realWorldLink:
                        "Đọc hiểu chữ ký hàm nhận callback và dict cấu hình trong mã nguồn thư viện Python hiện đại.",
            },
            {
                  id: "u-1-3-4",
                  unitCode: "1.4b.4",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "@dataclass & field(default_factory=...)",
                  signature:
                        "@dataclass class Config: tags: list[str] = field(default_factory=list)",
                  meaning:
                        "• **`@dataclass`** (từ `dataclasses`) đọc các trường có Type Hint trong `class` và **tự động sinh** `__init__`, `__repr__` và `__eq__`.\n• Để tránh bẫy dùng chung một list mặc định giữa mọi đối tượng, `@dataclass` **cấm** viết thẳng `folds: list[int] = []` (báo `ValueError`).\n• Phải bọc bằng **`field(default_factory=list)`** để mỗi đối tượng mới gọi `list()` tạo một list độc lập.",
                  why: "Viết lớp cấu hình gọn sạch, tự in đẹp, tự so sánh `==` theo dữ liệu và không dính lỗi dùng chung mutable.",
                  dataMechanism:
                        "`TrainConfig()` gọi `list()` tạo list riêng cho `first` và `second`; thêm `1` vào `first.folds` giữ `second.folds == []` và `TrainConfig() == second` là `True`.",
                  exampleFromNotebook:
                        "from dataclasses import dataclass, field\n@dataclass\nclass TrainConfig:\n    lr: float = 1e-3\n    folds: list[int] = field(default_factory=list)\nfirst = TrainConfig()\nsecond = TrainConfig()\nfirst.folds.append(1)\nprint(first, second)\nprint(TrainConfig() == second, first == second)",
                  exampleOutput:
                        "TrainConfig(lr=0.001, folds=[1]) TrainConfig(lr=0.001, folds=[])\nTrue False",
                  beginnerGotcha:
                        "Gán trực tiếp `tags: list[str] = []` bên trong `@dataclass` sẽ báo `ValueError: mutable default ... is not allowed` ngay khi khai báo lớp.",
                  realWorldLink:
                        "Cách chuẩn để gom toàn bộ siêu tham số `TrainConfig` trong các dự án ML/DL.",
            },
            {
                  id: "u-1-3-5",
                  unitCode: "1.4b.5",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "logging (Ghi nhật ký phân cấp độ thay cho print)",
                  signature:
                        "logging.basicConfig(level=logging.INFO, format=...) | logging.info(...)",
                  meaning:
                        "• **`logging`** thay thế `print()` bằng 5 cấp mức độ tăng dần: `DEBUG < INFO < WARNING < ERROR < CRITICAL`.\n• Gọi **`logging.basicConfig(level=...)`** đặt ngưỡng tối thiểu; mọi tin nhắn từ ngưỡng đó trở lên mới được xuất ra (mặc định ghi ra luồng lỗi chuẩn `stderr`, khác với `stdout` của `print`).\n• Các dòng có mức thấp hơn ngưỡng được bỏ qua tự động mà không cần xóa code.",
                  why: "Bật/tắt độ chi tiết nhật ký theo môi trường chạy thử hay sản phẩm và dễ lưu thành tệp log.",
                  dataMechanism:
                        "Với `level=logging.INFO`, `logging.debug(...)` (`DEBUG < INFO`) bị lọc bỏ; `INFO` và `WARNING` đạt ngưỡng nên in đúng định dạng `LEVEL:message`.",
                  exampleFromNotebook:
                        'import logging, sys\nlogging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s:%(message)s", force=True)\nlogging.debug("Hidden detail")\nlogging.info("Training started")\nlogging.warning("High loss")',
                  exampleOutput: "INFO:Training started\nWARNING:High loss",
                  beginnerGotcha:
                        "Ngưỡng mặc định của `logging` là **`WARNING`** — gọi thẳng `logging.info(...)` khi chưa chỉnh `basicConfig(level=logging.INFO)` sẽ **không in gì cả**.",
                  advancedNote:
                        "Nếu không truyền `stream=sys.stdout`, `basicConfig` mặc định ghi ra `stderr`. Ngoài ra gọi `basicConfig` lần 2 khi logger đã gắn *handler* (bộ xử lý đầu ra) sẽ bị bỏ qua trừ khi truyền `force=True`.",
                  realWorldLink:
                        "Chuẩn ghi nhật ký theo dõi quá trình chạy huấn luyện nhiều giờ hoặc dịch vụ thực tế.",
            },
            {
                  id: "u-1-3-6",
                  unitCode: "1.4b.6",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Kiểm thử Tự động cơ bản (unittest & pytest)",
                  signature:
                        'def test_fn(): assert clean(" a ") == "a" | unittest.TestCase',
                  meaning:
                        "• **Kiểm thử tự động** viết các ca kiểm tra bằng lệnh kiểm chứng kết quả: đúng thì đi qua, sai thì báo lỗi ngay để phát hiện lỗi hồi quy khi sửa code.\n• **`pytest`** (gói phổ biến) chỉ cần viết hàm `def test_*():` chứa câu lệnh `assert`.\n• **`unittest`** (có sẵn trong thư viện chuẩn) dùng lớp kế thừa `unittest.TestCase` và phương thức `self.assertEqual(kq, mong_doi)`.",
                  why: "Đảm bảo thay đổi code ở một chỗ không âm thầm làm hỏng hàm đang chạy đúng ở chỗ khác.",
                  dataMechanism:
                        "`TestClean` kế thừa `unittest.TestCase` chạy `self.assertEqual(parse_prefix(...), ...)` trên 2 ca chuỗi; cả 2 khớp nên in `Tests passed`.",
                  exampleFromNotebook:
                        'import unittest\ndef parse_prefix(raw):\n    return raw.split("-")[0].strip()\nclass TestClean(unittest.TestCase):\n    def test_parse(self):\n        self.assertEqual(parse_prefix(" MGR - Chief "), "MGR")\n        self.assertEqual(parse_prefix("ENG"), "ENG")\nTestClean("test_parse").debug()\nprint("Tests passed")',
                  exampleOutput: "Tests passed",
                  beginnerGotcha:
                        "Chỉ kiểm tra toàn ca đầu vào 'đẹp' mà bỏ qua ca biên (chuỗi rỗng, giá trị âm) sẽ vẫn để lọt lỗi khi chạy dữ liệu thật.",
                  realWorldLink:
                        "Kiểm định tự động các hàm làm sạch chuỗi và tách dữ liệu trước khi đưa vào mô hình.",
            },
            {
                  id: "u-1-3-6c",
                  unitCode: "1.4b.7",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "So sánh số thực trong Test (assertAlmostEqual & pytest.approx)",
                  signature:
                        "self.assertAlmostEqual(a, b) | assert a == pytest.approx(b)",
                  meaning:
                        "• Do biểu diễn số thực dấu phẩy động (IEEE 754), `0.1 + 0.2` thực chất là `0.30000000000000004`, nên `0.1 + 0.2 == 0.3` cho **`False`**.\n• Trong `unittest.TestCase`, dùng **`self.assertAlmostEqual(a, b)`** để so sánh trong ngưỡng sai số nhỏ.\n• Trong `pytest`, dùng **`assert a == pytest.approx(b)`** (có thể truyền thêm `abs=1e-4` chỉnh dung sai tuyệt đối).",
                  why: "Tránh các bài test phép tính toán học/chuẩn hóa số thực bị trượt oan vì sai số dấu phẩy động cực nhỏ.",
                  dataMechanism:
                        "Dòng 1 in ra `False` khi so `==`; trong test `unittest`, `assertAlmostEqual(0.1 + 0.2, 0.3)` bỏ qua sai số ở chữ số thập phân thứ 17 nên pass.",
                  exampleFromNotebook:
                        'import unittest\nprint("0.1 + 0.2 == 0.3 ->", 0.1 + 0.2 == 0.3)\nclass TestFloat(unittest.TestCase):\n    def test_sum(self):\n        self.assertAlmostEqual(0.1 + 0.2, 0.3)\nTestFloat("test_sum").debug()\nprint("Float test passed")',
                  exampleOutput: "0.1 + 0.2 == 0.3 -> False\nFloat test passed",
                  beginnerGotcha:
                        "Dùng `==` trực tiếp trên số thực tính toán dễ làm test thỉnh thoảng trượt ngẫu nhiên tùy phép cộng trừ hoặc phần cứng.",
                  realWorldLink:
                        "Chuẩn viết test cho các hàm tính điểm đánh giá, mất mát và tiền xử lý số thực trong ML.",
            },
            {
                  id: "u-1-3-6b",
                  unitCode: "1.4b.8",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Kiểm thử Nâng cao (assertRaises / pytest.raises, Parametrize, Fixture & Mock)",
                  signature:
                        "with self.assertRaises(ValueError): | @pytest.mark.parametrize(...) | @pytest.fixture | mock.patch",
                  meaning: "Khi kiểm thử hệ thống thật, ngoài kiểm tra đầu ra đúng, ta cần kiểm tra **hàm có ném đúng lỗi khi gặp dữ liệu xấu không**, chạy **nhiều ca đầu vào** không lặp code và **cô lập file/mạng giả lập**:\n- **Kiểm tra ngoại lệ (`assertRaises` / `pytest.raises`):** Bọc lệnh sai trong `with self.assertRaises(ValueError):` (hoặc `with pytest.raises(ValueError):` trong `pytest`) — test chỉ đạt khi lệnh bên trong **thực sự phát sinh đúng lỗi đó**.\n- **Chạy nhiều bộ test (`subTest` / `@pytest.mark.parametrize`):** Định nghĩa 1 hàm test rồi nạp bảng `[(input, expected), ...]` (`subTest` của `unittest` chạy tách từng ca độc lập trong cùng 1 hàm test).\n- **Tài nguyên chuẩn bị sẵn & Giả lập (`@pytest.fixture`, `tmp_path`, `monkeypatch` / `unittest.mock.patch`):** Tạo dữ liệu dùng chung sạch cho từng test, thư mục tạm tự dọn dẹp và thay thế tạm thời hàm đọc mạng/biến môi trường lúc test.",
                  why: "Xác nhận cả luồng lỗi (`ValueError`), kiểm phủ mọi ca biên gọn gàng và kiểm thử hàm phụ thuộc hệ thống tệp/môi trường mà không làm bẩn máy thật.",
                  dataMechanism:
                        "`parse_pos(-1)` ném `ValueError` nên khối `with self.assertRaises(ValueError):` đạt yêu cầu; vòng `for raw, expected` kèm `self.subTest(raw=raw)` kiểm tra độc lập cả `'5'` lẫn `' 10 '` (tương đương `@pytest.mark.parametrize`), còn `mock.patch.dict(os.environ, ...)` giả lập tạm biến môi trường.",
                  exampleFromNotebook:
                        'import os, unittest\nfrom unittest import mock\ndef parse_pos(txt):\n    n = int(txt)\n    if n <= 0: raise ValueError("must be > 0")\n    return n\nclass TestAdvanced(unittest.TestCase):\n    def test_invalid_raises(self):\n        with self.assertRaises(ValueError):\n            parse_pos("-1")\n    def test_cases(self):\n        for raw, exp in [("5", 5), (" 10 ", 10)]:\n            with self.subTest(raw=raw):\n                self.assertEqual(parse_pos(raw), exp)\n    def test_env_mock(self):\n        with mock.patch.dict(os.environ, {"APP_MODE": "test"}):\n            self.assertEqual(os.environ["APP_MODE"], "test")\ntc = TestAdvanced()\ntc.test_invalid_raises(); tc.test_cases(); tc.test_env_mock()\nprint("Advanced tests passed")',
                  exampleOutput: "Advanced tests passed",
                  beginnerGotcha:
                        "Gọi thẳng `parse_pos(\"-1\")` bên ngoài khối `with self.assertRaises(...):` sẽ làm test **sập trước** thay vì đánh dấu đạt! Ngoài ra tránh chia sẻ biến mutable tạo sẵn cho nhiều test cùng sửa làm test sau phụ thuộc test trước.",
                  realWorldLink:
                        "Chuẩn hóa bộ test cho toàn bộ pipeline Python và kiểm chứng các hàm phụ thuộc file/env.",
            },
            {
                  id: "u-1-3-7",
                  unitCode: "1.4b.9",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "CLI Script với argparse (Tham số dòng lệnh)",
                  signature:
                        'parser.add_argument("--lr", type=float) | args = parser.parse_args()',
                  meaning:
                        "• **`argparse.ArgumentParser()`** đọc các cờ truyền từ dòng lệnh (như `--epochs 25 --eval-only`) để không phải mở file sửa cứng cấu hình.\n• **`add_argument(\"--epochs\", type=int, default=10)`** khai báo cờ nhận giá trị và ép sang kiểu số `int`.\n• **`add_argument(\"--eval-only\", action=\"store_true\")`** khai báo cờ công tắc `True`/`False` rồi đọc kết quả qua `parse_args()`.",
                  why: "Thử nghiệm nhiều cấu hình chạy từ terminal mà không sửa code nguồn.",
                  dataMechanism:
                        "`parse_args([\"--epochs\", \"25\", \"--eval-only\"])` ép `'25'` qua `type=int` thành `25` vào `args.epochs`, và thấy `--eval-only` nên đặt `args.eval_only = True`.",
                  exampleFromNotebook:
                        'import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument("--epochs", type=int, default=10)\nparser.add_argument("--eval-only", action="store_true")\nargs = parser.parse_args(["--epochs", "25", "--eval-only"])\nprint(args.epochs, args.eval_only)',
                  exampleOutput: "25 True",
                  beginnerGotcha:
                        "Quên truyền `type=int` hoặc `type=float` làm tham số nhận được vẫn là **`str`** (`\"25\"`). Với cờ bật/tắt phải dùng `action=\"store_true\"` — viết `type=bool` sẽ sai với `--flag False`.",
                  realWorldLink:
                        "Chuyển mã huấn luyện từ notebook sang script `.py` chạy trên terminal ở GĐ 8.",
            },
            {
                  id: "u-1-3-7b",
                  unitCode: "1.4b.10",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  tier: "core",
                  term: "Thanh tiến độ vòng lặp với tqdm",
                  signature: 'for item in tqdm(items, desc="Extract"): ...',
                  meaning:
                        "• **`tqdm(iterable, desc=...)`** (thư viện ngoài cài qua `pip install tqdm`) bọc quanh vòng lặp để hiện thanh tiến độ và thời gian ước tính.\n• Không làm biến đổi dữ liệu: vòng `for` vẫn nhận từng phần tử gốc bên trong `iterable`.\n• Khi bọc quanh generator chưa biết độ dài trước, cần truyền thêm `total=...` để hiện phần trăm `%`.",
                  why: "Theo dõi tiến độ các vòng lặp xử lý hàng nghìn tệp âm thanh hoặc vòng huấn luyện dài.",
                  dataMechanism:
                        "Hàm giả lập `demo_tqdm` lặp qua `['a.wav', 'b.wav']`, in vị trí `1/2`, `2/2` và `yield` nguyên từng phần tử để gom thành `['a.wav', 'b.wav']`.",
                  exampleFromNotebook:
                        'def demo_tqdm(items, desc=""):\n    total = len(items)\n    for i, item in enumerate(items, 1):\n        print(f"{desc}: {i}/{total} -> {item}")\n        yield item\nres = [x for x in demo_tqdm(["a.wav", "b.wav"], desc="Extract")]\nprint(res)',
                  exampleOutput:
                        "Extract: 1/2 -> a.wav\nExtract: 2/2 -> b.wav\n['a.wav', 'b.wav']",
                  beginnerGotcha:
                        "`tqdm` không nằm sẵn trong thư viện chuẩn Python — phải cài bằng `pip install tqdm` trước khi import.",
                  realWorldLink:
                        "Dùng trong UrbanSound8K CNN ở bước trích xuất đặc trưng và theo dõi vòng lặp huấn luyện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16, 25] }],
            },
            {
                  id: "u-1-5-1",
                  unitCode: "1.5.1",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Thread vs Process, GIL & ThreadPoolExecutor (Tác vụ chờ I/O)",
                  signature:
                        "with ThreadPoolExecutor(max_workers=4) as ex: ex.map(fn, items)",
                  meaning: "**Vấn đề:** Nếu chương trình cần đọc 1.000 file hoặc gọi 100 API mạng mà làm tuần tự từng cái một, CPU phần lớn thời gian chỉ ngồi chờ đĩa/mạng phản hồi.\n**Khái niệm nền tảng:**\n- **Thread (Luồng):** nhiều luồng chạy **chung 1 vùng nhớ RAM** trong cùng 1 chương trình (tạo rất nhẹ).\n- **Process (Tiến trình):** mỗi tiến trình là một chương trình Python độc lập có vùng nhớ RAM riêng.\n- **GIL (Global Interpreter Lock):** khóa bảo vệ của `CPython` (trình thông dịch Python chuẩn) chỉ cho phép **tối đa 1 thread chạy mã Python** tại cùng một thời điểm.\n**Vì sao `ThreadPoolExecutor` vẫn nhanh với tác vụ chờ I/O (I/O-bound)?** Khi một thread đang chờ đọc đĩa hoặc chờ mạng, nó **tạm nhả GIL** cho thread khác tranh thủ chạy. `ThreadPoolExecutor` (trong `concurrent.futures`) quản lý sẵn một nhóm luồng và thu kết quả gọn theo thứ tự.",
                  why: "Tăng tốc đáng kể các tác vụ phải chờ đọc/ghi file hoặc gọi mạng đồng thời mà ít tốn RAM.",
                  dataMechanism:
                        "`with ThreadPoolExecutor(max_workers=2) as ex:` tạo nhóm 2 luồng; `ex.map(double, [1, 2, 3, 4])` phân phát 4 số cho 2 luồng xử lý và gom kết quả đúng theo thứ tự đầu vào `[2, 4, 6, 8]`, sau đó khối `with` tự động chờ xong và dọn dẹp luồng.",
                  exampleFromNotebook:
                        'from concurrent.futures import ThreadPoolExecutor\ndef double(x): return x * 2\nwith ThreadPoolExecutor(max_workers=2) as ex:\n    res = list(ex.map(double, [1, 2, 3, 4]))\nprint(res)',
                  exampleOutput: "[2, 4, 6, 8]",
                  beginnerGotcha:
                        "Vì các thread dùng chung một bộ nhớ RAM, nếu nhiều thread cùng đọc và sửa một biến `list`/`dict` chung mà không có khóa đồng bộ (`threading.Lock`), chương trình rất dễ bị **race condition** (kết quả sai lệch ngẫu nhiên do hai luồng đè lên nhau).",
                  realWorldLink:
                        "Phù hợp cho bài toán tải nhiều file, gọi API hoặc đọc dữ liệu I/O đồng thời.",
            },
            {
                  id: "u-1-5-1b",
                  unitCode: "1.5.2",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "ProcessPoolExecutor (multiprocessing) & Vượt GIL cho Tác vụ CPU",
                  signature:
                        'if __name__ == "__main__": with ProcessPoolExecutor(max_workers=2) as ex: ex.map(fn, items)',
                  meaning: "**Vấn đề:** Nếu tác vụ là **tính toán nặng thuần Python trên CPU** (CPU-bound, ví dụ vòng lặp tính toán liên tục không chờ đĩa/mạng), dùng `ThreadPoolExecutor` không nhanh hơn vì các thread phải xếp hàng tranh nhau 1 khóa GIL duy nhất.\n**`ProcessPoolExecutor` (`multiprocessing`):** Khởi tạo nhiều **tiến trình (process)** Python tách biệt, mỗi tiến trình có trình thông dịch và **GIL riêng**, nên chạy song song thực sự trên nhiều nhân CPU (trừ các thư viện viết bằng C như NumPy/PyTorch vốn tự nhả GIL).\n*(Đổi lại, khởi tạo process nặng hơn thread và dữ liệu truyền qua lại phải được tuần tự hóa/sao chép giữa các tiến trình.)*",
                  why: "Tận dụng nhiều nhân CPU cho các phép biến đổi hoặc tính toán nặng thuần Python mà không bị GIL bóp cổ chai.",
                  dataMechanism:
                        'Khi chạy file có `if __name__ == "__main__":`, tiến trình chính tạo bể 2 tiến trình con qua `ProcessPoolExecutor(max_workers=2)`; `ex.map(math.isqrt, [4, 9, 16])` giao các phần tử cho các nhân CPU tính căn nguyên song song rồi gom về đúng thứ tự `[2, 3, 4]`.',
                  exampleFromNotebook:
                        'from concurrent.futures import ProcessPoolExecutor\nimport math\nif __name__ == "__main__":\n    with ProcessPoolExecutor(max_workers=2) as ex:\n        res = list(ex.map(math.isqrt, [4, 9, 16]))\n    print(res)',
                  exampleOutput: "[2, 3, 4]",
                  beginnerGotcha:
                        'Trên Windows (và macOS), **bắt buộc bọc code gọi `ProcessPoolExecutor` / `multiprocessing` trong `if __name__ == "__main__":`**, nếu không mỗi tiến trình con khi khởi động lại `import` chính file hiện tại và tự đẻ tiến trình vô hạn (`RuntimeError`). Hàm truyền vào cũng phải định nghĩa ở cấp module (không dùng `lambda`).',
                  realWorldLink:
                        "Mở khóa hiểu tham số `num_workers` song song hóa xử lý batch trong `DataLoader` (`GĐ 8`) và tiền xử lý dữ liệu đa nhân.",
            },
            {
                  id: "u-1-5-2",
                  unitCode: "1.5.3",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  tier: "later",
                  term: "Lập trình Bất đồng bộ cơ bản (asyncio: async def, await, asyncio.gather)",
                  signature:
                        "async def fetch(): await asyncio.sleep(0.1) | asyncio.gather(t1, t2) | asyncio.run(...)",
                  meaning: "**Vấn đề:** Tạo hàng trăm thread để chờ hàng trăm kết nối mạng vẫn tốn nhiều RAM và chi phí chuyển đổi giữa các luồng.\n**Lập trình bất đồng bộ (`asyncio`)** chạy xen kẽ nhiều tác vụ chờ I/O trên **chỉ 1 luồng** nhờ 4 thành phần:\n- **Coroutine (`async def`):** Hàm có khả năng tạm dừng giữa chừng và tiếp tục lại sau (gọi `task(1)` chỉ tạo ra đối tượng coroutine, chưa chạy ngay).\n- **Event Loop (Vòng lặp sự kiện):** Bộ điều phối duy nhất (khởi động bằng `asyncio.run(...)`) luân phiên cho các coroutine chạy.\n- **`await`:** Điểm nhường quyền — khi gặp `await` (vd `await asyncio.sleep(...)` hoặc chờ mạng), coroutine hiện tại tạm nghỉ để event loop lập tức chuyển sang chạy coroutine khác.\n- **`asyncio.gather(c1, c2)`:** Gom nhiều coroutine để chạy xen kẽ đồng thời và trả về danh sách kết quả theo đúng thứ tự.",
                  why: "Phục vụ đồng thời hàng trăm yêu cầu mạng/API hoặc dịch vụ suy luận mô hình với mức tiêu tốn RAM cực nhỏ.",
                  dataMechanism:
                        "`asyncio.run(main())` khởi động event loop chạy `main()`. `asyncio.gather(task(1), task(2))` bắt đầu `task(1)`; vừa chạm `await asyncio.sleep(0.01)` và nhường quyền, event loop chạy ngay `task(2)` tới `await`; khi cả hai ngủ xong 0.01s, chúng chạy nốt phần `n * 10` và trả về `[10, 20]`.",
                  exampleFromNotebook:
                        "import asyncio\nasync def task(n):\n    await asyncio.sleep(0.01)\n    return n * 10\nasync def main():\n    return await asyncio.gather(task(1), task(2))\nprint(asyncio.run(main()))",
                  exampleOutput: "[10, 20]",
                  beginnerGotcha:
                        "Quên từ khóa `await` trước lời gọi coroutine khiến nó không bao giờ chạy và báo `RuntimeWarning: coroutine was never awaited`. Gọi hàm chặn đồng bộ (`time.sleep(5)`) bên trong `async def` sẽ làm **đóng băng toàn bộ event loop**!",
                  realWorldLink:
                        "Chuẩn Python Intermediate khi xây dựng API phục vụ mô hình và công cụ thu thập dữ liệu bất đồng bộ.",
            },
      ],
      mcqs: [
            {
                  id: "q-1-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-1-1"],
                  assesses: ["u-1-1-1"],
                  prompt: "Một bộ lọc giữ các nhãn không rỗng. Sau khi tạo danh sách, biến `label` bên ngoài comprehension còn giá trị nào và danh sách nào được in?",
                  codeSnippet:
                        'label = "outside"\nlabels = ["ready", "", "retry"]\naccepted = [label for label in labels if label]\nprint(label, accepted)',
                  options: [
                        "outside ['ready', 'retry']",
                        "retry ['ready', 'retry']",
                        "outside ['ready', '', 'retry']",
                        "NameError vì `label` không còn tồn tại",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`if label` ở cuối comprehension loại chuỗi rỗng. Biến lặp của list comprehension có phạm vi riêng nên `label` bên ngoài vẫn là `"outside"`.',
            },
            {
                  id: "q-1-1-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-1-1"],
                  assesses: ["u-1-1-1"],
                  prompt: "Một báo cáo cần giữ lại nhãn có nội dung và thay nhãn rỗng bằng `'(missing)'`. Kết quả của hai comprehension là gì?",
                  codeSnippet:
                        'states = ["ok", "", "hold"]\nkept = [state for state in states if state]\nfilled = [state if state else "(missing)" for state in states]\nprint(kept, filled)',
                  options: [
                        "['ok', 'hold'] ['ok', '(missing)', 'hold']",
                        "['ok', '(missing)', 'hold'] ['ok', '(missing)', 'hold']",
                        "['ok', 'hold'] ['ok', 'hold']",
                        "SyntaxError vì comprehension không nhận được hai dạng `if`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`if state` ở cuối lọc bỏ chuỗi rỗng; biểu thức `state if state else ...` đứng trước `for` vẫn tạo một kết quả cho mỗi đầu vào và thay chuỗi rỗng.",
            },
            {
                  id: "q-1-1-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 40,
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-1-2"],
                  assesses: ["u-1-1-2"],
                  prompt: "Một danh sách hồ sơ cần được sắp theo độ dài tên, ngắn trước. `key` nhận giá trị nào cho mỗi hồ sơ và kết quả tên là gì?",
                  codeSnippet:
                        'rows = [("Mina", 8), ("Bo", 5), ("Anya", 7)]\nranked = sorted(rows, key=lambda row: len(row[0]))\nprint([name for name, _ in ranked])',
                  options: [
                        "Keys [8, 5, 7]; names ['Bo', 'Anya', 'Mina']",
                        "Keys [4, 2, 4]; names ['Bo', 'Mina', 'Anya']",
                        "Keys [4, 2, 4]; names ['Mina', 'Bo', 'Anya']",
                        "TypeError",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`sorted` gọi `lambda row: len(row[0])` trên từng tuple; khóa lần lượt là `4`, `2`, `4`, nên `Bo` đứng trước và hai tên dài bằng nhau giữ thứ tự tương đối ban đầu.",
            },
            {
                  id: "q-1-1-3-a",
                  notebookId: "income_prediction",
                  cellIndex: 36,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-1-3b"],
                  assesses: ["u-1-1-3b"],
                  prompt: "Lời gọi hàm dưới đây sẽ ném ra ngoại lệ gì khi chạy?",
                  codeSnippet:
                        'cm_args = {"cmap": "Blues", "values_format": "d"}\ndef plot_cm(cmap="Greens", values_format="d"): pass\nplot_cm(cmap="Reds", **cm_args)',
                  options: [
                        "ValueError",
                        "TypeError",
                        "SyntaxError",
                        "KeyError",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Tham số `cmap` vừa được truyền rõ ở ngoài vừa có mặt trong `**cm_args` nên Python báo `TypeError: got multiple values for keyword argument`.",
            },
            {
                  id: "q-1-2-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-1"],
                  assesses: ["u-1-2-1"],
                  prompt: "Đoạn code lấy một phần tử, duyệt phần còn lại rồi hỏi iterator lần nữa với giá trị mặc định. Kết quả là gì?",
                  codeSnippet:
                        'it = iter(["first", "second"])\nfirst = next(it)\nrest = list(it)\nagain = next(it, "done")\nprint(first, rest, again)',
                  options: [
                        "first ['first', 'second'] done",
                        "first ['second'] done",
                        "first ['second'] StopIteration",
                        "second ['first'] done",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`next(it)` tiêu thụ `"first"`; `list(it)` tiếp tục từ vị trí hiện tại và lấy `"second"`. Iterator đã cạn nên `next(it, "done")` trả về giá trị mặc định.',
            },
            {
                  id: "q-1-2-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-2"],
                  assesses: ["u-1-2-2"],
                  prompt: "Kết quả của chuỗi `map` và `filter` dưới đây là gì?",
                  codeSnippet:
                        "nums = [1, 2, 3, 4]\nout = list(map(lambda x: x * 10, filter(lambda x: x % 2 == 0, nums)))\nprint(out)",
                  options: [
                        "[2, 4]",
                        "[10, 20, 30, 40]",
                        "[10, 30]",
                        "[20, 40]",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`filter` giữ lại các số chẵn `[2, 4]`, sau đó `map` nhân mỗi số với `10` để cho `[20, 40]`.",
            },
            {
                  id: "q-1-2-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-3c"],
                  assesses: ["u-1-2-3c"],
                  prompt: "Một danh sách callback được tạo trong vòng lặp. Vì sao gọi các callback sau vòng lặp lại không trả về từng tên thao tác tương ứng?",
                  codeSnippet:
                        'actions = [lambda: name for name in ["read", "save", "close"]]\nprint([action() for action in actions])',
                  options: [
                        "['read', 'save', 'close'] vì mỗi lambda lưu bản sao giá trị lúc tạo",
                        "['close', 'close', 'close'] vì các lambda cùng đọc biến đóng sau khi vòng lặp kết thúc",
                        "['read', 'read', 'read'] vì lambda luôn đọc phần tử đầu tiên",
                        "NameError vì tên `name` chỉ có trong vòng lặp",
                  ],
                  correctIndex: 1,
                  explanation:
                        'Các hàm giữ liên kết tới cùng tên `name`, không chụp giá trị ngay lúc tạo. Khi được gọi sau vòng lặp, tên đó đang mang giá trị cuối cùng là `"close"`.',
            },
            {
                  id: "q-1-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-2-3b"],
                  assesses: ["u-1-2-3b"],
                  prompt: "Đoạn closure dưới đây lỗi `UnboundLocalError` vì lý do nào?",
                  codeSnippet:
                        "def make():\n    n = 0\n    def inc():\n        n += 1\n        return n\n    return inc\nmake()()",
                  options: [
                        "Toán tử `+=` không hoạt động trên biến số nguyên của Python ở trong hàm",
                        "Chưa khai báo `nonlocal n` trước khi gán `n += 1`",
                        "Biến `n` phải đặt ở ngoài hàm `make` theo từ khóa `global` toàn cục",
                        "Python không cho phép trả về một hàm từ bên trong hàm khác làm kết quả",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Gán `n += 1` khiến Python coi `n` là biến Local của `inc`; phải thêm `nonlocal n` mới sửa được biến ở tầng `Enclosing`.",
            },
            {
                  id: "q-1-2-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-4b"],
                  assesses: ["u-1-2-4b"],
                  prompt: "Tác dụng chính của `@functools.wraps(fn)` khi viết decorator là gì?",
                  options: [
                        "Giữ `__name__` và docstring gốc trên hàm sau khi decorator thay nó bằng wrapper",
                        "Cho phép wrapper nhận keyword arguments dù chữ ký của wrapper không có `**kwargs`",
                        "Lưu kết quả các lần gọi để lần sau bỏ qua việc chạy hàm gốc",
                        "Bắt ngoại lệ từ hàm gốc rồi chạy lại hàm với cùng đối số",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Nếu thiếu `@functools.wraps(fn)`, hàm sau khi gắn decorator sẽ bị đổi `__name__` thành `"wrapper"` và mất `__doc__` gốc.',
            },
            {
                  id: "q-1-2-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-2-5b"],
                  assesses: ["u-1-2-5b"],
                  prompt: "Lời gọi nào dưới đây sẽ gây lỗi `TypeError: unhashable type` với `@lru_cache`?",
                  codeSnippet: `from functools import lru_cache
@lru_cache(maxsize=32)
def total(seq): return sum(seq)
for seq in [(), (1, 2, 3), range(3), [1, 2, 3]]:
    try:
        print(type(seq).__name__, total(seq))
    except TypeError:
        print(type(seq).__name__, "TypeError")`,
                  options: [
                        "total(())",
                        "total((1, 2, 3))",
                        "total(range(3))",
                        "total([1, 2, 3])",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`lru_cache` dùng một `dict` nội bộ lấy bộ đối số làm khóa nên `list` `[1, 2, 3]` (không hashable) sẽ báo `TypeError`.",
            },
            {
                  id: "q-1-2-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-2-6"],
                  assesses: ["u-1-2-6"],
                  prompt: "Nếu thân khối `with` phát sinh lỗi, điều gì cho thấy việc dọn dẹp sau `yield` không được bảo đảm trong generator này?",
                  codeSnippet:
                        'from contextlib import contextmanager\n@contextmanager\ndef session():\n    print("opened")\n    yield\n    print("closed")\ntry:\n    with session():\n        raise ValueError("bad input")\nexcept ValueError:\n    print("caught")',
                  options: [
                        "Chỉ in `opened` rồi `caught`; lỗi được ném tại `yield` nên dòng `closed` bị bỏ qua",
                        "In `opened`, `closed`, rồi `caught` vì dòng sau `yield` luôn chạy dù không có `finally`",
                        "Chỉ in `closed` vì `yield` chuyển thẳng tới cuối hàm trước khi vào thân `with`",
                        "Không in gì vì `@contextmanager` không cho phép thân `with` ném ngoại lệ",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi thân `with` ném `ValueError`, ngoại lệ được chuyển trở lại generator tại `yield`. Do dòng dọn dẹp không nằm trong `finally`, nó không chạy; khối `except` bắt lỗi và in `caught`.",
            },
            {
                  id: "q-1-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1a"],
                  assesses: ["u-1-3-1a"],
                  prompt: "Khi chạy file `main.py` có dòng `import helper`, giá trị của `__name__` bên trong `helper.py` là gì?",
                  options: ['"main"', '"helper"', "None", '"__main__"'],
                  correctIndex: 1,
                  explanation:
                        'Chỉ module đang được chạy trực tiếp mới có `__name__ == "__main__"`; mọi module được `import` vào đều mang tên module đó (`"helper"`).',
            },
            {
                  id: "q-1-3-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-2b"],
                  assesses: ["u-1-3-2b"],
                  prompt: 'Hàm `itertools.product(["a", "b"], [1, 2, 3])` sinh ra bao nhiêu cặp phần tử?',
                  options: ["2", "5", "6", "3"],
                  correctIndex: 2,
                  explanation:
                        "`itertools.product` sinh tích Đề-các đầy đủ mọi cặp tổ hợp: `2 × 3 = 6` cặp.",
            },
            {
                  id: "q-1-3-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-3"],
                  assesses: ["u-1-3-3"],
                  prompt: "Kết quả in ra của phép so sánh thành viên `Enum` thường dưới đây là gì?",
                  codeSnippet:
                        'from enum import Enum\nclass Split(Enum):\n    TRAIN = "train"\nprint(Split.TRAIN == "train", Split.TRAIN.value == "train")',
                  options: [
                        "True False",
                        "True True",
                        "False False",
                        "False True",
                  ],
                  correctIndex: 3,
                  explanation:
                        'Thành viên `Enum` thường là một đối tượng riêng nên `== "train"` trả `False`; đọc `.value` để lấy chuỗi `"train"` được gán cho thành viên.',
            },
            {
                  id: "q-1-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-3a", "u-1-3-4"],
                  assesses: ["u-1-3-4"],
                  prompt: "Định nghĩa `@dataclass` dưới đây gây lỗi gì lúc khai báo class?",
                  codeSnippet:
                        "from dataclasses import dataclass\n@dataclass\nclass Exp:\n    tags: list[str] = []",
                  options: [
                        "`ValueError`: phải dùng `field(default_factory=list)`",
                        "`TypeError`: Python không cho phép ghi type hint `list[str]` ngay ở thân lớp",
                        "`SyntaxError`: `@dataclass` không cho phép gán sẵn bất kỳ giá trị mặc định nào",
                        "Không có lỗi nào xảy ra, mỗi thể hiện tự động tạo một danh sách rỗng riêng biệt",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`@dataclass` chủ động chặn giá trị mặc định mutable trực tiếp `= []` để tránh lỗi dùng chung vùng nhớ giữa các đối tượng.",
            },
            {
                  id: "q-1-3-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-5"],
                  assesses: ["u-1-3-5"],
                  prompt: 'Vì sao gọi `logging.info("Model saved")` sau `import logging` lại không in gì ra màn hình?',
                  options: [
                        "`INFO` thấp hơn ngưỡng mặc định `WARNING`, nên bản ghi bị lọc trước khi xuất",
                        "`logging.info` chỉ hoạt động khi nội dung có placeholder `%s`",
                        "`logging.info` ghi riêng vào file nên terminal không thể hiển thị nó",
                        "Mỗi lời gọi `logging.info` cần kèm `force=True` để bật mức INFO",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Root logger mặc định ở mức `WARNING`, vì vậy `INFO` và `DEBUG` đều bị lọc bỏ cho đến khi cấu hình `level=logging.INFO`.",
            },
            {
                  id: "q-1-3-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-6c"],
                  assesses: ["u-1-3-6c"],
                  prompt: "Cách viết assertion nào an toàn nhất trong `pytest` khi kiểm tra đầu ra số thực từ phép tính có sai số dấu phẩy động?",
                  options: [
                        "assert 0.1 + 0.2 == 0.3",
                        "assert round(0.1 + 0.2) == 0.3",
                        "assert 0.1 + 0.2 == pytest.approx(0.3)",
                        'assert str(0.1 + 0.2) == "0.3"',
                  ],
                  correctIndex: 2,
                  explanation:
                        "`0.1 + 0.2` trong nhị phân IEEE 754 bằng `0.30000000000000004`, nên dùng `pytest.approx(0.3)` kiểm tra sai số tương đối thay cho `==`.",
            },
            {
                  id: "q-1-3-7-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-7"],
                  assesses: ["u-1-3-7"],
                  prompt: "Khi nhận `--epochs 20` mà không khai báo `type=int`, giá trị `args.epochs` có kiểu gì và vì sao có thể gây lỗi khi truyền vào `range`?",
                  codeSnippet:
                        'import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument("--epochs", default=10)\nargs = parser.parse_args(["--epochs", "20"])\nprint(type(args.epochs).__name__, args.epochs)',
                  options: [
                        "`args.epochs` luôn giữ nguyên giá trị `10` vì `default` ghi đè mọi tham số truyền vào",
                        '`argparse` ném ngoại lệ `ValueError` do khai báo cờ bị thiếu `action="store"`',
                        "Tên cờ nhiều ký tự `--epochs` bắt buộc phải viết dạng một dấu gạch `-epochs`",
                        '`args.epochs` là chuỗi `"20"` do thiếu `type=int`',
                  ],
                  correctIndex: 3,
                  explanation:
                        'Khi không chỉ định `type=int`, `argparse` giữ nguyên chuỗi thô từ dòng lệnh (`"20"`), gây `TypeError` khi đưa vào `range(args.epochs)`.',
            },
            {
                  id: "q-1-4-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-4-1b", "u-1-4-1c"],
                  assesses: ["u-1-4-1b", "u-1-4-1c"],
                  prompt: "Chọn tất cả phát biểu đúng về `obj.attr`, `obj.method()` và Method Chaining:",
                  options: [
                        "`obj.attr` đọc giá trị thuộc tính có sẵn nên không kèm dấu `()`",
                        "Method chaining `a.step1().step2()` thực thi tuần tự từ phải sang trái",
                        "Quên tham số `self` ở method thường sẽ gây `TypeError` khi gọi `obj.method()`",
                        "Để nối chuỗi `box.add(1).add(2)`, phương thức `add` cần `return self` (hoặc object mới)",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 2, 3],
                  explanation:
                        "Cả ba phát biểu đúng là: `obj.attr` đọc thuộc tính không gọi `()`, method thường cần tham số `self` để nhận instance khi gọi qua `obj`, và chaining chạy từ trái sang phải trên giá trị trả về; vì vậy `add` phải trả `self` hoặc một object tiếp theo để gọi `.add()` lần nữa.",
            },
            {
                  id: "q-1-4-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-4-2"],
                  assesses: ["u-1-4-2"],
                  prompt: "Nếu quên gọi `super().__init__()` ở lớp con dưới đây thì điều gì xảy ra?",
                  codeSnippet:
                        'class Base:\n    def __init__(self): self.registry = []\nclass Child(Base):\n    def __init__(self): self.name = "c"\nc = Child()\nprint(c.registry)',
                  options: ["AttributeError", "TypeError", "[]", "None"],
                  correctIndex: 0,
                  explanation:
                        "Do `__init__` của `Child` đã ghi đè `Base.__init__` mà không gọi `super().__init__()`, thuộc tính `self.registry` chưa từng được tạo nên văng `AttributeError`.",
            },
            {
                  id: "q-1-4-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 16,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-3"],
                  assesses: ["u-1-4-3"],
                  prompt: "Khi một đối tượng `ds` định nghĩa `__len__` và `__getitem__`, cú pháp `ds[3]` thực chất gọi phương thức nào?",
                  options: [
                        "`ds.__len__(3)`",
                        "`ds.__getitem__(3)`",
                        "`ds.__index__(3)`",
                        "`ds.__iter__(3)`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Toán tử ngoặc vuông truy xuất chỉ số `ds[i]` được Python ánh xạ trực tiếp tới phương thức dunder `ds.__getitem__(i)`.",
            },
            {
                  id: "q-1-4-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-4-5", "u-1-4-6"],
                  assesses: ["u-1-4-5", "u-1-4-6"],
                  prompt: "Sự khác nhau cốt lõi giữa `@classmethod` và `@staticmethod` nằm ở đâu?",
                  options: [
                        "`@classmethod` không thể truy cập vào hàm khởi tạo của chính lớp đó",
                        "`@staticmethod` tự động ẩn phương thức khỏi lớp con theo name mangling",
                        "`@classmethod` nhận tham số đầu `cls`, còn `@staticmethod` thì không",
                        "`@staticmethod` chỉ gọi được qua đối tượng thay vì gọi từ tên lớp",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`@classmethod` gắn liền với lớp `cls` (thường dùng tạo factory như `cls(...)`), còn `@staticmethod` là hàm tiện ích độc lập nằm gọn trong namespace của lớp.",
            },
            {
                  id: "q-1-5-1-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-5-1", "u-1-5-1b"],
                  assesses: ["u-1-5-1", "u-1-5-1b"],
                  prompt: "Tình huống nào cần dùng `ProcessPoolExecutor` (`multiprocessing`) thay vì `ThreadPoolExecutor` (`threading`) trong Python thuần?",
                  options: [
                        "Đọc ghi tuần tự một tệp văn bản nhỏ kích thước chỉ khoảng 2 KB trên ổ SSD",
                        "Chờ tín hiệu phản hồi từ một kết nối mạng hoặc cơ sở dữ liệu đặt ở máy chủ xa",
                        "Tải đồng thời 200 tệp cấu hình JSON từ nhiều máy chủ web khác nhau qua mạng",
                        "Tính toán vòng lặp số học nặng trên CPU bị vướng GIL",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Do GIL chỉ cho 1 luồng chạy bytecode Python tại một thời điểm, các tác vụ CPU-bound thuần Python cần nhiều tiến trình tách biệt (`multiprocessing`) để tận dụng nhiều nhân CPU.",
            },
            {
                  id: "q-1-5-2-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-5-2"],
                  assesses: ["u-1-5-2"],
                  prompt: "Đoạn code bất đồng bộ dưới đây bị chậm gấp 3 lần kỳ vọng vì lỗi nào?",
                  codeSnippet: `import asyncio, time
async def job():
    time.sleep(0.05)
    return 1
async def main():
    return await asyncio.gather(job(), job(), job())
start = time.perf_counter()
print(asyncio.run(main()))
print(time.perf_counter() - start >= 0.15)`,
                  options: [
                        "Hàm `time.sleep(0.05)` chặn đồng bộ nên làm đóng băng toàn bộ event loop",
                        "`asyncio.gather` luôn chạy các tác vụ lần lượt nối tiếp nhau",
                        "Thiếu từ khóa `await` trước lệnh `return 1` bên trong hàm `job`",
                        "Cần bọc thêm `list(...)` quanh lời gọi `asyncio.gather(...)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`time.sleep(...)` chặn luồng duy nhất của event loop trong mỗi lần gọi; phải thay bằng `await asyncio.sleep(...)` mới nhường quyền chạy xen kẽ.",
            },
            {
                  id: "q-1-2-1b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-1c"],
                  assesses: ["u-1-2-1c"],
                  prompt: "Kết quả in ra của hai dòng `list(g)` liên tiếp trên cùng một Generator Expression `g` là gì?",
                  codeSnippet:
                        "g = (x * 2 for x in [1, 2, 3])\nprint(list(g))\nprint(list(g))",
                  options: [
                        "[2, 4, 6]\n[2, 4, 6]",
                        "[2, 4, 6]\n[]",
                        "[]\n[2, 4, 6]",
                        "Báo lỗi StopIteration",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Generator chỉ sinh giá trị đúng một lượt; lượt `list(g)` thứ hai đọc trên generator đã cạn nên trả về `[]`.",
            },
            {
                  id: "q-1-3-1b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-1c"],
                  assesses: ["u-1-3-1c"],
                  prompt: "Vì sao biến `shuffled` sau dòng lệnh dưới đây lại mang giá trị `None`?",
                  codeSnippet:
                        "import random\nxs = [1, 2, 3, 4]\nshuffled = random.shuffle(xs)\nprint(shuffled, xs)",
                  options: [
                        "Chưa gọi `random.seed(42)` trước khi dùng `random.shuffle`",
                        "Hàm `random.shuffle` chỉ nhận `tuple` chứ không nhận `list`",
                        "`random.shuffle(xs)` đảo trực tiếp trên `xs` và trả về `None`",
                        "Danh sách `xs` có số lượng phần tử chẵn nên không đảo được",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`random.shuffle(xs)` thay đổi danh sách tại chỗ (`in-place`) và trả về `None`, nên không gán lại giá trị trả về.",
            },
            {
                  id: "q-1-4-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-4-4"],
                  assesses: ["u-1-4-4"],
                  prompt: "Gọi `b.count()` trên thuộc tính có gắn `@property` sẽ gặp lỗi gì?",
                  codeSnippet:
                        "class Box:\n    def __init__(self, items): self._items = items\n    @property\n    def count(self): return len(self._items)\nb = Box([1, 2])\nprint(b.count())",
                  options: [
                        "Báo `AttributeError` vì thuộc tính `_items` bắt đầu bằng `_`",
                        "Trả về một đối tượng `property` chưa tính toán",
                        "In ra số `2` bình thường",
                        "Báo `TypeError` vì `b.count` đã là số `int`, không gọi thêm `()`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`@property` biến phương thức thành thuộc tính đọc trực tiếp (`b.count`), nên thêm `()` sẽ cố gọi số nguyên `2()` và gây `TypeError`.",
            },
            {
                  id: "q-1-4-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-5"],
                  assesses: ["u-1-4-5"],
                  prompt: 'Khi gọi `Config.from_dict({"lr": 0.01})`, giá trị được truyền tự động vào tham số `cls` là gì và kết quả trả về thuộc kiểu nào?',
                  codeSnippet:
                        'class Config:\n    def __init__(self, lr): self.lr = lr\n    @classmethod\n    def from_dict(cls, d):\n        return cls(d["lr"])\ncfg = Config.from_dict({"lr": 0.01})\nprint(type(cfg).__name__, cfg.lr)',
                  options: [
                        "Config 0.01",
                        "dict 0.01",
                        "None 0.01",
                        "Báo lỗi TypeError",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Python tự truyền chính lớp `Config` vào `cls`, nên `cls(0.01)` tạo và trả về một instance `Config` với `cfg.lr == 0.01`.",
            },
            {
                  id: "q-1-4-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-4-6"],
                  assesses: ["u-1-4-6"],
                  prompt: "Decorator nào đánh dấu phương thức tiện ích nằm trong class nhưng **không** nhận `self` lẫn `cls`?",
                  options: [
                        "@classmethod",
                        "@staticmethod",
                        "@property",
                        "@functools.wraps",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`@staticmethod` không nhận tham số ngầm `self` hay `cls`, chỉ đóng vai trò hàm tiện ích gắn trong namespace của lớp.",
            },
            {
                  id: "q-1-1-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-1-3"],
                  assesses: ["u-1-1-3"],
                  prompt: "Đoạn code dùng `*args` và `**kwargs` dưới đây in ra kết quả nào?",
                  codeSnippet:
                        "def log_call(*args, **kwargs):\n    return len(args), sorted(kwargs.keys())\nprint(log_call(10, 20, lr=0.01))",
                  options: [
                        '`(2, ["lr"])`',
                        "`(3, [])`",
                        '`(1, ["args", "lr"])`',
                        "`TypeError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "2 đối số vị trí `(10, 20)` được gom vào tuple `args`, còn `lr=0.01` gom vào dict `kwargs`.",
            },
            {
                  id: "q-1-3-1b-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1n"],
                  assesses: ["u-1-3-1n"],
                  prompt: "Đoạn code dùng `defaultdict(list)` dưới đây in ra gì?",
                  codeSnippet:
                        'from collections import defaultdict\nbuckets = defaultdict(list)\nbuckets["fold1"].append("dog.wav")\nprint(dict(buckets))',
                  options: [
                        "`KeyError`",
                        '`{"fold1": "dog.wav"}`',
                        '`{"fold1": ["dog.wav"]}`',
                        '`{"fold1": []}`',
                  ],
                  correctIndex: 2,
                  explanation:
                        '`defaultdict(list)` tự động khởi tạo `[]` khi truy cập khóa `"fold1"` chưa tồn tại nên `.append("dog.wav")` không gây `KeyError`.',
            },
            {
                  id: "q-1-3-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-2"],
                  assesses: ["u-1-3-2"],
                  prompt: "Kết quả của `list(itertools.islice(itertools.chain([1, 2], [3, 4]), 3))` là gì?",
                  options: [
                        "`[[1, 2], [3]]`",
                        "`[1, 2, 3, 4]`",
                        "`[3, 4]`",
                        "`[1, 2, 3]`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`chain([1, 2], [3, 4])` nối lười hai iterable thành luồng `1, 2, 3, 4`, còn `islice(..., 3)` cắt lấy `3` phần tử đầu tiên là `[1, 2, 3]`.",
            },
            {
                  id: "q-1-3-7-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-7b"],
                  assesses: ["u-1-3-7b"],
                  prompt: 'Khi bọc vòng lặp `for path in tqdm(files, desc="Extract"):` trong script huấn luyện, `tqdm` làm gì?',
                  options: [
                        "Tự động chạy song song nhiều luồng CPU để tăng tốc vòng lặp",
                        "Hiển thị thanh tiến độ và vẫn trả về từng `path`",
                        "Lưu lại kết quả từng bước ra file CSV sau mỗi lượt lặp",
                        "Bỏ qua các phần tử bị lỗi trong `files` để chương trình không dừng",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`tqdm` bọc quanh iterable để in thanh tiến độ theo thời gian thực và vẫn yield nguyên từng phần tử cho vòng `for`.",
            },
            {
                  id: "q-1-4-3-b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-4-3c"],
                  assesses: ["u-1-4-3c"],
                  prompt: "Phương thức dunder nào cho phép gọi một **đối tượng** `obj = Transform()` như một hàm `obj(x)`?",
                  options: [
                        "`__init__`",
                        "`__repr__`",
                        "`__getitem__`",
                        "`__call__`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Định nghĩa `__call__(self, x)` biến instance thành callable để gọi trực tiếp `obj(x)`.",
            },
            {
                  id: "q-1-5-1-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-5-1", "u-1-5-1b"],
                  assesses: ["u-1-5-1", "u-1-5-1b"],
                  prompt: 'Trong một script `.py` chạy trực tiếp trên Windows (cơ chế `spawn`), khi dùng `ProcessPoolExecutor` với hàm `heavy(n)` ở cấp mô-đun, vì sao đặt phần tạo pool trong khối `if __name__ == "__main__":`? Khi nào `ThreadPoolExecutor` phù hợp hơn?',
                  options: [
                        "Với `spawn`, worker import lại module; guard ngăn tạo pool lúc import. Threads hợp tác vụ chờ I/O.",
                        "Guard giúp chia sẻ biến toàn cục an toàn giữa các process; threads cũng phù hợp tác vụ chờ I/O.",
                        "Worker `spawn` dùng chung bộ nhớ của tiến trình cha nên không cần guard; threads phù hợp hơn cho tính toán CPU-bound.",
                        "Guard cần đặt quanh định nghĩa `heavy` để process tìm thấy hàm; threads cũng tạo process con trên Windows.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với `spawn`, tiến trình con khởi động interpreter mới và import lại module; guard giữ đoạn tạo pool khỏi chạy trong lần import đó, tránh khởi tạo pool lồng nhau (có thể dẫn tới `RuntimeError`). `ThreadPoolExecutor` phù hợp với tác vụ chờ I/O vì không cần tiến trình riêng cho mỗi worker.",
            },
            {
                  id: "q-1-2-1d-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-2-1d"],
                  assesses: ["u-1-2-1d"],
                  prompt: "Vì sao kiểm tra generator còn phần tử bằng câu lệnh `if gen:` lại sai về mặt logic?",
                  options: [
                        "Mọi đối tượng generator luôn có `bool(gen) == True` kể cả khi đã cạn phần tử",
                        "Kiểm tra `if gen:` tự động tiêu thụ mất phần tử đầu tiên của generator",
                        "Python không cho phép dùng `gen` bên trong biểu thức điều kiện `if`",
                        "Generator rỗng luôn trả về `None` khiến `if gen:` gây `TypeError`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Generator không định nghĩa `__len__` hay `__bool__`, nên Python mặc định xem mọi instance generator đều Truthy (`True`) dù rỗng.",
            },
            {
                  id: "q-1-2-3-c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-3"],
                  assesses: ["u-1-2-3"],
                  prompt: "Dựa vào quy tắc LEGB và Closure, đoạn code dưới đây in ra kết quả nào?",
                  codeSnippet:
                        "def make_mul(k):\n    def mul(x):\n        return x * k\n    return mul\ntimes3 = make_mul(3)\nprint(times3(5))",
                  options: ["`NameError`", "`15`", "`8`", "`None`"],
                  correctIndex: 1,
                  explanation:
                        "Hàm con `mul` đóng gói biến `k = 3` từ phạm vi Enclosing của `make_mul` ngay cả sau khi `make_mul(3)` đã trả về, nên `times3(5)` tính `5 * 3 = 15`.",
            },
            {
                  id: "q-1-4-2b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-4-2", "u-1-4-2b"],
                  assesses: ["u-1-4-2b"],
                  prompt: "Điều gì xảy ra nếu `class Child(Base):` kế thừa lớp `abc.ABC` nhưng quên cài lại một phương thức gắn `@abstractmethod`?",
                  options: [
                        "Lớp `Child` tự động bỏ qua toàn bộ phương thức đó và vẫn khởi tạo đối tượng bình thường",
                        "Python phát sinh lỗi cú pháp `SyntaxError` ngay khi vừa nạp file định nghĩa lớp",
                        "Khởi tạo `Child()` báo `TypeError` vì thiếu cài đặt",
                        "Python tự sinh ra thân hàm mặc định trả về giá trị `None` cho mọi lớp con kế thừa",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Một lớp con kế thừa `ABC` chỉ có thể khởi tạo thành công sau khi đã ghi đè đầy đủ toàn bộ `@abstractmethod` của lớp cha.",
            },
            {
                  id: "q-1-4-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-3b"],
                  assesses: ["u-1-4-3b"],
                  prompt: "Cho lớp `Box` có cả `__str__` và `__repr__`. Kết quả in ra của `print(b, [b])` là gì?",
                  codeSnippet:
                        'class Box:\n    def __str__(self): return "Hộp"\n    def __repr__(self): return "Box()"\nb = Box()\nprint(b, [b])',
                  options: [
                        "`Box() [Box()]`",
                        "`Hộp [Hộp]`",
                        "`Box() [Hộp]`",
                        "`Hộp [Box()]`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`print(b)` gọi `str(b)` (`__str__` → `Hộp`), còn khi đối tượng nằm trong `list` (`[b]`) thì Python luôn dùng `__repr__` (`[Box()]`).",
            },
            {
                  id: "q-1-4-3e-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-2-1", "u-1-4-3e"],
                  assesses: ["u-1-4-3e"],
                  prompt: "Hai vòng `for` lồng nhau cùng duyệt một đối tượng `MySeq`. `__iter__(self)` cần trả về gì để mỗi vòng giữ vị trí duyệt riêng?",
                  options: [
                        "Một iterator mới có trạng thái vị trí riêng cho mỗi lần gọi",
                        "Chính `MySeq`, dùng chung một thuộc tính `index` cho cả hai vòng",
                        "`None` để mỗi vòng tự tạo một iterator",
                        "Một list các vị trí đã duyệt thay cho iterator",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Nếu `__iter__` trả `self`, trạng thái duyệt gắn chết vào container nên duyệt hết lượt 1 là cạn; trả về Iterator mới giữ từng lượt duyệt độc lập.",
            },
            {
                  id: "q-1-3-1g-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-1", "u-1-3-1g"],
                  assesses: ["u-1-3-1g"],
                  prompt: "Tại sao đặt tên một script trong dự án là `random.py` hoặc `logging.py` lại dễ gây lỗi `AttributeError` khi chạy `import random`?",
                  options: [
                        "Vì tên tệp tin Python chuẩn không được phép dài quá 6 ký tự chữ cái thông thường",
                        "Vì `sys.path` ưu tiên thư mục chứa script nên nạp nhầm file cục bộ",
                        "Vì mọi module có tên trùng thư viện chuẩn bắt buộc phải khai báo trước trong `requirements.txt`",
                        "Vì trình thông dịch Python luôn bỏ qua toàn bộ thư viện cài đặt bên trong môi trường ảo `venv`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`sys.path` ưu tiên thư mục chứa script hiện tại trước thư viện chuẩn (module shadowing), làm `import` nạp nhầm file cục bộ.",
            },
            {
                  id: "q-1-3-1h-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1h"],
                  assesses: ["u-1-3-1h"],
                  prompt: "Khi thêm phần tử thứ 4 vào `deque` giới hạn `maxlen=3`, kết quả in ra là gì?",
                  codeSnippet:
                        "from collections import deque\nq = deque([10, 20, 30], maxlen=3)\nq.append(40)\nprint(list(q))",
                  options: [
                        "`[10, 20, 30]`",
                        "`[10, 20, 40]`",
                        "`[20, 30, 40]`",
                        "`IndexError`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`deque(..., maxlen=3)` giữ tối đa 3 phần tử gần nhất: khi `.append(40)` vào cuối, phần tử cũ nhất `10` ở đầu tự động bị đẩy ra.",
            },
            {
                  id: "q-1-3-1e-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-1e"],
                  assesses: ["u-1-3-1e"],
                  prompt: "Vì sao chuẩn đo thời gian chạy code (benchmark) khuyến cáo dùng `time.perf_counter()` thay vì `time.time()`?",
                  options: [
                        "`time.perf_counter()` tự động ngắt dừng chương trình ngay nếu hàm chạy lâu quá 1 giây",
                        "`time.time()` chỉ trả về số nguyên giây nên không thể đo thời gian cỡ mili-giây",
                        "`time.perf_counter()` tự động quy đổi đơn vị đo từ giây sang phút cho báo cáo dài",
                        "`time.perf_counter()` là đồng hồ đơn điệu độ phân giải cao",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`time.time()` phụ thuộc giờ hệ thống (có thể bị chỉnh đồng bộ NTP làm nhảy thời gian), còn `perf_counter()` đơn điệu và chính xác cao.",
            },
            {
                  id: "q-1-3-1f-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1f"],
                  assesses: ["u-1-3-1f"],
                  prompt: 'Đoạn lệnh `warnings.filterwarnings("ignore")` ở đầu notebook thực chất làm gì?',
                  options: [
                        "Ẩn các thông báo `Warning` chứ không tắt các `Exception` lỗi thật",
                        "Chặn toàn bộ `ValueError` và `KeyError` giúp notebook không bao giờ dừng vì lỗi",
                        "Biến mọi `print()` trong notebook thành log ghi xuống tệp trên ổ đĩa",
                        "Tự động nâng cấp mọi thư viện cũ lên phiên bản mới nhất khi nhập",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`warnings.filterwarnings("ignore")` chỉ lọc hiển thị cảnh báo; các ngoại lệ thực sự (`Exception`) vẫn văng lỗi bình thường.',
            },
            {
                  id: "q-1-3-1d-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-1d"],
                  assesses: ["u-1-3-1d"],
                  prompt: 'Vì sao gọi ngay `re.search(r"\\d+", text).group()` rất dễ gây lỗi `AttributeError` trên dữ liệu thật?',
                  options: [
                        "Vì `re.search` trả về `list` nên không có phương thức `.group()`",
                        "Vì nếu chuỗi không có chữ số nào, `re.search` trả về `None` và `None.group()` báo lỗi",
                        'Vì `re.search` đòi hỏi chuỗi mẫu phải viết bằng f-string thay vì raw string `r"..."`',
                        "Vì `.group()` chỉ hoạt động sau khi đã chạy `re.sub` trước đó",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Khi không tìm thấy kết quả khớp, `re.search(...)` trả về `None`, nên luôn phải kiểm tra `if m is not None:` trước khi đọc `m.group()`.",
            },
            {
                  id: "q-1-3-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-3a"],
                  assesses: ["u-1-3-3a"],
                  prompt: "Cho hàm có Type Hint `def add_one(x: int) -> int: return x + 1`. Điều gì xảy ra lúc chạy khi gọi `add_one(2.5)` trong Python?",
                  options: [
                        "Python chặn lại và ném `TypeError` vì `2.5` là `float`, không phải `int`",
                        "Python tự động ép `2.5` thành `2` theo Type Hint rồi trả về `3`",
                        "Python vẫn chạy bình thường và in ra `3.5` ở thời điểm runtime",
                        "Python báo `SyntaxError` ngay lúc nạp file do thiếu `Optional[float]`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Type Hints chỉ là siêu dữ liệu cho người đọc và công cụ kiểm tra tĩnh; ở runtime Python vẫn thực thi `2.5 + 1` thành `3.5`.",
            },
            {
                  id: "q-1-3-1i-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-1i"],
                  assesses: ["u-1-3-1i"],
                  prompt: "Đoạn code minh họa hai tác dụng nào của `text=True` và `check=True`?",
                  codeSnippet:
                        'import subprocess, sys\nok = subprocess.run([sys.executable, "-c", "print(\\\"ready\\\")"], capture_output=True, text=True, check=True)\ntry:\n    subprocess.run([sys.executable, "-c", "raise SystemExit(2)"], capture_output=True, text=True, check=True)\nexcept subprocess.CalledProcessError as err:\n    print(type(ok.stdout).__name__, ok.stdout.strip(), err.returncode)',
                  options: [
                        "`text=True` cho stdout dạng `str`; `check=True` ném `CalledProcessError` khi tiến trình con trả mã lỗi",
                        "`text=True` bỏ qua stdout; `check=True` đổi mã lỗi thành mã thành công",
                        "`text=True` chạy lệnh trong shell; `check=True` bắt buộc lệnh phải có giao diện đồ họa",
                        "Cả hai chỉ quyết định thứ tự các tiến trình con được chạy",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lệnh thành công trả `stdout` dạng chuỗi nhờ `text=True`. Lệnh thứ hai kết thúc với mã `2`; `check=True` biến mã khác `0` thành `CalledProcessError`, được khối `except` bắt lại.",
            },
            {
                  id: "q-1-3-6b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-6", "u-1-3-6b"],
                  assesses: ["u-1-3-6b"],
                  prompt: "Trong `pytest` (hoặc `unittest`), khi muốn kiểm tra một hàm bắt buộc phải ném `ValueError` với đầu vào âm, cách viết nào đúng?",
                  options: [
                        "Dùng `with pytest.raises(ValueError):` hoặc `with self.assertRaises(ValueError):`",
                        "Gọi thẳng `func(-1)` ở đầu hàm test rồi mới viết câu lệnh `assert True` bên dưới để đánh dấu",
                        "Dùng `try: func(-1) except Exception: pass` và bỏ qua toàn bộ phần kiểm tra ngoại lệ",
                        "Đặt decorator `@pytest.fixture` ngay phía trên lời gọi `func(-1)` trong thân hàm kiểm thử",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Đặt lời gọi trong khối `with pytest.raises(ValueError):` hoặc `self.assertRaises(ValueError)` giúp trình test xác nhận đúng ngoại lệ dự kiến đã xảy ra.",
            },
            {
                  id: "q-1-4-3e-read",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: [
                        "u-1-1-1b",
                        "u-1-2-1",
                        "u-1-3-1h",
                        "u-1-4-3e",
                  ],
                  assesses: ["u-1-3-1h", "u-1-4-3e"],
                  prompt: "Đọc đoạn chương trình Python Intermediate tổng hợp (không gắn notebook) bên dưới. Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'from collections import deque, namedtuple\n\nJob = namedtuple("Job", ["name", "ms"])\n\nclass BatchStream:\n    def __init__(self, jobs):\n        self._q = deque(jobs, maxlen=2)\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if not self._q:\n            raise StopIteration\n        return self._q.popleft()\n\njobs = [Job("a", 10), Job("b", 25), Job("c", 40)]\nstream = BatchStream(jobs)\ntotals = {j.name: j.ms for j in stream}\nprint(totals)',
                  options: [
                        "`{'a': 10, 'b': 25, 'c': 40}`",
                        "`{'b': 25, 'c': 40}`",
                        "`{'a': 10, 'b': 25}`",
                        "Báo lỗi `StopIteration` chưa được xử lý",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`deque(jobs, maxlen=2)` chỉ giữ lại **2 phần tử cuối** (`Job('b', 25)` và `Job('c', 40)`); vòng `for j in stream:` tự gọi `__iter__` và `__next__` lấy từng phần tử qua `.popleft()` cho tới khi `StopIteration` dừng lặp gọn gàng.",
            },
            {
                  id: "q-1-4-2b-mro",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-2c", "u-1-4-3f"],
                  assesses: ["u-1-4-2c", "u-1-4-3f"],
                  prompt: "Cho lớp `C(A, B)` kế thừa `A` trước `B` và lớp `Point` cài `__eq__`. Kết quả của `C.__mro__[1].__name__` và `Point(1, 2) == Point(1, 2)` là gì?",
                  codeSnippet:
                        "class Base:\n    pass\nclass A(Base): pass\nclass B(Base): pass\nclass C(A, B): pass\nclass Point:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __eq__(self, other): return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)\nprint(C.__mro__[1].__name__, Point(1, 2) == Point(1, 2))",
                  options: [
                        "`B False` (Python luôn ưu tiên lớp đứng cuối danh sách kế thừa)",
                        "`A True`",
                        "`Base False` (so sánh `==` luôn kiểm tra địa chỉ ô nhớ mặc định)",
                        "`C True` vì `C.__mro__[1]` luôn trỏ ngược lại chính lớp con",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Thứ tự `__mro__` của `C` là `(C, A, B, Base, object)` nên index `1` là `A`; `__eq__` so sánh cặp `(x, y)` theo giá trị nên trả `True`.",
            },
            {
                  id: "q-1-3-3b-types",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-3a", "u-1-3-3b"],
                  assesses: ["u-1-3-3b"],
                  prompt: "Khi viết Type Hint cho hàm nhận callback `fn`, cấu hình `dict` cố định khóa và biến chỉ nhận `'train'` hoặc `'val'`, nhóm công cụ `typing` nào khớp đúng?",
                  options: [
                        "`Callable[[int], str]`, `TypedDict` và `Literal['train', 'val']`",
                        "`functools.partial`, `collections.Counter` và `typing.Union[int, float]`",
                        "`dataclasses.field`, `collections.deque` và `enum.auto()` trong runtime",
                        "`typing.Generator`, `collections.ChainMap` và `functools.lru_cache` tĩnh",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`Callable[[Arg], Ret]` mô tả chữ ký hàm/callback; `TypedDict` cố định tên khóa và kiểu giá trị của `dict`; `Literal[...]` giới hạn tập hằng hợp lệ.",
            },
            {
                  id: "q-1-2-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-4"],
                  assesses: ["u-1-2-4"],
                  prompt: "Khi gắn decorator `@mark` và gọi `add_one(5)`, kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'def mark(fn):\n    def wrapper(x):\n        print("before")\n        return fn(x)\n    return wrapper\n@mark\ndef add_one(x):\n    return x + 1\nprint(add_one(5))',
                  options: ["6\nbefore", "before\n6", "before\n5", "TypeError"],
                  correctIndex: 1,
                  explanation:
                        "`@mark` thay `add_one` bằng `wrapper`, nên khi gọi `add_one(5)` thân `wrapper` in `before` trước rồi gọi `fn(5)` trả về `6`.",
            },
            {
                  id: "q-1-4-1b-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-4-1b"],
                  assesses: ["u-1-4-1b"],
                  prompt: "Khi truy cập `b = Bag([1, 2])`, lệnh `b.items()` phát sinh lỗi gì và vì sao?",
                  codeSnippet:
                        "class Bag:\n    def __init__(self, items): self.items = items\n    def size(self): return len(self.items)\nb = Bag([1, 2])\nb.items()",
                  options: [
                        "`AttributeError` vì `items` là biến cục bộ trong `__init__`",
                        "`SyntaxError` vì không được phép viết chấm trước ngoặc tròn",
                        "`TypeError` vì `b.items` là `list` dữ liệu, không phải phương thức",
                        "`NameError` vì thiếu từ khóa `self` trong lời gọi `b.items()`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`b.items` là thuộc tính dữ liệu chứa `list` nên đọc trực tiếp `b.items` không ngoặc `()`; thêm `()` sẽ cố gọi một `list` và báo `TypeError`.",
            },
            {
                  id: "q-1-4-2a-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-2", "u-1-4-2a"],
                  assesses: ["u-1-4-2a"],
                  prompt: "Kết quả in ra khi lớp con ghi đè `run()` và gọi `super().run()` là gì?",
                  codeSnippet:
                        'class Base:\n    def run(self): return "step"\nclass Plus(Base):\n    def run(self): return super().run() + "+done"\nprint(Plus().run())',
                  options: [
                        '"step"',
                        '"+done"',
                        '"step+done"',
                        "RecursionError",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`Plus.run()` gọi `super().run()` để thực thi `Base.run()` nhận `'step'`, rồi nối thêm `'+done'` thành `'step+done'`.",
            },
            {
                  id: "q-1-3-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-1"],
                  assesses: ["u-1-3-1"],
                  prompt: "Sau lệnh `from math import sqrt` và `import math as m`, cách gọi nào sau đây đúng?",
                  options: [
                        "Gọi `m.sqrt(9)` và gọi thẳng `sqrt(9)` đều hợp lệ",
                        "Chỉ gọi được `math.sqrt(9)` vì bí danh `m` không áp dụng cho hàm",
                        "Chỉ gọi được `sqrt(9)` vì `from math import` đã hủy bí danh `m`",
                        "Gọi `sqrt(9)` sẽ báo `NameError` nếu chưa viết `math.sqrt(9)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`import math as m` nạp cả module dưới bí danh `m` (`m.sqrt`), còn `from math import sqrt` đưa thẳng tên `sqrt` vào file hiện tại.",
            },
            {
                  id: "q-1-3-6-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-6"],
                  assesses: ["u-1-3-6"],
                  prompt: "So sánh cách kiểm tra điều kiện giữa `pytest` và `unittest` trong Python:",
                  options: [
                        "`pytest` dùng hàm `def test_*():` với `assert`, còn `unittest` kế thừa `TestCase`",
                        "`pytest` bắt buộc kế thừa `TestCase`, còn `unittest` chỉ dùng câu lệnh `assert`",
                        "Cả `pytest` lẫn `unittest` đều không cho phép đặt tên hàm bắt đầu bằng `test_`",
                        "`unittest` phải cài đặt thêm gói ngoài bằng `pip install unittest` mới chạy được",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`pytest` chạy trực tiếp các hàm `test_*` dùng `assert`, còn `unittest` có sẵn trong thư viện chuẩn dùng lớp kế thừa `unittest.TestCase` và `self.assertEqual(...)`.",
            },
            {
                  id: "q-1-2-1b-lazy",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-2-1b"],
                  assesses: ["u-1-2-1b"],
                  prompt: "Hàm generator chỉ bắt đầu chạy phần thân ở thời điểm nào, và lần gọi `next` đầu tiên in ra gì?",
                  codeSnippet: `def values():
    print("started")
    yield 3
    print("resumed")
    yield 5
g = values()
print("made")
print(next(g))`,
                  options: [
                        "started\nmade\n3",
                        "made\nstarted\n3",
                        "made\n3\nresumed",
                        "TypeError vì `values()` chưa trả về list",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Gọi `values()` chỉ tạo generator nên trước hết in `made`. `next(g)` mới chạy thân hàm tới `yield 3`, in `started` rồi tạm dừng; `resumed` chưa chạy.",
            },
            {
                  id: "q-1-2-4-keyword",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-1-3", "u-1-2-4"],
                  assesses: ["u-1-2-4"],
                  prompt: "Một decorator định dùng được cho hàm nhận keyword argument nhưng wrapper bên dưới có lỗi gì?",
                  codeSnippet: `def dec(fn):
    def wrapper(value):
        return fn(value)
    return wrapper
@dec
def label(text):
    return text.upper()
print(label(text="ready"))`,
                  options: [
                        "Wrapper chỉ nhận đối số vị trí nên lời gọi `label(text=...)` gây `TypeError` trước khi vào hàm gốc",
                        "`@dec` đổi `text` thành biến toàn cục nên `upper()` gây `NameError`",
                        "Hàm gốc không thể khai báo keyword-only parameter khi được trang trí",
                        "Wrapper phải dùng `yield` vì decorator không thể trả về chuỗi",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lời gọi qua tên `label` thực chất đi vào `wrapper`, có chữ ký chỉ nhận `value`. Để chuyển tiếp cả đối số vị trí và theo tên, wrapper cần nhận `*args, **kwargs` và gọi `fn(*args, **kwargs)`.",
            },
            {
                  id: "q-1-4-2a-override",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-2", "u-1-4-2a"],
                  assesses: ["u-1-4-2a"],
                  prompt: "Lớp con ghi đè `status` nhưng không gọi phương thức lớp cha. Kết quả của lời gọi trên đối tượng `Child` là gì?",
                  codeSnippet: `class Reader:
    def status(self):
        return "base"
class Child(Reader):
    def status(self):
        return "cached"
print(Child().status())`,
                  options: ["base", "cached", "None", "AttributeError"],
                  correctIndex: 1,
                  explanation:
                        "`Child` định nghĩa lại phương thức cùng tên nên Python gọi phiên bản trên lớp con trước. Vì phương thức này không gọi `super().status()`, kết quả chỉ là `cached`.",
            },
            {
                  id: "q-1-4-4b-mangle",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-2", "u-1-4-4b"],
                  assesses: ["u-1-4-4b"],
                  prompt: "Hai phương thức cùng dùng `self.__label`. Những tên thuộc tính nào được tạo sau khi `Child` gọi `set_label`?",
                  codeSnippet: `class Parent:
    def __init__(self):
        self.__label = "parent"
class Child(Parent):
    def set_label(self):
        self.__label = "child"
obj = Child()
obj.set_label()
print(obj._Parent__label, obj._Child__label)`,
                  options: [
                        "parent child",
                        "child child",
                        "parent parent",
                        "AttributeError vì `__label` bị khóa khỏi lớp con",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Python đổi `__label` theo tên lớp khai báo nó: trong `Parent` thành `_Parent__label`, còn trong `Child` thành `_Child__label`. Hai trường tồn tại riêng, không ghi đè nhau.",
            },
            {
                  id: "q-1-4-3b-nested",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-3b"],
                  assesses: ["u-1-4-3b"],
                  prompt: "Khi in một dictionary chứa đối tượng `Run`, phương thức hiển thị nào được dùng cho giá trị của nó?",
                  codeSnippet: `class Run:
    def __str__(self):
        return "human-readable"
    def __repr__(self):
        return "Run(id=4)"
print({"latest": Run()})`,
                  options: [
                        "{'latest': human-readable} vì dictionary gọi `__str__`",
                        "{'latest': Run(id=4)} vì đối tượng lồng trong dictionary dùng `__repr__`",
                        "{'latest': <Run object>} vì dictionary bỏ qua cả hai phương thức",
                        "TypeError vì dictionary không thể chứa đối tượng tự tạo",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Khi hiển thị đối tượng nằm bên trong cấu trúc như `dict`, Python dùng `__repr__` của đối tượng để tạo phần biểu diễn kỹ thuật.",
            },
            {
                  id: "q-1-4-3c-call",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-4-1", "u-1-4-3c"],
                  assesses: ["u-1-4-3c"],
                  prompt: "Một `UnitFormatter` lưu đơn vị trong đối tượng. Lời gọi `fmt(125)` sẽ chạy phần nào và trả kết quả gì?",
                  codeSnippet: `class UnitFormatter:
    def __init__(self, unit):
        self.unit = unit
    def __call__(self, value):
        return f"{value} {self.unit}"
fmt = UnitFormatter("ms")
print(fmt(125))`,
                  options: [
                        "Chạy `__init__` lần nữa và in `ms`",
                        "Chạy `__call__` trên đối tượng `fmt` và in `125 ms`",
                        "Báo `TypeError` vì chỉ tên lớp mới gọi được bằng ngoặc tròn",
                        "Chạy `__repr__` và in `UnitFormatter(ms)`",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`UnitFormatter("ms")` đã tạo đối tượng và chạy `__init__`. Sau đó `fmt(125)` gọi `fmt.__call__(125)`, dùng đơn vị đã lưu để trả chuỗi `125 ms`.',
            },
            {
                  id: "q-1-3-1-alias",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1"],
                  assesses: ["u-1-3-1"],
                  prompt: "Sau khi import module `statistics` bằng bí danh `stats`, dòng nào đúng để tính trung bình?",
                  codeSnippet: `import statistics as stats
print(stats.mean([2, 4, 9]))`,
                  options: [
                        "5",
                        "5.0",
                        "15",
                        "NameError vì hàm `mean` chưa được import riêng",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`import statistics as stats` đặt tên module hiện tại là `stats`; gọi `stats.mean(...)` truy cập hàm trong module và phép trung bình của các số này là `5`.",
            },
            {
                  id: "q-1-3-1b-missing",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1b"],
                  assesses: ["u-1-3-1b"],
                  prompt: "Đọc một nhãn chưa có trong `Counter` có thêm khóa đó vào bảng đếm không? Hãy chọn kết quả đúng.",
                  codeSnippet: `from collections import Counter
counts = Counter(["owl", "cat", "owl"])
missing = counts["fox"]
print(missing, "fox" in counts)`,
                  options: ["0 False", "0 True", "KeyError", "None False"],
                  correctIndex: 0,
                  explanation:
                        '`Counter` trả `0` khi đọc khóa chưa có nhưng không tự thêm khóa đó, nên `"fox" in counts` vẫn là `False`.',
            },
            {
                  id: "q-1-3-1n-read",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-1n"],
                  assesses: ["u-1-3-1n"],
                  prompt: "Một đoạn kiểm tra sự tồn tại vô tình truy cập `groups[key]`. Trạng thái của `defaultdict` sau đó là gì?",
                  codeSnippet: `from collections import defaultdict
groups = defaultdict(list)
_ = groups["unassigned"]
print(dict(groups))`,
                  options: [
                        "{} vì đọc khóa thiếu không đổi dictionary",
                        "{'unassigned': []} vì truy cập khóa thiếu gọi hàm tạo `list`",
                        "{'unassigned': None} vì mặc định của `defaultdict` là `None`",
                        "KeyError vì `list` chưa được khởi tạo",
                  ],
                  correctIndex: 1,
                  explanation:
                        'Khi truy cập `groups["unassigned"]`, `defaultdict(list)` gọi `list()` để tạo `[]` và gắn giá trị đó vào khóa mới, dù kết quả không được dùng.',
            },
            {
                  id: "q-1-3-1c-seed",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1c"],
                  assesses: ["u-1-3-1c"],
                  prompt: "Muốn hai lượt chạy cùng một phép lấy số giả ngẫu nhiên cho ra cùng kết quả, cần đặt seed thế nào?",
                  codeSnippet: `import random
random.seed(17)
first = random.randint(1, 10)
random.seed(17)
second = random.randint(1, 10)
print(first == second)`,
                  options: [
                        "True",
                        "False",
                        "TypeError vì seed chỉ dùng với shuffle",
                        "Không xác định vì randint không dùng seed",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Đặt lại cùng `random.seed(17)` trước mỗi lượt khởi động bộ sinh từ cùng trạng thái, nên cùng lời gọi `randint` tạo cùng số giả ngẫu nhiên.",
            },
            {
                  id: "q-1-3-1e-clock",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-1e"],
                  assesses: ["u-1-3-1e"],
                  prompt: "Cần đo thời lượng một đoạn xử lý bằng hiệu giữa hai mốc, trong khi đồng hồ hệ thống có thể được chỉnh. Lựa chọn nào phù hợp nhất?",
                  options: [
                        "Dùng `time.time()` vì nó là bộ đếm đơn điệu",
                        "Dùng `time.perf_counter()` ở cả đầu và cuối rồi lấy hiệu",
                        "Dùng `time.sleep()` để nhận thời lượng thực thi",
                        "Lấy một giá trị `time.time()` duy nhất sau khi chạy",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`perf_counter()` là bộ đếm đơn điệu dùng để đo khoảng thời gian. `time.time()` là mốc đồng hồ hệ thống nên có thể bị điều chỉnh.",
            },
            {
                  id: "q-1-3-1f-warn",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-1f"],
                  assesses: ["u-1-3-1f"],
                  prompt: "Một thư viện gọi `warnings.warn(...)`. Nếu không có bộ lọc biến cảnh báo thành lỗi, chương trình sẽ làm gì tiếp?",
                  options: [
                        "Phát cảnh báo nhưng vẫn tiếp tục chạy lệnh sau đó",
                        "Ném ngoại lệ ngay như `raise Warning(...)` và dừng luồng xử lý",
                        "Âm thầm bỏ qua cảnh báo nếu chưa bật bộ lọc `ignore`",
                        "Chuyển thông báo thành bản ghi `logging.info`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`warnings.warn(...)` phát thông báo cảnh báo, khác với `raise` ngoại lệ làm luồng xử lý bị ngắt. Trong điều kiện mặc định của câu hỏi, chương trình tiếp tục.",
            },
            {
                  id: "q-1-3-1d-first",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1d"],
                  assesses: ["u-1-3-1d"],
                  prompt: "`re.search` tìm mẫu ở giữa chuỗi, không chỉ ở đầu. Đoạn code dưới đây in ra gì?",
                  codeSnippet: `import re
match = re.search(r"error", "status: error 42")
print(match.group())`,
                  options: ["status", "error", "42", "None"],
                  correctIndex: 1,
                  explanation:
                        "`re.search` dò mẫu trong toàn chuỗi và trả Match đầu tiên. `group()` lấy chính đoạn khớp là `error`.",
            },
            {
                  id: "q-1-3-1d2-sub",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1d2"],
                  assesses: ["u-1-3-1d2"],
                  prompt: "Chuẩn hóa một hay nhiều khoảng trắng liên tiếp thành dấu gạch ngang bằng `re.sub`. Chuỗi kết quả là gì?",
                  codeSnippet: `import re
text = "run   12\\tfiles"
print(re.sub(r"\\s+", "-", text))`,
                  options: [
                        "run-12-files",
                        "run---12\\tfiles",
                        "run 12 files",
                        "['run', '12', 'files']",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mẫu `\\s+` khớp mỗi dãy gồm một hoặc nhiều ký tự khoảng trắng; `re.sub` thay từng dãy đó bằng một dấu `-` và trả chuỗi mới.",
            },
            {
                  id: "q-1-3-2b-first",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-2b"],
                  assesses: ["u-1-3-2b"],
                  prompt: "`itertools.product` phát các cặp theo thứ tự nào trong ba lần lấy đầu?",
                  codeSnippet: `import itertools
pairs = itertools.product(["cpu", "gpu"], [16, 32])
print(next(pairs), next(pairs), next(pairs))`,
                  options: [
                        "('cpu', 16) ('gpu', 16) ('cpu', 32)",
                        "('cpu', 16) ('cpu', 32) ('gpu', 16)",
                        "('gpu', 32) ('gpu', 16) ('cpu', 32)",
                        "TypeError vì `product` cần list đã ghép sẵn",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`product` giữ mỗi giá trị của iterable thứ nhất trong khi lần lượt đi qua iterable thứ hai, rồi mới chuyển sang giá trị tiếp theo của iterable thứ nhất.",
            },
            {
                  id: "q-1-3-6-assert",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-6"],
                  assesses: ["u-1-3-6"],
                  prompt: "Trong một hàm test dùng `assert actual == expected`, điều gì xảy ra khi hai giá trị không bằng nhau?",
                  options: [
                        "Test báo thất bại vì assertion phát sinh `AssertionError`",
                        "Test trả về `False` nhưng vẫn được xem là thành công",
                        "Python tự đổi `expected` thành giá trị thực tế",
                        "Hàm test bị bỏ qua vì không dùng `unittest.TestCase`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Một `assert` sai phát sinh `AssertionError`; pytest nhận lỗi đó và đánh dấu test thất bại, nhờ vậy lỗi không bị hiểu nhầm thành kết quả hợp lệ.",
            },
            {
                  id: "q-1-3-7b-total",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-7b"],
                  assesses: ["u-1-3-7b"],
                  prompt: "Khi bọc một generator chưa biết trước độ dài bằng `tqdm`, truyền `total=n` giúp ích gì?",
                  options: [
                        "Cung cấp tổng số phần tử để thanh tiến độ tính phần trăm và thời gian ước tính",
                        "Buộc generator tạo sẵn list có `n` phần tử trong bộ nhớ",
                        "Giới hạn số phần tử được đưa vào vòng lặp còn `n`",
                        "Chạy generator song song trên `n` luồng",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Generator có thể không khai báo độ dài. `total=n` cung cấp số lượng dự kiến cho thanh tiến độ; nó không đổi dữ liệu mà generator phát ra.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-1-1-1",
                  notebookId: "income_prediction",
                  cellIndex: 8,
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-1-1b"],
                  assesses: ["u-1-1-1b"],
                  prompt: "Khởi tạo sẵn từ điển rỗng lồng nhau cho mọi cột trong `CODE_COLUMNS` bằng dict comprehension:",
                  codeTemplate:
                        "dict_values = {col: ___BLANK___ ___BLANK___ col in CODE_COLUMNS}",
                  answer: "{}",
                  blanks: [
                        {
                              id: "b1",
                              answer: "{}",
                              hint: "Giá trị dict rỗng cho mỗi cột",
                        },
                        {
                              id: "b2",
                              answer: "for",
                              hint: "Từ khóa bắt đầu mệnh đề lặp trong comprehension",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["{}", "for", "[]", "in", "set()"],
                  hint: "Mỗi tên cột được ánh xạ tới một cấu trúc tra cứu rỗng mới.",
                  explanation:
                        "`{col: {} for col in CODE_COLUMNS}` tạo một `dict` con độc lập cho từng tên cột.",
            },
            {
                  id: "fb-1-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 40,
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-1-2"],
                  assesses: ["u-1-1-2"],
                  prompt: "Sắp xếp danh sách cặp `(tên_lớp, điểm_f1)` tăng dần theo điểm F1 ở vị trí chỉ số `1`:",
                  codeTemplate:
                        "ordered = sorted(rows, key=___BLANK___ item: item[1])",
                  answer: "lambda",
                  choices: ["lambda", "def", "return", "for"],
                  hint: "Từ khóa khai báo hàm vô danh một dòng làm tiêu chí sắp xếp.",
                  explanation:
                        "`key=lambda item: item[1]` trích thành phần điểm số của từng tuple làm khóa so sánh.",
            },
            {
                  id: "fb-1-1-3",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-1-3b"],
                  assesses: ["u-1-1-3b"],
                  prompt: "Bung cặp biên trong tuple `RATE_RANGE` thành 2 đối số rời và bung từ điển `cm_args` thành keyword args:",
                  codeTemplate:
                        "val = random.uniform(___BLANK___RATE_RANGE)\nplot_cm(y_true, y_pred, ___BLANK___cm_args)",
                  answer: "*",
                  blanks: [
                        {
                              id: "b1",
                              answer: "*",
                              hint: "Toán tử bung tuple thành positional args",
                        },
                        {
                              id: "b2",
                              answer: "**",
                              hint: "Toán tử bung dict thành keyword args",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["*", "**", "&", "@"],
                  hint: "Dùng dấu sao đơn cho dãy vị trí và dấu sao kép cho cặp khóa-giá trị.",
                  explanation:
                        "`*tuple` giải nén các phần tử theo vị trí còn `**dict` giải nén thành các đối số có tên `key=value`.",
            },
            {
                  id: "fb-1-2-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-1"],
                  assesses: ["u-1-2-1"],
                  prompt: "Tạo iterator từ danh sách `ids` và lấy phần tử đầu tiên (trả về `-1` nếu cạn):",
                  codeTemplate:
                        "it = ___BLANK___(ids)\nfirst = ___BLANK___(it, -1)",
                  answer: "iter",
                  blanks: [
                        {
                              id: "b1",
                              answer: "iter",
                              hint: "Hàm dựng sẵn yêu cầu một iterator từ iterable",
                        },
                        {
                              id: "b2",
                              answer: "next",
                              hint: "Hàm dựng sẵn lấy phần tử kế tiếp của iterator",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["iter", "next", "list", "range", "step"],
                  hint: "Hàm tạo iterator đặt ở dòng 1 và hàm lấy bước tiếp theo (kèm giá trị mặc định) đặt ở dòng 2.",
                  explanation:
                        "`iter(ids)` trả về đối tượng iterator giữ vị trí hiện tại; `next(it, -1)` lấy phần tử tiếp theo hoặc trả `-1` thay vì ném `StopIteration` khi đã duyệt hết.",
            },
            {
                  id: "fb-1-2-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-2"],
                  assesses: ["u-1-2-2"],
                  prompt: "Lọc các số lớn hơn `10` từ danh sách `scores` theo kiểu iterator lười rồi chuyển thành `list`:",
                  codeTemplate:
                        "passed = list(___BLANK___(lambda x: x > 10, scores))",
                  answer: "filter",
                  choices: ["filter", "map", "sorted", "zip"],
                  hint: "Hàm dựng sẵn nhận hàm điều kiện đúng/sai và dãy đầu vào.",
                  explanation:
                        "`filter(pred, iterable)` giữ lại những phần tử mà hàm điều kiện trả về đúng.",
            },
            {
                  id: "fb-1-2-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-2-3b"],
                  assesses: ["u-1-2-3b"],
                  prompt: "Cho phép hàm con `tick` cập nhật lại biến `step` nằm trong hàm bao quanh `make_tracker`:",
                  codeTemplate:
                        "def make_tracker():\n    step = 0\n    def tick():\n        ___BLANK___ step\n        step += 1\n        return step\n    return tick",
                  answer: "nonlocal",
                  choices: ["nonlocal", "global", "local", "outer"],
                  hint: "Từ khóa chỉ định sửa biến nằm ở phạm vi hàm cha gần nhất (Enclosing).",
                  explanation:
                        "`nonlocal` cho phép gán lại biến thuộc phạm vi hàm cha gần nhất mà không biến nó thành biến toàn cục.",
            },
            {
                  id: "fb-1-2-4",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-4b"],
                  assesses: ["u-1-2-4b"],
                  prompt: "Gắn bộ bọc giữ lại metadata `__name__` và docstring của hàm gốc `fn` trong decorator:",
                  codeTemplate:
                        "def my_dec(fn):\n    @functools.___BLANK___(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper",
                  answer: "wraps",
                  choices: ["wraps", "partial", "lru_cache", "contextmanager"],
                  hint: "Decorator chuẩn trong module `functools` sao chép tên và tài liệu hàm gốc.",
                  explanation:
                        "`@functools.wraps(fn)` giữ nguyên metadata của `fn` cho `wrapper`.",
            },
            {
                  id: "fb-1-2-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-5"],
                  assesses: ["u-1-2-5"],
                  prompt: "Khóa sẵn tham số `base=2` cho hàm `int` để tạo hàm chuyển đổi nhị phân dùng lại nhiều lần:",
                  codeTemplate:
                        "from functools import ___BLANK___\nfrom_bin = ___BLANK___(int, base=2)",
                  answer: "partial",
                  blanks: [
                        {
                              id: "b1",
                              answer: "partial",
                              hint: "Tên hàm nhập từ functools",
                        },
                        {
                              id: "b2",
                              answer: "partial",
                              hint: "Hàm gói sẵn một phần đối số cho hàm gốc",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["partial", "lru_cache", "wraps", "reduce"],
                  hint: "Công cụ trong `functools` dùng để đóng băng trước một số tham số của hàm.",
                  explanation:
                        "`functools.partial(fn, ...)` trả về hàm mới đã gắn sẵn các đối số cố định.",
            },
            {
                  id: "fb-1-2-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-6"],
                  assesses: ["u-1-2-6"],
                  prompt: "Hoàn thiện hàm tạo trình quản lý ngữ cảnh `with` bằng decorator của `contextlib`:",
                  codeTemplate:
                        "from contextlib import ___BLANK___\n@___BLANK___\ndef scoped_job():\n    setup()\n    try:\n        yield\n    finally:\n        teardown()",
                  answer: "contextmanager",
                  blanks: [
                        {
                              id: "b1",
                              answer: "contextmanager",
                              hint: "Tên decorator nhập từ contextlib",
                        },
                        {
                              id: "b2",
                              answer: "contextmanager",
                              hint: "Gắn trực tiếp lên hàm generator 1 lần yield",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "contextmanager",
                        "dataclass",
                        "wraps",
                        "staticmethod",
                  ],
                  hint: "Decorator biến hàm generator có 1 `yield` thành context manager.",
                  explanation:
                        "`@contextmanager` cho phép viết khối `with` gọn gàng bằng `try: yield finally:` thay vì định nghĩa class.",
            },
            {
                  id: "fb-1-3-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1a"],
                  assesses: ["u-1-3-1a"],
                  prompt: "Chỉ thực thi hàm `main()` khi chạy trực tiếp file Python chứ không chạy khi bị `import`:",
                  codeTemplate: 'if ___BLANK___ == "___BLANK___":\n    main()',
                  answer: "__name__",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__name__",
                              hint: "Biến đặc biệt chứa tên module hiện hành",
                        },
                        {
                              id: "b2",
                              answer: "__main__",
                              hint: "Chuỗi đặc biệt khi file được chạy trực tiếp",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["__name__", "__main__", "__file__", "__init__"],
                  hint: "Cặp kiểm tra tên module gốc chuẩn ở cuối các script Python.",
                  explanation:
                        '`if __name__ == "__main__":` tách phần thực thi script ra khỏi phần định nghĩa hàm/class để import an toàn.',
            },
            {
                  id: "fb-1-3-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-2"],
                  assesses: ["u-1-3-2"],
                  prompt: "Nối nhiều dãy lặp liên tiếp nhau thành một luồng duy nhất mà không tạo list ghép mới:",
                  codeTemplate:
                        "import itertools\nfor item in itertools.___BLANK___(list_a, list_b):\n    process(item)",
                  answer: "chain",
                  choices: ["chain", "product", "islice", "zip"],
                  hint: "Hàm nối đuôi các iterable thành một iterator nối tiếp.",
                  explanation:
                        "`itertools.chain(a, b)` duyệt hết `a` rồi sang `b` theo kiểu lười không tốn RAM.",
            },
            {
                  id: "fb-1-3-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-3"],
                  assesses: ["u-1-3-3"],
                  prompt: "Lấy giá trị chuỗi gốc được gán cho thành viên `Split.TRAIN`:",
                  codeTemplate: "name = Split.TRAIN.___BLANK___",
                  answer: "value",
                  choices: ["value", "name", "str", "key"],
                  hint: "Thuộc tính chứa dữ liệu gán kèm của thành viên Enum.",
                  explanation:
                        "Mỗi thành viên `Enum` tách biệt `.name` (tên hằng số) và `.value` (giá trị gắn kèm).",
            },
            {
                  id: "fb-1-3-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-3a", "u-1-3-4"],
                  assesses: ["u-1-3-4"],
                  prompt: "Khai báo đúng giá trị mặc định là danh sách rỗng độc lập cho mỗi đối tượng `@dataclass`:",
                  codeTemplate:
                        "from dataclasses import dataclass, field\n@dataclass\nclass Run:\n    ids: list[int] = field(___BLANK___=list)",
                  answer: "default_factory",
                  choices: ["default_factory", "default", "factory", "init"],
                  hint: "Tham số của `field(...)` nhận hàm tạo object mới như `list` hoặc `dict`.",
                  explanation:
                        "`field(default_factory=list)` bảo đảm mỗi instance `Run()` nhận một `list` mới riêng biệt.",
            },
            {
                  id: "fb-1-3-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-5"],
                  assesses: ["u-1-3-5"],
                  prompt: "Cấu hình mức log tối thiểu để hiện được các thông báo thông tin thường thay vì chỉ hiện cảnh báo:",
                  codeTemplate:
                        "import logging\nlogging.basicConfig(level=logging.___BLANK___)",
                  answer: "INFO",
                  choices: ["INFO", "WARNING", "DEBUG", "PRINT"],
                  hint: "Mức độ cao hơn DEBUG và thấp hơn WARNING.",
                  explanation:
                        "Đặt `level=logging.INFO` cho phép hiển thị các dòng `logging.info(...)` trở lên.",
            },
            {
                  id: "fb-1-3-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-6c"],
                  assesses: ["u-1-3-6c"],
                  prompt: "So sánh giá trị số thực trong `pytest` có dung sai sai số dấu phẩy động:",
                  codeTemplate:
                        "assert mean_score == pytest.___BLANK___(0.75, abs=1e-4)",
                  answer: "approx",
                  choices: ["approx", "equal", "close", "round"],
                  hint: "Hàm trợ giúp của `pytest` dùng cho so sánh gần đúng số thực.",
                  explanation:
                        "`pytest.approx(...)` tránh test trượt oan do sai số nhỏ của phép tính dấu phẩy động.",
            },
            {
                  id: "fb-1-3-7",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-7"],
                  assesses: ["u-1-3-7"],
                  prompt: "Khai báo cờ dòng lệnh dạng công tắc không cần truyền giá trị (`--debug` bật thành `True`):",
                  codeTemplate:
                        'parser.add_argument("--debug", ___BLANK___="store_true")',
                  answer: "action",
                  choices: ["action", "type", "default", "nargs"],
                  hint: "Tên tham số của `add_argument` quy định hành vi lưu boolean khi xuất hiện cờ.",
                  explanation:
                        '`action="store_true"` đặt cờ thành `True` khi được truyền và `False` nếu không truyền.',
            },
            {
                  id: "fb-1-4-1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-1"],
                  assesses: ["u-1-4-1"],
                  prompt: "Hoàn thiện phương thức khởi tạo cho lớp `Sample` nhận vào tên tệp `path`:",
                  codeTemplate:
                        "class Sample:\n    def ___BLANK___(___BLANK___, path):\n        self.path = path",
                  answer: "__init__",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__init__",
                              hint: "Phương thức dunder tự chạy khi tạo đối tượng mới",
                        },
                        {
                              id: "b2",
                              answer: "self",
                              hint: "Tham số đầu tiên trỏ tới đối tượng đang khởi tạo",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["__init__", "self", "cls", "__len__", "new"],
                  hint: "Tên hàm tạo chuẩn và tham số đại diện cho instance.",
                  explanation:
                        "Python tự động truyền đối tượng mới tạo vào tham số `self` của hàm `__init__`.",
            },
            {
                  id: "fb-1-4-2",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-2"],
                  assesses: ["u-1-4-2"],
                  prompt: "Gọi hàm khởi tạo của lớp cha từ bên trong hàm khởi tạo của lớp con:",
                  codeTemplate:
                        "class MyBlock(BaseBlock):\n    def __init__(self):\n        ___BLANK___().__init__()",
                  answer: "super",
                  choices: ["super", "self", "parent", "base"],
                  hint: "Hàm dựng sẵn trả về đối tượng ủy quyền tới lớp cha (hoặc lớp kế tiếp trong thứ tự MRO).",
                  explanation:
                        "`super().__init__()` bảo đảm mọi trạng thái nội bộ của lớp cha được thiết lập trước khi lớp con thêm thuộc tính.",
            },
            {
                  id: "fb-1-4-3",
                  notebookId: "urbansound8k",
                  cellIndex: 16,
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-3"],
                  assesses: ["u-1-4-3"],
                  prompt: "Khai báo hai phương thức dunder để `len(ds)` và `ds[idx]` hoạt động trên tập dữ liệu tùy biến:",
                  codeTemplate:
                        "class MySet:\n    def ___BLANK___(self): return len(self.rows)\n    def ___BLANK___(self, idx): return self.rows[idx]",
                  answer: "__len__",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__len__",
                              hint: "Hàm dunder phục vụ len(obj)",
                        },
                        {
                              id: "b2",
                              answer: "__getitem__",
                              hint: "Hàm dunder phục vụ truy xuất chỉ số obj[idx]",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "__len__",
                        "__getitem__",
                        "__init__",
                        "__str__",
                        "__call__",
                  ],
                  hint: "Cặp giao thức dãy cơ bản thường cài cho map-style `Dataset`.",
                  explanation:
                        "Cài `__len__` và `__getitem__` giúp mọi bộ tải batch biết kích thước tập và rút từng mẫu theo chỉ số.",
            },
            {
                  id: "fb-1-4-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-4"],
                  assesses: ["u-1-4-4"],
                  prompt: "Cho phép gọi `box.total` như đọc thuộc tính (không ngoặc tròn) dựa trên phương thức tính toán:",
                  codeTemplate:
                        "class Box:\n    def __init__(self, items): self._items = items\n    @___BLANK___\n    def total(self): return len(self._items)",
                  answer: "property",
                  choices: [
                        "property",
                        "classmethod",
                        "staticmethod",
                        "dataclass",
                  ],
                  hint: "Decorator biến getter method thành thuộc tính chỉ đọc.",
                  explanation:
                        "`@property` khiến Python tự gọi `total(self)` ngầm khi bạn truy cập `box.total`, cho phép đọc như thuộc tính mà vẫn chặn gán đè trực tiếp từ bên ngoài.",
            },
            {
                  id: "fb-1-5-1",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-5-1b"],
                  assesses: ["u-1-5-1b"],
                  prompt: "Chạy song song tác vụ nặng CPU trên nhiều tiến trình riêng qua `concurrent.futures` trên Windows an toàn:",
                  codeTemplate:
                        'from concurrent.futures import ___BLANK___\nif __name__ == "__main__":\n    with ___BLANK___(max_workers=4) as pool:\n        out = list(pool.map(heavy_cpu_fn, items))',
                  answer: "ProcessPoolExecutor",
                  blanks: [
                        {
                              id: "b1",
                              answer: "ProcessPoolExecutor",
                              hint: "Tên lớp thực thi đa tiến trình nhập từ concurrent.futures",
                        },
                        {
                              id: "b2",
                              answer: "ProcessPoolExecutor",
                              hint: "Khởi tạo pool tiến trình với max_workers=4",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "ProcessPoolExecutor",
                        "ThreadPoolExecutor",
                        "DataLoader",
                        "EventLoop",
                  ],
                  hint: "Executor tạo nhiều tiến trình riêng biệt để vượt qua giới hạn GIL cho tác vụ CPU.",
                  explanation:
                        '`ProcessPoolExecutor` chạy mỗi tác vụ trên một tiến trình Python độc lập kèm kiểm tra `if __name__ == "__main__":` để tránh lỗi spawn trên Windows.',
            },
            {
                  id: "fb-1-5-2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-5-2"],
                  assesses: ["u-1-5-2"],
                  prompt: "Khai báo hàm bất đồng bộ và chờ chạy đồng thời hai coroutine `t1`, `t2`:",
                  codeTemplate:
                        "___BLANK___ def main():\n    res = ___BLANK___ asyncio.gather(t1(), t2())\n    return res",
                  answer: "async",
                  blanks: [
                        {
                              id: "b1",
                              answer: "async",
                              hint: "Từ khóa đứng trước def để đánh dấu coroutine",
                        },
                        {
                              id: "b2",
                              answer: "await",
                              hint: "Từ khóa tạm dừng chờ kết quả từ asyncio.gather",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["async", "await", "yield", "return", "with"],
                  hint: "Cặp từ khóa cốt lõi của lập trình bất đồng bộ trong Python.",
                  explanation:
                        "`async def` định nghĩa coroutine còn `await` tạm nhường event loop cho tới khi `asyncio.gather(...)` hoàn thành cả hai tác vụ.",
            },
            {
                  id: "fb-1-2-1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-1b"],
                  assesses: ["u-1-2-1b"],
                  prompt: "Viết hàm generator trả ra từng phần tử đã nhân đôi theo từng lượt duyệt mà không tạo list:",
                  codeTemplate:
                        "def double_stream(xs):\n    for x in xs:\n        ___BLANK___ x * 2",
                  answer: "yield",
                  choices: ["yield", "return", "next", "iter"],
                  hint: "Từ khóa tạm dừng hàm và nhả lần lượt từng giá trị.",
                  explanation:
                        "Từ khóa `yield` biến hàm thường thành generator biết tạm dừng và nhớ trạng thái qua mỗi lượt gọi `next()`.",
            },
            {
                  id: "fb-1-3-1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1b"],
                  assesses: ["u-1-3-1b"],
                  prompt: "Đếm tần suất xuất hiện của từng nhãn trong danh sách `labels` bằng thư viện chuẩn `collections`:",
                  codeTemplate:
                        "from collections import ___BLANK___\ncounts = ___BLANK___(labels)",
                  answer: "Counter",
                  blanks: [
                        {
                              id: "b1",
                              answer: "Counter",
                              hint: "Lớp đếm tần suất trong module collections",
                        },
                        {
                              id: "b2",
                              answer: "Counter",
                              hint: "Gọi lớp vừa import lên danh sách labels",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["Counter", "defaultdict", "deque", "OrderedDict"],
                  hint: "Lớp chuyên dụng trong `collections` trả về bảng đếm `nhãn: số_lần`.",
                  explanation:
                        "`Counter(labels)` tự động đếm số lần xuất hiện của mỗi phần tử chỉ trong 1 dòng.",
            },
            {
                  id: "fb-1-4-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-5"],
                  assesses: ["u-1-4-5"],
                  prompt: "Hoàn thiện factory method `empty` gọi qua tên lớp `Box.empty()` để trả về một `Box` rỗng:",
                  codeTemplate:
                        "class Box:\n    def __init__(self, items): self._items = items\n    @___BLANK___\n    def empty(___BLANK___):\n        return ___BLANK___([])",
                  answer: "classmethod",
                  blanks: [
                        {
                              id: "b1",
                              answer: "classmethod",
                              hint: "Decorator đánh dấu phương thức gắn với lớp",
                        },
                        {
                              id: "b2",
                              answer: "cls",
                              hint: "Tham số đầu nhận chính đối tượng lớp",
                        },
                        {
                              id: "b3",
                              answer: "cls",
                              hint: "Gọi lại chính lớp được truyền vào để tạo instance mới",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "classmethod",
                        "cls",
                        "staticmethod",
                        "self",
                        "property",
                  ],
                  hint: "Decorator biến method thành phương thức nhận lớp ở tham số đầu và khởi tạo đối tượng qua tham số đó.",
                  explanation:
                        "Khi gọi `Box.empty()`, `@classmethod` truyền `Box` vào `cls` để `return cls([])` tạo ra một thể hiện `Box([])` mới.",
            },
            {
                  id: "fb-1-4-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-6"],
                  assesses: ["u-1-4-6"],
                  prompt: "Đánh dấu hàm kiểm tra `is_positive(x)` nằm trong class nhưng không nhận `self` hay `cls`:",
                  codeTemplate:
                        "class Validator:\n    @___BLANK___\n    def is_positive(x):\n        return x > 0",
                  answer: "staticmethod",
                  choices: [
                        "staticmethod",
                        "classmethod",
                        "property",
                        "dataclass",
                  ],
                  hint: "Decorator cho phương thức tĩnh không cần truy cập instance hay class.",
                  explanation:
                        "`@staticmethod` khai báo phương thức tiện ích độc lập không nhận `self` hay `cls`.",
            },
            {
                  id: "fb-1-4-4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-4b", "u-1-4-4"],
                  assesses: ["u-1-4-4b", "u-1-4-4"],
                  prompt: "Đặt thuộc tính nội bộ ở dạng private name-mangling và định nghĩa thuộc tính chỉ đọc:",
                  codeTemplate:
                        "class Model:\n    def __init__(self, w): self.__w = w\n    @___BLANK___\n    def weights(self): return self.___BLANK___",
                  answer: "property",
                  blanks: [
                        {
                              id: "b1",
                              answer: "property",
                              hint: "Decorator biến method thành thuộc tính đọc không cần ()",
                        },
                        {
                              id: "b2",
                              answer: "__w",
                              hint: "Tên thuộc tính private vừa gán trong __init__",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "property",
                        "__w",
                        "_w",
                        "classmethod",
                        "staticmethod",
                  ],
                  hint: "Decorator đọc thuộc tính và tên biến có 2 dấu gạch dưới.",
                  explanation:
                        "`@property` giúp truy xuất `model.weights` như thuộc tính và `self.__w` kích hoạt name mangling `_Model__w`.",
            },
            {
                  id: "fb-1-2-1d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-1d"],
                  assesses: ["u-1-2-1d"],
                  prompt: "Ủy quyền cho generator ngoài phát toàn bộ giá trị từ generator con `sub()`:",
                  codeTemplate:
                        "def outer():\n    ___BLANK___ ___BLANK___ sub()",
                  answer: "yield",
                  blanks: [
                        {
                              id: "b1",
                              answer: "yield",
                              hint: "Từ khóa phát giá trị của generator",
                        },
                        {
                              id: "b2",
                              answer: "from",
                              hint: "Từ khóa ủy quyền tới iterable con",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["yield", "from", "return", "in", "next"],
                  hint: "Cặp từ khóa ủy quyền luồng phát trong generator Python.",
                  explanation:
                        "`yield from sub()` phát lần lượt mọi phần tử của `sub()` ra ngoài như viết `for x in sub(): yield x`.",
            },
            {
                  id: "fb-1-4-3d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-3d"],
                  assesses: ["u-1-4-3d"],
                  prompt: "Hoàn thiện cặp magic method giao thức Context Manager để lớp `Guard` dùng được với câu lệnh `with`:",
                  codeTemplate:
                        "class Guard:\n    def ___BLANK___(self): return self\n    def ___BLANK___(self, exc_type, exc_val, exc_tb): pass",
                  answer: "__enter__",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__enter__",
                              hint: "Chạy lúc bước vào khối with",
                        },
                        {
                              id: "b2",
                              answer: "__exit__",
                              hint: "Chạy lúc thoát khỏi khối with",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "__enter__",
                        "__exit__",
                        "__init__",
                        "__call__",
                        "__iter__",
                  ],
                  hint: "Cặp dunder mở và dọn dẹp ngữ cảnh của câu lệnh `with`.",
                  explanation:
                        "`__enter__` chạy khi vào khối `with` (giá trị trả về gắn cho biến sau `as`), còn `__exit__` luôn chạy khi thoát khối.",
            },
            {
                  id: "fb-1-4-3e",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-3e"],
                  assesses: ["u-1-4-3e"],
                  prompt: "Hoàn thiện iterator để `list(CounterSeq(2))` tạo `[0, 1]` rồi dừng đúng theo giao thức Python:",
                  codeTemplate:
                        "class CounterSeq:\n    def __init__(self, n): self.n = n\n    def ___BLANK___(self): return CounterIter(self.n)\nclass CounterIter:\n    def __init__(self, n): self.n = n; self.i = 0\n    def __iter__(self): return self\n    def __next__(self):\n        if self.i >= self.n: raise ___BLANK___\n        value = self.i\n        self.i += 1\n        return value\nprint(list(CounterSeq(2)))",

                  answer: "__iter__",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__iter__",
                              hint: "Phương thức trả về đối tượng iterator cho vòng for",
                        },
                        {
                              id: "b2",
                              answer: "StopIteration",
                              hint: "Ngoại lệ báo hiệu kết thúc lặp",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "__iter__",
                        "StopIteration",
                        "__next__",
                        "__len__",
                        "ValueError",
                  ],
                  hint: "Giao thức lặp chuẩn của class Python.",
                  explanation:
                        "`__iter__` tạo iterator mới cho mỗi lượt duyệt, còn `__next__` ném `StopIteration` khi đã hết phần tử.",
            },
            {
                  id: "fb-1-3-1d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1d2"],
                  assesses: ["u-1-3-1d2"],
                  prompt: "Trích xuất danh sách mọi cụm chữ số xuất hiện trong chuỗi tên tệp `name` bằng `re`:",
                  codeTemplate:
                        'import re\nnums = re.___BLANK___(r"\\d+", name)',
                  answer: "findall",
                  choices: ["findall", "search", "sub", "split"],
                  hint: "Hàm `re` trả về `list` chứa toàn bộ các đoạn khớp mẫu.",
                  explanation:
                        '`re.findall(r"\\d+", name)` trả về toàn bộ các chuỗi số tìm thấy dưới dạng `list[str]`.',
            },
            {
                  id: "fb-1-3-3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-3a"],
                  assesses: ["u-1-3-3a"],
                  prompt: "Khai báo hàm `load_cfg` trả về `dict[str, int]` hoặc `None` theo Type Hint Python 3.10+:",
                  codeTemplate:
                        "def load_cfg(path: str) -> dict[str, int] ___BLANK___ None:",
                  answer: "|",
                  choices: ["|", "or", "&", ","],
                  hint: "Toán tử hợp (Union) nối nhiều kiểu dữ liệu hợp lệ trong Type Hint hiện đại.",
                  explanation:
                        "`dict[str, int] | None` biểu thị hàm có thể trả về một `dict` hoặc `None`.",
            },
            {
                  id: "fb-1-3-6b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-6b"],
                  assesses: ["u-1-3-6b"],
                  prompt: 'Xác nhận hàm `parse_pos("-1")` ném đúng ngoại lệ `ValueError` trong `unittest.TestCase`:',
                  codeTemplate:
                        'with self.___BLANK___(ValueError):\n    parse_pos("-1")',
                  answer: "assertRaises",
                  choices: [
                        "assertRaises",
                        "assertEqual",
                        "assertAlmostEqual",
                        "subTest",
                  ],
                  hint: "Context manager của `unittest.TestCase` kiểm tra ngoại lệ mong đợi.",
                  explanation:
                        "`with self.assertRaises(ValueError):` đảm bảo test chỉ đạt khi khối bên trong ném ra `ValueError`.",
            },
            {
                  id: "fb-1-3-1g-pkg",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1g", "u-1-3-1h", "u-1-3-1i"],
                  assesses: ["u-1-3-1g", "u-1-3-1h", "u-1-3-1i"],
                  prompt: "Hoàn thiện tên tệp đánh dấu package, hàm tạo kiểu tuple có tên trường và lệnh sao chép file sang thư mục sao lưu:",
                  codeTemplate:
                        '# package file: mypkg/___BLANK___\nfrom collections import ___BLANK___\nimport shutil\nSample = namedtuple("Sample", ["path", "sr"])\n___BLANK___("raw/a.wav", "bak/a.wav")',
                  answer: "__init__.py",
                  blanks: [
                        {
                              id: "b1",
                              answer: "__init__.py",
                              hint: "Tên tệp đánh dấu thư mục là một Python package",
                        },
                        {
                              id: "b2",
                              answer: "namedtuple",
                              hint: "Tạo lớp tuple nhẹ truy cập phần tử bằng tên trường",
                        },
                        {
                              id: "b3",
                              answer: "shutil.copy",
                              hint: "Hàm sao chép tệp từ đường dẫn nguồn sang đích",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "__init__.py",
                        "namedtuple",
                        "shutil.copy",
                        "defaultdict",
                        "__main__.py",
                  ],
                  hint: "Tên file khởi tạo gói trong thư mục package, cấu trúc tuple có tên trường trong collections, và hàm sao chép trong module shutil.",
                  explanation:
                        "`__init__.py` biến thư mục thành package; `namedtuple` giúp truy cập trường bằng `.path`/`.sr`; `shutil.copy(src, dst)` sao chép tệp giữ nguyên nội dung.",
            },
      ],
      reorders: [
            {
                  id: "ro-1-2-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-4", "u-1-2-4b"],
                  assesses: ["u-1-2-4b"],
                  prompt: "Sắp xếp 5 dòng sau để viết đúng một decorator giữ nguyên metadata của hàm gốc `fn`:",
                  correctLines: [
                        "def log_step(fn):",
                        "    @functools.wraps(fn)",
                        "    def wrapper(*args, **kwargs):",
                        "        return fn(*args, **kwargs)",
                        "    return wrapper",
                  ],
                  hint: "Hàm ngoài nhận `fn`, gắn `@functools.wraps(fn)` ngay trên `wrapper`, rồi `return wrapper` ở cùng cấp `def wrapper`.",
                  explanation:
                        "Decorator trả về hàm `wrapper` sau khi đã bọc `@functools.wraps(fn)` để bảo toàn `__name__` và docstring.",
            },
            {
                  id: "ro-1-4-2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-4-2b"],
                  assesses: ["u-1-4-2b"],
                  prompt: "Sắp xếp 4 dòng sau để định nghĩa lớp trừu tượng `Runner(ABC)` với phương thức bắt buộc `run`:",
                  correctLines: [
                        "from abc import ABC, abstractmethod",
                        "class Runner(ABC):",
                        "    @abstractmethod",
                        "    def run(self): ...",
                  ],
                  hint: "Import từ `abc` trước, khai báo lớp con của `ABC`, gắn decorator `@abstractmethod` ngay phía trên `def run`.",
                  explanation:
                        "Mọi phương thức trừu tượng cần gắn `@abstractmethod` trực tiếp phía trên phần khai báo `def` bên trong lớp kế thừa `ABC`.",
            },
            {
                  id: "ro-1-1-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-1-1b", "u-1-2-1c"],
                  assesses: ["u-1-1-1b", "u-1-2-1c"],
                  prompt: "Sắp xếp 4 dòng sau để loại điểm âm khỏi dictionary `raw`, tạo generator cộng 1 vào mỗi điểm còn lại, rồi tính tổng:",
                  correctLines: [
                        'raw = {"an": 8, "binh": -1, "chi": 10}',
                        "clean = {k: v for k, v in raw.items() if v >= 0}",
                        "bonus_stream = (v + 1 for v in clean.values())",
                        "total_bonus = sum(bonus_stream)",
                  ],
                  hint: "Khai báo `raw` trước, lọc tạo `clean` bằng `{k: v for ...}`, tạo generator expression `( ... )`, rồi mới tiêu thụ bằng `sum(...)`.",
                  explanation:
                        "Dict Comprehension tạo dictionary sạch `{'an': 8, 'chi': 10}`, sau đó Generator Expression `(v + 1 for ...)` tính lười từng phần tử khi `sum(...)` kéo qua.",
            },
            {
                  id: "ro-1-3-1h",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-1h", "u-1-3-1j"],
                  assesses: ["u-1-3-1h", "u-1-3-1j"],
                  prompt: "Sắp xếp 4 dòng sau để tạo hàng đợi hai đầu giữ tối đa 2 nhật ký gần nhất và tính hạn ngày kế tiếp bằng `timedelta`:",
                  correctLines: [
                        "from collections import deque",
                        "from datetime import date, timedelta",
                        "recent = deque([10, 20, 30], maxlen=2)",
                        "tomorrow = date(2026, 5, 1) + timedelta(days=1)",
                  ],
                  acceptedLineOrders: [
                        [
                              "from collections import deque",
                              "from datetime import date, timedelta",
                              "tomorrow = date(2026, 5, 1) + timedelta(days=1)",
                              "recent = deque([10, 20, 30], maxlen=2)",
                        ],
                        [
                              "from datetime import date, timedelta",
                              "from collections import deque",
                              "recent = deque([10, 20, 30], maxlen=2)",
                              "tomorrow = date(2026, 5, 1) + timedelta(days=1)",
                        ],
                        [
                              "from datetime import date, timedelta",
                              "from collections import deque",
                              "tomorrow = date(2026, 5, 1) + timedelta(days=1)",
                              "recent = deque([10, 20, 30], maxlen=2)",
                        ],
                  ],
                  hint: "Hai dòng import có thể đổi chỗ; mỗi import cần đứng trước dòng dùng tên tương ứng.",
                  explanation:
                        "`deque([10, 20, 30], maxlen=2)` tự đẩy `10` ra để giữ `[20, 30]`, còn `date(2026, 5, 1) + timedelta(days=1)` cộng thêm 1 ngày chuẩn lịch.",
            },
      ],
      codePractices: [
            {
                  id: "cp-1-1-comp",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-1-1", "u-1-1-1b"],
                  assesses: ["u-1-1-1b"],
                  prompt: "Viết hàm `passing_map(records, threshold=50)` nhận danh sách cặp `(name, score)` và trả về `dict` chỉ chứa các cặp có `score >= threshold` bằng Dict Comprehension.",
                  starterCode:
                        "def passing_map(records, threshold=50):\n    # Trả về dict {name: score} cho các học viên đạt ngưỡng\n    pass\n",
                  solutionCode:
                        "def passing_map(records, threshold=50):\n    return {name: score for name, score in records if score >= threshold}\n",
                  testCases: [
                        {
                              label: "Lọc ngưỡng mặc định 50",
                              callCode: 'passing_map([("An", 80), ("Binh", 45), ("Chi", 50)])',
                              expected: { An: 80, Chi: 50 },
                        },
                        {
                              label: "Ngưỡng cao hơn",
                              callCode: 'passing_map([("An", 80), ("Chi", 92)], 90)',
                              expected: { Chi: 92 },
                        },
                        {
                              label: "Không ai đạt",
                              callCode: 'passing_map([("An", 30)], 50)',
                              expected: {},
                        },
                  ],
                  hint: "Cú pháp: `{name: score for name, score in records if score >= threshold}`.",
                  explanation:
                        "Dict Comprehension vừa giải nén từng cặp `(name, score)` vừa lọc điều kiện `if score >= threshold` trong một biểu thức gọn sạch.",
            },
            {
                  id: "cp-1-1-args",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-1-1", "u-1-1-3"],
                  assesses: ["u-1-1-3"],
                  prompt: "Viết hàm `top_scaled(factor, *nums)` nhận hệ số `factor` và số lượng bất kỳ tham số vị trí `*nums`, nhân từng số với `factor` rồi trả về `list` đã sắp xếp giảm dần.",
                  starterCode:
                        "def top_scaled(factor, *nums):\n    # Nhân từng số trong nums với factor và sắp giảm dần\n    pass\n",
                  solutionCode:
                        "def top_scaled(factor, *nums):\n    return sorted([x * factor for x in nums], reverse=True)\n",
                  testCases: [
                        {
                              label: "Nhiều đối số vị trí",
                              callCode: "top_scaled(2, 3, 1, 5)",
                              expected: [10, 6, 2],
                        },
                        {
                              label: "Không truyền nums nào",
                              callCode: "top_scaled(10)",
                              expected: [],
                        },
                        {
                              label: "Hệ số âm đảo thứ tự",
                              callCode: "top_scaled(-1, 1, 4, 2)",
                              expected: [-1, -2, -4],
                        },
                  ],
                  hint: "`*nums` thu mọi đối số dư thành `tuple`; dùng list comprehension `[x * factor for x in nums]` rồi `sorted(..., reverse=True)`.",
                  explanation:
                        "`*nums` gom toàn bộ đối số sau `factor` thành tuple, sau đó `sorted(..., reverse=True)` tạo list mới theo thứ tự giảm dần.",
            },
            {
                  id: "cp-1-2b-closure",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-2-3"],
                  assesses: ["u-1-2-3"],
                  prompt: "Viết hàm `make_affine(scale, bias=0)` trả về một **hàm con (closure)** `apply(x)` tính và trả về `x * scale + bias`.",
                  starterCode:
                        "def make_affine(scale, bias=0):\n    # Định nghĩa hàm con và return nó\n    pass\n",
                  solutionCode:
                        "def make_affine(scale, bias=0):\n    def apply(x):\n        return x * scale + bias\n    return apply\n",
                  testCases: [
                        {
                              label: "Nhân đôi cộng 1",
                              callCode: "fn = make_affine(2, 1); fn(5)",
                              expected: 11,
                        },
                        {
                              label: "Chỉ truyền scale",
                              callCode: "fn = make_affine(3); fn(4)",
                              expected: 12,
                        },
                        {
                              label: "Hai closure độc lập",
                              callCode: "f1 = make_affine(2, 0); f2 = make_affine(10, -5); [f1(3), f2(3)]",
                              expected: [6, 25],
                        },
                  ],
                  hint: "Bên trong `make_affine`, định nghĩa `def apply(x): return x * scale + bias` rồi `return apply` (không có `()`).",
                  explanation:
                        "Hàm con `apply` giữ tham chiếu tới `scale` và `bias` ở phạm vi Enclosing ngay cả sau khi `make_affine` đã trả về.",
            },
            {
                  id: "cp-1-3-oop",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-4-1", "u-1-4-1b", "u-1-4-1c"],
                  assesses: ["u-1-4-1", "u-1-4-1c"],
                  prompt: "Tạo lớp `Tracker`: `__init__(self)` khởi tạo `self.values = []`; phương thức `add(self, v)` thêm `v` vào `self.values` rồi `return self` (để chuỗi gọi được); phương thức `mean(self)` trả về trung bình cộng hoặc `0.0` nếu rỗng.",
                  starterCode:
                        "class Tracker:\n    def __init__(self):\n        self.values = []\n\n    def add(self, v):\n        pass\n\n    def mean(self):\n        pass\n",
                  solutionCode:
                        "class Tracker:\n    def __init__(self):\n        self.values = []\n\n    def add(self, v):\n        self.values.append(v)\n        return self\n\n    def mean(self):\n        if not self.values:\n            return 0.0\n        return sum(self.values) / len(self.values)\n",
                  testCases: [
                        {
                              label: "Method chaining .add().add().mean()",
                              callCode: "t = Tracker(); t.add(10).add(20).add(30).mean()",
                              expected: 20.0,
                        },
                        {
                              label: "Tracker rỗng trả 0.0",
                              callCode: "t = Tracker(); t.mean()",
                              expected: 0.0,
                        },
                  ],
                  hint: "Trong `add(self, v)`, gọi `self.values.append(v)` và `return self` để nối tiếp `.add(...).add(...)`.",
                  explanation:
                        "Trả về `self` từ phương thức sửa trạng thái cho phép Method Chaining; kiểm tra rỗng trong `mean()` tránh lỗi `ZeroDivisionError`.",
            },
            {
                  id: "cp-1-3b-len",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-4-1", "u-1-4-3"],
                  assesses: ["u-1-4-3"],
                  prompt: "Viết lớp `Window` nhận `items` trong `__init__(self, items)` (lưu thành `list`) và cài giao thức dunder `__len__(self)` cùng `__getitem__(self, idx)` để gọi được `len(w)` và `w[idx]`.",
                  starterCode:
                        "class Window:\n    def __init__(self, items):\n        self.items = list(items)\n\n    # Cài __len__ và __getitem__\n",
                  solutionCode:
                        "class Window:\n    def __init__(self, items):\n        self.items = list(items)\n\n    def __len__(self):\n        return len(self.items)\n\n    def __getitem__(self, idx):\n        return self.items[idx]\n",
                  testCases: [
                        {
                              label: "Đo độ dài qua len(w)",
                              callCode: "w = Window([10, 20, 30]); len(w)",
                              expected: 3,
                        },
                        {
                              label: "Lấy phần tử cuối qua w[-1]",
                              callCode: "w = Window([10, 20, 30]); w[-1]",
                              expected: 30,
                        },
                        {
                              label: "Window rỗng",
                              callCode: "w = Window([]); len(w)",
                              expected: 0,
                        },
                  ],
                  hint: "`def __len__(self): return len(self.items)` và `def __getitem__(self, idx): return self.items[idx]`.",
                  explanation:
                        "Cài `__len__` và `__getitem__` giúp đối tượng tùy biến dùng trực tiếp cú pháp chuẩn Python `len(w)` và `w[idx]`.",
            },
            {
                  id: "cp-1-4-rank",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  prerequisites: ["u-1-1-1", "u-1-1-2"],
                  assesses: ["u-1-1-2"],
                  prompt: 'Viết hàm `rank_names(rows)` nhận danh sách các `dict` dạng `{"name": "An", "score": 80}` và trả về `list` tên được sắp xếp theo `score` giảm dần (dùng `sorted(..., key=lambda ..., reverse=True)`).',
                  starterCode:
                        "def rank_names(rows):\n    # Sắp xếp rows theo score giảm dần và lấy danh sách name\n    pass\n",
                  solutionCode:
                        'def rank_names(rows):\n    ordered = sorted(rows, key=lambda r: r["score"], reverse=True)\n    return [r["name"] for r in ordered]\n',
                  testCases: [
                        {
                              label: "Xếp hạng 3 học viên",
                              callCode: 'rank_names([{"name": "An", "score": 70}, {"name": "Binh", "score": 95}, {"name": "Chi", "score": 85}])',
                              expected: ["Binh", "Chi", "An"],
                        },
                        {
                              label: "Danh sách rỗng",
                              callCode: "rank_names([])",
                              expected: [],
                        },
                  ],
                  hint: 'Dùng `sorted(rows, key=lambda r: r["score"], reverse=True)` rồi trích `[r["name"] for r in ordered]`.',
                  explanation:
                        '`lambda r: r["score"]` chỉ định khóa sắp xếp cho từng dictionary trong danh sách mà không làm thay đổi list `rows` gốc.',
            },
      ],
};
