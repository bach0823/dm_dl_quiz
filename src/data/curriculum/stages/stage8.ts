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
                  tier: "core",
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
                        "Liên hệ cách một tầng tuyến tính biến đặc trưng thành điểm số trong mô hình phân loại âm thanh.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-1-2",
                  unitCode: "8.1.2",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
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
                        "Đọc shape của batch và tensor đặc trưng trước khi đưa chúng vào mạng.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [22, 25] },
                  ],
            },
            {
                  id: "u-8-1-2d",
                  unitCode: "8.1.3",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Tạo Tensor và kiểm soát số ngẫu nhiên bằng seed",
                  signature:
                        "torch.tensor(data) | torch.zeros(shape) | torch.randn(shape) | torch.manual_seed(seed)",
                  meaning: "Tensor là mảng nhiều chiều dùng để lưu số và đưa vào phép tính của PyTorch. `torch.tensor(data)` chuyển dữ liệu có sẵn thành Tensor; `torch.zeros(shape)` tạo Tensor toàn số 0; `torch.randn(shape)` lấy số thực theo phân phối chuẩn. `torch.manual_seed(seed)` đặt lại bộ sinh số ngẫu nhiên của PyTorch để cùng một chuỗi lệnh có thể lặp lại trong cùng môi trường.",
                  why: "Đặt seed giúp so sánh hai lần chạy công bằng hơn; tạo Tensor tường minh giúp ta biết dữ liệu đầu vào có dạng nào.",
                  dataMechanism:
                        "Hai lần đặt cùng seed trước `torch.randn(2)` sẽ tạo hai Tensor bằng nhau trong cùng lần chạy. `torch.equal(a, b)` trả về `True` khi hai Tensor có cùng giá trị. Seed không bảo đảm mọi phần mềm hay thiết bị cho kết quả giống hệt nhau.",
                  exampleFromNotebook:
                        'import torch\nfixed = torch.tensor([2.0, 3.0])\ntorch.manual_seed(7)\na = torch.randn(2)\ntorch.manual_seed(7)\nb = torch.randn(2)\nprint("fixed shape:", fixed.shape, "| random shape:", a.shape, "| repeats:", torch.equal(a, b))',
                  exampleOutput:
                        "fixed shape: torch.Size([2]) | random shape: torch.Size([2]) | repeats: True",
                  beginnerGotcha:
                        "Seed chỉ điều khiển bộ sinh số ngẫu nhiên được đặt seed; nó không biến `randn` thành dãy số cố định ở mọi phiên bản, thiết bị hoặc phép toán.",
                  realWorldLink:
                        "Xem cấu hình seed, thiết bị và các thiết lập chạy ở đầu quy trình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-8-1-2e",
                  unitCode: "8.1.4",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Phép toán và phép gộp trên Tensor",
                  signature:
                        "a + b | a * b | t.sum() | t.mean() | t.argmax() | torch.arange(start, end)",
                  meaning: "Khi hai Tensor cùng shape được cộng hoặc nhân, PyTorch tính từng cặp phần tử tương ứng. `.sum()` cộng các phần tử, `.mean()` lấy trung bình, còn `.argmax()` trả vị trí của phần tử lớn nhất; với Tensor chỉ còn 1 số (như kết quả của `.sum()` hay `.mean()`), gọi `.item()` để rút thành số Python thuần. Với ma trận, `argmax(dim=1)` tìm vị trí lớn nhất trong từng hàng và giữ các hàng, nên shape đầu ra là `(B,)` cho đầu vào `(B, C)`. `torch.arange(start, end)` tạo dãy bắt đầu ở `start` và dừng trước `end`.",
                  why: "Các phép toán theo phần tử biến đổi dữ liệu; các phép gộp tóm tắt nhiều giá trị thành một kết quả dễ dùng cho bước tiếp theo.",
                  dataMechanism:
                        "Với `[1, 4, 2]`, cộng từng phần tử với `[2, 2, 2]` được `[3, 6, 4]`. Tổng là `13`, trung bình là `13/3` và giá trị lớn nhất ở vị trí `1` (đếm từ 0). Trên ma trận `[[1, 7, 2], [5, 3, 4]]`, `argmax(dim=1)` trả một chỉ số cho mỗi hàng: `[1, 0]`. `arange(0, 4)` dừng trước 4 nên tạo `[0, 1, 2, 3]`.",
                  exampleFromNotebook:
                        'import torch\na = torch.tensor([1.0, 4.0, 2.0])\nb = a + torch.ones(3) * 2\nscores = torch.tensor([[1.0, 7.0, 2.0], [5.0, 3.0, 4.0]])\nprint("values:", b.tolist(), "| sum:", b.sum().item(), "| mean:", round(b.mean().item(), 2), "| argmax:", b.argmax().item(), "| per-row argmax:", scores.argmax(dim=1).tolist(), "| range:", torch.arange(0, 4).tolist())',
                  exampleOutput:
                        "values: [3.0, 6.0, 4.0] | sum: 13.0 | mean: 4.33 | argmax: 1 | per-row argmax: [1, 0] | range: [0, 1, 2, 3]",
                  beginnerGotcha:
                        "`argmax()` trả chỉ số bắt đầu từ 0, không phải giá trị lớn nhất. `.mean()` cần dữ liệu số thực; Tensor số nguyên có thể không hỗ trợ phép tính trung bình.",
                  realWorldLink:
                        "Các phép tính tensor xuất hiện khi mô hình tính đặc trưng và loss theo batch.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
            },
            {
                  id: "u-8-1-2a",
                  unitCode: "8.1.5",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Thêm hoặc bỏ trục bằng `unsqueeze` và `squeeze`",
                  signature: "t.unsqueeze(dim) | t.squeeze(dim)",
                  meaning: "Shape mô tả kích thước của từng chiều trong Tensor. `unsqueeze(dim)` chèn một chiều mới có kích thước 1 tại vị trí `dim`; `squeeze(dim)` bỏ chiều đó nếu kích thước của nó đúng bằng 1. Vì vậy, một mẫu shape `(C, H, W)` có thể thêm trục batch ở đầu để thành `(1, C, H, W)`.",
                  why: "Mô hình xử lý theo batch, nên khi chỉ có một mẫu ta cần thêm trục batch mà không đổi dữ liệu bên trong.",
                  dataMechanism:
                        "Tensor `sample` có shape `(1, 2, 3)`. Chèn chiều 0 cho shape `(1, 1, 2, 3)`; bỏ đúng chiều 0 vừa chèn thì trở lại `(1, 2, 3)`. Chiều kênh vẫn được giữ.",
                  exampleFromNotebook:
                        'import torch\nsample = torch.zeros((1, 2, 3))\nbatched = sample.unsqueeze(0)\nrestored = batched.squeeze(0)\nprint("sample:", sample.shape, "| batch:", batched.shape, "| restored:", restored.shape)',
                  exampleOutput:
                        "sample: torch.Size([1, 2, 3]) | batch: torch.Size([1, 1, 2, 3]) | restored: torch.Size([1, 2, 3])",
                  beginnerGotcha:
                        "Không gọi `squeeze()` không chỉ định chiều nếu cần giữ các chiều có kích thước 1 như kênh ảnh; lệnh đó có thể bỏ nhiều chiều cùng lúc.",
                  realWorldLink:
                        "Thêm trục batch khi dự đoán một mẫu âm thanh riêng lẻ.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [48, 49] },
                  ],
            },
            {
                  id: "u-8-1-2f",
                  unitCode: "8.1.6",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Làm phẳng các chiều đặc trưng bằng `torch.flatten(x, 1)`",
                  signature: "torch.flatten(x, start_dim=1)",
                  meaning: "`torch.flatten(x, start_dim=1)` gộp các chiều từ chiều số 1 đến cuối thành một chiều. Chiều số 0 được giữ nguyên, nên mỗi mẫu trong batch vẫn là một hàng riêng.",
                  why: "Tầng `Linear` nhận vector đặc trưng cho từng mẫu; giữ trục batch giúp tầng đó không trộn các mẫu với nhau.",
                  dataMechanism:
                        "Batch shape `(2, 1, 2, 3)` có 2 mẫu, mỗi mẫu chứa 6 số. Làm phẳng từ chiều 1 tạo shape `(2, 6)`: còn 2 hàng, mỗi hàng là vector 6 đặc trưng.",
                  exampleFromNotebook:
                        'import torch\nbatch = torch.tensor([[[[0, 1, 2], [3, 4, 5]]], [[[6, 7, 8], [9, 10, 11]]]])\nflat = torch.flatten(batch, 1)\nprint("before:", batch.shape, "| after:", flat.shape, "| first sample:", flat[0].tolist())',
                  exampleOutput:
                        "before: torch.Size([2, 1, 2, 3]) | after: torch.Size([2, 6]) | first sample: [0, 1, 2, 3, 4, 5]",
                  beginnerGotcha:
                        "Bỏ `start_dim=1` sẽ gộp cả chiều batch thành một vector, làm mất ranh giới giữa các mẫu.",
                  realWorldLink:
                        "Làm phẳng bản đồ đặc trưng trước khi đưa vào tầng phân loại.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-1-2c",
                  unitCode: "8.1.7",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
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
                        "Chọn CPU hoặc GPU rồi chuyển dữ liệu tới thiết bị đã chọn.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [4] }],
            },
            {
                  id: "u-8-1-2b",
                  unitCode: "8.1.8",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  tier: "core",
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
                        "Theo dõi các tầng tuyến tính nối tiếp trong phần phân loại của mạng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-1-3",
                  unitCode: "8.1.9",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Logits và `Softmax`: điểm số thô thành xác suất",
                  signature:
                        "logits = model(x) | probs = torch.softmax(logits, dim=1)",
                  meaning: "Logits là điểm số thô mà tầng cuối của bộ phân loại tạo cho từng lớp; chúng chưa phải xác suất và có thể âm hoặc lớn hơn 1. `torch.softmax(logits, dim=1)` so sánh các điểm trên trục lớp rồi chuẩn hóa thành các số từ 0 đến 1 có tổng bằng 1 cho mỗi mẫu.",
                  why: "Logits phù hợp cho các phép tính huấn luyện; xác suất dễ đọc hơn khi muốn xem mức độ mô hình nghiêng về từng lớp.",
                  advancedNote:
                        "Softmax có thể trừ điểm lớn nhất trước khi tính hàm mũ; phép biến đổi này giữ nguyên xác suất nhưng giúp hạn chế tràn số.",
                  dataMechanism:
                        "Với ba điểm `[2, 1, 0]`, lớp có điểm cao nhất nhận xác suất lớn nhất. Sau Softmax, các xác suất xấp xỉ `[0.67, 0.24, 0.09]` và cộng lại thành 1.",
                  exampleFromNotebook:
                        'import torch\nlogits = torch.tensor([[2.0, 1.0, 0.0]])\nprobs = torch.softmax(logits, dim=1)\nprint("logits:", logits.tolist(), "| probabilities:", probs.numpy().round(2))',
                  exampleOutput:
                        "logits: [[2.0, 1.0, 0.0]] | probabilities: [[0.67 0.24 0.09]]",
                  beginnerGotcha:
                        "Không đọc logits trực tiếp như phần trăm. Chỉ áp dụng Softmax trên chiều lớp (`dim=1`) để xác suất của mỗi mẫu được chuẩn hóa riêng.",
                  realWorldLink:
                        "Đọc điểm số thô và xác suất lớp ở bước dự đoán.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [48] }],
            },
            {
                  id: "u-8-1-3c",
                  unitCode: "8.1.10",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Loss phân loại nhiều lớp bằng `nn.CrossEntropyLoss`",
                  signature: "loss = nn.CrossEntropyLoss()(logits, labels)",
                  meaning: "`nn.CrossEntropyLoss()` đo mức phạt khi điểm số của lớp đúng thấp. Hàm nhận logits thô shape `(B, C)` và nhãn là chỉ số lớp kiểu `torch.long` shape `(B,)`; `B` là số mẫu, `C` là số lớp. Hàm tự thực hiện phép tính cần thiết bên trong và trả một loss tổng hợp.",
                  why: "Dùng trực tiếp logits giúp phép tính loss ổn định; không cần đổi chúng thành xác suất trước khi gọi hàm.",
                  advancedNote:
                        "`nn.CrossEntropyLoss()` kết hợp `LogSoftmax` và `NLLLoss`. Cách tính gộp dùng biến đổi log-sum-exp để giảm nguy cơ tràn số hoặc tạo `NaN` so với tự tính `Softmax` rồi lấy log.",
                  dataMechanism:
                        "Một mẫu có logits `[2, 0, 0]` và nhãn đúng `0`. Vì điểm của lớp đúng cao hơn hai lớp còn lại, loss khoảng `0.2395`; nếu điểm lớp đúng giảm, loss sẽ tăng.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nlogits = torch.tensor([[2.0, 0.0, 0.0]])\nlabels = torch.tensor([0], dtype=torch.long)\nloss = nn.CrossEntropyLoss()(logits, labels)\nprint("loss:", round(loss.item(), 4))',
                  exampleOutput: "loss: 0.2395",
                  beginnerGotcha:
                        "Không đưa xác suất Softmax vào `CrossEntropyLoss`; đưa logits thô. Nhãn phải là số nguyên chỉ lớp đúng, không phải một vector one-hot.",
                  realWorldLink:
                        "Tính loss phân loại từ logits và nhãn trong vòng huấn luyện.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [25, 26] },
                  ],
            },
            {
                  id: "u-8-1-3b",
                  unitCode: "8.1.11",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  tier: "later",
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
                        "So sánh các hàm loss theo loại bài toán: hồi quy, nhị phân hoặc đa lớp.",
            },
            {
                  id: "u-8-1-4",
                  unitCode: "8.1b.1",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "Tính gradient từ loss để cập nhật tham số của mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [25] }],
            },
            {
                  id: "u-8-1-4b",
                  unitCode: "8.1b.2",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "Theo dõi thứ tự xóa gradient, lan truyền ngược và cập nhật tham số.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [25, 26] },
                  ],
            },
            {
                  id: "u-8-1-4c",
                  unitCode: "8.1b.3",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "later",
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
                        "Giới hạn độ lớn gradient trước bước cập nhật để tránh bước nhảy quá lớn.",
            },
            {
                  id: "u-8-1-5",
                  unitCode: "8.1b.4",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Scheduler theo lịch epoch: `StepLR` và `CosineAnnealingLR`",
                  signature:
                        "scheduler.step() | StepLR(step_size, gamma) | CosineAnnealingLR(T_max, eta_min)",
                  meaning: "Learning rate là độ lớn bước cập nhật tham số. `StepLR` giảm learning rate theo chu kỳ epoch; `CosineAnnealingLR` thay đổi nó dần theo đường cong cosin trong số epoch đã định. Hai scheduler này tự theo dõi số lần gọi nên thường được gọi một lần ở cuối mỗi epoch, sau bước cập nhật của optimizer.",
                  why: "Lịch giảm đã định giúp các bước học nhỏ dần theo tiến trình huấn luyện mà không cần đọc loss validation để quyết định từng lần.",
                  dataMechanism:
                        "Với learning rate ban đầu `0.01`, `StepLR(step_size=2, gamma=0.5)` giảm còn `0.005` sau hai epoch. `CosineAnnealingLR(T_max=4, eta_min=0.001)` đi được nửa lịch sau hai epoch nên learning rate là `0.0055`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nmodel1 = nn.Linear(2, 1)\nopt1 = torch.optim.SGD(model1.parameters(), lr=0.01)\nstep = torch.optim.lr_scheduler.StepLR(opt1, step_size=2, gamma=0.5)\nmodel2 = nn.Linear(2, 1)\nopt2 = torch.optim.SGD(model2.parameters(), lr=0.01)\ncosine = torch.optim.lr_scheduler.CosineAnnealingLR(opt2, T_max=4, eta_min=0.001)\nfor _ in range(2):\n    opt1.step(); step.step()\n    opt2.step(); cosine.step()\nprint("StepLR:", opt1.param_groups[0]["lr"], "| cosine:", round(opt2.param_groups[0]["lr"], 4))',
                  exampleOutput: "StepLR: 0.005 | cosine: 0.0055",
                  beginnerGotcha:
                        "Gọi `scheduler.step()` sau `optimizer.step()` ở mỗi epoch. Lịch này đếm epoch, không nhận `val_loss` làm đối số.",
                  realWorldLink:
                        "So sánh lịch giảm learning rate theo epoch trong quá trình huấn luyện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-8-1-5c",
                  unitCode: "8.1b.5",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Scheduler giảm theo loss validation: `ReduceLROnPlateau`",
                  signature: "scheduler.step(val_loss)",
                  meaning: '`ReduceLROnPlateau` theo dõi một chỉ số như loss trên tập validation. Khi chỉ số không cải thiện trong số epoch được quy định bởi `patience`, scheduler nhân learning rate với `factor`. Với `mode="min"`, loss thấp hơn được xem là tốt hơn.',
                  why: "Nếu mô hình chững lại, giảm learning rate tạo các bước cập nhật nhỏ hơn thay vì tiếp tục dùng lịch cố định.",
                  dataMechanism:
                        "Với learning rate `0.01`, `factor=0.5` và `patience=0`, loss `0.40` đầu tiên được ghi nhận là tốt nhất. Loss `0.40` tiếp theo không cải thiện nên learning rate giảm còn `0.005`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nmodel = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(model.parameters(), lr=0.01)\nscheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(optimizer, mode="min", factor=0.5, patience=0)\nfor val_loss in [0.40, 0.40]:\n    scheduler.step(val_loss)\nprint("learning rate:", optimizer.param_groups[0]["lr"])',
                  exampleOutput: "learning rate: 0.005",
                  beginnerGotcha:
                        "Khác `StepLR`, `ReduceLROnPlateau` cần nhận loss validation sau mỗi epoch: gọi `scheduler.step(val_loss)`, không gọi trống.",
                  realWorldLink:
                        "Giảm learning rate khi loss validation ngừng cải thiện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-8-1-5b",
                  unitCode: "8.1b.6",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  tier: "later",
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
                        "Tìm hiểu cách khởi tạo trọng số trước khi huấn luyện mạng.",
            },
            {
                  id: "u-8-1-6",
                  unitCode: "8.1b.7",
                  stageOrder: 8,
                  lessonGroup: "8.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Xem cách giảm bộ nhớ và tăng tốc một số bước huấn luyện trên GPU.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [25, 26] },
                  ],
            },
            {
                  id: "u-8-3-1b",
                  unitCode: "8.2.1",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "Phân biệt chế độ huấn luyện và đánh giá khi chạy mô hình.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [30, 31] },
                  ],
            },
            {
                  id: "u-8-2-1",
                  unitCode: "8.2.2",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "Theo dõi các bộ lọc tích chập trong khối trích xuất đặc trưng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-1b",
                  unitCode: "8.2.3",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        'import torch, torch.nn as nn\ntorch.manual_seed(0)\nconv = nn.Conv2d(1, 32, kernel_size=3, padding=1, bias=False)\nnorm = nn.BatchNorm2d(32)\nactivation = nn.ReLU()\nx = torch.randn(4, 1, 32, 32) * 5.0 + 10.0\nconv_out = conv(x)\nbn_out = norm(conv_out)\nresult = activation(bn_out)\nprint("out:", result.shape, "| conv bias:", conv.bias, "| before BN ch0 mean:", round(conv_out[:, 0].mean().item(), 2), "| after BN ch0 mean/std:", round(abs(bn_out[:, 0].mean().item()), 2), round(bn_out[:, 0].std().item(), 2))',
                  exampleOutput:
                        "out: torch.Size([4, 32, 32, 32]) | conv bias: None | before BN ch0 mean: -1.43 | after BN ch0 mean/std: 0.0 1.0",
                  beginnerGotcha:
                        "`num_features` của `nn.BatchNorm2d(out_c)` bắt buộc khớp đúng với `out_channels` của `nn.Conv2d` đứng ngay trước nó (`32` với `32`), lệch nhau sẽ báo lỗi kích thước kênh.",
                  realWorldLink:
                        "Quan sát thứ tự tích chập, chuẩn hóa theo kênh và kích hoạt.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2",
                  unitCode: "8.2.4",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Giảm kích thước bằng `nn.MaxPool2d`",
                  signature: "nn.MaxPool2d(kernel_size=2, stride=2)",
                  meaning: "`nn.MaxPool2d(2, 2)` chia mỗi kênh thành các ô `2×2` không chồng lấn rồi giữ giá trị lớn nhất trong từng ô. Lớp này không có trọng số để học; nó giảm chiều cao và chiều rộng của bản đồ đặc trưng.",
                  why: "Giữ lại phản hồi mạnh nhất trong vùng nhỏ giúp giảm số vị trí cần xử lý ở các tầng sau.",
                  dataMechanism:
                        "Mỗi ô `2×2` trong ví dụ chứa bốn số; lớp pooling chọn số lớn nhất. Bản đồ đầu vào `4×4` vì thế trở thành bản đồ `2×2`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nx = torch.tensor([[[[1.0, 3.0, 2.0, 4.0], [5.0, 0.0, 6.0, 1.0], [2.0, 8.0, 1.0, 7.0], [4.0, 3.0, 9.0, 0.0]]]])\ny = nn.MaxPool2d(2, 2)(x)\nprint("shape:", y.shape, "| values:", y.tolist())',
                  exampleOutput:
                        "shape: torch.Size([1, 1, 2, 2]) | values: [[[[5.0, 6.0], [8.0, 9.0]]]]",
                  beginnerGotcha:
                        "Max Pooling lấy giá trị lớn nhất, không phải trung bình. Bước nhảy mặc định bằng kích thước cửa sổ nếu không truyền `stride`.",
                  realWorldLink:
                        "Giảm kích thước bản đồ đặc trưng bằng cách giữ giá trị nổi bật trong mỗi ô.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2d",
                  unitCode: "8.2.5",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Gộp mỗi kênh về kích thước cố định bằng `nn.AdaptiveAvgPool2d`",
                  signature: "nn.AdaptiveAvgPool2d((1, 1))",
                  meaning: "`nn.AdaptiveAvgPool2d((1, 1))` tính trung bình trên toàn bộ chiều cao và chiều rộng của từng kênh, tạo đúng một giá trị cho mỗi kênh. Tham số `(1, 1)` là kích thước không gian đầu ra mong muốn, không phải kích thước cửa sổ đầu vào.",
                  why: "Số chiều không gian của đầu vào có thể thay đổi, nhưng mỗi kênh vẫn được rút về một giá trị; nhờ đó kích thước đầu vào tầng phân loại ổn định.",
                  dataMechanism:
                        "Bốn hàng và bốn cột có các giá trị từ 1 đến 16 có trung bình `8.5`. Pooling đưa chúng về một ô, nên shape `(1, 1, 4, 4)` trở thành `(1, 1, 1, 1)`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nx = torch.tensor([[[[1.0, 2.0, 3.0, 4.0], [5.0, 6.0, 7.0, 8.0], [9.0, 10.0, 11.0, 12.0], [13.0, 14.0, 15.0, 16.0]]]])\ny = nn.AdaptiveAvgPool2d((1, 1))(x)\nprint("shape:", y.shape, "| average:", y.item())',
                  exampleOutput:
                        "shape: torch.Size([1, 1, 1, 1]) | average: 8.5",
                  beginnerGotcha:
                        "`AdaptiveAvgPool2d((1, 1))` nhận kích thước đầu ra. Nó tự xác định vùng cần lấy trung bình dựa trên shape của đầu vào.",
                  realWorldLink:
                        "Thu gọn toàn bộ chiều cao và rộng thành một giá trị trung bình cho mỗi kênh.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2a",
                  unitCode: "8.2.6",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "So sánh bỏ ngẫu nhiên từng giá trị với bỏ nguyên kênh đặc trưng khi huấn luyện.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2b",
                  unitCode: "8.2.7",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Khối `Classifier`: đổi vector đặc trưng thành điểm số lớp",
                  signature: "torch.flatten(x, 1) → Linear → ReLU → Linear",
                  meaning: "Sau khi mạng đã tạo đặc trưng cho mỗi mẫu, `torch.flatten(x, 1)` giữ chiều batch và biến phần còn lại thành một vector. Các tầng `Linear` kết hợp vector đó để tạo một điểm số (logit) cho mỗi lớp; `ReLU` giữa các tầng thêm khả năng học quan hệ phi tuyến.",
                  why: "Classifier là phần biến đặc trưng do CNN tìm được thành các điểm số để so sánh giữa các lớp.",
                  dataMechanism:
                        "Đầu vào `(4, 3, 1, 1)` được làm phẳng thành `(4, 3)`. `Linear(3, 2)` tạo hai đặc trưng ẩn; `Linear(2, 5)` tạo năm logits cho mỗi mẫu, nên đầu ra có shape `(4, 5)`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nclassifier = nn.Sequential(nn.Linear(3, 2), nn.ReLU(), nn.Linear(2, 5))\nfeatures = torch.randn(4, 3, 1, 1)\nlogits = classifier(torch.flatten(features, 1))\nprint("features:", features.shape, "| logits:", logits.shape)',
                  exampleOutput:
                        "features: torch.Size([4, 3, 1, 1]) | logits: torch.Size([4, 5])",
                  beginnerGotcha:
                        "Số đầu vào của tầng `Linear` phải bằng số đặc trưng sau khi làm phẳng; nếu lệch, phép nhân ma trận sẽ báo lỗi shape.",
                  realWorldLink:
                        "Nối vector đặc trưng vào các tầng phân loại của mạng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2e",
                  unitCode: "8.2.8",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Đếm tham số có thể học bằng `.numel()` và `requires_grad`",
                  signature:
                        "sum(p.numel() for p in model.parameters() if p.requires_grad)",
                  meaning: "`model.parameters()` duyệt các Tensor trọng số và bias của mô hình. `p.numel()` đếm số giá trị trong một Tensor; `p.requires_grad` cho biết Tensor đó có được theo dõi để tính gradient hay không. Cộng `numel()` của các tham số có `requires_grad=True` cho biết số giá trị optimizer có thể cập nhật.",
                  why: "Đếm tham số giúp ước lượng quy mô mô hình và phân biệt phần đang huấn luyện với phần đã đóng băng.",
                  dataMechanism:
                        "Hai tầng `Linear(3, 2)` và `Linear(2, 1)` có lần lượt `3×2+2=8` và `2×1+1=3` tham số, tổng cộng 11. Đóng băng tầng đầu khiến chỉ còn 3 tham số của tầng cuối có thể học.",
                  exampleFromNotebook:
                        'import torch.nn as nn\nfirst = nn.Linear(3, 2)\nsecond = nn.Linear(2, 1)\nmodel = nn.Sequential(first, second)\ntotal = sum(p.numel() for p in model.parameters())\nfor p in first.parameters():\n    p.requires_grad = False\ntrainable = sum(p.numel() for p in model.parameters() if p.requires_grad)\nprint("all:", total, "| trainable:", trainable)',
                  exampleOutput: "all: 11 | trainable: 3",
                  beginnerGotcha:
                        "`numel()` đếm số giá trị, không phải số byte. Khi chỉ muốn đếm phần optimizer cập nhật, hãy lọc `requires_grad=True`.",
                  realWorldLink:
                        "Đếm số giá trị tham số có thể được optimizer cập nhật.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [23] }],
            },
            {
                  id: "u-8-2-2c",
                  unitCode: "8.2b.1",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Tự tạo lớp mô hình bằng `nn.Module` và `forward()`",
                  signature:
                        "class MyNet(nn.Module) | __init__() | forward(x) | model(x)",
                  meaning: "Khi cần tự chọn cách các phép tính được nối, ta định nghĩa một lớp kế thừa `nn.Module`. `__init__()` tạo và lưu các tầng con; `forward(self, x)` mô tả cách đầu vào `x` đi qua chúng. Gọi `model(x)` để PyTorch thực hiện phép tính đã mô tả trong `forward`.",
                  why: "Lưu tầng con trên mô hình giúp PyTorch tìm được tham số để tính gradient, tạo optimizer và chuyển cả mô hình sang thiết bị phù hợp.",
                  dataMechanism:
                        "Ví dụ có một tầng `Linear(3, 2)` rồi ReLU. Bốn đầu vào, mỗi đầu vào có ba giá trị, đi qua lớp và tạo bốn đầu ra có hai giá trị: `(4, 3) → (4, 2)`.",
                  exampleFromNotebook:
                        "import torch\nimport torch.nn as nn\nclass SmallNet(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.linear = nn.Linear(3, 2)\n        self.activation = nn.ReLU()\n    def forward(self, x):\n        return self.activation(self.linear(x))\nmodel = SmallNet()\nresult = model(torch.ones(4, 3))\nprint(result.shape)",
                  exampleOutput: "torch.Size([4, 2])",
                  beginnerGotcha:
                        "Gọi `super().__init__()` trước khi khai báo tầng con. Nếu không, PyTorch chưa khởi tạo phần quản lý các tầng của mô hình.",
                  realWorldLink:
                        "Tự định nghĩa cách dữ liệu đi qua các tầng trong một lớp mô hình.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [22] }],
            },
            {
                  id: "u-8-2-2f",
                  unitCode: "8.2b.2",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Đăng ký nhiều tầng bằng `nn.ModuleList` và `nn.ModuleDict`",
                  signature:
                        "nn.ModuleList([...]) | nn.ModuleDict({name: layer})",
                  meaning: "`nn.ModuleList` lưu các tầng con theo thứ tự để có thể duyệt chúng trong vòng lặp. `nn.ModuleDict` lưu tầng con theo tên để lấy đúng nhánh bằng tên đó. Khác với list hoặc dict Python thông thường, cả hai đều đăng ký các tầng để PyTorch tìm tham số và chuyển thiết bị.",
                  why: "Các mô hình có nhiều khối hoặc nhánh cần lưu tầng theo cấu trúc rõ ràng mà vẫn để PyTorch quản lý chúng.",
                  dataMechanism:
                        "Mô hình có hai nhánh `Linear(3, 2)` được lưu trong `ModuleDict`; đầu ra hai nhánh được cộng. Sau đó một tầng `Linear(2, 2)` trong `ModuleList` xử lý kết quả. Shape đi từ `(4, 3)` đến `(4, 2)`.",
                  exampleFromNotebook:
                        'import torch\nimport torch.nn as nn\nclass TwoPath(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.branches = nn.ModuleDict({"left": nn.Linear(3, 2), "right": nn.Linear(3, 2)})\n        self.refine = nn.ModuleList([nn.Linear(2, 2)])\n    def forward(self, x):\n        y = self.branches["left"](x) + self.branches["right"](x)\n        for layer in self.refine:\n            y = layer(y)\n        return y\nmodel = TwoPath()\nprint(model(torch.ones(4, 3)).shape)',
                  exampleOutput: "torch.Size([4, 2])",
                  beginnerGotcha:
                        "Tầng nằm trong list hoặc dict Python thường có thể không xuất hiện trong `model.parameters()`. Dùng `ModuleList` hoặc `ModuleDict` để đăng ký chúng với PyTorch.",
                  realWorldLink:
                        "Đăng ký các tầng theo thứ tự hoặc theo tên để PyTorch quản lý chúng.",
            },
            {
                  id: "u-8-2-3",
                  unitCode: "8.2b.3",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Tìm hiểu đường tắt giúp tín hiệu đi qua mạng sâu.",
            },
            {
                  id: "u-8-2-3b",
                  unitCode: "8.2b.4",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Tái sử dụng bộ trích xuất đặc trưng đã huấn luyện cho bài toán mới.",
            },
            {
                  id: "u-8-2-4",
                  unitCode: "8.2b.5",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Biến mã số nguyên thành vector có thể học cho dữ liệu dạng chuỗi.",
            },
            {
                  id: "u-8-2-4a",
                  unitCode: "8.2b.6",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Đổi thứ tự trục để tích chập 1D nhận đúng dạng batch, kênh, thời gian.",
            },
            {
                  id: "u-8-2-4b",
                  unitCode: "8.2b.7",
                  stageOrder: 8,
                  lessonGroup: "8.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Tóm tắt chuỗi bằng trạng thái cuối của mạng hồi quy.",
            },
            {
                  id: "u-8-3-1",
                  unitCode: "8.3.1",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "`Dataset`: định nghĩa số mẫu và cách lấy một mẫu",
                  signature:
                        "class MyDataset(Dataset) | __len__() | __getitem__(index)",
                  meaning: "`Dataset` mô tả một tập mẫu. `__len__()` trả số mẫu; `__getitem__(index)` trả dữ liệu và nhãn của mẫu tại vị trí `index`. Tách hai việc này khỏi vòng huấn luyện giúp cùng một tập dữ liệu được đọc theo nhiều cách khác nhau.",
                  why: "Mô tả riêng cách lấy từng mẫu giúp dữ liệu được kiểm tra và tái sử dụng độc lập với vòng lặp huấn luyện.",
                  dataMechanism:
                        "Tập dữ liệu có ba số `[10, 20, 30]`. `len(dataset)` là 3; lấy chỉ số 1 trả giá trị 20 và nhãn 0 theo quy tắc `value % 2`.",
                  exampleFromNotebook:
                        'from torch.utils.data import Dataset\nclass ToyDataset(Dataset):\n    def __init__(self, values):\n        self.values = values\n    def __len__(self):\n        return len(self.values)\n    def __getitem__(self, index):\n        value = self.values[index]\n        return value, value % 2\ndataset = ToyDataset([10, 20, 30])\nprint("samples:", len(dataset), "| item 1:", dataset[1])',
                  exampleOutput: "samples: 3 | item 1: (20, 0)",
                  beginnerGotcha:
                        "`len(dataset)` là số mẫu. Nó chưa phải số batch; `DataLoader` mới quyết định một batch gồm bao nhiêu mẫu.",
                  realWorldLink:
                        "Định nghĩa cách lấy một mẫu và số lượng mẫu trong tập dữ liệu.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [16] }],
            },
            {
                  id: "u-8-3-1c",
                  unitCode: "8.3.2",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "`DataLoader`: gom mẫu thành batch và cấu hình nạp dữ liệu",
                  signature:
                        "DataLoader(dataset, batch_size, shuffle, drop_last, num_workers, pin_memory)",
                  meaning: "`DataLoader` lấy mẫu từ một `Dataset` rồi gom chúng thành các batch. `batch_size`, `shuffle` và `drop_last` lần lượt điều khiển cỡ batch, thứ tự lấy mẫu và việc giữ batch cuối chưa đủ cỡ. `num_workers` chọn số tiến trình phụ để nạp mẫu (`0` dùng tiến trình chính); `pin_memory=True` dùng bộ nhớ host ghim trang, có thể hỗ trợ chuyển dữ liệu sang CUDA nhanh hơn nhưng không tự chuyển Tensor lên GPU.",
                  why: "Batch cho phép mô hình xử lý nhiều mẫu trong một lượt; tùy chọn nạp dữ liệu giúp điều chỉnh cách chuẩn bị mẫu và chuyển chúng tới thiết bị.",
                  dataMechanism:
                        "Năm mẫu với `batch_size=2` tạo ba batch: hai batch đủ hai mẫu và batch cuối có một mẫu. Vì `drop_last=False`, batch cuối vẫn được giữ.",
                  exampleFromNotebook:
                        'from torch.utils.data import DataLoader\nsamples = [(0, 0), (1, 1), (2, 0), (3, 1), (4, 0)]\nloader = DataLoader(samples, batch_size=2, shuffle=False, drop_last=False, num_workers=0, pin_memory=False)\nbatches = list(loader)\nprint("batches:", len(loader), "| sizes:", [len(labels) for _, labels in batches])',
                  exampleOutput: "batches: 3 | sizes: [2, 2, 1]",
                  beginnerGotcha:
                        "`len(loader)` đếm batch, còn `len(dataset)` đếm mẫu. Nếu xáo trộn dữ liệu đánh giá hoặc kiểm thử, thứ tự kết quả có thể không còn khớp danh sách mẫu ban đầu.",
                  advancedNote:
                        "Chi tiết lỗi `BatchNorm` với `drop_last=False`: ở `BatchNorm1d` với `(1, C)` hoặc `BatchNorm2d` sau pooling về `(1, C, 1, 1)`, chỉ còn đúng `1` phần tử mỗi kênh nên sẽ ném `ValueError: Expected more than 1 value per channel when training`; còn với `BatchNorm2d` trên ảnh `(1, C, H, W)` có `H×W > 1`, PyTorch vẫn chạy được nhưng thống kê từ 1 mẫu bị nhiễu.",
                  realWorldLink:
                        "Gom các mẫu thành batch để vòng lặp huấn luyện xử lý lần lượt.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [16, 17] },
                  ],
            },
            {
                  id: "u-8-3-1a",
                  unitCode: "8.3.3",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "later",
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
                        "Đệm các chuỗi có độ dài khác nhau để ghép thành một batch.",
            },
            {
                  id: "u-8-3-2",
                  unitCode: "8.3.4",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "advanced",
                  tier: "core",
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
                        "Lưu trạng thái mô hình và bộ tối ưu để tiếp tục huấn luyện sau này.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-7-1-3c",
                  unitCode: "8.3.5",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Lưu trữ Cache float16 (.half()) & Nạp lại .float()",
                  signature:
                        "torch.save(spec.half(), cache_path) | spec = torch.load(cache_path).float()",
                  meaning: "Có thể lưu tensor đặc trưng ra tệp `.pt` để không phải tính lại mỗi epoch. `float32` dùng 4 byte cho mỗi giá trị; `float16` dùng 2 byte, nên giảm khoảng một nửa dung lượng nhưng biểu diễn số kém chính xác hơn. `.half()` đổi tensor sang `float16`; khi nạp tensor vào mô hình dùng `float32`, gọi `.float()` để chuyển kiểu lại. Hãy kiểm tra chất lượng mô hình sau khi đổi kiểu, vì có thể mất một phần độ chính xác.",
                  advancedNote:
                        "`float16` giữ khoảng 3–4 chữ số có nghĩa so với khoảng 7 của `float32`; làm tròn do đổi kiểu có thể ảnh hưởng khác nhau tùy dữ liệu và mô hình.",
                  why: "Cắt một nửa dung lượng lưu cache `.pt` và loại bỏ bước đọc/biến đổi `.wav` lặp lại ở mỗi epoch.",
                  dataMechanism:
                        "Tensor shape `(128, 173)` có `22144` giá trị. Mỗi giá trị `float32` chiếm 4 byte, nên dung lượng dữ liệu xấp xỉ `88576` byte; `float16` dùng 2 byte, xấp xỉ `44288` byte. Sau khi nạp cache, đổi lại sang `float32` trước khi đưa vào mạng dùng kiểu đó.",
                  exampleFromNotebook:
                        'import tempfile, torch\nspec = torch.randn((128, 173), dtype=torch.float32)\ncount = spec.numel()\nwith tempfile.TemporaryDirectory() as folder:\n    path = f"{folder}/spec.pt"\n    torch.save(spec.half(), path)\n    restored = torch.load(path, weights_only=True).float()\n    print("elements:", count, "| float32 approx B:", count * 4, "| float16 approx B:", count * 2, "| restored:", restored.dtype)',
                  exampleOutput:
                        "elements: 22144 | float32 approx B: 88576 | float16 approx B: 44288 | restored: torch.float32",
                  beginnerGotcha:
                        "Nạp tensor `float16` từ cache rồi đưa thẳng vào mạng PyTorch dùng trọng số `float32` mà quên `.float()` sẽ gây lỗi `RuntimeError: expected scalar type Float but found Half`.",
                  realWorldLink:
                        "Lưu đặc trưng phổ ở kiểu số gọn hơn rồi đổi lại trước khi dùng mô hình.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [13, 14] },
                  ],
            },
            {
                  id: "u-7-1-3b",
                  unitCode: "8.3.6",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                  realWorldLink:
                        "Che ngẫu nhiên dải tần hoặc thời gian để mô hình học từ ngữ cảnh còn lại.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [11] }],
            },
            {
                  id: "u-8-3-2b",
                  unitCode: "8.3.7",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "general",
                  difficulty: "advanced",
                  tier: "later",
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
                        "Quan sát đầu ra trung gian của một tầng mà không sửa cấu trúc mô hình.",
            },
            {
                  id: "u-8-3-3",
                  unitCode: "8.3.8",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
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
                        "Chạy dự đoán cho một mẫu và xếp hạng các lớp theo xác suất.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [48, 49] },
                  ],
            },
            {
                  id: "u-8-3-3b",
                  unitCode: "8.3.9",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Early Stopping & Khôi phục Checkpoint tốt nhất (patience, best_val_loss)",
                  signature:
                        "if val_loss < best_loss: save(best_ckpt); wait = 0 else: wait += 1",
                  meaning: "Huấn luyện quá nhiều epoch dễ khiến mô hình học thuộc tập `train` làm `val_loss` bắt đầu tăng trở lại (overfitting). **Early Stopping** theo dõi `val_loss` sau mỗi epoch: mỗi khi `val_loss` lập kỷ lục thấp mới, ta dùng **`copy.deepcopy(model.state_dict())`** sao chép sâu toàn bộ tensor trọng số thành bản độc lập trong RAM (tránh gán tham chiếu trực tiếp để rồi bị các epoch sau ghi đè lên mất) và đặt lại bộ đếm `wait = 0`; nếu `val_loss` không giảm trong `patience` epoch liên tiếp (`wait >= patience`) thì dừng vòng lặp sớm, rồi **nạp lại `best_weights`** thay vì giữ trọng số ở epoch cuối cùng.",
                  why: "Tự động dừng đúng lúc quá trình tổng quát hóa bắt đầu đi xuống và đảm bảo mô hình dùng để kiểm thử `test` là phiên bản có `val_loss` tốt nhất.",
                  dataMechanism:
                        "Với `patience=2` và loss `[0.60, 0.50, 0.52, 0.53]`, giá trị `0.50` ở epoch 2 là tốt nhất. Hai epoch tiếp theo không cải thiện nên dừng ở epoch 4 và khôi phục bản chụp từ epoch 2. Ví dụ dưới dùng số nguyên làm đại diện cho trọng số để tập trung vào logic dừng và khôi phục.",
                  exampleFromNotebook:
                        'val_losses = [0.60, 0.50, 0.52, 0.53]\nbest_loss = float("inf")\nbest_epoch = None\nbest_weights = None\nwait = 0\npatience = 2\nfor epoch, val_loss in enumerate(val_losses, 1):\n    current_weight = epoch  # đại diện đơn giản cho trạng thái mô hình\n    if val_loss < best_loss:\n        best_loss = val_loss\n        best_epoch = epoch\n        best_weights = current_weight\n        wait = 0\n    else:\n        wait += 1\n    if wait >= patience:\n        print("stop at epoch:", epoch)\n        break\nrestored_weight = best_weights\nprint("best epoch:", best_epoch, "| best loss:", best_loss, "| restored weight:", restored_weight)',
                  exampleOutput:
                        "stop at epoch: 4\nbest epoch: 2 | best loss: 0.5 | restored weight: 2",
                  beginnerGotcha:
                        "Dừng sớm xong nhưng quên `load_state_dict` lại bản `best` mà giữ luôn trọng số ở epoch cuối (lúc `val_loss` đã tăng và bắt đầu overfit) sẽ làm giảm chất lượng khi đánh giá tập `test`.",
                  realWorldLink:
                        "Theo dõi loss validation và khôi phục trọng số ở lượt tốt nhất.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [30, 31] },
                  ],
            },
            {
                  id: "u-8-3-3c",
                  unitCode: "8.3.10",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Ablation Study: kiểm tra riêng tác động của một thay đổi",
                  signature:
                        "baseline score | score after one controlled change | difference",
                  meaning: "Ablation Study so sánh một mô hình gốc với các phiên bản chỉ khác đúng một thành phần, chẳng hạn chỉ thêm một cách tăng cường dữ liệu. Giữ các yếu tố khác như dữ liệu, cách chia tập và quy trình huấn luyện như nhau để kiểm tra thay đổi đó có đóng góp hay không.",
                  why: "Nếu đổi nhiều thành phần cùng lúc, kết quả không cho biết thành phần nào tạo ra khác biệt.",
                  dataMechanism:
                        "Trong ví dụ minh họa, điểm của mô hình gốc là `0.78`; khi chỉ thêm tăng cường phổ, điểm là `0.83`, cao hơn `0.05`. Một thay đổi khác cho `0.81`; đây là các số giả lập để minh họa cách so sánh, không phải kết quả bảo đảm của một lần huấn luyện.",
                  exampleFromNotebook:
                        'baseline = 0.78\nwith_augmentation = 0.83\nwith_dropout = 0.81\nprint("augmentation change:", round(with_augmentation - baseline, 2))\nprint("dropout change:", round(with_dropout - baseline, 2))',
                  exampleOutput:
                        "augmentation change: 0.05\ndropout change: 0.03",
                  beginnerGotcha:
                        "Chỉ so sánh hai kết quả nếu cách tính metric và dữ liệu đánh giá giống nhau. Một lần chạy cao hơn chưa đủ chứng minh thay đổi luôn có ích.",
                  realWorldLink:
                        "So sánh từng thay đổi riêng với mô hình gốc để biết thay đổi nào có ích.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [33, 34, 35] },
                  ],
            },
            {
                  id: "u-8-3-3d",
                  unitCode: "8.3.11",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  tier: "core",
                  topic: "pytorch_cnn",
                  term: "Confusion Matrix: tìm lớp bị nhầm bằng vòng lặp",
                  signature:
                        "cm[true_class][predicted_class] | normalize each row | inspect off-diagonal counts",
                  meaning: "Confusion Matrix là bảng đếm dự đoán theo nhãn thật: hàng biểu diễn lớp thật, cột biểu diễn lớp mô hình dự đoán. Ô trên đường chéo là dự đoán đúng; các ô ngoài đường chéo là lỗi. Chia từng ô cho tổng của hàng sẽ cho tỷ lệ dự đoán theo từng lớp.",
                  why: "Accuracy chung có thể che khuất việc một lớp cụ thể thường bị nhầm với lớp nào; xem theo hàng giúp so sánh lớp dù số mẫu mỗi lớp khác nhau.",
                  dataMechanism:
                        "Vòng lặp chia mỗi hàng cho tổng hàng để tính tỷ lệ. Khi tìm lỗi lớn nhất, bỏ qua ô đường chéo rồi ghi nhớ hàng và cột của ô sai có số đếm cao nhất. Trong bảng minh họa, 4 mẫu thuộc lớp 1 bị dự đoán thành lớp 0.",
                  exampleFromNotebook:
                        'cm = [[18, 1, 1], [4, 15, 1], [0, 2, 18]]\nrow_rates = []\nlargest_count = -1\nlargest_true = largest_pred = 0\nfor true_class, row in enumerate(cm):\n    total = sum(row)\n    row_rates.append([round(count / total, 2) for count in row])\n    for predicted_class, count in enumerate(row):\n        if true_class != predicted_class and count > largest_count:\n            largest_count = count\n            largest_true, largest_pred = true_class, predicted_class\nprint("row 0 rates:", row_rates[0], "| largest error:", largest_true, "->", largest_pred, "count:", largest_count)',
                  exampleOutput:
                        "row 0 rates: [0.9, 0.05, 0.05] | largest error: 1 -> 0 count: 4",
                  beginnerGotcha:
                        "Đường chéo là dự đoán đúng nên không được xem như lỗi. Mỗi hàng cần được chuẩn hóa theo tổng của chính hàng đó, không phải tổng toàn bảng.",
                  realWorldLink:
                        "Đọc các lớp thường bị nhầm và tỷ lệ đúng sai theo từng lớp.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [41, 45] },
                  ],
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
                        "Dịch chuyển ngưỡng phân chia mà không buộc đường biên đi qua gốc `(0, 0)`",
                        "Nhân từng đầu vào với cùng một hệ số trước khi áp dụng trọng số `w_i`",
                        "Đặt tốc độ thay đổi trọng số giữa hai lượt cập nhật liên tiếp",
                        "Đo độ chênh giữa nhãn thật và nhãn mô hình vừa dự đoán",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Không có `b`, phương trình `w · x = 0` bị giới hạn đi qua gốc tọa độ. Bias thêm một độ dịch vào điểm số để ngưỡng phân chia có thể thay đổi.",
            },
            {
                  id: "q-8-1-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2", "u-8-1-2f"],
                  assesses: ["u-8-1-2f"],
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
                  prompt: "Khi `t` là một PyTorch Tensor đang nằm trên GPU (`cuda`), vì sao không thể chuyển trực tiếp bằng `t.numpy()` và cách sửa nào phù hợp?",
                  codeSnippet:
                        'import torch\nt = torch.ones(2, device="cuda")\nt.numpy()',
                  options: [
                        "Không chuyển được Tensor CUDA trực tiếp sang NumPy; đưa về CPU bằng `t.cpu().numpy()`",
                        "Chuyển Tensor sang CPU nhưng giữ lại kết nối Autograd; cần gọi `t.detach()` trước rồi mới gọi `.numpy()`",
                        "Báo lỗi vì Tensor đang ở chế độ train; gọi `model.eval()` trước khi chuyển sang NumPy",
                        "Tự sao chép dữ liệu sang CPU thành công; chỉ cần gọi `.cpu()` nếu muốn đổi thứ tự các chiều",
                  ],
                  correctIndex: 0,
                  explanation:
                        "NumPy cần dữ liệu trên CPU. Đưa Tensor CUDA về CPU bằng `.cpu()` trước; nếu Tensor còn theo dõi gradient thì cần xử lý Autograd riêng.",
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
                  prerequisites: ["u-8-1-3", "u-8-1-3c"],
                  assesses: ["u-8-1-3c"],
                  prompt: "Vì sao khi huấn luyện bằng `nn.CrossEntropyLoss()` ta truyền logits thô thay vì đặt `nn.Softmax(dim=1)` ở cuối `forward()`?",
                  options: [
                        "Hàm loss nhận logits và thực hiện phép chuẩn hóa cần thiết; nếu truyền xác suất, chúng sẽ bị coi như điểm số thô",
                        "Hàm loss cần xác suất có tổng bằng một nhưng logits có thể âm, nên phải đổi nhãn thay vì đổi đầu ra",
                        "Softmax chuẩn hóa các mẫu trong batch với nhau, còn CrossEntropyLoss cần chuẩn hóa riêng từng lớp",
                        "Đặt Softmax trong mô hình làm nhãn `torch.long` tự đổi thành Tensor số thực",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`CrossEntropyLoss` được gọi với logits thô và tự thực hiện phép tính cần thiết bên trong. Khi cần xem xác suất, hãy áp dụng Softmax riêng sau khi lấy logits.",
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
                        "Mỗi lần `backward()` thay gradient cũ bằng gradient mới nên chỉ batch cuối ảnh hưởng đến bước cập nhật",
                        "Gradient từ batch mới được cộng vào `.grad` còn lại, khiến `step()` dùng tổng gradient nếu không xóa trước",
                        "`optimizer.step()` tự xóa `.grad` trước khi cập nhật nên kết quả giống hệt khi có `zero_grad()`",
                        "Optimizer dừng cập nhật tham số sau batch đầu vì `.grad` không còn được tạo",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`backward()` cộng gradient mới vào `.grad` đã lưu. Trong vòng lặp thông thường, gọi `zero_grad()` để batch hiện tại không trộn gradient với batch trước.",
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
                  prerequisites: ["u-8-1-5c"],
                  assesses: ["u-8-1-5c"],
                  prompt: "Sau mỗi epoch, bạn gọi `scheduler.step()` cho `ReduceLROnPlateau` nhưng không truyền metric. Cách sửa nào khớp với cơ chế của scheduler này?",
                  options: [
                        "Gọi `scheduler.step(val_loss)` sau khi đã tính loss trên tập validation",
                        "Truyền `optimizer.step()` vào scheduler để nó tự cập nhật trọng số",
                        "Gọi `scheduler.step()` một lần trước khi tạo optimizer rồi giữ nguyên learning rate",
                        "Truyền loss của batch train vào `optimizer.zero_grad()` thay cho scheduler",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ReduceLROnPlateau` quyết định giảm learning rate dựa trên metric theo dõi. Với chế độ giảm theo loss validation, truyền `val_loss` vào `scheduler.step(val_loss)`.",
            },
            {
                  id: "q-8-1-5b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-5b"],
                  assesses: ["u-8-1-5b"],
                  prompt: "Vì sao tầng `Conv2d`/`Linear` đi trước `ReLU` thường được khởi tạo bằng `nn.init.kaiming_normal_(...)` thay vì gán toàn bộ trọng số bằng `0`?",
                  options: [
                        "Trọng số toàn `0` làm các nơ-ron bắt đầu giống nhau; Kaiming được thiết kế phù hợp với tầng dùng ReLU",
                        "Trọng số toàn `0` khiến đầu ra thành xác suất; Kaiming buộc các giá trị đầu ra nằm trong `[0, 1]`",
                        "Xavier chỉ dùng được với ReLU còn Kaiming chỉ dùng được khi tầng dùng tanh",
                        "Trọng số toàn `0` làm learning rate bằng `0`; Kaiming tự chọn learning rate dựa trên số lớp",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Nếu mọi trọng số ban đầu bằng `0`, các nơ-ron cùng tầng bắt đầu giống nhau. Kaiming là một cách lấy mẫu trọng số phù hợp với tầng đứng trước ReLU.",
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
                  prompt: "Để resume huấn luyện từ checkpoint thay vì chỉ nạp trọng số để suy luận, ngoài `model.state_dict()` nên lưu thêm thành phần nào?",
                  options: [
                        "Chỉ lưu `epoch` và `best_val_loss`; optimizer sẽ tự nhớ trạng thái cũ sau khi khởi động lại",
                        "Lưu trạng thái optimizer, trạng thái scheduler và epoch hiện tại",
                        "Lưu riêng tên các tầng `Linear`; nạp tên đó sẽ khôi phục learning rate",
                        "Lưu trạng thái scheduler nhưng bỏ optimizer và epoch vì learning rate chứa toàn bộ lịch sử cập nhật",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Trọng số mô hình không chứa trạng thái của optimizer và scheduler. Lưu thêm hai `state_dict` đó cùng epoch giúp tiếp tục tiến trình gần với trạng thái trước khi bị ngắt; tái hiện chính xác từng batch còn cần thêm trạng thái ngẫu nhiên và sampler.",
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
                        "BatchNorm trừ trung bình theo kênh nên độ dịch của Conv2d trở nên dư thừa; BatchNorm có độ dịch học được riêng",
                        "Tắt bias khiến Conv2d dùng cùng một bộ lọc cho mọi vị trí thay vì học trọng số",
                        "BatchNorm2d tính trung bình riêng cho từng vị trí ảnh, nên cần bias để giữ lại kích thước không gian",
                        "Nếu Conv2d không có bias thì BatchNorm2d không thể lưu thống kê cho chế độ eval",
                  ],
                  correctIndex: 0,
                  explanation:
                        "BatchNorm2d chuẩn hóa theo từng kênh và có tham số độ dịch học được. Vì thế bias riêng của Conv2d ngay trước đó thường không cần thiết trong khối này.",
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
                        "`Dropout2d` bỏ từng vị trí riêng lẻ, còn `Dropout` thường bỏ nguyên kênh `(H, W)`",
                        "`Dropout2d` bỏ cả kênh đặc trưng, giảm khả năng các vị trí lân cận thay thế cho nhau",
                        "`Dropout2d` chuẩn hóa mỗi kênh về trung bình `0`, còn `Dropout` giữ nguyên phân phối",
                        "Hai lớp tạo cùng một mặt nạ trên bản đồ 2D; chỉ khác nhau ở tên gọi của hàm",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`Dropout` thường bỏ từng giá trị, còn `Dropout2d` bỏ nguyên kênh trên bản đồ đặc trưng. Cách bỏ theo kênh hữu ích khi các vị trí lân cận có liên hệ với nhau.",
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
                  prompt: "Sau khi CNN gộp mỗi kênh thành một giá trị và làm phẳng đặc trưng, chuỗi tầng phân loại nào biến chúng thành 10 logits?",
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
                  prompt: "Khi cài `ResidualBlock(in_c=32, out_c=64, stride=2)`, vì sao dòng `return self.act(self.conv(x) + x)` không thể cộng hai nhánh?",
                  options: [
                        "Nhánh chính đổi số kênh và giảm kích thước không gian, còn nhánh `x` giữ shape ban đầu",
                        "ReLU phải chạy trước phép cộng vì tensor đầu vào của nó không thể chứa số âm",
                        "`stride=2` giảm kích thước batch nên hai nhánh có số mẫu khác nhau",
                        "Phép cộng residual chỉ nhận đầu ra một kênh, còn `out_c=64` tạo quá nhiều kênh",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Hai tensor được cộng phải có shape tương thích. `conv(x)` đổi từ 32 sang 64 kênh và stride 2 giảm kích thước không gian; `shortcut(x)` cần đưa nhánh gốc về shape tương ứng trước khi cộng.",
            },
            {
                  id: "q-8-2-3b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-3b"],
                  assesses: ["u-8-2-3b"],
                  prompt: "Sau khi đóng băng tham số `backbone` bằng `p.requires_grad = False`, bạn muốn tạo optimizer chỉ chứa các tham số còn được huấn luyện. Danh sách nào phù hợp?",
                  options: [
                        "`[p for p in model.parameters() if p.requires_grad]`",
                        "`[p for p in model.parameters() if not p.requires_grad]`",
                        "`list(backbone.parameters())` vì backbone là phần đã học đặc trưng",
                        "`model.state_dict()` vì optimizer nhận từ điển trọng số thay cho Tensor tham số",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`requires_grad=False` đánh dấu các tham số backbone không cần cập nhật. Lọc theo `requires_grad=True` sẽ lấy phần còn mở khóa, chẳng hạn head mới, để truyền vào optimizer.",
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
                  prerequisites: ["u-8-3-1", "u-8-3-1c"],
                  assesses: ["u-8-3-1c"],
                  prompt: "Đặt `shuffle=True` trên `DataLoader` của tập `test` gây hậu quả gì khi đối chiếu dự đoán với metadata theo thứ tự ban đầu?",
                  options: [
                        "Các cặp dữ liệu-nhãn vẫn đi cùng nhau nhưng thứ tự đầu ra không còn khớp chỉ số trong danh sách gốc",
                        "Dữ liệu bị xáo trộn nhưng nhãn giữ nguyên vị trí, khiến mỗi dự đoán nhận nhãn của mẫu kế tiếp",
                        "Mỗi epoch lấy mẫu lại có hoàn lại nên một số tệp có thể xuất hiện nhiều lần và số khác bị bỏ qua",
                        "PyTorch đổi mô hình từ `eval()` sang `train()` khi DataLoader xáo trộn test",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`shuffle=True` đổi thứ tự lấy mẫu, nhưng mỗi mẫu vẫn đi cùng nhãn của nó. Khi cần ghép dự đoán với metadata theo vị trí ban đầu, hãy giữ thứ tự bằng `shuffle=False`.",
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
                  prompt: "Trong hàm đánh giá `evaluate_model`, nếu ghi `@torch.no_grad()` nhưng quên gọi `model.eval()`, hành vi nào vẫn có thể xuất hiện?",
                  options: [
                        "Dropout vẫn có thể bỏ ngẫu nhiên giá trị và BatchNorm vẫn dùng thống kê của batch hiện tại",
                        "`no_grad()` tự chuyển các tầng Dropout sang chế độ đánh giá nhưng để BatchNorm ở chế độ train",
                        "Optimizer vẫn cập nhật trọng số ngay cả khi không gọi `backward()` hay `step()`",
                        "BatchNorm ngừng lưu thống kê nhưng Dropout chuyển sang giữ nguyên mọi giá trị",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`torch.no_grad()` tắt ghi đồ thị Autograd, không đổi trạng thái của mô hình. Cần gọi `model.eval()` riêng để Dropout và BatchNorm dùng hành vi đánh giá.",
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
                  prompt: "Nạp checkpoint có tensor lưu trên CUDA sang máy chỉ có CPU. Tham số nào giúp `torch.load` đặt các tensor lên CPU ngay khi đọc?",
                  options: [
                        '`map_location=torch.device("cpu")`',
                        "`model.eval()` truyền vào `torch.load` để đổi thiết bị của tệp",
                        "`weights_only=True` vì tùy chọn này chuyển mọi Tensor sang CPU",
                        "`torch.no_grad()` đặt quanh `torch.load` để ánh xạ bộ nhớ CUDA",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`map_location` ánh xạ thiết bị lưu trong checkpoint sang thiết bị đích khi nạp. `model.eval()`, `weights_only` và `no_grad()` không thay thế chức năng đó.",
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
                  prompt: "Một phổ có shape `(C, H, W)`. Trong bước suy luận, `spec.unsqueeze(0)` tạo shape nào và thêm chiều đó để làm gì?",
                  options: [
                        "`(1, C, H, W)`; thêm batch có một mẫu trước chiều kênh",
                        "`(C, H, W, 1)`; thêm chiều batch ở cuối để giữ nguyên thứ tự kênh",
                        "`(C + 1, H, W)`; thêm một kênh mới cho mẫu âm thanh",
                        "`(H, W)`; bỏ kênh đơn vì batch suy luận chỉ chứa một mẫu",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`unsqueeze(0)` chèn một chiều kích thước 1 ở vị trí đầu. Với phổ `(C, H, W)`, kết quả `(1, C, H, W)` dùng cùng thứ tự batch-kênh-không gian như lúc huấn luyện.",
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
                        "Khi Early Stopping dừng, trọng số hiện tại thuộc epoch cuối và có thể không phải checkpoint đạt `val_loss` thấp nhất. Nạp lại checkpoint tốt nhất trước khi đánh giá để dùng phiên bản được chọn theo validation, thay vì mặc định epoch cuối là tốt nhất.",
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
                  prompt: "`spec` là tensor phổ lấy từ cache dùng chung. Cách nào tạo bản để che một vùng mà không sửa dữ liệu cache gốc?",
                  options: [
                        "Tạo `aug = spec.clone()` rồi gán `0.0` lên vùng cần che của `aug`",
                        "Tạo `aug = spec.detach()` rồi gán lên `aug`, vì detach cấp phát vùng nhớ dữ liệu mới",
                        "Tạo `aug = spec.cpu()` rồi gán lên `aug`, vì chuyển thiết bị làm tensor độc lập",
                        "Đặt `spec.requires_grad_(False)` trước khi gán để phép gán không đổi dữ liệu ban đầu",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`clone()` tạo tensor có vùng nhớ riêng. `detach()` chỉ tách theo dõi gradient, còn chuyển thiết bị hoặc tắt gradient không phải cách đảm bảo bản cache gốc được giữ nguyên.",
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
                  prompt: "Chọn tất cả nguyên tắc đúng khi tăng cường dữ liệu huấn luyện và lưu cache đặc trưng:",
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
                  prerequisites: ["u-8-1-2e"],
                  assesses: ["u-8-1-2e"],
                  prompt: "Với `t` shape `(4, 3)`, `t.argmax(dim=1)` trả shape nào? Điều gì xảy ra nếu gọi `.mean()` trên tensor `int64`?",
                  codeSnippet:
                        "import torch\nt = torch.tensor([[4.0, 9.0, 2.0], [6.0, 1.0, 5.0], [7.0, 3.0, 8.0], [2.0, 5.0, 1.0]])\nids = torch.tensor([0, 1], dtype=torch.int64)\nprint(t.argmax(dim=1).shape, t.argmax(dim=1).tolist())\nprint(ids.mean())",
                  options: [
                        "`argmax(dim=1)` có shape `(4,)` và chỉ số `[1, 0, 2, 1]`; `.mean()` trên `int64` báo lỗi",
                        "`argmax(dim=1)` có shape `(3,)` và trả giá trị `[9, 6, 8]`; `.mean()` là `0.5`",
                        "`argmax(dim=1)` có shape `(4, 3)`; `.mean()` báo lỗi vì Tensor đang ở CPU",
                        "`argmax(dim=1)` có shape `(4,)` và trả `[9, 6, 8, 5]`; `.mean()` là `1.0`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`dim=1` tìm chỉ số lớn nhất trên từng hàng, nên có một kết quả cho mỗi trong 4 hàng. `argmax` trả chỉ số, không phải giá trị lớn nhất. Tensor `int64` không hỗ trợ `.mean()` trong trường hợp này.",
            },
            {
                  id: "q-8-2-2c-ml",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-2f"],
                  assesses: ["u-8-2-2f"],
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
                  prerequisites: ["u-8-3-3d"],
                  assesses: ["u-8-3-3d"],
                  prompt: "Trong confusion matrix, hàng là nhãn thật và cột là nhãn dự đoán. Cách nào giúp tìm lỗi nhầm nhiều nhất mà không tính nhầm dự đoán đúng?",
                  options: [
                        "Tìm số lớn nhất trên đường chéo chính vì đó là lỗi phổ biến nhất",
                        "Bỏ qua đường chéo dự đoán đúng rồi tìm ô ngoài đường chéo có số đếm lớn nhất",
                        "Cộng toàn bộ số đếm của các hàng rồi chọn hàng có tổng lớn nhất",
                        "Chỉ xem tổng số lỗi toàn bảng, không cần biết cặp lớp nào bị nhầm",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Đường chéo là các dự đoán đúng. Bỏ qua đường chéo rồi so sánh các ô còn lại sẽ cho biết cặp nhãn thật–nhãn dự đoán có nhiều lỗi nhất.",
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
                  prerequisites: ["u-8-3-1b", "u-8-3-2"],
                  assesses: ["u-8-3-1b", "u-8-3-2"],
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
            {
                  id: "q-8-1-2-shape",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2"],
                  assesses: ["u-8-1-2"],
                  prompt: "Với `t = torch.zeros((2, 3, 4))`, phát biểu nào mô tả đúng `t.shape`, `t.size(0)` và `t.numel()`?",
                  options: [
                        "`t.shape` và `t.size()` cho kích thước từng chiều; `t.size(0)` là `2`; `t.numel()` là `24`",
                        "`t.shape` là số `24`; `t.size(0)` là `3`; `t.numel()` là `(2, 3, 4)`",
                        "`t.size(0)` trả một Tensor shape `(2,)`; `t.numel()` là `9`",
                        "`t.shape` và `t.size()` có nghĩa giống NumPy `.size`, đều chỉ trả tổng số phần tử",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Shape ghi kích thước từng chiều `(2, 3, 4)`. `size(0)` lấy chiều đầu là `2`, còn `numel()` nhân các kích thước `2×3×4` để đếm tổng `24` phần tử.",
            },
            {
                  id: "q-8-1-5-fixed",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "confusable",
                  prerequisites: ["u-8-1-5"],
                  assesses: ["u-8-1-5"],
                  prompt: "Điểm chung nào đúng về `StepLR` và `CosineAnnealingLR` khi so với scheduler cần loss validation?",
                  options: [
                        "Cả hai dùng lịch theo số epoch và thường gọi `scheduler.step()` sau `optimizer.step()`; chúng không nhận `val_loss`",
                        "Cả hai phải nhận `val_loss` trong mỗi lần gọi `.step(val_loss)`",
                        "`StepLR` chỉ giảm khi loss validation tăng, còn `CosineAnnealingLR` chỉ chạy trên GPU",
                        "Cả hai tự gọi `optimizer.step()` và cập nhật trọng số ngay khi learning rate đổi",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`StepLR` giảm theo chu kỳ `step_size`, còn `CosineAnnealingLR` thay đổi learning rate theo lịch cosin. Hai lịch dựa vào số epoch; `ReduceLROnPlateau` mới cần metric như `val_loss`.",
            },
            {
                  id: "q-8-2-2-max",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-2"],
                  assesses: ["u-8-2-2"],
                  prompt: "Một kênh đầu vào có shape `(1, 1, 4, 4)` với `nn.MaxPool2d(2, 2)`. Kết quả nào đúng?",
                  options: [
                        "Shape `(1, 1, 2, 2)`; mỗi ô đầu ra là giá trị lớn nhất trong một vùng `2×2`",
                        "Shape `(1, 1, 4, 4)`; mỗi vùng `2×2` được thay bằng giá trị trung bình",
                        "Shape `(1, 1, 1, 1)`; toàn bộ kênh chỉ giữ một giá trị lớn nhất",
                        "Shape `(1, 4, 2, 2)`; pooling tự tạo thêm ba kênh mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Kernel và stride đều bằng `2`, nên các vùng `2×2` không chồng lấn: mỗi chiều không gian giảm từ `4` xuống `2`, còn mỗi vùng giữ giá trị lớn nhất.",
            },
            {
                  id: "q-8-2-2c-module",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2c"],
                  assesses: ["u-8-2-2c"],
                  prompt: "Khi tự tạo `SmallNet(nn.Module)`, cách nào đúng để tạo một tầng `Linear` và mô tả phép tính khi gọi `model(x)`?",
                  options: [
                        "Trong `__init__`, gọi `super().__init__()` rồi lưu `nn.Linear` vào `self`; viết phép tính trong `forward(self, x)`",
                        "Khai báo `nn.Linear` chỉ trong `forward()` và gọi `model.__init__(x)` để chạy dự đoán",
                        "Viết phép tính trong `__init__()`; `forward()` chỉ được dùng để tạo optimizer",
                        "Gọi `nn.Module` sau khi tạo optimizer; PyTorch tự suy ra `forward()` từ tên thuộc tính",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`__init__()` khởi tạo và đăng ký tầng con; `forward()` mô tả cách dữ liệu đi qua tầng. Khi gọi `model(x)`, PyTorch chạy quy trình module và gọi phần tính toán đó.",
            },
            {
                  id: "q-8-3-1-dataset",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-3-1"],
                  assesses: ["u-8-3-1"],
                  prompt: "Một lớp kế thừa `Dataset` có `__len__()` trả `3` và `__getitem__(1)` trả `(20, 0)`. Hai kết quả này cho biết điều gì?",
                  options: [
                        "Tập có 3 mẫu; mẫu ở chỉ số 1 gồm dữ liệu `20` và nhãn `0`",
                        "Tập có 3 batch; batch 1 luôn chứa 20 mẫu và nhãn 0",
                        "Tập có 20 mẫu; chỉ số 1 là nhãn và 0 là dữ liệu",
                        "`__len__()` trả số chiều của mẫu, còn `__getitem__()` chỉ trả nhãn",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`__len__()` báo số mẫu trong tập. `__getitem__(index)` lấy cặp dữ liệu và nhãn tại vị trí đó; số batch được quyết định riêng bởi `DataLoader`.",
            },
            {
                  id: "q-8-3-1c-loader",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-1c"],
                  assesses: ["u-8-3-1c"],
                  prompt: "Phát biểu nào đúng về `DataLoader(..., num_workers=0, pin_memory=True)`?",
                  options: [
                        "Mẫu được nạp trong tiến trình chính; bộ nhớ host ghim trang có thể hỗ trợ chuyển sang CUDA nhanh hơn nhưng không tự chuyển dữ liệu lên GPU",
                        "PyTorch tạo đúng một tiến trình phụ và tự chuyển mọi Tensor lên GPU",
                        "`pin_memory=True` xáo trộn mẫu; `num_workers=0` bỏ mọi batch cuối",
                        "`num_workers=0` cấm dùng `DataLoader` trên CPU; `pin_memory=True` đổi nhãn thành `float32`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Giá trị `num_workers=0` nghĩa là nạp dữ liệu trong tiến trình chính. `pin_memory=True` ghim vùng nhớ host; lợi ích chuyển sang CUDA phụ thuộc thiết lập và nó không tự gọi `.to(device)`.",
            },
            {
                  id: "q-8-3-3c-ablation",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3c"],
                  assesses: ["u-8-3-3c"],
                  prompt: "Muốn kiểm tra liệu một phép tăng cường dữ liệu có cải thiện mô hình, thiết kế ablation nào giúp quy kết khác biệt đáng tin cậy hơn?",
                  options: [
                        "So sánh baseline với một phiên bản chỉ thêm phép tăng cường đó, giữ dữ liệu chia tập và quy trình còn lại như nhau",
                        "Đồng thời đổi kiến trúc, dữ liệu, optimizer và augmentation rồi so sánh accuracy",
                        "Chọn lần chạy tốt nhất sau nhiều thay đổi nhưng không ghi lại cấu hình",
                        "So sánh loss trên train của baseline với accuracy trên test của mô hình mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Ablation thay đổi có kiểm soát từng thành phần. Khi các yếu tố khác và cách tính metric được giữ như nhau, chênh lệch có thể được liên hệ hợp lý hơn với phép tăng cường đang kiểm tra.",
            },
            {
                  id: "q-8-1-2-layout",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2"],
                  assesses: ["u-8-1-2"],
                  prompt: "Một batch phổ âm thanh có shape `(12, 1, 64, 96)`. Theo quy ước `(B, C, H, W)`, cách diễn giải nào đúng?",
                  options: [
                        "12 mẫu; mỗi mẫu có 1 kênh với kích thước không gian `64 × 96`",
                        "1 mẫu; có 12 kênh, mỗi kênh có kích thước `64 × 96`",
                        "12 mẫu; mỗi mẫu có 64 kênh với kích thước `1 × 96`",
                        "96 mẫu; mỗi mẫu có 1 kênh với kích thước `12 × 64`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Các trục lần lượt là batch, channel, height và width. Vì vậy `B=12`, `C=1`, `H=64`, `W=96`.",
            },
            {
                  id: "q-8-1-2e-ops",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2e"],
                  assesses: ["u-8-1-2e"],
                  prompt: "Hai ma trận cùng shape biểu diễn điểm ban đầu và phần hiệu chỉnh cho từng lớp. Sau khi cộng từng phần tử, code lấy vị trí lớp có điểm cao nhất trên mỗi hàng. Kết quả nào được in?",
                  codeSnippet:
                        "import torch\nscores = torch.tensor([[2.0, 6.0, 4.0], [5.0, 1.0, 7.0]])\ncorrection = torch.tensor([[1.0, -2.0, 2.0], [-1.0, 3.0, 0.0]])\nupdated = scores + correction\nprint(updated.argmax(dim=1).tolist(), torch.arange(4, 7).tolist())",
                  options: [
                        "`[2, 2] [4, 5, 6]`",
                        "`[6, 7] [4, 5, 6]`",
                        "`[1, 1, 1] [4, 5, 6]`",
                        "`[2, 2] [4, 5, 6, 7]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Cộng theo từng vị trí được `[[3, 4, 6], [4, 4, 7]]`. `argmax(dim=1)` trả chỉ số lớn nhất của từng hàng, `[2, 2]`; `arange(4, 7)` dừng trước `7`.",
            },
            {
                  id: "q-8-1-2a-squeeze",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2a"],
                  assesses: ["u-8-1-2a"],
                  prompt: "Với `x` có shape `(2, 1, 5)`, lệnh `squeeze` nào bỏ được chiều giữa, và lệnh nào giữ nguyên shape?",
                  codeSnippet:
                        "import torch\nx = torch.zeros(2, 1, 5)\nprint(x.squeeze(1).shape, x.squeeze(0).shape)",
                  options: [
                        "`squeeze(1)` cho `(2, 5)`; `squeeze(0)` giữ `(2, 1, 5)`",
                        "Cả hai cho `(2, 5)` vì mọi chiều có kích thước `1` đều bị bỏ",
                        "`squeeze(1)` giữ `(2, 1, 5)`; `squeeze(0)` cho `(1, 2, 5)`",
                        "`squeeze(1)` cho `(2, 5)`; `squeeze(0)` cho `(1, 2, 1, 5)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`squeeze(dim)` chỉ bỏ chiều được chỉ định khi chiều đó có kích thước `1`. Chiều `1` có kích thước `1`, còn chiều `0` có kích thước `2` nên không bị bỏ.",
            },
            {
                  id: "q-8-1-2f-batch",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-1-2f"],
                  assesses: ["u-8-1-2f"],
                  prompt: "Với `x` có shape `(3, 2, 4, 5)`, shape của `torch.flatten(x, 1)` và `torch.flatten(x, 2)` lần lượt là gì?",
                  codeSnippet:
                        "import torch\nx = torch.zeros(3, 2, 4, 5)\nprint(torch.flatten(x, 1).shape, torch.flatten(x, 2).shape)",
                  options: [
                        "`(3, 40)` và `(3, 2, 20)`",
                        "`(120,)` và `(3, 40)`",
                        "`(3, 2, 20)` và `(3, 40)`",
                        "`(3, 40)` và `(6, 20)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Bắt đầu từ chiều `1` giữ batch `3` rồi gộp `2×4×5` thành `40`. Bắt đầu từ chiều `2` giữ cả batch và kênh, rồi gộp `4×5` thành `20`.",
            },
            {
                  id: "q-8-1-2c-device",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-2c"],
                  assesses: ["u-8-1-2c"],
                  prompt: "Mô hình đã được chuyển sang `device`, nhưng batch `x` vẫn ở CPU. Nên làm gì trước khi gọi `model(x)`?",
                  options: [
                        "Gọi `x = x.to(device)` để dữ liệu cùng thiết bị với mô hình",
                        "Gọi `model.eval()` để chuyển dữ liệu đầu vào sang thiết bị của mô hình",
                        "Gọi `x.numpy()` rồi truyền mảng NumPy vào mô hình PyTorch",
                        "Gọi `model.cpu()` vì thao tác đó cũng chuyển biến `x` sang CPU",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Dữ liệu và tham số mô hình tham gia cùng phép tính cần ở cùng thiết bị. `.to(device)` chuyển Tensor đầu vào sang thiết bị đã chọn.",
            },
            {
                  id: "q-8-1-3-softmax",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-3"],
                  assesses: ["u-8-1-3"],
                  prompt: "Một batch có logits shape `(6, 4)`: 6 mẫu và 4 lớp. Cần đổi logits thành xác suất riêng cho từng mẫu. Mô tả nào đúng về phép Softmax?",
                  options: [
                        "Dùng `dim=1`; mỗi hàng tương ứng một mẫu và tổng xác suất của bốn lớp bằng `1`",
                        "Dùng `dim=0`; mỗi cột (một lớp) được chuẩn hóa qua sáu mẫu trong batch",
                        "Dùng `dim=1`; phép tính trả về một chỉ số lớp cho mỗi mẫu, shape `(6,)`",
                        "Dùng `dim=0`; tổng của toàn bộ ma trận xác suất sẽ bằng `1` sau phép tính",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trục `1` là trục lớp trong logits `(B, C)`. Softmax chuẩn hóa từng hàng độc lập, giữ shape `(6, 4)` và tạo một phân phối xác suất cho mỗi mẫu.",
            },
            {
                  id: "q-8-1-3c-labels",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-1-3c"],
                  assesses: ["u-8-1-3c"],
                  prompt: "Mô hình tạo logits shape `(5, 4)` cho 5 mẫu và 4 lớp. Dạng nhãn nào phù hợp với `nn.CrossEntropyLoss()`?",
                  options: [
                        "Tensor chỉ số lớp kiểu `torch.long`, shape `(5,)`, mỗi phần tử là lớp đúng của một mẫu",
                        "Tensor `float32` dạng one-hot shape `(5, 4)` vì loss cần một giá trị cho mỗi lớp",
                        "Tensor xác suất `float32` shape `(5, 4)` sau Softmax để loss so sánh trực tiếp",
                        "Tensor chỉ số lớp shape `(4,)` vì số nhãn phải bằng số lớp, không phải số mẫu",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`CrossEntropyLoss` nhận logits `(B, C)` và một chỉ số lớp đúng kiểu `torch.long` cho mỗi mẫu, nên nhãn có shape `(B,)`, ở đây là `(5,)`.",
            },
            {
                  id: "q-8-1-5-step",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-5"],
                  assesses: ["u-8-1-5"],
                  prompt: "Trong mỗi epoch, vòng lặp huấn luyện cập nhật tham số rồi gọi `scheduler.step()`. Vì sao thứ tự này phù hợp với `StepLR`?",
                  options: [
                        "Optimizer dùng learning rate hiện tại cho bước cập nhật của epoch; scheduler cập nhật lịch cho các epoch tiếp theo",
                        "Scheduler phải chạy trước để tính gradient mới; optimizer chỉ áp dụng gradient sau khi learning rate đổi",
                        "Scheduler gọi optimizer thay người dùng, nên thứ tự không ảnh hưởng đến bước cập nhật tham số",
                        "Optimizer chỉ cập nhật trọng số sau khi scheduler nhận được loss validation của epoch",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`StepLR` theo dõi số epoch qua các lần gọi `scheduler.step()`. Gọi sau `optimizer.step()` giúp bước cập nhật của epoch hiện tại dùng learning rate đang có trước khi lịch chuyển sang bước tiếp theo.",
            },
            {
                  id: "q-8-2-1-channels",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-1"],
                  assesses: ["u-8-2-1"],
                  prompt: "Đoạn code báo lỗi ở phép tích chập. Nguyên nhân nào khớp với cấu hình lớp và shape đầu vào?",
                  codeSnippet:
                        "import torch\nimport torch.nn as nn\nx = torch.randn(2, 3, 16, 16)\nconv = nn.Conv2d(1, 8, kernel_size=3, padding=1)\nout = conv(x)",
                  options: [
                        "Lớp được khai báo nhận 1 kênh nhưng `x` có 3 kênh ở chiều số 1",
                        "`out_channels=8` phải bằng số mẫu đầu vào là `2`",
                        "`padding=1` không thể dùng cùng `kernel_size=3`",
                        "`Conv2d` chỉ nhận shape `(B, H, W, C)` nên kênh phải ở cuối",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với shape `(B, C, H, W)`, `x` có `C=3`, nhưng `Conv2d(1, 8, ...)` khai báo `in_channels=1`. Hai số kênh phải khớp.",
            },
            {
                  id: "q-8-2-1-padding",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-1"],
                  assesses: ["u-8-2-1"],
                  prompt: "Với `kernel_size=3` và `stride=1`, giá trị `padding` nào giữ nguyên chiều cao và chiều rộng đầu ra?",
                  options: ["`0`", "`1`", "`2`", "`3`"],
                  correctIndex: 1,
                  explanation:
                        "Một viền một ô ở mỗi phía bù cho kích thước `3×3` khi bước trượt là `1`, nên `padding=1` giữ nguyên hai chiều không gian.",
            },
            {
                  id: "q-8-2-2-values",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2"],
                  assesses: ["u-8-2-2"],
                  prompt: "Một activation tensor shape `(B, C, 32, 48)` đi qua `MaxPool2d(2, 2)`. Mô tả nào đúng về đầu ra và tham số của lớp pooling?",
                  options: [
                        "Shape `(B, C, 16, 24)`; pooling giảm kích thước không gian và không có trọng số cần học",
                        "Shape `(B, 2C, 32, 48)`; pooling giữ không gian nhưng học bộ lọc để tăng số kênh",
                        "Shape `(B, C, 32, 48)`; pooling chỉ chọn giá trị lớn nhất nên không đổi kích thước",
                        "Shape `(B, C, 16, 24)`; mỗi vùng dùng một bộ trọng số học được như phép tích chập",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với kernel và stride bằng `2`, mỗi chiều không gian giảm một nửa, còn batch và số kênh giữ nguyên. `MaxPool2d` chọn cực đại trong từng vùng và không có trọng số học được.",
            },
            {
                  id: "q-8-2-2d-variable-size",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "confusable",
                  prerequisites: ["u-8-2-2d"],
                  assesses: ["u-8-2-2d"],
                  prompt: "Các bản đồ đặc trưng có kích thước `(H, W)` khác nhau nhưng cần một số giá trị cố định cho mỗi kênh trước classifier. Lựa chọn nào đạt mục tiêu đó?",
                  options: [
                        "`nn.AdaptiveAvgPool2d((1, 1))`, vì tham số mô tả kích thước không gian đầu ra",
                        "`nn.MaxPool2d((1, 1))`, vì cửa sổ một ô luôn tính trung bình toàn bộ bản đồ",
                        "`nn.Dropout2d(0.5)`, vì bỏ kênh làm mọi shape thành `(1, 1)`",
                        "`nn.AdaptiveAvgPool2d((H, W))`, vì kích thước đầu vào phải được truyền lại làm cửa sổ",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Adaptive average pooling nhận kích thước đầu ra mong muốn. `(1, 1)` rút chiều cao và rộng về một giá trị trung bình cho mỗi kênh, dù kích thước đầu vào thay đổi.",
            },
            {
                  id: "q-8-2-2b-linear-in",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-2b"],
                  assesses: ["u-8-2-2b"],
                  prompt: "Sau AdaptiveAvgPool2d, tensor có shape `(8, 64, 1, 1)`. Khi làm phẳng từ chiều `1`, tầng Linear đầu tiên cần `in_features` bằng bao nhiêu?",
                  options: ["`8`", "`64`", "`8 × 64 = 512`", "`1`"],
                  correctIndex: 1,
                  explanation:
                        "Làm phẳng từ chiều `1` giữ batch `8` và gộp các chiều còn lại thành `64` đặc trưng cho mỗi mẫu. Vì thế tầng đầu tiên nhận 64 giá trị, không tính batch vào `in_features`.",
            },
            {
                  id: "q-8-2-2e-trainable",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-2e"],
                  assesses: ["u-8-2-2e"],
                  prompt: "Một `Linear(4, 3)` có bias nhưng bias đã được đóng băng. Lệnh đếm tham số có `requires_grad=True` trả về bao nhiêu?",
                  codeSnippet:
                        "import torch.nn as nn\nlayer = nn.Linear(4, 3)\nlayer.bias.requires_grad = False\nprint(sum(p.numel() for p in layer.parameters() if p.requires_grad))",
                  options: ["`12`", "`15`", "`3`", "`1`"],
                  correctIndex: 0,
                  explanation:
                        "Ma trận trọng số có `3×4=12` giá trị đang train. Bias có 3 giá trị nhưng đã tắt `requires_grad`, nên không được tính vào tổng.",
            },
            {
                  id: "q-8-2-2c-forward-shape",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-2c"],
                  assesses: ["u-8-2-2c"],
                  prompt: "Khi gọi `model` với batch 6 mẫu, mỗi mẫu có 4 đặc trưng, shape nào được trả về từ mạng hai tầng dưới đây?",
                  codeSnippet:
                        "import torch\nimport torch.nn as nn\nclass TinyNet(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.layers = nn.Sequential(nn.Linear(4, 3), nn.ReLU(), nn.Linear(3, 2))\n    def forward(self, x):\n        return self.layers(x)\nmodel = TinyNet()\nprint(model(torch.ones(6, 4)).shape)",
                  options: ["`(6, 2)`", "`(2, 6)`", "`(6, 4)`", "`(6, 3, 2)`"],
                  correctIndex: 0,
                  explanation:
                        "`forward` đưa từng hàng qua `Linear(4, 3)` rồi `Linear(3, 2)`. Batch vẫn gồm 6 mẫu và mỗi đầu ra có 2 giá trị, nên shape cuối là `(6, 2)`.",
            },
            {
                  id: "q-8-2-2f-moduledict",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2f"],
                  assesses: ["u-8-2-2f"],
                  prompt: 'Hai nhánh được đăng ký trong `self.branches = nn.ModuleDict({"left": left, "right": right})`. Cách nào gọi nhánh có tên `right` với đầu vào `x`?',
                  options: [
                        '`self.branches["right"](x)`',
                        "`self.branches[1](x)` vì ModuleDict lưu nhánh theo chỉ số vị trí",
                        "`self.branches.right(x)` vì tên nhánh trở thành thuộc tính Python",
                        "`self.branches.get(1)(x)` vì ModuleDict yêu cầu khóa số nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        'ModuleDict đăng ký tầng con theo tên và lấy chúng bằng khóa tên tương ứng, ở đây là `self.branches["right"]`.',
            },
            {
                  id: "q-8-3-1-item-bug",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-1"],
                  assesses: ["u-8-3-1"],
                  prompt: "Trong một `Dataset`, `__getitem__(index)` luôn trả `self.samples[0]` thay vì dùng `index`. Điều gì xảy ra khi DataLoader yêu cầu các chỉ số khác nhau?",
                  codeSnippet:
                        'samples = [("clip A", 0), ("clip B", 1), ("clip C", 2)]\ndef broken_getitem(index):\n    return samples[0]\nprint(broken_getitem(0), broken_getitem(2))',
                  options: [
                        "Nhiều chỉ số sẽ trả lại cùng mẫu đầu tiên, nên các mẫu sau không được đọc đúng",
                        "`__len__()` tự giảm về `1` vì PyTorch phát hiện mẫu lặp",
                        "DataLoader tự thay `index` bằng chỉ số tiếp theo trước khi gọi Dataset",
                        "Chỉ nhãn bị lặp; dữ liệu vẫn được chọn theo `index` ở bên trong Dataset",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Dataset chịu trách nhiệm dùng chỉ số được yêu cầu để lấy mẫu tương ứng. Bỏ qua `index` khiến mọi yêu cầu trả lại phần tử đầu tiên.",
            },
            {
                  id: "q-8-3-3b-patience",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-3-3b"],
                  assesses: ["u-8-3-3b"],
                  prompt: "`best_loss` hiện là `0.35`, `wait` là `1`, `patience` là `2`; validation loss mới là `0.36`. Cập nhật trạng thái nào đúng?",
                  codeSnippet:
                        "best_loss = 0.35\nwait = 1\npatience = 2\nval_loss = 0.36\nif val_loss < best_loss:\n    best_loss = val_loss\n    wait = 0\nelse:\n    wait += 1\nprint(wait, wait >= patience)",
                  options: [
                        "`wait` thành `2`; dừng vì đã chạm `patience` và dùng lại trọng số tốt nhất đã lưu",
                        "`wait` vẫn là `1`; dừng chỉ khi `wait` lớn hơn `patience`",
                        "`best_loss` đổi thành `0.36`; đặt `wait` về `0` vì đây là epoch mới",
                        "`wait` thành `2`; tiếp tục thêm một epoch vì `patience` được tính từ `0`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`0.36` không thấp hơn best `0.35`, nên `wait` tăng lên `2`. Khi `wait >= patience`, dừng và khôi phục bản trọng số đã lưu tại epoch tốt nhất.",
            },
            {
                  id: "q-8-3-3c-result",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3c"],
                  assesses: ["u-8-3-3c"],
                  prompt: "Một lần so sánh có cùng cách chia dữ liệu và quy trình cho điểm `0.71` ở baseline, `0.75` khi chỉ thêm augmentation. Kết luận nào phù hợp với phép ablation này?",
                  options: [
                        "Trong lần so sánh này, phiên bản có augmentation cao hơn `0.04`; đây là thay đổi đang được kiểm tra",
                        "Augmentation chắc chắn cải thiện điểm trên mọi tập dữ liệu và mọi lần huấn luyện",
                        "Không thể so sánh vì ablation yêu cầu đổi kiến trúc cùng lúc với augmentation",
                        "Điểm tăng `0.04` chứng minh nguyên nhân là do đổi tập test dù cách chia dữ liệu giữ nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Ablation giữ các yếu tố khác như nhau và thay một thành phần để kiểm tra đóng góp của nó. Kết quả này cho thấy chênh lệch trong lần so sánh đã nêu.",
            },
            {
                  id: "q-8-3-3d-row-normalize",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3d"],
                  assesses: ["u-8-3-3d"],
                  prompt: "Một confusion matrix được chuẩn hóa theo hàng; hàng là nhãn thật và cột là nhãn dự đoán. Ô đường chéo ở hàng lớp `1` biểu thị điều gì?",
                  options: [
                        "Tỷ lệ mẫu thật sự thuộc lớp `1` mà mô hình dự đoán đúng là lớp `1`",
                        "Tỷ lệ dự đoán lớp `1` mà nhãn thật cũng là lớp `1`",
                        "Tỷ lệ toàn bộ mẫu kiểm tra vừa thuộc lớp `1` vừa được dự đoán đúng",
                        "Tỷ lệ mẫu thật sự thuộc lớp khác nhưng bị dự đoán thành lớp `1`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chuẩn hóa theo hàng dùng tổng các mẫu có cùng nhãn thật làm mẫu số. Vì vậy ô đường chéo của hàng lớp `1` là phần mẫu lớp `1` được nhận diện đúng trong số tất cả mẫu thật thuộc lớp đó.",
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
                  prompt: "Hoàn thiện phép cập nhật bias khi `b` là giá trị hiện tại, `lr` là tốc độ học và `e` là sai số dự đoán:",
                  codeTemplate: "b_new = ___BLANK___",
                  answer: "b + lr * e",
                  choices: [
                        "b + lr * e",
                        "b + lr * e * x",
                        "b * lr + e",
                        "lr * e",
                  ],
                  hint: "Bias có lượng cập nhật phụ thuộc vào sai số và tốc độ học, không nhân với vector đầu vào.",
                  explanation:
                        "Bias tương ứng với đầu vào ảo bằng `1`, nên cập nhật là `b + lr * e`.",
            },
            {
                  id: "fb-8-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 4,
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2d"],
                  assesses: ["u-8-1-2d"],
                  prompt: "Gọi hàm PyTorch đặt trạng thái seed trước khi tạo Tensor bằng bộ sinh số ngẫu nhiên:",
                  codeTemplate:
                        "torch.___BLANK___(13)\nsample = torch.randn(2)",
                  answer: "manual_seed",
                  choices: ["manual_seed", "randn", "zeros", "tensor"],
                  hint: "Tên hàm chứa từ `seed` và đặt trạng thái cho bộ sinh ngẫu nhiên.",
                  explanation:
                        "`torch.manual_seed(seed)` đặt lại trạng thái bộ sinh số ngẫu nhiên của PyTorch; đặt cùng seed trước chuỗi thao tác tương ứng giúp tái tạo dãy trong cùng môi trường.",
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
                  prerequisites: ["u-8-1-5c"],
                  assesses: ["u-8-1-5c"],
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
                        "block = nn.Sequential(\n    nn.Conv2d(in_c, out_c, kernel_size=3, ___BLANK___=1, bias=False),\n    nn.___BLANK___(out_c),\n)",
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
                  prerequisites: ["u-8-2-2d"],
                  assesses: ["u-8-2-2d"],
                  prompt: "Chọn lớp pooling đưa mọi kích thước không gian `(H, W)` về đúng `(1, 1)` cho mỗi kênh:",
                  codeTemplate: "pool = nn.___BLANK___((1, 1))",
                  answer: "AdaptiveAvgPool2d",
                  choices: [
                        "AdaptiveAvgPool2d",
                        "MaxPool2d",
                        "Dropout2d",
                        "BatchNorm2d",
                  ],
                  hint: "Tham số của lớp là kích thước đầu ra mong muốn.",
                  explanation:
                        "`nn.AdaptiveAvgPool2d((1, 1))` tự chọn vùng lấy trung bình để mỗi kênh còn đúng một giá trị.",
            },
            {
                  id: "fb-8-2-2b",
                  notebookId: "urbansound8k",
                  cellIndex: 23,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-2e"],
                  assesses: ["u-8-2-2e"],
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
                  id: "fb-8-3-1a-collate",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-1c", "u-8-3-1a"],
                  assesses: ["u-8-3-1a"],
                  prompt: "Chỉ định hàm gom tùy chỉnh để đệm các mẫu có độ dài khác nhau thành batch:",
                  codeTemplate:
                        "loader = DataLoader(ds, batch_size=2, collate_fn=___BLANK___)",
                  answer: "pad_collate",
                  choices: [
                        "pad_collate",
                        "pad_sequence",
                        "batch_first",
                        "shuffle",
                  ],
                  hint: "Đây là tên hàm tùy chỉnh được truyền cho `DataLoader`, không phải hàm đệm trong PyTorch.",
                  explanation:
                        "`collate_fn` nhận các mẫu đã lấy từ Dataset và thay thế cách gom mặc định. Ở đây `pad_collate` gọi `pad_sequence` để đệm các mẫu trước khi trả batch.",
            },
            {
                  id: "fb-8-3-1",
                  notebookId: "urbansound8k",
                  cellIndex: 17,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-1c"],
                  assesses: ["u-8-3-1c"],
                  prompt: "Tạo `DataLoader` cho tập kiểm thử theo thứ tự ban đầu và giữ lại batch cuối dù batch đó chưa đủ 32 mẫu:",
                  codeTemplate:
                        "test_loader = DataLoader(test_ds, batch_size=32, shuffle=___BLANK___, drop_last=___BLANK___)",
                  answer: "False",
                  blanks: [
                        {
                              id: "b1",
                              answer: "False",
                              hint: "Tắt xáo trộn để giữ thứ tự của tập kiểm thử",
                        },
                        {
                              id: "b2",
                              answer: "False",
                              hint: "Không loại batch cuối chưa đủ cỡ",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["False", "True"],
                  hint: "Tắt việc xáo trộn và không loại bỏ batch cuối.",
                  explanation:
                        "`shuffle=False` giữ thứ tự mẫu; `drop_last=False` giữ cả batch cuối nếu nó có ít hơn 32 mẫu.",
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
