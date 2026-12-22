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
                  id: "u-5-1-0",
                  unitCode: "5.1.0",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Tư duy Long-Form vs Wide-Form & Tham số chung Seaborn (data, x/y, hue, ax)",
                  signature:
                        'sns.<plot>(data=df, x="col", y=..., hue="group", ax=axes[0], legend=False)',
                  meaning:
                        "**Long-form DataFrame (*bảng dạng dài / tidy data*)** là cách tổ chức bảng chuẩn trong Seaborn: **mỗi cột là một biến** (vd: `\"cls\"`, `\"split\"`) và **mỗi hàng là một quan sát riêng lẻ** (vd: 1 mẫu âm thanh).\n" +
                        "Ngược lại, **Wide-form DataFrame (*bảng dạng rộng*)** giống bảng xoay (*pivot/unstack*), trong đó hàng và cột là giao của các nhóm (vd: hàng là `\"cls\"`, cột là `\"tr\"`, `\"va\"`, ô là số đếm). Seaborn vẫn đọc được wide-form cho một số hàm đơn giản nhưng không gán linh hoạt từng biến theo tên cột như long-form.\n" +
                        "Hầu hết hàm vẽ Seaborn dùng chung một bộ tham số đọc trực tiếp từ bảng long-form:\n" +
                        "• `data=df`: truyền toàn bộ `DataFrame` gốc để Seaborn tự tra cứu cột theo tên.\n" +
                        '• `x="col"` / `y="col"`: truyền **tên cột** (dạng chuỗi) đặt lên trục ngang hoặc trục dọc.\n' +
                        '• `hue="col2"`: chia tiếp mỗi nhóm theo cột `"col2"`, tự tô màu riêng kèm bảng chú thích (`legend`); đặt `legend=False` để ẩn hộp chú thích thừa khi không cần.\n' +
                        "• `ax=axes[i]` (hoặc `ax=ax`): gắn biểu đồ vào đúng ô `Axes` đã tạo bằng `plt.subplots(...)` (trong ví dụ dưới dùng `sns.countplot` để đếm số hàng của từng nhãn — sẽ học chi tiết ở thẻ `5.1.1`).",
                  why: "Nếu dùng `plt.bar` hoặc `.plot.bar()`, bạn phải tự `groupby`, `unstack` sang bảng wide-form rồi vẽ từng nhóm màu. Với bảng long-form, Seaborn nhận trực tiếp `data=df, x=..., hue=...` để tự gom nhóm, tô màu và vẽ lên đúng `ax=` chỉ trong một lệnh.",
                  dataMechanism:
                        'Bảng long-form `df` gồm 4 hàng × 2 cột (`"cls"`, `"split"`) được biến đổi qua `groupby(["cls", "split"]).size().unstack(fill_value=0)` để đối chiếu với bảng wide-form `3 × 2`. Đồng thời `plt.subplots(1, 2)` tạo 2 ô `axes[0]` và `axes[1]`: `axes[0]` vẽ `sns.countplot` tách màu theo `hue="split"` (kèm legend mặc định), còn `axes[1]` đặt `hue="cls"` kèm `legend=False` để tô màu từng lớp mà không lặp chú thích.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "siren", "car"],\n' +
                        '    "split": ["tr", "va", "tr", "tr"],\n' +
                        "})\n" +
                        'wide = df.groupby(["cls", "split"]).size().unstack(fill_value=0)\n' +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.countplot(data=df, x="cls", hue="split", ax=axes[0])\n' +
                        'sns.countplot(data=df, x="cls", hue="cls", legend=False, ax=axes[1])\n' +
                        'axes[0].set_title(\'hue="split" (co legend)\')\n' +
                        'axes[1].set_title(\'hue="cls", legend=False\')\n' +
                        "fig.tight_layout()\n" +
                        'print("Long-form shape:", df.shape)\n' +
                        "print(df)\n" +
                        'print("Wide-form:")\n' +
                        "print(wide)",
                  exampleOutput:
                        "Long-form shape: (4, 2)\n" +
                        "     cls split\n" +
                        "0    dog    tr\n" +
                        "1    dog    va\n" +
                        "2  siren    tr\n" +
                        "3    car    tr\n" +
                        "Wide-form:\n" +
                        "split  tr  va\n" +
                        "cls          \n" +
                        "car     1   0\n" +
                        "dog     1   1\n" +
                        "siren   1   0\n" +
                        "\n" +
                        "Trên ảnh 2 ô:\n" +
                        '• Ô trái (`axes[0]`): đếm `"cls"` tách màu theo `"split"` (`"tr"`, `"va"`) kèm hộp legend.\n' +
                        '• Ô phải (`axes[1]`): tô màu từng `"cls"` bằng `hue="cls"` và ẩn legend thừa nhờ `legend=False`.',
                  exampleImage: "./charts/u-5-1-0.png",
                  beginnerGotcha:
                        '1) Truyền nhầm bảng `wide` đã xoay cột vào hàm nhận long-form (như `data=wide, x="cls", hue="split"`) sẽ báo `ValueError` vì `"cls"` đã thành index còn `"split"` thành tên cột.\n' +
                        '2) Tham số `x=`, `y=`, `hue=` nhận **tên cột** (chuỗi như `"cls"`), không nhận giá trị bên trong cột (như `"dog"`).',
                  realWorldLink:
                        "Nền tảng chung để gọi mọi biểu đồ EDA Seaborn như `sns.countplot(...)` (`us` C7) trên lưới `plt.subplots`.",
            },
            {
                  id: "u-5-1-1",
                  unitCode: "5.1.1",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Đếm tần suất danh mục: sns.countplot (x hoặc y, hue, palette, legend=False)",
                  signature:
                        'sns.countplot(data=df, x="cls", hue="cls", palette="Set2", legend=False, ax=axes[0])',
                  meaning:
                        "• `sns.countplot(...)` dùng cho **cột phân loại rời rạc** (nhãn chữ hoặc nhóm hữu hạn như `\"dog\"`, `\"siren\"`, `\"car\"`): hàm tự gom các hàng trùng nhãn, đếm số hàng của mỗi nhãn (hoặc mỗi cặp `(x, hue)`) và vẽ cột cao bằng số đếm đó.\n" +
                        "• **Chỉ truyền `x=` HOẶC `y=`:** `x=` vẽ cột đứng, `y=` vẽ cột ngang; chiều còn lại do Seaborn tự đếm thành trục `count` nên không truyền thêm cột số.\n" +
                        '• **`palette="Set2"` & `hue=` + `legend=False`:** `palette="Set2"` chọn bảng màu định tính có sẵn (*built-in ColorBrewer palette* của Seaborn/Matplotlib, gồm các màu dịu tách biệt tốt cho nhóm rời rạc). Từ Seaborn 0.13+, nếu truyền `palette=...` để tô màu riêng từng cột, cần truyền kèm `hue="cls"` (trùng cột danh mục) và `legend=False` để tránh cảnh báo `FutureWarning` và ẩn hộp chú thích trùng lặp.',
                  why: "Kiểm tra nhanh mức độ cân bằng số lượng mẫu giữa các lớp hoặc phân bổ nhãn qua từng tập `train`/`val` chỉ với một dòng lệnh.",
                  dataMechanism:
                        'Từ bảng `df` (`"dog"` 2 lần, `"siren"` 1 lần, `"car"` 1 lần): ô trái `axes[0]` gọi `countplot` với `x="cls", hue="cls", palette="Set2", legend=False` để vẽ cột đứng tô màu theo lớp không hiện legend; ô phải `axes[1]` dùng `y="cls", hue="split"` để vẽ cột ngang tách theo `"tr"`/`"va"`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "siren", "car"],\n' +
                        '    "split": ["tr", "va", "tr", "tr"],\n' +
                        "})\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.countplot(data=df, x="cls", hue="cls", palette="Set2", legend=False, ax=axes[0])\n' +
                        'sns.countplot(data=df, y="cls", hue="split", ax=axes[1])\n' +
                        'axes[0].set_title(\'x="cls", palette="Set2", legend=False\')\n' +
                        'axes[1].set_title(\'y="cls", hue="split"\')\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        '• Ô trái (`axes[0]`): 3 cột đứng `"dog"` (cao `2`), `"siren"` (`1`), `"car"` (`1`) mang bảng màu `"Set2"` và không hiện hộp legend.\n' +
                        '• Ô phải (`axes[1]`): 3 hàng cột ngang (`y="cls"`) tách màu theo `hue="split"` (`"dog"` gồm 2 thanh `"tr"=1`, `"va"=1`; `"siren"` và `"car"` có 1 thanh `"tr"=1`) kèm hộp legend.',
                  exampleImage: "./charts/u-5-1-1.png",
                  beginnerGotcha:
                        "1) `countplot` tự đếm số dòng nên **chỉ nhận `x=` HOẶC `y=`** — truyền đồng thời cả `x=` lẫn `y=` sẽ báo `TypeError`.\n" +
                        "2) Từ Seaborn 0.13+, truyền `palette=...` mà không truyền `hue=` sẽ phát `FutureWarning` (cảnh báo sắp bị loại bỏ trong bản tới).",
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
                  term: "Phân bố biến số liên tục: sns.histplot",
                  signature: 'sns.histplot(data=df, x="duration", bins=10, kde=True)',
                  meaning:
                        '`countplot` chỉ hợp với **nhãn rời rạc** (như `"dog"`, `"car"`). Với **biến số liên tục** (như thời lượng `1.23s`, `2.57s`), mỗi con số lẻ thường chỉ xuất hiện 1 lần nên không thể đếm riêng từng giá trị.\n' +
                        "• `sns.histplot(...)` (**Histogram — biểu đồ tần suất theo khoảng**): chia dải số từ nhỏ nhất đến lớn nhất thành nhiều khoảng liền nhau có bề rộng bằng nhau (`bins=`), đếm số hàng rơi vào mỗi khoảng rồi vẽ thành các cột sát nhau.\n" +
                        "• `kde=True`: vẽ chồng thêm đường cong mật độ mượt (Kernel Density Estimate — sẽ học kỹ ở thẻ `sns.kdeplot` tiếp theo) lên trên các cột để nhìn nhanh dáng phân bố.",
                  why: "Khi kiểm tra dữ liệu âm thanh hoặc thu nhập, bạn cần biết đa số mẫu tập trung ở khoảng giá trị nào, phân bố bị lệch trái/phải hay có khoảng trống bất thường.",
                  dataMechanism:
                        '`sns.histplot(data=df, x="dur", bins=2, kde=True, ax=ax)` lấy phạm vi `[1.2, 3.9]`, chia thành 2 khoảng bằng nhau (`[1.2, 2.55)` và `[2.55, 3.9]`) → mỗi khoảng chứa 3 giá trị nên cả 2 cột đều cao `3`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9]})\n' +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.histplot(data=df, x="dur", bins=2, kde=True, ax=ax)',
                  exampleOutput:
                        "Hiển thị 2 cột liền sát nhau đều có chiều cao `3` trên trục `Count` (`[1.2, 2.55)` chứa `1.2, 1.5, 2.1`; `[2.55, 3.9]` chứa `3.6, 3.8, 3.9`) kèm đường cong KDE mượt đi qua trên nền.",
                  exampleImage: "./charts/u-5-1-1b.png",
                  beginnerGotcha:
                        "Đừng dùng `countplot` cho cột số liên tục — biểu đồ sẽ bị vỡ thành hàng trăm cột rời rạc cao `1`. Ngoài ra, chọn `bins` quá nhỏ sẽ gộp mất chi tiết, còn quá lớn làm biểu đồ răng cưa khó đọc.",
                  realWorldLink:
                        "Dùng trong EDA để kiểm tra phân bố thời lượng file âm thanh, độ tuổi hoặc thu nhập trước khi chuẩn hóa đặc trưng.",
            },
            {
                  id: "u-5-1-1c",
                  unitCode: "5.1.2b",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Đường mật độ mượt nhiều nhóm: sns.kdeplot",
                  signature: 'sns.kdeplot(data=df, x="dur", hue="split", fill=True)',
                  meaning:
                        "• `sns.kdeplot(...)` (**Kernel Density Estimate — đường mật độ mượt**): ước lượng một đường cong trơn mượt thể hiện **vùng dữ liệu tập trung dày hay thưa** thay cho các cột rời rạc của `histplot`.\n" +
                        "• **Trục tung `Density`:** tổng diện tích dưới đường cong của mỗi nhóm được chuẩn hóa bằng `1`, giúp bạn so sánh **hình dạng phân bố** giữa các nhóm ngay cả khi số mẫu của hai nhóm lệch nhau.\n" +
                        '• `hue="split"` kết hợp `fill=True` tô màu bán trong suốt dưới từng đường cong để chồng nhiều nhóm lên cùng một trục mà không bị các cột che khuất nhau.',
                  why: "So sánh nhanh xem phân bố đặc trưng giữa tập `train` và `val` có khớp nhau hay bị lệch phân bố (data drift) hay không.",
                  dataMechanism:
                        'Với 2 nhóm `"tr"` (`[1.2, 1.5, 3.6]`) và `"va"` (`[2.1, 3.8, 3.9]`), `sns.kdeplot` tính riêng hai đường mật độ chuẩn hóa diện tích bằng `1` và tô mờ dưới mỗi đường trên trục `Density`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9],\n' +
                        '    "split": ["tr", "tr", "va", "tr", "va", "va"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.kdeplot(data=df, x="dur", hue="split", fill=True, ax=ax)',
                  exampleOutput:
                        'Hiển thị 2 đường cong mật độ tô màu mờ trên trục `Density`: nhóm `"tr"` đạt đỉnh thấp hơn quanh ~`1.5`, nhóm `"va"` đạt đỉnh cao hơn quanh ~`3.8`.',
                  exampleImage: "./charts/u-5-1-1c.png",
                  beginnerGotcha:
                        '1) Không truyền cột chuỗi chữ (như `"dog"`, `"car"`) vào `kdeplot` vì không thể tính khoảng cách và mật độ mượt trên danh mục chữ.\n' +
                        "2) Vì hàm làm mượt hai đầu, đuôi đường cong có thể tràn nhẹ ra ngoài biên dữ liệu (vd sang giá trị âm dù `dur > 0`); truyền `cut=0` nếu muốn cắt gọn trong phạm vi thực tế.",
                  realWorldLink:
                        "So sánh trực quan phân bố biến số giữa các phân nhóm dữ liệu hoặc giữa tập Train và Validation.",
            },
            {
                  id: "u-5-1-2",
                  unitCode: "5.1.3",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Phân bố theo nhóm & Ngoại lệ: sns.boxplot",
                  signature: 'sns.boxplot(data=df, x="cls", y="dur", hue="split")',
                  meaning:
                        "Khi muốn xem độ trải rộng của một **cột số `y`** theo từng **nhãn nhóm `x`** mà không bị vài giá trị cực đại kéo lệch nhận xét, ta dùng **`sns.boxplot`** (**biểu đồ hộp**):\n" +
                        "• **Vạch ngang giữa hộp = trung vị (median):** giá trị nằm chính giữa khi sắp dữ liệu tăng dần.\n" +
                        "• **Cạnh dưới và cạnh trên của hộp = Q1 (phân vị 25%) và Q3 (phân vị 75%):** chiều cao hộp là **IQR = Q3 - Q1**, chứa 50% dữ liệu nằm ở vùng giữa.\n" +
                        "• **Hai râu (whiskers) & ngoại lệ (outlier):** hai râu kéo tới điểm dữ liệu xa nhất còn nằm trong ngưỡng `1.5 × IQR` tính từ mép hộp; các **chấm tròn rời** vượt quá râu là **điểm ngoại lệ**.",
                  why: "Phát hiện nhanh giá trị ngoại lệ bất thường và so sánh độ lệch phân bố giữa các nhóm hoặc giữa tập Train/Val/Test.",
                  dataMechanism:
                        'Với nhóm `"dog"` thuộc `"tr"` (`[2.0, 2.2, 2.4, 9.0]`): trung vị ở `2.3`, hộp bọc từ `Q1 = 2.15` đến `Q3 = 4.05` (`IQR = 1.90`), còn `9.0` vượt ngưỡng râu (`4.05 + 1.5 × 1.90 = 6.90`) nên tách thành 1 chấm tròn outlier; thêm `hue="split"` tách riêng hai hộp `"tr"` và `"va"` cạnh nhau cho từng lớp `"dog"` và `"car"`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog"] * 7 + ["car"] * 6,\n' +
                        '    "dur": [2.0, 2.2, 2.4, 9.0, 2.1, 2.3, 2.5, 2.5, 2.7, 2.9, 2.6, 2.8, 3.0],\n' +
                        '    "split": ["tr", "tr", "tr", "tr", "va", "va", "va", "tr", "tr", "tr", "va", "va", "va"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.boxplot(data=df, x="cls", y="dur", hue="split", ax=ax)\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        'Ở mỗi lớp `"dog"` và `"car"` có 2 hộp màu kề nhau theo `"split"` (`"tr"` và `"va"`): hộp `"dog"`-`"tr"` có trung vị ở `2.3` (`Q1=2.15`, `Q3=4.05`) và 1 chấm tròn outlier tại `9.0`, còn các hộp `"dog"`-`"va"` và `"car"` nằm gọn quanh `2.1–3.0`.',
                  exampleImage: "./charts/u-5-1-2.png",
                  beginnerGotcha:
                        "Khác `countplot` (chỉ nhận `x` hoặc `y`), `boxplot` thường nhận cả `x` (nhóm) và `y` (cột số); có thể thêm `hue=\"split\"` để tách các hộp màu kề nhau.",
                  realWorldLink:
                        "Phát hiện ngoại lệ thu nhập/thời lượng âm thanh giữa các lớp trước khi huấn luyện mô hình.",
            },
            {
                  id: "u-5-1-2c",
                  unitCode: "5.1.3b",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "So sánh trung bình các nhóm: sns.barplot vs countplot",
                  signature: 'sns.barplot(data=df, x="cls", y="dur", errorbar="sd")',
                  meaning:
                        '• `sns.barplot(data=df, x=..., y=...)`: với mỗi nhãn ở `x`, hàm tính **giá trị trung bình (mean)** của cột số `y` làm chiều cao thanh.\n' +
                        '• **So với `sns.countplot`:** `countplot` chỉ nhận 1 trục (`x` hoặc `y`) để **đếm số dòng**, còn `barplot` cần cả `x` (nhóm) và `y` (cột số) để **tính trung bình** theo nhóm.\n' +
                        '• **Vạch sai số (error bar):** mặc định (Seaborn 0.12+), vạch đen trên đầu cột là **khoảng tin cậy bootstrap 95%** (lấy mẫu lặp lại để ước lượng độ dao động của giá trị trung bình, không phải phạm vi từng điểm dữ liệu). Truyền `errorbar="sd"` nếu muốn vẽ **độ lệch chuẩn** (standard deviation — mức phân tán quanh trung bình).',
                  why: "Tóm tắt trực quan giá trị trung bình của một chỉ số (như độ chính xác hay thời lượng) theo từng nhóm hoặc mô hình.",
                  dataMechanism:
                        'Với `"dog"` (`[2.0, 2.2, 2.4, 9.0]`, trung bình `3.9`, bị outlier `9.0` kéo cao) và `"car"` (`[2.5, 2.7]`, trung bình `2.6`): ô trái `axes[0]` dùng mặc định `errorbar=("ci", 95)` vẽ khoảng tin cậy bootstrap 95% quanh trung bình, còn ô phải `axes[1]` truyền `errorbar="sd"` vẽ độ lệch chuẩn mẫu (`± 3.40` cho `"dog"`, `± 0.14` cho `"car"`).',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "dog", "dog", "car", "car"],\n' +
                        '    "dur": [2.0, 2.2, 2.4, 9.0, 2.5, 2.7],\n' +
                        "})\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.barplot(data=df, x="cls", y="dur", ax=axes[0])\n' +
                        'sns.barplot(data=df, x="cls", y="dur", errorbar="sd", ax=axes[1])\n' +
                        'axes[0].set_title("Default: 95% CI")\n' +
                        'axes[1].set_title(\'errorbar="sd"\')\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        '• Cả 2 ô đều vẽ cột `"dog"` cao `3.9` và `"car"` cao `2.6`.\n' +
                        '• Ô trái (`axes[0]`): vạch sai số là khoảng tin cậy bootstrap 95% của trung bình (bất đối xứng trên cột `"dog"` do ảnh hưởng của điểm `9.0`).\n' +
                        '• Ô phải (`axes[1]`): vạch sai số đối xứng theo độ lệch chuẩn `sd` (`± 3.40` cho `"dog"`, `± 0.14` cho `"car"`).',
                  exampleImage: "./charts/u-5-1-2c.png",
                  beginnerGotcha:
                        "Đừng nhầm `barplot` với `countplot`: đưa một cột danh mục vào `barplot` mà thiếu cột số `y` (hoặc ngược lại đưa cả `x` và `y` vào `countplot`) đều không cho ra biểu đồ đúng ý.",
                  realWorldLink:
                        "So sánh điểm đánh giá hoặc thời lượng trung bình giữa các nhóm dữ liệu và các mô hình.",
            },
            {
                  id: "u-5-1-2b",
                  unitCode: "5.1.4",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Tương quan hai biến số: sns.scatterplot",
                  signature: 'sns.scatterplot(data=df, x="hours", y="score", hue="group")',
                  meaning:
                        "Khi muốn kiểm tra **hai biến số có liên hệ với nhau ra sao** (cùng tăng, cùng giảm hay tụ thành cụm), ta dùng **`sns.scatterplot(data=df, x=..., y=..., hue=...)`** (**biểu đồ phân tán**).\n" +
                        "• Mỗi hàng trong `DataFrame` được vẽ thành **một điểm rời rạc** tại tọa độ `(x, y)` mà không nối dây.\n" +
                        "• Thêm `hue=` để tô màu điểm theo phân nhóm, giúp phát hiện các cụm riêng biệt hoặc điểm lạc đàn.",
                  why: "Trả lời câu hỏi hai đại lượng số có tương quan hay phân cụm theo nhóm hay không trước khi đưa vào mô hình.",
                  dataMechanism:
                        "`scatterplot` đặt từng điểm độc lập tại `(hours, score)` đúng theo tọa độ từng hàng trong `df` và tô màu theo nhãn `group`.",
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "hours": [1, 2, 4, 5],\n' +
                        '    "score": [52, 61, 78, 89],\n' +
                        '    "group": ["A", "A", "B", "B"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.scatterplot(data=df, x="hours", y="score", hue="group", ax=ax)',
                  exampleOutput:
                        'Hiển thị 4 điểm rời đi lên từ `(1, 52)` đến `(5, 89)`, hai điểm đầu màu nhóm `"A"` (`(1, 52)`, `(2, 61)`), hai điểm cuối màu nhóm `"B"` (`(4, 78)`, `(5, 89)`).',
                  exampleImage: "./charts/u-5-1-2b.png",
                  beginnerGotcha:
                        "Nếu vẽ quá nhiều điểm đè lên nhau hàng loạt, có thể giảm độ đục (`alpha=0.4`) để nhìn rõ vùng mật độ tập trung.",
                  realWorldLink:
                        "Khảo sát tương quan giữa hai đặc trưng số (như tuổi vs giờ làm, hay đặc trưng 2D sau giảm chiều).",
            },
            {
                  id: "u-5-1-2d",
                  unitCode: "5.1.4b",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Theo dõi tiến trình theo thứ tự: sns.lineplot",
                  signature: 'sns.lineplot(data=df, x="epoch", y="loss", hue="split")',
                  meaning:
                        "• `sns.lineplot(data=df, x=..., y=...)` (**biểu đồ đường**): tự động sắp xếp dữ liệu tăng dần theo trục `x` rồi **nối các điểm liên tiếp bằng đoạn thẳng**; thêm `marker=\"o\"` để gắn chấm tròn tại mỗi mốc và `hue=` để vẽ nhiều đường (vd `train` vs `val`).\n" +
                        "• **Khi nhiều quan sát trùng `x`:** `lineplot` mặc định gộp các `y` tại cùng `x` bằng trung bình và vẽ vùng bóng mờ là khoảng tin cậy bootstrap 95% của trung bình ước lượng (không phải khoảng chứa 95% dữ liệu thô).",
                  why: "Chuyên dùng khi trục `x` có **thứ tự liên tục tự nhiên** (như `epoch`, `step`, `year`) để theo dõi đường cong `loss`/`accuracy` qua thời gian.",
                  dataMechanism:
                        '`df` có 3 lần đo lặp tại mỗi `epoch` (`1..4`) cho cả `"train"` và `"val"`. `sns.lineplot(..., hue="split", marker="o", ax=ax)` tự sắp xếp theo `epoch`, nối đường qua trung bình của mỗi `(epoch, split)` (`"train"` giảm `0.90 → 0.62 → 0.40 → 0.28`, `"val"` giảm `0.96 → 0.72 → 0.54 → 0.46`) và vẽ hai dải bóng mờ khoảng tin cậy bootstrap 95% quanh hai đường.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "epoch": [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4] * 2,\n' +
                        '    "loss": [\n' +
                        "        0.95, 0.90, 0.85, 0.68, 0.62, 0.56, 0.44, 0.40, 0.36, 0.32, 0.28, 0.24,\n" +
                        "        1.02, 0.96, 0.90, 0.78, 0.72, 0.66, 0.60, 0.54, 0.48, 0.52, 0.46, 0.40,\n" +
                        "    ],\n" +
                        '    "split": ["train"] * 12 + ["val"] * 12,\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.lineplot(data=df, x="epoch", y="loss", hue="split", marker="o", ax=ax)\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        'Hiển thị 2 đường màu tách biệt theo `hue="split"` (`"train"` và `"val"`) có chấm tròn tại giá trị trung bình ở mỗi `epoch 1 → 4`, bao quanh bởi vùng bóng mờ khoảng tin cậy 95% từ 3 điểm lặp tại từng mốc.',
                  exampleImage: "./charts/u-5-1-2d.png",
                  beginnerGotcha:
                        "Không dùng `lineplot` khi trục `x` không mang ý nghĩa thứ tự/tiến trình (vd chiều cao của các người khác nhau) vì việc nối dây giữa cá thể rời rạc tạo đường zíc-zắc gây hiểu nhầm.",
                  realWorldLink:
                        "Theo dõi đường cong `loss`/`accuracy` qua từng `epoch` khi huấn luyện mô hình ML/DL.",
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
                        'sns.heatmap(cm_norm, annot=True, fmt=".2f", cmap="Greens", cbar=True, ax=axes[1])',
                  meaning:
                        "`sns.heatmap(...)` tô màu từng ô của một **bảng số 2 chiều** (như ma trận nhầm lẫn *confusion matrix* hay **ma trận tương quan `corr = df.corr(numeric_only=True)`** giữa các cột số) theo độ lớn giá trị số:\n" +
                        "• **Đầu vào 2D (`matrix`):** nhận trực tiếp mảng NumPy 2D hoặc `DataFrame` bảng số (không dùng dạng long-form). Với dữ liệu bảng thô cần xem tương quan từng cặp đặc trưng, gọi `df.corr(numeric_only=True)` trước rồi truyền bảng vuông thu được vào `sns.heatmap(..., annot=True, fmt=\".2f\", cmap=\"coolwarm\", vmin=-1, vmax=1)`.\n" +
                        '• `cmap="Greens"` / `"Blues"` / `"coolwarm"`: bảng màu chuyển sắc (giá trị nhỏ → màu nhạt, giá trị lớn → màu đậm); `cbar=True` (mặc định bật) hiện thanh chú giải màu ở cạnh phải mỗi ô.\n' +
                        "• `annot=True` (*annotation*): bật việc in trực tiếp giá trị số vào chính giữa mỗi ô.\n" +
                        '• `fmt="d"` vs `fmt=".2f"`: quy định định dạng số khi `annot=True` — `"d"` chỉ dùng cho **số nguyên** (vd `45`), còn `".2f"` dùng cho **số thực** để in 2 chữ số thập phân (vd `0.90`).',
                  why: "Đọc nhanh ma trận nhầm lẫn số đếm nguyên hoặc ma trận chuẩn hóa `0.00..1.00` (đường chéo chính càng đậm màu = mô hình đoán đúng càng cao).",
                  dataMechanism:
                        'Ô trái `axes[0]` nhận mảng số nguyên `cm_counts` và định dạng bằng `fmt="d"` trên bảng màu `"Blues"`; ô phải `axes[1]` nhận mảng số thực `cm_norm` và định dạng 2 chữ số thập phân bằng `fmt=".2f"` trên bảng màu `"Greens"`. Cả hai ô đều bật `cbar=True` để hiển thị thanh chú giải màu ở cạnh phải.',
                  exampleFromNotebook:
                        "import numpy as np, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "cm_counts = np.array([[45, 5], [6, 34]])\n" +
                        "cm_norm = np.array([[0.90, 0.10], [0.15, 0.85]])\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.heatmap(cm_counts, annot=True, fmt="d", cmap="Blues", cbar=True, ax=axes[0])\n' +
                        'sns.heatmap(cm_norm, annot=True, fmt=".2f", cmap="Greens", cbar=True, ax=axes[1])\n' +
                        'axes[0].set_title(\'Counts (fmt="d")\')\n' +
                        'axes[1].set_title(\'Normalized (fmt=".2f")\')\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        '• Ô trái (`axes[0]`): lưới 2×2 sắc xanh dương in số nguyên `"45"`, `"5"`, `"6"`, `"34"` kèm thanh màu `cbar` ở cạnh phải.\n' +
                        '• Ô phải (`axes[1]`): lưới 2×2 sắc xanh lá in số thực `"0.90"`, `"0.10"`, `"0.15"`, `"0.85"` kèm thanh màu `cbar` từ `0.1` đến `0.9`.',
                  exampleImage: "./charts/u-5-1-3.png",
                  beginnerGotcha:
                        'Giữ `fmt="d"` trên ma trận số thực (như `cm_norm` hay ma trận tương quan) lập tức văng `ValueError: Unknown format code \'d\' for object of type \'float\'`. Số nguyên dùng `fmt="d"`, số thực dùng `fmt=".2f"`.',
                  realWorldLink:
                        "Mở khóa `sns.heatmap(cm_norm, ...)` (`us` C41) để đọc kết quả đánh giá phân loại.",
            },
            {
                  id: "u-5-1-4",
                  unitCode: "5.1.6",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Hàm Figure-level (relplot, displot, catplot) vs Axes-level & Chia ô tự động (col/row)",
                  signature:
                        'sns.relplot(data=df, x="hours", y="score", hue="group", col="split", kind="scatter")',
                  meaning:
                        "• **Vấn đề:** Các hàm vừa học (`countplot`, `histplot`, `kdeplot`, `boxplot`, `barplot`, `scatterplot`, `lineplot`) đều là **hàm Axes-level** — mỗi lệnh chỉ vẽ vào **một ô `Axes` đơn lẻ** (qua `ax=...`) và **trả về `Axes`**. Nếu muốn tách cùng một kiểu biểu đồ thành nhiều ô con theo từng nhóm (vd: ô `\"train\"` bên cạnh ô `\"val\"`), dùng hàm Axes-level sẽ phải tự tạo `plt.subplots(...)`, lọc bảng và gọi vẽ lặp lại cho từng ô.\n" +
                        "• **Kiến trúc 2 tầng (`seaborn.pydata.org`):**\n" +
                        "  1) **Axes-level:** vẽ lên một Matplotlib `Axes` và trả về `Axes`; dùng khi muốn tự ghép nhiều biểu đồ *khác loại* vào lưới `plt.subplots`.\n" +
                        "  2) **Figure-level (`relplot`, `displot`, `catplot`):** tự quản lý **toàn bộ `Figure`** qua một lưới **`FacetGrid`** (chứa mảng các `Axes` con ở thuộc tính `.axes`) và trả về chính **`FacetGrid`** đó; hộp chú thích (`legend`) mặc định được đặt gọn ở bên ngoài vùng ô vẽ.\n" +
                        "• **3 họ Figure-level & tham số `kind=`:**\n" +
                        '  - `sns.relplot(..., kind=...)` (quan hệ): mặc định `kind="scatter"` (`scatterplot`), đổi `kind="line"` (`lineplot`).\n' +
                        '  - `sns.displot(..., kind=...)` (phân bố): mặc định `kind="hist"` (`histplot`), đổi `kind="kde"` (`kdeplot`) hoặc `"ecdf"`.\n' +
                        '  - `sns.catplot(..., kind=...)` (phân loại): mặc định `kind="strip"` (tương ứng `sns.stripplot` — vẽ từng điểm rời tránh che lấp nhau), đổi `"box"` (`boxplot`), `"bar"` (`barplot`), `"count"` (`countplot`), `"violin"` (tương ứng `sns.violinplot` — kết hợp hộp thống kê và đường cong mật độ đối xứng).\n' +
                        '• **Chia ô tự động (`col=` / `row=`):** truyền tên cột phân loại vào `col="..."` (tách theo cột ngang) và/hoặc `row="..."` (tách theo hàng dọc) — Seaborn tự tạo đủ số ô, tự đồng bộ thang trục và gắn tiêu đề cho từng ô. Khi muốn quét nhanh biểu đồ phân tán từng cặp của *mọi* cột số trong bảng, Seaborn còn cung cấp **`sns.pairplot(df, hue=...)`** dựng cả lưới `k × k` dựa trên `PairGrid`.',
                  why: "Khi cần đối chiếu cùng một kiểu biểu đồ qua nhiều phân nhóm (`train` vs `val`, hay từng phân khúc), hàm Figure-level kèm `col=`/`row=` giúp dựng cả lưới nhiều ô có trục đồng bộ và một legend dùng chung chỉ bằng một lệnh.",
                  dataMechanism:
                        '`sns.relplot(data=df, x="hours", y="score", hue="group", col="split", kind="scatter", height=3, aspect=1.05)` khởi tạo một `FacetGrid` gồm `1` hàng × `2` cột ô (`g.axes.shape == (1, 2)`) ứng với `split = train` và `split = val`, vẽ từng điểm `(hours, score)` tô màu theo `group` và đặt một legend chung bên phải.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "hours": [1, 2, 4, 5, 1, 2, 4, 5],\n' +
                        '    "score": [52, 61, 78, 89, 50, 58, 74, 85],\n' +
                        '    "group": ["A", "A", "B", "B", "A", "A", "B", "B"],\n' +
                        '    "split": ["train"] * 4 + ["val"] * 4,\n' +
                        "})\n" +
                        "g = sns.relplot(\n" +
                        '    data=df, x="hours", y="score",\n' +
                        '    hue="group", col="split", kind="scatter",\n' +
                        "    height=3, aspect=1.05,\n" +
                        ")\n" +
                        'print("Returned:", type(g).__name__, "| Grid:", g.axes.shape)',
                  exampleOutput:
                        "Returned: FacetGrid | Grid: (1, 2)\n" +
                        "\n" +
                        "Trên ảnh lưới 1×2:\n" +
                        '• Ô trái (`split = train`) và ô phải (`split = val`) dùng chung thang trục `(hours, score)`, mỗi ô hiển thị 4 điểm phân theo màu nhóm `"A"` và `"B"`.\n' +
                        "• Một hộp chú thích `group` dùng chung được đặt gọn ở bên ngoài phía phải.",
                  exampleImage: "./charts/u-5-1-4.png",
                  beginnerGotcha:
                        "1) Không truyền `ax=` vào `relplot`, `displot` hay `catplot` — chúng là hàm Figure-level nên sẽ phát `UserWarning` và tự tạo `Figure`/`FacetGrid` mới (bỏ qua `ax=`). Muốn vẽ vào `axes[i]` của `plt.subplots`, hãy dùng hàm Axes-level (`scatterplot`, `histplot`, `boxplot`...).\n" +
                        "2) `sns.heatmap` chỉ có dạng Axes-level, không thuộc 3 họ Figure-level.",
                  realWorldLink:
                        "Áp dụng trực tiếp kiến trúc `seaborn.pydata.org` để chọn đúng giữa hàm Axes-level (ghép `plt.subplots`) và Figure-level (`relplot`, `displot`, `catplot` với `col=`/`row=`).",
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
                  prerequisites: ["u-5-1-0", "u-5-1-1"],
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
                  prerequisites: ["u-5-1-1", "u-5-1-1b", "u-5-1-1c"],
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
                  prerequisites: ["u-5-1-0", "u-5-1-1", "u-5-1-2", "u-5-1-2c"],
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
                  prerequisites: ["u-5-1-2b", "u-5-1-2d"],
                  prompt: "Khi nào nên ưu tiên `sns.scatterplot` thay vì `sns.lineplot`?",
                  options: [
                        "Khi xem tương quan giữa hai biến rời rạc không theo thứ tự `x`",
                        "Khi đếm số lượng từng nhãn phân loại trong cột danh mục `class`",
                        "Khi nối liền đường cong `loss` giảm dần theo từng `epoch`",
                        "Khi tô màu ma trận nhầm lẫn 2D kèm con số ở giữa từng ô",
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
            {
                  id: "q-5-1-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-0", "u-5-1-4"],
                  assesses: ["u-5-1-4"],
                  prompt: "Khi dùng nhóm hàm Figure-level (`sns.relplot`, `sns.displot`, `sns.catplot`), hành vi nào sau đây là đúng?",
                  options: [
                        "Có thể truyền `ax=axes[0]` để nhét trực tiếp vào ô con của `plt.subplots` giống `scatterplot`",
                        "Hàm trả về `FacetGrid` tự quản lý toàn bộ `Figure` và hỗ trợ `col=` / `row=` chia ô tự động",
                        "`sns.heatmap` là hàm Figure-level nên bắt buộc dùng `col=` thay vì `ax=`",
                        '`sns.relplot(..., kind="count")` vẽ biểu đồ cột đếm số lượng theo từng danh mục',
                  ],
                  correctIndex: 1,
                  explanation:
                        "Các hàm Figure-level (`relplot`, `displot`, `catplot`) tự tạo `Figure`/`FacetGrid` và nhận `col=`/`row=` để tách ô; truyền `ax=` sẽ bị bỏ qua kèm `UserWarning`. Biểu đồ đếm thuộc `sns.catplot(..., kind=\"count\")`, còn `sns.heatmap` chỉ là Axes-level.",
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
                  prerequisites: ["u-5-1-0", "u-5-1-1"],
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
                  prerequisites: ["u-5-1-0", "u-5-1-2"],
                  prompt: "Vẽ biểu đồ hộp so sánh phân bố thời lượng trên trục tung `duration` theo từng lớp `class_name` và chia màu theo `split`:",
                  codeTemplate:
                        'sns.___BLANK___(data=df, x="class_name", ___BLANK___="duration", hue="split")',
                  answer: "boxplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "boxplot",
                              hint: "Hàm vẽ biểu đồ hộp hiển thị median, IQR và outlier",
                        },
                        {
                              id: "b2",
                              answer: "y",
                              hint: "Tham số chỉ định cột giá trị số đặt ở trục tung",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["boxplot", "y", "countplot", "x", "heatmap"],
                  hint: "Hàm vẽ box plot và tham số chọn cột số cho trục dọc.",
                  explanation:
                        '`sns.boxplot(..., hue="split")` so sánh trung vị, khoảng tứ phân vị IQR và ngoại lệ của từng lớp tách theo tập train/val/test.',
            },
            {
                  id: "fb-5-1-2c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-0", "u-5-1-2b"],
                  prompt: "Vẽ biểu đồ phân tán thể hiện quan hệ giữa hai biến số `hours` và `score` lấy từ bảng `df`, tô màu theo `group`:",
                  codeTemplate:
                        'sns.___BLANK___(___BLANK___=df, x="hours", y="score", hue="group")',
                  answer: "scatterplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "scatterplot",
                              hint: "Hàm vẽ các điểm rời rạc tại tọa độ (x, y)",
                        },
                        {
                              id: "b2",
                              answer: "data",
                              hint: "Tham số truyền toàn bộ DataFrame long-form vào Seaborn",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "scatterplot",
                        "data",
                        "lineplot",
                        "barplot",
                        "df",
                  ],
                  hint: "Hàm vẽ biểu đồ phân tán 2 biến số và tham số nhận bảng DataFrame gốc.",
                  explanation:
                        '`sns.scatterplot(data=df, x="hours", y="score", hue="group")` đặt mỗi quan sát thành một điểm tại `(hours, score)` và tô màu theo `group`.',
            },
            {
                  id: "fb-5-1-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-4"],
                  assesses: ["u-5-1-4"],
                  prompt: 'Dùng hàm Figure-level tách biểu đồ phân tán thành 2 ô ngang theo cột `"split"` và trả về `FacetGrid`:',
                  codeTemplate:
                        'g = sns.___BLANK___(data=df, x="hours", y="score", ___BLANK___="split", kind="scatter")',
                  answer: "relplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "relplot",
                              hint: "Hàm Figure-level họ quan hệ (scatter / line)",
                        },
                        {
                              id: "b2",
                              answer: "col",
                              hint: "Tham số tách các ô con theo từng cột ngang",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["relplot", "col", "displot", "catplot", "ax"],
                  hint: "Dùng `sns.relplot` cho họ scatter/line và `col=` để chia ô theo chiều ngang.",
                  explanation:
                        '`sns.relplot(..., col="split", kind="scatter")` dựng lưới `FacetGrid` gồm các ô xếp ngang ứng với từng giá trị của `"split"`.',
            },
      ],
      reorders: [
            {
                  id: "ro-5-1-1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-0", "u-5-1-1"],
                  prompt: 'Sắp xếp thứ tự đúng để tạo khung vẽ Matplotlib, vẽ biểu đồ đếm số lượng từng `"class"` tách màu theo `"split"` và gắn tiêu đề cho trục `ax`:',
                  correctLines: [
                        "fig, ax = plt.subplots(figsize=(8, 4))",
                        'sns.countplot(data=df, x="class", hue="split", ax=ax)',
                        'ax.set_title("Class Distribution by Split")',
                  ],
                  acceptedLineOrders: [
                        [
                              "fig, ax = plt.subplots(figsize=(8, 4))",
                              'ax.set_title("Class Distribution by Split")',
                              'sns.countplot(data=df, x="class", hue="split", ax=ax)',
                        ],
                  ],
                  hint: "Phải tạo đối tượng `ax` trước khi dùng `ax` ở hai lệnh còn lại; vẽ dữ liệu và đặt tiêu đề lên `ax` có thể đổi thứ tự cho nhau.",
                  explanation:
                        "Luồng chuẩn khi kết hợp Matplotlib và Seaborn: (1) khởi tạo `fig, ax` qua `plt.subplots()`, (2) gọi `sns.countplot(..., ax=ax)` để vẽ vào đúng ô `ax`, (3) tùy chỉnh tiêu đề trên `ax` bằng `ax.set_title(...)`.",
            },
      ],
};
