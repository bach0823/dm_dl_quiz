import type { StageDataBundle } from "./types";

export const STAGE_5_BUNDLE: StageDataBundle = {
      stageOrder: 5,
      id: "stage_5_seaborn_viz",
      topic: "seaborn_viz",
      title: "Giai đoạn 5: Seaborn & Trực quan hóa Dữ liệu Bảng",
      description:
            "Tư duy DataFrame long-form (data=df, x, y, hue, ax), đếm & phân bố (countplot, histplot, kdeplot), so sánh nhóm (barplot, boxplot), quan hệ (scatterplot, lineplot) và phân ô bằng relplot, ma trận sns.heatmap.",
      outcome: "Tự chọn và đọc hiểu biểu đồ EDA phân bố, so sánh nhóm, quan hệ 2 biến và ma trận nhiệt trên dữ liệu bảng; kiểm chứng chuyển giao qua cả 2 notebook.",
      lessons: [
            {
                  groupCode: "5.1",
                  title: "Tư duy Long-Form DataFrame, Bộ biểu đồ EDA & Heatmap",
                  subtitle: "data=df/x/y/hue/ax, countplot vs histplot/kdeplot, barplot vs boxplot, scatterplot/lineplot, relplot chia ô và sns.heatmap.",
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
                        '**Long-form DataFrame (*tidy data*)** là dạng bảng thường thuận tiện cho Seaborn: **mỗi cột là một biến** (`"cls"`, `"split"`) và **mỗi hàng là một quan sát**. Trong ví dụ, `df` dùng dạng này.\n' +
                        "Ở dạng **wide-form**, các nhóm được trải ra thành nhiều cột: `wide` sau `unstack()` có một hàng cho mỗi `cls` và một cột cho mỗi giá trị `split`.\n" +
                        "Hầu hết hàm Seaborn đọc bảng long-form qua bộ tham số chung:\n" +
                        "• `data=df`: bảng `DataFrame` gốc.\n" +
                        '• `x="col"` / `y="col"`: **tên cột** đặt lên trục X/Y.\n' +
                        '• `hue="col2"`: chia nhóm màu kèm chú thích (`legend=False` để ẩn chú thích thừa).\n' +
                        "• `ax=axes[i]`: vẽ vào đúng ô `Axes` của `plt.subplots(...)`.",
                  why: "Với bảng long-form, Seaborn tự gom nhóm, tô màu và vẽ lên đúng `ax=` trong một lệnh thay vì phải `groupby().unstack()` thủ công.",
                  dataMechanism:
                        'Bảng long-form `df` (`4×2`) được đối chiếu với `wide = groupby(...).unstack()` (`3×2`). Trên lưới `1×2`, `axes[0]` vẽ `sns.countplot` tách màu `hue="split"`, còn `axes[1]` dùng `hue="cls"` kèm `legend=False`.',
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
                        "axes[0].set_title('hue=\"split\" (co legend)')\n" +
                        "axes[1].set_title('hue=\"cls\", legend=False')\n" +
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
                        '1) Truyền nhầm bảng `wide` đã xoay cột vào hàm nhận long-form (`data=wide, x="cls"`) sẽ báo `ValueError` vì `"cls"` đã thành index.\n' +
                        '2) Tham số `x=`, `y=`, `hue=` nhận **tên cột** (`"cls"`), không nhận giá trị bên trong cột (`"dog"`).',
                  advancedNote:
                        "Một số hàm Seaborn cũng nhận wide-form, nhưng long-form cho phép chọn biến rõ ràng qua tên cột như `x=`, `y=` và `hue=`.",
                  realWorldLink:
                        "Long-form giúp đặt tên cột rõ ràng khi chọn biến trên trục hoặc tô màu theo nhóm trong biểu đồ Seaborn.",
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
                        '• `sns.countplot(...)` dùng cho **cột phân loại rời rạc** (nhãn chữ hoặc nhóm hữu hạn như `"dog"`, `"siren"`, `"car"`): hàm tự gom các hàng trùng nhãn, đếm số hàng của mỗi nhãn (hoặc mỗi cặp `(x, hue)`) và vẽ cột cao bằng số đếm đó.\n' +
                        "• **Chỉ truyền `x=` HOẶC `y=`:** `x=` vẽ cột đứng, `y=` vẽ cột ngang; chiều còn lại do Seaborn tự đếm thành trục `count` nên không truyền thêm cột số.\n" +
                        '• **`palette="Set2"` & `hue=` + `legend=False`:** `palette="Set2"` chọn bảng màu định tính có sẵn (*built-in ColorBrewer palette* của Seaborn/Matplotlib, gồm các màu dịu tách biệt tốt cho nhóm rời rạc). Từ Seaborn 0.13+, nếu truyền `palette=...` để tô màu riêng từng cột, cần truyền kèm `hue="cls"` (trùng cột danh mục) và `legend=False` để tránh cảnh báo `FutureWarning` và ẩn hộp chú thích trùng lặp.',
                  why: "Kiểm tra nhanh số lượng của từng nhãn hoặc so sánh nhãn giữa các nhóm dữ liệu chỉ với một lệnh.",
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
                        "Dùng để kiểm tra nhãn nào xuất hiện nhiều hoặc ít trong một bảng dữ liệu.",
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
                  signature: 'sns.histplot(data=df, x="duration", bins=10)',
                  meaning:
                        '`countplot` chỉ hợp với **nhãn rời rạc** (như `"dog"`, `"car"`). Với **biến số liên tục** (như thời lượng `1.23s`, `2.57s`), mỗi con số lẻ thường chỉ xuất hiện 1 lần nên không thể đếm riêng từng giá trị.\n' +
                        "• `sns.histplot(...)` (**Histogram — biểu đồ tần suất theo khoảng**): chia dải số từ nhỏ nhất đến lớn nhất thành nhiều khoảng liền nhau có bề rộng bằng nhau (`bins=`), đếm số hàng rơi vào mỗi khoảng rồi vẽ thành các cột sát nhau.",
                  why: "Khi kiểm tra dữ liệu âm thanh hoặc thu nhập, bạn cần biết đa số mẫu tập trung ở khoảng giá trị nào, phân bố bị lệch trái/phải hay có khoảng trống bất thường.",
                  dataMechanism:
                        '`sns.histplot(data=df, x="dur", bins=2, ax=ax)` lấy phạm vi `[1.2, 3.9]`, chia thành 2 khoảng bằng nhau (`[1.2, 2.55)` và `[2.55, 3.9]`) → mỗi khoảng chứa 3 giá trị nên cả 2 cột đều cao `3`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9]})\n' +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.histplot(data=df, x="dur", bins=2, ax=ax)',
                  exampleOutput:
                        "Hiển thị 2 cột liền sát nhau đều có chiều cao `3` trên trục `Count` (`[1.2, 2.55)` chứa `1.2, 1.5, 2.1`; `[2.55, 3.9]` chứa `3.6, 3.8, 3.9`).",
                  exampleImage: "./charts/u-5-1-1b.png",
                  beginnerGotcha:
                        "Đừng dùng `countplot` cho cột số liên tục — biểu đồ sẽ bị vỡ thành hàng trăm cột rời rạc cao `1`. Ngoài ra, chọn `bins` quá nhỏ sẽ gộp mất chi tiết, còn quá lớn làm biểu đồ răng cưa khó đọc.",
                  realWorldLink:
                        "Dùng để xem các giá trị của một cột số tập trung ở khoảng nào, chẳng hạn thời lượng hoặc độ tuổi.",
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
                  signature:
                        'sns.kdeplot(data=df, x="dur", hue="split", fill=True, common_norm=False)',
                  meaning:
                        "• `sns.kdeplot(...)` (**Kernel Density Estimate — đường mật độ mượt**): ước lượng một đường cong trơn mượt thể hiện **vùng dữ liệu tập trung dày hay thưa** thay cho các cột rời rạc của `histplot`.\n" +
                        "• Trục tung `Density` biểu diễn mật độ thay vì số mẫu. Với `common_norm=False`, mỗi nhóm được chuẩn hóa riêng nên diện tích dưới đường cong của từng nhóm bằng `1`; nhờ vậy có thể so sánh hình dạng phân bố dù số mẫu mỗi nhóm khác nhau.\n" +
                        '• `hue="split"` kết hợp `fill=True` tô màu bán trong suốt dưới từng đường cong để chồng nhiều nhóm lên cùng một trục.',
                  why: "So sánh hình dạng phân bố của một cột số giữa các nhóm, kể cả khi số dòng trong mỗi nhóm khác nhau.",
                  dataMechanism:
                        'Với `common_norm=False`, `sns.kdeplot` ước lượng riêng đường mật độ cho hai nhóm `"tr"` (`[1.2, 1.5, 3.6]`) và `"va"` (`[2.1, 3.8, 3.9]`), chuẩn hóa diện tích mỗi đường bằng `1`, rồi tô mờ phần dưới đường.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9],\n' +
                        '    "split": ["tr", "tr", "va", "tr", "va", "va"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.kdeplot(data=df, x="dur", hue="split", fill=True, common_norm=False, ax=ax)',
                  exampleOutput:
                        'Hiển thị 2 đường cong mật độ tô màu mờ trên trục `Density`: nhóm `"tr"` đạt đỉnh thấp hơn quanh ~`1.5`, nhóm `"va"` đạt đỉnh cao hơn quanh ~`3.8`.',
                  exampleImage: "./charts/u-5-1-1c.png",
                  beginnerGotcha:
                        'Không truyền cột chuỗi chữ (như `"dog"`, `"car"`) vào `kdeplot` vì hàm cần các giá trị số để ước lượng đường mật độ.',
                  advancedNote:
                        "Đường KDE được làm mượt nên hai đầu có thể tràn nhẹ ra ngoài phạm vi dữ liệu. `cut=0` giới hạn phần đường cong được vẽ ở biên dữ liệu.",
                  realWorldLink:
                        "So sánh hình dạng phân bố của một cột số giữa các nhóm dữ liệu.",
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
                  signature:
                        'sns.boxplot(data=df, x="cls", y="dur", hue="split")',
                  meaning:
                        "Khi muốn xem độ trải rộng của một **cột số `y`** theo từng **nhãn nhóm `x`** mà không bị vài giá trị cực đại kéo lệch nhận xét, ta dùng **`sns.boxplot`** (**biểu đồ hộp**):\n" +
                        "• **Vạch ngang giữa hộp = trung vị (median):** giá trị nằm chính giữa khi sắp dữ liệu tăng dần.\n" +
                        "• **Cạnh dưới và cạnh trên của hộp = Q1 (phân vị 25%) và Q3 (phân vị 75%):** chiều cao hộp là **IQR = Q3 - Q1**, chứa 50% dữ liệu nằm ở vùng giữa.\n" +
                        "• **Hai râu (whiskers) & ngoại lệ (outlier):** hai râu kéo tới điểm dữ liệu xa nhất còn nằm trong ngưỡng `1.5 × IQR` tính từ mép hộp; các **chấm tròn rời** vượt quá râu là **điểm ngoại lệ**.",
                  why: "So sánh trung vị, độ trải rộng và các điểm nằm xa phần lớn dữ liệu giữa nhiều nhóm.",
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
                        'Khác `countplot` (chỉ nhận `x` hoặc `y`), `boxplot` thường nhận cả `x` (nhóm) và `y` (cột số); có thể thêm `hue="split"` để tách các hộp màu kề nhau.',
                  realWorldLink:
                        "Dùng để phát hiện nhóm có độ trải rộng khác thường hoặc có giá trị nằm xa phần lớn dữ liệu.",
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
                  signature: 'sns.barplot(data=df, x="cls", y="dur")',
                  meaning:
                        "• `sns.barplot(data=df, x=..., y=...)`: với mỗi nhãn ở `x`, hàm tính **giá trị trung bình (mean)** của cột số `y` làm chiều cao thanh.\n" +
                        "• **So với `sns.countplot`:** `countplot` chỉ nhận 1 trục (`x` hoặc `y`) để **đếm số dòng**, còn `barplot` cần cả `x` (nhóm) và `y` (cột số) để **tính trung bình** theo nhóm.",
                  why: "Tóm tắt và so sánh giá trị trung bình của một cột số giữa các nhóm.",
                  dataMechanism:
                        'Với `"dog"` (`[2.0, 2.2, 2.4, 9.0]`), trung bình là `3.9`; với `"car"` (`[2.5, 2.7]`), trung bình là `2.6`. `sns.barplot` vẽ mỗi trung bình thành chiều cao của một cột.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "dog", "dog", "car", "car"],\n' +
                        '    "dur": [2.0, 2.2, 2.4, 9.0, 2.5, 2.7],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.barplot(data=df, x="cls", y="dur", ax=ax)\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        'Hiển thị cột `"dog"` cao `3.9` và cột `"car"` cao `2.6`; mỗi chiều cao là trung bình của các giá trị `dur` thuộc nhãn đó.',
                  exampleImage: "./charts/u-5-1-2c.png",
                  beginnerGotcha:
                        "Đừng nhầm `barplot` với `countplot`: một cột barplot biểu diễn trung bình của `y`, còn countplot biểu diễn số dòng.",
                  advancedNote:
                        'Seaborn có thể thêm error bar để biểu diễn độ không chắc chắn hoặc độ phân tán. Ví dụ, `errorbar="sd"` biểu diễn một độ lệch chuẩn quanh trung bình; đó là phần mở rộng, không nằm trong ví dụ cơ bản này.',
                  realWorldLink:
                        "So sánh giá trị trung bình của một phép đo giữa các nhóm dữ liệu.",
            },
            {
                  id: "u-5-1-2b",
                  unitCode: "5.1.4",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Mối liên hệ giữa hai biến số: sns.scatterplot",
                  signature:
                        'sns.scatterplot(data=df, x="hours", y="score", hue="group")',
                  meaning:
                        "Khi muốn kiểm tra **hai biến số có liên hệ với nhau ra sao** (cùng tăng, cùng giảm hay tụ thành cụm), ta dùng **`sns.scatterplot(data=df, x=..., y=..., hue=...)`** (**biểu đồ phân tán**).\n" +
                        "• Mỗi hàng trong `DataFrame` được vẽ thành **một điểm rời rạc** tại tọa độ `(x, y)` mà không nối dây.\n" +
                        "• Thêm `hue=` để tô màu điểm theo phân nhóm, giúp phát hiện các cụm riêng biệt hoặc điểm lạc đàn.",
                  why: "Quan sát hai cột số có cùng tăng, cùng giảm hoặc tạo thành các cụm riêng hay không.",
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
                        "Nếu nhiều hàng có cùng tọa độ, các điểm có thể chồng lên nhau nên số điểm nhìn thấy ít hơn số hàng.",
                  advancedNote:
                        "Khi các điểm chồng lấp, có thể dùng `alpha=0.4` để làm chúng trong suốt hơn và dễ thấy vùng tập trung.",
                  realWorldLink:
                        "Khảo sát mối liên hệ giữa hai cột số, chẳng hạn số giờ học và điểm số.",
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
                  signature:
                        'sns.lineplot(data=df, x="step", y="value", hue="group")',
                  meaning:
                        '• `sns.lineplot(data=df, x=..., y=...)` (**biểu đồ đường**): sắp xếp dữ liệu theo `x` rồi nối các điểm bằng đoạn thẳng; `marker="o"` thêm chấm tại mỗi điểm, còn `hue=` tạo các đường riêng theo nhóm.\n' +
                        "• Nếu nhiều hàng có cùng `x`, `lineplot` mặc định lấy trung bình các giá trị `y` tại mốc đó. Vùng bóng mờ mặc định biểu diễn khoảng tin cậy bootstrap 95% của trung bình ước lượng, không phải khoảng chứa 95% dữ liệu thô.",
                  why: "Dùng khi các giá trị trên trục `x` có thứ tự tự nhiên, chẳng hạn ngày hoặc tuần, để theo dõi một phép đo thay đổi theo thứ tự đó.",
                  dataMechanism:
                        '`df` có 3 phép đo tại mỗi `step` (`1..4`) cho hai nhóm `"A"` và `"B"`. `sns.lineplot(..., hue="group", marker="o", ax=ax)` lấy trung bình tại từng `(step, group)`, sắp xếp theo `step` rồi nối các điểm (`"A"`: `0.90 → 0.62 → 0.40 → 0.28`; `"B"`: `0.96 → 0.72 → 0.54 → 0.46`).',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "step": [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4] * 2,\n' +
                        '    "value": [\n' +
                        "        0.95, 0.90, 0.85, 0.68, 0.62, 0.56, 0.44, 0.40, 0.36, 0.32, 0.28, 0.24,\n" +
                        "        1.02, 0.96, 0.90, 0.78, 0.72, 0.66, 0.60, 0.54, 0.48, 0.52, 0.46, 0.40,\n" +
                        "    ],\n" +
                        '    "group": ["A"] * 12 + ["B"] * 12,\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.lineplot(data=df, x="step", y="value", hue="group", marker="o", ax=ax)\n' +
                        "fig.tight_layout()",
                  exampleOutput:
                        'Hiển thị 2 đường màu theo `hue="group"` (`"A"` và `"B"`) có chấm tại giá trị trung bình ở mỗi `step 1 → 4`, bao quanh bởi vùng bóng mờ khoảng tin cậy 95% từ 3 phép đo tại từng mốc.',
                  exampleImage: "./charts/u-5-1-2d.png",
                  beginnerGotcha:
                        "Không dùng `lineplot` khi trục `x` không mang ý nghĩa thứ tự/tiến trình (vd chiều cao của các người khác nhau) vì việc nối dây giữa cá thể rời rạc tạo đường zíc-zắc gây hiểu nhầm.",
                  realWorldLink:
                        "Theo dõi một phép đo thay đổi theo thời gian hoặc theo các mốc có thứ tự.",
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
                        'sns.heatmap(cm_decimal, annot=True, fmt=".2f", cmap="Greens", cbar=True, ax=axes[1])',
                  meaning:
                        "`sns.heatmap(...)` tô màu từng ô của một bảng số 2 chiều: ô có giá trị khác nhau sẽ có màu khác nhau. Hàm nhận trực tiếp mảng NumPy 2D hoặc `DataFrame` chứa số.\n" +
                        '• `cmap="Greens"` hoặc `"Blues"` chọn dải màu chuyển từ nhạt sang đậm; `cbar=True` hiện thanh chú giải màu bên cạnh hình.\n' +
                        '• `annot=True` in giá trị số vào giữa mỗi ô. `fmt="d"` hiển thị số nguyên, còn `fmt=".2f"` hiển thị số thực với hai chữ số thập phân.',
                  why: "Màu giúp nhận ra nhanh ô nào có giá trị lớn hoặc nhỏ; chữ trong ô cho biết chính xác con số.",
                  dataMechanism:
                        'Ô trái `axes[0]` nhận bảng số nguyên `cm_counts` và định dạng bằng `fmt="d"` trên bảng màu `"Blues"`; ô phải `axes[1]` nhận bảng số thực `cm_decimal` và định dạng 2 chữ số thập phân bằng `fmt=".2f"` trên bảng màu `"Greens"`. Cả hai ô bật `cbar=True` để hiện thanh chú giải màu.',
                  exampleFromNotebook:
                        "import numpy as np, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "cm_counts = np.array([[45, 5], [6, 34]])\n" +
                        "cm_decimal = np.array([[0.90, 0.10], [0.15, 0.85]])\n" +
                        "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\n" +
                        'sns.heatmap(cm_counts, annot=True, fmt="d", cmap="Blues", cbar=True, ax=axes[0])\n' +
                        'sns.heatmap(cm_decimal, annot=True, fmt=".2f", cmap="Greens", cbar=True, ax=axes[1])\n' +
                        "axes[0].set_title('Counts (fmt=\"d\")')\n" +
                        "axes[1].set_title('Decimals (fmt=\".2f\")')\n" +
                        "fig.tight_layout()",
                  exampleOutput:
                        '• Ô trái (`axes[0]`): lưới 2×2 sắc xanh dương in số nguyên `"45"`, `"5"`, `"6"`, `"34"` kèm thanh màu `cbar` ở cạnh phải.\n' +
                        '• Ô phải (`axes[1]`): lưới 2×2 sắc xanh lá in số thực `"0.90"`, `"0.10"`, `"0.15"`, `"0.85"` kèm thanh màu `cbar` từ `0.1` đến `0.9`.',
                  exampleImage: "./charts/u-5-1-3.png",
                  beginnerGotcha:
                        'Giữ `fmt="d"` trên bảng số thực (như `cm_decimal`) gây `ValueError: Unknown format code \'d\' for object of type \'float\'`. Dùng `fmt="d"` cho số nguyên và `fmt=".2f"` cho số thực.',
                  realWorldLink:
                        "Dùng bảng màu để rà so sánh nhanh các giá trị trong ma trận số 2 chiều.",
            },
            {
                  id: "u-5-1-4",
                  unitCode: "5.1.6",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  term: "Tách biểu đồ theo nhóm với Figure-level sns.relplot (col/row) vs Axes-level",
                  signature:
                        'sns.relplot(data=df, x="hours", y="score", hue="group", col="split", kind="scatter")',
                  meaning:
                        "• **Axes-level:** `scatterplot`, `histplot` và các hàm tương tự vẽ vào một ô `Axes` (có thể chỉ định bằng `ax=`). Khi muốn vẽ cùng kiểu biểu đồ ở nhiều ô theo nhóm, có thể dùng Figure-level thay vì tự tạo từng ô.\n" +
                        "• **Figure-level `sns.relplot`:** tự tạo một `Figure` gồm nhiều ô và trả về đối tượng `FacetGrid`, tức đối tượng quản lý lưới cùng các `Axes` bên trong nó.\n" +
                        '• `col="split"` tạo cột ô cạnh nhau, còn `row="split"` xếp các ô thành hàng theo giá trị trong cột. `kind="scatter"` chọn biểu đồ phân tán; trong ví dụ, `hue="group"` tô màu các nhóm và dùng chung một hộp chú thích.',
                  why: "Dựng cả lưới nhiều ô đồng bộ trục và một legend dùng chung chỉ bằng một lệnh.",
                  dataMechanism:
                        '`sns.relplot(data=df, x="hours", y="score", hue="group", col="split", kind="scatter")` tạo một `FacetGrid` gồm 1 hàng và 2 cột (`g.axes.shape == (1, 2)`), một ô cho mỗi giá trị trong `split`, cùng một hộp chú thích chung.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "hours": [1, 2, 4, 5, 1, 2, 4, 5],\n' +
                        '    "score": [52, 61, 78, 89, 50, 58, 74, 85],\n' +
                        '    "group": ["A", "A", "B", "B", "A", "A", "B", "B"],\n' +
                        '    "split": ["A"] * 4 + ["B"] * 4,\n' +
                        "})\n" +
                        "g = sns.relplot(\n" +
                        '    data=df, x="hours", y="score",\n' +
                        '    hue="group", col="split", kind="scatter",\n' +
                        ")\n" +
                        'print("Returned:", type(g).__name__, "| Grid:", g.axes.shape)',
                  exampleOutput:
                        "Returned: FacetGrid | Grid: (1, 2)\n" +
                        "\n" +
                        "Trên ảnh lưới 1×2:\n" +
                        '• Ô trái (`split = A`) và ô phải (`split = B`) dùng chung thang trục `(hours, score)`, mỗi ô hiển thị 4 điểm phân theo màu nhóm `"A"` và `"B"`.\n' +
                        "• Một hộp chú thích `group` dùng chung được đặt gọn ở bên ngoài phía phải.",
                  exampleImage: "./charts/u-5-1-4.png",
                  beginnerGotcha:
                        "Không truyền `ax=` vào `relplot`: đây là hàm Figure-level tự tạo cả lưới, khác với `scatterplot` có thể vẽ vào một `Axes` cụ thể. Muốn ghép nhiều loại biểu đồ trong `plt.subplots`, hãy dùng các hàm Axes-level.",
                  advancedNote:
                        "Các họ Figure-level khác được dành cho phần mở rộng: `displot` tạo lưới histogram/KDE, còn `catplot` tạo lưới biểu đồ phân loại. `sns.pairplot` là công cụ mở rộng để xem nhiều cặp cột số cùng lúc; chúng không được minh họa trong thẻ này.",
                  realWorldLink:
                        "Dùng `relplot` khi muốn tạo nhanh các ô biểu đồ cùng kiểu, mỗi ô ứng với một nhóm dữ liệu.",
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
                  assesses: ["u-5-1-1"],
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
                  assesses: ["u-5-1-1", "u-5-1-1b", "u-5-1-1c"],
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
                  assesses: ["u-5-1-3"],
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
                  assesses: ["u-5-1-2", "u-5-1-2c"],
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
                  assesses: ["u-5-1-2b", "u-5-1-2d"],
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
                  assesses: ["u-5-1-3"],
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
                  prompt: 'Khi dùng `sns.relplot` với `col="split"`, phát biểu nào sau đây là đúng?',
                  options: [
                        "Có thể truyền `ax=axes[0]` để nhét trực tiếp vào ô con của `plt.subplots` giống `scatterplot`",
                        "Hàm trả về `FacetGrid` quản lý lưới ô và tạo một cột biểu đồ cho mỗi giá trị khác nhau của `split`",
                        "`sns.heatmap` là hàm Figure-level nên bắt buộc dùng `col=` thay vì `ax=`",
                        "Tham số `col=` tô màu các nhóm trong cùng một ô, giống như `hue=`",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`sns.relplot` tự tạo `Figure`/`FacetGrid`; `col="split"` tạo một cột ô cho mỗi giá trị của `split`. Khác với `scatterplot`, nó không vẽ vào một `Axes` được truyền qua `ax=`.',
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
                  assesses: ["u-5-1-1"],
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
                  assesses: ["u-5-1-1b"],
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
                  assesses: ["u-5-1-3"],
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
                  assesses: ["u-5-1-2"],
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
                  assesses: ["u-5-1-0", "u-5-1-2b"],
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
                  choices: ["scatterplot", "data", "lineplot", "barplot", "df"],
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
                  choices: ["relplot", "col", "row", "ax"],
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
                  assesses: ["u-5-1-1"],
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
