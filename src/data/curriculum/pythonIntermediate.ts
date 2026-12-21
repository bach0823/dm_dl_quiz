import type { FillBlankQuestion, FlashcardItem, McqQuestion } from './types';

/**
 * Chặng 0 (Intermediate) — Python Intermediate bám theo khung Sololearn:
 * - Bài 0.3: Collection Types (dict methods, set) & File I/O (open modes, read/write)
 * - Bài 0.4: Functional Programming (map/filter, *args/**kwargs, yield, decorator) & Exceptions
 * - Bài 0.5: OOP Intermediate (magic methods, _private, @classmethod/@staticmethod, @property)
 */

// === BÀI 0.3: COLLECTION TYPES & FILE I/O ===
export const PYI_COLLECTIONS_IO_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-pyi-dict-methods',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Dictionary methods: .get(), .items(), .setdefault()',
    signature: 'd.get(key, default)  ·  for k, v in d.items():',
    exampleFromNotebook:
      'cfg = {"lr": 1e-3, "epochs": 10}\nprint(cfg.get("batch_size", 32))   # 32 (không lỗi KeyError)\n\nfor key, val in cfg.items():\n    print(key, "=", val)           # lr = 0.001 / epochs = 10\n\ncfg.setdefault("seed", 42)         # chỉ thêm nếu key chưa tồn tại',
    meaning:
      '`.get(k, default)` đọc key an toàn (trả `default` nếu thiếu key). `.items()` duyệt cả cặp `(key, value)`. `.setdefault(k, v)` chỉ gán khi key chưa có.',
    beginnerGotcha:
      'Dùng `cfg["batch_size"]` khi key không tồn tại sẽ crash `KeyError`; dùng `cfg.get("batch_size", 32)` an toàn hơn.',
  },
  {
    id: 'fc-pyi-sets',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'set (Khử trùng lặp & phép toán tập hợp)',
    signature: 'set(list)  ·  a & b (giao)  ·  a | b (hợp)  ·  a - b (hiệu)',
    exampleFromNotebook:
      'train_ids = {1, 2, 3}\ntest_ids  = {3, 4, 5}\nprint(train_ids & test_ids)        # {3}        (phần tử bị rò rỉ chung!)\nprint(train_ids | test_ids)        # {1, 2, 3, 4, 5}\nprint(train_ids - test_ids)        # {1, 2}\n\nraw = ["cat", "dog", "cat"]\nprint(set(raw))                    # {"cat", "dog"} (khử trùng)',
    meaning:
      '`set` chỉ chứa các phần tử duy nhất (không trùng) và kiểm tra `x in my_set` cực nhanh. Dùng `&` để tìm phần tử chung (rất tiện kiểm tra overlap train/test).',
    beginnerGotcha:
      '`{}` tạo ra `dict` rỗng, KHÔNG phải `set` rỗng — phải viết `set()` để tạo set rỗng.',
  },
  {
    id: 'fc-pyi-file-modes',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'open() modes: "r", "w", "a" & encoding="utf-8"',
    signature: 'with open(path, mode="r", encoding="utf-8") as f:',
    exampleFromNotebook:
      '# "r": chỉ đọc (lỗi nếu file chưa có)\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    text = f.read()\n\n# "w": ghi mới (XÓA SẠCH nội dung cũ nếu file đã có!)\nwith open("log.txt", "w", encoding="utf-8") as f:\n    f.write("Epoch 1\\n")\n\n# "a": ghi nối thêm vào cuối file (giữ nội dung cũ)\nwith open("log.txt", "a", encoding="utf-8") as f:\n    f.write("Epoch 2\\n")',
    meaning:
      '`"r"` đọc, `"w"` ghi đè mới từ đầu, `"a"` ghi nối cuối file. Trên Windows luôn truyền `encoding="utf-8"` khi đọc/ghi tiếng Việt.',
    beginnerGotcha:
      'Mở file log bằng mode `"w"` mỗi epoch sẽ xóa mất log của tất cả epoch trước — phải dùng `"a"`.',
  },
  {
    id: 'fc-pyi-file-read',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'read() vs readline() vs readlines()',
    signature: 'f.read() -> str  ·  f.readlines() -> list[str]',
    exampleFromNotebook:
      '# File có 2 dòng: "line1\\nline2\\n"\nwith open("a.txt", "r", encoding="utf-8") as f:\n    all_text = f.read()        # "line1\\nline2\\n"  (1 chuỗi duy nhất)\n\nwith open("a.txt", "r", encoding="utf-8") as f:\n    lines = f.readlines()      # ["line1\\n", "line2\\n"]  (list từng dòng)\n\n# File rất lớn -> duyệt từng dòng tiết kiệm RAM:\nwith open("big.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())',
    meaning:
      '`read()` nạp cả file thành 1 chuỗi; `readlines()` tách thành list các dòng (vẫn giữ `\\n` cuối dòng). Với file nhiều GB, dùng `for line in f:` để đọc dần từng dòng.',
    beginnerGotcha:
      'Sau khi gọi `f.read()`, con trỏ file đã ở cuối — gọi `f.read()` lần nữa sẽ trả chuỗi rỗng `""`.',
  },
];

export const PYI_COLLECTIONS_IO_MCQS: McqQuestion[] = [
  {
    id: 'mcq-pyi-c-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-pyi-dict-methods'],
    prompt: 'Cho `cfg = {"lr": 0.001}`. Kết quả của `cfg.get("epochs", 10)` là gì?',
    options: [
      '`KeyError: "epochs"`',
      '`None`',
      '`10`',
      '`{"lr": 0.001, "epochs": 10}`',
    ],
    correctIndex: 2,
    explanation: '`.get("epochs", 10)` trả về giá trị mặc định `10` khi key `"epochs"` không có trong `cfg` (không làm crash và cũng không thêm key vào `cfg`).',
  },
  {
    id: 'mcq-pyi-c-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-pyi-sets'],
    prompt: 'Một bạn muốn tạo tập `set` rỗng bằng dòng `seen = {}`. Chuyện gì xảy ra khi gọi `seen.add(1)`?',
    options: [
      'Tập `seen` thêm được phần tử `1` bình thường',
      'Lỗi `AttributeError` do `{}` là `dict` chứ không phải `set`',
      'Lỗi `SyntaxError` ngay tại dòng khai báo `seen = {}`',
      'Python tự động chuyển `seen` sang kiểu `list` `[1]`',
    ],
    correctIndex: 1,
    explanation: 'Trong Python, `{}` luôn là `dict` rỗng. Để tạo `set` rỗng bắt buộc dùng `set()`.',
  },
  {
    id: 'mcq-pyi-c-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-pyi-file-modes'],
    prompt: 'Trong vòng lặp 10 epoch, code mở `open("history.txt", "w")` ở mỗi epoch để ghi điểm loss. Sau khi chạy xong, file chứa gì?',
    options: [
      'Chỉ còn dòng của epoch cuối (epoch 10)',
      'Đủ cả 10 dòng từ epoch 1 đến epoch 10',
      'File hoàn toàn rỗng không có dòng nào',
      'Lỗi `FileExistsError` ngay từ epoch 2',
    ],
    correctIndex: 0,
    explanation: 'Mode `"w"` cắt rỗng file mỗi lần mở. Muốn ghi nối thêm sau mỗi epoch phải dùng mode `"a"` (append).',
  },
  {
    id: 'mcq-pyi-c-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-pyi-file-read'],
    prompt: 'Mở file bình thường rồi gọi `first = f.read()` và ngay sau đó gọi `second = f.read()`. Giá trị của `second` là gì?',
    options: [
      'Bản sao giống hệt `first`',
      'Nửa phần còn lại của file',
      'Giá trị `None`',
      'Chuỗi rỗng `""`',
    ],
    correctIndex: 3,
    explanation: 'Sau lần `f.read()` đầu tiên, con trỏ đọc đứng ở EOF (cuối file) nên lần `f.read()` tiếp theo trả về `""`.',
  },
];

export const PYI_COLLECTIONS_IO_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-pyi-c-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-sets'],
    prompt: 'Tìm các ID bị trùng (giao nhau) giữa 2 tập `train_ids` và `val_ids`:',
    codeTemplate: 'overlap = train_ids ___BLANK___ val_ids',
    answer: '&',
    choices: ['&', '|', '-', '^'],
    hint: 'Toán tử giao (intersection) trên Python `set`.',
    explanation: '`a & b` trả về tập các phần tử xuất hiện ở cả `a` lẫn `b` (rất hữu ích để kiểm tra data leakage).',
  },
  {
    id: 'fb-pyi-c-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-file-modes'],
    prompt: 'Mở file `"log.txt"` để ghi nối thêm vào cuối mà không xóa dữ liệu cũ:',
    codeTemplate: 'with open("log.txt", "___BLANK___", encoding="utf-8") as f:\n    f.write("done\\n")',
    answer: 'a',
    choices: ['a', 'w', 'r', 'x'],
    hint: 'Chữ cái đầu của từ `append`.',
    explanation: 'Mode `"a"` mở file để ghi nối tiếp vào cuối file.',
  },
  {
    id: 'fb-pyi-c-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-pyi-file-read'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 phương thức đọc file: đọc toàn bộ thành 1 chuỗi và đọc thành `list` các dòng:',
    codeTemplate:
      'with open("a.txt", "r") as f: all_text = f.___BLANK___()\nwith open("a.txt", "r") as f: lines_list = f.___BLANK___()',
    answer: 'read | readlines',
    blanks: [
      { id: 'b1', answer: 'read', hint: 'Trả về toàn bộ nội dung dạng 1 chuỗi str.' },
      { id: 'b2', answer: 'readlines', hint: 'Trả về list gồm từng dòng (có thêm chữ s).' },
    ],
    choices: ['read', 'readline', 'readlines', 'write'],
    hint: 'Ô 1 đọc nguyên văn bản thành 1 chuỗi; ô 2 trả về danh sách nhiều dòng (thêm hậu tố số nhiều).',
    explanation: '`.read()` trả về 1 chuỗi `str` duy nhất; `.readlines()` tách sẵn từng dòng thành `list[str]`.',
  },
];

// === BÀI 0.4: FUNCTIONAL PROGRAMMING & EXCEPTIONS ===
export const PYI_FUNC_EXC_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-pyi-map-filter',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'map() & filter() (Python built-in)',
    signature: 'list(map(fn, items))  ·  list(filter(cond_fn, items))',
    exampleFromNotebook:
      'nums = [1, 2, 3, 4]\nsquared = list(map(lambda x: x ** 2, nums))        # [1, 4, 9, 16]\nevens   = list(filter(lambda x: x % 2 == 0, nums)) # [2, 4]\n\n# Trong PyTorch Transfer Learning:\nparams = filter(lambda p: p.requires_grad, model.parameters())',
    meaning:
      '`map` áp một hàm lên từng phần tử; `filter` chỉ giữ lại phần tử làm hàm điều kiện trả `True`. Cả hai trả về iterator lười (lazy), cần bọc `list(...)` nếu muốn xem ngay.',
    beginnerGotcha:
      'Gọi `print(map(...))` chỉ in `<map object at 0x...>` chứ không in list — phải bọc `list(...)` hoặc lặp qua bằng `for`.',
  },
  {
    id: 'fc-pyi-args-kwargs',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Định nghĩa hàm nhận *args & **kwargs',
    signature: 'def func(*args, **kwargs):',
    exampleFromNotebook:
      'def show(*args, **kwargs):\n    print("args:", args)      # tuple các đối số vị trí\n    print("kwargs:", kwargs)  # dict các đối số có tên\n\nshow(1, 2, lr=0.01, epochs=5)\n# args: (1, 2)\n# kwargs: {"lr": 0.01, "epochs": 5}',
    meaning:
      'Khi viết hàm `def`, `*args` gom mọi đối số vị trí dư vào 1 `tuple`; `**kwargs` gom mọi đối số `key=value` dư vào 1 `dict`. Rất hay gặp trong wrapper/decorator/PyTorch hooks.',
    beginnerGotcha:
      'Tên `args` và `kwargs` chỉ là quy ước; dấu `*` và `**` mới là thứ tạo cơ chế gom.',
  },
  {
    id: 'fc-pyi-generators',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Generators & từ khóa yield',
    signature: 'def gen():\n    yield item',
    exampleFromNotebook:
      'def count_up(n):\n    for i in range(n):\n        yield i          # tạm dừng và trả ra từng số 1 (KHÔNG tạo cả list)\n\ng = count_up(3)\nprint(next(g))           # 0\nprint(next(g))           # 1\nprint(list(g))           # [2]  (phần còn lại)',
    meaning:
      'Khác `return` (kết thúc hàm và trả 1 lần), `yield` tạm dừng hàm để nhả từng giá trị một. Dùng khi duyệt dữ liệu lớn (audio/ảnh/file nhiều GB) mà không muốn nạp hết vào RAM.',
    beginnerGotcha:
      'Generator chỉ duyệt được **1 lần duy nhất**. Duyệt xong sẽ rỗng và `next()` tiếp sẽ báo `StopIteration`.',
  },
  {
    id: 'fc-pyi-decorator',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Viết Decorator cơ bản (@wrapper)',
    signature: 'def my_dec(fn):\n    def wrapper(*args, **kwargs): ...',
    exampleFromNotebook:
      'def log_call(fn):\n    def wrapper(*args, **kwargs):\n        print("Running:", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef greet(name): return f"Hi {name}"\n\nprint(greet("An"))  # In "Running: greet" rồi trả "Hi An"',
    meaning:
      'Decorator nhận 1 hàm (`fn`), bọc thêm logic trước/sau bằng `wrapper(*args, **kwargs)`, rồi trả về `wrapper`. Viết `@log_call` trên `def greet` tương đương `greet = log_call(greet)`.',
    beginnerGotcha:
      'Quên dòng `return fn(*args, **kwargs)` bên trong `wrapper` sẽ khiến hàm được bọc luôn trả về `None`.',
  },
  {
    id: 'fc-pyi-exceptions',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'try / except / else / finally & raise',
    signature: 'try: ... except ValueError: ... finally: ...',
    exampleFromNotebook:
      'def load_score(text):\n    try:\n        val = float(text)\n    except ValueError:\n        return None            # chạy khi lỗi chuyển kiểu\n    else:\n        if val < 0:\n            raise ValueError("Score must be >= 0")\n        return val             # chỉ chạy khi try KHÔNG lỗi\n    finally:\n        print("checked")       # LUÔN chạy dù lỗi hay không',
    meaning:
      '• `try`: đoạn có thể lỗi.\n• `except`: bắt đúng loại lỗi (`ValueError`, `FileNotFoundError`).\n• `else`: chạy khi `try` thành công.\n• `finally`: luôn chạy (dọn dẹp tài nguyên).\n• `raise`: chủ động ném lỗi khi dữ liệu không hợp lệ.',
    beginnerGotcha:
      'Tránh viết `except:` trần không ghi tên lỗi vì nó nuốt cả `KeyboardInterrupt` và che mất bug thật.',
  },
];

export const PYI_FUNC_EXC_MCQS: McqQuestion[] = [
  {
    id: 'mcq-pyi-f-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-pyi-map-filter'],
    prompt: 'Kết quả của `list(filter(lambda x: x > 2, [1, 3, 2, 5]))` là gì?',
    options: [
      '`[False, True, False, True]`',
      '`[3, 5]`',
      '`[1, 2]`',
      '`<filter object>`',
    ],
    correctIndex: 1,
    explanation: '`filter` giữ lại các phần tử làm điều kiện `x > 2` trả `True`, rồi `list(...)` ép ra `[3, 5]`.',
  },
  {
    id: 'mcq-pyi-f-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-args-kwargs'],
    prompt: 'Trong hàm `def show(*args, **kwargs):`, kiểu dữ liệu của `args` và `kwargs` bên trong hàm lần lượt là gì?',
    options: [
      '`tuple` và `dict`',
      '`list` và `set`',
      '`dict` và `tuple`',
      '`list` và `list`',
    ],
    correctIndex: 0,
    explanation: '`*args` gom các đối số vị trí vào 1 `tuple`; `**kwargs` gom các đối số có tên vào 1 `dict`.',
  },
  {
    id: 'mcq-pyi-f-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'trace',
    prerequisites: ['fc-pyi-generators'],
    prompt: 'Cho generator `g = count_up(3)` sinh `0, 1, 2`. Sau khi gọi `list(g)` lần 1 được `[0, 1, 2]`, gọi `list(g)` lần 2 trả về gì?',
    options: [
      '`[0, 1, 2]`',
      '`[2]`',
      '`[]`',
      '`None`',
    ],
    correctIndex: 2,
    explanation: 'Generator chỉ duyệt được một lần duy nhất; sau khi cạn phần tử, các lần duyệt sau trả về rỗng `[]`.',
  },
  {
    id: 'mcq-pyi-f-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-pyi-decorator'],
    prompt: 'Trong `wrapper` của decorator, nếu viết `fn(*args, **kwargs)` nhưng QUÊN từ khóa `return` phía trước thì điều gì xảy ra?',
    options: [
      'Tự trả về kết quả cuối của hàm `fn`',
      'Hàm `greet("An")` luôn trả về `None`',
      'Decorator báo lỗi cú pháp `SyntaxError`',
      'Hàm `fn` bị chạy lặp lại 2 lần liên tiếp',
    ],
    correctIndex: 1,
    explanation: 'Không có `return` trước `fn(*args, **kwargs)` thì `wrapper` không chuyển giá trị trả về ra ngoài nên mặc định trả `None`.',
  },
  {
    id: 'mcq-pyi-f-5',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-exceptions'],
    prompt: 'Trong cấu trúc `try / except / else / finally`, khối lệnh nào LUÔN chạy dù `try` thành công hay phát sinh lỗi?',
    options: [
      '`else`',
      '`except`',
      '`try` (chạy lại lần 2)',
      '`finally`',
    ],
    correctIndex: 3,
    explanation: 'Khối `finally` luôn được thực thi cuối cùng dù có lỗi hay không (thường dùng để đóng tài nguyên hoặc log trạng thái).',
  },
];

export const PYI_FUNC_EXC_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-pyi-f-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-generators'],
    prompt: 'Điền từ khóa vào `read_batches` để nó nhả từng batch một khi lặp `for`, không gom hết vào RAM:',
    codeTemplate: 'def read_batches(data):\n    for b in data:\n        ___BLANK___ b\n\nfor batch in read_batches([[1, 2], [3, 4]]):\n    print(batch)  # in [1, 2] rồi [3, 4]',
    answer: 'yield',
    choices: ['yield', 'return', 'break', 'pass'],
    hint: 'Từ khóa tạm dừng hàm và nhả từng giá trị một.',
    explanation: '`yield` biến hàm thường thành generator tiết kiệm bộ nhớ.',
  },
  {
    id: 'fb-pyi-f-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-exceptions'],
    prompt: 'Chủ động ném lỗi `ValueError` nếu `lr <= 0`:',
    codeTemplate: 'if lr <= 0:\n    ___BLANK___ ValueError("lr must be positive")',
    answer: 'raise',
    choices: ['raise', 'throw', 'except', 'return'],
    hint: 'Từ khóa ném ngoại lệ trong Python (không phải `throw`).',
    explanation: 'Python dùng `raise` để phát sinh một exception khi phát hiện giá trị không hợp lệ.',
  },
  {
    id: 'fb-pyi-f-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-map-filter'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 hàm built-in: biến đổi từng phần tử theo hàm và lọc các phần tử thỏa điều kiện:',
    codeTemplate:
      'nums = [1, 2, 3, 4]\nsq = list(___BLANK___(lambda x: x ** 2, nums))       # [1, 4, 9, 16]\nevens = list(___BLANK___(lambda x: x % 2 == 0, nums)) # [2, 4]',
    answer: 'map | filter',
    blanks: [
      { id: 'b1', answer: 'map', hint: 'Áp dụng hàm lên từng phần tử.' },
      { id: 'b2', answer: 'filter', hint: 'Chỉ giữ phần tử làm hàm trả True.' },
    ],
    choices: ['map', 'filter', 'zip', 'reduce'],
    hint: 'Ánh xạ từng phần tử dùng hàm thứ nhất; lọc theo điều kiện đúng/sai dùng hàm thứ hai.',
    explanation: '`map(fn, nums)` biến đổi cả 4 số; `filter(fn, nums)` chỉ giữ những số thỏa điều kiện chia hết cho 2.',
  },
  {
    id: 'fb-pyi-f-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-args-kwargs'],
    inputMode: 'free-typing',
    prompt: 'Tự gõ 2 ô để hàm `log_step` nhận mọi tham số vị trí tùy ý và mọi tham số có tên tùy ý:',
    codeTemplate:
      'def log_step(___BLANK___args, ___BLANK___kwargs):\n    print("pos:", args, "kw:", kwargs)\n\nlog_step(1, lr=1e-3)',
    answer: '* | **',
    blanks: [
      { id: 'b1', answer: '*', hint: 'Một dấu sao gom positional args thành tuple.' },
      { id: 'b2', answer: '**', hint: 'Hai dấu sao gom keyword args thành dict.' },
    ],
    choices: ['*', '**', '&', '@'],
    hint: 'Gom positional args thành tuple dùng 1 dấu sao; gom keyword args thành dict dùng 2 dấu sao.',
    explanation: '`*args` gom các đối số vị trí thành `tuple`, còn `**kwargs` gom các đối số `key=value` thành `dict`.',
  },
  {
    id: 'fb-pyi-f-5',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-decorator'],
    inputMode: 'token-bank',
    prompt: 'Điền ký hiệu gắn decorator `timer` lên trên định nghĩa hàm `train()` và từ khóa trả về kết quả từ `wrapper`:',
    codeTemplate:
      '___BLANK___timer\ndef train():\n    return "done"',
    answer: '@',
    choices: ['@', '#', '*', '&'],
    hint: 'Ký hiệu đứng ngay trước tên decorator trên đầu hàm.',
    explanation: 'Cú pháp `@timer` phía trên `def train():` tương đương `train = timer(train)`.',
  },
];

// === BÀI 0.5: OOP INTERMEDIATE ===
export const PYI_OOP_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-pyi-magic',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Magic methods: __str__, __repr__, __add__',
    signature: 'def __repr__(self): ...  ·  def __add__(self, other): ...',
    exampleFromNotebook:
      'class Vector:\n    def __init__(self, x): self.x = x\n    def __repr__(self): return f"Vector({self.x})"\n    def __add__(self, other): return Vector(self.x + other.x)\n\nv = Vector(2) + Vector(3)   # gọi __add__\nprint(v)                    # Vector(5)  (gọi __repr__)',
    meaning:
      'Các dunder method (2 gạch dưới đầu/cuối) cho phép object dùng trực tiếp toán tử và hàm chuẩn của Python: `+` (`__add__`), `print()` (`__str__`/`__repr__`), `len()` (`__len__`), `x[i]` (`__getitem__`).',
    beginnerGotcha:
      'Không cài `__repr__`/`__str__` thì `print(v)` chỉ in `<Vector object at 0x...>` khó debug.',
  },
  {
    id: 'fc-pyi-private',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: 'Data Hiding: _protected vs __private',
    signature: 'self._cache (quy ước nội bộ)  ·  self.__secret (name mangling)',
    exampleFromNotebook:
      'class BankAccount:\n    def __init__(self, balance):\n        self._tag = "main"         # quy ước: nội bộ, không nên sửa ngoài class\n        self.__balance = balance   # đổi tên ẩn thành _BankAccount__balance\n\nacc = BankAccount(100)\n# acc.__balance  -> AttributeError',
    meaning:
      '1 dấu gạch dưới (`_x`) là quy ước lịch sự báo "biến nội bộ". 2 dấu gạch dưới (`__x`) kích hoạt name mangling (đổi thành `_ClassName__x`) để tránh ghi đè vô tình ở lớp con.',
    beginnerGotcha:
      'Python không khóa cứng tuyệt đối; `_tag` vẫn truy cập được trực tiếp, còn `__balance` thực chất bị đổi tên.',
  },
  {
    id: 'fc-pyi-cls-static',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: '@classmethod vs @staticmethod',
    signature: '@classmethod def f(cls, ...)  ·  @staticmethod def g(...)',
    exampleFromNotebook:
      'class Config:\n    def __init__(self, lr): self.lr = lr\n\n    @classmethod\n    def from_dict(cls, d): return cls(d["lr"])  # factory method\n\n    @staticmethod\n    def is_valid_lr(lr): return lr > 0         # hàm tiện ích không cần self/cls\n\ncfg = Config.from_dict({"lr": 1e-3})\nprint(Config.is_valid_lr(cfg.lr))              # True',
    meaning:
      '`@classmethod` nhận `cls` (chính class đó) — rất hay dùng làm hàm tạo phụ (`from_dict`, `from_pretrained`). `@staticmethod` không nhận `self` hay `cls`, chỉ là hàm tiện ích đặt chung trong class.',
    beginnerGotcha:
      'Thấy `Model.from_pretrained(...)` trong HuggingFace/PyTorch chính là một `@classmethod`.',
  },
  {
    id: 'fc-pyi-property',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    term: '@property (Đọc method như attribute)',
    signature: '@property\ndef size(self): return ...',
    exampleFromNotebook:
      'class Dataset:\n    def __init__(self, items): self._items = items\n    @property\n    def size(self): return len(self._items)\n\nds = Dataset([1, 2, 3])\nprint(ds.size)   # 3  (KHÔNG có dấu ngoặc ())',
    meaning:
      '`@property` biến một method tính toán thành cách truy cập giống attribute (`ds.size` không có `()`), giúp kiểm soát đọc/ghi dữ liệu mà vẫn giữ cú pháp gọn.',
    beginnerGotcha:
      'Gọi `ds.size()` sẽ báo `TypeError: int object is not callable` vì `@property` đã biến nó thành giá trị đọc trực tiếp.',
  },
];

export const PYI_OOP_MCQS: McqQuestion[] = [
  {
    id: 'mcq-pyi-o-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-magic'],
    prompt: 'Khi thực hiện `v1 + v2` giữa 2 object của class `Vector`, Python tự gọi magic method nào?',
    options: ['`__add__`', '`__sum__`', '`__plus__`', '`__repr__`'],
    correctIndex: 0,
    explanation: 'Toán tử `+` được ánh xạ tới magic method `__add__(self, other)` (operator overloading).',
  },
  {
    id: 'mcq-pyi-o-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-pyi-cls-static'],
    prompt: 'Sự khác nhau giữa `@classmethod` và `@staticmethod` là gì?',
    options: [
      '`@classmethod` không thể gọi trực tiếp từ tên class',
      '`@classmethod` nhận `cls`, còn `@staticmethod` không nhận `self`/`cls`',
      '`@staticmethod` tự động gọi hàm `super().__init__()` của lớp cha',
      'Hai decorator này hoàn toàn giống nhau về tham số truyền vào',
    ],
    correctIndex: 1,
    explanation: '`@classmethod` nhận `cls` nên có thể tạo instance mới (`cls(...)`, như `from_dict` / `from_pretrained`), còn `@staticmethod` chỉ là hàm thường nằm trong namespace của class.',
  },
  {
    id: 'mcq-pyi-o-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'spot_bug',
    prerequisites: ['fc-pyi-property'],
    prompt: 'Nếu `size` được gắn `@property` và trả về `int`, dòng `print(ds.size())` sẽ gặp lỗi gì?',
    options: [
      'In ra số `3` bình thường',
      'In ra chuỗi `<property object>`',
      'Báo lỗi `TypeError` khi gọi `()`',
      'Hàm trả về giá trị `None`',
    ],
    correctIndex: 2,
    explanation: 'Với `@property`, truy cập như attribute (`ds.size`) sẽ tự chạy getter và trả về số `3`; thêm `()` tức là cố gọi `3()` gây `TypeError`.',
  },
  {
    id: 'mcq-pyi-o-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-private'],
    prompt: 'Trong Python, đặt 2 dấu gạch dưới đầu tên biến `self.__balance` bên trong `class BankAccount` gây ra điều gì?',
    options: [
      'Mã hóa AES giá trị biến trong bộ nhớ',
      'Xóa biến ngay khi vừa thoát hàm `__init__`',
      'Biến thành hằng số không đổi được giá trị',
      'Đổi tên biến thành `_BankAccount__balance`',
    ],
    correctIndex: 3,
    explanation: 'Python đổi tên `__balance` thành `_BankAccount__balance` (name mangling) để hạn chế va chạm tên ở lớp con hoặc truy cập trực tiếp từ bên ngoài.',
  },
];

export const PYI_OOP_FILL_BLANKS: FillBlankQuestion[] = [
  {
    id: 'fb-pyi-o-1',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-cls-static'],
    prompt: 'Điền decorator để `Config.from_dict({"lr": 1e-3})` tạo được đối tượng `Config` mới từ từ điển:',
    codeTemplate: 'class Config:\n    def __init__(self, lr): self.lr = lr\n\n    ___BLANK___\n    def from_dict(cls, d):\n        return cls(d["lr"])\n\ncfg = Config.from_dict({"lr": 1e-3})\nprint(cfg.lr)  # 0.001',
    answer: '@classmethod',
    choices: ['@classmethod', '@staticmethod', '@property', '@override'],
    hint: 'Decorator truyền `cls` làm tham số đầu tiên.',
    explanation: '`@classmethod` truyền chính class (`Config`) vào `cls` để khởi tạo object từ dictionary.',
  },
  {
    id: 'fb-pyi-o-2',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-property'],
    prompt: 'Biến method `size(self)` thành attribute đọc trực tiếp `ds.size`:',
    codeTemplate: 'class Dataset:\n    ___BLANK___\n    def size(self):\n        return len(self._items)',
    answer: '@property',
    choices: ['@property', '@staticmethod', '@classmethod', '@getter'],
    hint: 'Decorator chuẩn của Python giúp bỏ dấu `()` khi đọc method.',
    explanation: '`@property` cho phép gọi `ds.size` giống hệt một attribute thông thường.',
  },
  {
    id: 'fb-pyi-o-3',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'concept',
    prerequisites: ['fc-pyi-magic'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 magic method: quy định chuỗi hiển thị khi gọi `print(v)` và hành vi phép cộng `v1 + v2`:',
    codeTemplate:
      'class Vec:\n    def __init__(self, x): self.x = x\n    def ___BLANK___(self): return f"Vec({self.x})"\n    def ___BLANK___(self, other): return Vec(self.x + other.x)',
    answer: '__str__ | __add__',
    blanks: [
      { id: 'b1', answer: '__str__', hint: 'Magic method chạy khi gọi print(v) hoặc str(v).' },
      { id: 'b2', answer: '__add__', hint: 'Magic method chạy khi viết toán tử + giữa 2 Vec.' },
    ],
    choices: ['__str__', '__add__', '__len__', '__init__'],
    hint: 'Dunder method chuyển đối tượng thành chuỗi, và dunder method nạp chồng toán tử `+`.',
    explanation: '`__str__` định nghĩa chữ in ra khi `print(v)`; `__add__` cho phép dùng trực tiếp toán tử `v1 + v2`.',
  },
  {
    id: 'fb-pyi-o-4',
    notebookId: 'general',
    difficulty: 'intermediate',
    topic: 'python_bridge',
    questionType: 'confusable',
    prerequisites: ['fc-pyi-private'],
    inputMode: 'token-bank',
    prompt: 'Điền 2 tên thuộc tính theo đúng quy ước: thuộc tính nội bộ không nên đụng (`cache`) và thuộc tính bị đổi tên thành `_Model__secret`:',
    codeTemplate:
      'class Model:\n    def __init__(self):\n        self.___BLANK___ = []      # 1 gạch dưới: quy ước nội bộ\n        self.___BLANK___ = 42      # 2 gạch dưới: name mangling',
    answer: '_cache | __secret',
    blanks: [
      { id: 'b1', answer: '_cache', hint: 'Thuộc tính protected có 1 gạch dưới ở đầu.' },
      { id: 'b2', answer: '__secret', hint: 'Thuộc tính private có 2 gạch dưới ở đầu.' },
    ],
    choices: ['_cache', '__secret', 'cache', '__cache__'],
    hint: 'Quy ước nội bộ dùng 1 gạch dưới ở đầu; name mangling dùng 2 gạch dưới ở đầu (không có ở cuối).',
    explanation: '1 dấu `_` là quy ước nội bộ; 2 dấu `__` ở đầu kích hoạt name mangling thành `_Model__secret`.',
  },
];
