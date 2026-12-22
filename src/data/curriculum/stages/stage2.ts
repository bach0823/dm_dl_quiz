import type { StageDataBundle } from "./types";

export const STAGE_2_BUNDLE: StageDataBundle = {
      stageOrder: 2,
      id: "stage_2_numpy_math",
      topic: "numpy_math",
      title: "Giai đoạn 2: NumPy & Toán nền Không gian Đa chiều",
      description:
            "Làm chủ ndarray từ 1D–4D, bẫy cố định dtype, meshgrid, reshape/.item(), View vs Copy, lặp for trên mảng 2D, quy tắc shape np.dot/@, Broadcasting, boolean truthiness (1,) vs >=2, linalg, einsum, axis/keepdims, nan/inf và memmap.",
      outcome: "Thao tác vững chắc trên mọi mảng số chiều, đại số tuyến tính và thống kê nền trước khi vào vẽ hình & Pandas.",
      lessons: [
            {
                  groupCode: "2.1",
                  title: "Cấu trúc Mảng, Khởi tạo Cơ bản & Dãy số đều",
                  subtitle: "ndarray vs list, thuộc tính 1D–2D, mảng 3D–4D, zeros/ones/full, eye/empty & arange vs linspace.",
                  difficulty: "basic",
            },
            {
                  groupCode: "2.1b",
                  title: "Số ngẫu nhiên, Quy tắc dtype & Meshgrid 2D",
                  subtitle: "default_rng vs seed, cắt cụt & tràn số dtype, .astype()/float16 & np.meshgrid.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.2",
                  title: "Đổi Shape, Thêm/Bớt trục & Ghép/Tách mảng",
                  subtitle: "reshape(-1)/.T, flatten vs ravel, expand_dims/squeeze, .item(), concatenate/stack, insert/append/delete & split.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.2b",
                  title: "Cắt lát Đa chiều, View vs Copy & Lặp 2D",
                  subtitle: "2D slicing & View vs .copy(), Fancy Indexing/Boolean Mask & lặp for theo hàng vs .flat.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.3",
                  title: "Ufuncs, Nhân ma trận, Broadcasting & Mặt nạ Boolean",
                  subtitle: "ufuncs & toán tử từng ô, @ vs np.dot, Broadcasting phải→trái, &/|/~, .any()/.all() & bẫy truthiness.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.3b",
                  title: "Đại số Tuyến tính (np.linalg) & Chỉ số Tổng quát (np.einsum)",
                  subtitle: "norm & chuẩn hóa L2, solve/inv/det, eig trị riêng/vector riêng & np.einsum.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.4",
                  title: "Trục axis, Lọc vị trí, Giới hạn biên & Sắp xếp chỉ mục",
                  subtitle: "axis/keepdims, np.where, nonzero vs argwhere, np.clip, np.unique, argmax/argmin & argsort Top-K.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.4b",
                  title: "Giá trị nan/inf, Chuẩn hóa dữ liệu & Đọc mảng ngoài RAM",
                  subtitle: "nan/inf & nanmean/nan_to_num, Z-score + 1e-6, median/quantile/log1p & np.memmap.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-2-1-1",
                  unitCode: "2.1.1",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "np.array vs list & Thuộc tính 1D–2D (.ndim, .shape, .size, .dtype)",
                  signature: "np.array(...) | arr.ndim | arr.shape | arr.size | arr.dtype",
                  meaning:
                        "Khác `list` Python lưu từng phần tử rời rạc (`[1, 2] * 2` nhân bản danh sách thành `[1, 2, 1, 2]`), `ndarray` (`np.array(...)`) xếp mọi phần tử **cùng một kiểu `dtype`** liền kề trong RAM để tính toán vector hóa cực nhanh (nếu trộn `int` và `float` như `[1, 2.5]`, NumPy tự ép cả mảng sang `float64`).\n" +
                        "Bốn thuộc tính đọc cấu trúc mảng:\n" +
                        "• **`.ndim`**: số chiều (`1` cho dãy số `1D`, `2` cho bảng `2D`).\n" +
                        "• **`.shape`**: `tuple` kích thước từng chiều — vd `(2, 3)` là `2` hàng × `3` cột.\n" +
                        "• **`.size`**: tổng số phần tử (= tích các số trong `.shape`).\n" +
                        "• **`.dtype`**: kiểu dữ liệu đồng nhất của mọi ô (`int64`, `float64`...).",
                  why: "Hiểu lưu trữ đồng nhất của `ndarray` và đọc chuẩn `.shape` `1D` vs `2D` giúp tránh lỗi lệch chiều.",
                  dataMechanism:
                        "• `py_list * 2 → [1, 2, 1, 2]`, còn `np_arr * 2 → [2 4]`; `[1, 2.5]` ép sang `float64`.\n" +
                        "• `[10, 20, 30]` → `ndim=1, shape=(3,), size=3`; `[[1,2,3],[4,5,6]]` → `ndim=2, shape=(2,3), size=6`; `[[10],[20],[30]]` → `shape=(3, 1)`.",
                  exampleFromNotebook:
                        'import numpy as np\npy_list = [1, 2]\nnp_arr = np.array([1, 2])\nmixed = np.array([1, 2.5])\na1 = np.array([10, 20, 30])\na2 = np.array([[1, 2, 3], [4, 5, 6]])\na_col = np.array([[10], [20], [30]])\nprint("list*2:", py_list * 2, "arr*2:", np_arr * 2)\nprint("mixed:", mixed, mixed.dtype)\nprint(a1.ndim, a1.shape, a1.size, a1.dtype)\nprint(a2.ndim, a2.shape, a2.size)\nprint(a_col.ndim, a_col.shape)',
                  exampleOutput:
                        "list*2: [1, 2, 1, 2] arr*2: [2 4]\nmixed: [1.  2.5] float64\n1 (3,) 3 int64\n2 (2, 3) 6\n2 (3, 1)",
                  beginnerGotcha:
                        "Trong NumPy, `.size` là **thuộc tính** (attribute), KHÔNG phải phương thức — viết `arr.size()` có ngoặc tròn sẽ báo `TypeError: 'int' object is not callable`! Ngoài ra, `(3,)` là mảng `1D` (1 dãy 3 số), khác hẳn `(3, 1)` là mảng `2D` (3 hàng × 1 cột).",
                  realWorldLink:
                        "Nền đọc shape `1D..2D` xuyên suốt 2 notebook; đối chiếu với `tensor.size()` khi sang `GĐ 8` (`us` C25).",
            },
            {
                  id: "u-2-1-1b",
                  unitCode: "2.1.1b",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Đọc hiểu mảng 3D & 4D (Ảnh, Phổ âm thanh & Batch)",
                  signature: "(C, H, W) | (B, C, H, W)",
                  meaning:
                        "Trong Machine Learning & Deep Learning, dữ liệu không dừng ở bảng `2D`. Ta xây dựng chiều cao hơn bằng cách **xếp chồng** các cấu trúc nhỏ hơn:\n" +
                        "• **Mảng `3D` `(lớp, hàng, cột)`**: xếp chồng nhiều bảng `2D` giống kích thước lại với nhau — ví dụ ảnh màu `RGB` có `3` kênh (Đỏ, Lục, Lam) kích thước `H × W`, hoặc phổ âm thanh `(1, 128, 173)`.\n" +
                        "• **Mảng `4D` `(batch, lớp, hàng, cột)`**: gom `B` mẫu `3D` thành một **lô (batch)** để đưa vào mô hình xử lý song song trong một lượt.",
                  why: "Đọc hiểu đúng ý nghĩa từng trục của `(C, H, W)` và `(B, C, H, W)` giúp bạn không lúng túng khi nạp ảnh hay phổ âm thanh vào PyTorch CNN.",
                  dataMechanism:
                        "• `a3` chứa `2` bảng `2 × 3` → `shape = (2, 2, 3)`. Khi lấy `a3[0]`, ta bóc bỏ lớp ngoài cùng để thu về bảng `2D` đầu tiên có shape `(2, 3)`.\n" +
                        "• `a4` chứa `2` mẫu `3D`, mỗi mẫu shape `(1, 2, 3)` → `shape = (2, 1, 2, 3)`. Lấy `a4[0]` thu về mẫu `3D` shape `(1, 2, 3)`.",
                  exampleFromNotebook:
                        'import numpy as np\na3 = np.array([[[1, 2, 3], [4, 5, 6]], [[7, 8, 9], [10, 11, 12]]])\na4 = np.array([[[[1, 2, 3], [4, 5, 6]]], [[[7, 8, 9], [10, 11, 12]]]])\nprint("3D:", a3.ndim, a3.shape, "-> a3[0]:", a3[0].shape)\nprint("4D:", a4.ndim, a4.shape, "-> a4[0]:", a4[0].shape)',
                  exampleOutput:
                        "3D: 3 (2, 2, 3) -> a3[0]: (2, 3)\n4D: 4 (2, 1, 2, 3) -> a4[0]: (1, 2, 3)",
                  beginnerGotcha:
                        "Đừng đếm chiều bằng cảm tính: hãy đọc từ **ngoài vào trong** (trục `0` là số lượng xấp ngoài cùng, trục cuối cùng luôn là số cột trong cùng). Thiếu 1 lớp ngoặc vuông khi gói batch sẽ khiến mô hình từ chối đầu vào `3D` thay vì `4D`.",
                  realWorldLink:
                        "Đọc shape tensor `(B, C, H, W)` xuyên suốt pipeline huấn luyện CNN (`us` C9, C21, C25).",
            },
            {
                  id: "u-2-1-2",
                  unitCode: "2.1.2",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Khởi tạo mảng hằng (np.zeros, np.ones, np.full)",
                  signature:
                        "np.zeros((2, 3)) | np.ones((2, 2)) | np.full((2, 2), 7) | np.zeros_like(x)",
                  meaning:
                        "Thay vì gõ tay từng phần tử hay nối dần bằng `list.append()`, ta thường cấp phát sẵn một mảng kích thước cố định bằng cách truyền một `shape` (dạng `tuple`, vd `(2, 3)`):\n" +
                        "• **`np.zeros(shape)`**: tạo mảng toàn số `0.0` (mặc định `dtype=float64`).\n" +
                        "• **`np.ones(shape)`**: tạo mảng toàn số `1.0` (mặc định `dtype=float64`).\n" +
                        "• **`np.full(shape, gia_tri)`**: tạo mảng điền kín cùng một hằng số tùy chọn (`dtype` suy ra từ `gia_tri`).\n" +
                        "• **`np.zeros_like(x)` / `np.ones_like(x)`**: tạo mảng toàn `0` hoặc `1` sao chép y hệt cả `shape` lẫn `dtype` của mảng `x` có sẵn.",
                  why: "Cấp phát sẵn bộ nhớ cho bộ đệm kết quả, mặt nạ (mask) hay mảng đếm đồng kích thước với dữ liệu gốc giúp code ngắn gọn và tránh cấp phát lại nhiều lần.",
                  dataMechanism:
                        "`np.zeros((2, 3))` xin vùng RAM `2 × 3 = 6` ô `float64` rồi ghi `0.0` vào mọi ô; `np.full((2, 2), 7)` tạo mảng `2 × 2` kiểu `int64` chứa toàn số `7`; còn `np.zeros_like(f)` đọc `f.shape` `(2, 2)` và `f.dtype` (`int64`) để tạo mảng `0` nguyên cùng kích thước.",
                  exampleFromNotebook:
                        'import numpy as np\nz = np.zeros((2, 3))\no = np.ones((2, 2))\nf = np.full((2, 2), 7)\nzl = np.zeros_like(f)\nprint("zeros:", z.dtype)\nprint(z)\nprint("ones[0,0]:", o[0, 0], "zeros_like:", zl.dtype, zl.shape)\nprint(f)',
                  exampleOutput:
                        "zeros: float64\n[[0. 0. 0.]\n [0. 0. 0.]]\nones[0,0]: 1.0 zeros_like: int64 (2, 2)\n[[7 7]\n [7 7]]",
                  beginnerGotcha:
                        "`np.zeros((2, 3))` bắt buộc phải có **ngoặc tròn kép** vì đối số đầu tiên là một `tuple` `(2, 3)` — viết `np.zeros(2, 3)` sẽ báo `TypeError` (NumPy hiểu nhầm số `3` là tham số `dtype`!).",
                  realWorldLink:
                        "Khởi tạo mảng đệm chứa đặc trưng `zeros` hoặc trọng số/mặt nạ hằng số.",
            },
            {
                  id: "u-2-1-2c",
                  unitCode: "2.1.2c",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Ma trận đơn vị (np.eye) & Cấp phát chưa khởi tạo (np.empty)",
                  signature: "np.eye(n) | np.empty((2, 2))",
                  meaning:
                        "Hai hàm khởi tạo đặc biệt khác với nhóm điền hằng số đồng nhất:\n" +
                        "• **`np.eye(n)`**: nhận một **số nguyên `n`** (không phải `tuple` shape) để tạo **ma trận đơn vị** vuông `n × n` có `1.0` trên đường chéo chính và `0.0` ở mọi ô còn lại.\n" +
                        "• **`np.empty(shape)`**: cấp phát vùng nhớ mà **không ghi giá trị khởi tạo** vào các ô nhằm tiết kiệm thời gian điền số ban đầu. Nội dung các ô trước khi gán là **không xác định** (có thể là bất kỳ bit rác nào còn sót trong RAM).",
                  why: "Dùng `np.eye(n)` trong đại số tuyến tính hoặc tạo vector one-hot, và dùng `np.empty` khi chuẩn bị ghi đè toàn bộ mảng ngay sau đó.",
                  dataMechanism:
                        "`np.eye(3)` tạo mảng `3 × 3` đặt `1.0` tại `(0,0)`, `(1,1)`, `(2,2)`. Với `e = np.empty((2, 2))`, ta phải ghi đè toàn bộ (`e[:] = 5.0`) trước khi đọc hoặc in.",
                  exampleFromNotebook:
                        'import numpy as np\neye3 = np.eye(3)\ne = np.empty((2, 2))\ne[:] = 5.0\nprint("eye(3):")\nprint(eye3)\nprint("empty sau khi ghi đè:")\nprint(e)',
                  exampleOutput:
                        "eye(3):\n[[1. 0. 0.]\n [0. 1. 0.]\n [0. 0. 1.]]\nempty sau khi ghi đè:\n[[5. 5.]\n [5. 5.]]",
                  beginnerGotcha:
                        "Tuyệt đối **không đọc hoặc tính toán trên `np.empty(...)` trước khi tự ghi đè mọi phần tử** — giá trị ban đầu không phải số `0` và không được đảm bảo cố định giữa các lần chạy.",
                  realWorldLink:
                        "Ma trận đơn vị trong ổn định nghiệm đại số và cấp phát bộ đệm tốc độ cao.",
            },
            {
                  id: "u-2-1-2b",
                  unitCode: "2.1.2b",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Sinh dãy số đều: np.arange vs np.linspace",
                  signature:
                        "np.arange(start, stop, step) | np.linspace(start, stop, num)",
                  meaning:
                        "Khi cần tạo dãy chỉ số hoặc trục thời gian tăng đều, ta có 2 hàm dễ nhầm:\n" +
                        "• **`np.arange(start, stop, step)`**: giống `range()` của Python nhưng trả về `ndarray`. Bạn chỉ định **bước nhảy `step`**, và dãy luôn **dừng trước `stop`** (nửa khoảng `[start, stop)`).\n" +
                        "• **`np.linspace(start, stop, num)`**: bạn chỉ định **tổng số điểm `num`**, NumPy tự tính khoảng cách đều nhau và **bao gồm cả hai đầu mút** `[start, stop]` (thích hợp cho số thực).",
                  why: "Sinh trục thời gian có số điểm khớp chính xác tuyệt đối với độ dài mảng sóng âm hoặc tạo dãy chỉ số dòng `0..N-1` trước khi xáo trộn.",
                  dataMechanism:
                        "`np.arange(0, 6, 2)` bước `+2` dừng trước `6` → `[0, 2, 4]` (3 số). `np.linspace(0, 6, 4)` chia đoạn `[0, 6]` thành `4` điểm (3 khoảng cách `2.0`) → `[0., 2., 4., 6.]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.arange(0, 6, 2)\nlin = np.linspace(0, 6, 4)\nprint("arange:", a)\nprint("linspace:", lin)',
                  exampleOutput: "arange: [0 2 4]\nlinspace: [0. 2. 4. 6.]",
                  beginnerGotcha:
                        "Dùng `np.arange` với bước nhảy số thực (vd `np.arange(0, 1, 0.1)`) dễ bị dư hoặc thiếu điểm cuối do sai số dấu phẩy động (`0.1 + 0.1 + ...`). Khi cần số lượng phần tử chính xác (như trục thời gian sóng âm), luôn dùng `np.linspace(...)`.",
                  realWorldLink:
                        "Mở khóa `np.arange(len(data))` (`income` C26) và `np.linspace(...)` dựng trục thời gian sóng âm (`us` C12).",
            },
            {
                  id: "u-2-1-3",
                  unitCode: "2.1.3",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Sinh số ngẫu nhiên tái lập (np.random.default_rng vs np.random.seed)",
                  signature:
                        "rng = np.random.default_rng(42) | rng.integers(low, high, size=...) | rng.normal(mean, std, size=...) | np.random.seed(42) | np.random.randint(low, high, size=...)",
                  meaning:
                        "Máy tính không tự nghĩ ra số ngẫu nhiên thực sự mà tính theo công thức toán học xuất phát từ một số mầm gọi là **`seed`**. Dùng cùng một `seed`, dãy số sinh ra sẽ giống hệt nhau ở mọi lần chạy (giúp tái lập thí nghiệm).\n" +
                        "• **Cách hiện đại `np.random.default_rng(seed)`**: tạo một bộ sinh **`rng` độc lập**, không bị ảnh hưởng nếu thư viện khác gọi hàm ngẫu nhiên:\n" +
                        "  - `rng.integers(low, high, size=...)`: sinh số nguyên phân bố đều trong nửa khoảng `[low, high)`.\n" +
                        "  - `rng.normal(mean, std, size=...)`: sinh số thực theo phân bố chuẩn (hình chuông) có trung bình `mean` và độ lệch chuẩn `std`.\n" +
                        "• **Cách cũ `np.random.seed(seed)`**: đặt hạt giống vào **trạng thái toàn cục** dùng chung cho cả chương trình, thường đi kèm **`np.random.randint(low, high, size=...)`** (phiên bản cũ tương đương `rng.integers`, cũng lấy nửa khoảng `[low, high)`).",
                  why: "Tạo dữ liệu giả lập để kiểm thử công thức và cố định `seed` giúp kết quả huấn luyện hoặc chia tập dữ liệu lặp lại y hệt nhau.",
                  dataMechanism:
                        "`rng1 = np.random.default_rng(42)` và `rng2 = np.random.default_rng(42)` có cùng hạt giống ban đầu nên dãy số sinh ra khớp nhau từng số một; mỗi lần gọi tiếp theo trên `rng1` lại cập nhật trạng thái riêng bên trong `rng1`. Tương tự, gọi lại `np.random.seed(42)` trước mỗi lần gọi `np.random.randint(...)` đặt lại trạng thái toàn cục về mốc `42` nên `seed1` và `seed2` giống hệt nhau.",
                  exampleFromNotebook:
                        'import numpy as np\nrng1 = np.random.default_rng(42)\nrng2 = np.random.default_rng(42)\nprint("rng1:", rng1.integers(0, 10, size=4))\nprint("rng2:", rng2.integers(0, 10, size=4))\nprint("normal:", rng1.normal(0, 1, size=2))\nnp.random.seed(42)\ns1 = np.random.randint(0, 10, size=4)\nnp.random.seed(42)\ns2 = np.random.randint(0, 10, size=4)\nprint("seed1:", s1, "seed2:", s2)',
                  exampleOutput:
                        "rng1: [0 7 6 4]\nrng2: [0 7 6 4]\nnormal: [0.7504512  0.94056472]\nseed1: [6 3 7 4] seed2: [6 3 7 4]",
                  beginnerGotcha:
                        "Hàm cũ `np.random.randint(0, 10)` và `rng.integers(0, 10)` đều **không bao gồm** cận trên `10` (chỉ sinh từ `0` đến `9`), ngược với `random.randint(0, 10)` của Python chuẩn **bao gồm cả** `10`!",
                  realWorldLink:
                        "Mở khóa `np.random.seed(seed)` trong `set_seed()` (`us` C4).",
            },
            {
                  id: "u-2-1-4",
                  unitCode: "2.1.4",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Quy tắc cố định dtype: Cắt cụt (truncation) & Tràn số (uint8 overflow)",
                  signature:
                        "a[0] = 9.8 (truncation) | uint8(250) + uint8(10) → 4 (overflow)",
                  meaning:
                        "Vì mọi ô trong `ndarray` chia sẻ một **độ rộng byte cố định** (`int64` = `8` byte, `uint8` = `1` byte `0..255`), mảng **không tự đổi `dtype`** khi gán hay cộng vượt khung:\n" +
                        "• **Cắt cụt (truncation):** Gán số thực vào mảng `int` sẽ chặt bỏ phần thập phân về phía `0` mà không báo lỗi.\n" +
                        "• **Tràn số (overflow):** Cộng trên `uint8` vượt `255` sẽ quay vòng modulo `256` (`250 + 10 → 4`).\n" +
                        "• **Quy tắc NEP 50 (NumPy 2.0+):** Cộng mảng với số nguyên Python thuần giữ nguyên `dtype` hẹp (`uint8 + 10 → uint8`), chỉ nâng lên `float` khi gặp số thực (`10.0`).",
                  why: "Nhận diện lỗi sai số âm thầm không hề ném exception trong tiền xử lý ảnh (`uint8`), gán chỉ số (`int`) và ép kiểu hỗn hợp ở NumPy 2.x.",
                  dataMechanism:
                        "`a = np.array([1, 2, 3])` có `dtype=int64`: gán `a[0] = 9.8` → giữ `9`; gán `a[1] = -2.7` → giữ `-2` (cắt về phía `0`). Với `u8 = np.array([250], dtype=np.uint8)`: theo quy tắc **NEP 50**, `u8 + 10` giữ `uint8` nên tràn vòng thành `[4]`, còn `u8 + 10.0` mới nâng thành `float64([260.])`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 2, 3])\na[0] = 9.8\na[1] = -2.7\nu = np.array([250], dtype=np.uint8) + np.array([10], dtype=np.uint8)\nu_nep = np.array([250], dtype=np.uint8) + 10\nu_flt = np.array([250], dtype=np.uint8) + 10.0\nprint("trunc:", a, "uint8:", u, "nep50:", u_nep, u_nep.dtype, "flt:", u_flt, u_flt.dtype)',
                  exampleOutput:
                        "trunc: [ 9 -2  3] uint8: [4] nep50: [4] uint8 flt: [260.] float64",
                  beginnerGotcha:
                        "NumPy **không ném exception** khi cắt cụt số thực hay khi tràn mảng `uint8` — dữ liệu sai âm thầm ngay tại chỗ!",
                  advancedNote:
                        "• Từ NumPy 2.0 (**NEP 50**), `np.array([250], dtype=np.uint8) + 10` giữ `uint8([4])` thay vì nâng lên `uint16([260])` như NumPy 1.x.\n• Khi cộng hai scalar rời như `np.uint8(250) + np.uint8(10)` trên NumPy 2.x, hệ thống phát `RuntimeWarning` cảnh báo tràn.",
                  realWorldLink:
                        "Tránh bẫy tràn pixel ảnh `uint8` và mất phần thập phân khi gán vào mảng số nguyên.",
            },
            {
                  id: "u-2-1-4b",
                  unitCode: "2.1.4b",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chuyển đổi kiểu dữ liệu (.astype()) & Bẫy độ chính xác float16",
                  signature: "arr.astype(float) | arr.astype(int) | np.float16 | arr.nbytes",
                  meaning:
                        "Vì kích thước byte mỗi ô của một `ndarray` đã cố định, muốn đổi kiểu dữ liệu bạn phải tạo một mảng mới bằng **`.astype(kieu_moi)`**:\n" +
                        "• **`.astype(kieu_moi)`**: cấp phát một **bản sao (copy)** hoàn toàn mới với kích thước ô mới (mảng gốc giữ nguyên `dtype` cũ).\n" +
                        "• **Ép sang `float` trước khi chia**: đưa mảng đếm `int` sang `float` (`cm.astype(float) / 10`) để giữ kết quả thập phân.\n" +
                        "• **Ép sang `int`**: cũng cắt cụt phần thập phân về phía `0` (vd `1.9 → 1`, `-2.7 → -2`), không làm tròn.\n" +
                        "• **`float16` & `.nbytes`**: thuộc tính `.nbytes` cho biết tổng số byte RAM mảng chiếm dụng. `float16` dùng 2 byte/ô thay vì 4 byte/ô của `float32` (giảm `50%` `.nbytes`), nhưng độ chính xác hẹp — số nhỏ cỡ `1e-4` cộng vào `1.0` hay phép cộng nhiều bước dễ bị làm tròn mất độ chính xác.",
                  why: "Biết cách chuyển `int → float` đúng lúc trước khi chuẩn hóa và cân nhắc đánh đổi RAM vs sai số khi cache đặc trưng `float16`.",
                  dataMechanism:
                        "`cm = np.array([[8, 2]])` (`int64`) → `cm_f = cm.astype(float)` tạo bản sao `float64` nên `cm.dtype` vẫn là `int64`, còn `cm_f / 10` ra `[[0.8, 0.2]]`. `f32` gồm 2 số `float32` chiếm `2 × 4 = 8` byte, chuyển sang `f16` chỉ còn `2 × 2 = 4` byte (`.nbytes`).",
                  exampleFromNotebook:
                        'import numpy as np\ncm = np.array([[8, 2]])\ncm_f = cm.astype(float)\nfloats = np.array([1.9, -2.7])\nf32 = np.array([1.0, 2.0], dtype=np.float32)\nf16 = f32.astype(np.float16)\nprint("cm dtype:", cm.dtype, "ratio:", cm_f / 10)\nprint("to_int:", floats.astype(int))\nprint("nbytes f32:", f32.nbytes, "f16:", f16.nbytes)\nprint("f16 1+1e-4:", np.array([1.0 + 1e-4], dtype=np.float16))',
                  exampleOutput:
                        "cm dtype: int64 ratio: [[0.8 0.2]]\nto_int: [ 1 -2]\nnbytes f32: 8 f16: 4\nf16 1+1e-4: [1.]",
                  beginnerGotcha:
                        "Cẩn thận khi dùng `float16`: như output `[1.]` ở trên, `1.0 + 1e-4` bị làm tròn mất phần `1e-4` vì `float16` chỉ giữ khoảng 3–4 chữ số có nghĩa! Chỉ dùng `float16` để lưu trữ/tính toán khi đã kiểm tra không mất chi tiết nhỏ.",
                  realWorldLink:
                        "Mở khóa `cm.astype(float) / cm.sum(...)` (`us` C41) và nền tảng `float16` cache (`us` C13).",
            },
            {
                  id: "u-2-1-5",
                  unitCode: "2.1.5",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: 'Tạo lưới tọa độ 2D (np.meshgrid: indexing="xy" vs "ij")',
                  signature:
                        'XX, YY = np.meshgrid(x, y, indexing="xy") | indexing="ij"',
                  meaning:
                        "Giả sử bạn có trục ngang `x = [1, 2, 3]` (`Nx=3` điểm) và trục dọc `y = [10, 20]` (`Ny=2` điểm), và bạn muốn tính giá trị trên **mọi cặp tọa độ `(x, y)`** (tổng cộng `2 × 3 = 6` điểm). `np.meshgrid(x, y)` nhân bản `x` và `y` thành hai ma trận 2D `XX` và `YY` sao cho mỗi ô `[i, j]` chứa một cặp `(XX[i, j], YY[i, j])`.\n" +
                        '• **`indexing="xy"` (mặc định)**: theo quy ước đồ thị Descartes (hàng ứng với `y`, cột ứng với `x`), nên `XX` và `YY` có shape **`(Ny, Nx)`**.\n' +
                        '• **`indexing="ij"`**: theo quy ước chỉ số ma trận (trục đầu ứng với tham số đầu `x`, trục sau ứng với `y`), nên shape là **`(Nx, Ny)`**.',
                  why: "Tính giá trị hàm 2 biến trên cả mặt phẳng (`Z = XX + YY`) bằng phép toán mảng song song thay vì viết 2 vòng `for` lồng nhau.",
                  dataMechanism:
                        'Với `x = [1, 2, 3]`, `y = [10, 20]`: `indexing="xy"` lặp `x` theo `2` hàng và lặp `y` theo `3` cột tạo hai bảng `(2, 3)`; còn `indexing="ij"` giữ `x` theo trục `0` cho shape `(3, 2)`.',
                  exampleFromNotebook:
                        'import numpy as np\nx = np.array([1, 2, 3])\ny = np.array([10, 20])\nXX_xy, YY_xy = np.meshgrid(x, y, indexing="xy")\nXX_ij, YY_ij = np.meshgrid(x, y, indexing="ij")\nprint("XX_xy:")\nprint(XX_xy)\nprint("YY_xy:")\nprint(YY_xy)\nprint("xy:", XX_xy.shape, "ij:", XX_ij.shape)\nprint(XX_xy + YY_xy)',
                  exampleOutput:
                        "XX_xy:\n[[1 2 3]\n [1 2 3]]\nYY_xy:\n[[10 10 10]\n [20 20 20]]\nxy: (2, 3) ij: (3, 2)\n[[11 12 13]\n [21 22 23]]",
                  beginnerGotcha:
                        'Thứ tự shape mặc định `indexing="xy"` là `(len(y), len(x))` — bị đảo ngược so với thứ tự truyền tham số `(x, y)`! Nếu bạn cần shape khớp đúng `(len(x), len(y))` như mảng số học, hãy truyền rõ `indexing="ij"`.',
                  realWorldLink:
                        "Mở khóa vẽ bề mặt hàm số & ranh giới quyết định bằng `contour`/`contourf` (`GĐ 3` & `GĐ 6`).",
            },
            {
                  id: "u-2-1-4c",
                  unitCode: "2.1.4c",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Làm tròn & So sánh gần đúng số thực (np.round & np.allclose)",
                  signature:
                        "np.round(arr, decimals=2) | arr.round(2) | np.allclose(a, b, rtol=1e-5, atol=1e-8)",
                  meaning:
                        "Số thực dấu phẩy động (`float64`, `float32`) biểu diễn số thập phân theo hệ nhị phân nên hay sinh sai số làm tròn cực nhỏ (như `0.1 + 0.2` ra `0.30000000000000004`). Vì vậy ta cần hai công cụ chuẩn của NumPy:\n" +
                        "• **`np.round(arr, decimals=0)`** (hoặc phương thức **`arr.round(decimals)`**): trả về bản sao làm tròn từng phần tử tới `decimals` chữ số thập phân.\n" +
                        "• **`np.allclose(a, b, rtol=1e-5, atol=1e-8)`**: kiểm tra hai mảng (hoặc số) có **gần bằng nhau** trong ngưỡng sai số tương đối `rtol` và tuyệt đối `atol` (`|a - b| <= atol + rtol * |b|`) hay không, trả về `True` hoặc `False`.",
                  why: "Hiển thị kết quả gọn gàng khi in log và kiểm tra hai phép tính số thực khớp nhau mà không bị gãy vì sai số cỡ `1e-16`.",
                  dataMechanism:
                        "`0.1 + 0.2 == 0.3` cho `False` vì lệch `~5.55e-17`, nhưng `np.allclose(0.1 + 0.2, 0.3)` nằm gọn trong ngưỡng cho phép nên trả `True`. Với `np.round(..., 2)`, `1.236` làm tròn thành `1.24`, còn ở chính giữa `.5` (như `2.5`, `3.5`), NumPy làm tròn về số chẵn gần nhất thành `[2., 4.]`.",
                  exampleFromNotebook:
                        'import numpy as np\nprint("0.1+0.2 == 0.3:", 0.1 + 0.2 == 0.3)\nprint("allclose scalar:", np.allclose(0.1 + 0.2, 0.3))\na = np.array([1.0, 2.0])\nb = np.array([1.0, 2.000001])\nprint("allclose arr:", np.allclose(a, b))\nprint("round 2:", np.round(np.array([1.236, 2.714]), 2))\nprint("round half:", np.array([2.5, 3.5]).round(0))',
                  exampleOutput:
                        "0.1+0.2 == 0.3: False\nallclose scalar: True\nallclose arr: True\nround 2: [1.24 2.71]\nround half: [2. 4.]",
                  beginnerGotcha:
                        "Đừng dùng `==` để so sánh hai mảng `float` vừa trải qua phép tính! Ngoài ra, `np.round(..., 0)` trên đuôi `.5` áp dụng quy tắc làm tròn về **số chẵn gần nhất** (`2.5 → 2.`, `3.5 → 4.`), không phải luôn làm tròn lên.",
                  realWorldLink:
                        "Làm tròn kết quả in log và kiểm chứng nghiệm ma trận/vector riêng bằng `np.allclose`.",
            },
            {
                  id: "u-2-2-1",
                  unitCode: "2.2.1",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Đổi hình dạng (.reshape, -1), Chuyển vị (.T) & Đổi thứ tự trục (np.transpose)",
                  signature: "x.reshape(2, 3) | x.reshape(3, -1) | mat.T | np.transpose(arr, (1, 2, 0))",
                  meaning:
                        "Đều cho ra bảng kích thước mới có cùng tổng phần tử (`.size`), nhưng `.reshape(...)` và chuyển vị (`.T` / `np.transpose`) hoạt động **khác hẳn nhau**:\n" +
                        "• **`.reshape(hàng, cột)`**: giữ nguyên thứ tự các số theo từng hàng trong RAM (row-major) rồi chỉ chia lại điểm ngắt dòng; truyền **`-1`** ở 1 chiều để NumPy tự tính `tổng_phần_tử // các_chiều_kia`.\n" +
                        "• **Khái niệm chỉ số trục (`axis`):** Trong mảng nhiều chiều, các chiều được đánh số từ `axis=0` (trục đầu tiên/hàng), `axis=1` (trục thứ hai/cột), `axis=2` (trục thứ ba)...\n" +
                        "• **`.T` (Transpose / Chuyển vị):** đảo ngược thứ tự các trục — trên bảng 2D `(m, n)`, hàng `i` và cột `j` đổi chỗ thành `(n, m)`.\n" +
                        "• **`np.transpose(arr, axes)`:** chỉ định rõ thứ tự trục mới trên mảng 3D/4D — vd ảnh từ `(C, H, W)` (`axis 0=C, 1=H, 2=W`) truyền `(1, 2, 0)` để đưa kênh `C` ra cuối thành `(H, W, C)` trước khi vẽ.",
                  why: "Đưa dữ liệu đầu vào về đúng kích thước hàng × cột hoặc đúng thứ tự trục `(H, W, C)` cho thư viện vẽ hình và mô hình.",
                  dataMechanism:
                        "`v = [1, 2, 3, 4, 5, 6]` (`(6,)`): `mat = v.reshape(2, 3)` chia theo hàng thành `[[1, 2, 3], [4, 5, 6]]`; `mat.reshape(3, -1)` tự suy ra `6 // 3 = 2` thành `[[1, 2], [3, 4], [5, 6]]`. `mat.T` lật cột `0` `[1, 4]` thành hàng `0`: `[[1, 4], [2, 5], [3, 6]]`. Với mảng 3D `img_chw` `(3, 2, 2)`, `np.transpose(img_chw, (1, 2, 0))` đưa trục `0` (3 kênh) xuống cuối thành `(2, 2, 3)`.",
                  exampleFromNotebook:
                        'import numpy as np\nv = np.array([1, 2, 3, 4, 5, 6])\nmat = v.reshape(2, 3)\nimg_chw = np.arange(12).reshape(3, 2, 2)\nimg_hwc = np.transpose(img_chw, (1, 2, 0))\nprint("reshape(3, -1):")\nprint(mat.reshape(3, -1))\nprint("transpose .T:")\nprint(mat.T)\nprint("3D CHW->HWC:", img_chw.shape, "->", img_hwc.shape)',
                  exampleOutput:
                        "reshape(3, -1):\n[[1 2]\n [3 4]\n [5 6]]\ntranspose .T:\n[[1 4]\n [2 5]\n [3 6]]\n3D CHW->HWC: (3, 2, 2) -> (2, 2, 3)",
                  beginnerGotcha:
                        "Đừng dùng `mat.reshape(3, 2)` để thay thế cho `mat.T` trên ma trận `(2, 3)`! Dù cả hai đều cho shape `(3, 2)`, `.reshape` cắt dãy phẳng theo hàng còn `.T` thực sự xoay trục hàng–cột nên giá trị các ô hoàn toàn khác nhau.",
                  realWorldLink:
                        "Mở khóa `.T` (`income` C37) và sắp lại chiều đặc trưng trước khi đưa vào mô hình.",
            },
            {
                  id: "u-2-2-1c",
                  unitCode: "2.2.1c",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Duỗi mảng 1D: .flatten() (Copy) vs .ravel() (View)",
                  signature: "mat.flatten() | mat.ravel()",
                  meaning:
                        "Cả `.flatten()` và `.ravel()` đều duỗi một mảng nhiều chiều (2D, 3D...) thành một vector `1D` theo thứ tự từng hàng, nhưng khác nhau về bộ nhớ:\n" +
                        "• **`.flatten()`**: luôn cấp phát một **bản sao (Copy)** độc lập. Sửa mảng kết quả không làm thay đổi mảng gốc.\n" +
                        "• **`.ravel()`**: cố gắng trả về một **View** dùng chung vùng RAM với mảng gốc (nhanh, không tốn thêm bộ nhớ). Chỉ tạo bản sao khi dữ liệu gốc không nằm liên tục (như sau `.T`).",
                  why: "Duỗi đặc trưng 2D thành vector 1D trước khi đưa vào mô hình tuyến tính mà không vô tình sửa hỏng dữ liệu gốc.",
                  dataMechanism:
                        "`mat = [[1, 2], [3, 4]]`: `f = mat.flatten()` cấp vùng nhớ riêng nên `f[0] = 77` giữ nguyên `mat[0, 0] == 1`. Sau đó `r = mat.ravel()` nhìn thẳng vào RAM liên tục của `mat` (View) nên `r[1] = 88` đổi luôn `mat[0, 1]` thành `88`. Ngược lại, `mat.T` có thứ tự ô không liên tục trong RAM nên `rt = mat.T.ravel()` buộc phải tạo bản sao: gán `rt[0] = 55` không hề đổi `mat[0, 0]` (vẫn là `1`).",
                  exampleFromNotebook:
                        'import numpy as np\nmat = np.array([[1, 2], [3, 4]])\nf = mat.flatten()\nf[0] = 77\nr = mat.ravel()\nr[1] = 88\nrt = mat.T.ravel()\nrt[0] = 55\nprint("mat:")\nprint(mat)\nprint("f:", f, "r:", r, "rt:", rt)',
                  exampleOutput:
                        "mat:\n[[ 1 88]\n [ 3  4]]\nf: [77  2  3  4] r: [ 1 88  3  4] rt: [55  3 88  4]",
                  beginnerGotcha:
                        "Sửa phần tử trên kết quả của `ravel()` thường làm thay đổi thẳng mảng gốc vì dùng chung RAM! Nếu cần duỗi mảng để chỉnh sửa an toàn, hãy dùng `flatten()` (hoặc `ravel().copy()`).",
                  realWorldLink:
                        "Duỗi ảnh/phổ âm thanh `2D` thành vector `1D` trước tầng Linear/MLP.",
            },
            {
                  id: "u-2-2-1b",
                  unitCode: "2.2.1b",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Thêm & Bớt trục độ dài 1 (np.expand_dims, np.newaxis / None vs np.squeeze)",
                  signature: "np.expand_dims(x, axis=0) | x[None, :, :] | x[:, np.newaxis] | np.squeeze(x, axis=0)",
                  meaning:
                        "Đôi khi tổng số phần tử không đổi nhưng ta cần bọc thêm hoặc gỡ bỏ một chiều có kích thước bằng `1`:\n" +
                        "• **`np.expand_dims(x, axis=...)`**: chèn thêm một trục mới độ dài `1` tại vị trí `axis` (vd biến một ảnh phổ `(4, 5)` thành một lô chứa 1 ảnh `(1, 4, 5)`).\n" +
                        "• **`np.newaxis` (bí danh của `None` trong chỉ số mảng)**: cách viết ngắn gọn tương đương `expand_dims` ngay trong ngoặc vuông — vd `v[:, np.newaxis]` (hoặc `v[:, None]`) biến vector `(3,)` thành ma trận cột `(3, 1)`.\n" +
                        "• **`np.squeeze(x, axis=...)`**: xóa bỏ trục có độ dài `1` tại vị trí `axis` chỉ định (nếu trục đó có độ dài `> 1` sẽ báo `ValueError`).\n" +
                        "• **`np.squeeze(x)` (không truyền `axis`)**: tự động xóa sạch **mọi trục có độ dài `1`**, còn các trục có độ dài `> 1` được giữ nguyên.",
                  why: "Khớp đúng số chiều đầu vào cho mô hình ảnh/CNN, biến nhanh vector 1D thành cột/hàng 2D cho Broadcasting hoặc gỡ bỏ chiều thừa.",
                  dataMechanism:
                        "`spec` `(4, 5)` → `expand_dims(spec, axis=0)` (hoặc `spec[None, :, :]`) chèn trục độ dài `1` vào đầu thành `(1, 4, 5)` → `squeeze(..., axis=0)` gỡ trục `0` trả lại `(4, 5)`. Vector `v` `(3,)` qua `v[:, np.newaxis]` thêm trục `1` ở cuối thành ma trận cột `(3, 1)`.",
                  exampleFromNotebook:
                        'import numpy as np\nspec = np.zeros((4, 5))\nbatched = np.expand_dims(spec, axis=0)\nback = np.squeeze(batched, axis=0)\ncol = np.array([1, 2, 3])[:, np.newaxis]\nmulti1 = np.zeros((1, 5, 1))\nprint("batched:", batched.shape, "back:", back.shape, "col:", col.shape)\nprint("squeeze all:", np.squeeze(multi1).shape)\ntry:\n    np.squeeze(multi1, axis=1)\nexcept ValueError as err:\n    print("err:", type(err).__name__)',
                  exampleOutput:
                        "batched: (1, 4, 5) back: (4, 5) col: (3, 1)\nsqueeze all: (5,)\nerr: ValueError",
                  beginnerGotcha:
                        "Gọi `np.squeeze(x)` mà **không truyền `axis=`** sẽ xóa sạch **mọi** chiều bằng `1` — rất dễ xóa nhầm luôn chiều Batch `= 1` khi chỉ suy luận 1 mẫu!",
                  realWorldLink:
                        "Mở khóa `.unsqueeze(0)` / `.squeeze(...)` (`us` C9, C25).",
            },
            {
                  id: "u-2-2-1d",
                  unitCode: "2.2.1d",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Rút số Python thuần từ mảng 1 phần tử (.item())",
                  signature: "arr1.item()",
                  meaning:
                        "Một mảng có shape `(1,)` hoặc `()` tuy chỉ chứa đúng `1` con số nhưng **vẫn là đối tượng `ndarray`** (hoặc NumPy scalar như `np.float64`), không phải kiểu `int`/`float` chuẩn của Python. Phương thức **`.item()`** rút phần tử duy nhất đó ra thành số Python thuần (`int`, `float` hoặc `bool`).",
                  why: "Tách giá trị số Python thuần để ghi log JSON, format chuỗi hoặc kiểm tra điều kiện an toàn mà không dính kiểu `ndarray`.",
                  dataMechanism:
                        "`arr = np.array([0.85])` có `shape=(1,)` và `size=1`. Gọi `arr.item()` lấy ra giá trị `0.85` với kiểu `float` của Python.",
                  exampleFromNotebook:
                        'import numpy as np\narr = np.array([0.85])\nscalar = arr.item()\nprint("type:", type(scalar).__name__, "val:", scalar)\ntry:\n    np.array([1.2, 3.4]).item()\nexcept ValueError as err:\n    print("err:", type(err).__name__)',
                  exampleOutput: "type: float val: 0.85\nerr: ValueError",
                  beginnerGotcha:
                        "Gọi `.item()` trên mảng rỗng (`size == 0`) hoặc mảng có từ **`2` phần tử trở lên** lập tức báo `ValueError: can only convert an array of size 1 to a Python scalar`.",
                  realWorldLink:
                        "Mở khóa `loss.item()` khi ghi nhật ký huấn luyện PyTorch (`us` C25).",
            },
            {
                  id: "u-2-2-2",
                  unitCode: "2.2.2",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Ghép mảng: np.concatenate, np.vstack / np.hstack vs np.stack",
                  signature:
                        "np.concatenate([a, b], axis=0) | np.vstack([m1, m2]) | np.hstack([m1, m2]) | np.stack([a, b], axis=0)",
                  meaning:
                        "Khi cần gộp nhiều mảng thành một mảng lớn, hãy phân biệt hai nhóm thao tác:\n" +
                        "• **`np.concatenate([a, b], axis=...)`**: nối tiếp dọc theo **một chiều đã có sẵn** (số chiều `.ndim` giữ nguyên). Có hai hàm viết tắt hay gặp: **`np.vstack([a, b])`** xếp nối dọc theo hàng (vertical, như `axis=0` trên mảng 2D, và với vector 1D `(3,)` sẽ tự xem như 2 hàng tạo `(2, 3)`) và **`np.hstack([a, b])`** nối ngang theo cột (horizontal, `axis=1` trên 2D hoặc nối đuôi trên 1D).\n" +
                        "• **`np.stack([a, b], axis=...)`**: xếp chồng các mảng có **shape y hệt nhau** lên nhau và **tạo thêm 1 chiều mới** tại vị trí `axis` (số chiều `.ndim` tăng thêm `1`).",
                  why: "Ghép nhiều vector đặc trưng hoặc thêm hàng/cột vào bảng dữ liệu (`concatenate`/`vstack`/`hstack`), hoặc gom nhiều mẫu thành một batch (`stack`).",
                  dataMechanism:
                        "`a, b` đều `(3,)`: `concatenate([a, b])` nối đuôi cho `(6,)`; `stack([a, b], axis=0)` và `vstack([a, b])` đều cho `(2, 3)`; `hstack([a, b])` cho `(6,)`. Trên 2 bảng `2 × 2` (`m1, m2`), `vstack([m1, m2])` (tức `axis=0`) cho `(4, 2)` còn `hstack([m1, m2])` (tức `axis=1`) cho `(2, 4)`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nc = np.concatenate([a, b])\ns0 = np.stack([a, b], axis=0)\ns1 = np.stack([a, b], axis=1)\nm1 = np.array([[1, 2], [3, 4]])\nm2 = np.array([[5, 6], [7, 8]])\nprint("concat 1D:", c.shape, c)\nprint("stack axis=0:", s0.shape)\nprint(s0)\nprint("stack axis=1:", s1.shape)\nprint(s1)\nprint("vstack 2D:", np.vstack([m1, m2]).shape, "hstack 2D:", np.hstack([m1, m2]).shape)\nprint(np.vstack([m1, m2]))\nprint(np.hstack([m1, m2]))',
                  exampleOutput:
                        "concat 1D: (6,) [1 2 3 4 5 6]\nstack axis=0: (2, 3)\n[[1 2 3]\n [4 5 6]]\nstack axis=1: (3, 2)\n[[1 4]\n [2 5]\n [3 6]]\nvstack 2D: (4, 2) hstack 2D: (2, 4)\n[[1 2]\n [3 4]\n [5 6]\n [7 8]]\n[[1 2 5 6]\n [3 4 7 8]]",
                  beginnerGotcha:
                        "Các mảng đưa vào `np.concatenate` phải khớp kích thước ở **mọi chiều trừ chiều nối**; còn `np.stack` bắt buộc các mảng phải có **shape giống hệt nhau hoàn toàn**.",
                  realWorldLink:
                        "Mở khóa `np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])` (`us` C19).",
            },
            {
                  id: "u-2-2-2b",
                  unitCode: "2.2.2b",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chèn & Xóa phần tử (np.insert, np.append, np.delete)",
                  signature:
                        "np.insert(a, 0, 99) | np.append(a, 50) | np.delete(a, 1)",
                  meaning:
                        "Vì `ndarray` có kích thước cố định trong RAM nên không thể tự nới rộng hay thu hẹp tại chỗ như Python `list`. Ba hàm sau đều **cấp phát một mảng mới hoàn toàn** (mảng gốc giữ nguyên):\n" +
                        "• **`np.insert(a, idx, val)`**: chèn `val` vào trước chỉ số `idx`.\n" +
                        "• **`np.append(a, val)`**: nối `val` vào cuối mảng.\n" +
                        "• **`np.delete(a, idx)`**: bỏ phần tử tại chỉ số `idx`.",
                  why: "Chèn cột hằng số `1` (bias) vào đầu vector đặc trưng hoặc loại bỏ một vị trí cố định mà không sửa mảng gốc.",
                  dataMechanism:
                        "`a = np.array([10, 20, 30])`: mỗi lần gọi `insert`, `append`, `delete` đều tạo vùng nhớ mới chứa kết quả, còn `a` vẫn giữ nguyên `[10, 20, 30]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([10, 20, 30])\nprint("insert:", np.insert(a, 0, 99))\nprint("append:", np.append(a, 40))\nprint("delete:", np.delete(a, 1))\nprint("a gốc:", a)',
                  exampleOutput:
                        "insert: [99 10 20 30]\nappend: [10 20 30 40]\ndelete: [10 30]\na gốc: [10 20 30]",
                  beginnerGotcha:
                        "Khác với `list.append()` sửa trực tiếp danh sách, `np.append` và `np.insert` phải **sao chép toàn bộ mảng sang vùng nhớ mới** — đặt chúng trong vòng lặp hàng nghìn lượt sẽ cực kỳ chậm (nên gom vào Python `list` rồi gọi `np.array(...)` một lần).",
                  realWorldLink:
                        "Chèn giá trị `1` cho bias Perceptron và tiền xử lý vector cố định.",
            },
            {
                  id: "u-2-2-2c",
                  unitCode: "2.2.2c",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Cắt mảng thành nhiều phần (np.split vs np.array_split)",
                  signature: "np.split(a, 2) | np.array_split(a, 3)",
                  meaning:
                        "Ngược với ghép mảng, khi cần chia một mảng dài thành nhiều khúc nhỏ:\n" +
                        "• **`np.split(a, n_phan, axis=0)`**: chia `a` dọc theo trục `axis` (mặc định `axis=0`: chia từng đoạn trên mảng `1D`, hoặc chia theo nhóm hàng trên bảng `2D`; muốn chia theo cột dùng `axis=1`) thành một Python `list` gồm `n_phan` mảng con **bằng nhau tuyệt đối** (mỗi mảng con là một **View** dùng chung RAM). Nếu chiều dài trục chia không chia hết cho `n_phan` sẽ báo `ValueError`.\n" +
                        "• **`np.array_split(a, n_phan, axis=0)`**: tương tự `split` nhưng **cho phép chia gần đều** khi tổng độ dài không chia hết.",
                  why: "Chia một chuỗi dữ liệu dài thành nhiều đoạn (segments/folds) để xử lý từng phần.",
                  dataMechanism:
                        "`a = [10, 20, 30, 40]` (4 phần tử): `np.split(a, 2)` cắt thành 2 mảng con dài 2 (`[10, 20]` và `[30, 40]`); còn `np.array_split(a, 3)` chia thành `[10, 20]`, `[30]`, `[40]`. Vì `parts[0]` là View cùng RAM với `a`, gán `parts[0][0] = 99` làm `a[0]` đổi theo thành `99`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([10, 20, 30, 40])\nparts = np.split(a, 2)\ns3 = np.array_split(a, 3)\nprint("split(2):", parts[0], parts[1])\nprint("array_split(3):", s3[0], s3[1], s3[2])\nparts[0][0] = 99\nprint("a sau khi sửa View:", a)',
                  exampleOutput:
                        "split(2): [10 20] [30 40]\narray_split(3): [10 20] [30] [40]\na sau khi sửa View: [99 20 30 40]",
                  beginnerGotcha:
                        "Mỗi mảng con do `np.split` trả về là một **View**, không phải bản sao độc lập — sửa phần tử trong đoạn cắt sẽ sửa luôn mảng gốc.",
                  realWorldLink:
                        "Chia đoạn chuỗi tín hiệu hoặc chia batch cố định.",
            },
            {
                  id: "u-2-2-3",
                  unitCode: "2.2.3",
                  stageOrder: 2,
                  lessonGroup: "2.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Cắt lát đa chiều (2D Slicing) & Cơ chế View vs .copy()",
                  signature: "sub = arr[0:2, 1:3] (View) | arr.copy() (Copy)",
                  meaning:
                        "Mở rộng cú pháp cắt lát `start:stop` từ `list` 1D lên bảng 2D bằng dấu phẩy: **`arr[lát_hàng, lát_cột]`** (vẫn giữ quy tắc nửa khoảng `[start, stop)` — không gồm `stop`).\n" +
                        '• **Slicing luôn trả về View**: mảng con `sub` chỉ là một "cửa sổ" nhìn thẳng vào vùng RAM của `arr` gốc. Mọi thay đổi trên `sub` sẽ **làm thay đổi cả `arr` gốc**!\n' +
                        "• **`.copy()`**: cấp phát một vùng RAM mới tách rời hoàn toàn để chỉnh sửa an toàn.",
                  why: "Khi tăng cường dữ liệu (data augmentation) như che `0.0` một vùng phổ âm thanh, bạn cần cắt đúng vùng hàng–cột và gọi `.copy()` trước để không làm hỏng dữ liệu gốc.",
                  dataMechanism:
                        "`a` là bảng `3 × 3`: `v = a[0:2, 1:3]` lấy hàng `0..1` và cột `1..2` (`[[2, 3], [5, 6]]`). Vì `v` là View cùng RAM, gán `v[0, 0] = 99` đổi luôn `a[0, 1]` thành `99`. Còn `b = a[0:2, 1:3].copy()` tách vùng nhớ riêng.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nv = a[0:2, 1:3]\nb = a[0:2, 1:3].copy()\nv[0, 0] = 99\nb[0, 1] = 77\nprint("a[0,1]:", a[0, 1], "a[0,2]:", a[0, 2])',
                  exampleOutput: "a[0,1]: 99 a[0,2]: 3",
                  beginnerGotcha:
                        "Khác hoàn toàn với Python `list` (`lst[1:3]` luôn tạo danh sách mới), cắt lát trên `ndarray` **không tạo bản sao**! Luôn gọi `.copy()` trước khi ghi đè lên mảng con.",
                  realWorldLink:
                        "Mở khóa che đoạn `augmented[:, :, start:end] = 0.0` an toàn sau khi gọi `.copy()` (`us` C11).",
            },
            {
                  id: "u-2-2-3c",
                  unitCode: "2.2.3c",
                  stageOrder: 2,
                  lessonGroup: "2.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Fancy Indexing & Boolean Mask (Luôn trả về Copy)",
                  signature: "arr[[0, 2]] (Copy) | arr[arr > 20] (Copy)",
                  meaning:
                        "Khi bạn muốn lấy các vị trí **rời rạc, không liên tiếp** thay vì một dải `start:stop`, NumPy cung cấp 2 cách:\n" +
                        "• **Fancy Indexing**: truyền một danh sách chỉ số (vd `arr[[0, 2]]`) để nhặt đúng các phần tử hoặc các hàng ở vị trí chỉ định.\n" +
                        "• **Boolean Mask**: truyền một mảng `True/False` cùng kích thước (vd `arr[arr > 20]`) để lọc các ô có giá trị `True`.\n" +
                        "Vì các ô rời rạc không tạo thành một bước nhảy đều trong RAM, cả hai cách này **luôn trả về bản sao (Copy)** độc lập.",
                  why: "Biết rằng kết quả từ Fancy Indexing hay Boolean Mask có thể sửa thoải mái mà không chạm vào mảng gốc, đồng thời tránh bẫy khi truyền 2 danh sách chỉ số.",
                  dataMechanism:
                        "`a = np.array([10, 20, 30, 40])`: `c = a[[0, 3]]` tạo bản sao `[10, 40]` và `masked = a[a > 20]` tạo bản sao `[30, 40]`, nên sửa `c[0] = 88` lẫn `masked[0] = 77` đều không làm thay đổi `a`. Trên 2D `m`, `m[[0, 1], [1, 2]]` ghép từng cặp `(0, 1)` và `(1, 2)` thành 2 số `[m[0,1], m[1,2]]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([10, 20, 30, 40])\nc = a[[0, 3]]\nc[0] = 88\nmasked = a[a > 20]\nmasked[0] = 77\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint("a:", a, "c:", c, "masked:", masked)\nprint("pairs:", m[[0, 1], [1, 2]])',
                  exampleOutput:
                        "a: [10 20 30 40] c: [88 40] masked: [77 40]\npairs: [2 6]",
                  beginnerGotcha:
                        "Truyền 2 list vào `m[[0, 1], [1, 2]]` trong NumPy **chỉ lấy 2 ô tọa độ `(0, 1)` và `(1, 2)`**, KHÔNG phải bảng con `2 × 2`! Muốn lấy bảng con theo danh sách chỉ số phải dùng `np.ix_` hoặc slice hai bước.",
                  realWorldLink:
                        "Lọc mẫu theo chỉ số hoặc mặt nạ điều kiện trong NumPy & PyTorch.",
            },
            {
                  id: "u-2-2-3b",
                  unitCode: "2.2.3b",
                  stageOrder: 2,
                  lessonGroup: "2.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Lặp for trên mảng 2D (duyệt theo trục 0 vs .flat)",
                  signature:
                        "for row in arr2d: (từng hàng 1D View) | for val in arr2d.flat: (từng ô đơn)",
                  meaning:
                        "Nhiều người mới nghĩ `for x in arr2d:` sẽ đi qua từng con số đơn lẻ trong bảng, nhưng thực tế:\n" +
                        "• **`for row in arr2d:`** luôn duyệt dọc theo **trục đầu tiên (`axis=0`)** — tức đi qua **từng hàng**. Nếu `arr2d` có shape `(3, 2)`, vòng lặp chạy **`3` lượt**, mỗi `row` là một mảng `1D` shape `(2,)` (và là **View** của hàng đó!).\n" +
                        "• **`for val in arr2d.flat:`** sử dụng bộ lặp phẳng `.flat` để duyệt qua **từng ô đơn lẻ** từ trái sang phải, từ trên xuống dưới. Mỗi phần tử nhận được là một **NumPy scalar** mang đúng `dtype` của mảng (vd `np.int64(1)` thay vì `int` thuần Python).",
                  why: "Tránh lỗi nhầm lẫn biến lặp `row` là một con số đơn và tránh vô tình sửa hỏng `arr2d` gốc khi thay đổi `row[0]`.",
                  dataMechanism:
                        "`a` shape `(3, 2)`: `list(a.flat)` trải thành 6 phần tử NumPy scalar (`np.int64(1)`, ... — cách hiển thị chuẩn của NumPy 2.x). Khi chạy `for row in a:`, mỗi `row` là mảng 1D View shape `(2,)`, nên gán `row[0] = 99` ở hàng đầu tiên sẽ đổi thẳng `a[0, 0]` thành `99`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([[1, 2], [3, 4], [5, 6]])\nprint("flat:", list(a.flat))\nfor row in a:\n    print("row:", row, "shape:", row.shape)\n    if row[0] == 1:\n        row[0] = 99\nprint("a after view edit:")\nprint(a)',
                  exampleOutput:
                        "flat: [np.int64(1), np.int64(2), np.int64(3), np.int64(4), np.int64(5), np.int64(6)]\nrow: [1 2] shape: (2,)\nrow: [3 4] shape: (2,)\nrow: [5 6] shape: (2,)\na after view edit:\n[[99  2]\n [ 3  4]\n [ 5  6]]",
                  beginnerGotcha:
                        "Vì mỗi `row` trong `for row in arr2d:` là **View**, lệnh `row[0] = 0` bên trong vòng lặp sẽ **sửa thẳng vào mảng `arr2d` gốc**! Ngoài ra, nếu có thể tính bằng phép toán mảng (vectorized), hãy tránh dùng vòng `for` trên từng ô vì rất chậm.",
                  realWorldLink:
                        "Hiểu đúng hành vi duyệt từng mẫu trong batch `2D`/`3D` của NumPy và PyTorch.",
            },
            {
                  id: "u-2-3-1",
                  unitCode: "2.3.1",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Ufuncs & Toán tử từng phần tử (+, -, *, /, //, np.abs, np.sqrt, np.exp, np.log)",
                  signature: "A + B | A - B | A * B | A / B | A // B | np.abs(x) | np.sqrt(x) | np.exp(x) | np.log(x)",
                  meaning:
                        "Với Python `list`, toán tử `+` dùng để nối hai danh sách và không thể viết `list_a * list_b` hay `math.sqrt(list_a)` mà phải lặp `for` từng phần tử.\n" +
                        "Trong NumPy, các phép toán `+`, `-`, `*`, `/`, `//` và **Ufuncs (Universal Functions)** như `np.abs`, `np.sqrt`, `np.exp`, `np.log` chạy bằng mã C đã biên dịch và tự động áp dụng phép tính lên **từng ô tương ứng (element-wise)** cùng lúc. Lưu ý phép chia thường `/` trên mảng nguyên vẫn trả về `float64`, còn chia lấy phần nguyên **`//`** làm tròn xuống (floor) và giữ kiểu nguyên nếu hai vế đều nguyên.",
                  why: "Thay thế vòng lặp Python chậm chạp bằng biểu thức toán mảng ngắn gọn, chạy nhanh gấp hàng chục đến hàng trăm lần trên dữ liệu lớn.",
                  dataMechanism:
                        "`w = [1., 2., 3.]` và `x = [4., 5., 6.]`: `+`, `-`, `*`, `/` tính trên từng cặp vị trí (`1*4, 2*5, 3*6 → [4., 10., 18.]`); trên mảng nguyên `np.array([7, 8])`, `/ 2` ra `float64([3.5, 4.])` còn `// 2` ra `int64([3, 4])`; `np.abs` lấy trị tuyệt đối từng ô; `np.sqrt([4, 9])` lấy căn (`[2., 3.]`); `np.exp` tính $e^x$ và `np.log` tính $\\ln(x)$.",
                  exampleFromNotebook:
                        'import numpy as np\nw = np.array([1.0, 2.0, 3.0])\nx = np.array([4.0, 5.0, 6.0])\nints = np.array([7, 8])\nprint("+:", w + x, "-:", x - w)\nprint("*:", w * x, "/:", np.round(x / w, 2))\nprint("int / vs //:", ints / 2, ints // 2)\nprint("abs:", np.abs(np.array([-3, 0, 5])))\nprint("sqrt:", np.sqrt(np.array([4, 9])))\nprint("exp:", np.round(np.exp(np.array([0.0, 1.0])), 2))\nprint("log:", np.round(np.log(np.array([1.0, 2.0])), 2))',
                  exampleOutput:
                        "+: [5. 7. 9.] -: [3. 3. 3.]\n*: [ 4. 10. 18.] /: [4.  2.5 2. ]\nint / vs //: [3.5 4. ] [3 4]\nabs: [3 0 5]\nsqrt: [2. 3.]\nexp: [1.   2.72]\nlog: [0.   0.69]",
                  beginnerGotcha:
                        "Toán tử `*` trong NumPy luôn là **nhân từng ô tương ứng**, KHÔNG phải nhân ma trận (hai mảng phải cùng shape hoặc tương thích Broadcasting, nếu lệch shape sẽ báo `ValueError`).",
                  realWorldLink:
                        "Viết mọi công thức tiền xử lý, hàm mất mát và chuẩn hóa đặc trưng không dùng vòng `for`.",
            },
            {
                  id: "u-2-3-1b",
                  unitCode: "2.3.1b",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Nhân ma trận @ vs np.dot (Quy tắc hình dạng 1D & 2D)",
                  signature: "A @ B | np.dot(1D, 1D) → scalar | np.dot(1D, 2D col) → (1,)",
                  meaning:
                        "Khác với `*` (nhân từng ô), phép nhân đại số tuyến tính lấy tổng các tích theo trục khớp nhau:\n" +
                        "• **`A @ B` (nhân ma trận chuẩn)**: khớp chiều trong `(m, k) @ (k, n) → (m, n)` (lấy tích vô hướng từng hàng của `A` với từng cột của `B`).\n" +
                        "• **`np.dot(a, b)`** đổi hình dạng đầu ra tùy theo số chiều đầu vào:\n" +
                        "  1. `1D (k,) · 1D (k,) → scalar` (1 con số duy nhất).\n" +
                        "  2. `1D (k,) · 2D (k, n) → 1D (n,)` — nên khi `n = 1` (cột `(k, 1)`), kết quả là **mảng `(1,)`**, KHÔNG phải scalar!\n" +
                        "  3. `2D (m, k) · 2D (k, n) → 2D (m, n)` giống `@`.",
                  why: "Không bị sập hoặc sai shape âm thầm khi tính tích vô hướng Perceptron `w · x` với vector `1D` vs ma trận cột `2D`.",
                  dataMechanism:
                        "`w` `(3,)`, `x1d` `(3,)`, `x2d` `(3, 1)`: `np.dot(w, x1d)` gộp mất trục `3` duy nhất → `32` (scalar). Còn `np.dot(w, x2d)` gộp trục `3` nhưng giữ lại trục `1` của `x2d` → `array([32])` shape `(1,)`!",
                  exampleFromNotebook:
                        'import numpy as np\nw = np.array([1, 2, 3])\nx1d = np.array([4, 5, 6])\nx2d = np.array([[4], [5], [6]])\nprint("dot 1D:", np.dot(w, x1d))\nprint("dot 1D*2D:", np.dot(w, x2d), "shape:", np.dot(w, x2d).shape)\nprint("2D @ 2D:", (w.reshape(1, 3) @ x2d).shape)',
                  exampleOutput:
                        "dot 1D: 32\ndot 1D*2D: [32] shape: (1,)\n2D @ 2D: (1, 1)",
                  beginnerGotcha:
                        "Rất dễ nhầm `np.dot(w, x_col)` với `w` `(3,)` và `x_col` `(3, 1)` trả ra scalar giống `1D · 1D` — thực tế nó trả về **mảng `(1,)`**, phải gọi `.item()` nếu cần số đơn thuần. Với mảng `>= 3D`, luôn dùng `@` thay cho `np.dot`.",
                  realWorldLink:
                        "Nền toán trực tiếp cho công thức Perceptron và tầng `nn.Linear` (`GĐ 8`).",
            },
            {
                  id: "u-2-3-2",
                  unitCode: "2.3.2",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Quy tắc Broadcasting (3 bước đối chiếu từ phải sang trái)",
                  signature:
                        "(2, 3) + scalar | (2, 3) + (3,) → (2, 3) | (3, 1) + (1, 2) → (3, 2) | (2, 3) + (2,) → ValueError",
                  meaning:
                        '**Broadcasting** tự "co giãn ảo" các chiều bằng `1` để tính toán giữa hai mảng khác shape (không nhân bản tốn RAM) theo **3 bước từ phải sang trái**:\n' +
                        "1. **Đệm `1` bên trái:** Shape ngắn hơn được thêm `1` vào bên trái (`(3,)` → `(1, 3)`).\n" +
                        "2. **Đối chiếu từng cặp từ phải sang trái:** Khớp nếu **bằng nhau** hoặc **một bên bằng `1`** (vd `(3, 1) + (1, 2) → (3, 2)`); ngược lại báo `ValueError`.\n" +
                        "3. **Co giãn ảo:** Chiều bằng `1` lặp ảo cho khớp chiều kia.",
                  why: "Giải thích vì sao có thể cộng 1 hằng số, tạo bảng tích/hiệu giữa vector cột và hàng `(m, 1) + (1, n)`, hoặc chuẩn hóa theo từng kênh `(B, C, H, W) - (1, C, 1, 1)` không cần vòng `for`.",
                  dataMechanism:
                        "• `(2, 3) + 10` (`(1, 1)`) → cộng `10` vào mọi ô.\n• `(2, 3) + (3,)` (`(1, 3)`) → cộng theo cột.\n• `(3, 1) + (1, 2)` → broadcast 2 phía thành `(3, 2)`.\n• `(2, 3) + (2,)` (`(1, 2)`) → chiều cuối `3 vs 2` → `ValueError`.",
                  exampleFromNotebook:
                        'import numpy as np\nmat = np.array([[1, 2, 3], [4, 5, 6]])\nrow_vec = np.array([10, 20, 30])\ncol_vec = np.array([[10], [100]])\nb2 = np.array([[1], [2], [3]]) + np.array([[10, 20]])\nprint("mat + 10:")\nprint(mat + 10)\nprint("mat + row_vec:")\nprint(mat + row_vec)\nprint("mat + col_vec:")\nprint(mat + col_vec)\nprint("2-sided (3,1)+(1,2):", b2.shape)\nprint(b2)\ntry:\n    mat + np.array([10, 20])\nexcept ValueError as err:\n    print("mismatch err:", type(err).__name__)',
                  exampleOutput:
                        "mat + 10:\n[[11 12 13]\n [14 15 16]]\nmat + row_vec:\n[[11 22 33]\n [14 25 36]]\nmat + col_vec:\n[[ 11  12  13]\n [104 105 106]]\n2-sided (3,1)+(1,2): (3, 2)\n[[11 21]\n [12 22]\n [13 23]]\nmismatch err: ValueError",
                  beginnerGotcha:
                        "Bẫy ma trận vuông: chia `(3, 3) / (3,)` **không hề báo lỗi** — Bước 1 tự đệm `(3,)` thành `(1, 3)` rồi chia nhầm theo từng **cột** thay vì theo từng **hàng** (muốn chia theo hàng phải có shape `(3, 1)`)!",
                  realWorldLink:
                        "Mở khóa chuẩn hóa `(log_mels - mean) / (std + 1e-6)` (`us` C9) và `cm / cm.sum(axis=1, keepdims=True)` (`us` C41).",
            },
            {
                  id: "u-2-3-3",
                  unitCode: "2.3.3",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Mặt nạ Boolean (&, |, ~) & Rút gọn .any() / .all()",
                  signature: "(a > 2) & (a < 7) | ~mask | mask.any() | mask.all()",
                  meaning:
                        "So sánh trên mảng NumPy (vd `a > 2`) không trả về một chữ `True/False` đơn lẻ mà tạo ra một **mảng mặt nạ `bool`** cùng kích thước (`[False, True, True]`).\n" +
                        "• **`&` (VÀ), `|` (HOẶC), `~` (PHỦ ĐỊNH)**: kết hợp các mảng `bool` **theo từng ô** (bắt buộc bọc ngoặc từng điều kiện vì trong Python `&`, `|` ưu tiên cao hơn `>`, `<`).\n" +
                        "• **`.any()`**: rút cả mảng `bool` về `1` giá trị `True/False` (`True` nếu có **ít nhất 1 ô** là `True`).\n" +
                        "• **`.all()`**: trả về `True` chỉ khi **toàn bộ mọi ô** đều là `True`.",
                  why: "Xây dựng điều kiện lọc phức hợp (tuổi từ 18 đến 65) và kiểm tra nhanh xem mảng có vi phạm điều kiện nào không.",
                  dataMechanism:
                        "`a = [1, 5, 8]`: `(a > 2)` cho `[False, True, True]`, `(a < 7)` cho `[True, True, False]`; ghép `&` từng ô thành `[False, True, False]`. Gọi `.any()` thấy có 1 ô `True` → `True`; `(a > 0).all()` cả 3 ô `> 0` → `True`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 5, 8])\nmask = (a > 2) & (a < 7)\nprint("mask:", mask, "not:", ~mask)\nprint("any:", mask.any(), "all>0:", (a > 0).all())\nprint("or:", (a < 2) | (a > 7))',
                  exampleOutput:
                        "mask: [False  True False] not: [ True False  True]\nany: True all>0: True\nor: [ True False  True]",
                  beginnerGotcha:
                        "Viết thiếu ngoặc như `a > 2 & a < 7` sẽ bị Python phân tích thành `a > (2 & a) < 7` rồi báo `ValueError`! Luôn bọc ngoặc từng vế so sánh: `(a > 2) & (a < 7)`.",
                  realWorldLink:
                        "Mở khóa mặt nạ lọc boolean ở NumPy & Pandas (`income` C7, C9, C11, C26).",
            },
            {
                  id: "u-2-3-3b",
                  unitCode: "2.3.3b",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Truthiness trên Mảng: Bẫy if arr: & (1,) vs >=2",
                  signature: "if e.item() != 0: | if mask.any(): | ValueError on size >= 2",
                  meaning:
                        "**Truthiness** là cách Python đánh giá một biến là `True` hay `False` khi đặt sau `if`, `while`, `and`, `or`, `not`. Khác với `list` Python (chỉ xét rỗng hay không rỗng), `ndarray` phản ứng tùy số phần tử:\n" +
                        "• **Mảng có đúng `1` phần tử (`shape=(1,)` hoặc `()`)**: vẫn ép được sang `bool` theo giá trị ô duy nhất (`np.array([0])` → `False`, `np.array([3])` → `True`).\n" +
                        "• **Mảng có `>= 2` phần tử**: Python không biết coi cả mảng là `True` hay `False` nên lập tức ném **`ValueError`**!\n" +
                        "• **Mảng rỗng (`size == 0`, như `np.array([])`)**: trên **NumPy 2.0+**, `bool(arr)` cũng ném **`ValueError`** (khác với NumPy `1.x` cũ trả về `False` kèm `DeprecationWarning`). Vì vậy không bao giờ viết `if arr:` để kiểm tra mảng khác rỗng — hãy viết rõ **`if arr.size > 0:`**.",
                  why: "Tránh lỗi kinh điển `ValueError: The truth value of an array... is ambiguous` và không viết nhầm `if arr:` để kiểm tra mảng rỗng.",
                  dataMechanism:
                        "`e1 = np.array([0])` và `e_true = np.array([3])` (đều 1 phần tử) → `bool(e1)` là `False`, `bool(e_true)` là `True`. Ngược lại, trên NumPy 2.x cả `e2 = np.array([0, 0])` (`size=2`) lẫn `e_empty = np.array([])` (`size=0`) khi đặt trong `if arr:` đều ném `ValueError`; muốn kiểm tra an toàn qua mọi phiên bản phải dùng `(e2 != 0).any()`, `e_empty.size > 0` hoặc `e_true.item() != 0`.",
                  exampleFromNotebook:
                        'import numpy as np\ne1 = np.array([0])\ne_true = np.array([3])\ne2 = np.array([0, 0])\ne_empty = np.array([])\nprint("bool(e1):", bool(e1), "bool(e_true):", bool(e_true), "item:", e_true.item() != 0)\nprint("any nonzero:", (e2 != 0).any())\nfor arr in [e2, e_empty]:\n    try:\n        if arr:\n            print("ok")\n    except ValueError as err:\n        print("size", arr.size, "err:", type(err).__name__)',
                  exampleOutput:
                        "bool(e1): False bool(e_true): True item: True\nany nonzero: False\nsize 2 err: ValueError\nsize 0 err: ValueError",
                  beginnerGotcha:
                        "Đừng bao giờ dựa vào việc mảng `(1,)` tự ép `bool` được trong `if arr:` — chỉ cần kích thước mảng đổi từ `1` sang `2` hoặc `0`, code sẽ nổ `ValueError`. Hãy luôn viết rõ `.any()`, `.all()`, `.size > 0` hoặc `.item() != 0`.",
                  realWorldLink:
                        "Tránh lỗi truthiness khi viết điều kiện kiểm tra sai số hoặc lọc mảng ở NumPy & Pandas.",
            },
            {
                  id: "u-2-3-4",
                  unitCode: "2.3.4",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chuẩn vector L2 (np.linalg.norm) & Chuẩn hóa đơn vị",
                  signature: "np.linalg.norm(v) | v / np.linalg.norm(v) | norm(X, axis=1)",
                  meaning:
                        "Hàm **`np.linalg.norm(v)`** tính **độ dài hình học (chuẩn L2 / Euclid)** của vector: căn bậc hai của tổng bình phương mọi tọa độ $\\sqrt{v_1^2 + v_2^2 + \\dots}$.\n" +
                        "• **Chuẩn hóa đơn vị (L2 normalization)**: chia vector cho độ dài của chính nó (`v / np.linalg.norm(v)`) để đưa độ dài mới về đúng **`1.0`** mà vẫn giữ nguyên hướng.\n" +
                        "• **Tính độ dài cho nhiều vector theo hàng**: với bảng `X` shape `(số_mẫu, số_chiều)`, truyền `axis=1` để tính riêng chuẩn của từng hàng thành mảng 1D `(số_mẫu,)` (cơ chế tham số `axis` sẽ học chi tiết ở Bài `2.4`).",
                  why: "Đo khoảng cách Euclid (KNN) và chuẩn hóa vector đặc trưng về cùng độ dài `1.0` trước khi đo độ tương đồng góc (cosine similarity).",
                  dataMechanism:
                        "`v = [3.0, 4.0]` → `norm(v) = sqrt(3^2 + 4^2) = 5.0` → `unit = v / 5.0 = [0.6, 0.8]` → `norm(unit) = sqrt(0.36 + 0.64) = 1.0`.",
                  exampleFromNotebook:
                        'import numpy as np\nv = np.array([3.0, 4.0])\nnorm_v = np.linalg.norm(v)\nunit_v = v / norm_v\nX = np.array([[3.0, 4.0], [0.0, 5.0]])\nprint("norm:", norm_v, "unit_v:", unit_v, "unit_norm:", np.linalg.norm(unit_v))\nprint("batch norms:", np.linalg.norm(X, axis=1))',
                  exampleOutput:
                        "norm: 5.0 unit_v: [0.6 0.8] unit_norm: 1.0\nbatch norms: [5. 5.]",
                  beginnerGotcha:
                        "Nếu vector toàn số `0.0` thì `norm(v) == 0.0` — phép chia `v / norm(v)` sẽ sinh `NaN`! Thực tế luôn cộng `1e-12` (hoặc `np.maximum(norm, 1e-12)`) dưới mẫu số.",
                  realWorldLink:
                        "Nền toán cho khoảng cách `KNN`, chuẩn hóa `L2` và `clip_grad_norm_` (`GĐ 8`).",
            },
            {
                  id: "u-2-3-4b",
                  unitCode: "2.3.4b",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Hệ phương trình, Nghịch đảo & Định thức (solve, inv, det)",
                  signature: "np.linalg.solve(A, b) | np.linalg.inv(A) | np.linalg.det(A)",
                  meaning:
                        "Ba phép toán cốt lõi trên **ma trận vuông `A`** trong gói `np.linalg`:\n" +
                        "• **`np.linalg.det(A)`**: tính **định thức** của `A`. Nếu `det(A) == 0` thì `A` bị **suy biến (singular)** — các hàng/cột phụ thuộc nhau nên không thể đảo ngược.\n" +
                        "• **`np.linalg.inv(A)`**: tìm **ma trận nghịch đảo** $A^{-1}$ sao cho $A @ A^{-1} = I$ (ma trận đơn vị).\n" +
                        "• **`np.linalg.solve(A, b)`**: giải trực tiếp hệ phương trình tuyến tính $Ax = b$ tìm vector nghiệm $x$.",
                  why: "Là nền toán để giải trực tiếp hồi quy tuyến tính (Normal Equation) và kiểm tra tính khả nghịch của ma trận trước khi biến đổi.",
                  dataMechanism:
                        "Với hệ $2x_1 + x_2 = 1$ và $x_1 + 3x_2 = 2$: `det(A) = 2*3 - 1*1 = 5.0` (khác `0`, giải được). `solve(A, b)` tìm ra `x = [0.2, 0.6]`, kiểm tra `A @ x` ra đúng `[1., 2.]`. Tính `A_inv = np.linalg.inv(A)` rồi nhân `A @ A_inv` khớp `np.eye(2)` (`True` theo `np.allclose`), và `A_inv @ b` cũng ra `[0.2, 0.6]`.",
                  exampleFromNotebook:
                        'import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([1.0, 2.0])\nx = np.linalg.solve(A, b)\nA_inv = np.linalg.inv(A)\nprint("det:", np.round(np.linalg.det(A), 2))\nprint("solve:", np.round(x, 2), "check A@x:", np.round(A @ x, 2))\nprint("A@inv == I:", np.allclose(A @ A_inv, np.eye(2)), "inv@b:", np.round(A_inv @ b, 2))',
                  exampleOutput:
                        "det: 5.0\nsolve: [0.2 0.6] check A@x: [1. 2.]\nA@inv == I: True inv@b: [0.2 0.6]",
                  beginnerGotcha:
                        "Khi giải hệ $Ax = b$, **luôn ưu tiên `np.linalg.solve(A, b)` thay cho `np.linalg.inv(A) @ b`** vì vừa nhanh hơn vừa ít tích tụ sai số làm tròn dấu phẩy động hơn. Gọi `inv(A)` khi `det(A) == 0` sẽ ném `LinAlgError`.",
                  realWorldLink:
                        "Nền giải nghiệm đóng hồi quy tuyến tính và kiểm tra suy biến ma trận.",
            },
            {
                  id: "u-2-3-4c",
                  unitCode: "2.3.4c",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "[Mở rộng] Trị riêng & Vector riêng (np.linalg.eig)",
                  signature: "vals, vecs = np.linalg.eig(A) | vals[k] | vecs[:, k]",
                  meaning:
                        "Khi nhân ma trận vuông `A` với một vector bất kỳ, vector đó thường bị xoay sang hướng khác. Tuy nhiên có những hướng đặc biệt $v$ mà khi nhân qua `A`, nó **không bị xoay mà chỉ co giãn** theo một hệ số $\\lambda$: $Av = \\lambda v$. Hàm **`np.linalg.eig(A)`** trả về cặp `(vals, vecs)`:\n" +
                        "• **Vector riêng (`vecs`):** các hướng đặc biệt giữ nguyên phương.\n" +
                        "• **Trị riêng (`vals`):** hệ số co giãn $\\lambda$ tương ứng trên mỗi hướng đó. Vì tổng quát một ma trận thực có thể có nghiệm phức (`complex`), ta thường lấy thuộc tính **`.real`** để trích phần thực khi `A` đối xứng (trị riêng đều là số thực).",
                  why: "Là nền toán trực tiếp của thuật toán giảm chiều **PCA** (tìm các trục phương sai lớn nhất của dữ liệu).",
                  dataMechanism:
                        "`vals, vecs = np.linalg.eig(A)` giải nén tương thích cả NumPy 1.x lẫn 2.x, trả về mảng trị riêng `vals` và ma trận `vecs` (mỗi **cột** `[:, k]` là một vector riêng ứng với `vals[k]`). Với `A` đối xứng, `.real` lấy phần thực để in `[1.38 3.62]`. Với cột `0`, `A @ v0` khớp `lam0 * v0` theo `np.allclose`.",
                  exampleFromNotebook:
                        'import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nvals, vecs = np.linalg.eig(A)\nlam0 = vals[0]\nv0 = vecs[:, 0]\nprint("eigvals:", np.round(vals.real, 2))\nprint("A@v0 == lam0*v0:", np.allclose(A @ v0, lam0 * v0))',
                  exampleOutput: "eigvals: [1.38 3.62]\nA@v0 == lam0*v0: True",
                  beginnerGotcha:
                        "Lưu ý từng vector riêng nằm theo **cột** `vecs[:, k]`, không phải theo hàng `vecs[k]`! (Trên **NumPy >= 2.0**, đối tượng trả về còn cho phép đọc dạng thuộc tính `res.eigenvalues`, `res.eigenvectors`, nhưng giải nén `vals, vecs = ...` chạy được trên mọi phiên bản NumPy).",
                  realWorldLink:
                        "Nền toán cho phép phân tích thành phần chính `PCA` (`GĐ 6`).",
            },
            {
                  id: "u-2-3-5",
                  unitCode: "2.3.5",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  term: "[Mở rộng] Tổng kết Chỉ số Tổng quát (np.einsum)",
                  signature:
                        'np.einsum("ij,jk->ik", A, B) | np.einsum("bij,bjk->bik", X, W)',
                  meaning:
                        '`np.einsum("trục_vào -> trục_ra", mảng...)` cho phép bạn đặt tên mỗi trục bằng 1 chữ cái và mô tả phép toán theo các quy tắc:\n' +
                        '1. **Chữ cái trùng nhau giữa các mảng vào** (vd `j` trong `"ij,jk->ik"`): nhân các phần tử tương ứng dọc theo trục đó.\n' +
                        '2. **Chữ cái lặp lại trong cùng 1 mảng** (vd `i` trong `"ii->"`): rút ra các phần tử trên đường chéo chính (`A[i, i]`).\n' +
                        "3. **Chữ cái có ở vế trái nhưng vắng mặt ở vế phải** (vd `j` mất đi ở `->ik`, hoặc `i` mất đi ở `ii->`): tự động cộng tổng qua trục đó (nên `ii->` cộng toàn bộ đường chéo chính thành vết ma trận `trace`).\n" +
                        '4. **Thứ tự chữ cái ở vế phải**: quyết định hình dạng và thứ tự trục đầu ra (vd `"ij->ji"` là chuyển vị).',
                  why: "Viết gọn các phép nhân/cộng gộp tensor 3D–4D phức tạp (như nhân từng ma trận trong một batch `bij,bjk->bik`) thành 1 dòng rõ nghĩa.",
                  dataMechanism:
                        '`"ij->ji"` đổi hàng `i` thành cột; `"ij,jk->ik"` nhân cùng `j` rồi cộng tổng theo `j` (`A @ B`); `"ii->"` cộng đường chéo chính (trace); `"bij,bjk->bik"` giữ trục batch `b` và nhân từng cặp ma trận `(i, j) × (j, k)` thành `(b, i, k)`.',
                  exampleFromNotebook:
                        'import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nX = np.ones((2, 2, 3))\nW = np.ones((2, 3, 4))\nprint("T:")\nprint(np.einsum("ij->ji", A))\nprint("matmul:")\nprint(np.einsum("ij,jk->ik", A, B))\nprint("trace:", np.einsum("ii->", A), "batch:", np.einsum("bij,bjk->bik", X, W).shape)',
                  exampleOutput:
                        "T:\n[[1 3]\n [2 4]]\nmatmul:\n[[19 22]\n [43 50]]\ntrace: 5 batch: (2, 2, 4)",
                  beginnerGotcha:
                        "Hai trục mang cùng một chữ cái bắt buộc phải có **độ dài bằng nhau**, nếu lệch sẽ báo `ValueError`. Luôn viết rõ dấu `->` vì nếu bỏ quên `->`, NumPy tự sắp chữ cái đầu ra theo bảng chữ cái rất khó kiểm soát.",
                  realWorldLink:
                        "Đọc hiểu các phép biến đổi đa chiều hiện đại trong NumPy và PyTorch (`torch.einsum`).",
            },
            {
                  id: "u-2-4-0",
                  unitCode: "2.4.0",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Tổng hợp cơ bản trên toàn mảng (.sum(), .min(), .max(), .mean(), .std())",
                  signature: "arr.sum() | arr.min() | arr.max() | arr.mean() | arr.std()",
                  meaning:
                        "Thay vì viết vòng `for` cộng dồn hoặc tìm cực trị từng ô, NumPy cung cấp các phương thức tổng hợp gộp **toàn bộ phần tử** của mảng (dù là `1D`, `2D` hay nhiều chiều) thành **1 con số vô hướng (scalar)** duy nhất khi không truyền `axis`:\n" +
                        "• **`.sum()`** (hoặc `np.sum(arr)`): tổng tất cả các phần tử.\n" +
                        "• **`.min()` / `.max()`**: giá trị nhỏ nhất / lớn nhất trong toàn mảng.\n" +
                        "• **`.mean()`**: trung bình cộng toàn mảng (`tổng / số phần tử`).\n" +
                        "• **`.std()`**: độ lệch chuẩn (standard deviation) — đo mức độ phân tán dữ liệu quanh giá trị trung bình (bằng `0.0` nếu mọi ô giống hệt nhau; mặc định NumPy chia cho tổng số phần tử `N`, tức `ddof=0`).",
                  why: "Nắm chắc các phép thống kê nền tảng trên toàn mảng trước khi tách tính toán riêng theo từng hàng hoặc từng cột bằng `axis`.",
                  dataMechanism:
                        "`arr = [[2, 4], [6, 8]]` có 4 phần tử `[2, 4, 6, 8]`: không truyền `axis` nên NumPy gộp cả bảng thành `sum = 20`, `min = 2`, `max = 8`, `mean = 20 / 4 = 5.0`, và `std = sqrt(((2-5)^2 + (4-5)^2 + (6-5)^2 + (8-5)^2) / 4) ≈ 2.24`. Trên NumPy 2.x, kết quả trả về dạng NumPy scalar (gọi `.item()` nếu cần số Python thuần).",
                  exampleFromNotebook:
                        'import numpy as np\narr = np.array([[2, 4], [6, 8]])\nprint("sum:", arr.sum(), "min:", arr.min(), "max:", arr.max())\nprint("mean:", arr.mean(), "std:", np.round(arr.std(), 2))\nprint("same:", arr.sum() == np.sum(arr))',
                  exampleOutput:
                        "sum: 20 min: 2 max: 8\nmean: 5.0 std: 2.24\nsame: True",
                  beginnerGotcha:
                        "Trên bảng `2D`, gọi `arr.sum()` hay `arr.mean()` mà không truyền `axis=` sẽ gộp sạch cả bảng thành 1 con số duy nhất chứ không tính theo từng hàng/cột. Ngoài ra, `arr.std()` của NumPy mặc định chia cho `N` (`ddof=0`), khác với Pandas `.std()` mặc định chia cho `N - 1` (`ddof=1`).",
                  realWorldLink:
                        "Nền tảng cho `x.mean()`, `x.std()` trong chuẩn hóa Z-score (`u-2-4-4b`) và tổng hợp theo trục (`u-2-4-1`).",
            },
            {
                  id: "u-2-4-1",
                  unitCode: "2.4.1",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "axis=0 vs axis=1 & keepdims=True",
                  signature: "arr.mean(axis=1) | cm.sum(axis=1, keepdims=True)",
                  meaning:
                        "Trên bảng 2D `(số_hàng, số_cột)`, trục `0` là chiều dọc (hàng) và trục `1` là chiều ngang (cột). Khi gọi hàm tổng hợp (`sum`, `mean`, `max`), tham số `axis=k` chỉ định **trục nào sẽ bị ép gộp biến mất**:\n" +
                        "• **`axis=0`**: ép gộp toàn bộ các hàng lại → cho ra **1 kết quả cho mỗi cột** (shape `(số_cột,)`).\n" +
                        "• **`axis=1`**: ép gộp toàn bộ các cột lại → cho ra **1 kết quả cho mỗi hàng** (shape `(số_hàng,)`).\n" +
                        "• **`keepdims=True`**: không xóa trục vừa gộp mà giữ lại nó với kích thước `1` (vd `(số_hàng, 1)`) để Broadcasting chia khớp từng hàng!",
                  why: "Chuẩn hóa đúng từng hàng của bảng 2D (như chia từng hàng ma trận nhầm lẫn cho tổng số mẫu của hàng đó) mà không bị Broadcasting chia nhầm sang cột.",
                  dataMechanism:
                        "`m` shape `(2, 2)`: `m.sum(axis=0)` cộng dọc từng cột ra `[6, 9]` `(2,)`; `m.sum(axis=1, keepdims=True)` cộng ngang từng hàng nhưng giữ trục cột `1` thành `[[5], [10]]` `(2, 1)` để `m / row_sum` chia đúng từng hàng.",
                  exampleFromNotebook:
                        'import numpy as np\nm = np.array([[4, 1], [2, 8]])\nprint("axis=0:", m.sum(axis=0), "axis=1:", m.sum(axis=1))\nrow_sum = m.sum(axis=1, keepdims=True)\nprint("keepdims shape:", row_sum.shape)\nprint(m / row_sum)',
                  exampleOutput:
                        "axis=0: [6 9] axis=1: [ 5 10]\nkeepdims shape: (2, 1)\n[[0.8 0.2]\n [0.2 0.8]]",
                  beginnerGotcha:
                        'Người mới rất hay nhầm "`axis=0` là tính theo từng hàng". Cách nhớ chuẩn xác nhất: **`axis=k` là trục bị ép biến mất**, nên `axis=0` ép gộp hết các hàng thành 1 dòng đại diện cho từng cột.',
                  realWorldLink:
                        "Mở khóa `mfcc.mean(axis=1)` (`us` C19) và `cm.sum(axis=1, keepdims=True)` (`us` C41).",
            },
            {
                  id: "u-2-4-2",
                  unitCode: "2.4.2",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chọn giá trị & Tìm chỉ số với np.where (3 đối số vs 1 đối số)",
                  signature: "np.where(cond, x, y) | np.where(cond)[0]",
                  meaning:
                        "`np.where` có **2 chế độ dùng hoàn toàn khác nhau** tùy số lượng đối số bạn truyền:\n" +
                        "• **3 đối số `np.where(cond, x, y)`**: hoạt động như `if-else` cho từng ô — vị trí nào `cond` là `True` lấy từ `x`, ngược lại lấy từ `y`.\n" +
                        "• **1 đối số `np.where(cond)`**: không trả về giá trị mà trả về **tọa độ các ô `True`** dưới dạng một **`tuple` gồm `ndim` mảng chỉ số** (1 mảng cho mỗi chiều). Do đó trên mảng `1D`, phải lấy `[0]` để rút mảng chỉ số ra khỏi `tuple`!",
                  why: "Gán nhãn nhị phân hàng loạt không cần `for`, và tìm ngay danh sách chỉ số các mẫu dự đoán sai trên tập kiểm thử.",
                  dataMechanism:
                        "`trues != preds` cho `[False, True, False, True]`: `np.where(cond)` bọc kết quả trong tuple 1 phần tử `(array([1, 3]),)`, nên `np.where(cond)[0]` rút ra `[1 3]`. Trên bảng `2D` `grid = [[0, 5], [8, 0]]`, `np.where(grid > 0)` trả về `tuple` 2 mảng `(rows, cols)` ứng với tọa độ `(0, 1)` và `(1, 0)`.",
                  exampleFromNotebook:
                        'import numpy as np\ntrues = np.array([1, 0, 2, 1])\npreds = np.array([1, 2, 2, 0])\nstatus = np.where(trues == preds, "OK", "ERR")\nraw_tuple = np.where(trues != preds)\nmis_idx = raw_tuple[0]\ngrid = np.array([[0, 5], [8, 0]])\nrows, cols = np.where(grid > 0)\nprint("status:", status)\nprint("raw type:", type(raw_tuple).__name__, "len:", len(raw_tuple), "idx:", mis_idx)\nprint("2D rows:", rows, "cols:", cols)',
                  exampleOutput:
                        "status: ['OK' 'ERR' 'OK' 'ERR']\nraw type: tuple len: 1 idx: [1 3]\n2D rows: [0 1] cols: [1 0]",
                  beginnerGotcha:
                        "Quên `[0]` sau `np.where(cond)` trên mảng `1D` khiến bạn cầm nhầm một **`tuple`** `(array([1, 3]),)` chứ không phải `ndarray` chỉ số.",
                  realWorldLink:
                        "Mở khóa `mis_indices = np.where(all_trues != all_preds)[0]` tìm các mẫu đoán sai (`us` C46).",
            },
            {
                  id: "u-2-4-2c",
                  unitCode: "2.4.2c",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Tìm tọa độ khác 0 / True: np.nonzero vs np.argwhere",
                  signature: "np.nonzero(cond) | np.argwhere(cond)",
                  meaning:
                        "Cả hai hàm đều dùng để tìm vị trí các ô khác `0` (hoặc `True`), nhưng trả về **hai cấu trúc hoàn toàn khác nhau**:\n" +
                        "• **`np.nonzero(cond)`**: giống hệt `np.where(cond)` 1 đối số — trả về một **`tuple` gồm các mảng trục** `(mảng_hàng, mảng_cột)` (dùng để truyền thẳng vào chỉ mục `grid[rows, cols]`).\n" +
                        "• **`np.argwhere(cond)`**: gom từng tọa độ lại thành **một mảng `2D` shape `(số_điểm, ndim)`** — mỗi hàng là một cặp `[hàng, cột]` (tiện để duyệt `for r, c in np.argwhere(cond):`).",
                  why: "Chọn đúng hàm tùy mục đích: cần truyền vào `grid[idx]` thì dùng `nonzero`, cần lặp từng cặp tọa độ `[r, c]` thì dùng `argwhere`.",
                  dataMechanism:
                        "`grid = [[0, 5], [8, 0]]` có `2` ô khác `0` tại `(0, 1)` và `(1, 0)`. `nonzero(grid)` tách trục thành `(array([0, 1]), array([1, 0]))`; còn `argwhere(grid)` gộp từng điểm thành `[[0, 1], [1, 0]]` shape `(2, 2)`.",
                  exampleFromNotebook:
                        'import numpy as np\ngrid = np.array([[0, 5], [8, 0]])\nrows, cols = np.nonzero(grid)\ncoords = np.argwhere(grid)\nprint("nonzero rows:", rows, "cols:", cols)\nprint("argwhere shape:", coords.shape)\nprint(coords)',
                  exampleOutput:
                        "nonzero rows: [0 1] cols: [1 0]\nargwhere shape: (2, 2)\n[[0 1]\n [1 0]]",
                  beginnerGotcha:
                        "`np.argwhere(cond)` luôn trả về mảng **2D** kể cả khi đầu vào chỉ là mảng **1D** (vd shape `(2, 1)`), nên không dùng trực tiếp `arr[np.argwhere(...)]` để cắt mảng 1D như `np.nonzero(cond)[0]` được.",
                  realWorldLink:
                        "Truy vết tọa độ điểm ảnh hoặc ô ma trận thỏa ngưỡng điều kiện.",
            },
            {
                  id: "u-2-4-2b",
                  unitCode: "2.4.2b",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Giới hạn giá trị trong đoạn [min, max] (np.clip)",
                  signature: "np.clip(a, a_min, a_max)",
                  meaning:
                        "**`np.clip(a, a_min, a_max)`** kẹp toàn bộ giá trị của mảng `a` nằm gọn trong đoạn `[a_min, a_max]`: mọi số nhỏ hơn `a_min` bị ép lên `a_min`, mọi số lớn hơn `a_max` bị kéo xuống `a_max`, các số nằm trong đoạn giữ nguyên. Có thể truyền `None` cho một đầu nếu chỉ muốn chặn một phía.",
                  why: "Chặn giá trị xác suất không chạm `0.0` hay vượt `1.0` (tránh lỗi `log(0) = -inf` khi tính hàm mất mát) và kẹp giá trị ngoại lai.",
                  dataMechanism:
                        "`[-2.0, 0.5, 1.8]` qua `np.clip(..., 1e-7, 1.0)`: `-2.0` nhỏ hơn `1e-7` nên đổi thành `1e-7`; `0.5` giữ nguyên; `1.8` lớn hơn `1.0` nên đổi thành `1.0`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([-2, 5, 12])\nprobs = np.array([0.0, 0.4, 1.2])\nprint("clipped:", np.clip(a, 0, 10))\nprint("safe_probs:", np.clip(probs, 1e-7, 1.0))\nprint("min_only:", np.clip(a, 0, None))',
                  exampleOutput:
                        "clipped: [ 0  5 10]\nsafe_probs: [1.e-07 4.e-01 1.e+00]\nmin_only: [ 0  5 12]",
                  beginnerGotcha:
                        "`np.clip` trả về mảng mới (không sửa `a` tại chỗ trừ khi truyền `out=a`), và nếu `a_min > a_max` kết quả mọi phần tử sẽ bị ép hết về `a_max`.",
                  realWorldLink:
                        "Kẹp xác suất an toàn trước khi tính cross-entropy và chặn biên đặc trưng.",
            },
            {
                  id: "u-2-4-2d",
                  unitCode: "2.4.2d",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Lọc giá trị duy nhất & Đếm tần suất (np.unique)",
                  signature: "np.unique(y) | np.unique(y, return_counts=True)",
                  meaning:
                        "**`np.unique(a)`** lọc ra các giá trị khác nhau có trong mảng (và **tự động sắp xếp tăng dần**).\n" +
                        "• Mặc định `np.unique(a)` chỉ trả về **1 mảng** các giá trị duy nhất.\n" +
                        "• Khi bật **`return_counts=True`**, hàm trả về một cặp `(mảng_giá_trị, mảng_tần_suất)` cho biết mỗi giá trị xuất hiện bao nhiêu lần.",
                  why: "Kiểm tra tập dữ liệu có bao nhiêu nhãn lớp và phát hiện nhanh tình trạng mất cân bằng lớp (class imbalance).",
                  dataMechanism:
                        "`y = [1, 0, 2, 1]` sau khi lọc trùng và sắp tăng dần là `[0, 1, 2]`, đếm số lần xuất hiện tương ứng là `[1, 2, 1]`.",
                  exampleFromNotebook:
                        'import numpy as np\ny = np.array([1, 0, 2, 1])\nprint("unique only:", np.unique(y))\nvals, cnts = np.unique(y, return_counts=True)\nprint("vals:", vals, "cnts:", cnts)',
                  exampleOutput:
                        "unique only: [0 1 2]\nvals: [0 1 2] cnts: [1 2 1]",
                  beginnerGotcha:
                        "Nếu viết `vals, cnts = np.unique(y)` mà **quên `return_counts=True`**, `np.unique` chỉ trả về 1 mảng duy nhất (dài 3), nên lệnh unpack 2 biến sẽ báo `ValueError: too many values to unpack`!",
                  realWorldLink:
                        "Kiểm đếm phân bố nhãn lớp trong tiền xử lý dữ liệu (`income` & `us`).",
            },
            {
                  id: "u-2-4-3a",
                  unitCode: "2.4.3a",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Tìm vị trí cực trị (.argmax() & .argmin())",
                  signature: "probs.argmax() | probs.argmin() | batch_probs.argmax(axis=1)",
                  meaning:
                        "Khác với `.max()` / `.min()` trả về *giá trị* lớn nhất/nhỏ nhất, **`.argmax()` / `.argmin()`** trả về **chỉ số vị trí** của phần tử lớn nhất/nhỏ nhất.\n" +
                        "• Trên mảng `1D`: trả về 1 chỉ số nguyên.\n" +
                        "• Trên bảng `2D` `(số_mẫu, số_lớp)`: truyền **`axis=1`** để rút ra nhãn lớp có xác suất cao nhất cho **từng mẫu**.",
                  why: "Chuyển vector xác suất dự đoán của mô hình (vd `[0.05, 0.70, 0.25]`) thành nhãn lớp dự đoán (`1`).",
                  dataMechanism:
                        "`probs = [0.05, 0.70, 0.15, 0.10]`: giá trị lớn nhất `0.70` nằm ở vị trí `1` → `argmax()` trả `1`; nhỏ nhất `0.05` ở vị trí `0` → `argmin()` trả `0`.",
                  exampleFromNotebook:
                        'import numpy as np\nprobs = np.array([0.05, 0.70, 0.15, 0.10])\nbatch = np.array([[0.1, 0.8, 0.1], [0.6, 0.2, 0.2]])\nprint("1D argmax:", probs.argmax(), "argmin:", probs.argmin())\nprint("batch pred:", batch.argmax(axis=1))',
                  exampleOutput: "1D argmax: 1 argmin: 0\nbatch pred: [1 0]",
                  beginnerGotcha:
                        "Nếu gọi `batch.argmax()` trên mảng 2D mà **quên `axis=1`**, NumPy tự duỗi phẳng toàn bộ bảng trước khi tìm chỉ số nên trả ra 1 con số duy nhất thay vì mảng dự đoán cho từng mẫu!",
                  realWorldLink:
                        "Chuyển xác suất softmax thành nhãn lớp dự đoán trong đánh giá mô hình (`us` C40).",
            },
            {
                  id: "u-2-4-3",
                  unitCode: "2.4.3",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "np.sort vs np.argsort & Lấy Top-K ([::-1][:k])",
                  signature: "np.sort(probs) | np.argsort(probs)[::-1][:3]",
                  meaning:
                        "Phân biệt hàm sắp xếp **giá trị** và hàm lấy **chỉ số vị trí**:\n" +
                        "• **`np.sort(a)`**: trả về bản sao chứa các **giá trị** đã sắp xếp tăng dần.\n" +
                        "• **`np.argsort(a)`**: giữ nguyên mảng gốc và trả về **mảng chỉ số vị trí** xếp theo thứ tự tăng dần của giá trị.\n" +
                        "• **Lấy Top-K cao nhất**: kết hợp `np.argsort(probs)[::-1][:k]` để đảo thành giảm dần rồi cắt `k` vị trí đầu.",
                  why: "Từ mảng xác suất dự đoán của mô hình, tìm ngay Top-3 nhãn lớp có xác suất cao nhất theo thứ tự từ cao xuống thấp.",
                  dataMechanism:
                        "`probs = [0.05, 0.70, 0.15, 0.10]` (chỉ số `0, 1, 2, 3`): `np.argsort(probs)` xếp theo giá trị tăng dần `[0.05, 0.10, 0.15, 0.70]` → ra chỉ số `[0, 3, 2, 1]`; đảo `[::-1]` thành `[1, 2, 3, 0]`; cắt `[:3]` được `[1, 2, 3]`.",
                  exampleFromNotebook:
                        'import numpy as np\nprobs = np.array([0.05, 0.70, 0.15, 0.10])\nprint("sort:", np.sort(probs))\nprint("argsort:", np.argsort(probs))\nprint("top3:", np.argsort(probs)[::-1][:3])',
                  exampleOutput:
                        "sort: [0.05 0.1  0.15 0.7 ]\nargsort: [0 3 2 1]\ntop3: [1 2 3]",
                  beginnerGotcha:
                        "`np.argsort` mặc định luôn sắp **tăng dần** từ bé đến lớn! Nếu quên đảo ngược `[::-1]` trước khi cắt `[:3]`, bạn sẽ lấy nhầm Top-3 lớp có xác suất **thấp nhất**.",
                  realWorldLink:
                        "Mở khóa `top3_indices = np.argsort(probs)[::-1][:3]` (`us` C48).",
            },
            {
                  id: "u-2-4-4",
                  unitCode: "2.4.4",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Giá trị đặc biệt nan / inf (isnan, isinf, nanmean, nan_to_num)",
                  signature:
                        "np.isnan(x) | np.isinf(x) | np.nanmean(x) | np.nan_to_num(x)",
                  meaning:
                        "Trong tính toán số thực (chuẩn IEEE 754), có hai giá trị đặc biệt thay cho việc làm sập chương trình:\n" +
                        "• **`np.nan` (Not a Number)**: biểu thị giá trị thiếu hoặc phép tính bất định. Với số thực Python thuần, `0.0 / 0.0` ném `ZeroDivisionError`; trong phép chia mảng số thực NumPy, kết quả tương ứng là `np.nan` (thường kèm `RuntimeWarning`). Mọi phép `mean()`, `sum()` chạm `nan` đều lây lan thành `nan`.\n" +
                        "• **`np.inf` (Infinity)**: biểu thị vô cực. Số thực Python thuần `1.0 / 0.0` ném `ZeroDivisionError`, còn phép chia mảng số thực NumPy cho kết quả `np.inf` (thường kèm `RuntimeWarning`); tràn số thực cũng có thể tạo `inf`.\n" +
                        "• **Công cụ xử lý**: `np.isnan(x)` / `np.isinf(x)` kiểm tra vị trí lỗi; `np.nanmean(x)` tính trung bình mà **bỏ qua `nan`**; `np.nan_to_num(x, nan=0.0, posinf=...)` thay thế `nan`/`inf` bằng số hợp lệ.",
                  why: "Một ô `NaN` duy nhất bị lọt vào dữ liệu sẽ làm toàn bộ hàm mất mát (loss) và trọng số mô hình biến thành `NaN`.",
                  dataMechanism:
                        "`np.mean([2.0, np.nan, 4.0])` cộng dính `np.nan` nên trả về `nan`, còn `np.nanmean(...)` bỏ qua ô `nan` và chia `(2.0 + 4.0) / 2 = 3.0`.",
                  exampleFromNotebook:
                        'import numpy as np\ntry:\n    1.0 / 0.0\nexcept ZeroDivisionError:\n    print("Python float division: ZeroDivisionError")\nnp_division = np.array([0.0, 1.0]) / 0.0\nprint("NumPy array division:", np_division)\narr = np.array([2.0, np.nan, np.inf, 4.0])\nprint("isnan:", np.isnan(arr), "isinf:", np.isinf(arr))\nprint("nanmean:", np.nanmean(np.array([2.0, np.nan, 4.0])))\nprint("clean:", np.nan_to_num(arr, nan=0.0, posinf=99.0))',
                  exampleOutput:
                        "Python float division: ZeroDivisionError\nNumPy array division: [nan inf]\nisnan: [False  True False False] isinf: [False False  True False]\nnanmean: 3.0\nclean: [ 2.  0. 99.  4.]",
                  beginnerGotcha:
                        "Theo chuẩn IEEE 754, giá trị bất định `NaN` không bằng bất kỳ thứ gì kể cả chính nó — nên viết `x == np.nan` **luôn trả về `False`**; bắt buộc phải kiểm tra bằng `np.isnan(x)`.",
                  realWorldLink:
                        "Phát hiện và lọc giá trị thiếu/bất định trong dữ liệu số trước khi đưa vào mô hình ML/DL.",
            },
            {
                  id: "u-2-4-4b",
                  unitCode: "2.4.4b",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chuẩn hóa Z-score an toàn: (x - mean) / (std + 1e-6)",
                  signature: "(x - x.mean()) / (x.std() + 1e-6)",
                  meaning:
                        "**Chuẩn hóa Z-score** biến đổi mảng dữ liệu về thang đo có **trung bình xấp xỉ `0`** và **độ lệch chuẩn xấp xỉ `1`** bằng công thức `(x - x.mean()) / (x.std() + 1e-6)`.\n" +
                        "Hằng số rất nhỏ **`1e-6`** (gọi là **epsilon**) được cộng vào mẫu số để ngăn phép chia cho `0` khi gặp đoạn dữ liệu phẳng (toàn số giống nhau).",
                  why: "Nếu một đoạn âm thanh toàn số `0` (im lặng hoàn toàn), `std == 0`; thiếu `+ 1e-6` sẽ tạo `0.0 / 0.0 = NaN` làm hỏng cả quá trình huấn luyện.",
                  dataMechanism:
                        "Với mảng `[10., 20., 30.]` (`mean=20`, `std≈8.16`), kết quả ra đối xứng quanh `0` là `[-1.22, 0., 1.22]`. Với mảng im lặng `zeros((2, 2))` (`mean=0, std=0`), chia cho `(0 + 1e-6)` trả về `0.0` an toàn.",
                  exampleFromNotebook:
                        'import numpy as np\nx = np.array([10.0, 20.0, 30.0])\nz = (x - x.mean()) / (x.std() + 1e-6)\nsilent = np.zeros((2, 2))\nnorm_silent = (silent - silent.mean()) / (silent.std() + 1e-6)\nprint("z:", np.round(z, 2))\nprint("silent:")\nprint(norm_silent)',
                  exampleOutput:
                        "z: [-1.22  0.    1.22]\nsilent:\n[[0. 0.]\n [0. 0.]]",
                  beginnerGotcha:
                        "Quên `+ 1e-6` dưới mẫu số khi chuẩn hóa từng mẫu riêng lẻ trên dữ liệu im lặng (`std == 0`) sẽ tạo ra `NaN` và lan truyền làm hỏng toàn bộ batch!",
                  realWorldLink:
                        "Mở khóa `(log_mels - log_mels.mean()) / (log_mels.std() + 1e-6)` (`us` C9).",
            },
            {
                  id: "u-2-4-4c",
                  unitCode: "2.4.4c",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Trung vị (np.median, np.quantile) & Nén dải log (np.log1p)",
                  signature: "np.median(x) | np.quantile(x, 0.5) | np.quantile(x, [0.25, 0.75]) | np.log1p(x)",
                  meaning:
                        "Hai công cụ xử lý dữ liệu lệch và giá trị ngoại lai (outlier):\n" +
                        "• **`np.median(x)` / `np.quantile(x, q)`**: lấy trung vị (`50%`) hoặc phân vị `q` (1 số từ `0.0` đến `1.0`, hoặc một danh sách như `[0.25, 0.75]` để lấy đồng thời nhiều mốc tứ phân vị Q1, Q3) sau khi sắp xếp dãy số — phản ánh tâm và độ trải dữ liệu ổn định hơn `mean` vì không bị kéo vọt lên bởi vài ngoại lai cực lớn.\n" +
                        "• **`np.log1p(x)` ($= \\ln(1 + x)$)**: nén dải các giá trị không âm có độ chênh lớn (như thu nhập) về thang nhỏ hơn; nhờ cộng `1` trước khi lấy log tự nhiên nên `log1p(0) == 0.0` (tránh lỗi `log(0) = -inf`). Đây là biến đổi log tự nhiên, **không phải** công thức đổi sang decibel (dB).",
                  why: "Đánh giá tâm dữ liệu chính xác khi có ngoại lai và chia nhóm phân vị hoặc nén dải đặc trưng lệch phải trước khi huấn luyện.",
                  dataMechanism:
                        "`[10, 12, 11, 1000]` sắp lại là `[10, 11, 12, 1000]`: `mean = 258.25` bị kéo lệch hẳn lên, còn `median = (11 + 12) / 2 = 11.5` giữ đúng tâm. Gọi `np.quantile(vals, [0.25, 0.75])` trả về mảng 2 mốc `[10.75, 259.]`. `np.log1p([0, 99])` tính `ln(1) = 0.0` và `ln(100) ≈ 4.61`.",
                  exampleFromNotebook:
                        'import numpy as np\nvals = np.array([10, 12, 11, 1000])\nprint("mean:", vals.mean(), "median:", np.median(vals))\nprint("q50:", np.quantile(vals, 0.5), "q25_75:", np.quantile(vals, [0.25, 0.75]))\nprint("log1p:", np.round(np.log1p([0, 99]), 2))',
                  exampleOutput:
                        "mean: 258.25 median: 11.5\nq50: 11.5 q25_75: [ 10.75 259.  ]\nlog1p: [0.   4.61]",
                  beginnerGotcha:
                        "Gọi thẳng `np.log(x)` khi mảng có số `0` sẽ sinh `-inf` (âm vô cực). Khi dữ liệu không âm có thể chứa `0`, luôn dùng `np.log1p(x)`.",
                  realWorldLink:
                        "Mở khóa chia ngưỡng thu nhập `quantile` và biến đổi `log1p` (`income` C26).",
            },
            {
                  id: "u-2-4-5",
                  unitCode: "2.4.5",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  term: "[Mở rộng] Truy cập Mảng Lớn Ngoài RAM (np.memmap)",
                  signature:
                        'mm = np.memmap("data.dat", dtype="float32", mode="r", shape=(50000, 128, 173))',
                  meaning:
                        "Khi tệp dữ liệu nặng hàng chục GB lớn hơn dung lượng RAM, `np.load` sẽ làm tràn bộ nhớ. **`np.memmap`** (memory-mapped file) nối trực tiếp tệp nhị phân trên ổ đĩa với một giao diện giống `ndarray`:\n" +
                        "• Hệ điều hành **chỉ đọc từ đĩa vào RAM đúng phần lát cắt** bạn truy xuất (vd `mm[0:32]`), không tải toàn bộ tệp.\n" +
                        '• Các chế độ `mode`: `"w+"` tạo mới/ghi đè trắng từ đầu; `"r+"` mở cập nhật tệp đã có mà vẫn giữ nguyên dữ liệu cũ; `"r"` chỉ đọc an toàn.\n' +
                        "• **`.flush()`**: đẩy các thay đổi đang nằm trong bộ đệm RAM ghi chắc chắn xuống ổ đĩa trước khi mở đọc lại.",
                  why: "Đọc và trích từng batch nhỏ từ bộ dữ liệu âm thanh hoặc ảnh tensor nặng hàng chục GB trên máy có RAM hạn chế.",
                  dataMechanism:
                        "Tạo `memmap` bằng `mode=\"w+\"` ghi 12 số `0..11` rồi gọi `w.flush()` để lưu xuống đĩa; mở lại tệp đó bằng `mode=\"r+\"` sửa riêng ô `[1, 2] = 99.0` và `rw.flush()` (giữ nguyên các ô còn lại như `[0, 0] == 0.0`); cuối cùng mở `mode=\"r\"` đọc lát cắt `r[1:3]` cho shape `(2, 3)`. Trong ví dụ, `tempfile.gettempdir()` (module chuẩn `tempfile`) lấy đường dẫn thư mục tạm của hệ điều hành.",
                  exampleFromNotebook:
                        'import numpy as np, tempfile, os\npath = os.path.join(tempfile.gettempdir(), "demo_mm.dat")\nw = np.memmap(path, dtype="float32", mode="w+", shape=(4, 3))\nw[:] = np.arange(12, dtype="float32").reshape(4, 3)\nw.flush()\nrw = np.memmap(path, dtype="float32", mode="r+", shape=(4, 3))\nrw[1, 2] = 99.0\nrw.flush()\nr = np.memmap(path, dtype="float32", mode="r", shape=(4, 3))\nprint(r[1:3].shape, r[0, 0], r[1, 2])',
                  exampleOutput: "(2, 3) 0.0 99.0",
                  beginnerGotcha:
                        'Tệp nhị phân thô của `memmap` **không tự lưu thông tin `dtype` và `shape`**, nên lúc mở lại nếu truyền sai `dtype` hoặc `shape` sẽ đọc ra toàn số rác. Mở bằng `mode="w+"` sẽ **xóa trắng dữ liệu cũ** — muốn sửa giữ dữ liệu cũ phải dùng `mode="r+"`. Trên Windows, khi vẫn còn biến `memmap` giữ file đang mở, hệ điều hành sẽ khóa tệp (`PermissionError` nếu xóa ngay trước khi `del` biến).',
                  realWorldLink:
                        "Mở rộng lưu và tải mảng đặc trưng quy mô lớn ngoài 2 notebook.",
            },
      ],
      mcqs: [
            {
                  id: "q-2-1-1-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-1"],
                  assesses: ["u-2-1-1"],
                  prompt: "Chuyện gì xảy ra khi chạy đoạn code kiểm tra số phần tử của mảng NumPy sau?",
                  codeSnippet:
                        "import numpy as np\narr = np.array([[1, 2], [3, 4]])\nprint(arr.size())",
                  options: [
                        "`(2, 2)` (tuple kích thước)",
                        "`2` (số chiều của mảng)",
                        "`TypeError` (không gọi được)",
                        "`4` (tổng số phần tử)",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Trong NumPy, `.size` là thuộc tính số nguyên (`int`) chứ không phải phương thức/hàm, nên thêm `()` để gọi `arr.size()` sẽ báo `TypeError: 'int' object is not callable`. Muốn lấy tổng số phần tử (`4`), viết `arr.size` không có ngoặc tròn.",
            },
            {
                  id: "q-2-1-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-2b"],
                  assesses: ["u-2-1-2b"],
                  prompt: "Kết quả của `np.arange(0, 6, 2)` và `np.linspace(0, 6, 4)` lần lượt có phần tử cuối là gì?",
                  options: ["6 và 6.0", "4 và 4.5", "6 và 4.5", "4 và 6.0"],
                  correctIndex: 3,
                  explanation:
                        "`np.arange(0, 6, 2)` dùng nửa khoảng `[0, 6)` nên dừng trước `6` và cho `[0, 2, 4]` (phần tử cuối `4`). Còn `np.linspace(0, 6, 4)` chia đều `4` điểm trên đoạn đóng `[0, 6]` gồm cả hai đầu mút nên cho `[0., 2., 4., 6.]` (phần tử cuối `6.0`).",
            },
            {
                  id: "q-2-1-3-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-3"],
                  assesses: ["u-2-1-3"],
                  prompt: "Số `10` có thể xuất hiện ở lời gọi nào khi truyền khoảng `(0, 10)`?",
                  options: [
                        "`random.randint(0, 10)` của Python",
                        "`np.arange(0, 10, dtype=int)` của NumPy",
                        "`np.random.default_rng(0).integers(0, 10)`",
                        "`np.random.randint(0, 10)` của NumPy",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chỉ `random.randint(a, b)` của thư viện chuẩn Python bao gồm cả cận trên `b` (`10`), còn cả `rng.integers(0, 10)`, `np.random.randint(0, 10)` và `np.arange(0, 10)` trong NumPy đều dùng nửa khoảng `[0, 10)` nên chỉ sinh tối đa tới `9`.",
            },
            {
                  id: "q-2-1-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4"],
                  assesses: ["u-2-1-4"],
                  prompt: "Giá trị của `a[1]` và `u[0]` sau khi chạy đoạn code dưới đây là gì?",
                  codeSnippet:
                        "import numpy as np\na = np.array([1, 2, 3])\na[1] = 7.9\nu = np.array([250], dtype=np.uint8) + np.array([10], dtype=np.uint8)\nprint(a[1], u[0])",
                  options: ["8 4", "7 4", "ValueError", "7.9 260"],
                  correctIndex: 1,
                  explanation:
                        "Mảng `a` cố định kiểu `int64` nên khi gán `7.9`, NumPy im lặng cắt bỏ `.9` (truncation về `0`, không làm tròn thành `8`) để còn `7`. Kiểu `uint8` chỉ chứa `0..255` nên `250 + 10 = 260` tràn vòng `260 - 256 = 4`.",
            },
            {
                  id: "q-2-1-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-5"],
                  assesses: ["u-2-1-5"],
                  prompt: 'Cho `x = np.arange(4)` và `y = np.arange(3)`. Shape của `XX` sau `XX, YY = np.meshgrid(x, y)` (mặc định `indexing="xy"`) là bao nhiêu?',
                  options: ["(3, 3)", "(4, 3)", "(3, 4)", "(4, 4)"],
                  correctIndex: 2,
                  explanation:
                        'Chế độ mặc định `indexing="xy"` theo quy ước đồ thị (hàng là `y`, cột là `x`) nên trả về shape `(len(y), len(x))`, tức `(3, 4)`. Chỉ khi truyền `indexing="ij"` mới trả về `(4, 3)`.',
            },
            {
                  id: "q-2-1-5-c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-5"],
                  assesses: ["u-2-1-5"],
                  prompt: "Với `x = np.arange(5)` và `y = np.arange(2)`, cần truyền tham số nào vào `np.meshgrid(x, y, ...)` để trục đầu của `XX` ứng với `x` (`shape == (5, 2)`)?",
                  options: [
                        "Không cần truyền thêm tham số",
                        '`indexing="xy"`',
                        '`indexing="ij"`',
                        "`axis=0`",
                  ],
                  correctIndex: 2,
                  explanation:
                        'Mặc định `indexing="xy"` cho shape `(len(y), len(x)) = (2, 5)`. Truyền `indexing="ij"` giữ đúng thứ tự trục tham số `(len(x), len(y)) = (5, 2)`.',
            },
            {
                  id: "q-2-2-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1b", "u-2-2-1d"],
                  assesses: ["u-2-2-1b", "u-2-2-1d"],
                  prompt: "Kết quả in ra của hai thao tác sau là gì?",
                  codeSnippet:
                        "import numpy as np\nx = np.zeros((1, 5, 1))\nprint(np.squeeze(x).shape, np.array([42]).item())",
                  options: ["(5, 1) 42", "(1, 5) 42", "(5,) [42]", "(5,) 42"],
                  correctIndex: 3,
                  explanation:
                        "`np.squeeze(x)` không truyền `axis=` sẽ xóa toàn bộ mọi trục có kích thước `1` nên `(1, 5, 1)` thành `(5,)`. Còn `.item()` rút phần tử duy nhất ra khỏi mảng `(1,)` thành số Python thuần `42` (không còn ngoặc vuông `[42]`).",
            },
            {
                  id: "q-2-2-1-b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1c"],
                  assesses: ["u-2-2-1c"],
                  prompt: "Kết quả in ra của đoạn code dùng `flatten()` và `ravel()` trên ma trận `m` là gì?",
                  codeSnippet:
                        "import numpy as np\nm = np.array([[1, 2], [3, 4]])\nf = m.flatten()\nf[0] = 99\nr = m.ravel()\nr[1] = 88\nprint(m[0, 0], m[0, 1])",
                  options: ["99 88", "1 2", "1 88", "99 2"],
                  correctIndex: 2,
                  explanation:
                        "`flatten()` luôn tạo bản sao (Copy) độc lập nên `f[0] = 99` không đổi `m[0, 0]` (vẫn là `1`). Ngược lại, `ravel()` trả về View dùng chung RAM với mảng liền kề nên `r[1] = 88` sửa thẳng `m[0, 1]` thành `88`.",
            },
            {
                  id: "q-2-2-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-2-2"],
                  assesses: ["u-2-2-2"],
                  prompt: "Cho `a` và `b` đều có shape `(40,)`. Shape của `np.concatenate([a, b])` và `np.stack([a, b])` lần lượt là gì?",
                  options: [
                        "(80,) và (2, 40)",
                        "(2, 40) và (80,)",
                        "(80,) và (40, 2)",
                        "(40, 40) và (2, 40)",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.concatenate` nối nối tiếp dọc theo chiều đã có (`ndim` giữ nguyên = 1) thành `(80,)`, còn `np.stack` xếp chồng và chèn thêm 1 trục mới ở đầu (`axis=0`) thành `(2, 40)`.",
            },
            {
                  id: "q-2-2-2b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-2b"],
                  assesses: ["u-2-2-2b"],
                  prompt: "Giá trị của `a` và `b` sau khi chạy `np.append` bên dưới là gì?",
                  codeSnippet:
                        "import numpy as np\na = np.array([10, 20])\nb = np.append(a, 30)\nprint(a.shape, b.shape)",
                  options: [
                        "(3,) (3,)",
                        "(2,) (3,)",
                        "(2,) (2,)",
                        "AttributeError",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Khác với `list.append()`, `np.append(a, 30)` KHÔNG sửa `a` tại chỗ mà cấp phát một mảng mới `b` shape `(3,)`, còn `a` vẫn giữ nguyên shape `(2,)`.",
            },
            {
                  id: "q-2-2-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-3", "u-2-2-3c"],
                  assesses: ["u-2-2-3", "u-2-2-3c"],
                  prompt: "Mảng `a` sau khi chạy đoạn code slicing và fancy indexing dưới đây có các phần tử nào?",
                  codeSnippet:
                        "import numpy as np\na = np.array([10, 20, 30, 40])\nv = a[1:3]\nv[0] = 99\nc = a[[0, 3]]\nc[0] = 88\nprint(a)",
                  options: [
                        "[10 20 30 40]",
                        "[10 99 30 40]",
                        "[88 20 30 40]",
                        "[88 99 30 40]",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`v = a[1:3]` là slicing liên tục nên trả về View dùng chung bộ nhớ: sửa `v[0] = 99` đổi luôn `a[1]` thành `99`. Còn fancy indexing `a[[0, 3]]` luôn tạo Copy độc lập nên `c[0] = 88` không ảnh hưởng `a`.",
            },
            {
                  id: "q-2-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-3b"],
                  assesses: ["u-2-2-3b"],
                  prompt: "Vòng lặp `for item in mat:` với `mat` là mảng 2D shape `(3, 5)` chạy bao nhiêu lượt và `item.shape` bằng bao nhiêu?",
                  options: [
                        "15 lượt, mỗi `item` là scalar",
                        "5 lượt, mỗi `item.shape` là `(3,)`",
                        "3 lượt, mỗi `item.shape` là `(5,)`",
                        "3 lượt, mỗi `item.shape` là `(1, 5)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Lặp `for` trên mảng NumPy luôn duyệt dọc theo trục `0` (từng hàng), nên chạy `3` lượt và mỗi `item` là một lát cắt 1D có shape `(5,)` (lưu ý: muốn duyệt từng ô đơn lẻ trong 15 ô phải dùng `mat.flat`).",
            },
            {
                  id: "q-2-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-1b"],
                  assesses: ["u-2-3-1b"],
                  prompt: "Cho `w = np.array([1, 2, 3])` (shape `(3,)`) và `x_col = np.array([[4], [5], [6]])` (shape `(3, 1)`). Kết quả `np.dot(w, x_col)` có kiểu/shape nào?",
                  options: [
                        "Mảng 2D shape `(1, 1)` là `array([[32]])`",
                        "Báo lỗi `ValueError`",
                        "Scalar 0D giá trị `32`",
                        "Mảng 1D shape `(1,)` là `array([32])`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Theo quy tắc `np.dot`, tích của `1D (k,)` với `2D (k, n)` gộp chiều `k` nhưng giữ lại chiều `n` của mảng 2D nên trả về mảng `1D` có shape `(1,)`, chứ không phải scalar `0D` hay mảng `2D (1, 1)`.",
            },
            {
                  id: "q-2-3-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-2"],
                  assesses: ["u-2-3-2"],
                  prompt: "Phép cộng nào dưới đây hợp lệ theo quy tắc Broadcasting 3 bước từ phải sang trái?",
                  options: [
                        "Shape `(4, 3)` + shape `(4, 1)`",
                        "Shape `(4, 2)` + shape `(3,)`",
                        "Shape `(4, 3)` + shape `(4,)`",
                        "Shape `(4, 3)` + shape `(3, 1)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Đối chiếu từ phải sang trái giữa `(4, 3)` và `(4, 1)`: chiều cuối `3` và `1` (khớp vì có `1`), chiều đầu `4` và `4` (bằng nhau) → hợp lệ. Với `(4, 3) + (4,)`, bước đệm biến `(4,)` thành `(1, 4)` nên chiều cuối `3 vs 4` xung đột và báo `ValueError`.",
            },
            {
                  id: "q-2-3-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-3-3b"],
                  assesses: ["u-2-3-3b"],
                  prompt: "Hai mảng `e1` (shape `(1,)`) và `e2` (shape `(2,)`) bên dưới cho hành vi khác nhau thế nào khi kiểm tra trong `if`?",
                  codeSnippet:
                        'import numpy as np\ne1 = np.array([0])\ne2 = np.array([0, 0])\nif e1: print("run1")\nif e2: print("run2")',
                  options: [
                        "Đều ném ra ngoại lệ `ValueError` ở cả `if e1:` lẫn `if e2:`",
                        "`if e1:` chạy ra `False`, còn `if e2:` ném ra `ValueError`",
                        '`if e1:` in ra `"run1"`, còn `if e2:` không in ra chữ nào',
                        'Đều in ra `"run1"` và `"run2"` vì hai mảng khác `None`',
                  ],
                  correctIndex: 1,
                  explanation:
                        'Mảng có đúng 1 phần tử (`shape=(1,)`) ép sang `bool` dựa theo giá trị ô duy nhất (`0` → `False`, nên không in `"run1"`). Còn mảng có `>= 2` phần tử luôn ném `ValueError` vì không rõ nên đánh giá mảng thành `True` hay `False`.',
            },
            {
                  id: "q-2-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-3-4b", "u-2-3-4c"],
                  assesses: ["u-2-3-4b"],
                  prompt: "Để giải hệ phương trình tuyến tính `A @ x = b` trong NumPy vừa chính xác số học vừa nhanh hơn, nên dùng hàm nào?",
                  options: [
                        "`np.linalg.eig(A)`",
                        "`np.linalg.inv(A) @ b`",
                        "`np.linalg.solve(A, b)`",
                        "`np.linalg.det(A) * b`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`np.linalg.solve(A, b)` giải trực tiếp hệ phương trình mà không phải tính ma trận nghịch đảo `inv(A)`, nhờ đó chạy nhanh hơn và tránh tích tụ sai số làm tròn dấu phẩy động.",
            },
            {
                  id: "q-2-3-5-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-5"],
                  assesses: ["u-2-3-5"],
                  prompt: 'Cho `X` shape `(8, 4, 3)` và `W` shape `(8, 3, 5)`. Biểu thức `np.einsum("bij,bjk->bik", X, W)` cho đầu ra shape nào?',
                  options: ["(8, 3, 3)", "(64, 4, 5)", "(4, 5)", "(8, 4, 5)"],
                  correctIndex: 3,
                  explanation:
                        'Theo chuỗi chỉ số `"bij,bjk->bik"`: chữ `b=8` giữ nguyên ở đầu ra, chữ `j=3` vắng mặt ở vế phải nên bị cộng tổng biến mất, còn lại `i=4` và `k=5` tạo shape `(8, 4, 5)`.',
            },
            {
                  id: "q-2-4-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 41,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-4-1", "u-2-3-2"],
                  assesses: ["u-2-4-1"],
                  prompt: "Vì sao viết `cm / cm.sum(axis=1)` lại chuẩn hóa sai ma trận nhầm lẫn vuông `cm` shape `(10, 10)`?",
                  options: [
                        "`cm.sum(axis=1)` ra shape `(10,)` nên Broadcasting đệm thành `(1, 10)` và chia theo cột",
                        "`cm.sum(axis=1)` cộng toàn bộ 100 ô thành 1 số rồi chia cho từng phần tử riêng lẻ",
                        "Phép chia `/` không chạy giữa các mảng số nguyên nên NumPy đổi nhầm thứ tự cột",
                        "Ma trận vuông `(10, 10)` bắt buộc dùng toán tử `@` thay cho `/` khi chuẩn hóa",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`cm.sum(axis=1)` xóa trục cột nên trả về shape `(10,)`. Khi chia `(10, 10) / (10,)`, Broadcasting đệm bên trái thành `(1, 10)` rồi chia theo từng cột thay vì từng hàng! Truyền `keepdims=True` giữ shape `(10, 1)` để chia đúng từng hàng.",
            },
            {
                  id: "q-2-4-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 46,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-2"],
                  assesses: ["u-2-4-2"],
                  prompt: "Hàm `np.where(np.array([10, 0, 20, 0]) > 0)` (chỉ 1 đối số điều kiện) trả về kiểu gì?",
                  options: [
                        "`array([0, 2])` (một `ndarray` 1D)",
                        "`(array([0, 2]),)` (một `tuple` chỉ số)",
                        "`array([True, False, True, False])`",
                        "`2` (số lượng phần tử thỏa điều kiện)",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`np.where(cond)` (1 đối số) và `np.nonzero(cond)` luôn trả về một `tuple` gồm mảng tọa độ cho mỗi chiều, nên trên mảng 1D phải lấy `[0]` mới rút ra `array([0, 2])`.",
            },
            {
                  id: "q-2-4-2b-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-4-2d"],
                  assesses: ["u-2-4-2d"],
                  prompt: "Chuyện gì xảy ra khi chạy `vals, cnts = np.unique(np.array([1, 0, 1, 2]))`?",
                  options: [
                        "`vals` nhận mảng `[0, 1, 2]` và `cnts` nhận mảng tần suất `[1, 2, 1]`",
                        "`ValueError` vì thiếu `return_counts=True` nên chỉ trả về 1 mảng 3 phần tử",
                        "`vals` nhận `[1, 0, 2]` chưa sắp xếp và `cnts` nhận độ dài bằng `4`",
                        "Hàm trả về một dictionary `{0: 1, 1: 2, 2: 1}` rồi báo lỗi khi unpack",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Mặc định `np.unique(arr)` chỉ trả về 1 mảng có độ dài 3 (`array([0, 1, 2])`), nên gán cho 2 biến `(vals, cnts)` gây `ValueError: too many values to unpack`. Bật `return_counts=True` sẽ trả về cặp 2 mảng `(vals, cnts)`.",
            },
            {
                  id: "q-2-4-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-3"],
                  assesses: ["u-2-4-3"],
                  prompt: "Kết quả của `np.argsort(np.array([0.2, 0.9, 0.5]))[::-1][:2]` là mảng nào?",
                  options: [
                        "array([0, 2])",
                        "array([0.9, 0.5])",
                        "array([1, 2])",
                        "array([2, 1])",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`np.argsort` trả về chỉ số theo giá trị tăng dần `[0, 2, 1]` (ứng với `0.2, 0.5, 0.9`), đảo `[::-1]` thành `[1, 2, 0]` (lớn nhất lên đầu) và `[:2]` lấy `array([1, 2])`. Lưu ý `argsort` trả chỉ số, không trả giá trị `[0.9, 0.5]`.",
            },
            {
                  id: "q-2-4-4-a",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-4-4b"],
                  assesses: ["u-2-4-4b"],
                  prompt: "Điều gì xảy ra nếu đoạn âm thanh toàn giá trị `0` (im lặng hoàn toàn) đi qua công thức chuẩn hóa `(x - x.mean()) / x.std()` thiếu `+ 1e-6`?",
                  options: [
                        "NumPy tự động cộng `1.0` vào mẫu số để tránh chia cho `0`",
                        "Kết quả biến thành mảng chỉ chứa toàn giá trị `1.0` cố định",
                        "Kết quả ra toàn giá trị `0.0` bình thường không có lỗi",
                        "Mẫu số `x.std()` bằng `0` khiến `0.0 / 0.0` sinh ma trận `NaN`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Khi mọi phần tử đều bằng `0`, `mean == 0` và `std == 0`, nên phép chia `0.0 / 0.0` sinh ra `NaN` (Not a Number) làm hỏng toàn bộ quá trình huấn luyện phía sau. Cộng `+ 1e-6` giúp mẫu số khác `0` và kết quả ra `0.0` an toàn.",
            },
            {
                  id: "q-2-4-5-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-5"],
                  assesses: ["u-2-4-5"],
                  prompt: "Ưu điểm cốt lõi của `np.memmap` khi làm việc với tệp mảng 40 GB trên máy có 16 GB RAM là gì?",
                  options: [
                        "Ánh xạ đĩa vào địa chỉ ảo, chỉ nạp phần lát cắt thực sự đọc",
                        "Chuyển thẳng toàn bộ mảng lên VRAM GPU bỏ qua RAM hệ thống",
                        "Tự động lọc bỏ các dòng chứa `NaN` trước khi nạp tệp vào RAM",
                        "Tự động nén dữ liệu 40 GB xuống còn khoảng 8 GB trong RAM",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.memmap` ánh xạ tệp nhị phân trên đĩa thành giao diện `ndarray`, nhờ đó hệ điều hành chỉ nạp vào RAM đúng phần lát cắt bạn truy xuất thay vì tải cả tệp 40 GB.",
            },
            {
                  id: "q-2-2-1b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-2-1d"],
                  assesses: ["u-2-2-1d"],
                  prompt: "Chuyện gì xảy ra khi gọi `np.array([1.2, 3.4]).item()`?",
                  options: [
                        "Trả về phần tử đầu tiên `1.2` kiểu `float` của Python",
                        "Báo lỗi `ValueError` vì mảng có kích thước lớn hơn `1`",
                        "Trả về nguyên danh sách `[1.2, 3.4]` dạng `list` Python",
                        "Trả về tổng hai phần tử trong mảng dưới dạng số `4.6`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.item()` chỉ dùng để rút 1 phần tử duy nhất từ mảng có `.size == 1` (như shape `()` hoặc `(1,)`); gọi trên mảng có `2` phần tử trở lên hoặc `0` phần tử sẽ ném `ValueError`.",
            },
            {
                  id: "q-2-4-4-b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-4"],
                  assesses: ["u-2-4-4"],
                  prompt: "Kết quả của `print(np.nan == np.nan, np.isnan(np.nan))` là gì?",
                  options: [
                        "False False",
                        "True True",
                        "False True",
                        "True False",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Theo chuẩn IEEE 754, giá trị bất định `NaN` không bằng bất cứ thứ gì kể cả chính nó nên `np.nan == np.nan` là `False`. Phải dùng hàm `np.isnan(...)` mới kiểm tra được (`True`).",
            },
            {
                  id: "q-2-1-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-2c"],
                  assesses: ["u-2-1-2c"],
                  prompt: "Shape và tổng toàn bộ phần tử của `np.eye(3)` là bao nhiêu?",
                  options: [
                        "`(3,)`, tổng `3.0`",
                        "`(3, 3)`, tổng `3.0`",
                        "`(3, 3)`, tổng `9.0`",
                        "`(3, 3)`, tổng `1.0`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`np.eye(3)` tạo ma trận đơn vị `3×3` với `3` số `1.0` trên đường chéo chính và các ô còn lại là `0.0`, nên shape là `(3, 3)` và tổng bằng `3.0`.",
            },
            {
                  id: "q-2-1-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4b"],
                  assesses: ["u-2-1-4b"],
                  prompt: "Khi chuyển mảng `a = np.array([1.9, -2.7])` sang `int`, kết quả `a.astype(int)` là gì?",
                  options: ["`[2, -3]`", "`[1, -2]`", "`[2, -2]`", "`[1, -3]`"],
                  correctIndex: 1,
                  explanation:
                        "`.astype(int)` cắt bỏ phần thập phân về phía `0` (truncation) chứ không làm tròn lên/xuống, nên `1.9 → 1` và `-2.7 → -2`.",
            },
            {
                  id: "q-2-4-4b-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-4-4c"],
                  assesses: ["u-2-4-4c"],
                  prompt: "Với mảng `x = np.array([10, 12, 11, 1000])` có 1 giá trị ngoại lai cực lớn, đại lượng nào ít bị kéo lệch bởi số `1000` nhất?",
                  codeSnippet: "import numpy as np\nx = np.array([10, 12, 11, 1000])",
                  options: [
                        "`np.mean(x)`",
                        "`np.max(x)`",
                        "`np.median(x)`",
                        "`np.sum(x) / len(x)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Trung vị (`np.median`) lấy giá trị ở giữa sau khi sắp xếp (`11.5`) nên không bị con số `1000` kéo vọt lên như trung bình cộng (`np.mean` = `258.25`).",
            },
            {
                  id: "q-2-1-5-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-5"],
                  assesses: ["u-2-4-5"],
                  prompt: "Khi cần mở tệp mảng nhị phân lớn hơn dung lượng RAM bằng `np.memmap(...)`, lưu ý bắt buộc nào sau đây là đúng?",
                  options: [
                        "Phải truyền đúng `dtype` và `shape` vì tệp thô không lưu sẵn kích thước",
                        "Không cần truyền `shape` vì hàm tự đọc thông tin kích thước từ tên tệp",
                        'Luôn dùng `mode="w+"` khi đọc lại dữ liệu cũ để tránh lỗi quyền truy cập',
                        "`np.memmap` tự nén tệp 40 GB xuống còn khoảng 1 GB trước khi nạp lên RAM",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Tệp nhị phân thô của `np.memmap` không lưu sẵn metadata về `dtype` hay `shape`, nên nếu truyền sai `dtype`/`shape` khi mở lại sẽ giải mã thành rác. Ngoài ra `mode="w+"` sẽ ghi đè trắng dữ liệu cũ.',
            },
            {
                  id: "q-2-3-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-3-4b"],
                  assesses: ["u-2-3-4b"],
                  prompt: "Khi `np.linalg.det(A)` trả về `0.0` cho ma trận vuông `A`, điều gì xảy ra nếu gọi `np.linalg.inv(A)`?",
                  options: [
                        "Trả về ma trận toàn số `0.0` cùng kích thước với `A`",
                        "Trả về ma trận đơn vị `np.eye(len(A))` làm kết quả mặc định",
                        "Tự động cộng thêm `1e-6` vào đường chéo để tiếp tục nghịch đảo",
                        "Báo lỗi `LinAlgError` vì ma trận suy biến không thể nghịch đảo",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Ma trận có định thức `det(A) == 0` là ma trận suy biến (singular matrix), không tồn tại ma trận nghịch đảo nên `np.linalg.inv(A)` ném `LinAlgError`.",
            },
            {
                  id: "q-2-1-1b-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-1", "u-2-1-1b"],
                  assesses: ["u-2-1-1", "u-2-1-1b"],
                  prompt: "Cho `batch = np.zeros((8, 3, 64, 64))` biểu diễn một lô 8 ảnh RGB cỡ 64×64. Giá trị `batch.ndim` và ý nghĩa trục đầu tiên (`8`) là gì?",
                  options: [
                        "`ndim = 3`, `8` là số kênh màu của từng ảnh",
                        "`ndim = 4`, `8` là số lượng ảnh (batch size) trong lô",
                        "`ndim = 4`, `8` là chiều cao tính theo pixel của ảnh",
                        "`ndim = 8`, `64` là số lượng ảnh trong lô dữ liệu",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Bộ shape `(8, 3, 64, 64)` có `4` chiều (`batch.ndim == 4`): `8` ảnh trong batch, `3` kênh màu RGB và ảnh cao × rộng `64 × 64`.",
            },
            {
                  id: "q-2-1-2-c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-1-2"],
                  assesses: ["u-2-1-2"],
                  prompt: "Lệnh nào tạo đúng mảng `2 × 3` toàn số `0.0` bằng `np.zeros`?",
                  options: [
                        "`np.zeros(2, 3)`",
                        "`np.zeros([2], [3])`",
                        "`np.zeros((2, 3))`",
                        "`np.zeros_like(2, 3)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`np.zeros((2, 3))` truyền hình dạng dưới dạng một `tuple` `(2, 3)` làm đối số đầu tiên; viết `np.zeros(2, 3)` sẽ lỗi vì số `3` bị hiểu nhầm thành `dtype`.",
            },
            {
                  id: "q-2-2-1-c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1"],
                  assesses: ["u-2-2-1"],
                  prompt: "Cho ảnh dạng kênh-trước `img_chw` có `shape = (3, 32, 32)`. Lệnh `np.transpose(img_chw, (1, 2, 0)).shape` trả về kết quả nào?",
                  options: [
                        "`(32, 32, 3)`",
                        "`(3, 32, 32)`",
                        "`(32, 3, 32)`",
                        "`(3072,)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Bộ trục `(1, 2, 0)` đưa trục `1` (`32`), trục `2` (`32`) lên đầu và đẩy trục `0` (`3`) ra cuối thành `(32, 32, 3)`.",
            },
            {
                  id: "q-2-2-2c-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-2-2c"],
                  assesses: ["u-2-2-2c"],
                  prompt: "Với mảng `a = np.arange(7)` (7 phần tử), điều gì xảy ra khi gọi `np.split(a, 3)` so với `np.array_split(a, 3)`?",
                  options: [
                        "Cả hai đều cắt ra 3 mảng có độ dài `[3, 2, 2]`",
                        "`np.split` trả về 2 mảng, còn `np.array_split` trả về 3 mảng",
                        "`np.split` tự thêm số `0` vào cuối để chia hết cho `3`",
                        "`np.split` báo `ValueError`; `np.array_split` chia `[3, 2, 2]`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`np.split` bắt buộc độ dài phải chia hết cho số phần (`7 % 3 != 0` → `ValueError`), còn `np.array_split` cho phép chia lệch đều gần nhất (`[3, 2, 2]`).",
            },
            {
                  id: "q-2-3-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-1"],
                  assesses: ["u-2-3-1"],
                  prompt: "Cho `a = np.array([7, 8])`. Kết quả của `a / 2` và `a // 2` lần lượt là gì?",
                  options: [
                        "`[3 4]` và `[3.5 4.]`",
                        "`[3.5 4. ]` và `[3 4]`",
                        "`[3 4]` và `[3 4]`",
                        "Báo lỗi `TypeError` vì `a` không thể chia cho số nguyên `2`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Trên mảng NumPy nguyên, phép chia thường `/` trả về mảng số thực (`[3.5, 4. ]`), còn phép chia lấy phần nguyên `//` làm tròn xuống thành mảng nguyên (`[3, 4]`).",
            },
            {
                  id: "q-2-4-0-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-0"],
                  assesses: ["u-2-4-0"],
                  prompt: "Cho `arr = np.array([2.0, 4.0, 6.0])`. Cặp giá trị `(arr.sum(), arr.mean())` là gì?",
                  options: [
                        "`(6.0, 2.0)`",
                        "`(12.0, 6.0)`",
                        "`(12.0, 4.0)`",
                        "`(3.0, 4.0)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`arr.sum()` cộng toàn bộ phần tử (`2 + 4 + 6 = 12.0`) và `arr.mean()` lấy trung bình cộng (`12.0 / 3 = 4.0`).",
            },
            {
                  id: "q-2-4-2c-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-4-2c"],
                  assesses: ["u-2-4-2c"],
                  prompt: "Khác biệt chính về định dạng kết quả giữa `np.nonzero(mask)` và `np.argwhere(mask)` trên mảng 2D `mask` có `3` ô `True` là gì?",
                  options: [
                        "`np.nonzero` trả tuple mảng chỉ số theo trục; `np.argwhere` trả mảng 2D `(3, 2)`",
                        "`np.nonzero` chỉ tìm số khác `0`, không dùng được cho mảng `bool` trong NumPy",
                        "`np.argwhere` trả về tuple 2 phần tử, còn `np.nonzero` trả về mảng 1D phẳng",
                        "Cả hai trả về đúng cùng kiểu `ndarray` có shape `(3, 2)` chứa tọa độ ô",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.nonzero(mask)` tách tọa độ thành tuple `(mảng_chỉ_số_hàng, mảng_chỉ_số_cột)` để dùng cắt mảng `arr[np.nonzero(mask)]`, còn `np.argwhere(mask)` gom mỗi điểm thành 1 hàng `[hàng, cột]` với shape `(3, 2)`.",
            },
            {
                  id: "q-2-4-3a-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-3a"],
                  assesses: ["u-2-4-3a"],
                  prompt: "Cho xác suất 4 lớp `probs = np.array([0.1, 0.7, 0.15, 0.05])`. Kết quả của `(probs.argmax(), probs.argmin())` là gì?",
                  options: [
                        "`(0.7, 0.05)`",
                        "`(0, 3)`",
                        "`(2, 0)`",
                        "`(1, 3)`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`.argmax()` trả về **chỉ số** của giá trị lớn nhất (`0.7` nằm ở vị trí `1`), còn `.argmin()` trả về **chỉ số** của giá trị nhỏ nhất (`0.05` nằm ở vị trí `3`).",
            },
            {
                  id: "q-2-3-4c-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-4c"],
                  assesses: ["u-2-3-4c"],
                  prompt: "Khi giải nén `vals, vecs = np.linalg.eig(A)` cho ma trận vuông `A`, phát biểu nào đúng về cấu trúc của `vecs`?",
                  options: [
                        "Mỗi cột `vecs[:, k]` là một vector riêng ứng với trị riêng `vals[k]`",
                        "Mỗi hàng `vecs[k, :]` luôn là một vector riêng chuẩn hóa ứng với `vals[k]`",
                        "`vecs` luôn là mảng 1D chứa các trị riêng thực đã sắp xếp tăng dần từ nhỏ đến lớn",
                        "`vals` luôn cùng shape 2D với ma trận `A` để nhân ma trận trực tiếp theo phần tử",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong `vals, vecs = np.linalg.eig(A)`, từng vector riêng được xếp theo **cột** `vecs[:, k]` tương ứng với trị riêng `vals[k]`.",
            },
            {
                  id: "q-2-2-2-stack",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1b", "u-2-2-2"],
                  assesses: ["u-2-2-1b", "u-2-2-2"],
                  prompt: "Cho `a = np.array([1, 2, 3])` và `b = np.array([4, 5, 6])`. Kết quả shape của `a[:, np.newaxis]`, `np.vstack([a, b])` và `np.hstack([a, b])` lần lượt là gì?",
                  options: [
                        "`(1, 3)`, `(6,)` và `(2, 3)`",
                        "`(3, 1)`, `(2, 3)` và `(6,)`",
                        "`(3, 1)`, `(6,)` và `(2, 3)` (vì `hstack` luôn tăng lên thành bảng 2 chiều)",
                        "`(3,)`, `(3, 2)` và `(6, 1)` theo chiều dài hai vector đầu vào",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`a[:, np.newaxis]` chèn trục 1 vào cuối thành `(3, 1)`; `np.vstack([a, b])` xếp chồng theo hàng (`(2, 3)`); `np.hstack([a, b])` nối nối tiếp theo chiều ngang thành `(6,)`.",
            },
            {
                  id: "q-2-4-4c-read",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-2", "u-2-4-1", "u-2-4-4c"],
                  assesses: ["u-2-4-4c", "u-2-3-2"],
                  prompt: "Đọc đoạn xử lý đặc trưng số học bằng NumPy thuần bên dưới (không gắn notebook). Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'import numpy as np\n\ndef normalize_log_scores(raw):\n    arr = np.asarray(raw, dtype=np.float64)\n    logged = np.log1p(arr)\n    med = np.median(logged, axis=0, keepdims=True)\n    centered = logged - med\n    clipped = np.clip(centered, -1.0, 1.0)\n    return np.round(clipped, 2)\n\nscores = [\n    [0.0, 0.0],\n    [np.expm1(1.0), np.expm1(2.0)],\n    [np.expm1(3.0), np.expm1(4.0)],\n]\nout = normalize_log_scores(scores)\nprint(out.shape, out[0].tolist(), out[2].tolist())',
                  options: [
                        "`(3, 2) [-1.0, -2.0] [2.0, 2.0]` (không bị giới hạn giá trị)",
                        "`(3, 2) [-1.0, -1.0] [1.0, 1.0]`",
                        "`(3,) [0.0, 0.0] [1.0, 1.0]` vì `keepdims=True` thu gọn hàng",
                        "Lỗi `ValueError` khi trừ `logged - med` do lệch số chiều trục",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`np.log1p(scores)` đổi thành `[[0, 0], [1, 2], [3, 4]]`; `np.median(..., axis=0, keepdims=True)` lấy trung vị mỗi cột `[[1.0, 2.0]]`; trừ Broadcasting cho `[[-1, -2], [0, 0], [2, 2]]`; sau cùng `np.clip(..., -1, 1)` cắt ngưỡng thành `[[-1, -1], [0, 0], [1, 1]]`.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-2-1-1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-1"],
                  assesses: ["u-2-1-1"],
                  prompt: "In ra lần lượt bộ kích thước các chiều và kiểu dữ liệu phần tử của mảng `spec`:",
                  codeTemplate: "print(spec.___BLANK___, spec.___BLANK___)",
                  answer: "shape",
                  blanks: [
                        {
                              id: "b1",
                              answer: "shape",
                              hint: "Thuộc tính trả về tuple độ dài các chiều",
                        },
                        {
                              id: "b2",
                              answer: "dtype",
                              hint: "Thuộc tính cho biết kiểu dữ liệu đồng nhất của mảng",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["shape", "dtype", "ndim", "size", "type"],
                  hint: "Hai thuộc tính cơ bản mô tả hình dạng và kiểu phần tử của ndarray.",
                  explanation:
                        "`.shape` trả về tuple kích thước từng chiều còn `.dtype` cho biết kiểu dữ liệu đồng nhất (như `float32` hay `int64`).",
            },
            {
                  id: "fb-2-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 12,
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-2b"],
                  assesses: ["u-2-1-2b"],
                  prompt: "Tạo trục thời gian gồm đúng `len(wav)` điểm chia đều từ `0` đến `4.0` giây (gồm cả đầu mút):",
                  codeTemplate: "t = np.___BLANK___(0, 4.0, len(wav))",
                  answer: "linspace",
                  choices: ["linspace", "arange", "zeros", "ones"],
                  hint: "Hàm NumPy chia đều theo tổng số điểm mong muốn và bao gồm cả điểm cuối.",
                  explanation:
                        "`np.linspace(start, stop, num)` bảo đảm khớp chính xác `len(wav)` phần tử cho trục X khi vẽ sóng âm, tránh lỗi lệch số điểm do bước nhảy thực của `arange`.",
            },
            {
                  id: "fb-2-1-3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-3"],
                  assesses: ["u-2-1-3"],
                  prompt: "Khởi tạo bộ sinh số ngẫu nhiên hiện đại của NumPy với seed `42`:",
                  codeTemplate: "rng = np.random.___BLANK___(42)",
                  answer: "default_rng",
                  choices: ["default_rng", "seed", "randint", "linspace"],
                  hint: "Hàm khuyến nghị tạo đối tượng Generator độc lập.",
                  explanation:
                        "`np.random.default_rng(42)` tạo Generator độc lập thay cho `np.random.seed(42)` toàn cục.",
            },
            {
                  id: "fb-2-1-4",
                  notebookId: "urbansound8k",
                  cellIndex: 41,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-4b"],
                  assesses: ["u-2-1-4b"],
                  prompt: "Ép ma trận đếm số nguyên `cm` sang kiểu số thực trước khi chia chuẩn hóa hàng:",
                  codeTemplate: "cm_norm = cm.___BLANK___(float) / row_totals",
                  answer: "astype",
                  choices: ["astype", "dtype", "float", "reshape"],
                  hint: "Phương thức tạo bản sao mảng với kiểu dữ liệu mới.",
                  explanation:
                        "`cm.astype(float)` tạo bản sao kiểu số thực để phép chia luôn giữ phần thập phân thay vì giữ kiểu nguyên.",
            },
            {
                  id: "fb-2-1-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-5"],
                  assesses: ["u-2-1-5"],
                  prompt: "Tạo hai lưới tọa độ 2D có shape `(len(x), len(y))` theo đúng thứ tự truyền vào:",
                  codeTemplate:
                        "XX, YY = np.___BLANK___(x, y, indexing=___BLANK___)",
                  answer: "meshgrid",
                  blanks: [
                        {
                              id: "b1",
                              answer: "meshgrid",
                              hint: "Hàm tạo ma trận lưới tọa độ 2D từ 2 trục 1D",
                        },
                        {
                              id: "b2",
                              answer: '"ij"',
                              hint: "Chế độ giữ nguyên thứ tự trục ma trận",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["meshgrid", '"ij"', '"xy"', "linspace", "stack"],
                  hint: "Tên hàm tạo lưới và chế độ indexing giữ thứ tự `(Nx, Ny)`.",
                  explanation:
                        '`np.meshgrid(x, y, indexing="ij")` giữ `XX.shape == (len(x), len(y))` thay vì đảo thành `(len(y), len(x))` như `"xy"`.',
            },
            {
                  id: "fb-2-2-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-2-1"],
                  assesses: ["u-2-2-1"],
                  prompt: "Biến đổi mảng 1D `arr` 12 phần tử thành ma trận `4` hàng và để NumPy tự tính số cột:",
                  codeTemplate: "mat = arr.___BLANK___(4, ___BLANK___)",
                  answer: "reshape",
                  blanks: [
                        {
                              id: "b1",
                              answer: "reshape",
                              hint: "Phương thức đổi hình dạng không đổi dữ liệu",
                        },
                        {
                              id: "b2",
                              answer: "-1",
                              hint: "Giá trị đặc biệt để NumPy tự suy ra kích thước",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["reshape", "-1", "0", "flatten", "squeeze"],
                  hint: "Phương thức đổi shape và giá trị tự động tính chiều còn lại.",
                  explanation:
                        "`.reshape(4, -1)` tự suy ra chiều thứ hai là `12 // 4 = 3`.",
            },
            {
                  id: "fb-2-2-2",
                  notebookId: "urbansound8k",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-2-2"],
                  assesses: ["u-2-2-2"],
                  prompt: "Nối 2 vector 1D độ dài `40` thành một vector đặc trưng 1D dài `80`:",
                  codeTemplate: "feat = np.___BLANK___([mfcc_mean, mfcc_std])",
                  answer: "concatenate",
                  choices: ["concatenate", "stack", "split", "insert"],
                  hint: "Hàm nối hai mảng dọc theo chiều hiện có mà không thêm trục mới.",
                  explanation:
                        "`np.concatenate([a, b])` ghép nối đuôi trên chiều đã có tạo thành `(80,)`, khác với `stack` tạo thêm chiều mới thành `(2, 40)`.",
            },
            {
                  id: "fb-2-2-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-2-3"],
                  assesses: ["u-2-2-3"],
                  prompt: "Tạo một bản sao độc lập khi cắt 2 hàng đầu của `base_arr` để việc chỉnh sửa không làm hỏng mảng gốc:",
                  codeTemplate:
                        "patched = base_arr[:2, :].___BLANK___()\npatched[:, 0] = 0.0",
                  answer: "copy",
                  choices: ["copy", "view", "ravel", "reshape"],
                  hint: "Phương thức cấp phát vùng nhớ mới tách rời khỏi mảng gốc.",
                  explanation:
                        "Slice mặc định trả về View dùng chung bộ nhớ, cần gọi `.copy()` để tách rời RAM trước khi gán `patched[:, 0] = 0.0`.",
            },
            {
                  id: "fb-2-3-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-1b"],
                  assesses: ["u-2-3-1b"],
                  prompt: "Thực hiện phép nhân ma trận giữa `A` `(2, 3)` và `B` `(3, 4)` rồi lấy kết quả scalar từ tích vô hướng hai vector 1D `u, v`:",
                  codeTemplate: "C = A ___BLANK___ B\ns = np.___BLANK___(u, v)",
                  answer: "@",
                  blanks: [
                        {
                              id: "b1",
                              answer: "@",
                              hint: "Toán tử nhân ma trận chuẩn Python/NumPy",
                        },
                        {
                              id: "b2",
                              answer: "dot",
                              hint: "Hàm tính tích vô hướng giữa 2 vector 1D",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["@", "dot", "*", "sum"],
                  hint: "Toán tử nhân ma trận và hàm tích vô hướng của NumPy.",
                  explanation:
                        "`@` nhân ma trận `(2, 3) @ (3, 4) → (2, 4)`, còn `np.dot(u, v)` tính tích vô hướng 2 vector 1D trả về 1 scalar (khác `*` chỉ nhân từng ô).",
            },
            {
                  id: "fb-2-3-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-2", "u-2-4-1"],
                  assesses: ["u-2-3-2", "u-2-4-1"],
                  prompt: "Trừ trung bình từng hàng của ma trận `X` `(5, 3)` mà không làm Broadcasting trừ nhầm theo cột:",
                  codeTemplate:
                        "row_means = X.mean(axis=1, ___BLANK___=True)\ncentered = X - row_means",
                  answer: "keepdims",
                  choices: ["keepdims", "axis", "dtype", "inplace"],
                  hint: "Tham số giữ lại trục đã gộp với kích thước bằng `1` thành `(5, 1)`.",
                  explanation:
                        "`keepdims=True` giữ shape `(5, 1)` để Broadcasting đối chiếu khớp đúng từng hàng, thay vì `(5,)` sẽ bị đệm thành `(1, 5)`.",
            },
            {
                  id: "fb-2-3-3",
                  notebookId: "income_prediction",
                  cellIndex: 7,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-3-3"],
                  assesses: ["u-2-3-3"],
                  prompt: "Lọc các phần tử trong đoạn `[18, 65)` rồi kiểm tra có ít nhất 1 giá trị `>= 65` trong mảng `ages`:",
                  codeTemplate:
                        "mask = (ages >= 18) ___BLANK___ (ages < 65)\nhas_elder = (ages >= 65).___BLANK___()",
                  answer: "&",
                  blanks: [
                        {
                              id: "b1",
                              answer: "&",
                              hint: "Toán tử VÀ theo từng phần tử của mảng boolean",
                        },
                        {
                              id: "b2",
                              answer: "any",
                              hint: "Phương thức kiểm tra có ít nhất 1 ô True",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["&", "any", "and", "|", "all"],
                  hint: "Toán tử logic theo từng ô và phương thức kiểm tra tồn tại.",
                  explanation:
                        "Dùng `&` (không dùng `and`) để kết hợp 2 mảng điều kiện theo từng ô, và `.any()` để rút ra 1 kết quả đúng/sai duy nhất.",
            },
            {
                  id: "fb-2-3-3b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-3"],
                  assesses: ["u-2-3-3"],
                  prompt: "Kiểm tra xem **toàn bộ** mọi phần tử trong mảng `arr` đều không âm (`>= 0`) hay không:",
                  codeTemplate: "all_non_neg = (arr >= 0).___BLANK___()",
                  answer: "all",
                  choices: ["all", "any", "sum", "item"],
                  hint: "Phương thức trả về `True` chỉ khi 100% phần tử đều là `True`.",
                  explanation:
                        "`.all()` trả về `True` khi tất cả phần tử đều `True`, khác với `.any()` chỉ cần ít nhất một phần tử `True`.",
            },
            {
                  id: "fb-2-3-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-4"],
                  assesses: ["u-2-3-4"],
                  prompt: "Chuẩn hóa vector `v` thành vector đơn vị có độ dài Euclid bằng `1`:",
                  codeTemplate: "unit_v = v / np.linalg.___BLANK___(v)",
                  answer: "norm",
                  choices: ["norm", "solve", "det", "inv"],
                  hint: "Hàm tính chuẩn độ dài của vector trong gói linalg.",
                  explanation:
                        "`np.linalg.norm(v)` tính độ dài L2 để chia đưa vector về độ dài đơn vị `1.0`.",
            },
            {
                  id: "fb-2-3-5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-5"],
                  assesses: ["u-2-3-5"],
                  prompt: "Viết biểu thức `np.einsum` để hoán vị chuyển vị ma trận `M` `(3, 5)` thành `(5, 3)`:",
                  codeTemplate: "M_T = np.einsum(___BLANK___, M)",
                  answer: '"ij->ji"',
                  acceptedAnswers: ["'ij->ji'", '"ij->ji"'],
                  choices: ['"ij->ji"', '"ij->ij"', '"ij,jk->ik"', '"ii->i"'],
                  hint: "Chuỗi chỉ số vào `ij` đổi chỗ thành `ji` ở đầu ra.",
                  explanation:
                        '`"ij->ji"` hoán đổi hai trục hàng và cột tương ứng phép chuyển vị `M.T`.',
            },
            {
                  id: "fb-2-4-1",
                  notebookId: "urbansound8k",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-1"],
                  assesses: ["u-2-4-1"],
                  prompt: "Tính giá trị trung bình dọc qua các cột (tức kết quả riêng cho từng hàng) của ma trận `mfcc` `(40, 173)`:",
                  codeTemplate: "mfcc_mean = mfcc.mean(axis=___BLANK___)",
                  answer: "1",
                  choices: ["1", "0", "-2", "2"],
                  hint: "Trục nào cần bị gộp biến mất để còn lại 40 giá trị theo hàng?",
                  explanation:
                        "`axis=1` ép gộp trục cột (`173` khung thời gian) để trả về `40` giá trị trung bình theo từng hàng băng tần.",
            },
            {
                  id: "fb-2-4-2",
                  notebookId: "urbansound8k",
                  cellIndex: 46,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-2"],
                  assesses: ["u-2-4-2"],
                  prompt: "Lấy mảng 1D chỉ số các vị trí mà dự đoán `y_pred` khác với nhãn thật `y_true`:",
                  codeTemplate:
                        "wrong_idx = np.___BLANK___(y_true != y_pred)[0]",
                  answer: "where",
                  choices: ["where", "argsort", "unique", "clip"],
                  hint: "Hàm trả về tuple tọa độ các ô thỏa mãn điều kiện đúng.",
                  explanation:
                        "`np.where(cond)[0]` trích mảng chỉ số đầu tiên từ tuple tọa độ của các phần tử `True`.",
            },
            {
                  id: "fb-2-4-2b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-2b"],
                  assesses: ["u-2-4-2b"],
                  prompt: "Kẹp mọi giá trị trong mảng `probs` nằm gọn trong đoạn `[1e-7, 1.0]`:",
                  codeTemplate: "safe_probs = np.___BLANK___(probs, 1e-7, 1.0)",
                  answer: "clip",
                  choices: ["clip", "where", "unique", "round"],
                  hint: "Hàm giới hạn biên dưới và biên trên cho toàn mảng.",
                  explanation:
                        "`np.clip(probs, min_val, max_val)` ép các số vượt biên về đúng giới hạn `[1e-7, 1.0]`.",
            },
            {
                  id: "fb-2-4-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-3"],
                  assesses: ["u-2-4-3"],
                  prompt: "Lấy `3` chỉ số lớp có xác suất cao nhất từ mảng 1D `probs`:",
                  codeTemplate: "top3 = np.___BLANK___(probs)[___BLANK___][:3]",
                  answer: "argsort",
                  blanks: [
                        {
                              id: "b1",
                              answer: "argsort",
                              hint: "Hàm trả về chỉ số sắp xếp tăng dần",
                        },
                        {
                              id: "b2",
                              answer: "::-1",
                              hint: "Slice đảo ngược thứ tự để lớn nhất lên đầu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["argsort", "::-1", "sort", "argmax", ":3"],
                  hint: "Hàm lấy chỉ số sắp xếp kết hợp slice đảo chiều.",
                  explanation:
                        "`np.argsort(probs)` xếp chỉ số tăng dần, `[::-1]` đảo giảm dần và `[:3]` lấy 3 chỉ số đứng đầu.",
            },
            {
                  id: "fb-2-4-4",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-4"],
                  assesses: ["u-2-4-4"],
                  prompt: "Tính trung bình mảng `vals` có lẫn giá trị thiếu `np.nan` mà bỏ qua ô thiếu thay vì lan ra `nan`:",
                  codeTemplate: "avg = np.___BLANK___(vals)",
                  answer: "nanmean",
                  choices: ["nanmean", "mean", "isnan", "median"],
                  hint: "Phiên bản hàm `mean` bỏ qua các giá trị `nan`.",
                  explanation:
                        "`np.nanmean(...)` chỉ tính trung bình trên các giá trị hợp lệ không phải `NaN`.",
            },
            {
                  id: "fb-2-4-5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-5"],
                  assesses: ["u-2-4-5"],
                  prompt: "Mở đọc mảng nhị phân cực lớn trên đĩa mà không nạp hết tệp vào RAM:",
                  codeTemplate:
                        'arr_disk = np.___BLANK___("huge.bin", dtype="float32", mode="r", shape=(10000, 128))',
                  answer: "memmap",
                  choices: ["memmap", "load", "save", "array"],
                  hint: "Hàm ánh xạ bộ nhớ trực tiếp từ tệp nhị phân của NumPy.",
                  explanation:
                        '`np.memmap(..., mode="r")` ánh xạ tệp đĩa thành giao diện ndarray chỉ đọc từng lát cắt khi cần.',
            },
            {
                  id: "fb-2-2-1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-2-1b"],
                  assesses: ["u-2-2-1b"],
                  prompt: "Thêm một chiều có kích thước `1` ở đầu mảng `spec` shape `(128, 173)` để thành `(1, 128, 173)`:",
                  codeTemplate: "batched = np.___BLANK___(spec, axis=0)",
                  answer: "expand_dims",
                  choices: ["expand_dims", "squeeze", "reshape", "flatten"],
                  hint: "Hàm NumPy chèn thêm một trục mới độ dài 1 tại vị trí axis chỉ định.",
                  explanation:
                        "`np.expand_dims(spec, axis=0)` chèn thêm chiều đầu thành `(1, 128, 173)`.",
            },
            {
                  id: "fb-2-4-4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-4b"],
                  assesses: ["u-2-4-4b"],
                  prompt: "Chuẩn hóa Z-score mảng `x` và cộng hằng số epsilon nhỏ vào mẫu số để tránh chia cho 0:",
                  codeTemplate:
                        "z = (x - x.mean()) / (x.___BLANK___() + ___BLANK___)",
                  answer: "std",
                  blanks: [
                        {
                              id: "b1",
                              answer: "std",
                              hint: "Phương thức tính độ lệch chuẩn",
                        },
                        {
                              id: "b2",
                              answer: "1e-6",
                              hint: "Hằng số epsilon chống chia cho 0",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["std", "1e-6", "mean", "max", "0"],
                  hint: "Độ lệch chuẩn của mảng và hằng số rất nhỏ epsilon.",
                  explanation:
                        "Công thức Z-score an toàn là `(x - x.mean()) / (x.std() + 1e-6)`.",
            },
            {
                  id: "fb-2-1-4c",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-4c"],
                  assesses: ["u-2-1-4c"],
                  prompt: "Làm tròn mảng `x` tới 2 chữ số thập phân và kiểm tra `a` có gần bằng `b` trong ngưỡng sai số số thực chuẩn không:",
                  codeTemplate:
                        "x_r = np.___BLANK___(x, 2)\nok = np.___BLANK___(a, b)",
                  answer: "round",
                  blanks: [
                        {
                              id: "b1",
                              answer: "round",
                              hint: "Hàm làm tròn số thực của NumPy",
                        },
                        {
                              id: "b2",
                              answer: "allclose",
                              hint: "Hàm so sánh hai mảng gần bằng nhau",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["round", "allclose", "equal", "floor", "clip"],
                  hint: "Dùng `np.round(..., 2)` để làm tròn và `np.allclose(...)` thay cho `==` với số thực.",
                  explanation:
                        "`np.round(x, 2)` làm tròn 2 chữ số thập phân và `np.allclose(a, b)` kiểm tra sai số số thực dấu phẩy động an toàn.",
            },
            {
                  id: "fb-2-4-1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-1"],
                  assesses: ["u-2-4-1"],
                  prompt: "Tính trung bình từng cột (nén dọc theo trục hàng) trên ma trận `X` có shape `(100, 4)` để thu về vector shape `(4,)`:",
                  codeTemplate: "col_means = X.mean(___BLANK___=0)",
                  answer: "axis",
                  choices: ["axis", "dim", "keepdims", "dtype"],
                  hint: "Tên tham số chỉ định trục cần gộp trong các hàm tổng hợp NumPy.",
                  explanation:
                        "`X.mean(axis=0)` chạy dọc qua các hàng (trục `0`), giữ lại `4` giá trị trung bình của `4` cột.",
            },
      ],
      reorders: [
            {
                  id: "r-2-2-3",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-2-3"],
                  assesses: ["u-2-2-3"],
                  prompt: "Sắp xếp các dòng lệnh để tạo bản sao độc lập từ mảng `spec` trước khi che `0.0` ở 2 cột đầu mà không làm hỏng `spec` gốc:",
                  correctLines: [
                        "aug = spec.copy()",
                        "aug[:, :2] = 0.0",
                        "print(spec[0, 0], aug[0, 0])",
                  ],
                  hint: "Phải gọi `.copy()` để tách rời RAM trước khi gán giá trị mới.",
                  explanation:
                        "Gọi `spec.copy()` trước giúp `aug` có vùng nhớ riêng; nếu gán trực tiếp trên lát cắt View của `spec`, dữ liệu gốc sẽ bị ghi đè mất.",
            },
            {
                  id: "r-2-4-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-3"],
                  assesses: ["u-2-4-3"],
                  prompt: "Sắp xếp các bước để lấy Top-3 chỉ số lớp có xác suất cao nhất từ mảng `probs`:",
                  correctLines: [
                        "asc_idx = np.argsort(probs)",
                        "desc_idx = asc_idx[::-1]",
                        "top3_idx = desc_idx[:3]",
                  ],
                  hint: "`np.argsort` xếp tăng dần trước, sau đó đảo ngược rồi mới cắt 3 phần tử đầu.",
                  explanation:
                        "`np.argsort(probs)` luôn trả về chỉ số theo thứ tự giá trị tăng dần, nên phải đảo `[::-1]` trước khi cắt `[:3]` để lấy Top-3 lớn nhất.",
            },
            {
                  id: "r-2-4-4b",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-4b"],
                  assesses: ["u-2-4-4b"],
                  prompt: "Sắp xếp đúng thứ tự các bước chuẩn hóa Z-score an toàn cho mảng `log_mels`:",
                  correctLines: [
                        "mean = log_mels.mean()",
                        "std = log_mels.std()",
                        "norm = (log_mels - mean) / (std + 1e-6)",
                  ],
                  acceptedLineOrders: [
                        [
                              "std = log_mels.std()",
                              "mean = log_mels.mean()",
                              "norm = (log_mels - mean) / (std + 1e-6)",
                        ],
                  ],
                  hint: "Tính `mean` và `std` trước (theo thứ tự nào cũng được), sau đó trừ `mean` và chia cho `std + 1e-6`.",
                  explanation:
                        "Tính `mean` và `std` rồi chuẩn hóa bằng `(log_mels - mean) / (std + 1e-6)` giúp tránh lỗi `0 / 0 = NaN` khi đoạn âm thanh im lặng (`std == 0`).",
            },
      ],
};
