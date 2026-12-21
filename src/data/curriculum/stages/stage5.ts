import type { StageDataBundle } from "./types";

export const STAGE_5_BUNDLE: StageDataBundle = {
      stageOrder: 5,
      id: "stage_5_seaborn_viz",
      topic: "seaborn_viz",
      title: "Giai đoạn 5: Seaborn & Trực quan hóa Dữ liệu Bảng",
      description:
            "Tư duy DataFrame long-form (data=df, x, y, hue, ax), đếm & phân bố (countplot, histplot, kdeplot), so sánh nhóm (barplot, boxplot), quan hệ (scatterplot, lineplot) và ma trận sns.heatmap.",
      outcome: "Tự chọn và đọc hiểu biểu đồ EDA phân bố, so sánh nhóm, quan hệ 2 biến và ma trận nhiệt trên dữ liệu bảng; kiểm chứng chuyển giao qua cả 2 notebook.",
      lessons: [
            {
                  groupCode: "5.1",
                  title: "Tư duy Long-Form DataFrame, Bộ biểu đồ EDA & Heatmap",
                  subtitle: "data=df/x/y/hue/ax, countplot vs histplot/kdeplot, barplot vs boxplot, scatterplot/lineplot và sns.heatmap.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-5-1-1",
                  unitCode: "5.1.1",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Tư duy Long-Form DataFrame (data=df, x, hue, ax) & sns.countplot",
                  signature:
                        'sns.countplot(data=df, x="class", hue="split", ax=axes[0])',
                  meaning:
                        '**Long-form DataFrame** (bảng dữ liệu dạng dài) là cách tổ chức mà **mỗi hàng là một quan sát riêng lẻ** (ví dụ: một file âm thanh) và **mỗi cột là một thuộc tính** (ví dụ: `"class"`, `"split"`). Thay vì bạn phải tự gom nhóm và đếm trước rồi mới vẽ, Seaborn nhận nguyên bảng qua `data=df` và đọc tên cột từ `x=`, `hue=` để tự xử lý:\n' +
                        "• `data=df`: truyền toàn bộ `DataFrame` gốc vào hàm vẽ.\n" +
                        '• `x="col"` (hoặc `y="col"`): chọn cột dùng làm trục danh mục.\n' +
                        '• `hue="col2"`: chia nhỏ từng nhóm trên trục `x` theo giá trị của cột thứ hai và tự động tô màu riêng kèm bảng chú thích (legend).\n' +
                        "• `ax=axes[i]`: cắm biểu đồ vào đúng ô `Axes` của Matplotlib khi bạn dùng `plt.subplots(...)` để xếp nhiều hình cạnh nhau.\n" +
                        "• `sns.countplot(...)`: tự động gom các hàng có cùng nhãn ở `x` (hoặc `y`), đếm số lượng hàng xuất hiện của mỗi nhãn (hoặc mỗi cặp `(x, hue)`) và vẽ cột cao tương ứng với số đếm đó.",
                  why: "Nếu dùng Matplotlib thuần (`plt.bar`) để vẽ số lượng từng lớp tách theo tập `train`/`val`, bạn phải tự viết `groupby()`, đếm số dòng, tính tọa độ dịch trái/phải cho từng thanh rồi lặp qua từng nhóm. Seaborn gom toàn bộ bước đó vào một lệnh duy nhất.",
                  dataMechanism:
                        'Đầu vào: `DataFrame` `df` có 4 hàng (`"dog"` xuất hiện 2 lần với `split` là `"tr"` và `"va"`, `"siren"` 1 lần `"tr"`, `"car"` 1 lần `"tr"`). Khi gọi `sns.countplot(data=df, x="cls", hue="split", ax=ax)`: Seaborn tự đếm từng cặp `(cls, split)` và vẽ lên ô `ax` các cột có chiều cao đúng bằng số lần xuất hiện.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "siren", "car"],\n' +
                        '    "split": ["tr", "va", "tr", "tr"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots()\n" +
                        'sns.countplot(data=df, x="cls", hue="split", ax=ax)',
                  exampleOutput:
                        'Trên ô `ax` xuất hiện 3 nhóm nhãn ở trục x (`"dog"`, `"siren"`, `"car"`):\n' +
                        '• Tại `"dog"`: 2 cột kề nhau có chiều cao `1` (màu `"tr"`) và `1` (màu `"va"`).\n' +
                        '• Tại `"siren"` và `"car"`: mỗi nhãn có 1 cột màu `"tr"` chiều cao `1`.',
                  exampleImage: "./charts/u-5-1-1.png",
                  beginnerGotcha:
                        "1) `countplot` tự đếm số dòng nên **chỉ nhận `x=` HOẶC `y=`** — truyền đồng thời cả `x=` lẫn `y=` sẽ báo `TypeError`.\n" +
                        '2) Từ Seaborn 0.13+, nếu bạn truyền `palette=...` (bảng màu) mà không truyền `hue=`, thư viện sẽ báo cảnh báo lỗi thời (deprecation warning). Cách viết chuẩn là truyền thêm `hue="class", legend=False` để tô màu từng cột mà không hiện hộp chú thích thừa.',
                  realWorldLink:
                        "Mở khóa trực tiếp `sns.countplot(...)` (`us` C7) và mọi biểu đồ EDA đếm tần suất nhiều nhóm.",
            },
            {
                  id: "u-5-1-1b",
                  unitCode: "5.1.2",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Phân bố biến số liên tục: sns.histplot & sns.kdeplot",
                  signature:
                        'sns.histplot(data=df, x="duration", bins=10, kde=True) | sns.kdeplot(data=df, x="duration", hue="split", fill=True)',
                  meaning:
                        '`countplot` chỉ dùng cho **nhãn rời rạc** (như `"dog"`, `"car"`). Với **biến số liên tục** (như thời lượng `1.23s`, `2.57s`, `3.81s`), mỗi giá trị lẻ hầu như chỉ xuất hiện 1 lần nên không thể vẽ cột đếm riêng từng số — ta cần hai biểu đồ phân bố sau:\n' +
                        "• `sns.histplot(...)` (**Histogram — biểu đồ tần suất theo khoảng**): chia dải giá trị số trên trục `x` thành nhiều khoảng bằng nhau (gọi là `bins`, ví dụ `0–1s`, `1–2s`, `2–3s`), đếm xem có bao nhiêu hàng rơi vào mỗi khoảng và vẽ thành các cột đứng sát nhau. Có thể bật `kde=True` để vẽ đè đường mật độ mượt lên trên.\n" +
                        "• `sns.kdeplot(...)` (**Kernel Density Estimate — đường mật độ mượt**): thay vì chia ô vuông góc như `histplot`, hàm ước lượng một đường cong trơn mượt thể hiện **mật độ tập trung** của dữ liệu (đỉnh càng cao = dữ liệu tập trung càng dày ở vùng giá trị đó; tổng diện tích dưới đường cong bằng `1`). Thêm `fill=True` để tô màu mờ dưới đường cong, rất tiện khi so sánh hình dạng phân bố của nhiều nhóm `hue=` chồng lên nhau.",
                  why: "Khi kiểm tra dữ liệu âm thanh hoặc thu nhập, bạn cần biết đa số mẫu tập trung ở khoảng giá trị nào, phân bố bị lệch trái/phải hay có hai đỉnh khác nhau — `histplot` và `kdeplot` cho thấy bức tranh này ngay lập tức.",
                  dataMechanism:
                        '`sns.histplot(data=df, x="dur", bins=2, kde=True)` lấy phạm vi từ giá trị nhỏ nhất `1.2` đến lớn nhất `3.9`, chia thành 2 khoảng bằng nhau; ba giá trị `1.2, 1.5, 2.1` rơi vào khoảng đầu và `3.6, 3.8, 3.9` vào khoảng sau, nên mỗi cột có chiều cao `3`. Cạnh chính xác của các bin phụ thuộc phạm vi dữ liệu và cách đặt `bins`; KDE là phép ước lượng mượt riêng.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9],\n' +
                        '    "split": ["tr", "tr", "va", "tr", "va", "va"],\n' +
                        "})\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.histplot(data=df, x="dur", bins=2, kde=True, ax=axes[0])\n' +
                        'sns.kdeplot(data=df, x="dur", hue="split", fill=True, ax=axes[1])',
                  exampleOutput:
                        "• Ô trái (`axes[0]`): 2 cột liền sát nhau đều có chiều cao `3` (khoảng thấp chứa `1.2, 1.5, 2.1`; khoảng cao chứa `3.6, 3.8, 3.9`) kèm đường cong KDE mượt.\n" +
                        '• Ô phải (`axes[1]`): 2 đường cong mật độ tô màu mờ tách theo `"tr"` và `"va"`, trục tung hiển thị mật độ (`Density`) thay vì số đếm.',
                  exampleImage: "./charts/u-5-1-1b.png",
                  beginnerGotcha:
                        "1) Đừng dùng `countplot` cho cột số liên tục (biểu đồ sẽ bị vỡ thành hàng trăm cột cao `1`).\n" +
                        '2) Không truyền cột chuỗi chữ (như `"dog"`, `"car"`) vào `kdeplot` vì không thể tính khoảng cách và mật độ mượt trên danh mục chữ.',
                  realWorldLink:
                        "Dùng trong EDA để kiểm tra phân bố thời lượng file âm thanh, độ tuổi hoặc thu nhập trước khi chuẩn hóa đặc trưng.",
            },
            {
                  id: "u-5-1-2",
                  unitCode: "5.1.3",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "So sánh nhóm biến số: sns.barplot vs sns.boxplot",
                  signature:
                        'sns.barplot(data=df, x="cls", y="dur") | sns.boxplot(data=df, x="cls", y="dur", hue="split")',
                  meaning:
                        "`countplot` chỉ đếm xem mỗi nhóm có bao nhiêu dòng, không cho biết giá trị số bên trong lớn hay nhỏ. Để so sánh một **cột số `y`** giữa các **nhãn nhóm `x`**, ta dùng:\n" +
                        '• `sns.barplot(data=df, x=..., y=...)`: với mỗi nhãn ở `x`, hàm tính **giá trị trung bình (mean)** làm chiều cao thanh. Mặc định (Seaborn 0.12+), vạch sai số là khoảng tin cậy bootstrap 95% cho **trung bình ước lượng** — nó biểu thị độ không chắc chắn của trung bình, không phải phạm vi hay độ phân tán của từng quan sát. Dùng `errorbar="sd"` nếu muốn biểu thị độ lệch chuẩn; `boxplot` cho thấy phân bố dữ liệu chi tiết hơn.\n' +
                        "• `sns.boxplot(data=df, x=..., y=...)` (**biểu đồ hộp**): thay vì gộp tất cả thành một con số trung bình (dễ bị méo khi có vài số quá lớn/quá nhỏ), `boxplot` cho thấy toàn bộ hình dạng phân bố qua 5 mốc:\n" +
                        "  1. Vạch ngang giữa hộp = **trung vị (median)**: giá trị nằm chính giữa khi xếp dữ liệu từ nhỏ đến lớn (50% mẫu nhỏ hơn, 50% mẫu lớn hơn).\n" +
                        "  2. Cạnh dưới và cạnh trên của hộp = phân vị 25% ($Q_1$) và 75% ($Q_3$); chiều cao của hộp chính là **khoảng tứ phân vị (IQR = $Q_3 - Q_1$)** chứa 50% dữ liệu ở giữa.\n" +
                        "  3. Hai râu vươn ra ngoài hộp và các **dấu chấm tròn rời** = **điểm ngoại lệ (outlier)** — những giá trị bất thường nằm quá xa phần còn lại.",
                  why: "Trong EDA thực tế, hai nhóm có thể có cùng trung bình trên `barplot` nhưng một nhóm rất ổn định còn nhóm kia đầy giá trị ngoại lệ. `boxplot` giúp phát hiện ngay các ngoại lệ và độ lệch phân bố đó.",
                  dataMechanism:
                        'Với nhóm `"dog"` có `dur = [2.0, 2.2, 2.4, 9.0]`: `barplot` tính trung bình `(2.0+2.2+2.4+9.0)/4 = 3.9` (bị con số `9.0` kéo vọt lên); trong khi `boxplot` giữ trung vị ở `2.3`, vẽ hộp gọn quanh `2.15–4.05` và đánh dấu `9.0` thành một chấm tròn ngoại lệ tách riêng.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "dog", "dog", "car", "car"],\n' +
                        '    "dur": [2.0, 2.2, 2.4, 9.0, 2.5, 2.7],\n' +
                        "})\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.barplot(data=df, x="cls", y="dur", ax=axes[0])\n' +
                        'sns.boxplot(data=df, x="cls", y="dur", ax=axes[1])',
                  exampleOutput:
                        '• Ô trái (`barplot`): cột `"dog"` cao `3.9` và cột `"car"` cao `2.6`; vạch sai số mặc định là khoảng tin cậy của mean, không trực tiếp cho biết độ trải rộng của các thời lượng.\n' +
                        '• Ô phải (`boxplot`): hộp `"dog"` có vạch trung vị ở `2.3` và một chấm tròn outlier tại `9.0`, giúp thấy ngay `9.0` là điểm dị biệt chứ không phải mức phổ biến của `"dog"`.',
                  exampleImage: "./charts/u-5-1-2.png",
                  beginnerGotcha:
                        'Người mới rất hay nhầm **`countplot`** (chỉ cần 1 cột `x` hoặc `y` để đếm tần suất) với **`barplot`** (cần cả `x` là nhóm và `y` là cột số để tính trung bình). Ngoài ra, `boxplot` cũng hỗ trợ `hue="split"` để tách mỗi nhóm thành các hộp màu kề nhau.',
                  realWorldLink:
                        "Phát hiện ngoại lệ thu nhập/thời lượng và kiểm tra phân bố đặc trưng giữa các lớp trước khi huấn luyện mô hình.",
            },
            {
                  id: "u-5-1-2b",
                  unitCode: "5.1.4",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Quan hệ giữa hai biến số: sns.scatterplot & sns.lineplot",
                  signature:
                        'sns.scatterplot(data=df, x="hours", y="score", hue="group") | sns.lineplot(data=df, x="epoch", y="loss")',
                  meaning:
                        "Các biểu đồ trước luôn có ít nhất một trục là nhãn nhóm hoặc chỉ khảo sát 1 biến. Khi muốn kiểm tra **hai biến số thay đổi cùng nhau ra sao**, ta dùng:\n" +
                        "• `sns.scatterplot(data=df, x=..., y=..., hue=...)` (**biểu đồ phân tán**): vẽ mỗi hàng trong `DataFrame` thành **một điểm rời rạc** tại tọa độ `(x, y)`. Nhờ đó bạn nhìn thấy ngay hai biến có tương quan thuận (cùng tăng), tương quan nghịch, tụ thành từng cụm hay có điểm lạc đàn; thêm `hue=` để tô màu điểm theo nhóm.\n" +
                        "• `sns.lineplot(data=df, x=..., y=..., hue=...)` (**biểu đồ đường**): tự động sắp xếp dữ liệu tăng dần theo trục `x` rồi **nối các điểm liên tiếp bằng đoạn thẳng**. Chuyên dùng khi `x` có **thứ tự liên tục tự nhiên** (như `epoch`, `step`, `year`) để theo dõi xu hướng tăng/giảm theo thời gian. Nếu tại cùng một giá trị `x` có nhiều quan sát, `lineplot` mặc định gộp các giá trị `y` bằng trung bình rồi vẽ vùng bóng mờ là khoảng tin cậy bootstrap 95% của trung bình ước lượng. Vùng này biểu thị độ không chắc chắn của trung bình, không phải khoảng chứa 95% quan sát hay độ dao động của dữ liệu; muốn xem độ phân tán quan sát, cần chọn cách biểu diễn khác.",
                  why: 'Giúp trả lời hai câu hỏi khác nhau của dữ liệu 2 biến số: "Hai đại lượng này có liên hệ với nhau không?" (`scatterplot`) và "Giá trị này biến thiên theo tiến trình `x` thế nào?" (`lineplot`).',
                  dataMechanism:
                        "`scatterplot` đặt từng điểm độc lập tại `(x_i, y_i)` mà không nối dây; `lineplot` sắp xếp theo `x_i` và nối `(x_1, y_1) → (x_2, y_2) → ...` thành đường xu hướng. Nếu một giá trị `x` lặp lại, Seaborn mặc định gộp các `y` tại đó bằng trung bình; vùng mờ mặc định là khoảng tin cậy bootstrap 95% quanh trung bình ước lượng, không phải vùng chứa phần lớn dữ liệu thô.",
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "epoch": [1, 2, 3, 4],\n' +
                        '    "loss": [0.92, 0.65, 0.41, 0.30],\n' +
                        '    "group": ["A", "A", "B", "B"],\n' +
                        "})\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.scatterplot(data=df, x="epoch", y="loss", hue="group", ax=axes[0])\n' +
                        'sns.lineplot(data=df, x="epoch", y="loss", ax=axes[1])',
                  exampleOutput:
                        '• Ô trái (`scatterplot`): 4 điểm rời đi xuống từ `(1, 0.92)` đến `(4, 0.30)`, hai điểm đầu tô màu nhóm `"A"`, hai điểm cuối tô màu nhóm `"B"`.\n' +
                        "• Ô phải (`lineplot`): 1 đường thẳng gấp khúc nối liền 4 điểm theo thứ tự `epoch` `1 → 2 → 3 → 4`, thể hiện xu hướng `loss` giảm dần.",
                  exampleImage: "./charts/u-5-1-2b.png",
                  beginnerGotcha:
                        "Không dùng `lineplot` khi trục `x` không mang ý nghĩa thứ tự/tiến trình (ví dụ `x` là tuổi hoặc chiều cao của nhiều người khác nhau) vì việc nối dây giữa các cá thể rời rạc sẽ tạo đường zíc-zắc gây hiểu nhầm.",
                  realWorldLink:
                        "Theo dõi đường cong `loss`/`accuracy` theo `epoch` (`lineplot`) và khảo sát tương quan giữa hai đặc trưng số (`scatterplot`).",
            },
            {
                  id: "u-5-1-3",
                  unitCode: "5.1.5",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: 'Ma trận nhiệt (sns.heatmap): annot, fmt="d" vs fmt=".2f" & cmap',
                  signature:
                        'sns.heatmap(cm_norm, annot=True, fmt=".2f", cmap="Greens", cbar=True, ax=ax)',
                  meaning:
                        "Khi làm việc với một **bảng số 2 chiều (ma trận)** — như ma trận nhầm lẫn (*confusion matrix*: hàng là nhãn thật, cột là nhãn mô hình đoán) hay bảng tương quan giữa nhiều cột — đọc hàng chục con số rời rạc rất chậm. `sns.heatmap(...)` tô màu từng ô theo độ lớn của giá trị số để mắt nhận ra ngay ô nào nổi bật:\n" +
                        '• Đầu vào `matrix`: mảng 2D (NumPy array hoặc DataFrame). Giá trị lớn/nhỏ được ánh xạ sang bảng màu `cmap` (ví dụ `cmap="Greens"` từ trắng nhạt đến xanh lá đậm) kèm thanh chú giải màu bên cạnh (`cbar=True`, mặc định được bật).\n' +
                        "• `annot=True` (viết tắt của *annotation*): bật việc in trực tiếp giá trị số vào chính giữa mỗi ô màu.\n" +
                        "• `fmt=` (*format string*): quy định cách định dạng con số khi `annot=True`:\n" +
                        '  - `fmt="d"` (*decimal integer*): chỉ dùng khi toàn bộ ma trận là **số nguyên** (ví dụ số lượng mẫu `45`, `12`).\n' +
                        '  - `fmt=".2f"` (*2 decimal float*): dùng cho **số thực** có phần thập phân, in đúng 2 chữ số sau dấu phẩy (ví dụ tỷ lệ chuẩn hóa `0.90`, `0.15`).',
                  why: "Đọc trực quan ma trận nhầm lẫn chuẩn hóa `0.00..1.00` (đường chéo chính càng đậm màu = mô hình đoán đúng càng cao) hoặc ma trận tương quan giữa các cột.",
                  dataMechanism:
                        '`sns.heatmap(cm_norm, annot=True, fmt=".2f", cmap="Greens", ax=ax)` ánh xạ `0.90`, `0.85` sang màu xanh đậm, `0.10`, `0.15` sang màu xanh rất nhạt, đồng thời in đúng chuỗi `"0.90"`, `"0.10"`, `"0.15"`, `"0.85"` vào giữa 4 ô trên trục `ax`.',
                  exampleFromNotebook:
                        "import numpy as np, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "cm_norm = np.array([[0.90, 0.10], [0.15, 0.85]])\n" +
                        "fig, ax = plt.subplots()\n" +
                        'sns.heatmap(cm_norm, annot=True, fmt=".2f", cmap="Greens", ax=ax)',
                  exampleOutput:
                        'Lưới 2×2 hiển thị 4 ô màu xanh lá với mức độ đậm tỷ lệ theo giá trị, chính giữa mỗi ô in rõ `"0.90"`, `"0.10"`, `"0.15"`, `"0.85"` kèm thanh màu `cbar` ở cạnh phải từ `0.10` đến `0.90`.',
                  exampleImage: "./charts/u-5-1-3.png",
                  beginnerGotcha:
                        'Giữ nguyên `fmt="d"` (định dạng số nguyên) trên ma trận số thực như `cm_norm` hoặc ma trận tương quan lập tức văng `ValueError: Unknown format code \'d\' for object of type \'float\'`. Hãy nhớ: số nguyên dùng `fmt="d"`, số thực dùng `fmt=".2f"`.',
                  realWorldLink:
                        "Mở khóa `sns.heatmap(cm_norm, ...)` (`us` C41) để đọc kết quả đánh giá phân loại.",
            },
      ],
      mcqs: [
            {
                  id: "q-5-1-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 7,
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-1"],
                  prompt: 'Chuyện gì xảy ra khi gọi `sns.countplot(data=df, x="class", y="count")`?',
                  options: [
                        "Tự động gộp hai cột rồi chuyển sang biểu đồ nhiệt hai chiều",
                        'Bỏ qua tham số `y="count"` và chỉ đếm tần suất trên cột `"class"`',
                        "Báo `TypeError` vì `countplot` chỉ nhận trục `x` hoặc trục `y` để tự đếm",
                        'Vẽ thành công cột đứng lấy chiều cao theo giá trị cột `"count"`',
                  ],
                  correctIndex: 2,
                  explanation:
                        "`countplot` tự đếm số dòng xuất hiện của một cột danh mục nên chỉ nhận `x=` (cột đứng) hoặc `y=` (cột ngang); truyền cả hai trục cùng lúc gây `TypeError`. Nếu muốn vẽ chiều cao cột theo giá trị số có sẵn trên cột `y`, phải dùng `sns.barplot`.",
            },
            {
                  id: "q-5-1-1b-a",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-1", "u-5-1-1b"],
                  prompt: "Chọn tất cả phát biểu đúng khi chọn biểu đồ cho 1 biến trong EDA:",
                  options: [
                        '`sns.countplot` dùng cho cột phân loại rời rạc (ví dụ `"dog"`, `"car"`) để đếm số dòng mỗi nhãn',
                        "`sns.histplot` chia dải giá trị số liên tục thành các khoảng (`bins`) và đếm số mẫu rơi vào mỗi khoảng",
                        "`sns.kdeplot` ước lượng đường cong mật độ mượt cho biến số liên tục, tiện so sánh nhiều nhóm `hue=`",
                        '`sns.kdeplot` chuyên dùng để đếm số dòng của cột chuỗi chữ như `"class"`',
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 2],
                  explanation:
                        "`countplot` đếm nhãn rời rạc; `histplot` và `kdeplot` khảo sát phân bố biến số liên tục (chia khoảng rời rạc vs đường mật độ mượt). `kdeplot` không tính được mật độ trên chuỗi chữ.",
            },
            {
                  id: "q-5-1-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 41,
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-3"],
                  prompt: 'Vì sao vẽ ma trận nhầm lẫn đã chia tỷ lệ hàng `cm_norm` với `sns.heatmap(cm_norm, annot=True, fmt="d")` lại bị `ValueError`?',
                  options: [
                        "Tham số `annot=True` không tương thích với đối tượng `Axes` của Matplotlib",
                        "Ma trận 2D truyền vào `sns.heatmap` bắt buộc có kích thước khác 10×10",
                        "Thiếu từ khóa `data=cm_norm` nên hàm hiểu nhầm đây là bảng màu rời rạc",
                        'Mã `"d"` chỉ định dạng số nguyên, không hợp với số thực trong `cm_norm`',
                  ],
                  correctIndex: 3,
                  explanation:
                        '`fmt="d"` định dạng số nguyên (integer) nên không thể hiển thị các giá trị `float` (`0.00..1.00`) trong `cm_norm`. Với ma trận chuẩn hóa tỷ lệ, phải đổi thành `fmt=".2f"`.',
            },
            {
                  id: "q-5-1-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-1", "u-5-1-2"],
                  prompt: "Chọn tất cả phát biểu đúng về `sns.boxplot` và `sns.barplot`:",
                  options: [
                        "`sns.boxplot` hiển thị trung vị (median), khoảng tứ phân vị IQR và các điểm ngoại lệ",
                        "`sns.barplot` mặc định tính trung bình (mean) của biến số theo từng nhóm và vẽ thanh sai số",
                        "`sns.boxplot` đếm số dòng của từng danh mục giống hệt `sns.countplot`",
                        "Tham số `hue=` cho phép tách từng nhóm nhỏ theo màu trên cả `boxplot` lẫn `barplot`",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "`boxplot` mô tả phân bố qua trung vị, IQR và ngoại lệ; `barplot` tóm tắt trung bình biến số `y` theo nhóm `x` kèm vạch sai số — cả hai đều khác với hàm đếm `countplot`. Tham số `hue=` tách nhóm màu hoạt động trên cả hai hàm.",
            },
            {
                  id: "q-5-1-2b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-2b"],
                  prompt: "Khi nào nên ưu tiên `sns.scatterplot` thay vì `sns.lineplot`?",
                  options: [
                        "Khi muốn xem các điểm dữ liệu `(x, y)` rời rạc và tương quan giữa hai biến không có thứ tự tiến trình trên trục `x`",
                        'Khi muốn vẽ biểu đồ cột đếm số lượng từng nhãn phân loại trong cột `"class"`',
                        "Khi muốn nối liền đường cong `loss` giảm dần theo từng `epoch` từ 1 đến 50",
                        "Khi muốn tô màu ma trận nhầm lẫn 2 chiều kèm con số ở giữa từng ô",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`scatterplot` giữ các điểm rời tại tọa độ `(x, y)` để quan sát tương quan hoặc cụm dữ liệu; `lineplot` sắp xếp và nối dây theo thứ tự `x` nên chỉ phù hợp với biến tiến trình như `epoch` hoặc thời gian.",
            },
            {
                  id: "q-5-1-3-b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-3"],
                  prompt: "Tham số nào bật việc in giá trị số lên giữa mỗi ô của `sns.heatmap(...)`?",
                  options: [
                        "annot=True",
                        'fmt=".2f"',
                        'cmap="Greens"',
                        "cbar=True",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`annot=True` (viết tắt của annotate) bật hiển thị chữ số trên từng ô; `fmt=` chỉ định định dạng số; `cmap=` chọn bảng màu; `cbar=True` bật thanh chú giải màu bên cạnh.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-5-1-1",
                  notebookId: "urbansound8k",
                  cellIndex: 7,
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1"],
                  prompt: 'Vẽ biểu đồ đếm số lượng từng lớp `"class"` tách màu riêng theo từng lớp (tắt hộp chú thích thừa) vào ô trái `axes[0]`:',
                  codeTemplate:
                        'sns.___BLANK___(data=metadata, x="class", ___BLANK___="class", legend=False, ax=axes[0])',
                  answer: "countplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "countplot",
                              hint: "Hàm Seaborn tự đếm tần suất từng danh mục",
                        },
                        {
                              id: "b2",
                              answer: "hue",
                              hint: "Tham số chia màu theo tên cột",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "countplot",
                        "hue",
                        "barplot",
                        "palette",
                        "boxplot",
                  ],
                  hint: "Hàm đếm danh mục và tham số tách nhóm màu trong Seaborn.",
                  explanation:
                        '`sns.countplot(..., hue="class", legend=False)` tự đếm từng nhãn `"class"` và gắn `hue="class"` để tách màu đúng chuẩn Seaborn 0.13+ mà không hiện legend trùng lặp.',
            },
            {
                  id: "fb-5-1-1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1b"],
                  prompt: 'Vẽ biểu đồ tần suất theo khoảng cho biến số liên tục `"duration"` và vẽ đè thêm đường mật độ mượt lên trên:',
                  codeTemplate:
                        'sns.___BLANK___(data=df, x="duration", ___BLANK___=True)',
                  answer: "histplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "histplot",
                              hint: "Hàm vẽ histogram chia khoảng tần suất",
                        },
                        {
                              id: "b2",
                              answer: "kde",
                              hint: "Tham số bật đường mật độ mượt trên histogram",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["histplot", "kde", "countplot", "hue", "boxplot"],
                  hint: "Hàm vẽ histogram và tham số bật đường Kernel Density Estimate.",
                  explanation:
                        '`sns.histplot(data=df, x="duration", kde=True)` chia cột số `duration` thành các khoảng (`bins`) để đếm tần suất và vẽ chồng đường mật độ mượt KDE.',
            },
            {
                  id: "fb-5-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 41,
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-3"],
                  prompt: "Hiển thị ma trận nhầm lẫn chuẩn hóa `cm_norm` kèm số tỷ lệ 2 chữ số thập phân trong từng ô:",
                  codeTemplate:
                        'sns.heatmap(cm_norm, ___BLANK___=True, ___BLANK___=".2f", cmap="Greens", ax=ax)',
                  answer: "annot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "annot",
                              hint: "Tham số bật in giá trị số lên từng ô",
                        },
                        {
                              id: "b2",
                              answer: "fmt",
                              hint: "Tham số quy định chuỗi định dạng số",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["annot", "fmt", "label", "dtype", "text"],
                  hint: "Hai tham số điều khiển việc hiện số và định dạng `.2f` trên heatmap.",
                  explanation:
                        '`annot=True` bật in con số giữa mỗi ô còn `fmt=".2f"` định dạng số thực với 2 chữ số sau dấu phẩy.',
            },
            {
                  id: "fb-5-1-2b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1", "u-5-1-2"],
                  prompt: "Vẽ biểu đồ hộp so sánh phân bố thời lượng `duration` theo từng lớp `class_name` và chia màu theo `split`:",
                  codeTemplate:
                        'sns.___BLANK___(data=df, x="class_name", y="duration", ___BLANK___="split")',
                  answer: "boxplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "boxplot",
                              hint: "Hàm vẽ biểu đồ hộp hiển thị median, IQR và outlier",
                        },
                        {
                              id: "b2",
                              answer: "hue",
                              hint: "Tham số chia màu nhóm con theo cột split",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["boxplot", "hue", "countplot", "heatmap", "style"],
                  hint: "Hàm vẽ box plot và tham số phân màu theo biến phân loại.",
                  explanation:
                        '`sns.boxplot(..., hue="split")` so sánh trung vị, khoảng tứ phân vị IQR và ngoại lệ của từng lớp tách theo tập train/val/test.',
            },
            {
                  id: "fb-5-1-2c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1", "u-5-1-2b"],
                  prompt: "Vẽ biểu đồ phân tán thể hiện quan hệ giữa hai biến số `hours` và `score`, tô màu các điểm theo `group`:",
                  codeTemplate:
                        'sns.___BLANK___(data=df, x="hours", y="score", ___BLANK___="group")',
                  answer: "scatterplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "scatterplot",
                              hint: "Hàm vẽ các điểm rời rạc tại tọa độ (x, y)",
                        },
                        {
                              id: "b2",
                              answer: "hue",
                              hint: "Tham số tô màu điểm theo cột nhóm",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "scatterplot",
                        "hue",
                        "lineplot",
                        "barplot",
                        "annot",
                  ],
                  hint: "Hàm vẽ biểu đồ phân tán 2 biến số và tham số tách màu nhóm.",
                  explanation:
                        '`sns.scatterplot(data=df, x="hours", y="score", hue="group")` đặt mỗi quan sát thành một điểm tại `(hours, score)` và tô màu theo `group`.',
            },
      ],
      reorders: [
            {
                  id: "ro-5-1-1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1"],
                  prompt: 'Sắp xếp thứ tự đúng để tạo khung vẽ Matplotlib, vẽ biểu đồ đếm số lượng từng `"class"` tách màu theo `"split"` và gắn tiêu đề cho trục `ax`:',
                  correctLines: [
                        "fig, ax = plt.subplots(figsize=(8, 4))",
                        'sns.countplot(data=df, x="class", hue="split", ax=ax)',
                        'ax.set_title("Class Distribution by Split")',
                  ],
                  hint: "Phải tạo đối tượng `ax` trước khi truyền `ax=ax` vào Seaborn, rồi mới đặt tiêu đề lên `ax`.",
                  explanation:
                        "Luồng chuẩn khi kết hợp Matplotlib và Seaborn: (1) khởi tạo `fig, ax` qua `plt.subplots()`, (2) gọi `sns.countplot(..., ax=ax)` để vẽ vào đúng ô `ax`, (3) tùy chỉnh tiêu đề trên `ax` bằng `ax.set_title(...)`.",
            },
      ],
};
