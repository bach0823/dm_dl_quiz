import type { StageDataBundle } from "./types";

export const STAGE_4_BUNDLE: StageDataBundle = {
      stageOrder: 4,
      id: "stage_4_pandas_dm",
      topic: "pandas_dm",
      title: "Giai đoạn 4: Pandas & Xử lý Dữ liệu Bảng (Intermediate)",
      description:
            "Làm chủ Series/DataFrame/Index alignment, loc vs iloc, SettingWithCopyWarning, to_numeric, .str/datetime, cut/qcut, rolling/shift/resample, Categorical(ordered=True), map vs replace, groupby, MultiIndex (stack/unstack/xs/swaplevel), pivot/merge/concat, assign/pipe, tối ưu RAM/chunksize và .plot.bar/.plot.barh.",
      outcome: "Làm chủ tiền xử lý, biến đổi và phân tích bảng dữ liệu lớn bằng Pandas; kiểm chứng khả năng chuyển giao qua income_prediction và metadata urbansound8k.",
      lessons: [
            {
                  groupCode: "4.1",
                  title: "Series, DataFrame, Index Alignment & Truy xuất (loc vs iloc)",
                  subtitle: "Căn chỉnh Index tự động, read_csv, info/describe/nunique/tolist, loc vs iloc & SettingWithCopyWarning.",
                  difficulty: "basic",
            },
            {
                  groupCode: "4.2",
                  title: "Lọc Vector hóa, Làm sạch Dữ liệu Bẩn, Chuỗi/Thời gian, Binning & Categorical",
                  subtitle: "&/|/~, to_numeric, fillna/dropna, .str/.dt, pd.cut vs pd.qcut, shift/rolling/resample và pd.Categorical(ordered=True).",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "4.3",
                  title: "Ánh xạ, Gom nhóm, MultiIndex, Xoay/Ghép Bảng, Tối ưu RAM & Vẽ nhanh",
                  subtitle: "map vs replace, set_index/get_dummies, groupby/agg/reindex, stack/unstack/xs/swaplevel, pivot/merge/concat/itertuples, assign/pipe, chunksize & .plot.bar.",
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
                  term: "Series, DataFrame, Index & Căn chỉnh theo Index (Index Alignment)",
                  signature:
                        "pd.Series(val, index=df.index) | df.reset_index(drop=True)",
                  meaning: "Trong Pandas, **`Index`** là nhãn định danh gắn cố định vào từng hàng (mặc định `0, 1, 2...` nhưng đi theo hàng khi bạn lọc hay sắp xếp). **`Series`** là một cột dữ liệu 1 chiều có gắn `Index`; **`DataFrame`** là bảng 2 chiều gồm nhiều `Series` dùng chung một `Index`.\n\nKhi bạn cộng/trừ/gán hai `Series`, Pandas thực hiện **Index Alignment**: nó tự động ghép các phần tử có **cùng nhãn `Index`** (thay vì ghép mù theo vị trí thứ tự 0, 1, 2). Nhãn nào chỉ có ở một bên sẽ cho ra **`NaN`** (ô thiếu/không xác định). Để tạo một cột hằng số khớp sẵn với bảng gốc, dùng `pd.Series(2, index=df.index)`. Sau khi lọc bớt dòng khiến `Index` bị nhảy cóc (vd `[1, 4]`), gọi `.reset_index(drop=True)` để đánh lại `Index` sạch `0..N-1` và **bỏ** `Index` cũ đi.",
                  why: "Giải thích vì sao trừ hai cột bị lệch `Index` lại sinh toàn `NaN`, và vì sao sau khi lọc dòng luôn phải gọi `.reset_index(drop=True)` trước khi truy xuất từ `0`.",
                  dataMechanism:
                        "`s1` có Index `[0, 1]`, `s2` có Index `[1, 2]` → `s1 + s2` chỉ cộng được nhãn chung `1`, còn nhãn `0` và `2` thiếu một vế nên thành `NaN`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"age": [15, 25, 35]})\nconst = pd.Series(2, index=df.index)\ns1 = pd.Series([10, 20], index=[0, 1])\ns2 = pd.Series([1, 2], index=[1, 2])\nprint("align:", (s1 + s2).to_dict())\nadult_rows = pd.DataFrame({"age": [25, 35]}, index=[1, 2])\nadults = adult_rows.reset_index(drop=True)\nprint("clean index:", adults.index.tolist(), "const len:", len(const))',
                  exampleOutput:
                        "align: {0: nan, 1: 21.0, 2: nan}\nclean index: [0, 1] const len: 3",
                  beginnerGotcha:
                        'Sau `df[mask]`, `Index` cũ vẫn giữ nguyên lỗ hổng (vd `[1, 2]`), nếu quên `reset_index(drop=True)` mà gọi `.loc[0]` sẽ lỗi `KeyError: 0`. Quên `drop=True` làm `Index` cũ biến thành cột rác tên `"index"`.',
                  realWorldLink:
                        "Mở khóa `reset_index(drop=True)` (`income` C7, C18, C19) và `labels = pd.Series(2, index=data.index)` (`income` C26).",
            },
            {
                  id: "u-4-1-2",
                  unitCode: "4.1.2",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  term: "Nạp & Khám phá cấu trúc bảng (read_csv, info, describe)",
                  signature: "pd.read_csv(path) | df.info() | df.describe()",
                  meaning: "`pd.read_csv(path)` đọc tệp CSV (văn bản phân tách bởi dấu phẩy) và trả về `DataFrame`. Trong card này, ta dùng CSV để giới thiệu cách nạp bảng; các nguồn dữ liệu chuyên biệt khác cần được học riêng.\n\nNgay khi có bảng, cần khám phá nhanh bằng 2 lệnh:\n- **`df.info()`**: liệt kê tên từng cột, số ô có dữ liệu (`Non-Null Count`), kiểu dữ liệu (`Dtype` như `int64`, `float64`, `str`/`object`) và dung lượng RAM.\n- **`df.describe()`**: tính tóm tắt thống kê mô tả cho các cột số (`count`, trung bình `mean`, độ lệch chuẩn `std`, `min`, tứ phân vị `25%/50%/75%`, `max`).",
                  why: "Phát hiện ngay cột số bị đọc nhầm thành chữ (`object`/`str`) do lẫn ký tự bẩn, kiểm tra cột thiếu dữ liệu và nắm phân phối giá trị trước khi làm sạch.",
                  dataMechanism:
                        "`df.info()` báo `Dtype` là `str`/`object` ở cột lẽ ra là số nghĩa là có chữ lẫn bên trong; `df.describe()` giúp phát hiện giá trị ngoại lai (vd tuổi âm hoặc quá lớn).",
                  exampleFromNotebook:
                        'import io, pandas as pd\ncsv_txt = "cls,age\\ndog,3\\ncat,5\\ndog,4"\ndf = pd.read_csv(io.StringIO(csv_txt))\ndf.info()\nprint(df.describe().round(2).to_dict())',
                  exampleOutput:
                        "<class 'pandas.DataFrame'>\nRangeIndex: 3 entries, 0 to 2\nData columns (total 2 columns):\n #   Column  Non-Null Count  Dtype\n---  ------  --------------  -----\n 0   cls     3 non-null      str  \n 1   age     3 non-null      int64\ndtypes: int64(1), str(1)\nmemory usage: 189.0 bytes\n{'age': {'count': 3.0, 'mean': 4.0, 'std': 1.0, 'min': 3.0, '25%': 3.5, '50%': 4.0, '75%': 4.5, 'max': 5.0}}\n# Pandas 3.x hiển thị Dtype `str`; Pandas 2.x hiển thị `object` và số byte RAM khác nhau theo phiên bản.",
                  beginnerGotcha:
                        'Mặc định `df.describe()` bỏ qua các cột chữ — phải truyền `df.describe(include="all")` mới xem được cột phân loại (`unique`, `top`, `freq`).',
                  realWorldLink:
                        "Mở khóa `df.info()` / `.describe()` (`income` C12) và `pd.read_csv` (`us` C6).",
            },
            {
                  id: "u-4-1-2b",
                  unitCode: "4.1.2b",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  term: "Đếm giá trị phân biệt & Chuyển sang list (.nunique(), .drop_duplicates(), .tolist())",
                  signature: "s.nunique() | df.drop_duplicates() | s.tolist()",
                  meaning: "Khi cần biết một cột phân loại có bao nhiêu nhãn khác nhau (để mã hóa hoặc vẽ biểu đồ):\n- **`s.nunique()`** đếm **số lượng** giá trị khác nhau (mặc định bỏ qua `NaN`; truyền `dropna=False` nếu muốn đếm cả `NaN`).\n- **`df.drop_duplicates()`** (hoặc `s.drop_duplicates()`) loại bỏ các dòng/giá trị trùng lặp, chỉ giữ lần xuất hiện đầu tiên.\n- **`s.tolist()`** chuyển `Series` thành `list` Python thuần để truyền vào vòng lặp, Matplotlib hoặc lập chỉ mục `0..K-1`.",
                  why: "Kiểm tra số lớp duy nhất trong tập dữ liệu (vd 10 lớp âm thanh, 25 nhóm nghề) và trích danh sách nhãn sạch chuẩn thứ tự.",
                  dataMechanism:
                        'Chuỗi `["dog", "cat", "dog"]`: `.nunique()` trả `2` (`int`), `.drop_duplicates().tolist()` trả `["dog", "cat"]` (`list[str]`).',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"id": [1, 0, 1], "cls": ["dog", "cat", "dog"]})\nprint("nunique:", df["cls"].nunique())\nnames = df.drop_duplicates()["cls"].tolist()\nprint("list:", names, type(names).__name__)',
                  exampleOutput: "nunique: 2\nlist: ['dog', 'cat'] list",
                  beginnerGotcha:
                        "`s.unique()` trả về mảng NumPy (`ndarray`), còn `s.tolist()` trả về `list` Python thuần; `s.nunique()` trả về một số nguyên `int` (không tính `NaN` nếu không đặt `dropna=False`).",
                  realWorldLink:
                        'Mở khóa `.nunique()` (`income` C18, C19) và `.drop_duplicates()["class"].tolist()` (`us` C6).',
            },
            {
                  id: "u-4-1-3",
                  unitCode: "4.1.3",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  term: 'Truy xuất Cột & Hàng: df["c"] vs df[["c"]], df.loc vs df.iloc',
                  signature:
                        'df["c"] vs df[["c"]] | df.loc[label_slice] vs df.iloc[pos_slice]',
                  meaning: '**Chọn cột**: `df["c"]` (1 cặp ngoặc vuông) trả về **`Series` (1D)**; `df[["c"]]` (2 cặp ngoặc vì truyền vào một `list` tên cột) trả về **`DataFrame` (2D)**.\n\n**Chọn hàng**:\n- **`df.loc[...]`** truy xuất theo **nhãn Index** (và tên cột). Khi cắt lát `loc[a:b]`, Pandas **bao gồm cả điểm cuối `b`**.\n- **`df.iloc[...]`** truy xuất theo **vị trí số nguyên `0..N-1`** (bất kể nhãn Index là gì). Khi cắt lát `iloc[a:b]`, Pandas **bỏ điểm cuối `b`** giống hệt Python slice.',
                  why: "Tránh nhầm lẫn giữa 1D `Series` và 2D `DataFrame` khi truyền vào hàm ML, và tránh lệch 1 dòng khi cắt lát bằng `loc` vs `iloc`.",
                  dataMechanism:
                        "Trên bảng có Index `[10, 20, 30, 40]`: `df.loc[10:20]` lấy nhãn `10` và `20` (**2 dòng**); `df.iloc[0:2]` lấy vị trí `0` và `1` (bỏ `2`, cũng **2 dòng**, nhưng dùng `df.iloc[10:20]` sẽ rỗng vì vượt quá độ dài!).",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [10, 20, 30, 40]}, index=[100, 200, 300, 400])\nprint("1D:", type(df["a"]).__name__, "2D:", type(df[["a"]]).__name__)\nprint("loc 100:200 ->", df.loc[100:200, "a"].tolist())\nprint("iloc 0:2 ->", df.iloc[0:2]["a"].tolist())',
                  exampleOutput:
                        "1D: Series 2D: DataFrame\nloc 100:200 -> [10, 20]\niloc 0:2 -> [10, 20]",
                  beginnerGotcha:
                        "Khi Index là số `0..9`, `df.loc[0:3]` trả về **4 dòng** (`0, 1, 2, 3`), còn `df.iloc[0:3]` chỉ trả về **3 dòng** (`0, 1, 2`) — rất dễ sai lệch 1 dòng nếu không phân biệt nhãn vs vị trí!",
                  realWorldLink:
                        "Mở khóa `iloc[train_rows]` (`income` C26, C28), `loc[len(fod_table)]` (`income` C19) và `metadata.iloc[0]` (`us` C49).",
            },
            {
                  id: "u-4-1-3b",
                  unitCode: "4.1.3b",
                  stageOrder: 4,
                  lessonGroup: "4.1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  term: "An toàn khi gán dữ liệu: SettingWithCopyWarning, .copy() & df.loc[mask, col] = val",
                  signature:
                        'sub = df[mask].copy() | df.loc[mask, "col"] = val',
                  meaning: 'Khi viết gán lồng hai ngoặc kiểu `df[df["a"] >= 20]["b"] = 1` (chained assignment), bước đầu `df[...]` có thể trả về một bản sao tạm thời thay vì vùng nhớ của `df` gốc. Kết quả là lệnh gán sau **không lưu được vào `df`** (trên Pandas cũ báo `SettingWithCopyWarning`, trên Pandas 3.0 báo `ChainedAssignmentError` hoặc bỏ qua).\n\nCó 2 cách viết chuẩn:\n1. Nếu muốn **tách bảng con** để xử lý riêng: gọi `.copy()` ngay khi tách (`sub = df[mask].copy()`).\n2. Nếu muốn **sửa trực tiếp trên `df` gốc**: gộp thành **1 bước** bằng `df.loc[mask, "col"] = val`.',
                  why: "Đảm bảo mọi thao tác tạo/sửa cột luôn cập nhật đúng bảng mong muốn, không bị mất âm thầm.",
                  dataMechanism:
                        '`df.loc[df["a"] >= 20, "b"] = 1` định vị trực tiếp các ô thỏa điều kiện trên `df` rồi gán giá trị mới vào đúng vị trí đó.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [10, 20, 30], "b": [0, 0, 0]})\ndf.loc[df["a"] >= 20, "b"] = 1\nsub = df[df["a"] >= 20].copy()\nsub["c"] = 99\nprint("df b:", df["b"].tolist(), "sub c:", sub["c"].tolist())',
                  exampleOutput: "df b: [0, 1, 1] sub c: [99, 99]",
                  beginnerGotcha:
                        'Tuyệt đối tránh `df[mask]["col"] = val` (hai cặp ngoặc vuông nối tiếp để gán). Luôn dùng `df.loc[mask, "col"] = val` hoặc `.copy()`.',
                  realWorldLink:
                        "Mở khóa `df[cols].copy()` (`income` C6, C7) và gán nhãn lớp bằng `.loc` trên `income_prediction`.",
            },
            {
                  id: "u-4-2-1",
                  unitCode: "4.2.1",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  term: "Toán tử lọc &, |, ~, .isin() & .notna() / .isna()",
                  signature:
                        '(df["A"] > 0) & (df["B"] == 1) | vals.notna() & ~vals.isin(valid_keys)',
                  meaning: 'So sánh một cột `Series` (vd `df["A"] > 0`) tạo ra một **mặt nạ boolean (boolean mask)** — là một `Series` chứa `True`/`False` cho từng hàng; khi truyền `df[mask]`, Pandas chỉ giữ lại các hàng `True`.\n\nĐể ghép nhiều điều kiện trên từng hàng:\n- **`&`** (VÀ), **`|`** (HOẶC), **`~`** (PHỦ ĐỊNH — đảo `True` ↔ `False`).\n- **`.isin(tap_hop)`**: trả `True` nếu giá trị nằm trong tập cho phép.\n- **`.isna()` / `.notna()`**: kiểm tra ô bị thiếu (`NaN`/`None`) hoặc có dữ liệu.',
                  why: "Lọc đúng nhóm đối tượng phân tích (độ tuổi lao động, giờ làm việc) và phát hiện ngay mọi mã lạ nằm ngoài từ điển cho phép.",
                  dataMechanism:
                        "Python `and`/`or`/`not` chỉ hiểu 1 giá trị đơn lẻ nên báo lỗi trên `Series`; `&`/`|`/`~` thực hiện đối chiếu từng phần tử (element-wise) trên toàn cột.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([1, 2, 99, None])\nvalid = {1, 2}\nbad_mask = s.notna() & ~s.isin(valid)\neither_mask = (s == 1) | s.isna()\nprint("bad:", bad_mask.sum(), "either:", either_mask.tolist())',
                  exampleOutput: "bad: 1 either: [True, False, False, True]",
                  beginnerGotcha:
                        '**Bắt buộc bọc ngoặc tròn `(...)` quanh từng điều kiện so sánh** trước khi ghép `&` hoặc `|` (viết `df["A"] > 0 & df["B"] > 0` sẽ lỗi vì `&` có độ ưu tiên cao hơn `>`!). Không dùng `and`/`or`/`not` trên `Series`.',
                  realWorldLink:
                        "Mở khóa toàn bộ bước lọc đối tượng (`income` C7), kiểm tra mã ngoài từ điển (`income` C9), thống kê thiếu (`income` C10) và kiểm tra nhất quán (`income` C11).",
            },
            {
                  id: "u-4-2-2",
                  unitCode: "4.2.2",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: 'Ép kiểu số an toàn: pd.to_numeric(..., errors="raise"|"coerce") vs .astype()',
                  signature:
                        'pd.to_numeric(s, errors="raise" | "coerce") | s.astype("int64")',
                  meaning: 'Chỉ cần một ô chữ `"bad"` hoặc `"N/A"` lọt vào cột số, cả cột sẽ mang kiểu chữ (`str`/`object`) và không thể cộng/trừ/tính trung bình.\n- **`s.astype("int64")`**: ép kiểu trực tiếp rất nhanh, nhưng sẽ **báo lỗi ngay** nếu cột chứa chữ bẩn hoặc ô thiếu `NaN`.\n- **`pd.to_numeric(s, errors="raise")`**: chuyển chuỗi số sang kiểu số thực/nguyên; gặp chữ bẩn lập tức ném lỗi (`ValueError`) để kiểm tra dữ liệu.\n- **`pd.to_numeric(s, errors="coerce")`**: chuyển các chữ bẩn không đọc thành số được thành **`NaN`** (và vì `NaN` là số thực nên cột kết quả mang kiểu `float64`).',
                  why: 'Phát hiện dữ liệu bẩn ẩn trong cột số (chế độ `"raise"`) hoặc biến chữ bẩn thành `NaN` để xử lý tiếp (chế độ `"coerce"`) trước khi tính toán.',
                  dataMechanism:
                        '`Series(["20", "bad", "30"])`: `.astype(int)` báo lỗi ngay; `pd.to_numeric(..., errors="coerce")` trả về `[20.0, NaN, 30.0]` (`float64`).',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series(["20", "bad", "30"])\ncoerced = pd.to_numeric(s, errors="coerce")\nprint("coerce:", coerced.tolist(), coerced.dtype)\nclean = pd.Series(["20", "30"]).astype("int64")\nprint("astype:", clean.tolist(), clean.dtype)',
                  exampleOutput:
                        "coerce: [20.0, nan, 30.0] float64\nastype: [20, 30] int64",
                  beginnerGotcha:
                        'Một cột đang có `NaN` không thể gọi thẳng `.astype("int64")` vì kiểu `int64` chuẩn không chứa được `NaN` — phải `.fillna(...)` hoặc `.dropna()` trước.',
                  realWorldLink:
                        'Mở khóa `pd.to_numeric(..., errors="raise")` (`income` C9, C21) và `.astype("int64")` (`income` C23).',
            },
            {
                  id: "u-4-2-2b",
                  unitCode: "4.2.2b",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Xử lý ô thiếu & dòng trùng (.fillna(), .dropna(), .drop(), .drop_duplicates())",
                  signature:
                        "s.fillna(0) | df.dropna() | df.drop(columns=[...]) | df.drop_duplicates()",
                  meaning: "Sau khi phát hiện ô thiếu (`NaN`/`None`), cột dư thừa hoặc dòng trùng lặp, ta dùng 4 thao tác làm sạch:\n- **`.fillna(val)`**: điền giá trị thay thế `val` vào mọi ô `NaN`.\n- **`.dropna()`**: xóa toàn bộ các hàng có chứa ít nhất một `NaN`.\n- **`.drop(columns=[...])`**: xóa các cột không cần dùng.\n- **`.drop_duplicates()`**: giữ lại 1 bản duy nhất cho các hàng giống hệt nhau.",
                  why: "Nhiều estimator thông dụng (đặc biệt các mô hình tuyến tính và dựa trên khoảng cách) không nhận `NaN`; khả năng hỗ trợ phụ thuộc vào estimator và phiên bản Scikit-learn, nên cần kiểm tra tài liệu hoặc xử lý thiếu phù hợp. Dòng trùng lặp cũng có thể làm sai lệch thống kê và đánh giá.",
                  dataMechanism:
                        "Cả 4 phương thức đều **trả về bản sao mới** đã làm sạch và không tự sửa bảng gốc nếu bạn không gán lại biến `df = ...`.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"a": [1.0, None, 1.0], "tmp": [9, 8, 9]})\nfilled = df["a"].fillna(0).tolist()\nclean = df.drop(columns=["tmp"]).dropna().drop_duplicates()\nprint("filled:", filled, "clean:", clean["a"].tolist())',
                  exampleOutput: "filled: [1.0, 0.0, 1.0] clean: [1.0]",
                  beginnerGotcha:
                        "Gọi `df.dropna()` hay `df.drop_duplicates()` một mình mà quên gán lại `df = df.dropna()` sẽ làm bảng `df` vẫn giữ nguyên rác như cũ.",
                  realWorldLink:
                        "Mở khóa `fillna(0)` (`income` C10), `drop(columns=...)` (`income` C18) và `drop_duplicates()` (`us` C6).",
            },
            {
                  id: "u-4-2-3",
                  unitCode: "4.2.3",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Xử lý Chuỗi Vector hóa (.str.strip, .str.split, .str.contains)",
                  signature:
                        's.str.strip() | s.str.split("-") | s.str.contains("eng", na=False)',
                  meaning: 'Một chuỗi Python đơn lẻ có `.strip()`, `.split()`, nhưng một cột `Series` chứa hàng vạn chuỗi thì không có trực tiếp các hàm đó. Bạn phải đi qua bộ truy cập **`.str`** để chạy hàm chuỗi hàng loạt lên toàn bộ phần tử và tự bỏ qua ô `NaN`:\n- **`.str.strip()`**: cắt khoảng trắng thừa ở đầu và cuối mỗi chuỗi.\n- **`.str.split("-")`**: tách mỗi chuỗi thành `list` các đoạn theo dấu phân cách.\n- **`.str.contains("ENG", na=False)`**: kiểm tra chuỗi có chứa `"ENG"` không (`na=False` ép ô `NaN` thành `False` thay vì để `NaN`).',
                  why: "Làm sạch khoảng trắng, tách từ khóa hoặc lọc văn bản trên hàng chục nghìn dòng chỉ trong 1 biểu thức không cần vòng `for`.",
                  dataMechanism:
                        '`s.str.strip()` trả về `Series` chuỗi sạch; nối tiếp `.str.contains("ENG", na=False)` trả về `Series` `bool` sạch dùng lọc ngay `df[...]`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([" MGR-A ", None, " ENG-B "])\nclean = s.str.strip()\nprint("split:", clean.str.split("-").tolist())\nprint("has ENG:", clean.str.contains("ENG", na=False).tolist())',
                  exampleOutput:
                        "split: [['MGR', 'A'], nan, ['ENG', 'B']]\nhas ENG: [False, False, True]",
                  beginnerGotcha:
                        "Gọi trực tiếp `s.strip()` thiếu `.str` sẽ báo `AttributeError`. Khi dùng `.str.contains(...)` trên cột có `NaN` mà quên `na=False`, kết quả bị trộn `NaN` gây lỗi `ValueError` khi đưa vào `df[...]`.",
                  realWorldLink:
                        "Làm sạch cột văn bản danh mục trước khi mã hóa hoặc lọc dữ liệu bảng thực chiến.",
            },
            {
                  id: "u-4-2-3b",
                  unitCode: "4.2.3b",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Xử lý Thời gian (pd.to_datetime & .dt.*)",
                  signature:
                        "dt = pd.to_datetime(s) | dt.dt.year | dt.dt.month | dt.dt.dayofweek",
                  meaning: "Cột ngày tháng đọc từ CSV ban đầu chỉ là chuỗi chữ nên không thể sắp xếp theo lịch hay trích xuất thứ/tháng. Hàm **`pd.to_datetime(s)`** chuyển toàn cột sang kiểu thời gian chuẩn **`datetime64`**. Sau khi chuyển kiểu, bạn dùng bộ truy cập **`.dt`** để trích hàng loạt:\n- **`.dt.year`**, **`.dt.month`**: lấy năm, tháng.\n- **`.dt.dayofweek`**: lấy số thứ tự ngày trong tuần (`0` = Thứ 2 … `6` = Chủ nhật).",
                  why: "Tạo các đặc trưng thời gian (ngày cuối tuần, tháng cao điểm, quý) cho bài toán phân tích và dự báo bảng.",
                  dataMechanism:
                        '`pd.to_datetime` phân tích chuỗi `"2026-05-01"` thành mốc thời gian `datetime64`, sau đó `.dt.dayofweek` đọc ra `4` (Thứ 6).',
                  exampleFromNotebook:
                        'import pandas as pd\ndt = pd.to_datetime(pd.Series(["2026-05-01", "2026-05-04"]))\nprint("dtype:", dt.dtype)\nprint("year:", dt.dt.year.tolist(), "month:", dt.dt.month.tolist(), "dow:", dt.dt.dayofweek.tolist())',
                  exampleOutput:
                        "dtype: datetime64[us]\nyear: [2026, 2026] month: [5, 5] dow: [4, 0]\n# Pandas 3.x mặc định `datetime64[us]`; Pandas 2.x thường là `datetime64[ns]`.",
                  beginnerGotcha:
                        "Gọi `.dt` trên cột chuỗi chưa ép qua `pd.to_datetime` sẽ báo `AttributeError: Can only use .dt accessor with datetimelike values`.",
                  realWorldLink:
                        "Kỹ năng trích xuất đặc trưng thời gian chuẩn trong các bài toán Data Mining thực tế.",
            },
            {
                  id: "u-4-2-4",
                  unitCode: "4.2.4",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Rời rạc hóa Biến liên tục (pd.cut vs pd.qcut)",
                  signature:
                        "pd.cut(s, bins=[0, 18, 60, 120]) | pd.qcut(s, q=3, labels=[0, 1, 2])",
                  meaning: "**Rời rạc hóa (binning)** là biến đổi cột số liên tục (tuổi, thu nhập) thành các nhãn nhóm rời rạc (vd Thấp/Trung bình/Cao).\n- **`pd.cut(s, bins=[...])`**: chia khoảng theo **ngưỡng giá trị cố định** do bạn tự đặt (vd `[0, 30, 60, 100]` → khoảng `(0, 30]`, `(30, 60]`, `(60, 100]`).\n- **`pd.qcut(s, q=3)`**: tự tính các mốc **phân vị (quantile)** — tức giá trị chia dữ liệu thành `q` phần có **số lượng mẫu gần bằng nhau** (vd mốc `33.3%` và `66.7%`).",
                  why: "Chuyển bài toán hồi quy số liên tục thành bài toán phân loại nhiều lớp cân bằng hoặc gom nhóm tuổi để vẽ biểu đồ.",
                  dataMechanism:
                        "`pd.cut` giữ khoảng cách giá trị đều (có thể có nhóm rất ít mẫu); `pd.qcut(s, q=3)` điều chỉnh độ rộng khoảng để mỗi nhóm chứa ~1/3 tổng số mẫu.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([12, 25, 38, 52, 70, 95])\nprint("cut:", pd.cut(s, bins=[0, 30, 60, 100], labels=["L", "M", "H"]).tolist())\nprint("qcut:", pd.qcut(s, q=3, labels=[0, 1, 2]).tolist())',
                  exampleOutput:
                        "cut: ['L', 'L', 'M', 'M', 'H', 'H']\nqcut: [0, 0, 1, 1, 2, 2]",
                  beginnerGotcha:
                        "Chạy `pd.qcut` trên **toàn bộ dữ liệu trước khi chia `train/test`** là lỗi rò rỉ dữ liệu (`Data Leakage`) vì bạn đã dùng thông tin tập `test` để tính mốc phân vị! Phải tính mốc `quantile` chỉ trên tập `train` rồi áp sang `test`.",
                  realWorldLink:
                        "Nền tảng giải thích cách chia 3 mức thu nhập `Low/Middle/High` bằng `quantile(1/3)` & `quantile(2/3)` trên tập train (`income` C26).",
            },
            {
                  id: "u-4-2-5",
                  unitCode: "4.2.5",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Chuỗi thời gian nâng cao (.shift(), .rolling(), .resample())",
                  signature:
                        's.shift(1) | s.rolling(window=3).mean() | ts.resample("W").mean()',
                  meaning: 'Với dữ liệu đã sắp xếp theo trình tự thời gian:\n- **`.shift(k)`**: đẩy giá trị xuống `k` hàng để lấy giá trị quá khứ làm đặc trưng trễ (lag feature); `k` hàng đầu chưa có quá khứ sẽ thành `NaN`.\n- **`.rolling(window=k).mean()`**: trượt một cửa sổ kích thước `k` qua từng hàng để tính trung bình trượt của `k` mốc gần nhất.\n- **`.resample("W").mean()`**: gom các hàng có **`DatetimeIndex`** (Index kiểu thời gian) lại theo khung thời gian mới (`"W"` = theo tuần, `"ME"` = cuối tháng) rồi tính trung bình mỗi khung.',
                  why: "Các bài toán dự báo chuỗi thời gian (doanh số, giá, cảm biến) cần nắm xu hướng quá khứ nhưng tuyệt đối không được nhìn trộm tương lai.",
                  dataMechanism:
                        "`[10, 20, 30, 40]`: `.shift(1)` dời sang `[NaN, 10, 20, 30]`; `.rolling(2).mean()` ở vị trí thứ 2 tính `(10+20)/2 = 15.0`.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([10, 20, 30, 40])\nprint("lag1:", s.shift(1).tolist())\nprint("roll2:", s.rolling(2).mean().tolist())\nidx = pd.date_range("2026-01-01", periods=10, freq="D")\nts = pd.Series(range(10), index=idx)\nprint("weekly:", ts.resample("W").mean().round(1).tolist())',
                  exampleOutput:
                        "lag1: [nan, 10.0, 20.0, 30.0]\nroll2: [nan, 15.0, 25.0, 35.0]\nweekly: [1.5, 6.5]",
                  beginnerGotcha:
                        "Truyền số âm `shift(-1)` kéo giá trị **tương lai** lên dòng hiện tại gây rò rỉ tương lai (`Lookahead Bias`)! Ngoài ra, nếu quên sắp xếp theo thời gian trước khi `.shift()`/`.rolling()`, kết quả trượt sẽ sai hoàn toàn.",
                  realWorldLink:
                        "Chuẩn Pandas Intermediate cho bài toán dự báo Time Series ngoài 2 notebook.",
            },
            {
                  id: "u-4-2-6",
                  unitCode: "4.2.6",
                  stageOrder: 4,
                  lessonGroup: "4.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Kiểu Phân loại Có Thứ tự (pd.Categorical(..., ordered=True))",
                  signature:
                        'pd.Categorical(s, categories=["Low", "Middle", "High"], ordered=True)',
                  meaning: 'Nếu để cột phân loại ở dạng chữ `str`, khi gọi `.sort_values()`, Pandas xếp theo bảng chữ cái (`"High" < "Low" < "Middle"` — sai hoàn toàn về mặt ngữ nghĩa).\n\n**`pd.Categorical(s, categories=[...], ordered=True)`** gắn thứ tự logic rõ ràng đúng theo danh sách `categories` bạn khai báo và lưu ngầm bằng mã số nguyên `0, 1, 2...` (đọc qua **`.cat.codes`**). Nhờ vậy `.sort_values()` và phép so sánh `s >= "Middle"` hoạt động đúng thứ tự thực tế.',
                  why: "Bảo đảm bảng tổng hợp và biểu đồ cột theo trình độ học vấn hoặc mức thu nhập tự động xếp đúng từ thấp đến cao.",
                  dataMechanism:
                        'Với `categories=["Low", "Middle", "High"], ordered=True`, `"Low"` ứng mã `0`, `"Middle"` ứng `1`, `"High"` ứng `2` trong `.cat.codes`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series(pd.Categorical(["High", "Low", "Middle"], categories=["Low", "Middle", "High"], ordered=True))\nprint("sorted:", s.sort_values().tolist())\nprint("codes:", s.cat.codes.tolist(), "ge Mid:", (s >= "Middle").tolist())',
                  exampleOutput:
                        "sorted: ['Low', 'Middle', 'High']\ncodes: [2, 0, 1] ge Mid: [True, False, True]",
                  beginnerGotcha:
                        "Mọi giá trị có trong dữ liệu nhưng **không nằm trong danh sách `categories=[...]`** sẽ tự động biến thành **`NaN`** (mã `-1` trong `.cat.codes`) mà không hề báo lỗi!",
                  realWorldLink:
                        "Mở khóa giữ thứ tự học vấn `SCHL` / mức thu nhập (`income` C15, C16, C26) và chuẩn hóa trước `OrdinalEncoder` (`GĐ 6`).",
            },
            {
                  id: "u-4-3-1",
                  unitCode: "4.3.1",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Ánh xạ & Biến đổi giá trị (Series.map() vs .replace() & .apply())",
                  signature: "s.map(d) vs s.replace(d) | s.apply(fn)",
                  meaning: "Ba cách biến đổi từng phần tử trên cột `Series`:\n- **`.map(dict)`**: tra cứu từng phần tử trong từ điển `dict` để đổi sang giá trị mới; phần tử nào **không có khóa trong `dict` sẽ biến thành `NaN`**.\n- **`.replace(dict)`**: chỉ thay những phần tử khớp khóa trong `dict`, phần tử không khớp được **giữ nguyên**.\n- **`.apply(fn)`**: gọi hàm Python tùy biến `fn` lên từng phần tử (hoặc từng cột/hàng của `DataFrame`) khi không có hàm vector hóa sẵn — linh hoạt nhưng chạy chậm hơn `.map(dict)` và phép toán vector hóa.",
                  why: "Giải mã cột mã số sang tên văn bản dễ đọc (như mã học vấn → tên bằng cấp) hoặc áp dụng công thức/hàm tùy biến lên từng phần tử.",
                  dataMechanism:
                        '`Series([1, 2, 99])` với `{1: "Nam", 2: "Nu"}`: `.map()` cho `["Nam", "Nu", NaN]`, còn `.replace()` giữ nguyên `99` → `["Nam", "Nu", 99]`.',
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([1, 2, 99])\nd = {1: "Nam", 2: "Nu"}\nprint("map:", s.map(d).tolist())\nprint("replace:", s.replace(d).tolist())\nprint("apply:", s.apply(lambda x: x * 10).tolist())',
                  exampleOutput:
                        "map: ['Nam', 'Nu', nan]\nreplace: ['Nam', 'Nu', 99]\napply: [10, 20, 990]",
                  beginnerGotcha:
                        'Trong Python, số `16.0` và `16` so sánh bằng nhau và có cùng hash, nên khóa float `16.0` vẫn khớp key int `16` trong `.map()`. Chuỗi `"16"` thì không khớp số `16`; hãy chuẩn hóa kiểu khóa có chủ đích và xử lý giá trị thiếu trước khi ép kiểu nếu cần.',
                  realWorldLink:
                        'Mở khóa `.astype(int).map(dict_values["SCHL"])` (`income` C15) và `.apply(pd.to_numeric)` (`income` C21).',
            },
            {
                  id: "u-4-3-1b",
                  unitCode: "4.3.1b",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Đặt Index, Đổi tên cột & One-Hot Encoding (.set_index(), .rename(), pd.get_dummies())",
                  signature:
                        'table.set_index("raw")["group"] | df.rename(columns={...}) | pd.get_dummies(df)',
                  meaning: '- **`.set_index("col")`**: chuyển một cột thành `Index` của bảng (rất tiện để biến bảng 2 cột thành bảng tra cứu nhanh `table.set_index("raw")["group"]` truyền vào `.map()`).\n- **`.rename(columns={"cu": "moi"})`**: đổi tên cột mà không làm thay đổi dữ liệu.\n- **`pd.get_dummies(df, columns=[...])`**: thực hiện **One-Hot Encoding** — tách một cột chữ phân loại (vd `["cat", "dog"]`) thành nhiều cột nhị phân riêng biệt (`cls_cat`, `cls_dog` mang `True`/`False` hoặc `0`/`1`) để mô hình toán học xử lý được.',
                  why: "Chuẩn hóa tên cột sạch sẽ, tạo bảng tra cứu mã nhóm nhanh và biến cột chữ thành các cột số nhị phân cho phân tích.",
                  dataMechanism:
                        "`pd.get_dummies` tạo ra mỗi giá trị phân biệt một cột mới mang `True`/`False` (`dtype=bool`, hoặc `dtype=int` để ra `0/1`).",
                  exampleFromNotebook:
                        'import pandas as pd\ntbl = pd.DataFrame({"raw": [101, 102], "grp": ["IT", "HR"]})\nlookup = tbl.set_index("raw")["grp"]\ndf = pd.DataFrame({"code": [101, 102]}).rename(columns={"code": "job"})\ndf["grp"] = df["job"].map(lookup)\nprint(pd.get_dummies(df, columns=["grp"], dtype=int).to_dict("list"))',
                  exampleOutput:
                        "{'job': [101, 102], 'grp_HR': [0, 1], 'grp_IT': [1, 0]}",
                  beginnerGotcha:
                        "Cả `.set_index()` và `.rename()` đều trả về `DataFrame` mới (không tự sửa bảng gốc nếu không gán lại). Với `pd.get_dummies()`, nếu cột có quá nhiều giá trị riêng lẻ (hàng nghìn ID), số cột sinh ra sẽ bùng nổ.",
                  realWorldLink:
                        'Mở khóa `.set_index("raw_code")["group_code"]` & `.rename` (`income` C23).',
            },
            {
                  id: "u-4-3-2",
                  unitCode: "4.3.2",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Gom nhóm & Tổng hợp dữ liệu (groupby().agg().reset_index())",
                  signature:
                        'df.groupby("col").agg(ten_moi=("x", "fn")).reset_index()',
                  meaning: '`groupby` thực hiện quy trình 3 bước **Split – Apply – Combine** (Tách nhóm – Tính toán – Gộp bảng):\n1. **`df.groupby("edu")`**: tách các hàng có cùng giá trị `"edu"` vào từng nhóm.\n2. **`.agg(n=("pay", "size"), med=("pay", "median"))`**: tính toán thống kê trên từng nhóm và đặt luôn tên cột kết quả rõ nghĩa (`n`, `med`).\n3. **`.reset_index()`**: mặc định cột khóa nhóm (`"edu"`) bị đưa lên làm `Index` của bảng kết quả; gọi `.reset_index()` để trả nó về làm cột bình thường.',
                  why: "Tổng hợp số lượng mẫu và thu nhập trung vị theo từng trình độ học vấn hoặc vùng miền chỉ trong 1 câu lệnh.",
                  dataMechanism:
                        'Nhóm `"A"` có 1 dòng `[40]` → `n=1, med=40.0`; nhóm `"B"` có 2 dòng `[60, 80]` → `n=2, med=70.0`.',
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"edu": ["B", "A", "B"], "pay": [60, 40, 80]})\nsummary = df.groupby("edu").agg(n=("pay", "size"), med=("pay", "median")).reset_index()\nprint(summary)',
                  exampleOutput:
                        "  edu  n   med\n0   A  1  40.0\n1   B  2  70.0",
                  beginnerGotcha:
                        'Quên `.reset_index()` sau `.groupby(...).agg(...)` khiến cột nhóm nằm ở `Index` nên bạn không thể truy xuất `summary["edu"]` như cột thông thường.',
                  realWorldLink:
                        'Mở khóa `groupby("SCHL").agg(...)` (`income` C15).',
            },
            {
                  id: "u-4-3-2b",
                  unitCode: "4.3.2b",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Xếp hạng, Nhãn cực trị, Khớp Index & Xuất CSV (sort_values, nlargest, idxmin, reindex, to_csv)",
                  signature:
                        "s.sort_values() | s.nlargest(k) | s.idxmin() | s.reindex(keys, fill_value=0) | df.to_csv(p, index=False)",
                  meaning: "Các thao tác hoàn thiện kết quả thống kê & lưu trữ:\n- **`.sort_values()`**: sắp xếp tăng/giảm dần theo giá trị.\n- **`.nlargest(k)`**: lấy nhanh `k` phần tử có giá trị lớn nhất.\n- **`.idxmin()`**: trả về **nhãn Index** của phần tử nhỏ nhất (không phải giá trị min, cũng không phải vị trí `0..N-1`).\n- **`.value_counts()`**: đếm số lần xuất hiện của mỗi giá trị khác nhau.\n- **`.reindex(keys, fill_value=0)`**: ép `Series` khớp đúng bộ nhãn `keys` mong muốn; nhãn nào vắng mặt được điền `0`.\n- **`df.to_csv(path, index=False)`**: xuất bảng ra tệp CSV sạch, bỏ qua cột `Index` để không sinh cột rác `Unnamed: 0`.",
                  why: "Xếp hạng Top-10 đặc trưng quan trọng, tìm fold có sai số thấp nhất và bảo đảm bảng đếm luôn đủ mọi lớp dù có lớp bằng `0`.",
                  dataMechanism:
                        "Trên `s = Series([0.5, 0.2], index=[10, 20])`, `s.idxmin()` trả `20`. Với `value_counts().reindex([0, 1, 2], fill_value=0)`, nhãn `2` vắng mặt vẫn hiện `0`.",
                  exampleFromNotebook:
                        'import pandas as pd\ns = pd.Series([0.5, 0.2, 0.8], index=[10, 20, 30])\nprint("idxmin:", s.idxmin(), "top2:", s.nlargest(2).to_dict())\ncounts = pd.Series([0, 0, 1]).value_counts().reindex([0, 1, 2], fill_value=0)\nprint("reindexed:", counts.to_dict())\nprint(pd.DataFrame({"x": [1, 2]}).to_csv(index=False, lineterminator="\\n").strip())',
                  exampleOutput:
                        "idxmin: 20 top2: {30: 0.8, 10: 0.5}\nreindexed: {0: 2, 1: 1, 2: 0}\nx\n1\n2",
                  beginnerGotcha:
                        'Nhầm `idxmin()` trả về giá trị min hoặc vị trí `0..N-1` (thực tế nó trả về **nhãn Index**!). Quên `index=False` trong `to_csv` làm lần sau đọc lại sẽ dính thêm cột rác `"Unnamed: 0"`.',
                  realWorldLink:
                        "Mở khóa `reindex` (`income` C26), `nlargest(10)` (`income` C38), `idxmin()` (`us` C28) và `to_csv(..., index=False)` (`income` C18, C19).",
            },
            {
                  id: "u-4-3-3",
                  unitCode: "4.3.3",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "MultiIndex nâng cao (.stack(), .unstack(), .xs(), .swaplevel())",
                  signature:
                        "s.unstack(fill_value=0) | df.stack() | s.xs(key, level=...) | s.swaplevel()",
                  meaning: 'Khi nhóm theo từ 2 cột trở lên (`df.groupby(["sex", "edu"])`), Pandas tạo **`MultiIndex`** — tức `Index` nhiều tầng (tầng ngoài `sex`, tầng trong `edu`). Bốn phép biến đổi chính:\n- **`.unstack(fill_value=0)`**: bẻ tầng Index trong cùng lên làm **cột ngang** để nhìn thành bảng chéo 2D.\n- **`.stack()`**: gập ngược các cột ngang xuống thành tầng Index hàng.\n- **`.xs(key, level=...)`** (cross-section): trích lát cắt dữ liệu tại một giá trị `key` thuộc tầng `level` bất kỳ.\n- **`.swaplevel()`**: đổi vị trí hai tầng Index cho nhau.',
                  why: "Đọc và biến đổi linh hoạt mọi bảng tổng hợp nhiều chiều (`groupby` đa khóa hoặc bảng thống kê đa tầng).",
                  dataMechanism:
                        "`s` có 3 tổ hợp `(sex, edu)` → `s.unstack(fill_value=0)` thành bảng hàng `sex` × cột `edu`, đồng thời thay tổ hợp thiếu `(2, 21)` bằng `0`. Vì vậy `.stack()` tạo 4 mục và không khôi phục đúng dữ liệu gốc; bỏ `fill_value` để giữ `NaN` nếu cần round-trip không mất thông tin.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"sex": [1, 1, 2], "edu": [16, 21, 16], "pay": [40, 80, 50]})\ns = df.groupby(["sex", "edu"])["pay"].median()\nwide = s.unstack(fill_value=0)\nprint(wide)\nprint("restack len:", len(wide.stack()))\nprint("xs edu=16:", s.xs(16, level="edu").to_dict())\nprint("swap:", s.swaplevel().sort_index().index.tolist()[:2])',
                  exampleOutput:
                        "edu    16    21\nsex            \n1    40.0  80.0\n2    50.0   0.0\nrestack len: 4\nxs edu=16: {1: 40.0, 2: 50.0}\nswap: [(16, 1), (16, 2)]",
                  beginnerGotcha:
                        "Nếu một tổ hợp bị thiếu, `.unstack()` mặc định điền **`NaN`**; truyền `fill_value=0` chỉ khi số `0` thật sự có nghĩa là không có giá trị. Điền `0` làm mất thông tin phân biệt giữa tổ hợp thiếu và giá trị đo bằng `0`, nên `.stack()` sau đó không thể khôi phục `Series` ban đầu. Sau `.swaplevel()`, nên gọi `.sort_index()` để Index được sắp lại gọn gàng trước khi cắt lát.",
                  realWorldLink:
                        "Nền tảng Pandas Intermediate xử lý mọi đầu ra `groupby` nhiều cột và `pivot_table`.",
            },
            {
                  id: "u-4-3-4",
                  unitCode: "4.3.4",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Xoay bảng (pivot_table, crosstab, melt & .T)",
                  signature: "pd.pivot_table | pd.crosstab | pd.melt | df.T",
                  meaning: 'Dữ liệu bảng có 2 dáng: **dạng dài (long-form)** — mỗi quan sát là một hàng — và **dạng rộng (wide-form)** — mỗi nhóm trải thành một cột.\n- **`pd.pivot_table(df, index=..., columns=..., values=..., aggfunc="mean")`**: xoay bảng dài thành bảng rộng 2D và tự gộp các ô trùng bằng `aggfunc`.\n- **`pd.crosstab(s1, s2)`**: tạo bảng tần suất chéo đếm số lần xuất hiện từng cặp `(s1, s2)`.\n- **`pd.melt(df, id_vars=[...])`**: gộp ngược nhiều cột rộng thành 2 cột dài (`variable`, `value`) chuẩn cho Seaborn.\n- **`df.T`**: chuyển vị trực tiếp hàng ↔ cột.',
                  why: "Tổng hợp bảng đối chiếu nhiều chiều và chuyển đổi linh hoạt giữa dáng bảng rộng và dài.",
                  dataMechanism:
                        "`pivot_table` và `crosstab` biến bảng dọc thành ma trận 2D; `melt` làm chiều ngược lại; `.T` đổi trục hàng và cột.",
                  exampleFromNotebook:
                        'import pandas as pd\ndf = pd.DataFrame({"grp": ["A", "A", "B"], "cls": ["X", "Y", "X"], "v": [10, 20, 30]})\npt = pd.pivot_table(df, index="grp", columns="cls", values="v", aggfunc="mean", fill_value=0)\nprint("pivot:\\n", pt)\nprint("crosstab:\\n", pd.crosstab(df["grp"], df["cls"]))\nprint("melt:", pd.melt(pt.reset_index(), id_vars=["grp"]).to_dict("records")[:2])\nprint("T:\\n", pt.T)',
                  exampleOutput:
                        "pivot:\n cls     X     Y\ngrp            \nA    10.0  20.0\nB    30.0   0.0\ncrosstab:\n cls  X  Y\ngrp      \nA    1  1\nB    1  0\nmelt: [{'grp': 'A', 'cls': 'X', 'value': 10.0}, {'grp': 'B', 'cls': 'X', 'value': 30.0}]\nT:\n grp     A     B\ncls            \nX    10.0  30.0\nY    20.0   0.0",
                  beginnerGotcha:
                        'Dùng `df.pivot(...)` khi có cặp `(index, columns)` bị trùng lặp sẽ báo `ValueError`; lúc đó cần dùng `pd.pivot_table(..., aggfunc="mean")` để tự gộp.',
                  realWorldLink:
                        "Mở khóa `pd.DataFrame(report).T.round(4)` (`income` C37).",
            },
            {
                  id: "u-4-3-4b",
                  unitCode: "4.3.4b",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Nối bảng (merge vs concat) & Duyệt dòng nhanh (itertuples)",
                  signature:
                        'pd.merge(a, b, on="id", how="left") | pd.concat([a, b]) | df.itertuples(index=False)',
                  meaning: '- **`pd.merge(a, b, on="id", how="left")`**: nối ngang hai bảng dựa trên **cột khóa chung** (giống SQL JOIN). `how="left"` giữ toàn bộ hàng của bảng trái `a` và điền `NaN` nếu bảng `b` không có khóa tương ứng.\n- **`pd.concat([a, b], axis=0)`**: xếp chồng các bảng theo chiều dọc (`axis=0`, thêm hàng) hoặc ghép sát cạnh nhau (`axis=1`, thêm cột) theo vị trí/Index mà không cần khóa chung.\n- **`df.itertuples(index=False)`**: khi bắt buộc phải duyệt từng dòng bằng vòng `for`, `itertuples` trả về `namedtuple` (một `tuple` cho phép đọc phần tử theo tên như `r.id`) nên nhẹ và nhanh hơn rất nhiều so với `iterrows()`.',
                  why: "Ghép bảng đặc trưng từ nhiều nguồn và duyệt hàng nghìn dòng metadata âm thanh mà không bị thắt cổ chai tốc độ.",
                  dataMechanism:
                        '`pd.merge` so khớp cột `"id"`; `pd.concat([a, a], ignore_index=True)` nối đuôi hai bảng và đánh lại Index; `itertuples` cho phép đọc `row.ten_cot`.',
                  exampleFromNotebook:
                        'import pandas as pd\na = pd.DataFrame({"id": [1, 2], "val": [10, 20]})\nb = pd.DataFrame({"id": [1], "tag": ["ok"]})\nprint("merge:", pd.merge(a, b, on="id", how="left").fillna("missing").to_dict("records"))\nprint("concat len:", len(pd.concat([a, a], ignore_index=True)))\nfor r in a.itertuples(index=False):\n    print("row:", r.id, r.val)',
                  exampleOutput:
                        "merge: [{'id': 1, 'val': 10, 'tag': 'ok'}, {'id': 2, 'val': 20, 'tag': 'missing'}]\nconcat len: 4\nrow: 1 10\nrow: 2 20",
                  beginnerGotcha:
                        "Trong `pd.merge`, nếu cột khóa có giá trị trùng ở cả 2 bảng sẽ gây **bùng nổ số dòng** (tích Đề-các `m × n`)! Với `itertuples()`, tên cột có khoảng trắng hoặc bắt đầu bằng số sẽ tự đổi thành `_1`, `_2`...",
                  realWorldLink:
                        "Mở khóa `itertuples(index=False)` (`us` C13, C16).",
            },
            {
                  id: "u-4-3-5",
                  unitCode: "4.3.5",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Pipeline Bảng Sạch với .assign() & .pipe()",
                  signature:
                        'df.assign(new_col=lambda d: d["a"] * d["b"]).pipe(custom_fn, threshold=10)',
                  meaning: "Thay vì tạo hàng loạt biến tạm `df1`, `df2` hoặc sửa trực tiếp dễ dính `SettingWithCopyWarning`, bạn có thể nối chuỗi lệnh (method chaining):\n- **`.assign(new_col=lambda d: ...)`**: trả về một bản sao `DataFrame` mới có thêm/cập nhật cột `new_col` mà không đụng bảng gốc. Tham số `d` trong `lambda` đại diện cho chính `DataFrame` đang chạy tới bước đó.\n- **`.pipe(fn, ...)`**: chuyển tiếp toàn bộ `DataFrame` hiện tại vào hàm xử lý tùy biến `fn(df, ...)` ngay giữa chuỗi.",
                  why: "Viết luồng biến đổi bảng sạch từ trên xuống dưới, dễ đọc, **loại bỏ triệt để `SettingWithCopyWarning`**.",
                  dataMechanism:
                        "Mỗi bước `.assign(...)` / `.pipe(...)` nhận đầu vào là `DataFrame` của bước trước và trả ra một `DataFrame` mới nối thẳng sang bước kế tiếp.",
                  exampleFromNotebook:
                        'import pandas as pd\ndef keep_min(d, col, val): return d[d[col] >= val]\ndf = pd.DataFrame({"h": [20, 40], "rate": [15, 25]})\nout = df.assign(pay=lambda d: d["h"] * d["rate"]).pipe(keep_min, col="pay", val=500)\nprint(out.to_dict("records"))',
                  exampleOutput: "[{'h': 40, 'rate': 25, 'pay': 1000}]",
                  beginnerGotcha:
                        'Bên trong `.assign(a=..., b=df["a"] * 2)`, nếu bạn viết thẳng `df["a"]` thay vì `lambda d: d["a"]`, Python sẽ đọc cột `"a"` từ `df` cũ ban đầu chứ không thấy cột `"a"` vừa tạo ngay trước đó!',
                  realWorldLink:
                        "Chuẩn viết code Pandas Intermediate sạch cho các pipeline tiền xử lý dữ liệu sản xuất.",
            },
            {
                  id: "u-4-3-6",
                  unitCode: "4.3.6",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "pandas_dm",
                  term: "Tối ưu RAM (category, downcast) & Đọc File Lớn theo Mảnh (chunksize)",
                  signature:
                        's.astype("category") | pd.to_numeric(s, downcast="integer") | pd.read_csv(p, chunksize=N)',
                  meaning: 'Với bảng hàng triệu dòng dễ tràn bộ nhớ:\n- **`s.astype("category")`**: chuyển cột chữ lặp lại nhiều lần (vd `"dog"`, `"cat"`) sang lưu bằng mã số nguyên nhỏ + bảng tra cứu chung, giảm RAM cực mạnh.\n- **`pd.to_numeric(s, downcast="integer"|"float")`**: thu gọn kích thước số từ 64-bit xuống 8/16/32-bit vừa đủ chứa giá trị.\n- **`pd.read_csv(p, chunksize=N)`**: không nạp cả tệp cùng lúc mà trả về iterator nhả từng mảnh `DataFrame` con gồm `N` dòng mỗi lượt `for`.',
                  why: "Giảm lượng RAM tiêu thụ đi 5–10× trên bảng lớn và tránh lỗi tràn bộ nhớ `MemoryError` khi đọc tệp CSV lớn hơn RAM.",
                  dataMechanism:
                        "`df.memory_usage(deep=True).sum()` đo RAM thực tế; `chunksize=2` đọc 4 dòng thành 2 mảnh `DataFrame` mỗi mảnh 2 dòng.",
                  exampleFromNotebook:
                        'import io, pandas as pd\ndf = pd.DataFrame({"cls": ["dog", "cat", "dog"] * 100, "x": [1, 2, 3] * 100})\nbefore = df.memory_usage(deep=True).sum()\ndf["cls"] = df["cls"].astype("category")\ndf["x"] = pd.to_numeric(df["x"], downcast="integer")\nafter = df.memory_usage(deep=True).sum()\nchunks = [len(c) for c in pd.read_csv(io.StringIO("a\\n1\\n2\\n3\\n4"), chunksize=2)]\nprint("RAM:", before, "->", after, "chunks:", chunks)',
                  exampleOutput:
                        "RAM: 5832 -> 755 chunks: [2, 2]  # Số byte thực tế thay đổi theo phiên bản Pandas/Python",
                  beginnerGotcha:
                        "Gọi `df.memory_usage()` thiếu `deep=True` sẽ báo **thấp giả tạo** dung lượng thực của các cột chuỗi! Ngoài ra, nếu ép cột toàn giá trị duy nhất (như ID riêng lẻ) thành `category` lại khiến tốn **nhiều RAM hơn** vì phải lưu thêm bảng tra cứu.",
                  realWorldLink:
                        "Mở rộng xử lý tệp PUMS / dữ liệu log hàng chục triệu dòng ngoài 2 notebook.",
            },
            {
                  id: "u-4-3-7",
                  unitCode: "4.3.7",
                  stageOrder: 4,
                  lessonGroup: "4.3",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  term: "Vẽ nhanh từ Pandas (.plot.bar, .plot.barh(ax=...)) & ax.containers",
                  signature:
                        'ax = df.set_index("name")[cols].plot.bar(...) | s.plot.barh(ax=ax) | ax.containers',
                  meaning: "`Series` và `DataFrame` tích hợp sẵn hàm vẽ Matplotlib qua **`.plot.bar(...)`** (cột đứng) và **`.plot.barh(...)`** (cột ngang): tự lấy `Index` làm nhãn trục, các cột số làm nhóm cột và trả về đối tượng `Axes`.\n\nKhi vẽ nhiều biểu đồ trên lưới `subplots`, truyền **`ax=axes[r, c]`** để nhúng thẳng vào ô mong muốn. Khi vẽ cột nhóm, **`ax.containers`** chứa danh sách các `BarContainer` (mỗi chuỗi cột là một container) để lặp qua gắn nhãn số liệu bằng `ax.bar_label(container)`.",
                  why: "Vẽ nhanh biểu đồ so sánh đa mô hình hoặc Top-10 đặc trưng trực tiếp từ bảng trong 1–2 dòng mà vẫn tùy biến đầy đủ bằng Matplotlib OOP.",
                  dataMechanism:
                        '`df.set_index("model")[["cv", "test"]].plot.bar(...)` tạo 2 `BarContainer` trong `ax.containers`; truyền `ax=axes[1]` vẽ `.plot.barh(ax=axes[1])` vào ô thứ hai.',
                  exampleFromNotebook:
                        'import pandas as pd, matplotlib.pyplot as plt\ndf = pd.DataFrame({"model": ["CART", "RF"], "cv": [0.71, 0.74], "test": [0.70, 0.74]})\nfig, axes = plt.subplots(1, 2, figsize=(8, 3))\nax = df.set_index("model")[["cv", "test"]].plot.bar(ax=axes[0], rot=0)\ndf.set_index("model")["test"].plot.barh(ax=axes[1])\nprint("containers:", len(ax.containers))\nplt.close(fig)',
                  exampleOutput: "containers: 2",
                  beginnerGotcha:
                        "Quên `.set_index(...)` trước khi gọi `.plot.bar()` làm trục X hiện số thứ tự `0, 1, 2...` thay vì tên nhóm! Trong lưới `subplots`, quên truyền `ax=axes[r, c]` khiến Pandas mở hẳn một khung hình mới bên ngoài lưới.",
                  realWorldLink:
                        "Mở khóa trực tiếp `plot_df.set_index(...).plot.bar(...)` + `ax.containers` (`income` C34) và `.nlargest(10).sort_values().plot.barh(ax=ax[0, 0])` (`income` C38).",
            },
      ],
      mcqs: [
            {
                  id: "q-4-1-1-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-1-1"],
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
                  prerequisites: ["u-4-1-2"],
                  prompt: "Khi mới đọc một file CSV lớn, hai lệnh `df.info()` và `df.describe()` khác nhau ở điểm nào?",
                  options: [
                        "`df.info()` liệt kê kiểu dữ liệu và số giá trị non-null từng cột; `df.describe()` tính thống kê mô tả",
                        "`df.info()` vẽ biểu đồ phân phối; `df.describe()` hiển thị 5 dòng đầu của bảng",
                        "`df.info()` tự xóa dòng thiếu `NaN`; `df.describe()` tự điền giá trị trung bình",
                        "Cả hai lệnh cho kết quả giống hệt nhau, chỉ khác tên gọi",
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
                  prompt: 'Cách viết nào dưới đây an toàn để cập nhật cột `"tag"` thành `1` cho các hàng thỏa `df["age"] >= 18` trên bảng `df` gốc mà không gặp `SettingWithCopyWarning`/lỗi gán?',
                  options: [
                        '`df[df["age"] >= 18]["tag"] = 1`',
                        '`df.loc[df["age"] >= 18, "tag"] = 1`',
                        '`df.iloc[df["age"] >= 18]["tag"] = 1`',
                        '`df[["tag"]][df["age"] >= 18] = 1`',
                  ],
                  correctIndex: 1,
                  explanation:
                        'Gán qua 1 bước `df.loc[mask, "tag"] = 1` sửa trực tiếp trên `df` gốc, tránh gán lồng hai ngoặc `df[mask]["tag"] = 1` vốn dễ ghi vào bản sao tạm.',
            },
            {
                  id: "q-4-2-1-a",
                  notebookId: "income_prediction",
                  cellIndex: 7,
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-1"],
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
                  prompt: 'Khi cột `"SCHL"` chứa chuỗi `"bad"` lẫn trong các số `"16"`, `"21"`, kết quả của `pd.to_numeric(s, errors="coerce")` là gì?',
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
                  prerequisites: ["u-4-2-2b"],
                  prompt: "Sau khi chạy `df.drop_duplicates()`, vì sao kiểm tra lại vẫn thấy các dòng trùng lặp còn nguyên trong `df`?",
                  options: [
                        "`drop_duplicates()` chỉ xóa được trùng lặp ở cột đầu tiên",
                        "`drop_duplicates()` trả về bản sao mới, chưa gán lại `df = df.drop_duplicates()`",
                        "Phải gọi `df.fillna(0)` trước thì `drop_duplicates()` mới có tác dụng",
                        "`drop_duplicates()` chỉ hoạt động trên `Series`, không chạy trên `DataFrame`",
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
                  prompt: 'Vì sao dòng `df[df["desc"].str.contains("ENG")]` có thể lỗi `ValueError: Cannot mask with non-boolean array containing NA / NaN values`?',
                  options: [
                        'Từ khóa `"ENG"` bắt buộc viết chữ thường mới khớp trong `.str.contains()`',
                        "Phải gọi `.tolist()` sau `.str.contains()` mới dùng lọc DataFrame được",
                        'Cột `"desc"` chứa `NaN` làm mặt nạ lẫn `NaN` — cần thêm `na=False`',
                        "Phương thức `.str.contains()` không chạy trên DataFrame nhiều hơn 1 cột",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Khi cột có `NaN`, `.str.contains(...)` mặc định trả về `NaN` tại ô trống đó; truyền `na=False` ép ô `NaN` thành `False` để lọc an toàn.",
            },
            {
                  id: "q-4-2-3b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-3b"],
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
                  prompt: "Chọn tất cả phát biểu đúng khi so sánh `pd.cut` và `pd.qcut`:",
                  options: [
                        "`pd.cut(s, bins=[0, 18, 60, 100])` chia theo các mốc giá trị cố định do bạn chỉ định",
                        "`pd.qcut(s, q=3)` chia theo phân vị sao cho số mẫu trong 3 nhóm gần bằng nhau",
                        "Trong ML, nên chạy `pd.qcut` trên cả bảng trước `train_test_split` để tránh lệch mốc",
                        "Nếu phân phối quá lệch có thể xuất hiện bin có 0 phần tử trong `pd.cut`",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "Chạy `pd.qcut` trên toàn bảng trước khi chia tập sẽ rò rỉ phân phối tập test vào ngưỡng chia (`Data Leakage`); cần tính phân vị trên `train` riêng.",
            },
            {
                  id: "q-4-2-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-2-5"],
                  prompt: "Với `s = pd.Series([10, 20, 30, 40])`, kết quả của `s.rolling(2).mean().tolist()` là gì?",
                  options: [
                        "[nan, 10.0, 20.0, 30.0]",
                        "[15.0, 25.0, 35.0, nan]",
                        "[10.0, 15.0, 25.0, 35.0]",
                        "[nan, 15.0, 25.0, 35.0]",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Cửa sổ kích thước `2` chưa đủ 2 phần tử ở vị trí đầu (`NaN`), từ vị trí thứ 2 tính `(10+20)/2 = 15.0`, `(20+30)/2 = 25.0`, `(30+40)/2 = 35.0`.",
            },
            {
                  id: "q-4-2-6-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-2-6"],
                  prompt: 'Chuyện gì xảy ra khi tạo `pd.Categorical(["Low", "High", "Ultra"], categories=["Low", "High"], ordered=True)`?',
                  options: [
                        'Phần tử `"Ultra"` không có trong `categories` bị chuyển thành `NaN`',
                        "Pandas tự động sắp xếp lại theo thứ tự bảng chữ cái",
                        'Lệnh báo `KeyError: "Ultra"` ngay lập tức',
                        'Phần tử `"Ultra"` tự động được thêm vào cuối danh sách categories',
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mọi giá trị không nằm trong `categories` đều biến thành `NaN` một cách âm thầm khi chuyển sang `Categorical`.",
            },
            {
                  id: "q-4-3-1-a",
                  notebookId: "income_prediction",
                  cellIndex: 15,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-1"],
                  prompt: 'Cho `s = pd.Series([1, 2, 99])` và `d = {1: "A", 2: "B"}`. Phần tử thứ 3 của `s.map(d)` và `s.replace(d)` lần lượt là gì?',
                  options: ["NaN và NaN", "NaN và 99", "99 và NaN", "99 và 99"],
                  correctIndex: 1,
                  explanation:
                        "`.map(d)` biến các giá trị không có khóa trong `d` thành `NaN`, còn `.replace(d)` chỉ thay những giá trị khớp và giữ nguyên `99`.",
            },
            {
                  id: "q-4-3-1-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "trace",
                  prerequisites: ["u-4-3-1b"],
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
                  prompt: "Cho Series `s = pd.Series([0.5, 0.2, 0.8], index=[10, 20, 30])`. Giá trị của `s.idxmin()` là bao nhiêu?",
                  options: ["0.2", "1", "20", "10"],
                  correctIndex: 2,
                  explanation:
                        "`idxmin()` trả về **nhãn Index** tại vị trí giá trị nhỏ nhất (`0.2`), tức nhãn `20` (không phải giá trị `0.2` hay vị trí `1`).",
            },
            {
                  id: "q-4-3-2-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-2"],
                  prompt: 'Khi gọi `df.groupby("city").agg(n=("sales", "size")).reset_index()`, tác dụng của `.reset_index()` ở cuối là gì?',
                  options: [
                        "Sắp xếp các thành phố theo thứ tự giảm dần của `n`",
                        "Xóa toàn bộ các dòng có giá trị `sales` bị thiếu `NaN`",
                        'Đổi tên cột kết quả từ `"n"` thành `"size"`',
                        'Đưa cột khóa nhóm `"city"` từ Index trở lại thành cột dữ liệu bình thường',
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
                  prompt: "Trên bảng `MultiIndex`, phương thức `.unstack()` thực hiện thao tác xoay chiều nào?",
                  options: [
                        "Gộp toàn bộ các cấp Index thành 1 cột chuỗi duy nhất",
                        "Đưa một cấp của **chỉ mục hàng** lên làm **cấp cột** (xoay dọc → ngang)",
                        "Đảo ngược thứ tự từ trên xuống dưới của mọi dòng",
                        "Xóa hoàn toàn các cấp Index và đặt lại `0..N-1`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.unstack()` xoay một cấp Index hàng thành cấp cột (làm bảng rộng ra), ngược chiều với `.stack()`.",
            },
            {
                  id: "q-4-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "spot_bug",
                  prerequisites: ["u-4-3-4b"],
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
                  prerequisites: ["u-4-3-4"],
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
                  prerequisites: ["u-4-3-6"],
                  prompt: "Khi muốn biết chính xác dung lượng RAM thực tế mà các cột chuỗi đang chiếm trong DataFrame, cần dùng câu lệnh nào?",
                  options: [
                        "`df.dtypes.value_counts()`",
                        "`df.memory_usage()` (mặc định)",
                        "`df.memory_usage(deep=True).sum()`",
                        "`len(df) * df.shape[1]`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Nếu thiếu `deep=True`, Pandas chỉ cộng kích thước con trỏ mà bỏ qua phần dữ liệu chuỗi ký tự nằm bên dưới.",
            },
            {
                  id: "q-4-3-7-a",
                  notebookId: "income_prediction",
                  cellIndex: 34,
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-7"],
                  prompt: 'Trong `for container in ax.containers: ax.bar_label(container, fmt="%.4f")`, đối tượng `ax.containers` chứa cái gì?',
                  options: [
                        "Các đường lưới ngang dọc bên trong biểu đồ Matplotlib",
                        "Danh sách chú thích văn bản nằm ở góc trên bên phải",
                        "Các khung viền ngoài cùng bao quanh toàn bộ Figure",
                        "Các nhóm thanh cột (`BarContainer`) theo từng cột số vẽ bởi `plot.bar`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Khi vẽ biểu đồ cột nhóm (vd `cv` và `test`), mỗi chuỗi cột là một `BarContainer` trong `ax.containers` để gắn nhãn từng chuỗi.",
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
                  prerequisites: ["u-4-1-1"],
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
                  prerequisites: ["u-4-1-2b"],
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
                  prompt: "Truy xuất các dòng theo mảng vị trí số nguyên `train_rows` trên Series `PERNP`:",
                  codeTemplate:
                        'q1 = data["PERNP"].___BLANK___[train_rows].quantile(1 / 3)',
                  answer: "iloc",
                  choices: ["iloc", "loc", "at", "iat"],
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
                  prerequisites: ["u-4-2-1"],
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
                  prompt: 'Tìm các dòng có tên nghề nghiệp chứa `"ENG"` (coi ô bị thiếu `NaN` là `False`):',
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
                  prompt: "Chia biến thu nhập liên tục thành 4 nhóm theo phân vị (tứ phân vị đều số mẫu):",
                  codeTemplate:
                        "bins = pd.___BLANK___(train_income, q=4, labels=[0, 1, 2, 3])",
                  answer: "qcut",
                  choices: ["qcut", "cut", "quantile", "groupby"],
                  hint: "Hàm chia khoảng theo phân vị có chữ q (quantile) ở đầu.",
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
                  prompt: 'Giải mã toàn bộ cột mã số `SCHL` sang nhãn tên chữ theo từ điển tra cứu `dict_values["SCHL"]`:',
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
                  prerequisites: ["u-4-3-2b"],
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
                  prerequisites: ["u-4-3-3"],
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
                  prerequisites: ["u-4-3-4b"],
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
                  prerequisites: ["u-4-3-4"],
                  prompt: "Xoay bảng điểm `report_dict` để từng lớp nằm theo hàng rồi làm tròn 4 chữ số thập phân:",
                  codeTemplate:
                        "report_df = pd.DataFrame(report_dict).___BLANK___.___BLANK___(4)",
                  answer: "T",
                  blanks: [
                        {
                              id: "b1",
                              answer: "T",
                              hint: "Thuộc tính chuyển vị hàng thành cột của DataFrame",
                        },
                        {
                              id: "b2",
                              answer: "round",
                              hint: "Phương thức làm tròn số thập phân",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["T", "round", "melt", "pivot", "head"],
                  hint: "Thuộc tính chuyển vị ma trận/bảng và hàm làm tròn.",
                  explanation:
                        "`.T` đổi hàng ↔ cột của DataFrame trước khi gọi `.round(4)` cho dễ đọc.",
            },
            {
                  id: "fb-4-3-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-3-5"],
                  prompt: 'Nối tiếp một hàm xử lý bảng tùy biến `drop_outliers(d, col="PERNP")` vào giữa chuỗi lệnh Pandas:',
                  codeTemplate:
                        'res = raw.dropna().___BLANK___(drop_outliers, col="PERNP")',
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
                  prerequisites: ["u-4-3-6"],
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
                  prerequisites: ["u-4-3-7"],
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
      ],
      reorders: [
            {
                  id: "ro-4-1-1",
                  notebookId: "income_prediction",
                  difficulty: "basic",
                  topic: "pandas_dm",
                  questionType: "concept",
                  prerequisites: ["u-4-1-1", "u-4-1-3b", "u-4-2-1"],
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
                  prerequisites: ["u-4-3-2", "u-4-3-2b"],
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
