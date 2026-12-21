# Concept Dependency Graph (Đồ thị Phụ thuộc Kiến thức)

Không chỉ kiểm tra trường `prerequisites: string[]`. Mọi ví dụ thẻ và mọi câu hỏi phải hợp lệ trên **đồ thị khái niệm tuần tự** của lộ trình.

## 1. Thứ tự tầng khái niệm Python Foundations (Stage 0)

```
0.1 Biến & Kiểu cơ bản (int, float, str, bool, None, ép kiểu)
 └──▶ 0.1b Built-ins vô hướng (len, type, isinstance, print, abs, round, min, max)
       └──▶ 0.1c Toán tử số học (//, %, **), So sánh giá trị vs Định danh (== vs is)
             └──▶ 0.1d Biểu thức Logic & Short-circuiting (and, or, not)
                   └──▶ 0.1e Chuỗi cơ bản, Slicing chuỗi & f-string
                         │
                         ▼
0.2 Điều khiển luồng (if / elif / else, toán tử ba ngôi)
 └──▶ 0.2b Vòng lặp for, range() & while
       └──▶ 0.2c break, continue & for/else
             │
             ▼
0.3 Cấu trúc dữ liệu & Bộ nhớ
 ├── List cơ bản (tạo, indexing, slicing, append vs extend)
 ├── Sắp xếp & Tổng hợp (sort vs sorted, sum, any, all)
 ├── Chuỗi ↔ List (.strip, .split, .join, .isdigit) & enumerate / zip
 ├── Tuple, Unpacking & biến bỏ qua (_)
 ├── Dictionary (.get vs .setdefault, .keys/.values/.items, dict lồng nhau)
 ├── Hashable & Set (set() vs {}, phép tập hợp)
 └── Mô hình bộ nhớ (Mutable vs Immutable, gán nhãn tham chiếu, copy vs deepcopy)
             │
             ▼
0.4 Hàm, Scope, Ngoại lệ & File I/O
 ├── def, return, Positional vs Keyword args & Bẫy default mutable
 ├── Phạm vi biến (Local vs Global) & assert
 ├── Đệ quy (Base case & Recursive step)
 ├── Ngoại lệ (try / except / else / finally / raise)
 ├── Context Manager (with) & Đọc/Ghi file văn bản (open r/w/a, encoding)
 ├── CSV & JSON (csv.reader, json.load/loads vs dump/dumps)
 └── Đường dẫn hệ thống (pathlib.Path vs os.path & os.environ.get)
```

## 2. Thứ tự tầng khái niệm Python Intermediate (Stage 1)

```
1.1 Hàm & Biểu thức bậc trung
 ├── List / Dict / Set Comprehension (từ for/if đã học ở Stage 0)
 ├── lambda & truyền hàm vào key= của sorted()
 ├── Đóng & Bung tham số (*args, **kwargs)
 └── Iterable, Iterator (iter/next/StopIteration), Generator (yield) & map/filter
             │
             ▼
1.2 Scope nâng cao, Closure, Decorator & Công cụ hàm
 ├── LEGB & Closure (nonlocal, late-binding)
 ├── Decorator (@, *args/**kwargs wrapper, @functools.wraps)
 ├── functools (partial, lru_cache) & contextlib (@contextmanager)
 └── Module, import, __name__ == "__main__", stdlib (collections, itertools, re, random, time, warnings)
             │
             ▼
1.3 OOP Đầy đủ & Thiết kế mã sạch
 ├── class, __init__, self, attribute vs method, method chaining
 ├── Kế thừa (Inheritance), super().__init__() & Method Overriding
 ├── Magic methods (__len__, __getitem__, __str__, __repr__, __add__)
 ├── Đóng gói (_protected, __private) & @property
 ├── @classmethod vs @staticmethod
 └── Type Hints, @dataclass & Enum
             │
             ▼
1.4 Kỹ thuật thực chiến & Phần mở rộng (Intermediate → Extension)
 ├── Logging (logging) & Kiểm thử (assert / pytest / unittest)
 ├── CLI & Tiến trình (argparse, tqdm)
 └── [Extension] Concurrency: GIL, threading vs multiprocessing, concurrent.futures & asyncio
```

## 3. Quy tắc kiểm định bắt buộc

1. **Ví dụ thẻ ở Stage 0–1 chỉ dùng Python thuần** và chỉ dùng các nút đứng **trước hoặc bằng** nút hiện tại trong đồ thị trên.
2. **Mỗi câu hỏi** phải kiểm tra tất cả token/API trong `prompt`, `codeSnippet`, `codeTemplate`, `options`, `correctLines`, `explanation` so với danh sách khái niệm đã mở khóa tính tới thời điểm câu hỏi xuất hiện (ở cả 3 chế độ `all`, `income_prediction`, `urbansound8k`).
3. **Không dùng `explanation` để dạy kiến thức mới** chưa xuất hiện ở thẻ hiện tại hoặc các thẻ trước đó.
