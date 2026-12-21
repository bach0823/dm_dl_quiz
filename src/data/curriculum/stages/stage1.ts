import type { StageDataBundle } from "./types";

export const STAGE_1_BUNDLE: StageDataBundle = {
      stageOrder: 1,
      id: "stage_1_python_intermediate",
      topic: "python_intermediate",
      title: "Giai đoạn 1: Python Intermediate, OOP & Concurrency",
      description:
            "Comprehension, lambda, *args/**kwargs, Iterator/Generator, map/filter, Enclosing & Closures, Decorator, functools, contextlib, Enum, itertools, dataclass, logging, pytest, argparse/tqdm, OOP đầy đủ và Concurrency.",
      outcome: "Đọc vững mọi kỹ thuật Python Intermediate, lớp Dataset/Module OOP và xử lý song song thực chiến.",
      lessons: [
            {
                  groupCode: "1.1",
                  title: "Comprehension, lambda & Đóng/Bung Tham số (*args, **kwargs)",
                  subtitle: "Biểu thức comprehension & scope cục bộ, hàm lambda, sorted(key=...) và * / **.",
                  difficulty: "basic",
            },
            {
                  groupCode: "1.2",
                  title: "Iterator, Generator, Closures, Decorator, functools & contextlib",
                  subtitle: "iter/next/yield, map/filter, Enclosing/nonlocal/late-binding, @decorator, partial/lru_cache và @contextmanager.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.3",
                  title: "OOP Đầy đủ: Từ class & Kế thừa đến Magic Methods",
                  subtitle: "__init__/self, attr vs method, super().__init__(), __len__/__getitem__, @classmethod/@property.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.4",
                  title: "Mô-đun, Thư viện Chuẩn, Enum, dataclass, Logging, Kiểm thử & CLI",
                  subtitle: "__main__, collections, random/re, itertools, Enum, Type Hints/@dataclass, logging, pytest & argparse.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "1.5",
                  title: "[Mở rộng] Đồng thời & Bất đồng bộ (Thread, Process & Async)",
                  subtitle: "Phần mở rộng nâng cao: GIL, threading vs multiprocessing, concurrent.futures và asyncio.",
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
                  term: "List, Dict, Set Comprehension & Phạm vi cục bộ",
                  signature:
                        "[expr for x in xs if cond] | {k: v for k in ks} | {expr for x in xs}",
                  meaning: "**Vấn đề:** Muốn tạo một `list`, `dict` hoặc `set` mới từ dữ liệu có sẵn, cách viết thông thường phải khởi tạo biến rỗng (`res = []`), viết vòng `for`, rồi gọi `.append()` nhiều dòng.\n**Comprehension** là cú pháp viết gọn việc **lặp + lọc + biến đổi** thành **1 biểu thức duy nhất**:\n- **List comprehension** `[expr for x in xs]`: tạo `list` mới.\n- **Dict comprehension** `{k: v for x in xs}`: tạo `dict` với cặp `key: value`.\n- **Set comprehension** `{expr for x in xs}`: dùng ngoặc nhọn `{...}` nhưng **không có dấu `:`**, tự loại bỏ phần tử trùng lặp.\n\n**Hai vị trí của `if`:**\n- `if cond` đặt **cuối** (sau `for`): dùng để **lọc** — phần tử nào sai điều kiện bị bỏ qua.\n- `A if cond else B` đặt **trước `for`** (biểu thức 3 ngôi): giữ **mọi** phần tử, nhưng chọn `A` nếu đúng hoặc `B` nếu sai.",
                  why: "Giúp code khởi tạo, lọc và biến đổi dữ liệu ngắn gọn, đọc một lượt thấy ngay cấu trúc kết quả mà không cần biến tạm trung gian.",
                  dataMechanism:
                        "Python duyệt từng phần tử `x` trong `xs` từ trái sang phải trong một **phạm vi cục bộ (scope) riêng** của comprehension: biến `x` bên trong không ghi đè biến `x` cùng tên ở bên ngoài (khác với vòng `for` thường vốn làm rò rỉ `x` ra ngoài).",
                  exampleFromNotebook:
                        'x = 99\ncols = ["SEX", "MAR"]\ndict_values = {c: {} for c in cols}\nnums = [-2, 3, 5, 3]\npositive = [n * 10 for n in nums if n > 0]\nclamped = [n if n > 0 else 0 for n in nums]\nunique_pos = {n for n in nums if n > 0}\nprint(x, dict_values, positive, clamped, sorted(unique_pos))',
                  exampleOutput:
                        "99 {'SEX': {}, 'MAR': {}} [30, 50, 30] [0, 3, 5, 3] [3, 5]",
                  beginnerGotcha:
                        "1) Viết `{}` một mình là `dict` rỗng, không phải `set` rỗng (phải viết `set()`).\n2) Đặt `if` lọc ở cuối không đi kèm `else`, còn `A if cond else B` phải đặt **trước `for`** — đặt ngược vị trí sẽ báo `SyntaxError`.\n3) Không nên lồng quá 2 vòng `for` trong một comprehension vì rất khó đọc.",
                  realWorldLink:
                        "Mở khóa `dict_values = {column: {} for column in CODE_COLUMNS}` (`income` C8), `[kind for kind in kinds if not os.path.exists(...)]` (`us` C13) và `ablation_labels` (`us` C35).",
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
                  meaning: '**Vấn đề:** Khi sắp xếp danh sách các cặp như `[("siren", 0.74), ("dog_bark", 0.91)]`, `sorted(rows)` mặc định chỉ so sánh phần tử đầu (`"siren"` vs `"dog_bark"`). Muốn sắp xếp theo điểm số ở vị trí `item[1]`, ta cần truyền một **hàm quy tắc** vào tham số `key=` của `sorted()`.\n**Hàm vô danh (`lambda`)** là hàm ngắn 1 dòng không cần đặt tên bằng `def`: cú pháp `lambda tham_số: biểu_thức` nhận đầu vào, tính **duy nhất 1 biểu thức** và **tự động `return`** giá trị đó.',
                  why: "Truyền nhanh tiêu chí trích xuất khóa sắp xếp vào `sorted(..., key=...)` hoặc quy tắc ngắn cho các hàm nhận hàm khác làm tham số mà không phải tách `def` rườm rà.",
                  dataMechanism:
                        "Khi chạy `sorted(rows, key=fn)`: Python đi qua từng phần tử `item` trong `rows`, gọi `fn(item)` để lấy giá trị khóa đại diện, so sánh các khóa đó (tăng dần, hoặc giảm dần nếu `reverse=True`), rồi trả về một `list` mới gồm các phần tử gốc đã sắp xếp.",
                  exampleFromNotebook:
                        'f1_rows = [("siren", 0.74), ("dog_bark", 0.91), ("horn", 0.82)]\nranked = sorted(f1_rows, key=lambda item: item[1], reverse=True)\nprint(ranked)',
                  exampleOutput:
                        "[('dog_bark', 0.91), ('horn', 0.82), ('siren', 0.74)]",
                  beginnerGotcha:
                        "Thân `lambda` chỉ được phép chứa **1 biểu thức đơn**, tuyệt đối không đặt được câu lệnh như gán `=`, `for`, `try` hoặc từ khóa `return` bên trong (Python tự trả về kết quả biểu thức).",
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
                  term: "*args & **kwargs (lúc Định nghĩa vs lúc Gọi hàm)",
                  signature:
                        "def f(*args, **kwargs): ... | f(*pair_tuple) | plot(**cm_args)",
                  meaning: 'Trong Python có 2 cách truyền đối số vào hàm: **positional argument** (truyền theo thứ tự vị trí, vd `span(0.85, 1.15)`) và **keyword argument** (truyền theo tên `tên=giá_trị`, vd `draw(cmap="Blues")`).\n**Vấn đề:** Đôi khi bạn viết hàm nhận số lượng đối số tùy ý, hoặc đang có sẵn một `tuple`/`dict` chứa cấu hình và muốn đổ toàn bộ vào hàm khác.\nDấu `*` và `**` hoạt động theo **2 chiều ngược nhau**:\n- **Lúc định nghĩa (`def f(*args, **kwargs):`):** `*` **gom** mọi đối số vị trí thừa thành một `tuple` tên `args`; `**` **gom** mọi đối số có tên thừa thành một `dict` tên `kwargs`.\n- **Lúc gọi hàm (`f(*tup, **d)`):** `*` **bung** phần tử trong `tuple`/`list` thành các đối số vị trí rời; `**` **bung** từng cặp `key: value` trong `dict` thành các đối số `key=value`.',
                  why: "Giúp viết hàm bọc linh hoạt nhận mọi tham số và tái sử dụng một `dict` cấu hình dùng chung (`**cm_args`) hoặc cặp biên `tuple` (`*RANGE`) cho nhiều lần gọi hàm.",
                  dataMechanism:
                        'Với `bounds = (0.85, 1.15)`, `span(*bounds)` được Python bung thành `span(0.85, 1.15)` → `0.3` (làm tròn `round(..., 2)`). Với `cfg = {"cmap": "Blues"}`, `collect(1, 2, **cfg)` nhận `1, 2` vào `args = (1, 2)` và `"cmap": "Blues"` vào `kwargs = {"cmap": "Blues"}`.',
                  exampleFromNotebook:
                        'def span(low, high):\n    return high - low\nbounds = (0.85, 1.15)\ncfg = {"cmap": "Blues"}\ndef collect(*args, **kwargs): return args, kwargs\nprint(round(span(*bounds), 2), collect(1, 2, **cfg))',
                  exampleOutput: "0.3 ((1, 2), {'cmap': 'Blues'})",
                  beginnerGotcha:
                        'Nếu bung `**cfg` trong lời gọi mà lại truyền trùng một khóa ở ngoài (vd `draw(cmap="Reds", **cfg)` khi `cfg` cũng có `"cmap"`), Python lập tức báo `TypeError: got multiple values for keyword argument`.',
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
                  meaning: "**Khái niệm nền:**\n- **Iterable** là đối tượng có thể cung cấp một iterator, thường để duyệt các phần tử bằng `for`.\n- **Iterator** là đối tượng giữ vị trí hiện tại và cung cấp từng phần tử một.\n\n**Cơ chế:** `iter(xs)` yêu cầu iterator từ `xs`; với đối tượng tùy chỉnh (sẽ học chi tiết ở bài `1.3.3` về class và phương thức đặc biệt có hai dấu gạch dưới `__`), giao thức thông thường là `__iter__()` trả về iterator, còn iterator cung cấp phần tử qua `__next__()`. Mỗi `next(it)` gọi `__next__()` để lấy phần tử tiếp theo. Khi hết, `__next__()` báo bằng `StopIteration`; `next(it, default)` thay lỗi đó bằng `default`.",
                  why: "Vòng `for` của Python thực chất ngầm gọi `iter()` rồi lặp `next()` cho tới khi gặp `StopIteration`. Hiểu cơ chế này giúp bạn biết vì sao `enumerate`, `zip` hay luồng đọc file chỉ duyệt được 1 lần và giúp xử lý dữ liệu lớn mà không nạp hết vào RAM.",
                  dataMechanism:
                        'Với `it = iter([10, 20])`: `next(it)` lần 1 trả `10`; `next(it)` lần 2 trả `20`; `next(it, "done")` lần 3 thấy đã cạn nên trả `"done"` thay vì văng `StopIteration`.',
                  exampleFromNotebook:
                        'it = iter([10, 20])\nprint(next(it))\nprint(next(it))\nprint(next(it, "done"))',
                  exampleOutput: "10\n20\ndone",
                  beginnerGotcha:
                        "Mọi iterator chỉ chạy được **đúng 1 lượt**: duyệt hết 1 vòng `for` thì lần duyệt thứ 2 trên cùng `it` sẽ cho kết quả rỗng (`[]`).",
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
                  term: "Generator (yield) & Generator Expression",
                  signature:
                        "def gen(): yield val | (expr for x in xs if cond)",
                  meaning: "**Vấn đề:** Tự viết một lớp iterator hoàn chỉnh rất dài dòng. Python cung cấp **Generator** — hàm tự động tạo iterator chỉ bằng từ khóa `yield`.\n**Cơ chế `yield`:** Khác với `return` (trả giá trị và hủy toàn bộ hàm), khi gặp `yield`, hàm **tạm dừng**, trả ra 1 giá trị và **đóng băng toàn bộ biến cục bộ** tại dòng đó. Lần gọi `next()` tiếp theo, hàm chạy tiếp ngay sau `yield`.\n**Generator Expression:** Dùng ngoặc tròn `(...)` thay cho `[...]` (vd `(x for x in xs if x > 0)`) để tạo generator 1 dòng theo kiểu **tính lười (lazy)** — chỉ tính từng phần tử khi cần, không tạo `list` trung gian trong RAM.",
                  why: "Tính tổng điều kiện trên hàng triệu phần tử hoặc sinh dữ liệu theo lô (streaming) mà gần như không tốn thêm RAM.",
                  dataMechanism:
                        "Gọi `gen = count_up(3)` chưa chạy vòng `for` ngay mà chỉ trả về đối tượng generator đang chờ. `next(gen)` lần 1 chạy đến `yield 10` rồi dừng; `next(gen)` lần 2 chạy tiếp đến `yield 20` rồi dừng. Ở dòng 2, `sum(x for x in [-1, 4, 6] if x > 0)` lần lượt nhận `4` và `6` từ generator expression rồi cộng thành `10`.",
                  exampleFromNotebook:
                        "def count_up(n):\n    for i in range(1, n + 1):\n        yield i * 10\ngen = count_up(3)\nprint(next(gen), next(gen))\nprint(sum(x for x in [-1, 4, 6] if x > 0))",
                  exampleOutput: "10 20\n10",
                  beginnerGotcha:
                        "Cũng giống mọi iterator, generator chỉ tiêu thụ được **1 lần**; muốn duyệt lại từ đầu phải gọi lại hàm `count_up(3)`.",
                  realWorldLink:
                        "Mở khóa `sum(p.numel() for p in ... if p.requires_grad)` (`us` C23) và `model.parameters()` (`us` C26).",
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
                  meaning: "Thay vì tạo sẵn cả danh sách kết quả, `map` và `filter` trả về **iterator** xử lý từng phần tử theo yêu cầu:\n- `map(fn, xs)`: áp dụng hàm biến đổi `fn(x)` lên từng phần tử `x` của `xs`.\n- `filter(pred, xs)`: nhận một **predicate (`pred`)** — tức hàm kiểm tra trả về `True`/`False` — và chỉ giữ lại các phần tử khiến `pred(x)` đúng.",
                  why: "Kết nối nhiều bước biến đổi và lọc trên luồng dữ liệu lớn theo kiểu lười mà không cấp phát hàng loạt `list` trung gian.",
                  dataMechanism:
                        'Ở ví dụ dưới, `cleaned = map(...)` chưa chạy ngay; chỉ khi `list(filter(..., cleaned))` kéo từng phần tử thì `map` mới `.strip()` từng chuỗi (`" 2 "` → `"2"`), rồi `filter` kiểm tra `.isdigit()` để giữ `"1"`, `"2"`, `"4"` và loại `"bad"`.',
                  exampleFromNotebook:
                        'raw_nums = ["1", " 2 ", "bad", "4"]\ncleaned = map(lambda s: s.strip(), raw_nums)\ndigits_only = list(filter(lambda s: s.isdigit(), cleaned))\nprint(digits_only)',
                  exampleOutput: "['1', '2', '4']",
                  beginnerGotcha:
                        "`print(map(...))` chỉ hiện `<map object at 0x...>` chứ không hiện giá trị (phải bọc `list(...)` hoặc duyệt `for`). Vì là iterator nên chỉ duyệt hết được 1 lượt.",
                  realWorldLink:
                        "Nền tảng lập trình hàm Python Intermediate để đọc pipeline biến đổi dữ liệu.",
            },
            {
                  id: "u-1-2-3",
                  unitCode: "1.2.3",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Tầng Enclosing (LEGB), Closures (nonlocal) & Bẫy Late-Binding",
                  signature:
                        "LEGB | nonlocal count | [lambda i=i: i for i in range(3)]",
                  meaning: '**Phạm vi (Scope)** là vùng code nơi một tên biến tồn tại. Khi bạn dùng một tên biến trong hàm, Python tìm nó theo thứ tự **`LEGB`**: **L**ocal (trong hàm hiện tại) → **E**nclosing (trong hàm cha bao quanh) → **G**lobal (cấp file/module) → **B**uilt-in (có sẵn của Python như `len`, `print`).\n\n**Closure:** Khi hàm cha trả về hàm con rồi kết thúc, hàm con vẫn **nhớ và dùng được biến ở tầng Enclosing** của hàm cha.\n**`nonlocal`:** Nếu hàm con chỉ *đọc* biến cha thì được, nhưng nếu *gán lại* (`count += 1`), Python mặc định tưởng `count` là biến Local mới chưa khởi tạo và báo `UnboundLocalError`. Thêm `nonlocal count` để báo Python: *"Hãy sửa biến `count` của hàm cha"*.\n**Late-Binding:** Hàm con tìm giá trị biến ở tầng Enclosing vào **lúc được gọi**, không phải lúc được tạo.',
                  why: "Cho phép tạo bộ đếm trạng thái riêng tư hoặc hàm cấu hình động không cần biến toàn cục, đồng thời giải thích đúng nguyên lý để xây dựng Decorator ở bài kế tiếp.",
                  dataMechanism:
                        "`c = make_counter()` tạo `count = 0` riêng cho `c`; hai lần gọi `c()` tăng `count` lên `1` rồi `2`. Còn `[lambda: i for i in range(3)]` tạo 3 hàm cùng tra cứu chung biến `i` sau khi vòng `for` đã kết thúc ở `i = 2`, nên cả 3 đều trả `2`; thêm `i=i` (tham số mặc định) sẽ chụp cứng giá trị `0, 1, 2` ngay lúc tạo hàm.",
                  exampleFromNotebook:
                        "def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\nc = make_counter()\nlate = [lambda: i for i in range(3)]\nfixed = [lambda i=i: i for i in range(3)]\nprint(c(), c(), [f() for f in late], [f() for f in fixed])",
                  exampleOutput: "1 2 [2, 2, 2] [0, 1, 2]",
                  beginnerGotcha:
                        "**Bẫy late-binding closure trong vòng lặp:** `[lambda: i for i in range(3)]` tạo 3 hàm cùng trỏ vào biến `i` ở scope ngoài, nên gọi hàm nào cũng trả `2`! Sửa bằng cách khóa giá trị tức thời qua tham số mặc định: `[lambda i=i: i for i in range(3)]`.",
                  realWorldLink:
                        "Mở khóa cơ chế hoạt động bên trong Decorator, callback huấn luyện và các hàm factory.",
            },
            {
                  id: "u-1-2-4",
                  unitCode: "1.2.4",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Decorator (@, @functools.wraps)",
                  signature: "@decorator_fn | @functools.wraps(fn)",
                  meaning: "**Vấn đề:** Bạn có 10 hàm và muốn mọi hàm đều in log hoặc đo thời gian chạy trước khi thực thi. Sao chép `print(...)` vào cả 10 hàm rất rối và khó sửa.\n**Decorator** là một hàm nhận vào hàm gốc `fn`, tạo một hàm bọc `wrapper(*args, **kwargs)` bên trong (nhờ cơ chế closure nhớ `fn`), thêm logic trước/sau khi gọi `fn(*args, **kwargs)`, rồi trả về `wrapper`.\nCú pháp `@trace_call` đặt ngay trên `def square(x):` chỉ là cách viết gọn của lệnh: `square = trace_call(square)`.\n**`@functools.wraps(fn)`:** Vì `square` đã bị tráo thành `wrapper`, gắn `@functools.wraps(fn)` lên `wrapper` giúp sao chép lại `__name__` (tên hàm) và `__doc__` (docstring — chuỗi mô tả đặt ngay đầu hàm) của hàm gốc.",
                  why: "Gắn thêm hành vi dùng chung (ghi log, đo thời gian, tắt cơ chế tự động tính đạo hàm quanh hàm đánh giá) mà không làm rối code logic chính bên trong hàm.",
                  dataMechanism:
                        'Ngay lúc định nghĩa `def square(x):`, Python tự chạy `square = trace_call(square)`. Khi gọi `square(4)`, thực chất bạn đang gọi `wrapper(4)`: hàm in `"Calling: square"`, gọi `fn(4)` trả `16`, và nhờ `@functools.wraps(fn)` nên `square.__name__` vẫn là `"square"`.',
                  exampleFromNotebook:
                        'import functools\ndef trace_call(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        print("Calling:", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n@trace_call\ndef square(x): return x * x\nprint(square(4), square.__name__)',
                  exampleOutput: "Calling: square\n16 square",
                  beginnerGotcha:
                        'Quên `@functools.wraps(fn)` làm `square.__name__` biến thành `"wrapper"` và mất docstring gốc. Nếu decorator tự nhận đối số cấu hình (dạng `@repeat(3)`), bắt buộc viết **3 tầng hàm** lồng nhau.',
                  realWorldLink:
                        "Mở khóa trực tiếp `@torch.no_grad()` gắn trên hàm đánh giá mô hình (`us` C25).",
            },
            {
                  id: "u-1-2-5",
                  unitCode: "1.2.5",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "functools (partial & lru_cache)",
                  signature:
                        "functools.partial(fn, arg=val) | @functools.lru_cache(maxsize=128)",
                  meaning: "Module chuẩn `functools` cung cấp các công cụ nâng cao cho hàm:\n- **`partial(fn, ...)`:** Đóng băng sẵn một phần đối số của hàm `fn` để tạo ra hàm mới gọn hơn (vd cố định `base=16` cho `int`).\n- **`@lru_cache(maxsize=...)`:** Tự động **lưu bộ nhớ đệm (memoization/cache)** kết quả trả về ứng với từng bộ đối số đầu vào vào một bảng tra cứu nội bộ. Khi hàm được gọi lại với cùng đối số, Python trả ngay kết quả đã lưu thay vì tính lại (`LRU` = Least Recently Used, tự xóa mục cũ nhất khi đầy `maxsize`).",
                  why: "Tái sử dụng hàm tổng quát với bộ cấu hình mặc định cố định và tăng tốc hàng nghìn lần các hàm đệ quy hoặc tính toán lặp lại trùng đầu vào.",
                  dataMechanism:
                        '`parse_hex = partial(int, base=16)` tạo hàm mới gọi `int(s, base=16)`, nên `parse_hex("ff")` → `255`. Còn `@lru_cache(maxsize=64)` trên `fib(n)` giúp mỗi giá trị `fib(0)..fib(20)` chỉ tính đúng 1 lần thay vì tính lặp lại theo cấp số mũ, trả về `6765` tức thì.',
                  exampleFromNotebook:
                        'from functools import partial, lru_cache\nparse_hex = partial(int, base=16)\n@lru_cache(maxsize=64)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\nprint(parse_hex("ff"), fib(20))',
                  exampleOutput: "255 6765",
                  beginnerGotcha:
                        "Mọi tham số truyền vào hàm gắn `@lru_cache` **bắt buộc phải hashable** (`list` hoặc `dict` sẽ văng `TypeError: unhashable type`). Đặt `maxsize=None` trên luồng đầu vào luôn mới sẽ làm RAM tăng dần không giải phóng.",
                  realWorldLink:
                        "Chuẩn Python Intermediate dùng cho callback cấu hình sẵn và tối ưu hàm tiện ích.",
            },
            {
                  id: "u-1-2-6",
                  unitCode: "1.2.6",
                  stageOrder: 1,
                  lessonGroup: "1.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "contextlib (@contextmanager)",
                  signature:
                        "@contextmanager def ctx(): try: yield resource finally: cleanup()",
                  meaning: "**Khái niệm nền:** Khối `with ...:` dùng **Context Manager** (trình quản lý ngữ cảnh) để đảm bảo bước thiết lập luôn chạy khi vào khối và bước dọn dẹp (đóng file, nhả khóa) **luôn chạy khi thoát khối**, kể cả khi code bên trong gặp lỗi.\n**Vấn đề:** Viết một class có cặp hàm đặc biệt `__enter__` (chạy lúc vào `with`) và `__exit__` (chạy lúc thoát `with`, sẽ học ở bài `1.3.3b`) để làm context manager khá dài.\n**`@contextmanager`** (từ module `contextlib`) biến một hàm generator chứa **đúng 1 lệnh `yield`** thành context manager: phần code **trước `yield`** chạy lúc vào `with`, và phần trong **`finally:` sau `yield`** chạy lúc thoát `with`. Trong ví dụ, `time.time()` trả số giây từ mốc Unix; lấy hiệu giữa hai lần gọi để ước lượng thời gian đã trôi qua.",
                  why: "Viết nhanh công cụ đo thời gian khối lệnh hoặc đổi cấu hình tạm thời bằng vài dòng hàm thay vì phải tạo một class cài đủ `__enter__` / `__exit__`.",
                  dataMechanism:
                        'Khi vào `with measure("loop"):`, Python chạy phần trước `yield` để ghi mốc `t0 = time.time()`, tới `yield` thì tạm dừng giao quyền cho khối `sum(range(10000))` chạy; khi khối đó xong (hoặc văng lỗi), Python chạy vào `finally:` để in thời gian đã trôi qua.',
                  exampleFromNotebook:
                        'from contextlib import contextmanager\nimport time\n@contextmanager\ndef measure(label):\n    t0 = time.time()\n    try:\n        yield\n    finally:\n        print(f"{label}: {time.time() - t0:.4f}s")\nwith measure("loop"):\n    _ = sum(range(10000))',
                  exampleOutput: "loop: 0.0002s  # Số giây thực tế thay đổi tùy tốc độ máy",
                  beginnerGotcha:
                        "Quên bọc `yield` trong `try ... finally` khiến phần dọn dẹp bị bỏ qua khi khối `with` bên trong phát sinh lỗi! Nếu hàm `@contextmanager` không `yield` hoặc `yield` quá 1 lần sẽ báo `RuntimeError`.",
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
                  term: "class, object, __init__, self, attr vs method & Method Chaining",
                  signature:
                        "class Box: def __init__(self, n): self.n = n | obj.attr vs obj.method()",
                  meaning: "**Vấn đề:** Khi một thực thể có nhiều dữ liệu đi kèm nhiều thao tác (như một đường ống xử lý có danh sách `items` và hàm `add`), để biến rời rạc rất dễ nhầm lẫn.\n**Khái niệm cốt lõi:**\n- **`class`** là bản thiết kế (khuôn mẫu) mô tả dữ liệu và hành vi.\n- **`object` (instance)** là thể hiện cụ thể được đúc ra từ bản thiết kế đó.\n- **`__init__(self, ...)`** là phương thức khởi tạo tự chạy ngay khi bạn tạo đối tượng (`PipelineBox()`).\n- **`self`** là tham số bắt buộc đứng đầu mọi phương thức thường, đại diện cho **chính đối tượng đang được gọi**.\n- **Thuộc tính (`obj.attr`)** là biến dữ liệu gắn trên `self` (đọc **không có `()`**), còn **Phương thức (`obj.method()`)** là hàm gắn trên lớp (gọi **có `()`**).\n- **Method Chaining (`a.b().c()`):** Khi một phương thức kết thúc bằng `return self`, ta có thể gọi nối tiếp phương thức tiếp theo theo thứ tự **trái → phải**.",
                  why: "Gom dữ liệu và hành vi liên quan vào một khối rõ ràng, phân biệt dứt điểm giữa thuộc tính (không ngoặc) với phương thức (có ngoặc) và đọc hiểu chuỗi gọi nối tiếp.",
                  dataMechanism:
                        "Khi chạy `PipelineBox().add(10).add(20)`: 1) `PipelineBox()` tạo đối tượng mới và gọi `__init__` gán `self.items = []`; 2) `.add(10)` được Python dịch thành `PipelineBox.add(box, 10)`, thêm `10` và `return self`; 3) `.add(20)` tiếp tục chạy trên chính `self` đó, nên `box.items` là `[10, 20]`.",
                  exampleFromNotebook:
                        "class PipelineBox:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        self.items.append(x)\n        return self\nbox = PipelineBox().add(10).add(20)\nprint(box.items)",
                  exampleOutput: "[10, 20]",
                  beginnerGotcha:
                        "Quên tham số `self` đầu tiên trong khai báo method gây `TypeError: takes 1 positional argument but 2 were given`. Gắn nhầm ngoặc `()` vào sau thuộc tính dữ liệu gây `TypeError: 'list' object is not callable`.",
                  realWorldLink:
                        "Mở khóa đọc chuỗi `df.groupby(...).agg(...).reset_index()` (`income` C15), `torch.tensor(...).unsqueeze(0)` (`us` C9) và `ACSDataSource(...)` (`income` C5).",
            },
            {
                  id: "u-1-4-2",
                  unitCode: "1.3.2",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kế thừa (Inheritance), super().__init__() & Overriding (bool ← int)",
                  signature:
                        "class Child(Parent): def __init__(self): super().__init__()",
                  meaning: "**Vấn đề:** Nhiều lớp chia sẻ chung phần khung (thuộc tính, phương thức nền) và chỉ khác một phần logic riêng; chép lại code giữa các lớp sẽ rất khó bảo trì.\n- **Kế thừa (`class Child(Parent):`):** Lớp con (`Child`) tự động thừa hưởng toàn bộ thuộc tính và phương thức của lớp cha (`Parent`).\n- **`super().__init__(...)`:** Trong `__init__` của lớp con, lệnh này gọi lại `__init__` của lớp cha để khởi tạo phần dữ liệu nền trước khi lớp con thêm thuộc tính riêng.\n- **Ghi đè (Overriding):** Lớp con định nghĩa lại một phương thức trùng tên với lớp cha để thay thế hoặc mở rộng hành vi (có thể gọi `super().ten_method()` để kế thừa kết quả cũ rồi bổ sung thêm).\n*(Lưu ý thú vị: trong Python, kiểu `bool` thực chất là lớp con kế thừa từ `int`!)*",
                  why: "Tái sử dụng trọn vẹn phần khung có sẵn từ lớp nền của thư viện mà chỉ cần viết lại phần logic riêng biệt của bài toán.",
                  dataMechanism:
                        'Khi tạo `ScaleStep("norm", 2)`: `ScaleStep.__init__` gọi `super().__init__("norm")` để gán `self.name = "norm"`, rồi gán thêm `self.factor = 2`. Khi gọi `.run()`, Python chạy `ScaleStep.run`, trong đó `super().run()` trả `"Base:norm"` rồi ghép thêm `"*2"` thành `"Base:norm*2"`. Vì `bool` kế thừa `int`, `isinstance(True, int)` là `True`.',
                  exampleFromNotebook:
                        'class BaseStep:\n    def __init__(self, name):\n        self.name = name\n    def run(self): return f"Base:{self.name}"\nclass ScaleStep(BaseStep):\n    def __init__(self, name, factor):\n        super().__init__(name)\n        self.factor = factor\n    def run(self): return f"{super().run()}*{self.factor}"\nprint(ScaleStep("norm", 2).run(), isinstance(True, int))',
                  exampleOutput: "Base:norm*2 True",
                  beginnerGotcha:
                        "Ghi đè method ở lớp con sẽ che hoàn toàn method cùng tên của lớp cha trừ khi bạn chủ động gọi `super().ten_method()`. Cũng vì `bool` kế thừa từ `int` nên `True + True == 2`.",
                  realWorldLink:
                        "Mở khóa bắt buộc `super().__init__()` trong `CachedUrbanSoundDataset(Dataset)`, `ConvBlock(nn.Module)` và `UrbanSoundCNN(nn.Module)` (`us` C16, C22).",
            },
            {
                  id: "u-1-4-3",
                  unitCode: "1.3.3",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Magic Methods cho Tập hợp (__len__ & __getitem__)",
                  signature:
                        "len(obj) → __len__(self) | obj[i] → __getitem__(self, idx)",
                  meaning: "**Magic Methods (dunder methods)** là các phương thức tên dạng `__ten__` mà Python tự gọi khi dùng cú pháp chuẩn:\n- `len(obj)` gọi `obj.__len__()`; `obj[idx]` gọi `obj.__getitem__(idx)`.\n- `for x in obj:` thường lấy iterator qua `obj.__iter__()` rồi gọi `__next__()` lặp lại. Chỉ khi không có `__iter__`, Python còn hỗ trợ giao thức dãy cũ: gọi `obj.__getitem__(0)`, `obj.__getitem__(1)`... đến khi gặp `IndexError`.",
                  why: "`__len__` cung cấp kích thước và `__getitem__` cung cấp truy cập theo chỉ số; cặp này cũng hỗ trợ cách lặp kiểu dãy cũ. Với lớp iterable mới, nên cài giao thức `__iter__`/`__next__` thay vì dựa vào fallback đó.",
                  dataMechanism:
                        'Với `seq = MiniSequence(["a", "b"])`, `len(seq)` gọi `__len__()` và `seq[1]` gọi `__getitem__(1)` → `("b", 1)`. Vì lớp này không có `__iter__`, `list(seq)` minh họa fallback cũ: Python lần lượt gọi `__getitem__(0)`, `__getitem__(1)` rồi dừng ở `IndexError`.',
                  exampleFromNotebook:
                        'class MiniSequence:\n    def __init__(self, data): self.data = data\n    def __len__(self): return len(self.data)\n    def __getitem__(self, idx): return (self.data[idx], idx)\nseq = MiniSequence(["a", "b"])\nprint(len(seq), seq[1], list(seq))',
                  exampleOutput: "2 ('b', 1) [('a', 0), ('b', 1)]",
                  beginnerGotcha:
                        "Cài `__getitem__` nhưng quên `__len__` khiến `len(obj)` hoặc các trình tải dữ liệu cần tổng kích thước báo lỗi `TypeError`.",
                  realWorldLink:
                        "Mở khóa cài đặt `CachedUrbanSoundDataset.__len__` & `__getitem__` cho `DataLoader` (`us` C16).",
            },
            {
                  id: "u-1-4-3b",
                  unitCode: "1.3.3b",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Magic Methods Hiển thị, Gọi hàm & Ngữ cảnh (__str__, __repr__, __call__, __enter__/__exit__)",
                  signature:
                        "str(obj) → __str__ | repr(obj) → __repr__ | obj(x) → __call__ | with obj: → __enter__/__exit__",
                  meaning: "Ngoài tập hợp, Python còn dùng các magic method sau cho hành vi hiển thị, gọi hàm và khối `with`:\n- `__str__(self)`: trả về chuỗi dễ đọc cho người dùng cuối khi gọi `print(obj)` hoặc `str(obj)`.\n- `__repr__(self)`: trả về chuỗi mô tả kỹ thuật rõ ràng cho lập trình viên khi gọi `repr(obj)` (nếu lớp thiếu `__str__`, `print(obj)` tự dùng `__repr__`).\n- `__call__(self, x)`: biến đối tượng thành **callable** (gọi được như hàm), nên `obj(x)` chạy `obj.__call__(x)`.\n- `__enter__(self)` & `__exit__(self, exc_type, exc_val, exc_tb)`: giao thức gốc đằng sau khối `with obj:` — `__enter__` chạy lúc vào khối, `__exit__` luôn chạy lúc thoát khối.",
                  why: "Giúp đối tượng tự in thông tin dễ đọc khi debug, biến lớp cấu hình/biến đổi thành hàm gọi được (`obj(x)`), và quản lý tài nguyên an toàn qua `with`.",
                  dataMechanism:
                        '`print(s)` gọi `s.__str__()` → `"x3"`; `repr(s)` gọi `s.__repr__()` → `"Scaler(k=3)"`; `s(5)` gọi `s.__call__(5)` → `15`; khối `with s:` gọi `__enter__()` lúc vào và `__exit__(...)` lúc thoát.',
                  exampleFromNotebook:
                        'class Scaler:\n    def __init__(self, k): self.k = k\n    def __str__(self): return f"x{self.k}"\n    def __repr__(self): return f"Scaler(k={self.k})"\n    def __call__(self, x): return x * self.k\n    def __enter__(self):\n        print("enter")\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("exit")\nwith Scaler(3) as s:\n    print(str(s), repr(s), s(5))',
                  exampleOutput: "enter\nx3 Scaler(k=3) 15\nexit",
                  beginnerGotcha:
                        "Trong `__exit__(self, exc_type, exc_val, exc_tb)`, trả về `True` sẽ vô tình **nuốt mất ngoại lệ** xảy ra bên trong khối `with`. Nếu thiếu `__str__`, Python tự fallback sang `__repr__`.",
                  realWorldLink:
                        "Nền tảng cho các lớp Transform/Module gọi được như hàm (`transform(x)`, `model(x)`) ở GĐ 8.",
            },
            {
                  id: "u-1-4-4",
                  unitCode: "1.3.4",
                  stageOrder: 1,
                  lessonGroup: "1.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Đóng gói (quy ước _internal, name mangling __name) & @property",
                  signature:
                        "self._x | self.__x → _TenClass__x | @property def size(self):",
                  meaning: "**Đóng gói (encapsulation)** giúp biểu đạt giao diện dự định và giảm va chạm tên; dấu gạch dưới không tạo cơ chế bảo mật hay chặn truy cập.\n- **`_x` (1 gạch dưới):** Quy ước báo rằng tên này là chi tiết nội bộ; Python vẫn cho phép truy cập hoặc sửa nó.\n- **`__x` (2 gạch dưới):** Kích hoạt **name mangling** — trong lớp `TenClass`, Python đổi tên thành `self._TenClass__x` để giảm nguy cơ vô tình va chạm với tên ở lớp con, không phải để tạo thuộc tính riêng tư tuyệt đối.\n- **`@property`:** Cho phép đọc kết quả của một phương thức như thuộc tính (`b.count`, không có `()`). Thuộc tính chỉ đọc khi không có setter; có thể cho phép gán bằng cách định nghĩa `@count.setter`.",
                  why: "Làm rõ quy ước về dữ liệu nội bộ, giảm va chạm tên giữa lớp cha/con và tạo giao diện thuộc tính gọn gàng.",
                  dataMechanism:
                        "Khi đọc `b.count`, Python chạy phương thức property và trả về `len(self._items)` = `3`. Thuộc tính `self.__tag` bên trong lớp `Box` bị Python đổi tên thành `b._Box__tag` (name mangling). Ví dụ này không khai báo setter nên `b.count = 5` gây `AttributeError`; một property có `@count.setter` thì có thể nhận phép gán đó.",
                  exampleFromNotebook:
                        'class Box:\n    def __init__(self, items):\n        self._items = items\n        self.__tag = "v1"\n    @property\n    def count(self): return len(self._items)\nb = Box([1, 2, 3])\nprint(b.count, b._Box__tag)',
                  exampleOutput: "3 v1",
                  beginnerGotcha:
                        "Gọi `b.count()` có dấu ngoặc tròn sẽ báo `TypeError: 'int' object is not callable` vì `@property` đã tự gọi hàm và trả thẳng giá trị.",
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
                  meaning: "Các phương thức bình thường bạn vừa học được gọi từ **một đối tượng cụ thể** (`box.add()`), và Python truyền đối tượng đó vào tham số `self`. **Class method** thì khác: nó được gọi trực tiếp từ **chính lớp** (`Box.empty()`), và Python truyền chính lớp đó vào tham số `cls`. Công dụng phổ biến nhất là làm **factory method** — tạo ra một đối tượng mới của lớp từ bộ tham số khác với `__init__` (bằng `return cls(...)`). Class method được đánh dấu bằng decorator `@classmethod`.",
                  why: "Giúp khởi tạo đối tượng linh hoạt theo nhiều nguồn đầu vào (từ `dict`, từ file JSON, hoặc cấu hình rỗng mặc định) mà không làm rối `__init__`.",
                  dataMechanism:
                        'Gọi `Config.from_dict({"lr": 0.001, "epochs": 30})` → Python truyền `cls = Config` → `cls(0.001, 30)` thực thi đúng bằng `Config(0.001, 30)` → trả về một thể hiện `Config` mới.',
                  exampleFromNotebook:
                        'class Config:\n    def __init__(self, lr, epochs):\n        self.lr, self.epochs = lr, epochs\n    @classmethod\n    def from_dict(cls, d):\n        return cls(d["lr"], d["epochs"])\ncfg = Config.from_dict({"lr": 0.001, "epochs": 30})\nprint(cfg.lr, cfg.epochs)',
                  exampleOutput: "0.001 30",
                  beginnerGotcha:
                        "Quên tham số đầu `cls` hoặc gọi `self` bên trong `@classmethod` sẽ gây `TypeError` lệch số đối số; đồng thời trong factory method nên gọi `cls(...)` thay vì gõ cứng tên lớp để lớp con kế thừa vẫn trả đúng kiểu lớp con.",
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
                  meaning: "So sánh cả **3 loại phương thức** trong một `class`:\n1. **Phương thức thường:** nhận `self` (đối tượng cụ thể), dùng khi cần đọc/sửa dữ liệu của đối tượng.\n2. **`@classmethod`:** nhận `cls` (chính lớp đó), dùng khi cần tạo đối tượng mới hoặc thao tác cấp lớp.\n3. **`@staticmethod`:** là một hàm tiện ích bình thường đặt gọn bên trong lớp — nó **không nhận `self`** và cũng **không nhận `cls`**. Có thể gọi qua tên lớp (`Sample.is_valid_sr(22050)`) hoặc qua đối tượng với cùng kết quả.",
                  why: "Gom các hàm kiểm tra/tính toán liên quan trực tiếp đến lớp vào cùng một chỗ cho gọn cấu trúc, thay vì để trôi nổi ngoài module.",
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
                  id: "u-1-3-1",
                  unitCode: "1.4.1",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: 'Module, import & if __name__ == "__main__":',
                  signature:
                        'import pkg as alias | from mod import fn | if __name__ == "__main__":',
                  meaning: 'Mỗi file `.py` là một **module**. Khi file `A.py` chạy lệnh `import helper`, Python **thực thi toàn bộ file `helper.py` từ trên xuống dưới một lần** để tạo các hàm/class bên trong.\n**Vấn đề:** Nếu trong `helper.py` bạn có viết đoạn code chạy thử ở cấp ngoài cùng (như `print(...)` hoặc chạy huấn luyện), nó sẽ bị tự động chạy luôn lúc bị `import`!\n**Cơ chế `__name__`:** Python tự gán biến đặc biệt `__name__` cho mỗi file: khi file bị `import` bởi file khác, `__name__` bằng tên file (`"helper"`); **chỉ khi bạn chạy trực tiếp** `python helper.py` thì `__name__` mới bằng chuỗi `"__main__"`. Nhờ `if __name__ == "__main__":`, phần code chạy thử chỉ kích hoạt khi chạy trực tiếp.',
                  why: "Cho phép tách hàm dùng chung sang file khác mà không tự động kích hoạt chạy phần mã thử nghiệm khi được `import`.",
                  dataMechanism:
                        'Chạy `python train.py` → trong `train.py`: `__name__ == "__main__"` (khối `if` được chạy); trong `helper.py` được `train.py` import: `__name__ == "helper"` (khối `if` bị bỏ qua).',
                  exampleFromNotebook:
                        'def helper():\n    return "ok"\nif __name__ == "__main__":\n    print(helper())',
                  exampleOutput: "ok",
                  beginnerGotcha:
                        "Tránh để hai file import vòng nhau (`A` import `B` và `B` lại import `A`) vì dễ gây `ImportError` do module chưa khởi tạo xong.",
                  realWorldLink:
                        "Cấu trúc chuẩn của mọi script Python thực chiến và lệnh `import ... as ...` ở đầu 2 notebook.",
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
                  meaning: "**Vấn đề:** Với `dict` thường, khi đếm tần suất hoặc gom nhóm phần tử vào danh sách theo khóa (`groups[k].append(x)`), bạn luôn phải viết `if k not in groups: groups[k] = []` trước để tránh lỗi `KeyError`.\nModule chuẩn `collections` giải quyết gọn hai bài toán này:\n- **`Counter(iterable)`:** Tạo bảng đếm tự động dạng `phần_tử → số_lần_xuất_hiện`.\n- **`defaultdict(hàm_tạo)`:** Nhận vào một **hàm tạo giá trị mặc định** (như `list`, `int`, `set` — truyền tên hàm không ngoặc `()`). Khi bạn truy cập khóa chưa tồn tại, nó tự gọi `hàm_tạo()` (vd `list()` → `[]`) để tạo giá trị mặc định thay vì báo `KeyError`.",
                  why: "Đếm nhanh phân phối nhãn lớp và gom nhóm dữ liệu theo khóa mà không phải kiểm tra `if key not in d:` thủ công.",
                  dataMechanism:
                        '`Counter(["dog", "siren", "dog"])` duyệt dãy và đếm `"dog": 2, "siren": 1`. Với `groups = defaultdict(list)`, `groups["fold1"]` chưa có nên tự gọi `list()` tạo `[]`, sau đó `.append("a.wav")` cho `{"fold1": ["a.wav"]}`.',
                  exampleFromNotebook:
                        'from collections import Counter, defaultdict\ncounts = Counter(["dog", "siren", "dog"])\ngroups = defaultdict(list)\ngroups["fold1"].append("a.wav")\nprint(counts["dog"], dict(groups))',
                  exampleOutput: "2 {'fold1': ['a.wav']}",
                  beginnerGotcha:
                        'Truy cập đọc thử `d["missing"]` trên `defaultdict(list)` cũng sẽ **tự động chèn thêm khóa `"missing": []`** vào bên trong từ điển (nếu chỉ muốn kiểm tra không chèn, dùng `.get("missing")`).',
                  realWorldLink:
                        "Gom nhóm mẫu theo fold và thống kê tần suất nhãn ở các bước khám phá dữ liệu.",
            },
            {
                  id: "u-1-3-1c",
                  unitCode: "1.4.1c",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "random, time & warnings (Tái lập ngẫu nhiên, Đo thời gian & Lọc cảnh báo)",
                  signature:
                        'random.seed(42) | random.uniform(a, b) | random.shuffle(xs) | time.time() | warnings.filterwarnings("ignore")',
                  meaning: '- **`random`:** Bộ sinh số giả ngẫu nhiên (`uniform(a, b)` trả số thực trong `[a, b]`, `randint(a, b)` trả số nguyên trong `[a, b]`, `shuffle(xs)` xáo trộn danh sách **tại chỗ** — sửa trực tiếp `xs` và trả về `None`).\n- **`random.seed(42)`:** Đặt **hạt giống (seed)** khởi đầu cho bộ sinh ngẫu nhiên; cùng một `seed`, mọi lần chạy lại đều sinh ra đúng chuỗi số giống hệt nhau.\n- **`time.time()`:** Trả về số giây tính từ mốc thời gian chuẩn (Unix epoch), dùng trừ `time.time() - t0` để đo thời lượng chạy.\n- **`warnings.filterwarnings("ignore")`:** Tắt các thông báo cảnh báo phụ không làm dừng chương trình.',
                  why: "Bảo đảm thí nghiệm chạy lại ra đúng kết quả cũ (reproducibility), đo tốc độ từng bước xử lý và giữ màn hình log gọn gàng.",
                  dataMechanism:
                        "`random.seed(42)` cố định trạng thái ban đầu của bộ sinh số; `random.shuffle(xs)` hoán đổi thứ tự `[1, 2, 3]` thành `[2, 1, 3]` ngay trên `xs`, và `round(random.uniform(0.8, 1.2), 2)` luôn cho `0.81`.",
                  exampleFromNotebook:
                        'import random, time, warnings\nwarnings.filterwarnings("ignore")\nrandom.seed(42)\nt0 = time.time()\nxs = [1, 2, 3]\nrandom.shuffle(xs)\nprint(round(random.uniform(0.8, 1.2), 2), xs, time.time() >= t0)',
                  exampleOutput: "0.81 [2, 1, 3] True",
                  beginnerGotcha:
                        "`random.shuffle(xs)` sửa trực tiếp tại chỗ và trả về **`None`** (viết `xs = random.shuffle(xs)` sẽ mất hết dữ liệu!). `random.randint(0, 10)` **bao gồm cả `10`**, khác với `range(0, 10)`.",
                  realWorldLink:
                        "Mở khóa `warnings.filterwarnings(...)`, `random.seed/uniform/randint`, `time.time()` (`us` C4, C11, C13, C26).",
            },
            {
                  id: "u-1-3-1d",
                  unitCode: "1.4.1d",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Biểu thức chính quy cơ bản với re (search, findall, sub)",
                  signature:
                        "re.search(pattern, s) | re.findall(pattern, s) | re.sub(pattern, repl, s)",
                  meaning: "**Biểu thức chính quy (Regex)** là ngôn ngữ mô tả **mẫu (pattern)** của chuỗi bằng ký hiệu đặc biệt (vd `\\d` khớp 1 chữ số `0-9`, `+` nghĩa là lặp 1 lần trở lên nên `\\d+` khớp cả cụm số; `\\s+` khớp một hoặc nhiều khoảng trắng).\nModule chuẩn `re` cung cấp 3 hàm chính:\n- `re.search(pattern, s)`: tìm vị trí khớp **đầu tiên** (trả về đối tượng Match có `.group()`, hoặc `None` nếu không thấy).\n- `re.findall(pattern, s)`: trả về `list` chứa **mọi đoạn khớp**.\n- `re.sub(pattern, repl, s)`: thay thế mọi đoạn khớp bằng chuỗi `repl`.",
                  why: "Trích xuất số phiên bản, ID từ tên file phức tạp hoặc làm sạch ký tự nhiễu hàng loạt mà `.split()` thông thường khó xử lý.",
                  dataMechanism:
                        'Với `name = "fold3_sample42.wav"`: `re.search(r"\\d+", name).group()` lấy cụm đầu tiên `"3"`; `re.findall(r"\\d+", name)` trả `["3", "42"]`. `re.sub(r"\\d+", "X", name)` thay từng cụm chữ số bằng `"X"`, tạo `"foldX_sampleX.wav"`.',
                  exampleFromNotebook:
                        'import re\nname = "fold3_sample42.wav"\nfirst = re.search(r"\\d+", name).group()\nnums = re.findall(r"\\d+", name)\nclean = re.sub(r"\\d+", "X", name)\nprint(first, nums, clean)',
                  exampleOutput: "3 ['3', '42'] foldX_sampleX.wav",
                  beginnerGotcha:
                        'Luôn viết raw string `r"\\d+"` thay vì `"\\d+"` để Python không hiểu nhầm dấu `\\` thành ký tự thoát chuỗi. Nếu `re.search(...)` không tìm thấy khớp nào, nó trả về `None` nên gọi thẳng `.group()` sẽ báo `AttributeError` — luôn kiểm tra `if m is not None:` trước khi gọi `m.group()`.',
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
                  meaning: "Module `itertools` chứa các công cụ thao tác trên **iterator** theo kiểu **lười** (tính từng phần tử một khi duyệt, dùng xong 1 lượt là cạn):\n- `chain(a, b)`: nối đuôi nhiều iterable thành **1 luồng liên tiếp** (không tạo `list` ghép `a + b` tốn RAM).\n- `product(a, b)`: sinh **tích Đề-các** (mọi cặp tổ hợp ghép từng phần tử của `a` với từng phần tử của `b`).\n- `islice(it, k)`: cắt lấy `k` phần tử đầu tiên của một iterator/generator bất kỳ (vì iterator không dùng được cú pháp `it[:k]`).",
                  why: "Sinh lưới tổ hợp tham số hoặc lấy `k` phần tử đầu của một generator lớn mà không phải chuyển toàn bộ sang `list` làm tràn RAM.",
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
                  id: "u-1-3-3",
                  unitCode: "1.4.3",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "enum.Enum (Tập hằng số định danh an toàn)",
                  signature:
                        'class Split(Enum): TRAIN = "train"; VAL = "val" | Split.TRAIN.value',
                  meaning: '**Vấn đề:** Nếu dùng chuỗi rời rạc (gọi là *magic string*, vd `if mode == "train":`), chỉ cần gõ nhầm `"trian"` thì Python không báo lỗi cú pháp mà nhánh `if` bị sai âm thầm.\n**`enum.Enum`** định nghĩa một tập **hữu hạn, cố định** các hằng số có tên gọi rõ ràng. Mỗi thành viên (vd `Split.TRAIN`) có hai thuộc tính: `.name` (`"TRAIN"`) và `.value` (`"train"`). Gọi `Split("train")` sẽ tra cứu theo giá trị và trả về đúng hằng số `Split.TRAIN` (nếu truyền `"trian"` sẽ báo `ValueError` ngay lập tức!).',
                  why: "Ngăn lỗi gõ nhầm chuỗi rời rạc gây sai lệch âm thầm bằng cách bắt lỗi ngay khi giá trị không nằm trong tập hợp lệ.",
                  dataMechanism:
                        '`Split("train")` tra bảng giá trị hợp lệ và trả về chính đối tượng duy nhất `Split.TRAIN` (`mode is Split.TRAIN` là `True`), với `mode.name == "TRAIN"` và `mode.value == "train"`.',
                  exampleFromNotebook:
                        'from enum import Enum\nclass Split(Enum):\n    TRAIN = "train"\n    VAL = "val"\n    TEST = "test"\nmode = Split("train")\nprint(mode is Split.TRAIN, mode.name, mode.value)',
                  exampleOutput: "True TRAIN train",
                  beginnerGotcha:
                        'Ở `Enum` thường, phép so sánh `Split.TRAIN == "train"` trả về **`False`** vì khác kiểu (chỉ khi kế thừa `IntEnum` hoặc `StrEnum` mới so sánh bằng trực tiếp với `int`/`str` gốc). Không được phép gán lại giá trị cho thành viên `Enum` lúc chạy.',
                  realWorldLink:
                        "Chuẩn hóa trạng thái/tập chia dữ liệu và nhãn lớp theo chuẩn Python Intermediate.",
            },
            {
                  id: "u-1-3-4",
                  unitCode: "1.4.4",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Type Hints & @dataclass (field(default_factory=...))",
                  signature:
                        "def f(x: int) -> list[str]: | @dataclass class Config: tags: list[str] = field(default_factory=list)",
                  meaning: "- **Type hints** (`x: int`, `-> list[str]`) ghi chú kiểu dự kiến để người đọc và công cụ hiểu chữ ký; Python không tự kiểm tra chúng khi chạy.\n- **`@dataclass`** tự sinh các phương thức thông dụng như `__init__`, `__repr__` và `__eq__` cho lớp lưu dữ liệu.\n- **Mặc định mutable khác nhau ở hàm và dataclass:** `def f(tags=[])` hợp lệ nhưng dùng lại cùng list mặc định ở mọi lần gọi. Từ Python 3.11, `@dataclass` từ chối giá trị mặc định không hashable như `[]` ngay khi tạo lớp (`ValueError`), thay vì chia sẻ list. `field(default_factory=list)` gọi `list()` riêng cho mỗi instance.",
                  why: "Đọc chữ ký hàm phức tạp biết ngay cấu trúc kỳ vọng mà không phải đọc hết thân hàm, đồng thời viết lớp cấu hình cực gọn và tránh lỗi dùng chung bộ nhớ.",
                  dataMechanism:
                        "`@dataclass` tạo `__init__` và `__repr__` từ các trường đã khai báo. Mỗi lần khởi tạo `TrainConfig()`, `default_factory=list` gọi `list()` để tạo list mới; thêm phần tử vào `first.folds` không làm đổi `second.folds`.",
                  exampleFromNotebook:
                        "from dataclasses import dataclass, field\n@dataclass\nclass TrainConfig:\n    lr: float = 1e-3\n    folds: list[int] = field(default_factory=list)\nfirst = TrainConfig()\nsecond = TrainConfig()\nfirst.folds.append(1)\nprint(first, second)",
                  exampleOutput:
                        "TrainConfig(lr=0.001, folds=[1]) TrainConfig(lr=0.001, folds=[])",
                  beginnerGotcha:
                        'Type hints không ép kiểu hay tự xác thực dữ liệu lúc chạy (`f("abc")` vẫn có thể được gọi dù `x: int`). Với dataclass hiện đại, giá trị mặc định không hashable như `[]` bị từ chối; đây khác với tham số mặc định mutable của hàm, vốn được tái sử dụng. Dùng `field(default_factory=list)` cho mỗi instance một list mới.',
                  realWorldLink:
                        "Đọc hiểu chữ ký API thư viện chuẩn và quản lý cấu hình `TrainConfig` sạch sẽ trong dự án ML/DL.",
            },
            {
                  id: "u-1-3-5",
                  unitCode: "1.4.5",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "logging (Ghi nhật ký phân cấp độ thay cho print)",
                  signature:
                        "logging.basicConfig(level=logging.INFO, format=...) | logging.info(...) | logging.warning(...)",
                  meaning: "**Vấn đề:** Dùng `print()` để theo dõi chương trình chạy lâu khiến bạn không tắt bớt thông tin chi tiết khi chạy thật, cũng không tự gắn mức độ nghiêm trọng.\nModule **`logging`** cung cấp hệ thống ghi nhật ký với **5 cấp mức độ tăng dần**: `DEBUG < INFO < WARNING < ERROR < CRITICAL`.\n**Cơ chế ngưỡng lọc (`level`):** Bạn đặt một ngưỡng tối thiểu qua `logging.basicConfig(level=...)`. Mọi thông báo có mức **từ ngưỡng đó trở lên** sẽ được in ra; mọi thông báo **thấp hơn ngưỡng** sẽ bị bỏ qua lặng lẽ.",
                  why: "Trong các script chạy nền hoặc pipeline huấn luyện nhiều giờ, `logging` giúp lọc mức độ chi tiết theo môi trường và dễ dàng chuyển hướng ghi ra file.",
                  dataMechanism:
                        'Khi đặt `level=logging.INFO`, `logging.debug("Hidden detail")` (mức `DEBUG < INFO`) bị lọc bỏ không in; `logging.info("Training started")` (mức `INFO >= INFO`) được xuất theo mẫu `"%(levelname)s:%(message)s"` ra luồng `stderr` (luồng thông báo lỗi/nhật ký, tách với `stdout` của `print()`) thành `INFO:Training started`.',
                  exampleFromNotebook:
                        'import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s:%(message)s")\nlogging.debug("Hidden detail")\nlogging.info("Training started")',
                  exampleOutput: "INFO:Training started  # Mặc định ghi ra stderr",
                  beginnerGotcha:
                        "Mặc định ngưỡng ban đầu của `logging` là **`WARNING`** — nếu gọi `logging.info(...)` mà chưa gọi `logging.basicConfig(level=logging.INFO)` thì sẽ **không thấy dòng nào** được in ra! Gọi `basicConfig` lần 2 khi logger đã có handler cũng không có tác dụng.",
                  realWorldLink:
                        "Chuẩn Python Intermediate khi triển khai pipeline huấn luyện hoặc dịch vụ ML ra sản phẩm.",
            },
            {
                  id: "u-1-3-6",
                  unitCode: "1.4.6",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "Kiểm thử Tự động (unittest / pytest)",
                  signature:
                        'def test_fn(): assert clean(" a ") == "a" | pytest.approx(0.3)',
                  meaning: "**Vấn đề:** Một thay đổi có thể vô tình làm hỏng tính năng khác (lỗi hồi quy), còn kiểm tra bằng mắt dễ sót.\n**Kiểm thử tự động:** Viết các hàm kiểm tra bằng `assert`: điều kiện đúng thì đi tiếp, sai thì phát sinh `AssertionError`. Mặc định, `pytest` tìm các hàm `test_*` trong các file `test_*.py`. `unittest` discovery thường tìm các lớp con của `unittest.TestCase` và chạy những method `test_*` trong đó; hai trình chạy không tìm cùng một kiểu hàm.",
                  why: "Bảo đảm khi sửa hoặc tối ưu code ở một phần sẽ không vô tình phá hỏng chức năng đang chạy đúng ở phần khác.",
                  dataMechanism:
                        "Đoạn ví dụ gọi trực tiếp hàm pytest-style `test_parse_prefix()` để chạy độc lập và in kết quả; nếu lưu trong file `test_*.py`, pytest sẽ tự tìm hàm đó. `unittest` discovery cần một lớp `TestCase` với method `test_*`.",
                  exampleFromNotebook:
                        'def parse_prefix(raw):\n    return raw.split("-")[0].strip()\ndef test_parse_prefix():\n    assert parse_prefix(" MGR - Chief ") == "MGR"\n    assert parse_prefix("ENG") == "ENG"\ntest_parse_prefix()\nprint("Tests passed")',
                  exampleOutput: "Tests passed",
                  beginnerGotcha:
                        'So sánh số thực bằng `==` dễ trượt vì sai số dấu phẩy động (`0.1 + 0.2 == 0.3` là `False`!), bắt buộc dùng `pytest.approx(0.3)` hoặc `assertAlmostEqual`. Nếu chỉ test ca "đẹp" mà bỏ qua đầu vào rỗng/sai kiểu, lỗi sẽ vẫn lọt vào sản phẩm.',
                  realWorldLink:
                        "Kiểm định tự động các hàm tiền xử lý dữ liệu và mô hình trong quy trình kỹ thuật phần mềm ML.",
            },
            {
                  id: "u-1-3-7",
                  unitCode: "1.4.7",
                  stageOrder: 1,
                  lessonGroup: "1.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  term: "CLI Script với argparse (Tham số dòng lệnh)",
                  signature:
                        'parser.add_argument("--lr", type=float) | args = parser.parse_args()',
                  meaning: '**CLI (Command-Line Interface)** là cách chạy chương trình từ terminal kèm các **cờ (flag)** cấu hình như `python train.py --epochs 25 --eval-only`.\n`argparse.ArgumentParser()` là bộ phân tích dòng lệnh dựng sẵn của Python:\n- `add_argument("--epochs", type=int, default=10)`: khai báo cờ nhận giá trị và tự ép kiểu sang `int` (mặc định `10` nếu không truyền).\n- `add_argument("--eval-only", action="store_true")`: khai báo cờ dạng công tắc bật/tắt (có cờ thì `True`, vắng cờ thì `False`).\n- `parse_args()`: đọc danh sách chuỗi từ dòng lệnh (hoặc truyền thẳng list `["--epochs", "25", ...]` để thử nghiệm) và gói vào đối tượng `args`.\n*(Ghi chú script `.py`: thư viện ngoài `tqdm(iterable, desc=...)` thường được bọc quanh vòng `for` để hiện thanh tiến độ mà vẫn trả về từng phần tử gốc.)*',
                  why: "Thử nhiều cấu hình huấn luyện từ dòng lệnh mà không phải mở file sửa code cứng, đồng thời theo dõi tiến độ chạy vòng lặp dài.",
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
                  id: "u-1-5-1",
                  unitCode: "1.5.1",
                  stageOrder: 1,
                  lessonGroup: "1.5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "python_intermediate",
                  term: "Đồng thời I/O vs CPU (GIL, threading, multiprocessing, concurrent.futures)",
                  signature:
                        "with ThreadPoolExecutor(max_workers=4) as ex: ex.map(fn, items) | ProcessPoolExecutor",
                  meaning: "**Khái niệm nền:**\n- **Thread (Luồng):** nhiều luồng chạy chung 1 bộ nhớ RAM trong cùng 1 chương trình (tạo rất nhẹ, chia sẻ biến trực tiếp).\n- **Process (Tiến trình):** mỗi tiến trình là một chương trình Python độc lập có bộ nhớ RAM riêng.\n- **GIL (Global Interpreter Lock):** khóa bảo vệ của `CPython` (trình thông dịch Python chuẩn phổ biến nhất) chỉ cho phép **tối đa 1 thread chạy mã Python** tại cùng một thời điểm.\n\n**Chọn công cụ đúng loại tác vụ:**\n- **Tác vụ chờ I/O** (đọc file, gọi mạng): khi một thread đang chờ ổ cứng/mạng, nó nhả GIL cho thread khác chạy → dùng **`ThreadPoolExecutor`** (`threading`) rất hiệu quả.\n- **Tác vụ nặng CPU thuần Python** (tính toán liên tục): các thread tranh nhau 1 GIL nên không nhanh hơn → dùng **`ProcessPoolExecutor`** (`multiprocessing`) để mỗi nhân CPU chạy một tiến trình có GIL riêng (trừ các thư viện C như NumPy/PyTorch tự nhả GIL).",
                  why: "Đọc hàng nghìn file hoặc chạy nhiều tác vụ song song trên nhiều nhân CPU giúp giảm thời gian chuẩn bị dữ liệu nhiều lần.",
                  dataMechanism:
                        "`with ThreadPoolExecutor(max_workers=2) as ex:` tạo nhóm 2 luồng; `ex.map(double, [1, 2, 3, 4])` phân phát 4 số cho 2 luồng tính song song và gom kết quả đúng theo thứ tự đầu vào `[2, 4, 6, 8]`, sau đó khối `with` tự động dọn dẹp luồng.",
                  exampleFromNotebook:
                        'from concurrent.futures import ThreadPoolExecutor\ndef double(x): return x * 2\nif __name__ == "__main__":\n    with ThreadPoolExecutor(max_workers=2) as ex:\n        res = list(ex.map(double, [1, 2, 3, 4]))\n    print(res)',
                  exampleOutput: "[2, 4, 6, 8]",
                  beginnerGotcha:
                        'Khi dùng `multiprocessing` / `ProcessPoolExecutor` trên Windows, **bắt buộc đặt mã gọi bên trong `if __name__ == "__main__":`**, nếu không mỗi tiến trình con lại import chạy lại từ đầu và tự đẻ tiến trình vô hạn (`RuntimeError`). Chia sẻ biến mutable trong `threading` thiếu `Lock` (khóa tránh 2 luồng sửa cùng lúc) dễ gây **race condition** (lỗi kết quả sai do hai luồng tranh nhau đọc/ghi cùng biến).',
                  realWorldLink:
                        "Mở khóa hiểu tham số `num_workers` song song hóa đọc batch trong `DataLoader` (`GĐ 8`) và pipeline file lớn.",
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
                  meaning: "**Vấn đề:** Tạo hàng trăm thread để chờ hàng trăm kết nối mạng vẫn tốn nhiều RAM và chi phí chuyển đổi ngữ cảnh.\n**Lập trình bất đồng bộ (`asyncio`)** chạy xen kẽ nhiều tác vụ chờ I/O trên **chỉ 1 luồng** nhờ:\n- **Coroutine (`async def`):** Hàm có khả năng tạm dừng giữa chừng và tiếp tục lại sau (gọi `task(1)` chỉ tạo ra đối tượng coroutine, chưa chạy ngay).\n- **Event Loop (Vòng lặp sự kiện):** Bộ điều phối duy nhất (khởi động bằng `asyncio.run(...)`) luân phiên cho các coroutine chạy.\n- **`await`:** Điểm tạm dừng — khi một coroutine gặp `await` (vd chờ mạng hoặc `await asyncio.sleep(...)`), nó chủ động **nhường quyền** cho event loop chạy coroutine khác thay vì đứng im chờ.\n- **`asyncio.gather(c1, c2)`:** Gom nhiều coroutine để chạy xen kẽ đồng thời và trả về danh sách kết quả theo đúng thứ tự.",
                  why: "Phục vụ gọi đồng thời hàng trăm yêu cầu mạng/API hoặc triển khai dịch vụ suy luận mô hình với lượng RAM cực nhỏ.",
                  dataMechanism:
                        "`asyncio.run(main())` khởi động event loop chạy `main()`. `asyncio.gather(task(1), task(2))` bắt đầu `task(1)`; khi `task(1)` chạm `await asyncio.sleep(0.01)` và nhường quyền, event loop lập tức chạy `task(2)` tới `await`, rồi nhận kết quả `[10, 20]` khi cả hai xong.",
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
                  prerequisites: ["u-1-1-3"],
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
                  prerequisites: ["u-1-2-3"],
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
                  prerequisites: ["u-1-2-3"],
                  prompt: "Đoạn closure dưới đây lỗi `UnboundLocalError` vì lý do nào?",
                  codeSnippet:
                        "def make():\n    n = 0\n    def inc():\n        n += 1\n        return n\n    return inc\nmake()()",
                  options: [
                        "Toán tử `+=` không hoạt động trên biến số nguyên của Python",
                        "Hàm con `inc` chưa khai báo `nonlocal n` trước khi gán lại `n += 1`",
                        "Biến `n` phải đặt ở ngoài hàm `make` theo từ khóa `global`",
                        "Không được phép trả về một hàm từ bên trong hàm khác",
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
                  prompt: "Tác dụng chính của `@functools.wraps(fn)` khi viết decorator là gì?",
                  options: [
                        "Chuyển hàm được bọc thành hàm generator chạy lười qua từng phần tử",
                        "Cho phép decorator tự động ghi kết quả hàm vào bộ nhớ cache",
                        "Giữ nguyên `__name__` và docstring gốc của hàm được bọc sang hàm wrapper",
                        "Tự động bắt mọi ngoại lệ bên trong hàm gốc và thử chạy lại",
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
                  prerequisites: ["u-1-2-5"],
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
                  prompt: "Hàm `@contextmanager` dưới đây gặp rủi ro gì khi khối lệnh bên trong `with` ném ra ngoại lệ?",
                  codeSnippet:
                        "@contextmanager\ndef open_res():\n    res = acquire()\n    yield res\n    res.close()",
                  options: [
                        "`res.close()` sẽ bị bỏ qua vì `yield` chưa bọc trong `try ... finally`",
                        "Từ khóa `yield` không trả về được giá trị cho biến đứng sau `as`",
                        "Hàm gắn `@contextmanager` bắt buộc phải chứa ít nhất hai lệnh `yield`",
                        "Lệnh `yield res` sẽ tự động đóng tài nguyên `res` hai lần liên tiếp",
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
                  prompt: "Định nghĩa `@dataclass` dưới đây gây lỗi gì lúc khai báo class?",
                  codeSnippet:
                        "from dataclasses import dataclass\n@dataclass\nclass Exp:\n    tags: list[str] = []",
                  options: [
                        "`ValueError`: thuộc tính mutable phải dùng `field(default_factory=list)`",
                        "`TypeError`: Python không cho phép ghi type hint `list[str]` ở lớp",
                        "`SyntaxError`: `@dataclass` không cho phép gán sẵn giá trị mặc định",
                        "Không có lỗi nào xảy ra, mỗi thể hiện tự tạo một danh sách rỗng riêng",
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
                  prompt: 'Vì sao gọi `logging.info("Model saved")` sau `import logging` lại không in gì ra màn hình?',
                  options: [
                        "Chuỗi truyền vào `logging.info` bắt buộc chứa ký tự format `%s`",
                        "Mức ngưỡng mặc định của `logging` là `WARNING` nên bỏ qua `INFO`",
                        "Hàm `logging.info` chỉ ghi vào file chứ không ghi ra console",
                        "Phải gọi thêm `logging.flush()` sau mỗi lần log",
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
                  prompt: "Nếu chạy `python train.py --epochs 20` với khai báo bên dưới thì biến `args.epochs` có vấn đề gì?",
                  codeSnippet:
                        'parser.add_argument("--epochs", default=10)\nargs = parser.parse_args()',
                  options: [
                        "`args.epochs` luôn giữ nguyên giá trị `10` vì `default` ghi đè tham số",
                        '`argparse` báo `ValueError` do dòng khai báo bị thiếu `action="store"`',
                        "Tên cờ `--epochs` bắt buộc phải viết dạng một gạch ngang `-epochs`",
                        '`args.epochs` vẫn là chuỗi `"20"` thay vì số nguyên do thiếu `type=int`',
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
                  prerequisites: ["u-1-4-1"],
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
                  prerequisites: ["u-1-5-1"],
                  prompt: "Tình huống nào cần dùng `ProcessPoolExecutor` (`multiprocessing`) thay vì `ThreadPoolExecutor` (`threading`) trong Python thuần?",
                  options: [
                        "Đọc ghi tuần tự một tệp văn bản nhỏ kích thước 2 KB trên ổ SSD",
                        "Chờ tín hiệu phản hồi từ một kết nối cơ sở dữ liệu ở xa",
                        "Tải đồng thời 200 tệp cấu hình từ các máy chủ web khác nhau",
                        "Tính toán vòng lặp số học nặng trên CPU thuần Python bị giới hạn bởi GIL",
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
                  prerequisites: ["u-1-2-1b"],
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
                  prerequisites: ["u-1-3-7"],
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
                  prerequisites: ["u-1-4-3b"],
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
                  questionType: "confusable",
                  prerequisites: ["u-1-5-1"],
                  prompt: "Khi cần xử lý song song tác vụ **tính toán nặng thuần CPU** trên nhiều nhân (không phải chờ đọc file/mạng), lựa chọn nào tránh được giới hạn GIL của Python?",
                  options: [
                        "`threading.Thread`",
                        "`asyncio.gather`",
                        "`ProcessPoolExecutor` (`multiprocessing`)",
                        "`ThreadPoolExecutor`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Trong Python chuẩn (CPython), `threading`/`ThreadPoolExecutor` và `asyncio` vẫn chạy trên 1 tiến trình bị khóa bởi GIL; `ProcessPoolExecutor` tạo nhiều tiến trình riêng biệt tận dụng đa nhân CPU.",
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
                  prerequisites: ["u-1-1-1"],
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
                  prerequisites: ["u-1-1-3"],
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
                  prerequisites: ["u-1-2-3"],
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
                  prompt: "Gọi hàm khởi tạo của lớp cha từ bên trong hàm khởi tạo của lớp con:",
                  codeTemplate:
                        "class MyBlock(BaseBlock):\n    def __init__(self):\n        ___BLANK___().__init__()",
                  answer: "super",
                  choices: ["super", "self", "parent", "base"],
                  hint: "Hàm dựng sẵn trả về đối tượng ủy quyền tới lớp cha.",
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
                  hint: "Cặp giao thức dãy cơ bản mà `Dataset` bắt buộc phải cài.",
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
                  prerequisites: ["u-1-5-1"],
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
                  prerequisites: ["u-1-4-4"],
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
      ],
      reorders: [
            {
                  id: "ro-1-2-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "python_intermediate",
                  questionType: "concept",
                  prerequisites: ["u-1-2-4"],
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
      ],
};
