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
                  meaning: "**Perceptron** là đơn vị tính toán cơ bản nhất của mạng nơ-ron cho phân loại nhị phân (nhãn thật `y` thuộc `{0, 1}`). Nó lấy tích vô hướng giữa vector đặc trưng đầu vào `x` và **trọng số `w`** rồi cộng **bias `b`** (độ dịch ngưỡng giúp đường phân chia không bị ép đi qua gốc `(0, 0)`): `z = sum(w_i * x_i) + b`. Nếu `z >= 0` thì dự đoán `y_hat = 1`, ngược lại `0`. Khi dự đoán lệch nhãn thật `y` (`e = y - y_hat != 0`), Perceptron điều chỉnh dần trọng số theo tốc độ học `lr`: `w += lr * e * x`, `b += lr * e`.",
                  why: "Perceptron minh họa cách một mô hình dùng dữ liệu đầu vào để tạo dự đoán nhị phân và điều chỉnh tham số khi dự đoán sai.",
                  dataMechanism:
                        "Với `x = [2.0, 1.0]`, `w = [0.5, -0.5]`, `b = 0.2`: `z = 2.0*(0.5) + 1.0*(-0.5) + 0.2 = 0.7 >= 0` nên `y_hat = 1`. Nếu nhãn thật `y = 0`, sai số `e = 0 - 1 = -1`; với `lr = 0.1`, `w` dịch thành `[0.3, -0.6]` và `b` thành `0.1`.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.array([2.0, 1.0])\nw = np.array([0.5, -0.5])\nb = 0.2\nz = np.dot(w, x) + b\ny_hat = 1 if z >= 0 else 0\ne = 0 - y_hat\nw_new = w + 0.1 * e * x\nb_new = b + 0.1 * e\nprint(round(z, 2), y_hat, w_new, round(b_new, 2))",
                  exampleOutput: "0.7 1 [ 0.3 -0.6] 0.1",
                  beginnerGotcha:
                        "Một Perceptron đơn chỉ vẽ được **1 đường thẳng** phân chia, nên không giải được bài toán cần ranh giới cong; cần ghép nhiều tầng như ở thẻ MLP tiếp theo. Đặt `lr` quá lớn cũng khiến trọng số nhảy quá đà và có thể dao động thay vì ổn định.",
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
                  meaning: "**`torch.Tensor`** là cấu trúc mảng nhiều chiều của PyTorch, tương tự `ndarray` trong NumPy. Khác với NumPy, nơi `.size` là thuộc tính đếm tổng phần tử, `t.size()` của PyTorch là phương thức trả kích thước từng chiều giống `t.shape`; `t.size(0)` lấy kích thước chiều đầu, còn `t.numel()` đếm tổng phần tử. Một **batch** là nhóm nhiều mẫu được xử lý cùng nhau; trong tensor ảnh/phổ 2D, thứ tự thường là **`(B, C, H, W)`**: `B` là số mẫu, `C` là số kênh (mỗi kênh là một mặt phẳng dữ liệu, ví dụ 1 kênh phổ hoặc 3 kênh RGB), `H` và `W` là chiều cao và chiều rộng. `dtype` là kiểu dữ liệu của các giá trị; ví dụ `torch.float32` biểu diễn số thực.",
                  why: "Khi truyền dữ liệu qua mạng, cần giữ đúng thứ tự các chiều và dùng kiểu dữ liệu phù hợp với phép tính.",
                  dataMechanism:
                        "Tạo `b = torch.zeros((2, 1, 128, 173))` nghĩa là batch có 2 mẫu, mỗi mẫu có 1 kênh và kích thước `128 × 173`. `b.shape` và `b.size()` cùng trả `torch.Size([2, 1, 128, 173])`; `b.size(0)` là `2`, `b.numel()` là `44288`, và `b.dtype` mặc định là `torch.float32`.",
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
                  meaning: "PyTorch có các cách tạo Tensor cơ bản: **`torch.tensor(data)`** chuyển danh sách Python thành Tensor; **`torch.ones(shape)`** tạo tensor toàn số `1`; **`torch.randn(shape)`** tạo số thực ngẫu nhiên; **`torch.arange(start, end)`** tạo dãy số nguyên bắt đầu ở `start` và dừng trước `end`, giống `range` nhưng kết quả là Tensor. Phép `+` và `*` giữa các Tensor cùng shape tính từng cặp giá trị tương ứng. **`.sum()`** cộng các giá trị, **`.mean()`** tính trung bình, còn **`.argmax()`** trả chỉ số của giá trị lớn nhất. `.item()` lấy số Python từ Tensor chỉ có một giá trị; `.tolist()` chuyển Tensor thành danh sách Python.",
                  why: "Mọi ví dụ và bài toán huấn luyện đều cần tạo dữ liệu đầu vào, cộng trừ tensor theo phần tử và gộp giá trị bằng `.sum()`, `.mean()`, `.argmax()`.",
                  dataMechanism:
                        "`a = torch.tensor([1.0, 4.0, 2.0])` cộng với `torch.ones(3) * 2.0` theo từng phần tử cho `[3.0, 6.0, 4.0]`. Tổng là `13.0`, trung bình xấp xỉ `4.33`, và giá trị lớn nhất nằm ở chỉ số `1`. `torch.arange(0, 4)` cho `[0, 1, 2, 3]`; `torch.randn(2, 3)` có shape `(2, 3)`. Gọi `.item()` để in từng kết quả số và `.tolist()` để xem dãy dưới dạng list.",
                  exampleFromNotebook:
                        'import torch\na = torch.tensor([1.0, 4.0, 2.0])\no = torch.ones(3)\nr = torch.randn(2, 3)\nidx = torch.arange(0, 4)\ns = a + o * 2.0\nprint("sum:", s.sum().item(), "| mean:", round(s.mean().item(), 2), "| argmax:", s.argmax().item(), "| arange:", idx.tolist(), "| randn shape:", r.shape)',
                  exampleOutput:
                        "sum: 13.0 | mean: 4.33 | argmax: 1 | arange: [0, 1, 2, 3] | randn shape: torch.Size([2, 3])",
                  beginnerGotcha:
                        "`torch.arange(4)` tạo Tensor số nguyên, còn `.mean()` trong ví dụ chạy trên Tensor số thực `s`. PyTorch báo lỗi nếu gọi `.mean()` trực tiếp trên Tensor kiểu số nguyên.",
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
                  meaning: "Một mẫu phổ âm thanh đơn lẻ có thể có shape 3D `(C, H, W)`, còn nhiều phép xử lý theo lô cần tensor 4D có trục Batch `B` đứng đầu: **`t.unsqueeze(0)`** chèn một trục kích thước `1` ở vị trí `0`, biến `(C, H, W)` thành `(1, C, H, W)`. Ngược lại, **`torch.flatten(x, 1)`** gộp các chiều từ vị trí `1` trở đi thành một chiều, nhưng giữ nguyên chiều `0` để mỗi mẫu trong batch vẫn tách biệt.",
                  why: "Giúp chuyển đổi mượt mà giữa biểu diễn 1 mẫu đơn lẻ → batch 4D và từ khối đặc trưng 4D → vector 2D `(B, F)` cho bộ phân loại.",
                  dataMechanism:
                        "Với một mẫu `t` shape `(1, 128, 173)`, `t.unsqueeze(0)` cho `(1, 1, 128, 173)`. Với batch 2 mẫu shape `(2, 1, 128, 173)`, `torch.flatten(batch, 1)` giữ chiều đầu `2` và gộp phần còn lại thành `(2, 22144)`. Nếu bỏ số `1`, `torch.flatten(batch)` gộp cả hai mẫu thành một chiều `(44288,)`.",
                  exampleFromNotebook:
                        'import torch\nt = torch.zeros((1, 128, 173))\nb1 = t.unsqueeze(0)\nbatch = torch.zeros((2, 1, 128, 173))\nflat = torch.flatten(batch, 1)\nflat_all = torch.flatten(batch)\nprint("3D->4D:", t.shape, "->", b1.shape, "| B=2 flatten(x,1):", flat.shape, "| flatten(x):", flat_all.shape)',
                  exampleOutput:
                        "3D->4D: torch.Size([1, 128, 173]) -> torch.Size([1, 1, 128, 173]) | B=2 flatten(x,1): torch.Size([2, 22144]) | flatten(x): torch.Size([44288])",
                  beginnerGotcha:
                        "Viết `torch.flatten(batch)` mà không giữ chiều đầu sẽ gộp cả batch thành một vector `(44288,)`, làm mất ranh giới giữa các mẫu.",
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
                  term: "Chọn thiết bị CPU/GPU cho Tensor với `.to(device)`",
                  signature:
                        'torch.device("cuda" if ...) | torch.cuda.is_available() | t.to(device) | t.cpu().numpy()',
                  meaning: "**`torch.device`** chỉ nơi một Tensor được lưu và tính toán: CPU hoặc GPU tương thích CUDA. `torch.cuda.is_available()` kiểm tra máy có thể dùng CUDA hay không; `.to(device)` chuyển Tensor sang thiết bị đã chọn. Một thao tác như `.cpu().numpy()` đưa dữ liệu về CPU trước khi chuyển thành mảng NumPy.",
                  why: "PyTorch cần biết dữ liệu sẽ được tính trên CPU hay GPU; nếu mô hình và dữ liệu cùng tham gia một phép tính, chúng phải ở cùng thiết bị.",
                  dataMechanism:
                        'Nếu `torch.cuda.is_available()` là `True`, `device` là `"cuda"`; nếu không thì là `"cpu"`. `torch.ones(2, 3).to(device)` tạo Tensor shape `(2, 3)` trên thiết bị được chọn. `.cpu().numpy()` đưa Tensor về CPU và chuyển nó thành `ndarray` cùng shape.',
                  exampleFromNotebook:
                        'import torch\ndevice = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nt = torch.ones(2, 3).to(device)\nprint("numpy shape:", t.cpu().numpy().shape)',
                  exampleOutput: "numpy shape: (2, 3)",
                  beginnerGotcha:
                        "Đặt mô hình và dữ liệu ở hai thiết bị khác nhau sẽ gây lỗi khi chúng cùng tham gia phép tính. Tensor đang ở GPU cũng cần được đưa về CPU trước khi gọi `.numpy()`.",
                  advancedNote:
                        "Để kết quả thí nghiệm dễ lặp lại, có thể đặt seed bằng `torch.manual_seed(seed)` (và `torch.cuda.manual_seed_all(seed)` khi dùng GPU), đồng thời cấu hình `torch.backends.cudnn.deterministic` và `benchmark`. Các cờ này không bảo đảm kết quả giống hệt trên mọi phần cứng, phiên bản hay phép toán.",
                  realWorldLink:
                        "Cho phép chọn CPU/GPU và chuyển dữ liệu trước khi chạy mô hình (`us` C4).",
            },
            {
                  id: "u-8-1-2b",
                  unitCode: "8.1.2b",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "MLP: xếp `nn.Linear` bằng `nn.Sequential` với `nn.ReLU` ở giữa",
                  signature:
                        "nn.Sequential(nn.Linear(in_f, hid), nn.ReLU(), nn.Linear(hid, out))",
                  meaning: "**MLP** (mạng perceptron nhiều tầng) gồm các tầng `nn.Linear(in_features, out_features)` nối tiếp. `nn.Sequential(...)` chứa các tầng và lần lượt đưa đầu ra của tầng này vào tầng kế tiếp. Đặt `nn.ReLU()` giữa các tầng `Linear` để mạng học được quan hệ phi tuyến; ReLU đổi giá trị âm thành `0` và giữ nguyên giá trị không âm.",
                  why: "Nếu chỉ nối các tầng `nn.Linear` mà không có hàm kích hoạt phi tuyến, nhiều tầng vẫn chỉ biểu diễn được một ranh giới tuyến tính; `ReLU` giúp mạng học ranh giới phức tạp hơn.",
                  dataMechanism:
                        "`nn.ReLU()` biến `[-2.0, 0.0, 3.0]` thành `[0.0, 0.0, 3.0]`. Với đầu vào gồm 4 mẫu, mỗi mẫu có 256 đặc trưng (`(4, 256)`), các tầng `Linear(256, 128) → ReLU → Linear(128, 10)` lần lượt tạo đầu ra có shape `(4, 128)` rồi `(4, 10)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nrelu = nn.ReLU()\nv = torch.tensor([-2.0, 0.0, 3.0])\nv = relu(v)\nmlp = nn.Sequential(\n    nn.Linear(256, 128),\n    nn.ReLU(),\n    nn.Linear(128, 10),\n)\nx = torch.randn(4, 256)\nout = mlp(x)\nprint("ReLU([-2, 0, 3]):", v.tolist(), "| Input:", x.shape, "-> Output:", out.shape)',
                  exampleOutput:
                        "ReLU([-2, 0, 3]): [0.0, 0.0, 3.0] | Input: torch.Size([4, 256]) -> Output: torch.Size([4, 10])",
                  beginnerGotcha:
                        "Kích thước đầu ra của một tầng `Linear` phải khớp với `in_features` của tầng kế tiếp. Ở ví dụ này, tầng đầu ra 128 giá trị nên tầng sau nhận `nn.Linear(128, 10)`.",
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
                  meaning: "Trong phân loại nhiều lớp, tầng cuối thường trả về **logits**: điểm số thô cho mỗi lớp, chưa phải xác suất. `nn.CrossEntropyLoss()` nhận logits shape `(B, C)` (B mẫu, C lớp) và nhãn chỉ số lớp đúng kiểu `torch.long` shape `(B,)`. Khi cần đọc xác suất, `torch.softmax(logits, dim=1)` đổi điểm số trên trục lớp thành các giá trị từ 0 đến 1 có tổng bằng 1 cho mỗi mẫu. Để lấy số Python từ tensor loss gồm một giá trị, dùng `.item()`.",
                  why: "Khi huấn luyện với `nn.CrossEntropyLoss()`, truyền trực tiếp logits để hàm loss tự xử lý việc tính xác suất lớp; chỉ dùng `Softmax` riêng khi cần xem xác suất dự đoán.",
                  advancedNote:
                        "`nn.CrossEntropyLoss()` kết hợp `LogSoftmax` và `NLLLoss`. Cách tính gộp dùng biến đổi log-sum-exp để giảm nguy cơ tràn số hoặc tạo `NaN` so với tự tính `Softmax` rồi lấy log.",
                  dataMechanism:
                        "`logits` shape `(2, 3)` biểu diễn 2 mẫu và 3 lớp; `labels` kiểu `torch.long` shape `(2,)` chứa chỉ số lớp đúng `[0, 1]`. `criterion(logits, labels)` trả về một tensor loss gồm một giá trị. `torch.softmax(logits, dim=1)` tạo xác suất riêng cho từng mẫu.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nlogits = torch.tensor([[2.0, 0.5, -1.0], [0.1, 3.0, 0.2]])\nlabels = torch.tensor([0, 1], dtype=torch.long)\ncriterion = nn.CrossEntropyLoss()\nloss = criterion(logits, labels)\nprobs = torch.softmax(logits, dim=1)\nprint("loss:", round(loss.item(), 4))\nprint("probs:", probs.numpy().round(2))',
                  exampleOutput:
                        "loss: 0.1755\nprobs: [[0.79 0.18 0.04]\n [0.05 0.9  0.05]]",
                  beginnerGotcha:
                        "Không đặt `nn.Softmax` trước `nn.CrossEntropyLoss()`: hàm loss nhận đầu vào như logits thô và tự xử lý bước tính xác suất. Nhãn phải là chỉ số lớp kiểu `torch.long` (`int64`) với shape `(B,)`, không phải nhãn one-hot hay số thực.",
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
                  meaning: "**Hàm loss** đo độ sai lệch giữa dự đoán và đáp án. `nn.MSELoss()` dùng cho hồi quy, khi cần dự đoán một số liên tục; nó tính sai khác bình phương giữa dự đoán và đáp án. `nn.BCEWithLogitsLoss()` dùng cho phân loại nhị phân với một logit cho mỗi mẫu; nó nhận logit thô và tự xử lý bước Sigmoid bên trong. Nhãn nhị phân là số thực `0.0` hoặc `1.0`.",
                  why: "Chọn hàm loss theo loại bài toán: MSE cho giá trị liên tục, BCEWithLogits cho hai nhãn. BCEWithLogits nhận logits thô, không phải xác suất đã qua Sigmoid.",
                  advancedNote:
                        "`BCEWithLogitsLoss` gộp Sigmoid và Binary Cross-Entropy để tính ổn định hơn so với gọi riêng từng bước; công thức gộp giúp tránh các giá trị vô hạn hoặc `NaN` ở một số trường hợp cực trị.",
                  dataMechanism:
                        "`nn.MSELoss()` nhận `preds` và `targets` có cùng shape, ví dụ `(2,)`, để đo sai khác giữa các giá trị thực. `nn.BCEWithLogitsLoss()` nhận logits thô và nhãn `float32` gồm `0.0` hoặc `1.0`; hai tensor phải cùng shape.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nmse = nn.MSELoss()\nprint("MSE:", mse(torch.tensor([2.5, 4.0]), torch.tensor([2.0, 5.0])).item())\nbce = nn.BCEWithLogitsLoss()\nlogits = torch.tensor([2.0, -2.0])\ny_bin = torch.tensor([1.0, 0.0])\nprint("BCE:", round(bce(logits, y_bin).item(), 4))',
                  exampleOutput: "MSE: 0.625\nBCE: 0.1269",
                  beginnerGotcha:
                        "Với `BCEWithLogitsLoss`, nhãn phải là số thực `0.0`/`1.0` và shape phải khớp chính xác với logits: nếu logits có shape `(N, 1)`, nhãn cũng cần shape `(N, 1)`; nếu logits có shape `(N,)`, nhãn cần shape `(N,)`.",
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
                        "**Gradient** (đạo hàm) cho biết loss thay đổi theo một tham số. Autograd tự tính gradient:\n" +
                        "• `requires_grad=True`: yêu cầu theo dõi phép tính với `w`.\n" +
                        "• `loss.backward()`: tính gradient và lưu vào `w.grad`.\n" +
                        "• `torch.no_grad()`: cho phép tự cập nhật `w` mà không theo dõi phép cập nhật; `w.grad.zero_()` xóa gradient cũ trước lượt tính mới.",
                  why: "Mỗi lượt huấn luyện thông thường cần gradient mới. PyTorch cộng gradient mới vào `.grad` đang có, nên phải xóa gradient cũ trước lượt tiếp theo để cập nhật không trộn với kết quả trước.",
                  dataMechanism:
                        "Với `w = 2.0`, `x_in = 3.0` và `y_true = 10.0`, dự đoán `w * x_in` là `6.0`, nên loss bình phương sai khác là `16.0`. `loss.backward()` lưu gradient `-24.0` vào `w.grad`. Bước cập nhật với `lr = 0.05` đổi `w` thành `3.2`; tiếp đó `w.grad.zero_()` đưa gradient về `0.0`.",
                  advancedNote:
                        "Gradient là đạo hàm của loss theo tham số; với ví dụ này, `∂loss/∂w = 2 * (w * x_in - y_true) * x_in`. Nếu loss chưa được gộp thành một giá trị scalar, `backward()` cần thêm gradient đầu vào. Cộng dồn gradient có thể được dùng có chủ đích để gom nhiều mini-batch nhỏ.",
                  exampleFromNotebook:
                        'import torch\nw = torch.tensor(2.0, requires_grad=True)\nx_in = torch.tensor(3.0)\ny_true = torch.tensor(10.0)\nloss = (w * x_in - y_true) ** 2\nloss.backward()\nprint("loss:", loss.item(), "| w.grad:", w.grad.item())\nwith torch.no_grad():\n    w -= 0.05 * w.grad\nw.grad.zero_()\nprint("w after step:", round(w.item(), 2), "| w.grad after zero_:", w.grad.item())',
                  exampleOutput:
                        "loss: 16.0 | w.grad: -24.0\nw after step: 3.2 | w.grad after zero_: 0.0",
                  beginnerGotcha:
                        "Không cập nhật trực tiếp `w` bên ngoài `with torch.no_grad():`; PyTorch sẽ báo lỗi vì `w` đang được theo dõi để tính gradient.",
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
                  term: "Optimizer: vòng lặp huấn luyện 5 bước và đọc learning rate",
                  signature:
                        "opt.zero_grad() → out = model(x) → loss = ... → loss.backward() → opt.step()",
                  meaning: '**Optimizer** dùng gradient để cập nhật các tham số của mô hình. Với mỗi batch, ta xóa gradient cũ bằng `zero_grad()`, tính dự đoán `model(x)` và loss, gọi `loss.backward()` để tính gradient, rồi `step()` để cập nhật tham số. `SGD` điều chỉnh theo gradient và learning rate; `AdamW` còn dùng các gradient trước đó để chọn bước cập nhật. Có thể đọc learning rate hiện tại qua `opt.param_groups[0]["lr"]`.',
                  why: "Optimizer giúp áp dụng gradient nhất quán cho các tham số của mô hình sau mỗi batch.",
                  dataMechanism:
                        "Trong ví dụ, `model(x)` tạo dự đoán shape `(2, 2)` cho 2 mẫu. Loss được tính từ dự đoán và đáp án; `backward()` tính gradient, rồi `opt.step()` cập nhật tham số bằng optimizer `AdamW` với learning rate `0.01`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nmodel = nn.Linear(4, 2)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-2)\nx = torch.ones(2, 4)\ntarget = torch.ones(2, 2)\nopt.zero_grad()\nout = model(x)\nloss = ((out - target) ** 2).mean()\nloss.backward()\nopt.step()\nprint("loss:", round(loss.item(), 4), "| lr:", opt.param_groups[0]["lr"])',
                  exampleOutput: "loss: 1.0465 | lr: 0.01",
                  beginnerGotcha:
                        "Gọi `zero_grad()` trước khi tính gradient của batch mới; nếu không, gradient mới sẽ cộng vào gradient cũ đang có.",
                  advancedNote:
                        "`AdamW` dùng các ước lượng trung bình của gradient và có tùy chọn `weight_decay` để hạn chế trọng số quá lớn. Gradient accumulation là ngoại lệ có chủ đích: chia loss cho số mini-batch muốn gom, chỉ gọi `step()` sau khi đã cộng các gradient cần thiết. `param_groups` cho phép một optimizer dùng nhóm tham số với learning rate khác nhau.",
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
                  term: "Giới hạn độ lớn gradient với `clip_grad_norm_`",
                  signature:
                        "loss.backward() → torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0) → optimizer.step()",
                  meaning: "Gradient quá lớn có thể làm một bước cập nhật thay đổi tham số quá mạnh. `torch.nn.utils.clip_grad_norm_(parameters, max_norm)` kiểm tra độ lớn tổng hợp của gradient trong `parameters`; nếu vượt `max_norm`, hàm thu nhỏ các gradient theo cùng tỷ lệ để tổng độ lớn không vượt ngưỡng.",
                  why: "Giới hạn gradient trước khi cập nhật giúp tránh một bước cập nhật quá lớn.",
                  dataMechanism:
                        "Trong ví dụ, độ lớn gradient tổng hợp trước khi giới hạn là khoảng `632.5`, lớn hơn `max_norm=1.0`. Hàm thu nhỏ các gradient trước khi `opt.step()` dùng chúng để cập nhật tham số.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nlayer = nn.Linear(4, 2)\nopt = torch.optim.AdamW(layer.parameters(), lr=1e-3)\nopt.zero_grad()\nloss = (layer(torch.ones(2, 4)) * 100).sum()\nloss.backward()\noriginal_size = torch.nn.utils.clip_grad_norm_(layer.parameters(), max_norm=1.0)\nopt.step()\nprint("gradient size before clipping:", round(float(original_size), 1))',
                  exampleOutput: "gradient size before clipping: 632.5",
                  beginnerGotcha:
                        "Gọi `clip_grad_norm_` sau `optimizer.step()` là quá muộn vì tham số đã được cập nhật. Hãy gọi sau `loss.backward()` và trước `optimizer.step()`.",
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
                  meaning: '**Learning rate scheduler** thay đổi learning rate trong quá trình huấn luyện. `StepLR` giảm theo chu kỳ epoch; `CosineAnnealingLR` giảm dần theo lịch hình cosin; `ReduceLROnPlateau` theo dõi một giá trị như `val_loss` và giảm learning rate khi giá trị đó không cải thiện trong số epoch đã đặt ở `patience`. Với `mode="min"`, loss thấp hơn là tốt hơn; `factor` cho biết learning rate được nhân với bao nhiêu khi giảm.',
                  why: "Giảm learning rate ở giai đoạn sau có thể giúp các bước cập nhật nhỏ hơn; scheduler nào phù hợp còn tùy bài toán.",
                  dataMechanism:
                        "Trong vòng lặp huấn luyện chuẩn, cập nhật trọng số bằng `optimizer.step()` trước, rồi gọi scheduler ở cuối mỗi epoch. `StepLR` và `CosineAnnealingLR` tự đếm epoch nên gọi `scheduler.step()` **không đối số**; `ReduceLROnPlateau` cần chỉ số validation nên gọi `scheduler.step(val_loss)` sau khi tính `val_loss`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nopt1 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nstep_sched = torch.optim.lr_scheduler.StepLR(opt1, step_size=2, gamma=0.5)\nopt2 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\ncos_sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt2, T_max=4, eta_min=1e-4)\nfor _ in range(2):\n    opt1.step(); step_sched.step()\n    opt2.step(); cos_sched.step()\nopt3 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nplat_sched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt3, mode="min", factor=0.5, patience=0)\nfor val_loss in [0.45, 0.45]:\n    opt3.step(); plat_sched.step(val_loss)\nprint("StepLR:", opt1.param_groups[0]["lr"], "| Cosine:", round(opt2.param_groups[0]["lr"], 6), "| Plateau:", opt3.param_groups[0]["lr"])',
                  exampleOutput:
                        "StepLR: 0.0005 | Cosine: 0.00055 | Plateau: 0.0005",
                  beginnerGotcha:
                        "Gọi `StepLR.step()` hoặc `CosineAnnealingLR.step()` một lần ở cuối mỗi epoch theo lịch trong ví dụ; `ReduceLROnPlateau.step()` cần nhận `val_loss` sau khi đã tính giá trị đó.",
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
                  meaning: "Trọng số ban đầu được khởi tạo bằng các giá trị ngẫu nhiên phù hợp. Nếu mọi trọng số trong một tầng đều bắt đầu bằng `0`, các nơ-ron trong tầng bắt đầu giống nhau và khó học những đặc trưng khác nhau. **Phương sai** mô tả mức độ phân tán của các giá trị quanh trung bình; **fan-in** là số đầu vào nối tới một nơ-ron. `nn.init.xavier_uniform_()` là một cách khởi tạo cho tầng tuyến tính; `nn.init.kaiming_normal_()` thường dùng cho tầng đứng trước `ReLU` để giữ độ lớn tín hiệu phù hợp.",
                  why: "Cách khởi tạo phù hợp giúp tín hiệu không quá lớn hoặc quá nhỏ ngay từ những lượt tính đầu tiên.",
                  dataMechanism:
                        'Với `nn.Linear(64, 64)`, ví dụ cho độ lệch chuẩn trọng số khoảng `0.126` sau Xavier và `0.18` sau Kaiming với `nonlinearity="relu"`. Các giá trị này mô tả độ phân tán của trọng số được tạo ra.',
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlin_tanh = nn.Linear(64, 64)\nnn.init.xavier_uniform_(lin_tanh.weight)\nlin_relu = nn.Linear(64, 64)\nnn.init.kaiming_normal_(lin_relu.weight, nonlinearity="relu")\nprint("xavier std:", round(lin_tanh.weight.std().item(), 3), "| kaiming std:", round(lin_relu.weight.std().item(), 3))',
                  exampleOutput: "xavier std: 0.126 | kaiming std: 0.18",
                  beginnerGotcha:
                        "Không khởi tạo tất cả trọng số của một tầng bằng `0`: khi đó các nơ-ron bắt đầu giống nhau và không học được vai trò khác nhau.",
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
                        "• `autocast`: trên thiết bị hỗ trợ, tự chọn kiểu số thấp hơn cho một số phép tính; `enabled=use_cuda` tắt nó khi không có CUDA.\n" +
                        "• `GradScaler`: phóng đại loss trước `backward()` để giảm nguy cơ gradient nhỏ thành `0` ở `float16`.\n" +
                        "• Nếu cắt gradient, gọi `unscale_(opt)` trước khi clip; sau đó dùng `scaler.step(opt)` rồi `scaler.update()`.",
                  why: "Có thể giảm bộ nhớ VRAM hoặc tăng tốc một số phép tính trên GPU tương thích; mức lợi ích phụ thuộc phần cứng, mô hình và batch size.",
                  dataMechanism:
                        "`autocast` bao quanh bước tính dự đoán và loss. Sau đó `scale(loss).backward()` tính gradient đã được phóng đại; `unscale_(opt)` đưa gradient về tỷ lệ ban đầu trước khi cắt, `scaler.step(opt)` cập nhật tham số và `scaler.update()` điều chỉnh hệ số cho lượt sau.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nuse_cuda = torch.cuda.is_available()\ndev = "cuda" if use_cuda else "cpu"\nscaler = torch.amp.GradScaler("cuda", enabled=use_cuda)\nmodel = nn.Linear(4, 2).to(dev)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nopt.zero_grad()\nwith torch.amp.autocast("cuda", enabled=use_cuda):\n    out = model(torch.randn(2, 4, device=dev))\n    loss = out.sum()\nscaler.scale(loss).backward()\nscaler.unscale_(opt)\ntorch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)\nscaler.step(opt)\nscaler.update()\nprint("AMP training step completed")',
                  exampleOutput: "AMP training step completed",
                  advancedNote:
                        "`bfloat16` giữ phạm vi số gần `float32` hơn so với `float16`, nên ít gặp underflow và thường không cần `GradScaler`. Autocast không chuyển mọi phép toán sang cùng một kiểu; kiểu thực tế phụ thuộc phép toán và phần cứng.",
                  beginnerGotcha:
                        "Khi kết hợp `GradScaler` với `clip_grad_norm_`, gọi `scaler.unscale_(opt)` trước khi cắt để ngưỡng được áp dụng lên gradient ở tỷ lệ ban đầu.",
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
                  meaning: "`nn.Conv2d(in_channels, out_channels, kernel_size, stride, padding)` dùng các bộ lọc nhỏ để tìm mẫu trong dữ liệu 2D. `in_channels` phải khớp số kênh đầu vào; `out_channels` là số bộ lọc tạo ra. `kernel_size` là kích thước bộ lọc, `stride` là khoảng dịch chuyển mỗi lần, còn `padding` thêm viền số 0 quanh dữ liệu. Với bộ lọc `3×3`, `stride=1`, `padding=1`, chiều cao và rộng được giữ nguyên; không thêm padding thì mỗi chiều giảm 2.",
                  advancedNote:
                        "Kích thước đầu ra mỗi chiều là `floor((input + 2 * padding - kernel_size) / stride) + 1`. Bộ lọc dùng chung trọng số ở nhiều vị trí, nhờ đó nhận ra cùng mẫu dù mẫu xuất hiện ở chỗ khác.",
                  why: "Tích chập chia sẻ cùng bộ lọc trên mọi vị trí không gian nên nhận diện được mẫu cục bộ (cạnh, họa tiết âm thanh) bất kể vị trí xuất hiện với số tham số rất gọn.",
                  dataMechanism:
                        "Với đầu vào shape `(2, 1, 128, 173)`, `Conv2d(1, 32, kernel_size=3, padding=1)` giữ nguyên chiều cao và rộng, tạo `(2, 32, 128, 173)`. Bỏ padding cho `(2, 32, 126, 171)`; dùng `stride=2` cùng `padding=1` cho `(2, 32, 64, 87)`.",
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
                  term: "BatchNorm2d và khối ConvBlock (Conv2d → BatchNorm2d → ReLU)",
                  signature:
                        "nn.Sequential(nn.Conv2d(in_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU())",
                  meaning: "`nn.BatchNorm2d(out_c)` chuẩn hóa riêng từng kênh đầu ra của `Conv2d`, dùng các giá trị của batch trong lúc `train()` và thống kê đã lưu khi `eval()`. Sau chuẩn hóa, lớp này còn có thể học hệ số nhân và độ dịch. Vì vậy, trong khối `Conv2d → BatchNorm2d → ReLU`, thường đặt `bias=False` ở `Conv2d`: độ dịch của nó không cần thiết trước khi BatchNorm chuẩn hóa kênh. `nn.Sequential` xếp ba lớp theo đúng thứ tự đó.",
                  advancedNote:
                        "`nn.LayerNorm` là một kiểu chuẩn hóa khác, thường dùng cho vector hoặc chuỗi; nó chuẩn hóa theo các đặc trưng của từng mẫu thay vì theo batch như `BatchNorm2d`.",
                  why: "Tổ hợp `Conv2d(bias=False) → BatchNorm2d → ReLU` vừa loại bỏ tham số `bias` dư thừa vừa giúp tín hiệu qua nhiều tầng CNN ổn định hơn (dù không bảo đảm luôn hội tụ nhanh hơn cho mọi bài toán).",
                  dataMechanism:
                        "Batch shape `(4, 1, 32, 32)` qua `Conv2d` tạo 32 kênh shape `(4, 32, 32, 32)`. `BatchNorm2d(32)` chuẩn hóa riêng từng kênh; trong ví dụ, kênh đầu có mean gần `0` và độ lệch chuẩn gần `1`. `ReLU()` sau đó đổi các giá trị âm thành `0` mà không đổi shape.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nblock = nn.Sequential(\n    nn.Conv2d(1, 32, kernel_size=3, padding=1, bias=False),\n    nn.BatchNorm2d(32),\n    nn.ReLU(),\n)\nx = torch.randn(4, 1, 32, 32) * 5.0 + 10.0\nconv_out = block[0](x)\nbn_out = block[1](conv_out)\nrelu_out = block[2](bn_out)\nprint("out:", relu_out.shape, "| conv bias:", block[0].bias, "| before BN ch0 mean:", round(conv_out[:, 0].mean().item(), 2), "| after BN ch0 mean/std:", round(abs(bn_out[:, 0].mean().item()), 2), round(bn_out[:, 0].std().item(), 2))',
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
                  meaning: "Nếu giữ nguyên kích thước `(H, W)` lớn xuyên suốt mạng, bước duỗi phẳng sang `nn.Linear` sẽ tốn hàng chục nghìn chiều tính toán. **`nn.MaxPool2d(2, 2)`** chia mỗi kênh thành các ô `2×2` không chồng lấn và chỉ lấy **giá trị lớn nhất** mỗi ô (không có trọng số học), giúp giảm một nửa cả `H` và `W` để tóm tắt đặc trưng nổi bật và mở rộng vùng nhìn cho tầng sau. Ở cuối phần CNN, **`nn.AdaptiveAvgPool2d((1, 1))`** tự động tính cỡ cửa sổ để lấy trung bình toàn bộ `(H, W)` của mỗi kênh về đúng kích thước `1×1`.",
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
                  signature: "nn.Dropout(p=0.3) | nn.Dropout2d(p=0.2)",
                  meaning: "`model.train()` bật chế độ huấn luyện; `model.eval()` bật chế độ đánh giá. Trong lúc huấn luyện, `nn.Dropout(p)` ngẫu nhiên đổi từng giá trị thành `0` với xác suất `p` và tăng tỷ lệ các giá trị còn lại; ở chế độ đánh giá, Dropout giữ nguyên dữ liệu. Với bản đồ đặc trưng ảnh dạng `(B, C, H, W)`, `nn.Dropout2d(p)` thay vào đó tắt toàn bộ một số kênh `(H, W)` của từng mẫu. Cả hai cách đều giúp mô hình không phụ thuộc quá mức vào một vài giá trị trong dữ liệu huấn luyện.",
                  why: "Các giá trị lân cận trong một bản đồ đặc trưng 2D có thể giống nhau; tắt từng điểm riêng lẻ dễ để điểm gần đó bù lại. `Dropout2d` tắt cả kênh, buộc mô hình không phụ thuộc vào kênh đó.",
                  dataMechanism:
                        "Với `Dropout(p=0.5)` trên vector toàn số `1`, phần tử được giữ lại trở thành `2` còn phần tử bị tắt thành `0`. Với `Dropout2d(p=0.5)` trên shape `(1, 4, 3, 3)`, mỗi kênh được giữ hoặc tắt nguyên khối; ở chế độ đánh giá, đầu ra bằng đầu vào.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\ndrop1d = nn.Dropout(p=0.5)\nv1 = torch.ones(1, 6)\ndrop1d.train()\nv1_train = drop1d(v1)\ndrop2d = nn.Dropout2d(p=0.5)\nx2 = torch.ones(1, 4, 3, 3)\ndrop2d.train()\ny2_train = drop2d(x2)\nzero_channels = sum(int(y2_train[0, c].sum().item() == 0) for c in range(4))\ndrop2d.eval()\ny2_eval = drop2d(x2)\nprint("Dropout train:", v1_train.tolist()[0], "| Dropout2d zeroed ch:", zero_channels, "| eval sample:", y2_eval[0, 0, 0, 0].item())',
                  exampleOutput:
                        "Dropout train: [2.0, 0.0, 0.0, 2.0, 2.0, 0.0] | Dropout2d zeroed ch: 1 | eval sample: 1.0",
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
                  term: "Classifier UrbanSoundCNN và đếm số tham số có thể huấn luyện",
                  signature:
                        "torch.flatten(x, 1) → Linear(256, 128) → ReLU → Dropout → Linear(128, 10) | sum(p.numel() ...)",
                  meaning: "Sau `AdaptiveAvgPool2d((1, 1))`, đặc trưng có shape `(B, 256, 1, 1)`. `torch.flatten(x, 1)` giữ trục batch `B` và đổi mỗi mẫu thành vector 256 giá trị. Khối classifier đưa vector qua `Linear(256, 128) → ReLU() → Dropout(0.3) → Linear(128, 10)` để tạo 10 logits. `model.parameters()` cung cấp các tensor trọng số và bias; cộng `p.numel()` cho những tham số có `requires_grad=True` để đếm số giá trị sẽ được huấn luyện.",
                  why: "Nối trọn vẹn đầu ra bản đồ đặc trưng 2D sang vector phân loại đa lớp và kiểm soát quy mô tham số trước khi train.",
                  dataMechanism:
                        "`(4, 256, 1, 1)` → `torch.flatten(feat, 1)` → `(4, 256)` → `Linear(256, 128)` (`256*128 + 128 = 32896` tham số) → `ReLU` → `Dropout` → `Linear(128, 10)` (`128*10 + 10 = 1290` tham số) → `(4, 10)`. Tổng = `32896 + 1290 = 34186`.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclf = nn.Sequential(nn.Linear(256, 128), nn.ReLU(), nn.Dropout(0.3), nn.Linear(128, 10))\nfeat = torch.randn(4, 256, 1, 1)\nlogits = clf(torch.flatten(feat, 1))\ntotal = sum(p.numel() for p in clf.parameters() if p.requires_grad)\nprint(logits.shape, total)",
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
                  meaning: "Khi các tầng không chỉ chạy nối tiếp, ta có thể tự định nghĩa mô hình bằng một lớp kế thừa `nn.Module`. Gọi `super().__init__()` trong `__init__`, khai báo các tầng con, rồi viết `forward(self, x)` để mô tả cách dữ liệu đi qua chúng. `nn.ModuleList([...])` đăng ký một nhóm tầng theo thứ tự để lặp; `nn.ModuleDict({...})` đăng ký các tầng theo tên. List hoặc dict Python thông thường không đăng ký các tầng con cho PyTorch. Gọi `model(x)` để PyTorch chạy phương thức `forward`.",
                  why: "Các tầng được đăng ký để `model.parameters()` tìm thấy chúng khi tạo optimizer và để `model.to(device)` chuyển cả mô hình cùng các tầng con.",
                  dataMechanism:
                        "`SkipNet(4, 2)` dùng `ModuleDict` lưu hai tầng `Linear(4, 2)` có 10 tham số mỗi tầng, cùng `ModuleList` chứa một `Linear(2, 2)` có 6 tham số: tổng cộng `26` tham số.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nclass SkipNet(nn.Module):\n    def __init__(self, in_f, out_f):\n        super().__init__()\n        self.layers = nn.ModuleDict({"main": nn.Linear(in_f, out_f), "skip": nn.Linear(in_f, out_f)})\n        self.blocks = nn.ModuleList([nn.Linear(out_f, out_f)])\n        self.act = nn.ReLU()\n    def forward(self, x):\n        h = self.act(self.layers["main"](x) + self.layers["skip"](x))\n        for b in self.blocks:\n            h = b(h)\n        return h\nnet = SkipNet(4, 2)\nout = net(torch.randn(3, 4))\nprint("out:", out.shape, "| params:", sum(p.numel() for p in net.parameters()))',
                  exampleOutput: "out: torch.Size([3, 2]) | params: 26",
                  beginnerGotcha:
                        "Gọi `super().__init__()` trước khi gán tầng con. Nếu lưu nhiều tầng trong list/dict Python thường thay vì `nn.ModuleList`/`nn.ModuleDict`, PyTorch sẽ không tìm thấy tham số đó qua `model.parameters()`.",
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
                        "class ResidualBlock(nn.Module): return self.act(self.conv(x) + self.shortcut(x))",
                  meaning: "Ở mạng sâu, gradient có thể nhỏ dần khi truyền ngược về các tầng đầu (**vanishing gradient**), khiến những tầng đó cập nhật ít. `ResidualBlock` có nhánh chính `self.conv(x)` và nhánh tắt `self.shortcut(x)`; cộng hai đầu ra rồi đưa qua ReLU. Phép cộng cần hai nhánh có shape tương thích, thường là cùng `(B, C, H, W)`. Nếu số kênh hoặc kích thước không gian đổi, nhánh tắt dùng `Conv2d` với kernel `1×1` và stride phù hợp để khớp shape trước khi cộng.",
                  advancedNote:
                        "Khi `stride=1` và số kênh không đổi, nhánh tắt có thể để rỗng để `x` đi qua nguyên vẹn. Kernel `1×1` kết hợp stride có thể đổi số kênh và giảm chiều cao/rộng mà không kết hợp các vị trí lân cận.",
                  why: "Đường tắt cho tín hiệu và gradient có thêm lối truyền trực tiếp, thường giúp huấn luyện mạng sâu dễ hơn (hiệu quả cuối vẫn phụ thuộc dữ liệu và cách train).",
                  dataMechanism:
                        "Với input `(2, 32, 32, 32)`: `ResidualBlock(32, 32, stride=1)` giữ `shortcut` rỗng (`0` tầng con) và xuất `(2, 32, 32, 32)`; còn `ResidualBlock(32, 64, stride=2)` dùng `shortcut` gồm `Conv2d 1×1` + `BatchNorm2d` (`2` tầng con) để biến đổi đường tắt từ `(2, 32, 32, 32)` sang `(2, 64, 16, 16)` khớp với nhánh chính.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nclass ResidualBlock(nn.Module):\n    def __init__(self, in_c, out_c, stride=1):\n        super().__init__()\n        self.conv = nn.Sequential(\n            nn.Conv2d(in_c, out_c, 3, stride=stride, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU(),\n            nn.Conv2d(out_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c),\n        )\n        self.shortcut = nn.Sequential() if (stride == 1 and in_c == out_c) else nn.Sequential(\n            nn.Conv2d(in_c, out_c, 1, stride=stride, bias=False), nn.BatchNorm2d(out_c)\n        )\n        self.act = nn.ReLU()\n    def forward(self, x): return self.act(self.conv(x) + self.shortcut(x))\nb_same = ResidualBlock(32, 32, stride=1)\nb_down = ResidualBlock(32, 64, stride=2)\nx = torch.randn(2, 32, 32, 32)\nprint("stride=1:", b_same(x).shape, "shortcut layers:", len(b_same.shortcut), "| stride=2:", b_down(x).shape, "shortcut layers:", len(b_down.shortcut))',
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
                  meaning: "**Transfer learning** bắt đầu từ mô hình đã huấn luyện trước đó. Ta giữ phần trích xuất đặc trưng (**backbone**), thay phần phân loại cuối (**head**) cho số lớp mới, rồi đặt `requires_grad = False` cho các tham số backbone để không cập nhật chúng. Khi tạo optimizer, chỉ truyền vào các tham số có `requires_grad=True` để huấn luyện phần còn lại.",
                  why: "Tận dụng được đặc trưng tổng quát đã học và giảm số tham số cần tối ưu; hiệu quả phụ thuộc mức độ tương đồng giữa dữ liệu gốc và bài toán mới.",
                  dataMechanism:
                        "`backbone` gồm `Linear(8, 16)` bị đặt `p.requires_grad = False` (0 tham số train), nối với `head = Linear(16, 3)` (`16*3 + 3 = 51` tham số mở khóa). Sau 1 bước `backward()` + `opt.step()`, `backbone[0].weight` giữ nguyên hoàn toàn (`backbone frozen: True`), còn `head.weight` đã thay đổi (`head updated: True`).",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nbackbone = nn.Sequential(nn.Linear(8, 16), nn.ReLU())\nfor p in backbone.parameters():\n    p.requires_grad = False\nhead = nn.Linear(16, 3)\nmodel = nn.Sequential(backbone, head)\nw_bb0 = backbone[0].weight.tolist()\nw_hd0 = head.weight.tolist()\ntrainable = [p for p in model.parameters() if p.requires_grad]\nopt = torch.optim.AdamW(trainable, lr=1e-2)\nopt.zero_grad()\nmodel(torch.randn(2, 8)).sum().backward()\nopt.step()\nprint("Trainable params:", sum(p.numel() for p in trainable), "| backbone frozen:", w_bb0 == backbone[0].weight.tolist(), "| head updated:", w_hd0 != head.weight.tolist())',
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
                  meaning: "`nn.Embedding(num_embeddings, embedding_dim)` là bảng vector có thể học: mỗi ID nguyên chọn một hàng, rồi trả về vector dài `embedding_dim`. Nếu đầu vào có shape `(B, T)`, đầu ra có shape `(B, T, embedding_dim)`. `padding_idx=0` đánh dấu ID đệm để gradient không cập nhật hàng đó; PyTorch khởi tạo hàng này bằng `0` theo mặc định.",
                  why: "Biến chỉ số nguyên rời rạc thành vector liên tục có thể tối ưu bằng gradient, nơi các mã cùng ngữ cảnh tự dịch gần nhau trong không gian vector.",
                  dataMechanism:
                        "`ids` shape `(2, 5)` kiểu `torch.long` đi qua `nn.Embedding(50, 8, padding_idx=0)` tạo đầu ra shape `(2, 5, 8)`. Sau bước cập nhật trong ví dụ, hàng đệm `0` vẫn toàn số `0`, còn hàng `1` thay đổi vì ID đó xuất hiện trong dữ liệu.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nemb = nn.Embedding(50, 8, padding_idx=0)\nids = torch.tensor([[1, 5, 9, 0, 0], [3, 7, 2, 4, 0]])\nw1_before = emb.weight[1].tolist()\ne = emb(ids)\ne.sum().backward()\nwith torch.no_grad():\n    emb.weight -= 0.1 * emb.weight.grad\nprint("ids:", ids.shape, ids.dtype, "-> emb:", e.shape, "| pad row sum:", emb.weight[0].abs().sum().item(), "| token 1 updated:", w1_before != emb.weight[1].tolist())',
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
                  meaning: "**`nn.Conv1d(in_C, out_C, kernel_size, padding)`** là phiên bản 1 chiều của `Conv2d`: thay vì trượt trên mặt phẳng `(H, W)`, bộ lọc trượt dọc theo 1 trục chuỗi/thời gian `T` để dò cụm mẫu ngắn (như cụm `k` từ liên tiếp hoặc đoạn sóng âm 1D). Điểm quan trọng nhất là quy ước trục: `nn.Embedding` xuất `(B, T, C)` (trục thời gian đứng trước, kênh đặc trưng đứng cuối), còn `nn.Conv1d` bắt buộc trục kênh `C` đứng ở vị trí `1`: **`(B, C, T)`**. Ta dùng **`.transpose(1, 2)`** để hoán đổi trục `1` và `2` trước khi đưa vào `Conv1d`.",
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
                  meaning: "`nn.LSTM` đọc chuỗi theo thứ tự thời gian. Bên trong, các **cổng** là phép tính học được để chọn thông tin nào được giữ hoặc cập nhật ở mỗi bước. Với `batch_first=True`, đầu vào có shape `(B, T, D)` (batch, số bước, đặc trưng). LSTM trả `outputs` cho mọi bước với shape `(B, T, H)` và trạng thái cuối `(h_n, c_n)`. `h_n[-1]` là trạng thái ẩn cuối của lớp LSTM cuối cùng, shape `(B, H)`, thường đưa vào tầng phân loại; `c_n` là trạng thái nội bộ được truyền qua chuỗi.",
                  why: "Khác với `Conv1d` chỉ quét cửa sổ cục bộ `k` bước, `LSTM` tích lũy ngữ cảnh tuần tự từ đầu đến cuối chuỗi theo thứ tự thời gian.",
                  dataMechanism:
                        "Với `B=3`, `T=10`, `D=16`, `H=32` và một lớp LSTM: `outputs` có shape `(3, 10, 32)`; `h_n` và `c_n` mỗi tensor có shape `(1, 3, 32)`. Lấy `h_n[-1]` tạo `(3, 32)`, rồi `Linear(32, 4)` tạo logits `(3, 4)`.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclass LSTMClassifier(nn.Module):\n    def __init__(self, vocab, emb_d, hid_d, n_cls):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb_d, padding_idx=0)\n        self.lstm = nn.LSTM(emb_d, hid_d, batch_first=True)\n        self.fc = nn.Linear(hid_d, n_cls)\n    def forward(self, ids):\n        outputs, (h_n, c_n) = self.lstm(self.emb(ids))\n        return outputs.shape, h_n.shape, c_n.shape, self.fc(h_n[-1]).shape\nids = torch.tensor([[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]])\nprint(LSTMClassifier(50, 16, 32, 4)(ids))",
                  exampleOutput:
                        "(torch.Size([3, 10, 32]), torch.Size([1, 3, 32]), torch.Size([1, 3, 32]), torch.Size([3, 4]))",
                  beginnerGotcha:
                        "Nếu bỏ `batch_first=True`, `nn.LSTM` mặc định hiểu shape là `(T, B, D)` thay vì `(B, T, D)`. Khi cả `B` và `T` đều hợp lệ, chương trình có thể chạy nhưng đọc nhầm trục batch thành trục thời gian.",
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
                  meaning: "Một **batch** là nhóm mẫu được xử lý cùng nhau; `batch_size` là số mẫu tối đa trong nhóm. Một **epoch** là một lượt xử lý hết các mẫu của `Dataset`. `Dataset` cung cấp tổng số mẫu qua `__len__()` và trả một mẫu qua `__getitem__(idx)`; `DataLoader` gọi các phương thức này để tạo batch:\n• **`shuffle`**: `True` ở `train` để xáo trộn mỗi epoch; `False` ở `val`/`test`.\n• **`num_workers`**: số tiến trình nền đọc dữ liệu; `0` dùng tiến trình chính.\n• **`pin_memory=True`**: ghim RAM trang cố định giúp chép batch sang GPU CUDA nhanh hơn.\n• **`drop_last=True`**: bỏ batch cuối nếu batch đó còn ít mẫu hơn `batch_size`.",
                  why: "Bật `shuffle=True` ở tập `test` làm lệch thứ tự dự đoán so với bảng tên tệp gốc; tách `Dataset` và `DataLoader` cũng giúp chỉ nạp batch cần thiết vào RAM thay vì nạp toàn bộ dữ liệu lớn cùng lúc.",
                  dataMechanism:
                        "`ToyDataset` có 5 mẫu tensor `(3,)` mang giá trị chỉ số `0..4`. Với `shuffle=False`, `DataLoader(ds, batch_size=2, shuffle=False)` trả 3 lượt có shape `[(2, 3), (2, 3), (1, 3)]` (batch cuối chỉ còn 1 mẫu nên có cỡ `1`). Với `shuffle=True`, các chỉ số được xáo trộn thứ tự (`[[4, 0], [1, 2], [3]]`). `len(loader)` là `3` (số batch), còn `len(ds)` là `5` (số mẫu).",
                  exampleFromNotebook:
                        'import torch\nfrom torch.utils.data import Dataset, DataLoader\nclass ToyDataset(Dataset):\n    def __len__(self): return 5\n    def __getitem__(self, idx): return torch.full((3,), idx), idx % 2\nds = ToyDataset()\ntorch.manual_seed(42)\nseq_shapes = [tuple(bx.shape) for bx, _ in DataLoader(ds, batch_size=2, shuffle=False, num_workers=0, pin_memory=False, drop_last=False)]\nshuf_idx = [bx[:, 0].tolist() for bx, _ in DataLoader(ds, batch_size=2, shuffle=True, num_workers=0, pin_memory=False, drop_last=False)]\nprint("shuffle=False shapes:", seq_shapes, "| shuffle=True idx:", shuf_idx, "| batches:", len(DataLoader(ds, batch_size=2)))',
                  exampleOutput:
                        "shuffle=False shapes: [(2, 3), (2, 3), (1, 3)] | shuffle=True idx: [[4, 0], [1, 2], [3]] | batches: 3",
                  beginnerGotcha:
                        "`len(loader)` đếm số batch; `len(ds)` đếm số mẫu. Hai con số này thường khác nhau.",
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
                  meaning: "Mặc định `DataLoader` dùng `torch.stack` để xếp chồng các mẫu thành một tensor, nên sẽ báo lỗi ngay nếu các mẫu trong batch có độ dài khác nhau (như câu văn dài ngắn khác nhau hoặc đoạn âm thanh chưa cắt đều). Tham số **`collate_fn`** cho phép thay thế bước gom mặc định đó: `DataLoader` trao cho nó danh sách thô `[(x_0, y_0), (x_1, y_1), ...]` vừa lấy từ `__getitem__`, và hàm này dùng **`pad_sequence(..., batch_first=True, padding_value=0.0)`** đệm thêm `0.0` (có thể đổi `padding_value` sang giá trị khác như ID đệm riêng) vào đuôi mẫu ngắn cho bằng đúng mẫu dài nhất trong batch.",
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
                  meaning: "Hai lớp `Dropout` và `BatchNorm` hoạt động khác nhau lúc học và lúc kiểm thử: **`model.train()`** bật chế độ học (`Dropout` tắt ngẫu nhiên phần tử; `BatchNorm` chuẩn hóa bằng trung bình/phương sai của chính batch hiện tại và cập nhật thống kê tích lũy). **`model.eval()`** chuyển sang chế độ đánh giá (`Dropout` tắt hoàn toàn; `BatchNorm` dùng thống kê tích lũy đã học). Riêng **`torch.no_grad()`** tắt việc xây dựng đồ thị đạo hàm Autograd để tiết kiệm VRAM và tăng tốc.",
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
                  meaning: "`model.state_dict()` là bộ trọng số và trạng thái các tầng cần lưu. Để suy luận sau này, thường chỉ cần lưu rồi nạp lại phần này. Để **resume** huấn luyện gần đúng từ lần bị ngắt, lưu thêm epoch hiện tại, `optimizer.state_dict()` và `scheduler.state_dict()` để khôi phục bộ tối ưu cùng lịch learning rate. `map_location` trong `torch.load(path, map_location=...)` chọn thiết bị sẽ nhận tensor khi nạp.",
                  why: "Giúp khôi phục trạng thái mô hình, bộ tối ưu và lịch `lr` sau khi phiên GPU (Colab/Kaggle) bị ngắt thay vì phải train lại từ epoch `1`.",
                  advancedNote:
                        "Ví dụ dùng `tempfile.TemporaryDirectory()` để tạo thư mục tạm chứa một tệp checkpoint thật; thư mục được dọn khi khối `with` kết thúc.",
                  dataMechanism:
                        "Ví dụ lưu checkpoint vào tệp `checkpoint.pt`, sau đó nạp lại lên CPU và khôi phục trọng số, optimizer, scheduler. Giá trị `epoch=5` trong tệp cho biết lượt tiếp theo sẽ bắt đầu ở epoch `6`.",
                  exampleFromNotebook:
                        'import tempfile, torch, torch.nn as nn\ntorch.manual_seed(0)\nm = nn.Linear(4, 2)\nopt = torch.optim.AdamW(m.parameters(), lr=1e-3)\nsched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt, mode="min")\nopt.zero_grad(); m(torch.ones(2, 4)).sum().backward(); opt.step(); sched.step(0.42)\ncheckpoint = {"epoch": 5, "model": m.state_dict(), "opt": opt.state_dict(), "scheduler": sched.state_dict(), "best_val_loss": 0.42}\nwith tempfile.TemporaryDirectory() as folder:\n    path = f"{folder}/checkpoint.pt"\n    torch.save(checkpoint, path)\n    ckpt = torch.load(path, map_location="cpu", weights_only=True)\n    m.load_state_dict(ckpt["model"])\n    opt.load_state_dict(ckpt["opt"])\n    sched.load_state_dict(ckpt["scheduler"])\n    print("resume epoch:", ckpt["epoch"] + 1, "| lr:", opt.param_groups[0]["lr"], "| model keys:", list(ckpt["model"].keys()))',
                  exampleOutput:
                        "resume epoch: 6 | lr: 0.001 | model keys: ['weight', 'bias']",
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
                  meaning: "Có thể lưu tensor đặc trưng ra tệp `.pt` để không phải tính lại mỗi epoch. `float32` dùng 4 byte cho mỗi giá trị; `float16` dùng 2 byte, nên giảm khoảng một nửa dung lượng nhưng biểu diễn số kém chính xác hơn. `.half()` đổi tensor sang `float16`; khi nạp tensor vào mô hình dùng `float32`, gọi `.float()` để chuyển kiểu lại. Hãy kiểm tra chất lượng mô hình sau khi đổi kiểu, vì có thể mất một phần độ chính xác.",
                  advancedNote:
                        "`float16` giữ khoảng 3–4 chữ số có nghĩa so với khoảng 7 của `float32`; làm tròn do đổi kiểu có thể ảnh hưởng khác nhau tùy dữ liệu và mô hình.",
                  why: "Cắt một nửa dung lượng lưu cache `.pt` và loại bỏ bước đọc/biến đổi `.wav` lặp lại ở mỗi epoch.",
                  dataMechanism:
                        "Tensor shape `(128, 173)` có `88576` byte ở `float32`, còn `44288` byte sau `.half()`. Ví dụ lưu tensor `float16` vào tệp tạm `.pt`, nạp lại và gọi `.float()` để khôi phục kiểu `float32`.",
                  exampleFromNotebook:
                        'import tempfile, torch\nspec = torch.randn((128, 173), dtype=torch.float32)\nwith tempfile.TemporaryDirectory() as folder:\n    path = f"{folder}/spec.pt"\n    torch.save(spec.half(), path)\n    restored = torch.load(path, weights_only=True).float()\n    print("Orig:", spec.dtype, spec.nbytes, "B | Half:", spec.half().dtype, spec.half().nbytes, "B | Restored:", restored.dtype)',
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
                  meaning: "Hook là hàm PyTorch gọi khi dữ liệu chạy qua một tầng. `layer.register_forward_hook(fn)` đăng ký hàm nhận tầng, đầu vào và đầu ra; nó hữu ích để quan sát đầu ra trung gian mà không sửa lớp mô hình. Lệnh trả về `handle`; gọi `handle.remove()` khi đã xong để ngừng gọi hook.",
                  advancedNote:
                        "Nếu lưu tensor đầu ra đầy đủ, nó có thể giữ thêm bộ nhớ; khi chỉ cần kiểm tra hình dạng, lưu `output.shape` thay vì giữ tensor.",
                  why: "Cho phép trích xuất đặc trưng trung gian từ mô hình có sẵn (như ResNet) hoặc kiểm tra giá trị kích hoạt nội bộ mà không sửa cấu trúc lớp.",
                  dataMechanism:
                        "Hook gắn vào `m[0]` (`Linear(4, 3)`) lưu `output.shape` sau mỗi lần tầng chạy. Lượt đầu thêm shape `(2, 3)` vào `captured`; sau `handle.remove()`, lượt tiếp theo không thêm shape mới nên độ dài danh sách vẫn là `1`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nm = nn.Sequential(nn.Linear(4, 3), nn.ReLU())\ncaptured = []\nhandle = m[0].register_forward_hook(lambda mod, inp, out: captured.append(out.shape))\n_ = m(torch.randn(2, 4))\nhandle.remove()\n_ = m(torch.randn(2, 4))\nprint("Captured count:", len(captured), "| shape:", captured)',
                  exampleOutput:
                        "Captured count: 1 | shape: [torch.Size([2, 3])]",
                  beginnerGotcha:
                        "Nếu quên gọi `handle.remove()`, hook vẫn chạy ở những lượt forward tiếp theo, kể cả khi không còn cần quan sát tầng đó.",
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
                  meaning: "Để dự đoán một mẫu, đặt mô hình ở chế độ `eval()`, thêm chiều batch bằng `.unsqueeze(0)` vào phổ 3D `(C, H, W)`, rồi chuyển dữ liệu sang cùng thiết bị với mô hình. Chạy dự đoán trong `torch.no_grad()` khi không cần tính gradient. Đầu ra của classifier là logits; `torch.softmax(logits, dim=1)` đổi chúng thành xác suất theo lớp. `np.argsort(probs)[::-1][:K]` lấy chỉ số của `K` xác suất lớn nhất.",
                  why: "Thêm chiều batch giúp một mẫu được xử lý theo cùng quy ước shape như batch huấn luyện; chuyển thiết bị và kết quả về CPU/NumPy giúp mô hình chạy và xác suất được hiển thị đúng.",
                  dataMechanism:
                        "1 phổ 3D `(1, 128, 173)` → `.unsqueeze(0).to(dev)` → `(1, 1, 128, 173)` trên `dev` → qua `mini_cnn` `(Conv2d(1, 4) → BatchNorm2d(4) → AdaptiveAvgPool2d((1, 1)))` thành `(1, 4, 1, 1)` → `torch.flatten(..., 1)` thành `(1, 4)` → `fc_head` ra logits `(1, 4)` → `softmax(..., dim=1)[0].cpu().numpy()` thành vector `(4,)` → `np.argsort(probs)[::-1][:3]` lấy Top-3 chỉ số.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn, numpy as np\ntorch.manual_seed(42)\ndev = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nmini_cnn = nn.Sequential(nn.Conv2d(1, 4, 3, padding=1, bias=False), nn.BatchNorm2d(4), nn.AdaptiveAvgPool2d((1, 1))).to(dev)\nfc_head = nn.Linear(4, 4).to(dev)\nspec = torch.randn(1, 128, 173)\nmini_cnn.eval(); fc_head.eval()\nspec_input = spec.unsqueeze(0).to(dev)\nwith torch.no_grad():\n    feat = torch.flatten(mini_cnn(spec_input), 1)\n    probs = torch.softmax(fc_head(feat), dim=1)[0].cpu().numpy()\ntop3 = np.argsort(probs)[::-1][:3]\nprint("in:", spec_input.shape, "| probabilities:", probs.shape, "| top-k count:", len(top3))',
                  exampleOutput:
                        "in: torch.Size([1, 1, 128, 173]) | probabilities: (4,) | top-k count: 3",
                  beginnerGotcha:
                        "Không nên mặc định rằng mọi `BatchNorm2d` đều báo lỗi với tensor 3D: PyTorch có thể hiểu shape `(C, H, W)` là một mẫu đơn. Dù vậy, thêm chiều batch giúp giữ shape nhất quán với đầu ra mà classifier mong đợi. Dữ liệu và mô hình cũng phải ở cùng thiết bị.",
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
                  meaning: "Huấn luyện quá nhiều epoch dễ khiến mô hình học thuộc tập `train` làm `val_loss` bắt đầu tăng trở lại (overfitting). **Early Stopping** theo dõi `val_loss` sau mỗi epoch: mỗi khi `val_loss` lập kỷ lục thấp mới, ta dùng **`copy.deepcopy(model.state_dict())`** sao chép sâu toàn bộ tensor trọng số thành bản độc lập trong RAM (tránh gán tham chiếu trực tiếp để rồi bị các epoch sau ghi đè lên mất) và đặt lại bộ đếm `wait = 0`; nếu `val_loss` không giảm trong `patience` epoch liên tiếp (`wait >= patience`) thì dừng vòng lặp sớm, rồi **nạp lại `best_weights`** thay vì giữ trọng số ở epoch cuối cùng.",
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
                  meaning: "**Ablation Study** (thực nghiệm loại bỏ/cô lập từng phần) là cách kiểm chứng khoa học bằng việc chỉ bật hoặc tắt **một thay đổi tại một thời điểm** so với mô hình gốc (baseline), giúp đo chính xác đóng góp thực của từng kỹ thuật (như từng phép tăng cường dữ liệu hay Dropout). **Error Analysis** đọc Ma trận nhầm lẫn (Confusion Matrix `cm`, hàng là nhãn thật `y_true`, cột là nhãn dự đoán `y_pred`), chuẩn hóa tỷ lệ theo từng hàng và che đường chéo chính (`y_true == y_pred`) để tìm nhanh các cặp lớp hay nhầm lẫn nhất.",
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
                  prompt: "Vì sao khi huấn luyện bằng `nn.CrossEntropyLoss()` ta truyền logits thô thay vì đặt `nn.Softmax(dim=1)` ở cuối `forward()`?",
                  options: [
                        "`CrossEntropyLoss` chỉ chấp nhận giá trị âm, không nhận xác suất dương",
                        "Hàm `nn.Softmax` chỉ chạy được khi mô hình đang ở lúc đánh giá kiểm thử",
                        "`CrossEntropyLoss` nhận logits và tự xử lý bước xác suất; đưa xác suất vào sẽ bị hiểu nhầm là logits",
                        "`nn.Softmax` tự đổi nhãn `labels` từ `int64` sang `float32` gây lỗi kiểu",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`CrossEntropyLoss` nhận logits thô và tự xử lý các phép tính cần thiết; `Softmax` chỉ cần gọi riêng khi muốn xem xác suất dự đoán.",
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
                        "`backward()` cộng gradient mới vào `.grad` hiện có, vì vậy vòng lặp thông thường cần xóa gradient cũ trước khi tính gradient của batch mới.",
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
                        "Gọi `unscale_(opt)` để đưa gradient về tỷ lệ ban đầu trước khi cắt; sau đó `step(opt)` cập nhật tham số và `update()` điều chỉnh hệ số cho lượt tiếp theo.",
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
                        "`Conv2d` chỉ cho phép `bias=False` khi `padding=1`",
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
                        "Kiến trúc đưa vector 256 chiều qua lớp ẩn 128 (`Linear(256, 128) → ReLU() → Dropout`) rồi tới `Linear(128, num_classes)`.",
            },
            {
                  id: "q-8-2-3-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-2c", "u-8-2-3"],
                  assesses: ["u-8-2-3"],
                  prompt: "Khi cài `ResidualBlock(in_c=32, out_c=64, stride=2)`, vì sao dòng `return self.act(self.conv(x) + x)` sẽ báo lỗi `RuntimeError`?",
                  options: [
                        "`self.conv(x)` ra `(B, 64, H/2, W/2)` khác shape `x` nên cần `shortcut` `1×1`",
                        "`nn.ReLU()` không thể nhận đầu vào là kết quả cộng của hai tensor",
                        "PyTorch cấm cộng trực tiếp hai tensor đang có cùng kích thước batch `B` với nhau",
                        "Tham số `stride=2` tự động biến tầng tích chập 2D thành phép tích chập 1D",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Phép cộng hai nhánh cần shape tương thích. Ở đây `stride=2` giảm kích thước không gian và `out_c=64` đổi số kênh, nên nhánh `x` cần được chuyển đổi bằng `shortcut` trước khi cộng.",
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
                        "Hook vẫn chạy ở các lượt `model(x)` tiếp theo; nếu callback tiếp tục lưu tensor đầu ra, bộ nhớ có thể tăng",
                        "PyTorch tự động gỡ bỏ hook khỏi tầng mạng ngay sau lần chạy `model(x)` đầu tiên",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Hook vẫn được gọi cho tới khi tháo bằng `handle.remove()`. Nếu callback giữ lại tensor đầu ra ở mỗi lượt, việc lưu đó có thể làm bộ nhớ tăng.",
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
                        "Vì `.unsqueeze(0)` thêm chiều batch để mẫu đơn có shape nhất quán với dữ liệu huấn luyện",
                        "Vì `.unsqueeze(0)` chuyển đổi kiểu dữ liệu tensor từ `float16` sang chuẩn `float32`",
                        "Vì `.unsqueeze(0)` tự động di chuyển tensor âm thanh từ CPU lên thiết bị GPU CUDA",
                        "Vì `.unsqueeze(0)` tự tính xác suất bằng `torch.softmax`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Thêm chiều batch giúp các bước tiếp theo nhận cùng quy ước shape như khi xử lý batch. Một số tầng có thể chấp nhận mẫu 3D không có batch, nên mục đích không phải tránh lỗi BatchNorm bắt buộc.",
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
                  prompt: "Cho `t = torch.randn(4, 10)`. `t.argmax(dim=1)` có shape nào? Lưu ý nào đúng nếu gọi `.mean()` trên một Tensor kiểu `int64`?",
                  options: [
                        "`argmax(dim=1)` cho `(4,)`; `.mean()` trên `int64` báo lỗi",
                        "`argmax(dim=1)` trả về giá trị lớn nhất thay vì chỉ số; `.mean()` luôn chạy trên `int64`",
                        "`argmax(dim=1)` cho shape `(10,)` và đổi các giá trị thành số thực",
                        "`torch.randn(4, 10)` chỉ sinh số nguyên từ `0` đến `9`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`torch.randn` tạo số thực ngẫu nhiên; `.argmax(dim=1)` trả chỉ số cột lớn nhất của mỗi hàng nên shape là `(4,)`. `.mean()` cần Tensor số thực và báo lỗi khi nhận `int64`.",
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
                        'import tempfile, torch, torch.nn as nn\n\ntorch.manual_seed(0)\nnet = nn.Sequential(nn.Linear(4, 3), nn.Dropout(0.5), nn.Linear(3, 2))\nx = torch.ones(2, 4)\nnet.eval()\nwith torch.no_grad():\n    y1 = net(x)\nnet2 = nn.Sequential(nn.Linear(4, 3), nn.Dropout(0.5), nn.Linear(3, 2))\nwith tempfile.TemporaryDirectory() as folder:\n    path = f"{folder}/model.pt"\n    torch.save(net.state_dict(), path)\n    net2.load_state_dict(torch.load(path, map_location="cpu", weights_only=True))\nnet2.eval()\nwith torch.no_grad():\n    y2 = net2(x)\nprint(torch.allclose(y1, y2), net2.training, y2.requires_grad)',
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
                        "mlp = nn.Sequential(nn.Linear(256, 128), nn.___BLANK___(), nn.___BLANK___(128, 10))",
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
                        "`nn.ReLU()` ở giữa hai tầng `nn.Linear` giúp MLP học quan hệ phi tuyến.",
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
                  prompt: "Với tensor `logits` shape `(1, 10)`, tính xác suất có tổng bằng `1` trên trục lớp (`dim=1`) rồi chuyển mẫu đầu tiên về mảng NumPy:",
                  codeTemplate:
                        "with torch.no_grad():\n    probs = torch.___BLANK___(logits, dim=1)[0].___BLANK___().numpy()",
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
                        "`optimizer.zero_grad()` xóa gradient cũ; `loss.backward()` tính gradient mới và lưu vào các tham số của mô hình.",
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
                              hint: "Khối tự chọn kiểu tính toán phù hợp cho các phép toán được hỗ trợ",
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
                        "for p in backbone.parameters():\n    p.___BLANK___ = False\nout = self.act(self.conv(x) + self.___BLANK___(x))",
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
                              hint: "Phương thức ngừng gọi hook sau khi đã thu thập xong",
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
                        "`handle.remove()` gỡ hook để callback không tiếp tục chạy ở các lượt forward sau.",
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
                        "`torch.randn(2, 3)` tạo Tensor từ phân phối chuẩn N(0, 1), còn `logits.argmax(dim=1)` trả về chỉ số lớp có giá trị lớn nhất cho từng hàng.",
            },
            {
                  id: "fb-8-1-4-grad",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-4"],
                  assesses: ["u-8-1-4"],
                  prompt: "Đánh dấu Tensor trọng số `w` cần theo dõi đạo hàm và kích hoạt lan truyền ngược từ loss gồm một giá trị:",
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
