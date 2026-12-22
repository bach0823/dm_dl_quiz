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
                  subtitle: "State-machine (rcParams, figure), plot/bar/barh/hist, scatter/colorbar/grid, nhãn/legend, xlim/yscale, savefig & gca/bar_label.",
                  difficulty: "basic",
            },
            {
                  groupCode: "3.2",
                  title: "Hệ Figure/Axes OOP, Cây Artist & Bố cục Lưới Nâng cao",
                  subtitle: "OOP Line2D, cây Artist/Spine, subplots(squeeze=False, sharex), ax.set, twinx, subplot_mosaic, GridSpec, tọa độ thanh, xoay nhãn, tight_layout & imshow.",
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
                  term: "Mô hình state-machine (pyplot), plt.figure & plt.rcParams",
                  signature:
                        'plt.rcParams["figure.figsize"] = (9, 4) | fig = plt.figure(figsize=(9, 4))',
                  meaning: 'Matplotlib là thư viện vẽ biểu đồ chuẩn của Python. Giao diện **`pyplot`** (`plt`) hoạt động theo cơ chế **state-machine**: `plt` ngầm nhớ một **"khung hình hiện hành"** (`Figure` = tờ giấy trắng bên ngoài, `Axes` = vùng trục X/Y bên trong) để các lệnh vẽ gọi tiếp tự động tác động lên khung đó.\n• **`plt.figure(figsize=(w, h))`**: mở một `Figure` mới rộng `w` × cao `h` inch làm khung hiện hành.\n• **`plt.rcParams["figure.figsize"] = (9, 4)`**: đặt kích thước mặc định dùng chung cho mọi `Figure` tạo sau đó.',
                  why: "Nếu không mở `plt.figure()` mới khi bắt đầu biểu đồ khác, các lệnh vẽ sau sẽ đè lên biểu đồ cũ; còn `plt.rcParams` giúp chuẩn hóa kích thước cả notebook ngay từ cell đầu tiên.",
                  dataMechanism:
                        '`plt.rcParams["figure.figsize"] = (9, 4)` ghi `[9.0, 4.0]` vào cấu hình toàn cục → khi gọi `plt.figure(figsize=(6, 3))`, đối số `figsize=(6, 3)` truyền trực tiếp ghi đè kích thước mặc định cho riêng khung hình này (tờ giấy `6×3` inch) và đặt làm khung hiện hành → khi gọi `plt.plot(...)` (học chi tiết ở thẻ kế tiếp), `pyplot` tự tạo một `Axes` trên tờ giấy đó để vẽ.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.rcParams["figure.figsize"] = (9, 4)\nfig = plt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [0.60, 0.75, 0.82])\nprint("Default figsize:", plt.rcParams["figure.figsize"])',
                  exampleOutput:
                        "Default figsize: [9.0, 4.0]\n(Tờ giấy Figure rộng 6 inch, cao 3 inch do figsize=(6, 3) ghi đè mặc định, chứa một Axes vẽ đường tăng từ 0.60 lên 0.82)",
                  exampleImage: "./charts/u-3-1-1.png",
                  beginnerGotcha:
                        "Đơn vị của `figsize=(w, h)` là **inch** (không phải pixel), nên đặt `(800, 600)` sẽ tạo ảnh khổng lồ gây tràn RAM.",
                  advancedNote:
                        "`plt.rcParams` là từ điển cấu hình toàn cục của cả phiên làm việc — mọi thay đổi chỉ áp dụng cho các `Figure` được khởi tạo *sau* dòng gán `plt.rcParams[...]`.",
                  realWorldLink:
                        "Mở khóa thiết lập kích thước chuẩn ở đầu notebook (`income` C3) và tách từng biểu đồ riêng biệt.",
            },
            {
                  id: "u-3-1-1c",
                  unitCode: "3.1.1c",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Vẽ biểu đồ đường (plt.plot: linestyle, marker)",
                  signature:
                        'plt.plot(x, y, linestyle="--", marker="o")',
                  meaning: 'Khi có hai chuỗi số đi theo thứ tự (ví dụ số `epoch` ở trục X và độ chính xác ở trục Y), **`plt.plot(x, y)`** lần lượt nối từng cặp tọa độ `(x[i], y[i])` thành một đường gấp khúc trên khung hình hiện hành. Nếu vẽ từ 2 đường trở lên trên cùng một hình (ví dụ `Train` và `Validation`), bạn gọi `plt.plot(...)` lần nữa trên cùng `Figure` và phân biệt chúng bằng **`linestyle`** (kiểu nét: `"-"` liền nét, `"--"` gạch đứt, `":"` nét chấm) cùng **`marker`** (ký hiệu đặt tại từng điểm dữ liệu: `"o"` hình tròn, `"s"` hình vuông, `"^"` tam giác).',
                  why: "Biểu đồ đường thể hiện rõ xu hướng tăng/giảm theo thời gian hoặc bước lặp, còn `linestyle` và `marker` giúp phân biệt nhiều đường ngay cả khi in đen trắng hoặc nhìn điểm rời rạc.",
                  dataMechanism:
                        "`plt.plot(x, y, ...)` ghép từng phần tử cùng chỉ số `(x[0], y[0]), (x[1], y[1]), ...`, dựng các đoạn thẳng nối giữa chúng rồi đặt ký hiệu `marker` tại đúng mỗi tọa độ gốc.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [0.65, 0.78, 0.86], linestyle="-", marker="o")\nplt.plot([1, 2, 3], [0.60, 0.74, 0.81], linestyle="--", marker="s")\nplt.plot([1, 2, 3], [0.55, 0.68, 0.75], linestyle=":", marker="^")',
                  exampleOutput:
                        "(Cùng một khung hình gồm 3 đường theo thứ tự từ trên xuống: đường nét liền '-' kèm chấm tròn 'o', đường gạch đứt '--' kèm chấm vuông 's', và đường nét chấm ':' kèm tam giác '^')",
                  exampleImage: "./charts/u-3-1-1c.png",
                  beginnerGotcha:
                        "Nếu `len(x) != len(y)` hoặc quên thứ tự `(x, y)` (truyền mỗi một mảng `plt.plot(y)` thì trục X tự lấy `0, 1, 2, ...`), đường vẽ sẽ sai trục hoặc văng `ValueError`. Gọi `plt.plot` cho biểu đồ mới mà quên `plt.figure()` sẽ vẽ chồng lên biểu đồ cũ.",
                  realWorldLink:
                        "Vẽ đường học tập Loss/Accuracy theo epoch ở Stage 8 và so sánh mô hình.",
            },
            {
                  id: "u-3-1-1b",
                  unitCode: "3.1.1b",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ cột đứng & ngang (plt.bar vs plt.barh)",
                  signature:
                        "plt.bar(names, vals) | plt.barh(names, vals)",
                  meaning: '`plt.plot` nối các điểm thành đường liên tục nên không phù hợp để so sánh những **nhóm danh mục rời rạc** (như từng nghề nghiệp hay bậc học — không có khái niệm "nằm giữa" kỹ sư và quản lý). Để so sánh giá trị đã tổng hợp của từng nhóm, ta dùng biểu đồ cột: **`plt.bar(names, vals)`** dựng các cột đứng có chiều cao bằng `vals[i]` tại nhãn `names[i]`; còn **`plt.barh(names, vals)`** (`h` = *horizontal*) xoay các thanh nằm ngang với chiều dài bằng `vals[i]` để tên nhãn dài (như `"High School"`, `"Master Degree"`) hiển thị trọn vẹn theo chiều ngang mà không bị đè chữ.',
                  why: "Chọn đúng hướng cột giúp bảng so sánh danh mục dễ đọc ngay lập tức: ít nhãn ngắn dùng `plt.bar`, nhiều nhãn hoặc tên nhãn dài dùng `plt.barh`.",
                  dataMechanism:
                        "Cả `plt.bar` và `plt.barh` đều ánh xạ 1-1 từng cặp `(names[i], vals[i])` bạn đã tính sẵn thành một thanh hình chữ nhật; chỉ khác chiều trải dài là trục Y (`bar`) hay trục X (`barh`). Để đặt hai biểu đồ `pyplot` cạnh nhau trên một khung hình `1×2`, dùng `plt.subplot(1, 2, 1)` và `plt.subplot(1, 2, 2)` (1 hàng, 2 cột, chọn lần lượt ô 1 và ô 2).",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nnames = ["High School", "Master Degree", "PhD"]\nvals = [30, 55, 72]\nplt.figure(figsize=(8.5, 3))\nplt.subplot(1, 2, 1)\nplt.barh(names, vals)\nplt.subplot(1, 2, 2)\nplt.bar(["HS", "MSc", "PhD"], vals)',
                  exampleOutput:
                        "(Ô trái dùng plt.barh vẽ 3 thanh ngang hiển thị trọn nhãn dài: High School=30, Master Degree=55, PhD=72; ô phải dùng plt.bar vẽ 3 cột đứng với nhãn ngắn HS=30, MSc=55, PhD=72)",
                  exampleImage: "./charts/u-3-1-1b.png",
                  beginnerGotcha:
                        "Đưa dữ liệu thô chưa đếm/chưa gộp nhóm (ví dụ 1.000 số tuổi) vào `plt.bar` sẽ vẽ 1.000 cột riêng lẻ thay vì thống kê phân phối — khi đó phải dùng `plt.hist`. Ngoài ra `len(names)` phải bằng `len(vals)`.",
                  realWorldLink:
                        "Mở khóa biểu đồ cột ngang xếp hạng thu nhập và tầm quan trọng đặc trưng (`income` C16, C24).",
            },
            {
                  id: "u-3-1-1d",
                  unitCode: "3.1.1d",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ phân phối tần suất (plt.hist)",
                  signature:
                        "counts, edges, patches = plt.hist(data, bins=10)",
                  meaning: 'Khi có hàng nghìn con số liên tục (ví dụ độ tuổi hoặc thu nhập của 30.000 người), bạn chưa có sẵn nhóm để đưa vào `plt.bar`. **`plt.hist(data, bins=...)`** (histogram) nhận trực tiếp mảng số 1D thô đó, tự tìm `[min, max]`, chia đều thành **`bins`** khoảng liên tiếp (gọi là các *bin*), **đếm xem có bao nhiêu giá trị rơi vào mỗi khoảng**, rồi dựng các cột đứng sát nhau thể hiện mật độ phân phối (truyền thêm **`edgecolor="black"`** để kẻ viền đen phân tách rõ ranh giới giữa các cột bin liền kề). Hàm trả về bộ 3 `(counts, edges, patches)`: mảng số lượng đếm được mỗi khoảng, mảng ranh giới các khoảng, và danh sách cột vẽ.',
                  why: "Cho thấy dữ liệu tập trung đông ở khoảng nào, có bị lệch trái/phải hay có hai đỉnh không chỉ từ một mảng số thô.",
                  dataMechanism:
                        "Với `[10, 12, 15, 22, 28]` và `bins=3`, `min=10`, `max=28` nên độ rộng mỗi khoảng là `(28 - 10) / 3 = 6`: khoảng 1 là `[10, 16)` chứa `{10, 12, 15}` → `3`; khoảng 2 là `[16, 22)` chứa `{}` → `0`; khoảng 3 là `[22, 28]` (đóng hai đầu ở bin cuối) chứa `{22, 28}` → `2`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\ncounts, edges, _ = plt.hist([10, 12, 15, 22, 28], bins=3, edgecolor="black")\nprint("Hist counts:", counts)\nprint("Bin edges:", edges)',
                  exampleOutput:
                        "Hist counts: [3. 0. 2.]\nBin edges: [10. 16. 22. 28.]\n(Khoảng [10, 16) cao 3, khoảng [16, 22) trống 0, khoảng [22, 28] cao 2, các cột có viền đen tách rõ từng bin)",
                  exampleImage: "./charts/u-3-1-1d.png",
                  beginnerGotcha:
                        "Chọn `bins` quá nhỏ (vd `bins=2`) làm gộp mất đặc điểm phân phối, còn `bins` quá lớn (vd `bins=500`) khiến biểu đồ thành răng cưa thưa thớt toàn `0` và `1`. Khác `plt.bar`, `plt.hist` chỉ nhận 1 mảng số liệu thô chứ không nhận cặp `(nhãn, chiều_cao)`.",
                  realWorldLink:
                        "Mở khóa histogram phân phối tuổi và thu nhập (`income` C13).",
            },
            {
                  id: "u-3-1-2",
                  unitCode: "3.1.2",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Biểu đồ phân tán rời rạc (plt.scatter: s, marker, edgecolors)",
                  signature:
                        'plt.scatter(x, y, s=80, marker="^", edgecolors="black")',
                  meaning: 'Khác với `plt.plot` nối lần lượt các điểm thành đường, **`plt.scatter(x, y)`** giữ nguyên từng điểm `(x[i], y[i])` **rời rạc** trên mặt phẳng tọa độ — rất hữu ích khi các điểm không xếp theo thứ tự thời gian (ví dụ chiều cao vs cân nặng, hoặc cụm dữ liệu 2D). Bạn tùy chỉnh hình dáng từng điểm qua: **`s=80`** đặt **diện tích** chấm (tính theo đơn vị `point²`, lưu ý `s` là diện tích chứ không phải bán kính, nên tăng gấp đôi bán kính cần tăng `s` gấp 4), **`marker="^"`** đổi hình ký hiệu (`"o"` tròn, `"^"` tam giác, `"s"` vuông), và **`edgecolors="black"`** tô viền ngoài giúp các điểm sáng màu hoặc đè nhau vẫn tách biệt.',
                  why: "Quan sát mối tương quan giữa hai biến số hoặc phát hiện các cụm điểm/điểm ngoại lệ mà đường nối của `plt.plot` sẽ vẽ rối tung thành mạng nhện.",
                  dataMechanism:
                        "`plt.scatter` vẽ tại mỗi `(x[i], y[i])` một ký hiệu `marker` độc lập có diện tích `s` point² và đường viền `edgecolors`, lưu toàn bộ vào một đối tượng `PathCollection`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nx = [1.0, 2.0, 3.0, 4.0]\ny = [2.1, 1.9, 4.2, 3.8]\nplt.scatter(x, y, s=90, marker="^", edgecolors="black")',
                  exampleOutput:
                        "(4 hình tam giác rời rạc có viền đen nằm tại các tọa độ (1.0, 2.1), (2.0, 1.9), (3.0, 4.2) và (4.0, 3.8))",
                  exampleImage: "./charts/u-3-1-2.png",
                  beginnerGotcha:
                        "Nhầm `s` với tham số `markersize` của `plt.plot`: ở `plt.plot`, `markersize=10` đã khá to, còn ở `plt.scatter`, `s=10` rất nhỏ vì tính theo diện tích (`10² = 100` mới tương đương).",
                  realWorldLink:
                        "Vẽ đám mây điểm dữ liệu 2D và kiểm tra phân bố đặc trưng trước khi phân cụm.",
            },
            {
                  id: "u-3-1-2b",
                  unitCode: "3.1.2b",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Ánh xạ màu dữ liệu (c, cmap) & Thanh thước màu (plt.colorbar)",
                  signature:
                        'sc = plt.scatter(x, y, c=labels, cmap="coolwarm") | plt.colorbar(sc, label="Class")',
                  meaning: 'Biểu đồ phẳng 2D chỉ có hai trục X và Y; để biểu diễn thêm **giá trị thứ 3** (như nhãn lớp `0`/`1` hay nhiệt độ), ta tô màu mỗi điểm theo giá trị số của nó. Truyền **`c=labels`** (mảng số cùng độ dài với `x, y`) kết hợp **`cmap="coolwarm"`** (*colormap* — bảng chuyển sắc ánh xạ số nhỏ nhất sang đầu màu này, số lớn nhất sang đầu màu kia). Lệnh `sc = plt.scatter(..., c=...)` tạo ra một đối tượng ánh xạ số→màu (gọi là *ScalarMappable*); sau đó gọi **`plt.colorbar(sc, label="Class")`** (hoặc gọi gọn `plt.colorbar(label="Class")` để tự lấy đối tượng vẽ gần nhất) sẽ dựng thanh thước màu bên cạnh giúp người xem tra ngược từ màu ra số.',
                  why: "Biểu diễn đồng thời 3 chiều thông tin `(x, y, giá_trị_màu)` trên cùng mặt phẳng 2D — rất phổ biến khi trực quan hóa phân lớp hoặc giảm chiều `PCA`/`t-SNE`.",
                  dataMechanism:
                        "`c=labels` gắn mảng giá trị `[0, 0, 1, 1]` vào `sc` → `cmap=\"coolwarm\"` nội suy `0` thành xanh và `1` thành đỏ → `plt.colorbar(sc, label=\"Class\")` đọc dải giá trị và bảng màu của `sc` để vẽ thanh chú thích từ `0.0` tới `1.0`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nx = [1.0, 2.0, 3.0, 4.0]\ny = [2.1, 1.9, 4.2, 3.8]\nlabels = [0, 0, 1, 1]\nsc = plt.scatter(x, y, c=labels, cmap="coolwarm", s=80, edgecolors="black")\nplt.colorbar(sc, label="Class")',
                  exampleOutput:
                        "(2 điểm trái màu xanh ứng với nhãn 0, 2 điểm phải màu đỏ ứng với nhãn 1, kèm thanh thước màu Class từ 0.0 đến 1.0)",
                  exampleImage: "./charts/u-3-1-2b.png",
                  beginnerGotcha:
                        'Truyền đồng thời `c=labels` và `color="red"` sẽ gây xung đột. Gọi `plt.colorbar()` ngay sau `plt.plot(x, y)` (không có mảng ánh xạ số→màu) sẽ báo lỗi `RuntimeError: No mappable was found to use for colorbar`.',
                  realWorldLink:
                        "Mở khóa trực quan hóa dữ liệu phân cụm `K-Means` và giảm chiều `PCA`/`t-SNE` (`GĐ 6`).",
            },
            {
                  id: "u-3-1-2c",
                  unitCode: "3.1.2c",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Lưới tọa độ tham chiếu & Độ mờ (plt.grid, alpha)",
                  signature:
                        'plt.grid(True, linestyle="--", alpha=0.5)',
                  meaning: 'Trên nền trắng trống, mắt người rất khó dóng một điểm ở giữa biểu đồ xuống xem nó ứng với giá trị bao nhiêu trên trục X và Y. **`plt.grid(True)`** bật hệ thống các đường lưới ngang dọc chạy từ các vạch chia trục đi qua toàn bộ nền biểu đồ. Để đường lưới không lấn át dữ liệu chính, ta kết hợp **`linestyle="--"`** (nét đứt mảnh) và **`alpha=0.5`** — tham số **`alpha`** quy định độ trong suốt từ `0.0` (tàng hình) đến `1.0` (đặc hoàn toàn), dùng được cho cả lưới, đường vẽ lẫn điểm `scatter` khi các điểm chồng lên nhau.',
                  why: "Giúp đọc chính xác tọa độ của từng điểm/đỉnh trên biểu đồ và nhìn ra mật độ điểm đè chồng nhờ độ trong suốt `alpha`.",
                  dataMechanism:
                        "`plt.grid(True, linestyle=\"--\", alpha=0.5)` bật các đường `gridline` gắn với vạch chia chính của hai trục X và Y ở lớp nền phía sau dữ liệu với độ mờ `50%`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nplt.scatter([1.0, 2.0, 2.2, 4.0], [2.1, 1.9, 2.0, 3.8], s=100, alpha=0.75)\nplt.grid(True, linestyle="--", alpha=0.5)',
                  exampleOutput:
                        "(Nền biểu đồ có lưới nét đứt mờ 50% giúp dóng tọa độ; các chấm tròn có độ mờ alpha=0.75 nên hai điểm gần nhau (2.0, 1.9) và (2.2, 2.0) vẫn thấy rõ phần chồng lấn)",
                  exampleImage: "./charts/u-3-1-2c.png",
                  beginnerGotcha:
                        'Đặt `plt.grid(True)` với `alpha=1.0` và nét liền đậm khiến lưới rối mắt ngang với đường dữ liệu; luôn giữ `alpha` khoảng `0.3`–`0.6` cho lưới. Truyền `alpha` ngoài khoảng `[0, 1]` sẽ văng `ValueError`.',
                  realWorldLink:
                        "Bật lưới mờ dễ đọc số liệu trên các biểu đồ đánh giá mô hình (`us` C35, C40, C43).",
            },
            {
                  id: "u-3-1-3",
                  unitCode: "3.1.3",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Tiêu đề, nhãn trục & Hộp chú thích (title, xlabel, ylabel, legend)",
                  signature:
                        'plt.title("...") | plt.xlabel("...") | plt.ylabel("...") | plt.plot(..., label="...") | plt.legend(loc="upper left", bbox_to_anchor=(1.02, 1.0))',
                  meaning: 'Một biểu đồ chỉ có đường vẽ mà không ghi đơn vị trục sẽ khiến người xem không hiểu các con số đại diện cho gì. Nhóm hàm trang trí gắn ngữ cảnh trực tiếp lên `Axes` hiện hành gồm: **`plt.title("...")`** đặt tiêu đề phía trên, **`plt.xlabel("...")`** ghi nhãn cho trục hoành và **`plt.ylabel("...")`** ghi nhãn cho trục tung. Khi biểu đồ có nhiều đường/nhóm dữ liệu, bạn gắn thêm tham số **`label="Train"`** vào từng lệnh `plt.plot(...)` hoặc `plt.scatter(...)`, rồi gọi **`plt.legend()`** để Matplotlib tự thu thập toàn bộ các nhãn đó và vẽ hộp chú thích. Nếu hộp chú thích đè lên đường vẽ, có thể truyền thêm **`loc=...`** và **`bbox_to_anchor=(1.02, 1.0)`** để đẩy hộp chú thích ra mép ngoài bên phải khung đồ thị.',
                  why: "Biến hình vẽ thô thành biểu đồ tự giải thích được đầy đủ ý nghĩa từng trục và từng đường dữ liệu.",
                  dataMechanism:
                        "Mỗi lệnh vẽ có `label=\"...\"` lưu tên chuỗi vào thuộc tính của đường vẽ đó → khi gọi `plt.legend()`, `pyplot` quét tất cả đối tượng trên `Axes` hiện hành có `label` (không bắt đầu bằng `_`) để tạo hộp chú thích tương ứng.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [0.65, 0.78, 0.86], marker="o", label="Train")\nplt.plot([1, 2, 3], [0.60, 0.74, 0.81], linestyle="--", marker="s", label="Val")\nplt.title("Accuracy by Epoch")\nplt.xlabel("Epoch")\nplt.ylabel("Accuracy")\nplt.legend()',
                  exampleOutput:
                        "(Biểu đồ có tiêu đề 'Accuracy by Epoch', trục X 'Epoch', trục Y 'Accuracy' và hộp chú thích hiển thị hai đường Train, Val)",
                  exampleImage: "./charts/u-3-1-3.png",
                  beginnerGotcha:
                        'Đã viết `label="Train"` trong `plt.plot(...)` nhưng quên gọi `plt.legend()` thì hộp chú thích hoàn toàn không hiện ra. Ngược lại, gọi `plt.legend()` khi không có lệnh vẽ nào truyền `label="..."` sẽ báo cảnh báo `No artists with labels found`.',
                  realWorldLink:
                        "Gắn nhãn đầy đủ trên mọi biểu đồ phân tích và đường huấn luyện mô hình.",
            },
            {
                  id: "u-3-1-3c",
                  unitCode: "3.1.3c",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Giới hạn vùng nhìn (xlim, ylim) & Thang logarit (plt.yscale(\"log\"))",
                  signature:
                        'plt.xlim(a, b) | plt.ylim(c, d) | plt.yscale("log")',
                  meaning: 'Mặc định Matplotlib tự co giãn khung nhìn vừa khít dữ liệu, đôi khi làm sát mép hoặc khó so sánh nhiều biểu đồ cùng mốc. **`plt.xlim(a, b)`** và **`plt.ylim(c, d)`** ép vùng hiển thị trục X từ `a` đến `b` và trục Y từ `c` đến `d`. Ngoài ra, khi dữ liệu tăng theo cấp số nhân (như `[10, 100, 1000]` — giá trị nhỏ bị ép bẹp sát đáy trên thang tuyến tính), **`plt.yscale("log")`** chuyển trục Y sang **thang logarit**: mỗi khoảng cao bằng nhau trên màn hình tương ứng với **nhân lên 10 lần** (`10 → 100 → 1000`) thay vì cộng thêm một hằng số.',
                  why: "Khoanh vùng chính xác đoạn dữ liệu cần soi bằng `xlim`/`ylim`, và đọc được đồng thời cả giá trị rất nhỏ lẫn rất lớn khi dữ liệu lệch nhiều bậc bằng `yscale(\"log\")`.",
                  dataMechanism:
                        "`plt.yscale(\"log\")` biến đổi tọa độ hiển thị theo $\\log_{10}(y)$ trước khi vẽ lên trục, còn `plt.ylim(5, 2000)` đặt lại cặp giới hạn dưới–trên của trục Y hiện hành.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [10, 100, 1000], marker="o")\nplt.xlim(0.8, 3.2)\nplt.ylim(5, 2000)\nplt.yscale("log")',
                  exampleOutput:
                        "(Khung nhìn X=[0.8, 3.2], Y=[5, 2000]; trên trục Y thang logarit, các mốc 10, 100, 1000 cách đều nhau nên 3 điểm tạo thành đường thẳng đi lên rõ nét)",
                  exampleImage: "./charts/u-3-1-3c.png",
                  beginnerGotcha:
                        'Thang logarit không biểu diễn được số `0` hoặc số âm (`log(0)` không xác định), nên đừng đặt `plt.ylim(0, 1000)` khi đang bật `plt.yscale("log")` — hãy bắt đầu từ số dương nhỏ như `plt.ylim(1, 2000)` hoặc `0.5`.',
                  realWorldLink:
                        "Dùng thang logarit khi vẽ phân phối thu nhập lệch phải mạnh hoặc đường Learning Rate / Loss giảm nhiều bậc.",
            },
            {
                  id: "u-3-1-3d",
                  unitCode: "3.1.3d",
                  stageOrder: 3,
                  lessonGroup: "3.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  term: "Lưu ảnh (plt.savefig), Hiển thị (plt.show) & Đóng Figure (plt.close)",
                  signature:
                        'plt.savefig("out.png", dpi=150, bbox_inches="tight") | plt.close(fig) | plt.show()',
                  meaning: 'Để lưu biểu đồ ra đĩa làm báo cáo, dùng **`plt.savefig("ten_file.png", dpi=150, bbox_inches="tight")`** (hoặc gọi phương thức **`fig.savefig(...)`** trực tiếp trên biến `fig = plt.figure(...)`). Hai tham số quan trọng là **`dpi`** (*dots per inch* — mật độ điểm ảnh, `150`–`300` cho ảnh sắc nét hơn mặc định `100`) và **`bbox_inches="tight"`** (tự đo lại đường bao quanh toàn bộ chữ tiêu đề/nhãn trục rồi nới viền trắng vừa khít để chữ rìa không bị xén mất). Còn **`plt.show()`** mở cửa sổ hoặc xuất hình lên màn hình. Quy tắc sống còn là **luôn gọi `plt.savefig(...)` (hoặc `fig.savefig(...)`) TRƯỚC `plt.show()`**. Khi xuất nhiều ảnh liên tiếp trong vòng lặp, gọi thêm **`plt.close(fig)`** sau `savefig` để giải phóng bộ nhớ RAM ngay lập tức, tránh cảnh báo rò rỉ tài nguyên quá 20 Figure.',
                  why: "Đảm bảo file ảnh xuất ra sắc nét, không bị cắt mất nhãn trục, không biến thành ảnh trắng trơn và không tràn RAM khi vẽ hàng loạt.",
                  dataMechanism:
                        "Trong chế độ `plt.show()` dạng blocking, sau khi đóng cửa sổ `pyplot` gỡ `Figure` hiện hành; lưu trước `plt.show()` giúp không lưu phải `Figure` trống. Khi chạy vòng lặp xuất nhiều biểu đồ mà không gọi `plt.show()`, mỗi `plt.figure()` vẫn nằm trong danh sách quản lý bộ nhớ của Matplotlib cho tới khi bạn gọi `plt.close(fig)`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(6, 3))\nplt.plot([1, 2, 3], [0.60, 0.75, 0.82], marker="o")\nplt.title("Validation Accuracy")\nplt.savefig("val_acc_demo.png", dpi=150, bbox_inches="tight")\nplt.close(fig)\nplt.show()',
                  exampleOutput:
                        "(File ảnh val_acc_demo.png được lưu đủ nét ở 150 dpi với viền vừa khít trước khi plt.show() hiển thị biểu đồ có tiêu đề 'Validation Accuracy')",
                  exampleImage: "./charts/u-3-1-3d.png",
                  beginnerGotcha:
                        'Đặt `plt.savefig(...)` sau `plt.show()` trong script thường tạo ra ảnh trắng trơn. Quên `bbox_inches="tight"` dễ làm chữ nhãn trục dài hoặc tiêu đề bị cắt cụt ở mép ảnh.',
                  realWorldLink:
                        "Chuẩn hóa quy trình xuất ảnh báo cáo tự động từ mọi script và notebook.",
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
                  meaning: 'Khi vẽ `plt.barh(["PhD", "High school"], [95000, 42000])`, Matplotlib mặc định đặt phần tử đầu tiên ở `y = 0` (đáy dưới), khiến hạng mục đứng đầu danh sách bị đẩy xuống dưới cùng. Để lật ngược trục Y, ta cần gọi phương thức trên đối tượng `Axes` hiện hành của `pyplot`: **`plt.gca()`** (*Get Current Axes*) trả về `Axes` đó, rồi gọi **`.invert_yaxis()`** để đưa phần tử đầu lên hàng trên cùng. Đồng thời, `plt.bar`/`plt.barh` trả về tập hợp thanh `bars`; truyền `bars` vào **`plt.bar_label(bars, fmt="{:,.0f}", padding=4)`** tự đọc giá trị từng thanh, định dạng theo `fmt` (`:,.0f` = dấu phẩy hàng nghìn, 0 số lẻ) và in số cách mép thanh `padding` điểm.',
                  why: "Giúp bảng xếp hạng ngang (`barh`) đọc tự nhiên từ trên xuống dưới và người xem thấy ngay con số chính xác trên từng thanh mà không phải dóng mắt xuống trục.",
                  dataMechanism:
                        "`bars = plt.barh(...)` tạo container chứa các thanh → `plt.bar_label(bars, ...)` duyệt từng thanh lấy giá trị và đặt nhãn chữ cạnh mép → `plt.gca().invert_yaxis()` đảo chiều giới hạn trục Y từ `[ymin, ymax]` thành `[ymax, ymin]`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nplt.figure(figsize=(6, 3))\nbars = plt.barh(["PhD", "High school"], [95000, 42000])\nplt.bar_label(bars, fmt="{:,.0f}", padding=4)\nplt.xlim(0, 112000)\nplt.gca().invert_yaxis()',
                  exampleOutput:
                        '(Thanh "PhD" nằm ở hàng trên cùng kèm nhãn "95,000", thanh "High school" nằm ở hàng dưới kèm nhãn "42,000")',
                  exampleImage: "./charts/u-3-1-3b.png",
                  beginnerGotcha:
                        "Quên gán `bars = plt.barh(...)` nên không có đối tượng truyền vào `plt.bar_label(...)`. Dùng nhầm `plt.gcf()` (*Get Current Figure*) thay vì `plt.gca()` sẽ báo lỗi vì `Figure` không có `.invert_yaxis()`.",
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
                  term: "Giao diện OOP (fig, ax = plt.subplots()) & Line2D",
                  signature:
                        'fig, ax = plt.subplots() | line, = ax.plot(x, y) | line.set_linewidth(2.5) | line.set_linestyle("--")',
                  meaning: 'Phong cách `pyplot` (`plt.*`) tiện khi vẽ nhanh 1 hình, nhưng khi vẽ nhiều ô biểu đồ hoặc viết hàm tái sử dụng, việc phụ thuộc vào "khung hiện hành" dễ dẫn đến vẽ nhầm ô. Phong cách **OOP (hướng đối tượng)** gọi **`fig, ax = plt.subplots()`** để nhận tường minh 2 biến: **`fig`** (`Figure` — tờ giấy khung hình) và **`ax`** (`Axes` — ô tọa độ vẽ đồ thị), từ đó gọi phương thức trực tiếp trên đúng ô cần vẽ như **`ax.plot(x, y)`**. Vì một lời gọi `ax.plot(...)` có thể vẽ nhiều đường cùng lúc, nó luôn trả về một Python **`list` chứa các đối tượng đường vẽ `Line2D`** (dù chỉ vẽ 1 đường vẫn trả về `[Line2D]`); dùng cú pháp giải nén **`line, = ax.plot(...)`** (có dấu phẩy) để lấy ra đúng đường đó và chỉnh trực tiếp thuộc tính như **`line.set_linewidth(2.5)`** (độ dày nét) hay **`line.set_linestyle("--")`** (kiểu nét gạch đứt).',
                  why: "Loại bỏ hoàn toàn nhầm lẫn vẽ nhầm biểu đồ khi làm việc với nhiều hình/nhiều ô và nắm được đối tượng `Line2D` để tùy biến chi tiết từng đường.",
                  dataMechanism:
                        "`fig, ax = plt.subplots()` tạo `Figure` cùng 1 `Axes` gắn vào `fig` → `ax.plot([1, 2, 3], [2, 4, 3])` trả về `[Line2D]` → dấu phẩy giải nén `line, = ...` lấy phần tử `Line2D` duy nhất → `line.set_linewidth(2.5)` và `line.set_linestyle(\"--\")` cập nhật trực tiếp độ dày và kiểu nét gạch đứt trên đường đó.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nline, = ax.plot([1, 2, 3], [2, 4, 3])\nline.set_linewidth(2.5)\nline.set_linestyle("--")',
                  exampleOutput:
                        "(Biểu đồ OOP vẽ một đường gạch đứt có độ dày nét 2.5 trên ô ax)",
                  exampleImage: "./charts/u-3-2-1.png",
                  beginnerGotcha:
                        "Quên dấu phẩy giải nén (`line = ax.plot(...)` thay vì `line, = ax.plot(...)`) khiến `line` là một `list` chứ không phải `Line2D`, nên gọi `line.set_linewidth(2.5)` sẽ văng `AttributeError: 'list' object has no attribute 'set_linewidth'`.",
                  realWorldLink:
                        "Nền tảng kiến trúc để đọc và viết toàn bộ code OOP Matplotlib trong các notebook ML/DL.",
            },
            {
                  id: "u-3-2-1b",
                  unitCode: "3.2.1b",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Cây phân cấp Artist (Figure → Axes → Axis / Tick / Spine)",
                  signature:
                        'ax.spines["top"].set_visible(False) | ax.spines["right"].set_visible(False) | ax.xaxis.set_tick_params(length=6)',
                  meaning: 'Mọi thành phần nhìn thấy được trên biểu đồ Matplotlib (tờ giấy, khung trục, vạch chia, chữ, đường cong, cột) đều là một **`Artist`** xếp theo cây cha–con rõ ràng: gốc là **`Figure`** → chứa các **`Axes`** → mỗi `Axes` chứa hai thanh trục **`Axis`** (`ax.xaxis`, `ax.yaxis`, bên trong giữ các vạch chia **`Tick`** và nhãn chữ **`Text`**), 4 đường khung viền **`Spine`** (`"top"`, `"bottom"`, `"left"`, `"right"` truy cập qua từ điển `ax.spines[...]`), cùng các `Artist` dữ liệu (`Line2D`, `Rectangle`). Nhờ cấu trúc cây này, bạn có thể bật/tắt hoặc sửa riêng từng bộ phận: gọi `ax.spines["top"].set_visible(False)` và `ax.spines["right"].set_visible(False)` để bỏ hai cạnh khung, dùng `ax.xaxis.set_tick_params(length=6, width=1.5)` chỉnh độ dài/dày các `Tick` trên trục X, và `ax.tick_params(top=False, right=False)` để tắt luôn vạch chia ở cạnh trên/phải.',
                  why: "Hiểu đúng bộ phận nào nằm ở tầng nào (`Figure` vs `Axes` vs `Axis` vs `Spine`) để biết gọi phương thức chính xác khi cần tinh chỉnh giao diện biểu đồ.",
                  dataMechanism:
                        '`ax.spines` quản lý 4 `Spine` Artist bao quanh `ax` → `.set_visible(False)` ẩn cạnh `"top"` và `"right"`; `ax.xaxis.set_tick_params(length=6, width=1.5)` đi thẳng xuống `Axis` hoành để phóng to các vạch `Tick`, còn `ax.tick_params(top=False, right=False)` ẩn vạch `Tick` ở hai cạnh trên/phải.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot([1, 2, 3], [2, 4, 3], marker="o")\nax.spines["top"].set_visible(False)\nax.spines["right"].set_visible(False)\nax.xaxis.set_tick_params(length=6, width=1.5)\nax.tick_params(top=False, right=False)',
                  exampleOutput:
                        "(Biểu đồ chỉ còn khung viền trái/dưới cùng vạch Tick ở hai cạnh đó; riêng các vạch Tick của ax.xaxis nổi rõ với độ dài 6 và độ dày 1.5)",
                  exampleImage: "./charts/u-3-2-1b.png",
                  beginnerGotcha:
                        "Ẩn `Spine` (`set_visible(False)`) chỉ giấu đường khung viền chứ không tự xóa các vạch `Tick` hay nhãn chữ gắn trên cạnh đó (nếu cần ẩn cả tick cạnh nào thì chỉnh qua `ax.tick_params(...)`).",
                  realWorldLink:
                        "Hiểu cấu trúc `Artist` để thao tác lên nhãn `Text` trong `plt.setp(ax.get_xticklabels(), ...)` (`us` C35, C43).",
            },
            {
                  id: "u-3-2-2",
                  unitCode: "3.2.2",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Lưới đa ô: plt.subplots(squeeze=False, sharex, sharey)",
                  signature:
                        "fig, axes = plt.subplots(nrows, ncols, squeeze=False, sharex=True, sharey=False)",
                  meaning: '**`plt.subplots(nrows, ncols)`** tạo cùng lúc một tờ giấy `Figure` (`fig`) và lưới `nrows × ncols` ô đồ thị `Axes` (`axes`). Mặc định **`squeeze=True`**, Matplotlib tự rút gọn các chiều có kích thước `1`: lưới `(1, 1)` bị rút thành 1 `Axes` đơn lẻ, lưới `(1, 2)` bị rút thành mảng 1D shape `(2,)` — nên vòng lặp viết `axes[r, c]` hoặc `axes[i]` sẽ văng `TypeError: \'Axes\' object is not subscriptable` hoặc `IndexError` khi số hàng/cột rơi đúng vào `1`. Đặt **`squeeze=False`** ép `axes` **luôn là mảng NumPy 2D shape `(nrows, ncols)`** để truy cập `axes[r, c]` an toàn trong mọi trường hợp. Ngoài ra, **`sharex=True`** / **`sharey=True`** đồng bộ cùng thang đo trục X hoặc Y giữa các ô và tự ẩn nhãn số trùng lặp ở các ô bên trong. Khi tô màu nhiều đường cạnh nhau, các tên **`"tab:blue"`**, **`"tab:orange"`** thuộc bảng màu mặc định *Tableau* chuẩn của Matplotlib giúp các biểu đồ tách màu hài hòa.',
                  why: "Giúp vòng lặp vẽ lưới động (khi `n_rows` có thể bằng `1` hoặc nhiều) không bao giờ sập lỗi chỉ số, đồng thời so sánh công bằng các ô trên cùng một thang đo.",
                  dataMechanism:
                        "`plt.subplots(1, 2, squeeze=False, sharey=True)` giữ `axes` có shape 2D `(1, 2)` thay vì bị rút gọn thành `(2,)` như khi `squeeze=True` → `axes[0, 0]` là ô trái (màu `\"tab:blue\"`), `axes[0, 1]` là ô phải (màu `\"tab:orange\"`); nhờ `sharey=True`, hai ô dùng chung giới hạn Y và ô phải tự ẩn nhãn số trục Y tránh lặp.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6.5, 3), squeeze=False, sharey=True)\naxes[0, 0].plot([1, 2, 3], [0.4, 0.7, 0.85], marker="o", color="tab:blue")\naxes[0, 0].set_title("Model A")\naxes[0, 1].plot([1, 2, 3], [0.5, 0.6, 0.75], marker="s", color="tab:orange")\naxes[0, 1].set_title("Model B")\nprint("axes shape:", axes.shape)',
                  exampleOutput:
                        "axes shape: (1, 2)\n(Khung hình gồm 2 ô xếp ngang truy cập qua axes[0, 0] màu tab:blue và axes[0, 1] màu tab:orange; dùng chung thang trục Y nhờ sharey=True nên ô phải tự ẩn nhãn số trục Y)",
                  exampleImage: "./charts/u-3-2-2.png",
                  beginnerGotcha:
                        "Quên `squeeze=False` khi viết hàm nhận tham số `n_plots`: code chạy ngon với `n_plots=3` nhưng hễ truyền `n_plots=1` là báo `TypeError: 'Axes' object is not subscriptable`.",
                  realWorldLink:
                        "Mở khóa lưới `1×3`/`2×2`, `sharex=True` (`income` C13, C36, C38; `us` C35, C40, C41, C43) và `squeeze=False` (`us` C46).",
            },
            {
                  id: "u-3-2-2b",
                  unitCode: "3.2.2b",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Thiết lập hàng loạt thuộc tính Axes (ax.set(...))",
                  signature:
                        'ax.set(title="...", xlabel="...", ylabel="...", xlim=(a, b), ylim=(c, d), yscale="log")',
                  meaning: 'Trong giao diện OOP, các hàm `plt.title(...)`, `plt.xlabel(...)`, `plt.xlim(...)` của `pyplot` đổi tên thành phương thức gắn tiền tố `set_` trên từng ô `Axes`: `ax.set_title(...)`, `ax.set_xlabel(...)`, `ax.set_xlim(...)`. Thay vì phải viết 4–5 dòng riêng lẻ cho mỗi ô trong lưới đa biểu đồ, **`ax.set(...)`** cho phép truyền toàn bộ các thuộc tính đó dưới dạng tham số từ khóa trong **một lời gọi duy nhất** (`title`, `xlabel`, `ylabel`, `xlim`, `ylim`, `xscale`, `yscale`).',
                  why: "Giúp code trang trí từng ô `Axes` trong lưới `subplots` ngắn gọn, đồng bộ và dễ đọc hơn nhiều so với 5 dòng `ax.set_*` lặp đi lặp lại.",
                  dataMechanism:
                        "Bên trong, `ax.set(title=..., xlabel=..., ...)` duyệt từng cặp `(tên_thuộc_tính, giá_trị)` và tự gọi phương thức `ax.set_<tên_thuộc_tính>(giá_trị)` tương ứng lên đúng đối tượng `ax`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot([1, 2, 3], [0.8, 0.35, 0.12], marker="o")\nax.set(title="Training Loss", xlabel="Epoch", ylabel="Loss", xlim=(0.8, 3.2), ylim=(0.05, 1.0), yscale="log")',
                  exampleOutput:
                        "(Ô ax được gắn đồng thời tiêu đề 'Training Loss', nhãn trục X 'Epoch', trục Y 'Loss', giới hạn X=[0.8, 3.2], Y=[0.05, 1.0] và thang logarit cho trục Y)",
                  exampleImage: "./charts/u-3-2-2b.png",
                  beginnerGotcha:
                        "Không nhầm giữa `pyplot` (`plt.title(...)`, `plt.xlabel(...)`) với OOP (`ax.set_title(...)` hoặc `ax.set(title=...)`) — gọi `ax.title(...)` trực tiếp sẽ báo lỗi `AttributeError`.",
                  realWorldLink:
                        "Mở khóa cách viết gọn `ax.set(...)` trong vòng lặp vẽ nhiều biểu đồ (`income` C13, C36, C38; `us` C35, C40, C41, C43).",
            },
            {
                  id: "u-3-2-2c",
                  unitCode: "3.2.2c",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Hai trục tung độc lập trên cùng trục hoành (ax.twinx())",
                  signature:
                        'ax2 = ax.twinx() | ax2.set_ylabel("Acc (%)")',
                  meaning: 'Đôi khi bạn muốn vẽ hai đại lượng có **đơn vị và thang giá trị chênh lệch hoàn toàn** (ví dụ `Loss` từ `0.3`–`0.8` và `Accuracy %` từ `60`–`88`) trên cùng một trục `Epoch`. Nếu vẽ chung 1 trục Y, đường `Loss` sẽ bị bẹp dí sát đáy `0`. **`ax2 = ax.twinx()`** tạo ra một `Axes` thứ hai (`ax2`) đặt chồng khít lên đúng vị trí của `ax`: nó **dùng chung trục X** ở đáy, nhưng tách **một trục Y độc lập hoàn toàn ở cạnh phải** (`ax` giữ thang Y trái, `ax2` giữ thang Y phải). Vì `ax` và `ax2` là hai `Axes` tách biệt, gọi `ax.legend()` chỉ thu thập nhãn trên `ax`; muốn gộp chú thích của cả hai trục vào một hộp, ta giải nén `l1, = ax.plot(...)`, `l2, = ax2.plot(...)` rồi truyền danh sách đường qua **`handles=[l1, l2]`** kèm **`loc="center right"`** (vị trí đặt hộp chú thích như `"upper right"`, `"center right"`, `"best"`) vào `ax.legend(...)`.',
                  why: "Đối chiếu trực tiếp nhịp biến động của hai chỉ số khác đơn vị (như Loss vs Accuracy, hay Lượng mưa vs Nhiệt độ) trên cùng một mốc thời gian/epoch.",
                  dataMechanism:
                        "`ax.twinx()` tạo `Axes` nền trong suốt xếp chồng lên `ax`, liên kết chung giới hạn X giữa `ax` và `ax2`, ẩn thước đo Y trái của `ax2` và bật thước đo Y bên phải cho `ax2`; `ax.legend(handles=[l1, l2], loc=\"center right\")` gom cả hai `Line2D` vào cùng một hộp chú thích đặt ở cạnh giữa-phải.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nl1, = ax.plot([1, 2, 3], [0.8, 0.5, 0.3], color="tab:blue", marker="o", label="Loss")\nax.set(xlabel="Epoch", ylabel="Loss")\nax2 = ax.twinx()\nl2, = ax2.plot([1, 2, 3], [60, 78, 88], color="tab:orange", marker="s", linestyle="--", label="Acc (%)")\nax2.set_ylabel("Acc (%)")\nax.legend(handles=[l1, l2], loc="center right")',
                  exampleOutput:
                        "(Cùng một ô đồ thị: trục Y trái đo Loss 0.3–0.8 màu xanh, trục Y phải đo Acc (%) 60–88 màu cam, hộp legend ở vị trí center right hiện đủ cả Loss và Acc (%))",
                  exampleImage: "./charts/u-3-2-2c.png",
                  beginnerGotcha:
                        "Gọi `ax.legend()` một mình khi dùng `twinx()` sẽ chỉ hiện nhãn của trục trái (bỏ sót đường trên `ax2`); muốn gộp chú thích cả 2 trục phải truyền danh sách đường từ cả hai (`handles=[l1, l2]`) hoặc gom qua `get_legend_handles_labels()`.",
                  realWorldLink:
                        "Vẽ song song Loss và Accuracy/Learning Rate qua từng epoch huấn luyện mô hình.",
            },
            {
                  id: "u-3-2-3",
                  unitCode: "3.2.3",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Bố cục lưới theo tên vùng (plt.subplot_mosaic & layout=\"constrained\")",
                  signature:
                        'fig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], layout="constrained")',
                  meaning: '`plt.subplots(nrows, ncols)` chỉ chia các ô có kích thước đều nhau. Khi cần bố cục **bất đối xứng** (ví dụ 1 biểu đồ lớn bên trái cao bằng 2 biểu đồ nhỏ xếp chồng bên phải), **`plt.subplot_mosaic(mosaic_list, layout="constrained")`** cho phép bạn "vẽ sơ đồ" trực tiếp bằng ma trận 2D các chuỗi tên vùng: ô nào trùng tên sẽ tự gộp thành một vùng lớn. Hàm trả về `(fig, axd)` với **`axd` là một `dict`** ánh xạ tên vùng sang đúng `Axes` (ví dụ `axd["main"]`), còn **`layout="constrained"`** tự động cân chỉnh khoảng hở giữa các ô để nhãn trục không đè nhau.',
                  why: "Thiết kế dashboard nhiều bảng không đều nhau cực kỳ trực quan bằng tên vùng rõ nghĩa (`\"main\"`, `\"top\"`, `\"bot\"`) thay vì tính chỉ số hàng/cột phức tạp.",
                  dataMechanism:
                        'Trong `[["main", "top"], ["main", "bot"]]`, tên `"main"` xuất hiện ở cả hàng 0 và hàng 1 cột 0 nên Matplotlib gộp 2 ô đó thành một `Axes` cao gấp đôi gán vào `axd["main"]`, còn `"top"` và `"bot"` mỗi tên nhận 1 ô ở cột 1.',
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axd = plt.subplot_mosaic([["main", "top"], ["main", "bot"]], figsize=(6, 3.6), layout="constrained")\naxd["main"].plot([1, 2, 3], [2, 4, 3], marker="o")\naxd["main"].set_title("Main Panel")\naxd["top"].bar(["A", "B"], [4, 7])\naxd["top"].set_title("Top")\naxd["bot"].plot([1, 2], [3, 1], color="tab:orange")\naxd["bot"].set_title("Bot")\nprint("Mosaic keys:", list(axd.keys()))',
                  exampleOutput:
                        "Mosaic keys: ['main', 'top', 'bot']\n(Khung hình chia bất đối xứng: vùng 'main' chiếm trọn chiều cao bên trái, hai vùng 'top' và 'bot' xếp dọc bên phải)",
                  exampleImage: "./charts/u-3-2-3.png",
                  beginnerGotcha:
                        'Các ô trùng tên trong `subplot_mosaic` bắt buộc phải ghép thành **hình chữ nhật liên tiếp** — ghép thành hình chữ L (như `[["a", "a"], ["a", "b"]]`) sẽ văng `ValueError`. Ngoài ra, với bố cục phức tạp, dùng `layout="constrained"` ổn định hơn `plt.tight_layout()`.',
                  realWorldLink:
                        "Thiết kế dashboard tổng hợp kết quả mô hình (ví dụ ma trận nhầm lẫn lớn bên trái + 2 đường cong phụ bên phải).",
            },
            {
                  id: "u-3-2-3b",
                  unitCode: "3.2.3b",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Lưới cắt lát theo chỉ số (GridSpec & fig.add_gridspec)",
                  signature:
                        'gs = fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2]) | fig.add_subplot(gs[:, 0])',
                  meaning: 'Bên dưới `subplot_mosaic`, công cụ nền tảng điều khiển lưới bất đối xứng bằng chỉ số cắt lát (slicing) của Python là **`GridSpec`**. Gọi **`gs = fig.add_gridspec(nrows, ncols, width_ratios=..., height_ratios=...)`** để tạo lưới ảo có tỷ lệ rộng/cao tùy ý (ví dụ cột trái rộng gấp đôi cột phải với `width_ratios=[2, 1]`, hàng dưới cao gấp đôi hàng trên với `height_ratios=[1, 2]`). Sau đó gọi **`fig.add_subplot(gs[slice_hàng, slice_cột])`** để đặt từng `Axes` vào bất kỳ vùng hình chữ nhật nào (và mỗi `Axes` tạo ra được gắn vào danh sách **`fig.axes`**) — ví dụ `gs[:, 0]` chiếm toàn bộ các hàng ở cột `0`, còn `gs[0, 1]` chỉ nằm ở hàng `0`, cột `1`.',
                  why: "Cần thiết khi viết code tạo lưới động theo vòng lặp số hoặc khi muốn đặt tỷ lệ kích thước cột/hàng chính xác như `[2, 1]`.",
                  dataMechanism:
                        "`fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2])` chia khung thành lưới ảo 2×2 (cột 0 rộng 2/3, cột 1 rộng 1/3; hàng 0 cao 1/3, hàng 1 cao 2/3) → `fig.add_subplot(gs[:, 0])` tạo 1 `Axes` trải dài hàng 0..1 cột 0 và gắn vào danh sách `fig.axes`.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(6, 3.6), layout="constrained")\ngs = fig.add_gridspec(2, 2, width_ratios=[2, 1], height_ratios=[1, 2])\nax_big = fig.add_subplot(gs[:, 0])\nax_top = fig.add_subplot(gs[0, 1])\nax_bot = fig.add_subplot(gs[1, 1])\nax_big.plot([1, 2, 3], [1, 3, 2])\nax_big.set_title("Wide Left (gs[:, 0])")\nax_top.set_title("gs[0, 1]")\nax_bot.set_title("gs[1, 1]")\nprint("GridSpec axes:", len(fig.axes))',
                  exampleOutput:
                        "GridSpec axes: 3\n(Khung hình gồm 3 Axes: ô trái rộng gấp đôi cột phải theo width_ratios=[2, 1]; bên phải ô dưới gs[1, 1] cao gấp đôi ô trên gs[0, 1] theo height_ratios=[1, 2])",
                  exampleImage: "./charts/u-3-2-3b.png",
                  beginnerGotcha:
                        "Đặt hai lần `fig.add_subplot(...)` có vùng slice chồng lấn nhau sẽ vẽ đè hoặc xóa mất `Axes` cũ mà không cảnh báo rõ ràng; luôn kiểm tra các lát cắt không giao nhau.",
                  realWorldLink:
                        "Tạo bố cục báo cáo động (như biểu đồ chính kèm histogram phân phối rìa 2 trục).",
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
                        "ax.bar(...) | ax.containers[0] | b.get_x(), b.get_y(), b.get_width(), b.get_height() | ax.text(x, y, s)",
                  meaning: 'Trong giao diện OOP, mỗi thanh do `ax.bar` hoặc `ax.barh` vẽ là một `Rectangle` Artist nằm trong danh sách **`ax.containers`** (truy xuất tập thanh đầu tiên bằng `ax.containers[0]`). Điểm neo gốc của mỗi `Rectangle` nằm ở **góc dưới-trái** `(b.get_x(), b.get_y())`, kết hợp kích thước ngang **`b.get_width()`** và đứng **`b.get_height()`**. Từ 4 tọa độ đó, bạn dùng **`ax.text(x, y, "chữ", ha="center")`** (căn giữa theo chiều ngang `ha`) để đặt chữ đúng tâm đỉnh cột đứng tại `(b.get_x() + b.get_width() / 2, b.get_height())`, hoặc dùng **`va="center"`** (căn giữa theo chiều dọc `va`) để đặt chữ đúng tâm đầu phải thanh ngang `barh` tại `(b.get_width(), b.get_y() + b.get_height() / 2)`.',
                  why: "Tùy biến định dạng, vị trí hoặc màu sắc nhãn số liệu trực tiếp lên từng thanh trong code OOP khi cần kiểm soát chính xác từng chữ.",
                  dataMechanism:
                        "`ax.bar(...)` và `ax.barh(...)` đều thêm `BarContainer` vào `ax.containers` → vòng lặp `for b in ax.containers[0]:` đọc `(get_x(), get_y(), get_width(), get_height())` của từng `Rectangle` → `ax.text(...)` chèn `Text` Artist căn giữa đỉnh cột đứng (`ha=\"center\"`) hoặc đầu phải thanh ngang (`va=\"center\"`).",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(7.5, 3), squeeze=False, layout="constrained")\naxes[0, 0].bar(["class_a", "class_b"], [80.5, 91.2])\naxes[0, 0].set_ylim(0, 105)\nv_coords = []\nfor b in axes[0, 0].containers[0]:\n    cx = b.get_x() + b.get_width() / 2\n    cy = b.get_height() + 1.5\n    axes[0, 0].text(cx, cy, f"{b.get_height():.1f}%", ha="center")\n    v_coords.append((round(float(cx), 2), float(cy)))\naxes[0, 1].barh(["MSc", "PhD"], [82.0, 95.0])\naxes[0, 1].set_xlim(0, 118)\nh_coords = []\nfor b in axes[0, 1].containers[0]:\n    cx = b.get_width() + 1.5\n    cy = b.get_y() + b.get_height() / 2\n    axes[0, 1].text(cx, cy, f"{b.get_width():.1f}%", va="center")\n    h_coords.append((float(cx), round(float(cy), 2)))\nprint("Bar coords:", v_coords)\nprint("Barh coords:", h_coords)',
                  exampleOutput:
                        'Bar coords: [(0.0, 82.0), (1.0, 92.7)]\nBarh coords: [(83.5, 0.0), (96.5, 1.0)]\n(Ô trái ghi "80.5%" và "91.2%" căn giữa phía trên đỉnh cột đứng; ô phải ghi "82.0%" và "95.0%" căn giữa theo chiều dọc ngay bên phải mỗi thanh ngang)',
                  exampleImage: "./charts/u-3-2-4.png",
                  beginnerGotcha:
                        "Nhầm công thức cột đứng và thanh ngang: với `barh`, giá trị dữ liệu nằm ở `get_width()` chứ không phải `get_height()`, còn tâm theo chiều dọc nằm ở `get_y() + get_height() / 2`.",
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
                  term: "Xoay & căn lề nhãn trục (ax.tick_params vs plt.setp + get_xticklabels)",
                  signature:
                        'ax.tick_params(axis="x", rotation=30) | plt.setp(ax.get_xticklabels(), rotation=30, ha="right")',
                  meaning: 'Khi tên các lớp trên trục X dài (như `"air_conditioner"`, `"street_music"`), chữ sẽ chồng chéo lên nhau. Có hai cách xoay nhãn: **`ax.tick_params(axis="x", rotation=30)`** xoay nhanh toàn bộ nhãn trục X đi 30° nhưng vẫn giữ tâm chữ ngay dưới vạch chia, dễ làm phần đầu chữ lệch sang cột bên. Để vừa xoay vừa căn chỉnh lề chữ gọn gàng, ta lấy danh sách các `Text` Artist qua **`ax.get_xticklabels()`** rồi truyền vào **`plt.setp(..., rotation=30, ha="right")`** (*set properties* — gán thuộc tính hàng loạt) để neo đúng **mép phải chữ** ngay dưới vạch tick. Ngoài ra, dùng **`ax.set_xticks([...])`** để cố định vị trí vạch chia trục và **`matplotlib.ticker.PercentFormatter(1.0)`** / **`FuncFormatter`** trên `ax.yaxis.set_major_formatter(...)` khi muốn tự động đổi số thập phân `0.85` thành nhãn `85%`.',
                  why: "Giữ nhãn danh mục dài tách bạch hoàn toàn và thẳng hàng chính xác với đúng cột/vạch tương ứng.",
                  dataMechanism:
                        "`ax.tick_params` chỉ chỉnh góc xoay tick label của `Axis`; còn `plt.setp(ax.get_xticklabels(), rotation=30, ha=\"right\")` lặp qua từng `Text` Artist trên trục X để đặt đồng thời `rotation=30` và `ha=\"right\"` (horizontal alignment).",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(7, 3), squeeze=False, layout="constrained")\nnames = ["air_conditioner", "street_music"]\naxes[0, 0].bar(names, [78, 85])\naxes[0, 0].tick_params(axis="x", rotation=30)\naxes[0, 0].set_title("tick_params only")\naxes[0, 1].bar(names, [78, 85])\nplt.setp(axes[0, 1].get_xticklabels(), rotation=30, ha="right")\naxes[0, 1].set_title("setp + ha=right")',
                  exampleOutput:
                        "(Ô trái xoay 30° giữ tâm giữa, ô phải xoay 30° kèm ha='right' neo mép phải chữ thẳng ngay dưới vạch tick; layout='constrained' tự căn lề để chữ nghiêng không bị cắt)",
                  exampleImage: "./charts/u-3-2-4c.png",
                  beginnerGotcha:
                        'Xoay chữ 15°–45° nhưng quên `ha="right"` khiến đuôi chữ vểnh sang cột kế bên gây nhầm lẫn nhãn thuộc về cột nào.',
                  realWorldLink:
                        "Mở khóa `plt.setp(ax.get_xticklabels(), ...)` (`us` C35, C43) và `ax.tick_params` (`us` C7, C41).",
            },
            {
                  id: "u-3-2-4d",
                  unitCode: "3.2.4d",
                  stageOrder: 3,
                  lessonGroup: "3.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  term: "Tự động cân chỉnh khoảng lề đa ô (plt.tight_layout())",
                  signature:
                        "plt.tight_layout(pad=1.2)",
                  meaning: 'Sau khi thêm tiêu đề, nhãn trục Y dài hoặc xoay nghiêng nhãn trục X, các chữ ở rìa thường bị cắt cụt ở mép ảnh hoặc nhãn trục Y của ô bên phải đè lên ô bên trái. **`plt.tight_layout()`** quét kích thước thực tế của mọi `Text` nhãn trục, tick và tiêu đề trên toàn bộ `Figure`, rồi tự động tính lại khoảng cách lề giữa các ô con sao cho không còn đè chữ hay tràn viền (tham số `pad` chỉnh độ đệm tối thiểu). Lưu ý với lưới `subplot_mosaic` hoặc nhiều colorbar phức tạp, nên dùng `layout="constrained"` ngay lúc tạo `Figure` thay thế.',
                  why: "Tránh lỗi mất chữ nhãn trục hoặc nhãn ô này chui vào khung ô khác khi vẽ lưới đa ô hay xoay nhãn dài.",
                  dataMechanism:
                        "`plt.tight_layout()` đo hộp bao (bounding box) của tất cả nhãn/tiêu đề trên từng `Axes` thuộc `Figure` hiện hành, sau đó cập nhật các tham số biên `left/right/top/bottom/wspace/hspace` để các hộp bao không giao nhau.",
                  exampleFromNotebook:
                        'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(6.5, 3), squeeze=False)\naxes[0, 0].bar(["air_conditioner", "street_music"], [78, 85])\nplt.setp(axes[0, 0].get_xticklabels(), rotation=25, ha="right")\naxes[0, 1].plot([1, 2], [10, 20])\naxes[0, 1].set_ylabel("Validation Score")\nplt.tight_layout(pad=1.2)\nprint("Tight layout applied on axes:", len(fig.axes))',
                  exampleOutput:
                        "Tight layout applied on axes: 2\n(Khoảng cách giữa 2 ô và lề dưới tự động nới rộng vừa đủ để nhãn xoay nghiêng và 'Validation Score' không đè nhau hay bị cắt)",
                  exampleImage: "./charts/u-3-2-4d.png",
                  beginnerGotcha:
                        "Gọi `plt.tight_layout()` *trước* khi đặt tiêu đề/xoay nhãn thì nó tính toán trên kích thước cũ nên vẫn bị cắt chữ — phải luôn gọi `plt.tight_layout()` sau cùng (trước `savefig`/`show`).",
                  realWorldLink:
                        "Hoàn thiện lưới nhiều ô ở biểu đồ đánh giá UrbanSound8K (`us` C35, C43).",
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
                        'im = ax.imshow(arr_2d, cmap="magma", aspect="auto", origin="lower", vmin=0, vmax=10) | fig.colorbar(im, ax=ax) | ax.imshow(np.transpose(img_chw, (1, 2, 0)))',
                  meaning: '**`ax.imshow(arr)`** biến một mảng số 2D có shape `(H, W)` (*Height × Width* — chiều cao × chiều rộng, dùng cho ma trận nhiệt, phổ âm thanh) hoặc mảng ảnh màu 3D `(H, W, C)` (*C* = kênh màu RGB) thành hình ảnh trực quan trên `ax`. Với mảng 2D, từng ô số được tô màu theo `cmap` và trả về đối tượng ảnh `im` để gắn thước màu **`fig.colorbar(im, ax=ax)`**; khi so sánh nhiều biểu đồ 2D cạnh nhau, cố định **`vmin=...`** và **`vmax=...`** giúp các ô dùng chung một thang màu thay vì tự co giãn theo min/max cục bộ từng ảnh. Hai tham số quan trọng cho dữ liệu khoa học là **`origin="lower"`** (đặt hàng `0` ở đáy dưới để trục tần số thấp nằm dưới cùng, thay vì mặc định `"upper"` đặt hàng `0` trên đỉnh như ảnh chụp) và **`aspect="auto"`** (kéo giãn vừa khít khung `ax` thay vì ép mỗi ô thành hình vuông `1:1`). Với ảnh PyTorch dạng `(C, H, W)`, phải hoán vị trục thành `(H, W, C)` trước khi đưa vào `imshow`.',
                  why: "Trực quan hóa Log-Mel Spectrogram (âm thanh), ảnh đầu vào CNN hoặc ma trận trọng số/nhầm lẫn 2D.",
                  dataMechanism:
                        "Mảng 2D `(H, W)` ánh xạ từng giá trị số qua `cmap` thành màu; mảng 3D `(H, W, 3)` lấy trực tiếp 3 kênh Đỏ–Lục–Lam tại trục cuối, nên tensor `(3, H, W)` cần chuyển vị `np.transpose(img_chw, (1, 2, 0))` thành `(H, W, 3)` trước khi gọi `ax.imshow`.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nspec = np.arange(6).reshape(2, 3)\nimg_chw = np.zeros((3, 4, 4), dtype=np.uint8)\nimg_chw[0, :2, :] = 220\nimg_chw[1, 2:, :2] = 200\nimg_chw[2, 2:, 2:] = 220\nimg_hwc = np.transpose(img_chw, (1, 2, 0))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3), squeeze=False, layout="constrained")\nim = axes[0, 0].imshow(spec, cmap="viridis", aspect="auto", origin="lower")\nfig.colorbar(im, ax=axes[0, 0])\naxes[0, 0].set_title("2D (origin=\'lower\')")\naxes[0, 1].imshow(img_hwc)\naxes[0, 1].set_title("RGB (H, W, 3)")\nprint("Transposed RGB shape:", img_hwc.shape)',
                  exampleOutput:
                        "Transposed RGB shape: (4, 4, 3)\n(Ô trái hiển thị ma trận 2D với hàng 0 nằm ở đáy dưới kèm colorbar từ 0 đến 5; ô phải hiển thị ảnh màu RGB 4×4 sau khi chuyển vị từ (3, 4, 4) sang (4, 4, 3))",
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
                        'cf = ax.contourf(XX, YY, ZZ, levels=20, alpha=0.4, cmap="coolwarm") | ax.contour(XX, YY, ZZ, levels=10, colors="black", linewidths=0.5)',
                  meaning: "Khi muốn biểu diễn một đại lượng thứ 3 (`ZZ`, ví dụ độ cao, hàm mất mát hoặc xác suất dự đoán) trên toàn bộ mặt phẳng 2D `(X, Y)`, trước hết ta dùng `XX, YY = np.meshgrid(x, y)` để nhân bản 2 vector 1D thành 2 ma trận tọa độ 2D phủ kín từng ô lưới, rồi tính giá trị `ZZ` tại mọi ô đó. Sau đó: **`ax.contour(XX, YY, ZZ, levels=..., colors=..., linewidths=...)`** chỉ vẽ các **đường đồng mức mảnh** nối những điểm có cùng giá trị `ZZ` (với `colors` chỉnh màu nét và `linewidths` chỉnh độ dày nét); còn **`ax.contourf(XX, YY, ZZ, levels=..., alpha=..., cmap=...)`** (`f` = *filled*) **tô kín màu** giữa các khoảng mức độ cao đó, thường đi kèm `fig.colorbar(cf, ax=ax)` để đọc thang giá trị.",
                  why: "Vẽ bề mặt hàm mất mát 2D hoặc tô vùng nền phân chia ranh giới quyết định của mô hình phân loại trên mặt phẳng đặc trưng.",
                  dataMechanism:
                        "`XX`, `YY`, `ZZ` có cùng shape 2D `(Ny, Nx)` → `ax.contourf` chia dải giá trị của `ZZ` thành `levels` khoảng, tô màu chuyển sắc bán trong suốt (`alpha=0.5`) và trả về `cf` cho `fig.colorbar(cf, ax=ax)`; sau đó `ax.contour(..., colors=\"black\", linewidths=0.5)` kẻ thêm các đường đồng mức đen nét mảnh chồng lên trên.",
                  exampleFromNotebook:
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.linspace(-2, 2, 5)\nXX, YY = np.meshgrid(x, x)\nZZ = XX**2 + YY**2\nfig, ax = plt.subplots(figsize=(6, 3.5))\ncf = ax.contourf(XX, YY, ZZ, levels=8, alpha=0.5, cmap="viridis")\nax.contour(XX, YY, ZZ, levels=8, colors="black", linewidths=0.5)\nfig.colorbar(cf, ax=ax)\nprint("Grid shape:", ZZ.shape, "| Min/Max Z:", ZZ.min(), ZZ.max())',
                  exampleOutput:
                        "Grid shape: (5, 5) | Min/Max Z: 0.0 8.0\n(Mặt phẳng 5×5 hiện các vòng đồng tâm tô màu từ 0.0 ở tâm (0,0) đến 8.0 ở 4 góc, đường đồng mức màu đen nét mảnh 0.5 và thanh colorbar từ 0.0 đến 8.0 bên phải)",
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
                        'import numpy as np, matplotlib.pyplot as plt\nx = np.array([1, 2, 3, 4])\nm = np.array([0.70, 0.80, 0.85, 0.84])\ns = np.array([0.04, 0.03, 0.02, 0.03])\nfig, ax = plt.subplots(figsize=(6, 3))\nax.errorbar(x, m, yerr=s, fmt="o-", capsize=4, label="Mean ± std")\nax.fill_between(x, m - s, m + s, alpha=0.2)\nax.legend()\nprint("Band at x=3:", round(m[2] - s[2], 2), "to", round(m[2] + s[2], 2))',
                  exampleOutput:
                        "Band at x=3: 0.83 to 0.87\n(Đường nối 4 điểm kèm thanh sai số có mũ ngang, dải nền mờ bao quanh từ m-s đến m+s và hộp chú thích 'Mean ± std')",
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
                        'import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot([1, 2, 3, 4], [0.70, 0.80, 0.85, 0.84], marker="o")\nax.annotate("Best", xy=(3, 0.85), xytext=(2.2, 0.88), arrowprops={"arrowstyle": "->"})\nax.set_ylim(0.66, 0.91)',
                  exampleOutput:
                        '(Chữ "Best" nằm ở (2.2, 0.88) phía trên bên trái và mũi tên chỉ thẳng vào đỉnh (3, 0.85))',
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
                  assesses: ["u-3-1-1"],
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
                        "`plt.plot` chỉ vẽ đường nối, không tạo đối tượng ánh xạ số→màu",
                        "Hàm `plt.colorbar()` bắt buộc phải gọi ngay trước `plt.plot` mới tìm thấy dải dữ liệu",
                        'Thiếu tham số `cmap="viridis"` truyền trực tiếp bên trong lời gọi `plt.colorbar()`',
                        "Hàm `plt.colorbar()` chỉ chạy được khi người dùng đã bật trước lưới `plt.grid(True)`",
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
                  prompt: 'Trong backend blocking, vì sao file `"chart.png"` tạo sau khi `plt.show()` trả về có thể bị trắng trơn?',
                  codeSnippet:
                        'plt.plot([1, 2, 3], [4, 5, 6])\nplt.show()\nplt.savefig("chart.png", dpi=150, bbox_inches="tight")',
                  options: [
                        "Độ phân giải `dpi=150` quá thấp khiến hình ảnh xuất ra trên đĩa bị mờ và mất nét",
                        "Trong backend blocking, `plt.show()` giải phóng figure cũ",
                        "Thiếu lời gọi `plt.legend()` trước khi lưu nên Matplotlib bỏ qua không xuất đường vẽ",
                        'Tham số `bbox_inches="tight"` làm trình xuất ảnh cắt mất toàn bộ phần nội dung ra ngoài',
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
                  assesses: ["u-3-1-3b"],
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
                        "Khi chỉ có `1` ô (`1×1`), mặc định `squeeze=True` ép `axes` thành một `Axes` đơn lẻ không lập chỉ mục `[i]` được; thêm `squeeze=False` giữ `axes` luôn là mảng 2D `(n_rows, 1)`.",
            },
            {
                  id: "q-3-2-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-2-2c"],
                  assesses: ["u-3-2-2c"],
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
                  prerequisites: ["u-3-2-2b"],
                  assesses: ["u-3-2-2b"],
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
                  prerequisites: ["u-3-2-4b"],
                  assesses: ["u-3-2-4b"],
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
                  prompt: "Khi nào nên ưu tiên `ax.fill_between(x, m - s, m + s, alpha=0.2)` thay cho `ax.errorbar(x, m, yerr=s)`?",
                  options: [
                        "Khi muốn vẽ đường cong qua nhiều epoch kèm dải biến thiên mượt",
                        "Khi dữ liệu chỉ có 2 danh mục rời rạc nằm trên trục hoành",
                        "Khi muốn bỏ hẳn `ax.plot` mà không cần vẽ đường trung bình",
                        "Khi các giá trị trên trục `x` không sắp theo thứ tự tăng dần",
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
                        "`plt.plot(names, vals)` để nối thành đường gấp khúc liên tục",
                        "`plt.barh(names, vals)`",
                        "`plt.hist(vals, bins=len(names))` với tham số `names` gắn vào `edgecolor`",
                        "`plt.bar(names, vals)` kèm tăng `bins=8` cho từng nhóm danh mục",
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
                        "Bán kính điểm vẽ tính theo đơn vị centimet trên khung hình",
                        "Tổng số điểm tối đa được phép hiển thị trên mặt phẳng tọa độ",
                        "Diện tích của mỗi dấu điểm tính theo đơn vị `point²`",
                        "Độ dày đường viền đen bao quanh mỗi hình tam giác trên đồ thị",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Trong `plt.scatter`, `s` là **diện tích** của từng ký hiệu (`point²`), không phải bán kính; còn `marker=\"^\"` chọn hình tam giác và `edgecolors=\"black\"` tô viền.",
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
                        "`pyplot` giữ mọi `Figure` đã tạo trong RAM cho tới khi bạn đóng tường minh bằng `plt.close(fig)` hoặc `plt.close(\"all\")`.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-3-1-1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-1c"],
                  assesses: ["u-3-1-1c"],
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
                  prerequisites: ["u-3-1-3b"],
                  assesses: ["u-3-1-3b"],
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
                  choices: ["imshow", "origin", "colorbar", "aspect", "plot"],
                  hint: "Hàm vẽ ảnh/ma trận trên Axes và tham số chọn vị trí gốc trục Y.",
                  explanation:
                        '`ax.imshow(..., origin="lower")` đặt hàng `0` ở đáy dưới (đúng trục tần số từ thấp lên cao).',
            },
            {
                  id: "fb-3-1-3c",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "concept",
                  prerequisites: ["u-3-1-3c"],
                  assesses: ["u-3-1-3c"],
                  prompt: "Khóa khung nhìn trục hoành trong đoạn `[0, 10]` và chuyển trục tung sang thang logarit:",
                  codeTemplate:
                        'plt.___BLANK___(0, 10)\nplt.___BLANK___("log")',
                  answer: "xlim",
                  blanks: [
                        {
                              id: "b1",
                              answer: "xlim",
                              hint: "Hàm giới hạn vùng hiển thị của trục X",
                        },
                        {
                              id: "b2",
                              answer: "yscale",
                              hint: "Hàm đổi thang đo trục Y (linear/log)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["xlim", "yscale", "ylim", "xscale", "log"],
                  hint: "Dùng `plt.xlim(a, b)` cho trục hoành và `plt.yscale(\"log\")` cho trục tung.",
                  explanation:
                        "`plt.xlim(0, 10)` giới hạn trục X từ `0` đến `10`, còn `plt.yscale(\"log\")` chuyển trục Y sang thang logarit cơ số 10.",
            },
      ],
      reorders: [
            {
                  id: "ro-3-1-3",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "matplotlib_viz",
                  questionType: "spot_bug",
                  prerequisites: ["u-3-1-1", "u-3-1-1c", "u-3-1-3", "u-3-1-3d"],
                  assesses: ["u-3-1-3", "u-3-1-3d"],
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
