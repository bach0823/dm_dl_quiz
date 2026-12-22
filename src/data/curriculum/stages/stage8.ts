import type { StageDataBundle } from "./types";

export const STAGE_8_BUNDLE: StageDataBundle = {
      stageOrder: 8,
      id: "stage_8_pytorch_dl",
      topic: "pytorch_cnn",
      title: "Giai đoạn 8: Deep Learning & Mạng Nơ-ron Thực chiến (PyTorch)",
      description:
            "Từ Perceptron cổ điển + bias → Tensor/Phép toán cơ bản/CUDA, MLP + ReLU → Loss/Logits vs Softmax → Autograd/AdamW/clip_grad_norm_ → Scheduler/Init/Mixed Precision → 2D CNN/ResidualBlock/Transfer Learning/Embedding/LSTM → Dataset/collate_fn, checkpoint resume, SpecAugment & cache float16, Hooks, Suy luận & Error Analysis.",
      outcome: "Cài đặt, tối ưu và debug các kiến trúc Deep Learning thực chiến với PyTorch; kiểm chứng khả năng chuyển giao qua urbansound8k_cnn.",
      lessons: [
            {
                  groupCode: "8.1",
                  title: "Từ Perceptron đến Tensor, Phép toán Cơ bản, Shape, CUDA, MLP & Hàm Loss",
                  subtitle: "Perceptron + bias, Tensor/.shape/.size(), tạo Tensor & phép toán cơ bản, unsqueeze(0) & flatten(x, 1), CUDA/cuDNN, MLP + ReLU/Sequential & Loss (CrossEntropy, MSE, BCEWithLogits).",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.1b",
                  title: "Autograd, AdamW, Gradient Clipping, Scheduler, Init & AMP",
                  subtitle: "5 bước Autograd, SGD vs AdamW, clip_grad_norm_, Scheduler, nn.init & Mixed Precision AMP.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.2",
                  title: "Khối CNN Cốt lõi: Conv2d, BatchNorm, Pooling & Dropout",
                  subtitle: "Conv2d, BatchNorm2d + bias=False, MaxPool2d/AdaptiveAvgPool2d, Dropout vs Dropout2d & UrbanSoundCNN.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.2b",
                  title: "Kiến trúc Mở rộng: nn.Module, ResNet, Transfer, Embedding & LSTM",
                  subtitle: "nn.Module/forward, ResidualBlock, Transfer Learning, Embedding, Conv1d & LSTM.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.3",
                  title: "Dataset/DataLoader, collate_fn, Checkpoint, Cache/SpecAugment, Hooks, Suy luận & Đánh giá",
                  subtitle: "Dataset & DataLoader, collate_fn/pad_sequence, train() vs eval() + no_grad(), checkpoint resume, SpecAugment & cache float16, Hooks, suy luận 1 mẫu, Early Stopping & Ablation/Error Analysis.",
                  difficulty: "advanced",
            },
      ],
      cards: [
            {
                  id: "u-8-1-1",
                  unitCode: "8.1.1",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "Nơ-ron đơn tầng cổ điển (Perceptron: Trọng số, Bias & Cập nhật lỗi)",
                  signature:
                        "z = w · x + b | y_hat = 1 if z >= 0 else 0 | w += lr * e * x; b += lr * e",
                  meaning:
                        "**Perceptron** là đơn vị tính toán cơ bản nhất của mạng nơ-ron cho phân loại nhị phân (nhãn thật `y` thuộc `{0, 1}`). Nó lấy tích vô hướng giữa vector đặc trưng đầu vào `x` và **trọng số `w`** rồi cộng **bias `b`** (độ dịch ngưỡng giúp đường phân chia không bị ép đi qua gốc `(0, 0)`): `z = sum(w_i * x_i) + b`. Nếu `z >= 0` thì dự đoán `y_hat = 1`, ngược lại `0`. Khi dự đoán lệch nhãn thật `y` (`e = y - y_hat != 0`), Perceptron điều chỉnh dần trọng số theo tốc độ học `lr`: `w += lr * e * x`, `b += lr * e`.",
                  why: "Mọi tầng tuyến tính trong Deep Learning đều ghép từ nhiều phép tính `w · x + b` song song như vậy (nền tảng trực tiếp của `nn.Linear`).",
                  dataMechanism:
                        "Với `x = [2.0, 1.0]`, `w = [0.5, -0.5]`, `b = 0.2`: `z = 2.0*(0.5) + 1.0*(-0.5) + 0.2 = 0.7 >= 0` nên `y_hat = 1`. Nếu nhãn thật `y = 0`, sai số `e = 0 - 1 = -1`; với `lr = 0.1`, `w` dịch thành `[0.3, -0.6]` và `b` thành `0.1`.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.array([2.0, 1.0])\nw = np.array([0.5, -0.5])\nb = 0.2\nz = np.dot(w, x) + b\ny_hat = 1 if z >= 0 else 0\ne = 0 - y_hat\nw_new = w + 0.1 * e * x\nb_new = b + 0.1 * e\nprint(round(z, 2), y_hat, w_new, round(b_new, 2))",
                  exampleOutput: "0.7 1 [ 0.3 -0.6] 0.1",
                  beginnerGotcha:
                        "Một Perceptron đơn chỉ vẽ được **1 đường thẳng** phân chia nên không giải được bài toán phi tuyến như **XOR** (cần ghép nhiều tầng ở bài sau). Đặt `lr` quá lớn cũng khiến trọng số nhảy quá đà và dao động không hội tụ.",
                  realWorldLink:
                        "Nền tảng trực giác cho lớp `nn.Linear` và quy trình cập nhật trọng số theo sai số trong PyTorch.",
            },
            {
                  id: "u-8-1-2",
                  unitCode: "8.1.2",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "torch.Tensor, .shape / .size() vs NumPy .size & Quy ước trục (B, C, H, W)",
                  signature:
                        "torch.zeros(shape) | t.shape | t.size() | t.size(0) | t.numel() | t.dtype",
                  meaning:
                        "**`torch.Tensor`** là cấu trúc mảng đa chiều cốt lõi của PyTorch (tương tự `ndarray` của NumPy nhưng hỗ trợ chạy trên GPU và tính đạo hàm tự động). Khác với NumPy nơi `.size` là thuộc tính trả về **tổng số phần tử**, trong PyTorch `t.size()` là **phương thức** (có dấu `()`) trả về kích thước từng chiều giống `.shape`, còn **`t.numel()`** mới trả về tổng số phần tử; `t.size(0)` lấy kích thước trục `0` (thường là số mẫu trong batch). Trong xử lý ảnh/phổ âm thanh 2D, PyTorch thường dùng thứ tự 4 chiều **`(B, C, H, W)`**: `B` (Batch — số mẫu), `C` (Channels — số kênh, vd `1` cho phổ Log-Mel hoặc `3` cho ảnh RGB), `H` (Height), `W` (Width).",
                  why: "Mọi tầng mạng PyTorch đều kiểm tra nghiêm ngặt số chiều, thứ tự trục `(B, C, H, W)` và kiểu dữ liệu `dtype` (`float32` cho đặc trưng, `int64` cho nhãn lớp).",
                  dataMechanism:
                        "Tạo batch `b = torch.zeros((2, 1, 128, 173))`: `b.shape` và `b.size()` đều là `torch.Size([2, 1, 128, 173])`; `b.size(0)` là `2` (batch size); `b.numel()` là `2 * 1 * 128 * 173 = 44288`; `b.dtype` mặc định là `torch.float32`.",
                  exampleFromNotebook:
                        'import torch\nb = torch.zeros((2, 1, 128, 173))\nprint("shape:", b.shape, "| size():", b.size(), "| size(0):", b.size(0), "| numel:", b.numel(), "| dtype:", b.dtype)',
                  exampleOutput:
                        "shape: torch.Size([2, 1, 128, 173]) | size(): torch.Size([2, 1, 128, 173]) | size(0): 2 | numel: 44288 | dtype: torch.float32",
                  beginnerGotcha:
                        "Gọi `t.size` thiếu cặp ngoặc `()` sẽ chỉ in ra `<built-in method size ...>` chứ không trả về kích thước (muốn tổng số phần tử như NumPy `.size` thì dùng `t.numel()`).",
                  realWorldLink:
                        "Mở khóa đọc kích thước batch `specs.size(0)` (`us` C25) và hiểu quy ước tensor 4D xuyên suốt các bài CNN.",
            },
            {
                  id: "u-8-1-2d",
                  unitCode: "8.1.2d",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "Tạo Tensor & Phép toán cơ bản (tensor, ones, randn, arange, sum, mean, argmax)",
                  signature:
                        "torch.tensor(...) | torch.ones(shape) | torch.randn(shape) | torch.arange(n) | .sum() | .mean() | .argmax()",
                  meaning:
                        "PyTorch cung cấp nhiều hàm khởi tạo Tensor nhanh: **`torch.tensor(data)`** chuyển `list` Python thành Tensor (tự suy ra kiểu số thực `float32` hoặc số nguyên `int64`, hoặc ép rõ qua `dtype=...`); **`torch.ones(shape)`** tạo Tensor toàn `1.0`; **`torch.randn(shape)`** sinh số thực ngẫu nhiên theo phân phối chuẩn (trung bình `0`, độ lệch chuẩn `1`, dùng nhiều để thử mô hình và khởi tạo trọng số); **`torch.arange(start, end)`** tạo dãy số nguyên liên tiếp giống `range` nhưng ở dạng Tensor. Các phép toán `+`, `*` trên hai Tensor cùng kích thước chạy **theo từng phần tử (element-wise)**, còn **`.sum()`**, **`.mean()`** gộp toàn bộ (hoặc theo trục `dim=...`) thành 1 giá trị, và **`.argmax()`** trả về chỉ số của phần tử lớn nhất.",
                  why: "Mọi ví dụ và bài toán huấn luyện đều cần tạo dữ liệu đầu vào, cộng trừ tensor theo phần tử và gộp giá trị bằng `.sum()`, `.mean()`, `.argmax()`.",
                  dataMechanism:
                        "`a = torch.tensor([1.0, 4.0, 2.0])` cộng với `torch.ones(3) * 2.0` (`[2.0, 2.0, 2.0]`) theo từng phần tử cho `s = [3.0, 6.0, 4.0]`; `s.sum()` là `13.0`, `s.mean()` là `4.33`, `s.argmax()` là chỉ số `1` (nơi chứa `6.0`); `torch.arange(0, 4)` cho `[0, 1, 2, 3]`; `torch.randn(2, 3)` cho tensor `(2, 3)`.",
                  exampleFromNotebook:
                        'import torch\na = torch.tensor([1.0, 4.0, 2.0])\no = torch.ones(3)\ntorch.manual_seed(0)\nr = torch.randn(2, 3)\nidx = torch.arange(0, 4)\ns = a + o * 2.0\nprint("sum:", s.sum().item(), "| mean:", round(s.mean().item(), 2), "| argmax:", s.argmax().item(), "| arange:", idx.tolist(), "| randn shape:", r.shape)',
                  exampleOutput:
                        "sum: 13.0 | mean: 4.33 | argmax: 1 | arange: [0, 1, 2, 3] | randn shape: torch.Size([2, 3])",
                  beginnerGotcha:
                        "`.mean()` chỉ chạy trên Tensor số thực (`float32`/`float16`), gọi `.mean()` trên Tensor số nguyên (`torch.arange(4)`) sẽ báo `RuntimeError: mean(): could not infer output dtype` — cần `.float().mean()` nếu muốn tính trung bình.",
                  realWorldLink:
                        "Cung cấp bộ khởi tạo và phép toán Tensor nền tảng dùng xuyên suốt trong MLP, CNN, Loss và Suy luận.",
            },
            {
                  id: "u-8-1-2a",
                  unitCode: "8.1.2a",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "Biến đổi chiều Tensor: .unsqueeze(0) & torch.flatten(x, 1)",
                  signature:
                        "t.unsqueeze(dim=0) | torch.flatten(x, start_dim=1)",
                  meaning:
                        "Một mẫu phổ âm thanh đơn lẻ thường có shape 3D `(C, H, W)`, nhưng nhiều tầng mạng (như tầng chuẩn hóa 2D) đòi đầu vào 4D có trục Batch `B` đứng đầu: **`t.unsqueeze(0)`** chèn thêm một trục kích thước `1` tại vị trí `0`, biến `(C, H, W)` thành `(1, C, H, W)` (1 batch gồm 1 mẫu). Ngược lại, trước khi đưa bản đồ đặc trưng nhiều chiều vào tầng tuyến tính, **`torch.flatten(x, 1)`** duỗi phẳng mọi trục từ vị trí `1` trở đi thành 1 vector duy nhất cho mỗi mẫu, **giữ nguyên** trục Batch `0`.",
                  why: "Giúp chuyển đổi mượt mà giữa biểu diễn 1 mẫu đơn lẻ → batch 4D và từ khối đặc trưng 4D → vector 2D `(B, F)` cho bộ phân loại.",
                  dataMechanism:
                        "1 phổ 3D `t` shape `(1, 128, 173)`: `t.unsqueeze(0)` chèn trục `1` ở đầu thành `(1, 1, 128, 173)` (4D). Với batch `B=2` mẫu `batch` shape `(2, 1, 128, 173)`: `torch.flatten(batch, 1)` giữ trục `0` (`2`) và gộp các trục `1, 2, 3` (`1 * 128 * 173 = 22144`) thành `(2, 22144)` (2D), còn quên số `1` (`torch.flatten(batch)`) sẽ gộp sạch thành 1D `(44288,)`.",
                  exampleFromNotebook:
                        'import torch\nt = torch.zeros((1, 128, 173))\nb1 = t.unsqueeze(0)\nbatch = torch.zeros((2, 1, 128, 173))\nflat = torch.flatten(batch, 1)\nflat_all = torch.flatten(batch)\nprint("3D->4D:", t.shape, "->", b1.shape, "| B=2 flatten(x,1):", flat.shape, "| flatten(x):", flat_all.shape)',
                  exampleOutput:
                        "3D->4D: torch.Size([1, 128, 173]) -> torch.Size([1, 1, 128, 173]) | B=2 flatten(x,1): torch.Size([2, 22144]) | flatten(x): torch.Size([44288])",
                  beginnerGotcha:
                        "Viết `torch.flatten(x)` thiếu số `1` (mặc định `start_dim=0`) sẽ duỗi sạch cả trục Batch thành vector 1D `(22144,)`, làm mất ranh giới từng mẫu trong batch!",
                  realWorldLink:
                        "Mở khóa thao tác shape trong `unsqueeze(0)` (`us` C9, C48) và `torch.flatten(x, 1)` (`us` C22).",
            },
            {
                  id: "u-8-1-2c",
                  unitCode: "8.1.2c",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "Thiết bị CUDA/CPU (.to(device)) & Thiết lập hỗ trợ tái lập thí nghiệm",
                  signature:
                        'torch.device("cuda" if ...) | .to(dev) | .cpu().numpy() | manual_seed_all(s) | cudnn.deterministic=True',
                  meaning:
                        '**`torch.device`** chọn nơi tính toán tensor (`"cuda"` trên GPU VRAM hoặc `"cpu"` trên RAM; `t.device.type` trả tên loại thiết bị). Gọi **`.to(device)`** để đưa mô hình và dữ liệu lên cùng thiết bị, và gọi **`.cpu().numpy()`** để chuyển tensor GPU về mảng NumPy.\nĐể tăng tính tái lập, cố định hạt giống `torch.manual_seed(seed)` / `torch.cuda.manual_seed_all(seed)`, bật **`torch.backends.cudnn.deterministic = True`** và tắt **`torch.backends.cudnn.benchmark = False`**.',
                  why: "Mạng sâu chạy trên CPU rất chậm, nhưng chạy trên GPU lại dễ lệch kết quả giữa các lần thử nếu không cố định seed và cấu hình `cuDNN`.",
                  dataMechanism:
                        'Nếu `torch.cuda.is_available()` là `True`, `dev` trỏ tới `"cuda"`; ngược lại là `"cpu"`. `torch.ones(2, 3).to(dev)` đặt tensor `(2, 3)` lên `dev`; sau đó `.cpu().numpy()` sao chép tensor về bộ nhớ CPU dưới dạng `ndarray` shape `(2, 3)`.',
                  exampleFromNotebook:
                        'import torch\ntorch.manual_seed(42)\nif torch.cuda.is_available():\n    torch.cuda.manual_seed_all(42)\n    print(torch.cuda.get_device_name(0), round(torch.cuda.get_device_properties(0).total_memory / 1e9, 2), "GB")\ntorch.backends.cudnn.deterministic = True\ntorch.backends.cudnn.benchmark = False\ndev = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nt = torch.ones(2, 3).to(dev)\nprint("device:", t.device.type, "| numpy:", t.cpu().numpy().shape)',
                  exampleOutput:
                        "device: cpu | numpy: (2, 3)  # Trên máy có GPU sẽ in thêm tên GPU + VRAM và device: cuda",
                  beginnerGotcha:
                        "Tensor và Model bắt buộc nằm **cùng thiết bị** (`RuntimeError: Expected all tensors to be on the same device` nếu quên `.to(dev)` ở 1 trong 2). Gọi `.numpy()` trực tiếp trên GPU Tensor cũng báo lỗi — phải `.cpu().numpy()` trước!",
                  advancedNote:
                        "Khi `cudnn.benchmark = True`, cuDNN chạy thử nhiều thuật toán ở lượt đầu để chọn thuật toán nhanh nhất cho kích thước input cố định nên dễ làm kết quả lệch nhẹ giữa các lần chạy. Các cờ `deterministic`/`manual_seed` hỗ trợ tái lập nhưng không bảo đảm giống hệt tuyệt đối qua mọi phần cứng/phiên bản/phép toán. Có thể kiểm tra tên và VRAM GPU qua `get_device_name(0)` và `get_device_properties(0).total_memory`.",
                  realWorldLink:
                        "Mở khóa thiết lập seed, kiểm tra GPU/VRAM và tái lập thí nghiệm (`us` C4).",
            },
            {
                  id: "u-8-1-2b",
                  unitCode: "8.1.2b",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "Mạng đa tầng (MLP), nn.Linear, nn.Sequential & Hàm kích hoạt phi tuyến (ReLU)",
                  signature:
                        "nn.Sequential(nn.Linear(in_f, hid), nn.ReLU(inplace=True), nn.Linear(hid, out))",
                  meaning:
                        "Để giải quyết bài toán phi tuyến mà 1 Perceptron không vẽ nổi đường thẳng chia cắt, ta xếp nhiều tầng **`nn.Linear(in_features, out_features)`** nối tiếp nhau thành **MLP (Multi-Layer Perceptron)**. Mỗi tầng `Linear` biến đổi trục cuối của đầu vào từ `in_features` thành `out_features` bằng `x @ W^T + b` (gồm `out_features` nơ-ron song song). Ta đóng gói chuỗi tầng đi thẳng bằng **`nn.Sequential`** (lớp chứa tự gọi lần lượt từng tầng theo thứ tự). Giữa các tầng `Linear` bắt buộc chèn hàm kích hoạt phi tuyến như **`nn.ReLU(z) = max(0, z)`** (giữ nguyên số dương, cắt mọi số âm về `0`).\nNgoài cách khởi tạo đối tượng lớp (`nn.ReLU()`, `nn.CrossEntropyLoss()`) để đặt trong `nn.Sequential` hay giữ trạng thái, PyTorch còn cung cấp **`import torch.nn.functional as F`** chứa phiên bản hàm thuần túy không tham số học như **`F.relu(x)`** và **`F.cross_entropy(logits, y)`** để gọi gọn ngay trong `forward()` hoặc biểu thức tính toán. Tham số **`inplace=True`** trong `nn.ReLU(inplace=True)` ghi đè trực tiếp lên tensor đầu vào thay vì cấp tensor mới (tiết kiệm RAM khi tensor gốc không dùng lại).",
                  why: "Nếu xếp nhiều tầng `nn.Linear` liên tiếp mà thiếu `ReLU`, tích của nhiều phép biến đổi tuyến tính vẫn suy biến thành đúng **1 phép tuyến tính duy nhất** (không tạo được đường cong ranh giới).",
                  dataMechanism:
                        "Đầu tiên, `nn.ReLU(inplace=True)` trên `[-2.0, 0.0, 3.0]` cắt số âm `-2.0` về `0.0` ngay trên chính tensor đó (`[0.0, 0.0, 3.0]`). Sau đó batch 4 mẫu `x` `(4, 256)` qua `Linear(256, 128) → ReLU → Linear(128, 10)` xuất ra `(4, 10)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nrelu = nn.ReLU(inplace=True)\nv = torch.tensor([-2.0, 0.0, 3.0])\nrelu(v)\nmlp = nn.Sequential(\n    nn.Linear(256, 128),\n    nn.ReLU(inplace=True),\n    nn.Linear(128, 10),\n)\nx = torch.randn(4, 256)\nout = mlp(x)\nprint("ReLU([-2, 0, 3]):", v.tolist(), "| Input:", x.shape, "-> Output:", out.shape)',
                  exampleOutput:
                        "ReLU([-2, 0, 3]): [0.0, 0.0, 3.0] | Input: torch.Size([4, 256]) -> Output: torch.Size([4, 10])",
                  beginnerGotcha:
                        "Truyền `inplace=True` ở `ReLU` giúp ghi đè trực tiếp lên tensor đầu vào để tiết kiệm RAM, nhưng sẽ gây lỗi khi tính đạo hàm nếu tensor đó còn được nhánh khác (như đường tắt ở ResNet) dùng lại nguyên gốc.",
                  realWorldLink:
                        "Nền tảng trực tiếp của khối `classifier` 2 tầng `Linear` trong `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-1-3",
                  unitCode: "8.1.3",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Logits vs Softmax & Hàm Mất mát phân loại đa lớp (nn.CrossEntropyLoss)",
                  signature:
                        "criterion = nn.CrossEntropyLoss() | loss = criterion(logits, labels) | probs = torch.softmax(logits, dim=1)",
                  meaning:
                        "Trong phân loại nhiều lớp (như 10 loại âm thanh), đầu ra thô của tầng `Linear` cuối là **logits** — các số thực bất kỳ từ $-\\infty$ đến $+\\infty$ (điểm số càng cao nghĩa là mạng càng nghiêng về lớp đó). Hàm **`torch.softmax(logits, dim=1)`** chuyển các logits trên trục lớp (`dim=1`, từng mẫu riêng biệt) thành phân phối xác suất thuộc `[0, 1]` có tổng bằng `1`. Để đo sai lệch khi huấn luyện, ta dùng **`nn.CrossEntropyLoss()`**: nó lấy `-log(xác suất lớp đúng)` nên phạt rất nặng khi xác suất cho đáp án đúng tiến về `0`. (Để đọc số thực Python từ tensor 1 phần tử như `loss`, gọi **`.item()`**.)",
                  why: "`nn.CrossEntropyLoss()` gộp sẵn `LogSoftmax + NLLLoss` bên trong nên tính đạo hàm ổn định số học hơn nhiều so với tự gọi `Softmax` rồi tính log rời: phép gộp dùng mẹo trừ `max(logits)` (log-sum-exp) để tránh `e^z` quá lớn gây tràn số `inf` và tránh `log(0)` sinh `-inf`/`NaN`.",
                  dataMechanism:
                        "`logits` shape `(2, 3)` (2 mẫu, 3 lớp) + `labels` kiểu `torch.long` (`int64`) shape `(2,)` chứa chỉ số lớp đúng (`[0, 1]`). `criterion(logits, labels)` trả về 1 tensor scalar (`loss = 0.1755`). Khi suy luận để đọc độ tự tin, mới gọi `torch.softmax(logits, dim=1)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nlogits = torch.tensor([[2.0, 0.5, -1.0], [0.1, 3.0, 0.2]])\nlabels = torch.tensor([0, 1], dtype=torch.long)\ncriterion = nn.CrossEntropyLoss()\nloss = criterion(logits, labels)\nprobs = torch.softmax(logits, dim=1)\nprint("loss:", round(loss.item(), 4))\nprint("probs:", probs.numpy().round(2))',
                  exampleOutput:
                        "loss: 0.1755\nprobs: [[0.79 0.18 0.04]\n [0.05 0.9  0.05]]",
                  beginnerGotcha:
                        "**Đặt `nn.Softmax` ở cuối `forward()` rồi truyền vào `nn.CrossEntropyLoss` là bug kinh điển** (bị lấy Softmax 2 lần làm suy giảm gradient). Nhãn `labels` đưa vào `CrossEntropyLoss` bắt buộc là số nguyên `torch.long` (`int64`) 1D `(B,)`, không phải one-hot hay `float`.",
                  realWorldLink:
                        "Mở khóa `criterion = nn.CrossEntropyLoss()` (`us` C28) và `torch.softmax(..., dim=1)` (`us` C48).",
            },
            {
                  id: "u-8-1-3b",
                  unitCode: "8.1.3b",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Hàm Mất mát Hồi quy (nn.MSELoss) & Phân loại Nhị phân (nn.BCEWithLogitsLoss)",
                  signature:
                        "nn.MSELoss()(preds, targets) | nn.BCEWithLogitsLoss()(logits_1d, y_float)",
                  meaning:
                        "**Hàm Mất mát (Loss Function)** là thước đo độ sai lệch giữa dự đoán của mô hình và đáp án thật; huấn luyện là quá trình kéo giá trị này xuống thấp nhất có thể. Ngoài `CrossEntropyLoss` cho đa lớp, có 2 hàm Loss nền tảng khác: **`nn.MSELoss()`** (Mean Squared Error — trung bình bình phương hiệu `(y_hat - y)^2`) dùng cho **hồi quy** dự đoán số thực liên tục (như giá nhà, nhiệt độ); **`nn.BCEWithLogitsLoss()`** dùng cho **phân loại nhị phân** (1 logit đầu ra cho mỗi mẫu): nó tự áp dụng hàm **Sigmoid** (`1 / (1 + e^-z)` để nén logit từ `(-∞, +∞)` về xác suất `(0, 1)`) rồi tính Binary Cross-Entropy.",
                  why: "Dùng sai hàm Loss khiến mạng học sai mục tiêu (vd dùng `MSELoss` cho phân loại khiến gradient yếu khi dự đoán sai hoàn toàn), còn `BCEWithLogitsLoss` ổn định số học hơn ghép `Sigmoid + BCELoss` rời vì nó tính trực tiếp bằng biến đổi `log-sum-exp` trên `logits` thô, tránh tình huống `Sigmoid` bão hòa về `0.0`/`1.0` làm `log(0)` sinh `-inf`/`NaN`.",
                  dataMechanism:
                        "`MSELoss` nhận `preds` và `targets` đều kiểu `float32` cùng shape (vd `(2,)`). `BCEWithLogitsLoss` nhận `logits` thô `float32` (chưa qua Sigmoid) và nhãn `y` kiểu **`float32`** (`0.0` hoặc `1.0`) cùng shape.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nmse = nn.MSELoss()\nprint("MSE:", mse(torch.tensor([2.5, 4.0]), torch.tensor([2.0, 5.0])).item())\nbce = nn.BCEWithLogitsLoss()\nlogits = torch.tensor([2.0, -2.0])\ny_bin = torch.tensor([1.0, 0.0])\nprint("BCE:", round(bce(logits, y_bin).item(), 4))',
                  exampleOutput: "MSE: 0.625\nBCE: 0.1269",
                  beginnerGotcha:
                        "Khác với `CrossEntropyLoss` đòi nhãn `torch.long` (`int64`) shape `(N,)`, **`BCEWithLogitsLoss` bắt buộc nhãn `y` phải là `float32`** (`0.0`, `1.0`) và **khớp chính xác shape với `logits`**: nếu mạng nhị phân kết thúc bằng `nn.Linear(h, 1)` ra shape `(N, 1)` mà nhãn `y` có shape `(N,)`, PyTorch sẽ báo `ValueError: Target size ... must be the same as input size ...` (cần `.squeeze(1)` logits hoặc `.unsqueeze(1)` nhãn).",
                  realWorldLink:
                        "Hoàn thiện bộ 3 hàm Loss cốt lõi: Hồi quy (`MSELoss`), Nhị phân (`BCEWithLogitsLoss`) và Đa lớp (`CrossEntropyLoss`).",
            },
            {
                  id: "u-8-1-4",
                  unitCode: "8.1.4",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Autograd & Backpropagation (requires_grad, backward, .grad, no_grad & .grad.zero_())",
                  signature:
                        "w = torch.tensor(..., requires_grad=True) → loss.backward() → w.grad → with torch.no_grad(): w -= lr * w.grad; w.grad.zero_()",
                  meaning:
                        "**Autograd** là bộ máy tính đạo hàm tự động của PyTorch. Khi một tensor tham số có **`requires_grad=True`**, mọi phép toán chạy xuôi từ nó được ghi lại thành một **đồ thị tính toán**. Khi gọi **`loss.backward()`** trên một **tensor scalar** (tensor chỉ gồm đúng 1 số, shape `()`), cơ chế **Backpropagation** (lan truyền ngược theo Quy tắc Dây chuyền — Chain Rule) đi ngược đồ thị để tính đạo hàm `∂loss/∂w` và cộng dồn vào thuộc tính **`w.grad`**. Để tự cập nhật `w` theo độ dốc mà không bị Autograd ghi nhầm phép trừ vào đồ thị, ta bọc trong **`with torch.no_grad():`** (tạm tắt theo dõi đạo hàm), rồi gọi **`w.grad.zero_()`** để xóa `w.grad` về `0.0` trước lượt tiếp theo (ở bài sau, `Optimizer` sẽ tự động hóa bước cập nhật và xóa gradient này cho toàn bộ mạng).",
                  why: "PyTorch chủ động cộng dồn gradient qua các lần `.backward()` (phục vụ kỹ thuật gom nhiều batch nhỏ). Nếu quên xóa gradient về `0`, đạo hàm các lượt trước chồng chất làm hướng cập nhật bị sai lệch hoàn toàn.",
                  dataMechanism:
                        "Với `w = 2.0` (`requires_grad=True`), `x_in = 3.0`, `y_true = 10.0`: `loss = (2*3 - 10)^2 = 16.0`. `loss.backward()` tính `∂loss/∂w = 2*(w*x_in - y_true)*x_in = 2*(-4)*3 = -24.0` lưu vào `w.grad`. Trong `with torch.no_grad():`, `w -= 0.05 * (-24.0)` dịch `w` từ `2.0` lên `3.2` (tiến sát nghiệm `10/3`), rồi `w.grad.zero_()` đưa `w.grad` về `0.0`.",
                  exampleFromNotebook:
                        'import torch\nw = torch.tensor(2.0, requires_grad=True)\nx_in = torch.tensor(3.0)\ny_true = torch.tensor(10.0)\nloss = (w * x_in - y_true) ** 2\nloss.backward()\nprint("loss:", loss.item(), "| w.grad:", w.grad.item())\nwith torch.no_grad():\n    w -= 0.05 * w.grad\nw.grad.zero_()\nprint("w after step:", round(w.item(), 2), "| w.grad after zero_:", w.grad.item())',
                  exampleOutput:
                        "loss: 16.0 | w.grad: -24.0\nw after step: 3.2 | w.grad after zero_: 0.0",
                  beginnerGotcha:
                        "Sửa trực tiếp `w -= 0.05 * w.grad` **ngoài** `with torch.no_grad():` sẽ báo `RuntimeError: a leaf Variable that requires grad is being used in an in-place operation`. Gọi `loss.backward()` khi `loss` còn nhiều phần tử (chưa `.mean()` hoặc `.sum()` thành scalar) cũng báo `RuntimeError: grad can be implicitly created only for scalar outputs`.",
                  realWorldLink:
                        "Cơ chế Autograd lõi đứng sau vòng lặp huấn luyện `train_one_epoch` (`us` C25).",
            },
            {
                  id: "u-8-1-4b",
                  unitCode: "8.1.4b",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Vòng lặp 5 bước Optimizer (zero_grad, step), SGD vs AdamW, weight_decay & param_groups",
                  signature:
                        'opt.zero_grad() → out = model(x) → loss = ... → loss.backward() → opt.step() | opt.param_groups[0]["lr"]',
                  meaning:
                        "**Optimizer** nhận `model.parameters()` để tự động hóa vòng lặp cập nhật trọng số qua **5 bước**: `opt.zero_grad()` → `out = model(x)` → `loss = ...` → `loss.backward()` → `opt.step()`.\n• **`SGD`**: cập nhật đều theo tốc độ học cố định `lr`. **`AdamW`**: tự điều chỉnh cỡ bước từng trọng số và tách riêng **`weight_decay`** giúp giảm overfitting. Đọc `lr` hiện tại qua `opt.param_groups[0][\"lr\"]`.\n• **Gradient Accumulation (Thiếu VRAM):** Nếu cần tích lũy đủ `accum_steps` mini-batch nhỏ trước khi cập nhật, chia `loss = loss / accum_steps`, gọi `loss.backward()` để `.grad` **cộng dồn**, rồi chỉ gọi `opt.step()` và `opt.zero_grad()` ở mỗi bước thứ `accum_steps`.",
                  why: "Tự động hóa cập nhật hàng triệu tham số, chọn đúng optimizer và đọc được `param_groups[0][\"lr\"]` để theo dõi lịch trình học.",
                  dataMechanism:
                        "Cùng điểm xuất phát `l_sgd` và `l_adam` (`lr=0.01`) trên `x = torch.ones(2, 4)`: sau 1 lượt `zero_grad() → forward → loss → backward() → step()`, `SGD` dịch tối đa `0.0133` (tỷ lệ thuận độ lớn gradient), còn `AdamW` chuẩn hóa theo lịch sử gradient nên dịch đồng đều gần đúng `0.01` (`lr`), và `opt_adam.param_groups[0][\"lr\"]` là `0.01`.",
                  exampleFromNotebook:
                        'import copy, torch, torch.nn as nn\ntorch.manual_seed(42)\nl_sgd = nn.Linear(4, 2)\nl_adam = copy.deepcopy(l_sgd)\nw0 = l_sgd.weight.detach().clone()\nopt_sgd = torch.optim.SGD(l_sgd.parameters(), lr=1e-2)\nopt_adam = torch.optim.AdamW(l_adam.parameters(), lr=1e-2, weight_decay=1e-4)\nx = torch.ones(2, 4)\nfor l, opt in [(l_sgd, opt_sgd), (l_adam, opt_adam)]:\n    opt.zero_grad()\n    ((l(x) - 1.0) ** 2).mean().backward()\n    opt.step()\nd_sgd = (l_sgd.weight - w0).abs().max().item()\nd_adam = (l_adam.weight - w0).abs().max().item()\nprint("SGD max delta:", round(d_sgd, 4), "| AdamW max delta:", round(d_adam, 4), "| lr:", opt_adam.param_groups[0]["lr"])',
                  exampleOutput:
                        "SGD max delta: 0.0133 | AdamW max delta: 0.01 | lr: 0.01",
                  beginnerGotcha:
                        "Quên `optimizer.zero_grad()` làm gradient cũ cộng dồn qua các batch; quên truyền `model.parameters()` báo `ValueError: optimizer got an empty parameter list`.",
                  advancedNote:
                        "Bên trong `AdamW`, bộ tối ưu duy trì trung bình trượt bậc 1 và bậc 2 của gradient để chuẩn hóa cỡ bước riêng cho từng tham số. Khi muốn sao lưu giá trị trọng số trước khi cập nhật để so sánh hoặc kiểm tra, dùng `.detach().clone()` để tách khỏi đồ thị Autograd.",
                  realWorldLink:
                        'Mở khóa vòng lặp 5 bước (`us` C25), `AdamW` & `optimizer.param_groups[0]["lr"]` (`us` C26).',
            },
            {
                  id: "u-8-1-4c",
                  unitCode: "8.1.4c",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Chống bùng nổ Gradient (torch.nn.utils.clip_grad_norm_)",
                  signature:
                        "loss.backward() → torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0) → optimizer.step()",
                  meaning:
                        "Trong mạng sâu hoặc khi gặp một batch nhiễu bất thường, độ lớn gradient có thể tăng vọt (exploding gradient) khiến `optimizer.step()` đẩy trọng số lệch quá xa và làm `loss` thành `NaN`. **`torch.nn.utils.clip_grad_norm_(parameters, max_norm)`** tính tổng **độ dài L2** (căn bậc hai tổng bình phương các phần tử, đo lẻ cho 1 tensor bằng `.norm()`) chung của toàn bộ các `.grad` trong `parameters`; nếu tổng norm vượt quá `max_norm`, nó nhân đồng loạt mọi `.grad` với tỷ lệ `max_norm / total_norm` để hướng đi giữ nguyên nhưng độ dài tổng bị chặn đúng ở `max_norm`.",
                  why: "Chặn đứng cú sốc gradient quá lớn trước khi trọng số bị hỏng, giúp quá trình huấn luyện ổn định hơn.",
                  dataMechanism:
                        "Sau `loss.backward()`, PyTorch tính tổng norm của **cả `weight.grad` lẫn `bias.grad`**: trong ví dụ, `orig_norm = 632.5 > 1.0`, nên mọi `.grad` được nhân với `1.0 / 632.5`. Khi đó tổng norm chung bằng đúng `1.0`, nên riêng `weight.grad.norm()` giảm xuống `0.8944 <= 1.0`, rồi `opt.step()` mới dùng gradient đã thu nhỏ này.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlayer = nn.Linear(4, 2)\nopt = torch.optim.AdamW(layer.parameters(), lr=1e-3)\nopt.zero_grad()\nloss = (layer(torch.ones(2, 4)) * 100).sum()\nloss.backward()\norig_norm = torch.nn.utils.clip_grad_norm_(layer.parameters(), max_norm=1.0)\nclipped_w_norm = layer.weight.grad.norm().item()\nopt.step()\nprint("orig:", round(float(orig_norm), 1), "-> weight grad norm:", round(clipped_w_norm, 4))',
                  exampleOutput: "orig: 632.5 -> weight grad norm: 0.8944",
                  beginnerGotcha:
                        "Đặt `clip_grad_norm_` **sau** `optimizer.step()` là hoàn toàn vô tác dụng vì trọng số đã bị cập nhật bởi gradient quá lớn mất rồi! Phải luôn đặt **sau `loss.backward()` và trước `optimizer.step()`**.",
                  realWorldLink:
                        "Kỹ thuật ổn định gradient chuẩn mực khi huấn luyện CNN sâu và RNN/LSTM.",
            },
            {
                  id: "u-8-1-5",
                  unitCode: "8.1.5",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Learning Rate Scheduler (StepLR, CosineAnnealingLR & ReduceLROnPlateau)",
                  signature:
                        'scheduler = lr_scheduler.ReduceLROnPlateau(opt, mode="min", factor=0.5, patience=3) | scheduler.step(val_loss)',
                  meaning:
                        '**Learning Rate Scheduler** tự động thay đổi tốc độ học `lr` qua các epoch: giai đoạn đầu thường cần `lr` đủ lớn để tiến nhanh, về sau cần `lr` nhỏ hơn để hạ cánh êm xuống vùng tối ưu. 3 chiến lược phổ biến gồm: **`StepLR`** (cứ sau `step_size` epoch lại nhân `lr` với `gamma`), **`CosineAnnealingLR`** (giảm mượt theo đường cong cosin trong `T_max` bước tới `eta_min`), và **`ReduceLROnPlateau`** (chỉ giảm `lr` bằng cách nhân với `factor` khi chỉ số theo dõi đi ngang không cải thiện: **`mode="min"`** coi chỉ số càng nhỏ càng tốt như `val_loss`, còn `mode="max"` dùng cho `accuracy`; **`patience`** là số epoch được phép không cải thiện trước khi giảm `lr` — ví dụ `patience=3` đợi hết 3 epoch không giảm mới cắt ở epoch không giảm thứ 4, còn `patience=0` giảm ngay khi lặp lại không giảm ở lần thứ 2).',
                  why: "Lịch giảm `lr` có thể giúp quá trình tối ưu bớt dao động khi gần hội tụ, nhưng mức cải thiện thực tế vẫn tùy thuộc dữ liệu, mô hình và siêu tham số.",
                  dataMechanism:
                        "Trong vòng lặp huấn luyện chuẩn, cập nhật trọng số bằng `optimizer.step()` trước, rồi gọi scheduler ở cuối mỗi epoch. `StepLR` và `CosineAnnealingLR` tự đếm epoch nên gọi `scheduler.step()` **không đối số**; `ReduceLROnPlateau` cần chỉ số validation nên gọi `scheduler.step(val_loss)` sau khi tính `val_loss`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nopt1 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nstep_sched = torch.optim.lr_scheduler.StepLR(opt1, step_size=2, gamma=0.5)\nopt2 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\ncos_sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt2, T_max=4, eta_min=1e-4)\nfor _ in range(2):\n    opt1.step(); step_sched.step()\n    opt2.step(); cos_sched.step()\nopt3 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nplat_sched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt3, mode="min", factor=0.5, patience=0)\nfor val_loss in [0.45, 0.45]:\n    opt3.step(); plat_sched.step(val_loss)\nprint("StepLR:", opt1.param_groups[0]["lr"], "| Cosine:", round(opt2.param_groups[0]["lr"], 6), "| Plateau:", opt3.param_groups[0]["lr"])',
                  exampleOutput: "StepLR: 0.0005 | Cosine: 0.00055 | Plateau: 0.0005",
                  beginnerGotcha:
                        "Gọi `scheduler.step()` của `StepLR`/`CosineAnnealingLR` **bên trong vòng lặp batch** thay vì cuối mỗi epoch làm `lr` tụt về `0` chỉ sau vài trăm batch! Gọi `ReduceLROnPlateau.step()` thiếu `val_loss` gây `TypeError`.",
                  realWorldLink:
                        "Mở khóa `optim.lr_scheduler.ReduceLROnPlateau` (`us` C26) và kết hợp thêm Warmup ở các bài toán lớn.",
            },
            {
                  id: "u-8-1-5b",
                  unitCode: "8.1.5b",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Khởi tạo Trọng số (torch.nn.init: xavier_uniform_ & kaiming_normal_)",
                  signature:
                        'nn.init.xavier_uniform_(m.weight) | nn.init.kaiming_normal_(m.weight, nonlinearity="relu")',
                  meaning:
                        "Trước khi huấn luyện, trọng số `W` phải được gán giá trị ngẫu nhiên hợp lý: nếu toàn bằng `0`, mọi nơ-ron giống hệt nhau nên không thể học đặc trưng riêng; nếu quá lớn hoặc quá nhỏ, độ phân tán tín hiệu (**phương sai**) qua nhiều tầng sẽ phình to thành `NaN` hoặc tắt lịm về `0`. **`torch.nn.init`** cung cấp hai chuẩn khởi tạo phổ biến: **`xavier_uniform_`** (Glorot) giữ ổn định phương sai cho tầng tuyến tính hoặc hàm kích hoạt đối xứng như `Tanh`/`Sigmoid`, còn **`kaiming_normal_`** (He) bù lại việc `ReLU` cắt bỏ một nửa giá trị âm nên rất hợp cho tầng `Linear` (hoặc tích chập ở bài sau) đi trước `ReLU`.",
                  why: "Khởi tạo đúng tỷ lệ theo số đầu vào giúp mạng sâu truyền tín hiệu và gradient ổn định ngay từ lượt chạy đầu tiên.",
                  dataMechanism:
                        "Các hàm có dấu gạch dưới `_` ở cuối (in-place) sửa trực tiếp `m.weight` theo phân phối có độ lệch chuẩn tỷ lệ nghịch với căn bậc hai của số kết nối đầu vào `fan_in` (và `fan_out` với Xavier). Trên cùng kích thước `nn.Linear(64, 64)`, `kaiming_normal_` với `nonlinearity=\"relu\"` có độ lệch chuẩn lớn hơn `xavier_uniform_` (`0.18` vs `0.126`) để bù phần năng lượng bị `ReLU` cắt âm.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlin_tanh = nn.Linear(64, 64)\nnn.init.xavier_uniform_(lin_tanh.weight)\nlin_relu = nn.Linear(64, 64)\nnn.init.kaiming_normal_(lin_relu.weight, nonlinearity="relu")\nprint("xavier std:", round(lin_tanh.weight.std().item(), 3), "| kaiming std:", round(lin_relu.weight.std().item(), 3))',
                  exampleOutput: "xavier std: 0.126 | kaiming std: 0.18",
                  beginnerGotcha:
                        "Khởi tạo mọi trọng số bằng hằng số `0` (`nn.init.zeros_(m.weight)`) gây **lỗi đối xứng (symmetry breaking failure)**: mọi nơ-ron trong cùng tầng nhận gradient giống hệt nhau và mãi mãi học cùng một thứ.",
                  realWorldLink:
                        "Chuẩn bị nền tảng khởi tạo trọng số ổn định cho kiến trúc CNN và ResNet sâu.",
            },
            {
                  id: "u-8-1-6",
                  unitCode: "8.1.6",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] Mixed Precision Training (torch.amp.autocast & GradScaler)",
                  signature:
                        'with torch.amp.autocast("cuda", enabled=use_cuda): ... | scaler.scale(loss).backward() → scaler.unscale_(opt) → scaler.step(opt) → scaler.update()',
                  meaning:
                        'Mặc định PyTorch dùng số thực 32-bit (`float32`), tốn nhiều VRAM. **Mixed Precision (AMP)** dùng **`torch.amp.autocast("cuda", enabled=use_cuda)`** để tự chọn độ chính xác 16-bit cho những phép toán được hỗ trợ trong khi giữ `float32` ở phép toán cần độ chính xác cao (tham số **`enabled=use_cuda`** cho phép viết chung 1 đoạn code: `True` bật AMP trên GPU, `False` tự động trở về `float32` an toàn trên máy chỉ có CPU); trọng số mô hình thường vẫn lưu ở `float32`. Tuy nhiên `float16` dễ bị **underflow** (gradient rất nhỏ bị làm tròn thành đúng `0.0` khiến trọng số ngừng học), vì vậy **`GradScaler`** phóng đại `loss` trước `backward()`, đưa về tỷ lệ thật qua `scaler.unscale_(opt)`, cập nhật trọng số qua `scaler.step(opt)`, rồi gọi **`scaler.update()`** để tự điều chỉnh hệ số phóng đại cho bước sau (tăng hệ số nếu nhiều bước liền ổn định, hoặc giảm một nửa và bỏ qua bước cập nhật nếu gặp tràn số `inf`/`NaN`). Riêng kiểu **`bfloat16`** giữ nguyên 8 bit mũ như `float32` (dải giá trị rộng tương đương, chỉ giảm độ mịn phần thập phân) nên ít bị underflow như `float16` và thường không cần `GradScaler`.',
                  why: "Có thể giảm bộ nhớ VRAM hoặc tăng tốc một số phép tính trên GPU tương thích; mức lợi ích phụ thuộc phần cứng, mô hình và batch size.",
                  dataMechanism:
                        '`with torch.amp.autocast("cuda"):` tính `out` ở nửa chính xác trên CUDA → `scaler.scale(loss).backward()` phóng đại gradient tránh về `0` → `scaler.unscale_(opt)` đưa gradient về tỷ lệ thật để `clip_grad_norm_` cắt đúng ngưỡng → `scaler.step(opt)` cập nhật và `scaler.update()` chỉnh hệ số phóng đại.',
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nuse_cuda = torch.cuda.is_available()\ndev = "cuda" if use_cuda else "cpu"\nscaler = torch.amp.GradScaler("cuda", enabled=use_cuda)\nmodel = nn.Linear(4, 2).to(dev)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nopt.zero_grad()\nwith torch.amp.autocast("cuda", enabled=use_cuda):\n    out = model(torch.randn(2, 4, device=dev))\n    loss = out.sum()\nscaler.scale(loss).backward()\nscaler.unscale_(opt)\ntorch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)\nscaler.step(opt)\nscaler.update()\nprint("use_cuda:", use_cuda, "| out.dtype:", out.dtype, "| loss.dtype:", loss.dtype)',
                  exampleOutput:
                        "use_cuda: True | out.dtype: torch.float16 | loss.dtype: torch.float32  # Trên máy chỉ có CPU: False | torch.float32 | torch.float32 (phép .sum() nâng kiểu loss lên float32)",
                  beginnerGotcha:
                        "Nếu dùng `clip_grad_norm_` cùng `GradScaler`, bắt buộc gọi **`scaler.unscale_(optimizer)` trước khi clip**, nếu không bạn đang cắt nhầm trên gradient bị phóng đại hàng nghìn lần!",
                  realWorldLink:
                        "Nâng cấp tự nhiên từ cache `float16` (`us` C13) sang tăng tốc huấn luyện GPU thực chiến.",
            },
            {
                  id: "u-8-2-1",
                  unitCode: "8.2.1",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "nn.Conv2d: Tích chập 2D (in_channels, out_channels, kernel_size, padding, stride)",
                  signature:
                        "nn.Conv2d(in_channels, out_channels, kernel_size=3, stride=1, padding=1)",
                  meaning:
                        "Nếu dùng `nn.Linear` cho ảnh hay phổ âm thanh 2D, ta phải duỗi phẳng toàn bộ điểm ảnh làm mất cấu trúc lân cận 2D và tạo quá nhiều tham số. **`nn.Conv2d(in_c, out_c, kernel_size, stride, padding)`** giải quyết bằng `out_c` **bộ lọc (kernel)** học được. Mỗi bộ lọc có kích thước `(in_c, k, k)` trượt từng bước `stride` trên toàn bộ mặt phẳng `(H, W)`: tại mỗi vị trí, nó nhân từng cặp phần tử tương ứng rồi cộng tất cả lại (cộng thêm bias nếu bật) để tạo 1 giá trị trong bản đồ đặc trưng đầu ra. Kích thước không gian đầu ra được tính theo công thức: **`H_out = floor((H + 2 * padding - kernel_size) / stride) + 1`** (tương tự cho `W_out`). Tham số **`padding=1`** với `kernel_size=3` thêm viền số `0` dày 1 ô quanh rìa để giữ nguyên `(H, W)` khi `stride=1`; còn tăng **`stride=2`** làm bước nhảy gấp đôi nên `(H, W)` giảm khoảng một nửa.",
                  why: "Tích chập chia sẻ cùng bộ lọc trên mọi vị trí không gian nên nhận diện được mẫu cục bộ (cạnh, họa tiết âm thanh) bất kể vị trí xuất hiện với số tham số rất gọn.",
                  dataMechanism:
                        "Với đầu vào `(2, 1, 128, 173)` (`B=2, in_c=1, H=128, W=173`): `padding=1, stride=1` cho `(128 + 2 - 3)//1 + 1 = 128`, `(173 + 2 - 3)//1 + 1 = 173` → `(2, 32, 128, 173)`; `padding=0, stride=1` cho `(128 - 3)//1 + 1 = 126` → `(2, 32, 126, 171)`; `padding=1, stride=2` cho `(128 + 2 - 3)//2 + 1 = 64`, `(173 + 2 - 3)//2 + 1 = 87` → `(2, 32, 64, 87)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nx = torch.randn(2, 1, 128, 173)\nc_keep = nn.Conv2d(1, 32, kernel_size=3, padding=1)\nc_nopad = nn.Conv2d(1, 32, kernel_size=3, padding=0)\nc_str2 = nn.Conv2d(1, 32, kernel_size=3, stride=2, padding=1)\nprint("keep:", c_keep(x).shape, "| nopad:", c_nopad(x).shape, "| stride2:", c_str2(x).shape)',
                  exampleOutput:
                        "keep: torch.Size([2, 32, 128, 173]) | nopad: torch.Size([2, 32, 126, 171]) | stride2: torch.Size([2, 32, 64, 87])",
                  beginnerGotcha:
                        "Ảnh phổ Log-Mel chỉ có **1 kênh** (`in_channels=1`), khác ảnh màu RGB cần `in_channels=3`. Truyền sai `in_channels` sẽ báo `RuntimeError: expected input to have N channels`.",
                  realWorldLink:
                        "Khối trích xuất đặc trưng không gian cốt lõi trong `ConvBlock` của `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-2-1b",
                  unitCode: "8.2.1b",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "nn.BatchNorm2d, bias=False & Ghép khối ConvBlock (Conv2d → BatchNorm2d → ReLU)",
                  signature:
                        "nn.Sequential(nn.Conv2d(in_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU(inplace=True))",
                  meaning:
                        "**`nn.BatchNorm2d(out_c)`** chuẩn hóa độc lập từng trong số `out_c` kênh: lúc `.train()`, tính trung bình/phương sai theo `(B, H, W)` của batch để đưa về `mean=0, std=1` rồi nhân hệ số `gamma` và cộng độ dịch `beta` học được (đồng thời tích lũy thống kê chạy dùng cho `.eval()`). Vì `BatchNorm2d` đã tự cộng `beta` sau khi trừ trung bình, `bias` của `Conv2d` ngay trước sẽ bị triệt tiêu nên đặt **`bias=False`** khi ghép `Conv2d → BatchNorm2d → ReLU` trong `nn.Sequential` (truy cập từng tầng con qua chỉ số như `block[0]`). Với dữ liệu vector/chuỗi hoặc batch rất nhỏ, PyTorch còn có **`nn.LayerNorm(d_model)`** chuẩn hóa theo từng mẫu riêng lẻ dọc trục đặc trưng cuối mà không phụ thuộc kích thước batch.",
                  why: "Tổ hợp `Conv2d(bias=False) → BatchNorm2d → ReLU` vừa loại bỏ tham số `bias` dư thừa vừa giúp tín hiệu qua nhiều tầng CNN ổn định hơn (dù không bảo đảm luôn hội tụ nhanh hơn cho mọi bài toán).",
                  dataMechanism:
                        "Batch `(4, 1, 32, 32)` đi qua `block[0]` (`Conv2d(bias=False)`, `block[0].bias` là `None`) ra `conv_out` có trung bình kênh 0 lệch khỏi `0` (`-1.43`); qua `block[1]` (`BatchNorm2d(32)`) chuẩn hóa lại từng kênh về `mean ≈ 0.0`, `std ≈ 1.0`; cuối cùng `block[2]` (`ReLU`) cắt giá trị âm, giữ shape `(4, 32, 32, 32)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nblock = nn.Sequential(\n    nn.Conv2d(1, 32, kernel_size=3, padding=1, bias=False),\n    nn.BatchNorm2d(32),\n    nn.ReLU(inplace=True),\n)\nx = torch.randn(4, 1, 32, 32) * 5.0 + 10.0\nconv_out = block[0](x)\nbn_out = block[1](conv_out)\nrelu_out = block[2](bn_out.clone())\nprint("out:", relu_out.shape, "| conv bias:", block[0].bias, "| before BN ch0 mean:", round(conv_out[:, 0].mean().item(), 2), "| after BN ch0 mean/std:", round(abs(bn_out[:, 0].mean().item()), 2), round(bn_out[:, 0].std(unbiased=False).item(), 2))',
                  exampleOutput:
                        "out: torch.Size([4, 32, 32, 32]) | conv bias: None | before BN ch0 mean: -1.43 | after BN ch0 mean/std: 0.0 1.0",
                  beginnerGotcha:
                        "`num_features` của `nn.BatchNorm2d(out_c)` bắt buộc khớp đúng với `out_channels` của `nn.Conv2d` đứng ngay trước nó (`32` với `32`), lệch nhau sẽ báo lỗi kích thước kênh.",
                  realWorldLink:
                        "Mở khóa trọn vẹn khối `ConvBlock` trong `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-2-2",
                  unitCode: "8.2.2",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Giảm kích thước không gian CNN: nn.MaxPool2d & nn.AdaptiveAvgPool2d",
                  signature:
                        "nn.MaxPool2d(kernel_size=2, stride=2) | nn.AdaptiveAvgPool2d((1, 1))",
                  meaning:
                        "Nếu giữ nguyên kích thước `(H, W)` lớn xuyên suốt mạng, bước duỗi phẳng sang `nn.Linear` sẽ tốn hàng chục nghìn chiều tính toán. **`nn.MaxPool2d(2, 2)`** chia mỗi kênh thành các ô `2×2` không chồng lấn và chỉ lấy **giá trị lớn nhất** mỗi ô (không có trọng số học), giúp giảm một nửa cả `H` và `W` để tóm tắt đặc trưng nổi bật và mở rộng vùng nhìn cho tầng sau. Ở cuối phần CNN, **`nn.AdaptiveAvgPool2d((1, 1))`** tự động tính cỡ cửa sổ để lấy trung bình toàn bộ `(H, W)` của mỗi kênh về đúng kích thước `1×1`.",
                  why: "Cắt giảm mạnh chi phí tính toán và đảm bảo dù ảnh/phổ đầu vào có `(H, W)` hơi khác nhau thì đầu ra trước `Linear` vẫn luôn cố định là `(B, C, 1, 1)`.",
                  dataMechanism:
                        "Hai input có `(H, W)` khác nhau: `(2, 64, 16, 20)` qua `MaxPool2d(2, 2)` thành `(2, 64, 8, 10)`, còn `(2, 64, 24, 30)` qua `MaxPool2d(2, 2)` thành `(2, 64, 12, 15)`. Sau đó cả hai qua `AdaptiveAvgPool2d((1, 1))` đều quy về đúng `(2, 64, 1, 1)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nmp = nn.MaxPool2d(2, 2)\ngap = nn.AdaptiveAvgPool2d((1, 1))\nx1 = torch.randn(2, 64, 16, 20)\nx2 = torch.randn(2, 64, 24, 30)\nprint("16x20 -> MaxPool:", mp(x1).shape, "-> GAP:", gap(mp(x1)).shape)\nprint("24x30 -> MaxPool:", mp(x2).shape, "-> GAP:", gap(mp(x2)).shape)',
                  exampleOutput:
                        "16x20 -> MaxPool: torch.Size([2, 64, 8, 10]) -> GAP: torch.Size([2, 64, 1, 1])\n24x30 -> MaxPool: torch.Size([2, 64, 12, 15]) -> GAP: torch.Size([2, 64, 1, 1])",
                  beginnerGotcha:
                        "`AdaptiveAvgPool2d((1, 1))` nhận tham số là **kích thước đầu ra mong muốn** `(1, 1)` chứ không phải kích thước cửa sổ như `MaxPool2d(2, 2)`.",
                  realWorldLink:
                        "Mở khóa `MaxPool2d` và `global_pool` trong `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-2-2a",
                  unitCode: "8.2.2a",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Regularization trong mạng nơ-ron: nn.Dropout vs nn.Dropout2d",
                  signature:
                        "nn.Dropout(p=0.3) | nn.Dropout2d(p=0.2)",
                  meaning:
                        "Mạng nhiều tham số dễ học thuộc lòng dữ liệu huấn luyện (overfitting). **`nn.Dropout(p)`** khi ở chế độ `.train()` sẽ tắt ngẫu nhiên từng phần tử rời rạc về `0` với xác suất `p` (đồng thời nhân các phần tử còn lại với `1/(1-p)` để tổng kỳ vọng không đổi), buộc các nơ-ron không ỷ lại lẫn nhau; khi `.eval()` nó tắt hoàn toàn và giữ nguyên mọi phần tử. Tuy nhiên với bản đồ đặc trưng 2D từ `Conv2d`, các pixel cạnh nhau mang thông tin gần giống nhau nên tắt lẻ từng pixel vẫn dễ bị bù lại bởi pixel hàng xóm; **`nn.Dropout2d(p)`** giải quyết bằng cách tắt ngẫu nhiên **nguyên cả 1 kênh `(H, W)`**.",
                  why: "Dùng `Dropout2d` cho đặc trưng 2D `(B, C, H, W)` và `Dropout` thường cho vector 2D `(B, F)` ở tầng `Linear` giúp chống học vẹt đúng bản chất dữ liệu.",
                  dataMechanism:
                        "Với `Dropout(0.5)` trên vector `(1, 6)` toàn `1.0` ở `.train()`: các phần tử bị tắt ngẫu nhiên về `0.0`, các phần tử giữ lại nhân `1/(1-0.5) = 2.0`. Với `Dropout2d(0.5)` trên `(1, 4, 3, 3)` ở `.train()`: tắt nguyên cả kênh `3×3` (1 kênh toàn `0`), còn ở `.eval()` `torch.equal(x2, y2_eval)` (hàm kiểm tra hai tensor trùng shape và bằng nhau chính xác từng phần tử) trả về `True`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\ndrop1d = nn.Dropout(p=0.5)\nv1 = torch.ones(1, 6)\ndrop1d.train()\nv1_train = drop1d(v1)\ndrop2d = nn.Dropout2d(p=0.5)\nx2 = torch.ones(1, 4, 3, 3)\ndrop2d.train()\ny2_train = drop2d(x2)\nzero_channels = sum(int(y2_train[0, c].sum().item() == 0) for c in range(4))\ndrop2d.eval()\ny2_eval = drop2d(x2)\nprint("Dropout train:", v1_train.tolist()[0], "| Dropout2d zeroed ch:", zero_channels, "| eval equal:", torch.equal(x2, y2_eval))',
                  exampleOutput:
                        "Dropout train: [2.0, 0.0, 0.0, 2.0, 2.0, 0.0] | Dropout2d zeroed ch: 1 | eval equal: True",
                  beginnerGotcha:
                        "Dùng `Dropout` thường lên bản đồ 2D kém hiệu quả hơn `Dropout2d` vì các pixel lân cận tương quan mạnh; ngược lại đưa tensor 2D `(B, F)` của `Linear` vào `Dropout2d` sẽ không tắt theo kênh 2D như ý định.",
                  realWorldLink:
                        "Mở khóa `Dropout2d` ở khối CNN và `Dropout` ở `classifier` của `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-2-2b",
                  unitCode: "8.2.2b",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Mạch UrbanSoundCNN Classifier & Đếm tham số (param.numel())",
                  signature:
                        "torch.flatten(x, 1) → Linear(256, 128) → ReLU → Dropout → Linear(128, 10) | sum(p.numel() ...)",
                  meaning:
                        "Sau `AdaptiveAvgPool2d((1, 1))`, tensor đặc trưng 4D có shape `(B, 256, 1, 1)`. Ta gọi `torch.flatten(x, 1)` để giữ trục Batch `B` và duỗi thành vector `(B, 256)`, rồi đưa qua khối phân loại `classifier` gồm `Linear(256, 128) → ReLU(inplace=True) → Dropout(0.3) → Linear(128, 10)` để ra `10` logits. Để đo dung lượng mô hình, ta duyệt `model.parameters()` (các tensor trọng số và bias) và cộng **`p.numel()`** với điều kiện `p.requires_grad` để đếm tổng số tham số có thể huấn luyện.",
                  why: "Nối trọn vẹn đầu ra bản đồ đặc trưng 2D sang vector phân loại đa lớp và kiểm soát quy mô tham số trước khi train.",
                  dataMechanism:
                        "`(4, 256, 1, 1)` → `torch.flatten(feat, 1)` → `(4, 256)` → `Linear(256, 128)` (`256*128 + 128 = 32896` tham số) → `ReLU` → `Dropout` → `Linear(128, 10)` (`128*10 + 10 = 1290` tham số) → `(4, 10)`. Tổng = `32896 + 1290 = 34186`.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclf = nn.Sequential(nn.Linear(256, 128), nn.ReLU(inplace=True), nn.Dropout(0.3), nn.Linear(128, 10))\nfeat = torch.randn(4, 256, 1, 1)\nlogits = clf(torch.flatten(feat, 1))\ntotal = sum(p.numel() for p in clf.parameters() if p.requires_grad)\nprint(logits.shape, total)",
                  exampleOutput: "torch.Size([4, 10]) 34186",
                  beginnerGotcha:
                        "Sai khớp `in_features` ở `Linear(256, 128)` (vd đổi số kênh khối CNN cuối sang `512` mà quên sửa `256`) gây `RuntimeError: mat1 and mat2 shapes cannot be multiplied`.",
                  realWorldLink:
                        "Mở khóa `classifier` (`us` C22) và đếm `sum(p.numel() ...)` (`us` C23).",
            },
            {
                  id: "u-8-2-2c",
                  unitCode: "8.2.2c",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Tự thiết kế kiến trúc tùy biến: Kế thừa nn.Module, super().__init__(), ModuleList / ModuleDict & forward()",
                  signature:
                        "class MyNet(nn.Module): super().__init__() | nn.ModuleList([...]) | nn.ModuleDict({...}) | def forward(self, x)",
                  meaning:
                        "`nn.Sequential` chỉ ghép được các tầng đi thẳng tuần tự `A → B → C`. Khi kiến trúc cần rẽ nhánh, cộng nối tắt, hoặc lặp số tầng linh hoạt, ta viết một lớp Python kế thừa **`nn.Module`**: trong `__init__` gọi **`super().__init__()`** trước tiên rồi gán các tầng con vào `self.*`; trong **`forward(self, x)`** mô tả cách dữ liệu chảy qua các tầng đó. Nếu cần lưu danh sách hoặc từ điển nhiều tầng con (như lặp 4 block bằng vòng `for`), bắt buộc bọc trong **`nn.ModuleList([...])`** hoặc **`nn.ModuleDict({...})`** thay vì `list`/`dict` Python thuần — nếu không PyTorch sẽ **không đăng ký** tham số vào `model.parameters()` và `.to(device)`! Khi sử dụng, ta gọi **`model(x)`** (không gọi trực tiếp `model.forward(x)`) để PyTorch chạy `forward` kèm các cơ chế quản lý như hook.",
                  why: "`super().__init__()` và `nn.ModuleList`/`ModuleDict` giúp sổ đăng ký nội bộ của `nn.Module` tự động thấy mọi tầng con cho `parameters()`, `.to(device)`, `.train()` và `state_dict()`.",
                  dataMechanism:
                        "`SkipNet(4, 2)` đăng ký 2 nhánh song song `self.fc` (`10` tham số) và `self.skip` (`10` tham số), đồng thời chứa thêm 1 tầng lặp bên trong `self.blocks = nn.ModuleList([nn.Linear(2, 2)])` (`6` tham số) → tổng `26` tham số đều được `net.parameters()` ghi nhận.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nclass SkipNet(nn.Module):\n    def __init__(self, in_f, out_f):\n        super().__init__()\n        self.fc = nn.Linear(in_f, out_f)\n        self.skip = nn.Linear(in_f, out_f)\n        self.blocks = nn.ModuleList([nn.Linear(out_f, out_f)])\n        self.act = nn.ReLU()\n    def forward(self, x):\n        h = self.act(self.fc(x) + self.skip(x))\n        for b in self.blocks:\n            h = b(h)\n        return h\nnet = SkipNet(4, 2)\nout = net(torch.randn(3, 4))\nprint("out:", out.shape, "| params:", sum(p.numel() for p in net.parameters()))',
                  exampleOutput: "out: torch.Size([3, 2]) | params: 26",
                  beginnerGotcha:
                        "Quên `super().__init__()` trong `__init__` sẽ nổ ngay `AttributeError: cannot assign module before Module.__init__() call` khi gán `self.fc = ...`! Ngoài ra, nếu nhét tầng vào Python `list` thường thay vì `nn.ModuleList`, PyTorch sẽ không thấy tham số của chúng.",
                  realWorldLink:
                        "Nền tảng bắt buộc để tự viết các kiến trúc thực chiến như `UrbanSoundCNN`, `ResidualBlock` và `LSTMClassifier`.",
            },
            {
                  id: "u-8-2-3",
                  unitCode: "8.2.3",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] Mạng Dư (ResidualBlock, Skip Connection & Conv2d 1×1 chiếu shape)",
                  signature:
                        "class ResidualBlock(nn.Module): return torch.relu(self.conv(x) + self.shortcut(x))",
                  meaning:
                        "Mạng rất sâu dễ khó tối ưu hơn; ở một số mạng, gradient truyền ngược về các tầng đầu bị nhỏ dần (**vanishing gradient**). **`ResidualBlock`** tách luồng thành nhánh chính `F(x) = self.conv(x)` và nhánh đường tắt `self.shortcut(x)`, rồi cộng theo từng phần tử **`F(x) + self.shortcut(x)`** trước khi qua `torch.relu`. Nếu shape không đổi (`stride == 1` và `in_c == out_c`), `self.shortcut` là `nn.Sequential()` (rỗng — cho `x` đi thẳng không đổi). Nếu `stride > 1` hoặc `in_c != out_c`, `self.shortcut` dùng **tích chập `1×1`** (`Conv2d(in_c, out_c, kernel_size=1, stride=stride, bias=False) + BatchNorm2d(out_c)`): tại mỗi vị trí điểm ảnh, bộ lọc `1×1` nhân cộng dọc theo toàn bộ `in_c` kênh (không trộn các ô lân cận) để đổi số kênh thành `out_c` và nhảy bước `stride` cho khớp `(H, W)` nhánh chính trước khi cộng.",
                  why: "Đường tắt cho tín hiệu và gradient có thêm lối truyền trực tiếp, thường giúp huấn luyện mạng sâu dễ hơn (hiệu quả cuối vẫn phụ thuộc dữ liệu và cách train).",
                  dataMechanism:
                        "Với input `(2, 32, 32, 32)`: `ResidualBlock(32, 32, stride=1)` giữ `shortcut` rỗng (`0` tầng con) và xuất `(2, 32, 32, 32)`; còn `ResidualBlock(32, 64, stride=2)` dùng `shortcut` gồm `Conv2d 1×1` + `BatchNorm2d` (`2` tầng con) để biến đổi đường tắt từ `(2, 32, 32, 32)` sang `(2, 64, 16, 16)` khớp với nhánh chính.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nclass ResidualBlock(nn.Module):\n    def __init__(self, in_c, out_c, stride=1):\n        super().__init__()\n        self.conv = nn.Sequential(\n            nn.Conv2d(in_c, out_c, 3, stride=stride, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU(inplace=True),\n            nn.Conv2d(out_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c),\n        )\n        self.shortcut = nn.Sequential() if (stride == 1 and in_c == out_c) else nn.Sequential(\n            nn.Conv2d(in_c, out_c, 1, stride=stride, bias=False), nn.BatchNorm2d(out_c)\n        )\n    def forward(self, x): return torch.relu(self.conv(x) + self.shortcut(x))\nb_same = ResidualBlock(32, 32, stride=1)\nb_down = ResidualBlock(32, 64, stride=2)\nx = torch.randn(2, 32, 32, 32)\nprint("stride=1:", b_same(x).shape, "shortcut layers:", len(b_same.shortcut), "| stride=2:", b_down(x).shape, "shortcut layers:", len(b_down.shortcut))',
                  exampleOutput:
                        "stride=1: torch.Size([2, 32, 32, 32]) shortcut layers: 0 | stride=2: torch.Size([2, 64, 16, 16]) shortcut layers: 2",
                  beginnerGotcha:
                        "Cộng thẳng `self.conv(x) + x` khi `out_c != in_c` hoặc `stride=2` mà thiếu nhánh `Conv2d(1×1)` sẽ nổ `RuntimeError` lệch kích thước giữa hai tensor!",
                  realWorldLink:
                        "Nền tảng tự cài đặt kiến trúc `ResNet` cho ảnh và phổ âm thanh.",
            },
            {
                  id: "u-8-2-3b",
                  unitCode: "8.2.3b",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] Transfer Learning (Đóng băng Backbone, requires_grad = False & Thay đầu phân loại)",
                  signature:
                        "for p in backbone.parameters(): p.requires_grad = False | AdamW([p for p in model.parameters() if p.requires_grad])",
                  meaning:
                        "**Transfer Learning (Học chuyển giao)** tận dụng một mạng đã huấn luyện sẵn trên tập dữ liệu lớn: giữ lại phần thân trích xuất đặc trưng (**backbone**) và chỉ thay tầng phân loại cuối (**head**) cho khớp số lớp mới. Ta **đóng băng** các trọng số backbone bằng `p.requires_grad = False` (Autograd không tính và không lưu gradient cho chúng), rồi lọc lấy các tham số mở khóa bằng list comprehension `[p for p in model.parameters() if p.requires_grad]` (hoặc `filter(lambda p: p.requires_grad, model.parameters())`) truyền vào Optimizer để chỉ cập nhật phần `head` mới.",
                  why: "Tận dụng được đặc trưng tổng quát đã học và giảm số tham số cần tối ưu; hiệu quả phụ thuộc mức độ tương đồng giữa dữ liệu gốc và bài toán mới.",
                  dataMechanism:
                        "`backbone` gồm `Linear(8, 16)` bị đặt `p.requires_grad = False` (0 tham số train), nối với `head = Linear(16, 3)` (`16*3 + 3 = 51` tham số mở khóa). Sau 1 bước `backward()` + `opt.step()`, `backbone[0].weight` giữ nguyên hoàn toàn (`backbone frozen: True`), còn `head.weight` đã thay đổi (`head updated: True`).",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nbackbone = nn.Sequential(nn.Linear(8, 16), nn.ReLU())\nfor p in backbone.parameters():\n    p.requires_grad = False\nhead = nn.Linear(16, 3)\nmodel = nn.Sequential(backbone, head)\nw_bb0 = backbone[0].weight.detach().clone()\nw_hd0 = head.weight.detach().clone()\ntrainable = [p for p in model.parameters() if p.requires_grad]\nopt = torch.optim.AdamW(trainable, lr=1e-2)\nopt.zero_grad()\nmodel(torch.randn(2, 8)).sum().backward()\nopt.step()\nprint("Trainable params:", sum(p.numel() for p in trainable), "| backbone frozen:", torch.equal(w_bb0, backbone[0].weight), "| head updated:", not torch.equal(w_hd0, head.weight))',
                  exampleOutput:
                        "Trainable params: 51 | backbone frozen: True | head updated: True",
                  beginnerGotcha:
                        "Khi đóng băng backbone chứa `BatchNorm`, nếu chỉ đặt `requires_grad = False` mà quên gọi `backbone.eval()`, các thống kê chạy trung bình/phương sai của `BatchNorm` vẫn bị ghi đè theo dữ liệu mới! Lưu ý mỗi đầu epoch khi gọi `model.train()`, PyTorch sẽ bật lại `training = True` cho toàn bộ nhánh con, nên phải gọi `backbone.eval()` ngay **sau** `model.train()`. Cũng đừng quên lọc `if p.requires_grad` khi truyền vào Optimizer.",
                  realWorldLink:
                        "Hiểu sâu cách lọc `p.requires_grad` (`us` C23) và ứng dụng mạng pre-trained thực chiến.",
            },
            {
                  id: "u-8-2-4",
                  unitCode: "8.2.4",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] nn.Embedding: Chuyển mã rời rạc (Token ID) thành Vector học được",
                  signature:
                        "nn.Embedding(num_embeddings, embedding_dim, padding_idx=0)",
                  meaning:
                        "Với văn bản hoặc chuỗi mã rời rạc (ID từ, mã danh mục), mô hình không thể coi số ID `42` là \"lớn gấp đôi\" ID `21`. **`nn.Embedding(num_embeddings, embedding_dim)`** là một bảng tra cứu trọng số học được có kích thước `(num_embeddings, embedding_dim)`: mỗi chỉ số nguyên `i` đi vào sẽ trích ra đúng vector hàng thứ `i` dài `embedding_dim` số thực. Tham số **`padding_idx=0`** khóa hàng `0` thành vector toàn số `0` và không cập nhật nó kể cả khi chạy `backward()`, dùng cho phần đệm chuỗi ngắn.",
                  why: "Biến chỉ số nguyên rời rạc thành vector liên tục có thể tối ưu bằng gradient, nơi các mã cùng ngữ cảnh tự dịch gần nhau trong không gian vector.",
                  dataMechanism:
                        "`ids` shape `(2, 5)` kiểu `torch.long` (`int64`) đi qua `nn.Embedding(50, 8, padding_idx=0)` → đầu ra `(2, 5, 8)`. Sau 1 bước `backward()` và trừ gradient lên `emb.weight`, hàng `0` (`padding_idx=0`) vẫn giữ nguyên tổng `0.0`, trong khi hàng `1` (token thật) đã thay đổi (`token 1 updated: True`).",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nemb = nn.Embedding(50, 8, padding_idx=0)\nids = torch.tensor([[1, 5, 9, 0, 0], [3, 7, 2, 4, 0]])\nw1_before = emb.weight[1].detach().clone()\ne = emb(ids)\ne.sum().backward()\nwith torch.no_grad():\n    emb.weight -= 0.1 * emb.weight.grad\nprint("ids:", ids.shape, ids.dtype, "-> emb:", e.shape, "| pad row sum:", emb.weight[0].abs().sum().item(), "| token 1 updated:", not torch.equal(w1_before, emb.weight[1]))',
                  exampleOutput:
                        "ids: torch.Size([2, 5]) torch.int64 -> emb: torch.Size([2, 5, 8]) | pad row sum: 0.0 | token 1 updated: True",
                  beginnerGotcha:
                        "Đưa tensor `float` vào `nn.Embedding` sẽ báo `RuntimeError: Expected tensor for argument #1 'indices' to have one of the following scalar types: Long, Int` (nên luôn dùng `torch.long`/`int64`). Ngoài ra, ID lớn hơn hoặc bằng `num_embeddings` sẽ gây `IndexError`.",
                  realWorldLink:
                        "Khối đầu vào chuẩn cho mọi mạng NLP và chuỗi sự kiện trong PyTorch.",
            },
            {
                  id: "u-8-2-4a",
                  unitCode: "8.2.4a",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] nn.Conv1d & .transpose(1, 2): Tích chập 1D trên dữ liệu chuỗi (B, C, T)",
                  signature:
                        "nn.Conv1d(in_C, out_C, kernel_size, padding=1) | x.transpose(1, 2)",
                  meaning:
                        "**`nn.Conv1d(in_C, out_C, kernel_size, padding)`** là phiên bản 1 chiều của `Conv2d`: thay vì trượt trên mặt phẳng `(H, W)`, bộ lọc trượt dọc theo 1 trục chuỗi/thời gian `T` để dò cụm mẫu ngắn (như cụm `k` từ liên tiếp hoặc đoạn sóng âm 1D). Điểm quan trọng nhất là quy ước trục: `nn.Embedding` xuất `(B, T, C)` (trục thời gian đứng trước, kênh đặc trưng đứng cuối), còn `nn.Conv1d` bắt buộc trục kênh `C` đứng ở vị trí `1`: **`(B, C, T)`**. Ta dùng **`.transpose(1, 2)`** để hoán đổi trục `1` và `2` trước khi đưa vào `Conv1d`.",
                  why: "Cho phép kết hợp `Embedding` (hoặc chuỗi cảm biến 1D) với tích chập 1D nhanh và nhẹ hơn mạng hồi quy trên các mẫu cục bộ ngắn.",
                  dataMechanism:
                        "Đầu ra `Embedding` `e` shape `(2, 5, 8)` (`B=2, T=5, C=8`) → `e.transpose(1, 2)` đổi thành `(2, 8, 5)` (`(B, C, T)`) → `Conv1d(8, 16, kernel_size=3, padding=1)` tạo 16 bộ lọc dài `3` giữ nguyên `T=5`, xuất `(2, 16, 5)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ne = torch.randn(2, 5, 8)\ne_bct = e.transpose(1, 2)\nconv1d = nn.Conv1d(8, 16, kernel_size=3, padding=1)\nc = conv1d(e_bct)\nprint("e (B,T,C):", e.shape, "-> transpose:", e_bct.shape, "-> conv1d:", c.shape)',
                  exampleOutput:
                        "e (B,T,C): torch.Size([2, 5, 8]) -> transpose: torch.Size([2, 8, 5]) -> conv1d: torch.Size([2, 16, 5])",
                  beginnerGotcha:
                        "Quên `.transpose(1, 2)` khi nối `Embedding` vào `Conv1d` khiến `Conv1d` hiểu nhầm độ dài câu `T=5` là số kênh `in_channels` và báo lỗi lệch kênh (hoặc chạy sai lặng lẽ nếu `T == in_channels`)!",
                  realWorldLink:
                        "Nền tảng xử lý văn bản bằng TextCNN và phân tích tín hiệu chuỗi thời gian 1D.",
            },
            {
                  id: "u-8-2-4b",
                  unitCode: "8.2.4b",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] Mạng Hồi quy LSTM (batch_first=True, (h_n, c_n)) & code LSTMClassifier",
                  signature:
                        "nn.LSTM(emb_dim, hidden_dim, batch_first=True) | outputs, (h_n, c_n) = self.lstm(x) → self.fc(h_n[-1])",
                  meaning:
                        "**`nn.LSTM`** (Long Short-Term Memory) đọc chuỗi lần lượt qua từng bước thời gian và dùng các cổng để điều tiết thông tin nào được giữ lại hoặc cập nhật. Nó trả về 2 phần: `outputs` (trạng thái ẩn ở mọi bước thời gian, shape `(B, T, hid_d)` khi bật `batch_first=True`) và bộ đôi trạng thái ở bước cuối `(h_n, c_n)`: **`h_n`** (hidden state cuối — biểu diễn đầu ra tóm tắt sau bước cuối cùng) và **`c_n`** (cell state cuối — thanh ghi trạng thái nội bộ truyền xuyên suốt qua các cổng quên/cập nhật; coi chúng là trí nhớ ngắn/dài hạn chỉ là trực giác giản lược, không bảo đảm LSTM nhớ được mọi phụ thuộc quá xa). Với **`batch_first=True`**, cả `h_n` lẫn `c_n` đều có shape `(num_layers, B, hid_d)`, nên **`h_n[-1]`** rút ra vector trạng thái cuối của lớp LSTM cuối cùng `(B, hid_d)` để đưa vào `nn.Linear` phân loại.",
                  why: "Khác với `Conv1d` chỉ quét cửa sổ cục bộ `k` bước, `LSTM` tích lũy ngữ cảnh tuần tự từ đầu đến cuối chuỗi theo thứ tự thời gian.",
                  dataMechanism:
                        "`ids` `(3, 10)` (`int64`) → `nn.Embedding(50, 16)` → `(3, 10, 16)` → `nn.LSTM(16, 32, batch_first=True)` trả `outputs` `(3, 10, 32)`, `h_n` `(1, 3, 32)` và `c_n` `(1, 3, 32)` → `h_n[-1]` `(3, 32)` → `nn.Linear(32, 4)` xuất logits `(3, 4)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nclass LSTMClassifier(nn.Module):\n    def __init__(self, vocab, emb_d, hid_d, n_cls):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb_d, padding_idx=0)\n        self.lstm = nn.LSTM(emb_d, hid_d, batch_first=True)\n        self.fc = nn.Linear(hid_d, n_cls)\n    def forward(self, ids):\n        outputs, (h_n, c_n) = self.lstm(self.emb(ids))\n        return outputs.shape, h_n.shape, c_n.shape, self.fc(h_n[-1]).shape\nprint(LSTMClassifier(50, 16, 32, 4)(torch.randint(0, 50, (3, 10))))',
                  exampleOutput:
                        "(torch.Size([3, 10, 32]), torch.Size([1, 3, 32]), torch.Size([1, 3, 32]), torch.Size([3, 4]))",
                  beginnerGotcha:
                        "Quên **`batch_first=True`** ở `nn.LSTM`/`nn.GRU` khiến PyTorch mặc định hiểu trục `0` là độ dài chuỗi `T` (`(T, B, D)`) gây sai lệch lặng lẽ không báo lỗi nếu `B` và `T` đều hợp lệ! Luôn nhớ `Conv1d` dùng `(B, C, T)` còn `LSTM(batch_first=True)` dùng `(B, T, D)`.",
                  realWorldLink:
                        "Hoàn thiện bộ kiến trúc Deep Learning thực chiến (`MLP`, `2D CNN`, `ResNet`, `1D CNN`, `Embedding + LSTM`).",
            },
            {
                  id: "u-8-3-1",
                  unitCode: "8.3.1",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Dataset (__len__, __getitem__) & DataLoader (batch_size, shuffle, num_workers, pin_memory, drop_last)",
                  signature:
                        "class MyDataset(Dataset): __len__, __getitem__ | DataLoader(ds, batch_size=32, shuffle=True, num_workers=0, pin_memory=False, drop_last=False)",
                  meaning:
                        "PyTorch tách việc đọc từng mẫu khỏi gom lô: **`Dataset`** chứa dữ liệu và buộc phải cài **`__len__()`** (trả tổng số mẫu) cùng **`__getitem__(idx)`** (trả 1 cặp `(x, y)`). **`DataLoader`** gọi `__getitem__` để gom `batch_size` mẫu thành một batch tensor:\n• **`shuffle`**: `True` ở `train` để xáo trộn mỗi epoch; `False` ở `val`/`test`.\n• **`num_workers`**: số tiến trình nền đọc dữ liệu (`0` = tiến trình chính, an toàn khi debug Windows/Jupyter; `2..4` tăng tốc I/O Linux).\n• **`pin_memory=True`**: ghim RAM trang cố định giúp chép batch sang GPU CUDA nhanh hơn.\n• **`drop_last=True`**: bỏ batch lẻ cuối khi `len(ds)` không chia hết `batch_size`, tránh batch cuối quá nhỏ gây lỗi/nhiễu với `BatchNorm`.",
                  why: "Bật `shuffle=True` ở tập `test` làm lệch thứ tự dự đoán so với bảng tên tệp gốc; tách `Dataset` và `DataLoader` cũng giúp chỉ nạp batch cần thiết vào RAM thay vì nạp toàn bộ dữ liệu lớn cùng lúc.",
                  dataMechanism:
                        "`ToyDataset` có 5 mẫu tensor `(3,)` mang giá trị chỉ số `0..4`. Với `shuffle=False`, `DataLoader(ds, batch_size=2, shuffle=False)` trả 3 lượt có shape `[(2, 3), (2, 3), (1, 3)]` (batch cuối chỉ còn 1 mẫu nên có cỡ `1`). Với `shuffle=True`, các chỉ số được xáo trộn thứ tự (`[[4, 0], [1, 2], [3]]`). `len(loader)` là `3` (số batch), còn `len(ds)` là `5` (số mẫu).",
                  exampleFromNotebook:
                        'import torch\nfrom torch.utils.data import Dataset, DataLoader\nclass ToyDataset(Dataset):\n    def __len__(self): return 5\n    def __getitem__(self, idx): return torch.full((3,), float(idx)), idx % 2\nds = ToyDataset()\ntorch.manual_seed(42)\nseq_shapes = [tuple(bx.shape) for bx, _ in DataLoader(ds, batch_size=2, shuffle=False)]\nshuf_idx = [bx[:, 0].int().tolist() for bx, _ in DataLoader(ds, batch_size=2, shuffle=True)]\nprint("shuffle=False shapes:", seq_shapes, "| shuffle=True idx:", shuf_idx, "| batches:", len(DataLoader(ds, batch_size=2)))',
                  exampleOutput:
                        "shuffle=False shapes: [(2, 3), (2, 3), (1, 3)] | shuffle=True idx: [[4, 0], [1, 2], [3]] | batches: 3",
                  beginnerGotcha:
                        "`len(loader)` trả về **số lượng batch**, còn `len(loader.dataset)` mới là **tổng số mẫu** — chia `epoch_loss` nhầm cho `len(loader)` khi đã cộng dồn loss nhân kích thước batch là lỗi rất hay gặp.",
                  advancedNote:
                        "Chi tiết lỗi `BatchNorm` với `drop_last=False`: ở `BatchNorm1d` với `(1, C)` hoặc `BatchNorm2d` sau pooling về `(1, C, 1, 1)`, chỉ còn đúng `1` phần tử mỗi kênh nên sẽ ném `ValueError: Expected more than 1 value per channel when training`; còn với `BatchNorm2d` trên ảnh `(1, C, H, W)` có `H×W > 1`, PyTorch vẫn chạy được nhưng thống kê từ 1 mẫu bị nhiễu.",
                  realWorldLink:
                        "Mở khóa `CachedUrbanSoundDataset`, `create_train_loader`, `create_eval_loaders` (`us` C16, C17).",
            },
            {
                  id: "u-8-3-1a",
                  unitCode: "8.3.1a",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Gom batch độ dài khác nhau: collate_fn & pad_sequence",
                  signature:
                        "DataLoader(ds, batch_size=2, collate_fn=pad_collate) | pad_sequence(xs, batch_first=True, padding_value=0.0)",
                  meaning:
                        "Mặc định `DataLoader` dùng `torch.stack` để xếp chồng các mẫu thành một tensor, nên sẽ báo lỗi ngay nếu các mẫu trong batch có độ dài khác nhau (như câu văn dài ngắn khác nhau hoặc đoạn âm thanh chưa cắt đều). Tham số **`collate_fn`** cho phép thay thế bước gom mặc định đó: `DataLoader` trao cho nó danh sách thô `[(x_0, y_0), (x_1, y_1), ...]` vừa lấy từ `__getitem__`, và hàm này dùng **`pad_sequence(..., batch_first=True, padding_value=0.0)`** đệm thêm `0.0` (có thể đổi `padding_value` sang giá trị khác như ID đệm riêng) vào đuôi mẫu ngắn cho bằng đúng mẫu dài nhất trong batch.",
                  why: "Cho phép huấn luyện theo batch trên dữ liệu chuỗi/âm thanh có độ dài thay đổi mà không phải cắt xén thô cứng toàn bộ tập dữ liệu từ trước.",
                  dataMechanism:
                        "`batch` gồm 2 mẫu dài `3` và `5`: `xs, ys = zip(*batch)` tách riêng danh sách chuỗi và nhãn; `pad_sequence(xs, batch_first=True, padding_value=0.0)` tìm độ dài lớn nhất (`5`) và đệm `0.0` vào đuôi mẫu dài `3` thành tensor `(2, 5)`, rồi `torch.tensor(ys)` thành `(2,)`.",
                  exampleFromNotebook:
                        'import torch\nfrom torch.utils.data import DataLoader\nfrom torch.nn.utils.rnn import pad_sequence\ndef pad_collate(batch):\n    xs, ys = zip(*batch)\n    return pad_sequence(xs, batch_first=True, padding_value=0.0), torch.tensor(ys)\nvar_ds = [(torch.ones(3), 0), (torch.ones(5), 1)]\npx, py = next(iter(DataLoader(var_ds, batch_size=2, collate_fn=pad_collate)))\nprint(px.shape, py.shape, "\\n", px)',
                  exampleOutput:
                        "torch.Size([2, 5]) torch.Size([2]) \n tensor([[1., 1., 1., 0., 0.],\n        [1., 1., 1., 1., 1.]])",
                  beginnerGotcha:
                        "Quên `batch_first=True` trong `pad_sequence` khiến tensor đệm bị xuất theo shape `(T_max, B)` thay vì `(B, T_max)` — sai khớp ngay nếu `py` có chiều đầu là `B`!",
                  realWorldLink:
                        "Mở khóa xử lý chuỗi/audio độ dài biến thiên với `DataLoader` thực chiến.",
            },
            {
                  id: "u-8-3-1b",
                  unitCode: "8.3.1b",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Chế độ model.train() vs model.eval() + torch.no_grad()",
                  signature:
                        "model.train() | model.eval() + @torch.no_grad() / with torch.no_grad():",
                  meaning:
                        "Hai lớp `Dropout` và `BatchNorm` hoạt động khác nhau lúc học và lúc kiểm thử: **`model.train()`** bật chế độ học (`Dropout` tắt ngẫu nhiên phần tử; `BatchNorm` chuẩn hóa bằng trung bình/phương sai của chính batch hiện tại và cập nhật thống kê tích lũy). **`model.eval()`** chuyển sang chế độ đánh giá (`Dropout` tắt hoàn toàn; `BatchNorm` dùng thống kê tích lũy đã học). Riêng **`torch.no_grad()`** tắt việc xây dựng đồ thị đạo hàm Autograd để tiết kiệm VRAM và tăng tốc.",
                  why: "Quên `model.eval()` khiến kết quả đánh giá dao động ngẫu nhiên theo Dropout; quên `torch.no_grad()` làm tốn VRAM và chậm gấp nhiều lần dù không gọi `.backward()`.",
                  dataMechanism:
                        "Đối chiếu hai chế độ bằng **`torch.allclose(a, b)`** (kiểm tra mọi phần tử gần bằng nhau trong sai số số thực nhỏ): ở `m.train()`, `Dropout(0.5)` tắt ngẫu nhiên khác nhau ở mỗi lượt nên `torch.allclose(t1, t2)` là `False`; khi gọi hàm đánh giá gắn decorator `@torch.no_grad()` kết hợp `m.eval()`, Dropout tắt hoàn toàn (`torch.allclose(e1, e2)` là `True`) và `e1.requires_grad` là `False`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nm = nn.Sequential(nn.Linear(4, 2), nn.Dropout(0.5))\nx = torch.ones(2, 4)\nm.train()\nt1, t2 = m(x), m(x)\n@torch.no_grad()\ndef predict_eval(mod, x_in):\n    mod.eval()\n    return mod(x_in), mod(x_in)\ne1, e2 = predict_eval(m, x)\nprint("train same:", torch.allclose(t1, t2), "| eval same:", torch.allclose(e1, e2), "| requires_grad:", e1.requires_grad)',
                  exampleOutput:
                        "train same: False | eval same: True | requires_grad: False",
                  beginnerGotcha:
                        "`model.eval()` **không tự tắt Autograd**, vẫn phải bọc `@torch.no_grad()` hoặc `with torch.no_grad():` khi đánh giá. Ngược lại, `@torch.no_grad()` cũng không tự tắt `Dropout`/`BatchNorm` nếu quên `model.eval()`.",
                  realWorldLink:
                        "Mở khóa `train_one_epoch` và `evaluate_model` (`us` C25).",
            },
            {
                  id: "u-8-3-2",
                  unitCode: "8.3.2",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Lưu & Resume Checkpoint Đầy đủ (state_dict, optimizer, scheduler, epoch)",
                  signature:
                        'torch.save({"epoch": e, "model": ..., "opt": ..., "scheduler": ..., "best_val_loss": ...}, path) | load_state_dict(...)',
                  meaning:
                        "**`model.state_dict()`** là từ điển ánh xạ tên từng tầng sang tensor trọng số/trạng thái của nó (ưu tiên lưu `state_dict()` thay vì `torch.save(model)` toàn bộ đối tượng để tránh phụ thuộc đường dẫn mã nguồn Python). Nếu chỉ cần suy luận, lưu riêng `model.state_dict()` là đủ. Để **tiếp tục huấn luyện (resume)** gần đúng khi phiên chạy bị ngắt, cần đóng gói thêm `epoch`, `optimizer.state_dict()` (bộ đệm moment của `AdamW`), `scheduler.state_dict()` (tiến độ `lr`) và `best_val_loss`. Khi nạp lại bằng `torch.load(path, map_location=DEVICE)`, `map_location` chuyển vị trí thiết bị của tensor trước khi gọi `.load_state_dict(...)` (muốn tái hiện chính xác từng batch còn cần lưu thêm trạng thái bộ sinh số ngẫu nhiên và sampler).",
                  why: "Giúp khôi phục trạng thái mô hình, bộ tối ưu và lịch `lr` sau khi phiên GPU (Colab/Kaggle) bị ngắt thay vì phải train lại từ epoch `1`.",
                  dataMechanism:
                        'Ví dụ chạy 1 bước `opt.step()` và `sched.step(0.42)` để `opt` có dữ liệu moment (`state` gồm `2` mục cho `weight` và `bias`), rồi dùng `io.BytesIO()` làm tệp `.pt` ảo trong RAM (`buf.seek(0)` tua con trỏ về đầu trước khi đọc lại) để `torch.save` và `torch.load(buf, map_location="cpu")` khôi phục cả `model`, `opt`, `sched` và `start_epoch = ckpt["epoch"] + 1 = 6`.',
                  exampleFromNotebook:
                        'import io, torch, torch.nn as nn\ntorch.manual_seed(0)\nm = nn.Linear(4, 2)\nopt = torch.optim.AdamW(m.parameters(), lr=1e-3)\nsched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt, mode="min")\nopt.zero_grad(); m(torch.ones(2, 4)).sum().backward(); opt.step(); sched.step(0.42)\nbuf = io.BytesIO()  # tệp checkpoint ảo trong RAM\ntorch.save({"epoch": 5, "model": m.state_dict(), "opt": opt.state_dict(), "scheduler": sched.state_dict(), "best_val_loss": 0.42}, buf)\nbuf.seek(0)  # tua con trỏ về đầu để đọc\nckpt = torch.load(buf, map_location="cpu", weights_only=True)\nm.load_state_dict(ckpt["model"]); opt.load_state_dict(ckpt["opt"]); sched.load_state_dict(ckpt["scheduler"])\nprint("resume epoch:", ckpt["epoch"] + 1, "| opt state keys:", len(opt.state_dict()["state"]), "| sched best:", sched.best, "| model keys:", list(ckpt["model"].keys()))',
                  exampleOutput:
                        "resume epoch: 6 | opt state keys: 2 | sched best: 0.42 | model keys: ['weight', 'bias']",
                  beginnerGotcha:
                        "Nạp checkpoint lưu từ GPU sang máy chỉ có CPU mà quên `map_location=DEVICE` sẽ nổ `RuntimeError: Attempting to deserialize object on a CUDA device`. Từ PyTorch 2.6+, `torch.load` mặc định `weights_only=True` (an toàn cho `state_dict` và dict số cơ bản; nếu lưu object tùy chỉnh có thể cần xử lý phù hợp).",
                  realWorldLink:
                        "Mở khóa `torch.save` & `load_state_dict(..., map_location=DEVICE)` (`us` C26).",
            },
            {
                  id: "u-7-1-3b",
                  unitCode: "8.3.2c",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "SpecAugment trên phổ 2D & Bảo vệ Tensor bằng .clone()",
                  signature:
                        "aug = spec.clone(); aug[:, f0:f0+w, :] = 0.0; aug[:, :, t0:t0+w] = 0.0",
                  meaning: "Với ảnh phổ đầu vào cho 2D CNN có dạng `(1, 128, 173)` (1 kênh × 128 dải Mel × 173 khung thời gian), **SpecAugment** tăng cường dữ liệu trực tiếp trên tập `train` bằng cách che khuất ngẫu nhiên một băng tần số `aug[:, f0:f0+w, :] = 0.0` (mất một đoạn cao độ suốt cả clip) hoặc một khoảng thời gian `aug[:, :, t0:t0+w] = 0.0` (mất một khoảnh khắc ở mọi tần số). Vì phổ đã chuẩn hóa Z-score có trung bình bằng `0.0`, gán `0.0` thay thế dải đó bằng mức trung tính, ép CNN suy luận từ ngữ cảnh xung quanh. Do phép gán `aug = spec` trong Python/PyTorch chỉ tạo thêm tên trỏ vào cùng vùng nhớ, ta phải gọi `aug = spec.clone()` để cấp phát bản sao độc lập trước khi gán `0.0`.",
                  why: "Chống overfitting ngay trên tensor phổ 2D với chi phí tính toán gần như bằng không mà vẫn bảo toàn dữ liệu cache gốc.",
                  dataMechanism:
                        "`spec (1, 128, 173)` → `aug = spec.clone()` tách vùng nhớ mới → che dải tần `[:, 20:35, :] = 0.0` và dải thời gian `[:, :, 50:70] = 0.0` trên `aug`, còn `spec` giữ nguyên.",
                  exampleFromNotebook:
                        'import torch\nspec = torch.ones((1, 128, 173))\naug = spec.clone()\naug[:, 20:35, :] = 0.0\naug[:, :, 50:70] = 0.0\nprint("Orig freq sum:", float(spec[:, 20:35, :].sum()), "| Aug freq sum:", float(aug[:, 20:35, :].sum()), "| Aug time sum:", float(aug[:, :, 50:70].sum()))',
                  exampleOutput:
                        "Orig freq sum: 2595.0 | Aug freq sum: 0.0 | Aug time sum: 0.0",
                  beginnerGotcha:
                        "Quên `.clone()` mà gán thẳng `spec[:, 20:35, :] = 0.0` sẽ sửa tại chỗ lên bản cache trong RAM, khiến ảnh phổ gốc bị xóa dần qua từng epoch.",
                  realWorldLink: "Mở khóa hàm `spec_augment` (`us` C11).",
            },
            {
                  id: "u-7-1-3c",
                  unitCode: "8.3.2d",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Lưu trữ Cache float16 (.half()) & Nạp lại .float()",
                  signature:
                        "torch.save(spec.half(), cache_path) | spec = torch.load(cache_path).float()",
                  meaning: "Trong lúc huấn luyện, mô hình duyệt qua toàn bộ dữ liệu nhiều vòng (**epoch**); nếu mỗi epoch lại đọc `.wav` và tính lại STFT/Mel thì CPU sẽ nghẽn cổ chai trong khi GPU chờ. Ta chỉ cần tính phổ một lần rồi lưu tensor ra tệp `.pt` bằng `torch.save(...)`. Số thực mặc định `float32` tốn `4 bytes` (32 bit, chính xác ~7 chữ số), còn `float16` (`.half()`) chỉ tốn `2 bytes` (16 bit, chính xác ~3–4 chữ số); vì phổ sau Z-score chủ yếu nằm quanh `[-5, +5]`, chuyển sang `float16` **giảm 50% dung lượng lưu trữ** mà không mất chi tiết quan trọng. Khi nạp tệp `.pt` vào mô hình PyTorch đang dùng trọng số `float32`, gọi `.float()` để đổi ngược lại.",
                  why: "Cắt một nửa dung lượng lưu cache `.pt` và loại bỏ bước đọc/biến đổi `.wav` lặp lại ở mỗi epoch.",
                  dataMechanism:
                        "`spec float32 (128, 173)` (`88576` B) → `.half()` thành `float16` (`44288` B) → `torch.save` ra `.pt` (trong ví dụ dùng `io.BytesIO` + `seek(0)` giả lập tệp `.pt` trong RAM) → `torch.load(..., weights_only=True).float()` khôi phục `float32`.",
                  exampleFromNotebook:
                        'import io, torch\nspec = torch.randn((128, 173), dtype=torch.float32)\nbuf = io.BytesIO()  # tệp .pt ảo trong RAM\ntorch.save(spec.half(), buf)\nbuf.seek(0)\nrestored = torch.load(buf, weights_only=True).float()\nprint("Orig:", spec.dtype, spec.nbytes, "B | Half:", spec.half().dtype, spec.half().nbytes, "B | Restored:", restored.dtype)',
                  exampleOutput:
                        "Orig: torch.float32 88576 B | Half: torch.float16 44288 B | Restored: torch.float32",
                  beginnerGotcha:
                        "Nạp tensor `float16` từ cache rồi đưa thẳng vào mạng PyTorch dùng trọng số `float32` mà quên `.float()` sẽ gây lỗi `RuntimeError: expected scalar type Float but found Half`.",
                  realWorldLink:
                        "Mở khóa `build_feature_cache` và bước `.half()` / `.float()` (`us` C13, C14).",
            },
            {
                  id: "u-8-3-2b",
                  unitCode: "8.3.2b",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "[Mở rộng] PyTorch Hooks (register_forward_hook & handle.remove())",
                  signature:
                        "handle = layer.register_forward_hook(fn) → handle.remove()",
                  meaning:
                        "**Hook** là hàm callback gắn vào một tầng cụ thể của mạng, giúp PyTorch tự động gọi hàm đó mỗi khi dữ liệu đi qua tầng ấy. **`layer.register_forward_hook(fn)`** đăng ký hàm `fn(module, input, output)` (bắt buộc nhận đủ 3 đối số: tầng, đầu vào, đầu ra) để đọc lại tensor trung gian khi chạy xuôi mà không cần sửa mã nguồn lớp `nn.Module`. Lệnh này trả về một `handle` để tháo hook bằng **`handle.remove()`** khi dùng xong.",
                  why: "Cho phép trích xuất đặc trưng trung gian từ mô hình có sẵn (như ResNet) hoặc kiểm tra giá trị kích hoạt nội bộ mà không sửa cấu trúc lớp.",
                  dataMechanism:
                        "Gắn hook vào `m[0]` (`Linear(4, 3)`): khi gọi `m(x)` lần 1, ngay sau `m[0]` chạy xong, hook gọi `.detach().shape` (ngắt khỏi đồ thị đạo hàm để tránh giữ bộ nhớ) và thêm `torch.Size([2, 3])` vào `captured`. Sau `handle.remove()`, lượt chạy lần 2 không còn kích hoạt hook nên `len(captured)` vẫn bằng `1`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nm = nn.Sequential(nn.Linear(4, 3), nn.ReLU())\ncaptured = []\nhandle = m[0].register_forward_hook(lambda mod, inp, out: captured.append(out.detach().shape))\n_ = m(torch.randn(2, 4))\nhandle.remove()\n_ = m(torch.randn(2, 4))\nprint("Captured count:", len(captured), "| shape:", captured)',
                  exampleOutput:
                        "Captured count: 1 | shape: [torch.Size([2, 3])]",
                  beginnerGotcha:
                        "Gắn hook xong quên gọi **`handle.remove()`** làm hàm nghe lén tiếp tục chạy ngầm ở mọi lượt forward sau và tích lũy tensor gây rò rỉ VRAM (memory leak)!",
                  realWorldLink:
                        "Kỹ thuật trích xuất đặc trưng trung gian và debug tensor trong PyTorch nâng cao.",
            },
            {
                  id: "u-8-3-3",
                  unitCode: "8.3.3",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Suy luận 1 mẫu (predict_audio_file: unsqueeze(0), softmax & Top-K)",
                  signature:
                        "spec.unsqueeze(0).to(DEVICE) → with torch.no_grad(): torch.softmax(model(x), dim=1)[0].cpu().numpy()",
                  meaning:
                        "Khi suy luận **1 tệp âm thanh hoặc 1 ảnh đơn lẻ**, ta không có `DataLoader` tự gom batch. Quy trình chuẩn gồm 4 bước: (1) gọi `model.eval()`; (2) lấy tensor phổ 3D `(1, 128, 173)` rồi gọi **`.unsqueeze(0)`** thêm trục `Batch = 1` thành 4D `(1, 1, 128, 173)` và chuyển **`.to(dev)`** để cùng thiết bị với mô hình; (3) bọc trong `with torch.no_grad():` đưa qua `model(...)`; (4) dùng **`torch.softmax(logits, dim=1)[0].cpu().numpy()`** để lấy vector xác suất 1D trên CPU rồi rút **Top-K** bằng `np.argsort(probs)[::-1][:K]` (`np.argsort` trả chỉ số sắp tăng dần, `[::-1]` đảo ngược thành giảm dần để xác suất lớn nhất đứng đầu, `[:K]` cắt lấy `K` lớp đầu).",
                  why: "Đảm bảo đầu vào đơn lẻ khớp đúng 4 chiều `(B, C, H, W)` mà `Conv2d → BatchNorm2d` yêu cầu, cùng thiết bị với mô hình, và chuyển xác suất về CPU/NumPy để hiển thị.",
                  dataMechanism:
                        "1 phổ 3D `(1, 128, 173)` → `.unsqueeze(0).to(dev)` → `(1, 1, 128, 173)` trên `dev` → qua `mini_cnn` `(Conv2d(1, 4) → BatchNorm2d(4) → AdaptiveAvgPool2d((1, 1)))` thành `(1, 4, 1, 1)` → `torch.flatten(..., 1)` thành `(1, 4)` → `fc_head` ra logits `(1, 4)` → `softmax(..., dim=1)[0].cpu().numpy()` thành vector `(4,)` → `np.argsort(probs)[::-1][:3]` lấy Top-3 chỉ số.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn, numpy as np\ntorch.manual_seed(42)\ndev = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nmini_cnn = nn.Sequential(nn.Conv2d(1, 4, 3, padding=1, bias=False), nn.BatchNorm2d(4), nn.AdaptiveAvgPool2d((1, 1))).to(dev)\nfc_head = nn.Linear(4, 4).to(dev)\nspec = torch.randn(1, 128, 173)\nmini_cnn.eval(); fc_head.eval()\nspec_input = spec.unsqueeze(0).to(dev)\nwith torch.no_grad():\n    feat = torch.flatten(mini_cnn(spec_input), 1)\n    probs = torch.softmax(fc_head(feat), dim=1)[0].cpu().numpy()\ntop3 = np.argsort(probs)[::-1][:3]\nprint("in:", spec_input.shape, "dev:", spec_input.device.type, "| Top-3:", top3, "| Top-1 prob:", round(float(probs[top3[0]]), 3))',
                  exampleOutput:
                        "in: torch.Size([1, 1, 128, 173]) dev: cuda | Top-3: [1 3 2] | Top-1 prob: 0.329  # Trên máy chỉ có CPU: dev: cpu",
                  beginnerGotcha:
                        "Quên `.unsqueeze(0)` (thiếu chiều Batch = `1`) khi dự đoán 1 mẫu làm tầng `BatchNorm2d` trong `UrbanSoundCNN` báo `ValueError` (nhận 3D thay vì 4D)! Quên chuyển `.to(DEVICE)` cho `spec_input` cũng gây lỗi lệch thiết bị với `model`.",
                  realWorldLink:
                        "Mở khóa trọn vẹn hàm suy luận `predict_audio_file` (`us` C48, C49).",
            },
            {
                  id: "u-8-3-3b",
                  unitCode: "8.3.3b",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Early Stopping & Khôi phục Checkpoint tốt nhất (patience, best_val_loss)",
                  signature:
                        "if val_loss < best_loss: save(best_ckpt); wait = 0 else: wait += 1",
                  meaning:
                        "Huấn luyện quá nhiều epoch dễ khiến mô hình học thuộc tập `train` làm `val_loss` bắt đầu tăng trở lại (overfitting). **Early Stopping** theo dõi `val_loss` sau mỗi epoch: mỗi khi `val_loss` lập kỷ lục thấp mới, ta dùng **`copy.deepcopy(model.state_dict())`** sao chép sâu toàn bộ tensor trọng số thành bản độc lập trong RAM (tránh gán tham chiếu trực tiếp để rồi bị các epoch sau ghi đè lên mất) và đặt lại bộ đếm `wait = 0`; nếu `val_loss` không giảm trong `patience` epoch liên tiếp (`wait >= patience`) thì dừng vòng lặp sớm, rồi **nạp lại `best_weights`** thay vì giữ trọng số ở epoch cuối cùng.",
                  why: "Tự động dừng đúng lúc quá trình tổng quát hóa bắt đầu đi xuống và đảm bảo mô hình dùng để kiểm thử `test` là phiên bản có `val_loss` tốt nhất.",
                  dataMechanism:
                        "Với `patience = 2` và `val_losses = [0.60, 0.50, 0.52, 0.53]`, ví dụ dùng `.fill_(float(ep))` (phương thức in-place gán toàn bộ phần tử tensor bằng số `ep`) để giả lập trọng số đổi qua từng epoch: tại epoch 2 (`0.50 < 0.60`), `copy.deepcopy` lưu trọng số `2.0` và `wait = 0`; epoch 3 và 4 không giảm nên `wait` tăng `1 → 2 == patience`, kích hoạt dừng sớm ở epoch 4, rồi `load_state_dict` phục hồi trọng số `2.0`.",
                  exampleFromNotebook:
                        'import copy, torch, torch.nn as nn\nmodel = nn.Linear(1, 1, bias=False)\nval_losses = [0.60, 0.50, 0.52, 0.53]\nbest, best_epoch, best_weights, wait, patience = float("inf"), None, None, 0, 2\nfor ep, vl in enumerate(val_losses, 1):\n    with torch.no_grad():\n        model.weight.fill_(float(ep))\n    if vl < best:\n        best, best_epoch, wait = vl, ep, 0\n        best_weights = copy.deepcopy(model.state_dict())\n    else:\n        wait += 1\n    if wait >= patience:\n        print(f"Early stop at epoch {ep}")\n        break\nmodel.load_state_dict(best_weights)\nprint("best epoch:", best_epoch, "| best val_loss:", best, "| restored weight:", model.weight.item())',
                  exampleOutput:
                        "Early stop at epoch 4\nbest epoch: 2 | best val_loss: 0.5 | restored weight: 2.0",
                  beginnerGotcha:
                        "Dừng sớm xong nhưng quên `load_state_dict` lại bản `best` mà giữ luôn trọng số ở epoch cuối (lúc `val_loss` đã tăng và bắt đầu overfit) sẽ làm giảm chất lượng khi đánh giá tập `test`.",
                  realWorldLink:
                        "Mở khóa lưu và khôi phục `cnn_main_best.pt` (`us` C30, C31).",
            },
            {
                  id: "u-8-3-3c",
                  unitCode: "8.3.3c",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Ablation Study & Phân tích lỗi (Error Analysis qua Confusion Matrix)",
                  signature:
                        "baseline vs +1 thay đổi (Ablation) | cm[y_true, y_pred] → chuẩn hóa theo hàng & xóa đường chéo",
                  meaning:
                        "**Ablation Study** (thực nghiệm loại bỏ/cô lập từng phần) là cách kiểm chứng khoa học bằng việc chỉ bật hoặc tắt **một thay đổi tại một thời điểm** so với mô hình gốc (baseline), giúp đo chính xác đóng góp thực của từng kỹ thuật (như từng phép tăng cường dữ liệu hay Dropout). **Error Analysis** đọc Ma trận nhầm lẫn (Confusion Matrix `cm`, hàng là nhãn thật `y_true`, cột là nhãn dự đoán `y_pred`), chuẩn hóa tỷ lệ theo từng hàng và che đường chéo chính (`y_true == y_pred`) để tìm nhanh các cặp lớp hay nhầm lẫn nhất.",
                  why: "Thay đổi nhiều thứ cùng lúc khiến ta không biết kỹ thuật nào thực sự có ích; nhìn mỗi điểm số accuracy chung cũng không chỉ ra mô hình đang yếu ở cặp lớp nào.",
                  dataMechanism:
                        "Phần Ablation đối chiếu `baseline` (`0.78`) khi bật riêng `+SpecAugment` (`0.83`, tăng `+0.05`) vs `+Dropout2d` (`0.81`). Phần Error Analysis chuẩn hóa ma trận `cm` 3×3 theo từng hàng (`cm / cm.sum(axis=1, keepdims=True)`), xóa đường chéo bằng `np.fill_diagonal(err, 0)` để chỉ giữ ô sai, rồi dùng **`np.unravel_index(np.argmax(err), err.shape)`** đổi chỉ số phẳng của `np.argmax(err)` thành cặp tọa độ 2D `(hàng, cột)` = `(nhãn_thật, nhãn_đoán_nhầm)`.",
                  exampleFromNotebook:
                        'import numpy as np\nbaseline_acc, plus_specaug, plus_drop2d = 0.78, 0.83, 0.81\ncm = np.array([[18, 1, 1], [4, 15, 1], [0, 2, 18]])\ncm_norm = cm / cm.sum(axis=1, keepdims=True)\nerr = cm.copy()\nnp.fill_diagonal(err, 0)\ntop_true, top_pred = np.unravel_index(np.argmax(err), err.shape)\nprint("Ablation delta (+SpecAug):", round(plus_specaug - baseline_acc, 2), "| row0 norm:", cm_norm[0].round(2), "| top error:", int(top_true), "->", int(top_pred), "count:", int(err[top_true, top_pred]))',
                  exampleOutput:
                        "Ablation delta (+SpecAug): 0.05 | row0 norm: [0.9  0.05 0.05] | top error: 1 -> 0 count: 4",
                  beginnerGotcha:
                        "Nhìn ma trận nhầm lẫn chưa chuẩn hóa khi các lớp mất cân bằng số mẫu dễ đánh giá sai; ngoài ra, thay đổi 3 siêu tham số cùng một lượt chạy khiến Ablation Study mất ý nghĩa so sánh.",
                  realWorldLink:
                        "Mở khóa thực nghiệm Ablation study (`us` C33–C36) và phân tích Top cặp nhầm lẫn (`us` C41, C45, C46).",
            },
      ],
      mcqs: [
            {
                  id: "q-8-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-1"],
                  assesses: ["u-8-1-1"],
                  prompt: "Vai trò của tham số **bias (`b`)** trong một nơ-ron `z = sum(w_i * x_i) + b` là gì?",
                  options: [
                        "Dịch chuyển đường phân chia tự do mà không bị ép qua gốc `(0, 0)`",
                        "Giúp nơ-ron đơn tầng giải quyết được bài toán phi tuyến XOR 1 lớp",
                        "Tự động chuẩn hóa mọi đầu vào `x_i` về đoạn `[0, 1]` trước khi nhân",
                        "Tắt ngẫu nhiên một phần trọng số để giảm hiện tượng overfitting",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Nếu thiếu `b`, phương trình `w · x = 0` luôn đi qua gốc tọa độ `(0, 0)`; `b` đóng vai trò độ dịch ngưỡng tự do.",
            },
            {
                  id: "q-8-1-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2", "u-8-1-2a"],
                  assesses: ["u-8-1-2a"],
                  prompt: "Cho tensor `x` shape `(16, 256, 1, 1)`. Đầu ra của `torch.flatten(x, 1)` và `torch.flatten(x)` (quên số `1`) lần lượt có shape nào?",
                  options: [
                        "`(4096,)` và `(16, 256)`",
                        "`(16, 256)` và `(4096,)`",
                        "`(256, 16)` và `(16, 256)`",
                        "`(16, 256)` và `(16, 256, 1)`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`torch.flatten(x, 1)` bắt đầu duỗi từ chiều 1 nên giữ nguyên chiều Batch `16` thành `(16, 256)`, còn mặc định `start_dim=0` duỗi sạch thành 1D `(4096,)`.",
            },
            {
                  id: "q-8-1-2c-a",
                  notebookId: "urbansound8k",
                  cellIndex: 4,
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-2c"],
                  assesses: ["u-8-1-2c"],
                  prompt: "Khi `t` là một PyTorch Tensor đang nằm trên GPU (`cuda`), gọi trực tiếp `t.numpy()` gây lỗi gì và cách sửa đúng là gì?",
                  options: [
                        "Báo lỗi `TypeError` vì không chuyển trực tiếp được; phải gọi `t.cpu().numpy()`",
                        "Tự sao chép về RAM nhưng đảo ngược thứ tự chiều; phải gọi `t.permute()`",
                        "Không báo lỗi nếu đã đặt `cudnn.deterministic = True`; giữ nguyên `t.numpy()`",
                        "Gây tràn VRAM GPU khi đọc mảng lớn; phải gọi `t.size().numpy()` để thay thế",
                  ],
                  correctIndex: 0,
                  explanation:
                        "NumPy chỉ đọc được dữ liệu trên bộ nhớ CPU, nên tensor nằm trên GPU bắt buộc phải chuyển về CPU trước bằng `.cpu().numpy()`.",
            },
            {
                  id: "q-8-1-2b-a",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2b"],
                  assesses: ["u-8-1-2b"],
                  prompt: "Điều gì xảy ra nếu xếp 4 tầng `nn.Linear` liên tiếp thành mạng nhiều tầng nhưng không đặt hàm kích hoạt phi tuyến `ReLU` ở giữa?",
                  options: [
                        "Cả 4 tầng gộp lại vẫn tương đương một phép biến đổi tuyến tính duy nhất",
                        "PyTorch tự động chèn thêm `ReLU` giữa mỗi cặp tầng `Linear`",
                        "Mạng học được ranh giới phi tuyến gấp 4 lần bình thường",
                        "Hàm `nn.Linear` ném ngay `RuntimeError` nếu đứng sát nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Tích của nhiều ma trận tuyến tính vẫn là một ma trận tuyến tính, nên mạng mất khả năng biểu diễn đường cong phi tuyến nếu thiếu `ReLU`.",
            },
            {
                  id: "q-8-1-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 28,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-3"],
                  assesses: ["u-8-1-3"],
                  prompt: "Vì sao **không được đặt** lớp `nn.Softmax(dim=1)` ở cuối `forward()` nếu phía dưới huấn luyện bằng `nn.CrossEntropyLoss()`?",
                  options: [
                        "`CrossEntropyLoss` chỉ chấp nhận giá trị âm, không nhận xác suất dương",
                        "Hàm `nn.Softmax` chỉ chạy được khi mô hình đang ở lúc đánh giá kiểm thử",
                        "`CrossEntropyLoss` đã gồm `LogSoftmax`; thêm `Softmax` làm nén 2 lần",
                        "`nn.Softmax` tự đổi nhãn `labels` từ `int64` sang `float32` gây lỗi kiểu",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`CrossEntropyLoss` kỳ vọng nhận logits thô chưa chuẩn hóa để tính log-xác suất ổn định số học bên trong.",
            },
            {
                  id: "q-8-1-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "confusable",
                  prerequisites: ["u-8-1-3b"],
                  assesses: ["u-8-1-3b"],
                  prompt: "Chọn cặp ghép đúng giữa bài toán và hàm Loss + kiểu nhãn `y` trong PyTorch:",
                  options: [
                        "Hồi quy số thực → `nn.MSELoss()`, nhãn `float32` | Nhị phân 1 logit → `nn.BCEWithLogitsLoss()`, nhãn `float32`",
                        "Hồi quy số thực → `nn.CrossEntropyLoss()`, nhãn `int64` | Nhị phân 1 logit → `nn.MSELoss()`, nhãn `int64`",
                        "Hồi quy số thực → `nn.MSELoss()`, nhãn `int64` | Nhị phân 1 logit → `nn.BCEWithLogitsLoss()`, nhãn `int64`",
                        "Hồi quy số thực → `nn.BCEWithLogitsLoss()`, nhãn `float32` | Đa lớp → `nn.MSELoss()`, nhãn `float32`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`MSELoss` dùng cho hồi quy (`float32`), còn `BCEWithLogitsLoss` dùng cho phân loại nhị phân 1 logit và cũng yêu cầu nhãn `float32` (`0.0`/`1.0`).",
            },
            {
                  id: "q-8-1-4-a",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-4", "u-8-1-4b"],
                  assesses: ["u-8-1-4b"],
                  prompt: "Điều gì xảy ra nếu trong vòng lặp train từng batch bạn quên gọi `optimizer.zero_grad()`?",
                  options: [
                        "PyTorch tự động xóa sạch `.grad` ngay sau mỗi lần gọi `optimizer.step()`",
                        "Trọng số của mô hình bị đóng băng hoàn toàn không đổi qua các epoch sau",
                        "Lệnh `loss.backward()` ném ngay ngoại lệ `RuntimeError` ở batch thứ hai",
                        "Gradient cũ bị cộng dồn vào `.grad` khiến bước cập nhật trọng số bị sai",
                  ],
                  correctIndex: 3,
                  explanation:
                        "PyTorch chủ động thiết kế `.backward()` theo cơ chế cộng dồn vào `.grad` (hỗ trợ gradient accumulation), nên phải tự gọi `zero_grad()` trước mỗi bước tối ưu mới.",
            },
            {
                  id: "q-8-1-4b-a",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-4b", "u-8-1-4c"],
                  assesses: ["u-8-1-4c"],
                  prompt: "Để cắt ngưỡng chống bùng nổ gradient bằng `clip_grad_norm_(model.parameters(), 1.0)`, lệnh này phải đặt ở đâu trong 1 bước huấn luyện?",
                  options: [
                        "Ngay trước `optimizer.zero_grad()` ở đầu batch",
                        "Sau `loss.backward()` và trước `optimizer.step()`",
                        "Ngay sau `optimizer.step()` ở cuối batch",
                        "Bên trong hàm `__init__` khi khai báo `AdamW`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Phải có gradient từ `loss.backward()` mới cắt ngưỡng được, và phải cắt **trước** `optimizer.step()` để bước cập nhật trọng số dùng gradient đã thu nhỏ.",
            },
            {
                  id: "q-8-1-5-a",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-5"],
                  assesses: ["u-8-1-5"],
                  prompt: "Khác biệt khi gọi `.step()` giữa `CosineAnnealingLR` và `ReduceLROnPlateau` là gì?",
                  options: [
                        "`CosineAnnealingLR` gọi `.step()`, còn `ReduceLROnPlateau` nhận `val_loss`",
                        "Hàm `ReduceLROnPlateau.step()` tự động gọi `optimizer.step()` ở bên trong",
                        "`CosineAnnealingLR` chỉ hỗ trợ `SGD`, còn `ReduceLROnPlateau` dành cho `AdamW`",
                        "Mọi scheduler đều phải gọi trước lệnh `loss.backward()` ở trong từng batch",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ReduceLROnPlateau` dựa trên sự cải thiện của metric (như `val_loss`) nên bắt buộc nhận con số metric đó trong `.step(val_loss)`.",
            },
            {
                  id: "q-8-1-5b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-5b"],
                  assesses: ["u-8-1-5b"],
                  prompt: 'Vì sao tầng `Conv2d`/`Linear` đi trước hàm kích hoạt `ReLU` thường được khởi tạo bằng `nn.init.kaiming_normal_(..., nonlinearity="relu")` thay vì gán toàn bộ trọng số bằng `0`?',
                  options: [
                        "Gán `0` khiến các nơ-ron học giống nhau; Kaiming giữ ổn định phương sai ReLU",
                        "PyTorch cấm trọng số `0.0` trong `Conv2d`; Kaiming giúp bỏ qua kiểm tra lỗi",
                        "Gán `0` làm lỗi kiểu `float16`; Kaiming tự chuyển mô hình từ CPU lên GPU",
                        "Gán `0` khóa cứng tham số gradient; Kaiming thay thế vai trò `optimizer.step()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trọng số toàn `0` làm mọi nơ-ron trong tầng nhận cùng gradient và không tách được đặc trưng; Kaiming bù cho phần bị ReLU cắt âm để tín hiệu không tắt lịm.",
            },
            {
                  id: "q-8-1-6-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-6"],
                  assesses: ["u-8-1-6"],
                  prompt: "Khi dùng Mixed Precision (`GradScaler`) kết hợp cắt gradient `clip_grad_norm_`, thứ tự nào mới đúng chuẩn?",
                  options: [
                        "`scale(loss).backward()` → `step(opt)` → `clip_grad_norm_` → `update()`",
                        "`scale(loss).backward()` → `unscale_(opt)` → `clip_grad_norm_` → `step(opt)` → `update()`",
                        "`clip_grad_norm_` → `scale(loss).backward()` → `step(opt)` → `update()`",
                        "`scale(loss).backward()` → `unscale_(opt)` → `step(opt)` → `clip_grad_norm_` → `update()`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Phải gọi `scaler.unscale_(optimizer)` để đưa gradient về đúng tỷ lệ thật trước khi cắt ngưỡng `clip_grad_norm_`, rồi mới gọi `scaler.step(opt)` và `scaler.update()`.",
            },
            {
                  id: "q-8-1-6-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-2"],
                  assesses: ["u-8-3-2"],
                  prompt: "Để có thể dừng và **resume** huấn luyện đúng trạng thái tốc độ học và bước tối ưu sau khi mất điện, file checkpoint nên lưu thêm gì ngoài `model.state_dict()`?",
                  options: [
                        "Chỉ cần lưu tên hàm kích hoạt `ReLU` là đủ",
                        "`optimizer.state_dict()`, `scheduler.state_dict()` và `epoch`",
                        "Chỉ cần lưu giá trị `batch_size` dưới dạng chuỗi",
                        "Không cần lưu gì thêm vì `AdamW` tự động nhớ trạng thái qua từng lần chạy mới",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`AdamW` giữ động lượng (moment) và `scheduler` giữ tiến độ `lr` theo epoch; lưu thêm `optimizer`, `scheduler` và `epoch` giúp khôi phục gần đúng trạng thái tối ưu (muốn tái hiện chính xác từng batch còn cần lưu trạng thái RNG/sampler).",
            },
            {
                  id: "q-8-2-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-1", "u-8-2-1b"],
                  assesses: ["u-8-2-1b"],
                  prompt: "Vì sao trong khối `ConvBlock` thường đặt `bias=False` ở tầng `nn.Conv2d` ngay trước `nn.BatchNorm2d`?",
                  options: [
                        "Hàm kích hoạt `ReLU(inplace=True)` không tương thích với tensor có cộng bias",
                        "Tham số `bias=False` buộc `Conv2d` tự thêm lớp `padding=1` ở ngoài rìa ảnh",
                        "`BatchNorm2d` đã trừ trung bình (triệt tiêu bias) và tự giữ tham số `beta`",
                        "Bật `bias=True` trong `nn.Conv2d` luôn gây tràn bộ nhớ VRAM trên mọi GPU",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Khi trừ trung bình theo batch trong `BatchNorm2d`, hằng số bias từ `Conv2d` bị triệt tiêu hoàn toàn, nên tắt `bias=False` giảm tham số thừa.",
            },
            {
                  id: "q-8-2-2-b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "confusable",
                  prerequisites: ["u-8-2-2a"],
                  assesses: ["u-8-2-2a"],
                  prompt: "Vì sao với bản đồ đặc trưng 2D từ `Conv2d` người ta ưu tiên `Dropout2d` thay vì `Dropout` thường?",
                  options: [
                        "`Dropout` thường luôn đặt mọi giá trị của toàn bộ batch về `0` khi ở chế độ đánh giá",
                        "`Dropout2d` tắt nguyên kênh 2D để tránh pixel cạnh bù nhau",
                        "`Dropout` thường không hoạt động trên tensor 4D khi mô hình chạy trên GPU CUDA",
                        "`Dropout2d` tự động tính thêm lớp giảm chiều `MaxPool2d(2, 2)` ngay ở phía sau",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Các ô lân cận trong bản đồ 2D tương quan rất mạnh; tắt cả một kênh 2D ép mạng học đặc trưng độc lập tốt hơn.",
            },
            {
                  id: "q-8-2-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-2b"],
                  assesses: ["u-8-2-2b"],
                  prompt: "Trong `UrbanSoundCNN` (`urbansound8k_cnn` C22), tensor đi qua `global_pool` (`(B, 256, 1, 1)`) và `torch.flatten(x, 1)` đi qua chuỗi lớp `classifier` nào trước khi ra 10 lớp logits?",
                  options: [
                        "`Conv2d(256, 10, 1) → BatchNorm2d(10) → Softmax(dim=1)`",
                        "`Dropout2d → Linear(256, 64) → ReLU → Linear(64, 10)`",
                        "`Linear(256, 10) → ReLU → Dropout(0.3) → Softmax(dim=1)`",
                        "`Linear(256, 128) → ReLU → Dropout → Linear(128, 10)`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Kiến trúc chuẩn ở Cell 22 đưa vector `256` chiều qua 1 lớp ẩn `128` (`Linear(256, 128) → ReLU(inplace=True) → Dropout`) rồi mới tới `Linear(128, num_classes)`.",
            },
            {
                  id: "q-8-2-3-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-2c", "u-8-2-3"],
                  assesses: ["u-8-2-3"],
                  prompt: "Khi cài `ResidualBlock(in_c=32, out_c=64, stride=2)`, vì sao dòng `return torch.relu(self.conv(x) + x)` sẽ báo lỗi `RuntimeError`?",
                  options: [
                        "`self.conv(x)` ra `(B, 64, H/2, W/2)` khác shape `x` nên cần `shortcut` `1×1`",
                        "Hàm `torch.relu` báo lỗi nếu nhận đầu vào là phép cộng của hai tensor bất kỳ",
                        "PyTorch cấm cộng trực tiếp hai tensor đang có cùng kích thước batch `B` với nhau",
                        "Tham số `stride=2` tự động biến tầng tích chập 2D thành phép tích chập 1D",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Muốn cộng tắt `F(x) + shortcut(x)`, hai nhánh cần tương thích shape (thường khớp hoàn toàn `(B, C, H, W)`), nên khi đổi `out_c` hay `stride` phải chiếu `x` qua `Conv2d(in_c, out_c, 1, stride=stride)`.",
            },
            {
                  id: "q-8-2-3b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-3b"],
                  assesses: ["u-8-2-3b"],
                  prompt: "Khi đóng băng `backbone` trong Transfer Learning bằng `p.requires_grad = False`, hai bước bổ sung nào cần làm để tránh lỗi hoặc sai số?",
                  options: [
                        "Lọc `p.requires_grad` vào Optimizer và giữ `backbone.eval()`",
                        "Gọi `backbone.train()` mỗi epoch và đặt riêng `lr = 10.0` cho toàn bộ trọng số `backbone`",
                        "Gọi `optimizer.zero_grad()` hai lần mỗi batch và đổi mọi tầng `ReLU` sang `Sigmoid`",
                        "Xóa toàn bộ tầng `Linear` mới thêm ở đầu ra và bỏ qua hẳn bước gọi `loss.backward()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lọc `if p.requires_grad` giúp Optimizer không cập nhật tham số đóng băng, còn gọi `backbone.eval()` sau mỗi lần bật `model.train()` giữ nguyên running mean/var của `BatchNorm` đã pre-train.",
            },
            {
                  id: "q-8-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-4"],
                  assesses: ["u-8-2-4"],
                  prompt: "Cho `emb = nn.Embedding(num_embeddings=100, embedding_dim=16)` và tensor chỉ số `idx` có shape `(4, 10)`. Shape đầu ra `emb(idx)` là gì?",
                  options: [
                        "`(4, 100)`",
                        "`(4, 16)`",
                        "`(4, 10, 16)`",
                        "`(10, 16)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`nn.Embedding` ánh xạ mỗi chỉ số nguyên thành một vector độ dài `embedding_dim=16`, giữ nguyên các chiều đầu `(4, 10)` thành `(4, 10, 16)`.",
            },
            {
                  id: "q-8-2-4-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "confusable",
                  prerequisites: ["u-8-2-4", "u-8-2-4a", "u-8-2-4b"],
                  assesses: ["u-8-2-4", "u-8-2-4a", "u-8-2-4b"],
                  prompt: "Chọn tất cả phát biểu đúng về `nn.Embedding`, `nn.Conv1d` và `nn.LSTM`:",
                  options: [
                        "`nn.Embedding` nhận tensor chỉ số nguyên `torch.long` và trả về vector dày ở chiều cuối",
                        "`nn.Conv1d` mặc định nhận tensor shape `(B, C, T)` (kênh trước, bước thời gian sau)",
                        "`nn.LSTM(emb, hid, batch_first=True)` nhận shape `(B, T, D)` (bước thời gian đứng trước chiều đặc trưng)",
                        "`nn.LSTM` mặc định đặt `batch_first=True` như các tầng có batch đứng đầu",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 2],
                  explanation:
                        "Mặc định `nn.LSTM` đặt `batch_first=False` (kỳ vọng `(T, B, D)`), rất dễ gây lỗi nếu quên ghi rõ `batch_first=True`.",
            },
            {
                  id: "q-8-3-1-b",
                  notebookId: "urbansound8k",
                  cellIndex: 17,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-1"],
                  assesses: ["u-8-3-1"],
                  prompt: "Đặt `shuffle=True` trên `DataLoader` của tập `test` gây hậu quả gì khi đối chiếu dự đoán?",
                  options: [
                        "Mọi trọng số trong mô hình tự động bị đặt lại về ngẫu nhiên",
                        "Số batch mỗi epoch bị giảm đi một nửa so với `shuffle=False`",
                        "Thứ tự mẫu bị xáo trộn lệch khỏi danh sách tệp gốc khi kiểm tra lỗi",
                        "`DataLoader` báo `ValueError` vì `shuffle` chỉ nhận ở tập `train`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Khi cần đối chiếu từng dự đoán theo thứ tự với metadata bên ngoài, tập `val` và `test` cần giữ `shuffle=False`.",
            },
            {
                  id: "q-8-3-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-1b"],
                  assesses: ["u-8-3-1b"],
                  prompt: "Trong hàm đánh giá `evaluate_model`, nếu ghi `@torch.no_grad()` nhưng **quên gọi `model.eval()`**, lỗi gì xảy ra?",
                  options: [
                        "Các lô dữ liệu trong `DataLoader` tự động bị xáo trộn lại thứ tự ngẫu nhiên",
                        "`Dropout` và `BatchNorm` giữ nguyên hành vi train làm kết quả đánh giá bị lệch",
                        "PyTorch báo lỗi `RuntimeError` vì `@torch.no_grad()` bắt buộc `model.eval()` đi kèm",
                        "Trọng số của mô hình vẫn tiếp tục bị cập nhật bởi `optimizer` khi đánh giá",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`torch.no_grad()` chỉ tắt lưu đồ thị tính gradient chứ không tắt hành vi huấn luyện của `Dropout` và `BatchNorm` — bắt buộc phải gọi cả `model.eval()` lẫn `no_grad()`.",
            },
            {
                  id: "q-8-3-2-b",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-2"],
                  assesses: ["u-8-3-2"],
                  prompt: 'Nạp file checkpoint lưu trên GPU sang máy chỉ có CPU mà quên `map_location=torch.device("cpu")` sẽ gặp lỗi gì?',
                  options: [
                        "Mô hình vẫn chạy bình thường nhưng toàn bộ trọng số bị đặt về `0.0` hết",
                        "PyTorch tự động chuyển sang chạy trực tiếp bằng bộ nhớ trên ổ đĩa cứng",
                        "Hàm `torch.load` trả về giá trị `None` thay vì từ điển chứa trọng số",
                        "Báo `RuntimeError` do cố nạp tensor lên CUDA không có",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Truyền `map_location=DEVICE` giúp `torch.load` ánh xạ lại các tensor từ GPU về CPU an toàn.",
            },
            {
                  id: "q-8-3-2-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-2b"],
                  assesses: ["u-8-3-2b"],
                  prompt: "Khi gắn `handle = layer.register_forward_hook(fn)` để thu thập đặc trưng qua nhiều vòng đánh giá, điều gì xảy ra nếu quên gọi `handle.remove()`?",
                  options: [
                        "Hook làm vô hiệu hóa hoàn toàn quá trình lan truyền ngược ở hàm `loss.backward()`",
                        "Toàn bộ trọng số của `layer` bị đặt lại giá trị ngẫu nhiên sau mỗi lượt forward",
                        "Hook vẫn chạy ngầm ở mọi lượt `model(x)` sau đó gây tích lũy dữ liệu rò rỉ VRAM",
                        "PyTorch tự động gỡ bỏ hook khỏi tầng mạng ngay sau lần chạy `model(x)` đầu tiên",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Forward hook tồn tại vĩnh viễn trên module cho tới khi gọi tường minh `handle.remove()`, rất dễ gây memory leak nếu quên tháo.",
            },
            {
                  id: "q-8-3-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-3"],
                  assesses: ["u-8-3-3"],
                  prompt: "Trong hàm `predict_audio_file`, `compute_log_mel_spectrogram` trả về tensor 3D shape `(1, 128, 173)`. Vì sao phải gọi thêm `.unsqueeze(0)` trước khi đưa vào `UrbanSoundCNN`?",
                  options: [
                        "Vì `.unsqueeze(0)` chuyển đổi kiểu dữ liệu tensor từ `float16` sang chuẩn `float32`",
                        "Vì `.unsqueeze(0)` tự động di chuyển tensor âm thanh từ CPU lên thiết bị GPU CUDA",
                        "Vì hàm `torch.softmax` chỉ xử lý được tensor có đúng 4 chiều đầu vào khi dự đoán",
                        "Vì khối `Conv2d → BatchNorm2d` đòi đầu vào 4D `(B, C, H, W)`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Dù dự đoán chỉ 1 tệp âm thanh đơn lẻ, trong `UrbanSoundCNN` tầng `BatchNorm2d` sau `Conv2d` vẫn bắt buộc đầu vào 4D có trục `Batch = 1` ở chiều đầu tiên (tránh lỗi 3D).",
            },
            {
                  id: "q-8-3-3b-a",
                  notebookId: "urbansound8k",
                  cellIndex: 30,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3b"],
                  assesses: ["u-8-3-3b"],
                  prompt: "Sau khi kích hoạt **Early Stopping** vì `val_loss` không cải thiện qua `patience` epoch, bước tiếp theo trước khi đánh giá trên tập `test` là gì?",
                  options: [
                        "Nạp lại trọng số từ checkpoint `best_val_loss` thay vì giữ epoch cuối",
                        "Xóa bỏ toàn bộ `DataLoader` và chỉ đánh giá trên tập dữ liệu `train`",
                        "Tăng `learning_rate` lên gấp 10 lần và chạy thêm 1 epoch cuối cùng",
                        "Đổi `shuffle=True` cho tập `test` để xáo trộn lại thứ tự kiểm tra",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi Early Stopping dừng, mô hình đang mang trọng số của epoch cuối (đã bắt đầu overfit); phải nạp lại checkpoint tại epoch có `val_loss` thấp nhất.",
            },
            {
                  id: "q-7-1-3-c",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-3b"],
                  assesses: ["u-7-1-3b"],
                  prompt: "Nếu `spec` lấy từ bộ nhớ cache dùng chung trong RAM giữa các epoch, điều gì xảy ra khi gán `spec[:, 20:35, :] = 0.0` trực tiếp mà quên gọi `spec.clone()`?",
                  options: [
                        "Tensor `spec` gốc trong bộ nhớ RAM bị ghi đè mất dữ liệu vĩnh viễn qua các epoch",
                        "PyTorch tự động nhân đôi kích thước tensor từ `(1, 128, 173)` lên `(2, 128, 173)`",
                        "Giá trị `0.0` tự động chuyển thành `NaN` làm hàm `specshow` báo lỗi",
                        "Không có ảnh hưởng gì vì phép gán chỉ số trong PyTorch luôn tạo bản sao mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Phép gán chỉ số `spec[...] = 0.0` sửa đổi tại chỗ (in-place) trên vùng nhớ của `spec`. Nếu `spec` là tensor dùng chung từ cache RAM, bạn phải gọi `aug = spec.clone()` trước khi che mặt nạ.",
            },
            {
                  id: "q-7-1-3-b",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-7-1-3", "u-7-1-3b", "u-7-1-3c"],
                  assesses: ["u-7-1-3b", "u-7-1-3c", "u-7-1-3"],
                  prompt: "Chọn tất cả nguyên tắc đúng khi tăng cường dữ liệu (Data Augmentation) và lưu cache trong `urbansound8k_cnn`:",
                  options: [
                        "Chỉ tạo bản `stretch`/`pitch` và SpecAugment cho `train`, giữ nguyên `val` và `test`",
                        "SpecAugment phải gọi `.clone()` trước khi gán `0.0` để tránh ghi đè lên bản cache gốc",
                        "Bật `time_stretch` ngẫu nhiên trên cả tập `test` giúp tăng độ công bằng khi đánh giá",
                        "Lưu đặc trưng cache bằng `float16` (`.half()`) giúp giảm gần 50% dung lượng ổ đĩa",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "Trong đánh giá chuẩn, tập `val`/`test` giữ nguyên không áp dụng Augmentation ngẫu nhiên để đo công bằng trên dữ liệu gốc. Với SpecAugment phải `.clone()`, và `.half()` giúp giảm một nửa dung lượng lưu `.pt`.",
            },
            {
                  id: "q-8-1-2d-a",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2d"],
                  assesses: ["u-8-1-2d"],
                  prompt: "Cho `t = torch.randn(4, 10)` biểu diễn logits của 4 mẫu trên 10 lớp. Kết quả của `t.argmax(dim=1)` là gì, và lưu ý nào đúng khi gọi `.mean()` trên Tensor số nguyên?",
                  options: [
                        "`argmax(dim=1)` cho `(4,)`; `.mean()` trên `int64` báo lỗi",
                        "`t.argmax(dim=1)` trả về xác suất lớn nhất sau Softmax; `.mean()` luôn chạy trực tiếp được trên `int64`",
                        "`t.argmax(dim=1)` trả về shape `(10,)` và tự động làm tròn toàn bộ kết quả về số thực",
                        "`torch.randn(4, 10)` chỉ sinh ngẫu nhiên các số nguyên nằm trong khoảng từ `0` đến `9`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`torch.randn` sinh số thực chuẩn tắc $N(0, 1)$; `.argmax(dim=1)` lấy chỉ số cột lớn nhất từng hàng cho shape `(4,)`; PyTorch không tự suy ra `.mean()` trên kiểu nguyên nên cần `.float().mean()`.",
            },
            {
                  id: "q-8-2-2c-ml",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-2c"],
                  assesses: ["u-8-2-2c"],
                  prompt: "Điều gì xảy ra nếu trong `__init__` của một `nn.Module`, bạn lưu các tầng `Conv2d` vào `self.layers = [nn.Conv2d(...), nn.Conv2d(...)]` (list Python thường) thay vì `nn.ModuleList(...)`?",
                  options: [
                        "Chương trình ném `SyntaxError` ngay khi định nghĩa lớp",
                        "PyTorch không tự nhận ra tham số của các tầng đó trong `model.parameters()` và `.to(device)`",
                        "List Python tự động chuyển ngược các tầng sang CPU mỗi khi gọi `.backward()`",
                        "Không có khác biệt gì vì PyTorch tự quét mọi thuộc tính `list` và `dict` trong `self`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`nn.Module` chỉ theo dõi các module con gắn trực tiếp vào `self.*` hoặc nằm trong `nn.ModuleList` / `nn.ModuleDict` / `nn.Sequential`; list Python thường khiến Optimizer không cập nhật được trọng số!",
            },
            {
                  id: "q-8-3-3c-a",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3c"],
                  assesses: ["u-8-3-3c"],
                  prompt: "Nguyên tắc chuẩn của một **Ablation Study** và cách đọc lỗi hàng đầu trên Ma trận nhầm lẫn `cm` (hàng = nhãn thật, cột = nhãn đoán) là gì?",
                  options: [
                        "Thay đổi đồng thời mọi siêu tham số trong một lượt để tiết kiệm thời gian thử nghiệm",
                        "Đổi từng yếu tố một lần; trên `cm`, xóa đường chéo chính rồi dùng `argmax` tìm cặp nhầm lớn nhất",
                        "Lấy phần tử có giá trị lớn nhất trên đường chéo chính của `cm` vì đó là nơi tập trung nhiều lỗi nhất",
                        "Cộng gộp tất cả các cột của ma trận `cm` lại trước khi chuẩn hóa để loại ảnh hưởng của lớp ít mẫu",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Ablation Study cô lập đúng **một** thay đổi mỗi thí nghiệm để đo mức tăng/giảm thật; khi phân tích lỗi trên `cm`, đường chéo chính là ca đoán ĐÚNG nên phải đặt về `0` (`fill_diagonal`) trước khi tìm cặp sai nhiều nhất.",
            },
            {
                  id: "q-8-1-2a-unsq",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2a"],
                  assesses: ["u-8-1-2a"],
                  prompt: "Cho `spec = torch.zeros(1, 128, 173)`. Hai biểu thức `spec.unsqueeze(0).shape` và `spec.unsqueeze(-1).shape` cho kết quả nào?",
                  options: [
                        "`torch.Size([1, 1, 128, 173])` và `torch.Size([1, 128, 173, 1])`",
                        "`torch.Size([128, 173])` và `torch.Size([1, 1, 128, 173])` do xóa chiều `1` thừa",
                        "`torch.Size([2, 1, 128, 173])` và lỗi `IndexError` khi truyền chỉ số âm `-1`",
                        "`torch.Size([1, 128, 173, 1])` và `torch.Size([1, 1, 128, 173])` ngược nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`.unsqueeze(dim)` chèn thêm chiều kích thước `1` tại vị trí `dim`: `dim=0` đặt ở đầu `(1, 1, 128, 173)`, `dim=-1` đặt ở cuối `(1, 128, 173, 1)`.",
            },
            {
                  id: "q-8-3-3-read",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-4b", "u-8-3-1a", "u-8-3-2"],
                  assesses: ["u-8-1-4b", "u-8-3-2"],
                  prompt: "Đọc đoạn vòng lặp đánh giá và lưu/nạp checkpoint PyTorch độc lập bên dưới. Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'import io, torch, torch.nn as nn\n\ntorch.manual_seed(0)\nnet = nn.Sequential(nn.Linear(4, 3), nn.Dropout(0.5), nn.Linear(3, 2))\nx = torch.ones(2, 4)\nnet.eval()\nwith torch.no_grad():\n    y1 = net(x).clone()\nbuf = io.BytesIO()\ntorch.save(net.state_dict(), buf)\nbuf.seek(0)\nnet2 = nn.Sequential(nn.Linear(4, 3), nn.Dropout(0.5), nn.Linear(3, 2))\nnet2.load_state_dict(torch.load(buf, map_location="cpu", weights_only=True))\nnet2.eval()\nwith torch.no_grad():\n    y2 = net2(x)\nprint(torch.allclose(y1, y2), net2.training, y2.requires_grad)',
                  options: [
                        "`False True True` vì `Dropout` luôn ngẫu nhiên lại dù gọi `.eval()`",
                        "`True False False`",
                        "`True True False` vì `load_state_dict` tự đặt mô hình về lại `.train()`",
                        "Lỗi `RuntimeError` do `torch.load` bắt buộc truyền tên tệp tin trên đĩa cứng",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`net2` nạp đúng `state_dict` của `net`; cả hai gọi `.eval()` nên `Dropout` tắt (`net2.training == False`) cho `y1 == y2` (`allclose -> True`), và `torch.no_grad()` làm `y2.requires_grad == False`.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-8-1-1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-1"],
                  assesses: ["u-8-1-1"],
                  prompt: "Cập nhật trọng số và bias của Perceptron đơn tầng khi sai số `e = y_true - y_hat` khác `0`:",
                  codeTemplate: "w = w + lr * e * x\nb = b + lr * ___BLANK___",
                  answer: "e",
                  choices: ["e", "x", "w", "y_hat"],
                  hint: "Sai số giữa nhãn thật và dự đoán dùng để điều chỉnh độ lệch bias.",
                  explanation:
                        "Bias tương ứng với đầu vào ảo luôn bằng `1`, nên lượng cập nhật của bias là `lr * e`.",
            },
            {
                  id: "fb-8-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 4,
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2c"],
                  assesses: ["u-8-1-2c"],
                  prompt: "Đặt `cuDNN` ở chế độ cố định thuật toán và tắt chế độ tự chọn thuật toán nhanh để tái lập kết quả trên GPU:",
                  codeTemplate:
                        "torch.backends.cudnn.___BLANK___ = True\ntorch.backends.cudnn.___BLANK___ = False",
                  answer: "deterministic",
                  blanks: [
                        {
                              id: "b1",
                              answer: "deterministic",
                              hint: "Cờ ép các phép tính tích chập ra kết quả nhất quán giữa các lần chạy",
                        },
                        {
                              id: "b2",
                              answer: "benchmark",
                              hint: "Cờ tự chọn thuật toán nhanh nhất theo kích thước (nên tắt khi cố định seed)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "deterministic",
                        "benchmark",
                        "enabled",
                        "manual_seed",
                        "allow_tf32",
                  ],
                  hint: "Hai cờ cấu hình tái lập thí nghiệm trong `torch.backends.cudnn`.",
                  explanation:
                        "Bật `deterministic = True` và tắt `benchmark = False` yêu cầu cuDNN ưu tiên thuật toán tất định khi có sẵn để dễ tái lập hơn (vẫn không bảo đảm giống hệt qua mọi phiên bản/thiết bị và mọi phép toán).",
            },
            {
                  id: "fb-8-1-2b",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2b"],
                  assesses: ["u-8-1-2b"],
                  prompt: "Xây dựng khối MLP 2 tầng có hàm kích hoạt phi tuyến phổ biến nằm giữa:",
                  codeTemplate:
                        "mlp = nn.Sequential(nn.Linear(256, 128), nn.___BLANK___(inplace=True), nn.___BLANK___(128, 10))",
                  answer: "ReLU",
                  blanks: [
                        {
                              id: "b1",
                              answer: "ReLU",
                              hint: "Hàm kích hoạt phi tuyến giữ x >= 0",
                        },
                        {
                              id: "b2",
                              answer: "Linear",
                              hint: "Tầng kết nối đầy đủ ra 10 lớp",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["ReLU", "Linear", "Conv2d", "Dropout", "Softmax"],
                  hint: "Hàm kích hoạt phi tuyến chuẩn và tầng tuyến tính đầu ra.",
                  explanation:
                        "Ghép `nn.Linear → nn.ReLU → nn.Linear` tạo mạng MLP phi tuyến.",
            },
            {
                  id: "fb-8-1-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-3"],
                  assesses: ["u-8-1-3"],
                  prompt: "Chuyển logits đầu ra shape `(1, 10)` thành xác suất tổng bằng `1` trên trục lớp (`dim=1`) rồi chuyển về mảng NumPy CPU:",
                  codeTemplate:
                        "with torch.no_grad():\n    probs = torch.___BLANK___(model(spec_input), dim=1)[0].___BLANK___().numpy()",
                  answer: "softmax",
                  blanks: [
                        {
                              id: "b1",
                              answer: "softmax",
                              hint: "Hàm nén logits thành phân phối xác suất",
                        },
                        {
                              id: "b2",
                              answer: "cpu",
                              hint: "Chuyển tensor từ GPU về bộ nhớ CPU trước khi sang NumPy",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["softmax", "cpu", "argmax", "numpy", "detach"],
                  hint: "Hàm tính xác suất đa lớp và bước chuyển thiết bị về CPU.",
                  explanation:
                        "`torch.softmax(..., dim=1)` tính xác suất theo từng mẫu, rồi `.cpu().numpy()` đưa về mảng NumPy.",
            },
            {
                  id: "fb-8-1-4",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-4", "u-8-1-4b"],
                  assesses: ["u-8-1-4", "u-8-1-4b"],
                  prompt: "Xóa gradient cũ tích tụ từ batch trước và lan truyền ngược tính gradient mới từ `loss`:",
                  codeTemplate:
                        "optimizer.___BLANK___()\nloss = criterion(model(x), y)\nloss.___BLANK___()\noptimizer.step()",
                  answer: "zero_grad",
                  blanks: [
                        {
                              id: "b1",
                              answer: "zero_grad",
                              hint: "Phương thức xóa sạch gradient cũ trước khi backward",
                        },
                        {
                              id: "b2",
                              answer: "backward",
                              hint: "Phương thức chạy Autograd lan truyền ngược",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["zero_grad", "backward", "step", "eval", "clear"],
                  hint: "Hai bước thiết yếu trước `optimizer.step()` trong vòng lặp train.",
                  explanation:
                        "`optimizer.zero_grad()` reset gradient về 0 và `loss.backward()` tính đạo hàm theo Chain Rule.",
            },
            {
                  id: "fb-8-1-5",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-5"],
                  assesses: ["u-8-1-5"],
                  prompt: "Tạo scheduler cho phép tối đa `3` epoch `val_loss` không cải thiện rồi tự giảm một nửa `lr` ở epoch không cải thiện kế tiếp:",
                  codeTemplate:
                        'scheduler = optim.lr_scheduler.___BLANK___(optimizer, mode="min", factor=0.5, patience=3)\nscheduler.step(val_loss)',
                  answer: "ReduceLROnPlateau",
                  choices: [
                        "ReduceLROnPlateau",
                        "CosineAnnealingLR",
                        "StepLR",
                        "AdamW",
                  ],
                  hint: "Scheduler giảm tốc độ học khi chỉ số theo dõi đi ngang không cải thiện.",
                  explanation:
                        '`ReduceLROnPlateau(mode="min", factor=0.5, patience=3)` cho phép chờ `3` epoch `val_loss` không giảm và nhân `lr * 0.5` khi chạm epoch không giảm thứ `4`.',
            },
            {
                  id: "fb-8-1-6",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-6"],
                  assesses: ["u-8-1-6"],
                  prompt: "Hoàn thiện ngữ cảnh Mixed Precision trên CUDA và nhân phóng `loss` trước khi tính đạo hàm:",
                  codeTemplate:
                        'with torch.amp.___BLANK___("cuda"):\n    loss = criterion(model(x), y)\nscaler.___BLANK___(loss).backward()',
                  answer: "autocast",
                  blanks: [
                        {
                              id: "b1",
                              answer: "autocast",
                              hint: "Context manager tự chọn float16/bfloat16 khi forward",
                        },
                        {
                              id: "b2",
                              answer: "scale",
                              hint: "Phương thức nhân phóng loss để tránh underflow gradient",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["autocast", "scale", "unscale_", "no_grad", "step"],
                  hint: "Khối tự ép kiểu trong `torch.amp` và phương thức phóng đại loss của `GradScaler`.",
                  explanation:
                        '`torch.amp.autocast("cuda")` chạy forward nửa chính xác còn `scaler.scale(loss)` phóng loss chống underflow.',
            },
            {
                  id: "fb-8-2-1",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-1", "u-8-2-1b"],
                  assesses: ["u-8-2-1", "u-8-2-1b"],
                  prompt: "Hoàn thiện tầng tích chập `3×3` giữ nguyên `(H, W)` và chuẩn hóa theo `out_channels`:",
                  codeTemplate:
                        "nn.Conv2d(in_c, out_c, kernel_size=3, ___BLANK___=1, bias=False),\nnn.___BLANK___(out_c)",
                  answer: "padding",
                  blanks: [
                        {
                              id: "b1",
                              answer: "padding",
                              hint: "Tham số đệm viền số 0 quanh ảnh đặc trưng",
                        },
                        {
                              id: "b2",
                              answer: "BatchNorm2d",
                              hint: "Lớp chuẩn hóa từng kênh bản đồ đặc trưng 2D",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "padding",
                        "BatchNorm2d",
                        "stride",
                        "MaxPool2d",
                        "Dropout2d",
                  ],
                  hint: "Tham số thêm viền `1` giữ nguyên kích thước ảnh và lớp chuẩn hóa 2D theo kênh.",
                  explanation:
                        "`padding=1` với `kernel_size=3` giữ nguyên chiều cao và chiều rộng; `BatchNorm2d(out_c)` khớp số kênh đầu ra.",
            },
            {
                  id: "fb-8-2-2",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2", "u-8-2-2a"],
                  assesses: ["u-8-2-2", "u-8-2-2a"],
                  prompt: "Tắt ngẫu nhiên toàn bộ từng kênh 2D để chống học vẹt và ép mọi kích thước `(H, W)` về `(1, 1)` ở cuối phần trích xuất đặc trưng:",
                  codeTemplate:
                        "self.drop = nn.___BLANK___(0.2)\nself.global_pool = nn.___BLANK___((1, 1))",
                  answer: "Dropout2d",
                  blanks: [
                        {
                              id: "b1",
                              answer: "Dropout2d",
                              hint: "Lớp tắt ngẫu nhiên nguyên kênh bản đồ đặc trưng 2D",
                        },
                        {
                              id: "b2",
                              answer: "AdaptiveAvgPool2d",
                              hint: "Lớp pooling tự tính cửa sổ đưa H×W về (1, 1)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "Dropout2d",
                        "AdaptiveAvgPool2d",
                        "Dropout",
                        "MaxPool2d",
                        "BatchNorm2d",
                  ],
                  hint: "Lớp regularization cho bản đồ 2D và lớp pooling thích nghi đầu ra `(1, 1)`.",
                  explanation:
                        "`Dropout2d(0.2)` tắt ngẫu nhiên cả kênh 2D và `AdaptiveAvgPool2d((1, 1))` cố định đầu ra `(B, C, 1, 1)`.",
            },
            {
                  id: "fb-8-2-2b",
                  notebookId: "urbansound8k",
                  cellIndex: 23,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2b"],
                  assesses: ["u-8-2-2b"],
                  prompt: "Đếm tổng số tham số có thể huấn luyện (đang bật tính đạo hàm) của mô hình `model`:",
                  codeTemplate:
                        "total = sum(p.___BLANK___() for p in model.parameters() if p.___BLANK___)",
                  answer: "numel",
                  blanks: [
                        {
                              id: "b1",
                              answer: "numel",
                              hint: "Phương thức trả tổng số phần tử của tensor",
                        },
                        {
                              id: "b2",
                              answer: "requires_grad",
                              hint: "Thuộc tính bool đánh dấu tham số được cập nhật gradient",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["numel", "requires_grad", "size", "shape", "grad"],
                  hint: "Phương thức đếm phần tử tensor và cờ cho phép tính gradient.",
                  explanation:
                        "`p.numel()` trả số phần tử trong tensor trọng số `p` và lọc theo `p.requires_grad`.",
            },
            {
                  id: "fb-8-2-3",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-3", "u-8-2-3b"],
                  assesses: ["u-8-2-3", "u-8-2-3b"],
                  prompt: "Đóng băng các tham số backbone trong Transfer Learning và cộng nhánh đường tắt trong `ResidualBlock`:",
                  codeTemplate:
                        "for p in backbone.parameters():\n    p.___BLANK___ = False\nout = torch.relu(self.conv(x) + self.___BLANK___(x))",
                  answer: "requires_grad",
                  blanks: [
                        {
                              id: "b1",
                              answer: "requires_grad",
                              hint: "Thuộc tính bật/tắt theo dõi đạo hàm của tham số",
                        },
                        {
                              id: "b2",
                              answer: "shortcut",
                              hint: "Tên nhánh đường tắt khớp shape đầu vào",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "requires_grad",
                        "shortcut",
                        "grad",
                        "eval",
                        "classifier",
                  ],
                  hint: "Cờ tắt tính gradient trên trọng số và nhánh nối tắt trong ResNet.",
                  explanation:
                        "`p.requires_grad = False` giữ nguyên trọng số pre-train khi backward, còn `self.shortcut(x)` thực hiện kết nối tắt.",
            },
            {
                  id: "fb-8-2-4",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-4b"],
                  assesses: ["u-8-2-4b"],
                  prompt: "Khai báo `nn.LSTM` nhận tensor đầu vào shape `(Batch, Time, Dim)`:",
                  codeTemplate:
                        "self.lstm = nn.LSTM(emb_dim, hidden_dim, ___BLANK___=True)",
                  answer: "batch_first",
                  choices: ["batch_first", "bidirectional", "bias", "dropout"],
                  hint: "Tham số đặt chiều Batch đứng ở vị trí chỉ số `0` thay vì `1`.",
                  explanation:
                        "Mặc định `nn.LSTM` kỳ vọng `(Time, Batch, Dim)`; phải đặt `batch_first=True` để khớp `(Batch, Time, Dim)`.",
            },
            {
                  id: "fb-8-3-1",
                  notebookId: "urbansound8k",
                  cellIndex: 17,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-1", "u-8-3-1a"],
                  assesses: ["u-8-3-1", "u-8-3-1a"],
                  prompt: "Tạo `DataLoader` không xáo trộn cho tập kiểm thử và gắn hàm đệm batch tùy biến:",
                  codeTemplate:
                        "test_loader = DataLoader(test_ds, batch_size=32, ___BLANK___=False, ___BLANK___=pad_collate)",
                  answer: "shuffle",
                  blanks: [
                        {
                              id: "b1",
                              answer: "shuffle",
                              hint: "Tham số bật/tắt xáo trộn thứ tự mẫu mỗi epoch",
                        },
                        {
                              id: "b2",
                              answer: "collate_fn",
                              hint: "Tham số truyền hàm tự ghép list mẫu thành batch tensor",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "shuffle",
                        "collate_fn",
                        "drop_last",
                        "num_workers",
                        "pin_memory",
                  ],
                  hint: "Tham số xáo trộn cần đặt `False` trên test và tham số hàm ghép batch.",
                  explanation:
                        "`shuffle=False` giữ nguyên thứ tự đối chiếu file test còn `collate_fn=pad_collate` xử lý chuỗi dài ngắn khác nhau.",
            },
            {
                  id: "fb-8-3-1b",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-1b"],
                  assesses: ["u-8-3-1b"],
                  prompt: "Chuyển mô hình sang chế độ đánh giá và tắt theo dõi gradient trước khi suy luận tập `val`:",
                  codeTemplate:
                        "model.___BLANK___()\nwith torch.___BLANK___():\n    logits = model(specs)",
                  answer: "eval",
                  blanks: [
                        {
                              id: "b1",
                              answer: "eval",
                              hint: "Phương thức khóa Dropout và dùng thống kê BatchNorm tích lũy",
                        },
                        {
                              id: "b2",
                              answer: "no_grad",
                              hint: "Context manager tắt đồ thị Autograd",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "eval",
                        "no_grad",
                        "train",
                        "zero_grad",
                        "backward",
                  ],
                  hint: "Hai lệnh chuẩn khi đánh giá mô hình PyTorch.",
                  explanation:
                        "Luôn kết hợp `model.eval()` và `torch.no_grad()` khi chạy đánh giá hoặc suy luận.",
            },
            {
                  id: "fb-8-3-2",
                  notebookId: "urbansound8k",
                  cellIndex: 26,
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-2"],
                  assesses: ["u-8-3-2"],
                  prompt: "Nạp trực tiếp từ điển trọng số (`state_dict`) lưu từ GPU an toàn lên `DEVICE` (kể cả máy CPU):",
                  codeTemplate:
                        "model.___BLANK___(torch.load(ckpt_path, ___BLANK___=DEVICE))",
                  answer: "load_state_dict",
                  blanks: [
                        {
                              id: "b1",
                              answer: "load_state_dict",
                              hint: "Phương thức nạp từ điển trọng số vào mô hình",
                        },
                        {
                              id: "b2",
                              answer: "map_location",
                              hint: "Tham số ánh xạ thiết bị khi đọc file checkpoint",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "load_state_dict",
                        "map_location",
                        "state_dict",
                        "to",
                        "eval",
                  ],
                  hint: "Phương thức nạp trọng số và tham số ánh xạ thiết bị của `torch.load`.",
                  explanation:
                        "`model.load_state_dict(torch.load(ckpt_path, map_location=DEVICE))` tránh lỗi giải tuần tự hóa CUDA trên máy không có GPU.",
            },
            {
                  id: "fb-8-3-2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-2b"],
                  assesses: ["u-8-3-2b"],
                  prompt: "Gắn forward hook vào `layer` rồi gỡ bỏ ngay sau khi thu thập xong đặc trưng:",
                  codeTemplate:
                        "handle = layer.___BLANK___(fn)\n_ = model(x)\nhandle.___BLANK___()",
                  answer: "register_forward_hook",
                  blanks: [
                        {
                              id: "b1",
                              answer: "register_forward_hook",
                              hint: "Phương thức đăng ký hook chạy ở lượt forward",
                        },
                        {
                              id: "b2",
                              answer: "remove",
                              hint: "Phương thức gỡ hook để tránh rò rỉ VRAM",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "register_forward_hook",
                        "remove",
                        "backward",
                        "detach",
                        "eval",
                  ],
                  hint: "Phương thức đăng ký hook forward trên module và phương thức tháo hook trên handle.",
                  explanation:
                        "Luôn giữ `handle` để gọi `handle.remove()` sau khi thu thập xong tránh leak VRAM.",
            },
            {
                  id: "fb-8-3-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3"],
                  assesses: ["u-8-3-3"],
                  prompt: "Thêm chiều `Batch = 1` ở đầu tensor 3D phổ âm thanh và đưa lên `DEVICE` trước khi suy luận:",
                  codeTemplate:
                        "spec_input = compute_log_mel_spectrogram(waveform).___BLANK___(0).___BLANK___(DEVICE)",
                  answer: "unsqueeze",
                  blanks: [
                        {
                              id: "b1",
                              answer: "unsqueeze",
                              hint: "Phương thức chèn thêm 1 trục kích thước 1 tại vị trí 0",
                        },
                        {
                              id: "b2",
                              answer: "to",
                              hint: "Phương thức chuyển tensor lên thiết bị chạy của mô hình",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["unsqueeze", "to", "squeeze", "reshape", "cpu"],
                  hint: "Phương thức chèn trục kích thước `1` và phương thức chuyển tensor sang `DEVICE`.",
                  explanation:
                        "`.unsqueeze(0)` biến `(1, 128, 173)` thành `(1, 1, 128, 173)` (4D) và `.to(DEVICE)` đặt cùng thiết bị với `model`.",
            },
            {
                  id: "fb-7-1-3",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-7-1-3c"],
                  assesses: ["u-7-1-3c"],
                  prompt: "Nén spectrogram sang `float16` trước khi lưu tệp `.pt` vào thư mục cache:",
                  codeTemplate:
                        "torch.save(spec.___BLANK___(), cache_file_path)",
                  answer: "half",
                  choices: ["half", "float", "clone", "long"],
                  hint: "Phương thức rút gọn độ chính xác xuống 16-bit floating point.",
                  explanation:
                        "`.half()` chuyển từ `float32` sang `float16` giúp giảm một nửa dung lượng đĩa (sau đó gọi `.float()` khi nạp lên train).",
            },
            {
                  id: "fb-8-1-2d",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2d"],
                  assesses: ["u-8-1-2d"],
                  prompt: "Sinh Tensor ngẫu nhiên phân phối chuẩn shape `(2, 3)` và lấy chỉ số cột lớn nhất trên từng hàng:",
                  codeTemplate:
                        "logits = torch.___BLANK___(2, 3)\npreds = logits.___BLANK___(dim=1)",
                  answer: "randn",
                  blanks: [
                        {
                              id: "b1",
                              answer: "randn",
                              hint: "Hàm sinh số thực ngẫu nhiên chuẩn tắc N(0, 1)",
                        },
                        {
                              id: "b2",
                              answer: "argmax",
                              hint: "Phương thức trả về chỉ số của giá trị lớn nhất theo chiều dim",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["randn", "argmax", "ones", "max", "arange"],
                  hint: "Dùng `torch.randn` để tạo số ngẫu nhiên phân phối chuẩn và `.argmax(dim=1)` để chọn lớp điểm cao nhất.",
                  explanation:
                        "`torch.randn(2, 3)` tạo Tensor từ phân phối chuẩn $N(0, 1)$, còn `logits.argmax(dim=1)` trả về chỉ số lớp có giá trị lớn nhất cho từng hàng.",
            },
            {
                  id: "fb-8-1-4-grad",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-4"],
                  assesses: ["u-8-1-4"],
                  prompt: "Đánh dấu Tensor trọng số `w` cần theo dõi đạo hàm và kích hoạt lan truyền ngược từ `loss` scalar:",
                  codeTemplate:
                        "w = torch.tensor(2.0, ___BLANK___=True)\nloss = (w * 3.0 - 10.0) ** 2\nloss.___BLANK___()",
                  answer: "requires_grad",
                  blanks: [
                        {
                              id: "b1",
                              answer: "requires_grad",
                              hint: "Tham số bật theo dõi đồ thị tính toán cho Tensor",
                        },
                        {
                              id: "b2",
                              answer: "backward",
                              hint: "Phương thức lan truyền ngược để điền giá trị vào w.grad",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "requires_grad",
                        "backward",
                        "no_grad",
                        "zero_grad",
                        "step",
                  ],
                  hint: "Tham số bật Autograd trên Tensor lá và phương thức tính đạo hàm ngược.",
                  explanation:
                        "`requires_grad=True` bật ghi nhận phép toán trên `w`, và `loss.backward()` tính đạo hàm tích lũy vào `w.grad`.",
            },
            {
                  id: "fb-8-2-2a",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2a"],
                  assesses: ["u-8-2-2a"],
                  prompt: "Thêm tầng chống overfit tắt ngẫu nhiên 50% phần tử trước tầng phân loại tuyến tính cuối cùng:",
                  codeTemplate: "drop = ___BLANK___(p=0.5)",
                  answer: "nn.Dropout",
                  choices: [
                        "nn.Dropout",
                        "nn.Dropout2d",
                        "nn.BatchNorm2d",
                        "nn.MaxPool2d",
                  ],
                  hint: "Tầng Dropout tiêu chuẩn đặt giữa các vector 1D trước nn.Linear.",
                  explanation:
                        "`nn.Dropout(p=0.5)` tắt ngẫu nhiên 50% phần tử và tự động tỉ lệ lại ở pha train, thường đặt giữa các tầng `nn.Linear`.",
            },
      ],
      reorders: [
            {
                  id: "ro-8-1-4",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-4", "u-8-1-4b"],
                  assesses: ["u-8-1-4b"],
                  prompt: "Sắp xếp 5 dòng sau theo đúng thứ tự chuẩn của 1 bước huấn luyện trong PyTorch:",
                  correctLines: [
                        "optimizer.zero_grad()",
                        "outputs = model(specs)",
                        "loss = criterion(outputs, labels)",
                        "loss.backward()",
                        "optimizer.step()",
                  ],
                  acceptedLineOrders: [
                        [
                              "outputs = model(specs)",
                              "loss = criterion(outputs, labels)",
                              "optimizer.zero_grad()",
                              "loss.backward()",
                              "optimizer.step()",
                        ],
                        [
                              "outputs = model(specs)",
                              "optimizer.zero_grad()",
                              "loss = criterion(outputs, labels)",
                              "loss.backward()",
                              "optimizer.step()",
                        ],
                  ],
                  hint: "Xóa gradient cũ (`zero_grad`) có thể đặt đầu bước hoặc ngay trước `loss.backward()`; `outputs` phải có trước `loss`, `loss` trước `backward()`, và `backward()` trước `step()`.",
                  explanation:
                        "Chu trình chuẩn: `zero_grad()` → `model(x)` → `criterion(...)` → `backward()` → `step()`. Đặt `optimizer.zero_grad()` trước `loss.backward()` là bắt buộc; vị trí trước hay sau bước tính xuôi đều hợp lệ.",
            },
            {
                  id: "ro-8-3-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3"],
                  assesses: ["u-8-3-3"],
                  prompt: "Sắp xếp 4 bước sau theo đúng trình tự suy luận cho 1 tệp âm thanh đơn lẻ:",
                  correctLines: [
                        "model.eval()",
                        "spec_input = compute_log_mel_spectrogram(wav).unsqueeze(0).to(DEVICE)",
                        "with torch.no_grad():",
                        "    probs = torch.softmax(model(spec_input), dim=1)[0].cpu().numpy()",
                  ],
                  acceptedLineOrders: [
                        [
                              "spec_input = compute_log_mel_spectrogram(wav).unsqueeze(0).to(DEVICE)",
                              "model.eval()",
                              "with torch.no_grad():",
                              "    probs = torch.softmax(model(spec_input), dim=1)[0].cpu().numpy()",
                        ],
                  ],
                  hint: "Chuẩn bị `spec_input` và bật `model.eval()` (theo thứ tự nào cũng được) trước khi mở khối `with torch.no_grad():` và chạy suy luận.",
                  explanation:
                        "Đặt `model.eval()`, thêm chiều batch bằng `.unsqueeze(0).to(DEVICE)` và bọc `with torch.no_grad():` trước khi gọi `model(spec_input)`.",
            },
      ],
};
