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
                  subtitle: "LEGB/Closure, nonlocal, late-binding, @decorator/@wraps, partial, lru_cache & @contextmanager.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.3",
                  title: "OOP Cốt lõi: class, Kế thừa, Đóng gói & Phương thức",
                  subtitle: "__init__/self, attr vs method/chaining, super(), _internal/__name, @property, @classmethod & @staticmethod.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.3b",
                  title: "OOP Nâng cao: Magic Methods (Giao thức Dunder)",
                  subtitle: "__len__/__getitem__, __str__/__repr__, __call__ và __enter__/__exit__.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.4",
                  title: "Mô-đun & Thư viện Chuẩn Cốt lõi",
                  subtitle: "import/__main__, collections, random, time/warnings, re & itertools.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.4b",
                  title: "Kỹ thuật Phần mềm: Enum, Type Hints, dataclass, Logging, Test & CLI",
                  subtitle: "Enum, Type Hints, @dataclass, logging, pytest/unittest & argparse.",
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
                  term: "List Comprehension & Phạm vi cục bộ",
                  signature:
                        "[expr for x in xs if cond] | [A if cond else B for x in xs]",
                  meaning: "**Vấn đề:** Muốn tạo `list` mới bằng cách lặp + lọc + biến đổi, viết `res = []`, `for`, `.append()` mất nhiều dòng.\n- **List comprehension** gom việc đó vào 1 biểu thức `[expr for x in xs]`.\n- **Hai vị trí `if`:** `if cond` đặt **cuối** để lọc bỏ phần tử; `A if cond else B` đặt **trước `for`** để chọn giá trị cho mọi phần tử.\n- **Scope riêng:** biến lặp `x` bên trong `[...]` không làm thay đổi biến `x` cùng tên ở bên ngoài.",
                  why: "Khởi tạo, lọc và biến đổi `list` trong 1 biểu thức gọn rõ mà không cần biến tạm trung gian hay làm đổi biến cùng tên bên ngoài.",
                  dataMechanism:
                        "1. `[x * 10 for x in nums if x > 0]` duyệt từng `x` trong `[-2, 3, 5, 3]` bên trong scope cục bộ riêng (giữ nguyên `x = 99` ở ngoài), lọc giữ `3, 5, 3` rồi nhân `10` thành `[30, 50, 30]`.\n2. `[x if x > 0 else 0 for x in nums]` giữ cả 4 phần tử và biến `-2` thành `0` → `[0, 3, 5, 3]`.",
                  exampleFromNotebook:
                        'x = 99\nnums = [-2, 3, 5, 3]\npositive = [x * 10 for x in nums if x > 0]\nclamped = [x if x > 0 else 0 for x in nums]\nprint(x, positive, clamped)',
                  exampleOutput:
                        "99 [30, 50, 30] [0, 3, 5, 3]",
                  beginnerGotcha:
                        "Đặt `if` lọc ở cuối không đi kèm `else`, còn `A if cond else B` phải đặt **trước `for`** — đặt ngược vị trí sẽ báo `SyntaxError`. Không nên lồng quá 2 vòng `for` trong một comprehension vì rất khó đọc.",
                  realWorldLink:
                        "Mở khóa `[kind for kind in kinds if not os.path.exists(...)]` (`us` C13) và `ablation_labels` (`us` C35).",
            },
            {
                  id: "u-1-1-1b",
                  unitCode: "1.1.1b",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  term: "Dict & Set Comprehension ({k: v for ...} & {expr for ...})",
                  signature:
                        "{k: v for k in ks} | {expr for x in xs if cond}",
                  meaning: "Tương tự List Comprehension nhưng dùng ngoặc nhọn `{...}` để dựng nhanh `dict` hoặc `set` trong một biểu thức:\n- **Dict Comprehension** `{k: v for x in xs}`: có dấu hai chấm `:` giữa khóa `k` và giá trị `v` để tạo `dict` mới (nếu trùng khóa `k`, giá trị sau ghi đè giá trị trước).\n- **Set Comprehension** `{expr for x in xs}`: cũng dùng `{...}` nhưng **không có dấu `:`**, tự động khử các phần tử trùng lặp thành `set`.\nCả hai đều có phạm vi cục bộ riêng cho biến lặp như List Comprehension.",
                  why: "Tạo nhanh từ điển ánh xạ hoặc tập các giá trị duy nhất chỉ trong 1 dòng biểu thức mà không cần vòng lặp thủ công.",
                  dataMechanism:
                        "1. `{c: {} for c in cols}` lặp từng cột `c` và tạo cặp `c: {}` với một dict con `{}` mới độc lập cho mỗi khóa.\n2. `{n for n in nums if n > 0}` chỉ giữ số dương và khử số `3` bị lặp thành `{3, 5}`.",
                  exampleFromNotebook:
                        'cols = ["SEX", "MAR"]\ndict_values = {c: {} for c in cols}\nnums = [-2, 3, 5, 3]\nunique_pos = {n for n in nums if n > 0}\nprint(dict_values, sorted(unique_pos))',
                  exampleOutput:
                        "{'SEX': {}, 'MAR': {}} [3, 5]",
                  beginnerGotcha:
                        "Viết `{}` một mình tạo ra `dict` rỗng, **không phải** `set` rỗng (muốn tạo `set` rỗng phải viết `set()`). Nếu quên dấu `:` khi muốn tạo `dict`, biểu thức trở thành `set`!",
                  realWorldLink:
                        "Mở khóa `dict_values = {column: {} for column in CODE_COLUMNS}` (`income` C8).",
            },
            {
                  id: "u-1-1-2",
                  unitCode: "1.1.2",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  term: "Hàm vô danh lambda & sorted(..., key=lambda ...)",
                  signature:
                        "lambda item: item[1] | sorted(rows, key=lambda r: r[1], reverse=True)",
                  meaning: '**Vấn đề:** `sorted(rows, key=fn)` cần truyền vào **một hàm** trích xuất khóa so sánh, nhưng viết riêng hàm `def` 1 dòng chỉ để dùng một lần khá rườm rà.\n- **`lambda tham_số: biểu_thức`:** tạo hàm vô danh ngắn 1 dòng không cần đặt tên.\n- Hàm `lambda` tính **duy nhất 1 biểu thức** và **tự động `return`** giá trị đó.',
                  why: "Truyền nhanh quy tắc trích xuất khóa sắp xếp vào `sorted(..., key=...)` hoặc callback ngắn mà không phải tách hàm `def` riêng lẻ.",
                  dataMechanism:
                        "Khi chạy `sorted(f1_rows, key=lambda item: item[1], reverse=True)`: Python duyệt từng phần tử `item` trong `f1_rows`, gọi hàm `lambda` truyền `item` vào để lấy số điểm `item[1]` (`0.74`, `0.91`, `0.82`) làm khóa so sánh giảm dần (`reverse=True`), rồi trả về một `list` mới gồm các cặp tuple gốc đã sắp xếp.",
                  exampleFromNotebook:
                        'f1_rows = [("siren", 0.74), ("dog_bark", 0.91), ("horn", 0.82)]\nranked = sorted(f1_rows, key=lambda item: item[1], reverse=True)\nprint(ranked)',
                  exampleOutput:
                        "[('dog_bark', 0.91), ('horn', 0.82), ('siren', 0.74)]",
                  beginnerGotcha:
                        "Thân `lambda` chỉ được phép chứa **1 biểu thức đơn**, không viết được câu lệnh gán `=`, vòng `for`, `try` hay từ khóa `return` bên trong (Python tự trả về kết quả biểu thức).",
                  realWorldLink:
                        "Mở khóa `sorted(class_rows, key=lambda item: item[1])` vẽ F1 từng lớp (`us` C40) và `.apply(lambda ...)` (`income` C21).",
            },
            {
                  id: "u-1-1-3",
                  unitCode: "1.1.3",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Đóng gói Tham số khi Định nghĩa Hàm (*args & **kwargs)",
                  signature:
                        "def f(tag, *args, **kwargs): ...",
                  meaning: '**Vấn đề:** Khi viết một hàm tiện ích (như hàm ghi log hoặc hàm bọc lại hàm khác), bạn không biết trước người gọi sẽ truyền bao nhiêu đối số vị trí (positional argument) hay đối số có tên (keyword argument).\nKhi đặt dấu `*` và `**` ngay ở dòng **`def`**:\n- **`*args`:** **gom** mọi đối số vị trí thừa từ vị trí đó trở đi thành một **`tuple`** tên `args` (nếu không truyền gì thêm thì `args == ()`).\n- **`**kwargs`:** **gom** mọi đối số dạng `tên=giá_trị` chưa khớp tham số nào thành một **`dict`** tên `kwargs` (nếu không truyền gì thêm thì `kwargs == {}`).\n*(Lưu ý: `args` và `kwargs` chỉ là tên đặt theo quy ước phổ biến; thứ tự chuẩn trong `def` là: tham số vị trí → `*args` → tham số keyword-only nếu có → `**kwargs`.)*',
                  why: "Giúp viết các hàm nhận số lượng đầu vào linh hoạt và dễ truyền tiếp toàn bộ tham số vào hàm khác.",
                  dataMechanism:
                        'Khi gọi `record("train", 10, 20, lr=0.01)`: `"train"` khớp tham số `tag`; hai số `10, 20` bị `*args` gom thành `tuple` `(10, 20)`; còn `lr=0.01` bị `**kwargs` gom thành `dict` `{"lr": 0.01}`. Khi gọi `record("eval")`, không có đối số thừa nên `args` là `()` và `kwargs` là `{}`.',
                  exampleFromNotebook:
                        'def record(tag, *args, **kwargs):\n    return tag, args, kwargs\nprint(record("train", 10, 20, lr=0.01))\nprint(record("eval"))',
                  exampleOutput:
                        "('train', (10, 20), {'lr': 0.01})\n('eval', (), {})",
                  beginnerGotcha:
                        "Đặt `**kwargs` trước `*args` hoặc đặt tham số vị trí thường sau `**kwargs` ở dòng `def` sẽ gây `SyntaxError`. Trong thân hàm, `args` là `tuple` (không gọi `.append()` được) còn `kwargs` là `dict`.",
                  realWorldLink:
                        "Nền tảng để viết hàm bọc `wrapper(*args, **kwargs)` trong Decorator ở cụm `1.2b`.",
            },
            {
                  id: "u-1-1-3b",
                  unitCode: "1.1.3b",
                  stageOrder: 1,
                  lessonGroup: "1.1",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Bung Đối số khi Gọi Hàm (*seq & **cfg)",
                  signature: "span(*bounds) | plot(**cfg)",
                  meaning: '**Vấn đề:** Ngược với lúc định nghĩa hàm, đôi khi bạn đã có sẵn một `tuple`/`list` chứa cặp biên `(0.85, 1.15)` hoặc một `dict` cấu hình `{"sep": "-", "end": "!"}`, và muốn đổ các giá trị bên trong vào một hàm nhận từng tham số rời như `def span(low, high):`.\nKhi đặt dấu `*` và `**` ngay trong **lời gọi hàm**, chúng thực hiện chiều ngược lại (**bung / unpacking**):\n- **`*seq`:** bung từng phần tử trong `tuple`/`list` `seq` thành các **đối số vị trí** rời theo đúng thứ tự.\n- **`**cfg`:** bung từng cặp `key: value` trong `dict` `cfg` thành các **đối số có tên** `key=value`.',
                  why: "Tái sử dụng một `dict` cấu hình dùng chung (`**cm_args`) hoặc cặp biên đóng gói sẵn (`*RANGE`) cho nhiều lần gọi hàm mà không phải tách tay từng phần tử.",
                  dataMechanism:
                        'Với `bounds = (0.85, 1.15)`, Python bung `span(*bounds)` thành `span(0.85, 1.15)` → `0.3`. Với `cfg = {"sep": "-", "end": "!"}`, `print("A", "B", **cfg)` tương đương `print("A", "B", sep="-", end="!")`.',
                  exampleFromNotebook:
                        'def span(low, high):\n    return round(high - low, 2)\nbounds = (0.85, 1.15)\ncfg = {"sep": "-", "end": "!"}\nprint(span(*bounds))\nprint("A", "B", **cfg)',
                  exampleOutput: "0.3\nA-B!",
                  beginnerGotcha:
                        'Nếu bung `**cfg` trong lời gọi mà lại truyền trùng một khóa ở ngoài (vd `plot_cm(cmap="Reds", **cm_args)` khi `cm_args` cũng có `"cmap"`), Python lập tức báo `TypeError: got multiple values for keyword argument`. Khi hàm không có tham số mặc định hay `*args`, số phần tử bung từ `*seq` phải khớp số tham số còn thiếu.',
                  realWorldLink:
                        "Mở khóa `random.uniform(*STRETCH_RATE_RANGE)` (`us` C11) và `ConfusionMatrixDisplay.from_predictions(..., **cm_args)` (`income` C36).",
            },
            {
                  id: "u-1-2-1",
                  unitCode: "1.2.1",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Iterator (iter / next / StopIteration)",
                  signature:
                        "it = iter(xs) | next(it) | next(it, default) → StopIteration",
                  meaning: "**Vấn đề:** Khi đọc từng phần tử từ luồng dữ liệu lớn mà không muốn nạp hết vào RAM cùng lúc, vòng `for` dùng giao thức lấy từng mục:\n- **Iterable:** đối tượng truyền vào `iter(...)` được để lặp (như `list`, `str`, `dict`, hay file mở).\n- **Iterator:** đối tượng giữ **con trỏ vị trí hiện tại** và chỉ phát từng phần tử qua `next(...)` (chỉ duyệt được 1 lượt).\n\n**Cơ chế `iter()` & `next()`:** `iter(xs)` tạo iterator; `next(it)` trả phần tử tiếp theo và dịch con trỏ; khi cạn sẽ ném `StopIteration` (hoặc trả `default` nếu viết `next(it, default)`). Vòng `for` thực chất ngầm gọi `iter()` rồi lặp `next()` đến `StopIteration`.",
                  advancedNote:
                        "Cách cài đặt giao thức lặp trên `class` tùy biến (`__iter__`/`__next__` hoặc `__len__`/`__getitem__`) được trình bày chi tiết ở cụm `1.3b`.",
                  why: "Hiểu vì sao `enumerate`, `zip` hay luồng đọc file chỉ duyệt được 1 lượt và nắm cơ chế kéo từng phần tử mà không nạp hết dữ liệu vào RAM.",
                  dataMechanism:
                        'Với `it = iter([10, 20])`: `next(it)` lần 1 trả `10` và dịch con trỏ sang `20`; `next(it)` lần 2 trả `20` và chạm cuối dãy; `next(it, "done")` lần 3 thấy đã cạn nên trả `"done"` thay vì ném `StopIteration`.',
                  exampleFromNotebook:
                        'it = iter([10, 20])\nprint(next(it))\nprint(next(it))\nprint(next(it, "done"))',
                  exampleOutput: "10\n20\ndone",
                  beginnerGotcha:
                        "Mọi iterator chỉ chạy được **đúng 1 lượt** và không tự quay lại đầu: sau khi đã duyệt hết, lần gọi `list(it)` tiếp theo trả về `[]` và vòng `for` thứ hai trên cùng `it` sẽ không chạy lượt nào.",
                  realWorldLink:
                        "Nền tảng của `enumerate`, `zip` (`income` C8) và cơ chế lấy batch trong `DataLoader` (`us` C16).",
            },
            {
                  id: "u-1-2-1b",
                  unitCode: "1.2.1b",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Generator Function (yield — Tạm dừng & Giữ trạng thái)",
                  signature:
                        "def count_up(n): for i in range(1, n + 1): yield i * 10",
                  meaning: "**Vấn đề:** Muốn tự tạo một luồng sinh từng phần tử theo nhu cầu (streaming) thay vì dồn hết vào `return [ ... ]` tốn RAM.\n**Generator function** là hàm có chứa từ khóa **`yield`** thay cho `return`:\n- **Khác biệt `return` vs `yield`:** `return` trả kết quả và **hủy** luôn trạng thái hàm; khi gặp `yield`, hàm **tạm dừng**, trả ra 1 giá trị và **đóng băng toàn bộ biến cục bộ cùng dòng code đang đứng**. Lần gọi `next()` tiếp theo, hàm chạy tiếp ngay từ dòng sau `yield`.\n- **Khi mới gọi `gen = count_up(3)`:** Thân hàm **chưa chạy dòng nào**; Python chỉ trả về một đối tượng generator (là một iterator) đang sẵn sàng chờ lệnh `next(gen)`.",
                  why: "Sinh chuỗi giá trị hoặc đọc dữ liệu lớn từng phần theo yêu cầu mà không phải tạo danh sách khổng lồ trong RAM.",
                  dataMechanism:
                        "`gen = count_up(3)` tạo generator đang tạm chờ trước vòng `for`. `next(gen)` lần 1 chạy `i = 1`, gặp `yield 10` rồi đóng băng; `next(gen)` lần 2 tiếp tục vòng `for` tới `i = 2`, gặp `yield 20` rồi đóng băng; `list(gen)` kéo nốt phần còn lại (`30`) rồi dừng ở `StopIteration`.",
                  exampleFromNotebook:
                        "def count_up(n):\n    for i in range(1, n + 1):\n        yield i * 10\ngen = count_up(3)\nprint(next(gen), next(gen), list(gen))",
                  exampleOutput: "10 20 [30]",
                  beginnerGotcha:
                        "Gọi `count_up(3)` không hề chạy lệnh bên trong ngay (nếu quên dùng `next()` hoặc `for` thì code trong hàm chưa thực thi). Giống mọi iterator, generator chỉ duyệt được **1 lần**; muốn lặp lại phải gọi lại `count_up(3)`.",
                  realWorldLink:
                        "Nền tảng cho cơ chế sinh batch tuần tự và `model.parameters()` (`us` C26).",
            },
            {
                  id: "u-1-2-1c",
                  unitCode: "1.2.1c",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Generator Expression ((expr for ... if ...) — Tính lười)",
                  signature:
                        "(expr for x in xs if cond) | sum(x for x in xs if x > 0)",
                  meaning: "**Vấn đề:** Khi viết `sum([x for x in range(1_000_000) if x > 0])`, dấu `[...]` ép Python phải tạo sẵn một `list` chứa cả triệu phần tử trong RAM rồi mới tính tổng.\n**Generator Expression** dùng **ngoặc tròn `(...)`** thay cho ngoặc vuông `[...]` để viết nhanh một generator trong 1 dòng theo kiểu **tính lười (lazy)**: không cấp phát `list` trung gian, mà chỉ tính từng phần tử một khi `next()`, `for`, hoặc `sum()` yêu cầu.\n*(Mẹo cú pháp: Khi truyền generator expression làm đối số duy nhất vào hàm như `sum(...)`, `any(...)`, `all(...)`, bạn có thể bỏ cặp ngoặc bao ngoài để viết gọn thành `sum(x for x in xs if x > 0)`.)*",
                  why: "Tính tổng, kiểm tra điều kiện hoặc trích đặc trưng trên tập dữ liệu lớn với lượng RAM gần như bằng không.",
                  dataMechanism:
                        "`g = (x * 2 for x in [1, 2, 3])` chưa tính toán ngay mà chỉ tạo đối tượng generator. Ở dòng 2, `sum(x for x in [-1, 4, 6] if x > 0)` kéo lần lượt `4` và `6` từ generator expression rồi cộng thành `10` mà không tạo `list` `[4, 6]` nào.",
                  exampleFromNotebook:
                        "g = (x * 2 for x in [1, 2, 3])\nprint(next(g), list(g))\nprint(sum(x for x in [-1, 4, 6] if x > 0))",
                  exampleOutput: "2 [4, 6]\n10",
                  beginnerGotcha:
                        "Dùng `(...)` tạo ra **generator**, **không phải** `tuple` (không có khái niệm tuple comprehension!). Vì generator dùng 1 lần, nếu gọi `list(g)` lần thứ hai trên cùng `g` sẽ chỉ nhận được `[]`.",
                  realWorldLink:
                        "Mở khóa `sum(p.numel() for p in ... if p.requires_grad)` (`us` C23).",
            },
            {
                  id: "u-1-2-2",
                  unitCode: "1.2.2",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "map() & filter() (Biến đổi & Lọc lười trên Iterator)",
                  signature: "map(fn, xs) | filter(pred, xs)",
                  meaning: "**Vấn đề:** Khi muốn áp dụng sẵn một hàm biến đổi hoặc hàm kiểm tra lên từng phần tử của luồng dữ liệu lớn theo kiểu lười (không tạo ngay `list` trung gian), Python cung cấp hai hàm dựng sẵn trả về **iterator**:\n- **`map(fn, xs)`:** áp dụng hàm `fn(x)` lên từng phần tử `x` của `xs` (có thể truyền tên hàm `def` có sẵn như `int`, `str.strip` hoặc hàm `lambda`).\n- **`filter(pred, xs)`:** nhận một **predicate (`pred`)** — tức hàm kiểm tra trả về `True`/`False` — và chỉ giữ lại các phần tử khiến `pred(x)` đúng.",
                  why: "Kết nối nhiều bước biến đổi và lọc trên luồng dữ liệu lớn theo kiểu lười hoặc tái sử dụng gọn hàm có sẵn như `map(int, tokens)`.",
                  dataMechanism:
                        'Ở ví dụ dưới, `cleaned = map(...)` chưa chạy ngay; chỉ khi `list(filter(..., cleaned))` kéo từng phần tử thì `map` mới gọi `.strip()` trên từng chuỗi (`" 2 "` → `"2"`), rồi `filter` kiểm tra `.isdigit()` để giữ `"1"`, `"2"`, `"4"` và loại `"bad"`.',
                  exampleFromNotebook:
                        'raw_nums = ["1", " 2 ", "bad", "4"]\ncleaned = map(lambda s: s.strip(), raw_nums)\ndigits_only = list(filter(lambda s: s.isdigit(), cleaned))\nprint(digits_only)',
                  exampleOutput: "['1', '2', '4']",
                  beginnerGotcha:
                        "`print(map(...))` chỉ hiện `<map object at 0x...>` chứ không hiện giá trị (phải bọc `list(...)` hoặc duyệt `for`). Vì là iterator nên chỉ duyệt hết được 1 lượt.",
                  realWorldLink:
                        "Nền tảng lập trình hàm Python Intermediate để đọc pipeline biến đổi dữ liệu.",
            },
            {
                  id: "u-1-2-1d",
                  unitCode: "1.2.1d",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                  unitCode: "1.2.3",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Quy tắc LEGB & Closure (Hàm con nhớ biến Hàm cha)",
                  signature:
                        "L(ocal) → E(nclosing) → G(lobal) → B(uilt-in) | def outer(k): def inner(x): ...",
                  meaning: "**Vấn đề:** Bạn muốn tạo nhiều hàm chuyên biệt (như hàm nhân `3`, hàm nhân `10`) mà mỗi hàm tự nhớ hệ số riêng của nó, không phải truyền lại hệ số ở mỗi lần gọi và cũng không dùng biến toàn cục dễ xung đột.\n**Quy tắc tra cứu biến `LEGB`:** Ở GĐ 0 bạn đã biết Local và Global; khi có hàm lồng trong hàm, Python tìm tên biến theo đúng 4 tầng: **L**ocal (trong hàm hiện tại) → **E**nclosing (trong hàm cha bao quanh) → **G**lobal (cấp file/module) → **B**uilt-in (tên dựng sẵn như `len`, `print`).\n**Closure (Bao đóng):** Khi hàm cha `make_multiplier(k)` trả về hàm con `mul` rồi kết thúc, đáng lẽ biến cục bộ `k` bị hủy — nhưng vì `mul` vẫn tham chiếu tới `k`, Python **giữ sống biến `k` ở tầng Enclosing** gắn kèm theo `mul`.",
                  why: "Tạo các hàm cấu hình sẵn (function factory) đóng gói dữ liệu riêng tư mà không làm bẩn không gian tên toàn cục, đồng thời là nền tảng của Decorator.",
                  dataMechanism:
                        "`triple = make_multiplier(3)` chạy `make_multiplier` với `k = 3`, tạo hàm `mul(x)` nhớ `k = 3` rồi trả về `mul`. Khi gọi `triple(5)`, hàm cha đã kết thúc nhưng `mul` tra tầng Enclosing tìm thấy `k = 3` nên tính `5 * 3 = 15`; tương tự `times10` giữ riêng `k = 10`.",
                  exampleFromNotebook:
                        "def make_multiplier(k):\n    def mul(x):\n        return x * k\n    return mul\ntriple = make_multiplier(3)\ntimes10 = make_multiplier(10)\nprint(triple(5), times10(5))",
                  exampleOutput: "15 50",
                  beginnerGotcha:
                        "Nhớ phân biệt `return mul` (trả về **chính đối tượng hàm** để gọi sau) với `return mul()` (chạy ngay hàm con và trả kết quả). Mỗi lần gọi `make_multiplier(...)` tạo ra một Closure với biến `k` độc lập.",
                  realWorldLink:
                        "Nền tảng trực tiếp cho Decorator và các hàm factory cấu hình callback.",
            },
            {
                  id: "u-1-2-3b",
                  unitCode: "1.2.3b",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Sửa biến Enclosing trong Closure với nonlocal",
                  signature:
                        "def outer(): count = 0; def step(): nonlocal count; count += 1",
                  meaning: "**Vấn đề:** Ở bài trước, hàm con chỉ *đọc* biến `k` của hàm cha thì chạy bình thường. Nhưng nếu hàm con viết phép gán như `count += 1`, Python mặc định coi `count` là biến **Local mới** của hàm con (chưa từng được gán ở Local) và lập tức báo lỗi **`UnboundLocalError`** (tương tự bẫy đã học với biến Global ở GĐ 0).\n**Cơ chế `nonlocal`:** Khai báo `nonlocal count` ở đầu hàm con để báo với Python: *\"Đừng tạo biến Local mới — hãy đọc và cập nhật trực tiếp biến `count` ở tầng Enclosing (hàm cha gần nhất)\"*.\n*(Khác với `global`: `nonlocal` chỉ tìm lên các hàm cha bao quanh chứ không nhảy ra cấp file Global.)*",
                  why: "Cho phép hàm con lưu và cập nhật trạng thái riêng tư (như bộ đếm, bộ tích lũy) qua nhiều lần gọi mà mỗi Closure vẫn giữ trạng thái độc lập.",
                  dataMechanism:
                        "`c1 = make_counter()` tạo một ô `count = 0` riêng cho `c1`; hai lần gọi `c1()` sửa chính ô đó thành `1` rồi `2`. Gọi `c2 = make_counter()` tạo một ô `count = 0` hoàn toàn mới nên `c2()` bắt đầu lại từ `1`.",
                  exampleFromNotebook:
                        "def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\nc1 = make_counter()\nc2 = make_counter()\nprint(c1(), c1(), c2())",
                  exampleOutput: "1 2 1",
                  beginnerGotcha:
                        "Dùng `nonlocal` khi hàm cha không có biến cùng tên sẽ báo `SyntaxError: no binding for nonlocal ... found` (`nonlocal` không tự tạo biến ở cấp Global như `global`).",
                  realWorldLink:
                        "Giải thích cách các hàm wrapper giữ bộ đếm lượt gọi hoặc bộ nhớ trạng thái cục bộ an toàn.",
            },
            {
                  id: "u-1-2-3c",
                  unitCode: "1.2.3c",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                  unitCode: "1.2.4",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Decorator (@, @functools.wraps)",
                  signature: "@decorator_fn | @functools.wraps(fn)",
                  meaning: "**Vấn đề:** Muốn gắn thêm hành vi dùng chung (ghi log, đo thời gian) cho nhiều hàm mà không lặp code.\n- **Decorator** là hàm nhận hàm gốc `fn`, dùng closure `wrapper(*args, **kwargs)` chạy thêm việc trước/sau `fn(...)`, rồi trả về `wrapper`.\n- Đặt `@trace_call` ngay trên `def square(x):` tương đương chạy `square = trace_call(square)`.\n- **`@functools.wraps(fn)`:** gắn lên `wrapper` để giữ nguyên `__name__` và docstring của `fn`.",
                  why: "Gắn thêm hành vi dùng chung (ghi log, đo thời gian, tắt tự động tính đạo hàm quanh hàm đánh giá) mà không làm rối logic chính bên trong hàm.",
                  dataMechanism:
                        '1. Ngay lúc định nghĩa `def square(x):`, Python chạy `square = trace_call(square)`.\n2. Khi gọi `square(4)`, thực chất bạn gọi `wrapper(4)`: hàm in `"Calling: square"`, gọi `fn(4)` trả `16`, và nhờ `@functools.wraps(fn)` nên `square.__name__` vẫn là `"square"`.',
                  exampleFromNotebook:
                        'import functools\ndef trace_call(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        print("Calling:", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n@trace_call\ndef square(x): return x * x\nprint(square(4), square.__name__)',
                  exampleOutput: "Calling: square\n16 square",
                  beginnerGotcha:
                        'Quên `@functools.wraps(fn)` làm `square.__name__` biến thành `"wrapper"` và mất docstring gốc.',
                  advancedNote:
                        "Nếu muốn viết decorator tự nhận đối số cấu hình (như `@repeat(3)`), bạn thêm một hàm bọc ngoài nhận `3` và trả về decorator (3 tầng `def` lồng nhau).",
                  realWorldLink:
                        "Mở khóa trực tiếp `@torch.no_grad()` gắn trên hàm đánh giá mô hình (`us` C25).",
            },
            {
                  id: "u-1-2-5",
                  unitCode: "1.2.5",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "functools.partial (Khóa trước một phần đối số)",
                  signature:
                        "from functools import partial | fn2 = partial(fn, arg=val)",
                  meaning: "**Vấn đề:** Đôi khi bạn có một hàm tổng quát nhiều tham số như `int(s, base=10)` hoặc `power(base, exp)`, và muốn tạo nhanh một biến thể đã cố định sẵn một vài đối số (vd luôn chuyển hệ cơ số `16`) hoặc cần truyền vào nơi chỉ nhận hàm 1 tham số.\n**`functools.partial(fn, ...)`** nhận vào hàm gốc `fn` cùng các đối số muốn **đóng băng sẵn**, rồi trả về một hàm mới gọn hơn: khi gọi hàm mới, nó tự gộp các đối số đã khóa với phần đối số bạn truyền thêm và gọi `fn`.",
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
                  unitCode: "1.2.5b",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "@functools.lru_cache (Lưu đệm kết quả hàm)",
                  signature:
                        "@functools.lru_cache(maxsize=128)",
                  meaning: "**Vấn đề:** Hàm đệ quy như `fib(n)` bị gọi lặp lại với cùng đầu vào khiến chương trình rất chậm.\n- **`@functools.lru_cache(maxsize=...)`:** tạo bộ nhớ đệm nội bộ kiểu `dict` lưu kết quả theo bộ đối số; gặp lại đầu vào cũ (cache hit) sẽ trả ngay kết quả.\n- **LRU (Least Recently Used):** vượt `maxsize` sẽ tự xóa mục lâu nhất chưa dùng để tiết kiệm RAM.\n- **`.cache_info()`:** xem thống kê `hits`, `misses`, `maxsize` và `.currsize`.",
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
                  unitCode: "1.2.6",
                  stageOrder: 1,
                  lessonGroup: "1.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "contextlib (@contextmanager)",
                  signature:
                        "@contextmanager def ctx(): try: yield resource finally: cleanup()",
                  meaning: "**Vấn đề:** Ở GĐ 0 bạn đã dùng `with open(...)` — một **Context Manager** (trình quản lý ngữ cảnh) đảm bảo bước thiết lập luôn chạy khi vào khối `with` và bước dọn dẹp (đóng file, nhả tài nguyên) **luôn chạy khi thoát khối**, kể cả khi code bên trong gặp lỗi. Nhưng để tự tạo một Context Manager bằng `class` (sẽ học ở bài `1.3b.4`) khá dài dòng.\n**`@contextmanager`** (từ module `contextlib`) biến một hàm generator chứa **đúng 1 lệnh `yield`** thành Context Manager:\n- Phần code **trước `yield`** chạy lúc vào khối `with`; giá trị sau `yield` (nếu có) được gán cho biến sau `as`.\n- Phần trong **`finally:` sau `yield`** luôn chạy lúc thoát khối `with`, dù bên trong có văng lỗi hay không.",
                  why: "Viết nhanh khối quản lý tài nguyên hoặc trạng thái tạm thời chỉ bằng vài dòng hàm thay vì phải định nghĩa cả một lớp.",
                  dataMechanism:
                        'Khi vào `with session("train") as s:`, Python chạy phần trước `yield` để in `"open train"` và giao `s = {"name": "train"}` cho thân `with` in `"work train"`; khi thân `with` chạy xong (hoặc văng lỗi), Python quay lại chạy khối `finally:` sau `yield` để in `"close train"`.',
                  exampleFromNotebook:
                        'from contextlib import contextmanager\n@contextmanager\ndef session(name):\n    print("open", name)\n    try:\n        yield {"name": name}\n    finally:\n        print("close", name)\nwith session("train") as s:\n    print("work", s["name"])',
                  exampleOutput: "open train\nwork train\nclose train",
                  beginnerGotcha:
                        "Quên bọc `yield` trong `try ... finally` khiến bước dọn dẹp bị bỏ qua nếu khối `with` bên trong phát sinh lỗi! Hàm generator gắn `@contextmanager` lúc chạy phải `yield` đúng 1 lần (rẽ nhánh không tới `yield` hoặc `yield` >1 lần đều báo `RuntimeError`; còn nếu hàm không chứa từ khóa `yield` nào sẽ báo `TypeError`).",
                  realWorldLink:
                        "Giải thích cơ chế gọn nhẹ đằng sau các block ngữ cảnh như `with torch.no_grad():` và timer đo hiệu năng.",
            },
            {
                  id: "u-1-4-1",
                  unitCode: "1.3.1",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  term: "class, object, __init__ & self (Nền tảng OOP)",
                  signature:
                        "class Sample: def __init__(self, name): self.name = name",
                  meaning: '**Vấn đề:** Khi một thực thể vừa có dữ liệu riêng (như tên file âm thanh, tần số lấy mẫu) vừa có các thao tác đi kèm, việc để các biến và hàm rời rạc trong `dict` rất dễ rối và dễ sai tên khóa.\n**Lập trình hướng đối tượng (OOP)** gom dữ liệu và hàm xử lý liên quan vào một cấu trúc thống nhất:\n- **`class`:** bản thiết kế (khuôn mẫu) mô tả đối tượng sẽ có dữ liệu và hành vi gì.\n- **`object` (instance):** một thực thể cụ thể được đúc ra từ bản thiết kế đó (gọi `Sample("dog", 22050)`).\n- **`__init__(self, ...)`:** phương thức khởi tạo tự động chạy ngay khi bạn tạo đối tượng mới để gán dữ liệu ban đầu.\n- **`self`:** tham số bắt buộc đứng đầu mọi phương thức thường, đại diện cho **chính đối tượng đang được tạo hoặc gọi** (Python tự truyền ngầm đối tượng vào `self`).',
                  why: "Đóng gói dữ liệu và hành vi của một thực thể vào một khuôn mẫu rõ ràng, tái sử dụng để tạo nhiều đối tượng độc lập.",
                  dataMechanism:
                        'Khi chạy `s = Sample("dog", 22050)`: Python cấp phát một đối tượng `Sample` mới rồi tự gọi `Sample.__init__(s, "dog", 22050)`, gán `s.name = "dog"` và `s.sr = 22050`. Khi gọi `s.describe()`, Python tự truyền `s` vào `self` để đọc `self.name` và `self.sr` → `"dog@22050"`.',
                  exampleFromNotebook:
                        'class Sample:\n    def __init__(self, name, sr):\n        self.name = name\n        self.sr = sr\n    def describe(self):\n        return f"{self.name}@{self.sr}"\ns = Sample("dog", 22050)\nprint(s.name, s.describe())',
                  exampleOutput: "dog dog@22050",
                  beginnerGotcha:
                        "Quên viết `self` ở tham số đầu tiên của phương thức trong `class` gây `TypeError: takes 1 positional argument but 2 were given`. Trong `__init__`, nếu gán `name = name` mà quên `self.name = name`, biến đó sẽ biến mất ngay khi `__init__` kết thúc!",
                  realWorldLink:
                        "Nền tảng để hiểu `ACSDataSource(...)` (`income` C5) và các lớp `Dataset`, `Module` ở GĐ 8.",
            },
            {
                  id: "u-1-4-1b",
                  unitCode: "1.3.1b",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  term: "Thuộc tính (obj.attr) vs Phương thức (obj.method()) & Method Chaining",
                  signature:
                        "obj.attr vs obj.method() | obj.step1().step2()",
                  meaning: "**Phân biệt 2 thành phần trên một đối tượng:**\n- **Thuộc tính (`obj.attr`):** biến dữ liệu gắn trên `self` (như `box.items`). Khi đọc **không có dấu ngoặc tròn `()`**.\n- **Phương thức (`obj.method()`):** hàm định nghĩa bên trong `class`. Khi gọi **bắt buộc có `()`**; Python tự truyền `obj` vào tham số đầu `self`.\n\n**Method Chaining (`a.step1().step2()`):** Thông thường phương thức thay đổi tại chỗ (như `list.append()`) trả về `None` nên không nối chuỗi tiếp được. Nếu ở cuối phương thức ta viết **`return self`** (hoặc trả về một đối tượng mới), giá trị trả về của `step1()` vẫn là đối tượng để gọi nối tiếp `.step2()` theo thứ tự **trái → phải**.",
                  why: "Phân biệt dứt điểm lúc nào viết `()` và lúc nào không, đồng thời đọc thông thạo các chuỗi biến đổi dữ liệu liên hoàn trong thư viện ML/DL.",
                  dataMechanism:
                        "Khi chạy `PipelineBox().add(10).add(20)`: 1) `PipelineBox()` tạo đối tượng mới với `self.items = []`; 2) `.add(10)` thêm `10` và `return self` (chính đối tượng `box` đó); 3) `.add(20)` tiếp tục chạy trên `self` đó theo chiều trái → phải, nên `box.items` trở thành `[10, 20]`.",
                  exampleFromNotebook:
                        "class PipelineBox:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        self.items.append(x)\n        return self\nbox = PipelineBox().add(10).add(20)\nprint(box.items)",
                  exampleOutput: "[10, 20]",
                  beginnerGotcha:
                        "Gắn nhầm ngoặc `()` sau thuộc tính dữ liệu (như `box.items()`) gây `TypeError: 'list' object is not callable`. Ngược lại, quên `()` sau phương thức (như `box.add`) chỉ trả về tham chiếu hàm chứ không chạy phương thức!",
                  realWorldLink:
                        "Mở khóa đọc chuỗi `df.groupby(...).agg(...).reset_index()` (`income` C15) và `torch.tensor(...).unsqueeze(0)` (`us` C9).",
            },
            {
                  id: "u-1-4-2",
                  unitCode: "1.3.2",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kế thừa (Inheritance), super().__init__() & Overriding",
                  signature:
                        "class Child(Parent): def __init__(self): super().__init__()",
                  meaning: "**Vấn đề:** Nhiều lớp chia sẻ chung phần khung (thuộc tính, phương thức nền) và chỉ khác một phần logic riêng; chép lại code giữa các lớp sẽ rất khó sửa.\n- **Kế thừa (`class Child(Parent):`):** Lớp con (`Child`) tự động thừa hưởng toàn bộ thuộc tính và phương thức của lớp cha (`Parent`).\n- **`super().__init__(...)`:** Nếu lớp con tự viết `__init__` mới, nó sẽ che mất `__init__` của lớp cha. Gọi `super().__init__(...)` để chạy phần khởi tạo nền của lớp cha trước khi lớp con gán thêm thuộc tính riêng.\n- **Ghi đè (Overriding):** Lớp con viết lại một phương thức trùng tên với lớp cha để thay thế hoặc mở rộng hành vi (có thể gọi `super().ten_method()` để lấy kết quả từ lớp cha rồi bổ sung thêm).",
                  why: "Tái sử dụng trọn vẹn phần khung có sẵn từ lớp nền của thư viện (`Dataset`, `nn.Module`) mà chỉ cần viết phần logic riêng của bài toán.",
                  dataMechanism:
                        'Khi tạo `ScaleStep("norm", 2)`: Python chạy `ScaleStep.__init__` → gọi `super().__init__("norm")` để `BaseStep.__init__` gán `self.name = "norm"` → quay lại `ScaleStep.__init__` gán thêm `self.factor = 2`. Khi gọi `.run()`, `ScaleStep.run` gọi `super().run()` nhận `"Base:norm"` rồi ghép thêm `"*2"` thành `"Base:norm*2"`.',
                  exampleFromNotebook:
                        'class BaseStep:\n    def __init__(self, name):\n        self.name = name\n    def run(self): return f"Base:{self.name}"\nclass ScaleStep(BaseStep):\n    def __init__(self, name, factor):\n        super().__init__(name)\n        self.factor = factor\n    def run(self): return f"{super().run()}*{self.factor}"\nprint(ScaleStep("norm", 2).run())',
                  exampleOutput: "Base:norm*2",
                  beginnerGotcha:
                        "Quên gọi `super().__init__()` khi viết `__init__` ở lớp con khiến mọi thuộc tính của lớp cha chưa từng được tạo và gây `AttributeError` lúc sử dụng. *(Lưu ý thú vị: ngay trong Python chuẩn, kiểu `bool` cũng kế thừa từ `int`, nên `isinstance(True, int)` là `True` và `True + True == 2`.)*",
                  realWorldLink:
                        "Mở khóa bắt buộc `super().__init__()` trong `CachedUrbanSoundDataset(Dataset)`, `ConvBlock(nn.Module)` và `UrbanSoundCNN(nn.Module)` (`us` C16, C22).",
            },
            {
                  id: "u-1-4-2b",
                  unitCode: "1.3.2b",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Lớp Trừu tượng (abc.ABC & @abstractmethod)",
                  signature:
                        "class Base(ABC): @abstractmethod def run(self): ...",
                  meaning: "**Vấn đề:** Khi nhiều thành viên viết các lớp con khác nhau (như nhiều bộ tiền xử lý), bạn muốn ép mọi lớp con đều phải cài một phương thức chuẩn.\n- **`abc.ABC`:** lớp cơ sở đánh dấu khuôn mẫu trừu tượng.\n- **`@abstractmethod`:** gắn lên phương thức bắt buộc lớp con phải ghi đè; thiếu cài đặt hoặc khởi tạo trực tiếp `Base()` sẽ báo `TypeError`.",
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
                  unitCode: "1.3.2c",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Thứ tự Kế thừa (__mro__) & Ngoại lệ Tùy biến (Exception)",
                  signature:
                        "Class.__mro__ | class MyError(Exception): pass",
                  meaning: "Hai cơ chế kế thừa hay dùng khi thiết kế hệ thống lớp:\n- **MRO (`__mro__`):** Khi đa kế thừa `class C(A, B):`, thuộc tính `__mro__` ghi lại thứ tự tìm kiếm phương thức từ trái sang phải (`C -> A -> B -> ...`).\n- **Ngoại lệ tùy biến:** Tạo lớp con kế thừa **`Exception`** (`class CustomErr(Exception): pass`) để đặt tên lỗi mang đúng ngữ nghĩa bài toán thay vì ném chung chung `ValueError`.",
                  why: "Hiểu thứ tự `super()` chuyển tiếp khi đa kế thừa và phân loại rõ lỗi nghiệp vụ riêng để `try/except` bắt chính xác.",
                  dataMechanism:
                        "`Worker.__mro__[:3]` liệt kê thứ tự tìm phương thức `Worker -> Base -> ABC`; `CustomErr` là lớp con hợp lệ của `Exception` nên `issubclass(CustomErr, Exception)` là `True`.",
                  exampleFromNotebook:
                        'class Base: pass\nclass A(Base): pass\nclass B(Base): pass\nclass C(A, B): pass\nclass CustomErr(Exception): pass\nprint([cls.__name__ for cls in C.__mro__[:4]], issubclass(CustomErr, Exception))',
                  exampleOutput: "['C', 'A', 'B', 'Base'] True",
                  beginnerGotcha:
                        "Khi tạo lỗi tùy biến, phải kế thừa `Exception` chứ không kế thừa `BaseException` (vì `except Exception:` sẽ không bắt được lỗi kế thừa thẳng `BaseException`).",
                  realWorldLink:
                        "Tách biệt lỗi miền nghiệp vụ (`InvalidSampleRateError`) và đọc chuỗi kế thừa framework trong PyTorch/Scikit-learn.",
            },
            {
                  id: "u-1-4-4b",
                  unitCode: "1.3.3",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Quy ước Đóng gói (_internal & Name Mangling __name)",
                  signature:
                        "self._x (quy ước nội bộ) | self.__x → _TenClass__x",
                  meaning: "**Vấn đề:** Khi viết một lớp dùng chung, bạn muốn phân biệt đâu là dữ liệu giao diện bên ngoài được phép đọc/sửa và đâu là chi tiết nội bộ không nên đụng trực tiếp (hoặc tránh trùng tên với lớp con).\n**Đóng gói (encapsulation) trong Python dựa trên quy ước (không có khóa bảo mật chặn truy cập tuyệt đối):**\n- **`_x` (1 gạch dưới):** Quy ước báo rằng tên này là **chi tiết nội bộ** (người dùng bên ngoài nên tránh sửa trực tiếp), dù Python vẫn cho phép đọc/ghi bình thường.\n- **`__x` (2 gạch dưới ở đầu, không có `__` ở cuối):** Kích hoạt **name mangling** — bên trong lớp `Box`, Python tự đổi tên thuộc tính thành `self._Box__x` để tránh vô tình đụng tên khi lớp con kế thừa định nghĩa lại cùng tên biến.",
                  why: "Làm rõ phần dữ liệu nội bộ của lớp và tránh xung đột tên thuộc tính giữa lớp cha và lớp con khi kế thừa.",
                  dataMechanism:
                        'Trong `Box`, `self._items` giữ nguyên tên `b._items`, còn `self.__tag` được Python đổi tên thành `b._Box__tag`. Truy cập thẳng `b.__tag` từ ngoài sẽ báo `AttributeError`, nhưng đọc qua tên đã đổi `b._Box__tag` vẫn trả về `"v1"` (chứng minh đây là cơ chế tránh đụng tên, không phải khóa bảo mật).',
                  exampleFromNotebook:
                        'class Box:\n    def __init__(self, items):\n        self._items = items\n        self.__tag = "v1"\nb = Box([1, 2, 3])\nprint(b._items, b._Box__tag)',
                  exampleOutput: "[1, 2, 3] v1",
                  beginnerGotcha:
                        "Đừng nhầm `__x` là bảo mật tuyệt đối như `private` ở một số ngôn ngữ khác: nó chỉ đổi tên thành `_TenClass__x`. Cũng không nhầm `__x` với magic methods (có cả `__` ở đầu lẫn cuối như `__init__`).",
                  realWorldLink:
                        "Hiểu quy ước `_` trước thuộc tính nội bộ trong mã nguồn thư viện Pandas, Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-4",
                  unitCode: "1.3.4",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Thuộc tính tính toán & chỉ đọc với @property",
                  signature:
                        "@property def count(self): return len(self._items)",
                  meaning: "**Vấn đề:** Bạn muốn `box.count` luôn phản ánh đúng độ dài hiện tại của `self._items` (không bị lỗi thời khi `_items` thay đổi), nhưng lại muốn người dùng đọc gọn như thuộc tính `box.count` (không ngoặc `()`) và không gán đè tùy tiện từ bên ngoài.\n**`@property`** biến một phương thức tính toán thành **thuộc tính ảo**:\n- Khi đọc `b.count`, Python tự động chạy hàm `count(self)` ở bên dưới và trả kết quả về.\n- Khi chỉ có `@property`, thuộc tính ở trạng thái **chỉ đọc** (gán `b.count = 5` sẽ báo `AttributeError`). *(Mở rộng: khi cần cho phép gán có kiểm tra điều kiện, Python hỗ trợ thêm decorator `@count.setter`.)*",
                  why: "Tạo giao diện đọc thuộc tính gọn gàng, luôn đồng bộ theo trạng thái nội bộ và kiểm soát được việc gán giá trị.",
                  dataMechanism:
                        "Khi đọc `b.count` lần 1, Python ngầm gọi `count(b)` trả `len(self._items)` = `3`. Sau khi thêm `4` vào `b._items`, lần đọc `b.count` thứ 2 tự động gọi lại `count(b)` và tính ra `4`.",
                  exampleFromNotebook:
                        "class Box:\n    def __init__(self, items):\n        self._items = items\n    @property\n    def count(self): return len(self._items)\nb = Box([1, 2, 3])\nfirst = b.count\nb._items.append(4)\nprint(first, b.count)",
                  exampleOutput: "3 4",
                  beginnerGotcha:
                        "Gọi `b.count()` có dấu ngoặc tròn sẽ báo `TypeError: 'int' object is not callable` vì `@property` đã tự gọi hàm và trả thẳng giá trị `3` rồi.",
                  realWorldLink:
                        "Xuất hiện liên tục khi đọc thuộc tính chỉ đọc của đối tượng trong Pandas, Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-5",
                  unitCode: "1.3.5",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Class Method (@classmethod) & Factory Method",
                  signature:
                        "@classmethod def from_dict(cls, d): return cls(**d)",
                  meaning: "Các phương thức thường được gọi từ **một đối tượng cụ thể** (`cfg.run()`) và nhận `self`. Ngược lại, **Class Method** được gọi trực tiếp từ **chính tên lớp** (như `Config.from_dict(...)`), và Python truyền tự động **chính lớp đó** vào tham số đầu **`cls`**.\nCông dụng phổ biến nhất của `@classmethod` là viết **Factory Method** — hàm phụ giúp tạo đối tượng mới của lớp từ nhiều nguồn dữ liệu khác với `__init__` (như từ `dict`, chuỗi, hoặc giá trị mặc định) bằng lệnh `return cls(...)`.",
                  why: "Giúp khởi tạo đối tượng linh hoạt theo nhiều định dạng đầu vào mà không phải nhồi nhiều nhánh `if` vào bên trong `__init__`.",
                  dataMechanism:
                        'Gọi `Config.from_dict({"lr": 0.001, "epochs": 30})` → Python truyền `cls = Config` vào tham số đầu → `cls(0.001, 30)` thực thi tương đương `Config(0.001, 30)` → trả về một đối tượng `Config` mới.',
                  exampleFromNotebook:
                        'class Config:\n    def __init__(self, lr, epochs):\n        self.lr, self.epochs = lr, epochs\n    @classmethod\n    def from_dict(cls, d):\n        return cls(d["lr"], d["epochs"])\ncfg = Config.from_dict({"lr": 0.001, "epochs": 30})\nprint(cfg.lr, cfg.epochs)',
                  exampleOutput: "0.001 30",
                  beginnerGotcha:
                        "Quên tham số đầu `cls` hoặc gọi `self` bên trong `@classmethod` sẽ gây `TypeError` lệch số đối số. Trong factory method nên gọi `cls(...)` thay vì gõ cứng tên lớp `Config(...)` để lớp con kế thừa gọi lại vẫn tạo đúng kiểu lớp con.",
                  realWorldLink:
                        "Mẫu thiết kế phổ biến trong `pd.DataFrame.from_dict(...)` và các lớp `Config.from_pretrained(...)` trong hệ sinh thái ML/DL.",
            },
            {
                  id: "u-1-4-6",
                  unitCode: "1.3.6",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Static Method (@staticmethod) vs Class Method",
                  signature: "@staticmethod def is_valid(x): return x >= 0",
                  meaning: "So sánh cả **3 loại phương thức** trong một `class`:\n1. **Phương thức thường:** nhận `self` (đối tượng cụ thể), dùng khi cần đọc/sửa dữ liệu riêng của đối tượng.\n2. **`@classmethod`:** nhận `cls` (chính lớp đó), dùng khi cần tạo đối tượng mới (factory method) hoặc thao tác cấp lớp.\n3. **`@staticmethod`:** là một hàm tiện ích bình thường đặt gọn bên trong `class` — nó **không nhận `self`** và cũng **không nhận `cls`**. Có thể gọi qua tên lớp (`Sample.is_valid_sr(22050)`) hoặc qua đối tượng với cùng kết quả.",
                  why: "Gom các hàm kiểm tra/tính toán liên quan trực tiếp đến khái niệm của lớp vào cùng một chỗ cho gọn cấu trúc, thay vì để trôi nổi ngoài module.",
                  dataMechanism:
                        "Khi gọi `Sample.is_valid_sr(22050)`, Python truyền trực tiếp `22050` vào tham số `sr` (không chèn thêm `self` hay `cls` nào ở đầu), kiểm tra `22050 > 0` và trả về `True`.",
                  exampleFromNotebook:
                        "class Sample:\n    def __init__(self, sr): self.sr = sr\n    @staticmethod\n    def is_valid_sr(sr):\n        return sr > 0\nprint(Sample.is_valid_sr(22050))",
                  exampleOutput: "True",
                  beginnerGotcha:
                        "Truyền nhầm `self` vào hàm gắn `@staticmethod` khiến lời gọi `Sample.is_valid_sr(22050)` hiểu nhầm `22050` là `self` hoặc báo thiếu đối số.",
                  realWorldLink:
                        "Phân biệt rõ `self` vs `cls` vs `@staticmethod` khi đọc mã nguồn thư viện Scikit-learn và PyTorch.",
            },
            {
                  id: "u-1-4-3",
                  unitCode: "1.3b.1",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Magic Methods cho Tập hợp (__len__ & __getitem__)",
                  signature:
                        "len(obj) → __len__(self) | obj[i] → __getitem__(self, idx)",
                  meaning: "**Vấn đề:** Khi bạn tạo lớp dữ liệu riêng `seq = MiniSequence(...)`, gọi `len(seq)` hay `seq[1]` mặc định sẽ báo `TypeError` vì Python chưa biết cách đo kích thước hay lấy phần tử theo chỉ số của lớp này.\n**Magic Methods (dunder methods)** là các phương thức có tên dạng hai dấu gạch dưới `__tên__` mà Python **tự động gọi** khi bạn dùng cú pháp chuẩn:\n- `len(obj)` tự gọi `obj.__len__()`; `obj[idx]` tự gọi `obj.__getitem__(idx)`.\n- `for x in obj:` thường lấy iterator qua `__iter__()`/`__next__()`; khi lớp chưa có `__iter__`, Python còn hỗ trợ giao thức dãy cũ: gọi lần lượt `obj.__getitem__(0)`, `obj.__getitem__(1)`... cho đến khi gặp `IndexError`.",
                  why: "`__len__` cung cấp tổng số mẫu và `__getitem__` cung cấp phép truy xuất từng mẫu theo chỉ số — giao thức cốt lõi của `Dataset` trong PyTorch.",
                  dataMechanism:
                        'Với `seq = MiniSequence(["a", "b"])`: `len(seq)` gọi `__len__()` trả `2`; `seq[1]` gọi `__getitem__(1)` trả `("b", 1)`. Vì lớp chưa cài `__iter__`, `list(seq)` gọi `__getitem__(0)` → `("a", 0)`, `__getitem__(1)` → `("b", 1)`, rồi dừng ở `IndexError`.',
                  exampleFromNotebook:
                        'class MiniSequence:\n    def __init__(self, data): self.data = data\n    def __len__(self): return len(self.data)\n    def __getitem__(self, idx): return (self.data[idx], idx)\nseq = MiniSequence(["a", "b"])\nprint(len(seq), seq[1], list(seq))',
                  exampleOutput: "2 ('b', 1) [('a', 0), ('b', 1)]",
                  beginnerGotcha:
                        "Cài `__getitem__` nhưng quên `__len__` khiến `len(obj)` hoặc các trình tải dữ liệu cần tổng kích thước báo lỗi `TypeError`.",
                  realWorldLink:
                        "Mở khóa cài đặt `CachedUrbanSoundDataset.__len__` & `__getitem__` cho `DataLoader` (`us` C16).",
            },
            {
                  id: "u-1-4-3e",
                  unitCode: "1.3b.1b",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                  unitCode: "1.3b.1c",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                  unitCode: "1.3b.2",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Magic Methods Hiển thị (__str__ vs __repr__)",
                  signature:
                        "str(obj) → __str__ | repr(obj) → __repr__",
                  meaning: "**Vấn đề:** Mặc định khi `print(obj)` một đối tượng tự định nghĩa, Python chỉ in chuỗi khó đọc kiểu `<__main__.Sample object at 0x...>`, không thấy được giá trị bên trong.\nHai magic method sau quyết định cách hiển thị đối tượng thành chuỗi:\n- **`__str__(self)`:** trả về chuỗi **dễ đọc cho người dùng cuối** khi gọi `print(obj)` hoặc `str(obj)`.\n- **`__repr__(self)`:** trả về chuỗi **mô tả kỹ thuật rõ ràng cho lập trình viên** khi gọi `repr(obj)`, in đối tượng nằm bên trong `list`/`dict`, hoặc gõ trực tiếp tên biến trong Jupyter/Python shell.\n*(Nếu lớp chỉ cài `__repr__` mà thiếu `__str__`, cả `print(obj)` lẫn `str(obj)` sẽ tự dùng lại `__repr__`.)*",
                  why: "Giúp in log, debug và xem nhanh cấu trúc đối tượng trong danh sách hoặc notebook mà không thấy địa chỉ bộ nhớ khó hiểu.",
                  dataMechanism:
                        '`str(s)` và `print(s)` gọi `s.__str__()` → `"x3"`; còn `repr(s)` (và `print([s])`) gọi `s.__repr__()` → `"Scaler(k=3)"`.',
                  exampleFromNotebook:
                        'class Scaler:\n    def __init__(self, k): self.k = k\n    def __str__(self): return f"x{self.k}"\n    def __repr__(self): return f"Scaler(k={self.k})"\ns = Scaler(3)\nprint(str(s), repr(s), [s])',
                  exampleOutput: "x3 Scaler(k=3) [Scaler(k=3)]",
                  beginnerGotcha:
                        "Cài `__str__` mà quên `__repr__` khiến khi in `[s]` (list chứa đối tượng) vẫn hiện `<Scaler object at 0x...>`. Nếu chỉ muốn viết 1 hàm hiển thị, hãy ưu tiên viết `__repr__` vì `str()` có thể fallback sang `__repr__`.",
                  realWorldLink:
                        "Giúp mọi lớp cấu hình và mô hình tự in bản tóm tắt rõ ràng khi debug hoặc ghi log.",
            },
            {
                  id: "u-1-4-3c",
                  unitCode: "1.3b.3",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Đối tượng gọi được như hàm (__call__)",
                  signature:
                        "class Scaler: def __call__(self, x): ... | s(5)",
                  meaning: "**Vấn đề:** Đôi khi bạn có một đối tượng lưu sẵn tham số cấu hình (như hệ số nhân `k = 3`, hoặc trọng số của một lớp mạng nơ-ron), và muốn gọi thẳng đối tượng đó như một hàm `scaler(5)` thay vì phải viết `scaler.apply(5)`.\n**`__call__(self, ...)`** biến một thể hiện (instance) thành **callable** (đối tượng gọi được bằng dấu ngoặc tròn `(...)`): khi viết `s(5)`, Python ngầm dịch thành `s.__call__(5)`.",
                  why: "Cho phép đối tượng vừa lưu giữ trạng thái/trọng số lâu dài bên trong `self`, vừa có cú pháp gọi gọn tự nhiên như một hàm (`transform(x)`, `model(x)`).",
                  dataMechanism:
                        "`s = Scaler(3)` tạo đối tượng lưu `self.k = 3`. Khi gọi `s(5)`, Python kiểm tra thấy lớp `Scaler` có cài `__call__`, liền chạy `s.__call__(5)` trả về `5 * 3 = 15`. Hàm `callable(s)` trả `True`.",
                  exampleFromNotebook:
                        "class Scaler:\n    def __init__(self, k): self.k = k\n    def __call__(self, x): return x * self.k\ns = Scaler(3)\nprint(callable(s), s(5), s(10))",
                  exampleOutput: "True 15 30",
                  beginnerGotcha:
                        "Đừng nhầm `__init__` (chạy khi khởi tạo `Scaler(3)` từ tên lớp) với `__call__` (chạy khi gọi `s(5)` trên đối tượng đã tạo). Nếu chưa cài `__call__`, viết `s(5)` sẽ gây `TypeError: 'Scaler' object is not callable`.",
                  realWorldLink:
                        "Cơ chế đứng sau mọi phép gọi trực tiếp tầng mạng và mô hình như `model(xb)` trong PyTorch ở GĐ 8.",
            },
            {
                  id: "u-1-4-3d",
                  unitCode: "1.3b.4",
                  stageOrder: 1,
                  lessonGroup: "1.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                  term: 'Module, Các dạng import & if __name__ == "__main__":',
                  signature:
                        'import pkg as alias | from mod import fn | if __name__ == "__main__":',
                  meaning: 'Mỗi file `.py` là một **module**. Bạn có thể đưa code từ module khác vào theo 3 cách:\n- `import mod`: nạp cả module, gọi hàm qua `mod.fn()`.\n- `import mod as alias`: đặt tên viết tắt ngắn hơn cho module (`alias.fn()`).\n- `from mod import fn`: lấy riêng `fn` vào file hiện tại để gọi thẳng `fn()`.\n**Vấn đề:** Khi bạn `import helper`, Python **thực thi toàn bộ file `helper.py` từ trên xuống dưới một lần**. Nếu trong `helper.py` có code chạy thử ở cấp ngoài cùng, nó sẽ chạy luôn lúc bị `import`!\n**Cơ chế `__name__`:** Python tự gán biến `__name__` cho mỗi file: khi bị `import`, `__name__` bằng tên module (`"helper"`); **chỉ khi chạy trực tiếp** `python helper.py` thì `__name__` mới bằng `"__main__"`. Nhờ khối `if __name__ == "__main__":`, phần code chạy thử chỉ kích hoạt khi bạn chạy trực tiếp file đó.',
                  why: "Tổ chức mã thành nhiều file dùng chung mà không vô tình kích hoạt phần mã chạy thử nghiệm hoặc huấn luyện khi `import`.",
                  dataMechanism:
                        '`import math as m` đặt bí danh `m` (gọi `m.floor(...)`), còn `from math import isqrt` nhập riêng `isqrt` để gọi thẳng. Khi chạy trực tiếp file này, `__name__ == "__main__"` đúng nên khối `if` chạy `helper(9)` trả về `(4, 3)` (nếu file bị module khác `import`, `__name__` mang tên module nên khối `if` bị bỏ qua).',
                  exampleFromNotebook:
                        'import math as m\nfrom math import isqrt\ndef helper(n):\n    return m.floor(n / 2), isqrt(n)\nif __name__ == "__main__":\n    print(helper(9))',
                  exampleOutput: "(4, 3)",
                  beginnerGotcha:
                        "Tránh để hai file import vòng nhau (`A` import `B` và `B` lại import `A`) vì dễ gây `ImportError` hoặc `AttributeError` do module chưa chạy xong phần định nghĩa.",
                  realWorldLink:
                        "Cấu trúc chuẩn của mọi script Python thực chiến và các lệnh `import ... as ...` ở đầu 2 notebook.",
            },
            {
                  id: "u-1-3-1g",
                  unitCode: "1.4.1g",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Package (__init__.py, Import tương đối), Môi trường ảo (venv) & sys.path",
                  signature:
                        "mypkg/__init__.py | from .core import greet | sys.path | python -m venv .venv | pip freeze",
                  meaning: "Khi dự án có nhiều file `.py`, ta gom vào thư mục gọi là **Package**:\n- **`__init__.py`:** File đánh dấu thư mục là package và làm cổng xuất API công khai (vd `from .core import greet` dùng **import tương đối** dấu chấm `.`, giúp bên ngoài chỉ cần `import mypkg` là dùng được `mypkg.greet()`).\n- **Cách Python tìm module (`sys.path`):** Python dò tuần tự các thư mục trong `sys.path` (thư mục chạy script hiện tại → thư viện chuẩn → gói cài bằng `pip`).",
                  advancedNote:
                        "**Môi trường ảo (`venv`):** Chạy `python -m venv .venv` để cô lập bộ thư viện riêng cho từng dự án, kích hoạt rồi `pip install ...` và lưu phiên bản qua `pip freeze > requirements.txt` để tránh xung đột giữa các dự án.",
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
                  unitCode: "1.4.1b",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "collections (Counter & defaultdict)",
                  signature: "Counter(labels) | defaultdict(list)",
                  meaning: "**Vấn đề:** Với `dict` thường, khi đếm tần suất hoặc gom nhóm phần tử vào danh sách theo khóa (`groups[k].append(x)`), bạn luôn phải kiểm tra `if k not in groups: groups[k] = []` trước để tránh lỗi `KeyError`.\nModule chuẩn `collections` giải quyết gọn hai bài toán này:\n- **`Counter(iterable)`:** Tạo bảng đếm tự động dạng `phần_tử → số_lần_xuất_hiện`; truy cập khóa chưa từng có trả về `0` (không tự chèn khóa mới).\n- **`defaultdict(hàm_tạo)`:** Nhận vào một **hàm tạo giá trị mặc định** (như `list`, `int`, `set` — truyền tên hàm không ngoặc `()`). Khi truy cập khóa chưa có, nó tự gọi `hàm_tạo()` (vd `list()` → `[]`) rồi gán sẵn vào khóa đó.",
                  why: "Đếm nhanh phân phối nhãn lớp và gom nhóm dữ liệu theo khóa mà không phải viết `if key not in d:` thủ công.",
                  dataMechanism:
                        '`Counter(["dog", "siren", "dog"])` duyệt dãy và đếm `"dog": 2, "siren": 1`. Với `groups = defaultdict(list)`, `groups["fold1"]` chưa có nên tự gọi `list()` tạo `[]`, sau đó `.append("a.wav")` cho `{"fold1": ["a.wav"]}`.',
                  exampleFromNotebook:
                        'from collections import Counter, defaultdict\ncounts = Counter(["dog", "siren", "dog"])\ngroups = defaultdict(list)\ngroups["fold1"].append("a.wav")\nprint(counts["dog"], counts["missing"], dict(groups))',
                  exampleOutput: "2 0 {'fold1': ['a.wav']}",
                  beginnerGotcha:
                        'Truy cập đọc thử `d["missing"]` trên `defaultdict(list)` cũng sẽ **tự động chèn thêm khóa `"missing": []`** vào từ điển (nếu chỉ muốn kiểm tra mà không chèn, dùng `.get("missing")`).',
                  realWorldLink:
                        "Gom nhóm mẫu theo fold và thống kê tần suất nhãn ở các bước khám phá dữ liệu.",
            },
            {
                  id: "u-1-3-1h",
                  unitCode: "1.4.1h",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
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
                        "Giải thích kiểu trả về `NamedTuple` của `subset.itertuples()` (`us` C16).",
            },
            {
                  id: "u-1-3-1j",
                  unitCode: "1.4.1j",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Ngày giờ lịch với datetime & timedelta",
                  signature:
                        "datetime.date(2026, 1, 10) + timedelta(days=5)",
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
                  unitCode: "1.4.1c",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Mô-đun random & random.seed() (Ngẫu nhiên có tái lập)",
                  signature:
                        "random.seed(42) | random.uniform(a, b) | random.randint(a, b) | random.shuffle(xs)",
                  meaning: "**Vấn đề:** Khi xáo trộn dữ liệu hoặc tạo nhiễu ngẫu nhiên trong thí nghiệm, nếu mỗi lần chạy ra một dãy số khác nhau thì rất khó so sánh hoặc tái hiện lại kết quả cũ.\nModule chuẩn `random` dùng bộ sinh số giả ngẫu nhiên:\n- **`random.seed(42)`:** Đặt **hạt giống (seed)** khởi đầu; cùng một giá trị `seed`, mọi lần chạy lại đều sinh ra đúng chuỗi kết quả giống hệt nhau.\n- **`random.uniform(a, b)`:** trả về số thực ngẫu nhiên trong khoảng `[a, b]` (đầu mút `b` có thể gồm hoặc không tùy làm tròn số thực).\n- **`random.randint(a, b)`:** trả về số nguyên ngẫu nhiên trong `[a, b]` (**gồm cả hai đầu mút `a` và `b`**).\n- **`random.shuffle(xs)`:** xáo trộn danh sách **tại chỗ** (sửa trực tiếp `xs` và trả về `None`).",
                  why: "Bảo đảm thí nghiệm chạy lại ra đúng kết quả cũ (reproducibility) khi xáo trộn dữ liệu hoặc tăng cường mẫu ngẫu nhiên.",
                  dataMechanism:
                        "`random.seed(42)` cố định trạng thái khởi đầu của bộ sinh số; `random.shuffle(xs)` hoán đổi thứ tự `[1, 2, 3]` tại chỗ thành `[2, 1, 3]`, `round(random.uniform(0.8, 1.2), 2)` luôn cho `0.81`, và `random.randint(1, 5)` sinh số nguyên `3` trong đoạn `[1, 5]`.",
                  exampleFromNotebook:
                        'import random\nrandom.seed(42)\nxs = [1, 2, 3]\nrandom.shuffle(xs)\nprint(round(random.uniform(0.8, 1.2), 2), random.randint(1, 5), xs)',
                  exampleOutput: "0.81 3 [2, 1, 3]",
                  beginnerGotcha:
                        "`random.shuffle(xs)` sửa trực tiếp tại chỗ và trả về **`None`** (viết `xs = random.shuffle(xs)` sẽ mất hết dữ liệu!). `random.randint(0, 10)` **bao gồm cả `10`**, khác với `range(0, 10)`.",
                  realWorldLink:
                        "Mở khóa `random.seed`, `random.uniform`, `random.randint` (`us` C4, C11, C13).",
            },
            {
                  id: "u-1-3-1e",
                  unitCode: "1.4.1d",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Đo thời gian thực thi với mô-đun time",
                  signature:
                        "t0 = time.perf_counter() | elapsed = time.perf_counter() - t0 | ts = time.time()",
                  meaning: "**Vấn đề:** Khi tối ưu hóa một đoạn code hoặc vòng lặp huấn luyện, cảm giác \"nhanh hay chậm\" rất dễ sai; bạn cần đo chính xác đoạn code tốn bao nhiêu giây.\nModule chuẩn **`time`** cung cấp mốc thời gian:\n- **`time.perf_counter()`:** trả về bộ đếm thời gian độ phân giải cao (tính bằng giây), phù hợp nhất để **đo hiệu năng** một đoạn code qua phép hiệu `t1 - t0`.\n- **`time.time()`:** trả về thời gian đồng hồ hệ thống (số giây tính từ mốc 1970-01-01 UTC), thường dùng ghi dấu mốc thời điểm (`timestamp`), nhưng không ổn định bằng `perf_counter()` khi đo khoảng thời gian ngắn.",
                  why: "Đo thời lượng từng bước tiền xử lý hoặc từng epoch để phát hiện đoạn code nào đang làm chậm toàn chương trình.",
                  dataMechanism:
                        "`ts = time.time()` lấy mốc thời gian hệ thống hiện tại (`ts > 0`), còn `t0 = time.perf_counter()` và `time.perf_counter() - t0` đo thời lượng chạy `sum(range(1000))` (`elapsed >= 0`).",
                  exampleFromNotebook:
                        'import time\nts = time.time()\nt0 = time.perf_counter()\n_ = sum(range(1000))\nelapsed = time.perf_counter() - t0\nprint("ts > 0:", ts > 0, "| elapsed >= 0:", elapsed >= 0)',
                  exampleOutput: "ts > 0: True | elapsed >= 0: True",
                  beginnerGotcha:
                        "Không nên viết `time.sleep(...)` (dừng chờ) bên trong vòng lặp huấn luyện hay hàm `async` nếu không thực sự cần tạm dừng tiến trình; khi đo tốc độ code hãy ưu tiên `time.perf_counter()` thay vì `time.time()`.",
                  realWorldLink:
                        "Mở khóa `time.time()` đo thời lượng từng epoch trong vòng lặp huấn luyện (`us` C26).",
            },
            {
                  id: "u-1-3-1f",
                  unitCode: "1.4.1e",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kiểm soát cảnh báo với mô-đun warnings",
                  signature:
                        'warnings.warn("...") | warnings.filterwarnings("ignore") | warnings.simplefilter("ignore")',
                  meaning: '**Vấn đề:** Một số thư viện in ra hàng loạt dòng cảnh báo phụ (ví dụ báo hàm sắp đổi tên ở phiên bản sau) mà không làm dừng chương trình, làm trôi mất kết quả cần xem trên màn hình.\nModule chuẩn **`warnings`** quản lý luồng cảnh báo:\n- `warnings.warn("...")`: phát ra cảnh báo mà không dừng code như `raise`.\n- `warnings.filterwarnings("ignore")`: tắt hiển thị cảnh báo toàn cục.\n- `with warnings.catch_warnings(record=True) as caught:`: cô lập bộ lọc cảnh báo **tạm thời bên trong khối `with`** (thoát khối là tự khôi phục như cũ); tham số `record=True` yêu cầu ghi nhận các cảnh báo không bị lọc bỏ vào danh sách `caught`.\n- `warnings.simplefilter("ignore")`: thiết lập quy tắc lọc đơn giản (bỏ qua mọi cảnh báo với `"ignore"`, hoặc ghi nhận với `"always"`), thường dùng ngay bên trong khối `catch_warnings`.',
                  why: "Giữ bảng kết quả sạch sẽ khi chạy thử nghiệm nhiều lần nhưng vẫn không che mất cảnh báo ở phần code khác.",
                  dataMechanism:
                        'Trong khối `with warnings.catch_warnings(record=True) as caught:`, lệnh `warnings.simplefilter("ignore")` bỏ qua cảnh báo `"deprecated"` trước khi ghi nhận nên danh sách `caught` rỗng (`len(caught) == 0`).',
                  exampleFromNotebook:
                        'import warnings\nwith warnings.catch_warnings(record=True) as caught:\n    warnings.simplefilter("ignore")\n    warnings.warn("deprecated")\nprint("caught:", len(caught))',
                  exampleOutput: "caught: 0",
                  beginnerGotcha:
                        'Đừng lạm dụng `warnings.filterwarnings("ignore")` toàn cục ngay từ lúc đang viết code mới, vì nó có thể che mất cảnh báo quan trọng (như `SettingWithCopyWarning` của Pandas hoặc cảnh báo mất hội tụ của mô hình).',
                  realWorldLink:
                        "Mở khóa `warnings.filterwarnings(...)` ở đầu notebook thực nghiệm (`us` C4).",
            },
            {
                  id: "u-1-3-1d",
                  unitCode: "1.4.1f",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Biểu thức chính quy cơ bản với re (search, findall, sub)",
                  signature:
                        're.search(r"\\d+", s) | re.findall(r"\\d+", s) | re.sub(r"\\d+", "X", s)',
                  meaning: '**Vấn đề:** Khi tên file hay chuỗi văn bản có cấu trúc phức tạp (như `"fold3_sample42.wav"`), `.split("_")` thường bất tiện nếu định dạng thay đổi.\n**Biểu thức chính quy (Regex)** là ngôn ngữ mô tả **mẫu (pattern)** của chuỗi bằng ký hiệu đặc biệt (vd `\\d` khớp 1 chữ số `0-9`, `+` là lặp 1 lần trở lên nên `\\d+` khớp cả cụm số; `\\s+` khớp một hay nhiều khoảng trắng). Luôn viết chuỗi mẫu dạng **raw string `r"\\d+"`** để Python giữ nguyên dấu `\\` cho regex.\nModule chuẩn `re` có 3 hàm chính:\n- `re.search(pattern, s)`: tìm vị trí khớp **đầu tiên** (trả về đối tượng Match có `.group()`, hoặc `None` nếu không thấy).\n- `re.findall(pattern, s)`: trả về `list` chứa **mọi đoạn khớp**.\n- `re.sub(pattern, repl, s)`: thay thế mọi đoạn khớp bằng chuỗi `repl`.',
                  why: "Trích xuất số phiên bản, ID từ tên file phức tạp hoặc làm sạch ký tự nhiễu hàng loạt mà `.split()` thông thường khó xử lý.",
                  dataMechanism:
                        'Với `name = "fold3_sample42.wav"`: `m = re.search(r"\\d+", name)` tìm thấy cụm số đầu tiên nên `m.group()` trả `"3"`; `re.findall(r"\\d+", name)` trả `["3", "42"]`; `re.sub(r"\\d+", "X", name)` thay từng cụm chữ số bằng `"X"` tạo `"foldX_sampleX.wav"`.',
                  exampleFromNotebook:
                        'import re\nname = "fold3_sample42.wav"\nm = re.search(r"\\d+", name)\nfirst = m.group() if m is not None else ""\nnums = re.findall(r"\\d+", name)\nclean = re.sub(r"\\d+", "X", name)\nprint(first, nums, clean)',
                  exampleOutput: "3 ['3', '42'] foldX_sampleX.wav",
                  beginnerGotcha:
                        'Quên tiền tố raw string `r"..."` khiến Python hiểu nhầm dấu `\\` thành ký tự thoát chuỗi. Nếu `re.search(...)` không tìm thấy khớp nào, nó trả về `None` nên gọi thẳng `.group()` sẽ báo `AttributeError` — luôn kiểm tra `if m is not None:` trước.',
                  realWorldLink:
                        "Tách metadata từ tên file dữ liệu và làm sạch chuỗi văn bản thô trong pipeline thực chiến.",
            },
            {
                  id: "u-1-3-2",
                  unitCode: "1.4.2",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "itertools (chain, product, islice)",
                  signature:
                        "itertools.chain(a, b) | itertools.product(lrs, bsz) | itertools.islice(gen, 5)",
                  meaning: "Module chuẩn `itertools` chứa các công cụ ghép nối và cắt lọc trên **iterator** theo kiểu **lười** (tính từng phần tử một khi duyệt, dùng xong 1 lượt là cạn):\n- `chain(a, b)`: nối đuôi nhiều iterable thành **1 luồng liên tiếp** (không tạo `list` ghép `a + b` tốn RAM).\n- `product(a, b)`: sinh **tích Đề-các** (mọi cặp tổ hợp ghép từng phần tử của `a` với từng phần tử của `b`).\n- `islice(it, k)`: cắt lấy `k` phần tử đầu tiên của một iterator/generator bất kỳ (vì iterator không dùng được cú pháp cắt lát `it[:k]`).",
                  why: "Sinh lưới tổ hợp siêu tham số hoặc lấy `k` phần tử đầu của một generator lớn mà không phải chuyển toàn bộ sang `list` làm tràn RAM.",
                  dataMechanism:
                        "`product([0.01, 0.001], [16, 32])` sinh `2 × 2 = 4` cặp; `chain([1, 2], [3, 4])` nối thành `1, 2, 3, 4`; `islice(range(1000), 3)` chỉ lấy `0, 1, 2` rồi dừng ngay không duyệt 997 số còn lại.",
                  exampleFromNotebook:
                        "import itertools\ngrid = list(itertools.product([0.01, 0.001], [16, 32]))\njoined = list(itertools.chain([1, 2], [3, 4]))\nhead = list(itertools.islice(range(1000), 3))\nprint(len(grid), joined, head)",
                  exampleOutput: "4 [1, 2, 3, 4] [0, 1, 2]",
                  beginnerGotcha:
                        "Mọi hàm trong `itertools` trả về **iterator dùng 1 lần**: quên ép `list(...)` khi cần in hoặc duyệt lại nhiều lần sẽ thấy kết quả rỗng ở lần thứ hai.",
                  realWorldLink:
                        "Nền tảng Python cho lưới tìm kiếm siêu tham số (`GridSearchCV` ở `GĐ 6`) và xử lý luồng dữ liệu lớn.",
            },
            {
                  id: "u-1-3-1i",
                  unitCode: "1.4.2b",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Thao tác Tệp Hàng loạt (shutil) & Chạy Lệnh Ngoài (subprocess.run)",
                  signature:
                        "shutil.copy(src, dst) | shutil.rmtree(dir) | subprocess.run(cmd, capture_output=True, text=True, check=True)",
                  meaning: "`pathlib.Path` chỉ tạo/xóa từng file hoặc thư mục rỗng; để sao chép file, xóa nguyên cây thư mục hoặc gọi lệnh terminal khác từ bên trong script Python, ta dùng hai module chuẩn:\n- **`shutil`:** `shutil.copy(src, dst)` sao chép tệp; `shutil.rmtree(dir)` xóa cả thư mục lẫn mọi file/thư mục con bên trong (cẩn thận vì không vào Thùng rác!).\n- **`subprocess.run(args_list, capture_output=True, text=True, check=True)`:** Chạy một tiến trình con an toàn theo danh sách tham số (tránh lỗi chèn shell injection), gom kết quả chuỗi vào `res.stdout` (`text=True`), và tự ném `CalledProcessError` nếu lệnh thất bại (`check=True`).",
                  why: "Tự động hóa pipeline dọn thư mục cache, sao chép mô hình đã train và gọi công cụ dòng lệnh (`ffmpeg`, `git`, `pytest`) từ script Python.",
                  dataMechanism:
                        "`subprocess.run([sys.executable, \"-c\", \"print(2 + 3)\"], ...)` chạy một tiến trình Python con độc lập với trình thông dịch hiện tại (`sys.executable`), bắt output `'5'` vào `res.stdout`. Bên dưới, `shutil.copy(src, dst)` chép nội dung `'ok'` sang file mới `b.txt`.",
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
                  unitCode: "1.4.3",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "enum.Enum (Tập hằng số định danh an toàn)",
                  signature:
                        'class Split(Enum): TRAIN = "train"; VAL = "val" | Split.TRAIN.value',
                  meaning: '**Vấn đề:** Nếu dùng chuỗi rời rạc (gọi là *magic string*, vd `if mode == "train":`), chỉ cần gõ nhầm `"trian"` thì Python không báo lỗi cú pháp mà nhánh `if` bị sai âm thầm.\n**`enum.Enum`** định nghĩa một tập **hữu hạn, cố định** các hằng số có tên gọi rõ ràng. Mỗi thành viên (vd `Split.TRAIN`) có hai thuộc tính: `.name` (`"TRAIN"`) và `.value` (`"train"`). Gọi `Split("train")` tra cứu theo giá trị và trả về đúng đối tượng duy nhất `Split.TRAIN` (`mode is Split.TRAIN` là `True`; nếu truyền `"trian"` sẽ báo `ValueError` ngay lập tức!).',
                  why: "Ngăn lỗi gõ nhầm chuỗi rời rạc gây sai lệch âm thầm bằng cách bắt lỗi ngay khi giá trị không nằm trong tập hợp lệ.",
                  dataMechanism:
                        '`Split("train")` tra bảng giá trị hợp lệ và trả về chính đối tượng duy nhất `Split.TRAIN` (`mode is Split.TRAIN` là `True`), với `mode.name == "TRAIN"` và `mode.value == "train"`.',
                  exampleFromNotebook:
                        'from enum import Enum\nclass Split(Enum):\n    TRAIN = "train"\n    VAL = "val"\n    TEST = "test"\nmode = Split("train")\nprint(mode is Split.TRAIN, mode.name, mode.value)',
                  exampleOutput: "True TRAIN train",
                  beginnerGotcha:
                        'Ở `Enum` thường, phép so sánh `Split.TRAIN == "train"` trả về **`False`** vì khác kiểu (muốn so sánh với chuỗi gốc hãy đọc `Split.TRAIN.value`, hoặc dùng `IntEnum`, hay `StrEnum` có từ **Python 3.11+**). Không được phép gán lại giá trị cho thành viên `Enum` lúc chạy.',
                  realWorldLink:
                        "Chuẩn hóa trạng thái/tập chia dữ liệu và nhãn lớp theo chuẩn Python Intermediate.",
            },
            {
                  id: "u-1-3-3b",
                  unitCode: "1.4.3b",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Type Hints Hiện đại (Optional / | None, Callable, TypedDict & Literal)",
                  signature:
                        "x: int | None | fn: Callable[[int], str] | class Row(TypedDict) | Literal['train', 'val']",
                  meaning: "**Type Hints** ghi chú kiểu dữ liệu dự kiến cho biến, tham số và giá trị trả về (`-> T`) để người đọc và IDE hiểu rõ giao diện hàm:\n- **`T | None` / `A | B`:** cho phép giá trị thuộc kiểu `T` hoặc `None` (hoặc một trong hai kiểu `A`, `B`).\n- **`Callable[[Arg1, ...], Ret]`:** kiểu cho một hàm/callback truyền vào.\n- **`TypedDict` & `Literal[...]`:** `TypedDict` cố định tên khóa + kiểu giá trị của `dict`; `Literal['train', 'val']` giới hạn các giá trị hằng hợp lệ.",
                  why: "Đọc hiểu chữ ký hàm thực chiến của mọi thư viện hiện đại và chuẩn bị nền tảng khai báo trường cho `@dataclass`.",
                  dataMechanism:
                        "`repeat_tag(tag: str, times: int | None = None)` nhận `None` hoặc `int`; `apply_fn` có kiểu `Callable[[str], str]` kiểm chứng đúng cấu trúc callback; `Cfg` kế thừa `TypedDict` dùng như `dict` thường ở runtime (`mode='train'` khớp `Literal['train', 'val']`).",
                  exampleFromNotebook:
                        'from typing import Callable, Literal, TypedDict\nclass Cfg(TypedDict):\n    mode: Literal["train", "val"]\n    lr: float\ndef apply_fn(text: str, fn: Callable[[str], str], limit: int | None = None) -> str:\n    out = fn(text)\n    return out[:limit] if limit is not None else out\ncfg: Cfg = {"mode": "train", "lr": 1e-3}\nprint(apply_fn("audio_clip", str.upper, 5), cfg["mode"])',
                  exampleOutput: "AUDIO train",
                  beginnerGotcha:
                        "Python **không chặn hay ép kiểu** theo Type Hints lúc chạy (`f(\"abc\")` vẫn chạy dù ghi `x: int`). Chúng dùng để hỗ trợ IDE, `@dataclass` và công cụ kiểm tra tĩnh.",
                  advancedNote:
                        "Cú pháp gạch đứng `int | None` cần **Python 3.10+** (trên Python 3.9 trở xuống viết `Optional[int]` / `Union[A, B]` từ `typing`). Có thể kiểm tra Type Hints trước khi chạy bằng `mypy` hoặc `pyright`.",
                  realWorldLink:
                        "Đọc hiểu chữ ký API hiện đại (`typing`) và khai báo trường dữ liệu cho `@dataclass` ở bài sau.",
            },
            {
                  id: "u-1-3-4",
                  unitCode: "1.4.4",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "@dataclass & field(default_factory=...)",
                  signature:
                        "@dataclass class Config: tags: list[str] = field(default_factory=list)",
                  meaning: "**Vấn đề:** Khi viết một lớp chỉ để giữ vài thông số cấu hình, việc tự gõ lại `def __init__`, `def __repr__`, `def __eq__` rất dài và lặp lại.\n**`@dataclass`** (từ module `dataclasses`) đọc các trường có Type Hint bên trong `class` và **tự động sinh** `__init__`, `__repr__` và `__eq__`.\n**Mặc định mutable trong dataclass:** Khác với hàm thường (`def f(tags=[])` vốn hợp lệ nhưng dùng chung một `list` cho mọi lần gọi), `@dataclass` hiện đại **từ chối giá trị mặc định không hashable như `= []`** ngay lúc tạo lớp (báo `ValueError`) để chặn lỗi dùng chung bộ nhớ giữa các đối tượng. Phải dùng **`field(default_factory=list)`** để mỗi đối tượng mới gọi `list()` tạo một danh sách riêng.",
                  why: "Viết các lớp chứa dữ liệu/cấu hình cực gọn, dễ in log, dễ so sánh bằng `==` và tránh lỗi dùng chung danh sách mặc định.",
                  dataMechanism:
                        "`@dataclass` đọc `lr: float` và `folds: list[int]` rồi tự sinh `__init__`, `__repr__` và `__eq__`. Mỗi lần gọi `TrainConfig()`, `default_factory=list` tạo một list mới; nên `first.folds.append(1)` chỉ sửa `first` (`folds=[1]`), không ảnh hưởng `second` (`folds=[]`). Nhờ `__eq__` tự sinh so sánh từng trường, `TrainConfig() == second` là `True` còn `first == second` là `False`.",
                  exampleFromNotebook:
                        "from dataclasses import dataclass, field\n@dataclass\nclass TrainConfig:\n    lr: float = 1e-3\n    folds: list[int] = field(default_factory=list)\nfirst = TrainConfig()\nsecond = TrainConfig()\nfirst.folds.append(1)\nprint(first, second)\nprint(TrainConfig() == second, first == second)",
                  exampleOutput:
                        "TrainConfig(lr=0.001, folds=[1]) TrainConfig(lr=0.001, folds=[])\nTrue False",
                  beginnerGotcha:
                        "Viết trực tiếp `tags: list[str] = []` bên trong `@dataclass` sẽ văng `ValueError: mutable default ... is not allowed` ngay khi khai báo lớp — luôn bọc bằng `field(default_factory=list)` (hoặc `dict`, `set`).",
                  realWorldLink:
                        "Quản lý cấu hình `TrainConfig` sạch sẽ trong các dự án ML/DL thực chiến.",
            },
            {
                  id: "u-1-3-5",
                  unitCode: "1.4.5",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "logging (Ghi nhật ký phân cấp độ thay cho print)",
                  signature:
                        "logging.basicConfig(level=logging.INFO, format=...) | logging.info(...) | logging.warning(...)",
                  meaning: "**Vấn đề:** Dùng `print()` để theo dõi chương trình chạy lâu khiến bạn không tắt bớt thông tin chi tiết khi chạy thật, cũng không gắn được mức độ nghiêm trọng.\nModule **`logging`** cung cấp hệ thống ghi nhật ký với **5 cấp mức độ tăng dần**: `DEBUG < INFO < WARNING < ERROR < CRITICAL`.\n**Cơ chế ngưỡng lọc (`level`) & định dạng (`format`):** Bạn đặt ngưỡng tối thiểu qua `logging.basicConfig(level=...)`. Mọi thông báo có mức **từ ngưỡng đó trở lên** sẽ được định dạng theo mẫu (như `%(levelname)s:%(message)s` để in tên mức kèm nội dung) và ghi ra luồng `stderr`; mọi thông báo **thấp hơn ngưỡng** bị bỏ qua lặng lẽ.",
                  why: "Trong các script chạy nền hoặc pipeline huấn luyện nhiều giờ, `logging` giúp lọc mức độ chi tiết theo môi trường và dễ chuyển hướng ghi ra file.",
                  dataMechanism:
                        'Khi đặt `level=logging.INFO`, `logging.debug("Hidden detail")` (`DEBUG < INFO`) bị lọc bỏ không in; `logging.info("Training started")` (`INFO >= INFO`) và `logging.warning("High loss")` (`WARNING >= INFO`) đều được định dạng theo `"%(levelname)s:%(message)s"` và ghi ra luồng `stderr` (tách với `stdout` của `print()`).',
                  exampleFromNotebook:
                        'import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s:%(message)s")\nlogging.debug("Hidden detail")\nlogging.info("Training started")\nlogging.warning("High loss")',
                  exampleOutput: "INFO:Training started\nWARNING:High loss  # Mặc định ghi ra stderr",
                  beginnerGotcha:
                        "Mặc định ngưỡng ban đầu của `logging` là **`WARNING`** — nếu gọi `logging.info(...)` mà chưa gọi `logging.basicConfig(level=logging.INFO)` thì sẽ **không thấy dòng nào** được in ra! Gọi `basicConfig` lần 2 khi logger đã có handler cũng không có tác dụng.",
                  realWorldLink:
                        "Chuẩn Python Intermediate khi triển khai pipeline huấn luyện hoặc dịch vụ ML ra sản phẩm.",
            },
            {
                  id: "u-1-3-6",
                  unitCode: "1.4.6",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kiểm thử Tự động (unittest / pytest)",
                  signature:
                        'def test_fn(): assert clean(" a ") == "a" | pytest.approx(0.3) | assertAlmostEqual',
                  meaning: "**Vấn đề:** Một thay đổi nhỏ có thể vô tình làm hỏng tính năng khác (lỗi hồi quy), còn kiểm tra bằng mắt rất dễ sót.\n**Kiểm thử tự động:** Viết các hàm kiểm tra bằng `assert` (đã học ở GĐ 0): điều kiện đúng thì đi tiếp, sai thì phát sinh `AssertionError`. Mặc định, `pytest` tìm các hàm `test_*` trong các file `test_*.py`, còn `unittest` (có sẵn trong thư viện chuẩn) yêu cầu tạo lớp kế thừa `unittest.TestCase` và đặt các phương thức `test_*` bên trong.\n- **Kiểm tra số thực có dung sai:** Trong nhị phân máy tính, `0.1 + 0.2` bằng `0.30000000000000004` nên `0.1 + 0.2 == 0.3` là `False`. Trong `unittest.TestCase` dùng `self.assertAlmostEqual(a, b)` (hoặc `delta=1e-4`), còn trong `pytest` viết `assert 0.1 + 0.2 == pytest.approx(0.3, abs=1e-4)` (tham số `abs=` chỉ định sai số tuyệt đối cho phép).",
                  why: "Bảo đảm khi sửa hoặc tối ưu code ở một phần sẽ không vô tình phá hỏng chức năng đang chạy đúng ở phần khác.",
                  dataMechanism:
                        "`TestClean(unittest.TestCase)` định nghĩa phương thức `test_parse_prefix(self)`: kiểm tra 2 phép `self.assertEqual(...)` trên chuỗi rồi dùng `self.assertAlmostEqual(0.1 + 0.2, 0.3)` (tương đương vai trò `pytest.approx(0.3, abs=...)`), sau đó gọi `.debug()` chạy test case đó và in `Tests passed`.",
                  exampleFromNotebook:
                        'import unittest\ndef parse_prefix(raw):\n    return raw.split("-")[0].strip()\nclass TestClean(unittest.TestCase):\n    def test_parse_prefix(self):\n        self.assertEqual(parse_prefix(" MGR - Chief "), "MGR")\n        self.assertEqual(parse_prefix("ENG"), "ENG")\n        self.assertAlmostEqual(0.1 + 0.2, 0.3)\nTestClean("test_parse_prefix").debug()\nprint("Tests passed")',
                  exampleOutput: "Tests passed",
                  beginnerGotcha:
                        'So sánh số thực bằng `==` dễ trượt vì sai số dấu phẩy động (`0.1 + 0.2 == 0.3` là `False`), cần dùng `pytest.approx(0.3)` hoặc `assertAlmostEqual`. Nếu chỉ test ca "đẹp" mà bỏ qua đầu vào rỗng/sai kiểu, lỗi sẽ vẫn lọt vào sản phẩm.',
                  realWorldLink:
                        "Kiểm định tự động các hàm tiền xử lý dữ liệu và mô hình trong quy trình kỹ thuật phần mềm ML.",
            },
            {
                  id: "u-1-3-6b",
                  unitCode: "1.4.6b",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kiểm thử Nâng cao (assertRaises / pytest.raises, Parametrize, Fixture & Mock)",
                  signature:
                        "with self.assertRaises(ValueError): | @pytest.mark.parametrize(...) | @pytest.fixture | mock.patch",
                  meaning: "Khi kiểm thử hệ thống thật, ngoài kiểm tra đầu ra đúng, ta cần kiểm tra **hàm có ném đúng lỗi khi gặp dữ liệu xấu không**, chạy **nhiều ca đầu vào** không lặp code và **cô lập file/mạng giả lập**:\n- **Kiểm tra ngoại lệ (`assertRaises` / `pytest.raises`):** Bọc lệnh sai trong `with self.assertRaises(ValueError):` (hoặc `with pytest.raises(ValueError):` trong `pytest`) — test chỉ đạt khi lệnh bên trong **thực sự phát sinh đúng lỗi đó**.\n- **Chạy nhiều bộ test (`subTest` / `@pytest.mark.parametrize`):** Định nghĩa 1 hàm test rồi nạp bảng `[(input, expected), ...]` để kiểm tra hàng loạt ca biên mà không nhân bản hàm.\n- **Tài nguyên chuẩn bị sẵn & Giả lập (`@pytest.fixture`, `tmp_path`, `monkeypatch` / `unittest.mock.patch`):** Tạo dữ liệu dùng chung sạch cho từng test, thư mục tạm tự dọn dẹp và thay thế tạm thời hàm đọc mạng/biến môi trường lúc test.",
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
                  unitCode: "1.4.7",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "CLI Script với argparse (Tham số dòng lệnh)",
                  signature:
                        'parser.add_argument("--lr", type=float) | args = parser.parse_args()',
                  meaning: '**Vấn đề:** Viết cứng cấu hình trong code buộc bạn phải mở file sửa lại mỗi lần chạy thử nghiệm.\n- **`argparse.ArgumentParser()`:** đọc các cờ dòng lệnh như `--epochs 25 --eval-only`.\n- **`add_argument("--epochs", type=int, default=10)`:** khai báo cờ nhận giá trị và ép kiểu sang `int`.\n- **`add_argument("--eval-only", action="store_true")`:** khai báo cờ công tắc `True`/`False`, rồi lấy kết quả qua `parse_args()`.',
                  why: "Thử nhiều cấu hình huấn luyện từ dòng lệnh mà không phải sửa code nguồn bên trong script.",
                  dataMechanism:
                        'Khi truyền `["--epochs", "25", "--eval-only"]`, `parse_args` ép `"25"` qua `type=int` thành số `25` gán vào `args.epochs`, và thấy cờ `--eval-only` nên đặt `args.eval_only = True`.',
                  exampleFromNotebook:
                        'import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument("--epochs", type=int, default=10)\nparser.add_argument("--eval-only", action="store_true")\nargs = parser.parse_args(["--epochs", "25", "--eval-only"])\nprint(args.epochs, args.eval_only)',
                  exampleOutput: "25 True",
                  beginnerGotcha:
                        'Quên truyền `type=int` hoặc `type=float` trong `add_argument` khiến tham số nhận được mặc định là **`str`** (`"25"` chứ không phải `25`!). Với cờ bật/tắt boolean phải dùng `action="store_true"` — viết `type=bool` khiến `--flag False` vẫn thành `True` vì `"False"` là chuỗi khác rỗng!',
                  realWorldLink:
                        "Đưa code huấn luyện từ notebook sang script `.py` thực chiến chạy trên server/terminal (`GĐ 8`).",
            },
            {
                  id: "u-1-3-7b",
                  unitCode: "1.4.7b",
                  stageOrder: 1,
                  lessonGroup: "1.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Thanh tiến độ vòng lặp với tqdm",
                  signature:
                        'for item in tqdm(items, desc="Extract"): ...',
                  meaning: "**Vấn đề:** Khi script xử lý hàng nghìn tệp âm thanh hoặc ảnh, bạn không biết vòng lặp đã chạy được bao nhiêu phần trăm.\n- **`tqdm(iterable, desc=...)`** (thư viện ngoài cài bằng `pip install tqdm`): bọc quanh iterable để in thanh tiến độ theo thời gian thực.\n- **Không làm đổi dữ liệu:** vòng `for` vẫn nhận lại từng phần tử gốc bên trong `iterable`.",
                  why: "Theo dõi tiến độ và thời gian ước tính còn lại của các vòng lặp dài trong script và notebook.",
                  dataMechanism:
                        "Hàm bọc kiểu `tqdm(items)` duyệt từng phần tử trong `['a.wav', 'b.wav']`, cập nhật trạng thái tiến độ và trả nguyên `'a.wav'`, `'b.wav'` cho vòng `for`.",
                  exampleFromNotebook:
                        'def demo_tqdm(items, desc=""):\n    total = len(items)\n    for i, item in enumerate(items, 1):\n        print(f"{desc}: {i}/{total} -> {item}")\n        yield item\nres = [x for x in demo_tqdm(["a.wav", "b.wav"], desc="Extract")]\nprint(res)',
                  exampleOutput: "Extract: 1/2 -> a.wav\nExtract: 2/2 -> b.wav\n['a.wav', 'b.wav']",
                  beginnerGotcha:
                        "`tqdm` là gói thư viện ngoài (cài bằng `pip install tqdm`, không có sẵn trong thư viện chuẩn Python). Đừng bọc `tqdm` quanh một hàm sinh chưa biết trước độ dài nếu muốn thấy thanh phần trăm `%` (cần truyền `total=...`).",
                  realWorldLink:
                        "Mở khóa `tqdm(subset.itertuples(), desc=...)` trong các script trích xuất đặc trưng và vòng huấn luyện (`us` C16, C25).",
            },
            {
                  id: "u-1-5-1",
                  unitCode: "1.5.1",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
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
                  unitCode: "1.5.1b",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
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
                  unitCode: "1.5.2",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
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
                  prompt: "Đoạn code dưới đây in ra kết quả nào ở dòng cuối cùng?",
                  codeSnippet:
                        "x = 99\nvals = [x * 2 for x in range(3)]\nprint(x, vals)",
                  options: [
                        "2 [0, 1, 2]",
                        "2 [0, 2, 4]",
                        "99 [0, 2, 4]",
                        "99 [0, 1, 2]",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Biến `x` trong list comprehension Python 3 có phạm vi cục bộ riêng nên không làm thay đổi biến `x = 99` ở bên ngoài.",
            },
            {
                  id: "q-1-1-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-1-1"],
                  assesses: ["u-1-1-1"],
                  prompt: "Kết quả của comprehension kết hợp điều kiện trước `for` dưới đây là gì?",
                  codeSnippet:
                        "res = [v if v > 0 else 0 for v in [-3, 2, -1, 4]]\nprint(res)",
                  options: [
                        "[-3, 2, -1, 4]",
                        "SyntaxError",
                        "[2, 4]",
                        "[0, 2, 0, 4]",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Biểu thức ternary đứng trước `for` biến đổi mọi phần tử (giữ nguyên số dương và thay số âm thành `0`) chứ không lọc bỏ phần tử âm.",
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
                  prompt: "Thứ tự danh sách sau khi gọi `sorted` với `key=lambda` là gì?",
                  codeSnippet:
                        'items = [("cat", 0.6), ("dog", 0.9), ("bird", 0.8)]\nout = sorted(items, key=lambda x: x[1])\nprint([name for name, _ in out])',
                  options: [
                        "['cat', 'bird', 'dog']",
                        "['dog', 'bird', 'cat']",
                        "['bird', 'cat', 'dog']",
                        "['cat', 'dog', 'bird']",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`lambda x: x[1]` lấy phần tử số điểm (`0.6`, `0.9`, `0.8`) làm khóa sắp xếp tăng dần mặc định nên thứ tự là `cat`, `bird`, `dog`.",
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
                  prompt: "Kết quả in ra của đoạn code dùng `iter()` và `next()` dưới đây là gì?",
                  codeSnippet:
                        "it = iter([10, 20, 30])\nprint(next(it), list(it))",
                  options: [
                        "StopIteration",
                        "10 [10, 20, 30]",
                        "10 [20, 30]",
                        "30 []",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Lời gọi `next(it)` đẩy con trỏ của iterator qua phần tử đầu tiên `10` và trả về `10`; ngay sau đó `list(it)` tiếp tục lấy nốt các phần tử còn lại từ vị trí hiện tại nên cho `[20, 30]` (iterator không quay ngược lại đầu).",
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
                  prompt: "Kết quả in ra từ bẫy vòng lặp closure bên dưới là gì?",
                  codeSnippet:
                        "fns = [lambda: i for i in range(3)]\nprint([fn() for fn in fns])",
                  options: ["[2, 2, 2]", "[0, 0, 0]", "[3, 3, 3]", "[0, 1, 2]"],
                  correctIndex: 0,
                  explanation:
                        "Do late-binding, cả 3 `lambda` đều tra biến `i` tại thời điểm chạy hàm (sau khi vòng lặp đã xong với `i = 2`), nên trả về `[2, 2, 2]`.",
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
                  prerequisites: ["u-1-2-4"],
                  assesses: ["u-1-2-4"],
                  prompt: "Tác dụng chính của `@functools.wraps(fn)` khi viết decorator là gì?",
                  options: [
                        "Chuyển hàm được bọc thành một generator function chạy lười qua từng phần tử",
                        "Cho phép decorator tự động ghi toàn bộ kết quả hàm vào bộ nhớ cache",
                        "Giữ `__name__` và docstring gốc cho hàm wrapper",
                        "Tự động bắt mọi ngoại lệ bên trong hàm gốc và thử chạy lại từ đầu",
                  ],
                  correctIndex: 2,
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
                  codeSnippet:
                        "from functools import lru_cache\n@lru_cache(maxsize=32)\ndef total(seq): return sum(seq)",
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
                  prompt: "Hàm `@contextmanager` dưới đây gặp rủi ro gì khi khối lệnh bên trong `with` ném ra ngoại lệ?",
                  codeSnippet:
                        "@contextmanager\ndef open_res():\n    res = acquire()\n    yield res\n    res.close()",
                  options: [
                        "`res.close()` sẽ bị bỏ qua vì chưa bọc `try ... finally`",
                        "Từ khóa `yield` không trả về được giá trị cho biến đứng sau `as` trong `with`",
                        "Hàm gắn `@contextmanager` bắt buộc phải chứa ít nhất hai lệnh `yield` riêng",
                        "Lệnh `yield res` sẽ tự động đóng tài nguyên `res` hai lần liên tiếp nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi ngoại lệ văng ra tại `yield`, phần code phía sau nếu không đặt trong khối `finally:` sẽ bị bỏ qua không dọn dẹp tài nguyên.",
            },
            {
                  id: "q-1-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "trace",
                  prerequisites: ["u-1-3-1"],
                  assesses: ["u-1-3-1"],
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
                  prerequisites: ["u-1-3-2"],
                  assesses: ["u-1-3-2"],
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
                        'Thành viên `Enum` thường là một đối tượng riêng nên `== "train"` trả `False`, chỉ khi đọc `.value` (hoặc dùng `StrEnum`) mới bằng `"train"`.',
            },
            {
                  id: "q-1-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-4"],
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
                        "Chuỗi truyền vào `logging.info` bắt buộc chứa ký tự format phần trăm `%s`",
                        "Ngưỡng mặc định là `WARNING` nên bỏ qua `INFO`",
                        "Hàm `logging.info` chỉ ghi vào tệp tin chứ không bao giờ xuất ra màn hình",
                        "Bắt buộc phải gọi thêm hàm `logging.flush()` ngay sau mỗi lần ghi log ra console",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Root logger mặc định ở mức `WARNING`, vì vậy `INFO` và `DEBUG` đều bị lọc bỏ cho đến khi cấu hình `level=logging.INFO`.",
            },
            {
                  id: "q-1-3-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "confusable",
                  prerequisites: ["u-1-3-6"],
                  assesses: ["u-1-3-6"],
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
                  prompt: "Nếu chạy `python train.py --epochs 20` với khai báo bên dưới thì biến `args.epochs` có vấn đề gì?",
                  codeSnippet:
                        'parser.add_argument("--epochs", default=10)\nargs = parser.parse_args()',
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
                  prerequisites: ["u-1-4-1b"],
                  assesses: ["u-1-4-1b"],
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
                        "Method chaining luôn thực thi từ **trái sang phải** (`step1()` trước rồi mới gọi `.step2()` trên giá trị trả về của `step1()`).",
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
                  codeSnippet:
                        "import asyncio, time\nasync def job():\n    time.sleep(1)\n    return 1\nasync def main():\n    return await asyncio.gather(job(), job(), job())",
                  options: [
                        "Hàm `time.sleep(1)` chặn đồng bộ nên làm đóng băng toàn bộ event loop",
                        "`asyncio.gather` luôn chạy các tác vụ lần lượt nối tiếp nhau",
                        "Thiếu từ khóa `await` trước lệnh `return 1` bên trong hàm `job`",
                        "Cần bọc thêm `list(...)` quanh lời gọi `asyncio.gather(...)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`time.sleep(1)` khóa luồng duy nhất của event loop suốt 1 giây mỗi lần gọi; phải thay bằng `await asyncio.sleep(1)` mới nhường quyền chạy xen kẽ.",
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
                        "import random\nxs = [1, 2, 3, 4]\nshuffled = random.shuffle(xs)",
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
                  prerequisites: ["u-1-3-1b"],
                  assesses: ["u-1-3-1b"],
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
                  prompt: "Khi dùng `ProcessPoolExecutor` trên Windows để chạy song song hàm `heavy(n)` ở cấp mô-đun, vì sao bắt buộc đặt lời gọi trong khối `if __name__ == \"__main__\":` (và khi nào nên đổi sang `ThreadPoolExecutor`)?",
                  options: [
                        "Thiếu guard sẽ đẻ tiến trình vô hạn khi import lại; tác vụ chờ mạng/đĩa dùng `ThreadPoolExecutor` nhẹ hơn",
                        "Vì `if __name__ == \"__main__\":` giúp `ThreadPoolExecutor` tắt hẳn khóa GIL trên mọi nhân CPU vật lý",
                        "Vì `ProcessPoolExecutor` chỉ chạy được hàm `lambda` vô danh nếu người viết thiếu khối điều kiện `__main__`",
                        "Vì trên hệ điều hành Windows, `ThreadPoolExecutor` cũng tự động nhân bản tiến trình mới giống `ProcessPoolExecutor`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Windows dùng cơ chế `spawn` nên mỗi tiến trình con sẽ nạp lại file từ đầu; thiếu `if __name__ == \"__main__\":` sẽ tạo tiến trình đệ quy vô hạn. Với tác vụ chờ I/O (tải web, đọc nhiều tệp), `ThreadPoolExecutor` phù hợp và ít tốn RAM hơn.",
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
                  codeSnippet: "def make_mul(k):\n    def mul(x):\n        return x * k\n    return mul\ntimes3 = make_mul(3)\nprint(times3(5))",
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
                  codeSnippet: 'class Box:\n    def __str__(self): return "Hộp"\n    def __repr__(self): return "Box()"\nb = Box()\nprint(b, [b])',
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
                  prompt: "Để một container `MySeq` cho phép duyệt vòng `for x in seq:` **nhiều lượt độc lập** mà không bị cạn sau lượt đầu, `__iter__(self)` phải làm gì?",
                  options: [
                        "Trả về một đối tượng Iterator mới tách biệt cho mỗi lần gọi `__iter__`",
                        "Luôn viết `return self` và lưu con trỏ ngay trên `MySeq`",
                        "Trả về `None` để vòng `for` tự tạo lại biến đếm",
                        "Gọi `yield` cùng với `self.cur = 0` trong `__next__`",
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
                  codeSnippet: "from collections import deque\nq = deque([10, 20, 30], maxlen=3)\nq.append(40)\nprint(list(q))",
                  options: ["`[10, 20, 30]`", "`[10, 20, 40]`", "`[20, 30, 40]`", "`IndexError`"],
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
                  prompt: "Đoạn lệnh `warnings.filterwarnings(\"ignore\")` ở đầu notebook thực chất làm gì?",
                  options: [
                        "Ẩn các thông báo `Warning` chứ không tắt các `Exception` lỗi thật",
                        "Chặn toàn bộ `ValueError` và `KeyError` giúp notebook không bao giờ dừng vì lỗi",
                        "Biến mọi `print()` trong notebook thành log ghi xuống tệp trên ổ đĩa",
                        "Tự động nâng cấp mọi thư viện cũ lên phiên bản mới nhất khi nhập",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`warnings.filterwarnings(\"ignore\")` chỉ lọc hiển thị cảnh báo; các ngoại lệ thực sự (`Exception`) vẫn văng lỗi bình thường.",
            },
            {
                  id: "q-1-3-1d-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "spot_bug",
                  prerequisites: ["u-1-3-1d"],
                  assesses: ["u-1-3-1d"],
                  prompt: "Vì sao gọi ngay `re.search(r\"\\d+\", text).group()` rất dễ gây lỗi `AttributeError` trên dữ liệu thật?",
                  options: [
                        "Vì `re.search` trả về `list` nên không có phương thức `.group()`",
                        "Vì nếu chuỗi không có chữ số nào, `re.search` trả về `None` và `None.group()` báo lỗi",
                        "Vì `re.search` đòi hỏi chuỗi mẫu phải viết bằng f-string thay vì raw string `r\"...\"`",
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
                  prerequisites: ["u-1-3-3b"],
                  assesses: ["u-1-3-3b"],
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
                  prompt: "Khi gọi `subprocess.run([\"git\", \"status\"], capture_output=True, text=True, check=True)`, hai tham số `text=True` và `check=True` có tác dụng gì?",
                  options: [
                        "Gộp thư mục hiện tại vào file zip và chạy lệnh bên trong shell ẩn của hệ thống",
                        "Chạy lệnh ở chế độ nền và tự động bỏ qua mã thoát lỗi của hệ điều hành",
                        "Chỉ cho phép chạy các lệnh văn bản trên Windows, không chạy được trên Linux",
                        "Giải mã output về `str` và ném `CalledProcessError` nếu lệnh thất bại",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`text=True` trả `res.stdout` dạng `str` thay vì `bytes`, còn `check=True` bảo đảm phát hiện ngay khi tiến trình con trả mã thoát khác `0`.",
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
                  prerequisites: ["u-1-1-1b", "u-1-2-1", "u-1-3-1h", "u-1-3-4", "u-1-4-3e"],
                  assesses: ["u-1-3-1h", "u-1-3-4", "u-1-4-3e"],
                  prompt: "Đọc đoạn chương trình Python Intermediate tổng hợp (không gắn notebook) bên dưới. Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        "from collections import deque\nfrom dataclasses import dataclass\n\n@dataclass\nclass Job:\n    name: str\n    ms: int\n\nclass BatchStream:\n    def __init__(self, jobs):\n        self._q = deque(jobs, maxlen=2)\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if not self._q:\n            raise StopIteration\n        return self._q.popleft()\n\njobs = [Job(\"a\", 10), Job(\"b\", 25), Job(\"c\", 40)]\nstream = BatchStream(jobs)\ntotals = {j.name: j.ms for j in stream}\nprint(totals)",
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
                        'class Base:\n    pass\nclass A(Base): pass\nclass B(Base): pass\nclass C(A, B): pass\nclass Point:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __eq__(self, other): return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)\nprint(C.__mro__[1].__name__, Point(1, 2) == Point(1, 2))',
                  options: [
                        "`B False` (Python luôn ưu tiên lớp đứng cuối danh sách kế thừa)",
                        "`A True`",
                        "`Base False` (so sánh `==` luôn kiểm tra địa chỉ ô nhớ mặc định)",
                        "`C True` vì `C.__mro__[1]` luôn trỏ ngược lại chính lớp con",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Theo thứ tự phân giải phương thức `__mro__` (C3 Linearization), `C.__mro__` là `(C, A, B, Base, object)` nên phần tử index `1` là `A`; và `__eq__` so sánh theo cặp giá trị `(x, y)` nên trả `True`.",
            },
            {
                  id: "q-1-3-3b-types",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-3b"],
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
                  prerequisites: ["u-1-2-4"],
                  assesses: ["u-1-2-4"],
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
                  prerequisites: ["u-1-3-1"],
                  assesses: ["u-1-3-1"],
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
                  prerequisites: ["u-1-3-4"],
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
                  prerequisites: ["u-1-3-6"],
                  assesses: ["u-1-3-6"],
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
                  codeTemplate: "def outer():\n    ___BLANK___ ___BLANK___ sub()",
                  answer: "yield",
                  blanks: [
                        { id: "b1", answer: "yield", hint: "Từ khóa phát giá trị của generator" },
                        { id: "b2", answer: "from", hint: "Từ khóa ủy quyền tới iterable con" },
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
                        { id: "b1", answer: "__enter__", hint: "Chạy lúc bước vào khối with" },
                        { id: "b2", answer: "__exit__", hint: "Chạy lúc thoát khỏi khối with" },
                  ],
                  inputMode: "token-bank",
                  choices: ["__enter__", "__exit__", "__init__", "__call__", "__iter__"],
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
                  prompt: "Hoàn thiện phương thức cho đối tượng lặp `CounterSeq` và tín hiệu dừng của `CounterIter.__next__`:",
                  codeTemplate:
                        "class CounterSeq:\n    def ___BLANK___(self): return CounterIter(self.n)\nclass CounterIter:\n    def __next__(self):\n        if self.i >= self.n: raise ___BLANK___",
                  answer: "__iter__",
                  blanks: [
                        { id: "b1", answer: "__iter__", hint: "Phương thức trả về đối tượng iterator cho vòng for" },
                        { id: "b2", answer: "StopIteration", hint: "Ngoại lệ báo hiệu kết thúc lặp" },
                  ],
                  inputMode: "token-bank",
                  choices: ["__iter__", "StopIteration", "__next__", "__len__", "ValueError"],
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
                  prerequisites: ["u-1-3-1d"],
                  assesses: ["u-1-3-1d"],
                  prompt: "Trích xuất danh sách mọi cụm chữ số xuất hiện trong chuỗi tên tệp `name` bằng `re`:",
                  codeTemplate: 'import re\nnums = re.___BLANK___(r"\\d+", name)',
                  answer: "findall",
                  choices: ["findall", "search", "sub", "split"],
                  hint: "Hàm `re` trả về `list` chứa toàn bộ các đoạn khớp mẫu.",
                  explanation:
                        "`re.findall(r\"\\d+\", name)` trả về toàn bộ các chuỗi số tìm thấy dưới dạng `list[str]`.",
            },
            {
                  id: "fb-1-3-3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-3-3b"],
                  assesses: ["u-1-3-3b"],
                  prompt: "Khai báo hàm `load_cfg` trả về `dict[str, int]` hoặc `None` theo Type Hint Python 3.10+:",
                  codeTemplate: "def load_cfg(path: str) -> dict[str, int] ___BLANK___ None:",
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
                  prompt: "Xác nhận hàm `parse_pos(-1)` ném đúng ngoại lệ `ValueError` trong `unittest.TestCase`:",
                  codeTemplate: 'with self.___BLANK___(ValueError):\n    parse_pos("-1")',
                  answer: "assertRaises",
                  choices: ["assertRaises", "assertEqual", "assertAlmostEqual", "subTest"],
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
                  choices: ["__init__.py", "namedtuple", "shutil.copy", "defaultdict", "__main__.py"],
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
                  prerequisites: ["u-1-2-4"],
                  assesses: ["u-1-2-4"],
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
                  prompt: "Sắp xếp 4 dòng sau để dựng Dict Comprehension chuẩn hóa điểm trên tập hợp khóa hợp lệ rồi cộng tổng lười bằng Generator Expression:",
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
                  hint: "Import từ `collections` và `datetime` trước khi gọi `deque(..., maxlen=2)` và `timedelta(days=1)`.",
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
                        { label: "Lọc ngưỡng mặc định 50", callCode: 'passing_map([("An", 80), ("Binh", 45), ("Chi", 50)])', expected: { An: 80, Chi: 50 } },
                        { label: "Ngưỡng cao hơn", callCode: 'passing_map([("An", 80), ("Chi", 92)], 90)', expected: { Chi: 92 } },
                        { label: "Không ai đạt", callCode: 'passing_map([("An", 30)], 50)', expected: {} },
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
                        { label: "Nhiều đối số vị trí", callCode: "top_scaled(2, 3, 1, 5)", expected: [10, 6, 2] },
                        { label: "Không truyền nums nào", callCode: "top_scaled(10)", expected: [] },
                        { label: "Hệ số âm đảo thứ tự", callCode: "top_scaled(-1, 1, 4, 2)", expected: [-1, -2, -4] },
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
                        { label: "Nhân đôi cộng 1", callCode: "fn = make_affine(2, 1); fn(5)", expected: 11 },
                        { label: "Chỉ truyền scale", callCode: "fn = make_affine(3); fn(4)", expected: 12 },
                        { label: "Hai closure độc lập", callCode: "f1 = make_affine(2, 0); f2 = make_affine(10, -5); [f1(3), f2(3)]", expected: [6, 25] },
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
                  prerequisites: ["u-1-4-1", "u-1-4-1b"],
                  assesses: ["u-1-4-1", "u-1-4-1b"],
                  prompt: "Tạo lớp `Tracker`: `__init__(self)` khởi tạo `self.values = []`; phương thức `add(self, v)` thêm `v` vào `self.values` rồi `return self` (để chuỗi gọi được); phương thức `mean(self)` trả về trung bình cộng hoặc `0.0` nếu rỗng.",
                  starterCode:
                        "class Tracker:\n    def __init__(self):\n        self.values = []\n\n    def add(self, v):\n        pass\n\n    def mean(self):\n        pass\n",
                  solutionCode:
                        "class Tracker:\n    def __init__(self):\n        self.values = []\n\n    def add(self, v):\n        self.values.append(v)\n        return self\n\n    def mean(self):\n        if not self.values:\n            return 0.0\n        return sum(self.values) / len(self.values)\n",
                  testCases: [
                        { label: "Method chaining .add().add().mean()", callCode: "t = Tracker(); t.add(10).add(20).add(30).mean()", expected: 20.0 },
                        { label: "Tracker rỗng trả 0.0", callCode: "t = Tracker(); t.mean()", expected: 0.0 },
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
                        { label: "Đo độ dài qua len(w)", callCode: "w = Window([10, 20, 30]); len(w)", expected: 3 },
                        { label: "Lấy phần tử cuối qua w[-1]", callCode: "w = Window([10, 20, 30]); w[-1]", expected: 30 },
                        { label: "Window rỗng", callCode: "w = Window([]); len(w)", expected: 0 },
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
                        { label: "Xếp hạng 3 học viên", callCode: 'rank_names([{"name": "An", "score": 70}, {"name": "Binh", "score": 95}, {"name": "Chi", "score": 85}])', expected: ["Binh", "Chi", "An"] },
                        { label: "Danh sách rỗng", callCode: "rank_names([])", expected: [] },
                  ],
                  hint: 'Dùng `sorted(rows, key=lambda r: r["score"], reverse=True)` rồi trích `[r["name"] for r in ordered]`.',
                  explanation:
                        "`lambda r: r[\"score\"]` chỉ định khóa sắp xếp cho từng dictionary trong danh sách mà không làm thay đổi list `rows` gốc.",
            },
      ],
};
