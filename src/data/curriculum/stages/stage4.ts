import type { StageDataBundle } from "./types";

export const STAGE_4_BUNDLE: StageDataBundle = {
      stageOrder: 4,
      id: "stage_4_pandas_dm",
      topic: "pandas_dm",
      title: "Giai đoạn 4: Pandas & Xử lý Dữ liệu Bảng (Intermediate)",
      description:
            "Làm chủ Series/DataFrame/Index alignment, loc vs iloc, SettingWithCopyWarning, to_numeric, .str/datetime, cut/qcut, rolling/shift/resample, Categorical(ordered=True), map vs replace, groupby, MultiIndex (stack/unstack/xs/swaplevel), pivot/merge/concat, assign/pipe, tối ưu RAM/chunksize và .plot.bar/.plot.barh.",
      outcome: "Làm chủ tiền xử lý, biến đổi và phân tích dữ liệu bảng bằng Pandas; vận dụng kiến thức vào các bài thực hành chuyển giao trên dữ liệu thu nhập và metadata âm thanh.",
      lessons: [
            {
                  groupCode: "4.1",
                  title: "Series, DataFrame, Index Alignment & Truy xuất (loc vs iloc)",
                  subtitle: "Series/DataFrame/Index, read_csv và khám phá bảng, chọn cột 1D/2D, loc vs iloc, lọc điều kiện, copy an toàn, reset_index và Index Alignment.",
                  difficulty: "basic",
            },
            {
                  groupCode: "4.2",
                  title: "Lọc Vector hóa & Làm sạch Dữ liệu Bẩn",
                  subtitle: "Bộ lọc query/isin/NaN, to_numeric, thống kê và xử lý thiếu, xóa bản ghi trùng, xử lý chuỗi bằng .str.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "4.2b",
                  title: "Thời gian, Binning, Chuỗi trượt & Categorical",
                  subtitle: "to_datetime/.dt, pd.cut vs pd.qcut, shift/rolling, resample & pd.Categorical(ordered=True).",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "4.3",
                  title: "Ánh xạ, Gom nhóm & MultiIndex",
                  subtitle: "groupby/agg, xếp hạng/idxmin, value_counts/reindex, to_csv, MultiIndex; phần mở rộng gồm map/replace, set_index, apply và get_dummies.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "4.3b",
                  title: "Xoay/Ghép Bảng, Pipeline, Tối ưu RAM & Vẽ nhanh",
                  subtitle: "pivot_table/crosstab, melt/.T, merge và concat; phần mở rộng gồm itertuples, assign/pipe, tối ưu RAM/chunksize và .plot.bar.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-4-1-1",
                  unitCode: "4.1.1",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Series, DataFrame & Index: Cột và bảng có nhãn hàng",
                  signature:
                        "pd.Series(data, index=...) | pd.DataFrame({col: [...]}) | pd.DataFrame([{...}, ...])",
                  meaning: "`Series` là một cột dữ liệu 1D; `DataFrame` là bảng 2D gồm các cột. `Index` là nhãn gắn với từng hàng, giúp nhận diện hàng thay vì chỉ dựa vào vị trí. Có thể tạo bảng từ các cột cùng độ dài hoặc từ danh sách các bản ghi.",
                  why: "Tạo các cột và bảng có nhãn hàng rõ ràng để những bước xử lý sau có thể xác định dữ liệu thuộc về hàng nào.",
                  dataMechanism:
                        'Mỗi hàng của `DataFrame` có một nhãn `Index`; `Series` cũng có nhãn hàng riêng. Chẳng hạn, `index=["A", "B"]` gắn hai nhãn đó lần lượt với hai giá trị.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([80, 90], index=["A", "B"])\ndf = pd.DataFrame({"score": [80, 90]}, index=["A", "B"])\nprint("Series:\\n" + str(s))\nprint("DataFrame:\\n" + str(df))',
                  exampleOutput:
                        "Series:\nA    80\nB    90\ndtype: int64\nDataFrame:\n   score\nA     80\nB     90",
                  beginnerGotcha:
                        "Khi tạo `DataFrame` từ `dict` các danh sách, mọi danh sách cột phải có cùng số phần tử; độ dài khác nhau sẽ gây `ValueError`.",
                  advancedNote:
                        "Cũng có thể tạo bảng từ danh sách các `dict`; khóa vắng ở một bản ghi sẽ tạo ô thiếu `NaN`.",
                  realWorldLink:
                        "Trong bài thực hành chuyển giao, một `Series` được tạo với cùng nhãn hàng của bảng để giữ đúng sự tương ứng giữa các hàng.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
            },
            {
                  id: "u-4-1-2",
                  unitCode: "4.1.2",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Nạp bảng từ CSV (pd.read_csv)",
                  signature: "pd.read_csv(path)",
                  meaning: "**`pd.read_csv(path)`** đọc một tệp CSV (dữ liệu dạng bảng, thường có các cột phân cách bằng dấu phẩy) và trả về `DataFrame`. Truyền đường dẫn tệp thật trong dự án; ví dụ dưới dùng `io.StringIO` để tạo một tệp thử trong bộ nhớ.",
                  why: "Đưa dữ liệu bảng được lưu trong CSV vào Pandas để kiểm tra và xử lý.",
                  dataMechanism:
                        "Chuỗi CSV có hàng tiêu đề `name,score` và hai hàng dữ liệu trở thành `DataFrame` gồm hai cột và hai hàng.",
                  exampleFromNotebook:
                        'import io, pandas as pd\ncsv_text = "name,score\\nAn,8\\nBinh,9"\ndf = pd.read_csv(io.StringIO(csv_text))\nprint(df)',
                  exampleOutput:
                        "   name  score\n0    An      8\n1  Binh      9",
                  beginnerGotcha:
                        "Nếu đường dẫn hoặc cấu trúc tệp không đúng, `read_csv` không thể nạp dữ liệu như mong muốn; ví dụ này dùng văn bản CSV rõ ràng để tập trung vào việc đọc bảng.",
                  realWorldLink:
                        "Nạp metadata và dữ liệu bảng từ tệp CSV trong bài thực hành chuyển giao.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [6] }],
            },
            {
                  id: "u-4-1-1c",
                  unitCode: "4.1.3",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Quan sát nhanh bảng: .head(), .tail(), .shape, .columns & .dtypes",
                  signature:
                        "df.head(n=5) | df.tail(n=5) | df.shape | df.columns | df.dtypes",
                  meaning: "Với bảng dữ liệu hàng chục nghìn dòng, bạn không nên `print(df)` toàn bộ bảng mà cần 5 công cụ kiểm tra nhanh gồm 2 phương thức (có ngoặc `()`) và 3 thuộc tính (không ngoặc):\n- **`df.head(n)`** / **`df.tail(n)`**: xem `n` hàng đầu / `n` hàng cuối bảng (mặc định `n=5`) để đối chiếu mẫu dữ liệu thật.\n- **`df.shape`**: thuộc tính trả về tuple `(số_hàng, số_cột)`.\n- **`df.columns`**: thuộc tính trả về đối tượng `Index` chứa danh sách tên các cột.\n- **`df.dtypes`**: thuộc tính trả về `Series` liệt kê kiểu dữ liệu của từng cột (như `int64` cho số nguyên, `float64` cho số thực, `str` trên Pandas 3.x hoặc `object` trên Pandas 2.x cho chuỗi).",
                  why: "Nắm ngay kích thước, danh sách tên cột, kiểu dữ liệu từng cột và vài dòng đầu/cuối trước khi chạy phân tích hoặc lọc dữ liệu.",
                  dataMechanism:
                        "Trên bảng 6 hàng × 3 cột: `.head(2)` trích 2 dòng Index `[0, 1]`, `.tail(2)` trích 2 dòng Index `[4, 5]`, `.shape` là `(6, 3)`, `list(df.columns)` là `['name', 'age', 'score']`, và `.dtypes` báo `'name'` là `str`, `'age'` là `int64`, `'score'` là `float64`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["An", "Binh", "Chi", "Dung", "Em", "Giang"],\n    "age": [20, 25, 30, 22, 28, 35],\n    "score": [7.5, 8.0, 9.0, 6.5, 8.5, 9.5],\n})\nprint("head(2):\\n" + str(df.head(2)))\nprint("tail(2):\\n" + str(df.tail(2)))\nprint("shape:", df.shape)\nprint("columns:", list(df.columns))\nprint("dtypes:\\n" + str(df.dtypes))',
                  exampleOutput:
                        "head(2):\n   name  age  score\n0    An   20    7.5\n1  Binh   25    8.0\ntail(2):\n    name  age  score\n4     Em   28    8.5\n5  Giang   35    9.5\nshape: (6, 3)\ncolumns: ['name', 'age', 'score']\ndtypes:\nname         str\nage        int64\nscore    float64\ndtype: object",
                  beginnerGotcha:
                        "Gọi nhầm `df.shape()`, `df.columns()` hoặc `df.dtypes()` (thêm dấu `()`) sẽ báo `TypeError` vì đây là **thuộc tính**, không phải hàm! Ngược lại, gọi `df.head` thiếu `()` chỉ in thông tin phương thức chứ không hiện dữ liệu. Trên Pandas 2.x, cột chuỗi hiện dtype `object` thay vì `str`.",
                  realWorldLink:
                        "Quy trình Getting Started chuẩn của Pandas để kiểm tra hình dạng bảng ngay sau `pd.read_csv`.",
            },
            {
                  id: "u-4-1-2d",
                  unitCode: "4.1.4",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Kiểm tra cấu trúc và thống kê bảng (df.info, df.describe)",
                  signature: "df.info() | df.describe()",
                  meaning: "Sau khi nạp bảng, dùng hai công cụ bổ trợ nhau:\n- **`df.info()`** in tên cột, số ô có dữ liệu, kiểu dữ liệu và mức dùng bộ nhớ để kiểm tra cấu trúc (truyền `memory_usage=False` nếu muốn ẩn dòng ước lượng RAM cho gọn).\n- **`df.describe()`** tính các thống kê mô tả như số lượng, trung bình, độ lệch chuẩn, các tứ phân vị và giá trị nhỏ/lớn nhất của cột số.",
                  why: "Phát hiện cột thiếu dữ liệu, cột số bị đọc thành chữ và các phân phối cần kiểm tra thêm.",
                  dataMechanism:
                        "`info()` cho biết cột nào có ô thiếu và kiểu dữ liệu nào đang được dùng; `describe()` tóm tắt các cột số, không tự sửa dữ liệu.",
                  exampleFromNotebook:
                        'import io, pandas as pd\ncsv_text = "cls,age,score\\ndog,3,3.5\\ncat,5,4.0\\ndog,4,4.5"\ndf = pd.read_csv(io.StringIO(csv_text))\ndf.info(memory_usage=False)\nprint()\nprint(df.describe())',
                  exampleOutput:
                        "<class 'pandas.DataFrame'>\nRangeIndex: 3 entries, 0 to 2\nData columns (total 3 columns):\n #   Column  Non-Null Count  Dtype  \n---  ------  --------------  -----  \n 0   cls     3 non-null      str    \n 1   age     3 non-null      int64  \n 2   score   3 non-null      float64\ndtypes: float64(1), int64(1), str(1)\n       age  score\ncount  3.0   3.00\nmean   4.0   4.00\nstd    1.0   0.50\nmin    3.0   3.50\n25%    3.5   3.75\n50%    4.0   4.00\n75%    4.5   4.25\nmax    5.0   4.50",
                  beginnerGotcha:
                        "Mặc định `df.describe()` chỉ tóm tắt cột số; cột phân loại không xuất hiện trong bảng thống kê này.",
                  advancedNote:
                        '`df.describe(include="all")` có thể thêm thống kê cho cột phân loại. Dạng hiển thị kiểu chuỗi và lượng bộ nhớ của `info()` có thể thay đổi theo phiên bản Pandas.',
                  realWorldLink:
                        "Đối chiếu kiểu dữ liệu, ô thiếu và phân phối của các cột trong bảng khảo sát thực tế.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [12] }],
            },
            {
                  id: "u-4-1-2c",
                  unitCode: "4.1.5",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: 'Chọn Cột 1D Series vs 2D DataFrame: df["c"] vs df[["c"]]',
                  signature:
                        'df["c"] (1D Series) | df[["c"]] (2D DataFrame) | df[["c1", "c2"]]',
                  meaning: 'Cặp ngoặc vuông `df[...]` thay đổi **số chiều** kết quả tùy vào thứ bạn truyền vào bên trong:\n- **`df["a"]`** (1 cặp ngoặc, truyền **tên chuỗi** `"a"`): trả về **`Series` (1 chiều)**, có `.shape` dạng `(N,)`.\n- **`df[["a"]]`** (2 cặp ngoặc, thực chất là truyền **một `list` tên cột** `["a"]` vào `df[...]`): trả về **`DataFrame` (2 chiều)**, có `.shape` dạng `(N, 1)`.\n- **`df[["a", "c"]]`**: truyền `list` nhiều tên cột để trích ra bảng con gồm đúng các cột cần giữ (gọi `.tolist()` trên `.columns` hoặc `Series` để đổi thành `list` Python khi cần in gọn).',
                  why: "Nhiều hàm xử lý bảng và mô hình ML đòi hỏi đầu vào `X` phải là bảng 2D `(N, 1)`, trong khi thao tác chuỗi/vẽ đơn lẻ lại cần `Series` 1D.",
                  dataMechanism:
                        'Dấu ngoặc ngoài là phép lấy chỉ mục của `df[...]`, dấu ngoặc trong `["a"]` tạo danh sách 1 phần tử; vì đưa vào danh sách cột nên Pandas giữ nguyên khung bảng 2D.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [10, 20], "b": [30, 40], "c": [50, 60]})\ns_1d = df["a"]\ndf_2d = df[["a"]]\ntwo_cols = df[["a", "c"]]\nprint("1D:", type(s_1d).__name__, s_1d.shape)\nprint("2D:", type(df_2d).__name__, df_2d.shape)\nprint("multi cols:", two_cols.columns.tolist())',
                  exampleOutput:
                        "1D: Series (2,)\n2D: DataFrame (2, 1)\nmulti cols: ['a', 'c']",
                  beginnerGotcha:
                        'Viết `df["a", "c"]` (thiếu cặp ngoặc vuông bên trong) sẽ gây `KeyError` vì Pandas đi tìm một cột đơn lẻ có tên là tuple `("a", "c")`!',
                  realWorldLink:
                        "Bảng metadata thực tế cần giữ nhiều cột liên quan khi tạo tập đặc trưng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [6] }],
            },
            {
                  id: "u-4-1-3",
                  unitCode: "4.1.6",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Truy xuất theo Nhãn vs Vị trí: df.loc vs df.iloc",
                  signature:
                        "df.loc[row_labels, col_labels] | df.iloc[row_pos, col_pos]",
                  meaning: "Để lấy đồng thời một tập hàng và cột, Pandas tách hẳn hai bộ truy xuất theo hai hệ tọa độ khác nhau:\n- **`df.loc[hàng, cột]`** (**label-based**): tra theo **nhãn `Index`** của hàng và **tên chuỗi** của cột. Khi cắt lát theo nhãn `loc[a:b]` trên Index có thứ tự, điểm cuối `b` được bao gồm nếu có trong lát.\n- **`df.iloc[hàng, cột]`** (**integer position-based**): tra theo **vị trí số nguyên `0..N-1`** (bất kể nhãn `Index` đang là số mấy hay chữ gì). Khi cắt lát `iloc[a:b]`, Pandas **bỏ điểm cuối `b`** giống hệt `list` Python. Bạn cũng có thể truyền một mảng/danh sách vị trí như `df.iloc[[0, 2]]`.",
                  why: "Tránh lệch 1 dòng khi cắt khoảng và không bị `KeyError` khi bảng có `Index` bị nhảy cóc sau bước lọc hoặc xáo trộn.",
                  dataMechanism:
                        "Trên bảng có Index `[100, 200, 300, 400]`: `df.loc[100:200, 'a']` tìm nhãn `100` đến hết nhãn `200` (ra `[10, 20]`); `df.iloc[0:2, 0]` lấy vị trí `0, 1` ở cột `0` (cũng `[10, 20]`, nhưng nếu viết `df.iloc[100:200]` sẽ ra bảng rỗng!).",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [10, 20, 30, 40], "b": [1, 2, 3, 4]}, index=[100, 200, 300, 400])\nprint("loc 100:200 ->", df.loc[100:200, "a"].tolist())\nprint("iloc 0:2 ->", df.iloc[0:2, 0].tolist())\nprint("iloc list ->", df.iloc[[0, 2]]["b"].tolist())',
                  exampleOutput:
                        "loc 100:200 -> [10, 20]\niloc 0:2 -> [10, 20]\niloc list -> [1, 3]",
                  beginnerGotcha:
                        "Khi Index là số `0..9`, `df.loc[0:3]` trả về **4 dòng** (`0, 1, 2, 3`), còn `df.iloc[0:3]` chỉ trả về **3 dòng** (`0, 1, 2`). Ngoài ra `.iloc` chỉ nhận chỉ số nguyên — truyền tên cột chuỗi như `df.iloc[0, 'a']` sẽ báo lỗi!",
                  realWorldLink:
                        "Trong các bài thực hành, nhãn hàng và vị trí hàng đều được dùng để lấy đúng dòng dữ liệu.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [19, 26, 28] },
                        { nbId: "urbansound8k_cnn", cells: [49] },
                  ],
            },
            {
                  id: "u-4-2-1",
                  unitCode: "4.1.7",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Lọc từng hàng bằng &, | và ~ (boolean mask)",
                  signature:
                        '(df["A"] > 0) & (df["B"] == 1) | (df["A"] > 0) | ~(df["B"] == 1)',
                  meaning: "So sánh một cột tạo **boolean mask**: một giá trị `True` hoặc `False` cho mỗi hàng. Dùng `df[mask]` để giữ các hàng `True`.\n- **`&`** yêu cầu cả hai điều kiện cùng đúng; **`|`** yêu cầu ít nhất một điều kiện đúng.\n- **`~`** đảo từng giá trị `True`/`False`. Bọc từng phép so sánh trong ngoặc trước khi ghép các toán tử này.",
                  why: "Giữ đúng những hàng thỏa một hoặc nhiều điều kiện phân tích.",
                  dataMechanism:
                        "`&` giữ hàng khi cả hai mask cùng `True`; `|` giữ hàng khi ít nhất một mask `True`; `~` đảo mask. Mỗi phép so sánh phải được nhóm bằng ngoặc để phép ghép áp dụng trên các giá trị boolean theo từng hàng.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"A": [-1, 5, 10], "B": [1, 1, 0]})\nmask = (df["A"] > 0) & (df["B"] == 1)\nprint(df[mask])\nprint("either:", ((df["A"] > 0) | (df["B"] == 1)).tolist())\nprint("not B=1:", (~(df["B"] == 1)).tolist())',
                  exampleOutput:
                        "   A  B\n1  5  1\neither: [True, True, True]\nnot B=1: [False, False, True]",
                  beginnerGotcha:
                        "Bọc ngoặc quanh từng so sánh trước khi ghép `&` hoặc `|`; nếu không, thứ tự ưu tiên toán tử có thể làm biểu thức sai hoặc gây lỗi.",

                  realWorldLink:
                        "Lọc các hàng đáp ứng nhiều điều kiện trong bộ dữ liệu thực tế.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [7, 9, 10, 11] },
                  ],
            },
            {
                  id: "u-4-1-3b",
                  unitCode: "4.1.8",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Copy vs View & Gán dữ liệu an toàn (.copy(), df.loc[mask, col] = val)",
                  signature:
                        'sub = df.iloc[:2].copy() | df.loc[0, "col"] = val',
                  meaning: 'Khi muốn thay đổi dữ liệu, chọn cách ghi theo mục tiêu:\n- Muốn sửa bảng gốc: gán trực tiếp bằng một bước, chẳng hạn `df.loc[mask, "col"] = val`.\n- Muốn tạo bảng con để sửa riêng: lấy bảng con bằng `.copy()`, chẳng hạn `sub = df.iloc[:2].copy()`.\n\nKhông dựa vào phép gán nối tiếp như `df.iloc[:2]["col"] = val` để cập nhật bảng gốc; hành vi và cảnh báo phụ thuộc phiên bản Pandas, và với Copy-on-Write bảng gốc không được cập nhật.',
                  why: "Ngăn lỗi cập nhật dữ liệu biến mất âm thầm và giữ code tương thích ổn định giữa Pandas 2.x và Pandas 3.x.",
                  dataMechanism:
                        '`df.loc[0, "b"] = 99` ghi trực tiếp vào đúng ô hàng `0`, cột `"b"` trên `df` trong một bước (`[99, 0, 0]`); `sub = df.iloc[:2].copy()` cấp vùng nhớ mới cho 2 dòng đầu nên sửa `sub["b"] = 55` hoàn toàn không ảnh hưởng `df["b"]`.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [10, 20, 30], "b": [0, 0, 0]})\ndf.loc[0, "b"] = 99\nsub = df.iloc[:2].copy()\nsub["b"] = 55\nprint("df b:", df["b"].tolist(), "sub b:", sub["b"].tolist())',
                  exampleOutput: "df b: [99, 0, 0] sub b: [55, 55]",
                  beginnerGotcha:
                        'Nếu cần sửa `df`, dùng một phép gán trực tiếp như `df.loc[mask, "b"] = 99`. Nếu cần sửa riêng bảng con, dùng `.copy()` trước; đừng giả định phép gán nối tiếp sẽ cập nhật bảng gốc.',
                  realWorldLink:
                        "Tạo bản dữ liệu độc lập để tiền xử lý rồi cập nhật nhãn hàng một cách an toàn.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [6, 7] }],
            },
            {
                  id: "u-4-1-1b",
                  unitCode: "4.1.9",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Đánh lại Index sạch sau khi lọc (df.reset_index(drop=True))",
                  signature: "df.reset_index(drop=True)",
                  meaning: "Sau khi lọc dòng, `Index` cũ có thể bị nhảy cóc, chẳng hạn `[0, 2]`. **`df.reset_index(drop=True)`** trả về một bảng mới có Index tuần tự `0..N-1` và bỏ Index cũ. Nếu bỏ `drop=True`, Index cũ được giữ thành một cột (thường tên là `index`). Gán kết quả lại, ví dụ `df = df.reset_index(drop=True)`, nếu muốn tiếp tục dùng bảng đã đánh số lại.",
                  why: "Chuẩn hóa lại chỉ số hàng `0..N-1` ngay sau bước lọc hoặc xóa hàng để tránh lệch hàng khi ghép và tránh lỗ hổng nhãn `Index`.",
                  dataMechanism:
                        "Bảng `sub` sau bước lọc còn 2 hàng mang Index `[0, 2]`. Gọi `.reset_index(drop=True)` đánh lại Index thành `[0, 1]` và giữ nguyên cột `'age'`; nếu bỏ `drop=True`, bảng bị thêm cột `'index'` chứa `[0, 2]`.",
                  exampleFromNotebook:
                        'import pandas as pd\nsub = pd.DataFrame({"age": [15, 35]}, index=[0, 2])\nprint("raw index:", list(sub.index))\nclean = sub.reset_index(drop=True)\nprint("clean:\\n" + str(clean))\nkept = sub.reset_index()\nprint("without drop:\\n" + str(kept))',
                  exampleOutput:
                        "raw index: [0, 2]\nclean:\n   age\n0   15\n1   35\nwithout drop:\n   index  age\n0      0   15\n1      2   35",
                  beginnerGotcha:
                        "Quên `drop=True` sinh ra cột rác `'index'` làm sai số lượng cột đặc trưng; còn gọi `df.reset_index(drop=True)` mà quên gán lại `df = ...` sẽ giữ nguyên Index lỗ hổng cũ.",
                  realWorldLink:
                        "Xem cách đánh lại nhãn hàng liên tục sau khi lọc hoặc ghép dữ liệu trong bài thực hành chuyển giao.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [7, 18, 19] },
                  ],
            },
            {
                  id: "u-4-1-1d",
                  unitCode: "4.1.10",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Cộng Series theo nhãn hàng (Index Alignment)",
                  signature: "s1 + s2 | pd.Series(value, index=df.index)",
                  meaning: "Khi ghép hai `Series`, Pandas khớp giá trị theo nhãn `Index`, không theo vị trí. Nhãn chỉ xuất hiện ở một bên không có giá trị tương ứng nên kết quả tại nhãn đó là `NaN`. Để tạo một giá trị cho từng hàng của bảng, tạo `Series` với `index=df.index`.",
                  why: "Ngăn việc cộng hoặc gán dữ liệu vào nhầm hàng khi hai bảng có cùng số dòng nhưng nhãn hàng khác nhau.",
                  dataMechanism:
                        "`s1` có nhãn `[0, 1]`, `s2` có nhãn `[1, 2]`; chỉ nhãn `1` khớp nên Pandas tính `20 + 1 = 21.0`, còn nhãn `0` và `2` trở thành `NaN`.",
                  exampleFromNotebook:
                        "import pandas as pd\ns1 = pd.Series([10, 20], index=[0, 1])\ns2 = pd.Series([1, 2], index=[1, 2])\nprint(s1 + s2)",
                  exampleOutput:
                        "0     NaN\n1    21.0\n2     NaN\ndtype: float64",
                  beginnerGotcha:
                        "Hai `Series` có cùng độ dài vẫn có thể ghép lệch nếu nhãn Index khác nhau; kiểm tra nhãn hàng trước khi cộng hoặc gán.",
                  realWorldLink:
                        "Trong dữ liệu thực tế, nhãn của một Series được khớp với hàng tương ứng của bảng.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
            },
            {
                  id: "u-4-1-2b",
                  unitCode: "4.1.11",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Giá trị duy nhất & Chuyển sang list (.unique(), .nunique(), .tolist())",
                  signature: "s.unique() | s.nunique() | s.tolist()",
                  meaning: "Khi cần liệt kê hoặc đếm các nhãn phân biệt trong một cột `Series`:\n- **`s.unique()`**: trả về mảng chứa các giá trị phân biệt theo thứ tự xuất hiện (bao gồm cả `NaN` nếu cột có ô trống); đây không phải `set` Python.\n- **`s.nunique()`**: đếm **số lượng** giá trị khác nhau và trả về một số nguyên `int` (mặc định **bỏ qua `NaN`**; truyền `dropna=False` nếu muốn đếm cả `NaN`).\n- **`s.tolist()`**: chuyển `Series` (hoặc mảng từ `.unique()`) thành `list` Python thuần để truyền vào vòng lặp, Matplotlib hoặc lập chỉ mục `0..K-1`.",
                  why: "Kiểm tra nhanh số lớp mục tiêu trong bài toán phân loại (vd 10 lớp âm thanh, 25 nhóm nghề) và trích danh sách tên lớp dạng `list` chuẩn.",
                  dataMechanism:
                        "Trên `['dog', 'cat', 'dog', None]`: `.unique()` giữ lại 3 mục kể cả `nan`; `.nunique()` mặc định bỏ qua `None` nên trả `2`, còn `.nunique(dropna=False)` đếm cả `nan` nên trả `3`; `.tolist()` trên `Series` nhãn sạch cho `list` Python thuần `['dog', 'cat', 'dog']`.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series(["dog", "cat", "dog", None])\nprint("unique:", s.unique().tolist())\nprint("nunique:", s.nunique(), "with_na:", s.nunique(dropna=False))\nlabels = pd.Series(["dog", "cat", "dog"])\nnames = labels.tolist()\nprint("list:", names, type(names).__name__)',
                  exampleOutput:
                        "unique: ['dog', 'cat', nan]\nnunique: 2 with_na: 3\nlist: ['dog', 'cat', 'dog'] list",
                  beginnerGotcha:
                        "`.unique()` có tính cả `NaN` trong kết quả nhưng `.nunique()` mặc định lại **không đếm `NaN`**! Ngoài ra, `s.unique()` trả về mảng (`ndarray`/`ExtensionArray`), muốn dùng hàm `list` Python thuần thì gọi thêm `.tolist()`.",
                  realWorldLink:
                        "Các nhãn lớp trong dữ liệu thực tế được liệt kê, đếm và chuyển thành danh sách để dùng tiếp.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [18, 19] },
                        { nbId: "urbansound8k_cnn", cells: [6] },
                  ],
            },
            {
                  id: "u-4-2-1b",
                  unitCode: "4.2.1",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Bộ lọc Pandas bổ trợ (df.query, .isin, .isna và .notna)",
                  signature:
                        'df.query("A > 0") | s.isin(values) | s.isna() | s.notna()',
                  meaning: "Khi điều kiện lọc dài hoặc kiểm tra thành viên/ô trống, các API sau giúp diễn đạt ý định rõ ràng:\n- **`df.query(text)`** lọc hàng theo điều kiện viết trong chuỗi; trong chuỗi dùng `and`/`or` thay cho toán tử vector hóa.\n- **`.isin(values)`** tạo mask đánh dấu giá trị có thuộc danh sách cho trước; **`.isna()` / `.notna()`** đánh dấu ô thiếu / có dữ liệu.",
                  why: "Viết điều kiện đọc dễ hơn và tách riêng việc kiểm tra giá trị hợp lệ khỏi việc lọc bảng.",
                  dataMechanism:
                        "Mỗi hàm tạo ra bảng con hoặc một mask `True`/`False` cho từng hàng; mask có thể dùng với `df[mask]`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"A": [-1, 5, 10], "B": [1, 1, 0]})\nprint("query count:", len(df.query("A > 0 and B == 1")))\ns = pd.Series([1, 2, 99, None])\nprint("isin:", s.isin([1, 2]).tolist())\nprint("missing:", s.isna().tolist(), "present:", s.notna().tolist())',
                  exampleOutput:
                        "query count: 1\nisin: [True, True, False, False]\nmissing: [False, False, False, True] present: [True, True, True, False]",
                  beginnerGotcha:
                        "`.isin()` kiểm tra từng giá trị; muốn lọc bảng theo kết quả, hãy truyền mask đó vào `df[...]` thay vì xem mask như các hàng đã lọc.",
                  realWorldLink:
                        "Kiểm tra mã hợp lệ, ô thiếu và các điều kiện lọc trong bộ dữ liệu thực tế.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [7, 9, 10, 11] },
                  ],
            },
            {
                  id: "u-4-2-2",
                  unitCode: "4.2.2",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: 'Ép kiểu số an toàn: pd.to_numeric(..., errors="raise"|"coerce") vs .astype()',
                  signature:
                        'pd.to_numeric(s, errors="raise" | "coerce") | s.astype("int64")',
                  meaning: 'Chỉ cần một ô chữ `"bad"` hoặc `"N/A"` lọt vào cột số, cả cột sẽ mang kiểu chữ (`str`/`object`) và không thể cộng/trừ/tính trung bình.\n- **`s.astype("int64")`**: ép kiểu trực tiếp rất nhanh khi cột đã sạch 100%, nhưng sẽ **báo lỗi ngay** nếu gặp chữ bẩn hoặc ô thiếu `NaN`.\n- **`pd.to_numeric(s, errors="raise")`**: chuyển chuỗi số sang kiểu số; gặp chữ bẩn lập tức ném `ValueError` để kiểm tra dữ liệu.\n- **`pd.to_numeric(s, errors="coerce")`**: chuyển mọi chữ bẩn không đọc thành số được thành **`NaN`** (vì `NaN` là số thực nên cột kết quả mang kiểu `float64`).',
                  why: 'Phát hiện dữ liệu bẩn ẩn trong cột số (chế độ `"raise"`) hoặc biến chữ bẩn thành `NaN` để xử lý tiếp (chế độ `"coerce"`) trước khi tính toán.',
                  dataMechanism:
                        '`Series(["20", "bad", "30"])`: `pd.to_numeric(..., errors="raise")` ném `ValueError` ngay khi gặp `"bad"`; `pd.to_numeric(..., errors="coerce")` biến `"bad"` thành `nan` và trả `[20.0, nan, 30.0]` (`float64`); khi chuỗi đã sạch 100%, `.astype("int64")` ép thẳng sang `int64`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series(["20", "bad", "30"])\ntry:\n    pd.to_numeric(s, errors="raise")\nexcept ValueError as e:\n    print("raise:", type(e).__name__)\ncoerced = pd.to_numeric(s, errors="coerce")\nprint("coerce:", coerced.tolist(), coerced.dtype)\nclean = pd.Series(["20", "30"]).astype("int64")\nprint("astype:", clean.tolist(), clean.dtype)',
                  exampleOutput:
                        "raise: ValueError\ncoerce: [20.0, nan, 30.0] float64\nastype: [20, 30] int64",
                  beginnerGotcha:
                        "Một cột còn ô thiếu không thể chuyển thẳng sang kiểu `int64` chuẩn vì kiểu này không biểu diễn được `NaN`; cần xử lý các ô thiếu trước khi ép kiểu.",
                  realWorldLink:
                        "Các cột số trong dữ liệu thực tế cần được kiểm tra và chuyển sang kiểu số trước khi phân tích.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [9, 21, 23] },
                  ],
            },
            {
                  id: "u-4-2-2d",
                  unitCode: "4.2.3",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Đánh giá & Thống kê điền thiếu (.isna().sum(), .mean(), .median(), .mode())",
                  signature:
                        "df.isna().sum() | s.mean() | s.median() | s.mode()[0]",
                  meaning: "Trước khi xóa hay điền ô trống (`NaN`), ta cần **đo lượng ô thiếu** rồi **chọn thống kê thay thế đúng kiểu cột**:\n1. **`df.isna().sum()`**: `.isna()` tạo mặt nạ `True`/`False`, nối `.sum()` đếm số ô thiếu mỗi cột.\n2. **`s.mean()` & `s.median()`** (cột số): tính trung bình và trung vị (mặc định tự bỏ qua `NaN`; ưu tiên `.median()` khi có ngoại lai).\n3. **`s.mode()[0]`** (cột chữ): `.mode()` tìm giá trị xuất hiện nhiều nhất nhưng luôn trả về `Series` (vì có thể đồng hạng), nên lấy `[0]` để rút phần tử đầu tiên.",
                  why: "Biết chính xác cột nào bị thiếu bao nhiêu ô và tính đúng thống kê thay thế (trung bình/trung vị cho cột số, giá trị phổ biến nhất cho cột chữ) trước khi gọi `.fillna()`.",
                  dataMechanism:
                        'Trên `age = [20.0, 30.0, None, 100.0]` và `city = ["HN", "HCM", "HN", None]`: `df.isna().sum()` báo mỗi cột thiếu `1` ô; `age.mean()` bỏ qua `None` tính `(20+30+100)/3 = 50.0`, `age.median()` lấy `30.0` (ít bị `100.0` kéo lệch); `city.mode()` trả về `Series(["HN"])` nên `[0]` rút ra chuỗi `"HN"`.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({\n    "age": [20.0, 30.0, None, 100.0],\n    "city": ["HN", "HCM", "HN", None],\n})\nprint("missing:\\n" + str(df.isna().sum()))\nprint("mean:", df["age"].mean(), "median:", df["age"].median())\nmode_series = df["city"].mode()\nprint("mode series:", mode_series.tolist(), "top1:", mode_series[0])',
                  exampleOutput:
                        "missing:\nage     1\ncity    1\ndtype: int64\nmean: 50.0 median: 30.0\nmode series: ['HN'] top1: HN",
                  beginnerGotcha:
                        "Truyền thẳng `df['city'].fillna(df['city'].mode())` mà quên `[0]` sẽ đưa vào một `Series` có Index `0` — nếu ô thiếu nằm ở hàng khác, Index Alignment lệch khiến ô đó vẫn còn nguyên `NaN`!",
                  advancedNote:
                        "Mặc định `skipna=True` giúp `.mean()` và `.median()` không biến thành `NaN` khi cột có vài ô thiếu; tuy nhiên nếu cả cột toàn `NaN`, `.mode()` trả về `Series` rỗng nên gọi `[0]` sẽ gây `IndexError`.",
                  realWorldLink:
                        "Đánh giá ô thiếu và chọn thống kê phù hợp trước khi điền dữ liệu; cách chọn này cũng là nền tảng cho bộ điền thiếu ở giai đoạn học máy.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [10] }],
            },
            {
                  id: "u-4-2-2b",
                  unitCode: "4.2.4",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xử lý giá trị thiếu NaN (.fillna() vs .dropna())",
                  signature: "s.fillna(val) | df.dropna(subset=[...])",
                  meaning: "Sau khi đã đánh giá số lượng thiếu và tính giá trị thay thế ở thẻ trước, bạn có hai hướng xử lý `NaN`:\n- **`.fillna(val)`**: điền giá trị thay thế `val` (vd `0`, `s.median()`, `s.mode()[0]` hoặc `'Unknown'`) vào mọi ô `NaN`, giữ nguyên số lượng hàng.\n- **`.dropna()`**: xóa toàn bộ các hàng có chứa ít nhất một ô `NaN`; truyền **`subset=[...]`** để chỉ xóa khi thiếu ở các cột quan trọng chỉ định (giữ lại hàng nếu ô thiếu chỉ nằm ở cột khác).",
                  why: "Nhiều phép toán, biểu đồ và mô hình tính toán số không chấp nhận `NaN` hoặc bị sai lệch nếu bỏ mặc ô trống.",
                  dataMechanism:
                        'Cả `.fillna()` và `.dropna()` đều **trả về đối tượng mới** mà không tự sửa `df` gốc nếu không gán lại. Trên `df` có 4 hàng: cột `"a"` có `[1.0, None, 3.0, 5.0]` với trung vị `3.0`, nên `.fillna(df["a"].median())` điền `3.0`; cột `"cat"` có `["HN", "HCM", "HN", None]` với mode duy nhất là `"HN"`, nên `.fillna(df["cat"].mode()[0])` điền `"HN"`; còn `df.dropna(subset=["a"])` chỉ loại hàng thiếu ở `"a"` (giữ `3` hàng, giữ cả hàng thứ 4 chỉ thiếu `"cat"`).',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [1.0, None, 3.0, 5.0], "cat": ["HN", "HCM", "HN", None]})\nfilled_num = df["a"].fillna(df["a"].median()).tolist()\nfilled_cat = df["cat"].fillna(df["cat"].mode()[0]).tolist()\ndrop_any = df.dropna()\ndrop_a = df.dropna(subset=["a"])\nprint("filled num:", filled_num, "| cat:", filled_cat)\nprint("drop any len:", len(drop_any), "drop subset a len:", len(drop_a))',
                  exampleOutput:
                        "filled num: [1.0, 3.0, 3.0, 5.0] | cat: ['HN', 'HCM', 'HN', 'HN']\ndrop any len: 2 drop subset a len: 3",
                  beginnerGotcha:
                        "Quên gán lại `df = df.dropna()` khiến bảng `df` vẫn còn nguyên `NaN`; mặt khác, lạm dụng `df.dropna()` trên bảng có một cột phụ bị thiếu 80% dữ liệu sẽ làm bay mất gần hết tập dữ liệu.",
                  realWorldLink:
                        "Trong bộ dữ liệu thực tế, các ô thiếu được điền bằng giá trị đại diện đã chọn sau khi kiểm tra dữ liệu.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [10] }],
            },
            {
                  id: "u-4-2-2c",
                  unitCode: "4.2.5",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xóa cột dư thừa & dòng trùng lặp (.drop(), .drop_duplicates())",
                  signature:
                        "df.drop(columns=[...]) | df.drop_duplicates(subset=[...])",
                  meaning: "Để làm gọn bảng trước khi phân tích:\n- **`df.drop(columns=[...])`**: xóa các cột phụ/rác không dùng đến.\n- **`df.drop_duplicates()`**: loại bỏ các hàng giống hệt nhau trên mọi cột, chỉ giữ lại bản xuất hiện đầu tiên; truyền **`subset=['col1', ...]`** để chỉ kiểm tra trùng dựa trên các cột khóa chỉ định.",
                  why: "Loại bỏ cột trung gian thừa (tránh rò rỉ nhãn hoặc tốn RAM) và đảm bảo các bảng tra cứu/thống kê không bị đếm lặp bản ghi.",
                  dataMechanism:
                        'Giống các hàm làm sạch khác của Pandas, `.drop()` và `.drop_duplicates()` **trả về bảng mới** (bản sao đã loại bỏ) chứ không sửa trực tiếp `df` gốc nếu không gán lại. Sau `drop(columns=["tmp"])`, cột `"cls"` ở hai dòng `id=1` khác nhau (`"dog"` vs `"cat"`), nên `drop_duplicates(subset=["id"])` chỉ xét trùng trên `"id"` để giữ lại dòng đầu (`id=1, "dog"`) và `id=2`; cuối cùng `.reset_index(drop=True)` đánh lại Index `0, 1`.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"id": [1, 1, 2], "cls": ["dog", "cat", "cat"], "tmp": [9, 9, 8]})\nno_tmp = df.drop(columns=["tmp"])\nclean = no_tmp.drop_duplicates(subset=["id"]).reset_index(drop=True)\nprint(clean)',
                  exampleOutput: "   id  cls\n0   1  dog\n1   2  cat",
                  beginnerGotcha:
                        "Gọi `df.drop_duplicates()` một mình mà không gán lại `df = df.drop_duplicates()` thì các dòng trùng lặp trong `df` vẫn còn nguyên!",
                  realWorldLink:
                        "Loại cột không cần thiết và khử các bản ghi trùng trước khi phân tích metadata thực tế.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [18] },
                        { nbId: "urbansound8k_cnn", cells: [6] },
                  ],
            },
            {
                  id: "u-4-2-3",
                  unitCode: "4.2.6",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xử lý Chuỗi Vector hóa (.str.strip(), .str.replace(), .str.split(), .str.contains())",
                  signature:
                        's.str.strip() | s.str.replace("-", "_", regex=False) | s.str.split("-") | s.str.contains("ENG", na=False)',
                  meaning: 'Một chuỗi Python đơn lẻ có `.strip()`, `.split()`, nhưng một cột `Series` chứa hàng vạn chuỗi thì bản thân `Series` không có trực tiếp các hàm đó. Bạn phải đi qua bộ truy cập **`.str`** để áp dụng hàm chuỗi hàng loạt lên toàn cột (và tự động giữ nguyên ô `NaN`):\n- **`.str.strip()`**: cắt khoảng trắng thừa ở đầu và cuối mỗi chuỗi.\n- **`.str.replace("-", "_", regex=False)`**: thay thế chuỗi con trên toàn cột (từ Pandas 2.0+/3.x, nên ghi rõ `regex=False` khi thay ký tự thường hoặc `regex=True` khi dùng biểu thức chính quy để tránh nhầm lẫn mặc định giữa các phiên bản).\n- **`.str.split("-")`**: tách mỗi chuỗi thành `list` các đoạn theo dấu phân cách.\n- **`.str.contains("ENG", na=False)`**: trả `True`/`False` xem chuỗi có chứa `"ENG"` không (`na=False` ép ô `NaN` thành `False` để lọc ngay bằng `df[...]`).',
                  why: "Làm sạch khoảng trắng, chuẩn hóa ký tự phân cách, tách mã ghép hoặc lọc văn bản trên hàng chục nghìn dòng chỉ trong 1 biểu thức không cần vòng `for`.",
                  dataMechanism:
                        '`s.str.strip()` trả về `Series` chuỗi sạch; `.str.replace("-", "_", regex=False)` đổi ký tự nối literal giữ nguyên ô `NaN`; `.str.contains("ENG", na=False)` trả về mặt nạ `bool` sạch không lẫn `NaN`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([" MGR-A ", None, " ENG-B "])\nclean = s.str.strip()\nprint("replace:", clean.str.replace("-", "_", regex=False).tolist())\nprint("split:", clean.str.split("-").tolist())\nprint("has ENG:", clean.str.contains("ENG", na=False).tolist())',
                  exampleOutput:
                        "replace: ['MGR_A', nan, 'ENG_B']\nsplit: [['MGR', 'A'], nan, ['ENG', 'B']]\nhas ENG: [False, False, True]",
                  beginnerGotcha:
                        "Gọi trực tiếp `s.strip()` thiếu `.str` sẽ báo `AttributeError`. Dùng `.str.contains(...)` trên cột có `NaN` mà quên `na=False` sẽ sinh mặt nạ chứa `NaN` gây lỗi `ValueError` khi đưa vào `df[...]`.",
                  realWorldLink:
                        "Làm sạch cột văn bản danh mục trước khi mã hóa hoặc lọc dữ liệu bảng thực chiến.",
            },
            {
                  id: "u-4-2-3b",
                  unitCode: "4.2b.1",
                  stageOrder: 4,
                  lessonGroup: "4.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Xử lý Thời gian (pd.to_datetime() & .dt.*)",
                  signature:
                        'dt = pd.to_datetime(s, format="%Y-%m-%d", errors="coerce") | dt.dt.year | dt.dt.month | dt.dt.dayofweek',
                  meaning: 'Cột ngày đọc từ CSV ban đầu thường là chuỗi, nên cần đổi sang kiểu thời gian trước khi trích năm, tháng hoặc thứ. **`pd.to_datetime(s, format=..., errors=...)`** chuyển cột sang kiểu ngày giờ; `format` phải khớp thứ tự trong chuỗi (ở đây `"%Y-%m-%d"` khớp `2026-05-01`). **`errors="coerce"`** đổi ngày không hợp lệ thành **`NaT`** (*Not a Time*) thay vì dừng chương trình. Sau đó dùng **`.dt.year`**, **`.dt.month`** hoặc **`.dt.dayofweek`** để lấy thành phần ngày; `dayofweek` đánh số từ `0` (Thứ 2) đến `6` (Chủ nhật).',
                  why: "Tạo các đặc trưng thời gian (ngày cuối tuần, tháng cao điểm, quý) an toàn ngay cả khi cột ngày chứa vài dòng sai định dạng.",
                  dataMechanism:
                        '`pd.to_datetime(..., format="%Y-%m-%d", errors="coerce")` chuyển `"2026-05-01"` thành `datetime64[us]` (Pandas 3.x; `datetime64[ns]` trên Pandas 2.x) và đổi `"bad-date"` thành `NaT`, sau đó `.dt.dayofweek` đọc ra `4.0` (Thứ 6).',
                  exampleFromNotebook:
                        'import pandas as pd\ndt = pd.to_datetime(pd.Series(["2026-05-01", "2026-05-04", "bad-date"]), format="%Y-%m-%d", errors="coerce")\nprint("dtype:", dt.dtype)\nprint("year:", dt.dt.year.tolist(), "dow:", dt.dt.dayofweek.tolist())',
                  exampleOutput:
                        "dtype: datetime64[us]\nyear: [2026.0, 2026.0, nan] dow: [4.0, 0.0, nan]",
                  beginnerGotcha:
                        "Gọi `.dt` trên cột chuỗi chưa ép qua `pd.to_datetime` sẽ báo `AttributeError: Can only use .dt accessor with datetimelike values`.",
                  realWorldLink:
                        "Kỹ năng trích xuất đặc trưng thời gian chuẩn trong các bài toán Data Mining thực tế.",
            },
            {
                  id: "u-4-2-4",
                  unitCode: "4.2b.2",
                  stageOrder: 4,
                  lessonGroup: "4.2b",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Rời rạc hóa Biến liên tục (pd.cut vs pd.qcut)",
                  signature:
                        "pd.cut(s, bins=[0, 30, 60, 100]) | pd.qcut(s, q=3, labels=[0, 1, 2])",
                  meaning: "**Rời rạc hóa (binning)** biến cột số liên tục thành các nhóm.\n- **`pd.cut(s, bins=[...])`** chia theo ngưỡng cố định do bạn chọn. Mặc định khoảng đóng ở bên phải: với `[0, 30, 60]`, các khoảng là `(0, 30]` và `(30, 60]`; do đó `30` thuộc khoảng đầu còn `0` không thuộc khoảng nào.\n- **`pd.qcut(s, q=3)`** chọn các mốc phân vị để tạo 3 nhóm có số lượng mẫu gần bằng nhau.\n- **`labels=[...]`** thay tên khoảng mặc định bằng nhãn do bạn chọn, với một nhãn cho mỗi khoảng.",
                  why: "Chuyển bài toán dự báo số liên tục thành bài toán phân loại nhiều lớp cân bằng hoặc gom nhóm tuổi để lập bảng thống kê.",
                  dataMechanism:
                        "`pd.cut` giữ nguyên ranh giới giá trị cố định (dễ sinh nhóm rỗng nếu phân phối lệch); `pd.qcut(s, q=3)` co giãn độ rộng khoảng để mỗi nhóm chứa ~1/3 tổng số mẫu.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([12, 25, 38, 52, 70, 95])\nprint("cut:", pd.cut(s, bins=[0, 30, 60, 100], labels=["L", "M", "H"]).tolist())\nprint("qcut:", pd.qcut(s, q=3, labels=[0, 1, 2]).tolist())',
                  exampleOutput:
                        "cut: ['L', 'L', 'M', 'M', 'H', 'H']\nqcut: [0, 0, 1, 1, 2, 2]",
                  beginnerGotcha:
                        "Nếu giá trị nhỏ hơn mốc đầu hoặc lớn hơn mốc cuối trong `bins`, `pd.cut` không xếp được giá trị đó vào nhóm và trả về `NaN`.",
                  advancedNote:
                        "Khi dùng `cut`/`qcut` trong quy trình học máy, chọn ngưỡng từ toàn bộ dữ liệu trước khi tách `train/test` có thể làm rò rỉ thông tin từ tập `test`. Hãy xác định ngưỡng trên `train` rồi áp dụng ngưỡng đó cho `test`.",
                  realWorldLink:
                        "Dữ liệu thu nhập thực tế được chia thành ba mức dựa trên các ngưỡng chỉ tính từ tập huấn luyện.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
            },
            {
                  id: "u-4-2-5",
                  unitCode: "4.2b.3",
                  stageOrder: 4,
                  lessonGroup: "4.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Trễ & Cửa sổ trượt trên Chuỗi (.shift() vs .rolling())",
                  signature: "s.shift(k) | s.rolling(window=k).mean()",
                  meaning: "Với cột dữ liệu đã sắp xếp theo thứ tự thời gian:\n- **`.shift(k)`**: đẩy giá trị xuống `k` hàng để đưa giá trị quá khứ (lag feature) xuống cùng hàng hiện tại; `k` hàng đầu chưa có quá khứ sẽ thành `NaN`.\n- **`.rolling(window=k).mean()`**: trượt một cửa sổ gồm `k` hàng liên tiếp (tính đến hàng hiện tại) để lấy trung bình trượt; `k - 1` hàng đầu chưa đủ cửa sổ sẽ thành `NaN`.",
                  why: "Các bài toán dự báo chuỗi thời gian (doanh số, giá, cảm biến) cần nắm giá trị quá khứ và xu hướng ngắn hạn mà không nhìn trộm tương lai.",
                  dataMechanism:
                        "`[10, 20, 30, 40]`: `.shift(1)` dời xuống 1 dòng thành `[nan, 10.0, 20.0, 30.0]`; `.rolling(2).mean()` tại vị trí thứ 2 tính `(10+20)/2 = 15.0`.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([10, 20, 30, 40])\nprint("lag1:", s.shift(1).tolist())\nprint("roll2:", s.rolling(2).mean().tolist())',
                  exampleOutput:
                        "lag1: [nan, 10.0, 20.0, 30.0]\nroll2: [nan, 15.0, 25.0, 35.0]",
                  beginnerGotcha:
                        "Truyền số âm `shift(-1)` kéo giá trị **tương lai** lên dòng hiện tại gây rò rỉ tương lai (`Lookahead Bias`)! Ngoài ra, nếu quên sắp xếp bảng theo thời gian trước khi `.shift()`/`.rolling()`, kết quả trượt sẽ vô nghĩa.",
                  realWorldLink:
                        "Chuẩn Pandas Intermediate tạo đặc trưng trễ và trung bình động cho bài toán Time Series.",
            },
            {
                  id: "u-4-2-5b",
                  unitCode: "4.2b.4",
                  stageOrder: 4,
                  lessonGroup: "4.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Gom khung Thời gian với DatetimeIndex (.resample())",
                  signature:
                        'pd.Series(values, index=pd.date_range(...)) | ts.resample("W" | "ME").mean()',
                  meaning: 'Để tổng hợp các lần đo theo tuần hoặc tháng, **`.resample(freq)`** gom các điểm theo lịch rồi cho phép tính một kết quả như trung bình. Chuỗi cần có `DatetimeIndex`, tức nhãn thời gian cho mỗi hàng.\n- **`pd.date_range(start, periods=..., freq=..., name=...)`** tạo dãy thời gian; ví dụ `freq="D"` tạo mốc cách nhau một ngày và `name="date"` đặt tên cho `DatetimeIndex`.\n- **`.resample("W")`** gom theo tuần; **`.resample("ME")`** gom đến cuối mỗi tháng (mã `"ME"` dùng trong Pandas hiện đại).',
                  why: "Chuyển chuỗi dữ liệu cảm biến hoặc giao dịch dày đặc theo ngày về chuỗi tổng hợp theo tuần/tháng để giảm nhiễu và phân tích xu hướng.",
                  dataMechanism:
                        "Ten giá trị `0..9` có ngày liên tiếp được gom thành hai tuần: trung bình tuần đầu là `1.5`, tuần tiếp theo là `6.5`; gom theo tháng cho trung bình `4.5`.",
                  exampleFromNotebook:
                        'import pandas as pd\nidx = pd.date_range("2026-01-01", periods=10, freq="D", name="date")\nts = pd.Series(range(10), index=idx)\nweekly = ts.resample("W").mean()\nmonthly = ts.resample("ME").mean()\nprint("weekly:\\n" + str(weekly))\nprint("monthly:", monthly.tolist())',
                  exampleOutput:
                        "weekly:\ndate\n2026-01-04    1.5\n2026-01-11    6.5\nFreq: W-SUN, dtype: float64\nmonthly: [4.5]",
                  beginnerGotcha:
                        "Gọi `.resample(...)` trên một chuỗi không có `DatetimeIndex` sẽ báo lỗi; tạo chuỗi với Index mang kiểu ngày giờ trước khi gom theo lịch.",
                  realWorldLink:
                        "Chuẩn Pandas Intermediate xử lý dữ liệu lịch sử tài chính, IoT và doanh số theo chu kỳ.",
            },
            {
                  id: "u-4-2-6",
                  unitCode: "4.2b.5",
                  stageOrder: 4,
                  lessonGroup: "4.2b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Kiểu Phân loại Có Thứ tự (pd.Categorical(..., ordered=True))",
                  signature:
                        'pd.Series(pd.Categorical(s, categories=["Low", "Middle", "High"], ordered=True))',
                  meaning: '**`pd.Categorical(s, categories=[...], ordered=True)`** lưu các nhãn theo thứ tự logic do bạn khai báo, thay vì coi chúng là chữ không có thứ tự. Bọc kết quả trong `pd.Series(...)` để dùng như một cột Pandas.\n- Thứ tự trong `categories` quyết định mã số trong `.cat.codes` và phép so sánh như `s >= "Middle"`.',
                  why: "Bảo đảm bảng tổng hợp và biểu đồ cột theo trình độ học vấn hoặc mức thu nhập tự động xếp đúng từ thấp đến cao.",
                  dataMechanism:
                        'Với `categories=["Low", "Middle", "High"], ordered=True`, `"Low"` ứng mã `0`, `"Middle"` ứng `1`, `"High"` ứng `2` trong `.cat.codes`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series(pd.Categorical(["High", "Low", "Middle"], categories=["Low", "Middle", "High"], ordered=True))\nprint("codes:", s.cat.codes.tolist())\nprint("ge Middle:", (s >= "Middle").tolist())',
                  exampleOutput:
                        "codes: [2, 0, 1]\nge Middle: [True, False, True]",
                  beginnerGotcha:
                        "Mọi giá trị có trong dữ liệu nhưng **không nằm trong danh sách `categories=[...]`** sẽ tự động biến thành **`NaN`** (mã `-1` trong `.cat.codes`) mà không hề báo lỗi! Ngoài ra, so sánh `s >= 'X'` với `'X'` không nằm trong `categories` sẽ báo `TypeError`.",
                  realWorldLink:
                        "Giữ đúng thứ tự logic của các mức học vấn và thu nhập trong dữ liệu thực tế; đây cũng là nền tảng cho mã hóa thứ bậc ở giai đoạn học máy.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [15, 16, 26] },
                  ],
            },
            {
                  id: "u-4-3-2",
                  unitCode: "4.3.1",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Gom nhóm & Tổng hợp dữ liệu (groupby().agg().reset_index())",
                  signature:
                        'df.groupby("col", observed=True).agg(ten_moi=("x", "fn")).reset_index() | df.groupby("col", as_index=False)...',
                  meaning: '`groupby` thực hiện quy trình 3 bước **Split – Apply – Combine** (Tách nhóm – Tính toán – Gộp bảng):\n1. **`df.groupby("edu")`**: tách các hàng có cùng giá trị `"edu"` vào từng nhóm (nếu cột nhóm là `Categorical`, tham số **`observed=True`** chỉ giữ các hạng mục thực sự có mặt trong dữ liệu thay vì liệt kê cả hạng mục rỗng — trên Pandas 3.x đây là mặc định, còn Pandas 2.x mặc định `False`).\n2. **`.agg(n=("pay", "size"), med=("pay", "median"))`**: tính toán thống kê trên từng nhóm và đặt luôn tên cột kết quả rõ nghĩa (`"size"` đếm mọi dòng kể cả `NaN`, `"count"` chỉ đếm ô không thiếu).\n3. **`.reset_index()`** (hoặc truyền **`as_index=False`** ngay trong `groupby`): mặc định khóa nhóm bị đưa lên làm `Index`; gọi `.reset_index()` để trả nó về cột bình thường.',
                  why: "Tổng hợp số lượng mẫu và thu nhập trung vị theo từng trình độ học vấn hoặc vùng miền chỉ trong 1 câu lệnh.",
                  dataMechanism:
                        'Nhóm `"A"` có 1 dòng `[40]` → `n_all=1, n_valid=1, med=40.0`; nhóm `"B"` có 3 dòng `[60, 80, None]` → `"size"` đếm cả ô `NaN` ra `n_all=3`, `"count"` bỏ qua `NaN` ra `n_valid=2`, còn `"median"` tự bỏ qua `NaN` tính `(60+80)/2 = 70.0`.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"edu": ["B", "A", "B", "B"], "pay": [60, 40, 80, None]})\nsummary = df.groupby("edu").agg(n_all=("pay", "size"), n_valid=("pay", "count"), med=("pay", "median")).reset_index()\nprint(summary)',
                  exampleOutput:
                        "  edu  n_all  n_valid   med\n0   A      1        1  40.0\n1   B      3        2  70.0",
                  beginnerGotcha:
                        'Quên `.reset_index()` sau `.groupby(...).agg(...)` khiến cột nhóm nằm ở `Index` nên bạn không thể truy xuất `summary["edu"]` như cột thông thường.',
                  realWorldLink:
                        "Tổng hợp thu nhập trung vị theo từng nhóm học vấn trong dữ liệu thực tế.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [15] }],
            },
            {
                  id: "u-4-3-2b",
                  unitCode: "4.3.2",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xếp hạng & Nhãn cực trị (.sort_values(), .nlargest(), .idxmin() / .idxmax())",
                  signature:
                        "s.sort_values(ascending=False) | s.nlargest(k) | s.nsmallest(k) | s.idxmin() | s.idxmax()",
                  meaning: "Các thao tác sắp xếp và tìm cực trị trên `Series` / `DataFrame`:\n- **`.sort_values(ascending=False)`**: sắp xếp các hàng theo thứ tự giá trị giảm dần (mặc định `ascending=True` là tăng dần).\n- **`.nlargest(k)` / `.nsmallest(k)`**: lấy nhanh `k` phần tử có giá trị lớn nhất / nhỏ nhất kèm đúng nhãn `Index` của chúng (nhanh hơn sắp xếp toàn bộ bảng rồi cắt `.head(k)`).\n- **`.idxmin()` / `.idxmax()`**: trả về **nhãn `Index`** của phần tử nhỏ nhất / lớn nhất (không phải giá trị min/max và cũng không phải vị trí `0..N-1`).",
                  why: "Xếp hạng Top-10 đặc trưng quan trọng nhất và tìm ra ngay tên mô hình hay số fold đạt sai số thấp nhất.",
                  dataMechanism:
                        "Trên `s = Series([0.5, 0.2, 0.8], index=[10, 20, 30])`: `.sort_values(ascending=False)` xếp Index thành `[30, 10, 20]`; `.nlargest(2)` lấy `[0.8, 0.5]`, `.nsmallest(2)` lấy `[0.2, 0.5]`; còn **`s.idxmin()` trả về nhãn Index `20`** (không phải giá trị `0.2` hay vị trí `1`).",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([0.5, 0.2, 0.8], index=[10, 20, 30])\nprint("sorted idx:", s.sort_values(ascending=False).index.tolist())\nprint("top2:", s.nlargest(2).tolist(), "bot2:", s.nsmallest(2).tolist())\nprint("idxmin:", s.idxmin(), "idxmax:", s.idxmax())',
                  exampleOutput:
                        "sorted idx: [30, 10, 20]\ntop2: [0.8, 0.5] bot2: [0.2, 0.5]\nidxmin: 20 idxmax: 30",
                  beginnerGotcha:
                        "Rất dễ nhầm `.idxmin()` với `.min()` (trả về giá trị `0.2`) hoặc `np.argmin()` (trả về vị trí `1`). Luôn nhớ `idx` là viết tắt của **Index label**!",
                  realWorldLink:
                        "Tìm các giá trị đứng đầu, sắp xếp nhóm và xác định nhãn ứng với giá trị cực tiểu trong dữ liệu thực tế.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [38] },
                        { nbId: "urbansound8k_cnn", cells: [6, 28] },
                  ],
            },
            {
                  id: "u-4-3-2c",
                  unitCode: "4.3.3",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Đếm tần suất & Khớp bộ nhãn với .value_counts() & .reindex()",
                  signature:
                        "s.value_counts(normalize=False, dropna=True) | s.reindex(keys, fill_value=0)",
                  meaning: "- **`.value_counts()`**: đếm số lần xuất hiện của từng giá trị trong `Series` và trả về một `Series` mới có **`Index` chính là các giá trị đó** (xếp từ phổ biến nhất xuống). Truyền **`normalize=True`** để đổi sang tỷ lệ phần trăm `0.0..1.0` (tổng bằng `1.0`), và **`dropna=False`** nếu muốn đếm cả số lượng ô `NaN`.\n- **`.reindex(keys, fill_value=0)`**: tận dụng cơ chế Index Alignment để ép `Series` mang đúng danh sách nhãn `keys` mong muốn. Nhãn nào có trong `keys` nhưng **vắng mặt** trong `Series` ban đầu (mặc định thành `NaN`) sẽ được điền thành `0` nhờ `fill_value=0`.",
                  why: "Kiểm tra cân bằng tỷ lệ lớp mục tiêu (gồm cả ô thiếu nếu có) và bảo đảm bảng thống kê luôn đủ mọi nhãn `[0, 1, 2]` ngay cả trên một tập mẫu nhỏ bị thiếu hẳn 1 lớp.",
                  dataMechanism:
                        "`pd.Series([0, 0, 1]).value_counts()` chỉ trả ra 2 khóa `{0: 2, 1: 1}`; `normalize=True` chia tổng `3` thành `{0: 0.6667, 1: 0.3333}`; gọi `.reindex([0, 1, 2], fill_value=0)` bổ sung khóa `2` với giá trị `0`.",
                  exampleFromNotebook:
                        'import pandas as pd\ny = pd.Series([0, 0, 1])\nraw_counts = y.value_counts()\nproportions = y.value_counts(normalize=True)\nfull_counts = raw_counts.reindex([0, 1, 2], fill_value=0)\nprint("raw:\\n" + str(raw_counts))\nprint("proportions:", proportions.tolist())\nprint("reindexed:\\n" + str(full_counts))',
                  exampleOutput:
                        "raw:\n0    2\n1    1\nName: count, dtype: int64\nproportions: [0.6666666666666666, 0.3333333333333333]\nreindexed:\n0    2\n1    1\n2    0\nName: count, dtype: int64",
                  beginnerGotcha:
                        "Nhầm `.reindex()` với `.reset_index()`: `.reset_index()` xóa/đổi Index về `0..N-1`, còn `.reindex(keys)` ép `Series`/`DataFrame` căn chỉnh theo một bộ nhãn `keys` cụ thể.",
                  realWorldLink:
                        "Kiểm tra tỷ lệ lớp và bổ sung các nhãn vắng mặt trong tập huấn luyện thực tế.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
            },
            {
                  id: "u-4-3-2d",
                  unitCode: "4.3.4",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xuất bảng ra tệp CSV sạch (df.to_csv(..., index=False))",
                  signature: "df.to_csv(path, index=False)",
                  meaning: "**`df.to_csv(path, index=False)`** lưu `DataFrame` thành tệp CSV trên đĩa. Mặc định `index=True`, nghĩa là Pandas xuất luôn cả cột `Index` (`0, 1, 2...`) không có tiêu đề vào đầu mỗi dòng CSV.\n\nKhi `Index` chỉ là số đếm thứ tự `0..N-1` không mang ý nghĩa nghiệp vụ, hãy luôn truyền **`index=False`** để chỉ xuất các cột dữ liệu thực.",
                  why: "Lưu kết quả tiền xử lý hoặc bảng báo cáo ra CSV sạch sẽ, đọc lại bằng `pd.read_csv()` không bị đẻ thêm cột rác.",
                  dataMechanism:
                        'Thiếu `index=False`, CSV tạo cột đầu không tên khiến `pd.read_csv()` đọc lại sinh cột `"Unnamed: 0"`; có `index=False`, danh sách cột sạch là `["edu", "med"]`.',
                  exampleFromNotebook:
                        'import io, pandas as pd\ndf = pd.DataFrame({"edu": ["A", "B"], "med": [40.0, 70.0]})\nbad_csv = df.to_csv()\nclean_csv = df.to_csv(index=False)\nprint("bad cols:", pd.read_csv(io.StringIO(bad_csv)).columns.tolist())\nprint("clean cols:", pd.read_csv(io.StringIO(clean_csv)).columns.tolist())',
                  exampleOutput:
                        "bad cols: ['Unnamed: 0', 'edu', 'med']\nclean cols: ['edu', 'med']",
                  beginnerGotcha:
                        'Quên `index=False` khi xuất CSV làm lần sau đọc lại bằng `pd.read_csv()` xuất hiện thêm cột rác `"Unnamed: 0"`!',
                  realWorldLink:
                        "Xuất các bảng ánh xạ đã xử lý thành CSV mà không thêm cột Index ngoài ý muốn.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [18, 19] },
                  ],
            },
            {
                  id: "u-4-3-1",
                  unitCode: "4.3.5",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Ánh xạ theo Từ điển: Series.map(dict) vs .replace(dict)",
                  signature: "s.map(d) vs s.replace(d)",
                  meaning: "Khi cần đổi mã số trong cột `Series` sang nhãn chữ theo một từ điển `dict` tra cứu, hai phương thức này khác nhau ở cách xử lý **giá trị không khớp khóa**:\n- **`s.map(dict)`**: tra cứu toàn bộ cột trong `dict`; giá trị nào **không có khóa trong `dict` sẽ biến thành `NaN`**.\n- **`s.replace(dict)`**: chỉ thay những giá trị khớp khóa trong `dict`, còn giá trị không khớp được **giữ nguyên**.",
                  why: "Giải mã cột mã số sang tên văn bản dễ đọc (như mã học vấn → tên bằng cấp) hoặc chuẩn hóa một vài giá trị ngoại lệ mà không làm mất phần còn lại.",
                  dataMechanism:
                        '`Series([1, 2, 99])` với `{1: "Nam", 2: "Nu"}`: `.map()` không tìm thấy `99` nên biến thành `nan` → `["Nam", "Nu", nan]`; `.replace()` giữ nguyên `99` → `["Nam", "Nu", 99]`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([1, 2, 99])\nd = {1: "Nam", 2: "Nu"}\nprint("map:", s.map(d).tolist())\nprint("replace:", s.replace(d).tolist())',
                  exampleOutput:
                        "map: ['Nam', 'Nu', nan]\nreplace: ['Nam', 'Nu', 99]",
                  beginnerGotcha:
                        'Trong Python, `16.0 == 16` nên khóa float `16.0` vẫn khớp key int `16` trong `.map()`; nhưng chuỗi `"16"` thì **không khớp** số `16` và sẽ hóa thành `NaN`! Hãy chuẩn hóa kiểu dữ liệu của khóa trước khi `.map()`.',
                  realWorldLink:
                        "Ánh xạ các mã học vấn sang nhãn dễ đọc trong dữ liệu thực tế.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [15] }],
            },
            {
                  id: "u-4-3-1b",
                  unitCode: "4.3.6",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Đặt cột làm Index để tạo bảng tra cứu (.set_index())",
                  signature: 'table.set_index("raw")["group"]',
                  meaning: 'Dùng **`.set_index("col")`** để chuyển cột khóa của bảng tra cứu thành `Index`. Chọn cột giá trị còn lại để tạo `Series` ánh xạ, chẳng hạn `lookup = table.set_index("raw")["group"]`, rồi truyền `lookup` vào `.map(lookup)`.',
                  why: "Tạo bảng tra cứu từ một DataFrame phụ để đổi mã trong cột chính thành nhãn dễ đọc bằng `.map()`.",
                  dataMechanism:
                        '`tbl.set_index("raw")["grp"]` biến cột `"raw"` (`[101, 102]`) thành `Index` cho `Series` `"grp"`, giúp `df["job"].map(lookup)` tra thẳng theo Index của `lookup`.',
                  exampleFromNotebook:
                        'import pandas as pd\ntbl = pd.DataFrame({"raw": [101, 102], "grp": ["IT", "HR"]})\nlookup = tbl.set_index("raw")["grp"]\ndf = pd.DataFrame({"job": [101, 102]})\ndf["grp"] = df["job"].map(lookup)\nprint(df)',
                  exampleOutput: "   job grp\n0  101  IT\n1  102  HR",
                  beginnerGotcha:
                        "`.set_index()` trả về bảng mới; hãy gán lại kết quả nếu muốn giữ bảng đã đổi Index. Các khóa tra cứu cần duy nhất để `.map(lookup)` xác định được một giá trị tương ứng.",
                  realWorldLink:
                        "Tạo một Series tra cứu từ bảng mã nhóm để ánh xạ các giá trị thực tế.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [23] }],
            },
            {
                  id: "u-4-3-1c",
                  unitCode: "4.3.7",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Áp dụng hàm tùy biến với .apply()",
                  signature: "s.apply(fn) | df.apply(fn, axis=0 | 1)",
                  meaning: "Khi phép biến đổi quá đặc thù để dùng `+`, `*` hay `.map(dict)` (vd logic rẽ nhánh nhiều điều kiện hoặc gọi một hàm thư viện lên từng cột), bạn dùng **`.apply(fn)`**:\n- Trên **`Series`**: `s.apply(fn)` gọi hàm `fn(x)` lần lượt lên từng phần tử.\n- Trên **`DataFrame`**: `df.apply(fn, axis=0)` truyền **từng cột** vào `fn` (mặc định), còn `axis=1` truyền **từng hàng** vào `fn`.",
                  why: "Đóng gói quy tắc nghiệp vụ phức tạp hoặc áp một hàm xử lý (như `pd.to_numeric`) đồng loạt qua nhiều cột chỉ bằng 1 dòng.",
                  dataMechanism:
                        "`s.apply(lambda age: ...)` chạy từng phần tử qua logic rẽ nhánh Python; `df.apply(pd.to_numeric)` (mặc định `axis=0`) lần lượt chuyển từng cột chuỗi `'a'`, `'b'` thành `int64`; còn `num_df.apply(..., axis=1)` nhận từng hàng `r` để tính tổng ngang `r['a'] + r['b']` (`[11, 22]`).",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([15, 45, 70])\nlabel = s.apply(lambda age: "Tre" if age < 18 else ("Cao tuoi" if age >= 60 else "Lao dong"))\nprint("series apply:", label.tolist())\ndf = pd.DataFrame({"a": ["1", "2"], "b": ["10", "20"]})\nnum_df = df.apply(pd.to_numeric)\nrow_sum = num_df.apply(lambda r: r["a"] + r["b"], axis=1)\nprint("dtypes:\\n" + str(num_df.dtypes))\nprint("row sum:", row_sum.tolist())',
                  exampleOutput:
                        "series apply: ['Tre', 'Lao dong', 'Cao tuoi']\ndtypes:\na    int64\nb    int64\ndtype: object\nrow sum: [11, 22]",
                  beginnerGotcha:
                        "Với phép tính đơn giản trên cả `Series` như nhân mỗi giá trị với `10`, dùng phép toán vector hóa `s * 10` thay vì `s.apply(lambda x: x * 10)`. Gọi hàm Python riêng cho từng giá trị thường kém hiệu quả hơn, nhưng mức chênh lệch tùy phép tính và dữ liệu.",
                  realWorldLink:
                        "Một số cột số trong dữ liệu thực tế được chuyển kiểu đồng loạt trước khi tạo biến mới.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [21] }],
            },
            {
                  id: "u-4-3-1d",
                  unitCode: "4.3.8",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Mã hóa One-Hot Encoding với pd.get_dummies()",
                  signature: "pd.get_dummies(df, columns=[...], dtype=int)",
                  meaning: 'Thuật toán toán học không thể nhân/cộng trực tiếp chữ `"cat"`, `"dog"`, nhưng nếu gán bừa `cat=1, dog=2, bird=3` thì mô hình sẽ hiểu nhầm `bird > dog > cat`.\n\n**One-Hot Encoding** giải quyết bằng cách tách cột phân loại có `K` giá trị phân biệt thành `K` cột nhị phân độc lập (giá trị `1`/`0` hoặc `True`/`False` cho biết mẫu có thuộc nhãn đó không). Hàm **`pd.get_dummies(df, columns=[...])`** thực hiện bước này tự động.',
                  why: "Biến nhanh cột phân loại không có thứ tự (giới tính, vùng miền, lớp âm thanh) thành dạng số hợp lệ để khám phá tương quan hoặc huấn luyện mô hình.",
                  dataMechanism:
                        'Từ cột `"cls"` gồm `["cat", "dog", "cat"]`, `pd.get_dummies` xóa cột `"cls"` và thay bằng 2 cột `cls_cat`, `cls_dog` (mặc định Pandas 2+/3.x mang kiểu `bool`; truyền `dtype=int` để ra `1`/`0`).',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"id": [1, 2, 3], "cls": ["cat", "dog", "cat"]})\nohe_bool = pd.get_dummies(df, columns=["cls"])\nohe_int = pd.get_dummies(df, columns=["cls"], dtype=int)\nprint("bool dtypes:\\n" + str(ohe_bool.dtypes))\nprint("ohe int:\\n" + str(ohe_int))',
                  exampleOutput:
                        "bool dtypes:\nid         int64\ncls_cat     bool\ncls_dog     bool\ndtype: object\nohe int:\n   id  cls_cat  cls_dog\n0   1        1        0\n1   2        0        1\n2   3        1        0",
                  beginnerGotcha:
                        "Không truyền cột có hàng nghìn giá trị riêng lẻ (như `user_id` hay mã bưu chính) vào `pd.get_dummies()` vì sẽ sinh ra hàng nghìn cột và tốn nhiều RAM.",
                  advancedNote:
                        "Khi mã hóa dữ liệu đã chia `train/test`, `OneHotEncoder(handle_unknown='ignore')` của Scikit-learn có thể giữ bộ cột nhất quán và xử lý nhãn chưa gặp.",
                  realWorldLink:
                        "Nền tảng trực quan cho khái niệm One-Hot Encoding trước khi học `OneHotEncoder` ở Stage 6.",
            },
            {
                  id: "u-4-3-3",
                  unitCode: "4.3.9",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "MultiIndex: Đọc chỉ mục đa tầng & Xoay chiều (.unstack() vs .stack())",
                  signature: "s.unstack(fill_value=0) | wide.stack()",
                  meaning: 'Khi gom nhóm theo từ 2 cột trở lên (`df.groupby(["sex", "edu"])["pay"].median()`), mỗi hàng không còn gắn 1 nhãn đơn nữa mà gắn một **cặp nhãn dạng tuple** như `(1, 16)`, `(1, 21)`, `(2, 16)`. Đó là **`MultiIndex`** (Index đa tầng: tầng ngoài `sex`, tầng trong `edu`).\n\nCặp phương thức xoay chiều ngược nhau:\n- **`.unstack()`**: bẻ tầng Index trong cùng (`edu`) lên làm **các cột ngang** để biến Series dài thành bảng chéo 2D dễ đọc.\n- **`.stack()`**: gập ngược các cột ngang xuống trở lại thành tầng Index hàng.',
                  why: "Biến kết quả `groupby` nhiều cột thành ma trận đối chiếu 2 chiều gọn gàng để nhìn nhanh sự khác biệt giữa các nhóm.",
                  dataMechanism:
                        "`s` có 3 cặp `(1, 16)`, `(1, 21)`, `(2, 16)` → `s.unstack(fill_value=0)` tạo bảng 2×2 và điền `0.0` vào ô khuyết `(2, 21)`. Vì ô `(2, 21)` đã bị điền số `0.0`, gọi `.stack()` lại sẽ ra **4 mục** thay vì 3 mục gốc.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"sex": [1, 1, 2], "edu": [16, 21, 16], "pay": [40, 80, 50]})\ns = df.groupby(["sex", "edu"])["pay"].median()\nprint("multiindex keys:", s.index.tolist())\nwide = s.unstack(fill_value=0)\nprint(wide)\nprint("restack len:", len(wide.stack()))',
                  exampleOutput:
                        "multiindex keys: [(1, 16), (1, 21), (2, 16)]\nedu    16    21\nsex            \n1    40.0  80.0\n2    50.0   0.0\nrestack len: 4",
                  beginnerGotcha:
                        "Mặc định `.unstack()` điền **`NaN`** cho tổ hợp thiếu; truyền `fill_value=0` chỉ hợp lý khi `0` mang nghĩa không có dữ liệu, vì nó khiến bạn không còn phân biệt được tổ hợp thiếu với giá trị đo bằng `0` (làm `.stack()` sau đó không khôi phục y nguyên bảng gốc).",
                  realWorldLink:
                        "Nền tảng Pandas Intermediate xử lý mọi đầu ra `groupby` nhiều cột.",
            },
            {
                  id: "u-4-3-3b",
                  unitCode: "4.3.10",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Truy xuất & Đổi tầng MultiIndex (.xs() & .swaplevel())",
                  signature:
                        "s.xs(key, level=...) | s.swaplevel().sort_index()",
                  meaning: "Với `MultiIndex` 2 tầng `('sex', 'edu')`, bạn dùng `s.loc[1]` để lấy tầng ngoài (`sex=1`) rất dễ, nhưng không thể viết `s.loc[16]` để lọc trực tiếp tầng trong (`edu=16`). Hai công cụ xử lý vấn đề này là:\n- **`.xs(key, level=...)`** (cross-section): rút thẳng lát cắt tại giá trị `key` thuộc bất kỳ tầng `level` nào mà không cần gõ tầng ngoài.\n- **`.swaplevel()`**: hoán đổi thứ tự 2 tầng Index cho nhau (đưa `edu` ra tầng ngoài, `sex` vào tầng trong).\n- **`.sort_index()`**: sắp xếp các nhãn theo thứ tự Index hiện tại.",
                  why: "Lọc nhanh theo một nhánh tầng trong của bảng đa tầng mà không phải phá cấu trúc `MultiIndex` bằng `.reset_index()`.",
                  dataMechanism:
                        "`s.loc[1]` rút nhánh tầng ngoài `sex=1` (`edu` `16, 21`); `s.xs(16, level='edu')` rút lát cắt tầng trong `edu=16` còn lại Index `sex` (`1: 40.0, 2: 50.0`); `s.swaplevel().sort_index()` đổi cặp `(sex, edu)` thành `(edu, sex)` đã sắp xếp.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"sex": [1, 1, 2], "edu": [16, 21, 16], "pay": [40, 80, 50]})\ns = df.groupby(["sex", "edu"])["pay"].median()\nprint("loc[1]:\\n" + str(s.loc[1]))\nprint("xs edu=16:\\n" + str(s.xs(16, level="edu")))\nswapped = s.swaplevel().sort_index()\nprint("swapped keys:", swapped.index.tolist())',
                  exampleOutput:
                        "loc[1]:\nedu\n16    40.0\n21    80.0\nName: pay, dtype: float64\nxs edu=16:\nsex\n1    40.0\n2    50.0\nName: pay, dtype: float64\nswapped keys: [(16, 1), (16, 2), (21, 1)]",
                  beginnerGotcha:
                        "Sau `.swaplevel()`, thứ tự các khóa Index có thể bị xáo trộn — nên nối thêm **`.sort_index()`** để MultiIndex được sắp xếp gọn gàng trước khi cắt lát `.loc[...]`.",
                  realWorldLink:
                        "Kỹ năng thao tác bảng đa tầng từ `groupby` nhiều cột hoặc `pivot_table` đa cấp.",
            },
            {
                  id: "u-4-3-4b",
                  unitCode: "4.3b.1",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Ghép bảng theo khóa (pd.merge và validate)",
                  signature:
                        'pd.merge(left, right, on="id", how="left"|"inner"|"outer", validate="one_to_one"|"many_to_one")',
                  meaning: 'Khi thông tin cùng một đối tượng nằm ở hai bảng, **`pd.merge(left, right, on="id", how=...)`** tìm các hàng có cùng khóa `id` rồi ghép cột của chúng. `how="inner"` giữ khóa chung, `"left"` giữ mọi hàng bên trái, còn `"outer"` giữ khóa từ cả hai bảng.\n- **`validate=...`** kiểm tra quan hệ khóa dự kiến, ví dụ `"one_to_one"` yêu cầu khóa duy nhất ở cả hai bên; sai giả định sẽ báo lỗi thay vì âm thầm nhân hàng.',
                  why: "Kết hợp bảng thông tin theo mã định danh và phát hiện khóa trùng có thể làm số hàng tăng bất ngờ.",
                  dataMechanism:
                        '`merge(..., on="id", how="left", validate="one_to_one")` ghép thông tin cho các khóa khớp, giữ cả hàng bên trái không có đối tác và điền `NaN` ở cột phải.',
                  exampleFromNotebook:
                        'import pandas as pd\nleft = pd.DataFrame({"id": [1, 2], "score": [10, 20]})\nright = pd.DataFrame({"id": [1, 3], "tag": ["ok", "new"]})\njoined = pd.merge(left, right, on="id", how="left", validate="one_to_one")\nprint(joined)',
                  exampleOutput:
                        "   id  score  tag\n0   1     10   ok\n1   2     20  NaN",
                  beginnerGotcha:
                        "Nếu khóa bị lặp ở cả hai bảng, phép ghép có thể tạo nhiều tổ hợp cho cùng một khóa và làm số hàng phình lên; dùng `validate` để kiểm tra giả định về quan hệ khóa.",
                  realWorldLink:
                        "Ghép bảng thông tin phụ theo mã định danh trong một quy trình phân tích thực tế.",
            },
            {
                  id: "u-4-3-4f",
                  unitCode: "4.3b.2",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "core",
                  term: "Xếp chồng bảng theo hàng hoặc cột (pd.concat)",
                  signature: "pd.concat([a, b], axis=0 | 1, ignore_index=...)",
                  meaning: "Dùng **`pd.concat([a, b])`** để ghép các bảng theo trục đã chọn:\n- **`axis=0`** xếp thêm hàng; `ignore_index=True` tạo lại Index liên tục cho kết quả.\n- **`axis=1`** ghép thêm cột và căn chỉnh hàng theo nhãn `Index`; nhãn chỉ có ở một bảng sẽ tạo ô thiếu `NaN`.",
                  why: "Gộp các mảnh dữ liệu cùng cấu trúc hoặc ghép các cột đã có chung nhãn hàng.",
                  dataMechanism:
                        "Trục 0 nối hai bảng có cùng cột thành các hàng liên tiếp. Trục 1 ghép cột theo Index, vì vậy các nhãn không khớp nhận `NaN`.",
                  exampleFromNotebook:
                        'import pandas as pd\na = pd.DataFrame({"id": [1], "score": [10]})\nb = pd.DataFrame({"id": [2], "score": [20]})\nrows = pd.concat([a, b], axis=0, ignore_index=True)\nleft = pd.DataFrame({"name": ["An", "Binh"]}, index=["u1", "u2"])\nright = pd.DataFrame({"passed": [True, False]}, index=["u2", "u3"])\ncols = pd.concat([left, right], axis=1)\nprint("rows:\\n" + str(rows))\nprint("columns:\\n" + str(cols))',
                  exampleOutput:
                        "rows:\n   id  score\n0   1     10\n1   2     20\ncolumns:\n    name passed\nu1    An    NaN\nu2  Binh   True\nu3   NaN  False",
                  beginnerGotcha:
                        "Với `axis=1`, `concat` căn theo nhãn Index chứ không dò cột khóa như `merge`; hai bảng có cùng số hàng nhưng Index khác nhau vẫn có thể sinh `NaN`.",
                  realWorldLink:
                        "Nối các phần dữ liệu cùng cấu trúc hoặc ghép cột được tính từ những bảng có chung nhãn hàng.",
            },
            {
                  id: "u-4-3-4",
                  unitCode: "4.3b.3",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Tổng hợp bảng chéo 2D (pd.pivot_table & pd.crosstab)",
                  signature:
                        'pd.pivot_table(df, index=..., columns=..., values=..., aggfunc="mean", fill_value=0) | pd.crosstab(s1, s2)',
                  meaning: "Dữ liệu **dạng dài (long-form)** đặt mỗi quan sát ở một hàng; còn **bảng tổng hợp 2D (wide-form)** trải một biến theo hàng và một biến theo cột để đối chiếu trực quan:\n- **`pd.pivot_table(df, index=..., columns=..., values=..., aggfunc=..., fill_value=0)`**: xoay bảng dài thành bảng 2D và tự gộp nhiều dòng trùng cặp `(index, columns)` bằng hàm `aggfunc` (như `'mean'`, `'sum'`, `'median'`). Mặc định tổ hợp khuyết sẽ hiện `NaN`; truyền `fill_value=0` để điền `0` vào các ô không có dữ liệu đó.\n- **`pd.crosstab(s1, s2)`**: bảng tần suất chéo chuyên **đếm số lần xuất hiện** của từng cặp giá trị `(s1, s2)` mà không cần cột `values`.",
                  why: "Tóm tắt mối quan hệ giữa 2 biến phân loại (tần suất chéo hoặc giá trị trung bình theo từng ô giao nhau) nhanh như Pivot Table trong Excel.",
                  dataMechanism:
                        "`pivot_table` tính `aggfunc` trên cột số `values` tại mỗi ô `(grp, cls)`; `crosstab` đếm số dòng rơi vào từng cặp `(grp, cls)`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"grp": ["A", "A", "B"], "cls": ["X", "Y", "X"], "v": [10, 20, 30]})\npt = pd.pivot_table(df, index="grp", columns="cls", values="v", aggfunc="mean", fill_value=0)\nprint("pivot:\\n", pt)\nprint("crosstab:\\n", pd.crosstab(df["grp"], df["cls"]))',
                  exampleOutput:
                        "pivot:\n cls     X     Y\ngrp            \nA    10.0  20.0\nB    30.0   0.0\ncrosstab:\n cls  X  Y\ngrp      \nA    1  1\nB    1  0",
                  beginnerGotcha:
                        "`fill_value=0` chỉ phù hợp khi `0` thật sự biểu thị giá trị muốn dùng cho ô không có dữ liệu; nếu không, giữ `NaN` để phân biệt ô trống với số đo bằng `0`.",
                  advancedNote:
                        "`df.pivot(...)` không gộp các dòng trùng cặp chỉ mục-cột; nếu cần tổng hợp chúng, dùng `pd.pivot_table(..., aggfunc=...)`.",
                  realWorldLink:
                        "Phân tích bảng chéo đa biến và khám phá tương quan phân bố nhãn.",
            },
            {
                  id: "u-4-3-4c",
                  unitCode: "4.3b.4",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Đổi dáng bảng rộng ↔ dài & Chuyển vị (pd.melt & df.T)",
                  signature: "pd.melt(df, id_vars=[...]) | df.T",
                  meaning: "- **`pd.melt(df, id_vars=[...])`**: chuyển bảng rộng thành bảng dài, giữ các cột định danh trong `id_vars` và gộp các cột còn lại thành hai cột (`variable` và `value`). Có thể chọn cột cần gộp bằng `value_vars` hoặc đổi tên hai cột kết quả bằng `var_name` và `value_name`.\n- **`df.T`** (Transpose): chuyển vị toàn bộ bảng, đổi hàng thành cột và cột thành hàng.",
                  why: "Chuyển bảng rộng từ báo cáo Excel thành dạng dài để vẽ biểu đồ, và xoay bảng chỉ số đánh giá mô hình (`classification_report`) cho dễ đọc theo từng lớp.",
                  dataMechanism:
                        "`pd.melt` biến 2 cột `['X', 'Y']` thành 4 hàng dài mang nhãn `'X'`, `'Y'` trong cột `cls`; `report.T` hoán đổi tên cột `cls0, cls1` xuống làm hàng.",
                  exampleFromNotebook:
                        'import pandas as pd\nwide = pd.DataFrame({"grp": ["A", "B"], "X": [10, 30], "Y": [20, 0]})\nlong_df = pd.melt(wide, id_vars=["grp"], var_name="cls", value_name="v")\nprint("melt:\\n" + str(long_df))\nreport = pd.DataFrame({"cls0": {"f1": 0.85}, "cls1": {"f1": 0.91}})\nprint("T:\\n" + str(report.T))',
                  exampleOutput:
                        "melt:\n  grp cls   v\n0   A   X  10\n1   B   X  30\n2   A   Y  20\n3   B   Y   0\nT:\n        f1\ncls0  0.85\ncls1  0.91",
                  beginnerGotcha:
                        "Nếu chỉ truyền `id_vars`, `pd.melt` sẽ gộp mọi cột còn lại; dùng `value_vars` khi chỉ muốn chuyển một số cột. `melt` và `.T` thay đổi cấu trúc theo hai cách khác nhau.",
                  advancedNote:
                        "`melt` không phải lúc nào cũng đảo ngược chính xác bằng pivot: khi có nhiều dòng cho cùng cặp khóa, cần tổng hợp hoặc giữ thêm định danh để phân biệt chúng.",
                  realWorldLink:
                        "Đưa báo cáo phân loại về dạng mỗi lớp một hàng để đọc và trực quan hóa dễ hơn.",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [37] }],
            },
            {
                  id: "u-4-3-4d",
                  unitCode: "4.3b.5",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Duyệt từng dòng hiệu năng cao với df.itertuples()",
                  signature: "for row in df.itertuples(index=False): ...",
                  meaning: "Ưu tiên phép toán vector hóa khi có thể. Nếu một tác vụ cần xử lý từng hàng riêng (chẳng hạn I/O theo từng dòng), **`df.itertuples(index=False)`** tạo các tuple nhẹ để đọc giá trị qua tên trường như `row.file`. So với `iterrows()`, cách này thường giảm chi phí tạo một `Series` cho mỗi hàng, nhưng tốc độ thực tế phụ thuộc vào tác vụ và dữ liệu.",
                  why: "Duyệt hàng nghìn dòng metadata để tải tệp âm thanh/ảnh hoặc ghi log mà không làm chậm chương trình.",
                  dataMechanism:
                        "`itertuples(index=False)` bỏ qua cột `Index` (giúp giảm 1 phần tử thừa trong tuple) và phát từng dòng `Pandas(file='a.wav', fold=1)` để truy cập `row.file`, `row.fold`.",
                  exampleFromNotebook:
                        'import pandas as pd\nmeta = pd.DataFrame({"file": ["a.wav", "b.wav"], "fold": [1, 2]})\nfor row in meta.itertuples(index=False):\n    print(row.file, "-> fold", row.fold)',
                  exampleOutput: "a.wav -> fold 1\nb.wav -> fold 2",
                  beginnerGotcha:
                        "Nếu tên cột có **khoảng trắng**, ký tự đặc biệt hoặc bắt đầu bằng số (vd `'file name'`), `namedtuple` không đặt tên thuộc tính hợp lệ được nên tự đổi thành `_1`, `_2`... Ngoài ra, không sửa giá trị trên `row` vì `tuple` là bất biến (immutable).",
                  realWorldLink:
                        "Duyệt từng hàng metadata âm thanh khi cần nạp và xử lý các tệp riêng lẻ.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [13, 16] },
                  ],
            },
            {
                  id: "u-4-3-5",
                  unitCode: "4.3b.6",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Pipeline Bảng Sạch với .assign() & .pipe()",
                  signature:
                        'df.assign(new_col=lambda d: d["a"] * d["b"]).pipe(custom_fn, threshold=10)',
                  meaning: "**Method chaining** nối các bước biến đổi thành một luồng dễ đọc mà không cần đặt tên biến trung gian cho từng bước:\n- **`.assign(new_col=lambda d: ...)`**: trả về `DataFrame` mới có thêm hoặc cập nhật cột `new_col`, không sửa bảng gốc. `d` là bảng đang chạy qua bước này.\n- **`.pipe(fn, ...)`**: chuyển `DataFrame` hiện tại vào tham số đầu tiên của hàm `fn(df, ...)`.\n\nCác phương thức này tự trả về bảng mới; method chaining không tự ngăn mọi cảnh báo hoặc lỗi gán dữ liệu.",
                  why: "Viết các bước biến đổi bảng rõ ràng; dùng phương thức trả về bảng mới giúp tránh một số tình huống gán lồng, nhưng không thay thế việc chọn đúng cách cập nhật dữ liệu.",
                  dataMechanism:
                        "`.assign(pay=...)` tạo bảng mới có thêm cột `'pay'`, rồi `.pipe(keep_min, col='pay', val=500)` gọi `keep_min(bảng_mới, col='pay', val=500)` để lọc giữ dòng có `pay >= 500`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndef keep_min(d, col, val): return d[d[col] >= val]\ndf = pd.DataFrame({"h": [20, 40], "rate": [15, 25]})\nout = df.assign(pay=lambda d: d["h"] * d["rate"]).pipe(keep_min, col="pay", val=500)\nprint(out)',
                  exampleOutput: "    h  rate   pay\n1  40    25  1000",
                  beginnerGotcha:
                        'Bên trong `.assign(a=..., b=df["a"] * 2)`, nếu viết thẳng `df["a"]` thay vì `lambda d: d["a"]`, Python sẽ đọc cột `"a"` từ bảng `df` ban đầu chứ không thấy cột `"a"` vừa tạo ở ngay tham số trước!',
                  realWorldLink:
                        "Chuẩn viết code Pandas Intermediate sạch cho các pipeline tiền xử lý dữ liệu sản xuất.",
            },
            {
                  id: "u-4-3-6",
                  unitCode: "4.3b.7",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Đo & Tối ưu RAM DataFrame (memory_usage, category & downcast)",
                  signature:
                        'df.memory_usage(deep=True).sum() | s.astype("category") | pd.to_numeric(s, downcast="integer" | "float")',
                  meaning: 'Với bảng lớn, có thể ước lượng và giảm bộ nhớ dùng cho cột:\n- **`df.memory_usage(deep=True).sum()`**: ước lượng byte của các cột; `deep=True` tính thêm nội dung của giá trị chuỗi/object. Đây không phải tổng RAM của cả tiến trình Python.\n- **`s.astype("category")`**: lưu các giá trị lặp bằng mã và danh sách nhãn chung; thường có lợi khi số nhãn ít so với số hàng, nhưng có thể tốn thêm bộ nhớ nếu hầu hết giá trị là duy nhất.\n- **`pd.to_numeric(s, downcast="integer"|"float")`**: thử dùng kiểu số nhỏ hơn nếu vẫn chứa được dữ liệu; với số thực, kiểu nhỏ hơn có thể giảm độ chính xác.',
                  why: "Các kiểu dữ liệu phù hợp có thể giảm đáng kể bộ nhớ của bảng lớn và giúp tránh vượt quá RAM khả dụng.",
                  dataMechanism:
                        "Sau khi ép kiểu, cột số có dtype `int8` và `float32`. Có thể ước lượng bộ nhớ trước/sau bằng `memory_usage(deep=True)`, nhưng số byte cụ thể phụ thuộc môi trường nên không in như output cố định.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({\n    "cls": ["dog", "cat", "dog"] * 100,\n    "x": [1, 2, 3] * 100,\n    "f": [1.5, 2.5, 3.5] * 100,\n})\ndf["cls"] = df["cls"].astype("category")\ndf["x"] = pd.to_numeric(df["x"], downcast="integer")\ndf["f"] = pd.to_numeric(df["f"], downcast="float")\nprint("dtypes:", df["x"].dtype, df["f"].dtype)',
                  exampleOutput: "dtypes: int8 float32",
                  beginnerGotcha:
                        "Gọi `df.memory_usage()` thiếu `deep=True` sẽ báo **thấp giả tạo** dung lượng cột chuỗi vì chỉ đếm kích thước con trỏ! Ngược lại, ép cột toàn giá trị duy nhất (như `user_id` riêng lẻ) sang `category` lại **tốn thêm RAM** do phải lưu bảng tra cứu khổng lồ.",
                  realWorldLink:
                        "Tối ưu bộ nhớ khi xử lý bảng dữ liệu khảo sát PUMS hoặc log nhiều triệu bản ghi.",
            },
            {
                  id: "u-4-3-6b",
                  unitCode: "4.3b.8",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Đọc tệp CSV lớn theo từng mảnh (pd.read_csv(..., chunksize=N))",
                  signature: "for part in pd.read_csv(path, chunksize=N): ...",
                  meaning: "Nếu tệp CSV lớn, có thể đọc từng phần thay vì nạp toàn bộ cùng lúc. Truyền **`chunksize=N`** vào `pd.read_csv(...)` để nhận một bộ đọc tuần tự; mỗi lượt lặp tạo một `DataFrame` con gồm tối đa khoảng `N` dòng. Điều này giới hạn kích thước phần đang đọc, nhưng tổng RAM còn phụ thuộc vào dữ liệu và kết quả bạn giữ lại trong chương trình.",
                  why: "Đọc, lọc và tổng hợp tệp CSV nhiều gigabyte trên máy cá nhân mà không bị lỗi `MemoryError`.",
                  dataMechanism:
                        "Tệp 5 dòng dữ liệu với `chunksize=2` nhả ra 3 mảnh `DataFrame` có số dòng lần lượt là `[2, 2, 1]`.",
                  exampleFromNotebook:
                        'import io, pandas as pd\ncsv_data = "a\\n1\\n2\\n3\\n4\\n5"\nchunks = []\nfor part in pd.read_csv(io.StringIO(csv_data), chunksize=2):\n    chunks.append(len(part))\nprint("chunk lengths:", chunks, "total:", sum(chunks))',
                  exampleOutput: "chunk lengths: [2, 2, 1] total: 5",
                  beginnerGotcha:
                        "Khi bật `chunksize=N`, kết quả trả về là đối tượng `TextFileReader` chứ **không phải `DataFrame`** — gọi thẳng `df.head()` hay `df.shape` lên nó sẽ báo `AttributeError`! Bạn phải duyệt qua nó bằng vòng `for` (kết hợp lọc/gom trước khi `pd.concat` nếu cần gộp lại).",
                  realWorldLink:
                        "Xử lý dữ liệu log hoặc CSV hàng chục triệu dòng vượt quá RAM máy cá nhân.",
            },
            {
                  id: "u-4-3-7",
                  unitCode: "4.3b.9",
                  stageOrder: 4,
                  lessonGroup: "4.3b",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  tier: "later",
                  term: "Vẽ nhanh từ Pandas (.plot.bar, .plot.barh(ax=...)) & ax.containers",
                  signature:
                        'ax = df.set_index("name")[cols].plot.bar(...) | s.plot.barh(ax=ax) | ax.containers',
                  meaning: '`Series` và `DataFrame` tích hợp sẵn hàm vẽ Matplotlib qua **`.plot.bar(...)`** (cột đứng) và **`.plot.barh(...)`** (cột ngang): tự lấy `Index` làm nhãn trục, các cột số làm từng nhóm cột và trả về đối tượng `Axes`.\n\nKhi dựng nhiều biểu đồ trong lưới `subplots`, truyền **`ax=axes[...]`** để vẽ vào đúng ô chỉ định và truyền **`rot=0`** để giữ nhãn chữ trên trục ngang nằm thẳng `0°` cho dễ đọc (mặc định `plot.bar` xoay dọc `90°`). Khi vẽ cột nhóm (vd `cv` và `test`), **`ax.containers`** chứa danh sách các `BarContainer` (mỗi chuỗi cột là một container) để duyệt `for c in ax.containers: ax.bar_label(c, fmt="%.2f")` gắn nhãn giá trị lên đỉnh từng cột.',
                  why: "Vẽ nhanh biểu đồ so sánh đa mô hình hoặc Top-10 đặc trưng trực tiếp từ bảng trong 1–2 dòng mà vẫn tùy biến đầy đủ bằng Matplotlib OOP.",
                  dataMechanism:
                        '`df.set_index("model")[["cv", "test"]].plot.bar(ax=axes[0], rot=0)` vẽ 2 chuỗi cột với nhãn nằm ngang (`0°`) tạo ra 2 `BarContainer` trong `ax.containers`; vòng lặp `ax.bar_label(c, fmt="%.2f")` gắn đủ `4` nhãn số lên 4 cột vào `axes[0].texts`; `plot.barh(ax=axes[1])` vẽ cột ngang vào ô thứ hai.',
                  exampleFromNotebook:
                        'import pandas as pd, matplotlib.pyplot as plt\ndf = pd.DataFrame({"model": ["CART", "RF"], "cv": [0.71, 0.74], "test": [0.70, 0.74]})\nfig, axes = plt.subplots(1, 2, figsize=(8, 3))\nax = df.set_index("model")[["cv", "test"]].plot.bar(ax=axes[0], rot=0)\nfor c in ax.containers:\n    ax.bar_label(c, fmt="%.2f")\ndf.set_index("model")["test"].plot.barh(ax=axes[1])\nprint("containers:", len(ax.containers), "label count:", len(axes[0].texts))\nplt.close(fig)',
                  exampleOutput: "containers: 2 label count: 4",
                  beginnerGotcha:
                        "Quên `.set_index(...)` trước khi gọi `.plot.bar()` làm trục hiện số thứ tự `0, 1, 2...` thay vì tên nhóm! Trong lưới `subplots`, quên truyền `ax=axes[...]` khiến Pandas mở hẳn một khung hình mới bên ngoài lưới.",
                  realWorldLink:
                        "So sánh điểm số mô hình và trực quan hóa các đặc trưng quan trọng nhất trong dữ liệu thực tế.",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [34, 38] },
                  ],
            },
      ],
      mcqs: [
            {
                  id: "q-4-1-2-read",
                  notebookId: "urbansound8k",
                  cellIndex: 6,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-1-2"],
                  assesses: ["u-4-1-2"],
                  prompt: "Sau khi đọc một tệp CSV bằng `pd.read_csv(...)`, Pandas trả về kiểu đối tượng nào?",
                  options: [
                        "`DataFrame`",
                        "`Series` duy nhất",
                        "`list` các chuỗi",
                        "Một đối tượng tệp chưa đọc",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`pd.read_csv(...)` phân tích hàng tiêu đề và các dòng CSV thành một `DataFrame` có cột và hàng.",
            },
            {
                  id: "q-4-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-1d"],
                  assesses: ["u-4-1-1d"],
                  prompt: "Kết quả phép cộng hai `Series` có Index lệch nhau bên dưới là gì?",
                  codeSnippet:
                        "import pandas as pd\ns1 = pd.Series([10, 20], index=[0, 1])\ns2 = pd.Series([5, 6], index=[1, 2])\nprint((s1 + s2).tolist())",
                  options: [
                        "[15.0, 26.0]",
                        "[nan, 25.0, nan]",
                        "[10.0, 25.0, 6.0]",
                        "ValueError",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Pandas căn chỉnh theo nhãn Index: chỉ nhãn `1` có mặt ở cả hai (`20 + 5 = 25.0`), nhãn `0` và `2` thiếu một bên nên trở thành `NaN`.",
            },
            {
                  id: "q-4-1-2-a",
                  notebookId: "income_prediction",
                  cellIndex: 18,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-2b"],
                  assesses: ["u-4-1-2b"],
                  prompt: 'Giá trị trả về của `s.nunique()` và `type(s.tolist()).__name__` trên `s = pd.Series(["A", "B", "A", None])` là gì?',
                  options: ["3 list", "2 tuple", "2 list", "4 list"],
                  correctIndex: 2,
                  explanation:
                        'Mặc định `.nunique()` bỏ qua `None`/`NaN` nên còn `2` giá trị phân biệt (`"A"`, `"B"`), và `.tolist()` trả về `list` Python.',
            },
            {
                  id: "q-4-1-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-1-2d"],
                  assesses: ["u-4-1-2d"],
                  prompt: "Khi mới đọc một file CSV lớn, hai lệnh `df.info()` và `df.describe()` khác nhau ở điểm nào?",
                  options: [
                        "`df.info()` liệt kê kiểu dữ liệu và số non-null; `df.describe()` tính thống kê mô tả",
                        "`df.info()` vẽ biểu đồ phân phối; `df.describe()` hiển thị 5 dòng đầu của bảng",
                        "`df.info()` xóa dòng thiếu `NaN`; `df.describe()` tự điền giá trị trung bình",
                        "`df.info()` tính trung vị từng cột; `df.describe()` chỉ trả về kích thước bảng",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`df.info()` cho biết `dtype`, số phần tử `non-null` và bộ nhớ RAM, còn `df.describe()` tóm tắt các chỉ số thống kê (`mean`, `std`, `min`, tứ phân vị, `max`).",
            },
            {
                  id: "q-4-1-3-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-1-3"],
                  assesses: ["u-4-1-3"],
                  prompt: "Trên DataFrame `df` có 10 hàng với Index `0..9`, `len(df.loc[1:4])` và `len(df.iloc[1:4])` bằng bao nhiêu?",
                  options: ["3 và 3", "4 và 4", "3 và 4", "4 và 3"],
                  correctIndex: 3,
                  explanation:
                        "`loc[1:4]` cắt theo nhãn và **bao gồm** cả điểm cuối `4` (`1, 2, 3, 4` → `4` dòng), còn `iloc[1:4]` cắt theo vị trí bỏ điểm cuối `4` (`1, 2, 3` → `3` dòng).",
            },
            {
                  id: "q-4-1-3-b",
                  notebookId: "income_prediction",
                  cellIndex: 6,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-1-3b"],
                  assesses: ["u-4-1-3b"],
                  prompt: 'Trong Pandas 3.x với Copy-on-Write, cách nào cập nhật cột `"tag"` trên `df` gốc mà không phát cảnh báo `ChainedAssignmentError`?',
                  options: [
                        '`df[df["age"] >= 18]["tag"] = 1`',
                        '`df.loc[df["age"] >= 18, "tag"] = 1`',
                        '`df.iloc[df["age"] >= 18]["tag"] = 1`',
                        '`df[["tag"]][df["age"] >= 18] = 1`',
                  ],
                  correctIndex: 1,
                  explanation:
                        'Dùng `df.loc[mask, "tag"] = 1` để cập nhật trực tiếp `df`. Với Copy-on-Write của Pandas 3.x, `df[mask]["tag"] = 1` là gán chuỗi trên đối tượng trung gian; Pandas phát cảnh báo `ChainedAssignmentError` và không cập nhật `df` gốc.',
            },
            {
                  id: "q-4-2-1-a",
                  notebookId: "income_prediction",
                  cellIndex: 7,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-1"],
                  assesses: ["u-4-2-1"],
                  prompt: "Biểu thức lọc Pandas dưới đây bị lỗi `ValueError` hoặc `TypeError` vì lý do nào?",
                  codeSnippet: 'sub = df[df["AGEP"] >= 18 & df["WKHP"] >= 35]',
                  options: [
                        "Thiếu cặp ngoặc tròn `(...)` quanh từng điều kiện nên `&` gắn trước `>=`",
                        'Cột `"AGEP"` và `"WKHP"` không thể so sánh cùng một lúc',
                        "Phải dùng `.loc` thay cho dấu ngoặc vuông khi lọc hai điều kiện",
                        "Cần dùng từ khóa `and` thay cho `&` khi lọc 2 cột Pandas",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Trong Python, toán tử `&` có độ ưu tiên cao hơn `>=`, nên bắt buộc phải viết `(df["AGEP"] >= 18) & (df["WKHP"] >= 35)`.',
            },
            {
                  id: "q-4-2-2-a",
                  notebookId: "income_prediction",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-2-2"],
                  assesses: ["u-4-2-2"],
                  prompt: 'Khi cột `df["SCHL"]` chứa chuỗi `"bad"` lẫn trong các số `"16"`, `"21"`, kết quả của `pd.to_numeric(df["SCHL"], errors="coerce")` là gì?',
                  options: [
                        'Giữ nguyên chuỗi `"bad"` và chỉ ép `"16"`, `"21"` sang `int`',
                        'Trả về cột số thực với `"bad"` biến thành `NaN`',
                        'Tự động xóa bỏ dòng chứa `"bad"` khỏi Series',
                        'Ném `ValueError` dừng ngay tại `"bad"`',
                  ],
                  correctIndex: 1,
                  explanation:
                        '`errors="coerce"` biến các phần tử không phân tích thành số được thành `NaN` (và vì có `NaN` nên dtype kết quả chuyển sang `float64`).',
            },
            {
                  id: "q-4-2-2-b",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-2c"],
                  assesses: ["u-4-2-2c"],
                  prompt: "Sau khi chạy `df.drop_duplicates()`, vì sao kiểm tra lại vẫn thấy các dòng trùng lặp còn nguyên trong `df`?",
                  options: [
                        "`drop_duplicates()` chỉ lọc được các ô trùng nhau ở cột đầu tiên",
                        "`drop_duplicates()` trả về bản sao mới mà không tự sửa trực tiếp `df`",
                        "Phải gọi `df.fillna(0)` trước thì `drop_duplicates()` mới hoạt động",
                        "`drop_duplicates()` chỉ hỗ trợ cho `Series`, không hỗ trợ `DataFrame`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Các phương thức làm sạch như `.drop_duplicates()`, `.dropna()`, `.drop(...)` trả về bảng mới đã xử lý mà không sửa biến `df` gốc nếu không gán lại.",
            },
            {
                  id: "q-4-2-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-3"],
                  assesses: ["u-4-2-3"],
                  prompt: 'Với cột `"desc"` có `dtype=object` và một giá trị thiếu, vì sao `df[df["desc"].str.contains("ENG")]` có thể văng lỗi `ValueError`?',
                  codeSnippet:
                        'import numpy as np, pandas as pd\ndf = pd.DataFrame({"desc": pd.Series(["SENIOR ENG", np.nan], dtype=object)})\nmask = df["desc"].str.contains("ENG")\ndf[mask]',
                  options: [
                        'Từ khóa `"ENG"` bắt buộc viết chữ thường mới khớp trong `.str.contains()`',
                        "Phải gọi `.tolist()` sau `.str.contains()` mới dùng làm mặt nạ lọc được",
                        "Khi có `NaN`, `.str.contains()` tạo mặt nạ lẫn `NaN` thay vì toàn `bool`",
                        "Phương thức `.str.contains()` không chạy trên DataFrame nhiều hơn 1 cột",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Với Series `object`, giá trị thiếu được giữ thành `NaN` trong mặt nạ mặc định nên dtype mặt nạ là `object`, không phải Boolean thuần; Pandas không thể dùng nó làm mask. Truyền `na=False` để biến ô thiếu trong mask thành `False`.",
            },
            {
                  id: "q-4-2-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-3b"],
                  assesses: ["u-4-2-3b"],
                  prompt: 'Chuyện gì xảy ra khi gọi `df["date_str"].dt.year` trên một cột chuỗi `"2026-05-01"` chưa chuyển kiểu?',
                  options: [
                        "Báo `AttributeError` vì `.dt` chỉ chạy trên cột kiểu `datetime64`",
                        "Trả về mảng các năm `2026` bình thường nhờ Pandas tự đoán định dạng",
                        "Trả về toàn giá trị `NaN` mà không báo lỗi",
                        "Tự động sửa kiểu cột `date_str` từ `str`/`object` sang `int64`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Phải ép cột chuỗi qua `pd.to_datetime(df["date_str"])` trước thì bộ truy cập `.dt` mới hoạt động.',
            },
            {
                  id: "q-4-2-4-a",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-2-4"],
                  assesses: ["u-4-2-4"],
                  prompt: "Chọn tất cả phát biểu đúng về cách chia nhóm bằng `pd.cut(...)` và `pd.qcut(...)`:",
                  options: [
                        "`pd.cut` đặt ranh giới theo các mốc giá trị đã chỉ định",
                        "`pd.qcut(s, q=3)` chọn ranh giới theo phân vị để số mẫu mỗi nhóm gần bằng nhau",
                        "Khi phân phối lệch, `pd.cut` vẫn cân bằng số mẫu giữa các khoảng",
                        "Giá trị nằm ngoài các mép `bins` của `pd.cut` không được xếp vào khoảng và thành `NaN`",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "`pd.cut` dùng ngưỡng giá trị cố định và có thể trả `NaN` nếu giá trị nằm ngoài mép `bins`; `pd.qcut` chọn ngưỡng theo phân vị để số mẫu giữa các nhóm gần bằng nhau.",
            },
            {
                  id: "q-4-2-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-2-5"],
                  assesses: ["u-4-2-5"],
                  prompt: "Một cảm biến cần trung bình của 3 lần đo gần nhất, tính cả lần đo hiện tại. Kết quả `s.rolling(3).mean().tolist()` là gì nếu `s = pd.Series([6, 18, 12, 30])`?",
                  options: [
                        "`[nan, nan, 12.0, 20.0]`",
                        "`[8.0, 15.0, 20.0, nan]`",
                        "`[6.0, 18.0, 12.0, 20.0]`",
                        "`[nan, 12.0, 20.0, 30.0]`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Cần đủ 3 giá trị mới có kết quả: hai vị trí đầu là `NaN`; sau đó `(6+18+12)/3 = 12.0` và `(18+12+30)/3 = 20.0`.",
            },
            {
                  id: "q-4-2-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-6"],
                  assesses: ["u-4-2-6"],
                  prompt: 'Một cột có `pd.Categorical(["bronze", "platinum", "silver"], categories=["bronze", "silver"], ordered=True)`. Giá trị nào bị mất thành `NaN`?',
                  options: [
                        'Chỉ `"platinum"`, vì nhãn này không có trong danh sách `categories`',
                        'Cả `"bronze"` và `"silver"`, vì danh sách phải được sắp xếp chữ cái',
                        "Không giá trị nào; Pandas thêm nhãn mới vào categories",
                        "Cả ba giá trị, vì `ordered=True` không nhận chuỗi",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Khi tạo `Categorical`, giá trị không có trong `categories` như `"platinum"` được chuyển thành `NaN`; các giá trị đã khai báo vẫn được giữ.',
            },
            {
                  id: "q-4-3-1-a",
                  notebookId: "income_prediction",
                  cellIndex: 15,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-1"],
                  assesses: ["u-4-3-1"],
                  prompt: "Một bảng mã chỉ ánh xạ `41` và `72`, còn mã `99` cần được giữ nguyên để kiểm tra sau. Nên dùng phép nào để thay các mã đã biết mà không làm mất `99`?",
                  options: [
                        "`codes.map(lookup)`, vì mã chưa có khóa được giữ nguyên",
                        "`codes.replace(lookup)`, vì mã chưa khớp vẫn giữ giá trị cũ",
                        "`codes.reindex(lookup)`, vì nó thay các giá trị theo từ điển",
                        "`codes.astype(str)`, vì chuyển kiểu sẽ tra các nhãn đã khai báo",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.replace(lookup)` chỉ thay các giá trị khớp khóa và giữ nguyên mã chưa khớp. `.map(lookup)` biến mã chưa có khóa như `99` thành `NaN`.",
            },
            {
                  id: "q-4-3-1-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-1d"],
                  assesses: ["u-4-3-1d"],
                  prompt: 'Nếu cột `"cls"` có 3 giá trị phân biệt `["cat", "dog", "bird"]` trên 100 dòng, `pd.get_dummies(df, columns=["cls"])` sẽ thay cột `"cls"` bằng mấy cột mới?',
                  options: ["1 cột", "2 cột", "3 cột", "100 cột"],
                  correctIndex: 2,
                  explanation:
                        "Mặc định `pd.get_dummies` tạo ra một cột nhị phân cho mỗi giá trị phân biệt trong cột (`cls_bird`, `cls_cat`, `cls_dog` → 3 cột).",
            },
            {
                  id: "q-4-3-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 28,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-2b"],
                  assesses: ["u-4-3-2b"],
                  prompt: 'Một Series điểm có `s = pd.Series([72, 44, 91], index=["run-A", "run-F", "run-K"])`. `s.idxmin()` trả về gì?',
                  options: [
                        "Giá trị nhỏ nhất `44`",
                        "Vị trí nguyên `1`",
                        'Nhãn hàng `"run-F"`',
                        'Nhãn hàng `"run-A"`',
                  ],
                  correctIndex: 2,
                  explanation:
                        '`.idxmin()` trả về nhãn Index ở hàng có giá trị nhỏ nhất. Giá trị nhỏ nhất là `44`, nằm tại nhãn `"run-F"`; kết quả không phải giá trị hay vị trí của nó.',
            },
            {
                  id: "q-4-3-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-2"],
                  assesses: ["u-4-3-2"],
                  prompt: 'Khi gọi `df.groupby("city").agg(n=("sales", "size")).reset_index()`, tác dụng của `.reset_index()` ở cuối là gì?',
                  options: [
                        "Sắp xếp các nhóm thành phố theo thứ tự giảm dần của `n`",
                        "Xóa toàn bộ các dòng có giá trị `sales` bị thiếu `NaN`",
                        'Đổi tên cột kết quả tổng hợp từ `"n"` thành `"size"`',
                        'Trả khóa nhóm `"city"` từ Index về thành cột thông thường',
                  ],
                  correctIndex: 3,
                  explanation:
                        'Sau `groupby("city")`, `"city"` trở thành Index của bảng kết quả; `.reset_index()` trả `"city"` về lại cột thông thường.',
            },
            {
                  id: "q-4-3-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-3-3"],
                  assesses: ["u-4-3-3"],
                  prompt: 'Trên Series `s` có `MultiIndex` 2 tầng `("sex", "edu")`, phương thức nào bẻ tầng `"edu"` lên thành các cột ngang để dễ đọc dạng bảng chéo?',
                  options: [
                        "`s.swaplevel()`",
                        "`s.reset_index()`",
                        "`s.stack()`",
                        "`s.unstack()`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`.unstack()` xoay một tầng của Index hàng lên thành các cột ngang, còn `.stack()` gập ngược cột xuống Index hàng.",
            },
            {
                  id: "q-4-3-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-3-3"],
                  assesses: ["u-4-3-3"],
                  prompt: "Sau khi `unstack()` tạo bảng rộng từ `MultiIndex`, muốn đưa một cấp cột trở lại thành cấp Index hàng để có dạng dài hơn, phương thức nào phù hợp?",
                  options: [
                        "`.stack()`",
                        "`.swaplevel()`",
                        "`.xs(key, level=...)`",
                        "`.reset_index()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`.stack()` gập một cấp cột xuống thành cấp Index hàng (làm bảng dài ra theo chiều dọc), ngược chiều với `.unstack()`.",
            },
            {
                  id: "q-4-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-3-4b"],
                  assesses: ["u-4-3-4b"],
                  prompt: 'Vì sao nối hai bảng `A` (1.000 dòng) và `B` (1.000 dòng) bằng `pd.merge(A, B, on="dept")` lại sinh ra bảng có tới 50.000 dòng?',
                  options: [
                        'Khóa `"dept"` trùng nhiều lần ở hai bảng gây phép nhân Đề-các từng cặp',
                        "Thiếu tham số `axis=1` truyền vào trong lời gọi hàm `pd.merge`",
                        "Hàm `pd.merge` tự động chèn thêm nhiều dòng `NaN` làm đệm sau mỗi nhóm",
                        'Tham số `on="dept"` bắt buộc truyền thành list `["dept"]` thay vì chuỗi',
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi cả bảng trái và bảng phải đều có nhiều dòng trùng chung khóa `k` (quan hệ nhiều–nhiều), `merge` tạo mọi tổ hợp `m × n` dòng cho khóa `k`.",
            },
            {
                  id: "q-4-3-4-b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-3-4c", "u-4-1-2"],
                  assesses: ["u-4-3-4c"],
                  prompt: "Hàm nào dùng để gộp ngược nhiều cột rộng (`Jan`, `Feb`, `Mar`) thành 2 cột dài (`variable`, `value`) chuẩn long-form?",
                  options: [
                        "pd.pivot_table",
                        "pd.melt",
                        "pd.crosstab",
                        "pd.concat",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`pd.melt` chuyển bảng rộng (wide) thành bảng dài (long-form), ngược chiều với `pivot_table`.",
            },
            {
                  id: "q-4-3-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-3-5"],
                  assesses: ["u-4-3-5"],
                  prompt: 'Lỗi gì xảy ra khi chạy chuỗi `.assign` sau trên bảng `df` ban đầu chưa có cột `"total"`?',
                  codeSnippet:
                        'res = df.assign(total=lambda d: d["a"] + d["b"], half=df["total"] / 2)',
                  options: [
                        "Toán tử chia `/` không chạy được ngay sau phép `+` trong `.assign()`",
                        '`KeyError: "total"` do `df["total"]` đọc bảng cũ, chưa dùng `lambda d:`',
                        "`SettingWithCopyWarning` do sửa đồng thời nhiều cột trong một lệnh",
                        "Phương thức `.assign()` chỉ cho phép tạo đúng 1 cột mới mỗi lần gọi",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Trong `.assign`, chỉ hàm `lambda d: ...` mới nhận bảng trung gian chứa các cột vừa tạo ở đối số đứng trước.",
            },
            {
                  id: "q-4-2-5-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-5"],
                  assesses: ["u-4-3-5"],
                  prompt: "Trong chuỗi xử lý bảng DataFrame (method chaining), cặp phương thức `df.assign(...)` và `df.pipe(fn)` dùng để làm gì?",
                  options: [
                        "`.assign()` thêm cột trả về bảng mới; `.pipe(fn)` truyền `df` vào `fn`",
                        "`.assign()` xóa các cột bị trùng; `.pipe(fn)` xuất bảng sang file CSV",
                        "`.assign()` chỉ dùng cho `Series` thời gian; `.pipe(fn)` ép kiểu số nguyên",
                        "Cả hai đều sửa trực tiếp bảng gốc tại chỗ (`inplace`) và trả về `None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`df.assign(new_col=...)` tạo cột mới mà không sửa `df` gốc, còn `df.pipe(fn)` chuyển tiếp cả DataFrame vào hàm tự viết `fn(df)`.",
            },
            {
                  id: "q-4-3-6-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-3-6", "u-4-1-1c"],
                  assesses: ["u-4-3-6"],
                  prompt: "Muốn ước lượng số byte Pandas ghi nhận cho các cột chuỗi cùng Index của `df`, bao gồm nội dung chuỗi thay vì chỉ phần tham chiếu, nên gọi biểu thức nào?",
                  options: [
                        "`df.dtypes.value_counts()`",
                        "`df.memory_usage()` (mặc định)",
                        "`df.memory_usage(deep=True).sum()`",
                        "`len(df) * df.shape[1]`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`memory_usage(deep=True)` tính sâu hơn cho các giá trị chuỗi/object; `.sum()` cộng các cột và Index. Đây là ước lượng bộ nhớ mà Pandas báo, không phải tổng RAM của tiến trình Python.",
            },
            {
                  id: "q-4-3-7-a",
                  notebookId: "income_prediction",
                  cellIndex: 34,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-7", "u-4-3-2b"],
                  assesses: ["u-4-3-7"],
                  prompt: 'Trong `for container in ax.containers: ax.bar_label(container, fmt="%.4f")`, đối tượng `ax.containers` chứa cái gì?',
                  options: [
                        "Các đường lưới (`GridLine`) ngang dọc nằm bên trong biểu đồ",
                        "Danh sách hộp chú thích (`Legend`) nằm ở góc trên bên phải",
                        "Các đường khung viền (`Spine`) bao quanh toàn bộ vùng vẽ",
                        "Các nhóm thanh cột (`BarContainer`) vẽ bởi `plot.bar`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Khi vẽ biểu đồ cột nhóm (vd `cv` và `test`), mỗi chuỗi cột là một `BarContainer` trong `ax.containers` để gắn nhãn từng chuỗi.",
            },
            {
                  id: "q-4-1-1-df",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-1-1"],
                  assesses: ["u-4-1-1"],
                  prompt: 'Khi tạo bảng bằng `pd.DataFrame({"age": [20, 30], "pay": [50]})`, điều gì xảy ra?',
                  options: [
                        "Pandas tự lặp lại `50` ở hàng thứ hai để đủ 2 dòng",
                        "Pandas tự điền `NaN` vào ô thiếu của cột `pay`",
                        "Báo lỗi `ValueError: All arrays must be of the same length`",
                        "Chuyển toàn bộ bảng thành `Series` 1 chiều",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Khi truyền `dict` các list vào `pd.DataFrame({...})`, mọi danh sách cột bắt buộc phải có cùng độ dài (ngược lại với `pd.read_csv`, nếu truyền `list` các `dict` thì các khóa thiếu mới tự điền `NaN`).",
            },
            {
                  id: "q-4-2-2d-mode",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-2-2d"],
                  assesses: ["u-4-2-2d"],
                  prompt: 'Cho cột phân loại `city = pd.Series(["HN", "HCM", "HN", None])`. Vì sao khi điền giá trị phổ biến nhất ta viết `city.mode()[0]` thay vì `city.mode()`?',
                  options: [
                        "Vì `.mode()` trả về số lượng phần tử xuất hiện nhiều nhất thay vì tên chuỗi",
                        "Vì `.mode()` luôn trả về một `Series` (có Index `0`, `1`...) nên cần `[0]` để lấy giá trị vô hướng",
                        "Vì `.mode()` bao gồm cả giá trị `NaN` ở vị trí thứ nhất và chuỗi ở vị trí `[0]`",
                        "Vì `.mode()` sửa trực tiếp cột gốc nên cần `[0]` để trả về bản sao",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Một cột có thể có nhiều giá trị đồng hạng phổ biến nhất nên `s.mode()` luôn trả về một `Series`; truyền trực tiếp cả `Series` vào `.fillna()` sẽ lệch Index Alignment và không điền được vào các hàng `NaN` có Index khác `0`.",
            },
            {
                  id: "q-4-2-2b-fill",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-2-2d", "u-4-2-2b"],
                  assesses: ["u-4-2-2b"],
                  prompt: 'Cho bảng `df` có 4 dòng: cột `"a"` thiếu 1 dòng (Index 1), cột `"cat"` thiếu 1 dòng (Index 3). Khi gọi `df.dropna(subset=["a"])` so với `df.dropna()`, số dòng còn lại lần lượt là bao nhiêu?',
                  options: [
                        "`3` dòng và `2` dòng",
                        "`2` dòng và `3` dòng",
                        "`4` dòng và `2` dòng",
                        "`3` dòng và `3` dòng",
                  ],
                  correctIndex: 0,
                  explanation:
                        '`df.dropna()` mặc định xóa mọi dòng có bất kỳ ô `NaN` nào nên mất cả dòng 1 lẫn dòng 3 (còn `2` dòng); `subset=["a"]` chỉ kiểm tra ô thiếu trên cột `"a"` nên giữ lại dòng 3 (còn `3` dòng).',
            },
            {
                  id: "q-4-2-5b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-5b"],
                  assesses: ["u-4-2-5b"],
                  prompt: 'Vì sao gọi `df["val"].resample("ME").mean()` trên một DataFrame có Index số nguyên lại báo `TypeError`?',
                  options: [
                        'Vì `"ME"` chỉ hỗ trợ `.sum()`, không hỗ trợ `.mean()`',
                        "Vì bảng chưa đưa cột ngày giờ kiểu `datetime64` lên làm `DatetimeIndex`",
                        "Vì `.resample()` chỉ chạy được trên `DataFrame`, không chạy trên `Series`",
                        "Vì cần gọi `.rolling()` trước rồi mới được gọi `.resample()`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.resample(...)` cần `DatetimeIndex`; có thể tạo một `Series` với `pd.date_range(...)` làm Index thời gian trước khi gọi phương thức này.",
            },
            {
                  id: "q-4-3-1c-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-1c"],
                  assesses: ["u-4-3-1c"],
                  prompt: 'Cho `df = pd.DataFrame({"a": [1, 2], "b": [10, 20]})`. Kết quả của `df.apply(lambda r: r["a"] + r["b"], axis=1).tolist()` là gì?',
                  options: [
                        "`[3, 30]`",
                        "`[11, 22]`",
                        "`[[1, 10], [2, 20]]`",
                        "Báo lỗi `KeyError` vì `axis=1` truyền từng cột vào `lambda`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Khi truyền `axis=1`, `df.apply(..., axis=1)` đưa từng **hàng** vào hàm `lambda`: hàng 0 có `1 + 10 = 11`, hàng 1 có `2 + 20 = 22`. (Mặc định `axis=0` mới truyền từng cột).",
            },
            {
                  id: "q-4-3-4-c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-3-4"],
                  assesses: ["u-4-3-4"],
                  prompt: "Mỗi dòng trong nhật ký bảo trì là một phiếu, có `team`, `shift` và số phút xử lý `mins`. Một cặp tổ-kíp có thể xuất hiện trên nhiều dòng. Muốn bảng 2D thể hiện **thời gian xử lý trung bình** theo tổ và kíp (không phải số phiếu), cách nào phù hợp?",
                  options: [
                        '`pd.crosstab(df["team"], df["shift"])` vì nó tổng hợp cột `mins` cho từng ô',
                        '`pd.pivot_table(df, index="team", columns="shift", values="mins", aggfunc="mean")`',
                        '`pd.pivot_table(df, index="team", columns="shift", values="mins", aggfunc="sum")` vì mỗi ô cần gộp các phút xử lý',
                        '`df.groupby(["team", "shift"]).size().unstack()` vì số dòng trong mỗi nhóm chính là thời gian trung bình',
                  ],
                  correctIndex: 1,
                  explanation:
                        '`pivot_table` với `values="mins"` và `aggfunc="mean"` gộp thời lượng của các phiếu trùng tổ-kíp thành trung bình. `crosstab` và `groupby(...).size()` đếm phiếu; `aggfunc="sum"` cộng thời lượng, không tính trung bình.',
            },
            {
                  id: "q-4-1-1c-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-1-1c"],
                  assesses: ["u-4-1-1c"],
                  prompt: "Lệnh kiểm tra bảng nào dưới đây gây ra `TypeError` vì gọi nhầm **thuộc tính** (attribute) như một phương thức có dấu `()`?",
                  options: [
                        "`df.head(5)`",
                        "`df.tail(3)`",
                        "`df.shape()`",
                        "`df.dtypes`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`df.shape`, `df.columns` và `df.dtypes` là thuộc tính (không dùng `()`), trong khi `.head()` và `.tail()` mới là phương thức.",
            },
            {
                  id: "q-4-1-2c-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-2c"],
                  assesses: ["u-4-1-2c"],
                  prompt: 'Cho bảng `df` gồm `10` hàng và `3` cột (`"a"`, `"b"`, `"c"`). Kết quả `df[["a"]].shape` và kiểu đối tượng trả về là gì?',
                  options: [
                        "Tuple `(10,)` và đối tượng `Series` 1 chiều",
                        "`(10, 1)` và `DataFrame`",
                        "`KeyError` vì truyền danh sách bên trong ngoặc vuông",
                        "Tuple `(1, 10)` và mảng `ndarray` 2 chiều của NumPy",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`df[["a"]]` truyền một `list` 1 tên cột vào `df[...]` nên luôn giữ cấu trúc 2D `DataFrame` với `.shape` bằng `(10, 1)`, khác với `df["a"]` trả về `Series` `(10,)`.',
            },
            {
                  id: "q-4-2-2d-mean",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "confusable",
                  prerequisites: ["u-4-2-2d"],
                  assesses: ["u-4-2-2d"],
                  prompt: "Với `s = pd.Series([10.0, 20.0, 30.0, 1000.0, None])`, phép tính `s.mean()` và `s.median()` lần lượt bằng bao nhiêu?",
                  options: [
                        "`s.mean() == 265.0` và `s.median() == 25.0`",
                        "`s.mean() == 212.0` và `s.median() == 30.0` (vì cộng chia cả ô `None`)",
                        "`NaN` và `NaN` vì Pandas không bỏ qua ô `None` nếu chưa lọc thủ công",
                        "`s.mean() == 25.0` và `s.median() == 265.0` vì trung vị cộng mọi phần tử chia 4",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Cả `.mean()` và `.median()` đều mặc định bỏ qua `None`/`NaN`: trung bình `(10+20+30+1000)/4 = 265.0` bị kéo lệch mạnh bởi `1000.0`, còn trung vị của `[10, 20, 30, 1000]` là `(20+30)/2 = 25.0`.",
            },
            {
                  id: "q-4-2-3-query",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-2-1b", "u-4-2-3"],
                  assesses: ["u-4-2-1b", "u-4-2-3"],
                  prompt: 'Cho `df = pd.DataFrame({"tag": ["py-1", "js-2", "py-3"], "score": [85, 92, 60]})`. Sau `df["tag"] = df["tag"].str.replace("py-", "python_", regex=False)`, kết quả của `len(df.query("score >= 80"))` và `df.loc[0, "tag"]` là gì?',
                  options: [
                        '`1` và `"py-1"` (vì `.str.replace` không làm thay đổi tiền tố có dấu gạch ngang)',
                        '`2` và `"python_1"`',
                        '`3` và `"python_1"` vì `df.query` tự động bỏ qua điều kiện so sánh số nguyên',
                        "Lỗi `KeyError` do `df.query` không cho phép đọc cột vừa cập nhật chuỗi",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`.str.replace("py-", "python_", regex=False)` đổi hàng `0` thành `"python_1"`; sau đó `df.query("score >= 80")` giữ 2 dòng (`85` và `92`).',
            },
            {
                  id: "q-4-3-4b-val",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-2c", "u-4-3-4b"],
                  assesses: ["u-4-3-2c", "u-4-3-4b"],
                  prompt: 'Khi dùng `s.value_counts(normalize=True)` và `pd.merge(orders, users, on="uid", validate="many_to_one")`, phát biểu nào đúng?',
                  options: [
                        '`normalize=True` biến tần suất thành tỷ lệ phần trăm `0..1`; `validate="many_to_one"` báo `MergeError` nếu bảng phải `users` bị trùng khóa `uid`',
                        '`normalize=True` tự động sắp xếp giảm dần theo chữ cái; `validate="many_to_one"` xóa toàn bộ các hàng bị trùng khóa ở bảng `users`',
                        '`normalize=True` chuẩn hóa Z-score theo cột số; `validate="many_to_one"` chỉ áp dụng cho phép nối dọc `pd.concat`',
                        '`normalize=True` điền `0` cho các nhóm thiếu; `validate="many_to_one"` tự động loại bỏ các hàng `NaN` trước khi ghép',
                  ],
                  correctIndex: 0,
                  explanation:
                        '`value_counts(normalize=True)` chia số đếm cho tổng số phần tử không thiếu để ra tỷ lệ trong `[0, 1]`; còn `validate="many_to_one"` ép bảng tra cứu bên phải `users` phải có khóa duy nhất.',
            },
            {
                  id: "q-4-3-6-read",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-5"],
                  assesses: ["u-4-3-5"],
                  prompt: "Đọc đoạn pipeline làm sạch và gom nhóm Pandas độc lập bên dưới. Kết quả in ra màn hình là gì?",
                  codeSnippet:
                        'import pandas as pd\n\nraw = pd.DataFrame({\n    "dept": ["IT", "HR", "IT", "HR"],\n    "pay": ["100", "bad", "200", "80"],\n})\ndef clean_table(frame):\n    f = frame.copy()\n    f["pay"] = pd.to_numeric(f["pay"], errors="coerce")\n    return f.dropna(subset=["pay"])\n\nsummary = (\n    raw.pipe(clean_table)\n    .assign(double_pay=lambda d: d["pay"] * 2)\n    .groupby("dept", observed=True)["double_pay"]\n    .mean()\n)\nprint(round(summary["IT"], 1), round(summary["HR"], 1))',
                  options: [
                        "`300.0 160.0`",
                        "`150.0 80.0` (vì `.assign` chưa kịp chạy trước `.groupby`)",
                        'Lỗi `ValueError` tại `pd.to_numeric` do gặp chuỗi `"bad"` không ép được',
                        '`200.0 160.0` vì `HR` giữ lại giá trị `0.0` thay thế cho chuỗi `"bad"`',
                  ],
                  correctIndex: 0,
                  explanation:
                        '`pd.to_numeric(..., errors="coerce")` biến `"bad"` thành `NaN`, rồi `.dropna(subset=["pay"])` loại dòng đó; `.assign(double_pay=...)` nhân đôi `[200.0, 400.0, 160.0]`; trung bình `IT = (200+400)/2 = 300.0`, `HR = 160.0`.',
            },
            {
                  id: "q-4-1-1-labels",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-1"],
                  assesses: ["u-4-1-1"],
                  prompt: "Một lần chạy có giá trị `81` trong Series dưới đây. Theo Index, nhãn hàng của giá trị đó là gì?",
                  codeSnippet:
                        'import pandas as pd\ns = pd.Series([64, 81], index=["run-B", "run-D"])\nprint(s)',
                  options: ["`run-B`", "`run-D`", "`1`", "`81`"],
                  correctIndex: 1,
                  explanation:
                        "Index gắn nhãn hàng theo thứ tự với các giá trị: `64` mang nhãn `run-B`, còn `81` mang nhãn `run-D`. Nhãn này không phải vị trí số của phần tử.",
            },
            {
                  id: "q-4-1-2-header",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-2"],
                  assesses: ["u-4-1-2"],
                  prompt: "Với CSV có dòng đầu `sku,stock` và dòng dữ liệu `pen,12`, Pandas hiểu bảng sau `pd.read_csv` như thế nào?",
                  codeSnippet:
                        'import io, pandas as pd\ncsv_text = "sku,stock\\npen,12"\ndf = pd.read_csv(io.StringIO(csv_text))\nprint(df)',
                  options: [
                        "Hai cột `sku`, `stock` và một hàng dữ liệu `pen`, `12`",
                        "Một cột duy nhất có tên `sku,stock` và hai hàng văn bản",
                        "Ba cột `0`, `1`, `2` vì dấu phẩy tạo cột riêng cho từng ký tự",
                        "Một `Series` có hai giá trị nhưng không có tên cột",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`read_csv` dùng hàng tiêu đề để đặt tên cột; hàng tiếp theo trở thành bản ghi có `sku=pen` và `stock=12`.",
            },
            {
                  id: "q-4-1-1c-head-shape",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-1c"],
                  assesses: ["u-4-1-1c"],
                  prompt: "Lệnh `head(2)` xem hai hàng đầu mà không đổi kích thước bảng gốc. Hai shape in ra lần lượt là gì?",
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [2, 4, 6, 8], "b": [1, 3, 5, 7]})\nprint(df.head(2).shape, df.shape)',
                  options: [
                        "`(2, 2)` rồi `(4, 2)`",
                        "`(4, 2)` rồi `(4, 2)`",
                        "`(2, 2)` rồi `(2, 2)`",
                        "`(2, 4)` rồi `(4, 2)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`head(2)` trả về phần xem trước gồm 2 hàng và 2 cột; nó không sửa `df`, vốn vẫn có shape `(4, 2)`.",
            },
            {
                  id: "q-4-1-2d-numeric",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-2d"],
                  assesses: ["u-4-1-2d"],
                  prompt: "Bảng `df` có cột phân loại `site` và cột số `tries`. Sau `df.describe()`, cột nào xuất hiện trong bảng thống kê mặc định?",
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"site": ["north", "south", "north"], "tries": [2, 5, 3]})\nprint(df.describe().columns.tolist())',
                  options: [
                        "`['site']`",
                        "`['tries']`",
                        "`['site', 'tries']`",
                        "`['count', 'mean', 'min', 'max']`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Mặc định `describe()` tóm tắt các cột số, nên `tries` xuất hiện còn `site` dạng chữ không có trong bảng kết quả.",
            },
            {
                  id: "q-4-1-2c-series",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-2c"],
                  assesses: ["u-4-1-2c"],
                  prompt: 'Cần lấy một cột nhiệt độ dưới dạng `Series` 1D. `df["temp"]` cho kiểu và shape nào?',
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"temp": [19, 22], "site": ["N", "S"]})\nselected = df["temp"]\nprint(type(selected).__name__, selected.shape)',
                  options: [
                        "`Series (2,)`",
                        "`DataFrame (2, 1)`",
                        "`list (2,)`",
                        "`DataFrame (1, 2)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        'Một tên cột đơn trong `df["temp"]` trả về `Series` 1D; hai cột vuông `df[["temp"]]` mới giữ kết quả dạng `DataFrame` 2D.',
            },
            {
                  id: "q-4-1-1d-assignment-align",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-1d"],
                  assesses: ["u-4-1-1d"],
                  prompt: "Khi gán Series vào cột `rating`, Pandas căn theo Index. Danh sách giá trị của cột sau phép gán là gì?",
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"name": ["A", "B"]}, index=[12, 25])\nrating = pd.Series([0.8, 0.2], index=[25, 12])\ndf["rating"] = rating\nprint(df["rating"].tolist())',
                  options: [
                        "`[0.8, 0.2]`",
                        "`[0.2, 0.8]`",
                        "`[nan, nan]`",
                        "`ValueError` vì Index không cùng thứ tự",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Pandas khớp theo nhãn: hàng Index `12` nhận `0.2`, còn hàng Index `25` nhận `0.8`. Cùng số hàng không có nghĩa là gán theo vị trí.",
            },
            {
                  id: "q-4-2-2c-drop-column",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-2-2c"],
                  assesses: ["u-4-2-2c"],
                  prompt: "Sau khi bỏ cột debug bằng `.drop(columns=[...])`, bảng gốc còn cột nào?",
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"id": [1, 2], "debug": [7, 8], "score": [5, 6]})\nreduced = df.drop(columns=["debug"])\nprint(list(reduced.columns), list(df.columns))',
                  options: [
                        "`['id', 'score']`; bảng gốc vẫn có `debug`",
                        "`['id', 'score']`; bảng gốc cũng mất `debug`",
                        "`['id', 'debug', 'score']`; cả hai bảng giữ nguyên cột",
                        "`['id']`; `.drop(columns=...)` xóa mọi cột không phải khóa",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`.drop(columns=...)` trả về bảng mới đã bỏ cột được chỉ định; nếu không gán lại biến `df`, bảng gốc vẫn giữ `debug`.",
            },
            {
                  id: "q-4-3-2d-csv-header",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-3-2d"],
                  assesses: ["u-4-3-2d"],
                  prompt: "Muốn xuất CSV chỉ gồm các cột dữ liệu `item,count`, không thêm Index hàng vào đầu mỗi dòng, cần chọn cách nào?",
                  codeSnippet:
                        'import pandas as pd\ndf = pd.DataFrame({"item": ["tea"], "count": [2]}, index=["row-X"])',
                  options: [
                        "`df.to_csv(index=False)`: giữ tiêu đề và dữ liệu, bỏ nhãn Index",
                        "`df.to_csv(index=True)`: giữ nhãn Index nhưng đổi tên nó thành `item`",
                        "`df.reset_index()`: xuất CSV mà không cần gọi `to_csv`",
                        "`df.to_csv(header=False)`: giữ Index và bỏ tên các cột",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`index=False` không ghi nhãn Index ra CSV; tiêu đề cột và các giá trị trong `DataFrame` vẫn được xuất.",
            },
            {
                  id: "q-4-3-4f-concat-align",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-4f"],
                  assesses: ["u-4-3-4f"],
                  prompt: "Vì sao một số ô bị thiếu khi nối ngang hai bảng bằng `pd.concat(..., axis=1)` dưới đây?",
                  codeSnippet:
                        'import pandas as pd\nleft = pd.DataFrame({"name": ["Mia", "Noah"]}, index=["u1", "u2"])\nright = pd.DataFrame({"passed": [True, False]}, index=["u2", "u3"])\ncombined = pd.concat([left, right], axis=1)\nprint(combined.loc["u1", "passed"], combined.loc["u2", "passed"], combined.loc["u3", "name"])',
                  options: [
                        "`concat` căn theo Index; nhãn chỉ có ở một bảng tạo ô thiếu",
                        "`concat` ghép theo vị trí hàng nên các bảng phải có cùng Index",
                        "`axis=1` xóa hàng không trùng Index trước khi ghép",
                        "`concat` ghép theo giá trị trong cột `name` dù không có khóa chung",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi `axis=1`, `concat` căn chỉnh theo nhãn Index. `u1` không có trong bảng phải và `u3` không có trong bảng trái nên các ô tương ứng bị thiếu.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-4-1-1",
                  notebookId: "income_prediction",
                  cellIndex: 7,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-1", "u-4-1-1b"],
                  assesses: ["u-4-1-1b"],
                  prompt: "Đánh lại chỉ số hàng tuần tự `0..N-1` sau khi lọc và bỏ hẳn cột index cũ đi:",
                  codeTemplate:
                        'clean_df = df[df["AGEP"] >= 18].___BLANK___(___BLANK___=True)',
                  answer: "reset_index",
                  blanks: [
                        {
                              id: "b1",
                              answer: "reset_index",
                              hint: "Phương thức tạo lại chỉ số 0..N-1",
                        },
                        {
                              id: "b2",
                              answer: "drop",
                              hint: "Tham số bỏ luôn index cũ không giữ thành cột mới",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "reset_index",
                        "drop",
                        "reindex",
                        "set_index",
                        "inplace",
                  ],
                  hint: "Phương thức đặt lại chỉ mục hàng và cờ xóa bỏ cột chỉ mục cũ.",
                  explanation:
                        '`reset_index(drop=True)` đánh lại chỉ mục sạch `0..N-1` mà không sinh thêm cột `"index"`.',
            },
            {
                  id: "fb-4-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 6,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: [
                        "u-4-1-2b",
                        "u-4-1-2c",
                        "u-4-2-2c",
                        "u-4-3-2b",
                  ],
                  assesses: ["u-4-3-2b", "u-4-1-2b", "u-4-2-2c"],
                  prompt: "Đọc tên 10 lớp duy nhất theo thứ tự `classID` thành một `list` Python thuần:",
                  codeTemplate:
                        'CLASS_NAMES = metadata[["classID", "class"]].drop_duplicates().sort_values("classID")["class"].___BLANK___()',
                  answer: "tolist",
                  choices: ["tolist", "unique", "nunique", "values"],
                  hint: "Phương thức chuyển đổi Series sang danh sách Python thuần.",
                  explanation:
                        "`.tolist()` biến Series cuối cùng thành `list[str]` chuẩn để lập chỉ mục `0..9`.",
            },
            {
                  id: "fb-4-1-3",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-1-3"],
                  assesses: ["u-4-1-3"],
                  prompt: "Truy xuất các dòng theo mảng vị trí số nguyên `train_rows` trên Series `PERNP`:",
                  codeTemplate: 'sub = data["PERNP"].___BLANK___[train_rows]',
                  answer: "iloc",
                  choices: ["iloc", "loc", "col", "index"],
                  hint: "Bộ truy xuất cắt theo vị trí nguyên 0..N-1 của Pandas.",
                  explanation:
                        "`.iloc[train_rows]` cắt chính xác theo vị trí số nguyên của mảng `train_rows`.",
            },
            {
                  id: "fb-4-2-1",
                  notebookId: "income_prediction",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-1b"],
                  assesses: ["u-4-2-1b"],
                  prompt: "Kiểm tra các giá trị không bị thiếu và nằm ngoài tập khóa từ điển hợp lệ `valid_codes`:",
                  codeTemplate:
                        "bad = s.___BLANK___() & ~s.___BLANK___(valid_codes)",
                  answer: "notna",
                  blanks: [
                        {
                              id: "b1",
                              answer: "notna",
                              hint: "Phương thức chọn các ô có giá trị không bị NaN",
                        },
                        {
                              id: "b2",
                              answer: "isin",
                              hint: "Phương thức kiểm tra phần tử thuộc tập hợp cho phép",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["notna", "isin", "isna", "contains", "unique"],
                  hint: "Phương thức kiểm tra không rỗng kết hợp phương thức kiểm tra thuộc tập hợp.",
                  explanation:
                        "`s.notna() & ~s.isin(valid_codes)` chỉ bắt các giá trị thật sự có mặt nhưng không thuộc từ điển.",
            },
            {
                  id: "fb-4-2-2",
                  notebookId: "income_prediction",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-2"],
                  assesses: ["u-4-2-2"],
                  prompt: "Ép toàn bộ cột sang kiểu số và dừng báo lỗi ngay nếu phát hiện giá trị không phải số:",
                  codeTemplate:
                        "values = pd.___BLANK___(df[col], errors=___BLANK___)",
                  answer: "to_numeric",
                  blanks: [
                        {
                              id: "b1",
                              answer: "to_numeric",
                              hint: "Hàm Pandas ép kiểu an toàn sang số",
                        },
                        {
                              id: "b2",
                              answer: '"raise"',
                              hint: "Chế độ ném ngoại lệ ngay khi gặp ký tự bẩn",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "to_numeric",
                        '"raise"',
                        '"coerce"',
                        "astype",
                        '"ignore"',
                  ],
                  hint: "Hàm ép kiểu số của Pandas và chuỗi chế độ ném lỗi.",
                  explanation:
                        '`pd.to_numeric(s, errors="raise")` phát hiện ngay các ô chữ bẩn ẩn trong cột số.',
            },
            {
                  id: "fb-4-2-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-3"],
                  assesses: ["u-4-2-3"],
                  prompt: 'Tạo mặt nạ boolean chọn các dòng có tên nghề nghiệp chứa `"ENG"` (coi ô bị thiếu `NaN` là `False`):',
                  codeTemplate:
                        'mask = df["job"].___BLANK___.contains("ENG", ___BLANK___=False)',
                  answer: "str",
                  blanks: [
                        {
                              id: "b1",
                              answer: "str",
                              hint: "Thuộc tính truy cập các hàm chuỗi vector hóa",
                        },
                        {
                              id: "b2",
                              answer: "na",
                              hint: "Tham số gán giá trị thay thế cho ô NaN",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["str", "na", "dt", "fillna", "errors"],
                  hint: "Accessor chuỗi và tham số xử lý ô thiếu trong `.contains()`.",
                  explanation:
                        '`.str.contains("ENG", na=False)` trả về `Series` `bool` sạch không chứa `NaN`.',
            },
            {
                  id: "fb-4-2-3b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-3b"],
                  assesses: ["u-4-2-3b"],
                  prompt: 'Chuyển cột chuỗi `"created_at"` sang kiểu ngày giờ rồi rút lấy số thứ tự ngày trong tuần:',
                  codeTemplate:
                        'df["dow"] = pd.___BLANK___(df["created_at"]).___BLANK___.dayofweek',
                  answer: "to_datetime",
                  blanks: [
                        {
                              id: "b1",
                              answer: "to_datetime",
                              hint: "Hàm Pandas ép chuỗi ngày giờ sang datetime64",
                        },
                        {
                              id: "b2",
                              answer: "dt",
                              hint: "Accessor trích thuộc tính ngày/giờ trên Series datetime",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["to_datetime", "dt", "str", "to_numeric", "cat"],
                  hint: "Hàm chuyển sang datetime64 và bộ truy cập thuộc tính thời gian.",
                  explanation:
                        "`pd.to_datetime(...).dt.dayofweek` trích ngày trong tuần (`0..6`) hàng loạt trên toàn cột.",
            },
            {
                  id: "fb-4-2-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-4"],
                  assesses: ["u-4-2-4"],
                  prompt: "Chia biến thu nhập liên tục thành 4 nhóm theo phân vị (tứ phân vị đều số mẫu):",
                  codeTemplate:
                        "bins = pd.___BLANK___(train_income, q=4, labels=[0, 1, 2, 3])",
                  answer: "qcut",
                  choices: ["qcut", "cut", "quantile", "groupby"],
                  hint: "Hàm chia khoảng theo phân vị giúp mỗi nhóm có số lượng mẫu gần bằng nhau.",
                  explanation:
                        "`pd.qcut(s, q=4)` tự tìm các mốc `25%/50%/75%` để chia đều số lượng mẫu vào 4 nhóm.",
            },
            {
                  id: "fb-4-2-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-5"],
                  assesses: ["u-4-2-5"],
                  prompt: "Tạo cột trễ 1 ngày quá khứ cho bảng doanh số đã sắp xếp theo ngày:",
                  codeTemplate: 'df["prev_sales"] = df["sales"].___BLANK___(1)',
                  answer: "shift",
                  choices: ["shift", "rolling", "resample", "diff"],
                  hint: "Phương thức dịch hàng xuống `1` bước để lấy giá trị quá khứ.",
                  explanation:
                        "`.shift(1)` đưa giá trị ngày hôm trước xuống dòng hôm nay làm đặc trưng trễ.",
            },
            {
                  id: "fb-4-2-6",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-6"],
                  assesses: ["u-4-2-6"],
                  prompt: 'Định nghĩa cột phân loại có thứ tự logic `"Low" < "Mid" < "High"` để sắp xếp đúng:',
                  codeTemplate:
                        's = pd.___BLANK___(raw, categories=["Low", "Mid", "High"], ___BLANK___=True)',
                  answer: "Categorical",
                  blanks: [
                        {
                              id: "b1",
                              answer: "Categorical",
                              hint: "Lớp kiểu phân loại của Pandas",
                        },
                        {
                              id: "b2",
                              answer: "ordered",
                              hint: "Tham số bật thứ tự so sánh giữa các hạng mục",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "Categorical",
                        "ordered",
                        "Series",
                        "sorted",
                        "category",
                  ],
                  hint: "Tên lớp dữ liệu phân loại và tham số kích hoạt thứ tự so sánh.",
                  explanation:
                        "`pd.Categorical(..., ordered=True)` cho phép so sánh `<`, `>=` và sắp xếp theo đúng danh sách `categories`.",
            },
            {
                  id: "fb-4-3-1",
                  notebookId: "income_prediction",
                  cellIndex: 15,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-1"],
                  assesses: ["u-4-3-1"],
                  prompt: 'Giải mã toàn bộ cột mã số `SCHL` sang nhãn tên chữ theo từ điển tra cứu `dict_values["SCHL"]` (mã không có trong từ điển đổi thành `NaN`):',
                  codeTemplate:
                        'edu_names = df["SCHL"].astype(int).___BLANK___(dict_values["SCHL"])',
                  answer: "map",
                  choices: ["map", "replace", "apply", "rename"],
                  hint: "Phương thức ánh xạ từng phần tử theo từ điển tra cứu (thiếu khóa thành NaN).",
                  explanation:
                        "`.map(dict)` chuyển đổi cực nhanh toàn cột mã số sang tên nhãn tương ứng.",
            },
            {
                  id: "fb-4-3-1b",
                  notebookId: "income_prediction",
                  cellIndex: 23,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-1b"],
                  assesses: ["u-4-3-1b"],
                  prompt: 'Đặt cột `"raw_code"` làm Index để rút ra Series tra cứu sang `"group_code"`:',
                  codeTemplate:
                        'lookup = fod_table.___BLANK___("raw_code")["group_code"]',
                  answer: "set_index",
                  choices: ["set_index", "reset_index", "rename", "reindex"],
                  hint: "Phương thức chuyển một cột thành nhãn Index của bảng.",
                  explanation:
                        '`.set_index("raw_code")["group_code"]` tạo ngay Series tra cứu có khóa là `raw_code` để truyền vào `.map(lookup)`.',
            },
            {
                  id: "fb-4-3-2",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-2c"],
                  assesses: ["u-4-3-2c"],
                  prompt: "Đếm tần suất nhãn `[0, 1, 2]` và điền `0` nếu có nhãn vắng mặt hoàn toàn:",
                  codeTemplate:
                        "counts = y.value_counts().___BLANK___([0, 1, 2], ___BLANK___=0)",
                  answer: "reindex",
                  blanks: [
                        {
                              id: "b1",
                              answer: "reindex",
                              hint: "Phương thức ép Series khớp đúng bộ chỉ mục cho trước",
                        },
                        {
                              id: "b2",
                              answer: "fill_value",
                              hint: "Tham số gán giá trị thay thế cho nhãn thiếu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "reindex",
                        "fill_value",
                        "reset_index",
                        "fillna",
                        "sort_index",
                  ],
                  hint: "Phương thức khớp lại danh sách nhãn và tham số điền số mặc định.",
                  explanation:
                        "`.reindex([0, 1, 2], fill_value=0)` đảm bảo bảng đếm luôn đủ 3 lớp.",
            },
            {
                  id: "fb-4-3-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-3b"],
                  assesses: ["u-4-3-3b"],
                  prompt: 'Trích nhanh lát cắt dữ liệu tại giá trị `"MGR"` ở tầng `"job"` của `MultiIndex` `summary`:',
                  codeTemplate:
                        'mgr_slice = summary.___BLANK___("MGR", level="job")',
                  answer: "xs",
                  choices: ["xs", "loc", "unstack", "swaplevel"],
                  hint: "Phương thức viết tắt của cross-section trong Pandas.",
                  explanation:
                        "`.xs(key, level=...)` lấy mặt cắt trực tiếp tại một tầng bất kỳ trong `MultiIndex`.",
            },
            {
                  id: "fb-4-3-4",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-4d"],
                  assesses: ["u-4-3-4d"],
                  prompt: "Duyệt nhanh từng dòng của DataFrame `metadata` dạng tuple có tên thuộc tính (không kèm cột Index):",
                  codeTemplate:
                        "for row in metadata.___BLANK___(index=False):\n    fold = row.fold",
                  answer: "itertuples",
                  choices: ["itertuples", "iterrows", "items", "values"],
                  hint: "Phương thức duyệt từng hàng trả về namedtuple nhanh hơn `iterrows` nhiều lần.",
                  explanation:
                        "`itertuples(index=False)` cho phép đọc thẳng `row.ten_cot` với hiệu năng cao.",
            },
            {
                  id: "fb-4-3-4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-4b"],
                  assesses: ["u-4-3-4b"],
                  prompt: 'Nối ngang hai bảng `left_df` và `right_df` theo cột khóa `"user_id"`, giữ toàn bộ hàng của bảng trái:',
                  codeTemplate:
                        'merged = pd.___BLANK___(left_df, right_df, on="user_id", ___BLANK___="left")',
                  answer: "merge",
                  blanks: [
                        {
                              id: "b1",
                              answer: "merge",
                              hint: "Hàm nối bảng theo cột khóa kiểu SQL JOIN",
                        },
                        {
                              id: "b2",
                              answer: "how",
                              hint: "Tham số chọn kiểu join (left/inner/outer)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["merge", "how", "concat", "join_type", "axis"],
                  hint: "Hàm join theo khóa và tham số chỉ định kiểu nối giữ bảng trái.",
                  explanation:
                        '`pd.merge(left_df, right_df, on=..., how="left")` thực hiện phép Left Join theo cột khóa.',
            },
            {
                  id: "fb-4-3-4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-4c", "u-4-1-2"],
                  assesses: ["u-4-3-4c"],
                  prompt: "Xoay bảng điểm `report_dict` để tên từng lớp nằm theo hàng:",
                  codeTemplate:
                        "report_df = pd.DataFrame(report_dict).___BLANK___",
                  answer: "T",
                  choices: ["T", "round", "melt", "pivot", "head"],
                  hint: "Dùng thuộc tính chuyển vị của DataFrame để đổi hàng thành cột và ngược lại.",
                  explanation:
                        "`.T` chuyển vị DataFrame, đưa các cột cũ thành hàng mới.",
            },
            {
                  id: "fb-4-3-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-5"],
                  assesses: ["u-4-3-5"],
                  prompt: 'Nối tiếp một hàm xử lý bảng tùy biến `drop_outliers(d, col="price")` vào giữa chuỗi lệnh Pandas:',
                  codeTemplate:
                        'res = raw.dropna().___BLANK___(drop_outliers, col="price")',
                  answer: "pipe",
                  choices: ["pipe", "assign", "apply", "map"],
                  hint: "Phương thức truyền nguyên DataFrame hiện tại vào hàm xử lý tùy biến.",
                  explanation:
                        "`.pipe(fn, ...)` nhận cả `DataFrame` và truyền các tham số phụ tiếp theo vào `fn`.",
            },
            {
                  id: "fb-4-3-6",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-6b"],
                  assesses: ["u-4-3-6b"],
                  prompt: "Đọc lần lượt tệp CSV nhiều triệu dòng theo từng khối `100000` dòng một lượt:",
                  codeTemplate:
                        'for part in pd.read_csv("events.csv", ___BLANK___=100000):\n    total += len(part)',
                  answer: "chunksize",
                  choices: ["chunksize", "nrows", "usecols", "dtype"],
                  hint: "Tham số chia luồng đọc CSV thành các mảnh DataFrame nhỏ.",
                  explanation:
                        "`chunksize=100000` trả về iterator nhả từng mảnh `100.000` dòng để không làm tràn RAM.",
            },
            {
                  id: "fb-4-3-7",
                  notebookId: "income_prediction",
                  cellIndex: 38,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-7", "u-4-3-2b"],
                  assesses: ["u-4-3-7"],
                  prompt: "Vẽ Top-10 độ quan trọng đặc trưng dưới dạng cột ngang từ `Series` `imp` vào ô `ax[0, 1]`:",
                  codeTemplate:
                        "imp.___BLANK___(10).sort_values().plot.___BLANK___(ax=ax[0, 1])",
                  answer: "nlargest",
                  blanks: [
                        {
                              id: "b1",
                              answer: "nlargest",
                              hint: "Phương thức lọc ra 10 giá trị lớn nhất",
                        },
                        {
                              id: "b2",
                              answer: "barh",
                              hint: "Wrapper vẽ biểu đồ thanh ngang của Pandas",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["nlargest", "barh", "bar", "head", "hist"],
                  hint: "Lọc 10 phần tử cao nhất rồi dùng wrapper vẽ thanh nằm ngang.",
                  explanation:
                        "`.nlargest(10)` lấy Top-10 đặc trưng, `.sort_values()` xếp tăng dần để thanh dài nhất nằm trên cùng trong `.plot.barh(...)`.",
            },
            {
                  id: "fb-4-2-2d",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-2d"],
                  assesses: ["u-4-2-2d"],
                  prompt: "Đếm số ô thiếu trên từng cột của `df` và lấy chuỗi giá trị xuất hiện nhiều nhất ở cột phân loại `city`:",
                  codeTemplate:
                        'missing_counts = df.___BLANK___().sum()\ntop_city = df["city"].___BLANK___()[0]',
                  answer: "isna",
                  blanks: [
                        {
                              id: "b1",
                              answer: "isna",
                              hint: "Phương thức tạo mặt nạ True tại mỗi ô thiếu NaN/None",
                        },
                        {
                              id: "b2",
                              answer: "mode",
                              hint: "Phương thức tìm giá trị phổ biến nhất (trả về Series)",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["isna", "mode", "median", "mean", "dropna"],
                  hint: "Dùng `.isna().sum()` để đếm ô thiếu và `.mode()[0]` để rút giá trị phổ biến nhất.",
                  explanation:
                        '`df.isna().sum()` đếm số ô thiếu mỗi cột, còn `df["city"].mode()[0]` lấy phần tử đầu tiên của `Series` mode để điền cho cột phân loại.',
            },
            {
                  id: "fb-4-2-2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-2d", "u-4-2-2b"],
                  assesses: ["u-4-2-2b"],
                  prompt: 'Điền ô thiếu ở cột số `"age"` bằng trung vị và xóa những dòng thiếu ở cột bắt buộc `"city"`:',
                  codeTemplate:
                        'df["age"] = df["age"].___BLANK___(df["age"].median())\ndf = df.___BLANK___(subset=["city"])',
                  answer: "fillna",
                  blanks: [
                        {
                              id: "b1",
                              answer: "fillna",
                              hint: "Phương thức điền giá trị thay thế vào các ô NaN",
                        },
                        {
                              id: "b2",
                              answer: "dropna",
                              hint: "Phương thức xóa các hàng chứa NaN theo danh sách subset",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["fillna", "dropna", "drop", "replace", "mode"],
                  hint: "Dùng `.fillna(...)` để điền khuyết và `.dropna(subset=[...])` để xóa hàng thiếu ở cột chỉ định.",
                  explanation:
                        '`df["age"].fillna(df["age"].median())` điền trung vị vào ô thiếu, còn `df.dropna(subset=["city"])` chỉ xóa dòng thiếu cột `"city"`.',
            },
            {
                  id: "fb-4-2-5b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-2-5b"],
                  assesses: ["u-4-2-5b"],
                  prompt: 'Gom chuỗi thời gian `ts` (đã có `DatetimeIndex`) theo từng tuần `"W"` và lấy trung bình mỗi tuần:',
                  codeTemplate: 'weekly = ts.___BLANK___("W").mean()',
                  answer: "resample",
                  choices: ["resample", "rolling", "groupby", "shift"],
                  hint: "Phương thức gom khung thời gian theo tần suất như 'D', 'W', 'ME'.",
                  explanation:
                        '`ts.resample("W").mean()` gom các mốc trong từng tuần lại và tính trung bình cộng theo lịch thời gian.',
            },
            {
                  id: "fb-4-3-4b-concat",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-4f"],
                  assesses: ["u-4-3-4f"],
                  prompt: "Xếp chồng hai bảng `df1`, `df2` có cùng cột theo chiều dọc và đánh lại Index sạch `0..N-1`:",
                  codeTemplate:
                        "combined = pd.___BLANK___([df1, df2], axis=0, ___BLANK___=True)",
                  answer: "concat",
                  blanks: [
                        {
                              id: "b1",
                              answer: "concat",
                              hint: "Hàm xếp chồng danh sách DataFrame theo chiều dọc hoặc ngang",
                        },
                        {
                              id: "b2",
                              answer: "ignore_index",
                              hint: "Tham số đánh lại Index liên tục 0..N-1",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "concat",
                        "ignore_index",
                        "merge",
                        "reset_index",
                        "join",
                  ],
                  hint: "Dùng `pd.concat(..., axis=0, ignore_index=True)` khi ghép dọc hai bảng cùng cấu trúc cột.",
                  explanation:
                        "`pd.concat([df1, df2], axis=0, ignore_index=True)` nối thêm hàng và tạo lại Index sạch `0..N-1` không bị lặp chỉ số.",
            },
      ],
      reorders: [
            {
                  id: "ro-4-1-1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-1-1b", "u-4-1-3b", "u-4-2-1"],
                  assesses: ["u-4-1-1b", "u-4-1-3b", "u-4-2-1"],
                  prompt: "Sắp xếp thứ tự đúng quy trình lọc đối tượng lao động trưởng thành, đánh lại Index sạch và tạo bản sao an toàn để thêm cột mới:",
                  correctLines: [
                        'mask = (df["AGEP"] >= 18) & (df["WKHP"] >= 35)',
                        "sub = df[mask].reset_index(drop=True).copy()",
                        'sub["is_fulltime"] = 1',
                  ],
                  hint: "Tạo mặt nạ điều kiện trước, rồi lọc + reset_index + copy trước khi gán cột mới.",
                  explanation:
                        "Tạo mặt nạ boolean có ngoặc tròn `(...)` → lọc và gọi `reset_index(drop=True).copy()` để Index sạch `0..N-1` và tách khỏi bảng gốc → gán cột mới an toàn.",
            },
            {
                  id: "ro-4-3-2",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-2", "u-4-3-2b", "u-4-3-2d"],
                  assesses: ["u-4-3-2", "u-4-3-2b", "u-4-3-2d"],
                  prompt: 'Sắp xếp đúng thứ tự chuỗi lệnh gom nhóm theo học vấn `"SCHL"`, tính trung vị thu nhập `"PERNP"`, trả cột nhóm về cột thường và xuất CSV không kèm Index:',
                  correctLines: [
                        'summary = df.groupby("SCHL").agg(med=("PERNP", "median"))',
                        'summary = summary.reset_index().sort_values("med", ascending=False)',
                        'summary.to_csv("edu_income.csv", index=False)',
                  ],
                  hint: "Gom nhóm và tính agg trước, rồi reset_index + sort_values, cuối cùng mới to_csv.",
                  explanation:
                        'Gom nhóm và tính `agg` → `reset_index()` trả `"SCHL"` về cột thường rồi `sort_values` → `to_csv(..., index=False)` lưu tệp sạch không sinh cột `Unnamed: 0`.',
            },
      ],
};
