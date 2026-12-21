import type { StageDataBundle } from "./types";

export const STAGE_8_BUNDLE: StageDataBundle = {
      stageOrder: 8,
      id: "stage_8_pytorch_dl",
      topic: "pytorch_cnn",
      title: "Giai đoạn 8: Deep Learning & Mạng Nơ-ron Thực chiến (PyTorch)",
      description:
            "Từ Perceptron cổ điển + bias → Tensor/CUDA, MLP + ReLU → Loss/Logits vs Softmax → Autograd/AdamW/clip_grad_norm_ → Scheduler/Init/Mixed Precision → 2D CNN/ResidualBlock/Transfer Learning/Embedding/LSTM → Dataset/collate_fn, checkpoint resume, Hooks, Suy luận & Error Analysis.",
      outcome: "Cài đặt, tối ưu và debug các kiến trúc Deep Learning thực chiến với PyTorch; kiểm chứng khả năng chuyển giao qua urbansound8k_cnn.",
      lessons: [
            {
                  groupCode: "8.1",
                  title: "Từ Perceptron đến Tensor, MLP, Loss, Autograd, Scheduler & AMP",
                  subtitle: "Perceptron + bias, Tensor/shape & CUDA/cuDNN, MLP + ReLU, Loss/Logits vs Softmax, 5 bước Autograd & AdamW/clip_grad_norm_, Scheduler/nn.init và AMP.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.2",
                  title: "Giải phẫu Kiến trúc Mạng (2D CNN, ResidualBlock, Transfer Learning, Embedding & LSTM)",
                  subtitle: "Conv2d/BatchNorm2d/ReLU/Sequential, MaxPool2d/Dropout2d/AdaptiveAvgPool2d/UrbanSoundCNN, ResidualBlock, Transfer Learning, Embedding/Conv1d & LSTMClassifier.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "8.3",
                  title: "Vòng lặp Dataset / DataLoader, Checkpoint Resume, Hooks, Suy luận & Đánh giá",
                  subtitle: "collate_fn, train() vs eval() + no_grad(), resume checkpoint đầy đủ, register_forward_hook, predict_audio_file, Early Stopping & Ablation.",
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
                  term: "Nơ-ron đơn tầng cổ điển (Perceptron: Trọng số, Bias, Ngưỡng & Cập nhật lỗi)",
                  signature:
                        "z = w · x + b | y_hat = 1 if z >= 0 else 0 | w += lr * e * x; b += lr * e",
                  meaning: "**Perceptron** là đơn vị tính toán cơ bản nhất của mạng nơ-ron, giải quyết bài toán phân loại nhị phân (`0` hoặc `1`). Nó nhận vector đầu vào `x` (các đặc trưng), nhân từng đặc trưng với **trọng số `w`** (độ quan trọng của đặc trưng đó) rồi cộng thêm **bias `b`** (độ lệch ngưỡng giúp dịch đường phân chia tự do): `z = sum(w_i * x_i) + b`. Sau đó, **hàm ngưỡng** quyết định đầu ra `y_hat = 1` nếu `z >= 0`, ngược lại `0`. Khi dự đoán sai (`e = y - y_hat != 0`), Perceptron tự học bằng cách điều chỉnh `w` và `b` theo **tốc độ học `lr`** (kích thước mỗi bước sửa lỗi): `w = w + lr * e * x` và `b = b + lr * e`.",
                  why: "Mọi mạng Deep Learning phức tạp đều ghép từ hàng nghìn khối nơ-ron tính `w · x + b` như vậy. Nếu thiếu **bias `b`**, đường phân chia `w · x = 0` luôn bị ép đi qua gốc tọa độ `(0, 0)` nên không tách được dữ liệu nằm lệch tâm.",
                  dataMechanism:
                        "Với `x = [2.0, 1.0]`, `w = [0.5, -0.5]`, `b = 0.2`: `z = 2.0*(0.5) + 1.0*(-0.5) + 0.2 = 0.7 >= 0` nên `y_hat = 1`. Nếu nhãn thật `y = 0`, sai số `e = 0 - 1 = -1` (dự đoán quá cao). Với `lr = 0.1`: `w` giảm theo hướng `x` thành `[0.5, -0.5] + 0.1*(-1)*[2.0, 1.0] = [0.3, -0.6]`, còn `b` giảm thành `0.2 + 0.1*(-1) = 0.1` để lần sau `z` nhỏ hơn.",
                  exampleFromNotebook:
                        "import numpy as np\nx = np.array([2.0, 1.0])\nw = np.array([0.5, -0.5])\nb = 0.2\nz = np.dot(w, x) + b\ny_hat = 1 if z >= 0 else 0\ne = 0 - y_hat\nw_new = w + 0.1 * e * x\nb_new = b + 0.1 * e\nprint(round(z, 2), y_hat, w_new, round(b_new, 2))",
                  exampleOutput: "0.7 1 [ 0.3 -0.6] 0.1",
                  beginnerGotcha:
                        "Một Perceptron đơn chỉ vẽ được **1 đường thẳng** phân chia nên hoàn toàn bất lực trước bài toán phi tuyến như **XOR** (cần ghép nhiều tầng ở bài sau). Ngoài ra, chọn `lr` quá lớn khiến trọng số nhảy vọt qua lại mãi không hội tụ.",
                  realWorldLink:
                        "Nền tảng trực giác cho lớp `nn.Linear` và cơ chế cập nhật trọng số của toàn bộ mạng PyTorch.",
            },
            {
                  id: "u-8-1-2",
                  unitCode: "8.1.2",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  term: "torch.Tensor, .size() vs NumPy .size, unsqueeze(0) & torch.flatten(x, 1)",
                  signature:
                        "t.size(0) | t.shape | t.unsqueeze(0) | torch.flatten(x, start_dim=1)",
                  meaning: "**`torch.Tensor`** là cấu trúc mảng đa chiều cốt lõi của PyTorch; tensor có thể nằm trên CPU hoặc GPU. Không phải tensor nào cũng tự theo dõi đạo hàm: PyTorch ghi lại phép tính khi gradient đang được bật và phép tính liên quan tới tensor có `requires_grad=True` (như tham số mô hình mặc định). Khác với NumPy nơi `.size` là thuộc tính trả về **tổng số phần tử**, trong PyTorch `t.size()` là **phương thức** (có dấu `()`) trả về kích thước từng chiều giống `.shape`, và `t.size(0)` lấy kích thước trục đầu tiên (thường là số mẫu trong batch). **`t.unsqueeze(0)`** chèn thêm một chiều kích thước `1` vào vị trí `0` (biến 1 ảnh/phổ 3D `(C, H, W)` thành batch 4D `(1, C, H, W)`). **`torch.flatten(x, 1)`** duỗi phẳng mọi chiều từ trục `1` trở đi thành 1 vector, giữ nguyên trục Batch `0`.",
                  why: "Các lớp mạng PyTorch (`Conv2d`, `Linear`) yêu cầu đúng số chiều và thứ tự trục (ví dụ ảnh 4D `(B, C, H, W)` hoặc bảng 2D `(B, F)`), nên bạn phải biết đọc `.size(0)`, thêm trục batch và duỗi tensor đúng cách.",
                  dataMechanism:
                        "Bắt đầu từ 1 phổ âm thanh 3D `t` shape `(1, 128, 173)`: `t.unsqueeze(0)` thêm trục Batch ở đầu thành `(1, 1, 128, 173)`. Sau đó `torch.flatten(b, 1)` giữ trục `0` (`1`) và nhân gộp `1 * 128 * 173 = 22144` thành shape `(1, 22144)`.",
                  exampleFromNotebook:
                        'import torch\nt = torch.zeros((1, 128, 173))\nb = t.unsqueeze(0)\nflat = torch.flatten(b, 1)\nprint("b.size():", b.size(), "| batch:", b.size(0), "| flat:", flat.shape)',
                  exampleOutput:
                        "b.size(): torch.Size([1, 1, 128, 173]) | batch: 1 | flat: torch.Size([1, 22144])",
                  beginnerGotcha:
                        "Viết `torch.flatten(x)` thiếu số `1` (`start_dim=0` mặc định) sẽ duỗi sạch cả chiều Batch thành vector 1D `(22144,)` làm mất ranh giới từng mẫu! Tương tự, gọi `t.size` không có `()` chỉ in ra `<built-in method size>` chứ không phải số.",
                  realWorldLink:
                        "Mở khóa thao tác shape trong `unsqueeze(0)` (`us` C9, C48), `torch.flatten(x, 1)` (`us` C22) và `specs.size(0)` (`us` C25).",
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
                  meaning: '**`torch.device`** chọn nơi lưu và tính toán tensor (`"cuda"` cho GPU hoặc `"cpu"`). Gọi **`.to(device)`** để đưa cả mô hình lẫn dữ liệu lên cùng một thiết bị; muốn chuyển tensor GPU về mảng NumPy bắt buộc gọi **`.cpu().numpy()`**. Để kết quả dễ tái lập hơn, có thể cố định bộ sinh số ngẫu nhiên của PyTorch bằng `torch.manual_seed(seed)` (và `torch.cuda.manual_seed_all(seed)` cho các GPU), đặt **`torch.backends.cudnn.deterministic = True`** để yêu cầu cuDNN chọn thuật toán tất định khi có lựa chọn phù hợp, đồng thời đặt **`torch.backends.cudnn.benchmark = False`** để tắt việc dò benchmark thuật toán. Các cài đặt này không bảo đảm kết quả giống hệt giữa mọi phiên bản, thiết bị và mọi phép toán; một số phép toán vẫn có thể không tất định. Có thể kiểm tra tên và VRAM GPU bằng `get_device_name(0)` và `get_device_properties(0).total_memory`.',
                  why: "Mạng sâu chạy trên CPU rất chậm, nhưng chạy trên GPU lại dễ lệch kết quả giữa các lần thử nếu không khóa seed và cờ `cuDNN`.",
                  dataMechanism:
                        "Nếu `torch.cuda.is_available()` là `True`, `dev` trỏ tới GPU; `t.to(dev)` tạo tensor trên GPU. `deterministic=True` cùng `benchmark=False` giúp cuDNN chọn thuật toán tích chập có tính tái lập khi có thể, nhưng không biến mọi phép tính GPU thành tất định trong mọi môi trường.",
                  exampleFromNotebook:
                        'import torch\ntorch.manual_seed(42)\nif torch.cuda.is_available():\n    torch.cuda.manual_seed_all(42)\n    print(torch.cuda.get_device_name(0), round(torch.cuda.get_device_properties(0).total_memory / 1e9, 2), "GB")\ntorch.backends.cudnn.deterministic = True\ntorch.backends.cudnn.benchmark = False\ndev = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nt = torch.ones(2, 3).to(dev)\nprint("device:", t.device.type, "| numpy:", t.cpu().numpy().shape)',
                  exampleOutput:
                        "device: cpu | numpy: (2, 3)  # Trên máy có GPU sẽ in thêm tên GPU + VRAM và device: cuda",
                  beginnerGotcha:
                        "Tensor và Model bắt buộc nằm **cùng thiết bị** (`RuntimeError: Expected all tensors to be on the same device` nếu quên `.to(dev)` ở 1 trong 2). Gọi `.numpy()` trực tiếp trên GPU Tensor cũng báo lỗi — phải `.cpu().numpy()` trước!",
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
                  meaning: "Để giải quyết bài toán phức tạp mà 1 Perceptron không vẽ nổi đường thẳng chia cắt, ta xếp nhiều tầng **`nn.Linear(in_features, out_features)`** (mỗi tầng là một tập hợp các nơ-ron tính `W·x + b`) nối tiếp nhau bằng **`nn.Sequential`** thành **MLP (Multi-Layer Perceptron)**. Giữa các tầng `Linear` bắt buộc chèn **hàm kích hoạt phi tuyến** như **`nn.ReLU(z) = max(0, z)`** (giữ nguyên số dương, cắt số âm về `0`) để mạng có khả năng uốn cong ranh giới phân loại.",
                  why: "Nếu xếp 5 tầng `nn.Linear` liên tiếp mà thiếu `ReLU`, tích của nhiều ma trận tuyến tính vẫn suy biến thành đúng **1 phép biến đổi tuyến tính duy nhất** (không mạnh hơn 1 tầng).",
                  dataMechanism:
                        "Batch 4 mẫu đầu vào `x` shape `(4, 256)` đi qua `Linear(256, 128)` thành `(4, 128)` → `ReLU` đặt các phần tử âm thành `0` (giữ nguyên shape `(4, 128)`) → `Linear(128, 10)` xuất ra `(4, 10)` ứng với 10 điểm số cho mỗi mẫu.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nmlp = nn.Sequential(\n    nn.Linear(256, 128),\n    nn.ReLU(inplace=True),\n    nn.Linear(128, 10),\n)\nx = torch.randn(4, 256)\nout = mlp(x)\nprint("Input:", x.shape, "-> Output:", out.shape)',
                  exampleOutput:
                        "Input: torch.Size([4, 256]) -> Output: torch.Size([4, 10])",
                  beginnerGotcha:
                        "Truyền `inplace=True` ở `ReLU` giúp ghi đè trực tiếp lên tensor cũ để tiết kiệm RAM, nhưng sẽ gây lỗi Autograd nếu tensor đầu vào đó còn được nhánh khác (như Skip Connection ở ResNet) dùng lại nguyên gốc.",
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
                  meaning: "Trong bài toán phân loại nhiều lớp (như 10 loại âm thanh), đầu ra thô của mạng là **logits** (các số thực bất kỳ từ $-\\infty$ đến $+\\infty$, số càng lớn nghĩa là mạng càng nghiêng về lớp đó). Hàm **`torch.softmax(logits, dim=1)`** chuyển các logits trên từng mẫu thành phân phối xác suất thuộc `[0, 1]` có tổng bằng `1`. Để đo mức độ sai lệch khi huấn luyện, ta dùng **`nn.CrossEntropyLoss()`**: nó phạt nặng khi xác suất dự đoán cho lớp đúng thấp.",
                  why: "`nn.CrossEntropyLoss()` gộp sẵn `LogSoftmax + NLLLoss` bên trong nên tính đạo hàm ổn định số học hơn nhiều so với việc bạn tự gọi `Softmax` rồi tính log.",
                  dataMechanism:
                        "`logits` shape `(2, 3)` (2 mẫu, 3 lớp) + `labels` kiểu `torch.long` (`int64`) shape `(2,)` chứa chỉ số lớp đúng (`[0, 1]`). `criterion(logits, labels)` trả về 1 số thực (`loss = 0.1755`). Khi suy luận để đọc phần trăm tự tin, mới gọi `torch.softmax(logits, dim=1)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nlogits = torch.tensor([[2.0, 0.5, -1.0], [0.1, 3.0, 0.2]])\nlabels = torch.tensor([0, 1], dtype=torch.long)\ncriterion = nn.CrossEntropyLoss()\nloss = criterion(logits, labels)\nprobs = torch.softmax(logits, dim=1)\nprint("loss:", round(loss.item(), 4))\nprint("probs:", probs.detach().numpy().round(2))',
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
                  meaning: "**Hàm Mất mát (Loss Function)** là thước đo khoảng cách giữa dự đoán của mô hình và đáp án thật; mục tiêu huấn luyện là kéo giá trị này nhỏ nhất có thể. Ngoài `CrossEntropyLoss` cho đa lớp, có 2 hàm Loss nền tảng khác: **`nn.MSELoss()`** (Mean Squared Error — trung bình bình phương hiệu `(y_hat - y)^2`) dùng cho bài toán **hồi quy** dự đoán số thực liên tục (như giá nhà, nhiệt độ); **`nn.BCEWithLogitsLoss()`** (Binary Cross-Entropy gộp sẵn Sigmoid) dùng cho bài toán **phân loại nhị phân** (Đúng/Sai, 1 logit đầu ra cho mỗi mẫu).",
                  why: "Dùng sai hàm Loss khiến mạng học sai mục tiêu (ví dụ dùng `MSELoss` cho phân loại khiến gradient rất yếu khi dự đoán sai hoàn toàn), còn dùng `BCEWithLogitsLoss` ổn định số học hơn `Sigmoid + BCELoss`.",
                  dataMechanism:
                        "`MSELoss` nhận `preds` và `targets` đều kiểu `float32` cùng shape (ví dụ `(2, 1)`). `BCEWithLogitsLoss` nhận `logits` thô `float32` (chưa qua Sigmoid) và nhãn `y` kiểu **`float32`** (`0.0` hoặc `1.0`) cùng shape.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nmse = nn.MSELoss()\nprint("MSE:", mse(torch.tensor([2.5, 4.0]), torch.tensor([2.0, 5.0])).item())\nbce = nn.BCEWithLogitsLoss()\nlogits = torch.tensor([2.0, -2.0])\ny_bin = torch.tensor([1.0, 0.0])\nprint("BCE:", round(bce(logits, y_bin).item(), 4))',
                  exampleOutput: "MSE: 0.625\nBCE: 0.1269",
                  beginnerGotcha:
                        "Khác với `CrossEntropyLoss` đòi nhãn `torch.long` (`int64`), **`BCEWithLogitsLoss` bắt buộc nhãn `y` phải là `float32`** (`0.0`, `1.0`) và cùng shape với `logits` — truyền `int64` sẽ báo `RuntimeError: result type Float can't be cast`.",
                  realWorldLink:
                        "Hoàn thiện bộ 3 hàm Loss cốt lõi cho mọi bài toán: Hồi quy (`MSELoss`), Nhị phân (`BCEWithLogitsLoss`) và Đa lớp (`CrossEntropyLoss`).",
            },
            {
                  id: "u-8-1-4",
                  unitCode: "8.1.4",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Autograd, Backpropagation & Vòng lặp Huấn luyện 5 bước (zero_grad, backward, step)",
                  signature:
                        "optimizer.zero_grad() → out = model(x) → loss = criterion(out, y) → loss.backward() → optimizer.step()",
                  meaning: "**Autograd** là bộ máy tính đạo hàm tự động của PyTorch. Khi chạy xuôi (`model(x)`), PyTorch ghi nhớ chuỗi phép toán thành một **đồ thị tính toán**. Khi gọi **`loss.backward()`**, cơ chế **Backpropagation** (lan truyền ngược theo Quy tắc Dây chuyền — Chain Rule) đi ngược đồ thị để tính độ dốc `∂Loss/∂w` và lưu vào thuộc tính **`p.grad`** của từng trọng số `p`. Trước mỗi lượt mới phải gọi **`optimizer.zero_grad()`** để xóa `p.grad` cũ về `0`, sau đó mới gọi **`optimizer.step()`** để cập nhật trọng số.",
                  why: "PyTorch chủ động cộng dồn gradient vào `p.grad` qua các lần `.backward()` (phục vụ kỹ thuật gom nhiều batch nhỏ). Nếu không tự xóa bằng `zero_grad()`, gradient của các batch trước sẽ chồng chất làm bước cập nhật bị sai lệch hoàn toàn.",
                  dataMechanism:
                        "Chu trình 5 bước trên 1 batch: (1) `optimizer.zero_grad()` xóa `p.grad` cũ → (2) `outputs = model(x)` chạy xuôi → (3) `loss = criterion(outputs, y)` đo sai số → (4) `loss.backward()` điền giá trị mới vào `p.grad` → (5) `optimizer.step()` trừ dần trọng số theo `p.grad`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlayer = nn.Linear(3, 1)\nopt = torch.optim.SGD(layer.parameters(), lr=0.1)\nopt.zero_grad()\nloss = (layer(torch.ones(2, 3)) - 1.0).pow(2).mean()\nloss.backward()\nprint("grad norm before step:", round(layer.weight.grad.norm().item(), 4))\nopt.step()',
                  exampleOutput: "grad norm before step: 1.0937",
                  beginnerGotcha:
                        "Quên `optimizer.zero_grad()` là lỗi phổ biến nhất khiến loss dao động bất thường. Ngược lại, gọi `loss.backward()` khi `loss` là tensor nhiều phần tử (chưa `.mean()` hoặc `.sum()`) sẽ báo `RuntimeError: grad can be implicitly created only for scalar outputs`.",
                  realWorldLink:
                        "Mở khóa vòng lặp huấn luyện 5 bước chuẩn mực trong `train_one_epoch` (`us` C25).",
            },
            {
                  id: "u-8-1-4b",
                  unitCode: "8.1.4b",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Bộ tối ưu (SGD vs AdamW), param_groups & Chống bùng nổ Gradient (clip_grad_norm_)",
                  signature:
                        "torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-4) | clip_grad_norm_(..., max_norm=1.0)",
                  meaning: '**Bộ tối ưu (Optimizer)** quyết định cách dùng `p.grad` để sửa trọng số: **`SGD`** đi từng bước đều theo tốc độ học `lr`, còn **`AdamW`** dùng các trung bình trượt của gradient để điều chỉnh bước cập nhật riêng cho từng trọng số; **`weight_decay`** làm co trọng số độc lập với phần cập nhật gradient và có thể giúp giảm overfitting. AdamW thường là lựa chọn tiện dụng, nhưng không bảo đảm nhanh hay chính xác hơn SGD trên mọi bài toán. Tốc độ học hiện tại được lưu trong `optimizer.param_groups[0]["lr"]`. **`torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm)`** kiểm tra tổng độ dài (norm) của mọi gradient; nếu vượt quá `max_norm`, nó thu nhỏ toàn bộ gradient theo tỷ lệ để chống bùng nổ thành `NaN`.',
                  why: "Mạng sâu hoặc dữ liệu nhiễu thỉnh thoảng tạo ra gradient cực lớn ở một batch bất thường; `clip_grad_norm_` giúp chặn đứng cú sốc đó trước khi trọng số bị hỏng.",
                  dataMechanism:
                        "Khi gọi `clip_grad_norm_(layer.parameters(), max_norm=1.0)` sau `loss.backward()`, PyTorch tính tổng norm của **cả `weight.grad` lẫn `bias.grad`**; nếu tổng norm là `5.0 > 1.0`, mọi `p.grad` được nhân với `1.0 / 5.0` để tổng norm chung còn đúng `1.0` (nên riêng `weight.grad.norm()` sẽ `<= 1.0`, ví dụ `0.8944`), rồi `optimizer.step()` mới dùng gradient an toàn đó cập nhật trọng số.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlayer = nn.Linear(4, 2)\nopt = torch.optim.AdamW(layer.parameters(), lr=1e-3, weight_decay=1e-4)\nopt.zero_grad()\nloss = (layer(torch.ones(2, 4)) * 100).sum()\nloss.backward()\norig_norm = torch.nn.utils.clip_grad_norm_(layer.parameters(), max_norm=1.0)\nclipped_norm = layer.weight.grad.norm().item()\nopt.step()\nprint("orig:", round(float(orig_norm), 1), "-> clipped <= 1.0:", round(clipped_norm, 4), "| lr:", opt.param_groups[0]["lr"])',
                  exampleOutput:
                        "orig: 632.5 -> clipped <= 1.0: 0.8944 | lr: 0.001",
                  beginnerGotcha:
                        "Đặt `clip_grad_norm_` **sau** `optimizer.step()` là hoàn toàn vô tác dụng vì trọng số đã bị cập nhật bởi gradient quá lớn mất rồi! Ngoài ra, nếu quên truyền `model.parameters()` khi tạo optimizer, PyTorch sẽ báo `ValueError: optimizer got an empty parameter list`.",
                  realWorldLink:
                        'Mở khóa `AdamW` & đọc `optimizer.param_groups[0]["lr"]` (`us` C26) và ổn định huấn luyện mạng sâu.',
            },
            {
                  id: "u-8-1-5",
                  unitCode: "8.1.5",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Learning Rate Scheduler (StepLR, CosineAnnealingLR, ReduceLROnPlateau & Warmup)",
                  signature:
                        'scheduler = lr_scheduler.ReduceLROnPlateau(opt, mode="min", factor=0.5, patience=3) | scheduler.step(val_loss)',
                  meaning: "**Learning Rate Scheduler** tự động thay đổi `lr` trong quá trình train: đầu buổi cần `lr` đủ lớn để học nhanh, cuối buổi cần `lr` nhỏ để hạ cánh êm xuống điểm tối ưu. 4 chiến lược phổ biến gồm: **`StepLR`** (cứ sau `step_size` epoch lại nhân `lr` với `gamma`), **`CosineAnnealingLR`** (giảm mượt theo hình sóng cos tới `eta_min`), **Warmup** (tăng dần `lr` từ rất nhỏ lên `lr` mục tiêu ở vài bước/epoch đầu để tránh sốc trọng số), và **`ReduceLROnPlateau`** (chỉ giảm `lr` khi chỉ số theo dõi như `val_loss` đi ngang không cải thiện qua `patience` epoch).",
                  why: "Một `lr` phù hợp giúp quá trình tối ưu ổn định hơn; lịch giảm `lr` có thể hữu ích khi cập nhật bắt đầu chững lại, nhưng mức cải thiện tùy dữ liệu, mô hình và cách train.",
                  dataMechanism:
                        "Trong vòng lặp huấn luyện thông thường, cập nhật trọng số bằng `optimizer.step()` trước, rồi gọi scheduler ở cuối epoch. `StepLR` và `CosineAnnealingLR` tự đếm bước nên gọi `scheduler.step()` **không đối số**; `ReduceLROnPlateau` cần chỉ số validation nên gọi `scheduler.step(val_loss)` sau khi đã tính `val_loss` của epoch đó.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nopt1 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nstep_sched = torch.optim.lr_scheduler.StepLR(opt1, step_size=2, gamma=0.5)\nfor _ in range(2):\n    opt1.step()  # Trong bài train thật, bước này cập nhật trọng số sau backward()\n    step_sched.step()\nopt2 = torch.optim.AdamW(nn.Linear(4, 2).parameters(), lr=1e-3)\nplat_sched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt2, mode="min", factor=0.5, patience=0)\nfor val_loss in [0.45, 0.45]:\n    opt2.step()  # Mô phỏng kết thúc mỗi epoch\n    plat_sched.step(val_loss)\nprint("StepLR:", opt1.param_groups[0]["lr"], "| Plateau:", opt2.param_groups[0]["lr"])',
                  exampleOutput: "StepLR: 0.0005 | Plateau: 0.0005",
                  beginnerGotcha:
                        "Gọi `scheduler.step()` của `StepLR`/`CosineAnnealingLR` **bên trong vòng lặp batch** thay vì cuối mỗi epoch làm `lr` tụt về `0` chỉ sau vài trăm batch! Gọi `ReduceLROnPlateau.step()` thiếu `val_loss` gây `TypeError`.",
                  realWorldLink:
                        "Mở khóa `optim.lr_scheduler.ReduceLROnPlateau` (`us` C26) và các lịch trình `lr` thực chiến.",
            },
            {
                  id: "u-8-1-5b",
                  unitCode: "8.1.5b",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "Khởi tạo Trọng số (torch.nn.init: xavier_uniform_ & kaiming_normal_)",
                  signature:
                        'nn.init.xavier_uniform_(m.weight) | nn.init.kaiming_normal_(m.weight, nonlinearity="relu")',
                  meaning: "Trước khi train, trọng số `W` phải được gán giá trị ngẫu nhiên hợp lý (nếu toàn bằng `0`, mọi nơ-ron giống hệt nhau và không học được; nếu quá lớn hoặc quá nhỏ, tín hiệu và gradient sẽ bùng nổ hoặc tắt lịm ngay từ epoch 1). Module **`torch.nn.init`** cung cấp các công thức khởi tạo chuẩn giữ ổn định phương sai qua nhiều tầng: **`xavier_uniform_`** (hay Glorot) cân bằng cho tầng tuyến tính hoặc hàm kích hoạt đối xứng như `Tanh`/`Sigmoid`, còn **`kaiming_normal_`** (hay He) bù lại việc `ReLU` cắt bỏ một nửa giá trị âm nên rất hợp cho `Conv2d`/`Linear` đi kèm `ReLU`.",
                  why: "Khởi tạo đúng giúp mạng sâu hàng chục tầng truyền tín hiệu ổn định ngay từ lượt chạy đầu tiên mà không bị `NaN` hay đứng yên.",
                  dataMechanism:
                        "Các hàm có dấu gạch dưới `_` cuối tên (in-place) sửa trực tiếp tensor `m.weight` theo phân phối chuẩn/đều có độ lệch chuẩn tỷ lệ nghịch với căn bậc hai số đầu vào `fan_in` (và `fan_out`).",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\ntorch.manual_seed(42)\nlin_tanh = nn.Linear(64, 64)\nnn.init.xavier_uniform_(lin_tanh.weight)\nconv_relu = nn.Conv2d(32, 64, kernel_size=3, padding=1)\nnn.init.kaiming_normal_(conv_relu.weight, nonlinearity="relu")\nprint("xavier std:", round(lin_tanh.weight.std().item(), 3), "| kaiming std:", round(conv_relu.weight.std().item(), 3))',
                  exampleOutput: "xavier std: 0.126 | kaiming std: 0.084",
                  beginnerGotcha:
                        "Khởi tạo mọi trọng số bằng hằng số `0` (`nn.init.zeros_(m.weight)`) gây **đối xứng hoàn toàn (symmetry breaking failure)**: mọi nơ-ron trong cùng tầng nhận gradient giống hệt nhau và mãi mãi học cùng một thứ.",
                  realWorldLink:
                        "Chuẩn bị nền tảng khởi tạo trọng số ổn định cho kiến trúc CNN và ResNet sâu.",
            },
            {
                  id: "u-8-1-6",
                  unitCode: "8.1.6",
                  stageOrder: 8,
                  lessonGroup: "8.1",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Mixed Precision Training (torch.amp.autocast & GradScaler)",
                  signature:
                        'with torch.amp.autocast("cuda"): ... | scaler.scale(loss).backward() → scaler.unscale_(opt) → scaler.step(opt) → scaler.update()',
                  meaning: 'Mặc định PyTorch dùng số thực 32-bit (`float32`), tốn nhiều VRAM. **Mixed Precision (AMP)** dùng **`torch.amp.autocast("cuda")`** để tự chọn độ chính xác thấp hơn cho những phép toán được hỗ trợ, còn phép toán khác có thể tiếp tục dùng `float32`; trọng số mô hình thường vẫn được lưu ở `float32`. Lợi ích về tốc độ và VRAM tùy GPU, kiểu dữ liệu và mô hình, không mặc định là gấp đôi. `float16` có thể làm tròn gradient rất nhỏ thành `0` (**underflow**), vì vậy **`GradScaler`** phóng đại loss trước `backward()` rồi hiệu chỉnh gradient trước khi optimizer cập nhật. Với `bfloat16`, thường không cần GradScaler vì dải giá trị biểu diễn rộng hơn `float16`.',
                  why: "Có thể giảm bộ nhớ cần thiết hoặc tăng tốc một số phép tính trên GPU tương thích, nhưng mức lợi ích phụ thuộc phần cứng, mô hình và thiết lập batch size.",
                  dataMechanism:
                        '`with torch.amp.autocast("cuda"):` tính `loss` ở nửa chính xác → `scaler.scale(loss).backward()` phóng đại gradient tránh về 0 → (nếu clip gradient thì gọi `scaler.unscale_(opt)` rồi mới clip) → `scaler.step(opt)` tự unscale (nếu chưa) và cập nhật → `scaler.update()` điều chỉnh hệ số phóng đại cho bước sau.',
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
                  term: "Conv2d (kernel_size, padding, bias=False), BatchNorm2d, ReLU & nn.Sequential",
                  signature:
                        "nn.Sequential(nn.Conv2d(in_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU(inplace=True))",
                  meaning: "**`nn.Conv2d(in_c, out_c, kernel_size=3, padding=1, bias=False)`** dùng `out_c` bộ lọc; mỗi bộ lọc có các trọng số học được và trượt trên những vùng `3×3` của ảnh/phổ. Ở mỗi vị trí, nó nhân từng giá trị trong vùng với trọng số tương ứng, cộng các tích lại để tạo một giá trị đầu ra. `padding=1` thêm viền số `0` dày 1 ô quanh rìa, giúp giữ nguyên chiều cao `H` và chiều rộng `W`. **`nn.BatchNorm2d(out_c)`** chuẩn hóa từng kênh bằng thống kê của batch khi train (và dùng thống kê tích lũy khi eval), sau đó có tham số học được để co giãn (`gamma`) và dịch (`beta`) kết quả; vì nó có phép dịch riêng, bias của Conv ngay trước thường không cần thiết. **`nn.ReLU(inplace=True)`** thay giá trị âm bằng `0`, còn **`nn.Sequential`** gọi lần lượt các lớp theo thứ tự đã liệt kê.",
                  why: "Bộ ba `Conv2d → BatchNorm2d → ReLU` là một khối thường gặp trong CNN: tích chập trích xuất đặc trưng cục bộ, BatchNorm giúp chuẩn hóa hoạt động của tầng, và ReLU thêm tính phi tuyến. Tổ hợp này thường hữu ích trong thực tế nhưng không bảo đảm luôn hội tụ nhanh hơn cho mọi mô hình.",
                  dataMechanism:
                        "Ví dụ tại một ô: nếu vùng ảnh `3×3` là `[[1,2,0],[0,1,3],[2,0,1]]` và bộ lọc có toàn trọng số `1` (không bias), giá trị đầu ra tại ô đó là tổng các tích `1+2+0+0+1+3+2+0+1 = 10`. Trong mạng thật, trọng số bộ lọc được học. Với batch `(2, 1, 128, 173)`, `Conv2d(1, 32, 3, padding=1)` áp dụng 32 bộ lọc và tạo `(2, 32, 128, 173)`; `BatchNorm2d(32)` và `ReLU` giữ nguyên shape.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nblock = nn.Sequential(\n    nn.Conv2d(1, 32, kernel_size=3, padding=1, bias=False),\n    nn.BatchNorm2d(32),\n    nn.ReLU(inplace=True),\n)\nx = torch.randn(2, 1, 128, 173)\nout = block(x)\nprint("out.shape:", out.shape, "| conv bias:", block[0].bias)',
                  exampleOutput:
                        "out.shape: torch.Size([2, 32, 128, 173]) | conv bias: None",
                  beginnerGotcha:
                        "Số kênh ra `out_c` của `Conv2d` (`32`) phải khớp tuyệt đối với `num_features` của `BatchNorm2d(32)`. Ảnh phổ Log-Mel chỉ có **1 kênh** (`in_channels=1`), không phải ảnh màu 3 kênh RGB (`in_channels=3`).",
                  realWorldLink:
                        "Mở khóa trọn vẹn `ConvBlock` trong `UrbanSoundCNN` (`us` C22).",
            },
            {
                  id: "u-8-2-2",
                  unitCode: "8.2.2",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  term: "MaxPool2d, AdaptiveAvgPool2d & Dropout vs Dropout2d",
                  signature:
                        "nn.MaxPool2d(2, 2) | nn.Dropout2d(0.2) | nn.AdaptiveAvgPool2d((1, 1))",
                  meaning: "**`nn.MaxPool2d(2, 2)`** chia bản đồ đặc trưng thành các ô `2×2` và chỉ giữ lại giá trị lớn nhất mỗi ô, giúp giảm một nửa `(H, W)` để nén thông tin và tăng vùng nhìn. **`nn.Dropout(p)`** tắt ngẫu nhiên từng phần tử rời rạc lúc train để chống học vẹt (hợp với tầng `Linear`), còn **`nn.Dropout2d(p)`** tắt ngẫu nhiên **nguyên cả 1 kênh bản đồ 2D** (hợp với đầu ra `Conv2d`). Cuối phần trích xuất đặc trưng, **`nn.AdaptiveAvgPool2d((1, 1))`** tự tính cửa sổ trung bình để ép mọi kích thước `(H, W)` bất kỳ về đúng `(1, 1)`.",
                  why: "Giảm số lượng tham số khổng lồ trước khi vào tầng `Linear`, chống overfitting và giúp mạng nhận được ảnh đầu vào có kích thước hơi khác nhau mà không lỗi shape.",
                  dataMechanism:
                        "Input `(2, 64, 16, 20)` → `MaxPool2d(2, 2)` giảm đôi `(H, W)` thành `(2, 64, 8, 10)` → `Dropout2d(0.2)` tắt ngẫu nhiên vài kênh 2D (giữ shape) → `AdaptiveAvgPool2d((1, 1))` lấy trung bình mỗi kênh `8×10` thành `(2, 64, 1, 1)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\npool_reg = nn.Sequential(\n    nn.MaxPool2d(2, 2),\n    nn.Dropout2d(0.2),\n    nn.AdaptiveAvgPool2d((1, 1)),\n)\nx = torch.randn(2, 64, 16, 20)\nprint("after maxpool:", pool_reg[0](x).shape, "-> after adaptive:", pool_reg(x).shape)',
                  exampleOutput:
                        "after maxpool: torch.Size([2, 64, 8, 10]) -> after adaptive: torch.Size([2, 64, 1, 1])",
                  beginnerGotcha:
                        "Dùng `Dropout` thường lên bản đồ 2D kém hiệu quả hơn `Dropout2d` vì các pixel cạnh nhau mang thông tin gần giống nhau nên mạng vẫn đoán lại được từ pixel lân cận.",
                  realWorldLink:
                        "Mở khóa `MaxPool2d`, `Dropout2d` và `global_pool` trong `UrbanSoundCNN` (`us` C22).",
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
                  meaning: "Sau `AdaptiveAvgPool2d((1, 1))`, tensor đặc trưng 4D có shape `(B, 256, 1, 1)`. Ta gọi `torch.flatten(x, 1)` để giữ trục Batch `B` và duỗi thành vector `(B, 256)`, rồi đưa qua khối phân loại `classifier` gồm `Linear(256, 128) → ReLU(inplace=True) → Dropout(0.3) → Linear(128, 10)` để ra `10` logits. Để kiểm tra độ nặng mô hình, duyệt `model.parameters()` (các tensor trọng số và bias) và gọi **`p.numel()`** (number of elements) để đếm tổng số tham số cần học.",
                  why: "Hiểu trọn vẹn cầu nối từ bản đồ đặc trưng 2D sang vector phân loại 10 lớp và biết ước lượng dung lượng mô hình trước khi train.",
                  dataMechanism:
                        "`(4, 256, 1, 1)` → `flatten(x, 1)` → `(4, 256)` → `Linear(256, 128)` (có `256*128 + 128 = 32896` tham số) → `ReLU` → `Dropout` → `Linear(128, 10)` (có `128*10 + 10 = 1290` tham số) → `(4, 10)`. Tổng = `32896 + 1290 = 34186`.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclf = nn.Sequential(nn.Linear(256, 128), nn.ReLU(inplace=True), nn.Dropout(0.3), nn.Linear(128, 10))\nfeat = torch.randn(4, 256, 1, 1)\nlogits = clf(torch.flatten(feat, 1))\ntotal = sum(p.numel() for p in clf.parameters() if p.requires_grad)\nprint(logits.shape, total)",
                  exampleOutput: "torch.Size([4, 10]) 34186",
                  beginnerGotcha:
                        "Sai khớp `in_features` ở `Linear(256, 128)` (ví dụ đổi số kênh khối CNN cuối mà quên sửa `256`) gây `RuntimeError: mat1 and mat2 shapes cannot be multiplied`.",
                  realWorldLink:
                        "Mở khóa `classifier` (`us` C22) và đếm `sum(p.numel() ...)` (`us` C23).",
            },
            {
                  id: "u-8-2-3",
                  unitCode: "8.2.3",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Mạng Dư (ResidualBlock & Skip Connection)",
                  signature:
                        "class ResidualBlock(nn.Module): return torch.relu(self.conv(x) + self.shortcut(x))",
                  meaning: "Mạng sâu có thể khó tối ưu hơn; trong một số mạng, gradient truyền về các tầng đầu bị nhỏ dần (**vanishing gradient**). **`ResidualBlock`** tạo một nhánh chính `F(x)` và một nhánh tắt mang thông tin đầu vào `x`, rồi cộng chúng (`F(x) + shortcut(x)`). Nhánh tắt tạo đường truyền trực tiếp cho tín hiệu và gradient, giúp việc huấn luyện mạng sâu dễ hơn trong nhiều trường hợp nhưng không loại bỏ mọi vấn đề gradient. Nếu `stride > 1` hoặc `in_c != out_c` khiến shape hai nhánh khác nhau, `shortcut` có thể dùng `Conv2d(in_c, out_c, 1, stride=stride, bias=False) + BatchNorm2d(out_c)` để đổi shape trước khi cộng.",
                  why: "Skip connection là ý tưởng nền tảng của ResNet và thường giúp tối ưu các mạng sâu hơn; độ chính xác cuối cùng vẫn phụ thuộc dữ liệu, kiến trúc và cách huấn luyện.",
                  dataMechanism:
                        "Nếu `stride == 1` và `in_c == out_c`: `shortcut(x)` trả nguyên `x`. Nếu `in_c=32, out_c=64, stride=2` với input `(2, 32, 32, 32)`: nhánh `self.conv` ra `(2, 64, 16, 16)` và nhánh `self.shortcut` (`1×1`, `stride=2`) cũng ra `(2, 64, 16, 16)` nên cộng được.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclass ResidualBlock(nn.Module):\n    def __init__(self, in_c, out_c, stride=1):\n        super().__init__()\n        self.conv = nn.Sequential(\n            nn.Conv2d(in_c, out_c, 3, stride=stride, padding=1, bias=False), nn.BatchNorm2d(out_c), nn.ReLU(inplace=True),\n            nn.Conv2d(out_c, out_c, 3, padding=1, bias=False), nn.BatchNorm2d(out_c),\n        )\n        self.shortcut = nn.Sequential() if (stride == 1 and in_c == out_c) else nn.Sequential(\n            nn.Conv2d(in_c, out_c, 1, stride=stride, bias=False), nn.BatchNorm2d(out_c)\n        )\n    def forward(self, x): return torch.relu(self.conv(x) + self.shortcut(x))\nprint(ResidualBlock(32, 64, stride=2)(torch.randn(2, 32, 32, 32)).shape)",
                  exampleOutput: "torch.Size([2, 64, 16, 16])",
                  beginnerGotcha:
                        "Cộng thẳng `self.conv(x) + x` khi `out_c != in_c` hoặc `stride=2` mà thiếu nhánh `Conv2d(1×1)` sẽ nổ `RuntimeError` lệch shape!",
                  realWorldLink:
                        "Nền tảng tự cài đặt kiến trúc `ResNet` cho ảnh và phổ âm thanh.",
            },
            {
                  id: "u-8-2-3b",
                  unitCode: "8.2.3b",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Transfer Learning (Đóng băng Backbone, requires_grad = False & Thay đầu phân loại)",
                  signature:
                        "for p in backbone.parameters(): p.requires_grad = False | AdamW(filter(lambda p: p.requires_grad, ...))",
                  meaning: "**Transfer Learning (Học chuyển giao)** tận dụng một mạng đã huấn luyện sẵn trên tập dữ liệu khổng lồ (pre-trained backbone, như ResNet trên ImageNet) để giải bài toán mới có ít dữ liệu hơn. Vì các tầng đầu đã biết nhận diện cạnh, hình khối tổng quát, ta **đóng băng** chúng bằng `p.requires_grad = False` (không tính gradient, không cập nhật trọng số), thay tầng `Linear` cuối cùng cho khớp số lớp mới, rồi chỉ đưa các tham số đang mở khóa (`p.requires_grad == True`) vào Optimizer.",
                  why: "Có thể tận dụng đặc trưng đã học và giảm số tham số cần cập nhật, nhưng hiệu quả phụ thuộc mức độ phù hợp giữa dữ liệu pre-trained và bài toán mới; đóng băng backbone không tự bảo đảm độ chính xác cao hay tránh overfitting.",
                  dataMechanism:
                        "`backbone` gồm `Linear(8, 16)` bị đặt `p.requires_grad = False` (0 tham số cần train), ghép với `head = Linear(16, 3)` (`16*3 + 3 = 51` tham số mở khóa). Bộ lọc `p.requires_grad` chỉ đếm và cập nhật đúng `51` tham số của `head`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nbackbone = nn.Sequential(nn.Linear(8, 16), nn.ReLU())\nfor p in backbone.parameters():\n    p.requires_grad = False\nmodel = nn.Sequential(backbone, nn.Linear(16, 3))\ntrainable = [p for p in model.parameters() if p.requires_grad]\nopt = torch.optim.AdamW(trainable, lr=1e-3)\nprint("Trainable params:", sum(p.numel() for p in trainable))',
                  exampleOutput: "Trainable params: 51",
                  beginnerGotcha:
                        "Khi đóng băng backbone chứa `BatchNorm`, nếu chỉ đặt `requires_grad = False` mà quên gọi `backbone.eval()`, các giá trị trung bình/phương sai chạy của `BatchNorm` vẫn bị ghi đè theo dữ liệu mới! Cũng đừng quên lọc `if p.requires_grad` khi truyền vào Optimizer.",
                  realWorldLink:
                        "Hiểu sâu cách lọc `p.requires_grad` (`us` C23) và ứng dụng mạng pre-trained thực chiến.",
            },
            {
                  id: "u-8-2-4",
                  unitCode: "8.2.4",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Dữ liệu Chuỗi: nn.Embedding & Tích chập 1D (nn.Conv1d)",
                  signature:
                        "nn.Embedding(vocab, emb_dim, padding_idx=0) | nn.Conv1d(in_C, out_C, kernel_size)",
                  meaning: "Với văn bản hoặc chuỗi mã rời rạc (ID từ, mã danh mục), mô hình không thể nhân trực tiếp số nguyên ID như `42` vì ID lớn hơn không có nghĩa mạnh hơn. **`nn.Embedding(vocab, emb_dim)`** là bảng tra cứu chuyển mỗi chỉ số nguyên thành một vector số thực `emb_dim` chiều học được (`padding_idx=0` giữ vector của token đệm luôn bằng `0`). Để dò cụm từ/mẫu ngắn trên chuỗi hoặc tín hiệu 1D, **`nn.Conv1d(in_C, out_C, k)`** trượt bộ lọc dọc theo trục thời gian `T` trên tensor **`(B, C, T)`**.",
                  why: "Là hai khối gạch cơ bản để đưa văn bản, chuỗi sự kiện hoặc sóng âm thanh 1D thô vào mạng Deep Learning.",
                  dataMechanism:
                        "`ids` shape `(2, 5)` (`torch.long`) đi qua `Embedding(50, 8)` thành `(2, 5, 8)` (`(B, T, C)`). Muốn đưa vào `Conv1d(8, 16, 3, padding=1)`, ta dùng `.transpose(1, 2)` đảo thành `(2, 8, 5)` (`(B, C, T)`) → `Conv1d` ra `(2, 16, 5)`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nemb = nn.Embedding(50, 8, padding_idx=0)\nconv1d = nn.Conv1d(8, 16, kernel_size=3, padding=1)\nids = torch.tensor([[1, 5, 9, 0, 0], [3, 7, 2, 4, 0]])\ne = emb(ids)\nc = conv1d(e.transpose(1, 2))\nprint("emb:", e.shape, "| conv1d:", c.shape)',
                  exampleOutput:
                        "emb: torch.Size([2, 5, 8]) | conv1d: torch.Size([2, 16, 5])",
                  beginnerGotcha:
                        "Đưa tensor `float` vào `nn.Embedding` sẽ báo lỗi (bắt buộc `torch.long` / `int64`). Ngoài ra, `Conv1d` nhận kênh `C` ở trục `1` (`(B, C, T)`), ngược chiều với `Embedding` trả `(B, T, C)` nên cần `.transpose(1, 2)` nếu nối hai lớp này.",
                  realWorldLink:
                        "Nền tảng xử lý văn bản (NLP) và tín hiệu chuỗi thời gian 1D trong PyTorch.",
            },
            {
                  id: "u-8-2-4b",
                  unitCode: "8.2.4b",
                  stageOrder: 8,
                  lessonGroup: "8.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "Mạng Hồi quy LSTM (batch_first=True, (h_n, c_n)) & code LSTMClassifier",
                  signature:
                        "nn.LSTM(emb_dim, hidden_dim, batch_first=True) | _, (h_n, c_n) = self.lstm(x) → self.fc(h_n[-1])",
                  meaning: "**`nn.LSTM`** (Long Short-Term Memory) đọc chuỗi lần lượt theo từng bước thời gian và dùng các cổng để điều tiết thông tin nào được giữ, cập nhật hoặc đưa ra. Nó mang theo trạng thái ẩn `h` và trạng thái ô `c`; gọi chúng là trí nhớ ngắn/dài hạn chỉ là trực giác đơn giản, không có nghĩa LSTM luôn nhớ được mọi thông tin xa. Với **`batch_first=True`**, đầu vào có shape `(B, T, D)` và kết quả gồm `(outputs, (h_n, c_n))`. `h_n[-1]` là trạng thái cuối của lớp LSTM cuối cho từng mẫu; ta có thể đưa nó vào `nn.Linear` để tạo điểm số lớp.",
                  why: "Khác với `Conv1d` chỉ nhìn cửa sổ cục bộ `k` bước, `LSTM` kết nối ngữ cảnh từ đầu đến cuối chuỗi theo thứ tự thời gian.",
                  dataMechanism:
                        "`ids` `(3, 10)` (`int64`) → `nn.Embedding(50, 16)` → `(3, 10, 16)` → `nn.LSTM(16, 32, batch_first=True)` trả `h_n` shape `(1, 3, 32)` → `h_n[-1]` lấy lớp cuối thành `(3, 32)` → `nn.Linear(32, 4)` xuất logits `(3, 4)`.",
                  exampleFromNotebook:
                        "import torch, torch.nn as nn\nclass LSTMClassifier(nn.Module):\n    def __init__(self, vocab, emb_d, hid_d, n_cls):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb_d, padding_idx=0)\n        self.lstm = nn.LSTM(emb_d, hid_d, batch_first=True)\n        self.fc = nn.Linear(hid_d, n_cls)\n    def forward(self, ids):\n        _, (h_n, _) = self.lstm(self.emb(ids))\n        return self.fc(h_n[-1])\nprint(LSTMClassifier(50, 16, 32, 4)(torch.randint(0, 50, (3, 10))).shape)",
                  exampleOutput: "torch.Size([3, 4])",
                  beginnerGotcha:
                        "Quên **`batch_first=True`** ở `nn.LSTM`/`nn.GRU` khiến PyTorch mặc định hiểu trục `0` là độ dài chuỗi `T` (`(T, B, D)`) gây sai lệch lặng lẽ không báo lỗi nếu `B` và `T` cùng hợp lệ! Luôn nhớ `Conv1d` dùng `(B, C, T)` còn `LSTM(batch_first=True)` dùng `(B, T, D)`.",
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
                  term: "Dataset & DataLoader (batch_size, shuffle, collate_fn)",
                  signature:
                        "DataLoader(ds, batch_size=32, shuffle=True/False, collate_fn=pad_collate)",
                  meaning: "**`Dataset`** là lớp chứa dữ liệu, bắt buộc cài 2 phương thức: `__len__()` (trả tổng số mẫu) và `__getitem__(idx)` (trả về 1 cặp `(x, y)`). **`DataLoader`** tự động gọi `__getitem__` để gom `batch_size` mẫu thành một batch (bật **`shuffle=True`** ở tập `train` để xáo trộn mỗi epoch, đặt **`shuffle=False`** ở `val`/`test`). Khi các mẫu có độ dài khác nhau (ví dụ câu văn hoặc đoạn âm thanh dài ngắn khác nhau), `DataLoader` mặc định sẽ lỗi vì không xếp chồng được; ta truyền hàm tùy biến **`collate_fn`** (kết hợp `pad_sequence`) để đệm số `0` cho bằng mẫu dài nhất trong batch.",
                  why: "Bật `shuffle=True` ở tập test làm lệch thứ tự dự đoán so với bảng tên tệp gốc; còn thiếu `collate_fn` khi độ dài không đều khiến `DataLoader` báo lỗi ngay batch đầu.",
                  dataMechanism:
                        "`fake_batch` gồm 2 mẫu dài `3` và `5`. Hàm `pad_collate` tách `xs, ys` bằng `zip(*batch)`, rồi `pad_sequence(xs, batch_first=True)` đệm `0` vào đuôi mẫu ngắn thành ma trận `(2, 5)` và gom nhãn thành tensor `(2,)`.",
                  exampleFromNotebook:
                        'import torch\nfrom torch.nn.utils.rnn import pad_sequence\ndef pad_collate(batch):\n    xs, ys = zip(*batch)\n    return pad_sequence(xs, batch_first=True), torch.tensor(ys)\nfake_batch = [(torch.ones(3), 0), (torch.ones(5), 1)]\npx, py = pad_collate(fake_batch)\nprint(px.shape, py.shape, "\\n", px)',
                  exampleOutput:
                        "torch.Size([2, 5]) torch.Size([2]) \n tensor([[1., 1., 1., 0., 0.],\n        [1., 1., 1., 1., 1.]])",
                  beginnerGotcha:
                        "`len(loader)` trả về **số lượng batch**, còn `len(loader.dataset)` mới là **tổng số mẫu** — chia `epoch_loss` nhầm cho `len(loader)` khi tính trung bình theo mẫu là lỗi rất hay gặp.",
                  realWorldLink:
                        "Mở khóa `CachedUrbanSoundDataset`, `create_train_loader`, `create_eval_loaders` (`us` C16, C17).",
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
                  meaning: "Một số lớp như `Dropout` và `BatchNorm` hoạt động khác nhau lúc học và lúc thi: **`model.train()`** bật chế độ học (`Dropout` tắt ngẫu nhiên phần tử; `BatchNorm` dùng trung bình/phương sai của chính batch hiện tại và cập nhật thống kê tích lũy). **`model.eval()`** chuyển sang chế độ đánh giá (`Dropout` tắt hoàn toàn; `BatchNorm` dùng thống kê tích lũy đã học). Riêng **`torch.no_grad()`** tắt việc xây dựng đồ thị đạo hàm Autograd để tiết kiệm VRAM và tăng tốc.",
                  why: "Quên `model.eval()` khiến kết quả đánh giá dao động ngẫu nhiên theo Dropout; quên `torch.no_grad()` làm tốn VRAM và chậm gấp nhiều lần dù không hề gọi `.backward()`.",
                  dataMechanism:
                        "Khi bọc trong `model.eval()` và `with torch.no_grad():`, `Dropout(0.5)` giữ nguyên toàn bộ tín hiệu (không tắt ngẫu nhiên) và tensor đầu ra `out` có `requires_grad = False` (không lưu đồ thị tính đạo hàm).",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nm = nn.Sequential(nn.Linear(4, 2), nn.Dropout(0.5))\nm.eval()\nwith torch.no_grad():\n    out1 = m(torch.ones(2, 4))\n    out2 = m(torch.ones(2, 4))\nprint("same output:", torch.allclose(out1, out2), "| requires_grad:", out1.requires_grad)',
                  exampleOutput: "same output: True | requires_grad: False",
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
                  meaning: "**`model.state_dict()`** là từ điển chứa các tensor trạng thái của từng tầng, thường gồm trọng số và bias. Nếu chỉ cần dùng mô hình để dự đoán, có thể chỉ lưu state dict của mô hình. Để **tiếp tục huấn luyện (resume)** gần đúng từ trạng thái trước khi dừng, thường lưu checkpoint gồm epoch đã hoàn tất, `model.state_dict()`, `optimizer.state_dict()` (các bộ đệm như moment của AdamW), `scheduler.state_dict()` (tiến độ điều chỉnh learning rate) và giá trị tốt nhất như `best_val_loss`. Khi nạp bằng `torch.load(path, map_location=DEVICE)`, `map_location` chỉ định nơi đặt tensor; sau đó phải gọi `load_state_dict` cho từng thành phần cần khôi phục. Muốn tiếp tục chính xác hơn nữa, cũng cần lưu trạng thái bộ sinh số ngẫu nhiên và trạng thái sampler/dataloader nếu chúng ảnh hưởng tới thứ tự dữ liệu.",
                  why: "Giúp khôi phục các trạng thái đã lưu sau khi phiên GPU (Colab/Kaggle) bị ngắt, thay vì phải bắt đầu huấn luyện lại từ đầu.",
                  dataMechanism:
                        'Lưu các state dict và metadata vào một checkpoint (`io.BytesIO` trong ví dụ), đọc lại với `map_location="cpu"`, rồi nạp model, optimizer và scheduler. Chỉ khôi phục những thành phần thực sự được lưu; nếu không lưu trạng thái bộ sinh số ngẫu nhiên hoặc sampler, việc tiếp tục không đảm bảo tái hiện chính xác từng batch như trước.',
                  exampleFromNotebook:
                        'import io, torch, torch.nn as nn\nm = nn.Linear(4, 2)\nopt = torch.optim.AdamW(m.parameters(), lr=1e-3)\nsched = torch.optim.lr_scheduler.ReduceLROnPlateau(opt, mode="min")\nbest_val_loss = 0.42\nbuf = io.BytesIO()\ntorch.save({"epoch": 5, "model": m.state_dict(), "opt": opt.state_dict(), "scheduler": sched.state_dict(), "best_val_loss": best_val_loss}, buf)\nbuf.seek(0)\nckpt = torch.load(buf, map_location="cpu")\nm.load_state_dict(ckpt["model"])\nopt.load_state_dict(ckpt["opt"])\nsched.load_state_dict(ckpt["scheduler"])\nstart_epoch = ckpt["epoch"] + 1\nbest_val_loss = ckpt["best_val_loss"]\nprint("resume from epoch:", start_epoch, "| best_val_loss:", best_val_loss, "| lr:", opt.param_groups[0]["lr"], "| model keys:", list(ckpt["model"].keys()))',
                  exampleOutput:
                        "resume from epoch: 6 | best_val_loss: 0.42 | lr: 0.001 | model keys: ['weight', 'bias']",
                  beginnerGotcha:
                        "Nạp file checkpoint lưu từ GPU sang máy chỉ có CPU mà quên `map_location=DEVICE` sẽ nổ `RuntimeError: Attempting to deserialize object on a CUDA device`. Từ PyTorch 2.6+, `torch.load` mặc định `weights_only=True` (an toàn cho `state_dict` và dict chứa số cơ bản; nếu checkpoint chứa object tùy chỉnh có thể cần xử lý phù hợp).",
                  realWorldLink:
                        "Mở khóa `torch.save` & `load_state_dict(..., map_location=DEVICE)` (`us` C26).",
            },
            {
                  id: "u-8-3-2b",
                  unitCode: "8.3.2b",
                  stageOrder: 8,
                  lessonGroup: "8.3",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  term: "PyTorch Hooks (register_forward_hook & handle.remove())",
                  signature:
                        "handle = layer.register_forward_hook(fn) → handle.remove()",
                  meaning: "**Hook** là một hàm callback gắn vào một tầng cụ thể của mạng, giúp PyTorch tự động gọi hàm đó mỗi khi dữ liệu đi qua tầng ấy. **`layer.register_forward_hook(fn)`** đăng ký hàm `fn(module, input, output)` để đọc hoặc ghi lại tensor trung gian ngay trong lúc chạy xuôi (`forward`) mà không cần sửa mã nguồn lớp `nn.Module`. Nó trả về một đối tượng `handle` dùng để tháo hook bằng **`handle.remove()`** khi dùng xong.",
                  why: "Cho phép trích xuất feature map trung gian từ mô hình có sẵn (như ResNet) hoặc debug giá trị kích hoạt nội bộ mà không phá cấu trúc mạng.",
                  dataMechanism:
                        "Gắn hook lên tầng `m[0]` (`Linear(4, 3)`). Khi gọi `m(x)`, ngay sau khi `m[0]` tính xong, hook tự động chạy và lưu `out.detach().shape` vào `captured`. Sau đó `handle.remove()` gỡ bỏ hook khỏi `m[0]`.",
                  exampleFromNotebook:
                        'import torch, torch.nn as nn\nm = nn.Sequential(nn.Linear(4, 3), nn.ReLU())\ncaptured = []\nhandle = m[0].register_forward_hook(lambda mod, inp, out: captured.append(out.detach().shape))\n_ = m(torch.randn(2, 4))\nhandle.remove()\n_ = m(torch.randn(2, 4))\nprint("Captured count:", len(captured), "| shape:", captured)',
                  exampleOutput:
                        "Captured count: 1 | shape: [torch.Size([2, 3])]",
                  beginnerGotcha:
                        "Gắn hook xong quên gọi **`handle.remove()`** làm hàm nghe lén chạy ngầm ở mọi lượt forward sau và tích lũy tensor gây rò rỉ VRAM (memory leak)!",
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
                  meaning: "Khi đưa mô hình ra thực tế để dự đoán **1 tệp âm thanh hoặc 1 ảnh đơn lẻ**, ta không có `DataLoader` tự gom batch. Quy trình chuẩn gồm 4 bước: (1) bật `model.eval()`; (2) biến đổi mẫu thành tensor 3D `(1, 128, 173)` rồi gọi **`.unsqueeze(0)`** thêm chiều `Batch = 1` thành 4D `(1, 1, 128, 173)` và chuyển `.to(DEVICE)`; (3) bọc trong `with torch.no_grad():` cho qua `model(...)`; (4) dùng **`torch.softmax(logits, dim=1)[0].cpu().numpy()`** để lấy mảng xác suất 1D rồi sắp xếp giảm dần lấy **Top-K** nhãn tự tin nhất.",
                  why: "Đảm bảo đầu vào đơn lẻ khớp đúng số chiều 4D mà `Conv2d` yêu cầu và chuyển xác suất về CPU/NumPy để hiển thị cho người dùng.",
                  dataMechanism:
                        "1 phổ 3D `(1, 128, 173)` → `.unsqueeze(0)` → `(1, 1, 128, 173)` → `model(...)` ra logits `(1, 4)` → `softmax(..., dim=1)[0]` thành vector xác suất `(4,)` tổng bằng `1.0` → `np.argsort(probs)[::-1][:3]` lấy Top-3 chỉ số có xác suất cao nhất.",
                  exampleFromNotebook:
                        'import torch, numpy as np\nlogits = torch.tensor([[1.2, 3.5, 0.4, 2.1]])\nprobs = torch.softmax(logits, dim=1)[0].cpu().numpy()\ntop3 = np.argsort(probs)[::-1][:3]\nprint("Top-3 indices:", top3, "Top-1 prob:", round(float(probs[top3[0]]), 3))',
                  exampleOutput: "Top-3 indices: [1 3 0] Top-1 prob: 0.718",
                  beginnerGotcha:
                        "Quên `.unsqueeze(0)` (thiếu chiều Batch = `1`) khi dự đoán 1 mẫu làm `Conv2d` báo lỗi 3D thay vì 4D! Quên chuyển `.to(DEVICE)` cho `spec_input` cũng gây lỗi lệch thiết bị với `model`.",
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
                  term: "Early Stopping, Ablation Study & Phân tích lỗi (Error Analysis)",
                  signature:
                        "if val_loss < best_loss: save(best_ckpt); patience_cnt = 0 else: patience_cnt += 1",
                  meaning: "**Early Stopping** theo dõi `val_loss` sau mỗi epoch: nếu `val_loss` không cải thiện qua `patience` epoch liên tiếp thì dừng sớm để tránh overfitting, và **nạp lại checkpoint tốt nhất** (không dùng trọng số ở epoch cuối cùng!). **Ablation Study** là thực nghiệm bật/tắt từng kỹ thuật một (ví dụ 5 cấu hình Augmentation) để đo đóng góp thực sự của từng thành phần. **Error Analysis** đọc Ma trận nhầm lẫn chuẩn hóa (Confusion Matrix) để tìm các cặp lớp hay nhầm lẫn nhất và tìm hướng cải thiện dữ liệu.",
                  why: "Giúp giữ lại phiên bản mô hình tổng quát tốt nhất, biết kỹ thuật nào thực sự có ích (thay vì đoán mò) và hiểu rõ điểm yếu của mô hình.",
                  dataMechanism:
                        "Với `patience = 2`, chuỗi `val_loss = [0.60, 0.50, 0.52, 0.53]`: tại `0.50` cập nhật `best = 0.50` (`wait = 0`); hai lần sau không giảm (`wait = 1` rồi `wait = 2 >= patience`) nên kích hoạt dừng sớm và dùng lại trọng số lúc `0.50`.",
                  exampleFromNotebook:
                        'import copy, torch, torch.nn as nn\nmodel = nn.Linear(1, 1, bias=False)\nval_losses = [0.60, 0.50, 0.52, 0.53]\nbest, best_epoch, best_weights, wait, patience = float("inf"), None, None, 0, 2\nfor ep, vl in enumerate(val_losses, 1):\n    with torch.no_grad():\n        model.weight.fill_(float(ep))  # Tượng trưng cho trọng số sau epoch này\n    if vl < best:\n        best, best_epoch, wait = vl, ep, 0\n        best_weights = copy.deepcopy(model.state_dict())\n    else:\n        wait += 1\n    if wait >= patience:\n        print(f"Early stop at epoch {ep}")\n        break\nmodel.load_state_dict(best_weights)\nprint("best epoch:", best_epoch, "| best val_loss:", best, "| restored weight:", model.weight.item())',
                  exampleOutput:
                        "Early stop at epoch 4\nbest epoch: 2 | best val_loss: 0.5 | restored weight: 2.0",
                  beginnerGotcha:
                        "Dừng sớm xong nhưng quên `load_state_dict` lại file `best` mà lấy luôn trọng số ở epoch cuối (lúc `val_loss` đã bắt đầu tăng và overfit) sẽ làm giảm chất lượng khi test.",
                  realWorldLink:
                        "Mở khóa `cnn_main_best.pt` (`us` C30, C31), Ablation study (`us` C33–C36) và Top-5 cặp nhầm (`us` C41, C45, C46).",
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
                  prompt: "Vai trò của tham số **bias (`b`)** trong một nơ-ron `z = sum(w_i * x_i) + b` là gì?",
                  options: [
                        "Dịch chuyển đường phân chia tự do mà không bị ép qua gốc `(0, 0)`",
                        "Giúp nơ-ron đơn tầng giải quyết được bài toán phi tuyến XOR 1 lớp",
                        "Tự động chuẩn hóa mọi đầu vào $x_i$ về đoạn `[0, 1]` trước khi nhân",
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
                  prerequisites: ["u-8-1-2"],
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
                  prompt: "Khi `t` là một PyTorch Tensor đang nằm trên GPU (`cuda`), gọi trực tiếp `t.numpy()` gây lỗi gì và cách sửa đúng là gì?",
                  options: [
                        "Báo lỗi vì không thể chuyển Tensor GPU sang NumPy trực tiếp; phải gọi `t.cpu().numpy()`",
                        "Tự động sao chép dữ liệu về RAM nhưng đảo ngược thứ tự các chiều của mảng",
                        "Không báo lỗi nếu trước đó đã đặt `torch.backends.cudnn.deterministic = True`",
                        "Chỉ cần gọi `t.size().numpy()` để lấy mảng NumPy trực tiếp trên VRAM GPU",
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
                  prompt: "Chọn cặp ghép đúng giữa bài toán và hàm Loss + kiểu nhãn `y` trong PyTorch:",
                  options: [
                        "Hồi quy số thực → `nn.MSELoss()`, nhãn `float32` | Nhị phân 1 logit → `nn.BCEWithLogitsLoss()`, nhãn `float32`",
                        "Hồi quy số thực → `nn.CrossEntropyLoss()`, nhãn `int64` | Nhị phân 1 logit → `nn.MSELoss()`, nhãn `int64`",
                        "Nhị phân 1 logit → `nn.BCEWithLogitsLoss()`, nhãn bắt buộc kiểu `torch.long` (`int64`)",
                        "Hồi quy số thực → `nn.BCEWithLogitsLoss()`, nhãn `float32`",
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
                  prerequisites: ["u-8-1-4"],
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
                  prerequisites: ["u-8-1-4b"],
                  prompt: "Để cắt ngưỡng chống bùng nổ gradient bằng `clip_grad_norm_(model.parameters(), 1.0)`, lệnh này phải đặt ở đâu trong 1 bước huấn luyện?",
                  options: [
                        "Ngay trước `optimizer.zero_grad()` ở đầu batch",
                        "Sau `loss.backward()` và **trước** `optimizer.step()`",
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
                  prompt: 'Vì sao tầng `Conv2d`/`Linear` đi trước hàm kích hoạt `ReLU` thường được khởi tạo bằng `nn.init.kaiming_normal_(..., nonlinearity="relu")` thay vì gán toàn bộ trọng số bằng `0`?',
                  options: [
                        "Vì gán bằng `0` gây đối xứng hoàn toàn khiến mọi nơ-ron học giống hệt nhau, còn Kaiming giữ ổn định phương sai qua nhiều tầng ReLU",
                        "Vì PyTorch cấm tạo trọng số có giá trị `0.0` trong `nn.Conv2d`",
                        "Vì `kaiming_normal_` tự động chuyển mô hình từ CPU lên GPU CUDA",
                        "Vì `kaiming_normal_` thay thế luôn vai trò của `optimizer.step()`",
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
                  prompt: "Để có thể dừng và **resume** huấn luyện đúng trạng thái tốc độ học và bước tối ưu sau khi mất điện, file checkpoint nên lưu thêm gì ngoài `model.state_dict()`?",
                  options: [
                        "Chỉ cần lưu tên hàm kích hoạt `ReLU` là đủ",
                        "`optimizer.state_dict()`, `scheduler.state_dict()` và `epoch`",
                        "Chỉ cần lưu giá trị `batch_size` dưới dạng chuỗi",
                        "Không cần lưu gì thêm vì `AdamW` tự động nhớ trạng thái qua từng lần chạy mới",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`AdamW` giữ động lượng (moment) và `scheduler` giữ tiến độ `lr` theo epoch; lưu đủ cả `optimizer`, `scheduler` và `epoch` mới tiếp tục train chính xác được.",
            },
            {
                  id: "q-8-2-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 22,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-2-1"],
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
                  prerequisites: ["u-8-2-2"],
                  prompt: "Vì sao với bản đồ đặc trưng 2D từ `Conv2d` người ta ưu tiên `Dropout2d` thay vì `Dropout` thường?",
                  options: [
                        "`Dropout` thường luôn đặt mọi giá trị của batch về `0` khi chạy đánh giá",
                        "`Dropout2d` tắt nguyên cả kênh 2D để tránh các pixel cạnh nhau bù thông tin cho nhau",
                        "`Dropout` thường không hoạt động trên tensor 4D khi bật GPU CUDA",
                        "`Dropout2d` tự động tính thêm lớp `MaxPool2d(2, 2)` ở phía sau",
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
                  prerequisites: ["u-8-2-3"],
                  prompt: "Khi cài `ResidualBlock(in_c=32, out_c=64, stride=2)`, vì sao dòng `return torch.relu(self.conv(x) + x)` sẽ báo lỗi `RuntimeError`?",
                  options: [
                        "`self.conv(x)` ra `(B, 64, H/2, W/2)` khác shape `x` nên cần `shortcut` `1×1`",
                        "Hàm `torch.relu` báo lỗi nếu nhận đầu vào là phép cộng của hai tensor bất kỳ",
                        "PyTorch cấm cộng trực tiếp hai tensor đang có cùng kích thước batch `B` với nhau",
                        "Tham số `stride=2` tự động biến tầng tích chập 2D thành phép tích chập 1D",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Muốn cộng tắt `F(x) + shortcut(x)`, hai nhánh bắt buộc khớp tuyệt đối cả `(B, C, H, W)`, nên khi đổi `out_c` hay `stride` phải chiếu `x` qua `Conv2d(in_c, out_c, 1, stride=stride)`.",
            },
            {
                  id: "q-8-2-3b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-2-3b"],
                  prompt: "Khi đóng băng `backbone` trong Transfer Learning bằng `p.requires_grad = False`, hai bước bổ sung nào cần làm để tránh lỗi hoặc sai số?",
                  options: [
                        "Lọc `if p.requires_grad` khi đưa vào Optimizer và gọi `backbone.eval()` để khóa thống kê `BatchNorm`",
                        "Gọi `backbone.train()` ở mọi epoch và đặt `lr = 10.0` cho toàn bộ backbone",
                        "Gọi `optimizer.zero_grad()` hai lần và thay `ReLU` bằng `Sigmoid`",
                        "Xóa toàn bộ lớp `Linear` của đầu phân loại mới và không gọi `loss.backward()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lọc `if p.requires_grad` giúp Optimizer không cập nhật tham số đóng băng, còn `backbone.eval()` giữ nguyên running mean/var của `BatchNorm` đã pre-train.",
            },
            {
                  id: "q-8-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "trace",
                  prerequisites: ["u-8-2-4"],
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
                  prerequisites: ["u-8-2-4", "u-8-2-4b"],
                  prompt: "Chọn tất cả phát biểu đúng về `nn.Embedding`, `nn.Conv1d` và `nn.LSTM`:",
                  options: [
                        "`nn.Embedding` nhận tensor chỉ số nguyên `torch.long` và trả về vector dày ở chiều cuối",
                        "`nn.Conv1d` mặc định nhận tensor shape `(B, C, T)` (kênh trước, bước thời gian sau)",
                        "`nn.LSTM(emb, hid, batch_first=True)` nhận shape `(B, T, D)` (bước thời gian đứng trước chiều đặc trưng)",
                        "`nn.LSTM` mặc định đặt `batch_first=True` giống như `nn.Conv2d`",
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
                  prompt: "Đặt `shuffle=True` trên `DataLoader` của tập `test` gây hậu quả gì khi đối chiếu dự đoán?",
                  options: [
                        "Mọi trọng số trong mô hình tự động bị đặt lại về ngẫu nhiên",
                        "Số batch mỗi epoch bị giảm đi một nửa so với `shuffle=False`",
                        "Thứ tự mẫu bị xáo trộn lệch khỏi danh sách tệp gốc khi kiểm tra lỗi",
                        "`DataLoader` báo `ValueError` vì `shuffle` chỉ nhận ở tập `train`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Tập `val` và `test` bắt buộc giữ `shuffle=False` để giữ nguyên thứ tự đối chiếu từng mẫu với metadata.",
            },
            {
                  id: "q-8-3-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "spot_bug",
                  prerequisites: ["u-8-3-1b"],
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
                  prompt: 'Nạp file checkpoint lưu trên GPU sang máy chỉ có CPU mà quên `map_location=torch.device("cpu")` sẽ gặp lỗi gì?',
                  options: [
                        "Mô hình chạy bình thường nhưng toàn bộ trọng số chuyển về `0.0`",
                        "PyTorch tự động chuyển sang chạy bằng bộ nhớ đĩa cứng",
                        "Hàm `torch.load` trả về `None` thay vì từ điển trọng số",
                        "Báo `RuntimeError` do cố phục hồi tensor lên thiết bị CUDA không tồn tại",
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
                  prompt: "Trong hàm `predict_audio_file`, `compute_log_mel_spectrogram` trả về tensor 3D shape `(1, 128, 173)`. Vì sao phải gọi thêm `.unsqueeze(0)` trước khi đưa vào `UrbanSoundCNN`?",
                  options: [
                        "Vì `.unsqueeze(0)` chuyển kiểu dữ liệu tensor từ `float16` sang `float32`",
                        "Vì `.unsqueeze(0)` tự động chuyển tensor âm thanh từ CPU lên GPU CUDA",
                        "Vì hàm `torch.softmax` chỉ xử lý được tensor có đúng 4 chiều đầu vào",
                        "Vì `Conv2d` đòi tensor 4D `(B, C, H, W)` nên cần thêm chiều Batch ở đầu",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Dù dự đoán chỉ 1 tệp âm thanh đơn lẻ, tầng `Conv2d` vẫn bắt buộc có trục `Batch = 1` ở chiều đầu tiên.",
            },
            {
                  id: "q-8-3-3b-a",
                  notebookId: "urbansound8k",
                  cellIndex: 30,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3b"],
                  prompt: "Sau khi kích hoạt **Early Stopping** vì `val_loss` tăng liên tiếp `patience` epoch, bước bắt buộc tiếp theo trước khi đánh giá trên tập `test` là gì?",
                  options: [
                        "Nạp lại trọng số từ file checkpoint tốt nhất (`best_val_loss`) thay vì giữ trọng số epoch cuối",
                        "Xóa bỏ toàn bộ `DataLoader` và chỉ chạy dự đoán trên tập `train`",
                        "Tăng `learning_rate` lên gấp 10 lần và chạy thêm 1 epoch cuối",
                        "Chuyển `shuffle=True` cho tập `test` để tăng độ ngẫu nhiên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi Early Stopping dừng, mô hình đang mang trọng số của epoch cuối (đã bắt đầu overfit); phải nạp lại checkpoint tại epoch có `val_loss` thấp nhất.",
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
                        "Bật `deterministic = True` và tắt `benchmark = False` giữ kết quả giống nhau qua mọi lần chạy GPU.",
            },
            {
                  id: "fb-8-1-2b",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-2b"],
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
                  prompt: "Chuyển logits đầu ra shape `(1, 10)` thành xác suất tổng bằng `1` trên trục lớp (`dim=1`) rồi chuyển về mảng NumPy CPU:",
                  codeTemplate:
                        "probs = torch.___BLANK___(model(spec_input), dim=1)[0].___BLANK___().numpy()",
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
                  prerequisites: ["u-8-1-4"],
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
                  prompt: "Tạo scheduler tự động giảm một nửa `lr` khi `val_loss` không giảm sau `3` epoch:",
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
                        '`ReduceLROnPlateau(mode="min", factor=0.5, patience=3)` chờ 3 epoch `val_loss` không giảm rồi nhân `lr * 0.5`.',
            },
            {
                  id: "fb-8-1-6",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-6"],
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
                  prerequisites: ["u-8-2-1"],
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
                  prerequisites: ["u-8-2-2"],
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
                  prerequisites: ["u-8-3-1"],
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
                  prompt: "Nạp trọng số checkpoint lưu từ GPU an toàn lên `DEVICE` (kể cả máy CPU):",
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
      ],
      reorders: [
            {
                  id: "ro-8-1-4",
                  notebookId: "urbansound8k",
                  cellIndex: 25,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-1-4"],
                  prompt: "Sắp xếp 5 dòng sau theo đúng thứ tự chuẩn của 1 bước huấn luyện trong PyTorch:",
                  correctLines: [
                        "optimizer.zero_grad()",
                        "outputs = model(specs)",
                        "loss = criterion(outputs, labels)",
                        "loss.backward()",
                        "optimizer.step()",
                  ],
                  hint: "Xóa gradient cũ trước → chạy xuôi → tính loss → lan truyền ngược → cập nhật trọng số.",
                  explanation:
                        "Chu trình 5 bước kinh điển: `zero_grad()` → `model(x)` → `criterion(...)` → `backward()` → `step()`.",
            },
            {
                  id: "ro-8-3-3",
                  notebookId: "urbansound8k",
                  cellIndex: 48,
                  difficulty: "intermediate",
                  topic: "pytorch_cnn",
                  questionType: "concept",
                  prerequisites: ["u-8-3-3"],
                  prompt: "Sắp xếp 4 bước sau theo đúng trình tự suy luận cho 1 tệp âm thanh đơn lẻ:",
                  correctLines: [
                        "model.eval()",
                        "spec_input = compute_log_mel_spectrogram(wav).unsqueeze(0).to(DEVICE)",
                        "with torch.no_grad():",
                        "    probs = torch.softmax(model(spec_input), dim=1)[0].cpu().numpy()",
                  ],
                  hint: "Bật chế độ eval trước, chuẩn bị tensor 4D trên DEVICE, mở khối tắt grad rồi mới chạy softmax suy luận.",
                  explanation:
                        "Đặt `model.eval()`, thêm chiều batch bằng `.unsqueeze(0).to(DEVICE)` và bọc `with torch.no_grad():` trước khi gọi `model(spec_input)`.",
            },
      ],
};
