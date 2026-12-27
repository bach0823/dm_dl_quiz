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
                  subtitle: "Long/Wide form, countplot, tham số data/x/y/hue/ax, histplot, barplot/boxplot, scatterplot/lineplot, heatmap và relplot chia ô.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-5-1-0",
                  unitCode: "5.1.1",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Tư duy Long-Form vs Wide-Form DataFrame",
                  signature:
                        "long: one row per measurement | wide: groups become columns",
                  meaning:
                        "• Long-form đặt mỗi quan sát ở một hàng và mỗi biến ở một cột.\n" +
                        "• Dạng wide-form trải các giá trị của một biến thành nhiều cột; mỗi hàng gom các phép đo của một đối tượng.\n" +
                        "• Hai dạng có thể biểu diễn cùng dữ liệu; long-form giúp chọn biến rõ ràng khi vẽ với Seaborn.",
                  why: "Chọn cách sắp bảng phù hợp để mỗi phép đo và nhóm dữ liệu dễ nhận ra.",
                  dataMechanism:
                        "Mẫu 1 có hai phép đo: dạng long lưu chúng thành hai hàng (`period`, `score`), còn dạng wide đặt hai điểm số vào cột `before` và `after` trên cùng hàng.",
                  exampleFromNotebook:
                        "import pandas as pd\n" +
                        'long = pd.DataFrame({"sample": [1, 1, 2, 2], "period": ["before", "after", "before", "after"], "score": [5, 7, 6, 9]})\n' +
                        'wide = pd.DataFrame({"sample": [1, 2], "before": [5, 6], "after": [7, 9]})\n' +
                        'print("Long columns:", list(long.columns), "| rows:", len(long))\n' +
                        'print("Wide columns:", list(wide.columns), "| rows:", len(wide))',
                  exampleOutput:
                        "Long columns: ['sample', 'period', 'score'] | rows: 4\n" +
                        "Wide columns: ['sample', 'before', 'after'] | rows: 2",
                  beginnerGotcha:
                        "Long-form và wide-form là hai cách bố trí bảng, không phải hai loại dữ liệu khác nhau.",
                  advancedNote:
                        "Một số hàm Seaborn cũng nhận wide-form, nhưng long-form thường thuận tiện hơn khi cần chỉ rõ tên biến trên từng trục.",
                  realWorldLink:
                        "Nhận ra dạng bảng giúp chọn cột và nhóm dữ liệu phù hợp trước khi trực quan hóa.",
            },
            {
                  id: "u-5-1-1",
                  unitCode: "5.1.2",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Đếm tần suất danh mục: sns.countplot (x hoặc y, hue, palette)",
                  signature:
                        'sns.countplot(data=df, x="cls", hue="cls", palette="Set2", legend=False, ax=axes[0])',
                  meaning:
                        "• `sns.countplot(...)` đếm số hàng của mỗi nhãn rời rạc trong bảng `data=df`, hoặc từng cặp nhãn khi có `hue`.\n" +
                        "• Chọn `x=` để vẽ cột đứng hoặc `y=` để vẽ cột ngang; hàm tự đếm nên chỉ chọn một trục.\n" +
                        '• `hue=` chia màu theo nhóm; `palette="Set2"` chọn màu phân biệt; `legend=False` ẩn chú giải lặp; `ax=ax` vẽ vào ô `ax`.',
                  why: "So sánh nhanh số lượng của từng nhãn hoặc giữa các nhóm màu.",
                  dataMechanism:
                        'Trong bảng có hai hàng `"dog"`, một `"siren"` và một `"car"`; `countplot` vẽ các số đếm đó, còn `hue="cls"` tô mỗi nhãn bằng màu riêng.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "cls": ["dog", "dog", "siren", "car"],\n' +
                        '    "split": ["tr", "va", "tr", "tr"],\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.countplot(data=df, x="cls", hue="cls", palette="Set2", legend=False, ax=ax)\n' +
                        'print("Rows:", len(df))',
                  exampleOutput: "Rows: 4",
                  exampleImage: "./charts/u-5-1-1.png",
                  beginnerGotcha:
                        "`countplot` tự đếm số hàng nên chỉ nhận `x=` hoặc `y=`; không truyền cả hai cùng lúc.",
                  advancedNote:
                        "Từ Seaborn 0.13+, truyền `palette=` nên đi kèm `hue=`; khi `hue` trùng cột danh mục, `legend=False` ẩn chú giải bị lặp.",
                  realWorldLink:
                        "Dùng để kiểm tra nhãn nào xuất hiện nhiều hoặc ít trong một bảng dữ liệu.",
            },
            {
                  id: "u-5-1-0b",
                  unitCode: "5.1.3",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Tham số chung Seaborn: data, x/y, hue, ax & legend",
                  signature:
                        'sns.<plot>(data=df, x="kind", y="value", hue="group", ax=ax, legend=False)',
                  meaning:
                        "• `data=` chọn bảng; `x=` và `y=` đặt tên cột cho trục ngang và dọc.\n" +
                        "• `hue=` chia dữ liệu thành nhóm màu; `legend` là chú giải cho biết mỗi màu ứng với nhóm nào.\n" +
                        "• `ax=` chọn ô vẽ; `legend=False` ẩn chú giải mà không xóa dữ liệu hay màu nhóm.",
                  why: "Các tham số này cho biết Seaborn lấy dữ liệu nào, đặt biến ở đâu và vẽ vào ô nào.",
                  dataMechanism:
                        'Bảng có hai hàng `"dog"` và một `"car"`; `countplot` đếm chúng, tô màu theo `split` và vẽ vào `ax`. Lệnh `print` xác nhận bảng có 3 hàng và Figure có một Axes.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"kind": ["dog", "dog", "car"], "split": ["A", "B", "A"]})\n' +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.countplot(data=df, x="kind", hue="split", legend=False, ax=ax)\n' +
                        'print("Rows:", len(df), "| Axes:", len(fig.axes))',
                  exampleOutput: "Rows: 3 | Axes: 1",
                  beginnerGotcha:
                        '`x=`, `y=` và `hue=` nhận tên cột như `"kind"`, không nhận giá trị bên trong cột như `"dog"`.',
                  realWorldLink:
                        "Dùng các tham số này để ánh xạ cột dữ liệu vào trục, màu nhóm và đúng ô của biểu đồ.",
            },
            {
                  id: "u-5-1-1b",
                  unitCode: "5.1.4",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Phân bố biến số liên tục: sns.histplot",
                  signature: 'sns.histplot(data=df, x="duration", bins=10)',
                  meaning:
                        "• `sns.histplot(...)` chia dải giá trị số thành các khoảng (`bins`) rồi đếm số quan sát trong từng khoảng.\n" +
                        "• Các cột sát nhau biểu diễn những khoảng liền kề; đây là cách xem phân bố số liên tục thay vì đếm từng nhãn riêng như `countplot`.",
                  why: "Khi kiểm tra dữ liệu âm thanh hoặc thu nhập, bạn cần biết đa số mẫu tập trung ở khoảng giá trị nào, phân bố bị lệch trái/phải hay có khoảng trống bất thường.",
                  dataMechanism:
                        '`sns.histplot(data=df, x="dur", bins=2, ax=ax)` lấy phạm vi `[1.2, 3.9]`, chia thành 2 khoảng bằng nhau (`[1.2, 2.55)` và `[2.55, 3.9]`) → mỗi khoảng chứa 3 giá trị nên cả 2 cột đều cao `3`.',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"dur": [1.2, 1.5, 2.1, 3.6, 3.8, 3.9]})\n' +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.histplot(data=df, x="dur", bins=2, ax=ax)\n' +
                        'print("Samples:", len(df))',
                  exampleOutput: "Samples: 6",
                  exampleImage: "./charts/u-5-1-1b.png",
                  beginnerGotcha:
                        "Số `bins` làm thay đổi cách gom dữ liệu: quá ít khoảng che mất chi tiết, quá nhiều khoảng khiến biểu đồ khó đọc.",
                  realWorldLink:
                        "Dùng để xem các giá trị của một cột số tập trung ở khoảng nào, chẳng hạn thời lượng hoặc độ tuổi.",
            },

            {
                  id: "u-5-1-2",
                  unitCode: "5.1.5",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Phân bố theo nhóm & Ngoại lệ: sns.boxplot",
                  signature:
                        'sns.boxplot(data=df, x="cls", y="dur", hue="split")',
                  meaning:
                        "• `sns.boxplot` tóm tắt một cột số theo từng nhóm để so sánh độ trải rộng và điểm khác thường.\n" +
                        "• Vạch giữa là trung vị; hộp kéo từ Q1 (phân vị 25%) tới Q3 (phân vị 75%), chứa nửa dữ liệu ở giữa.\n" +
                        "• Râu vươn tới các điểm xa nhất trong ngưỡng `1.5 × IQR` (`IQR = Q3 - Q1`); điểm vượt ngưỡng hiện thành ngoại lệ.",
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
                        "fig.tight_layout()\n" +
                        'print("Rows:", len(df))',
                  exampleOutput: "Rows: 13",
                  exampleImage: "./charts/u-5-1-2.png",
                  beginnerGotcha:
                        'Khác `countplot` (chỉ nhận `x` hoặc `y`), `boxplot` thường nhận cả `x` (nhóm) và `y` (cột số); có thể thêm `hue="split"` để tách các hộp màu kề nhau.',
                  realWorldLink:
                        "Dùng để phát hiện nhóm có độ trải rộng khác thường hoặc có giá trị nằm xa phần lớn dữ liệu.",
            },
            {
                  id: "u-5-1-2c",
                  unitCode: "5.1.6",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "So sánh trung bình các nhóm: sns.barplot vs countplot",
                  signature: 'sns.barplot(data=df, x="cls", y="dur")',
                  meaning:
                        "• `sns.barplot` nhóm các hàng theo nhãn `x`, rồi dùng trung bình (`mean`: tổng chia cho số giá trị) của cột số `y` làm chiều cao thanh.\n" +
                        "• Khác `countplot`, barplot cần cả `x` và `y`: nó tóm tắt giá trị số, không đếm số hàng.",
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
                        "fig.tight_layout()\n" +
                        'print("Rows:", len(df))',
                  exampleOutput: "Rows: 6",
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
                  unitCode: "5.1.7",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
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
                        'sns.scatterplot(data=df, x="hours", y="score", hue="group", ax=ax)\n' +
                        'print("Rows:", len(df))',
                  exampleOutput: "Rows: 4",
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
                  unitCode: "5.1.8",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
                  term: "Theo dõi tiến trình theo thứ tự: sns.lineplot",
                  signature:
                        'sns.lineplot(data=df, x="step", y="value", hue="group")',
                  meaning:
                        '• `sns.lineplot` sắp xếp các điểm theo `x` rồi nối chúng; `marker="o"` hiện từng điểm và `hue=` tạo một đường cho mỗi nhóm.\n' +
                        "• Khi cùng một nhóm có nhiều hàng tại một mốc `x`, hàm mặc định gộp chúng bằng trung bình `y` trước khi vẽ.",
                  why: "Dùng khi các giá trị trên trục `x` có thứ tự tự nhiên, chẳng hạn ngày hoặc tuần, để theo dõi một phép đo thay đổi theo thứ tự đó.",
                  dataMechanism:
                        '`df` có một phép đo tại mỗi `step` cho hai nhóm. `lineplot` sắp xếp mỗi nhóm theo `step` rồi nối lần lượt các giá trị (`"A"`: `0.90 → 0.62 → 0.40 → 0.28`; `"B"`: `0.96 → 0.72 → 0.54 → 0.46`).',
                  exampleFromNotebook:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "df = pd.DataFrame({\n" +
                        '    "step": [1, 2, 3, 4, 1, 2, 3, 4],\n' +
                        '    "value": [0.90, 0.62, 0.40, 0.28, 0.96, 0.72, 0.54, 0.46],\n' +
                        '    "group": ["A"] * 4 + ["B"] * 4,\n' +
                        "})\n" +
                        "fig, ax = plt.subplots(figsize=(5, 3))\n" +
                        'sns.lineplot(data=df, x="step", y="value", hue="group", marker="o", ax=ax)\n' +
                        "fig.tight_layout()\n" +
                        'print("Rows:", len(df))',
                  exampleOutput: "Rows: 8",
                  exampleImage: "./charts/u-5-1-2d.png",
                  beginnerGotcha:
                        "Không dùng `lineplot` khi trục `x` không mang ý nghĩa thứ tự/tiến trình (vd chiều cao của các người khác nhau) vì việc nối dây giữa cá thể rời rạc tạo đường zíc-zắc gây hiểu nhầm.",
                  realWorldLink:
                        "Theo dõi một phép đo thay đổi theo thời gian hoặc theo các mốc có thứ tự.",
            },
            {
                  id: "u-5-1-3",
                  unitCode: "5.1.9",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "core",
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
                        "fig.tight_layout()\n" +
                        'print("Shapes:", cm_counts.shape, cm_decimal.shape)',
                  exampleOutput: "Shapes: (2, 2) (2, 2)",
                  exampleImage: "./charts/u-5-1-3.png",
                  beginnerGotcha:
                        'Giữ `fmt="d"` trên bảng số thực (như `cm_decimal`) gây `ValueError: Unknown format code \'d\' for object of type \'float\'`. Dùng `fmt="d"` cho số nguyên và `fmt=".2f"` cho số thực.',
                  realWorldLink:
                        "Dùng bảng màu để rà so sánh nhanh các giá trị trong ma trận số 2 chiều.",
            },
            {
                  id: "u-5-1-1c",
                  unitCode: "5.1.10",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "later",
                  term: "[Mở rộng] Đường mật độ mượt nhiều nhóm: sns.kdeplot",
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
                        'sns.kdeplot(data=df, x="dur", hue="split", fill=True, common_norm=False, ax=ax)\n' +
                        'print("Samples:", len(df))',
                  exampleOutput: "Samples: 6",
                  exampleImage: "./charts/u-5-1-1c.png",
                  beginnerGotcha:
                        'Không truyền cột chuỗi chữ (như `"dog"`, `"car"`) vào `kdeplot` vì hàm cần các giá trị số để ước lượng đường mật độ.',
                  advancedNote:
                        "Đường KDE được làm mượt nên hai đầu có thể tràn nhẹ ra ngoài phạm vi dữ liệu. `cut=0` giới hạn phần đường cong được vẽ ở biên dữ liệu.",
                  realWorldLink:
                        "So sánh hình dạng phân bố của một cột số giữa các nhóm dữ liệu.",
            },
            {
                  id: "u-5-1-4",
                  unitCode: "5.1.11",
                  stageOrder: 5,
                  lessonGroup: "5.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  tier: "later",
                  term: "[Mở rộng] Tách biểu đồ theo nhóm với Figure-level sns.relplot (col/row) vs Axes-level",
                  signature:
                        'sns.relplot(data=df, x="hours", y="score", col="split", row="group", kind="scatter")',
                  meaning:
                        "• Axes-level biểu đồ vẽ vào một ô `Axes`; Figure-level `sns.relplot` tự tạo một `Figure` gồm nhiều ô và trả về `FacetGrid` để quản lý chúng.\n" +
                        '• `col="split"` tạo ô theo cột; `row="group"` tạo ô theo hàng. Dùng cả hai sẽ chia lưới theo hai biến nhóm.\n' +
                        '• `kind="scatter"` chọn biểu đồ điểm; các ô dùng chung cách biểu diễn và thang trục.',
                  why: "Dựng cả lưới nhiều ô đồng bộ trục và một legend dùng chung chỉ bằng một lệnh.",
                  dataMechanism:
                        '`col="split"` tạo hai cột và `row="group"` tạo hai hàng; `g.axes.shape` là `(2, 2)`, với một ô cho mỗi cặp giá trị nhóm.',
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
                        '    col="split", row="group", kind="scatter",\n' +
                        ")\n" +
                        'print("Returned:", type(g).__name__, "| Grid:", g.axes.shape)',
                  exampleOutput: "Returned: FacetGrid | Grid: (2, 2)",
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
                  id: "q-5-1-0a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-0"],
                  assesses: ["u-5-1-0"],
                  prompt: "Hai bảng biểu diễn nhiệt độ và độ ẩm của một trạm. Cách mô tả nào phân biệt đúng long-form với wide-form?",
                  codeSnippet:
                        "import pandas as pd\n" +
                        'long = pd.DataFrame({"station": ["A", "A"], "measure": ["temp", "humidity"], "value": [18, 65]})\n' +
                        'wide = pd.DataFrame({"station": ["A"], "temp": [18], "humidity": [65]})',
                  options: [
                        "Long-form có một hàng cho mỗi phép đo với tên phép đo và giá trị ở các cột; wide-form trải các phép đo thành cột riêng.",
                        "Long-form có một hàng cho mỗi trạm; wide-form có một hàng cho mỗi phép đo.",
                        "Long-form được nhận ra vì cột dữ liệu là số; wide-form vì cột dữ liệu là chữ.",
                        "Long-form đặt tên phép đo thành cột; wide-form đặt tên phép đo thành giá trị trong một cột chung.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Trong bảng long, mỗi phép đo chiếm một hàng và loại phép đo nằm trong cột `measure`; bảng wide đặt mỗi loại phép đo thành một cột. Khác biệt nằm ở cách bố trí, không phải kiểu dữ liệu hay số hàng.",
            },
            {
                  id: "q-5-1-0-observations",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-0"],
                  assesses: ["u-5-1-0"],
                  prompt: "Một bảng ghi mỗi lần nghe thử trên một thiết bị thành một hàng. Hai hàng đầu có cùng `clip` nhưng khác `device`. Kết luận nào hợp lý về các hàng đó?",
                  codeSnippet:
                        "import pandas as pd\n" +
                        'listening = pd.DataFrame({"clip": ["rain", "rain", "bell"], "device": ["phone", "speaker", "phone"], "loudness": [32, 28, 41]})\n' +
                        'print("Rows:", len(listening))',
                  options: [
                        "Có ba phép đo; hai hàng đầu vẫn là hai quan sát vì chúng ứng với thiết bị khác nhau.",
                        "Có hai phép đo vì hai hàng đầu dùng cùng một `clip`.",
                        "Hai hàng đầu là bản sao nên một hàng cần bỏ, dù `device` khác nhau.",
                        "Long-form có một hàng cho mỗi clip; các thiết bị phải trải thành các cột riêng.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Long-form lưu từng phép đo thành một hàng. Cùng `clip` không làm hai hàng thành bản sao khi `device` khác nhau và tạo ra hai phép đo riêng.",
            },
            {
                  id: "q-5-1-0b-mapping",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-0b", "u-5-1-1"],
                  assesses: ["u-5-1-0b"],
                  prompt: "Trong lời gọi dưới đây, cách hiểu nào đúng về `x`, `hue` và `ax`?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"kind": ["tea", "tea", "coffee"], "split": ["train", "valid", "train"]})\n' +
                        "fig, axes = plt.subplots(1, 2)\n" +
                        'sns.countplot(data=df, x="kind", hue="split", ax=axes[1], legend=False)\n' +
                        'print("Axes:", len(fig.axes))',
                  options: [
                        "`x` và `hue` là tên cột trong `df`; `ax` chọn Axes để vẽ biểu đồ.",
                        "`x` là một giá trị bên trong cột; `hue` chọn Axes còn `ax` chọn nhóm màu.",
                        "`x` chọn Axes; `hue` là cột số để tính trung bình còn `ax` là DataFrame.",
                        "`hue` là cột trên trục ngang; `x` chọn nhóm màu còn `ax` tạo Figure riêng.",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`data=df` cung cấp bảng, `x="kind"` và `hue="split"` tham chiếu tới tên cột, còn `ax=axes[1]` chọn ô vẽ đã tạo. `legend=False` ẩn chú giải mà không bỏ nhóm màu.',
            },
            {
                  id: "q-5-1-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 7,
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-0", "u-5-1-1", "u-5-1-0b"],
                  assesses: ["u-5-1-1"],
                  prompt: "Một người muốn đếm số dòng theo `kind` nhưng truyền cả `x` lẫn `y` vào `countplot`. Cách sửa nào vẫn đếm dòng theo danh mục `kind`?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns\n" +
                        'df = pd.DataFrame({"kind": ["maple", "maple"], "count": [7, 9]})\n' +
                        'sns.countplot(data=df, x="kind", y="count")',
                  options: [
                        'Giữ `x="kind"` và bỏ `y="count"` khỏi lời gọi `countplot`.',
                        'Đổi thành `sns.countplot(data=df, y="count")` vì cột số nên đặt ở trục dọc.',
                        'Giữ `x="kind"` và chuyển `count` thành `hue` để tách màu theo từng giá trị.',
                        'Đổi thành `sns.countplot(data=df, x="count")` để đếm các giá trị trong cột `count`.',
                  ],
                  correctIndex: 0,
                  explanation:
                        '`countplot` tự đếm hàng theo một cột danh mục; để đếm theo `kind`, giữ `x="kind"` và không truyền thêm `y`.',
            },
            {
                  id: "q-5-1-1b-a",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1b", "u-5-1-1c"],
                  assesses: ["u-5-1-1c"],
                  prompt: 'Một KDE dùng `hue="set"` và `common_norm=False`. Phát biểu nào mô tả đúng điều được chuẩn hóa?',
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"width": [1.0, 1.4, 1.8, 2.1, 3.0, 3.4, 3.8], "set": ["A", "A", "A", "A", "B", "B", "B"]})\n' +
                        "fig, ax = plt.subplots()\n" +
                        'sns.kdeplot(data=df, x="width", hue="set", common_norm=False, ax=ax)',
                  options: [
                        "Mỗi nhóm được chuẩn hóa riêng; diện tích dưới từng đường mật độ bằng 1.",
                        "Mỗi đường có diện tích bằng số hàng của nhóm đó.",
                        "Các nhóm được gộp thành một đường nên không thể so sánh riêng hình dạng.",
                        "Đường biểu diễn số lần xuất hiện của từng nhãn chữ thay vì phân bố của cột số.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "KDE ước lượng mật độ từ cột số `width`. Với `common_norm=False`, từng nhóm `set` được chuẩn hóa riêng nên diện tích mỗi đường bằng 1, không phải số mẫu trong nhóm.",
            },
            {
                  id: "q-5-1-1b-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-1b", "u-5-1-1"],
                  assesses: ["u-5-1-1b"],
                  prompt: "Đoạn vẽ `delay` thành 3 khoảng cho biết điều gì về số mẫu và các cột?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"delay": [2, 4, 4, 7, 10, 12]})\n' +
                        "fig, ax = plt.subplots()\n" +
                        'sns.histplot(data=df, x="delay", bins=3, ax=ax)\n' +
                        'print("Rows:", len(df))',
                  options: [
                        "Có 3 khoảng; chiều cao mỗi cột đếm số mẫu trong khoảng đó, còn tổng số mẫu vẫn là 6.",
                        "Biểu đồ dùng ba hàng đầu vì `bins=3` giới hạn số hàng được vẽ.",
                        "Mỗi giá trị `delay` riêng biệt tạo một cột, bất kể `bins=3`.",
                        "Mỗi cột có chiều cao là trung bình `delay` trong khoảng thay vì số mẫu.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`bins=3` chia dải giá trị số thành ba khoảng. `histplot` đếm các hàng rơi vào từng khoảng; đặt số khoảng không loại bỏ hàng khỏi dữ liệu.",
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
                  prompt: 'Vì sao `sns.heatmap(cm_norm, annot=True, fmt="d")` không thể định dạng đúng các tỷ lệ thập phân trong `cm_norm`?',
                  codeSnippet:
                        "import numpy as np, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "cm_norm = np.array([[0.75, 0.25], [0.40, 0.60]])\n" +
                        "fig, ax = plt.subplots()\n" +
                        'sns.heatmap(cm_norm, annot=True, fmt="d", ax=ax)',
                  options: [
                        "Mảng NumPy 2D không hỗ trợ ghi nhãn bằng `annot=True`; cần đổi sang DataFrame.",
                        '`fmt="d"` yêu cầu số nguyên, còn các giá trị trong `cm_norm` là số thực.',
                        "`heatmap` cần ma trận vuông để ghi nhãn số vào từng ô.",
                        "Thiếu `cmap=`, nên hàm không biết cách chuyển số thành màu.",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`fmt="d"` là định dạng số nguyên. Ma trận chứa `float`, nên định dạng đó không khớp kiểu giá trị; dùng `fmt=".2f"` để hiển thị hai chữ số thập phân.',
            },
            {
                  id: "q-5-1-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: [
                        "u-5-1-0",
                        "u-5-1-1",
                        "u-5-1-0b",
                        "u-5-1-2",
                        "u-5-1-2c",
                  ],
                  assesses: ["u-5-1-2", "u-5-1-2c"],
                  prompt: "Chọn tất cả phát biểu đúng về `sns.boxplot` và `sns.barplot`:",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"group": ["A", "A", "A", "B", "B"], "score": [2, 4, 9, 5, 7]})\n' +
                        "fig, axes = plt.subplots(1, 2)\n" +
                        'sns.boxplot(data=df, x="group", y="score", ax=axes[0])\n' +
                        'sns.barplot(data=df, x="group", y="score", ax=axes[1])',
                  options: [
                        "`sns.boxplot` tóm tắt phân bố bằng trung vị, Q1, Q3 và các điểm nằm ngoài râu.",
                        "`sns.barplot` dùng số hàng trong mỗi nhóm làm chiều cao thanh.",
                        "`sns.boxplot` đếm hàng theo danh mục giống `sns.countplot`.",
                        "`hue=` có thể chia nhóm bằng màu trên cả `boxplot` và `barplot`.",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 3],
                  explanation:
                        "`boxplot` tóm tắt phân bố bằng trung vị, Q1, Q3 và các điểm ngoại lệ; `barplot` dùng trung bình cột số theo nhóm. `hue=` có thể chia màu trên cả hai biểu đồ.",
            },
            {
                  id: "q-5-1-2b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-2b", "u-5-1-2d"],
                  assesses: ["u-5-1-2b", "u-5-1-2d"],
                  prompt: "Một bảng có chiều cao và cân nặng của nhiều người khác nhau; mỗi người là một phép đo riêng, không phải một mốc trong tiến trình. Nên chọn biểu đồ nào để xem quan hệ giữa hai cột?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'people = pd.DataFrame({"height_cm": [158, 171, 180], "mass_kg": [54, 68, 82]})\n' +
                        'weekly = pd.DataFrame({"week": [1, 2, 3], "avg_mass": [60, 61, 63]})\n' +
                        "fig, axes = plt.subplots(1, 2)\n" +
                        'sns.scatterplot(data=people, x="height_cm", y="mass_kg", ax=axes[0])\n' +
                        'sns.lineplot(data=weekly, x="week", y="avg_mass", marker="o", ax=axes[1])',
                  options: [
                        "`sns.scatterplot`, vì mỗi hàng là một điểm rời và không có thứ tự tiến trình cần nối.",
                        "`sns.lineplot`, vì cả hai cột là số nên cần sắp xếp chúng rồi nối thành đường.",
                        "`sns.barplot`, vì hai cột số được dùng làm hai nhóm để đếm hàng.",
                        "`sns.countplot`, vì mỗi người là một nhãn danh mục cần đếm.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`scatterplot` giữ từng điểm rời tại tọa độ `(x, y)` để quan sát quan hệ hoặc cụm; `lineplot` nối các điểm theo thứ tự có ý nghĩa như thời gian.",
            },
            {
                  id: "q-5-1-2c-mean",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "trace",
                  prerequisites: ["u-5-1-2c"],
                  assesses: ["u-5-1-2c"],
                  prompt: "Dựa vào lời gọi `barplot`, chiều cao thanh của mỗi `crew` là bao nhiêu?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"crew": ["A", "A", "A", "B"], "minutes": [2, 4, 9, 5]})\n' +
                        "fig, ax = plt.subplots()\n" +
                        'sns.barplot(data=df, x="crew", y="minutes", ax=ax)',
                  options: [
                        "Cả A và B đều có chiều cao 5 vì thanh biểu diễn trung bình `minutes` trong nhóm.",
                        "A cao 3 và B cao 1 vì thanh biểu diễn số hàng của mỗi nhóm.",
                        "A cao 15 và B cao 5 vì thanh biểu diễn tổng `minutes`.",
                        "A cao 4 và B cao 5 vì thanh biểu diễn trung vị của nhóm.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`barplot` dùng trung bình của `y` theo từng nhóm `x`: nhóm A có `(2 + 4 + 9) / 3 = 5`, nhóm B có `5 / 1 = 5`. Số hàng khác nhau không làm thanh biểu diễn số đếm.",
            },
            {
                  id: "q-5-1-2d-duplicate-x",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "trace",
                  prerequisites: ["u-5-1-2d"],
                  assesses: ["u-5-1-2d"],
                  prompt: "Đường `lineplot` đi qua các tọa độ nào sau khi xử lý những hàng có cùng `epoch`?",
                  codeSnippet:
                        "import pandas as pd, seaborn as sns, matplotlib.pyplot as plt\n" +
                        'df = pd.DataFrame({"epoch": [5, 3, 3], "loss": [5, 4, 8]})\n' +
                        "fig, ax = plt.subplots()\n" +
                        'sns.lineplot(data=df, x="epoch", y="loss", marker="o", ax=ax)',
                  options: [
                        "`(3, 6)` rồi `(5, 5)`: giá trị lặp ở epoch 3 được lấy trung bình và các điểm được sắp theo x.",
                        "`(5, 5)`, `(3, 4)`, `(3, 8)`: mỗi hàng tạo một điểm theo thứ tự bảng.",
                        "`(3, 12)` rồi `(5, 5)`: các giá trị loss cùng epoch được cộng lại.",
                        "`(3, 4)` rồi `(5, 5)`: ở epoch 3 chỉ hàng xuất hiện trước được dùng.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`lineplot` mặc định gộp các hàng trùng `x` bằng trung bình `y`: epoch 3 có `(4 + 8) / 2 = 6`. Các điểm sau đó được sắp theo `epoch` trước khi nối.",
            },
            {
                  id: "q-5-1-3-b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "confusable",
                  prerequisites: ["u-5-1-3"],
                  assesses: ["u-5-1-3"],
                  prompt: "Một heatmap có màu và thanh chú giải nhưng không có con số trong các ô. Cần đổi thiết lập nào để hiện giá trị?",
                  codeSnippet:
                        "import numpy as np, seaborn as sns, matplotlib.pyplot as plt\n" +
                        "counts = np.array([[8, 2], [3, 7]])\n" +
                        "fig, ax = plt.subplots()\n" +
                        'sns.heatmap(counts, annot=False, fmt="d", cmap="Blues", cbar=True, ax=ax)',
                  options: [
                        "Đặt `annot=True` để ghi giá trị vào từng ô.",
                        'Đặt `fmt="d"` để tự bật phần ghi số trong các ô.',
                        'Đặt `cmap="Blues"` để hiện các giá trị bên cạnh màu.',
                        "Đặt `cbar=False` để chuyển thanh chú giải thành chữ trong ô.",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`annot=True` bật chữ số bên trong từng ô. `fmt=` chỉ định cách định dạng số, `cmap=` chọn dải màu và `cbar=True` hiện thanh chú giải màu.",
            },
            {
                  id: "q-5-1-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-5-1-4"],
                  assesses: ["u-5-1-4"],
                  prompt: 'Khi dùng `sns.relplot` với `col="split"`, phát biểu nào sau đây là đúng?',
                  codeSnippet:
                        "import pandas as pd, seaborn as sns\n" +
                        'df = pd.DataFrame({"hours": [1, 2, 3, 1, 2, 3], "score": [50, 58, 65, 54, 62, 70], "split": ["A", "A", "A", "B", "B", "B"]})\n' +
                        'g = sns.relplot(data=df, x="hours", y="score", col="split", kind="scatter")\n' +
                        'print("Grid:", g.axes.shape)',
                  options: [
                        "`relplot` trả về một `FacetGrid` với một ô cho mỗi giá trị `split`; `col` chia ô theo cột.",
                        "`relplot` trả về một `Axes`; `col` chọn một `Axes` có sẵn trong `plt.subplots`.",
                        "`col` tạo màu khác nhau trong cùng một ô, còn `hue` mới chia biểu đồ thành nhiều ô.",
                        "Mỗi giá trị `split` tạo một Figure riêng chứ không thuộc cùng một lưới.",
                  ],
                  correctIndex: 0,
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
                  prerequisites: ["u-5-1-0", "u-5-1-1", "u-5-1-0b"],
                  assesses: ["u-5-1-1", "u-5-1-0b"],
                  prompt: "Vẽ thanh ngang đếm số lần mỗi loài xuất hiện và tách màu theo phần dữ liệu:",
                  codeTemplate:
                        'sns.___BLANK___(data=clips, y="species", ___BLANK___="partition")',
                  answer: "countplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "countplot",
                              hint: "Hàm này tự đếm các hàng theo nhãn danh mục.",
                        },
                        {
                              id: "b2",
                              answer: "hue",
                              hint: "Tham số chia màu theo một cột nhóm.",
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
                  hint: "Chọn hàm đếm danh mục và tham số nhóm màu.",
                  explanation:
                        '`countplot` tự đếm hàng theo `species`; `y=` đặt danh mục trên trục dọc để thanh nằm ngang, còn `hue="partition"` chia màu theo nhóm.',
            },
            {
                  id: "fb-5-1-1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-1b"],
                  assesses: ["u-5-1-1b"],
                  prompt: "Dữ liệu có thời lượng số; cần gom các hàng thành khoảng để xem phân bố thay vì đếm từng giá trị riêng:",
                  codeTemplate:
                        'sns.___BLANK___(data=trips, x="delay_min", bins=5)',
                  answer: "histplot",
                  blanks: [
                        {
                              id: "b1",
                              answer: "histplot",
                              hint: "Biểu đồ này gom cột số thành các khoảng liền nhau.",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["histplot", "countplot", "boxplot", "scatterplot"],
                  hint: "Chọn biểu đồ phân bố giá trị số theo các khoảng.",
                  explanation:
                        "`histplot` chia dải `delay_min` thành các khoảng rồi đếm số hàng rơi vào từng khoảng; nó không đếm từng giá trị danh mục riêng.",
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
                  prompt: "Hiển thị ma trận số chuẩn hóa `cm_norm` kèm giá trị 2 chữ số thập phân trong từng ô:",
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
                  prerequisites: ["u-5-1-0", "u-5-1-0b", "u-5-1-2"],
                  assesses: ["u-5-1-2", "u-5-1-0b"],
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
                        '`sns.boxplot(..., hue="split")` so sánh trung vị, khoảng tứ phân vị IQR và ngoại lệ của từng lớp, đồng thời tách các nhóm màu theo cột `split`.',
            },
            {
                  id: "fb-5-1-2c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-0b", "u-5-1-2b"],
                  assesses: ["u-5-1-2b", "u-5-1-0b"],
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
                  prompt: 'Dùng Figure-level để chia biểu đồ theo cột `"split"` và hàng `"group"`:',
                  codeTemplate:
                        'g = sns.___BLANK___(data=df, x="hours", y="score", ___BLANK___="split", ___BLANK___="group", kind="scatter")',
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
                              hint: "Tham số tách ô theo chiều ngang",
                        },
                        {
                              id: "b3",
                              answer: "row",
                              hint: "Tham số tách ô theo chiều dọc",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["relplot", "col", "row", "ax"],
                  hint: "`col=` tạo các cột ô, `row=` tạo các hàng ô trong `FacetGrid`.",
                  explanation:
                        '`sns.relplot(..., col="split", row="group", kind="scatter")` dựng lưới các ô theo cả hai cột phân nhóm.',
            },
      ],
      reorders: [
            {
                  id: "ro-5-1-1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "seaborn_viz",
                  questionType: "concept",
                  prerequisites: ["u-5-1-0", "u-5-1-1", "u-5-1-0b"],
                  assesses: ["u-5-1-1", "u-5-1-0b"],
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
