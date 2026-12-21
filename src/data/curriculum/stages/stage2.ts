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
                  title: "Cấu trúc Mảng, Khởi tạo, Meshgrid & Quy tắc dtype",
                  subtitle: "ndarray vs list, 1D–4D, zeros/ones/full/empty/eye, arange vs linspace, default_rng, dtype & meshgrid.",
                  difficulty: "basic",
            },
            {
                  groupCode: "2.2",
                  title: "Biến đổi Cấu trúc Mảng, Slicing, Lặp 2D & View vs Copy",
                  subtitle: "reshape(-1)/flatten/ravel/expand_dims/.item(), concatenate/stack/insert/split, View vs Copy & for trên 2D.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.3",
                  title: "Ufuncs, Đại số tuyến tính, Broadcasting, Boolean & einsum",
                  subtitle: "3 quy tắc np.dot/@, Broadcasting phải→trái, truthiness (1,) vs >=2, np.linalg và np.einsum.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.4",
                  title: "Trục axis, Lọc vị trí, Sắp xếp chỉ mục, nan/inf & memmap",
                  subtitle: "axis/keepdims, np.where/nonzero/argwhere, clip/unique, argsort Top-K, nan/inf, Z-score 1e-6 & np.memmap.",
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
                  term: "np.array, .ndim, .shape, .size & .dtype (1D → 4D)",
                  signature: "arr.ndim | arr.shape | arr.size | arr.dtype",
                  meaning:
                        "`list` của Python lưu từng phần tử như một đối tượng rời rạc nằm rải rác trong RAM (nên cộng trừ hàng triệu số bằng `for` rất chậm). Ngược lại, `ndarray` (tạo bằng `np.array(...)`) xếp toàn bộ số **cùng một kiểu dữ liệu (`dtype`)** nằm liền kề nhau trong RAM để CPU tính toán hàng loạt.\n" +
                        "• **`.ndim`**: số chiều (số trục) của mảng: `1D` là dãy số (vector), `2D` là bảng hàng × cột (ma trận), `3D` là khối nhiều lớp (ảnh màu hoặc phổ âm thanh), `4D` là một lô (batch) gồm nhiều mẫu `3D`.\n" +
                        "• **`.shape`**: một `tuple` (bộ số bất biến) ghi độ dài từng chiều — ví dụ `(2, 3)` nghĩa là `2` hàng, `3` cột.\n" +
                        "• **`.size`**: thuộc tính số nguyên (`int`) cho biết tổng số phần tử (= tích các số trong `.shape`).\n" +
                        "• **`.dtype`**: kiểu dữ liệu đồng nhất của mọi ô (như `int64`, `float32`).",
                  why: "Biết rõ `ndarray` khác `list` ở chỗ nào và đọc chuẩn `.shape` từ `1D` đến `4D` giúp bạn không bị lỗi sai khớp chiều khi đưa dữ liệu vào mô hình ML/DL.",
                  dataMechanism:
                        "• `np.array([10, 20, 30])` → `1D`: `ndim=1`, `shape=(3,)`, `size=3`, `dtype=int64`.\n" +
                        "• `np.array([[1, 2, 3], [4, 5, 6]])` → `2D`: `ndim=2`, `shape=(2, 3)`, `size=6`.\n" +
                        "• Thêm 1 lớp ngoặc vuông `[ [[...]] ]` tạo `3D` `(1, 2, 2)` và 4 lớp ngoặc tạo `4D` `(1, 1, 2, 2)`.",
                  exampleFromNotebook:
                        "import numpy as np\na1 = np.array([10, 20, 30])\na2 = np.array([[1, 2, 3], [4, 5, 6]])\na3 = np.array([[[1, 2], [3, 4]]])\na4 = np.array([[[[1, 2], [3, 4]]]])\nprint(a1.ndim, a1.shape, a1.size, a1.dtype)\nprint(a2.ndim, a2.shape, a2.size)\nprint(a3.ndim, a3.shape, a4.ndim, a4.shape)",
                  exampleOutput:
                        "1 (3,) 3 int64\n2 (2, 3) 6\n3 (1, 2, 2) 4 (1, 1, 2, 2)",
                  beginnerGotcha:
                        "Trong NumPy, `.size` là **thuộc tính** (attribute), KHÔNG phải hàm — viết `arr.size()` có ngoặc tròn sẽ báo `TypeError: 'int' object is not callable`! Ngoài ra, `(3,)` là mảng `1D` (3 phần tử), khác hẳn `(3, 1)` là mảng `2D` (3 hàng × 1 cột).",
                  realWorldLink:
                        "Nền đọc shape `1D..4D` xuyên suốt 2 notebook; đối chiếu với `tensor.size()` khi sang `GĐ 8` (`us` C25).",
            },
            {
                  id: "u-2-1-2",
                  unitCode: "2.1.2",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Khởi tạo mảng hằng & ma trận đơn vị (zeros, ones, full, empty, eye)",
                  signature:
                        "np.zeros((2, 3)) | np.ones((2, 2)) | np.full((2, 2), 7) | np.empty((2, 2)) | np.eye(3)",
                  meaning:
                        "Thay vì gõ tay từng phần tử hay nối dần bằng `list.append()`, ta cấp phát trước vùng nhớ mảng với kích thước cố định bằng một `shape` (tuple `(số_hàng, số_cột)`):\n" +
                        "• `np.zeros(shape)` / `np.ones(shape)`: tạo mảng toàn số `0.0` hoặc `1.0` (mặc định `float64`).\n" +
                        "• `np.full(shape, gia_tri)`: tạo mảng điền sẵn cùng một hằng số tùy chọn.\n" +
                        "• `np.empty(shape)`: cấp phát mảng **không khởi tạo giá trị phần tử**; các giá trị ban đầu không xác định và không được đảm bảo là dữ liệu cũ cụ thể nào. Chỉ dùng khi bạn sẽ ghi đè mọi phần tử trước khi đọc.\n" +
                        "• `np.eye(n)`: tạo **ma trận đơn vị** vuông `n × n` có số `1.0` trên đường chéo chính và `0.0` ở mọi ô còn lại.",
                  why: "Cấp phát sẵn bộ nhớ cho bộ đệm kết quả, mặt nạ (mask) hay ma trận trọng số giúp code chạy nhanh và tránh phải nối mảng nhiều lần.",
                  dataMechanism:
                        "`np.zeros((2, 3))` xin vùng RAM `2 × 3 = 6` ô `float64` rồi ghi `0.0`; `np.eye(2)` đặt `1.0` tại `(0,0)` và `(1,1)`.",
                  exampleFromNotebook:
                        "import numpy as np\nz = np.zeros((2, 3))\no = np.ones((2, 2))\nf = np.full((2, 2), 7)\ne = np.empty((2, 2))\ni = np.eye(2)\nprint(z.shape, o[0, 0], f[1, 1], e.shape)\nprint(i)",
                  exampleOutput: "(2, 3) 1.0 7 (2, 2)\n[[1. 0.]\n [0. 1.]]",
                  beginnerGotcha:
                        "`np.zeros((2, 3))` bắt buộc phải có **ngoặc tròn kép** vì đối số đầu tiên là một `tuple` `(2, 3)` — viết `np.zeros(2, 3)` sẽ báo `TypeError` (NumPy hiểu nhầm số `3` là tham số `dtype`!). Đừng đọc phần tử của `np.empty(...)` trước khi gán vì giá trị ban đầu chưa được khởi tạo và không xác định.",
                  realWorldLink:
                        "Khởi tạo mảng đệm chứa đặc trưng và ma trận đơn vị trong phép biến đổi đại số.",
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
                        'import numpy as np\na = np.arange(0, 6, 2)\nl = np.linspace(0, 6, 4)\nprint("arange:", a)\nprint("linspace:", l)',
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
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Sinh số ngẫu nhiên hiện đại (np.random.default_rng vs np.random.seed)",
                  signature:
                        "rng = np.random.default_rng(42) | rng.integers(0, 10, size=4) | np.random.seed(42)",
                  meaning:
                        "Máy tính không tự nghĩ ra số ngẫu nhiên thực sự mà tính theo một công thức toán học xuất phát từ một con số mầm gọi là **`seed`**. Nếu dùng cùng một `seed`, chuỗi số sinh ra sẽ giống hệt nhau ở mọi lần chạy (giúp tái lập thí nghiệm).\n" +
                        "• **Cách hiện đại `np.random.default_rng(seed)`**: tạo một đối tượng bộ sinh **`rng` độc lập** (dùng `rng.integers`, `rng.normal`, `rng.random`). Nó không bị ảnh hưởng nếu thư viện khác cũng gọi hàm ngẫu nhiên.\n" +
                        "• **Cách cũ `np.random.seed(seed)`**: đặt hạt giống vào **trạng thái toàn cục** dùng chung cho cả chương trình (dễ bị module khác làm xáo trộn).",
                  why: "Tạo dữ liệu giả lập để kiểm thử công thức và cố định `seed` giúp kết quả huấn luyện hoặc chia tập dữ liệu lặp lại y hệt nhau.",
                  dataMechanism:
                        "`rng = np.random.default_rng(42)` giữ trạng thái riêng trong biến `rng`; mỗi lần gọi `rng.integers(0, 10, size=4)` sinh 4 số nguyên trong `[0, 10)` và cập nhật trạng thái bên trong `rng`.",
                  exampleFromNotebook:
                        "import numpy as np\nrng = np.random.default_rng(42)\nprint(rng.integers(0, 10, size=4))\nprint(np.round(rng.normal(0, 1, size=3), 2))\nnp.random.seed(42)\nprint(np.random.randint(0, 10, size=4))",
                  exampleOutput: "[0 7 6 4]\n[ 0.75  0.94 -1.95]\n[6 3 7 4]",
                  beginnerGotcha:
                        "Hàm cũ `np.random.randint(0, 10)` và `rng.integers(0, 10)` đều **không bao gồm** cận trên `10` (chỉ sinh từ `0` đến `9`), ngược với `random.randint(0, 10)` của Python chuẩn **bao gồm cả** `10`!",
                  realWorldLink:
                        "Mở khóa `np.random.seed(seed)` trong `set_seed()` (`us` C4).",
            },
            {
                  id: "u-2-1-4",
                  unitCode: "2.1.4",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Quy tắc cố định dtype, .astype() & Bẫy mất dữ liệu ngầm",
                  signature:
                        "arr.astype(float) | int truncation | uint8 overflow | float16",
                  meaning:
                        "Vì mọi ô trong `ndarray` chia sẻ chung một độ rộng byte cố định (vd `int64` chiếm 8 byte, `float32` 4 byte, `float16` 2 byte, `uint8` 1 byte chỉ chứa `0..255`), mảng **không tự đổi `dtype`** khi bạn gán một giá trị khác kiểu vào:\n" +
                        "• **Cắt cụt số nguyên (int truncation)**: gán số thực `9.8` vào mảng `int64` sẽ im lặng cắt bỏ `.8` thành `9` (không báo lỗi!).\n" +
                        "• **Tràn số `uint8` (overflow)**: cộng vượt `255` sẽ quay vòng (`250 + 10 = 260 → 260 - 256 = 4`).\n" +
                        "• **`.astype(kieu_moi)`**: tạo một **bản sao (copy)** mảng mới với kiểu dữ liệu mới.\n" +
                        "• **`float16`**: tiết kiệm một nửa RAM so với `float32`, nhưng dải số chính xác hẹp hơn (số quá nhỏ như `1e-6` dễ bị làm tròn mất độ chính xác).",
                  why: "Hiểu tại sao phải ép `.astype(float)` trước khi chia tỷ lệ và tránh những lỗi sai số âm thầm không hề văng exception.",
                  dataMechanism:
                        "`a = np.array([1, 2, 3])` có `dtype=int64`; khi gán `a[0] = 9.8`, NumPy ép `9.8` về `int64` (bỏ phần thập phân) rồi mới ghi vào ô nhớ `a[0]`.",
                  exampleFromNotebook:
                        "import numpy as np\na = np.array([1, 2, 3])\na[0] = 9.8\nu = np.array([250], dtype=np.uint8) + np.array([10], dtype=np.uint8)\ncm = np.array([[8, 2]])\nprint(a, u, cm.astype(float) / 10)",
                  exampleOutput: "[9 2 3] [4] [[0.8 0.2]]",
                  beginnerGotcha:
                        "Gán số thực `9.8` vào mảng `int64` **không báo lỗi** mà âm thầm cắt phần thập phân về phía `0` (nên `-2.7` thành `-2`, không phải `-3`). Ép `astype(int)` cũng cắt cụt tương tự chứ không làm tròn.",
                  realWorldLink:
                        "Mở khóa `cm.astype(float) / cm.sum(...)` (`us` C41) và nền tảng `float16` cache (`us` C13).",
            },
            {
                  id: "u-2-1-5",
                  unitCode: "2.1.5",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: 'Tạo lưới tọa độ 2D (np.meshgrid: indexing="xy" vs "ij")',
                  signature:
                        'XX, YY = np.meshgrid(x, y, indexing="xy") | indexing="ij"',
                  meaning:
                        "Giả sử bạn có trục ngang `x = [1, 2, 3]` (`Nx=3` điểm) và trục dọc `y = [10, 20]` (`Ny=2` điểm), và bạn muốn tính giá trị trên **mọi cặp tọa độ `(x, y)`** (tổng cộng `2 × 3 = 6` điểm). `np.meshgrid(x, y)` nhân bản `x` và `y` thành hai ma trận 2D `XX` và `YY` sao cho mỗi vị trí `[i, j]` chứa một cặp `(XX[i, j], YY[i, j])`.\n" +
                        '• **`indexing="xy"` (mặc định)**: theo quy ước đồ thị Descartes (hàng ứng với `y`, cột ứng với `x`), nên `XX` và `YY` đều có shape **`(Ny, Nx)`**.\n' +
                        '• **`indexing="ij"`**: theo quy ước chỉ số ma trận (trục đầu ứng với tham số đầu `x`, trục sau ứng với `y`), nên shape là **`(Nx, Ny)`**.',
                  why: "Tính giá trị hàm 2 biến trên cả mặt phẳng (`Z = XX**2 + YY**2`) bằng phép toán mảng song song thay vì viết 2 vòng `for` lồng nhau.",
                  dataMechanism:
                        'Với `x` dài `3`, `y` dài `2`: `indexing="xy"` lặp `x` theo `2` hàng tạo `(2, 3)`, còn `indexing="ij"` giữ `x` theo `3` hàng tạo `(3, 2)`.',
                  exampleFromNotebook:
                        'import numpy as np\nx = np.array([1, 2, 3])\ny = np.array([10, 20])\nXX_xy, YY_xy = np.meshgrid(x, y, indexing="xy")\nXX_ij, YY_ij = np.meshgrid(x, y, indexing="ij")\nprint("xy:", XX_xy.shape, "ij:", XX_ij.shape)\nprint(XX_xy + YY_xy)',
                  exampleOutput:
                        "xy: (2, 3) ij: (3, 2)\n[[11 12 13]\n [21 22 23]]",
                  beginnerGotcha:
                        'Thứ tự shape mặc định `indexing="xy"` là `(len(y), len(x))` — bị đảo ngược so với thứ tự truyền tham số `(x, y)`! Nếu bạn cần shape khớp đúng `(len(x), len(y))` như mảng số học, hãy truyền rõ `indexing="ij"`.',
                  realWorldLink:
                        "Mở khóa vẽ bề mặt hàm số & ranh giới quyết định bằng `contour`/`contourf` (`GĐ 3` & `GĐ 6`).",
            },
            {
                  id: "u-2-2-1",
                  unitCode: "2.2.1",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Đổi Shape (.reshape, -1, flatten vs ravel & .T)",
                  signature: "x.reshape(3, -1) | x.flatten() | x.ravel() | x.T",
                  meaning:
                        "Vì dữ liệu nằm liền kề trong RAM, NumPy có thể đổi cách chia hàng/cột rất nhanh mà không cần xáo trộn các con số:\n" +
                        "• **`.reshape(...)`**: sắp xếp lại số hàng/cột miễn tổng phần tử (`.size`) không đổi; truyền **`-1`** ở 1 chiều để NumPy tự lấy `tổng_phần_tử // các_chiều_kia`.\n" +
                        "• **`flatten()` vs `ravel()`**: cả hai đều duỗi mảng nhiều chiều về `1D`, nhưng `flatten()` luôn cấp phát **bản sao (copy)** độc lập, còn `ravel()` cố gắng trả về **view** dùng chung RAM với mảng gốc.\n" +
                        "• **`.T` (Transpose / Chuyển vị)**: đảo ngược thứ tự các trục — biến hàng thành cột `(m, n) → (n, m)`.",
                  why: "Đưa dữ liệu đầu vào về đúng kích thước hàng × cột cho phép toán ma trận hoặc duỗi đặc trưng `2D` thành vector `1D`.",
                  dataMechanism:
                        "`x` có `12` phần tử `(12,)` → `x.reshape(3, -1)` tự suy ra `12 // 3 = 4` tạo `(3, 4)` → `.T` đổi thành `(4, 3)` → `.ravel()` và `.flatten()` đều cho `(12,)`.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.arange(12)\nmat = x.reshape(3, -1)\nf = mat.flatten()\nr = mat.ravel()\nr[0] = 99\nprint(mat.shape, mat.T.shape, f.shape, x[0])",
                  exampleOutput: "(3, 4) (4, 3) (12,) 99",
                  beginnerGotcha:
                        "Sửa phần tử trên kết quả của `ravel()` (`r[0] = 99`) có thể làm thay đổi cả `mat` và `x` gốc vì dùng chung RAM! Nếu cần duỗi mảng để chỉnh sửa an toàn, hãy dùng `flatten()` (hoặc `ravel().copy()`).",
                  realWorldLink:
                        "Mở khóa `.T` (`income` C37) và sắp lại chiều đặc trưng trước khi đưa vào mô hình.",
            },
            {
                  id: "u-2-2-1b",
                  unitCode: "2.2.1b",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Thêm/Bớt trục (expand_dims, squeeze) & Rút vô hướng (.item())",
                  signature:
                        "np.expand_dims(x, axis=0) | np.squeeze(x, axis=0) | arr1.item()",
                  meaning:
                        "Đôi khi số lượng phần tử không đổi nhưng ta cần bọc thêm hoặc gỡ bỏ một chiều có kích thước bằng `1`:\n" +
                        "• **`np.expand_dims(x, axis=...)`**: chèn thêm một trục mới độ dài `1` tại vị trí `axis` (vd biến một ảnh phổ `(4, 5)` thành một lô chứa 1 ảnh `(1, 4, 5)`).\n" +
                        "• **`np.squeeze(x, axis=...)`**: xóa bỏ trục có độ dài `1`.\n" +
                        "• **`.item()`**: rút **1 phần tử duy nhất** ra khỏi mảng có đúng 1 ô (như `(1,)` hoặc `()`) để thành số Python thuần (`int`/`float`).",
                  why: "Khớp đúng số chiều đầu vào cho thư viện ảnh/CNN (thường đòi hỏi chiều Batch ở đầu) và tách giá trị số Python thuần từ mảng 1 phần tử để in log.",
                  dataMechanism:
                        "`spec` `(4, 5)` → `expand_dims(spec, 0)` thành `(1, 4, 5)` → `squeeze(..., axis=0)` trả lại `(4, 5)`. `np.array([0.85]).item()` rút ra `0.85` (`float`).",
                  exampleFromNotebook:
                        "import numpy as np\nspec = np.zeros((4, 5))\nbatched = np.expand_dims(spec, 0)\nback = np.squeeze(batched, axis=0)\nscalar = np.array([0.85]).item()\nprint(batched.shape, back.shape, type(scalar).__name__, scalar)",
                  exampleOutput: "(1, 4, 5) (4, 5) float 0.85",
                  beginnerGotcha:
                        "`np.squeeze(x)` nếu không truyền `axis=` sẽ xóa sạch **mọi** chiều bằng `1` (dễ xóa nhầm cả chiều Batch `= 1` khi chỉ có 1 mẫu!). Gọi `.item()` trên mảng có `>= 2` hoặc `0` phần tử sẽ báo `ValueError`.",
                  realWorldLink:
                        "Mở khóa `.unsqueeze(0)` (`us` C9) và `loss.item()` (`us` C25).",
            },
            {
                  id: "u-2-2-2",
                  unitCode: "2.2.2",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Ghép mảng: np.concatenate vs np.stack",
                  signature:
                        "np.concatenate([a, b], axis=0) | np.stack([a, b], axis=0)",
                  meaning:
                        "Khi cần gộp nhiều mảng thành một mảng lớn, hãy phân biệt 2 cách:\n" +
                        "• **`np.concatenate([a, b], axis=...)`**: nối nối tiếp dọc theo **một chiều đã có sẵn** (số chiều `.ndim` giữ nguyên). Ví dụ nối 2 vector `(40,)` thành `(80,)`.\n" +
                        "• **`np.stack([a, b], axis=...)`**: xếp chồng các mảng có **shape y hệt nhau** lên nhau và **tạo thêm 1 chiều mới** (số chiều `.ndim` tăng thêm `1`). Ví dụ xếp 2 vector `(40,)` thành ma trận `(2, 40)`.",
                  why: "Ghép nhiều vector đặc trưng (như trung bình và độ lệch chuẩn) thành một vector dài hơn (`concatenate`), hoặc gom nhiều mẫu thành một batch (`stack`).",
                  dataMechanism:
                        "`a, b` đều `(3,)`: `concatenate([a, b])` nối đuôi cho `(6,)`; `stack([a, b], axis=0)` đặt `a` ở hàng 0, `b` ở hàng 1 cho `(2, 3)`.",
                  exampleFromNotebook:
                        "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nc = np.concatenate([a, b])\ns = np.stack([a, b], axis=0)\nprint(c.shape, c)\nprint(s.shape, s)",
                  exampleOutput:
                        "(6,) [1 2 3 4 5 6]\n(2, 3) [[1 2 3]\n [4 5 6]]",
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
                  term: "Chèn, Xóa & Tách mảng (np.insert, np.append, np.delete, np.split)",
                  signature:
                        "np.insert(a, 0, 99) | np.append(a, 7) | np.delete(a, 1) | np.split(a, 3)",
                  meaning:
                        "Vì `ndarray` có kích thước cố định trong RAM nên không thể tự nới rộng hay thu hẹp tại chỗ như Python `list`:\n" +
                        "• **`np.insert(a, idx, val)` / `np.append(a, val)` / `np.delete(a, idx)`**: đều cấp phát một **mảng mới** đã chèn thêm hoặc bỏ đi phần tử tại `idx` (không sửa `a` gốc).\n" +
                        "• **`np.split(a, n_phan)`**: cắt mảng thành một Python `list` gồm `n_phan` mảng con đều nhau (mỗi mảng con là một lát cắt dùng chung RAM).",
                  why: "Chèn cột hằng số `1` (bias) vào đầu vector đặc trưng hoặc chia một mảng dữ liệu dài thành nhiều khúc đều nhau.",
                  dataMechanism:
                        "`a = [10, 20, 30, 40]`: `insert(a, 0, 99)` → `[99, 10, 20, 30, 40]`; `append(a, 50)` → `[10, 20, 30, 40, 50]`; `delete(a, 1)` → `[10, 30, 40]`; `split(a, 2)` → `[array([10, 20]), array([30, 40])]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([10, 20, 30, 40])\nprint("insert:", np.insert(a, 0, 99))\nprint("append:", np.append(a, 50))\nprint("delete:", np.delete(a, 1))\nprint("split:", [p.tolist() for p in np.split(a, 2)])',
                  exampleOutput:
                        "insert: [99 10 20 30 40]\nappend: [10 20 30 40 50]\ndelete: [10 30 40]\nsplit: [[10, 20], [30, 40]]",
                  beginnerGotcha:
                        "Khác với `list.append()` sửa trực tiếp danh sách, `np.append` và `np.insert` phải **sao chép toàn bộ mảng sang vùng nhớ mới** — đặt chúng trong vòng lặp hàng nghìn lượt sẽ cực kỳ chậm (nên gom vào Python `list` rồi gọi `np.array(...)` một lần).",
                  realWorldLink:
                        "Chèn giá trị `1` cho bias Perceptron và chia đoạn dữ liệu chuỗi.",
            },
            {
                  id: "u-2-2-3",
                  unitCode: "2.2.3",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Cắt lát đa chiều, Fancy Indexing & View vs Copy",
                  signature:
                        "sub = arr[:2, 1:] (View) | arr[[0, 2]] (Copy) | arr[arr > 0] (Copy) | arr.copy()",
                  meaning:
                        "Trong NumPy, cách bạn lấy mảng con quyết định xem nó dùng chung bộ nhớ hay tách riêng:\n" +
                        '• **Cắt lát liên tục (Slicing)** như `arr[:2, 1:]` trả về **View** — chỉ là một "cửa sổ" nhìn thẳng vào vùng RAM của `arr` gốc. Sửa trên View sẽ **làm thay đổi cả mảng gốc**! Muốn tách rời hoàn toàn phải gọi `.copy()`.\n' +
                        "• **Fancy Indexing** (truyền danh sách chỉ số như `arr[[0, 2]]`) và **Boolean Mask** (`arr[arr > 0]`) lấy các phần tử rời rạc nên luôn trả về **Copy** (mảng mới độc lập, sửa không ảnh hưởng mảng gốc).",
                  why: "Biết chính xác lúc nào sửa mảng con sẽ vô tình làm hỏng dữ liệu gốc và khi nào cần gọi `.copy()` để an toàn.",
                  dataMechanism:
                        "`v = a[1:3]` (View) trỏ cùng địa chỉ RAM với `a` → `v[0] = 99` đổi luôn `a[1]`. Ngược lại `c = a[[0, 2]]` (Copy) cấp vùng RAM mới → `c[0] = 88` không đụng vào `a`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nv = a[:2, 1:]\nv[0, 0] = 99\nc = a[[0, 2]]\nc[0, 0] = 88\nprint("a[0,1]:", a[0, 1], "a[0,0]:", a[0, 0])',
                  exampleOutput: "a[0,1]: 99 a[0,0]: 1",
                  beginnerGotcha:
                        "Truyền 2 list vào `arr[[0, 1], [1, 2]]` trong NumPy sẽ chỉ lấy **2 điểm tọa độ `(0,1)` và `(1,2)`**, KHÔNG phải bảng con `2×2` (muốn lấy bảng con theo danh sách chỉ số phải dùng `np.ix_` hoặc slice hai bước!).",
                  realWorldLink:
                        "Mở khóa xử lý che đoạn `augmented[:, :, start:end] = 0.0` an toàn sau khi gọi `.copy()` (`us` C11).",
            },
            {
                  id: "u-2-2-3b",
                  unitCode: "2.2.3b",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Lặp for trên mảng 2D (duyệt theo trục 0 vs .flat)",
                  signature:
                        "for row in arr2d: (từng hàng 1D View) | for val in arr2d.flat: (từng ô đơn)",
                  meaning:
                        "Nhiều người mới nghĩ `for x in arr2d:` sẽ đi qua từng con số đơn lẻ trong bảng, nhưng thực tế:\n" +
                        "• **`for row in arr2d:`** luôn duyệt dọc theo **trục đầu tiên (`axis=0`)** — tức đi qua **từng hàng**. Nếu `arr2d` có shape `(3, 4)`, vòng lặp chạy **`3` lượt**, mỗi `row` là một mảng `1D` shape `(4,)` (và là **View** của hàng đó!).\n" +
                        "• **`for val in arr2d.flat:`** sử dụng bộ lặp phẳng `.flat` để duyệt qua **từng phần tử đơn lẻ** từ trái sang phải, từ trên xuống dưới.",
                  why: "Tránh lỗi nhầm lẫn biến lặp `row` là một con số đơn và tránh vô tình sửa hỏng `arr2d` gốc khi thay đổi `row[0]`.",
                  dataMechanism:
                        "`a` shape `(3, 2)`: `for row in a:` lặp `3` lần cho `[1 2]`, `[3 4]`, `[5 6]`; `list(a.flat)` trải thành `[1, 2, 3, 4, 5, 6]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([[1, 2], [3, 4], [5, 6]])\nfor row in a:\n    print("row:", row)\nprint("flat:", list(a.flat))',
                  exampleOutput:
                        "row: [1 2]\nrow: [3 4]\nrow: [5 6]\nflat: [np.int64(1), np.int64(2), np.int64(3), np.int64(4), np.int64(5), np.int64(6)]",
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
                  term: "Ufuncs & Quy tắc hình dạng của *, @ và np.dot",
                  signature:
                        "np.sqrt(x) | A * B (từng ô) | A @ B (ma trận) | np.dot(1D, 2D col) → (1,)",
                  meaning:
                        "• **`ufuncs` (Universal Functions)** như `np.exp`, `np.log`, `np.sqrt`, `np.abs`: hàm chạy bằng mã C áp dụng phép tính lên **từng ô một** của mảng mà không cần vòng `for`.\n" +
                        "• **`*` (nhân từng ô / element-wise)**: nhân từng cặp vị trí tương ứng `(i, j)` với nhau.\n" +
                        "• **`@` (nhân ma trận chuẩn)**: khớp chiều trong `(m, k) @ (k, n) → (m, n)` (lấy tích vô hướng từng hàng của `A` với từng cột của `B`).\n" +
                        "• **`np.dot(a, b)`** đổi hành vi tùy số chiều: `1D · 1D → scalar` (1 con số), `1D (k,) · 2D (k, n) → mảng 1D shape (n,)` (nên `n=1` cho mảng `(1,)` chứ KHÔNG phải scalar!), `2D · 2D → 2D` giống `@`.",
                  why: "Viết công thức tính nhanh gấp hàng trăm lần vòng `for` và không bị sập shape khi nhân trọng số `np.dot` hoặc `@`.",
                  dataMechanism:
                        "`w` `(3,)` và `x1d` `(3,)`: `np.dot(w, x1d)` gộp mất trục duy nhất nên trả `32` (scalar). Còn `x2d` `(3, 1)`: `np.dot(w, x2d)` gộp trục `3` nhưng vẫn giữ trục `1` của `x2d` nên trả `array([32])` shape `(1,)`!",
                  exampleFromNotebook:
                        'import numpy as np\nw = np.array([1, 2, 3])\nx1d = np.array([4, 5, 6])\nx2d = np.array([[4], [5], [6]])\nprint("sqrt:", np.sqrt(np.array([4, 9])), "elem:", w * x1d)\nprint("dot 1D:", np.dot(w, x1d), "dot 2D shape:", np.dot(w, x2d).shape, "@ shape:", (w.reshape(1, 3) @ x2d).shape)',
                  exampleOutput:
                        "sqrt: [2. 3.] elem: [ 4 10 18]\ndot 1D: 32 dot 2D shape: (1,) @ shape: (1, 1)",
                  beginnerGotcha:
                        "Rất dễ nhầm `np.dot(w, x_col)` với `w` `(3,)` và `x_col` `(3, 1)` trả ra scalar giống `1D · 1D` — thực tế nó trả về **mảng `(1,)`**, phải gọi `.item()` nếu cần số đơn thuần. Với mảng `>= 3D`, hãy dùng `@` thay vì `np.dot`.",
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
                        "(2, 3) + (3,) → (2, 3) | (2, 3) + (2,) → ValueError | (2, 3) + (2, 1) → (2, 3)",
                  meaning:
                        '**Broadcasting** là cơ chế NumPy tự "co giãn ảo" mảng nhỏ để cộng/trừ/nhân/chia với mảng lớn mà không nhân bản tốn thêm RAM. Máy kiểm tra hợp lệ theo **3 bước từ phải sang trái**:\n' +
                        "1. **Bước 1 (Đệm số `1` bên trái):** Nếu hai mảng khác số chiều, thêm kích thước `1` vào **bên trái** shape ngắn hơn (vd `(3,)` thành `(1, 3)`).\n" +
                        "2. **Bước 2 (Đối chiếu từng cặp từ phải sang trái):** Hai chiều khớp nhau nếu **bằng nhau** hoặc **một trong hai bằng `1`**. Nếu khác nhau và không số nào là `1` → báo `ValueError`.\n" +
                        "3. **Bước 3 (Co giãn ảo):** Chiều nào bằng `1` được lặp lại ảo cho khớp kích thước chiều kia.",
                  why: "Giải thích vì sao có thể cộng 1 vector vào từng hàng ma trận hoặc chia từng hàng ma trận cho 1 cột hệ số chỉ bằng một phép tính.",
                  dataMechanism:
                        "• `(2, 3) + (3,)`: đệm thành `(1, 3)` → đối chiếu `3==3`, `2 vs 1` → hợp lệ, ra `(2, 3)` (cộng theo từng cột).\n• `(2, 3) + (2,)`: đệm thành `(1, 2)` → chiều cuối `3 vs 2` xung đột → `ValueError`!\n• `(2, 3) + (2, 1)`: chiều cuối `3 vs 1`, chiều đầu `2==2` → hợp lệ, ra `(2, 3)` (cộng theo từng hàng).",
                  exampleFromNotebook:
                        'import numpy as np\nmat = np.array([[1, 2, 3], [4, 5, 6]])\nrow_vec = np.array([10, 20, 30])\ncol_vec = np.array([[10], [100]])\nprint("mat + row_vec:")\nprint(mat + row_vec)\nprint("mat + col_vec:")\nprint(mat + col_vec)',
                  exampleOutput:
                        "mat + row_vec:\n[[11 22 33]\n [14 25 36]]\nmat + col_vec:\n[[ 11  12  13]\n [104 105 106]]",
                  beginnerGotcha:
                        "Bẫy ma trận vuông: chia `(3, 3) / (3,)` **không hề báo lỗi** — Bước 1 tự đệm `(3,)` thành `(1, 3)` rồi chia nhầm theo từng **cột** thay vì theo từng **hàng** (muốn chia theo hàng phải là `(3, 1)`)!",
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
                  term: "Quy tắc Boolean trên Mảng (Truthiness, &/|/~, .any(), .all(), Bẫy (1,) vs >=2)",
                  signature:
                        "(a > 2) & (a < 7) | ~mask | mask.any() | mask.all() | e.item() != 0",
                  meaning:
                        "**Truthiness** là cách Python đánh giá một giá trị là `True` hay `False` khi đưa vào `if`. Với NumPy, phép so sánh `a > 2` không ra một chữ `True/False` đơn lẻ mà tạo ra một **mảng các ô `bool`** (`[False, True, True]`).\n" +
                        "• **`&` (VÀ), `|` (HOẶC), `~` (PHỦ ĐỊNH)**: kết hợp hai mảng `bool` theo từng ô (phải bọc ngoặc từng điều kiện vì `&`/`|` ưu tiên cao hơn `>`).\n" +
                        "• **`.any()` / `.all()`**: rút cả mảng `bool` về **1 giá trị `True`/`False`** (có ít nhất 1 ô `True`, hoặc toàn bộ ô đều `True`).\n" +
                        "• **Bẫy `(1,)` vs `>=2`**: `if np.array([0]):` (đúng `1` phần tử) vẫn ép được thành `False`, nhưng mảng `>= 2` phần tử hoặc `0` phần tử sẽ văng `ValueError`!",
                  why: "Tránh lỗi kinh điển `ValueError: The truth value of an array with more than one element is ambiguous` khi viết điều kiện lọc dữ liệu.",
                  dataMechanism:
                        "`a = [1, 5, 8]`: `(a > 2)` là `[False, True, True]`, `(a < 7)` là `[True, True, False]`; ghép `&` từng ô thành `[False, True, False]`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 5, 8])\nmask = (a > 2) & (a < 7)\nprint("mask:", mask, "not:", ~mask)\nprint("any:", mask.any(), "all:", (a > 0).all(), "or:", ((a < 2) | (a > 7)).tolist())\ne = np.array([3])\nprint("item:", e.item() != 0)',
                  exampleOutput:
                        "mask: [False  True False] not: [ True False  True]\nany: True all: True or: [True, False, True]\nitem: True",
                  beginnerGotcha:
                        "Dùng `and`/`or`/`not` hoặc viết `if a > 0:` trên mảng có `>= 2` phần tử (hoặc mảng rỗng) lập tức văng `ValueError`. Kể cả mảng `(1,)`, hãy luôn viết rõ `e.item() != 0` hoặc `.any()`/`.all()` để code không gãy khi kích thước mảng thay đổi.",
                  realWorldLink:
                        "Mở khóa mặt nạ lọc boolean ở NumPy & Pandas (`income` C7, C9, C11, C26) và điều kiện dừng kiểm tra sai số.",
            },
            {
                  id: "u-2-3-4",
                  unitCode: "2.3.4",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Đại số Tuyến tính nâng cao (np.linalg: norm, solve, inv, det, eig)",
                  signature:
                        "np.linalg.norm(v) | solve(A, b) | inv(A) | det(A) | eig(A)",
                  meaning:
                        "Mô-đun `np.linalg` chứa các phép toán đại số tuyến tính cốt lõi:\n" +
                        "• **`norm(v)`**: tính độ dài hình học (chuẩn L2/Euclidean) của vector hoặc ma trận.\n" +
                        "• **`solve(A, b)`**: giải trực tiếp hệ phương trình tuyến tính $Ax = b$ tìm vector $x$.\n" +
                        "• **`inv(A)`**: tìm ma trận nghịch đảo $A^{-1}$ (sao cho $A \\cdot A^{-1} = I$).\n" +
                        "• **`det(A)`**: tính định thức của ma trận vuông (nếu `det == 0` thì ma trận suy biến, không thể nghịch đảo).\n" +
                        "• **`eig(A)`**: tìm trị riêng (`eigenvalues`) và vector riêng (`eigenvectors`) — các hướng giữ nguyên phương khi nhân qua `A`.",
                  why: "Là công cụ toán trực tiếp phía sau khoảng cách Euclidean, chuẩn hóa vector đơn vị (`L2`), giảm chiều `PCA` và ổn định đại số.",
                  dataMechanism:
                        "`v = [3.0, 4.0]` → `norm(v) = sqrt(3^2 + 4^2) = 5.0` → `v / 5.0 = [0.6, 0.8]` (độ dài bằng `1.0`).",
                  exampleFromNotebook:
                        'import numpy as np\nv = np.array([3.0, 4.0])\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([1.0, 2.0])\nprint("norm:", np.linalg.norm(v), "det:", np.round(np.linalg.det(A), 2))\nprint("solve:", np.round(np.linalg.solve(A, b), 2), "inv@b:", np.round(np.linalg.inv(A) @ b, 2))\nprint("eigvals:", np.round(np.linalg.eig(A).eigenvalues.real, 2))',
                  exampleOutput:
                        "norm: 5.0 det: 5.0\nsolve: [0.2 0.6] inv@b: [0.2 0.6]\neigvals: [1.38 3.62]",
                  beginnerGotcha:
                        "Khi giải hệ $Ax = b$, **luôn ưu tiên `np.linalg.solve(A, b)` thay cho `np.linalg.inv(A) @ b`** vì vừa nhanh hơn vừa ít sai số làm tròn dấu phẩy động hơn. Gọi `inv(A)` trên ma trận có `det == 0` sẽ báo `LinAlgError`. Lưu ý cú pháp `eig(A).eigenvalues` yêu cầu **NumPy >= 2.0** (NumPy 1.x trả về cặp `(vals, vecs)`).",
                  realWorldLink:
                        "Nền toán cho khoảng cách `KNN`, chuẩn hóa `L2`, thuật toán giảm chiều `PCA` (`GĐ 6`) và `clip_grad_norm_` (`GĐ 8`).",
            },
            {
                  id: "u-2-3-5",
                  unitCode: "2.3.5",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  term: "Tổng kết Chỉ số Tổng quát (np.einsum)",
                  signature:
                        'np.einsum("ij,jk->ik", A, B) | np.einsum("bij,bjk->bik", X, W)',
                  meaning:
                        '`np.einsum("trục_vào -> trục_ra", mảng...)` cho phép bạn đặt tên mỗi trục bằng 1 chữ cái và mô tả phép toán theo 3 quy tắc:\n' +
                        '1. **Chữ cái trùng nhau giữa các mảng vào** (vd `j` trong `"ij,jk->ik"`): nhân các phần tử tương ứng dọc theo trục đó.\n' +
                        "2. **Chữ cái có ở vế trái nhưng vắng mặt ở vế phải** (vd `j` mất đi ở `->ik`): tự động cộng tổng qua trục đó.\n" +
                        '3. **Thứ tự chữ cái ở vế phải**: quyết định hình dạng và thứ tự trục đầu ra (vd `"ij->ji"` là chuyển vị).',
                  why: "Viết gọn các phép nhân/cộng gộp tensor 3D–4D phức tạp (như nhân từng ma trận trong một batch `bij,bjk->bik`) thành 1 dòng rõ nghĩa.",
                  dataMechanism:
                        '`"ij->ji"` đổi hàng `i` thành cột; `"ij,jk->ik"` nhân từng phần tử cùng `j` rồi cộng tổng theo `j` (chính là `A @ B`); `"ii->"` cộng các phần tử đường chéo chính (trace).',
                  exampleFromNotebook:
                        'import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint("T:")\nprint(np.einsum("ij->ji", A))\nprint("matmul:")\nprint(np.einsum("ij,jk->ik", A, B))\nprint("trace:", np.einsum("ii->", A))',
                  exampleOutput:
                        "T:\n[[1 3]\n [2 4]]\nmatmul:\n[[19 22]\n [43 50]]\ntrace: 5",
                  beginnerGotcha:
                        "Hai trục mang cùng một chữ cái bắt buộc phải có **độ dài bằng nhau**, nếu lệch sẽ báo `ValueError`. Luôn viết rõ dấu `->` vì nếu bỏ quên `->`, NumPy tự sắp chữ cái đầu ra theo bảng chữ cái rất khó kiểm soát.",
                  realWorldLink:
                        "Đọc hiểu các phép biến đổi đa chiều hiện đại trong NumPy và PyTorch (`torch.einsum`).",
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
                  term: "Chọn & Tìm vị trí theo điều kiện (np.where, np.nonzero & np.argwhere)",
                  signature:
                        "np.where(cond, x, y) | np.where(cond)[0] | np.nonzero(cond) | np.argwhere(cond)",
                  meaning:
                        "Ba cách lọc giá trị hoặc tìm tọa độ các ô thỏa điều kiện `True`:\n" +
                        "• **`np.where(cond, x, y)` (3 đối số)**: `if-else` cho cả mảng — ô nào `cond` là `True` thì lấy từ `x`, `False` lấy từ `y`.\n" +
                        "• **`np.where(cond)` (1 đối số) & `np.nonzero(cond)`**: trả về một **`tuple`** chứa các mảng chỉ số (1 mảng cho mỗi trục). Với mảng 1D, phải lấy `[0]` để rút mảng chỉ số ra khỏi tuple.\n" +
                        "• **`np.argwhere(cond)`**: trả về một **mảng 2D** liệt kê từng cặp tọa độ `[hàng, cột]` của mỗi ô `True` (tiện để duyệt từng tọa độ).",
                  why: "Tìm chỉ số mọi mẫu dự đoán sai trên tập kiểm thử hoặc gán nhãn nhị phân hàng loạt không cần vòng `for`.",
                  dataMechanism:
                        "`trues != preds` cho `[False, True, False, True]` → `np.where(...)[0]` rút mảng 1D `[1, 3]`, còn `np.argwhere(...)` cho mảng 2D `[[1], [3]]`.",
                  exampleFromNotebook:
                        'import numpy as np\ntrues = np.array([1, 0, 2, 1])\npreds = np.array([1, 2, 2, 0])\nstatus = np.where(trues == preds, "OK", "ERR")\nmis_idx = np.where(trues != preds)[0]\nnz = np.nonzero(trues != preds)[0]\naw = np.argwhere(trues != preds)\nprint(status, mis_idx, nz)\nprint("argwhere shape:", aw.shape)',
                  exampleOutput:
                        "['OK' 'ERR' 'OK' 'ERR'] [1 3] [1 3]\nargwhere shape: (2, 1)",
                  beginnerGotcha:
                        "Quên `[0]` sau `np.where(cond)` hoặc `np.nonzero(cond)` trên mảng 1D khiến bạn cầm nhầm một **`tuple`** `(array([1, 3]),)` chứ không phải `ndarray` chỉ số.",
                  realWorldLink:
                        "Mở khóa `mis_indices = np.where(all_trues != all_preds)[0]` tìm các mẫu đoán sai (`us` C46).",
            },
            {
                  id: "u-2-4-2b",
                  unitCode: "2.4.2b",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Giới hạn biên & Đếm giá trị duy nhất (np.clip & np.unique)",
                  signature:
                        "np.clip(a, a_min, a_max) | np.unique(y, return_counts=True)",
                  meaning:
                        "Hai hàm tiền xử lý và thống kê phân bố cực kỳ phổ biến:\n" +
                        "• **`np.clip(a, a_min, a_max)`**: ép mọi số nhỏ hơn `a_min` thành `a_min` và mọi số lớn hơn `a_max` thành `a_max` (kẹp toàn bộ mảng nằm gọn trong đoạn `[a_min, a_max]`).\n" +
                        "• **`np.unique(a, return_counts=True)`**: lọc ra các giá trị khác nhau (đã sắp xếp tăng dần); nếu bật `return_counts=True`, hàm trả về cặp `(mảng_giá_trị, mảng_số_lần_xuất_hiện)`.",
                  why: "Chặn giá trị xác suất không bị tràn ra ngoài `[0, 1]` (tránh lỗi `log(0)`) và kiểm tra xem tập dữ liệu có bị mất cân bằng nhãn lớp hay không.",
                  dataMechanism:
                        "`[-2, 5, 12]` qua `np.clip(..., 0, 10)` → `-2` kẹp lên `0`, `12` kẹp xuống `10`, `5` giữ nguyên. `np.unique([1, 0, 2, 1], return_counts=True)` trả `([0, 1, 2], [1, 2, 1])`.",
                  exampleFromNotebook:
                        'import numpy as np\ny = np.array([1, 0, 2, 1])\nclipped = np.clip(np.array([-2, 5, 12]), 0, 10)\nvals, cnts = np.unique(y, return_counts=True)\nprint("clipped:", clipped)\nprint("vals:", vals, "cnts:", cnts)',
                  exampleOutput:
                        "clipped: [ 0  5 10]\nvals: [0 1 2] cnts: [1 2 1]",
                  beginnerGotcha:
                        "Nếu viết `vals, cnts = np.unique(y)` mà **quên `return_counts=True`**, `np.unique` chỉ trả về 1 mảng duy nhất nên lệnh unpack 2 biến sẽ báo `ValueError`!",
                  realWorldLink:
                        "Kiểm đếm phân bố nhãn lớp (`income` & `us`) và kẹp biên an toàn trước khi tính hàm mất mát.",
            },
            {
                  id: "u-2-4-3",
                  unitCode: "2.4.3",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "argmax/argmin, np.sort vs np.argsort & Lấy Top-K ([::-1][:k])",
                  signature:
                        "probs.argmax() | probs.argmin() | np.sort(probs) | np.argsort(probs)[::-1][:3]",
                  meaning:
                        "Phân biệt cặp lấy **giá trị** và cặp lấy **chỉ số vị trí**:\n" +
                        "• **`.argmax()` / `.argmin()`**: không trả về số lớn nhất/nhỏ nhất mà trả về **chỉ số vị trí** của phần tử lớn nhất/nhỏ nhất.\n" +
                        "• **`np.sort(a)`**: trả về mảng các **giá trị** đã sắp xếp tăng dần.\n" +
                        "• **`np.argsort(a)`**: không đổi chỗ giá trị mà trả về **danh sách chỉ số vị trí** theo thứ tự tăng dần của giá trị.\n" +
                        "• **Lấy Top-K cao nhất**: kết hợp `np.argsort(probs)[::-1][:k]` để đảo giảm dần rồi cắt `k` vị trí đầu.",
                  why: "Từ mảng xác suất dự đoán của mô hình (vd `[0.05, 0.70, 0.15, 0.10]`), tìm ra ngay nhãn lớp cao nhất (`argmax`) hoặc Top-3 nhãn lớp có xác suất cao nhất (`argsort`).",
                  dataMechanism:
                        "`probs = [0.05, 0.70, 0.15, 0.10]` (chỉ số `0, 1, 2, 3`): `np.argsort(probs)` xếp theo giá trị tăng dần `[0.05, 0.10, 0.15, 0.70]` → ra chỉ số `[0, 3, 2, 1]`; đảo `[::-1]` thành `[1, 2, 3, 0]`; cắt `[:3]` được `[1, 2, 3]`.",
                  exampleFromNotebook:
                        'import numpy as np\nprobs = np.array([0.05, 0.70, 0.15, 0.10])\nprint("argmax:", probs.argmax(), "argmin:", probs.argmin())\nprint("sort:", np.sort(probs))\nprint("argsort:", np.argsort(probs), "top3:", np.argsort(probs)[::-1][:3])',
                  exampleOutput:
                        "argmax: 1 argmin: 0\nsort: [0.05 0.1  0.15 0.7 ]\nargsort: [0 3 2 1] top3: [1 2 3]",
                  beginnerGotcha:
                        "`np.argsort` mặc định luôn sắp **tăng dần** từ bé đến lớn! Nếu quên đảo ngược `[::-1]` trước khi cắt `[:3]`, bạn sẽ lấy nhầm Top-3 lớp có xác suất **thấp nhất**.",
                  realWorldLink:
                        "Mở khóa `top3_indices = np.argsort(probs)[::-1][:3]` (`us` C48).",
            },
            {
                  id: "u-2-4-4",
                  unitCode: "2.4.4",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Giá trị đặc biệt nan / inf (isnan, isinf, nanmean, nan_to_num)",
                  signature:
                        "np.isnan(x) | np.isinf(x) | np.nanmean(x) | np.nan_to_num(x)",
                  meaning:
                        "Trong tính toán số thực (chuẩn IEEE 754), có hai giá trị đặc biệt thay cho việc làm sập chương trình:\n" +
                        "• **`np.nan` (Not a Number)**: biểu thị giá trị thiếu hoặc phép tính bất định. Với số thực Python thuần, `0.0 / 0.0` ném `ZeroDivisionError`; trong phép chia mảng số thực NumPy, kết quả tương ứng là `np.nan` (thường kèm `RuntimeWarning`). Mọi phép `mean()`, `sum()` chạm `nan` đều lây lan thành `nan`.\n" +
                        "• **`np.inf` (Infinity)**: biểu thị vô cực. Số thực Python thuần `1.0 / 0.0` cũng ném `ZeroDivisionError`, còn phép chia mảng số thực NumPy cho kết quả `np.inf` (thường kèm `RuntimeWarning`); tràn số thực cũng có thể tạo `inf`.\n" +
                        "• **Công cụ xử lý**: `np.isnan(x)` / `np.isinf(x)` kiểm tra vị trí lỗi; `np.nanmean(x)` tính trung bình mà **bỏ qua `nan`**; `np.nan_to_num(x, nan=0.0, posinf=...)` thay thế `nan`/`inf` bằng số hợp lệ.",
                  why: "Một ô `NaN` duy nhất bị lọt vào dữ liệu sẽ làm toàn bộ hàm mất mát (loss) và trọng số mô hình biến thành `NaN`.",
                  dataMechanism:
                        "Theo quy ước IEEE 754, giá trị bất định không bằng bất kỳ thứ gì — kể cả chính nó (`np.nan == np.nan` là `False`) — nên bắt buộc phải kiểm tra bằng `np.isnan(x)`.",
                  exampleFromNotebook:
                        'import numpy as np\ntry:\n    1.0 / 0.0\nexcept ZeroDivisionError:\n    print("Python float division: ZeroDivisionError")\nnp_division = np.array([0.0, 1.0]) / 0.0\nprint("NumPy array division:", np_division)\narr = np.array([2.0, np.nan, np.inf, 4.0])\nprint("isnan:", np.isnan(arr), "isinf:", np.isinf(arr))\nprint("nanmean:", np.nanmean(np.array([2.0, np.nan, 4.0])))\nprint("clean:", np.nan_to_num(arr, nan=0.0, posinf=99.0))',
                  exampleOutput:
                        "Python float division: ZeroDivisionError\nNumPy array division: [nan inf]\nisnan: [False  True False False] isinf: [False False  True False]\nnanmean: 3.0\nclean: [ 2.  0. 99.  4.]",
                  beginnerGotcha:
                        "Viết `x == np.nan` luôn trả về `False` kể cả khi `x` thực sự là `np.nan`; bắt buộc phải kiểm tra bằng `np.isnan(x)`.",
                  realWorldLink:
                        "Phát hiện và lọc giá trị thiếu/bất định trong dữ liệu số trước khi đưa vào mô hình ML/DL.",
            },
            {
                  id: "u-2-4-4b",
                  unitCode: "2.4.4b",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Thống kê ML, Chuẩn hóa Z-score (+ 1e-6) & Nén dải bằng log1p",
                  signature:
                        "np.median / np.quantile | (x - x.mean()) / (x.std() + 1e-6) | np.log1p(x)",
                  meaning:
                        "• **`np.median` / `np.quantile`**: lấy trung vị (50%) hoặc phân vị tùy chọn — đo tâm dữ liệu ổn định hơn `mean` vì không bị kéo lệch bởi vài giá trị ngoại lai quá lớn.\n" +
                        "• **Chuẩn hóa Z-score**: `(x - x.mean()) / (x.std() + 1e-6)` đưa dữ liệu về trung bình `0` và độ lệch chuẩn `1`; hằng số rất nhỏ `1e-6` (epsilon) ngăn phép chia cho `0`.\n" +
                        "• **Nén dải bằng log tự nhiên (`np.log1p(x)` = $\\ln(1 + x)$)**: thu gọn các giá trị không âm chênh lệch lớn (như thu nhập) về thang nhỏ hơn; `log1p(0) == 0` tránh lỗi `log(0) = -inf`. Đây là phép biến đổi log tự nhiên, **không phải** công thức đổi sang decibel (dB).",
                  why: "Nếu một đoạn âm thanh toàn số `0` (im lặng), `std == 0`; thiếu `+ 1e-6` sẽ tạo `0 / 0 = NaN` làm hỏng cả quá trình huấn luyện.",
                  dataMechanism:
                        "Mảng `zeros((2, 2))` có `mean=0, std=0` → chia cho `(0 + 1e-6)` ra `0.0` an toàn; `np.log1p([0, 99])` chuyển `0 → 0.0` và nén `99 → 4.61`.",
                  exampleFromNotebook:
                        'import numpy as np\nsilent = np.zeros((2, 2))\nnorm = (silent - silent.mean()) / (silent.std() + 1e-6)\nvals = np.array([10, 12, 11, 1000])\nprint("norm:")\nprint(norm)\nprint("median:", np.median(vals), "q50:", np.quantile(vals, 0.5), "log1p:", np.round(np.log1p([0, 99]), 2))',
                  exampleOutput:
                        "norm:\n[[0. 0.]\n [0. 0.]]\nmedian: 11.5 q50: 11.5 log1p: [0.   4.61]",
                  beginnerGotcha:
                        "Quên `+ 1e-6` dưới mẫu số khi chuẩn hóa trên dữ liệu phẳng (`std == 0`) sẽ tạo `NaN` lan truyền hỏng toàn bộ batch. Tương tự, gọi `np.log(0)` sinh `-inf`, hãy dùng `np.log1p(x)` khi dữ liệu có thể chứa số `0`.",
                  realWorldLink:
                        "Mở khóa `(log_mels - log_mels.mean()) / (log_mels.std() + 1e-6)` (`us` C9) và chia ngưỡng thu nhập `quantile` (`income` C26).",
            },
            {
                  id: "u-2-4-5",
                  unitCode: "2.4.5",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "numpy_math",
                  term: "Truy cập Mảng Lớn Ngoài RAM (np.memmap)",
                  signature:
                        'mm = np.memmap("data.dat", dtype="float32", mode="r", shape=(50000, 128, 173))',
                  meaning:
                        "Khi tệp dữ liệu nặng hàng chục GB lớn hơn dung lượng RAM, `np.load` sẽ làm tràn bộ nhớ. **`np.memmap`** (memory-mapped file) nối trực tiếp tệp nhị phân trên ổ đĩa với một giao diện giống `ndarray`:\n" +
                        "• Hệ điều hành **chỉ đọc từ đĩa vào RAM đúng phần lát cắt** bạn truy xuất (vd `mm[0:32]`), không tải toàn bộ tệp.\n" +
                        '• Các chế độ `mode`: `"w+"` tạo mới/ghi đè từ đầu; `"r+"` mở sửa tệp đã có; `"r"` chỉ đọc an toàn.',
                  why: "Đọc và trích từng batch nhỏ từ bộ dữ liệu âm thanh hoặc ảnh tensor nặng hàng chục GB trên máy có RAM hạn chế.",
                  dataMechanism:
                        "Tạo đối tượng `memmap` `50000 × 128 × 173` (~4.4 GB) chỉ tốn vài KB địa chỉ ảo; khi cắt `mm[0:32]`, hệ điều hành nạp đúng vài MB của 32 mẫu đó. Trong ví dụ, `tempfile.gettempdir()` (module chuẩn `tempfile`) lấy đường dẫn thư mục tạm của hệ điều hành.",
                  exampleFromNotebook:
                        'import numpy as np, tempfile, os\npath = os.path.join(tempfile.gettempdir(), "demo_mm.dat")\nw = np.memmap(path, dtype="float32", mode="w+", shape=(4, 3))\nw[:] = np.arange(12, dtype="float32").reshape(4, 3)\nw.flush()\nr = np.memmap(path, dtype="float32", mode="r", shape=(4, 3))\nprint(r[1:3].shape, r[1, 2])',
                  exampleOutput: "(2, 3) 5.0",
                  beginnerGotcha:
                        'Tệp nhị phân thô của `memmap` **không tự lưu thông tin `dtype` và `shape`**, nên lúc mở lại nếu truyền sai `dtype` hoặc `shape` sẽ đọc ra toàn số rác. Mở bằng `mode="w+"` sẽ **xóa trắng dữ liệu cũ** — muốn sửa giữ dữ liệu cũ phải dùng `mode="r+"`.',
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
                  prompt: "Chuyện gì xảy ra khi chạy đoạn code kiểm tra số phần tử của mảng NumPy sau?",
                  codeSnippet:
                        "import numpy as np\narr = np.array([[1, 2], [3, 4]])\nprint(arr.size())",
                  options: ["(2, 2)", "2", "TypeError", "4"],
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
                  prompt: "Với `x = np.arange(5)` và `y = np.arange(2)`, cần truyền tham số nào vào `np.meshgrid(x, y, ...)` để `XX.shape` bằng đúng `(5, 2)`?",
                  options: [
                        "Không cần truyền thêm vì mặc định đã là `(5, 2)`",
                        '`indexing="xy"`',
                        '`indexing="ij"`',
                        "`sparse=False`",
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
                  prerequisites: ["u-2-2-1b"],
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
                  prerequisites: ["u-2-2-1"],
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
                  prerequisites: ["u-2-2-3"],
                  prompt: "Mảng `a` sau khi chạy đoạn code slicing và fancy indexing dưới đây có các phần tử nào?",
                  codeSnippet:
                        "import numpy as np\na = np.array([10, 20, 30, 40])\nv = a[1:3]\nv[0] = 99\nc = a[[0, 3]]\nc[0] = 88\nprint(a)",
                  options: [
                        "[10, 20, 30, 40]",
                        "[10, 99, 30, 40]",
                        "[88, 20, 30, 40]",
                        "[88, 99, 30, 40]",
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
                  prerequisites: ["u-2-3-1"],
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
                  prerequisites: ["u-2-3-3"],
                  prompt: "Đoạn code kiểm tra mảng `e` bên dưới cho hành vi khác nhau thế nào giữa shape `(1,)` và `(2,)`?",
                  codeSnippet:
                        'e1 = np.array([0])\ne2 = np.array([0, 0])\nif e1: print("run1")\nif e2: print("run2")',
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
                  prerequisites: ["u-2-3-4"],
                  prompt: "Để giải hệ phương trình tuyến tính $Ax = b$ trong NumPy vừa chính xác số học vừa nhanh hơn, nên dùng hàm nào?",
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
                  prompt: "Vì sao viết `cm / cm.sum(axis=1)` lại chuẩn hóa sai ma trận nhầm lẫn vuông `cm` shape `(10, 10)`?",
                  options: [
                        "`cm.sum(axis=1)` ra shape `(10,)` nên Broadcasting đệm thành `(1, 10)` và chia nhầm theo cột",
                        "`axis=1` cộng tổng toàn bộ 100 ô trong ma trận thành một số",
                        "Phép chia `/` không hỗ trợ giữa hai mảng cùng kiểu số nguyên",
                        "Bắt buộc phải dùng `@` thay cho `/` khi chia hai ma trận NumPy",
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
                  prerequisites: ["u-2-4-2b"],
                  prompt: "Chuyện gì xảy ra khi chạy `vals, cnts = np.unique(np.array([1, 0, 1, 2]))`?",
                  options: [
                        "`vals` là `[0, 1, 2]` và `cnts` là `[1, 2, 1]`",
                        "`ValueError` vì quên truyền `return_counts=True` nên hàm chỉ trả về 1 mảng",
                        "`vals` là `[1, 0, 2]` chưa sắp xếp",
                        "Trả về một dictionary `{0: 1, 1: 2, 2: 1}`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Mặc định `np.unique(arr)` chỉ trả về 1 mảng duy nhất chứa các giá trị đã sắp xếp (`array([0, 1, 2])`). Muốn unpack 2 biến `(vals, cnts)` bắt buộc phải bật `return_counts=True`.",
            },
            {
                  id: "q-2-4-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-3"],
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
                  prerequisites: ["u-2-2-1b"],
                  prompt: "Chuyện gì xảy ra khi gọi `np.array([1.2, 3.4]).item()`?",
                  options: [
                        "Trả về phần tử đầu tiên `1.2` kiểu `float`",
                        "Báo `ValueError` vì mảng có `2` phần tử chứ không phải `1`",
                        "Trả về danh sách `[1.2, 3.4]` của Python",
                        "Trả về tổng hai phần tử là `4.6`",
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
                  prerequisites: ["u-2-1-2"],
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
                  prerequisites: ["u-2-1-4"],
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
                  prerequisites: ["u-2-4-4b"],
                  prompt: "Với dữ liệu `[10, 12, 11, 1000]` có 1 giá trị ngoại lai cực lớn, thước đo tâm nào ít bị kéo lệch nhất?",
                  options: [
                        "`np.mean(x)`",
                        "`np.std(x)`",
                        "`np.median(x)`",
                        "`np.var(x)`",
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
                  prompt: "Khi cần mở tệp mảng nhị phân lớn hơn dung lượng RAM bằng `np.memmap(...)`, lưu ý bắt buộc nào sau đây là đúng?",
                  options: [
                        "Phải truyền đúng `dtype` và `shape` vì tệp nhị phân thô không tự lưu header kích thước",
                        "Không cần truyền `shape` vì `memmap` tự đọc kích thước từ tên tệp",
                        'Luôn dùng `mode="w+"` khi đọc để giữ nguyên dữ liệu cũ',
                        "`np.memmap` tự nén dữ liệu 40 GB xuống còn 1 GB trong RAM",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Tệp thô của `np.memmap` không chứa metadata về `dtype` hay `shape` như file `.npy`, nên nếu truyền sai `dtype`/`shape` khi mở lại sẽ giải mã thành rác. Ngoài ra `mode="w+"` sẽ ghi đè trắng dữ liệu cũ.',
            },
            {
                  id: "q-2-3-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-3-4"],
                  prompt: "Để giải hệ phương trình tuyến tính `A @ x = b` chính xác và ổn định số học hơn so với tính nghịch đảo `np.linalg.inv(A) @ b`, nên dùng hàm nào?",
                  options: [
                        "`np.linalg.det(A)`",
                        "`np.linalg.norm(A)`",
                        "`np.linalg.eig(A)`",
                        "`np.linalg.solve(A, b)`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`np.linalg.solve(A, b)` giải trực tiếp bằng phân rã LU, nhanh hơn và ít sai số làm tròn hơn việc tính `inv(A)` rồi nhân.",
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
                  prompt: "Khởi tạo bộ sinh số ngẫu nhiên hiện đại của NumPy với seed `42`:",
                  codeTemplate: "rng = np.random.___BLANK___(42)",
                  answer: "default_rng",
                  choices: ["default_rng", "seed", "randint", "uniform"],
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
                  prerequisites: ["u-2-1-4"],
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
                  prerequisites: ["u-2-3-1"],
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
                  choices: ["@", "dot", "*", "matmul", "cross"],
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
                  prompt: "Lọc các phần tử vừa lớn hơn hoặc bằng `18` vừa nhỏ hơn `65` trong mảng NumPy `ages`:",
                  codeTemplate:
                        "mask = (ages >= 18) ___BLANK___ (ages < 65)\nany_senior = (ages >= 65).___BLANK___()",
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
                  prompt: "Kiểm tra xem có **ít nhất một** phần tử âm trong mảng `arr` hay không:",
                  codeTemplate: "has_negative = (arr < 0).___BLANK___()",
                  answer: "any",
                  choices: ["any", "all", "sum", "item"],
                  hint: "Phương thức trả về `True` ngay khi có tối thiểu 1 phần tử `True`.",
                  explanation:
                        "`.any()` trả về `True` nếu có ít nhất một phần tử `True`, còn `.all()` đòi hỏi toàn bộ phần tử đều `True`.",
            },
            {
                  id: "fb-2-3-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-3-4"],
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
                  prompt: "Mở đọc mảng nhị phân cực lớn trên đĩa mà không nạp hết tệp vào RAM:",
                  codeTemplate:
                        'arr_disk = np.___BLANK___("huge.bin", dtype="float32", mode="r", shape=(10000, 128))',
                  answer: "memmap",
                  choices: ["memmap", "load", "fromfile", "array"],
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
                  choices: ["std", "1e-6", "mean", "var", "0"],
                  hint: "Độ lệch chuẩn của mảng và hằng số rất nhỏ epsilon.",
                  explanation:
                        "Công thức Z-score an toàn là `(x - x.mean()) / (x.std() + 1e-6)`.",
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
                  prompt: "Sắp xếp đúng thứ tự các bước chuẩn hóa Z-score an toàn cho mảng `log_mels`:",
                  correctLines: [
                        "mean = log_mels.mean()",
                        "std = log_mels.std()",
                        "norm = (log_mels - mean) / (std + 1e-6)",
                  ],
                  hint: "Tính trung bình và độ lệch chuẩn trước, sau đó trừ `mean` và chia cho `std + 1e-6`.",
                  explanation:
                        "Tính `mean` và `std` rồi chuẩn hóa bằng `(log_mels - mean) / (std + 1e-6)` giúp tránh lỗi `0 / 0 = NaN` khi đoạn âm thanh im lặng (`std == 0`).",
            },
      ],
};
