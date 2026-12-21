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
                  title: "Phong cách pyplot (plt.*): Vẽ, Scatter & Lưu hình chuẩn",
                  subtitle: "plt.rcParams, plt.figure, plot/bar/barh/hist, scatter đầy đủ, grid/colorbar, trang trí, gca & savefig.",
                  difficulty: "basic",
            },
            {
                  groupCode: "3.2",
                  title: "Phân cấp Artist, Hệ Figure/Axes & Bố cục Lưới Nâng cao",
                  subtitle: "Artist tree, subplots(squeeze=False, sharex, sharey), twinx, GridSpec, subplot_mosaic, tọa độ thanh & imshow.",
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
                  id: "u-3-1-1",
                  unitCode: "3.1.1",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Mô hình state-machine (pyplot), plt.rcParams, plt.figure & plt.plot (linestyle, marker)",
                  signature:
                        'plt.rcParams["figure.figsize"] = (9, 4) | plt.figure(figsize=(9, 4)) | plt.plot(x, y, linestyle="--", marker="o")',
                  meaning: 'Matplotlib là thư viện vẽ biểu đồ phổ biến nhất của Python; `import matplotlib.pyplot as plt` nạp giao diện **`pyplot`** hoạt động theo cơ chế **state-machine** (máy trạng thái): `plt` luôn ngầm giữ một **"khung hình hiện hành"** (gồm `Figure` = tờ giấy trắng bên ngoài, và `Axes` = vùng trục tọa độ X/Y bên trong) để mọi lệnh `plt.*` sau đó tự động vẽ lên đó. **`plt.rcParams`** là từ điển cấu hình mặc định toàn cục cho cả phiên làm việc (ví dụ đặt `"figure.figsize"` để mọi khung hình tạo sau đó đều rộng `9` inch × cao `4` inch). **`plt.figure(figsize=(w, h))`** chủ động mở một tờ giấy mới và đặt nó làm khung hiện hành. **`plt.plot(x, y, linestyle="--", marker="o")`** nối lần lượt từng cặp tọa độ `(x[i], y[i])` thành đường gấp khúc, trong đó `linestyle` chỉnh kiểu nét (`"-"` liền, `"--"` gạch đứt, `":"` chấm) còn `marker` gắn ký hiệu (`"o"` tròn, `"s"` vuông, `"^"` tam giác) tại mỗi điểm dữ liệu.',
                  why: 'Hiểu cơ chế "khung hiện hành" giúp tránh lỗi vẽ chồng nhiều biểu đồ vào cùng một hình, đồng thời `linestyle`/`marker` giúp phân biệt nhiều đường ngay cả khi in đen trắng.',
                  dataMechanism:
                        '`plt.rcParams["figure.figsize"] = (9, 4)` lưu kích thước mặc định `[9.0, 4.0]` vào bộ cấu hình → khi gọi `plt.figure()` không truyền tham số, Matplotlib đọc giá trị đó để tạo khung `9×4` inch → `plt.plot(...)` vẽ đường nối các điểm lên vùng trục bên trong khung vừa tạo.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.rcParams["figure.figsize"] = (9, 4)\nfig = plt.figure()\nplt.plot([1, 2, 3], [0.60, 0.75, 0.82], linestyle="--", marker="o", label="Val")\nprint("Default figsize:", plt.rcParams["figure.figsize"])\nprint("Current fig size (in):", tuple(fig.get_size_inches()))',
                  exampleOutput:
                        "Default figsize: [9.0, 4.0]\nCurrent fig size (in): (np.float64(9.0), np.float64(4.0))  # NumPy 1.x hiển thị (9.0, 4.0)\n(Trên màn hình xuất hiện khung 9×4 inch có đường nét đứt nối 3 điểm tròn tăng dần từ 0.60 lên 0.82)",
                  exampleImage: "./charts/u-3-1-1.png",
                  beginnerGotcha:
                        "Gọi `plt.plot(...)` nhiều lần liên tiếp mà không gọi `plt.figure()` mới sẽ vẽ chồng tất cả đường lên cùng 1 khung hình. Ngoài ra, đơn vị của `figsize=(9, 4)` là **inch** (không phải pixel).",
                  realWorldLink:
                        "Mở khóa thiết lập kích thước chuẩn đầu notebook (`income` C3) và vẽ đường học tập theo epoch.",
            },
            {
                  id: "u-3-1-1b",
                  unitCode: "3.1.1b",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ cột (plt.bar, plt.barh) & Phân phối tần suất (plt.hist)",
                  signature:
                        "plt.bar(names, vals) | plt.barh(names, vals) | plt.hist(data, bins=20)",
                  meaning: "`plt.plot` chỉ phù hợp với dữ liệu có thứ tự liên tục; khi cần so sánh giá trị giữa các **danh mục rời rạc** (như từng nghề nghiệp hay nhóm học vấn) hoặc đếm mật độ của **một biến số liên tục**, ta dùng nhóm biểu đồ cột. **`plt.bar(names, vals)`** vẽ các cột đứng có chiều cao bằng `vals[i]` tại từng nhãn `names[i]`. **`plt.barh(names, vals)`** (`h` = horizontal) xoay cột nằm ngang để nhãn chữ dài dễ đọc không bị chồng chéo. Khác với `bar`/`barh` (bạn tự truyền chiều cao từng cột), **`plt.hist(data, bins=20)`** nhận trực tiếp mảng số thô 1 chiều, tự động chia khoảng từ `min` đến `max` thành `bins` đoạn bằng nhau, **đếm số phần tử rơi vào từng đoạn** rồi dựng các cột sát nhau thể hiện phân phối tần suất.",
                  why: "Chọn đúng loại biểu đồ theo bản chất dữ liệu: danh mục ít nhãn ngắn → `bar`; danh mục tên dài → `barh`; phân phối biến số liên tục → `hist`.",
                  dataMechanism:
                        "`plt.bar`/`plt.barh` ánh xạ 1-1 `(tên_nhãn, chiều_dài_cột)` bạn cung cấp. `plt.hist(data, bins=4)` tự tính `(counts, edges)` — ví dụ 5 số `[10, 12, 15, 22, 28]` chia `4` khoảng sẽ đếm xem mỗi khoảng chứa bao nhiêu số và trả về mảng đếm `counts` cùng ranh giới `edges`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nplt.bar(["ENG", "MGR"], [42, 65])\nplt.figure(figsize=(6, 3))\nplt.barh(["High School", "Master Degree"], [30, 55])\nplt.figure(figsize=(6, 3))\ncounts, edges, _ = plt.hist([10, 12, 15, 22, 28], bins=3)\nprint("Hist counts:", counts.tolist())',
                  exampleOutput:
                        "Hist counts: [3.0, 0.0, 2.0]\n(Khoảng đầu [10, 16) có 3 số {10, 12, 15}; khoảng giữa [16, 22) có 0 số; khoảng cuối [22, 28] có 2 số {22, 28})",
                  exampleImage: "./charts/u-3-1-1b.png",
                  beginnerGotcha:
                        "Nhầm lẫn `plt.bar` với `plt.hist`: đưa dữ liệu thô chưa đếm vào `plt.bar` sẽ vẽ mỗi phần tử thành 1 cột riêng thay vì gom nhóm; ngược lại, chọn `bins` quá nhỏ (vd `bins=2`) hoặc quá lớn (vd `bins=500`) trên `plt.hist` làm méo hình dạng phân phối.",
                  realWorldLink:
                        "Mở khóa histogram phân phối thu nhập/tuổi (`income` C13) và biểu đồ cột ngang xếp hạng đặc trưng (`income` C16, C24).",
            },
            {
                  id: "u-3-1-2",
                  unitCode: "3.1.2",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "plt.scatter (c theo mảng nhãn + cmap, s, marker, edgecolors), plt.grid & plt.colorbar",
                  signature:
                        'plt.scatter(x, y, c=labels, cmap="viridis", s=60, marker="o", edgecolors="black") | plt.colorbar() | plt.grid(True)',
                  meaning: 'Khác với `plt.plot` nối các điểm thành đường, **`plt.scatter(x, y)`** vẽ các **điểm rời rạc** trên mặt phẳng tọa độ để quan sát mối liên hệ hoặc cụm phân nhóm. Bạn có thể mã hóa thêm thông tin ngay trên từng điểm: **`c=labels`** gán cho điểm thứ `i` một giá trị/nhãn số `labels[i]`, kết hợp với **`cmap="coolwarm"`** (colormap — bảng chuyển sắc ánh xạ số nhỏ sang màu này, số lớn sang màu kia); **`s=80`** đặt diện tích chấm (tính theo point²); **`marker="^"`** chọn hình dạng chấm; **`edgecolors="black"`** tô viền đen quanh chấm để các điểm sáng màu hoặc đè lên nhau vẫn tách biệt rõ. **`plt.colorbar(label="Class")`** gắn thước đo màu bên cạnh để người xem tra ngược màu sắc ra giá trị số. **`plt.grid(True, linestyle="--", alpha=0.5)`** bật lưới tọa độ mờ (`alpha` từ `0` trong suốt đến `1` đặc).',
                  why: "Trực quan hóa đồng thời vị trí `(x, y)` cùng nhãn lớp hoặc độ lớn giá trị thứ 3 trên cùng mặt phẳng 2D — rất phổ biến khi xem dữ liệu phân cụm hay giảm chiều.",
                  dataMechanism:
                        "Mỗi điểm `(x[i], y[i])` tra giá trị `labels[i]` trên bảng màu `cmap` để lấy màu tô bên trong; đối tượng ánh xạ số→màu do `plt.scatter(..., c=labels)` tạo ra sẽ được `plt.colorbar()` đọc để vẽ thanh chú thích màu tương ứng.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nx = [1.0, 2.0, 3.0, 4.0]\ny = [2.1, 1.9, 4.2, 3.8]\nlabels = [0, 0, 1, 1]\nsc = plt.scatter(x, y, c=labels, cmap="coolwarm", s=80, marker="^", edgecolors="black")\nplt.colorbar(label="Class")\nplt.grid(True, linestyle="--", alpha=0.5)\nprint("Mapped values:", sc.get_array().tolist())',
                  exampleOutput:
                        "Mapped values: [0.0, 0.0, 1.0, 1.0]\n(2 tam giác ở trái mang màu xanh ứng với nhãn 0, 2 tam giác ở phải mang màu đỏ ứng với nhãn 1, kèm thanh màu 0→1 và lưới đứt mờ)",
                  exampleImage: "./charts/u-3-1-2.png",
                  beginnerGotcha:
                        'Truyền đồng thời `c=labels` với `color="red"` sẽ gây xung đột. Gọi `plt.colorbar()` sau `plt.plot(x, y)` (không có bảng ánh xạ số→màu nào được tạo) sẽ báo lỗi `RuntimeError: No mappable was found to use for colorbar`.',
                  realWorldLink:
                        "Mở khóa trực quan hóa dữ liệu phân tán, `K-Means`, `PCA`/`t-SNE` (`GĐ 6`) cùng `grid(...)` (`us` C35, C40, C43).",
            },
            {
                  id: "u-3-1-3",
                  unitCode: "3.1.3",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Trang trí (title, xlabel, ylabel, xlim, ylim, yscale, legend) & Lưu hình (savefig/show)",
                  signature:
                        'plt.title(...) | plt.xlabel(...) | plt.yscale("log") | plt.legend() | plt.savefig("out.png", dpi=150, bbox_inches="tight")',
                  meaning: 'Để biểu đồ đọc hiểu được, ta dùng **`plt.title("...")`**, **`plt.xlabel("...")`**, **`plt.ylabel("...")`** đặt tiêu đề và nhãn hai trục, cùng **`plt.xlim(a, b)`** / **`plt.ylim(c, d)`** giới hạn vùng hiển thị. Khi dữ liệu chênh lệch biên độ rất lớn (ví dụ từ `10` tới `10000` làm cột nhỏ bị bẹp sát đáy), **`plt.yscale("log")`** chuyển trục Y sang thang logarit (các bậc `10, 100, 1000` cách đều nhau). **`plt.legend()`** thu thập thuộc tính `label="..."` của các đường/nhóm đã vẽ để hiện hộp chú thích. Cuối cùng, **`plt.savefig("out.png", dpi=150, bbox_inches="tight")`** lưu biểu đồ ra file ảnh (`dpi` = độ phân giải điểm ảnh/inch; `bbox_inches="tight"` tự nới viền để chữ rìa không bị cắt). Lưu trước khi gọi `plt.show()` là thứ tự an toàn nhất; hành vi sau `show()` phụ thuộc backend và chế độ hiển thị.',
                  why: "Đảm bảo biểu đồ có đầy đủ ngữ cảnh trục, xử lý được dữ liệu lệch mạnh và xuất ra file ảnh nguyên vẹn không bị trắng trang.",
                  dataMechanism:
                        "Với `plt.show()` dạng blocking (thường gặp khi chạy script), khi cửa sổ hiển thị đóng và lệnh trả về, pyplot đóng/gỡ đăng ký các figure hiện hành; gọi tiếp `plt.savefig(...)` khi đó có thể lưu figure trống. Ở chế độ interactive hoặc non-blocking, figure có thể vẫn còn. Nếu cần lưu sau khi hiển thị, giữ tham chiếu `fig` và gọi `fig.savefig(...)`; cách đơn giản, ổn định nhất vẫn là lưu trước `show()`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [10, 100, 1000], label="Exponential")\nplt.title("Log Scale Growth")\nplt.xlabel("Step")\nplt.ylabel("Value")\nplt.xlim(1, 3)\nplt.ylim(5, 2000)\nplt.yscale("log")\nplt.legend()\nplt.savefig("growth.png", dpi=150, bbox_inches="tight")\nprint("Saved growth.png")',
                  exampleOutput:
                        'Saved growth.png\n(File growth.png chứa đường tăng kèm hộp chú thích "Exponential"; trục Y dùng thang logarit 10→100→1000)',
                  exampleImage: "./charts/u-3-1-3.png",
                  beginnerGotcha:
                        'Đặt `label="Train"` trong `plt.plot` nhưng quên gọi `plt.legend()` thì hộp chú thích không xuất hiện. Với `show()` dạng blocking, gọi `plt.savefig(...)` sau khi `show()` trả về có thể lưu figure trống; hãy lưu trước đó hoặc giữ `fig` để gọi `fig.savefig(...)`. Quên `bbox_inches="tight"` dễ làm mất chữ nhãn trục ở mép ảnh.',
                  realWorldLink:
                        "Chuẩn hóa quy trình trang trí và xuất ảnh báo cáo từ mọi notebook phân tích dữ liệu.",
            },
            {
                  id: "u-3-1-3b",
                  unitCode: "3.1.3b",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "plt.gca().invert_yaxis() & Ghi số liệu lên cột (plt.bar_label)",
                  signature:
                        'bars = plt.barh(names, vals) | plt.bar_label(bars, fmt="{:,.0f}", padding=4) | plt.gca().invert_yaxis()',
                  meaning: 'Khi vẽ `plt.barh(["PhD", "High school"], [95000, 42000])`, Matplotlib mặc định đặt phần tử đầu tiên ở `y = 0` (đáy dưới), khiến hạng mục đứng đầu danh sách bị đẩy xuống dưới cùng. Để lật ngược trục Y, ta cần gọi phương thức trên đối tượng `Axes` (vùng trục vẽ): **`plt.gca()`** (*Get Current Axes*) trả về đối tượng `Axes` hiện hành của `pyplot`, từ đó gọi **`.invert_yaxis()`** để đảo chiều trục Y cho phần tử đầu nằm trên cùng. Đồng thời, `plt.bar`/`plt.barh` trả về một tập hợp các thanh hình chữ nhật `bars`; truyền `bars` vào **`plt.bar_label(bars, fmt="{:,.0f}", padding=4)`** sẽ tự đọc giá trị từng thanh, định dạng chuỗi theo `fmt` (vd `,:,.0f` thêm dấu phẩy hàng nghìn, 0 số thập phân) và in số cách mép thanh `padding` điểm.',
                  why: "Giúp bảng xếp hạng ngang (`barh`) đọc tự nhiên từ trên xuống dưới và người xem thấy ngay con số chính xác trên từng thanh mà không phải dóng mắt xuống trục.",
                  dataMechanism:
                        "`bars = plt.barh(...)` tạo container chứa các thanh → `plt.bar_label(bars, ...)` duyệt từng thanh để lấy chiều dài/chiều cao và đặt chữ cạnh mép → `plt.gca().invert_yaxis()` đảo giới hạn trục Y từ `[ymin, ymax]` thành `[ymax, ymin]`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nbars = plt.barh(["PhD", "High school"], [95000, 42000])\nlabels = plt.bar_label(bars, fmt="{:,.0f}", padding=4)\nplt.gca().invert_yaxis()\nprint("Bar labels:", [t.get_text() for t in labels])\nprint("Y-axis inverted:", plt.gca().yaxis_inverted())',
                  exampleOutput:
                        'Bar labels: [\'95,000\', \'42,000\']\nY-axis inverted: True\n(Thanh "PhD" nằm ở hàng trên cùng kèm nhãn "95,000", thanh "High school" nằm dưới kèm nhãn "42,000")',
                  exampleImage: "./charts/u-3-1-3b.png",
                  beginnerGotcha:
                        "Quên lưu biến `bars = plt.barh(...)` nên không có đối tượng truyền vào `plt.bar_label(...)`. Dùng nhầm `plt.gcf()` (*Get Current Figure*) thay vì `plt.gca()` sẽ báo lỗi vì `Figure` không có `.invert_yaxis()`.",
                  realWorldLink:
                        "Mở khóa `plt.gca().invert_yaxis()` & `plt.bar_label` trong biểu đồ xếp hạng thu nhập và feature importance (`income` C16, C24).",
            },
            {
                  id: "u-3-2-1",
                  unitCode: "3.2.1",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Giao diện OOP (Figure vs Axes) & Phân cấp Artist (Axis / Spine / Line2D / Tick)",
                  signature:
                        'fig, ax = plt.subplots() | line, = ax.plot(x, y) | ax.spines[["top", "right"]].set_visible(False)',
                  meaning: 'Thay vì phong cách `pyplot` (`plt.*`) luôn ngầm sửa "biểu đồ hiện hành", phong cách **OOP (hướng đối tượng)** gọi **`fig, ax = plt.subplots()`** để nhận tường minh 2 đối tượng: **`fig` (`Figure`)** là toàn bộ khung giấy/cửa sổ, và **`ax` (`Axes`)** là một ô đồ thị cụ thể bên trong (nên mọi lệnh `ax.plot(...)` luôn biết chính xác phải vẽ vào ô nào). Mọi thành phần nhìn thấy được trên màn hình đều là một **`Artist`** xếp theo cây phân cấp: **`Figure`** → **`Axes`** → **`Axis`** (hai thanh trục `xaxis`, `yaxis` chứa các vạch chia **`Tick`** và nhãn chữ **`Text`**), **`Spine`** (4 đường khung viền `"top"`, `"bottom"`, `"left"`, `"right"` truy cập qua `ax.spines[...]` và ẩn được bằng `.set_visible(False)`), cùng các hình vẽ dữ liệu như **`Line2D`** (đường vẽ) hay `Rectangle` (cột).',
                  why: "Khi thiết kế nhiều biểu đồ trong cùng một khung hình hoặc viết hàm tái sử dụng, giao diện OOP tránh hoàn toàn nhầm lẫn ô vẽ và cho phép tùy biến sạch đẹp từng bộ phận `Artist` (như bỏ viền trên/phải, chỉnh độ dày đường `Line2D`).",
                  dataMechanism:
                        "`ax.plot(x, y)` có thể vẽ nhiều đường cùng lúc nên luôn trả về một Python **`list` chứa các `Line2D`** (dù chỉ vẽ 1 đường vẫn trả về `[Line2D]`). Cú pháp giải nén `line, = ax.plot(...)` (có dấu phẩy) lấy ra phần tử `Line2D` duy nhất đó để gọi `line.set_linewidth(2.5)` hoặc `line.set_alpha(0.7)`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nline, = ax.plot([1, 2, 3], [2, 4, 3])\nline.set_linewidth(2.5)\nax.spines["top"].set_visible(False)\nax.spines["right"].set_visible(False)\nprint("Artist type:", type(line).__name__, "| Top spine visible:", ax.spines["top"].get_visible())',
                  exampleOutput:
                        "Artist type: Line2D | Top spine visible: False\n(Biểu đồ chỉ còn khung viền trái và dưới, đường vẽ dày nét 2.5)",
                  exampleImage: "./charts/u-3-2-1.png",
                  beginnerGotcha:
                        "Quên dấu phẩy giải nén (`line = ax.plot(...)` thay vì `line, = ax.plot(...)`) làm `line` là `list` nên gọi `line.set_linewidth(...)` sẽ văng `AttributeError`. Ngoài ra, ẩn `Spine` chỉ giấu đường viền chứ không tự ẩn các vạch `Tick`.",
                  realWorldLink:
                        "Nền tảng kiến trúc để đọc code OOP Matplotlib và hiểu `plt.setp(ax.get_xticklabels(), ...)` thao tác lên `Text` Artist (`us` C35, C43).",
            },
            {
                  id: "u-3-2-2",
                  unitCode: "3.2.2",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "plt.subplots(squeeze=False, sharex, sharey), ax.set(...) & ax.twinx()",
                  signature:
                        "fig, axes = plt.subplots(rows, cols, squeeze=False, sharex=True) | ax.set(...) | ax2 = ax.twinx()",
                  meaning: "`plt.subplots(nrows, ncols, ...)` tạo cùng lúc 1 `Figure` và lưới `nrows × ncols` ô `Axes`. Mặc định (`squeeze=True`), Matplotlib tự rút gọn các chiều bằng `1` (`(1, 1)` thành 1 `Axes` đơn, `(1, 3)` thành mảng 1D), gây lỗi `axes[r, c]` khi lặp; đặt **`squeeze=False`** ép `axes` luôn là mảng 2D shape `(nrows, ncols)`. **`sharex=True`** / **`sharey=True`** đồng bộ thang đo trục giữa các ô và tự ẩn nhãn trùng ở các ô trong. Trên từng `Axes`, **`ax.set(title=..., xlabel=..., ylabel=..., xlim=..., ylim=...)`** gom nhiều thuộc tính vào 1 lần gọi (thay cho `ax.set_title`, `ax.set_xlabel` riêng lẻ). Cuối cùng, **`ax2 = ax.twinx()`** tạo một `Axes` thứ hai đè lên cùng vị trí, dùng chung trục X nhưng đặt trục Y độc lập ở cạnh phải.",
                  why: "Giúp code vòng lặp vẽ lưới `1×3`, `2×2` chạy an toàn kể cả khi chỉ có `1` hàng/cột, đồng bộ thang đo để so sánh công bằng, và đối chiếu hai đại lượng khác đơn vị (như `Loss` vs `Accuracy %`) trên cùng trục X.",
                  dataMechanism:
                        "`plt.subplots(1, 1, squeeze=False)` trả về `axes` có shape `(1, 1)` nên `axes[0, 0]` luôn hợp lệ (`sharex=True` phát huy tác dụng khi lưới có nhiều hơn 1 ô). `ax.twinx()` liên kết chung giới hạn trục X giữa `ax` và `ax2` trong khi tách riêng thang đo Y trái (`ax`) và Y phải (`ax2`).",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 1, squeeze=False, sharex=True, sharey=False)\nax = axes[0, 0]\nax.plot([1, 2, 3], [0.8, 0.5, 0.3], color="tab:blue")\nax.set(title="Loss vs Acc", xlabel="Epoch", ylabel="Loss")\nax2 = ax.twinx()\nax2.plot([1, 2, 3], [60, 78, 88], color="tab:orange")\nax2.set_ylabel("Acc (%)")\nprint("axes shape:", axes.shape)',
                  exampleOutput:
                        "axes shape: (1, 1)\n(Khung hình gồm 1 ô duy nhất truy cập qua axes[0, 0], trục Y trái đo Loss 0.3–0.8 và trục Y phải đo Acc 60–88%)",
                  exampleImage: "./charts/u-3-2-2.png",
                  beginnerGotcha:
                        "Khi dùng `twinx()`, gọi `ax.legend()` chỉ hiện nhãn của trục trái (muốn gộp chú thích cả 2 trục phải thu thập `handles, labels` từ cả `ax` và `ax2`). Ngoài ra không nhầm `plt.title(...)` (pyplot) với `ax.set_title(...)` hoặc `ax.set(title=...)` (OOP).",
                  realWorldLink:
                        "Mở khóa lưới `1×3`/`2×2`, `sharex=True`, `ax.set(...)` (`income` C13, C36, C38; `us` C35, C40, C41, C43) và `squeeze=False` (`us` C46).",
            },
            {
                  id: "u-3-2-3",
                  unitCode: "3.2.3",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Bố cục Lưới Bất đối xứng (GridSpec & plt.subplot_mosaic)",
                  signature:
                        'gs = fig.add_gridspec(2, 2); fig.add_subplot(gs[:, 0]) | fig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], layout="constrained")',
                  meaning: '`plt.subplots(nrows, ncols)` chỉ chia các ô đều nhau. Khi cần một ô lớn chiếm nhiều hàng/cột ghép với các ô nhỏ hơn, Matplotlib cung cấp hai công cụ: **`GridSpec`** (tạo qua `fig.add_gridspec(nrows, ncols)` hoặc `GridSpec(nrows, ncols)`) chia khung thành lưới ảo để bạn cắt lát (`slice`) gộp ô như `fig.add_subplot(gs[:, 0])` (cả 2 hàng, cột 0) và `fig.add_subplot(gs[0, 1])`; còn **`plt.subplot_mosaic(mosaic_list, layout="constrained")`** là cách viết trực quan hơn: bạn truyền vào ma trận 2D các chuỗi tên vùng (ví dụ `[["main", "top"], ["main", "bot"]]`) và nhận về `(fig, axd)` với `axd` là một **`dict`** ánh xạ tên vùng sang đúng `Axes` (`axd["main"]`).',
                  why: "Thiết kế dashboard tổng hợp không đều nhau (ví dụ 1 ma trận nhầm lẫn lớn bên trái và 2 đường cong phụ xếp dọc bên phải) nhanh chóng mà không cần tính tọa độ thủ công.",
                  dataMechanism:
                        'Trong `[["main", "top"], ["main", "bot"]]`, tên `"main"` xuất hiện ở cả hàng 0 và hàng 1 của cột 0 nên Matplotlib tự gộp 2 ô đó thành 1 `Axes` cao gấp đôi, truy cập bằng `axd["main"]`; `"top"` và `"bot"` mỗi tên nằm riêng 1 ô bên phải.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig_gs = plt.figure()\ngs = fig_gs.add_gridspec(2, 2)\nax_big = fig_gs.add_subplot(gs[:, 0])\nax_small = fig_gs.add_subplot(gs[0, 1])\nfig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], layout="constrained")\naxd["main"].set_title("Main Panel")\nprint("Mosaic keys:", list(axd.keys()), "| GridSpec axes:", len(fig_gs.axes))',
                  exampleOutput:
                        "Mosaic keys: ['main', 'top', 'bot'] | GridSpec axes: 2\n(Tạo xong 2 bố cục bất đối xứng: axd có 3 vùng theo tên, fig_gs có 1 ô trải dài 2 hàng + 1 ô góc trên phải)",
                  exampleImage: "./charts/u-3-2-3.png",
                  beginnerGotcha:
                        'Trong `subplot_mosaic`, các ô trùng tên bắt buộc phải ghép thành **hình chữ nhật liên tiếp** — ghép thành hình chữ L (như `[["a", "a"], ["a", "b"]]`) sẽ văng `ValueError`. Với bố cục phức tạp, nên dùng `layout="constrained"` thay vì `tight_layout()`.',
                  realWorldLink:
                        "Thiết kế dashboard báo cáo kết quả mô hình nhiều góc nhìn ngoài 2 notebook.",
            },
            {
                  id: "u-3-2-4",
                  unitCode: "3.2.4",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Tọa độ thanh (get_x/y/width/height), ax.containers & Ghi nhãn ax.text",
                  signature:
                        "bars = ax.bar(...) | ax.containers[0] | b.get_x(), b.get_y(), b.get_width(), b.get_height() | ax.text(x, y, s)",
                  meaning: 'Trong giao diện OOP, mỗi cột/thanh do `ax.bar` hoặc `ax.barh` vẽ ra là một `Rectangle` Artist nằm trong biến trả về `bars` (và được `Axes` lưu lại trong danh sách **`ax.containers`** để truy xuất về sau qua `ax.containers[0]`). Mỗi thanh hình chữ nhật cung cấp 4 phương thức tọa độ: **`get_x()`** (mép trái), **`get_y()`** (mép đáy), **`get_width()`** (bề rộng ngang) và **`get_height()`** (chiều cao đứng). Nhờ đó, bạn dùng **`ax.text(x, y, "chữ", ha="center")`** đặt nhãn số liệu đúng vị trí mong muốn: với cột đứng, tâm đỉnh là `(b.get_x() + b.get_width() / 2, b.get_height())`; với thanh ngang `barh`, tâm đầu phải là `(b.get_width(), b.get_y() + b.get_height() / 2)`.',
                  why: "Tùy biến vị trí, định dạng hoặc màu sắc chữ số liệu trực tiếp trên từng thanh biểu đồ OOP khi `bar_label` mặc định chưa đủ linh hoạt.",
                  dataMechanism:
                        "`bars = ax.bar(...)` thêm 1 `BarContainer` vào `ax.containers` → duyệt `for b in ax.containers[0]:` đọc tọa độ hình học của từng `Rectangle` → `ax.text(cx, cy, ...)` đặt `Text` Artist ngay trên đỉnh cột.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(["class_a", "class_b"], [80.5, 91.2])\ncoords = []\nfor b in ax.containers[0]:\n    cx = b.get_x() + b.get_width() / 2\n    cy = b.get_height() + 1\n    ax.text(cx, cy, f"{b.get_height():.1f}%", ha="center")\n    coords.append((round(cx, 2), cy))\nprint("Label coords:", coords)',
                  exampleOutput:
                        'Label coords: [(np.float64(0.0), np.float64(81.5)), (np.float64(1.0), np.float64(92.2))]  # NumPy 1.x: [(0.0, 81.5), (1.0, 92.2)]\n(Chữ "80.5%" căn giữa ngay phía trên đỉnh cột thứ nhất tại x=0.0, "91.2%" trên cột thứ hai tại x=1.0)',
                  exampleImage: "./charts/u-3-2-4.png",
                  beginnerGotcha:
                        "Nhầm công thức cột đứng và thanh ngang: với `barh`, chiều dài thanh nằm ở `get_width()` chứ không phải `get_height()`, còn vị trí dọc của thanh nằm ở `get_y() + get_height() / 2`.",
                  realWorldLink:
                        "Mở khóa `bar.get_x/width/height`, `ax.text` (`us` C35, C43) và `bar.get_y()` (`us` C40).",
            },
            {
                  id: "u-3-2-4c",
                  unitCode: "3.2.4c",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Xoay nhãn trục (ax.tick_params, plt.setp + get_xticklabels) & plt.tight_layout()",
                  signature:
                        'ax.tick_params(axis="x", rotation=45) | plt.setp(ax.get_xticklabels(), rotation=15, ha="right") | plt.tight_layout()',
                  meaning: 'Khi tên danh mục trên trục X dài hoặc đặt nhiều ô con cạnh nhau, chữ nhãn rất dễ đè lên nhau hoặc tràn sang ô bên cạnh. Có hai cách xoay nhãn: **`ax.tick_params(axis="x", rotation=45)`** xoay nhanh góc nhãn trên một `Axes`; còn khi muốn chỉnh thêm căn lề để chữ nghiêng không lệch khỏi vạch tick, dùng **`plt.setp(ax.get_xticklabels(), rotation=15, ha="right")`** — trong đó `ax.get_xticklabels()` lấy ra danh sách các `Text` Artist của trục X và `plt.setp(...)` (*set properties*) áp dụng thuộc tính hàng loạt lên toàn bộ danh sách đó. Sau khi xoay nhãn, gọi **`plt.tight_layout()`** để Matplotlib tự tính lại khoảng lề giữa các ô con sao cho không bị cắt chữ.',
                  why: "Giữ biểu đồ nhiều danh mục và lưới đa ô luôn sạch chữ, không đè nhãn trục Y của ô kế bên hoặc bị cắt rìa.",
                  dataMechanism:
                        '`ax.get_xticklabels()` trả về danh sách `Text` Artist → `plt.setp(..., rotation=15, ha="right")` xoay từng nhãn 15° và neo mép phải chữ đúng vạch tick → `plt.tight_layout()` quét kích thước toàn bộ nhãn/tiêu đề rồi co giãn khoảng trống giữa các ô.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(["air_conditioner", "street_music"], [78, 85])\nplt.setp(ax.get_xticklabels(), rotation=15, ha="right")\nplt.tight_layout()\nprint("Rotations:", [t.get_rotation() for t in ax.get_xticklabels()])',
                  exampleOutput:
                        "Rotations: [15.0, 15.0]\n(Cả hai nhãn dài trên trục X được xoay nghiêng 15 độ, neo lề phải gọn dưới vạch tick và căn lề khung không cắt chữ)",
                  exampleImage: "./charts/u-3-2-4c.png",
                  beginnerGotcha:
                        'Xoay chữ nghiêng 15°–45° nhưng quên `ha="right"` khiến tâm chữ vẫn nằm ở vạch tick làm phần đầu chữ lệch xa cột. Quên `plt.tight_layout()` trên lưới nhiều ô khiến nhãn trục Y ô phải đè vào ô trái.',
                  realWorldLink:
                        "Mở khóa `plt.setp(ax.get_xticklabels(), ...)` (`us` C35, C43) và `ax.tick_params` (`us` C7, C41).",
            },
            {
                  id: "u-3-2-4b",
                  unitCode: "3.2.4b",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Hiển thị Ma trận Ảnh & Phổ 2D (ax.imshow)",
                  signature:
                        'im = ax.imshow(arr_2d, cmap="magma", aspect="auto", origin="lower") | fig.colorbar(im, ax=ax)',
                  meaning: '**`ax.imshow(arr)`** biến một mảng số 2D có shape `(H, W)` (*Height × Width*, chiều cao × chiều rộng) hoặc mảng ảnh màu 3D `(H, W, C)` (*C* = số kênh màu, vd `3` cho RGB) thành bức ảnh trên ô `ax`. Với mảng 2D, mỗi phần tử số được tô màu theo bảng màu `cmap` và trả về đối tượng ảnh `im` để gắn thanh thước màu **`fig.colorbar(im, ax=ax)`**. Hai tham số quan trọng cho dữ liệu khoa học là **`origin="lower"`** (đặt hàng `0` ở đáy dưới để trục tần số thấp nằm dưới cùng, thay vì mặc định `"upper"` đặt hàng `0` trên đỉnh như ảnh chụp) và **`aspect="auto"`** (kéo giãn điểm ảnh lấp đầy khung `ax` thay vì ép tỷ lệ vuông `1:1`).',
                  why: "Trực quan hóa Log-Mel Spectrogram (âm thanh), ảnh đầu vào CNN hoặc ma trận trọng số 2D.",
                  dataMechanism:
                        "Khi đọc ảnh từ PyTorch/Deep Learning, tensor thường có shape `(C, H, W)` (kênh màu đứng đầu). `ax.imshow` bắt buộc trục kênh màu đứng cuối `(H, W, C)`, nên phải đổi thứ tự trục (ví dụ `np.transpose(img, (1, 2, 0))` — đưa trục `1` và `2` lên trước, trục `0` xuống cuối) trước khi truyền vào `imshow`.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nspec = np.arange(6).reshape(2, 3)\nfig, ax = plt.subplots()\nim = ax.imshow(spec, cmap="viridis", aspect="auto", origin="lower")\nfig.colorbar(im, ax=ax)\nprint("Origin:", im.origin, "| Shape:", im.get_array().shape)',
                  exampleOutput:
                        "Origin: lower | Shape: (2, 3)\n(Hàng 0 gồm [0, 1, 2] nằm ở đáy dưới, hàng 1 gồm [3, 4, 5] nằm ở trên, kèm thanh colorbar từ 0 đến 5)",
                  exampleImage: "./charts/u-3-2-4b.png",
                  beginnerGotcha:
                        "Đưa mảng shape `(3, 64, 64)` (kênh màu ở đầu) trực tiếp vào `ax.imshow` sẽ báo lỗi `TypeError: Invalid shape (3, 64, 64) for image data`; cần hoán vị thành `(64, 64, 3)`.",
                  realWorldLink:
                        "Mở đường cho `specshow` (`us` C12, C46) và `.permute(1, 2, 0)` khi vẽ ảnh từ PyTorch (`GĐ 8`).",
            },
            {
                  id: "u-3-3-1",
                  unitCode: "3.3.1",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ Bề mặt & Ranh giới (ax.contour vs ax.contourf)",
                  signature:
                        'cf = ax.contourf(XX, YY, ZZ, levels=20, alpha=0.4, cmap="coolwarm") | ax.contour(XX, YY, ZZ, levels=10)',
                  meaning: "Khi muốn biểu diễn một đại lượng thứ 3 (`ZZ`, ví dụ độ cao, hàm mất mát hoặc xác suất dự đoán) trên toàn bộ mặt phẳng 2D `(X, Y)`, trước hết ta dùng `XX, YY = np.meshgrid(x, y)` để nhân bản 2 vector 1D thành 2 ma trận tọa độ 2D phủ kín từng ô lưới, rồi tính giá trị `ZZ` tại mọi ô đó. Sau đó: **`ax.contour(XX, YY, ZZ, levels=...)`** chỉ vẽ các **đường đồng mức mảnh** nối những điểm có cùng giá trị `ZZ` (giống bản đồ địa hình); còn **`ax.contourf(XX, YY, ZZ, levels=..., alpha=..., cmap=...)`** (`f` = *filled*) **tô kín màu** giữa các khoảng mức độ cao đó, thường đi kèm `fig.colorbar(cf, ax=ax)` để đọc thang giá trị.",
                  why: "Vẽ bề mặt hàm mất mát 2D hoặc tô vùng nền phân chia ranh giới quyết định của mô hình phân loại trên mặt phẳng đặc trưng.",
                  dataMechanism:
                        "`XX`, `YY`, `ZZ` có cùng shape 2D `(Ny, Nx)` → `ax.contourf` chia dải giá trị của `ZZ` thành `levels` khoảng, tô màu chuyển sắc bán trong suốt (`alpha=0.4`) cho từng vùng và trả về `cf` cho `fig.colorbar(cf, ax=ax)`.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.linspace(-2, 2, 5)\nXX, YY = np.meshgrid(x, x)\nZZ = XX**2 + YY**2\nfig, ax = plt.subplots()\ncf = ax.contourf(XX, YY, ZZ, levels=8, alpha=0.5, cmap="viridis")\nax.contour(XX, YY, ZZ, levels=8, colors="black", linewidths=0.5)\nfig.colorbar(cf, ax=ax)\nprint("Grid shape:", ZZ.shape, "| Min/Max Z:", ZZ.min(), ZZ.max())',
                  exampleOutput:
                        "Grid shape: (5, 5) | Min/Max Z: 0.0 8.0\n(Mặt phẳng 5×5 hiện các vòng tròn đồng tâm tô màu từ 0.0 ở tâm (0,0) đến 8.0 ở 4 góc kèm đường viền đen mảnh)",
                  exampleImage: "./charts/u-3-3-1.png",
                  beginnerGotcha:
                        "Cả `XX`, `YY`, `ZZ` bắt buộc phải là mảng 2D cùng kích thước. Quên đặt `alpha < 1` khi tô nền `contourf` sẽ che khuất mất các điểm dữ liệu `scatter` vẽ lên trên/dưới.",
                  realWorldLink:
                        "Trực quan hóa ranh giới quyết định phân loại ở `GĐ 6` và bề mặt tối ưu Gradient Descent ở `GĐ 8`.",
            },
            {
                  id: "u-3-3-2",
                  unitCode: "3.3.2",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Biểu diễn Độ bất định & Sai số (ax.errorbar vs ax.fill_between)",
                  signature:
                        'ax.errorbar(x, mean, yerr=std, fmt="o-", capsize=4) | ax.fill_between(x, low, high, alpha=0.2)',
                  meaning: 'Một đường trung bình đơn lẻ dễ che giấu việc mô hình chạy ổn định hay dao động mạnh qua các lần thử. Matplotlib cung cấp hai cách vẽ kèm độ sai số quanh giá trị trung bình: **`ax.errorbar(x, mean, yerr=std, fmt="o-", capsize=4)`** gắn các **thanh sai số dọc** `[mean - std, mean + std]` tại từng điểm `x` rời rạc (`yerr` là nửa chiều dài thanh sai số, `capsize` là độ rộng gạch ngang ở hai đầu thanh); còn **`ax.fill_between(x, low, high, alpha=0.2)`** tô một **dải băng mờ liên tục** nằm giữa đường biên dưới `low` và đường biên trên `high` (thường đặt `low = mean - std`, `high = mean + std`) để biểu diễn dải biến thiên mượt theo trục `x`.',
                  why: "Đọc ngay độ ổn định qua độ lệch chuẩn của các fold Cross-Validation (`learning_curve`, `validation_curve`) thay vì chỉ nhìn giá trị trung bình.",
                  dataMechanism:
                        "`errorbar` vẽ đoạn thẳng đứng dài `2 * yerr[i]` lấy `mean[i]` làm tâm; `fill_between` nối các đoạn thẳng dọc từ `(x[i], low[i])` đến `(x[i], high[i])` thành đa giác kín có độ trong suốt `alpha`.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.array([1, 2, 3, 4])\nm = np.array([0.70, 0.80, 0.85, 0.84])\ns = np.array([0.04, 0.03, 0.02, 0.03])\nfig, ax = plt.subplots()\nax.errorbar(x, m, yerr=s, fmt="o-", capsize=4, label="Mean ± std")\nax.fill_between(x, m - s, m + s, alpha=0.2)\nprint("Band at x=3:", round(m[2] - s[2], 2), "to", round(m[2] + s[2], 2))',
                  exampleOutput:
                        "Band at x=3: 0.83 to 0.87\n(Đường nối 4 điểm kèm thanh sai số có mũ ngang và dải nền mờ bao quanh từ m-s đến m+s)",
                  exampleImage: "./charts/u-3-3-2.png",
                  beginnerGotcha:
                        "Trong `fill_between`, nếu mảng `x` không được sắp xếp tăng dần, vùng tô màu sẽ bị đan chéo lộn xộn. Với `errorbar`, truyền `yerr=std` đã là bán kính sai số `±std` — đừng nhân đôi `2 * std` nếu không muốn thanh dài gấp đôi.",
                  realWorldLink:
                        "Vẽ đường `learning_curve` / `validation_curve` (`GĐ 6`) để chẩn đoán Overfitting/Underfitting.",
            },
            {
                  id: "u-3-3-2b",
                  unitCode: "3.3.2b",
                  stageOrder: 3,
                  lessonGroup: "3.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Chú thích mũi tên tại điểm dữ liệu (ax.annotate)",
                  signature:
                        'ax.annotate("Best", xy=(x0, y0), xytext=(x1, y1), arrowprops={"arrowstyle": "->"})',
                  meaning: 'Khi muốn nhấn mạnh một điểm đặc biệt ngay trên đường cong (như điểm đạt độ chính xác cao nhất hoặc điểm dừng Early Stopping), **`ax.text`** chỉ đặt được chữ đứng yên một chỗ. **`ax.annotate(text, xy=(x0, y0), xytext=(x1, y1), arrowprops={...})`** cho phép vừa đặt hộp chữ vừa vẽ mũi tên nối tới đúng tọa độ cần chỉ: **`xy=(x0, y0)`** là tọa độ **đầu mũi tên chỉ vào điểm dữ liệu**, **`xytext=(x1, y1)`** là tọa độ **đặt hộp chữ chú thích**, còn **`arrowprops`** là dictionary quy định kiểu mũi tên (ví dụ `{"arrowstyle": "->"}`).',
                  why: "Giúp người đọc nhận ra ngay mốc quan trọng (đỉnh hiệu năng, điểm gãy, ngoại lệ) trên đồ thị mà không phải tự dò tọa độ.",
                  dataMechanism:
                        "Matplotlib đặt hộp chữ `text` tại `xytext`, vẽ mũi tên từ mép hộp chữ đó hướng thẳng tới `xy` theo cấu hình `arrowprops`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3, 4], [0.70, 0.80, 0.85, 0.84])\nann = ax.annotate("Best", xy=(3, 0.85), xytext=(2.2, 0.88), arrowprops={"arrowstyle": "->"})\nprint("Target xy:", ann.xy, "| Text xy:", ann.get_position())',
                  exampleOutput:
                        'Target xy: (3, 0.85) | Text xy: (2.2, 0.88)\n(Chữ "Best" nằm ở (2.2, 0.88) phía trên bên trái và mũi tên chỉ thẳng vào đỉnh (3, 0.85))',
                  exampleImage: "./charts/u-3-3-2b.png",
                  beginnerGotcha:
                        "Rất dễ nhầm ngược `xy` và `xytext`: `xy` là **điểm đích mũi tên chỉ tới**, còn `xytext` là **nơi đặt văn bản** (đặt ngược sẽ khiến mũi tên chĩa ngược từ dữ liệu ra khoảng trống!).",
                  realWorldLink:
                        "Đánh dấu điểm Early Stopping trong huấn luyện mạng nơ-ron (`GĐ 8`).",
            },
      ],
      mcqs: [
            {
                  id: "q-3-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1"],
                  prompt: 'Tác dụng của dòng lệnh `plt.rcParams["figure.figsize"] = (9, 4)` ở đầu notebook là gì?',
                  options: [
                        "Cố định độ phân giải xuất ảnh lưu ra đĩa luôn bằng `900×400` pixel",
                        "Giới hạn số biểu đồ tối đa được phép vẽ trong cùng một notebook",
                        "Khóa tỷ lệ phóng to/thu nhỏ của mọi cửa sổ biểu đồ tương tác",
                        "Đặt kích thước mặc định `9×4` inch cho các khung hình tạo sau đó",
                  ],
                  correctIndex: 3,
                  explanation:
                        '`plt.rcParams` là từ điển cấu hình mặc định toàn cục của Matplotlib cho cả phiên làm việc; đặt `"figure.figsize" = (9, 4)` khiến mọi `plt.figure()` về sau mặc định rộng `9` inch × cao `4` inch.',
            },
            {
                  id: "q-3-1-1b-a",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "confusable",
                  prerequisites: ["u-3-1-1b"],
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
                  prerequisites: ["u-3-1-2"],
                  prompt: "Vì sao gọi `plt.colorbar()` ngay sau `plt.plot(x, y)` lại gặp `RuntimeError`?",
                  options: [
                        "`plt.plot` chỉ vẽ đường nối nên không tạo đối tượng ánh xạ số→màu như `scatter(c=...)`",
                        "Hàm `plt.colorbar()` bắt buộc phải gọi trước `plt.plot` mới chạy được",
                        'Thiếu tham số `cmap="viridis"` truyền trực tiếp vào `plt.colorbar()`',
                        "Hàm `plt.colorbar()` chỉ chạy được khi người dùng đã bật `plt.grid(True)`",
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
                  prerequisites: ["u-3-1-3"],
                  prompt: 'Trong backend blocking, vì sao file `"chart.png"` tạo sau khi `plt.show()` trả về có thể bị trắng trơn?',
                  codeSnippet:
                        'plt.plot([1, 2, 3], [4, 5, 6])\nplt.show()\nplt.savefig("chart.png", dpi=150, bbox_inches="tight")',
                  options: [
                        "Độ phân giải `dpi=150` quá thấp khiến hình xuất ra bị mờ và mất nét",
                        "`plt.show()` hiển thị và giải phóng figure hiện tại nên `savefig` lưu hình trống",
                        "Thiếu lệnh `plt.legend()` nên Matplotlib bỏ qua không xuất đường vẽ",
                        'Tham số `bbox_inches="tight"` làm cắt mất toàn bộ phần nội dung ra ngoài',
                  ],
                  correctIndex: 1,
                  explanation:
                        "Với `show()` blocking, khi lệnh trả về pyplot có thể đã đóng/gỡ đăng ký figure; vì vậy `plt.savefig(...)` sau đó có thể lưu figure trống. Lưu trước `show()` là cách an toàn, hoặc giữ `fig` và gọi `fig.savefig(...)`.",
            },
            {
                  id: "q-3-1-3b-a",
                  notebookId: "income_prediction",
                  cellIndex: 16,
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3b"],
                  prompt: "Vì sao sau khi vẽ `bars = plt.barh(names, values)` người ta thường gọi thêm `plt.gca().invert_yaxis()`?",
                  options: [
                        "Để tự động sắp xếp lại danh sách `values` theo thứ tự tăng dần",
                        "Để xoay biểu đồ thanh ngang thành biểu đồ cột đứng",
                        "Để đảo trục Y cho phần tử đầu tiên `names[0]` nằm ở hàng trên cùng thay vì dưới đáy",
                        "Để ẩn toàn bộ các nhãn chữ trên trục Y cho gọn biểu đồ",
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
                  prompt: "Trong đoạn code OOP Matplotlib dưới đây, lệnh `ax.plot(x, y)` trả về đối tượng kiểu nào?",
                  codeSnippet:
                        "fig, ax = plt.subplots()\nres = ax.plot([1, 2], [3, 4])",
                  options: [
                        "Một mảng NumPy chứa tọa độ `x, y`",
                        "Một đối tượng `Axes` đơn lẻ",
                        "Một `list` chứa đối tượng `Line2D`",
                        "Một `tuple` gồm `(Figure, Axes)`",
                  ],
                  correctIndex: 2,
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
                  prompt: "Đoạn code vẽ trong vòng lặp dưới đây gặp `TypeError: 'Axes' object is not subscriptable` khi `n_rows = 1` vì sao?",
                  codeSnippet:
                        "fig, axes = plt.subplots(n_rows, 1)\nfor i in range(n_rows):\n    axes[i].plot(xs[i], ys[i])",
                  options: [
                        "Phương thức `.plot()` không tồn tại trực tiếp trên đối tượng `Axes`",
                        "Hàm `range(n_rows)` trả về danh sách rỗng khi biến `n_rows` bằng `1`",
                        "Tham số số hàng truyền vào hàm `plt.subplots` luôn phải lớn hơn `1`",
                        "Khi `n_rows == 1` thiếu `squeeze=False`, `axes` bị rút gọn thành `Axes` đơn",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Khi chỉ có `1` ô (`1×1`), mặc định `squeeze=True` ép `axes` thành một `Axes` đơn lẻ không lập chỉ mục `[i]` được; thêm `squeeze=False` giữ `axes` luôn là mảng 2D `(n_rows, 1)`.",
            },
            {
                  id: "q-3-2-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2"],
                  prompt: "Mục đích chính của `ax2 = ax.twinx()` trong Matplotlib OOP là gì?",
                  options: [
                        "Tạo `Axes` mới chung trục X để gắn thang đo Y khác ở bên phải",
                        "Nhân đôi kích thước hình vẽ theo cả chiều ngang lẫn chiều dọc",
                        "Sao chép toàn bộ đường nét vẽ từ ô bên trái sang ô bên phải",
                        "Chia đôi ô hiện tại thành 2 ô đứng cạnh nhau theo chiều ngang",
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
                  prerequisites: ["u-3-2-2"],
                  prompt: 'Cách gọi `ax.set(title="Loss", xlabel="Epoch", ylabel="Val")` giúp làm gì trong giao diện OOP của Matplotlib?',
                  options: [
                        "Khóa cố định trục tọa độ không cho phóng to hoặc thu nhỏ",
                        "Xóa toàn bộ các đường đã vẽ trước đó trên `ax`",
                        "Gom nhiều thuộc tính trang trí của `Axes` vào một lời gọi duy nhất",
                        'Lưu biểu đồ trực tiếp thành file ảnh có tên `"Loss.png"`',
                  ],
                  correctIndex: 2,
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
                  prompt: "Để đặt chữ căn đúng tâm đỉnh của một **cột đứng** `bar`, công thức tọa độ `(x, y)` dùng trong `ax.text(x, y, ...)` là gì?",
                  options: [
                        "`(bar.get_width(), bar.get_x() + bar.get_height())`",
                        "`(bar.get_x() + bar.get_width() / 2, bar.get_height())`",
                        "`(bar.get_y() + bar.get_height() / 2, bar.get_width())`",
                        "`(bar.get_x(), bar.get_y() + bar.get_width())`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Cột đứng có cạnh trái ở `bar.get_x()`, bề rộng `bar.get_width()` nên tâm ngang là `get_x() + get_width()/2`, còn đỉnh cột nằm ở `bar.get_height()`.",
            },
            {
                  id: "q-3-2-4c-a",
                  notebookId: "urbansound8k",
                  cellIndex: 43,
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-2-4c"],
                  prompt: 'Khi xoay nghiêng nhãn trục X bằng `plt.setp(ax.get_xticklabels(), rotation=30)`, vì sao nên truyền thêm `ha="right"` và gọi `plt.tight_layout()`?',
                  options: [
                        "Để giữ nhãn luôn nằm ngang và tự động rút ngắn chuỗi nhãn còn 3 ký tự",
                        "Để neo mép phải chữ đúng vạch tick (không lệch tâm) và tự giãn lề tránh cắt chữ",
                        "Để đổi màu toàn bộ chữ trên trục X sang đen đậm",
                        "Để buộc `ax` chuyển sang dùng trục logarit",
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
                  prerequisites: ["u-3-2-4b"],
                  prompt: "Đưa trực tiếp mảng ảnh RGB có shape `(3, 128, 128)` vào `ax.imshow(img)` sẽ gặp lỗi gì?",
                  options: [
                        "Báo `TypeError` vì `imshow` đòi trục kênh màu nằm cuối `(128, 128, 3)`",
                        "Ảnh tự động bị xoay ngang 90 độ nhưng không báo lỗi",
                        "`imshow` chỉ nhận ảnh có kích thước vuông `64×64`",
                        "Ảnh mất hoàn toàn màu đỏ và chỉ hiển thị 2 kênh còn lại",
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
                  prompt: "Điểm khác nhau giữa `ax.contour(...)` và `ax.contourf(...)` là gì?",
                  options: [
                        "`contour` tự tạo lưới tọa độ, còn `contourf` không chấp nhận `meshgrid`",
                        "`contourf` chỉ vẽ được 1 đường duy nhất trên mặt phẳng",
                        "`contour` chỉ vẽ các đường đồng mức mảnh, còn `contourf` tô kín màu giữa các vùng mức",
                        "`contour` vẽ đồ thị 2D, còn `contourf` bắt buộc dữ liệu đầu vào phải là ảnh RGB 3D",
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
                  prompt: "Khi nào nên ưu tiên `ax.fill_between(x, m - s, m + s, alpha=0.2)` thay cho `ax.errorbar(x, m, yerr=s)`?",
                  options: [
                        "Khi muốn vẽ đường cong học tập liên tục qua nhiều epoch kèm dải biến thiên mượt",
                        "Khi dữ liệu chỉ có 2 danh mục rời rạc trên trục hoành",
                        "Khi muốn thay thế hoàn toàn `ax.plot` mà không cần vẽ đường trung bình",
                        "Khi trục `x` không được sắp xếp theo thứ tự tăng dần",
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
                  prompt: 'Trong `ax.annotate("Peak", xy=(x0, y0), xytext=(x1, y1), arrowprops=...)`, vai trò của `xy` và `xytext` là gì?',
                  options: [
                        "Cả `xy` và `xytext` đều tính theo tỷ lệ `0..1` của cả khung `Figure`",
                        "`xytext` chỉ có tác dụng khi không truyền tham số `arrowprops`",
                        "`xy` là vị trí chữ, còn `xytext` là vị trí đầu mũi tên chỉ tới",
                        "`xy` là điểm mũi tên chỉ vào trên đồ thị, còn `xytext` là vị trí đặt hộp chữ",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Luôn nhớ: `xy` = tọa độ điểm dữ liệu được mũi tên trỏ tới, `xytext` = tọa độ nơi đặt hộp văn bản chú thích.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-3-1-1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1"],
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
                  prerequisites: ["u-3-1-2"],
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
                  choices: ["c", "cmap", "s", "hue", "color"],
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
                  prerequisites: ["u-3-1-3b"],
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
                  prerequisites: ["u-3-2-1"],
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
                  prompt: "Vẽ ma trận số 2D `spec` với gốc tọa độ nằm ở đáy dưới và lưu tham chiếu để vẽ colorbar:",
                  codeTemplate:
                        'im = ax.___BLANK___(spec, cmap="magma", ___BLANK___="lower")\nfig.colorbar(im, ax=ax)',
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
                  choices: ["imshow", "origin", "pcolormesh", "aspect", "plot"],
                  hint: "Hàm vẽ ảnh/ma trận trên Axes và tham số chọn vị trí gốc trục Y.",
                  explanation:
                        '`ax.imshow(..., origin="lower")` đặt hàng `0` ở đáy dưới (đúng trục tần số từ thấp lên cao).',
            },
      ],
      reorders: [
            {
                  id: "ro-3-1-3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-1", "u-3-1-3"],
                  prompt: "Sắp xếp thứ tự đúng các lệnh `pyplot` để tạo khung hình, vẽ đường có chú thích và lưu file ảnh không bị trắng trang:",
                  correctLines: [
                        "plt.figure(figsize=(8, 4))",
                        'plt.plot([1, 2, 3], [0.6, 0.75, 0.85], label="Val Acc")',
                        "plt.legend()",
                        'plt.savefig("acc.png", dpi=150, bbox_inches="tight")',
                        "plt.show()",
                  ],
                  hint: "Mở khung giấy trước, vẽ và bật chú thích; lưu trước `plt.show()` là thứ tự an toàn cho cả chế độ blocking.",
                  explanation:
                        "Lưu bằng `plt.savefig(...)` trước `plt.show()` là cách an toàn nhất vì `show()` dạng blocking có thể đóng/gỡ đăng ký figure; nếu cần lưu sau đó, giữ `fig` và dùng `fig.savefig(...)`. Gọi `plt.legend()` sau `plt.plot(..., label=...)` mới thu thập được nhãn.",
            },
      ],
};
