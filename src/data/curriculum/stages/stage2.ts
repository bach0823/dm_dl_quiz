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
                  subtitle: "ndarray vs list, thuộc tính ndim/shape/size/dtype, mảng 3D–4D, zeros/ones/full, eye/empty và arange/linspace.",
                  difficulty: "basic",
            },
            {
                  groupCode: "2.1b",
                  title: "Số ngẫu nhiên & Quy tắc dtype",
                  subtitle: "default_rng và API seed cũ, dtype/overflow, astype, float16/nbytes, làm tròn và so sánh gần đúng.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.2",
                  title: "Đổi Shape, Thêm/Bớt trục & Ghép/Tách mảng",
                  subtitle: "Cắt lát 2D, View/copy, reshape, chuyển vị, flatten/ravel, thêm/gỡ trục, item và ghép/tách/stack.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.2b",
                  title: "Cắt lát Đa chiều, View vs Copy & Lặp 2D",
                  subtitle: "Lặp qua hàng và Fancy Indexing để chọn các vị trí rời rạc.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.3",
                  title: "Ufuncs, Nhân ma trận, Broadcasting & Mặt nạ Boolean",
                  subtitle: "Phép toán mảng, ufunc, Broadcasting, tổng hợp trục, mặt nạ Boolean và lọc bằng mask.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.3b",
                  title: "Đại số Tuyến tính (np.linalg) & Chỉ số Tổng quát (np.einsum)",
                  subtitle: "Nhân ma trận; phần mở rộng về norm, giải hệ, trị riêng và einsum.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.4",
                  title: "Trục axis, Lọc vị trí, Giới hạn biên & Sắp xếp chỉ mục",
                  subtitle: "Chọn giá trị/chỉ số, tìm tọa độ, clip, unique, argmax/argmin và argsort.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "2.4b",
                  title: "Giá trị nan/inf, Chuẩn hóa dữ liệu & Đọc mảng ngoài RAM",
                  subtitle: "nan/inf, xử lý giá trị đặc biệt, Z-score, median/quantile, log1p và phần mở rộng meshgrid/memmap.",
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
                  term: "np.array vs list: cùng phép toán, khác ý nghĩa",
                  signature: "np.array([...]) | list * 2 vs ndarray * 2",
                  meaning: "• Python `list` giữ các phần tử theo thứ tự; `list * 2` lặp lại danh sách.\n• `np.array(...)` tạo `ndarray`, nơi phép nhân với `2` nhân từng giá trị.\n• NumPy cần một kiểu dữ liệu chung cho mảng và tự chuyển kiểu khi cần, chẳng hạn `1` cùng `2.5` thành số thực.",
                  why: "Chọn `ndarray` khi cần tính toán số học trên nhiều giá trị thay vì lặp danh sách.",
                  dataMechanism:
                        "`[1, 2] * 2` ghép danh sách với chính nó thành `[1, 2, 1, 2]`; `np.array([1, 2]) * 2` nhân từng phần tử thành `[2, 4]`.",
                  exampleFromNotebook:
                        'import numpy as np\nvalues = [1, 2]\narr = np.array(values)\nprint("list * 2:", values * 2)\nprint("array * 2:", arr * 2)',
                  exampleOutput: "list * 2: [1, 2, 1, 2]\narray * 2: [2 4]",
                  beginnerGotcha:
                        "Đừng suy ra ý nghĩa phép toán từ cú pháp giống nhau: `list * 2` lặp phần tử, còn `ndarray * 2` nhân từng giá trị.",
                  realWorldLink:
                        "NumPy arrays là định dạng nền để xử lý đặc trưng dạng số trước khi đưa vào mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
                  tier: "core",
            },
            {
                  id: "u-2-1-1a",
                  unitCode: "2.1.2",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Đọc cấu trúc ndarray 1D–2D (.ndim, .shape, .size, .dtype)",
                  signature: "arr.ndim | arr.shape | arr.size | arr.dtype",
                  meaning: "• `.ndim` đếm số chiều; `.shape` cho biết độ dài từng chiều.\n• `.size` đếm tổng phần tử; `.dtype` cho biết kiểu dữ liệu chung của chúng.\n• Các thuộc tính này mô tả cấu trúc, không thay đổi mảng.",
                  why: "Đọc shape và kiểu dữ liệu giúp phát hiện đầu vào sai kích thước trước khi tính toán.",
                  dataMechanism:
                        "Một dãy 3 số có `shape=(3,)`; bảng 2 hàng × 3 cột có `shape=(2, 3)` và `size=6`.",
                  exampleFromNotebook:
                        "import numpy as np\nrow = np.array([10, 20, 30])\ntable = np.array([[1, 2, 3], [4, 5, 6]])\nprint(row.ndim, row.shape, row.size, row.dtype)\nprint(table.ndim, table.shape, table.size)",
                  exampleOutput: "1 (3,) 3 int64\n2 (2, 3) 6",
                  beginnerGotcha:
                        "`.shape` và `.size` là thuộc tính, nên đọc bằng `arr.shape`, không gọi `arr.shape()`.",
                  realWorldLink:
                        "Đọc cấu trúc và kiểu dữ liệu trước khi đưa mảng vào bước xử lý tiếp theo.",
                  tier: "core",
            },
            {
                  id: "u-2-1-1b",
                  unitCode: "2.1.3",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Đọc hiểu mảng 3D & 4D (Ảnh, Phổ âm thanh & Batch)",
                  signature: "(C, H, W) | (B, C, H, W)",
                  meaning: "• Mảng 3D xếp nhiều bảng 2D có cùng kích thước; ví dụ `(C, H, W)` lần lượt là kênh, chiều cao và chiều rộng.\n• Mảng 4D thường thêm trục đầu `B` để gom nhiều mẫu thành một batch: `(B, C, H, W)`.\n• Đọc từng con số trong `shape` từ ngoài vào trong để biết mỗi trục biểu diễn gì.",
                  why: "Đọc hiểu đúng ý nghĩa từng trục của `(C, H, W)` và `(B, C, H, W)` giúp bạn không lúng túng khi nạp ảnh hay phổ âm thanh vào PyTorch CNN.",
                  dataMechanism:
                        "`(2, 3, 4)` biểu diễn 2 lớp, mỗi lớp 3 hàng × 4 cột; thêm một batch gồm 5 mẫu như vậy tạo shape `(5, 2, 3, 4)`.",
                  exampleFromNotebook:
                        'import numpy as np\na3 = np.zeros((2, 3, 4))\na4 = np.zeros((5, 2, 3, 4))\nprint("3D:", a3.ndim, a3.shape)\nprint("4D:", a4.ndim, a4.shape)',
                  exampleOutput: "3D: 3 (2, 3, 4)\n4D: 4 (5, 2, 3, 4)",
                  beginnerGotcha:
                        "Số đầu tiên trong `(B, C, H, W)` là số mẫu trong batch, không phải số kênh của một mẫu.",
                  realWorldLink:
                        "Cách đọc shape này hữu ích khi gom ảnh hoặc phổ âm thanh thành batch cho mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9, 25] }],
                  tier: "core",
            },
            {
                  id: "u-2-1-2",
                  unitCode: "2.1.4",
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
                  tier: "core",
            },
            {
                  id: "u-2-1-2b",
                  unitCode: "2.1.5",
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
                        "Trong dự báo thu nhập, một dãy số có thể đánh chỉ mục các mẫu; với âm thanh, dãy lấy mẫu có thể tạo trục thời gian.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [12] },
                        { nbId: "income_prediction", cells: [26] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-2-1-2c",
                  unitCode: "2.1.6",
                  stageOrder: 2,
                  lessonGroup: "2.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Ma trận đơn vị (np.eye) & Cấp phát chưa khởi tạo (np.empty)",
                  signature: "np.eye(n) | np.empty((2, 2))",
                  meaning: "• `np.eye(n)` tạo ma trận vuông có `1` trên đường chéo chính và `0` ở các ô khác.\n• `np.empty(shape)` xin vùng nhớ nhưng không điền giá trị ban đầu.\n• Chỉ đọc mảng `empty` sau khi đã tự gán giá trị cho toàn bộ phần tử.",
                  why: "Dùng `np.eye(n)` trong đại số tuyến tính hoặc tạo vector one-hot, và dùng `np.empty` khi chuẩn bị ghi đè toàn bộ mảng ngay sau đó.",
                  dataMechanism:
                        "`np.eye(3)` có shape `(3, 3)` và tổng các phần tử là `3`; `np.empty((2, 2))` chỉ bảo đảm shape, không bảo đảm giá trị trong đó.",
                  exampleFromNotebook:
                        'import numpy as np\nidentity = np.eye(3)\nempty = np.empty((2, 2))\nprint("eye shape and sum:", identity.shape, identity.sum())\nprint("empty shape:", empty.shape)',
                  exampleOutput:
                        "eye shape and sum: (3, 3) 3.0\nempty shape: (2, 2)",
                  beginnerGotcha:
                        "`np.empty` không có nghĩa là mảng toàn số `0`; giá trị chưa gán là không xác định.",
                  realWorldLink:
                        "Ma trận đơn vị trong ổn định nghiệm đại số và cấp phát bộ đệm tốc độ cao.",
                  tier: "later",
            },
            {
                  id: "u-2-1-3",
                  unitCode: "2.1b.1",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Bộ sinh số ngẫu nhiên tái lập (np.random.default_rng)",
                  signature:
                        "rng = np.random.default_rng(seed) | rng.integers(low, high, size=...)",
                  meaning: "• Máy tính tạo dãy giả ngẫu nhiên từ một trạng thái ban đầu; `seed` cố định trạng thái đó để lần chạy lặp lại cùng dãy.\n• `np.random.default_rng(seed)` tạo bộ sinh độc lập `rng`; gọi `rng.integers` lấy số nguyên trong `[low, high)`.\n• Mỗi lần dùng `rng`, trạng thái của riêng bộ sinh đó tiến lên.",
                  why: "Tạo dữ liệu giả lập để kiểm thử công thức và cố định `seed` giúp kết quả huấn luyện hoặc chia tập dữ liệu lặp lại y hệt nhau.",
                  dataMechanism:
                        "Hai bộ sinh mới cùng khởi tạo với seed `42` bắt đầu ở cùng trạng thái, nên cùng lần gọi `integers` trả về cùng dãy số.",
                  exampleFromNotebook:
                        "import numpy as np\nrng1 = np.random.default_rng(42)\nrng2 = np.random.default_rng(42)\nprint(rng1.integers(0, 10, size=4))\nprint(rng2.integers(0, 10, size=4))",
                  exampleOutput: "[0 7 6 4]\n[0 7 6 4]",
                  beginnerGotcha:
                        "Tái lập được một dãy cần khởi tạo bộ sinh với seed như nhau và gọi cùng chuỗi thao tác; chỉ ghi seed không làm mọi lời gọi độc lập với nhau.",
                  realWorldLink:
                        "Cố định seed giúp tái lập dữ liệu giả lập và thí nghiệm.",
                  advancedNote:
                        "API hiện đại là `default_rng`; cách dùng trạng thái toàn cục cũ `np.random.seed` được giới thiệu riêng ở thẻ kế tiếp.",
                  tier: "core",
            },
            {
                  id: "u-2-1-3b",
                  unitCode: "2.1b.2",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "API ngẫu nhiên kiểu cũ (np.random.seed và np.random.randint)",
                  signature:
                        "np.random.seed(seed) | np.random.randint(low, high, size=...)",
                  meaning: "• `np.random.seed(seed)` đặt trạng thái ngẫu nhiên dùng chung của API cũ.\n• Đặt lại cùng seed trước cùng chuỗi lệnh sẽ tái tạo cùng kết quả.\n• `np.random.randint(low, high)` sinh số nguyên trong `[low, high)`, không gồm `high`.",
                  why: "Nhận biết mã cũ giúp đọc notebook; trong mã mới nên ưu tiên bộ sinh độc lập `default_rng` ở thẻ trước.",
                  dataMechanism:
                        "Đặt seed `42` trước mỗi lần gọi khiến hai mảng được tạo từ cùng trạng thái giống nhau.",
                  exampleFromNotebook:
                        "import numpy as np\nnp.random.seed(42)\na = np.random.randint(0, 10, size=4)\nnp.random.seed(42)\nb = np.random.randint(0, 10, size=4)\nprint(a, b)",
                  exampleOutput: "[6 3 7 4] [6 3 7 4]",
                  beginnerGotcha:
                        "Cận trên `high` bị loại trừ trong NumPy; `randint(0, 10)` chỉ có thể sinh từ `0` đến `9`.",
                  advancedNote:
                        "API này dùng trạng thái toàn cục: một lời gọi ngẫu nhiên khác có thể làm thay đổi kết quả các lời gọi tiếp theo.",
                  realWorldLink:
                        "Có thể gặp cách đặt seed kiểu cũ trong cấu hình tái lập thí nghiệm.",
                  tier: "core",
            },
            {
                  id: "u-2-1-4",
                  unitCode: "2.1b.3",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Quy tắc cố định dtype: Cắt cụt (truncation) & Tràn số (uint8 overflow)",
                  signature:
                        "a[0] = 9.8 (truncation) | uint8(250) + uint8(10) → 4 (overflow)",
                  meaning: "• `dtype` cố định kiểu lưu trữ của mảng; gán số thực vào mảng nguyên sẽ cắt phần lẻ về phía `0`.\n• `uint8` chỉ biểu diễn `0..255`; phép cộng vượt giới hạn quay vòng modulo `256`.\n• Ở NumPy 2.x, phép toán với số nguyên Python giữ kiểu hẹp theo NEP 50; hành vi này khác NumPy 1.x.",
                  why: "Nhận diện lỗi sai số âm thầm không hề ném exception trong tiền xử lý ảnh (`uint8`), gán chỉ số (`int`) và ép kiểu hỗn hợp ở NumPy 2.x.",
                  dataMechanism:
                        "`9.8` gán vào ô nguyên trở thành `9`; `uint8(250) + uint8(10)` vượt `255` và quay vòng thành `4`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 2, 3])\na[0] = 9.8\na[1] = -2.7\nu = np.array([250], dtype=np.uint8) + np.array([10], dtype=np.uint8)\nu_nep = np.array([250], dtype=np.uint8) + 10\nu_flt = np.array([250], dtype=np.uint8) + 10.0\nprint("trunc:", a, "uint8:", u, "nep50:", u_nep, u_nep.dtype, "flt:", u_flt, u_flt.dtype)',
                  exampleOutput:
                        "trunc: [ 9 -2  3] uint8: [4] nep50: [4] uint8 flt: [260.] float64",
                  beginnerGotcha:
                        "Các phép gán và cộng này có thể làm mất thông tin mà không dừng chương trình bằng exception.",
                  advancedNote:
                        "• Từ NumPy 2.0 (**NEP 50**), `np.array([250], dtype=np.uint8) + 10` giữ `uint8([4])` thay vì nâng lên `uint16([260])` như NumPy 1.x.\n• Khi cộng hai scalar rời như `np.uint8(250) + np.uint8(10)` trên NumPy 2.x, hệ thống phát `RuntimeWarning` cảnh báo tràn.",
                  realWorldLink:
                        "Tránh bẫy tràn pixel ảnh `uint8` và mất phần thập phân khi gán vào mảng số nguyên.",
                  tier: "core",
            },
            {
                  id: "u-2-1-4b",
                  unitCode: "2.1b.4",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Đổi kiểu dữ liệu mảng với .astype()",
                  signature: "arr.astype(float) | arr.astype(int)",
                  meaning: "• `.astype(new_type)` tạo mảng mới với kiểu phần tử được yêu cầu; mảng ban đầu không bị đổi.\n• Chuyển số nguyên sang `float` giữ khả năng biểu diễn phần thập phân trong các phép tính sau.\n• Chuyển số thực sang `int` cắt phần lẻ về phía `0`, không làm tròn.",
                  why: "Chuyển kiểu có chủ đích giúp dữ liệu giữ được độ chính xác mong muốn khi tính toán.",
                  dataMechanism:
                        "`[1.9, -2.7].astype(int)` trở thành `[1, -2]`; mảng nguồn vẫn là số thực.",
                  exampleFromNotebook:
                        'import numpy as np\nvalues = np.array([1.9, -2.7])\nintegers = values.astype(int)\nprint("source:", values, values.dtype)\nprint("converted:", integers, integers.dtype)',
                  exampleOutput:
                        "source: [ 1.9 -2.7] float64\nconverted: [ 1 -2] int64",
                  beginnerGotcha:
                        "`.astype(int)` không làm tròn đến số gần nhất; nó cắt phần thập phân về phía `0`.",
                  realWorldLink:
                        "Chuyển mảng đếm sang kiểu số thực trước khi chia để giữ phần thập phân.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [41] }],
                  tier: "core",
            },
            {
                  id: "u-2-1-4d",
                  unitCode: "2.1b.5",
                  stageOrder: 2,
                  lessonGroup: "2.1b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Dung lượng mảng (.nbytes) và độ chính xác float16",
                  signature: "arr.nbytes | np.float16 | np.float32",
                  meaning: "• `.nbytes` là tổng số byte mà các phần tử của mảng chiếm.\n• `float16` dùng ít byte hơn `float32`, nhưng biểu diễn kém chính xác hơn.\n• Chọn kiểu nhỏ hơn là đánh đổi dung lượng lấy độ chính xác, không phải lúc nào cũng an toàn.",
                  why: "Ước lượng dung lượng giúp cân nhắc lưu trữ đặc trưng lớn mà không bỏ qua sai số.",
                  dataMechanism:
                        "Hai số `float32` dùng 8 byte; chuyển chúng sang `float16` còn 4 byte, nhưng `1.0001` có thể được làm tròn thành `1.0`.",
                  exampleFromNotebook:
                        "import numpy as np\na32 = np.array([1.0, 1.0001], dtype=np.float32)\na16 = a32.astype(np.float16)\nprint(a32.nbytes, a16.nbytes)\nprint(a32[1], a16[1])",
                  exampleOutput: "8 4\n1.0001 1.0",
                  beginnerGotcha:
                        "Tiết kiệm RAM bằng `float16` có thể làm mất khác biệt nhỏ giữa các giá trị.",
                  realWorldLink:
                        "Kiểu số nhỏ có thể giảm dung lượng bộ nhớ đệm đặc trưng nếu đã kiểm tra sai số chấp nhận được.",
                  tier: "core",
            },
            {
                  id: "u-2-1-4c",
                  unitCode: "2.1b.6",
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
                        "Làm tròn để trình bày kết quả gọn và dùng so sánh gần đúng cho phép tính dấu phẩy động.",
                  tier: "core",
            },
            {
                  id: "u-2-2-3",
                  unitCode: "2.2.1",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Cắt lát mảng 2D theo hàng và cột",
                  signature:
                        "sub = arr[row_start:row_stop, col_start:col_stop]",
                  meaning: "• Trong mảng 2D, dấu phẩy tách chỉ số hàng và chỉ số cột: `arr[rows, columns]`.\n• Mỗi lát `start:stop` gồm vị trí từ `start` đến trước `stop`.\n• Hai lát có thể chọn đồng thời một vùng chữ nhật của bảng.",
                  why: "Chọn đúng vùng bảng là bước cần thiết trước khi phân tích hoặc chỉnh sửa một phần dữ liệu.",
                  dataMechanism:
                        "Trong bảng `3 × 3`, `arr[0:2, 1:3]` lấy hai hàng đầu và cột thứ hai, thứ ba, tạo `[[2, 3], [5, 6]]`.",
                  exampleFromNotebook:
                        "import numpy as np\narr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nsub = arr[0:2, 1:3]\nprint(sub)",
                  exampleOutput: "[[2 3]\n [5 6]]",
                  beginnerGotcha:
                        "Điểm dừng `stop` không được lấy; nhầm chỉ số hàng với cột sẽ chọn sai vùng.",
                  realWorldLink:
                        "Chọn một vùng thời gian của phổ âm thanh trước khi áp dụng biến đổi.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [11] }],
                  tier: "core",
            },
            {
                  id: "u-2-2-3d",
                  unitCode: "2.2.2",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Cơ chế dùng chung bộ nhớ: View và bản sao .copy()",
                  signature:
                        "view = arr[rows, cols] | copy = arr[rows, cols].copy()",
                  meaning: "• Slice NumPy thường tạo **View**: mảng con nhìn vào vùng nhớ của mảng gốc.\n• Ghi vào View có thể làm đổi mảng nguồn.\n• `.copy()` tạo vùng nhớ riêng để chỉnh sửa mà không đổi nguồn.",
                  why: "Biết dữ liệu có dùng chung bộ nhớ hay không giúp tránh sửa hỏng dữ liệu ban đầu.",
                  dataMechanism:
                        "Gán vào `view[0]` đổi vị trí tương ứng ở mảng gốc; cùng phép gán trên `copy[0]` chỉ đổi bản sao.",
                  exampleFromNotebook:
                        "import numpy as np\nbase = np.array([10, 20, 30, 40])\nview = base[1:3]\ncopy = base[1:3].copy()\nview[0] = 99\ncopy[1] = 77\nprint(base)\nprint(copy)",
                  exampleOutput: "[10 99 30 40]\n[20 77]",
                  beginnerGotcha:
                        "Một phép slice trông như mảng mới nhưng thường vẫn chia sẻ vùng nhớ; gọi `.copy()` trước khi cần chỉnh sửa độc lập.",
                  realWorldLink:
                        "Tạo bản sao phổ trước khi che một đoạn dữ liệu để giữ nguyên mẫu nguồn.",
                  tier: "core",
                  realWorldRefs: [
                        {
                              nbId: "urbansound8k_cnn",
                              cells: [11],
                        },
                  ],
            },
            {
                  id: "u-2-2-1",
                  unitCode: "2.2.3",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Đổi hình dạng mảng với .reshape() và chiều tự suy ra -1",
                  signature: "x.reshape(2, 3) | x.reshape(3, -1)",
                  meaning: "• `.reshape(...)` đổi cách chia phần tử thành các chiều mới mà không đổi tổng số phần tử.\n• Giá trị `-1` yêu cầu NumPy tự suy ra đúng một chiều còn thiếu từ tổng số phần tử.\n• Thứ tự phần tử được giữ theo thứ tự duyệt thông thường của mảng.",
                  why: "Mô hình hoặc phép tính tiếp theo thường cần cùng dữ liệu được sắp theo shape khác.",
                  dataMechanism:
                        "`[1, 2, 3, 4, 5, 6].reshape(2, 3)` chia thành 2 hàng, mỗi hàng 3 số; `.reshape(3, -1)` tự tính chiều còn lại là 2.",
                  exampleFromNotebook:
                        "import numpy as np\nvalues = np.array([1, 2, 3, 4, 5, 6])\nprint(values.reshape(2, 3))\nprint(values.reshape(3, -1).shape)",
                  exampleOutput: "[[1 2 3]\n [4 5 6]]\n(3, 2)",
                  beginnerGotcha:
                        "Shape mới phải chứa đúng tổng số phần tử ban đầu; `-1` chỉ được dùng cho một chiều.",
                  realWorldLink:
                        "Đổi shape giúp đưa đặc trưng về cấu trúc hàng × cột mà bước xử lý sau cần.",
                  tier: "core",
            },
            {
                  id: "u-2-2-1e",
                  unitCode: "2.2.4",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chuyển vị mảng (.T và np.transpose)",
                  signature: "mat.T | np.transpose(arr, axes)",
                  meaning: "• Chuyển vị đổi thứ tự trục; với bảng 2D, hàng đổi vai trò với cột.\n• `.T` đảo thứ tự các trục; `np.transpose(arr, axes)` cho phép chỉ định thứ tự mới.\n• Chuyển vị đổi shape nhưng không đổi các giá trị dữ liệu.",
                  why: "Một thư viện có thể cần cùng dữ liệu ở thứ tự trục khác, chẳng hạn kênh ảnh ở cuối.",
                  dataMechanism:
                        "Bảng shape `(2, 3)` chuyển vị thành `(3, 2)`; ảnh `(C, H, W)` có thể đổi thành `(H, W, C)` với thứ tự `(1, 2, 0)`.",
                  exampleFromNotebook:
                        "import numpy as np\nmat = np.array([[1, 2, 3], [4, 5, 6]])\nimg = np.arange(12).reshape(3, 2, 2)\nprint(mat.T.shape)\nprint(np.transpose(img, (1, 2, 0)).shape)",
                  exampleOutput: "(3, 2)\n(2, 2, 3)",
                  beginnerGotcha:
                        "`.T` trên mảng 1D không biến vector thành cột; shape của vector vẫn là `(n,)`.",
                  realWorldLink:
                        "Chuyển thứ tự trục khi dữ liệu ảnh cần dạng kênh-cuối để hiển thị.",
                  tier: "core",
            },
            {
                  id: "u-2-2-1c",
                  unitCode: "2.2.5",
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
                  tier: "later",
            },
            {
                  id: "u-2-2-1b",
                  unitCode: "2.2.6",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Thêm trục dài 1 (np.expand_dims, np.newaxis / None)",
                  signature:
                        "np.expand_dims(x, axis=0) | x[None, :, :] | x[:, np.newaxis]",
                  meaning: "• `np.expand_dims(x, axis)` chèn một chiều mới có độ dài `1` vào vị trí `axis`.\n• `np.newaxis` và `None` trong chỉ số là hai cách viết ngắn để chèn cùng chiều đó.\n• Số phần tử không đổi; chỉ shape được thêm một con số `1`.",
                  why: "Khớp đúng số chiều đầu vào cho mô hình ảnh/CNN, biến nhanh vector 1D thành cột/hàng 2D cho Broadcasting hoặc gỡ bỏ chiều thừa.",
                  dataMechanism:
                        "Mảng shape `(4, 5)` thêm trục đầu thành `(1, 4, 5)`; vector `(3,)` thêm trục cuối thành `(3, 1)`.",
                  exampleFromNotebook:
                        "import numpy as np\nspec = np.zeros((4, 5))\nbatch = np.expand_dims(spec, axis=0)\ncolumn = np.array([1, 2, 3])[:, np.newaxis]\nprint(batch.shape, column.shape)",
                  exampleOutput: "(1, 4, 5) (3, 1)",
                  beginnerGotcha:
                        "Vị trí trục quyết định shape mới: thêm ở đầu khác với thêm ở cuối.",
                  realWorldLink:
                        "Thêm trục batch giúp biểu diễn một phổ như một batch chỉ có một mẫu.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9, 25] }],
                  tier: "core",
            },
            {
                  id: "u-2-2-1f",
                  unitCode: "2.2.7",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Gỡ trục dài 1 với np.squeeze",
                  signature: "np.squeeze(arr) | np.squeeze(arr, axis=0)",
                  meaning: "• `np.squeeze(arr, axis=k)` gỡ trục `k` nếu trục đó có độ dài `1`.\n• Không truyền `axis`, hàm gỡ tất cả trục có độ dài `1`.\n• Số phần tử không đổi; shape chỉ mất những chiều dài 1.",
                  why: "Loại bỏ chiều thừa sau khi một thao tác trả dữ liệu có shape lớn hơn dự kiến.",
                  dataMechanism:
                        "Shape `(1, 5, 1)` thành `(5,)` khi gỡ mọi trục dài 1; chỉ gỡ trục đầu sẽ thành `(5, 1)`.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.zeros((1, 5, 1))\nprint(np.squeeze(x).shape)\nprint(np.squeeze(x, axis=0).shape)",
                  exampleOutput: "(5,)\n(5, 1)",
                  beginnerGotcha:
                        "Không truyền `axis` có thể xóa cả chiều batch có độ dài `1`; chỉ định trục khi cần giữ các chiều còn lại.",
                  realWorldLink:
                        "Gỡ một chiều đơn lẻ khi đổi định dạng đầu vào hoặc đầu ra của mô hình.",
                  tier: "core",
            },
            {
                  id: "u-2-2-1d",
                  unitCode: "2.2.8",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Rút số Python thuần từ mảng 1 phần tử (.item())",
                  signature: "arr1.item()",
                  meaning: "Một mảng có shape `(1,)` hoặc `()` tuy chỉ chứa đúng `1` con số nhưng **vẫn là đối tượng `ndarray`** (hoặc NumPy scalar như `np.float64`), không phải kiểu `int`/`float` chuẩn của Python. Phương thức **`.item()`** rút phần tử duy nhất đó ra thành số Python thuần (`int`, `float` hoặc `bool`).",
                  why: "Tách giá trị số Python thuần để ghi log JSON, format chuỗi hoặc kiểm tra điều kiện an toàn mà không dính kiểu `ndarray`.",
                  dataMechanism:
                        "`arr = np.array([0.85])` có `shape=(1,)` và `size=1`. Gọi `arr.item()` lấy ra giá trị `0.85` với kiểu `float` của Python.",
                  exampleFromNotebook:
                        'import numpy as np\narr = np.array([0.85])\nscalar = arr.item()\nprint("type:", type(scalar).__name__, "val:", scalar)\ntry:\n    np.array([1.2, 3.4]).item()\nexcept ValueError as err:\n    print("err:", type(err).__name__)',
                  exampleOutput: "type: float val: 0.85\nerr: ValueError",
                  beginnerGotcha:
                        "Gọi `.item()` trên mảng rỗng (`size == 0`) hoặc mảng có từ **`2` phần tử trở lên** lập tức báo `ValueError: can only convert an array of size 1 to a Python scalar`.",
                  realWorldLink:
                        "Một giá trị đơn có thể chuyển thành số Python để ghi nhật ký huấn luyện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
                  tier: "core",
            },
            {
                  id: "u-2-2-2",
                  unitCode: "2.2.9",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Nối mảng theo chiều có sẵn (concatenate, vstack, hstack)",
                  signature:
                        "np.concatenate([a, b], axis=0) | np.vstack([a, b]) | np.hstack([a, b])",
                  meaning: "• `np.concatenate` nối các mảng dọc theo một trục đã tồn tại, nên số chiều không tăng.\n• `np.vstack` nối theo hàng; `np.hstack` nối theo chiều ngang (với vector 1D, nó nối đuôi).\n• Các chiều không nối phải có kích thước tương thích.",
                  why: "Ghép nhiều vector đặc trưng hoặc thêm hàng/cột vào bảng dữ liệu (`concatenate`/`vstack`/`hstack`), hoặc gom nhiều mẫu thành một batch (`stack`).",
                  dataMechanism:
                        "Nối hai vector dài 3 bằng `concatenate` hoặc `hstack` cho vector dài 6; `vstack` xếp chúng thành bảng shape `(2, 3)`.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint("concat:", np.concatenate([a, b]).shape)\nprint("vstack:", np.vstack([a, b]).shape)\nprint("hstack:", np.hstack([a, b]).shape)',
                  exampleOutput: "concat: (6,)\nvstack: (2, 3)\nhstack: (6,)",
                  beginnerGotcha:
                        "Dùng `np.stack` không giống nối: nó thêm một chiều mới và được dạy ở thẻ kế tiếp.",
                  realWorldLink:
                        "Nối các vector đặc trưng sau khi đã tính từng nhóm thống kê riêng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [19] }],
                  tier: "core",
            },
            {
                  id: "u-2-2-2d",
                  unitCode: "2.2.10",
                  stageOrder: 2,
                  lessonGroup: "2.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Xếp mảng và tạo trục mới với np.stack",
                  signature:
                        "np.stack([a, b], axis=0) | np.stack([a, b], axis=1)",
                  meaning: "• `np.stack` xếp các mảng cùng shape và tạo thêm một trục mới.\n• `axis` chọn vị trí của trục mới đó.\n• Khác `concatenate`, `stack` làm số chiều tăng thêm `1`.",
                  why: "Gom các mẫu riêng lẻ thành batch mà vẫn giữ ranh giới từng mẫu.",
                  dataMechanism:
                        "Hai vector shape `(3,)` xếp với `axis=0` thành `(2, 3)`; với `axis=1` thành `(3, 2)`.",
                  exampleFromNotebook:
                        "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(np.stack([a, b], axis=0).shape)\nprint(np.stack([a, b], axis=1).shape)",
                  exampleOutput: "(2, 3)\n(3, 2)",
                  beginnerGotcha:
                        "`np.stack` yêu cầu mọi mảng đầu vào có shape giống hệt nhau.",
                  realWorldLink:
                        "Xếp các mẫu cùng kích thước thành một batch nhiều chiều.",
                  tier: "core",
            },
            {
                  id: "u-2-2-2b",
                  unitCode: "2.2.11",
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
                  tier: "later",
            },
            {
                  id: "u-2-2-2c",
                  unitCode: "2.2.12",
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
                  tier: "later",
            },
            {
                  id: "u-2-2-3b",
                  unitCode: "2.2b.1",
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
                  tier: "later",
            },
            {
                  id: "u-2-2-3c",
                  unitCode: "2.2b.2",
                  stageOrder: 2,
                  lessonGroup: "2.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Fancy Indexing: chọn vị trí rời rạc bằng danh sách chỉ số",
                  signature: "selected = arr[[0, 2]]",
                  meaning: "• Fancy Indexing dùng danh sách chỉ số để lấy các vị trí rời nhau, không phải một lát liên tục.\n• Kết quả được tạo thành mảng mới độc lập với mảng gốc.\n• Có thể dùng danh sách chỉ số để chọn nhiều hàng của mảng 2D.",
                  why: "Biết rằng kết quả từ Fancy Indexing hay Boolean Mask có thể sửa thoải mái mà không chạm vào mảng gốc, đồng thời tránh bẫy khi truyền 2 danh sách chỉ số.",
                  dataMechanism:
                        "`arr = [10, 20, 30, 40]`; `arr[[0, 3]]` lấy hai vị trí 0 và 3 thành `[10, 40]`.",
                  exampleFromNotebook:
                        'import numpy as np\narr = np.array([10, 20, 30, 40])\nselected = arr[[0, 3]]\nselected[0] = 88\nprint("source:", arr)\nprint("selected:", selected)',
                  exampleOutput: "source: [10 20 30 40]\nselected: [88 40]",
                  beginnerGotcha:
                        "Danh sách chỉ số rời rạc tạo bản sao; thay đổi kết quả không sửa mảng gốc.",
                  realWorldLink:
                        "Lọc mẫu theo chỉ số hoặc mặt nạ điều kiện trong NumPy & PyTorch.",
                  tier: "core",
            },
            {
                  id: "u-2-3-1",
                  unitCode: "2.3.1",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Toán tử số học từng phần tử trên ndarray (+, -, *, /, //)",
                  signature: "A + B | A - B | A * B | A / B | A // B",
                  meaning: "• Với `ndarray`, `+`, `-`, `*`, `/` và `//` áp dụng phép toán cho từng cặp vị trí tương ứng.\n• Hai mảng cần cùng shape hoặc shape tương thích theo quy tắc Broadcasting.\n• `/` tạo phép chia thường; `//` chia lấy phần nguyên theo hướng làm tròn xuống.",
                  why: "Thay thế vòng lặp Python chậm chạp bằng biểu thức toán mảng ngắn gọn, chạy nhanh gấp hàng chục đến hàng trăm lần trên dữ liệu lớn.",
                  dataMechanism:
                        "`[1, 2] + [3, 4]` thành `[4, 6]`; với số nguyên, `/ 2` cho số thực còn `// 2` cho kết quả chia sàn.",
                  exampleFromNotebook:
                        'import numpy as np\na = np.array([7, 8])\nprint("add:", a + np.array([1, 2]))\nprint("divide:", a / 2)\nprint("floor divide:", a // 2)',
                  exampleOutput:
                        "add: [ 8 10]\ndivide: [3.5 4. ]\nfloor divide: [3 4]",
                  beginnerGotcha:
                        "`*` trên hai mảng NumPy là nhân từng phần tử, không phải nhân ma trận.",
                  realWorldLink:
                        "Viết mọi công thức tiền xử lý, hàm mất mát và chuẩn hóa đặc trưng không dùng vòng `for`.",
                  tier: "core",
            },
            {
                  id: "u-2-3-1c",
                  unitCode: "2.3.2",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Ufuncs: áp dụng np.abs, np.sqrt, np.exp và np.log theo từng ô",
                  signature: "np.abs(x) | np.sqrt(x) | np.exp(x) | np.log(x)",
                  meaning: "• Ufunc là hàm NumPy áp dụng cùng một phép tính lên từng phần tử của mảng.\n• `np.abs`, `np.sqrt`, `np.exp` và `np.log` lần lượt lấy trị tuyệt đối, căn bậc hai, hàm mũ cơ số `e` và log tự nhiên.\n• Kết quả giữ cấu trúc mảng đầu vào, trừ khi kiểu hoặc phép tính quy định khác.",
                  why: "Dùng hàm vector hóa để biến đổi cả mảng mà không viết vòng lặp Python cho từng ô.",
                  dataMechanism:
                        "`np.sqrt([4, 9])` áp dụng căn bậc hai lên từng ô và trả `[2, 3]`; các hàm khác cũng tính riêng từng vị trí.",
                  exampleFromNotebook:
                        'import numpy as np\nx = np.array([-2.0, 4.0])\nprint("abs:", np.abs(x))\nprint("sqrt:", np.sqrt(np.array([4.0, 9.0])))\nprint("exp:", np.round(np.exp(np.array([0.0, 1.0])), 2))\nprint("log:", np.round(np.log(np.array([1.0, 2.0])), 2))',
                  exampleOutput:
                        "abs: [2. 4.]\nsqrt: [2. 3.]\nexp: [1.   2.72]\nlog: [0.   0.69]",
                  beginnerGotcha:
                        "`np.log(0)` cho `-inf`, còn căn bậc hai của số âm không có kết quả thực hữu hạn.",
                  realWorldLink:
                        "Ufuncs là các phép biến đổi số học thường dùng trên toàn bộ đặc trưng cùng lúc.",
                  tier: "core",
            },
            {
                  id: "u-2-3-2",
                  unitCode: "2.3.3",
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
                        "Broadcasting giúp chuẩn hóa các hàng dữ liệu hoặc cộng một giá trị vào toàn bảng mà không cần vòng lặp.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9, 41] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-0",
                  unitCode: "2.3.4",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Tổng hợp cơ bản trên toàn mảng (.sum(), .min(), .max(), .mean(), .std())",
                  signature:
                        "arr.sum() | arr.min() | arr.max() | arr.mean() | arr.std()",
                  meaning: "• `.sum()`, `.min()` và `.max()` lần lượt gộp toàn mảng thành tổng, giá trị nhỏ nhất và giá trị lớn nhất.\n• `.mean()` tính trung bình cộng; `.std()` đo độ phân tán quanh trung bình.\n• Không truyền `axis` thì một mảng nhiều chiều được gộp thành một kết quả cho toàn bộ phần tử.",
                  why: "Nắm chắc các phép thống kê nền tảng trên toàn mảng trước khi tách tính toán riêng theo từng hàng hoặc từng cột bằng `axis`.",
                  dataMechanism:
                        "Với `[2, 4, 6, 8]`, tổng là `20`, trung bình là `5`; không truyền `axis` thì cả bảng được xem như một tập giá trị.",
                  exampleFromNotebook:
                        'import numpy as np\narr = np.array([[2, 4], [6, 8]])\nprint("sum:", arr.sum(), "min:", arr.min(), "max:", arr.max())\nprint("mean:", arr.mean(), "std:", np.round(arr.std(), 2))\nprint("same:", arr.sum() == np.sum(arr))',
                  exampleOutput:
                        "sum: 20 min: 2 max: 8\nmean: 5.0 std: 2.24\nsame: True",
                  beginnerGotcha:
                        "Trên mảng 2D, `.mean()` không truyền `axis` cho một số duy nhất chứ không phải một kết quả mỗi hàng.",
                  realWorldLink:
                        "Nền tảng cho `x.mean()`, `x.std()` trong chuẩn hóa Z-score (`u-2-4-4b`) và tổng hợp theo trục (`u-2-4-1`).",
                  tier: "core",
            },
            {
                  id: "u-2-4-1",
                  unitCode: "2.3.5",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "axis=0 vs axis=1 & keepdims=True",
                  signature: "arr.mean(axis=1) | cm.sum(axis=1, keepdims=True)",
                  meaning: "• `axis=0` gộp trục hàng và giữ một kết quả cho mỗi cột; `axis=1` gộp trục cột và giữ một kết quả cho mỗi hàng.\n• `keepdims=True` giữ trục đã gộp với độ dài `1`, ví dụ `(2, 1)`.\n• Shape được giữ lại có thể giúp Broadcasting ghép đúng từng hàng hoặc cột.",
                  why: "Chuẩn hóa đúng từng hàng của bảng 2D (như chia từng hàng ma trận nhầm lẫn cho tổng số mẫu của hàng đó) mà không bị Broadcasting chia nhầm sang cột.",
                  dataMechanism:
                        "Với bảng `[[4, 1], [2, 8]]`, tổng theo `axis=1` là `[[5], [10]]` khi `keepdims=True`, nên mỗi hàng có một mẫu số riêng.",
                  exampleFromNotebook:
                        'import numpy as np\nm = np.array([[4, 1], [2, 8]])\nprint("axis=0:", m.sum(axis=0), "axis=1:", m.sum(axis=1))\nrow_sum = m.sum(axis=1, keepdims=True)\nprint("keepdims shape:", row_sum.shape)\nprint(m / row_sum)',
                  exampleOutput:
                        "axis=0: [6 9] axis=1: [ 5 10]\nkeepdims shape: (2, 1)\n[[0.8 0.2]\n [0.2 0.8]]",
                  beginnerGotcha:
                        'Người mới rất hay nhầm "`axis=0` là tính theo từng hàng". Cách nhớ chuẩn xác nhất: **`axis=k` là trục bị ép biến mất**, nên `axis=0` ép gộp hết các hàng thành 1 dòng đại diện cho từng cột.',
                  realWorldLink:
                        "Tính thống kê cho từng hàng hoặc cột và giữ shape tương thích để chuẩn hóa.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [19, 41] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-2-3-3",
                  unitCode: "2.3.6",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Mặt nạ Boolean (&, |, ~) và rút gọn với .any() / .all()",
                  signature:
                        "(a > 2) & (a < 7) | ~mask | mask.any() | mask.all()",
                  meaning: "So sánh trên mảng tạo một **mặt nạ Boolean** (`bool`) có `True` hoặc `False` tại từng vị trí.\n• `&`, `|` và `~` kết hợp hoặc đảo các giá trị Boolean theo từng ô.\n• `.any()` trả về `True` nếu có ô đúng; `.all()` chỉ trả `True` nếu mọi ô đều đúng.",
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
                        "Tạo điều kiện số học theo từng mẫu và kiểm tra nhanh liệu có mẫu nào thỏa điều kiện.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [7, 9, 11, 26] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-2-2-3e",
                  unitCode: "2.3.7",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Lọc mảng bằng Boolean Mask (arr[mask])",
                  signature: "mask = arr > threshold | selected = arr[mask]",
                  meaning: "• So sánh tạo mặt nạ Boolean cùng shape, với mỗi ô là `True` hoặc `False`.\n• `arr[mask]` lấy những giá trị tại vị trí `True`.\n• Kết quả lọc là bản sao, nên sửa nó không làm đổi mảng nguồn.",
                  why: "Lọc các mẫu thỏa điều kiện mà không cần viết vòng lặp theo từng phần tử.",
                  dataMechanism:
                        "Với `[10, 20, 30]`, điều kiện `arr > 15` là `[False, True, True]`; dùng mặt nạ lấy `[20, 30]`.",
                  exampleFromNotebook:
                        "import numpy as np\narr = np.array([10, 20, 30])\nmask = arr > 15\nselected = arr[mask]\nselected[0] = 99\nprint(mask)\nprint(selected, arr)",
                  exampleOutput: "[False  True  True]\n[99 30] [10 20 30]",
                  beginnerGotcha:
                        "Boolean Mask phải có kích thước tương thích với các vị trí được chọn; phép lọc không tạo View.",
                  realWorldLink:
                        "Mặt nạ cho phép lấy các dòng hoặc mẫu dữ liệu thỏa điều kiện.",
                  tier: "core",
                  realWorldRefs: [
                        {
                              nbId: "income_prediction",
                              cells: [9, 11],
                        },
                  ],
            },
            {
                  id: "u-2-3-3b",
                  unitCode: "2.3.8",
                  stageOrder: 2,
                  lessonGroup: "2.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Truthiness trên Mảng: Bẫy if arr: & (1,) vs >=2",
                  signature:
                        "if e.item() != 0: | if mask.any(): | ValueError on size >= 2",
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
                  tier: "core",
            },
            {
                  id: "u-2-3-1b",
                  unitCode: "2.3b.1",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Nhân ma trận @ vs np.dot (Quy tắc hình dạng 1D & 2D)",
                  signature:
                        "A @ B | np.dot(1D, 1D) → scalar | np.dot(1D, 2D col) → (1,)",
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
                  tier: "core",
            },
            {
                  id: "u-2-3-4",
                  unitCode: "2.3b.2",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Chuẩn vector L2 (np.linalg.norm) & Chuẩn hóa đơn vị",
                  signature: "np.linalg.norm(v) | v / np.linalg.norm(v)",
                  meaning:
                        "**`np.linalg.norm(v)`** tính **độ dài hình học (chuẩn L2 / Euclid)** của vector: căn bậc hai của tổng bình phương các tọa độ `sqrt(v1² + v2² + ...)`.\n" +
                        "• **Chuẩn hóa đơn vị (L2 normalization):** chia vector cho độ dài của chính nó (`v / np.linalg.norm(v)`) để đưa độ dài mới về đúng **`1.0`** mà vẫn giữ nguyên hướng.",
                  why: "Đo khoảng cách Euclid (KNN) và chuẩn hóa vector đặc trưng về cùng độ dài `1.0` trước khi đo độ tương đồng góc (cosine similarity).",
                  dataMechanism:
                        "`v = [3.0, 4.0]` → `norm(v) = sqrt(3^2 + 4^2) = 5.0` → `unit = v / 5.0 = [0.6, 0.8]` → `norm(unit) = sqrt(0.36 + 0.64) = 1.0`.",
                  exampleFromNotebook:
                        'import numpy as np\nv = np.array([3.0, 4.0])\nnorm_v = np.linalg.norm(v)\nunit_v = v / norm_v\nprint("norm:", norm_v, "unit_v:", unit_v, "unit_norm:", np.linalg.norm(unit_v))',
                  exampleOutput: "norm: 5.0 unit_v: [0.6 0.8] unit_norm: 1.0",
                  beginnerGotcha:
                        "Nếu vector toàn số `0.0`, chuẩn của nó bằng `0`; không thể chia vector cho độ dài bằng `0`. Với dữ liệu thật, cần xử lý riêng trường hợp này trước khi chuẩn hóa.",
                  advancedNote:
                        "Khi đã học tham số `axis` ở bài `2.4`, bạn có thể tính chuẩn L2 cho từng hàng của bảng 2D `X` bằng `np.linalg.norm(X, axis=1)`.",
                  realWorldLink:
                        "Nền toán cho khoảng cách `KNN`, chuẩn hóa `L2` và `clip_grad_norm_` (`GĐ 8`).",
                  tier: "later",
            },
            {
                  id: "u-2-3-4b",
                  unitCode: "2.3b.3",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Hệ phương trình, Nghịch đảo & Định thức (solve, inv, det)",
                  signature:
                        "np.linalg.solve(A, b) | np.linalg.inv(A) | np.linalg.det(A)",
                  meaning:
                        "Ba phép toán cốt lõi trên **ma trận vuông `A`** trong gói `np.linalg`:\n" +
                        "• **`np.linalg.det(A)`**: tính **định thức** của `A`. Nếu `det(A) == 0` thì `A` bị **suy biến (singular)** — các hàng/cột phụ thuộc nhau nên không thể đảo ngược.\n" +
                        "• **`np.linalg.inv(A)`**: tìm **ma trận nghịch đảo** `A_inv` sao cho `A @ A_inv = I` (ma trận đơn vị).\n" +
                        "• **`np.linalg.solve(A, b)`**: giải trực tiếp hệ phương trình tuyến tính `A @ x = b` tìm vector nghiệm `x`.",
                  why: "Là nền toán để giải trực tiếp hồi quy tuyến tính (Normal Equation) và kiểm tra tính khả nghịch của ma trận trước khi biến đổi.",
                  dataMechanism:
                        "Với hệ `2*x1 + x2 = 1` và `x1 + 3*x2 = 2`: `det(A) = 2*3 - 1*1 = 5.0` (khác `0`, giải được). `solve(A, b)` tìm ra `x = [0.2, 0.6]`, kiểm tra `A @ x` ra đúng `[1., 2.]`. Tính `A_inv = np.linalg.inv(A)` rồi nhân `A @ A_inv` khớp `np.eye(2)` (`True` theo `np.allclose`), và `A_inv @ b` cũng ra `[0.2, 0.6]`.",
                  exampleFromNotebook:
                        'import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([1.0, 2.0])\nx = np.linalg.solve(A, b)\nA_inv = np.linalg.inv(A)\nprint("det:", np.round(np.linalg.det(A), 2))\nprint("solve:", np.round(x, 2), "check A@x:", np.round(A @ x, 2))\nprint("A@inv == I:", np.allclose(A @ A_inv, np.eye(2)), "inv@b:", np.round(A_inv @ b, 2))',
                  exampleOutput:
                        "det: 5.0\nsolve: [0.2 0.6] check A@x: [1. 2.]\nA@inv == I: True inv@b: [0.2 0.6]",
                  beginnerGotcha:
                        "Khi giải hệ `A @ x = b`, **luôn ưu tiên `np.linalg.solve(A, b)` thay cho `np.linalg.inv(A) @ b`** vì vừa nhanh hơn vừa ít tích tụ sai số làm tròn dấu phẩy động hơn. Gọi `inv(A)` khi `det(A) == 0` sẽ ném `LinAlgError`.",
                  realWorldLink:
                        "Nền giải nghiệm đóng hồi quy tuyến tính và kiểm tra suy biến ma trận.",
                  tier: "later",
            },
            {
                  id: "u-2-3-4c",
                  unitCode: "2.3b.4",
                  stageOrder: 2,
                  lessonGroup: "2.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "[Mở rộng] Trị riêng & Vector riêng (np.linalg.eig)",
                  signature:
                        "vals, vecs = np.linalg.eig(A) | vals[k] | vecs[:, k]",
                  meaning:
                        "Khi nhân ma trận vuông `A` với một vector bất kỳ, vector đó thường bị xoay sang hướng khác. Nhưng có những hướng đặc biệt `v` mà khi nhân qua `A`, nó **không đổi hướng mà chỉ co giãn** theo hệ số `λ`: `A @ v = λ * v`. Hàm **`np.linalg.eig(A)`** trả về cặp `(vals, vecs)`:\n" +
                        "• **Vector riêng (`vecs`):** các hướng đặc biệt giữ nguyên phương.\n" +
                        "• **Trị riêng (`vals`):** hệ số co giãn `λ` tương ứng trên mỗi hướng đó. Với ma trận có nghiệm phức (`complex`), dùng **`.real`** để trích phần thực khi `A` đối xứng.",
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
                  tier: "later",
            },
            {
                  id: "u-2-3-5",
                  unitCode: "2.3b.5",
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
                  tier: "later",
            },
            {
                  id: "u-2-4-2",
                  unitCode: "2.4.1",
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
                        "Mặt nạ điều kiện có thể xác định các mẫu dự đoán sai để xem xét riêng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [46] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-2c",
                  unitCode: "2.4.2",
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
                  tier: "later",
            },
            {
                  id: "u-2-4-2b",
                  unitCode: "2.4.3",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  term: "Giới hạn giá trị trong đoạn [min, max] (np.clip)",
                  signature: "np.clip(a, a_min, a_max)",
                  meaning: "**`np.clip(a, a_min, a_max)`** kẹp toàn bộ giá trị của mảng `a` nằm gọn trong đoạn `[a_min, a_max]`: mọi số nhỏ hơn `a_min` bị ép lên `a_min`, mọi số lớn hơn `a_max` bị kéo xuống `a_max`, các số nằm trong đoạn giữ nguyên. Có thể truyền `None` cho một đầu nếu chỉ muốn chặn một phía.",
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
                  tier: "core",
            },
            {
                  id: "u-2-4-2d",
                  unitCode: "2.4.4",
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
                        "Đếm số lần xuất hiện từng nhãn giúp kiểm tra dữ liệu phân loại có giá trị nào và phân bố ra sao.",
                  tier: "core",
            },
            {
                  id: "u-2-4-3a",
                  unitCode: "2.4.5",
                  stageOrder: 2,
                  lessonGroup: "2.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Tìm vị trí cực trị (.argmax() & .argmin())",
                  signature:
                        "probs.argmax() | probs.argmin() | batch_probs.argmax(axis=1)",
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
                        "Vị trí có xác suất lớn nhất giúp đổi đầu ra mô hình thành nhãn lớp.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [40] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-3",
                  unitCode: "2.4.6",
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
                        "Sắp xếp vị trí theo xác suất giúp lấy vài lớp có điểm cao nhất khi đánh giá mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [48] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-4",
                  unitCode: "2.4b.1",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Giá trị đặc biệt nan / inf và kiểm tra với np.isnan / np.isinf",
                  signature: "np.nan | np.inf | np.isnan(x) | np.isinf(x)",
                  meaning: "• `nan` biểu thị kết quả không phải số, còn `inf` biểu thị vô cực trong phép tính số thực.\n• `nan == nan` là `False`; dùng `np.isnan(x)` để tạo mặt nạ đánh dấu vị trí `nan`, còn `np.isinf(x)` đánh dấu vị trí vô cực.\n• Phép tính thông thường có thể lan truyền `nan` hoặc `inf` sang kết quả tiếp theo.",
                  why: "Một ô `NaN` duy nhất bị lọt vào dữ liệu sẽ làm toàn bộ hàm mất mát (loss) và trọng số mô hình biến thành `NaN`.",
                  dataMechanism:
                        "`np.isnan([2, nan])` đánh dấu ô thứ hai; nếu đưa `nan` vào `mean`, kết quả trung bình thông thường cũng là `nan`.",
                  exampleFromNotebook:
                        'import numpy as np\nvalues = np.array([2.0, np.nan, np.inf])\nprint("nan:", np.isnan(values))\nprint("inf:", np.isinf(values))\nprint("mean:", np.mean(values))',
                  exampleOutput:
                        "nan: [False  True False]\ninf: [False False  True]\nmean: nan",
                  beginnerGotcha:
                        "`nan == nan` là `False`; dùng `np.isnan(...)` để nhận diện giá trị này.",
                  realWorldLink:
                        "Phát hiện và lọc giá trị thiếu/bất định trong dữ liệu số trước khi đưa vào mô hình ML/DL.",
                  advancedNote:
                        "Các hàm bỏ qua hoặc thay thế `nan`/`inf` được dạy ở thẻ riêng tiếp theo.",
                  tier: "core",
            },
            {
                  id: "u-2-4-4d",
                  unitCode: "2.4b.2",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Bỏ qua và thay thế giá trị nan / inf (np.nanmean, np.nan_to_num)",
                  signature:
                        "np.nanmean(x) | np.nan_to_num(x, nan=..., posinf=...)",
                  meaning: "• `np.nanmean` tính trung bình bằng cách bỏ qua các ô `nan`.\n• `np.nan_to_num` tạo kết quả thay `nan` và các giá trị vô cực bằng số được chọn.\n• Nếu tất cả giá trị bị bỏ qua là `nan`, trung bình không có dữ liệu hợp lệ để tính.",
                  why: "Làm sạch giá trị số đặc biệt trước khi thống kê hoặc đưa dữ liệu vào thuật toán.",
                  dataMechanism:
                        "Trung bình `[2, nan, 4]` là `3`; với `nan_to_num`, `nan` có thể đổi thành `0` và `inf` thành một giới hạn hữu hạn.",
                  exampleFromNotebook:
                        'import numpy as np\nvalues = np.array([2.0, np.nan, 4.0])\nvalues_with_inf = np.array([2.0, np.nan, np.inf, 4.0])\nprint("nanmean:", np.nanmean(values))\nprint("clean:", np.nan_to_num(values_with_inf, nan=0.0, posinf=99.0))',
                  exampleOutput: "nanmean: 3.0\nclean: [ 2.  0. 99.  4.]",
                  beginnerGotcha:
                        "`np.nanmean` bỏ qua `nan`, không tự loại bỏ `inf`; kiểm tra riêng giá trị vô cực khi dữ liệu có thể chứa chúng.",
                  realWorldLink:
                        "Các hàm này giúp thống kê hoặc thay thế giá trị số không hợp lệ trước khi mô hình hóa.",
                  tier: "core",
                  realWorldRefs: [
                        {
                              nbId: "urbansound8k_cnn",
                              cells: [9],
                        },
                  ],
            },
            {
                  id: "u-2-4-4b",
                  unitCode: "2.4b.3",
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
                        "Z-score đặt dữ liệu quanh trung bình và giúp so sánh các giá trị trên cùng một thang đo.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-4c",
                  unitCode: "2.4b.4",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Trung vị và phân vị (np.median, np.quantile)",
                  signature: "np.median(x) | np.quantile(x, q)",
                  meaning: "• `np.median(x)` tìm giá trị giữa sau khi sắp xếp dữ liệu.\n• `np.quantile(x, q)` tìm mốc mà tỷ lệ `q` dữ liệu nằm ở hoặc dưới mốc đó; `q` nằm trong `[0, 1]`.\n• Trung vị và phân vị ít bị một vài giá trị cực lớn kéo lệch hơn trung bình cộng.",
                  why: "Đánh giá tâm dữ liệu chính xác khi có ngoại lai và chia nhóm phân vị hoặc nén dải đặc trưng lệch phải trước khi huấn luyện.",
                  dataMechanism:
                        "Sau khi sắp `[10, 12, 11, 1000]` thành `[10, 11, 12, 1000]`, trung vị là `(11 + 12) / 2 = 11.5`, còn trung bình là `258.25`.",
                  exampleFromNotebook:
                        'import numpy as np\nvalues = np.array([10, 12, 11, 1000])\nprint("mean:", values.mean())\nprint("median:", np.median(values))\nprint("quartiles:", np.quantile(values, [0.25, 0.75]))',
                  exampleOutput:
                        "mean: 258.25\nmedian: 11.5\nquartiles: [ 10.75 259.  ]",
                  beginnerGotcha:
                        "`np.quantile` nhận tỷ lệ từ `0` đến `1`; `0.5` là trung vị, không phải phần trăm `50`.",
                  realWorldLink:
                        "Trung vị và phân vị giúp mô tả dữ liệu có phân bố lệch hoặc có ngoại lai.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
                  tier: "core",
            },
            {
                  id: "u-2-4-4e",
                  unitCode: "2.4b.5",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: "Nén dải số không âm với np.log1p",
                  signature: "np.log1p(x) = ln(1 + x)",
                  meaning: "• `np.log1p(x)` tính log tự nhiên của `1 + x` theo từng phần tử.\n• Cộng `1` giúp đầu vào `0` cho kết quả `0`, thay vì `log(0) = -inf`.\n• Phép biến đổi nén các giá trị lớn về thang nhỏ hơn, nhưng không làm chúng biến mất.",
                  why: "Nén biến số lệch mạnh như thu nhập có thể giúp mô hình xử lý thang giá trị thuận lợi hơn.",
                  dataMechanism:
                        "`log1p(0) = ln(1) = 0`; `log1p(99) = ln(100) ≈ 4.61`.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.array([0.0, 99.0])\nprint(np.round(np.log1p(x), 2))",
                  exampleOutput: "[0.   4.61]",
                  beginnerGotcha:
                        "Chỉ dùng phép biến đổi này khi `x > -1`; giá trị nhỏ hơn hoặc bằng `-1` không có log thực hữu hạn.",
                  realWorldLink:
                        "Log1p thường được dùng để nén các biến không âm có phạm vi giá trị rất rộng.",
                  tier: "core",
                  realWorldRefs: [
                        {
                              nbId: "income_prediction",
                              cells: [26],
                        },
                  ],
            },
            {
                  id: "u-2-1-5",
                  unitCode: "2.4b.6",
                  stageOrder: 2,
                  lessonGroup: "2.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  term: '[Mở rộng] Tạo lưới tọa độ 2D (np.meshgrid: indexing="xy" vs "ij")',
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
                  tier: "later",
            },
            {
                  id: "u-2-4-5",
                  unitCode: "2.4b.7",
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
                        'Tạo `memmap` bằng `mode="w+"` ghi 12 số `0..11` rồi gọi `w.flush()` để lưu xuống đĩa; mở lại tệp đó bằng `mode="r+"` sửa riêng ô `[1, 2] = 99.0` và `rw.flush()` (giữ nguyên các ô còn lại như `[0, 0] == 0.0`); cuối cùng mở `mode="r"` đọc lát cắt `r[1:3]` cho shape `(2, 3)`. Trong ví dụ, `tempfile.gettempdir()` (module chuẩn `tempfile`) lấy đường dẫn thư mục tạm của hệ điều hành.',
                  exampleFromNotebook:
                        'import numpy as np, tempfile, os\npath = os.path.join(tempfile.gettempdir(), "demo_mm.dat")\nw = np.memmap(path, dtype="float32", mode="w+", shape=(4, 3))\nw[:] = np.arange(12, dtype="float32").reshape(4, 3)\nw.flush()\nrw = np.memmap(path, dtype="float32", mode="r+", shape=(4, 3))\nrw[1, 2] = 99.0\nrw.flush()\nr = np.memmap(path, dtype="float32", mode="r", shape=(4, 3))\nprint(r[1:3].shape, r[0, 0], r[1, 2])',
                  exampleOutput: "(2, 3) 0.0 99.0",
                  beginnerGotcha:
                        'Tệp nhị phân thô của `memmap` **không tự lưu thông tin `dtype` và `shape`**, nên lúc mở lại nếu truyền sai `dtype` hoặc `shape` sẽ đọc ra toàn số rác. Mở bằng `mode="w+"` sẽ **xóa trắng dữ liệu cũ** — muốn sửa giữ dữ liệu cũ phải dùng `mode="r+"`. Trên Windows, khi vẫn còn biến `memmap` giữ file đang mở, hệ điều hành sẽ khóa tệp (`PermissionError` nếu xóa ngay trước khi `del` biến).',
                  realWorldLink:
                        "Mở rộng kỹ thuật khi một mảng lớn hơn RAM cần được đọc theo từng lát.",
                  tier: "later",
            },
      ],
      mcqs: [
            {
                  id: "q-2-1-1-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-1a"],
                  assesses: ["u-2-1-1a"],
                  prompt: "Thuộc tính nào cho biết tổng số phần tử của mảng `arr`?",
                  codeSnippet:
                        "import numpy as np\narr = np.array([[1, 2], [3, 4]])\nprint(arr.size)",
                  options: ["`(2, 2)`", "`2`", "`4`", "`TypeError`"],
                  correctIndex: 2,
                  explanation:
                        "`.size` là thuộc tính chứa tổng số phần tử; mảng này có 4 số nên `arr.size` bằng `4`.",
            },
            {
                  id: "q-2-1-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-2b"],
                  assesses: ["u-2-1-2b"],
                  prompt: "Cần tạo đúng 6 điểm cách đều từ `-1.5` đến `1.5`, gồm cả hai đầu mút. Biểu thức nào khớp số điểm và cận?",
                  options: [
                        "`np.arange(-1.5, 1.5, 6)`",
                        "`np.linspace(-1.5, 1.5, 6)`",
                        "`np.linspace(-1.5, 1.5, 5)`",
                        "`np.arange(-1.5, 1.5, 0.6)`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`linspace` nhận tổng số điểm mong muốn, nên `num=6` tạo đúng 6 điểm và gồm cả `-1.5` lẫn `1.5`. `arange` nhận bước nhảy và dùng điểm dừng không bao gồm; truyền `6` làm bước không thể tạo dãy cần thiết.",
            },
            {
                  id: "q-2-1-3-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-3b"],
                  assesses: ["u-2-1-3b"],
                  prompt: "Trong NumPy, lời gọi `np.random.randint(3, 7)` có thể sinh những số nguyên nào?",
                  options: [
                        "`3, 4, 5, 6`",
                        "`3, 4, 5, 6, 7`",
                        "`4, 5, 6`",
                        "`2, 3, 4, 5, 6`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.random.randint(low, high)` lấy từ `low` nhưng không lấy `high`, nên lời gọi này có thể sinh `3`, `4`, `5` hoặc `6`.",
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
                        "import numpy as np\na = np.array([4, 0, 9])\na[1] = -2.7\nu = np.array([255], dtype=np.uint8) + np.array([2], dtype=np.uint8)\nprint(a[1], u[0])",
                  options: ["-3 1", "-2 1", "-2 257", "ValueError"],
                  correctIndex: 1,
                  explanation:
                        "Gán `-2.7` vào ô nguyên cắt phần thập phân về phía `0`, nên lưu `-2`. `uint8` có phạm vi `0..255`; `255 + 2` quay vòng modulo `256` và cho `1`.",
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
                  prerequisites: ["u-2-2-1f", "u-2-2-1d"],
                  assesses: ["u-2-2-1f", "u-2-2-1d"],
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
                  prerequisites: ["u-2-2-2", "u-2-2-2d"],
                  assesses: ["u-2-2-2", "u-2-2-2d"],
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
                  prerequisites: ["u-2-2-3d", "u-2-2-3c"],
                  assesses: ["u-2-2-3", "u-2-2-3d", "u-2-2-3c"],
                  prompt: "So sánh slice liên tục và chọn vị trí rời rạc: mảng `a` sau đoạn code là gì?",
                  codeSnippet:
                        "import numpy as np\na = np.array([10, 20, 30, 40])\nview = a[1:3]\nview[0] = 99\nchosen = a[[0, 3]]\nchosen[0] = 88\nprint(a)",
                  options: [
                        "[10 20 30 40]",
                        "[10 99 30 40]",
                        "[88 20 30 40]",
                        "[88 99 30 40]",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Slice `a[1:3]` nhìn vào mảng nguồn nên đổi `a[1]` thành `99`; danh sách chỉ số tạo mảng độc lập nên `chosen[0] = 88` không sửa `a`.",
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
                  prompt: "Muốn giải trực tiếp hệ `A @ x = b` mà không tính riêng ma trận nghịch đảo `A`, nên dùng hàm nào?",
                  options: [
                        "`np.linalg.eig(A)`",
                        "`np.linalg.inv(A) @ b`",
                        "`np.linalg.solve(A, b)`",
                        "`np.linalg.det(A) * b`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`np.linalg.solve(A, b)` giải trực tiếp hệ; bạn không cần tạo `np.linalg.inv(A)` rồi nhân với `b`.",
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
                  prompt: "Một batch gồm các số đo không đổi ở `7.0` đi qua `(x - x.mean()) / x.std()` mà thiếu `+ 1e-6`. Kết quả là gì?",
                  codeSnippet:
                        "import numpy as np\nx = np.full(4, 7.0)\nprint((x - x.mean()) / x.std())",
                  options: [
                        "Mẫu số bằng `0`; mỗi phần tử thành `0.0 / 0.0` nên kết quả là `nan`",
                        "Trừ trung bình làm độ lệch chuẩn thành `1.0` nên kết quả là toàn `0.0`",
                        "NumPy tự thay mẫu số `0` bằng một giá trị nhỏ khác `0`",
                        "Kết quả giữ nguyên các số đo `7.0` vì độ lệch bằng `0`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mọi phần tử bằng `7.0` nên mean bằng `7.0`, std bằng `0` và tử số bằng `0.0`. Chia `0.0 / 0.0` tạo `nan`; cộng `1e-6` vào mẫu số khiến kết quả thành `0.0`.",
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
                        "Ánh xạ tệp; hệ điều hành đọc các trang được truy cập mà không cần nạp toàn bộ mảng trước",
                        "Đọc toàn bộ tệp vào RAM khi tạo đối tượng rồi mới cho phép cắt lát",
                        "Chỉ giữ lát cắt đầu tiên trong RAM nên không thể đọc các lát khác",
                        "Nén tệp nhị phân trước khi cung cấp dữ liệu dưới dạng mảng",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.memmap` ánh xạ tệp để truy cập như mảng; các trang được dùng mới được truy cập từ đĩa thay vì phải nạp toàn bộ tệp trước.",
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
                  prompt: "Một mảng có giá trị thiếu. Hai mặt nạ `values == np.nan` và `np.isnan(values)` khác nhau thế nào?",
                  codeSnippet:
                        "import numpy as np\nvalues = np.array([np.nan, 4.0])\nprint(values == np.nan)\nprint(np.isnan(values))",
                  options: [
                        "`[False, False]` rồi `[True, False]`",
                        "`[True, False]` rồi `[False, False]`",
                        "`[False, True]` rồi `[True, False]`",
                        "Cả hai đều `[True, False]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "So sánh với `np.nan` bằng `==` cho `False` cả ở vị trí thiếu; `np.isnan` mới đánh dấu vị trí đó bằng `True`.",
            },
            {
                  id: "q-2-1-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-2c"],
                  assesses: ["u-2-1-2c"],
                  prompt: "Một phép tính cần ma trận đơn vị `4 × 4`. Sau `I = np.eye(4)`, bộ `(I.shape, I[2, 2], I[1, 3])` là gì?",
                  codeSnippet:
                        "import numpy as np\nI = np.eye(4)\nprint(I.shape, I[2, 2], I[1, 3])",
                  options: [
                        "`((4, 4), 1.0, 0.0)`",
                        "`((4,), 1.0, 0.0)`",
                        "`((4, 4), 0.0, 1.0)`",
                        "`((4, 4), 1.0, 1.0)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.eye(4)` có shape `(4, 4)`. Phần tử trên đường chéo chính `I[2, 2]` là `1`, còn vị trí ngoài đường chéo `I[1, 3]` là `0`.",
            },
            {
                  id: "q-2-1-4-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4b"],
                  assesses: ["u-2-1-4b"],
                  prompt: "Một phép tính cần phân biệt số đo `-0.4`, `-1.8` và `2.3` sau khi ép sang số nguyên. Giá trị nào được tạo bởi `astype(int)`?",
                  codeSnippet:
                        "import numpy as np\na = np.array([-0.4, -1.8, 2.3])\nprint(a.astype(int))",
                  options: [
                        "`[-1, -2, 2]`",
                        "`[0, -1, 2]`",
                        "`[-1, -1, 3]`",
                        "`[0, -2, 2]`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.astype(int)` cắt phần lẻ về phía `0`: `-0.4 → 0`, `-1.8 → -1` và `2.3 → 2`. Đây không phải làm tròn đến số nguyên gần nhất.",
            },
            {
                  id: "q-2-4-4b-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-4-4c"],
                  assesses: ["u-2-4-4c"],
                  prompt: "Một dịch vụ đo thời gian phản hồi (ms) nhận `[8, 9, 10, 100]`; `100` là một lần chờ timeout bất thường. Đại lượng nào phù hợp hơn để mô tả thời gian điển hình?",
                  codeSnippet:
                        "import numpy as np\ndurations_ms = np.array([8, 9, 10, 100])\nprint(np.median(durations_ms))",
                  options: [
                        "`np.mean(durations_ms)`",
                        "`np.max(durations_ms)`",
                        "`np.median(durations_ms)`",
                        "`np.sum(durations_ms) / len(durations_ms)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Trung vị của các thời gian đã sắp xếp là `(9 + 10) / 2 = 9.5` ms. Timeout kéo trung bình cộng lên `31.75` ms, nhưng ảnh hưởng đến trung vị ít hơn.",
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
                  prerequisites: ["u-2-1-1a", "u-2-1-1b"],
                  assesses: ["u-2-1-1a", "u-2-1-1b"],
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
                  prompt: "`counts` là mảng đếm kiểu `int16`. Cần tạo mảng 0 cùng shape và cùng dtype để đếm một bước khác; biểu thức nào đáp ứng cả hai?",
                  codeSnippet:
                        "import numpy as np\ncounts = np.array([[2, 3, 1], [0, 4, 5]], dtype=np.int16)\nprint(counts.shape, counts.dtype)",
                  options: [
                        "`np.zeros_like(counts)`",
                        "`np.zeros(counts.shape)`",
                        "`np.ones_like(counts)`",
                        "`np.full_like(counts, 1)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.zeros_like(counts)` lấy cả shape và dtype từ mảng `counts`. `np.zeros(counts.shape)` có shape phù hợp nhưng mặc định tạo dtype số thực.",
            },
            {
                  id: "q-2-2-1-c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1e"],
                  assesses: ["u-2-2-1e"],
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
                  prerequisites: ["u-2-4-4c", "u-2-4-4e"],
                  assesses: ["u-2-4-4c", "u-2-4-4e"],
                  prompt: "Đọc đoạn NumPy thuần sau. Shape và các hàng của `out` là gì?",
                  codeSnippet:
                        "import numpy as np\nscores = np.array([[0.0, 2.0], [9.0, 99.0], [99.0, 9999.0]])\nlogged = np.log1p(scores)\ncenter = np.median(logged, axis=0, keepdims=True)\nout = np.round(logged - center, 2)\nprint(out.shape)\nprint(out)",
                  options: [
                        "`(3, 2)` và các hàng `[-2.3, -3.51]`, `[0, 0]`, `[2.3, 4.61]`",
                        "`(2, 3)` và các hàng `[0, 1]`, `[2, 4]`",
                        "`(3,)` vì median xóa cả hai chiều",
                        "Lỗi vì median không nhận `axis`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`log1p` đổi từng giá trị trước; median theo `axis=0` giữ một trung vị mỗi cột với shape `(1, 2)`. Broadcasting trừ các trung vị này khỏi từng hàng, nên kết quả vẫn `(3, 2)`.",
            },
            {
                  id: "q-2-4-4d-nan-to-num",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-4d"],
                  assesses: ["u-2-4-4d"],
                  prompt: "Với `values = np.array([np.nan, np.inf])`, kết quả của `np.nan_to_num(values, nan=0.0, posinf=10.0)` là gì?",
                  codeSnippet:
                        "import numpy as np\nvalues = np.array([np.nan, np.inf])\nprint(np.nan_to_num(values, nan=0.0, posinf=10.0))",
                  options: [
                        "`[ 0. 10.]`",
                        "`[nan inf]`",
                        "`[10.  0.]`",
                        "Lỗi vì `np.nan_to_num` không nhận `posinf`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`nan=0.0` thay `nan` bằng `0`, còn `posinf=10.0` thay vô cực dương bằng `10`.",
            },
            {
                  id: "q-2-1-1-list-array",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-1"],
                  assesses: ["u-2-1-1"],
                  prompt: "Muốn nhân từng điểm với `3`, cần sửa vế phải của `scaled = values * 3` thế nào để không lặp nguyên danh sách?",
                  codeSnippet:
                        "values = [2, 5]\nscaled = values * 3\nprint(scaled)",
                  options: [
                        "`np.array(values) * 3`",
                        "`values + 3`",
                        "`np.array(values) + 3`",
                        "`np.array(values) / 3`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`list * số_nguyên` lặp lại nội dung list. Chuyển sang `ndarray` rồi nhân `3` mới áp dụng phép nhân lên từng phần tử.",
            },
            {
                  id: "q-2-1-4d-float16",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4d"],
                  assesses: ["u-2-1-4d"],
                  prompt: "Bộ đo lưu hai giá trị rất gần nhau quanh `2048`. Sau khi chuyển từ `float32` sang `float16`, bộ nhớ giảm nhưng chi tiết đo có thể ra sao?",
                  codeSnippet:
                        "import numpy as np\narr32 = np.array([2048.0, 2048.5], dtype=np.float32)\narr16 = arr32.astype(np.float16)\nprint(arr32.nbytes, arr16.nbytes)\nprint(arr32, arr16)",
                  options: [
                        "Dung lượng giảm từ `8` xuống `4` byte, nhưng hai giá trị có thể bị biểu diễn thành cùng một số `float16`",
                        "Dung lượng tăng từ `4` lên `8` byte và hai giá trị được phân biệt tốt hơn",
                        "Dung lượng giữ nguyên vì `.nbytes` chỉ đếm số phần tử",
                        "Dung lượng giảm còn `2` byte dù mảng có hai phần tử",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Hai phần tử `float32` chiếm `8` byte; `float16` dùng `2` byte mỗi phần tử nên còn `4`. Ở độ lớn quanh `2048`, `float16` không giữ được khác biệt `0.5`, nên hai giá trị có thể trùng nhau sau khi ép kiểu.",
            },
            {
                  id: "q-2-2-3e-mask",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-3e"],
                  assesses: ["u-2-2-3e"],
                  prompt: "Cho `arr = np.array([3, 8, 2])`. Kết quả của `arr[arr > 3]` là gì?",
                  codeSnippet:
                        "import numpy as np\narr = np.array([3, 8, 2])\nprint(arr[arr > 3])",
                  options: [
                        "`[8]`",
                        "`[3, 8]`",
                        "`[False, True, False]`",
                        "`[3, 2]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Điều kiện tạo mặt nạ `[False, True, False]`; phép indexing giữ giá trị ở vị trí `True`, nên kết quả là `[8]`.",
            },
            {
                  id: "q-2-3-1c-ufunc",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-1c"],
                  assesses: ["u-2-3-1c"],
                  prompt: "Kết quả của `np.sqrt(np.array([4.0, 9.0]))` là gì?",
                  codeSnippet:
                        "import numpy as np\nprint(np.sqrt(np.array([4.0, 9.0])))",
                  options: [
                        "`[2. 3.]`",
                        "`[16. 81.]`",
                        "`[4. 9.]`",
                        "`[2, 3, 4, 9]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Ufunc `sqrt` áp dụng căn bậc hai lên từng phần tử: căn 4 là 2 và căn 9 là 3.",
            },
            {
                  id: "q-2-1-1-add",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-1"],
                  assesses: ["u-2-1-1"],
                  prompt: "Khi ghép số đếm nguyên với một phép đo thập phân vào cùng ndarray, điều gì giải thích việc phần tử `2` hiển thị thành `2.0`?",
                  codeSnippet:
                        "import numpy as np\nrecords = np.array([2, 2.5, -3])\nprint(records.dtype, records[0])",
                  options: [
                        "Mỗi phần tử giữ dtype riêng nên `2` vẫn là số nguyên",
                        "Mảng cần một dtype chung; số thực khiến cả mảng thành `float64`",
                        "Kiểu hỗn hợp luôn chuyển toàn bộ giá trị số thành chuỗi",
                        "Truy cập bằng chỉ số tự chuyển số nguyên sang số thực",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Một ndarray có dtype chung cho các phần tử. Có số thực `2.5` nên mảng dùng `float64`, vì vậy số `2` được lưu và hiển thị là `2.0`.",
            },
            {
                  id: "q-2-1-1b-sample-shape",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-1-1b"],
                  assesses: ["u-2-1-1b"],
                  prompt: "Một lô ảnh xám có shape `(6, 1, 10, 14)` theo thứ tự `(B, C, H, W)`. Cách diễn giải nào đúng?",
                  codeSnippet:
                        "import numpy as np\nbatch = np.zeros((6, 1, 10, 14))\nprint(batch.ndim, batch.shape[0], batch.shape[1:])",
                  options: [
                        "Có 4 trục, 6 ảnh trong batch; mỗi ảnh có shape `(1, 10, 14)`",
                        "Có 4 trục, 1 ảnh trong batch; trục đầu 6 là số kênh",
                        "Có 3 trục, 6 ảnh trong batch; chiều cao và rộng là `(10, 14)`",
                        "Có 6 trục; mỗi ảnh có 4 kênh và kích thước `(10, 14)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Shape có bốn trục; trục đầu `B=6` đếm số mẫu. Mỗi mẫu còn các trục kênh, cao, rộng `(1, 10, 14)`.",
            },
            {
                  id: "q-2-1-2-full",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-1-2"],
                  assesses: ["u-2-1-2"],
                  prompt: "Cần bảng mã lỗi 2×3 có mọi ô bằng `7`, nhưng dòng khởi tạo hiện tại điền số `0`. Chẩn đoán và sửa thế nào?",
                  codeSnippet:
                        "import numpy as np\nerror_codes = np.zeros((2, 3))\nprint(error_codes.shape, error_codes.dtype, error_codes[1, 2])",
                  options: [
                        "`np.zeros` điền số 0; dùng `np.full((2, 3), 7)` để điền hằng số 7",
                        "Shape bị đảo; dùng `np.zeros((3, 2))` để tạo các mã 7",
                        "Chỉ dtype chưa đúng; gọi `.astype(int)` sẽ đổi các số 0 thành 7",
                        "`np.zeros` chỉ dùng được cho vector; thay bằng `np.eye((2, 3))`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.zeros` tạo đúng shape nhưng điền `0`. `np.full((2, 3), 7)` vừa giữ shape 2×3 vừa điền giá trị 7 vào mọi ô.",
            },
            {
                  id: "q-2-1-3-rng-state",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-1-3"],
                  assesses: ["u-2-1-3"],
                  prompt: "Một người học cho rằng dùng cùng seed sẽ làm mọi lần gọi tiếp theo lặp lại khối đầu tiên. Đoạn code này bác bỏ hay xác nhận nhận định đó thế nào?",
                  codeSnippet:
                        "import numpy as np\nrng = np.random.default_rng(31)\nfirst = rng.integers(0, 100, size=4)\nsecond = rng.integers(0, 100, size=4)\nrestarted = np.random.default_rng(31).integers(0, 100, size=4)\nprint(np.array_equal(first, restarted), np.array_equal(first, second))",
                  options: [
                        "Bộ sinh mới cùng seed khôi phục khối đầu; lần gọi kế tiếp trên `rng` tiếp tục trạng thái đã tiến",
                        "Bộ sinh mới cùng seed bắt đầu một dãy khác vì nó là đối tượng độc lập",
                        "Mọi lần gọi trên `rng` lặp khối đầu vì seed không thay đổi",
                        "Khởi tạo lại `rng` làm các lời gọi trước đó đổi sang giá trị mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Bộ sinh mới cùng seed bắt đầu lại từ cùng trạng thái nên `restarted` trùng `first`. Trên cùng `rng`, lần gọi thứ hai tiếp tục từ trạng thái đã tiến lên.",
            },
            {
                  id: "q-2-1-3b-reset",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-3b"],
                  assesses: ["u-2-1-3b"],
                  prompt: "Vì sao khối lấy mẫu thứ ba giống khối đầu nhưng khác khối thứ hai trong API ngẫu nhiên kiểu cũ?",
                  codeSnippet:
                        "import numpy as np\nnp.random.seed(23)\nfirst = np.random.randint(0, 20, size=5)\nnext_block = np.random.randint(0, 20, size=5)\nnp.random.seed(23)\nrepeated = np.random.randint(0, 20, size=5)\nprint(np.array_equal(first, next_block), np.array_equal(first, repeated))",
                  options: [
                        "Lần gọi kế tiếp tiếp tục trạng thái; gọi `seed(23)` lại khôi phục trạng thái đầu",
                        "`randint` chỉ lặp dữ liệu khi size bằng 5, không liên quan seed",
                        "Lần gọi thứ hai tạo bộ sinh mới nên lần thứ ba tiếp tục từ đầu",
                        "`np.random.seed` chỉ ảnh hưởng cận trên của `randint`, không ảnh hưởng dãy",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Hai lần lấy mẫu liên tiếp dùng trạng thái kế tiếp. Đặt lại cùng seed khôi phục trạng thái đầu và tái tạo `first`.",
            },
            {
                  id: "q-2-1-4-nep50",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4"],
                  assesses: ["u-2-1-4"],
                  prompt: "Một bài migration kỳ vọng phép cộng `uint8` với số nguyên Python sẽ tự nâng kiểu để giữ nguyên `258`. Điều gì thực sự xảy ra trên NumPy 2.x?",
                  codeSnippet:
                        "import numpy as np\ncorrected = np.array([253], dtype=np.uint8) + 5\nprint(corrected, corrected.dtype)",
                  options: [
                        "Kiểu mảng hẹp được giữ và giá trị quay vòng trong phạm vi `uint8`",
                        "Kết quả tự nâng thành `int64` để chứa nguyên `258`",
                        "NumPy từ chối phép tính và ném `OverflowError`",
                        "Mảng thành `float64` vì số cộng là Python scalar",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong NumPy 2.x, phép cộng giữ dtype hẹp của mảng. `uint8` quay vòng modulo 256, nên `253 + 5` lưu thành `2`.",
            },
            {
                  id: "q-2-1-4d-precision",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4d"],
                  assesses: ["u-2-1-4d"],
                  prompt: "Ép số đo gần nhau sang `float16` tiết kiệm bộ nhớ. Rủi ro nào cần kiểm tra trước khi chấp nhận kiểu nhỏ hơn?",
                  codeSnippet:
                        "import numpy as np\nmeasurements = np.array([0.75, 0.7502], dtype=np.float32)\ncompact = measurements.astype(np.float16)\nprint(measurements.nbytes, compact.nbytes)\nprint(compact)",
                  options: [
                        "Hai giá trị gần nhau có thể bị làm tròn thành cùng số dù dung lượng giảm",
                        "Mỗi phần tử dùng nhiều byte hơn sau khi đổi sang `float16`",
                        "Ép kiểu làm thay đổi số phần tử và độ dài mảng",
                        "`astype` thay đổi dtype của mảng nguồn thay vì tạo kết quả mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`float16` giảm số byte nhưng biểu diễn kém chính xác hơn; hai giá trị rất gần nhau có thể cùng thành `0.75`.",
            },
            {
                  id: "q-2-1-4c-round-negative",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-1-4c"],
                  assesses: ["u-2-1-4c"],
                  prompt: "Một người học nghĩ số kết thúc bằng `.5` luôn được làm tròn ra xa số 0. Quy tắc NumPy thể hiện thế nào với hai giá trị âm này?",
                  codeSnippet:
                        "import numpy as np\nprint(np.round(np.array([-2.5, -3.5])))",
                  options: [
                        "Làm tròn về số chẵn gần nhất: `-2.5 → -2`, `-3.5 → -4`",
                        "Luôn làm tròn ra xa số 0: `-2.5 → -3`, `-3.5 → -4`",
                        "Luôn làm tròn về 0: `-2.5 → -2`, `-3.5 → -3`",
                        "Cả hai được làm tròn thành `-3` vì cùng nằm giữa hai số nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Ở đúng điểm giữa, NumPy làm tròn về số chẵn gần nhất: `-2.5 → -2` và `-3.5 → -4`.",
            },
            {
                  id: "q-2-2-1-ambiguous-reshape",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-2-1"],
                  assesses: ["u-2-2-1"],
                  prompt: "Một mảng có 8 phép đo cần thành bảng hai cột. `reshape(-1, -1)` gây lỗi; kết quả lỗi và shape sau khi dùng chiều tự suy ra đúng là gì?",
                  codeSnippet:
                        "import numpy as np\nvalues = np.arange(8)\ntry:\n    values.reshape(-1, -1)\nexcept ValueError as err:\n    print(type(err).__name__)\nprint(values.reshape(-1, 2).shape)",
                  options: [
                        "`ValueError` rồi `(4, 2)`",
                        "`ValueError` rồi `(2, 4)`",
                        "`(4, 2)` rồi `(4, 2)`",
                        "`ValueError` rồi `(8, 2)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chỉ một chiều được để `-1` vì NumPy cần suy ra đúng một kích thước còn thiếu. Với 8 phần tử và 2 cột, số hàng được suy ra là 4.",
            },
            {
                  id: "q-2-2-1e-batch-transpose",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-1e"],
                  assesses: ["u-2-2-1e"],
                  prompt: "Một tensor `(B, T, F)` cần đổi thành `(T, B, F)` mà không đảo thứ tự đặc trưng. Shape và phần tử `reordered[0, 1, 0]` là gì?",
                  codeSnippet:
                        "import numpy as np\ndata = np.arange(24).reshape(2, 3, 4)\nreordered = data.transpose(1, 0, 2)\nprint(reordered.shape, reordered[0, 1, 0])",
                  options: [
                        "`(3, 2, 4) 12`",
                        "`(4, 3, 2) 12`",
                        "`(3, 2, 4) 4`",
                        "`(2, 3, 4) 12`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trục mới `(1, 0, 2)` đổi vị trí giữa batch và thời gian, nhưng giữ trục đặc trưng ở cuối. Giá trị tại vị trí hỏi được lấy từ `data[1, 0, 0]`, bằng `12`.",
            },
            {
                  id: "q-2-2-1f-keep-batch",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-2-1f"],
                  assesses: ["u-2-2-1f"],
                  prompt: "Một kết quả có shape `(1, 7, 1)` cần bỏ trục batch đầu tiên nhưng giữ lại trục đơn ở cuối. Shape sau lệnh nào là phù hợp?",
                  codeSnippet:
                        "import numpy as np\noutput = np.zeros((1, 7, 1))\nprint(np.squeeze(output, axis=0).shape)",
                  options: ["`(7, 1)`", "`(7,)`", "`(1, 7)`", "`(1, 7, 1)`"],
                  correctIndex: 0,
                  explanation:
                        "Chỉ định `axis=0` gỡ trục đầu có độ dài 1, còn trục cuối vẫn được giữ nên shape là `(7, 1)`. Không truyền `axis` sẽ gỡ cả hai trục đơn.",
            },
            {
                  id: "q-2-2-2d-rows",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-2-2d"],
                  assesses: ["u-2-2-2d"],
                  prompt: "Bốn khung ảnh cùng shape `(2, 3)` được xếp bằng `np.stack(..., axis=1)`. Shape của tensor kết quả là gì?",
                  codeSnippet:
                        "import numpy as np\nframes = [np.full((2, 3), i) for i in range(4)]\nstacked = np.stack(frames, axis=1)\nprint(stacked.shape, stacked[1, 2, 0])",
                  options: [
                        "`(2, 4, 3) 2`",
                        "`(4, 2, 3) 2`",
                        "`(2, 3, 4) 2`",
                        "`(2, 4, 3) 1`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`stack` thêm một trục mới tại vị trí `axis=1`; số khung là 4 nên shape `(2, 4, 3)`. Tại `[1, 2, 0]` là giá trị của khung thứ ba, bằng `2`.",
            },
            {
                  id: "q-2-3-1-negative-floor",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-3-1"],
                  assesses: ["u-2-3-1"],
                  prompt: "Một bước tính nguyên chia hai số đối dấu. NumPy trả về gì với `// 3`, khác với cách cắt phần lẻ về phía 0?",
                  codeSnippet:
                        "import numpy as np\nprint(np.array([-8, 8]) // 3)",
                  options: ["`[-3  2]`", "`[-2  2]`", "`[-3  3]`", "`[-2  3]`"],
                  correctIndex: 0,
                  explanation:
                        "`//` làm tròn xuống: `-8 // 3` là `-3`, còn `8 // 3` là `2`. Với số âm, đây khác với cắt phần lẻ về phía 0.",
            },
            {
                  id: "q-2-3-1c-abs-exp",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-3-1c"],
                  assesses: ["u-2-3-1c"],
                  prompt: "Một phép biến đổi lấy độ lớn của sai số có dấu rồi áp dụng hàm mũ. Kết quả làm tròn đến hai chữ số là gì?",
                  codeSnippet:
                        "import numpy as np\nresiduals = np.array([-1.0, 0.0])\nprint(np.round(np.exp(np.abs(residuals)), 2))",
                  options: [
                        "`[2.72 1.  ]`",
                        "`[0.37 1.  ]`",
                        "`[-2.72  1.  ]`",
                        "`[1.  2.72]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.abs` đổi `[-1, 0]` thành `[1, 0]`; `np.exp` tính `e` lũy thừa từng phần tử, cho xấp xỉ `[2.72, 1.00]`.",
            },
            {
                  id: "q-2-4-0-extremes",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-4-0"],
                  assesses: ["u-2-4-0"],
                  prompt: "Một bảng có nhiều nhóm cảm biến. Cần một cặp số tóm tắt giá trị nhỏ nhất và lớn nhất trên toàn bảng; gọi các hàm không có `axis` cho kết quả nào?",
                  codeSnippet:
                        "import numpy as np\nreadings = np.array([[3, 9], [12, 0]])\nprint(readings.min(), readings.max())",
                  options: ["`0 12`", "`3 9`", "`0 6`", "`12 0`"],
                  correctIndex: 0,
                  explanation:
                        "Không truyền `axis` thì `.min()` và `.max()` lần lượt tìm cực tiểu và cực đại trên mọi phần tử của bảng: `0` và `12`.",
            },
            {
                  id: "q-2-3-3b-empty",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-3-3b"],
                  assesses: ["u-2-3-3b"],
                  prompt: "Một batch rỗng được kiểm tra bằng `if batch:` trên NumPy 2.x. Lỗi và cách kiểm tra rỗng tường minh là gì?",
                  codeSnippet:
                        "import numpy as np\nbatch = np.array([])\ntry:\n    bool(batch)\nexcept ValueError as err:\n    print(type(err).__name__)\nprint(batch.size == 0)",
                  options: [
                        "`ValueError` rồi `True`; kiểm tra `size == 0`",
                        "`False` rồi `True`; mảng rỗng luôn ép bool được",
                        "`ValueError` rồi `False`; `size == 0` kiểm tra mọi phần tử bằng 0",
                        "`TypeError` rồi `True`; chỉ list mới có `size`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong NumPy 2.x, mảng rỗng không có giá trị truthiness duy nhất nên ép bool ném `ValueError`. `batch.size == 0` kiểm tra trực tiếp mảng không có phần tử.",
            },
            {
                  id: "q-2-4-2b-clip-copy",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "spot_bug",
                  prerequisites: ["u-2-4-2b"],
                  assesses: ["u-2-4-2b"],
                  prompt: "Sau khi kẹp các số đo vào `[0, 10]`, mã sửa giá trị đầu trong kết quả. Mảng nguồn và kết quả cuối là gì?",
                  codeSnippet:
                        "import numpy as np\nreadings = np.array([-3, 4, 13])\nbounded = np.clip(readings, 0, 10)\nbounded[0] = 6\nprint(readings, bounded)",
                  options: [
                        "`[-3  4 13]` và `[ 6  4 10]`",
                        "`[ 6  4 13]` và `[ 6  4 10]`",
                        "`[ 0  4 10]` và `[ 0  4 10]`",
                        "`[-3  4 13]` và `[ 0  4 10]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.clip` trả về mảng kết quả; chỉnh `bounded` không đổi `readings`. Mảng kẹp ban đầu là `[0, 4, 10]`, sau khi gán phần tử đầu thành `6` là `[6, 4, 10]`.",
            },
            {
                  id: "q-2-4-3a-batch",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "confusable",
                  prerequisites: ["u-2-4-3a"],
                  assesses: ["u-2-4-3a"],
                  prompt: "Mỗi hàng là một mẫu, mỗi cột là một lớp. Cần lấy chỉ số lớp có điểm cao nhất cho từng mẫu; biểu thức và kết quả nào đúng?",
                  codeSnippet:
                        "import numpy as np\nscores = np.array([[0.4, 0.35, 0.25], [0.05, 0.15, 0.8]])\nprint(scores.argmax(axis=1))",
                  options: [
                        "`axis=1` cho `[0 2]`",
                        "`axis=0` cho `[0 2]`",
                        "Không truyền axis cho `[0 2]`",
                        "`axis=1` cho `[0.4 0.8]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mỗi hàng là một mẫu nên `axis=1` gộp các điểm lớp của từng hàng và trả về chỉ số cực đại: lớp `0` ở hàng đầu, lớp `2` ở hàng sau.",
            },
            {
                  id: "q-2-4-4-inf",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "trace",
                  prerequisites: ["u-2-4-4"],
                  assesses: ["u-2-4-4"],
                  prompt: "Một phép tính tạo cả vô cực và NaN. Hai mặt nạ `np.isinf` và `np.isnan` đánh dấu các vị trí nào?",
                  codeSnippet:
                        "import numpy as np\nvalues = np.array([1.0, np.inf, -np.inf, np.nan])\nprint(np.isinf(values))\nprint(np.isnan(values))",
                  options: [
                        "`[False True True False]` rồi `[False False False True]`",
                        "`[False True True True]` rồi `[False False False True]`",
                        "`[False False False True]` rồi `[False True True False]`",
                        "`[True True True False]` rồi `[False False False True]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`np.isinf` đánh dấu cả vô cực dương và âm, còn `np.isnan` chỉ đánh dấu phần tử NaN. Hai phép kiểm tra phân biệt hai loại giá trị đặc biệt.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-2-1-1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-1-1a"],
                  assesses: ["u-2-1-1a"],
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
                  prerequisites: ["u-2-2-3", "u-2-2-3d"],
                  assesses: ["u-2-2-3", "u-2-2-3d"],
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
                  prerequisites: ["u-2-4-4d"],
                  assesses: ["u-2-4-4d"],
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
            {
                  id: "fb-2-2-3c-index",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-2-3c"],
                  assesses: ["u-2-2-3c"],
                  prompt: "Chọn hai vị trí rời rạc trong `readings` bằng Fancy Indexing:",
                  codeTemplate: "selected = readings[___BLANK___]",
                  answer: "[0, 3]",
                  inputMode: "token-bank",
                  choices: ["[0, 3]", "0:3", "(0, 3)", "slice(0, 3)"],
                  hint: "Fancy Indexing nhận danh sách các chỉ số rời nhau.",
                  explanation:
                        "`readings[[0, 3]]` chọn hai vị trí riêng biệt và trả về mảng mới độc lập với mảng nguồn.",
            },
            {
                  id: "fb-2-2-3e-filter",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-2-3e"],
                  assesses: ["u-2-2-3e"],
                  prompt: "Chỉ giữ các giá trị của `readings` lớn hơn `5`; hoàn thành biểu thức lọc Boolean:",
                  codeTemplate: "selected = readings[___BLANK___]",
                  answer: "readings > 5",
                  inputMode: "token-bank",
                  choices: [
                        "readings > 5",
                        "readings",
                        "readings >= 5",
                        "readings[readings > 5]",
                  ],
                  hint: "Dùng phép so sánh để tạo mảng Boolean cùng chiều với `readings`.",
                  explanation:
                        "`readings > 5` tạo mảng Boolean; indexing bằng mảng đó giữ các phần tử tương ứng với `True` và trả về bản sao.",
            },
            {
                  id: "fb-2-4-2d-counts",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-2d"],
                  assesses: ["u-2-4-2d"],
                  prompt: "Yêu cầu `np.unique` trả về cả mảng nhãn khác nhau và số lần xuất hiện của mỗi nhãn:",
                  codeTemplate:
                        "labels, counts = np.unique(y, return_counts=___BLANK___)",
                  answer: "True",
                  inputMode: "token-bank",
                  choices: ["True", "False", "1", "counts"],
                  hint: "Bật tùy chọn trả thêm tần suất bằng một giá trị Boolean.",
                  explanation:
                        "`return_counts=True` khiến `np.unique` trả về cặp `(giá trị_duy_nhất, số_lần_xuất_hiện)`.",
            },
            {
                  id: "fb-2-4-4e-log1p",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "numpy_math",
                  questionType: "concept",
                  prerequisites: ["u-2-4-4e"],
                  assesses: ["u-2-4-4e"],
                  prompt: "Nén các số thu nhập không âm bằng log tự nhiên của `1 + x`:",
                  codeTemplate: "logged = np.___BLANK___(income)",
                  answer: "log1p",
                  inputMode: "token-bank",
                  choices: ["log1p", "log", "log10", "exp"],
                  hint: "Hàm này cộng 1 trước khi tính log tự nhiên.",
                  explanation:
                        "`np.log1p(income)` tính `ln(1 + income)` theo từng phần tử; đầu vào 0 cho kết quả 0.",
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
                  prerequisites: ["u-2-2-3d"],
                  assesses: ["u-2-2-3d"],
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
