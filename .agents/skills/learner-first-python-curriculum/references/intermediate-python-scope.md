# Phân tầng Phạm vi Python: Foundations → Intermediate → Extension

Tài liệu này giúp phân biệt rạch ròi giữa Python Nền tảng (Stage 0), Python Intermediate cốt lõi (Stage 1) và phần mở rộng/ứng dụng chuyên ngành (Extension & Stage 2–8), tránh nhồi nhét cú pháp chỉ vì xuất hiện trong Notebook mẫu.

## 1. Stage 0 — Python Foundations (Nền tảng bắt buộc)
Người học chưa cần biết bất kỳ thư viện ngoài nào (`numpy`, `pandas`, `torch`, `sklearn`).
- Biến tham chiếu, `int`, `float`, `str`, `bool`, `None`, ép kiểu cơ bản.
- Built-ins cốt lõi (chia nhỏ hợp lý: `len/type/isinstance/print`, `abs/round/min/max`, `sum/any/all`).
- Toán tử `//`, `%`, `**`, `==` vs `is`, `and`/`or`/`not` (short-circuit).
- Chuỗi: indexing, slicing, `f-string`, `.strip()`, `.split()`, `.join()`, `.isdigit()`.
- Rẽ nhánh `if/elif/else`, ternary, vòng lặp `for`, `range()`, `while`, `break`, `continue`, `for/else`.
- `list` (`append` vs `extend`, `sort` vs `sorted`), `enumerate`/`zip`, `tuple` & unpacking (`_`), `dict` (`get` vs `setdefault`, `.items/.keys`, dict lồng nhau), `hashable` & `set`.
- Mutable vs Immutable, tham chiếu vs `copy()` / `deepcopy()`.
- `def`, `return`, positional vs keyword args, bẫy tham số mặc định mutable, scope Local vs Global, `assert`, đệ quy cơ bản.
- `try/except/else/finally/raise`, `with`, đọc/ghi file `open()`, `csv.reader`, `json.load/loads/dump/dumps`, `pathlib.Path` vs `os.path` & `os.environ.get`.

## 2. Stage 1 — Python Intermediate (Trọng tâm chương trình)
Mục tiêu: Người học đọc, phân tích, debug và viết được code Python chuẩn ở mọi dự án thực tế.
- **Nhóm 1.1 (Functional & Collections):** List/Dict/Set comprehension & scope riêng; `lambda` + `sorted(key=...)`; `*args` & `**kwargs` (lúc định nghĩa và lúc bung); Iterable/Iterator (`iter`/`next`/`StopIteration`), Generator (`yield`/generator expression), `map`/`filter`.
- **Nhóm 1.2 (Scope nâng cao & Metaprogramming nhẹ):** `LEGB` & Closure (`nonlocal`, late-binding); Decorator (`@`, `@functools.wraps`); `functools` (`partial`, `lru_cache`) & `contextlib` (`@contextmanager`); Module, `import`, `if __name__ == "__main__"`, `collections` (`Counter`, `defaultdict`), `itertools`, `re`, `random`, `time`, `warnings`.
- **Nhóm 1.3 (OOP & Thiết kế dữ liệu):** `class`, `__init__`, `self`, attr vs method, method chaining; Kế thừa & `super().__init__()`, override; Magic methods (`__len__`, `__getitem__`, `__str__`, `__repr__`, `__add__`, `__enter__`/`__exit__`); Encapsulation (`_x`, `__x`) & `@property`; `@classmethod` vs `@staticmethod`; Type Hints, `@dataclass` & `Enum`.
- **Nhóm 1.4 (Kỹ thuật thực chiến):** `logging`, `unittest`/`pytest`, `argparse` (CLI).

## 3. Extension / Advanced (Đánh dấu mở rộng trong Stage 1)
Các chủ đề hữu ích cho mức nâng cao nhưng không được chặn người học hoàn thành Python Intermediate cốt lõi:
- `threading`, `multiprocessing`, `GIL`, `concurrent.futures`, `asyncio` (`async`/`await`/`gather`).
- Tiện ích phụ trợ chuyên biệt (`tqdm` thanh tiến trình, mẹo tối ưu cấp thấp).

## 4. Stage 2–8 — Ecosystem (Ngoài Python thuần — Chặng dạy code)
Toàn bộ ví dụ/bài tập dùng `NumPy`, `Matplotlib`, `Pandas`, `Seaborn`, `Scikit-learn`, `Librosa`, `PyTorch` chỉ được xuất hiện từ Stage 2 trở đi (hoặc trong mục *5. Liên hệ thực tế* có thể thu gọn / *Notebook Transfer Lab*).

## 5. Stage 9 — Chặng đọc hiểu notebook (`urbansound8k_cnn.ipynb`)
Khác với Stage 0–8, Stage 9 lấy chính quy trình của notebook làm mạch dẫn chính để giúp người học (kể cả chưa từng làm âm thanh/ML) hiểu notebook đang làm gì, vì sao, theo mạch tư duy nào và kết quả nói lên điều gì (xem [notebook-reading-stage-criteria.md](./notebook-reading-stage-criteria.md)).
