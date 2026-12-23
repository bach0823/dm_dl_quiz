import type { StageDataBundle } from "./types";

export const STAGE_3_BUNDLE: StageDataBundle = {
      stageOrder: 3,
      id: "stage_3_matplotlib_viz",
      topic: "matplotlib_viz",
      title: "Giai đoạn 3: Trực quan hóa với Matplotlib (Artist, Pyplot vs OOP)",
      description:
            "Tách rõ phong cách pyplot vs hướng đối tượng Figure/Axes, phân cấp Artist (Line2D/Tick/Spine), GridSpec/subplot_mosaic/twinx, contour/contourf, errorbar/fill_between/annotate và lưu ảnh đúng cách.",
      outcome: "Đọc và thiết kế mọi biểu đồ từ đơn giản đến lưới đa ô và đồ thị phân tích khoa học.",
      lessons: [
            {
                  groupCode: "3.1",
                  title: "Phong cách pyplot (plt.*): Vẽ, Trang trí & Lưu hình",
                  subtitle: "plot đơn/nhiều đường, bar/barh/hist, scatter/colorbar/grid, nhãn/legend, giới hạn trục, Figure/rcParams, bar_label, savefig.",
                  difficulty: "basic",
            },
            {
                  groupCode: "3.2",
                  title: "Hệ Figure/Axes OOP, Cây Artist & Bố cục Lưới Nâng cao",
                  subtitle: "OOP Line2D, ax.set, lưới subplots, tight_layout, xoay nhãn, imshow 2D/RGB; mở rộng: Artist, twinx, mosaic, GridSpec, tọa độ thanh.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "3.3",
                  title: "Biểu đồ Phân tích Khoa học (contour, errorbar, fill_between, annotate)",
                  subtitle: "Biểu đồ đồng mức ranh giới, thanh sai số, dải biến thiên và chú thích mũi tên.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-3-1-1c",
                  unitCode: "3.1.1",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Vẽ một biểu đồ đường (plt.plot(x, y))",
                  signature: "plt.plot(x, y)",
                  meaning: "• Khi hai dãy số có cùng số phần tử, `plt.plot(x, y)` ghép các cặp cùng vị trí `(x[i], y[i])` rồi nối chúng theo thứ tự.\n• Nếu chỉ truyền `y`, Matplotlib tự dùng vị trí `0, 1, 2, ...` làm trục X.\n• Mỗi lệnh vẽ lên khung hiện hành; `plt.figure()` mở một khung mới khi cần biểu đồ riêng.",
                  why: "Đường nối phù hợp để nhìn xu hướng của đại lượng thay đổi theo một thứ tự, chẳng hạn điểm số qua từng lần đo.",
                  dataMechanism:
                        "Với `x=[1, 2, 3]` và `y=[2, 4, 3]`, Matplotlib đặt ba điểm `(1, 2)`, `(2, 4)`, `(3, 3)` rồi nối lần lượt thành hai đoạn thẳng.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nx = [1, 2, 3]\ny = [2, 4, 3]\nplt.figure(figsize=(5, 3))\nplt.plot(x, y)\nprint("x values:", x)',
                  exampleOutput: "x values: [1, 2, 3]",
                  beginnerGotcha:
                        "Hai dãy `x` và `y` phải có cùng độ dài; nếu chỉ truyền `y`, trục X sẽ là chỉ số vị trí chứ không phải dữ liệu X bạn định cung cấp.",
                  realWorldLink:
                        "Vẽ xu hướng điểm số hoặc độ chính xác theo từng vòng huấn luyện.",
                  tier: "core",
            },
            {
                  id: "u-3-1-1f",
                  unitCode: "3.1.2",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  tier: "core",
                  term: "So sánh nhiều đường (linestyle, marker, color)",
                  signature:
                        'plt.plot(x, y, linestyle="--", marker="o", color="tab:orange")',
                  meaning: "• Gọi `plt.plot(x, y, ...)` nhiều lần trên cùng Figure để so sánh các chuỗi số.\n• `linestyle` đổi nét, `marker` đánh dấu từng điểm, còn `color` chọn màu đường.\n• Các chuỗi X và Y của mỗi đường phải có số phần tử tương ứng.",
                  why: "Nét, dấu điểm và màu giúp phân biệt nhiều chuỗi mà không dựa vào hình dạng xu hướng.",
                  dataMechanism:
                        "Mỗi lời gọi ghép các cặp X/Y cùng vị trí rồi thêm một đường vào Axes hiện hành; các tùy chọn tạo kiểu cho riêng đường đó.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nx = [1, 2, 3]\nplt.figure(figsize=(5, 3))\nplt.plot(x, [0.65, 0.78, 0.86], linestyle="-", marker="o", color="tab:blue")\nplt.plot(x, [0.60, 0.74, 0.81], linestyle="--", marker="s", color="tab:orange")\nplt.plot(x, [0.55, 0.68, 0.75], linestyle=":", marker="^", color="tab:green")\nprint("x values:", x)',
                  exampleOutput: "x values: [1, 2, 3]",
                  beginnerGotcha:
                        "Nếu các đường dùng cùng màu và cùng kiểu nét, người đọc khó nhận ra chuỗi nào thuộc nhóm nào.",
                  realWorldLink:
                        "So sánh nhiều đường huấn luyện hoặc các nhóm số liệu trên cùng một biểu đồ.",
                  exampleImage: "./charts/u-3-1-1c.png",
            },
            {
                  id: "u-3-1-1b",
                  unitCode: "3.1.3",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ cột đứng & ngang (plt.bar vs plt.barh)",
                  signature: "plt.bar(names, vals) | plt.barh(names, vals)",
                  meaning: "• `plt.bar(names, values)` vẽ cột đứng; mỗi chiều cao ứng với giá trị tại cùng vị trí trong hai danh sách.\n• `plt.barh(names, values)` vẽ thanh ngang, hữu ích khi tên nhóm dài.\n• Dùng `plt.figure()` để mở khung riêng nếu cần đặt hai kiểu biểu đồ cạnh nhau.",
                  why: "Biểu đồ cột so sánh giá trị đã tổng hợp theo các nhóm rời rạc; không tạo ra ý nghĩa cho khoảng cách giữa tên nhóm.",
                  dataMechanism:
                        "Mỗi cặp `names[i]` và `values[i]` tạo một thanh. `bar` đưa giá trị lên trục Y; `barh` đưa giá trị lên trục X. Ví dụ mở hai `Figure` riêng để mỗi lệnh vẽ một kiểu cột độc lập.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nnames = ["High School", "Master Degree", "PhD"]\nvalues = [30, 55, 72]\nplt.figure(figsize=(4, 3))\nplt.barh(names, values)\nplt.figure(figsize=(4, 3))\nplt.bar(["HS", "MSc", "PhD"], values)\nprint("groups:", len(names))',
                  exampleOutput: "groups: 3",
                  exampleImage: "./charts/u-3-1-1b.png",
                  beginnerGotcha:
                        "Đừng đưa hàng nghìn giá trị thô vào `plt.bar`; nó sẽ tạo một cột cho mỗi giá trị thay vì tự chia khoảng như histogram.",
                  realWorldLink:
                        "So sánh thu nhập giữa các nhóm học vấn và nhóm nghề nghiệp trong dữ liệu khảo sát.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [16, 24] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-1-1d",
                  unitCode: "3.1.4",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ phân phối tần suất (plt.hist)",
                  signature: "counts, edges, patches = plt.hist(data, bins=10)",
                  meaning: "• `plt.hist(data, bins=n)` chia miền từ giá trị nhỏ nhất đến lớn nhất thành `n` khoảng liền nhau rồi đếm số phần tử trong từng khoảng.\n• Histogram nhận dữ liệu số thô; các cột sát nhau biểu diễn các khoảng liên tục.\n• Kết quả trả về gồm số đếm, biên khoảng và các cột đã vẽ.",
                  why: "Histogram cho thấy dữ liệu tập trung ở vùng nào, lệch về phía nào hoặc có nhiều đỉnh hay không.",
                  dataMechanism:
                        "Với `[10, 12, 15, 22, 28]` và `bins=3`, các biên là `10, 16, 22, 28`; số phần tử ở ba khoảng lần lượt là `3, 0, 2` (bin cuối nhận cả giá trị lớn nhất).",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(5, 3))\ncounts, edges, _ = plt.hist([10, 12, 15, 22, 28], bins=3, edgecolor="black")\nprint("Hist counts:", counts)\nprint("Bin edges:", edges)',
                  exampleOutput:
                        "Hist counts: [3. 0. 2.]\nBin edges: [10. 16. 22. 28.]",
                  exampleImage: "./charts/u-3-1-1d.png",
                  beginnerGotcha:
                        "Quá ít `bins` che mất hình dạng phân phối; quá nhiều `bins` làm biểu đồ thưa và nhiễu.",
                  realWorldLink:
                        "Xem phân phối tuổi và thu nhập bằng histogram.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [13] }],
                  tier: "core",
            },
            {
                  id: "u-3-1-2",
                  unitCode: "3.1.5",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ phân tán rời rạc (plt.scatter: s, marker, edgecolors)",
                  signature:
                        'plt.scatter(x, y, s=80, marker="^", edgecolors="black")',
                  meaning: "• `plt.scatter(x, y)` đặt mỗi cặp `(x[i], y[i])` thành một điểm rời rạc, không nối các điểm.\n• `s` điều chỉnh diện tích điểm theo point²; `marker` chọn hình và `edgecolors` đặt màu viền.\n• Dùng scatter để quan sát quan hệ giữa hai biến hoặc các cụm điểm.",
                  why: "Nếu nối các điểm không theo thứ tự bằng đường, hình có thể thành mạng rối và che khuất các cụm dữ liệu.",
                  dataMechanism:
                        "Mỗi chỉ số `i` tạo một dấu tại `(x[i], y[i])`; Matplotlib áp dụng cùng `s`, `marker` và `edgecolors` cho các dấu trong ví dụ.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nx = [1.0, 2.0, 3.0, 4.0]\ny = [2.1, 1.9, 4.2, 3.8]\nplt.figure(figsize=(5, 3))\nplt.scatter(x, y, s=90, marker="^", edgecolors="black")\nprint("points:", len(x))',
                  exampleOutput: "points: 4",
                  exampleImage: "./charts/u-3-1-2.png",
                  beginnerGotcha:
                        "`s` là diện tích chứ không phải bán kính; tăng gấp đôi bán kính tương ứng tăng diện tích khoảng bốn lần.",
                  realWorldLink:
                        "Vẽ đám mây điểm dữ liệu 2D và kiểm tra phân bố đặc trưng trước khi phân cụm.",
                  tier: "core",
            },
            {
                  id: "u-3-1-2b",
                  unitCode: "3.1.6",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Ánh xạ màu dữ liệu (c, cmap) & Thanh thước màu (plt.colorbar)",
                  signature:
                        'sc = plt.scatter(x, y, c=labels, cmap="coolwarm") | plt.colorbar(sc, label="Class")',
                  meaning: "• `c=labels` gán một giá trị số cho mỗi điểm; `cmap` ánh xạ các giá trị đó thành màu.\n• `plt.scatter(...)` trả về đối tượng ánh xạ màu; truyền đối tượng này cho `plt.colorbar(...)` để vẽ thước màu.\n• Độ dài `labels` cần khớp với số điểm.",
                  why: "Màu sắc giúp đưa thêm một biến số thứ ba vào biểu đồ hai trục.",
                  dataMechanism:
                        '`labels=[0, 0, 1, 1]` được ánh xạ qua `cmap="coolwarm"`; colorbar hiển thị thang số tương ứng với màu trên các điểm.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [2, 1, 4, 3]\nlabels = [0, 0, 1, 1]\nplt.figure(figsize=(5, 3))\nsc = plt.scatter(x, y, c=labels, cmap="coolwarm", edgecolors="black")\nplt.colorbar(sc, label="Class")\nprint("labels:", labels)',
                  exampleOutput: "labels: [0, 0, 1, 1]",
                  exampleImage: "./charts/u-3-1-2b.png",
                  beginnerGotcha:
                        "Không truyền đồng thời `c=...` và `color=...`; hai cách chỉ định màu này có thể xung đột.",
                  realWorldLink:
                        "Mở khóa trực quan hóa dữ liệu phân cụm `K-Means` và giảm chiều `PCA`/`t-SNE` (`GĐ 6`).",
                  tier: "core",
            },
            {
                  id: "u-3-1-2c",
                  unitCode: "3.1.7",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Lưới tọa độ tham chiếu & Độ mờ (plt.grid, alpha)",
                  signature: 'plt.grid(True, linestyle="--", alpha=0.5)',
                  meaning: "• `plt.grid(True)` bật đường lưới đi qua các vạch chia để dễ dóng tọa độ.\n• `linestyle` chọn kiểu nét; `alpha` điều chỉnh độ trong suốt từ `0` (trong suốt) đến `1` (đục).\n• `alpha` có thể áp dụng cho cả lưới và dấu điểm.",
                  why: "Lưới nhẹ giúp đọc tọa độ mà không lấn át dữ liệu chính.",
                  dataMechanism:
                        "Lệnh bật lưới nét đứt với `alpha=0.5`; các điểm riêng được vẽ với độ đục `0.75`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(5, 3))\nplt.scatter([1, 2, 3], [2, 1, 3], alpha=0.75)\nplt.grid(True, linestyle="--", alpha=0.5)\nprint("grid enabled")',
                  exampleOutput: "grid enabled",
                  exampleImage: "./charts/u-3-1-2c.png",
                  beginnerGotcha:
                        "Lưới có `alpha=1` và nét đậm dễ lấn át đường dữ liệu; hãy chọn độ trong suốt phù hợp với hình.",
                  realWorldLink:
                        "Bật lưới nhẹ để đọc các biểu đồ đánh giá âm thanh và mô hình.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [35, 40, 43] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-1-3",
                  unitCode: "3.1.8",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Tiêu đề và nhãn hai trục (title, xlabel, ylabel)",
                  signature:
                        'plt.title("...") | plt.xlabel("...") | plt.ylabel("...")',
                  meaning: "• `plt.title(...)` đặt tiêu đề; `plt.xlabel(...)` và `plt.ylabel(...)` ghi rõ ý nghĩa hai trục.\n• Các lệnh này trang trí Axes hiện hành, nên cần gọi sau khi đã tạo biểu đồ.\n• Ghi đơn vị hoặc đại lượng đo để người đọc không phải đoán ý nghĩa số trên trục.",
                  why: "Tiêu đề và nhãn trục biến hình vẽ thành biểu đồ có ngữ cảnh rõ ràng.",
                  dataMechanism:
                        "Ba lời gọi cập nhật lần lượt tiêu đề, nhãn trục X và nhãn trục Y của biểu đồ hiện hành.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(5, 3))\nplt.plot([1, 2, 3], [0.65, 0.78, 0.86])\nplt.title("Accuracy by Epoch")\nplt.xlabel("Epoch")\nplt.ylabel("Accuracy")\nprint("axis labels set")',
                  exampleOutput: "axis labels set",
                  beginnerGotcha:
                        "Không gắn `label` cho đường vẽ rồi mong nó tự xuất hiện trong chú giải; tiêu đề và nhãn trục là các thành phần khác nhau.",
                  realWorldLink:
                        "Gắn nhãn đầy đủ trên mọi biểu đồ phân tích và đường huấn luyện mô hình.",
                  tier: "core",
            },
            {
                  id: "u-3-1-3e",
                  unitCode: "3.1.9",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  tier: "core",
                  term: "Tên đường và hộp chú giải (label, plt.legend)",
                  signature: 'plt.plot(x, y, label="Train") | plt.legend()',
                  meaning: "• `label` gắn tên vào mỗi đường khi gọi `plt.plot`.\n• `plt.legend()` đọc các tên đã gắn và tạo hộp chú giải.\n• Dùng `loc` hoặc `bbox_to_anchor` để đổi vị trí hộp khi cần.",
                  why: "Chú giải giúp phân biệt nhiều đường cùng xuất hiện trong một biểu đồ.",
                  dataMechanism:
                        "Mỗi đường giữ nhãn của nó; `plt.legend()` thu các nhãn hiện có và hiển thị chúng trong hộp.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(5, 3))\nplt.plot([1, 2, 3], [0.65, 0.78, 0.86], marker="o", label="Train")\nplt.plot([1, 2, 3], [0.60, 0.74, 0.81], linestyle="--", marker="s", label="Val")\nplt.title("Accuracy by Epoch")\nplt.xlabel("Epoch")\nplt.ylabel("Accuracy")\nplt.legend()\nprint("legend labels:", "Train, Val")',
                  exampleOutput: "legend labels: Train, Val",
                  beginnerGotcha:
                        "Nếu không gọi `plt.legend()`, giá trị `label` không tự hiện thành hộp chú giải.",
                  realWorldLink:
                        "Phân biệt đường huấn luyện và đường đánh giá trong biểu đồ.",
                  exampleImage: "./charts/u-3-1-3.png",
            },
            {
                  id: "u-3-1-3c",
                  unitCode: "3.1.10",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: 'Giới hạn vùng nhìn (xlim, ylim) & Thang logarit (plt.yscale("log"))',
                  signature:
                        'plt.xlim(a, b) | plt.ylim(c, d) | plt.yscale("log")',
                  meaning: '• `plt.xlim(a, b)` và `plt.ylim(c, d)` đặt giới hạn hiển thị của trục tương ứng.\n• `plt.yscale("log")` đặt thang logarit cho trục Y; khoảng cách bằng nhau biểu thị cùng một tỷ lệ nhân, không phải cùng một lượng cộng.\n• Thang log không biểu diễn giá trị bằng `0` hoặc số âm.',
                  why: "Giới hạn trục giúp tập trung vào vùng cần xem; thang log làm rõ dữ liệu trải qua nhiều bậc độ lớn.",
                  dataMechanism:
                        "Ví dụ đặt vùng nhìn X từ `0.8` đến `3.2`, Y từ `5` đến `2000`, rồi ánh xạ trục Y theo logarit cơ số 10.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(5, 3))\nplt.plot([1, 2, 3], [10, 100, 1000], marker="o")\nplt.xlim(0.8, 3.2)\nplt.ylim(5, 2000)\nplt.yscale("log")\nx_limits = plt.xlim()\nprint("xlim:", tuple(float(value) for value in x_limits))',
                  exampleOutput: "xlim: (0.8, 3.2)",
                  exampleImage: "./charts/u-3-1-3c.png",
                  beginnerGotcha:
                        "Không đặt giới hạn dưới bằng `0` khi dùng thang log; logarit của số không dương không xác định.",
                  realWorldLink:
                        "Dùng thang logarit khi vẽ phân phối thu nhập lệch phải mạnh hoặc đường Learning Rate / Loss giảm nhiều bậc.",
                  tier: "core",
            },
            {
                  id: "u-3-1-1",
                  unitCode: "3.1.11",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Pyplot state-machine và khung hình (plt.figure)",
                  signature:
                        "fig = plt.figure(figsize=(w, h)) | plt.plot(x, y)",
                  meaning: "• `pyplot` ghi nhớ Figure hiện hành; các lệnh `plt.*` tiếp theo tác động lên khung hiện hành đó.\n• `plt.figure(figsize=(w, h))` tạo Figure mới có chiều rộng `w` và chiều cao `h` inch, rồi đặt nó làm khung hiện hành.\n• Nếu cần biểu đồ tách biệt, mở Figure mới trước khi gọi các lệnh vẽ.",
                  why: "Biết pyplot đang vẽ lên khung nào giúp tránh vô tình chồng các biểu đồ độc lập.",
                  dataMechanism:
                        "`plt.figure(figsize=(6, 3))` tạo Figure rộng 6 inch, cao 3 inch và làm nó thành khung hiện hành; `plt.plot` tiếp theo sẽ vẽ lên khung đó.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [0.6, 0.75, 0.82])\nprint("figure created:", fig is not None)',
                  exampleOutput: "figure created: True",
                  exampleImage: "./charts/u-3-1-1.png",
                  beginnerGotcha:
                        "`figsize` nhận đơn vị inch chứ không phải pixel; `figsize=(800, 600)` sẽ tạo Figure cực lớn.",
                  advancedNote:
                        "Pyplot lưu trạng thái ở cấp phiên làm việc; với nhiều đối tượng hoặc hàm tái sử dụng, giao diện `Figure`/`Axes` OOP cho phép chọn đích vẽ tường minh.",
                  realWorldLink:
                        "Tạo Figure riêng cho từng biểu đồ trong quá trình phân tích và báo cáo.",
                  tier: "core",
            },
            {
                  id: "u-3-1-1e",
                  unitCode: "3.1.12",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  tier: "core",
                  term: "Kích thước Figure mặc định (plt.rcParams)",
                  signature: 'plt.rcParams["figure.figsize"] = (w, h)',
                  meaning: '• `plt.rcParams["figure.figsize"]` đặt kích thước mặc định cho các Figure tạo sau đó.\n• `plt.figure(figsize=(w, h))` có thể ghi đè mặc định cho một Figure.\n• Kích thước được đo bằng inch.',
                  why: "Một cấu hình mặc định giúp nhiều biểu đồ trong cùng phiên có kích thước nhất quán.",
                  dataMechanism:
                        "Gán `(9, 4)` vào `rcParams` cập nhật cấu hình; Figure tạo sau đó lấy cấu hình này trừ khi được truyền `figsize` khác.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nold_size = list(plt.rcParams["figure.figsize"])\nplt.rcParams["figure.figsize"] = (9, 4)\nfig = plt.figure()\nprint("default:", list(plt.rcParams["figure.figsize"]))\nprint("figure created:", fig is not None)\nplt.rcParams["figure.figsize"] = old_size',
                  exampleOutput: "default: [9.0, 4.0]\nfigure created: True",
                  beginnerGotcha:
                        "Thay đổi cấu hình chỉ ảnh hưởng đến Figure được tạo sau thời điểm gán.",
                  realWorldLink:
                        "Thiết lập kích thước biểu đồ mặc định cho notebook phân tích dữ liệu.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [3] }],
            },
            {
                  id: "u-3-1-3b",
                  unitCode: "3.1.13",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Ghi giá trị lên cột (plt.bar_label)",
                  signature:
                        'bars = plt.barh(names, values) | plt.bar_label(bars, fmt="{:,.0f}", padding=4)',
                  meaning: "• `plt.bar(...)` và `plt.barh(...)` trả về nhóm thanh; truyền nhóm đó cho `plt.bar_label(bars, ...)` để thêm nhãn giá trị.\n• `fmt` định dạng con số, chẳng hạn `{:,.0f}` thêm dấu phân cách hàng nghìn và bỏ phần thập phân.\n• `padding` đặt khoảng cách giữa nhãn và thanh.",
                  why: "Nhãn số đặt cạnh thanh giúp đọc giá trị mà không cần dò sang trục.",
                  dataMechanism:
                        "`bars` giữ các thanh được tạo; `plt.bar_label` đọc chiều dài từng thanh và đặt văn bản tương ứng cạnh nó.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nnames = ["PhD", "High school"]\nvalues = [95000, 42000]\nplt.figure(figsize=(5, 3))\nbars = plt.barh(names, values)\nplt.bar_label(bars, fmt="{:,.0f}", padding=4)\nprint("values:", values)',
                  exampleOutput: "values: [95000, 42000]",
                  beginnerGotcha:
                        "Phải truyền chính nhóm thanh trả về từ `bar` hoặc `barh`; danh sách nhãn tên không phải đối số của `plt.bar_label`.",
                  realWorldLink:
                        "Ghi giá trị lên biểu đồ xếp hạng thu nhập hoặc mức độ quan trọng của đặc trưng.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [16, 24] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-1-3g",
                  unitCode: "3.1.14",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  tier: "core",
                  term: "Lấy đối tượng hiện hành và đảo trục Y (gca, gcf)",
                  signature:
                        "ax = plt.gca() | fig = plt.gcf() | ax.invert_yaxis()",
                  meaning: "• `plt.gca()` lấy Axes hiện hành; `plt.gcf()` lấy Figure hiện hành.\n• Gọi `ax.invert_yaxis()` để đảo chiều trục Y của Axes.\n• Với `barh`, thao tác này có thể đưa hạng mục đầu tiên lên đầu danh sách.",
                  why: "Pyplot cung cấp các hàm lấy đối tượng hiện hành để dùng phương thức cụ thể của Axes hoặc Figure.",
                  dataMechanism:
                        "`gca()` trả Axes đang dùng, còn `gcf()` trả Figure chứa nó; `invert_yaxis()` đổi hướng giới hạn của trục Y.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(5, 3))\nplt.barh(["PhD", "High school"], [95000, 42000])\nax = plt.gca()\nax.invert_yaxis()\nprint("current axes:", ax is fig.axes[0], "current figure:", plt.gcf() is fig)',
                  exampleOutput: "current axes: True current figure: True",
                  beginnerGotcha:
                        "`gca()` trả Axes, `gcf()` trả Figure; chỉ Axes có `.invert_yaxis()`.",
                  realWorldLink:
                        "Đưa hạng mục đứng đầu bảng xếp hạng lên trên cùng của biểu đồ thanh ngang.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [16, 24] },
                  ],
                  exampleImage: "./charts/u-3-1-3b.png",
            },
            {
                  id: "u-3-1-3d",
                  unitCode: "3.1.15",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Lưu ảnh (plt.savefig), Hiển thị (plt.show) & Đóng Figure (plt.close)",
                  signature:
                        'plt.savefig("out.png", dpi=150, bbox_inches="tight") | plt.close(fig) | plt.show()',
                  meaning: '• `plt.savefig(...)` lưu Figure hiện hành; `fig.savefig(...)` lưu Figure được chỉ định rõ. `dpi` điều chỉnh mật độ điểm ảnh, còn `bbox_inches="tight"` giúp giữ chữ ở sát mép.\n• Trong script có cửa sổ đồ họa, `plt.show()` ở chế độ chờ sẽ tạm dừng các lệnh tiếp theo cho đến khi cửa sổ đóng; môi trường tương tác có thể xử lý khác. Vì vậy, lưu trước `show()` là thứ tự an toàn.\n• `plt.close(fig)` gỡ Figure đã lưu khỏi bộ quản lý của pyplot để giải phóng tài nguyên khi tạo nhiều hình.',
                  why: "Lưu đúng thời điểm tránh tệp rỗng; đóng hình sau khi dùng hạn chế giữ nhiều Figure trong bộ nhớ.",
                  dataMechanism:
                        "`plt.savefig` lưu Figure hiện hành, còn `fig.savefig` nhắm đúng Figure đang giữ trong biến `fig`; cả hai tệp vì thế chứa cùng đường biểu đồ. Lưu trước khi yêu cầu hiển thị, rồi đóng Figure sau khi dùng. Ở chế độ chờ cửa sổ đóng, `plt.show()` có thể gỡ Figure khỏi pyplot khi cửa sổ đóng; do đó không nên để thao tác lưu phía sau `show()`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(5, 3))\nplt.plot([1, 2, 3], [0.6, 0.75, 0.82])\nplt.savefig("chart-current.png", dpi=120, bbox_inches="tight")\nfig.savefig("chart-explicit.png", dpi=120, bbox_inches="tight")\nprint("saved: chart-current.png and chart-explicit.png")\nplt.show()\nplt.close(fig)',
                  exampleOutput:
                        "saved: chart-current.png and chart-explicit.png",
                  exampleImage: "./charts/u-3-1-3d.png",
                  beginnerGotcha:
                        "Gọi `savefig` sau `show` có thể lưu một Figure trống trong một số cách hiển thị; hãy lưu trước `show` hoặc gọi `fig.savefig(...)` trên Figure còn giữ tham chiếu.",
                  realWorldLink:
                        "Chuẩn hóa quy trình xuất ảnh báo cáo tự động từ mọi script và notebook.",
                  tier: "core",
            },
            {
                  id: "u-3-2-1",
                  unitCode: "3.2.1",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Giao diện OOP (fig, ax = plt.subplots()) & Line2D",
                  signature:
                        'fig, ax = plt.subplots() | line, = ax.plot(x, y) | line.set_linewidth(2.5) | line.set_linestyle("--")',
                  meaning: "• `fig, ax = plt.subplots()` trả về Figure và một Axes; gọi `ax.plot(...)` vẽ tường minh lên đúng Axes đó.\n• `ax.plot` trả về danh sách các đối tượng đường `Line2D`; dấu phẩy trong `line, = ...` lấy phần tử duy nhất khi chỉ vẽ một đường.\n• Các phương thức `line.set_linewidth(...)` và `line.set_linestyle(...)` chỉnh độ dày và kiểu nét của đường.",
                  why: "Chọn Axes đích một cách tường minh giúp tránh nhầm biểu đồ khi làm việc với nhiều ô.",
                  dataMechanism:
                        "`ax.plot` tạo danh sách một `Line2D`; phép gán `line, = ...` giải nén phần tử đó để các lệnh `set_*` chỉnh trực tiếp đường đã vẽ.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(5, 3))\nline, = ax.plot([1, 2, 3], [2, 4, 3])\nline.set_linewidth(2.5)\nline.set_linestyle("--")\nprint("line type:", type(line).__name__)',
                  exampleOutput: "line type: Line2D",
                  exampleImage: "./charts/u-3-2-1.png",
                  beginnerGotcha:
                        "Nếu viết `line = ax.plot(...)`, biến nhận một list; hãy dùng `line, = ...` để lấy đối tượng đường khi chỉ vẽ một đường.",
                  realWorldLink:
                        "Nền tảng kiến trúc để đọc và viết toàn bộ code OOP Matplotlib trong các notebook ML/DL.",
                  tier: "core",
            },
            {
                  id: "u-3-2-2b",
                  unitCode: "3.2.2",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Thiết lập hàng loạt thuộc tính Axes (ax.set(...))",
                  signature:
                        'ax.set(title="...", xlabel="...", ylabel="...", xlim=(a, b), ylim=(c, d), yscale="log")',
                  meaning: "• Trong giao diện OOP, `ax.set(...)` đặt nhiều thuộc tính của cùng Axes trong một lời gọi.\n• Tên từ khóa như `title`, `xlabel`, `ylabel`, `xlim`, `ylim` tương ứng với các phương thức `set_*`.\n• Dùng `ax.set(...)` thay cho nhiều dòng `ax.set_title(...)`, `ax.set_xlabel(...)` khi muốn gom cài đặt.",
                  why: "Gom thiết lập giúp code trang trí từng Axes trong lưới ngắn và nhất quán.",
                  dataMechanism:
                        "Matplotlib nhận từng cặp tên–giá trị trong `ax.set(...)` rồi cập nhật thuộc tính tương ứng trên đúng Axes.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot([1, 2, 3], [0.8, 0.35, 0.12])\nax.set(title="Training Loss", xlabel="Epoch", ylabel="Loss", ylim=(0, 1))\nprint("labels:", ax.get_xlabel(), ax.get_ylabel())',
                  exampleOutput: "labels: Epoch Loss",
                  exampleImage: "./charts/u-3-2-2b.png",
                  beginnerGotcha:
                        "Gọi `ax.title(...)` không đúng; hãy dùng `ax.set_title(...)` hoặc `ax.set(title=...)`.",
                  realWorldLink:
                        "Thiết lập đồng bộ tiêu đề và nhãn trên các biểu đồ nhiều ô.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [13, 36, 38] },
                        { nbId: "urbansound8k_cnn", cells: [35, 40, 41, 43] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-2-2",
                  unitCode: "3.2.3",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Lưới đa ô: plt.subplots(squeeze=False, sharex, sharey)",
                  signature:
                        "fig, axes = plt.subplots(nrows, ncols, squeeze=False, sharex=True, sharey=False)",
                  meaning: "• `plt.subplots(nrows, ncols)` tạo một Figure và một lưới Axes.\n• Mặc định `squeeze=True` rút chiều có kích thước 1; `squeeze=False` giữ `axes` là mảng 2D để dùng `axes[r, c]`.\n• `sharex` hoặc `sharey` dùng chung giới hạn trục tương ứng giữa các ô.",
                  why: "Giữ lưới có dạng dự đoán được giúp code hoạt động cả khi số hàng hoặc cột bằng một.",
                  dataMechanism:
                        "Với `nrows=1`, `ncols=2`, `squeeze=False` trả mảng Axes shape `(1, 2)`; `sharey=True` đồng bộ giới hạn Y giữa hai ô.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6, 3), squeeze=False, sharey=True)\naxes[0, 0].plot([1, 2], [0.4, 0.8])\naxes[0, 1].plot([1, 2], [0.5, 0.7])\nprint("axes shape:", axes.shape)',
                  exampleOutput: "axes shape: (1, 2)",
                  exampleImage: "./charts/u-3-2-2.png",
                  beginnerGotcha:
                        "Nếu để mặc định và lưới chỉ có một hàng hoặc cột, `axes` có thể không còn là mảng 2D; khi cần `axes[r, c]`, đặt `squeeze=False`.",
                  realWorldLink:
                        "So sánh nhiều biểu đồ EDA và kết quả mô hình trên một Figure.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [13, 36, 38] },
                        {
                              nbId: "urbansound8k_cnn",
                              cells: [35, 40, 41, 43, 46],
                        },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-2-4d",
                  unitCode: "3.2.4",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Tự động cân chỉnh khoảng lề đa ô (plt.tight_layout())",
                  signature: "plt.tight_layout(pad=1.2)",
                  meaning: "• `plt.tight_layout()` đo nhãn và tiêu đề rồi điều chỉnh khoảng lề của Figure để giảm chồng lấn hoặc cắt chữ.\n• Gọi sau khi đã thêm nội dung cần bố trí; lệnh cập nhật lề và khoảng cách giữa các ô dựa trên nội dung lúc đó.",
                  why: "Tránh lỗi mất chữ nhãn trục hoặc nhãn ô này chui vào khung ô khác khi vẽ lưới đa ô hay xoay nhãn dài.",
                  dataMechanism:
                        "`tight_layout` kiểm tra kích thước nhãn và tiêu đề trên các Axes rồi cập nhật lề và khoảng cách giữa các ô.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6, 3))\naxes[0].barh(["air_conditioner", "street_music"], [78, 85])\naxes[1].plot([1, 2], [10, 20])\naxes[1].set_ylabel("Validation Score")\nplt.tight_layout(pad=1.2)\nprint("axes:", len(fig.axes))',
                  exampleOutput: "axes: 2",
                  exampleImage: "./charts/u-3-2-4d.png",
                  beginnerGotcha:
                        "Gọi `plt.tight_layout()` *trước* khi đặt tiêu đề/xoay nhãn thì nó tính toán trên kích thước cũ nên vẫn bị cắt chữ — phải luôn gọi `plt.tight_layout()` sau cùng (trước `savefig`/`show`).",
                  realWorldLink:
                        "Cân lề biểu đồ nhiều ô có nhãn dài trong phần đánh giá âm thanh.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [35, 43] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-2-4c",
                  unitCode: "3.2.5",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Xoay & căn lề nhãn trục (ax.tick_params vs plt.setp + get_xticklabels)",
                  signature:
                        'ax.tick_params(axis="x", rotation=30) | plt.setp(ax.get_xticklabels(), rotation=30, ha="right")',
                  meaning: '• `ax.tick_params(axis="x", rotation=...)` xoay nhãn trên trục X nhanh chóng.\n• `plt.setp(ax.get_xticklabels(), rotation=..., ha="right")` lấy các nhãn Text rồi đặt góc xoay và căn lề cho từng nhãn.\n• `ha="right"` neo mép phải chữ gần vạch tick tương ứng.',
                  why: "Giữ nhãn danh mục dài tách bạch hoàn toàn và thẳng hàng chính xác với đúng cột/vạch tương ứng.",
                  dataMechanism:
                        '`ax.tick_params` chỉ chỉnh góc xoay tick label của `Axis`; còn `plt.setp(ax.get_xticklabels(), rotation=30, ha="right")` lặp qua từng `Text` Artist trên trục X để đặt đồng thời `rotation=30` và `ha="right"` (horizontal alignment).',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6, 3), layout="constrained")\nnames = ["air_conditioner", "street_music"]\naxes[0].bar(names, [78, 85])\naxes[0].tick_params(axis="x", rotation=30)\naxes[1].bar(names, [78, 85])\nplt.setp(axes[1].get_xticklabels(), rotation=30, ha="right")\nprint("labels:", len(axes[1].get_xticklabels()))',
                  exampleOutput: "labels: 2",
                  exampleImage: "./charts/u-3-2-4c.png",
                  beginnerGotcha:
                        'Xoay chữ 15°–45° nhưng quên `ha="right"` khiến đuôi chữ vểnh sang cột kế bên gây nhầm lẫn nhãn thuộc về cột nào.',
                  advancedNote:
                        "Bạn có thể dùng `ax.set_xticks([...])` để cố định vị trí vạch chia trục, hoặc `matplotlib.ticker.PercentFormatter(1.0)` trên `ax.yaxis.set_major_formatter(...)` để đổi `0.85` thành `85%`.",
                  realWorldLink:
                        "Xoay nhãn dài trong các biểu đồ phân bố và so sánh lớp âm thanh.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [7, 35, 41, 43] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-2-4b",
                  unitCode: "3.2.6",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Hiển thị ma trận 2D (ax.imshow, vmin, vmax, colorbar)",
                  signature:
                        'im = ax.imshow(arr_2d, cmap="magma", aspect="auto", origin="lower", vmin=0, vmax=10) | fig.colorbar(im, ax=ax)',
                  meaning: '• `ax.imshow(arr_2d)` biến ma trận shape `(H, W)` thành hình; `cmap` ánh xạ mỗi giá trị thành màu.\n• `origin="lower"` đặt hàng 0 ở dưới; `aspect="auto"` cho phép lấp đầy vùng Axes.\n• `vmin=...` và `vmax=...` đặt hai đầu miền giá trị của thang màu, giúp so sánh nhiều hình trên cùng thang; `fig.colorbar(im, ax=ax)` hiển thị thang màu của ảnh.',
                  why: "Dùng ảnh giả màu để quan sát ma trận, phổ hoặc bản đồ nhiệt.",
                  dataMechanism:
                        'Mỗi ô trong ma trận được ánh xạ qua colormap; với `origin="lower"`, hàng đầu tiên nằm sát phía dưới. `vmin`/`vmax` đặt miền giá trị của phép ánh xạ.',
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nspec = np.arange(6).reshape(2, 3)\nfig, ax = plt.subplots(figsize=(5, 3))\nim = ax.imshow(spec, cmap="viridis", origin="lower", vmin=0, vmax=5)\nfig.colorbar(im, ax=ax)\nprint("matrix shape:", spec.shape)',
                  exampleOutput: "matrix shape: (2, 3)",
                  beginnerGotcha:
                        "Không nhầm `imshow` với biểu đồ đường: vị trí hàng/cột của ma trận quyết định vị trí từng ô ảnh.",
                  realWorldLink:
                        "Hiển thị ma trận phổ âm thanh và các bản đồ màu trong quá trình phân tích.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [12, 46] },
                  ],
                  tier: "core",
            },
            {
                  id: "u-3-2-4f",
                  unitCode: "3.2.7",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  tier: "core",
                  term: "Hiển thị ảnh RGB shape (H, W, 3) bằng ax.imshow",
                  signature:
                        "img_hwc = np.transpose(img_chw, (1, 2, 0)) | ax.imshow(img_hwc)",
                  meaning: "• `imshow` nhận ảnh màu RGB có shape `(H, W, 3)`: chiều cao, chiều rộng, rồi ba kênh màu.\n• Một số thư viện đưa ảnh về dạng `(3, H, W)`; `np.transpose(..., (1, 2, 0))` chuyển kênh màu xuống cuối.\n• Sau khi đổi trục, truyền mảng cho `ax.imshow(...)` để hiển thị.",
                  why: "Đưa ảnh RGB về thứ tự chiều Matplotlib mong đợi giúp mỗi pixel nhận đúng ba giá trị màu.",
                  dataMechanism:
                        "Mảng `(3, 4, 4)` được hoán vị trục thành `(4, 4, 3)`; ba giá trị cuối cùng của mỗi pixel lần lượt là đỏ, lục và lam.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nimg_chw = np.zeros((3, 4, 4), dtype=np.uint8)\nimg_chw[0, :2, :] = 220\nimg_chw[1, 2:, :2] = 200\nimg_chw[2, 2:, 2:] = 220\nimg_hwc = np.transpose(img_chw, (1, 2, 0))\nfig, ax = plt.subplots(figsize=(4, 3))\nax.imshow(img_hwc)\nprint("RGB shape:", img_hwc.shape)',
                  exampleOutput: "RGB shape: (4, 4, 3)",
                  beginnerGotcha:
                        "Không truyền trực tiếp mảng `(3, H, W)` cho `imshow`; kênh màu cần nằm ở trục cuối.",
                  realWorldLink:
                        "Hiển thị ảnh đầu vào hoặc kết quả dự đoán RGB bằng Matplotlib.",
                  exampleImage: "./charts/u-3-2-4b.png",
            },
            {
                  id: "u-3-2-1b",
                  unitCode: "3.2.8",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Cây Artist (Figure, Axes, Axis, Tick, Spine)",
                  signature:
                        'ax.spines["top"].set_visible(False) | ax.spines["right"].set_visible(False) | ax.xaxis.set_tick_params(length=6)',
                  meaning: 'Một biểu đồ Matplotlib gồm các đối tượng Artist theo cấu trúc cha–con:\n• `Figure` chứa `Axes`; mỗi `Axes` có `Axis`, các vạch `Tick`, nhãn `Text` và đường viền `Spine`.\n• `ax.spines["top"].set_visible(False)` ẩn một đường viền; `ax.xaxis.set_tick_params(...)` chỉnh vạch chia.\n• Ẩn Spine không tự ẩn Tick hoặc nhãn trên cạnh đó.',
                  why: "Hiểu đúng bộ phận nào nằm ở tầng nào (`Figure` vs `Axes` vs `Axis` vs `Spine`) để biết gọi phương thức chính xác khi cần tinh chỉnh giao diện biểu đồ.",
                  dataMechanism:
                        "`ax.spines` chứa bốn cạnh; `set_visible(False)` ẩn cạnh đã chọn, còn `set_tick_params` thay đổi cách vẽ các vạch trên Axis.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot([1, 2, 3], [2, 4, 3])\nax.spines["top"].set_visible(False)\nax.spines["right"].set_visible(False)\nax.xaxis.set_tick_params(length=6)\nprint("top spine visible:", ax.spines["top"].get_visible())',
                  exampleOutput: "top spine visible: False",
                  exampleImage: "./charts/u-3-2-1b.png",
                  beginnerGotcha:
                        "Ẩn `Spine` (`set_visible(False)`) chỉ giấu đường khung viền chứ không tự xóa các vạch `Tick` hay nhãn chữ gắn trên cạnh đó (nếu cần ẩn cả tick cạnh nào thì chỉnh qua `ax.tick_params(...)`).",
                  realWorldLink:
                        "Tinh chỉnh riêng khung, vạch chia và nhãn của biểu đồ nhiều ô.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [35, 43] },
                  ],
                  tier: "later",
            },
            {
                  id: "u-3-2-2c",
                  unitCode: "3.2.9",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Hai thang Y trên một trục X (ax.twinx)",
                  signature: 'ax2 = ax.twinx() | ax2.set_ylabel("Acc (%)")',
                  meaning: 'Đôi khi bạn muốn vẽ hai đại lượng có **đơn vị và thang giá trị chênh lệch hoàn toàn** (ví dụ `Loss` từ `0.3`–`0.8` và `Accuracy %` từ `60`–`88`) trên cùng một trục `Epoch`. Nếu vẽ chung 1 trục Y, đường `Loss` sẽ bị bẹp dí sát đáy `0`. **`ax2 = ax.twinx()`** tạo ra một `Axes` thứ hai (`ax2`) đặt chồng khít lên đúng vị trí của `ax`: nó **dùng chung trục X** ở đáy, nhưng tách **một trục Y độc lập hoàn toàn ở cạnh phải** (`ax` giữ thang Y trái, `ax2` giữ thang Y phải). Vì `ax` và `ax2` là hai `Axes` tách biệt, gọi `ax.legend()` chỉ thu thập nhãn trên `ax`; muốn gộp chú thích của cả hai trục vào một hộp, ta giải nén `l1, = ax.plot(...)`, `l2, = ax2.plot(...)` rồi truyền danh sách đường qua **`handles=[l1, l2]`** kèm **`loc="center right"`** (vị trí đặt hộp chú thích như `"upper right"`, `"center right"`, `"best"`) vào `ax.legend(...)`.',
                  why: "Đối chiếu trực tiếp nhịp biến động của hai chỉ số khác đơn vị (như Loss vs Accuracy, hay Lượng mưa vs Nhiệt độ) trên cùng một mốc thời gian/epoch.",
                  dataMechanism:
                        '`ax.twinx()` tạo `Axes` nền trong suốt xếp chồng lên `ax`, liên kết chung giới hạn X giữa `ax` và `ax2`, ẩn thước đo Y trái của `ax2` và bật thước đo Y bên phải cho `ax2`; `ax.legend(handles=[l1, l2], loc="center right")` gom cả hai `Line2D` vào cùng một hộp chú thích đặt ở cạnh giữa-phải.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot([1, 2, 3], [0.8, 0.5, 0.3], label="Loss")\nax2 = ax.twinx()\nax2.plot([1, 2, 3], [60, 78, 88], label="Accuracy")\nprint("axes:", len(fig.axes))',
                  exampleOutput: "axes: 2",
                  exampleImage: "./charts/u-3-2-2c.png",
                  beginnerGotcha:
                        "Gọi `ax.legend()` một mình khi dùng `twinx()` sẽ chỉ hiện nhãn của trục trái (bỏ sót đường trên `ax2`); muốn gộp chú thích cả 2 trục phải truyền danh sách đường từ cả hai (`handles=[l1, l2]`) hoặc gom qua `get_legend_handles_labels()`.",
                  realWorldLink:
                        "Vẽ song song Loss và Accuracy/Learning Rate qua từng epoch huấn luyện mô hình.",
                  tier: "later",
            },
            {
                  id: "u-3-2-3",
                  unitCode: "3.2.10",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Bố cục lưới theo tên vùng (subplot_mosaic)",
                  signature:
                        'fig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], layout="constrained")',
                  meaning: '`plt.subplot_mosaic(mosaic_list, layout="constrained")` tạo bố cục bất đối xứng theo ma trận tên vùng:\n• Các ô trùng tên được gộp thành một Axes chữ nhật; kết quả `axd` là dict tra Axes theo tên.\n• `layout="constrained"` tự cân lề cho nhãn và khoảng cách giữa các ô.\n• Tên vùng lặp phải chiếm một hình chữ nhật liên tục.',
                  why: 'Thiết kế dashboard nhiều bảng không đều nhau cực kỳ trực quan bằng tên vùng rõ nghĩa (`"main"`, `"top"`, `"bot"`) thay vì tính chỉ số hàng/cột phức tạp.',
                  dataMechanism:
                        'Trong sơ đồ `["main", "top"; "main", "bot"]`, hai ô `main` liền dọc được ghép thành Axes lớn; `axd["main"]` lấy đúng Axes đó.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], figsize=(6, 3.5), layout="constrained")\naxd["main"].plot([1, 2, 3], [2, 4, 3])\naxd["top"].bar(["A", "B"], [4, 7])\naxd["bot"].plot([1, 2], [3, 1])\nprint("Mosaic keys:", list(axd.keys()))',
                  exampleOutput: "Mosaic keys: ['main', 'top', 'bot']",
                  exampleImage: "./charts/u-3-2-3.png",
                  beginnerGotcha:
                        'Các ô trùng tên trong `subplot_mosaic` bắt buộc phải ghép thành **hình chữ nhật liên tiếp** — ghép thành hình chữ L (như `[["a", "a"], ["a", "b"]]`) sẽ văng `ValueError`. Ngoài ra, với bố cục phức tạp, dùng `layout="constrained"` ổn định hơn `plt.tight_layout()`.',
                  realWorldLink:
                        "Thiết kế dashboard tổng hợp kết quả mô hình (ví dụ ma trận nhầm lẫn lớn bên trái + 2 đường cong phụ bên phải).",
                  tier: "later",
            },
            {
                  id: "u-3-2-3b",
                  unitCode: "3.2.11",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Lưới tùy tỷ lệ (GridSpec, add_gridspec)",
                  signature:
                        "gs = fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2]) | fig.add_subplot(gs[:, 0])",
                  meaning: "Bên dưới `subplot_mosaic`, công cụ nền tảng điều khiển lưới bất đối xứng bằng chỉ số cắt lát (slicing) của Python là **`GridSpec`**. Gọi **`gs = fig.add_gridspec(nrows, ncols, width_ratios=..., height_ratios=...)`** để tạo lưới ảo có tỷ lệ rộng/cao tùy ý (ví dụ cột trái rộng gấp đôi cột phải với `width_ratios=[2, 1]`, hàng dưới cao gấp đôi hàng trên với `height_ratios=[1, 2]`). Sau đó gọi **`fig.add_subplot(gs[slice_hàng, slice_cột])`** để đặt từng `Axes` vào bất kỳ vùng hình chữ nhật nào (và mỗi `Axes` tạo ra được gắn vào danh sách **`fig.axes`**) — ví dụ `gs[:, 0]` chiếm toàn bộ các hàng ở cột `0`, còn `gs[0, 1]` chỉ nằm ở hàng `0`, cột `1`.",
                  why: "Cần thiết khi viết code tạo lưới động theo vòng lặp số hoặc khi muốn đặt tỷ lệ kích thước cột/hàng chính xác như `[2, 1]`.",
                  dataMechanism:
                        "`fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2])` chia khung thành lưới ảo 2×2 (cột 0 rộng 2/3, cột 1 rộng 1/3; hàng 0 cao 1/3, hàng 1 cao 2/3) → `fig.add_subplot(gs[:, 0])` tạo 1 `Axes` trải dài hàng 0..1 cột 0 và gắn vào danh sách `fig.axes`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(6, 3.5), layout="constrained")\ngs = fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2])\nax_big = fig.add_subplot(gs[:, 0])\nax_top = fig.add_subplot(gs[0, 1])\nax_bot = fig.add_subplot(gs[1, 1])\nprint("GridSpec axes:", len(fig.axes))',
                  exampleOutput: "GridSpec axes: 3",
                  exampleImage: "./charts/u-3-2-3b.png",
                  beginnerGotcha:
                        "Đặt hai lần `fig.add_subplot(...)` có vùng slice chồng lấn nhau sẽ vẽ đè hoặc xóa mất `Axes` cũ mà không cảnh báo rõ ràng; luôn kiểm tra các lát cắt không giao nhau.",
                  realWorldLink:
                        "Tạo bố cục báo cáo động (như biểu đồ chính kèm histogram phân phối rìa 2 trục).",
                  tier: "later",
            },
            {
                  id: "u-3-2-4",
                  unitCode: "3.2.12",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Tọa độ thanh và nhãn (ax.containers, Rectangle, ax.text)",
                  signature:
                        "ax.bar(...) | ax.containers[0] | b.get_x(), b.get_y(), b.get_width(), b.get_height() | ax.text(x, y, s)",
                  meaning: 'Trong giao diện OOP, mỗi thanh do `ax.bar` hoặc `ax.barh` vẽ là một `Rectangle` Artist nằm trong danh sách **`ax.containers`** (truy xuất tập thanh đầu tiên bằng `ax.containers[0]`). Điểm neo gốc của mỗi `Rectangle` nằm ở **góc dưới-trái** `(b.get_x(), b.get_y())`, kết hợp kích thước ngang **`b.get_width()`** và đứng **`b.get_height()`**. Từ 4 tọa độ đó, bạn dùng **`ax.text(x, y, "chữ", ha="center")`** (căn giữa theo chiều ngang `ha`) để đặt chữ đúng tâm đỉnh cột đứng tại `(b.get_x() + b.get_width() / 2, b.get_height())`, hoặc dùng **`va="center"`** (căn giữa theo chiều dọc `va`) để đặt chữ đúng tâm đầu phải thanh ngang `barh` tại `(b.get_width(), b.get_y() + b.get_height() / 2)`.',
                  why: "Tùy biến định dạng, vị trí hoặc màu sắc nhãn số liệu trực tiếp lên từng thanh trong code OOP khi cần kiểm soát chính xác từng chữ.",
                  dataMechanism:
                        '`ax.bar(...)` và `ax.barh(...)` đều thêm `BarContainer` vào `ax.containers` → vòng lặp `for b in ax.containers[0]:` đọc `(get_x(), get_y(), get_width(), get_height())` của từng `Rectangle` → `ax.text(...)` chèn `Text` Artist căn giữa đỉnh cột đứng (`ha="center"`) hoặc đầu phải thanh ngang (`va="center"`).',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6, 3), layout="constrained")\nax, ax2 = axes\nvertical = ax.bar(["A", "B"], [80.5, 91.2])\nbar = ax.containers[0][0]\nax.text(bar.get_x() + bar.get_width() / 2, bar.get_height(), "80.5", ha="center")\nhorizontal = ax2.barh(["MSc", "PhD"], [82.0, 95.0])\nbarh = ax2.containers[0][0]\nax2.text(barh.get_width(), barh.get_y() + barh.get_height() / 2, "82", va="center")\nprint("bars:", len(ax.containers[0]), len(ax2.containers[0]))',
                  exampleOutput: "bars: 2 2",
                  exampleImage: "./charts/u-3-2-4.png",
                  beginnerGotcha:
                        "Nhầm công thức cột đứng và thanh ngang: với `barh`, giá trị dữ liệu nằm ở `get_width()` chứ không phải `get_height()`, còn tâm theo chiều dọc nằm ở `get_y() + get_height() / 2`.",
                  realWorldLink:
                        "Ghi và đặt nhãn lên thanh trong biểu đồ so sánh các lớp âm thanh.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [35, 40, 43] },
                  ],
                  tier: "later",
            },
            {
                  id: "u-3-3-1",
                  unitCode: "3.3.1",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Đường và vùng đồng mức (contour, contourf)",
                  signature:
                        'cf = ax.contourf(XX, YY, ZZ, levels=20, alpha=0.4, cmap="coolwarm") | ax.contour(XX, YY, ZZ, levels=10, colors="black", linewidths=0.5)',
                  meaning: "Khi muốn biểu diễn một đại lượng thứ 3 (`ZZ`, ví dụ độ cao, hàm mất mát hoặc xác suất dự đoán) trên toàn bộ mặt phẳng 2D `(X, Y)`, trước hết ta dùng `XX, YY = np.meshgrid(x, y)` để nhân bản 2 vector 1D thành 2 ma trận tọa độ 2D phủ kín từng ô lưới, rồi tính giá trị `ZZ` tại mọi ô đó. Sau đó: **`ax.contour(XX, YY, ZZ, levels=..., colors=..., linewidths=...)`** chỉ vẽ các **đường đồng mức mảnh** nối những điểm có cùng giá trị `ZZ` (với `colors` chỉnh màu nét và `linewidths` chỉnh độ dày nét); còn **`ax.contourf(XX, YY, ZZ, levels=..., alpha=..., cmap=...)`** (`f` = *filled*) **tô kín màu** giữa các khoảng mức độ cao đó, thường đi kèm `fig.colorbar(cf, ax=ax)` để đọc thang giá trị.",
                  why: "Vẽ bề mặt hàm mất mát 2D hoặc tô vùng nền phân chia ranh giới quyết định của mô hình phân loại trên mặt phẳng đặc trưng.",
                  dataMechanism:
                        '`XX`, `YY`, `ZZ` có cùng shape 2D `(Ny, Nx)` → `ax.contourf` chia dải giá trị của `ZZ` thành `levels` khoảng, tô màu chuyển sắc bán trong suốt (`alpha=0.5`) và trả về `cf` cho `fig.colorbar(cf, ax=ax)`; sau đó `ax.contour(..., colors="black", linewidths=0.5)` kẻ thêm các đường đồng mức đen nét mảnh chồng lên trên.',
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.linspace(-2, 2, 5)\nXX, YY = np.meshgrid(x, x)\nZZ = XX**2 + YY**2\nfig, ax = plt.subplots(figsize=(5, 3))\ncf = ax.contourf(XX, YY, ZZ, levels=8, alpha=0.5, cmap="viridis")\nax.contour(XX, YY, ZZ, levels=8, colors="black", linewidths=0.5)\nfig.colorbar(cf, ax=ax)\nprint("grid shape:", ZZ.shape, "range:", ZZ.min(), ZZ.max())',
                  exampleOutput: "grid shape: (5, 5) range: 0.0 8.0",
                  exampleImage: "./charts/u-3-3-1.png",
                  beginnerGotcha:
                        "Cả `XX`, `YY`, `ZZ` bắt buộc phải là mảng 2D cùng kích thước. Quên đặt `alpha < 1` khi tô nền `contourf` sẽ che khuất mất các điểm dữ liệu `scatter` vẽ lên trên/dưới.",
                  realWorldLink:
                        "Trực quan hóa ranh giới quyết định phân loại ở `GĐ 6` và bề mặt tối ưu Gradient Descent ở `GĐ 8`.",
                  tier: "later",
            },
            {
                  id: "u-3-3-2",
                  unitCode: "3.3.2",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Thanh sai số và dải biến thiên (errorbar, fill_between)",
                  signature:
                        'ax.errorbar(x, mean, yerr=std, fmt="o-", capsize=4) | ax.fill_between(x, low, high, alpha=0.2)',
                  meaning: 'Một đường trung bình đơn lẻ dễ che giấu việc mô hình chạy ổn định hay dao động mạnh qua các lần thử. Matplotlib cung cấp hai cách vẽ kèm độ sai số quanh giá trị trung bình: **`ax.errorbar(x, mean, yerr=std, fmt="o-", capsize=4)`** gắn các **thanh sai số dọc** `[mean - std, mean + std]` tại từng điểm `x` rời rạc (`yerr` là nửa chiều dài thanh sai số, `capsize` là độ rộng gạch ngang ở hai đầu thanh); còn **`ax.fill_between(x, low, high, alpha=0.2)`** tô một **dải băng mờ liên tục** nằm giữa đường biên dưới `low` và đường biên trên `high` (thường đặt `low = mean - std`, `high = mean + std`) để biểu diễn dải biến thiên mượt theo trục `x`.',
                  why: "Đọc ngay độ ổn định qua độ lệch chuẩn của các fold Cross-Validation (`learning_curve`, `validation_curve`) thay vì chỉ nhìn giá trị trung bình.",
                  dataMechanism:
                        "`errorbar` vẽ đoạn thẳng đứng dài `2 * yerr[i]` lấy `mean[i]` làm tâm; `fill_between` nối các đoạn thẳng dọc từ `(x[i], low[i])` đến `(x[i], high[i])` thành đa giác kín có độ trong suốt `alpha`.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.array([1, 2, 3, 4])\nm = np.array([0.70, 0.80, 0.85, 0.84])\ns = np.array([0.04, 0.03, 0.02, 0.03])\nfig, ax = plt.subplots(figsize=(5, 3))\nax.errorbar(x, m, yerr=s, fmt="o-", capsize=4)\nax.fill_between(x, m - s, m + s, alpha=0.2)\nprint("band at x=3:", round(m[2] - s[2], 2), round(m[2] + s[2], 2))',
                  exampleOutput: "band at x=3: 0.83 0.87",
                  exampleImage: "./charts/u-3-3-2.png",
                  beginnerGotcha:
                        "Trong `fill_between`, nếu mảng `x` không được sắp xếp tăng dần, vùng tô màu sẽ bị đan chéo lộn xộn. Với `errorbar`, truyền `yerr=std` đã là bán kính sai số `±std` — đừng nhân đôi `2 * std` nếu không muốn thanh dài gấp đôi.",
                  realWorldLink:
                        "Vẽ đường `learning_curve` / `validation_curve` (`GĐ 6`) để chẩn đoán Overfitting/Underfitting.",
                  tier: "later",
            },
            {
                  id: "u-3-3-2b",
                  unitCode: "3.3.3",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "[Mở rộng] Chú thích mũi tên tại điểm (ax.annotate)",
                  signature:
                        'ax.annotate("Best", xy=(x0, y0), xytext=(x1, y1), arrowprops={"arrowstyle": "->"})',
                  meaning: 'Khi muốn nhấn mạnh một điểm đặc biệt ngay trên đường cong (như điểm đạt độ chính xác cao nhất hoặc điểm dừng Early Stopping), **`ax.text`** chỉ đặt được chữ đứng yên một chỗ. **`ax.annotate(text, xy=(x0, y0), xytext=(x1, y1), arrowprops={...})`** cho phép vừa đặt hộp chữ vừa vẽ mũi tên nối tới đúng tọa độ cần chỉ: **`xy=(x0, y0)`** là tọa độ **đầu mũi tên chỉ vào điểm dữ liệu**, **`xytext=(x1, y1)`** là tọa độ **đặt hộp chữ chú thích**, còn **`arrowprops`** là dictionary quy định kiểu mũi tên (ví dụ `{"arrowstyle": "->"}`).',
                  why: "Giúp người đọc nhận ra ngay mốc quan trọng (đỉnh hiệu năng, điểm gãy, ngoại lệ) trên đồ thị mà không phải tự dò tọa độ.",
                  dataMechanism:
                        "Matplotlib đặt hộp chữ `text` tại `xytext`, vẽ mũi tên từ mép hộp chữ đó hướng thẳng tới `xy` theo cấu hình `arrowprops`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot([1, 2, 3, 4], [0.70, 0.80, 0.85, 0.84], marker="o")\nax.annotate("Best", xy=(3, 0.85), xytext=(2.2, 0.88), arrowprops={"arrowstyle": "->"})\nax.set_ylim(0.66, 0.91)\nprint("target:", (3, 0.85), "text:", (2.2, 0.88))',
                  exampleOutput: "target: (3, 0.85) text: (2.2, 0.88)",
                  exampleImage: "./charts/u-3-3-2b.png",
                  beginnerGotcha:
                        "Rất dễ nhầm ngược `xy` và `xytext`: `xy` là **điểm đích mũi tên chỉ tới**, còn `xytext` là **nơi đặt văn bản** (đặt ngược sẽ khiến mũi tên chĩa ngược từ dữ liệu ra khoảng trống!).",
                  realWorldLink:
                        "Đánh dấu điểm Early Stopping trong huấn luyện mạng nơ-ron (`GĐ 8`).",
                  tier: "later",
            },
      ],
      mcqs: [
            {
                  id: "q-3-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1e"],
                  assesses: ["u-3-1-1e"],
                  prompt: 'Một notebook gán `plt.rcParams["figure.figsize"] = (9, 4)` sau khi đã tạo một Figure. Nhận định nào đúng?',
                  options: [
                        "Figure đã có đổi kích thước ngay; Figure tiếp theo cũng dùng kích thước mới",
                        "Thiết lập này đổi độ phân giải ảnh thành 9×4 pixel, không đổi kích thước khung",
                        "Figure đã có giữ nguyên; Figure tạo sau dùng mặc định rộng 9 và cao 4 inch",
                        "Thiết lập này ghi đè `figsize` riêng được truyền khi tạo một Figure",
                  ],
                  correctIndex: 2,
                  explanation:
                        '`plt.rcParams` là từ điển cấu hình mặc định toàn cục của Matplotlib cho cả phiên làm việc; đặt `"figure.figsize" = (9, 4)` khiến mọi `plt.figure()` về sau mặc định rộng `9` inch × cao `4` inch.',
            },
            {
                  id: "q-3-1-1b-a",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-1b", "u-3-1-1d"],
                  assesses: ["u-3-1-1d"],
                  prompt: "Khi muốn xem phân phối tần suất của 1.000 giá trị thu nhập liên tục (tự chia khoảng và đếm số lượng mỗi khoảng), nên dùng hàm nào?",
                  options: [
                        "`plt.hist(incomes, bins=20)`",
                        "`plt.bar(incomes, 20)`",
                        "`plt.barh(incomes, 20)`",
                        '`plt.plot(incomes, linestyle="--")`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.hist(data, bins=...)` tự động chia dải giá trị liên tục thành `bins` khoảng và đếm tần suất; còn `plt.bar`/`plt.barh` đòi hỏi bạn truyền sẵn cặp `(nhãn_danh_mục, chiều_cao_cột)`.",
            },
            {
                  id: "q-3-1-2-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-2b"],
                  assesses: ["u-3-1-2b"],
                  prompt: "Vì sao gọi `plt.colorbar()` ngay sau `plt.plot(x, y)` lại gặp `RuntimeError`?",
                  options: [
                        "`plt.plot` vẽ đường nhưng không tạo đối tượng ánh xạ giá trị số sang màu",
                        "`plt.plot` trả về đường vẽ; `plt.colorbar()` có thể suy ra thang màu từ tọa độ Y",
                        "`plt.colorbar()` cần một `cmap` cụ thể ngay cả khi đã có đối tượng ánh xạ màu",
                        "`plt.colorbar()` lấy giá trị trục X làm thang màu nếu đường đã được vẽ trước đó",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.colorbar()` cần một đối tượng đã ánh xạ giá trị số sang bảng màu (như `plt.scatter(x, y, c=mảng_số, cmap=...)`) để đọc dải màu và vẽ thanh chú thích.",
            },
            {
                  id: "q-3-1-3-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3d"],
                  assesses: ["u-3-1-3d"],
                  prompt: 'Khi `plt.show()` chờ đến lúc cửa sổ đóng, vì sao file "chart.png" tạo sau khi lệnh này trả về có thể bị trắng trơn?',
                  codeSnippet:
                        'plt.plot([1, 2, 3], [4, 5, 6])\nplt.show()\nplt.savefig("chart.png", dpi=150, bbox_inches="tight")',
                  options: [
                        "Độ phân giải `dpi=150` quá thấp khiến hình ảnh xuất ra trên đĩa bị mờ và mất nét",
                        "Trong chế độ chờ cửa sổ đóng, `plt.show()` có thể gỡ Figure cũ khỏi pyplot",
                        "Thiếu lời gọi `plt.legend()` trước khi lưu nên Matplotlib bỏ qua không xuất đường vẽ",
                        'Tham số `bbox_inches="tight"` làm trình xuất ảnh cắt mất toàn bộ phần nội dung ra ngoài',
                  ],
                  correctIndex: 1,
                  explanation:
                        "Khi `show()` chờ cửa sổ đóng, lệnh có thể gỡ Figure khỏi pyplot lúc cửa sổ khép lại; vì vậy `plt.savefig(...)` sau đó có thể lưu Figure trống. Lưu trước `show()` là cách an toàn, hoặc giữ `fig` và gọi `fig.savefig(...)`.",
            },
            {
                  id: "q-3-1-3b-a",
                  notebookId: "income_prediction",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3g"],
                  assesses: ["u-3-1-3g"],
                  prompt: "Vì sao sau khi vẽ `bars = plt.barh(names, values)` người ta thường gọi thêm `plt.gca().invert_yaxis()`?",
                  options: [
                        "Để tự động sắp xếp lại danh sách `values` theo thứ tự tăng dần",
                        "Để xoay biểu đồ thanh ngang thành biểu đồ cột đứng như `plt.bar`",
                        "Để lật trục Y đưa hạng mục đầu tiên lên hàng trên cùng thay vì đáy",
                        "Để ẩn toàn bộ các nhãn chữ trên trục Y giúp biểu đồ gọn hơn",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`plt.barh` mặc định đặt phần tử đầu tiên ở `y = 0` (đáy dưới). `plt.gca()` lấy `Axes` hiện hành và `.invert_yaxis()` lật trục Y để hạng mục đầu tiên nằm ở trên cùng.",
            },
            {
                  id: "q-3-2-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-2-1"],
                  assesses: ["u-3-2-1"],
                  prompt: "Trong đoạn code OOP Matplotlib dưới đây, lệnh `ax.plot([1, 2], [3, 4])` trả về đối tượng kiểu nào?",
                  codeSnippet:
                        "fig, ax = plt.subplots()\nres = ax.plot([1, 2], [3, 4])",
                  options: [
                        "Một đối tượng `Line2D` đơn lẻ",
                        "Một `list` chứa các đối tượng `Line2D`",
                        "Một đối tượng `Axes` mới",
                        "Một cặp `(Figure, Axes)` như kết quả của `plt.subplots()`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`ax.plot(...)` trả về danh sách các `Line2D` Artist (`list[Line2D]`), do đó muốn lấy đường vẽ ra phải unpack bằng `line, = ax.plot(...)`.",
            },
            {
                  id: "q-3-2-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 46,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-2"],
                  assesses: ["u-3-2-2"],
                  prompt: "Đoạn code vẽ trong vòng lặp dưới đây gặp `TypeError: 'Axes' object is not subscriptable` khi `n_rows = 1` vì sao?",
                  codeSnippet:
                        "xs, ys = [[1, 2]], [[3, 4]]\nfig, axes = plt.subplots(n_rows, 1)\nfor i in range(n_rows):\n    axes[i].plot(xs[i], ys[i])",
                  options: [
                        "Phương thức `.plot()` không tồn tại trực tiếp trên đối tượng `Axes`",
                        "Hàm `range(n_rows)` trả về danh sách rỗng khi biến `n_rows` bằng `1`",
                        "Tham số số hàng truyền vào hàm `plt.subplots` luôn phải lớn hơn `1`",
                        "Thiếu `squeeze=False` nên khi `n_rows == 1`, `axes` thành `Axes` đơn",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Khi chỉ có một subplot, mặc định `squeeze=True` trả về một `Axes` đơn nên `axes[i]` gây lỗi. Dùng `squeeze=False` để giữ mảng 2D, rồi truy cập từng trục bằng `axes[i, 0]`.",
            },
            {
                  id: "q-3-2-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2c"],
                  assesses: ["u-3-2-2c"],
                  prompt: "Bạn muốn vẽ Loss và Accuracy theo cùng các epoch nhưng dùng hai thang Y khác nhau. Tác dụng nào phù hợp với `ax2 = ax.twinx()`?",
                  options: [
                        "Tạo Axes mới cùng trục X, với thang Y riêng ở bên phải",
                        "Tạo hai Axes cạnh nhau và đồng bộ giới hạn của cả hai trục",
                        "Tạo Axes mới cùng thang Y, nhưng đặt trục X ở cạnh phải",
                        "Thêm một trục Y thứ hai vào cùng Axes mà không tạo Axes khác",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.twinx()` dùng chung trục X nhưng tách trục Y độc lập ở cạnh phải (ví dụ trục trái vẽ `Loss`, trục phải vẽ `Accuracy %`).",
            },
            {
                  id: "q-3-2-2-c",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2b"],
                  assesses: ["u-3-2-2b"],
                  prompt: 'Sau khi vẽ dữ liệu lên `ax`, đoạn `ax.set(title="Loss", xlabel="Epoch", ylabel="Val")` thay đổi phần nào?',
                  options: [
                        "Tiêu đề và hai nhãn trục của Axes đó",
                        "Tên nhãn trong hộp chú giải của từng đường",
                        "Các giá trị X/Y của những điểm đã vẽ",
                        "Kích thước Figure và độ phân giải ảnh xuất ra",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.set(...)` là phương thức tiện lợi để thiết lập hàng loạt thuộc tính (`title`, `xlabel`, `ylabel`, `xlim`, `ylim`) trên cùng một `Axes`.",
            },
            {
                  id: "q-3-2-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-3"],
                  assesses: ["u-3-2-3"],
                  prompt: "Bố cục nào dưới đây sẽ bị `plt.subplot_mosaic(...)` từ chối báo lỗi `ValueError`?",
                  options: [
                        '[["left", "top"], ["left", "bottom"]]',
                        '[["top", "top"], ["left", "right"]]',
                        '[["a", "a"], ["a", "b"]]',
                        '[["a", "b", "c"], ["d", "d", "c"]]',
                  ],
                  correctIndex: 2,
                  explanation:
                        'Trong `[["a", "a"], ["a", "b"]]`, vùng `"a"` tạo thành hình chữ L chứ không phải hình chữ nhật liên tiếp nên `subplot_mosaic` báo `ValueError`.',
            },
            {
                  id: "q-3-2-4-a",
                  notebookId: "urbansound8k",
                  cellIndex: 35,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-2-4"],
                  assesses: ["u-3-2-4"],
                  prompt: "Với `bar = ax.containers[0][0]` lấy từ `ax.barh(...)`, cặp tọa độ nào đặt nhãn qua `ax.text(x, y, ...)` ở đầu phải và chính giữa thanh theo chiều dọc?",
                  options: [
                        "`(bar.get_width(), bar.get_y() + bar.get_height() / 2)`",
                        "`(bar.get_x() + bar.get_width() / 2, bar.get_height())`",
                        "`(bar.get_width(), bar.get_y())`",
                        "`(bar.get_height(), bar.get_y() + bar.get_width() / 2)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.containers[0][0]` lấy thanh đầu tiên. Với thanh ngang, đầu phải có tọa độ X bằng `bar.get_width()` và tâm dọc là `bar.get_y() + bar.get_height()/2`; `va` căn nhãn theo chiều dọc quanh điểm neo đó.",
            },
            {
                  id: "q-3-2-4c-a",
                  notebookId: "urbansound8k",
                  cellIndex: 43,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-4c", "u-3-2-4d"],
                  assesses: ["u-3-2-4c", "u-3-2-4d"],
                  prompt: 'Khi xoay nghiêng nhãn trục X bằng `plt.setp(ax.get_xticklabels(), rotation=30)`, vì sao nên truyền thêm `ha="right"` và gọi `plt.tight_layout()`?',
                  options: [
                        "Để giữ nhãn luôn nằm ngang và tự rút ngắn chuỗi nhãn còn 3 ký tự",
                        "Để neo mép phải chữ dưới vạch tick và tự giãn lề tránh bị cắt chữ",
                        "Để đổi màu chữ trên trục X sang đen đậm và tự ẩn khung viền ngoài",
                        "Để chuyển trục X sang thang logarit và tự thêm lưới dọc lên nền",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`ha="right"` neo đầu phải của dòng chữ nghiêng ngay dưới vạch tick, còn `plt.tight_layout()` tính lại khoảng trống lề để chữ nghiêng không bị cắt mép dưới hay đè sang ô kế bên.',
            },
            {
                  id: "q-3-2-4b-a",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-4f"],
                  assesses: ["u-3-2-4f"],
                  prompt: "Đưa trực tiếp mảng ảnh RGB có shape `(3, 128, 128)` vào `ax.imshow(img)` sẽ gặp lỗi gì?",
                  options: [
                        "Báo lỗi `TypeError` vì `imshow` đòi trục kênh màu nằm cuối",
                        "Ảnh tự xoay ngang 90 độ trên màn hình nhưng không báo lỗi",
                        "Hàm `imshow` chỉ chấp nhận ảnh vuông có kích thước `64×64`",
                        "Ảnh mất hoàn toàn kênh màu đỏ và chỉ hiển thị 2 kênh còn lại",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.imshow` kỳ vọng mảng 3D dạng `(H, W, C)`; khi kênh `C=3` đang ở trục đầu `(3, H, W)` cần chuyển vị thành `(H, W, C)` bằng `np.transpose(img, (1, 2, 0))`.",
            },
            {
                  id: "q-3-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-3-1"],
                  assesses: ["u-3-3-1"],
                  prompt: "Điểm khác nhau giữa `ax.contour(...)` và `ax.contourf(...)` là gì?",
                  options: [
                        "`contour` tự tạo lưới tọa độ, còn `contourf` không chấp nhận `meshgrid`",
                        "`contourf` chỉ vẽ được 1 đường duy nhất trên mặt phẳng tọa độ",
                        "`contour` vẽ các đường đồng mức, còn `contourf` tô kín màu các vùng mức",
                        "`contour` vẽ đồ thị 2D, còn `contourf` bắt buộc dữ liệu là ảnh RGB 3D",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Chữ `f` trong `contourf` viết tắt của *filled* (tô kín vùng màu giữa các mức đồng mức trên lưới 2D).",
            },
            {
                  id: "q-3-3-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-3-2"],
                  assesses: ["u-3-3-2"],
                  prompt: "Qua nhiều lần đo, bạn có một giá trị trung bình và khoảng thấp–cao cho từng mốc thời gian. Muốn tô một dải liên tục quanh đường trung bình, nên dùng cách nào?",
                  options: [
                        "`ax.fill_between(x, low, high, alpha=0.2)` để tô vùng giữa hai đường biên",
                        "`ax.errorbar(x, low, yerr=high)` để nối các đầu thanh sai số thành vùng",
                        "`ax.bar(x, high - low)` để tạo một cột bao quanh đường trung bình",
                        "`ax.scatter(x, high - low)` để tô phần nền giữa hai chuỗi",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`fill_between` tô dải băng mờ liên tục rất gọn cho đường cong nhiều điểm (như learning curve qua nhiều epoch), còn `errorbar` hợp với các điểm đo rời rạc.",
            },
            {
                  id: "q-3-3-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-3-2b"],
                  assesses: ["u-3-3-2b"],
                  prompt: 'Trong `ax.annotate("Peak", xy=(x0, y0), xytext=(x1, y1), arrowprops=...)`, vai trò của `xy` và `xytext` là gì?',
                  options: [
                        "Cả `xy` và `xytext` đều được tính theo tỷ lệ chuẩn hóa `0..1` của cả khung `Figure`",
                        "`xytext` chỉ có tác dụng hiển thị chữ khi không truyền kèm tham số `arrowprops`",
                        "`xy` đặt vị trí hộp chữ chú thích, còn `xytext` đặt đầu mũi tên chỉ vào điểm dữ liệu",
                        "`xy` là điểm mũi tên chỉ vào, còn `xytext` đặt hộp chữ",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Luôn nhớ: `xy` = tọa độ điểm dữ liệu được mũi tên trỏ tới, `xytext` = tọa độ nơi đặt hộp văn bản chú thích.",
            },
            {
                  id: "q-3-1-2c-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-2c"],
                  assesses: ["u-3-1-2c"],
                  prompt: 'Lệnh `plt.grid(True, linestyle="--", alpha=0.3)` đặt tham số `alpha=0.3` nhằm mục đích gì?',
                  options: [
                        "Tăng độ dày của lưới lên 3 pixel để nổi bật hơn đường dữ liệu",
                        "Làm lưới mờ đi (độ đục 30%) để dễ dóng số mà không rối mắt",
                        "Giới hạn lưới chỉ xuất hiện ở 30% phía bên trái đồ thị",
                        "Xoay các đường lưới nghiêng một góc 30 độ",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`alpha` điều chỉnh độ trong suốt trong đoạn `[0.0, 1.0]` (`0.3` = khá mờ), giúp đường lưới hỗ trợ dóng mắt mà không lấn át dữ liệu chính.",
            },
            {
                  id: "q-3-2-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-2-3b"],
                  assesses: ["u-3-2-3b"],
                  prompt: "Cho `gs = fig.add_gridspec(2, 2, width_ratios=[2, 1])`. Gọi `fig.add_subplot(gs[:, 0])` tạo ô đồ thị chiếm vùng nào?",
                  options: [
                        "Toàn bộ hàng trên cùng (`row 0`) kéo dài liên tục qua cả hai cột của khung hình",
                        "Chỉ duy nhất một ô đơn lẻ nằm ở góc trên cùng bên trái tại tọa độ `(0, 0)` của lưới",
                        "Toàn bộ các hàng ở cột trái (`col 0`), rộng 2/3 chiều ngang",
                        "Cả hai cột nằm song song ở hàng dưới cùng (`row 1`) chia đôi theo tỷ lệ bằng nhau",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`gs[:, 0]` lấy toàn bộ các hàng (`:`) tại cột `0`, và vì `width_ratios=[2, 1]` nên cột `0` chiếm `2/(2+1) = 2/3` chiều ngang khung hình.",
            },
            {
                  id: "q-3-1-1b-bar",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-1b"],
                  assesses: ["u-3-1-1b"],
                  prompt: "Khi cần vẽ biểu đồ cột cho 8 tên nghề nghiệp khá dài để chữ không bị chồng chéo trên trục ngang, nên chọn hàm nào?",
                  options: [
                        "`plt.bar(names, vals)` — đặt tên nghề trên trục X và cột đứng",
                        "`plt.barh(names, vals)` — đặt tên nghề cạnh các thanh ngang",
                        "`plt.hist(vals, bins=8)` — đếm giá trị thu nhập trong các khoảng",
                        "`plt.scatter(names, vals)` — đặt mỗi nghề tại một điểm rời rạc",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`plt.barh(names, vals)` xoay các thanh nằm ngang (`h` = horizontal), chừa không gian chiều ngang cho tên nhãn dài dễ đọc.",
            },
            {
                  id: "q-3-1-2-sc",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-2"],
                  assesses: ["u-3-1-2"],
                  prompt: 'Trong `plt.scatter(x, y, s=80, marker="^", edgecolors="black")`, tham số `s=80` quy định đại lượng nào?',
                  options: [
                        "Đường kính của mỗi dấu điểm, đo bằng point",
                        "Số điểm tối đa mà Axes có thể vẽ",
                        "Diện tích của mỗi dấu điểm, đo bằng `point²`",
                        "Độ dày đường viền quanh dấu điểm, đo bằng point",
                  ],
                  correctIndex: 2,
                  explanation:
                        'Trong `plt.scatter`, `s` là **diện tích** của từng ký hiệu (`point²`), không phải bán kính; còn `marker="^"` chọn hình tam giác và `edgecolors="black"` tô viền.',
            },
            {
                  id: "q-3-1-3d-close",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3d"],
                  assesses: ["u-3-1-3d"],
                  prompt: "Khi viết vòng `for` sinh 500 biểu đồ lưu ra file ảnh PNG bằng `plt.figure()` + `plt.savefig(...)`, vì sao cần gọi `plt.close()` sau mỗi lần lưu?",
                  options: [
                        "Vì `plt.savefig` tự động xóa file ảnh vừa ghi nếu chưa gọi `plt.close()` ngay sau đó",
                        "Để giải phóng các `Figure` khỏi bộ nhớ RAM, tránh cảnh báo mở quá nhiều figure và tràn RAM",
                        "Vì thiếu `plt.close()` sẽ khiến các file ảnh PNG xuất ra đều bị mất phần tiêu đề trục",
                        "Để chuyển tự động mọi biểu đồ vừa vẽ thành định dạng vector SVG trên ổ đĩa cứng",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`pyplot` giữ mọi `Figure` đã tạo trong RAM cho tới khi bạn đóng tường minh bằng `plt.close(fig)` hoặc `plt.close("all")`.',
            },
            {
                  id: "q-3-1-1-line",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-1c"],
                  assesses: ["u-3-1-1c"],
                  prompt: "Một biểu đồ có bốn epoch và bốn giá trị loss, nhưng `plt.plot` báo hai dãy có độ dài khác nhau. Cách sửa nhỏ nhất là gì?",
                  codeSnippet:
                        "import matplotlib.pyplot as plt\nepochs = [1, 2, 3, 4]\nloss = [0.8, 0.6, 0.4, 0.3]\nplt.plot(epochs, loss[:-1])",
                  options: [
                        "Dùng `plt.plot(epochs, loss)` để ghép đủ bốn cặp cùng vị trí",
                        "Dùng `plt.plot(epochs[:-1], loss)` vì `plot` tự bỏ điểm thừa ở `loss`",
                        "Đổi thành `plt.scatter(epochs, loss[:-1])`; scatter không cần hai dãy cùng độ dài",
                        "Đổi thành `plt.plot(loss, epochs)`; đảo đối số sẽ làm hai dãy dài bằng nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`loss[:-1]` chỉ còn ba phần tử trong khi `epochs` có bốn; `plot(x, y)` cần một cặp x-y cho mỗi vị trí, nên phải khôi phục đủ bốn giá trị loss.",
            },
            {
                  id: "q-3-1-1-state",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1"],
                  assesses: ["u-3-1-1"],
                  prompt: "Sau `fig_a = plt.figure()`, hai lệnh `plt.plot(...)` liên tiếp chạy mà không tạo Figure khác. Chúng cùng vẽ lên Figure nào?",
                  options: [
                        "Figure hiện hành `fig_a`",
                        "Mỗi lệnh `plt.plot` mở một Figure riêng",
                        "Lệnh thứ hai thay thế đường thứ nhất trên `fig_a`",
                        "Cả hai lệnh chờ đến `plt.show()` rồi mới chọn Figure đích",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.figure(...)` đặt `fig_a` thành Figure hiện hành; các lệnh pyplot tiếp theo vẽ lên Figure đó cho tới khi chọn Figure khác.",
            },
            {
                  id: "q-3-1-3-title",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3"],
                  assesses: ["u-3-1-3"],
                  prompt: "Biểu đồ cần tiêu đề `Validation loss` và nhãn trục X `Epoch`. Dòng nào đang làm mất nhãn X và để thiếu tiêu đề, và nên sửa ra sao?",
                  codeSnippet:
                        'import matplotlib.pyplot as plt\nplt.xlabel("Epoch")\nplt.xlabel("Validation loss")',
                  options: [
                        'Sửa dòng thứ hai thành `plt.title("Validation loss")`',
                        'Sửa dòng thứ nhất thành `plt.title("Epoch")`',
                        'Sửa dòng thứ hai thành `plt.ylabel("Validation loss")`',
                        'Thêm `plt.title("Validation loss")` nhưng giữ nguyên cả hai lệnh `xlabel`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "Hai lần gọi `xlabel` khiến lệnh sau ghi đè nhãn `Epoch`; thay lần gọi thứ hai bằng `title` sẽ đặt tiêu đề mà vẫn giữ nhãn X.",
            },
            {
                  id: "q-3-1-3b-label",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3b"],
                  assesses: ["u-3-1-3b"],
                  prompt: "Sau `bars = plt.bar(names, values)`, cách nào dùng nhóm thanh vừa tạo để đặt nhãn giá trị lên từng thanh?",
                  options: [
                        "`plt.bar_label(bars)`",
                        "`plt.legend(bars)`",
                        "`plt.colorbar(bars)`",
                        "`plt.xlabel(bars)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.bar_label` nhận container thanh trả về từ hàm vẽ rồi thêm nhãn lên các thanh đó.",
            },
            {
                  id: "q-3-1-1c-index",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-1-1c"],
                  assesses: ["u-3-1-1c"],
                  prompt: "Khi chỉ truyền `values = [7, 3, 8]` vào `plt.plot(values)`, Matplotlib dùng dãy nào làm tọa độ X?",
                  codeSnippet: "values = [7, 3, 8]\nplt.plot(values)",
                  options: [
                        "`[0, 1, 2]`, tức vị trí của từng giá trị",
                        "`[7, 3, 8]`, cùng dãy này được dùng cho cả X và Y",
                        "`[1, 2, 3]`, tức vị trí bắt đầu từ 1",
                        "Không có tọa độ X nên Matplotlib không vẽ được",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với một dãy Y, `plt.plot` dùng các vị trí `0, 1, 2, ...` làm X; các giá trị 7, 3, 8 là tọa độ Y.",
            },
            {
                  id: "q-3-1-1b-pairing",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-1-1b"],
                  assesses: ["u-3-1-1b"],
                  prompt: 'Với `names = ["Bus", "Train"]` và `values = [14, 9]`, mỗi thanh của `plt.barh(names, values)` biểu diễn cặp nào?',
                  codeSnippet:
                        'names = ["Bus", "Train"]\nvalues = [14, 9]\nplt.barh(names, values)\nprint(list(zip(names, values)))',
                  options: [
                        "Bus → 14; Train → 9",
                        "Bus → 9; Train → 14",
                        "Bus → 14; Train → 14",
                        "Hai tên là trục giá trị; hai số là nhãn thanh",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`barh` ghép phần tử cùng vị trí: `names[0]` với `values[0]`, rồi `names[1]` với `values[1]`.",
            },
            {
                  id: "q-3-1-1d-edge",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "trace",
                  prerequisites: ["u-3-1-1d"],
                  assesses: ["u-3-1-1d"],
                  prompt: "Các số đếm nào được trả về khi dữ liệu `[2, 4, 6, 8]` được chia theo đúng ba khoảng có biên `[2, 4, 6, 8]`?",
                  codeSnippet:
                        "counts, edges, _ = plt.hist([2, 4, 6, 8], bins=[2, 4, 6, 8])\nprint(counts)",
                  options: [
                        "`[1., 1., 2.]`",
                        "`[2., 1., 1.]`",
                        "`[1., 2., 1.]`",
                        "`[1., 1., 1.]`; giá trị 8 nằm ngoài các khoảng",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Các khoảng đầu nhận giá trị ở biên trái; bin cuối cũng nhận giá trị lớn nhất 8, nên số đếm là 1, 1 và 2.",
            },
            {
                  id: "q-3-1-2-context",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-2"],
                  assesses: ["u-3-1-2"],
                  prompt: "Một bảng ghi chiều cao và cân nặng của từng người; thứ tự hàng không biểu thị thời gian. Biểu đồ nào giữ từng cặp đo mà không nối chúng thành một đường?",
                  options: [
                        "`plt.scatter(height, weight)`",
                        "`plt.plot(height, weight)`",
                        "`plt.hist(weight, bins=10)`",
                        "`plt.bar(height, weight)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Scatter đặt mỗi cặp `(height[i], weight[i])` thành một điểm rời; `plot` sẽ nối các điểm theo thứ tự dữ liệu.",
            },
            {
                  id: "q-3-1-2-style",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-2"],
                  assesses: ["u-3-1-2"],
                  prompt: "Điểm hiện tại có `s=36`; muốn dùng dấu vuông, viền đen và diện tích `s=100`, bộ tham số nào đặt đủ ba mục tiêu?",
                  options: [
                        '`marker="s", edgecolors="black", s=100`',
                        '`marker="s", color="black", s=36`',
                        '`marker="o", edgecolors="black", s=100`',
                        '`marker="s", edgecolors="red", s=100`',
                  ],
                  correctIndex: 0,
                  explanation:
                        '`marker="s"` chọn hình vuông, `edgecolors` đặt màu viền, còn `s` điều chỉnh diện tích dấu điểm.',
            },
            {
                  id: "q-3-1-2c-grid",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-2c"],
                  assesses: ["u-3-1-2c"],
                  prompt: "Bạn muốn bật lưới nét chấm mờ để dóng tọa độ mà không lấn át điểm dữ liệu. Lời gọi nào phù hợp?",
                  options: [
                        '`plt.grid(True, linestyle=":", alpha=0.25)`',
                        '`plt.scatter(x, y, linestyle=":", alpha=0.25)`',
                        '`plt.grid(True, marker=":", alpha=0.25)`',
                        '`plt.grid(True, linestyle=":", s=0.25)`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.grid` bật lưới; `linestyle` chọn nét chấm và `alpha` làm lưới trong suốt hơn.",
            },
            {
                  id: "q-3-1-3-label-vs-legend",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-3e"],
                  assesses: ["u-3-1-3e"],
                  prompt: 'Một đường được vẽ bằng `plt.plot(x, y, label="Validation")`. Phát biểu nào mô tả đúng `label` ở đây?',
                  options: [
                        "Nó đặt tên cho mục chú giải của đường; cần gọi `plt.legend()` để hiện hộp chú giải",
                        "Nó đặt chữ `Validation` làm nhãn trục Y",
                        "Nó đổi tiêu đề Axes thành `Validation`",
                        "Nó ghi `Validation` cạnh từng điểm của đường",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`label` gắn tên với đường; `plt.legend()` mới tạo hộp chú giải hiển thị các tên đã gắn.",
            },
            {
                  id: "q-3-1-3c-nonpositive",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3c"],
                  assesses: ["u-3-1-3c"],
                  prompt: 'Dữ liệu Y có cả `0`, số âm và số dương. Điều gì cần lưu ý khi đặt `plt.yscale("log")`?',
                  options: [
                        "Thang log không biểu diễn được giá trị 0 hoặc số âm trên trục Y",
                        "Thang log lấy trị tuyệt đối của số âm rồi biểu diễn giá trị dương đó",
                        "Thang log thay đổi nhãn, còn số 0 và số âm vẫn xuất hiện tại vị trí ban đầu",
                        "Thang log yêu cầu các giá trị Y phải là số nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Logarit thực chỉ xác định với giá trị dương; số 0 và số âm không nằm trên thang logarit thông thường.",
            },
            {
                  id: "q-3-1-figure-state",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-1"],
                  assesses: ["u-3-1-1"],
                  prompt: "Hai biểu đồ cần nằm trên hai Figure riêng. Cần làm gì giữa hai nhóm lệnh `plt.plot(...)`?",
                  codeSnippet:
                        "plt.plot([1, 2], [3, 4])\nplt.plot([1, 2], [4, 3])",
                  options: [
                        "Gọi `plt.figure()` để đặt Figure thứ hai làm hiện hành trước khi vẽ nhóm thứ hai",
                        "Gọi `plt.show()` giữa hai nhóm lệnh để lệnh vẽ sau chuyển sang Figure khác",
                        "Gán kết quả `plt.plot(...)` vào biến mới để tạo Figure riêng",
                        "Đặt dữ liệu X của biểu đồ thứ hai vào biến mới để pyplot chọn Figure khác",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plt.figure()` tạo Figure mới và đặt nó làm hiện hành; các lệnh pyplot tiếp theo vẽ lên Figure đó.",
            },
            {
                  id: "q-3-1-3b-padding",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3b"],
                  assesses: ["u-3-1-3b"],
                  prompt: "Sau khi vẽ các thanh trong `bars`, muốn hiện giá trị có dấu phân cách hàng nghìn, bỏ phần thập phân và cách thanh 4 point, lời gọi nào phù hợp?",
                  codeSnippet:
                        'bars = plt.bar(["East", "West"], [12500, 9300])',
                  options: [
                        '`plt.bar_label(bars, fmt="{:,.0f}", padding=4)`',
                        '`plt.bar_label(names, fmt="{:,.0f}", padding=4)`',
                        '`plt.bar_label(bars, fmt="{:.4f}", padding=0)`',
                        '`plt.bar_label(bars, fmt="{:,.0f}", label_type="center")`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`bars` là nhóm thanh cần gắn nhãn; `{:,.0f}` thêm phân cách hàng nghìn và không in phần thập phân, còn `padding` đặt khoảng cách.",
            },
            {
                  id: "q-3-2-1-unpack",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-1"],
                  assesses: ["u-3-2-1"],
                  prompt: "Vì sao đoạn code dưới đây gặp lỗi khi gọi `set_linewidth`?",
                  codeSnippet:
                        "fig, ax = plt.subplots()\nline = ax.plot([1, 2], [3, 5])\nline.set_linewidth(2)",
                  options: [
                        "`ax.plot` trả về một list; `line` đang là list chứ không phải đối tượng `Line2D`",
                        "`ax.plot` trả về một Axes; `set_linewidth` chỉ thuộc Figure",
                        "`set_linewidth` chỉ nhận số nguyên, nên giá trị 2 không đúng kiểu",
                        "`plt.subplots` không tạo Axes cho đến khi gọi `plt.show()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.plot` trả về list chứa các `Line2D`; gán cả list vào `line` nên không gọi được phương thức của một đường đơn lẻ.",
            },
            {
                  id: "q-3-2-2-share",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-2-2"],
                  assesses: ["u-3-2-2"],
                  prompt: "Hai biểu đồ cạnh nhau so sánh cùng một đại lượng Y; để cùng giới hạn Y giúp so độ cao trực quan, nên chọn thiết lập nào?",
                  codeSnippet:
                        "fig, axes = plt.subplots(1, 2)\naxes[0].plot([1, 2], [0.4, 0.8])\naxes[1].plot([1, 2], [0.5, 0.7])",
                  options: [
                        "`sharey=True`",
                        "`sharex=True`",
                        "`squeeze=False`",
                        '`layout="constrained"`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`sharey=True` dùng chung giới hạn trục Y giữa các Axes; `sharex` áp dụng cho trục X.",
            },
            {
                  id: "q-3-2-4d-after-labels",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-4d"],
                  assesses: ["u-3-2-4d"],
                  prompt: "Bạn gọi `plt.tight_layout()` rồi mới thêm và xoay nhãn trục dài. Chữ vẫn bị cắt ở mép Figure. Bước nào nên chuyển đến sau khi thêm nhãn?",
                  options: [
                        "Gọi `plt.tight_layout()` lần nữa sau khi thiết lập xong nhãn",
                        "Gọi `plt.figure()` sau nhãn để Figure cũ tự điều chỉnh lề",
                        "Gọi `plt.grid(True)` để lưới đẩy nhãn vào bên trong",
                        "Gọi `plt.close()` trước khi thêm nhãn để giải phóng khoảng trống",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`tight_layout` tính khoảng lề dựa trên nội dung đã có tại thời điểm gọi; cần gọi sau khi thiết lập nhãn cần bố trí.",
            },
            {
                  id: "q-3-2-4c-tick-params",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-2-4c"],
                  assesses: ["u-3-2-4c"],
                  prompt: "Khi chỉ cần xoay nhãn tick trục X, không cần lấy danh sách đối tượng Text để đặt thêm thuộc tính, cách nào trực tiếp?",
                  options: [
                        '`ax.tick_params(axis="x", rotation=45)`',
                        '`plt.setp(ax.get_xticklabels(), rotation=45, ha="right")`',
                        '`ax.spines["bottom"].set_visible(45)`',
                        '`ax.set(xlabel="rotation=45")`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ax.tick_params` có thể đặt góc xoay tick label theo trục; `plt.setp` hữu ích khi cần chỉnh thêm thuộc tính của từng nhãn Text.",
            },
            {
                  id: "q-3-2-4b-common-scale",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-4b"],
                  assesses: ["u-3-2-4b"],
                  prompt: "Hai ma trận dùng cùng một colormap và được vẽ cạnh nhau để so sánh cùng một đại lượng nhưng giá trị lớn nhất khác nhau. Làm sao để cùng một màu mang cùng ý nghĩa số ở cả hai hình?",
                  options: [
                        "Truyền cùng cặp `vmin` và `vmax` cho cả hai lần gọi `imshow`",
                        "Dùng hai `cmap` khác nhau để mỗi hình tận dụng hết dải màu",
                        'Đặt `origin="lower"` ở hình đầu và `origin="upper"` ở hình sau',
                        "Gọi `fig.colorbar` hai lần mà không thay đổi giới hạn màu",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Cùng `vmin`/`vmax` khiến hai hình ánh xạ cùng miền số vào cùng thang màu, nên màu tương ứng cùng một giá trị.",
            },
            {
                  id: "q-3-1-3-axis-labels",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3"],
                  assesses: ["u-3-1-3"],
                  prompt: "Một biểu đồ theo dõi loss qua các bước huấn luyện lại hiện `Training step` trên trục Y và `Loss` trên trục X. Dòng code nào cần sửa?",
                  codeSnippet:
                        'import matplotlib.pyplot as plt\nplt.xlabel("Loss")\nplt.ylabel("Training step")',
                  options: [
                        'Đổi thành `plt.xlabel("Training step")` và `plt.ylabel("Loss")`',
                        'Chỉ đổi `plt.title("Loss")`; nhãn hai trục hiện tại đã đúng',
                        'Đổi cả hai lệnh thành `plt.legend("Training step", "Loss")`',
                        "Đảo thứ tự hai dòng mà giữ nguyên đối số của `xlabel` và `ylabel`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Training step là biến độc lập trên trục X còn Loss là đại lượng đo trên trục Y; code hiện tại gắn nhãn ngược nên phải đổi cả hai nhãn.",
            },
            {
                  id: "q-3-1-1f-gray-print",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-1f"],
                  assesses: ["u-3-1-1f"],
                  prompt: "Hai đường sẽ được in bằng thang xám. Cách định kiểu nào vẫn giúp phân biệt chúng khi màu sắc không còn?",
                  options: [
                        "Dùng kiểu nét hoặc dấu điểm khác nhau cho từng đường",
                        "Chọn hai màu khác nhau nhưng giữ cùng kiểu nét và dấu điểm",
                        "Tăng kích thước Figure nhưng giữ nguyên cách vẽ hai đường",
                        "Đổi giới hạn trục Y nhưng giữ nguyên kiểu nét và dấu điểm",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Kiểu nét và dấu điểm mã hóa khác biệt bằng hình dạng, nên vẫn phân biệt được đường khi bản in không giữ màu.",
            },
            {
                  id: "q-3-1-1e-override",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-1e"],
                  assesses: ["u-3-1-1e"],
                  prompt: 'Mặc định đang là `plt.rcParams["figure.figsize"] = (9, 4)`. Cần một Figure vuông 4×4 inch mà không đổi mặc định cho Figure sau. Chọn cách nào?',
                  options: [
                        "`plt.figure(figsize=(4, 4))`",
                        '`plt.rcParams["figure.figsize"] = (4, 4)`',
                        "`plt.figure(dpi=(4, 4))`",
                        "`plt.figure(figsize=(9, 4))`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Truyền `figsize` cho một lần gọi `plt.figure` ghi đè kích thước của Figure đó; `rcParams` vẫn giữ mặc định đã đặt.",
            },
            {
                  id: "q-3-1-3e-missing-legend",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-3e"],
                  assesses: ["u-3-1-3e"],
                  prompt: 'Đường đã được vẽ với `label="Train"`, nhưng tên chưa xuất hiện trong hộp chú giải. Bước nào còn thiếu?',
                  options: [
                        "Gọi `plt.legend()` sau khi gắn nhãn cho đường",
                        "Gọi `plt.xlabel()` với chuỗi `Train`",
                        'Truyền `label="Train"` thêm lần nữa vào `plt.title()`',
                        "Gọi `plt.grid(True)` sau khi vẽ đường",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`label` lưu tên của đường; gọi `plt.legend()` để thu thập các tên đã gắn và hiển thị hộp chú giải.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-3-1-1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1f"],
                  assesses: ["u-3-1-1f"],
                  prompt: "Vẽ đường nét đứt kèm dấu tròn tại mỗi điểm dữ liệu bằng `pyplot`:",
                  codeTemplate:
                        'plt.plot(epochs, val_acc, ___BLANK___="--", ___BLANK___="o")',
                  answer: "linestyle",
                  blanks: [
                        {
                              id: "b1",
                              answer: "linestyle",
                              hint: "Tham số chỉnh kiểu nét vẽ liền/đứt/chấm",
                        },
                        {
                              id: "b2",
                              answer: "marker",
                              hint: "Tham số chỉnh ký hiệu tại mỗi điểm dữ liệu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "linestyle",
                        "marker",
                        "edgecolors",
                        "cmap",
                        "bins",
                  ],
                  hint: "Hai tham số định kiểu đường nối và ký hiệu điểm trên `plt.plot`.",
                  explanation:
                        '`linestyle="--"` vẽ nét gạch đứt còn `marker="o"` đặt chấm tròn tại từng tọa độ `(x, y)`.',
            },
            {
                  id: "fb-3-1-2",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-2", "u-3-1-2b"],
                  assesses: ["u-3-1-2b"],
                  prompt: 'Tô màu các điểm phân tán theo mảng nhãn `y_cls` dùng bảng màu `"viridis"` và viền đen:',
                  codeTemplate:
                        'plt.scatter(x1, x2, ___BLANK___=y_cls, ___BLANK___="viridis", edgecolors="black")',
                  answer: "c",
                  blanks: [
                        {
                              id: "b1",
                              answer: "c",
                              hint: "Tham số ngắn nhận mảng giá trị màu trong scatter",
                        },
                        {
                              id: "b2",
                              answer: "cmap",
                              hint: "Tham số chọn tên bảng chuyển sắc màu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["c", "cmap", "s", "label", "color"],
                  hint: "Tham số mảng màu viết tắt 1 chữ cái và tham số bảng màu của Matplotlib.",
                  explanation:
                        '`c=y_cls` gán giá trị số cho từng điểm để ánh xạ qua bảng màu `cmap="viridis"`.',
            },
            {
                  id: "fb-3-1-3",
                  notebookId: "income_prediction",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3g"],
                  assesses: ["u-3-1-3g"],
                  prompt: "Lấy `Axes` hiện hành của `pyplot` để đảo ngược trục Y cho hạng nhất lên trên cùng:",
                  codeTemplate: "plt.___BLANK___().___BLANK___()",
                  answer: "gca",
                  blanks: [
                        { id: "b1", answer: "gca", hint: "Get Current Axes" },
                        {
                              id: "b2",
                              answer: "invert_yaxis",
                              hint: "Phương thức đảo chiều trục tung",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "gca",
                        "invert_yaxis",
                        "gcf",
                        "tight_layout",
                        "show",
                  ],
                  hint: "Hàm viết tắt của Get Current Axes và phương thức lật trục tung.",
                  explanation:
                        "`plt.gca()` trả về `Axes` hiện hành, sau đó `.invert_yaxis()` đảo chiều trục Y từ trên xuống dưới.",
            },
            {
                  id: "fb-3-2-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-1b"],
                  assesses: ["u-3-2-1b"],
                  prompt: "Ẩn hai đường khung viền trên và phải của ô `ax` bằng cách chỉnh `Artist` tương ứng:",
                  codeTemplate:
                        'ax.___BLANK___["top"].set_visible(False)\nax.___BLANK___["right"].set_visible(False)',
                  answer: "spines",
                  blanks: [
                        {
                              id: "b1",
                              answer: "spines",
                              hint: "Thuộc tính chứa 4 đường khung viền của Axes",
                        },
                        {
                              id: "b2",
                              answer: "spines",
                              hint: "Truy cập đường khung cạnh phải",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["spines", "ticks", "axes", "lines"],
                  hint: 'Thuộc tính từ điển gồm `"top"`, `"bottom"`, `"left"`, `"right"` trên `Axes`.',
                  explanation:
                        "`ax.spines[side]` quản lý 4 đường viền `Spine` Artist bao quanh khung vẽ của `Axes`.",
            },
            {
                  id: "fb-3-2-2",
                  notebookId: "urbansound8k",
                  cellIndex: 46,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2"],
                  assesses: ["u-3-2-2"],
                  prompt: "Ép `axes` trả về từ `plt.subplots` luôn là mảng 2D `(n, 1)` kể cả khi `n = 1`:",
                  codeTemplate:
                        "fig, axes = plt.subplots(n, 1, ___BLANK___=False)",
                  answer: "squeeze",
                  choices: ["squeeze", "sharex", "tight", "flatten"],
                  hint: "Tham số tắt việc tự động co bỏ chiều kích thước 1.",
                  explanation:
                        "`squeeze=False` giữ `axes` luôn có đủ 2 chỉ số `[r, c]` kể cả khi `n = 1`.",
            },
            {
                  id: "fb-3-2-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-3"],
                  assesses: ["u-3-2-3"],
                  prompt: 'Tạo bố cục lưới bất đối xứng theo tên vùng `"main"`, `"side_a"`, `"side_b"`:',
                  codeTemplate:
                        'fig, axd = plt.___BLANK___([["main", "side_a"], ["main", "side_b"]])',
                  answer: "subplot_mosaic",
                  choices: ["subplot_mosaic", "subplots", "GridSpec", "figure"],
                  hint: "Hàm của `plt` nhận bản đồ 2D các chuỗi tên ô và trả về `dict`.",
                  explanation:
                        "`plt.subplot_mosaic(...)` tạo các vùng ô theo sơ đồ ký tự và trả về `(fig, dict_cua_Axes)`.",
            },
            {
                  id: "fb-3-2-4",
                  notebookId: "urbansound8k",
                  cellIndex: 43,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-4c"],
                  assesses: ["u-3-2-4c"],
                  prompt: "Xoay nghiêng các nhãn chữ trên trục X của ô `ax` đi 15 độ và căn lề phải:",
                  codeTemplate:
                        'plt.___BLANK___(ax.___BLANK___(), rotation=15, ha="right")',
                  answer: "setp",
                  blanks: [
                        {
                              id: "b1",
                              answer: "setp",
                              hint: "Hàm đặt thuộc tính hàng loạt cho danh sách Artist",
                        },
                        {
                              id: "b2",
                              answer: "get_xticklabels",
                              hint: "Phương thức lấy danh sách Text nhãn trục X",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "setp",
                        "get_xticklabels",
                        "tick_params",
                        "spines",
                        "containers",
                  ],
                  hint: "Hàm thuộc tính hàng loạt của `plt` áp dụng lên danh sách nhãn lấy từ trục X.",
                  explanation:
                        '`plt.setp(ax.get_xticklabels(), rotation=15, ha="right")` xoay và neo gọn toàn bộ `Text` Artist trên trục X.',
            },
            {
                  id: "fb-3-3-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-3-1"],
                  assesses: ["u-3-3-1"],
                  prompt: "Tô kín màu các vùng mức đồng mức trên lưới tọa độ `XX, YY` với độ cao `ZZ`:",
                  codeTemplate:
                        "cf = ax.___BLANK___(XX, YY, ZZ, levels=20, alpha=0.4)",
                  answer: "contourf",
                  choices: ["contourf", "contour", "imshow", "scatter"],
                  hint: "Hàm vẽ đồng mức có tô màu kín giữa các khoảng mức.",
                  explanation:
                        "`ax.contourf(...)` tô kín màu từng vùng mức độ cao trên mặt phẳng lưới 2D.",
            },
            {
                  id: "fb-3-3-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-3-2"],
                  assesses: ["u-3-3-2"],
                  prompt: "Tô vùng dải biến thiên mờ giữa hai đường `low` và `high` theo trục `epochs`:",
                  codeTemplate: "ax.___BLANK___(epochs, low, high, alpha=0.2)",
                  answer: "fill_between",
                  choices: ["fill_between", "errorbar", "annotate", "plot"],
                  hint: "Phương thức tô kín khoảng giữa hai đường cong y1 và y2.",
                  explanation:
                        "`ax.fill_between(x, y1, y2, alpha=...)` tô dải sai số hoặc độ lệch chuẩn quanh đường trung bình.",
            },
            {
                  id: "fb-3-2-4b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-4b"],
                  assesses: ["u-3-2-4b"],
                  prompt: "Vẽ ma trận `spec` với hàng đầu ở đáy dưới, cố định thang màu từ 0 đến 5 và lưu tham chiếu để vẽ colorbar:",
                  codeTemplate:
                        'im = ax.___BLANK___(spec, cmap="magma", ___BLANK___="lower", vmin=0, vmax=5)\nfig.colorbar(im, ax=ax)',
                  answer: "imshow",
                  blanks: [
                        {
                              id: "b1",
                              answer: "imshow",
                              hint: "Phương thức hiển thị ma trận 2D thành hình ảnh",
                        },
                        {
                              id: "b2",
                              answer: "origin",
                              hint: "Tham số đặt gốc tọa độ y ở phía dưới",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["imshow", "origin", "colorbar", "aspect", "plot"],
                  hint: "Hàm vẽ ảnh/ma trận trên Axes và tham số chọn vị trí gốc trục Y.",
                  explanation:
                        '`ax.imshow(..., origin="lower", vmin=0, vmax=5)` đặt hàng `0` ở đáy dưới và ánh xạ các hình trên cùng miền màu từ 0 đến 5 để so sánh nhất quán.',
            },
            {
                  id: "fb-3-1-3c",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3c"],
                  assesses: ["u-3-1-3c"],
                  prompt: "Giới hạn X từ 0 đến 10, giới hạn Y từ 1 đến 100, rồi hiển thị Y theo thang logarit:",
                  codeTemplate:
                        'plt.___BLANK___(0, 10)\nplt.___BLANK___(1, 100)\nplt.___BLANK___("log")',
                  answer: "xlim",
                  blanks: [
                        {
                              id: "b1",
                              answer: "xlim",
                              hint: "Hàm giới hạn vùng hiển thị của trục X",
                        },
                        {
                              id: "b2",
                              answer: "ylim",
                              hint: "Hàm giới hạn vùng hiển thị của trục Y",
                        },
                        {
                              id: "b3",
                              answer: "yscale",
                              hint: "Hàm đổi thang đo trục Y (linear/log)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["xlim", "yscale", "ylim", "xscale", "log"],
                  hint: "Chọn hai hàm đặt vùng nhìn của X/Y và một hàm đổi kiểu thang đo.",
                  explanation:
                        '`plt.xlim(0, 10)` và `plt.ylim(1, 100)` giới hạn riêng vùng nhìn hai trục; `plt.yscale("log")` đổi cách ánh xạ trục Y sang logarit.',
            },
            {
                  id: "fb-3-2-2b-limits",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2b"],
                  assesses: ["u-3-2-2b"],
                  prompt: "Đặt giới hạn X từ 0 đến 12 và giới hạn Y từ 0 đến 1 trên `ax` bằng một lời gọi:",
                  codeTemplate:
                        "ax.set(___BLANK___=(0, 12), ___BLANK___=(0, 1))",
                  answer: "xlim",
                  blanks: [
                        {
                              id: "b1",
                              answer: "xlim",
                              hint: "Giới hạn của trục hoành",
                        },
                        {
                              id: "b2",
                              answer: "ylim",
                              hint: "Giới hạn của trục tung",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["xlim", "ylim", "xlabel", "ylabel"],
                  hint: "Hai từ khóa tương ứng với giới hạn của X và Y.",
                  explanation:
                        "`ax.set(xlim=(...), ylim=(...))` đặt hai cặp giới hạn trên cùng Axes; giá trị mỗi cặp là đầu và cuối vùng nhìn.",
            },
            {
                  id: "fb-3-2-4f-transpose",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-4f"],
                  assesses: ["u-3-2-4f"],
                  prompt: "Chuyển `img_chw` có shape `(3, 4, 5)` từ thứ tự kênh-chiều cao-chiều rộng sang `(H, W, 3)` để đưa vào `imshow`:",
                  codeTemplate:
                        "img_hwc = np.transpose(img_chw, (___BLANK___))\nprint(img_hwc.shape)",
                  answer: "1, 2, 0",
                  choices: ["1, 2, 0", "0, 1, 2", "2, 0, 1", "2, 1, 0"],
                  inputMode: "token-bank",
                  hint: "Đưa hai chiều không gian lên trước, rồi chuyển kênh màu ra cuối.",
                  explanation:
                        "`(1, 2, 0)` hoán vị `(C, H, W)` thành `(H, W, C)`, nên shape mới là `(4, 5, 3)`.",
            },
      ],
      reorders: [
            {
                  id: "ro-3-1-3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: [
                        "u-3-1-1",
                        "u-3-1-1c",
                        "u-3-1-3e",
                        "u-3-1-3d",
                  ],
                  assesses: ["u-3-1-3e", "u-3-1-3d"],
                  prompt: "Sắp xếp thứ tự đúng các lệnh `pyplot` để tạo khung hình, vẽ đường có chú thích và lưu file ảnh không bị trắng trang:",
                  correctLines: [
                        "plt.figure(figsize=(8, 4))",
                        'plt.plot([1, 2, 3], [0.6, 0.75, 0.85], label="Val Acc")',
                        "plt.legend()",
                        'plt.savefig("acc.png", dpi=150, bbox_inches="tight")',
                        "plt.show()",
                  ],
                  hint: "Mở khung giấy trước, vẽ và bật chú thích; lưu trước `plt.show()` là thứ tự an toàn khi lệnh này chờ cửa sổ đóng.",
                  explanation:
                        "Lưu bằng `plt.savefig(...)` trước `plt.show()` là cách an toàn nhất vì `show()` có thể gỡ Figure khỏi pyplot sau khi cửa sổ đóng; nếu cần lưu sau đó, giữ `fig` và dùng `fig.savefig(...)`. Gọi `plt.legend()` sau `plt.plot(..., label=...)` mới thu thập được nhãn.",
            },
      ],
};
