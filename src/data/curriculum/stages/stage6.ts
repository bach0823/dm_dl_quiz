import type { StageDataBundle } from "./types";

export const STAGE_6_BUNDLE: StageDataBundle = {
      stageOrder: 6,
      id: "stage_6_sklearn_ml",
      topic: "sklearn_ml",
      title: "Giai đoạn 6: Scikit-learn (6/6 Trụ cột) & Thống kê SciPy",
      description:
            "Phủ trọn 6 trụ cột chính thức: Preprocessing & Feature Selection, Classification, Regression, Clustering (K-Means, DBSCAN, Agglomerative), Dimensionality Reduction (PCA, SVD, t-SNE) + IsolationForest, Model Selection & SciPy Stats.",
      outcome: "Giải quyết độc lập các bài toán ML cổ điển (bảng và không giám sát) với Scikit-learn và SciPy; kiểm chứng chuyển giao trên cả 2 notebook.",
      lessons: [
            {
                  groupCode: "6.1",
                  title: "Giao thức Scikit-learn, Chia tập, Chống Leakage & Tiền xử lý Đầy đủ",
                  subtitle: "Estimator/Transformer/Predictor/Clusterer (_), make_*/load_*, Train/Val/Test, Scalers, Encoders, Imputers, Polynomial, Custom Transformer & Feature Selection.",
                  difficulty: "basic",
            },
            {
                  groupCode: "6.2",
                  title: "Học Có Giám sát (Tuyến tính, KNN/NB, Cây/RF, SVM, Boosting, Ensemble) & Pipeline",
                  subtitle: "Linear/Logistic, L1/L2 (C vs alpha), KNN/Naive Bayes, DecisionTree/RandomForest, SVC/SVR, ColumnTransformer/Pipeline, Boosting & Voting/Stacking.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.3",
                  title: "Học Không Giám sát (Clustering, Giảm chiều) & Anomaly Detection",
                  subtitle: "K-Means (inertia/Elbow/silhouette), DBSCAN, AgglomerativeClustering, PCA/TruncatedSVD vs t-SNE và IsolationForest.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.4",
                  title: "Đánh giá, Model Selection, Calibration, Lưu Mô hình & SciPy Stats",
                  subtitle: "KFold/Stratified/GroupKFold, learning/validation_curve, Grid/RandomizedSearchCV, MAE..R², Macro-F1/ROC-AUC, Calibration/Threshold, joblib & scipy.stats.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-6-1-1",
                  unitCode: "6.1.1",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Giao thức API Scikit-learn (Estimator, Transformer, Predictor, Clusterer & hậu tố _)",
                  signature:
                        "est.fit(X, y) | est.classes_ | trans.transform(X) | clf.predict_proba(X) | clu.fit_predict(X)",
                  meaning: "Nếu mỗi mô hình trong thư viện có tên hàm khác nhau, bạn sẽ phải học thuộc hàng chục cách gọi. `scikit-learn` giải quyết bằng một giao thức chung xoay quanh **`Estimator`** (bộ học quy luật): mọi đối tượng đều học từ dữ liệu qua `.fit(...)` và lưu những gì **mới học được** vào thuộc tính có **dấu gạch dưới ở cuối `_`** (khác với cài đặt bạn truyền vào lúc khởi tạo vốn không có `_`). Từ nền đó chia 4 vai trò: **`Transformer`** (biến đổi dữ liệu qua `.transform(X)` hoặc gộp `.fit_transform(X)`), **`Predictor`** (dự đoán nhãn/số qua `.predict(X)`, xác suất qua `.predict_proba(X)` và chấm điểm qua `.score(X, y)`), **`Clusterer`** (tự gom nhóm không cần nhãn qua `.fit_predict(X)`).",
                  why: "Nắm quy ước API thống nhất giúp bạn thay đổi từ cây quyết định sang hồi quy hay chuẩn hóa dữ liệu chỉ bằng cách đổi tên lớp mà giữ nguyên khung code.",
                  dataMechanism:
                        "Trước `.fit()`: đối tượng chỉ giữ siêu tham số (vd `max_depth=2`). Sau `.fit(X, y)`: sinh thuộc tính học được như `mean_`, `classes_`, `feature_importances_`.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import StandardScaler\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.cluster import KMeans\nX = [[0, 1], [1, 0], [5, 6], [6, 5]]\ny = [0, 0, 1, 1]\nscaler = StandardScaler()\nX_s = scaler.fit_transform(X)                         # Transformer: fit rồi transform train\nclf = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X_s, y) # Estimator + Predictor\nclu_labels = KMeans(n_clusters=2, n_init="auto", random_state=42).fit_predict(X_s) # Clusterer\nquery_s = scaler.transform([[2, 2]])                  # Dùng đúng phép biến đổi đã fit\nprint("classes_:", clf.classes_, "proba:", clf.predict_proba(query_s).round(2), "clu:", clu_labels)',
                  exampleOutput:
                        "classes_: [0 1] proba: [[1. 0.]] clu: [0 0 1 1]",
                  beginnerGotcha:
                        "Đọc thuộc tính kết thúc bằng `_` (như `scaler.mean_` hay `clf.classes_`) **trước** khi gọi `.fit()` sẽ báo lỗi `NotFittedError` / `AttributeError` vì mô hình chưa học gì cả. Một số mô hình như `SVC` mặc định tắt `.predict_proba()`, muốn dùng phải bật `probability=True`.",
                  realWorldLink:
                        "Giải thích bản chất quy ước `_` của `.best_params_`, `.best_score_`, `.best_estimator_`, `.feature_importances_` (`income` C29, C30, C38).",
            },
            {
                  id: "u-6-1-1b",
                  unitCode: "6.1.1b",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Dữ liệu mẫu sklearn.datasets (load_* vs make_*)",
                  signature:
                        "load_iris(return_X_y=True) | make_classification(...) | make_regression(...) | make_blobs(...)",
                  meaning: "Khi mới thử nghiệm một mô hình hay kiểm tra xem pipeline có chạy lỗi không, việc tải bảng dữ liệu thật nặng hàng trăm MB rất mất thời gian. Module `sklearn.datasets` giải quyết bằng 2 nhóm hàm tạo sẵn `(X, y)`: nhóm **`load_*`** (như `load_iris`) nạp các bộ dữ liệu kinh điển nhỏ gọn có sẵn trong thư viện; nhóm **`make_*`** (`make_classification` cho phân loại, `make_regression` cho hồi quy, `make_blobs` cho phân cụm) tự **sinh dữ liệu giả lập** theo đúng số dòng, số cột và độ nhiễu bạn chỉ định.",
                  why: "Giúp kiểm chứng nhanh thuật toán trên dữ liệu sạch, biết trước quy luật trước khi áp dụng lên dữ liệu thật phức tạp.",
                  dataMechanism:
                        "`load_iris(return_X_y=True)` trả về ngay cặp `(X, y)` của 150 bông hoa (4 đặc trưng); `make_classification(n_samples=60, n_features=4)` sinh mảng `X` `(60, 4)` và `y` `(60,)`.",
                  exampleFromNotebook:
                        'from sklearn.datasets import load_iris, make_classification\nX_real, y_real = load_iris(return_X_y=True)\nX_syn, y_syn = make_classification(n_samples=60, n_features=4, random_state=42)\nprint("load_iris:", X_real.shape, y_real.shape)\nprint("make_classification:", X_syn.shape, y_syn.shape)',
                  exampleOutput:
                        "load_iris: (150, 4) (150,)\nmake_classification: (60, 4) (60,)",
                  beginnerGotcha:
                        "Quên truyền `random_state=42` vào `make_*` làm mỗi lần chạy lại sinh ra một bộ số ngẫu nhiên khác, khiến bạn không tái lập được kết quả kiểm thử. Nếu quên `return_X_y=True` ở `load_iris()`, hàm trả về một đối tượng `Bunch` (giống dict) chứ không phải cặp `(X, y)`.",
                  realWorldLink:
                        "Dùng tạo dữ liệu giả lập kiểm thử nhanh mô hình phân loại, hồi quy và phân cụm.",
            },
            {
                  id: "u-6-1-2",
                  unitCode: "6.1.2",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Supervised Learning (Regression vs Classification), Features (X) & Target (y)",
                  signature:
                        "X: (N, D) features | y: (N,) continuous (Regression) vs discrete labels (Classification)",
                  meaning: '**Học có giám sát (Supervised Learning)** là cách dạy máy tính từ các cặp **"đề bài – đáp án mẫu"**: đầu vào **`X` (Features — đặc trưng)** là bảng các cột thông tin quan sát được (dạng ma trận 2D `N` mẫu × `D` cột), còn **`y` (Target — mục tiêu)** là vector 1D `(N,)` chứa đáp án đúng tương ứng. Tùy vào kiểu của `y`, bài toán chia 2 loại: **Regression (Hồi quy)** khi `y` là **số thực liên tục** đo lường được (vd tiền lương `35000.0`, giá nhà), và **Classification (Phân loại)** khi `y` là **nhãn nhóm rời rạc** (vd `0/1/2` cho 3 mức thu nhập, hoặc 10 lớp âm thanh).',
                  why: "Xác định đúng `y` là số liên tục hay nhãn rời rạc quyết định trực tiếp việc chọn mô hình và thước đo đánh giá — dùng nhầm thước đo phân loại cho bài hồi quy sẽ vô nghĩa.",
                  dataMechanism:
                        "Tách bảng gốc thành ma trận đặc trưng `X` shape `(N, num_features)` (2D) và vector đáp án `y` shape `(N,)` (1D).",
                  exampleFromNotebook:
                        'import numpy as np\nX = np.array([[25, 40], [45, 50], [32, 38]])  # 3 người, 2 cột: tuổi & giờ làm\ny_reg = np.array([35000.0, 95000.0, 52000.0])  # Regression: số tiền liên tục\ny_cls = np.array([0, 2, 1])                    # Classification: 3 nhóm rời rạc\nprint("X:", X.shape, "| y_reg:", y_reg.dtype, "| y_cls:", y_cls.dtype)',
                  exampleOutput: "X: (3, 2) | y_reg: float64 | y_cls: int64",
                  beginnerGotcha:
                        "Quên bỏ cột đáp án gốc (hoặc cột dùng trực tiếp để tạo ra nhãn, như giữ cột tiền lương `PERNP` trong `X` khi đang dự đoán `INCOME_CLASS`) gây ra **Target Leakage**: mô hình đạt độ chính xác ~100% giả tạo khi luyện, nhưng vô dụng ngoài thực tế vì lúc dự đoán thật ta làm gì có cột đáp án!",
                  realWorldLink:
                        "Mở khóa bài toán phân loại 3 mức thu nhập (`income` C26) và phân loại 10 lớp âm thanh (`us`).",
            },
            {
                  id: "u-6-1-3",
                  unitCode: "6.1.3",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Chia tập Train / Validation / Test & Khái niệm Data Leakage (train_test_split, stratify)",
                  signature:
                        "X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)",
                  meaning: "Nếu chấm điểm mô hình trên chính dữ liệu nó đã học, giống như cho học sinh thi lại đúng đề đã giải thuộc lòng — điểm cao nhưng không đo được khả năng làm bài mới. Vì vậy dữ liệu thường được chia làm 3 phần: **`Train`** (để mô hình học quy luật), **`Validation`** (để tinh chỉnh cấu hình/chọn mô hình), và **`Test`** (khóa kín đến cuối cùng mới mở ra chấm điểm). Có thể gọi `train_test_split` hai lần để tạo ba phần; `stratify=y` giữ gần đúng tỷ lệ lớp ở mỗi lần tách. **Data Leakage (rò rỉ dữ liệu)** xảy ra khi bất kỳ thông tin nào của tập `Test` (kể cả ngưỡng trung bình hay `quantile`) bị tính gộp trước khi chia.",
                  why: "Bảo đảm điểm đánh giá trên tập `Test` phản ánh trung thực năng lực mô hình khi gặp dữ liệu mới ngoài đời.",
                  dataMechanism:
                        'Luôn gọi `train_test_split` **đầu tiên**; sau đó mọi thống kê (như ngưỡng chia nhóm `q1 = df["PERNP"].iloc[tr_idx].quantile(1/3)`) chỉ được tính trên chỉ số `tr_idx`.',
                  exampleFromNotebook:
                        'from sklearn.model_selection import train_test_split\nimport numpy as np\nX = np.arange(40).reshape(20, 2)\ny = np.array([0] * 16 + [1] * 4)  # 80% lớp 0, 20% lớp 1\nX_train_val, X_test, y_train_val, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\nX_train, X_val, y_train, y_val = train_test_split(X_train_val, y_train_val, test_size=0.25, stratify=y_train_val, random_state=42)\nprint("Train:", X_train.shape, "| Val:", X_val.shape, "| Test:", X_test.shape)',
                  exampleOutput: "Train: (12, 2) | Val: (4, 2) | Test: (4, 2)",
                  beginnerGotcha:
                        "Quên `stratify=y` khi dữ liệu lệch lớp (vd 80% lớp 0, 20% lớp 1) có thể khiến tập `Test` ngẫu nhiên không có mẫu lớp 1 nào. Tính trung bình, điền `NaN` hay tính `quantile` trên toàn bộ bảng trước khi gọi `train_test_split` là lỗi Data Leakage phổ biến nhất.",
                  realWorldLink:
                        "Mở khóa `train_test_split` + `quantile` trên `train_rows` (`income` C26).",
            },
            {
                  id: "u-6-1-3b",
                  unitCode: "6.1.3b",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Quy tắc Transformer: fit_transform trên Train vs transform trên Test (StandardScaler & SimpleImputer)",
                  signature:
                        'fit_transform(X_train) vs transform(X_test) | SimpleImputer(strategy="median") | StandardScaler()',
                  meaning: "Trước khi đưa vào mô hình, dữ liệu thô thường có ô trống `NaN` và các cột lệch đơn vị (tuổi `20..60` vs lương `10^7`). **`SimpleImputer`** điền ô trống bằng giá trị thống kê (như `median`), còn **`StandardScaler`** đưa mỗi cột về trung bình `0` và độ lệch chuẩn `1`. Quy tắc sống còn của mọi `Transformer`: trên tập `Train`, gọi **`.fit_transform(X_train)`** (vừa học thống kê của `Train` vừa biến đổi `Train`); trên tập `Test`, chỉ được gọi **`.transform(X_test)`** (dùng lại đúng thống kê đã học từ `Train`, tuyệt đối không học lại trên `Test`).",
                  why: "Nếu gọi `.fit_transform(X_test)`, tập `Test` sẽ bị biến đổi theo trung bình của chính nó — mô hình nhận thước đo khác hẳn lúc học và đoán sai hoàn toàn.",
                  dataMechanism:
                        "`imp.fit_transform(X_tr)` lưu `imp.statistics_` từ `X_tr`; `sc.fit_transform(X_tr_i)` lưu `sc.mean_` và `sc.scale_`. Khi gọi `.transform(X_te)`, cả hai áp đúng các con số đã lưu này lên `X_te`.",
                  exampleFromNotebook:
                        'from sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX_tr = np.array([[1.0, 10.0], [np.nan, 20.0], [3.0, 30.0]])\nX_te = np.array([[np.nan, 20.0]])\nimp = SimpleImputer(strategy="median")\nsc = StandardScaler()\nX_tr_s = sc.fit_transform(imp.fit_transform(X_tr)) # học median=2.0, mean=[2,20]\nX_te_s = sc.transform(imp.transform(X_te))         # dùng lại đúng median=2.0 & mean=[2,20]\nprint("Test scaled:", X_te_s.round(2))',
                  exampleOutput: "Test scaled: [[0. 0.]]",
                  beginnerGotcha:
                        "Gọi nhầm `sc.fit_transform(X_test)` thay vì `sc.transform(X_test)` là lỗi Data Leakage làm sai lệch hoàn toàn kết quả đánh giá (ví dụ ở trên nếu fit lại trên `X_te` chỉ có 1 dòng thì `std=0` và kết quả mất hết ý nghĩa so sánh với `Train`).",
                  realWorldLink:
                        "Mở khóa `SimpleImputer` và `StandardScaler` trong pipeline chuẩn (`us` C20, `income`).",
            },
            {
                  id: "u-6-1-4",
                  unitCode: "6.1.4",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chuẩn hóa Dữ liệu (StandardScaler vs MinMaxScaler vs RobustScaler)",
                  signature:
                        "StandardScaler() | MinMaxScaler() | RobustScaler()",
                  meaning: "Các thuật toán đo khoảng cách (KNN, SVM, K-Means) sẽ bị cột có số lớn áp đảo nếu không đưa các cột về cùng thang đo. Ba bộ chuẩn hóa chính khác nhau ở cách tính: **`StandardScaler`** trừ đi trung bình `mean` và chia cho độ lệch chuẩn `std` (đưa về tâm `0`); **`MinMaxScaler`** nén toàn bộ giá trị vào đoạn `[0, 1]` theo `min` và `max`; **`RobustScaler`** trừ đi trung vị `median` và chia cho khoảng tứ phân vị `IQR` (`Q3 - Q1`).",
                  why: "Dữ liệu thu nhập/giá cả thực tế hay có vài giá trị ngoại lệ (outlier) cực lớn làm `mean`, `std`, `max` bị kéo lệch nặng — lúc đó `RobustScaler` giữ cho đa số điểm bình thường không bị nén bẹp.",
                  dataMechanism:
                        "Trên `[1, 2, 3, 100]`: `MinMaxScaler` ép `1, 2, 3` sát về `0.00–0.02` vì `max=100`; `RobustScaler` dùng `median=2.5` nên các điểm bình thường giữ khoảng cách tương đối hợp lý.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler\nimport numpy as np\nX = np.array([[1.0], [2.0], [3.0], [100.0]])  # 100.0 là outlier\nprint("Standard:", StandardScaler().fit_transform(X).ravel().round(2))\nprint("MinMax:  ", MinMaxScaler().fit_transform(X).ravel().round(2))\nprint("Robust:  ", RobustScaler().fit_transform(X).ravel().round(2))',
                  exampleOutput:
                        "Standard: [-0.6  -0.58 -0.55  1.73]\nMinMax:   [0.   0.01 0.02 1.  ]\nRobust:   [-0.06 -0.02  0.02  3.82]",
                  beginnerGotcha:
                        "Dùng `MinMaxScaler` khi dữ liệu có outlier cực lớn sẽ làm 99% điểm bình thường bị dồn sát về `0.00–0.02`, mất hết độ phân biệt. Ngược lại, `MinMaxScaler` rất hợp khi mô hình yêu cầu đầu vào không âm trong `[0, 1]`.",
                  realWorldLink:
                        "Chọn đúng bộ chuẩn hóa cho dữ liệu bảng có ngoại lệ thu nhập/giờ làm.",
            },
            {
                  id: "u-6-1-4b",
                  unitCode: "6.1.4b",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Mã hóa Biến phân loại & Điền khuyết (OrdinalEncoder, OneHotEncoder & KNNImputer)",
                  signature:
                        'OrdinalEncoder() | OneHotEncoder(handle_unknown="ignore") | KNNImputer(n_neighbors=2)',
                  meaning: "Mô hình ML chỉ tính toán trên số, nên cột chữ phải được mã hóa: **`OrdinalEncoder`** đổi từng nhãn thành số nguyên `0, 1, 2...` (hợp với biến có thứ tự như `Thấp < Trung < Cao` hoặc mô hình cây); **`OneHotEncoder`** tạo riêng mỗi giá trị một cột nhị phân `0/1` (tránh gán thứ tự giả cho biến danh nghĩa như `Hà Nội`, `Đà Nẵng`). Với ô trống `NaN`, thay vì điền một giá trị chung như `SimpleImputer`, **`KNNImputer`** tìm `k` dòng giống nhất ở các cột khác rồi lấy trung bình của chúng để điền.",
                  why: "Giữ đúng bản chất có thứ tự hay không thứ tự của cột phân loại và điền giá trị thiếu chính xác hơn dựa theo bối cảnh các cột liên quan.",
                  dataMechanism:
                        "`OneHotEncoder(sparse_output=False)` biến cột 2 giá trị thành 2 cột `[1, 0]` và `[0, 1]`; `KNNImputer(n_neighbors=1)` chép giá trị của hàng xóm gần nhất vào ô `NaN`.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import OrdinalEncoder, OneHotEncoder\nfrom sklearn.impute import KNNImputer\nimport numpy as np\ncats = [["Thấp"], ["Cao"], ["Trung"]]\nprint("Ordinal:", OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]]).fit_transform(cats).ravel())\nprint("OneHot:\\n", OneHotEncoder(sparse_output=False, handle_unknown="ignore").fit_transform([["A"], ["B"]]))\nX_nan = np.array([[1.0, 10.0], [1.1, np.nan], [9.0, 90.0]])\nprint("KNNImputer:", KNNImputer(n_neighbors=1).fit_transform(X_nan)[1])',
                  exampleOutput:
                        "Ordinal: [0. 2. 1.]\nOneHot:\n [[1. 0.]\n [0. 1.]]\nKNNImputer: [ 1.1 10. ]",
                  beginnerGotcha:
                        'Với `OneHotEncoder()`, quên tham số `handle_unknown="ignore"` sẽ làm chương trình crash ngay khi tập `Test` xuất hiện một nhãn chữ mới chưa từng có ở `Train`. Với `KNNImputer`, cần chuẩn hóa (`Scaler`) trước để cột có đơn vị lớn không áp đảo khoảng cách tìm hàng xóm.',
                  realWorldLink:
                        "Xử lý các cột phân loại và ô thiếu trên dữ liệu bảng thực tế.",
            },
            {
                  id: "u-6-1-4c",
                  unitCode: "6.1.4c",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Tạo Đặc trưng Phi tuyến (PolynomialFeatures)",
                  signature: "PolynomialFeatures(degree=2, include_bias=False)",
                  meaning: "Mô hình tuyến tính chỉ vẽ được đường thẳng theo từng cột riêng lẻ, nên bó tay trước quan hệ cong (như diện tích $x^2$) hoặc tương tác chéo giữa 2 cột (như `tuổi × giờ_làm`). **`PolynomialFeatures`** giải quyết bằng cách tự động sinh thêm các cột lũy thừa bậc cao ($a^2, b^2$) và cột tích tương tác ($a \\cdot b$) từ các cột gốc.",
                  why: "Giúp mô hình tuyến tính đơn giản học được các ranh giới cong phi tuyến mà không cần đổi sang mô hình phức tạp.",
                  dataMechanism:
                        "Đầu vào `2` cột `[a, b]` qua `PolynomialFeatures(degree=2, include_bias=False)` sinh `5` cột `[a, b, a², ab, b²]`. Tắt `include_bias=False` để không sinh thêm cột toàn số `1` dư thừa.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import PolynomialFeatures\nimport numpy as np\nX = np.array([[2.0, 3.0]])\npoly = PolynomialFeatures(degree=2, include_bias=False)\nprint("Transformed:", poly.fit_transform(X))\nprint("Shape:", poly.fit_transform(X).shape)',
                  exampleOutput:
                        "Transformed: [[2. 3. 4. 6. 9.]]\nShape: (1, 5)",
                  beginnerGotcha:
                        "Tăng `degree=3` hay `4` trên bảng có 30–50 cột gốc sẽ làm số cột bùng nổ lên hàng nghìn đến hàng chục nghìn cột, gây tràn RAM và overfit nặng!",
                  realWorldLink:
                        "Tạo đặc trưng tương tác trong các bài toán hồi quy và phân loại bảng.",
            },
            {
                  id: "u-6-1-5",
                  unitCode: "6.1.5",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Custom Transformer (BaseEstimator, TransformerMixin & return self)",
                  signature:
                        "class MyTrans(BaseEstimator, TransformerMixin): def fit(self, X, y=None): return self",
                  meaning: "Khi bạn có một phép biến đổi đặc thù của riêng bài toán (như lấy `np.log1p` hay cắt ngưỡng `np.clip`) mà `scikit-learn` không có sẵn, viết hàm rời bên ngoài sẽ không nhét vào `Pipeline` hay `GridSearchCV` được. Giải pháp là viết **Custom Transformer** bằng cách kế thừa `(BaseEstimator, TransformerMixin)` và định nghĩa 2 phương thức `fit(self, X, y=None)` + `transform(self, X)`. `BaseEstimator` tự cung cấp `.get_params()`/`.set_params()`, còn `TransformerMixin` tự sinh `.fit_transform()` bằng cách gọi `self.fit(X, y).transform(X)`.",
                  why: "Đóng gói logic tiền xử lý riêng thành một khối hợp chuẩn `Pipeline`, đảm bảo chạy Cross-Validation an toàn không rò rỉ dữ liệu.",
                  dataMechanism:
                        "Vì `TransformerMixin.fit_transform()` thực thi `return self.fit(X, y).transform(X)`, nên hàm `fit()` **bắt buộc phải `return self`** để nối chuỗi gọi được `.transform(X)`.",
                  exampleFromNotebook:
                        "from sklearn.base import BaseEstimator, TransformerMixin\nimport numpy as np\nclass Log1pTransformer(BaseEstimator, TransformerMixin):\n    def fit(self, X, y=None):\n        return self\n    def transform(self, X):\n        return np.log1p(np.maximum(X, 0))\nX = np.array([[0.0, 9.0]])\nprint(Log1pTransformer().fit_transform(X).round(2))",
                  exampleOutput: "[[0.  2.3]]",
                  beginnerGotcha:
                        "Quên `return self` ở cuối hàm `fit()` sẽ khiến `.fit_transform()` trả về `None` rồi báo lỗi `AttributeError: 'NoneType' object has no attribute 'transform'`!",
                  realWorldLink:
                        "Kỹ thuật Scikit-learn Intermediate chuẩn sản xuất cho tiền xử lý đóng gói trong `Pipeline`.",
            },
            {
                  id: "u-6-1-5b",
                  unitCode: "6.1.5b",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Tuyển chọn Đặc trưng: Filter (SelectKBest), Wrapper (RFE) & Embedded (SelectFromModel)",
                  signature:
                        "SelectKBest(k=2) | RFE(est, n_features_to_select=2) | SelectFromModel(est)",
                  meaning: "Bảng dữ liệu có quá nhiều cột nhiễu làm mô hình chậm và dễ học vẹt. Ba chiến lược lọc bớt cột gồm: **Filter (`SelectKBest`)** chấm điểm từng cột độc lập bằng kiểm định thống kê rồi giữ `k` cột cao nhất (nhanh nhất); **Wrapper (`RFE`)** huấn luyện mô hình lặp đi lặp lại để loại dần cột yếu nhất; **Embedded (`SelectFromModel`)** tận dụng ngay trọng số/độ quan trọng (`coef_` hoặc `feature_importances_`) từ một mô hình để giữ các cột vượt ngưỡng.",
                  why: "Giảm số chiều dư thừa để tăng tốc huấn luyện, giảm overfit và giúp mô hình dễ diễn giải hơn.",
                  dataMechanism:
                        "Cả 3 đều là `Transformer`: sau `.fit(X_train, y_train)`, gọi `.transform(X)` để rút gọn số cột từ `D` xuống còn `k` cột được chọn (xem mặt nạ chọn qua `.get_support()`).",
                  exampleFromNotebook:
                        'from sklearn.datasets import make_classification\nfrom sklearn.feature_selection import SelectKBest, RFE, SelectFromModel\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_classification(n_samples=40, n_features=5, n_informative=2, random_state=42)\nskb = SelectKBest(k=2).fit_transform(X, y)\nrfe = RFE(DecisionTreeClassifier(random_state=42), n_features_to_select=2).fit_transform(X, y)\nsfm = SelectFromModel(DecisionTreeClassifier(random_state=42).fit(X, y), prefit=True).transform(X)\nprint("Shapes:", skb.shape, rfe.shape, sfm.shape)',
                  exampleOutput: "Shapes: (40, 2) (40, 2) (40, 1)",
                  beginnerGotcha:
                        "Chạy `SelectKBest` hay `RFE` trên **toàn bộ dữ liệu** trước khi chia tập hoặc ngoài `Pipeline` CV sẽ làm rò rỉ thông tin nhãn `y` của tập kiểm thử vào quá trình chọn cột!",
                  realWorldLink:
                        "Rút gọn đặc trưng trên dữ liệu bảng nhiều cột nhiễu.",
            },
            {
                  id: "u-6-2-1",
                  unitCode: "6.2.1",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Mô hình Tuyến tính (LinearRegression & LogisticRegression)",
                  signature:
                        "LinearRegression().fit(X, y) | LogisticRegression().fit(X, y) | .coef_ | .intercept_",
                  meaning: 'Cách đơn giản nhất để dự đoán từ nhiều cột là nhân mỗi cột với một **trọng số (`coef_`)** rồi cộng với độ lệch **`intercept_`**: $z = w_1 x_1 + w_2 x_2 + b$. **`LinearRegression`** dùng thẳng giá trị $z$ này để dự đoán **số liên tục** (Hồi quy). Dù mang chữ "Regression", **`LogisticRegression`** lại là mô hình **Phân loại**: nó đưa $z$ qua hàm nén **Sigmoid** (nhị phân) hoặc **Softmax** (đa lớp) để biến thành xác suất trong `[0, 1]`, rồi chọn lớp có xác suất cao nhất.',
                  why: "Là điểm khởi đầu (baseline) nhanh, dễ giải thích trọng số và là nền toán học trực tiếp cho tầng `nn.Linear` trong PyTorch.",
                  dataMechanism:
                        "`.fit(X, y)` tìm `coef_` và `intercept_`; `LinearRegression.predict(X)` trả số thực, còn `LogisticRegression.predict_proba(X)` trả ma trận xác suất `(N, số_lớp)`.",
                  exampleFromNotebook:
                        'from sklearn.linear_model import LinearRegression, LogisticRegression\nimport numpy as np\nX = np.array([[1.0], [2.0], [3.0], [4.0]])\nlin = LinearRegression().fit(X, np.array([2.0, 4.0, 6.0, 8.0]))\nlog = LogisticRegression().fit(X, np.array([0, 0, 1, 1]))\nprint("Linear pred(5):", round(float(lin.predict([[5.0]])[0]), 2), "coef_:", lin.coef_.round(2))\nprint("Logistic pred(3.5):", log.predict([[3.5]]), "proba:", log.predict_proba([[3.5]]).round(2))',
                  exampleOutput:
                        "Linear pred(5): 10.0 coef_: [2.]\nLogistic pred(3.5): [1] proba: [[0.28 0.72]]",
                  beginnerGotcha:
                        "Thấy tên `LogisticRegression` rồi đem đi dự đoán giá nhà hay thu nhập liên tục là sai hoàn toàn — nó chỉ dành cho **Classification** (nhãn lớp rời rạc)!",
                  realWorldLink:
                        "Nền tảng trực tiếp cho `nn.Linear` ở Giai đoạn 8.",
            },
            {
                  id: "u-6-2-1b",
                  unitCode: "6.2.1b",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Regularization L1 (Lasso) vs L2 (Ridge) & Nghịch đảo C vs alpha",
                  signature:
                        "Ridge(alpha=1.0) | Lasso(alpha=0.1) | LogisticRegression(C=1.0)",
                  meaning: 'Khi có nhiều cột nhiễu, mô hình tuyến tính dễ đẩy các trọng số `w` lên cực lớn để khớp từng điểm nhiễu (học vẹt/overfit). **Regularization** khắc phục bằng cách cộng thêm một khoản **"phạt độ lớn trọng số"** vào hàm mất mát: **`L2` (`Ridge`)** phạt tổng bình phương $w_i^2$, kéo mọi trọng số nhỏ đều lại; **`L1` (`Lasso`)** phạt tổng trị tuyệt đối $|w_i|$, có khả năng **đẩy hẳn trọng số của cột vô dụng về đúng `0`**. Chú ý ký hiệu ngược chiều: trong `Ridge`/`Lasso`, **`alpha` càng lớn → phạt càng mạnh**; còn trong `LogisticRegression`/`SVC`, **`C` là nghịch đảo (`1/lambda`) nên `C` càng nhỏ → phạt càng mạnh**!',
                  why: "Kiểm soát độ phức tạp mô hình tuyến tính và hiểu đúng ý nghĩa tham số `C` (SVM/Logistic) và `weight_decay` (`L2` trong PyTorch).",
                  dataMechanism:
                        "Trên cột nhiễu, `Lasso` ép `coef_` của cột đó về `0.0`, trong khi `Ridge` giữ các trọng số nhỏ khác `0`. Giảm `C` từ `10` xuống `0.01` làm đường biên đơn giản đi rõ rệt.",
                  exampleFromNotebook:
                        'from sklearn.linear_model import Ridge, Lasso, LogisticRegression\nimport numpy as np\nX = np.array([[1.0, 0.0], [2.0, 0.1], [3.0, -0.1], [4.0, 0.0]])\ny_reg = np.array([2.0, 4.0, 6.0, 8.0])\nprint("Ridge coef:", Ridge(alpha=1.0).fit(X, y_reg).coef_.round(2))\nprint("Lasso coef:", Lasso(alpha=0.5).fit(X, y_reg).coef_.round(2))\nprint("LogReg C=0.01 coef:", LogisticRegression(C=0.01).fit(X, [0, 0, 1, 1]).coef_.round(2))',
                  exampleOutput:
                        "Ridge coef: [ 1.67 -0.03]\nLasso coef: [1.6 0. ]\nLogReg C=0.01 coef: [[ 0.02 -0.  ]]",
                  beginnerGotcha:
                        "Nhầm chiều giữa `C` và `alpha` (`C = 0.01` phạt **rất mạnh**, còn `alpha = 0.01` phạt **rất nhẹ**). Ngoài ra, bắt buộc phải `StandardScaler` trước khi dùng `Ridge`/`Lasso`/`LogisticRegression` để hình phạt công bằng giữa các cột khác đơn vị.",
                  realWorldLink:
                        "Mở khóa hiểu tham số `C` trong `SVC` (`us` C20) và `weight_decay` (`us` C26).",
            },
            {
                  id: "u-6-2-2",
                  unitCode: "6.2.2",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "K-Nearest Neighbors (KNN) & Naive Bayes (GaussianNB, MultinomialNB)",
                  signature:
                        "KNeighborsClassifier(n_neighbors=5) | KNeighborsRegressor | GaussianNB | MultinomialNB",
                  meaning: "**KNN** là mô hình **phi tham số** (không học phương trình cố định lúc `.fit()`, mà lưu các mẫu train): khi dự đoán điểm mới, nó đo khoảng cách tới `k` (`n_neighbors`) hàng xóm gần nhất rồi lấy số đông nhãn (`KNeighborsClassifier`) hoặc trung bình giá trị (`KNeighborsRegressor`). **Naive Bayes** dùng định lý Bayes và giả định các đặc trưng độc lập có điều kiện khi đã biết lớp. **`GaussianNB`** phù hợp với đặc trưng số liên tục; mô hình ước lượng trung bình và phương sai của từng đặc trưng trong từng lớp, rồi dùng phân phối Gaussian để tính mức độ phù hợp của giá trị mới. Đây là giả định của mô hình, không phải điều được bảo đảm đúng với mọi dữ liệu. **`MultinomialNB`** thay vào đó mô hình hóa số lần xuất hiện không âm (thường dùng cho tần suất từ trong văn bản).",
                  why: "KNN cho trực giác rõ ràng về ranh giới cục bộ (`k` nhỏ dễ overfit, `k` lớn làm mượt biên); Naive Bayes chạy cực nhanh làm baseline cho dữ liệu nhiều chiều.",
                  dataMechanism:
                        "`k = 1` tạo đường biên răng cưa khớp từng điểm đơn lẻ; `MultinomialNB` đếm tần suất xuất hiện nên từ chối mọi số âm.",
                  exampleFromNotebook:
                        'from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor\nfrom sklearn.naive_bayes import GaussianNB, MultinomialNB\nimport numpy as np\nX = np.array([[0, 0], [0, 1], [3, 3], [3, 4]])\ny = np.array([0, 0, 1, 1])\nprint("KNN cls:", KNeighborsClassifier(n_neighbors=2).fit(X, y).predict([[0.2, 0.2]]))\nprint("KNN reg:", KNeighborsRegressor(n_neighbors=2).fit(X, [10, 20, 50, 60]).predict([[0.1, 0.5]]))\nprint("GaussNB:", GaussianNB().fit(X, y).predict([[2.8, 3.5]]))\nprint("MultiNB:", MultinomialNB().fit(X, y).predict([[3, 3]]))',
                  exampleOutput:
                        "KNN cls: [0]\nKNN reg: [15.]\nGaussNB: [1]\nMultiNB: [1]",
                  beginnerGotcha:
                        "Đưa dữ liệu **chưa chuẩn hóa thang đo** vào `KNN` khiến cột đơn vị lớn chi phối toàn bộ khoảng cách; dự đoán trên tập train lớn rất chậm vì phải đo khoảng cách tới mọi điểm. `MultinomialNB` sẽ báo lỗi `ValueError` nếu dữ liệu sau `StandardScaler` chứa số âm!",
                  realWorldLink:
                        "Hoàn thiện các họ mô hình phân loại/hồi quy cốt lõi theo tài liệu chính thức Scikit-learn.",
            },
            {
                  id: "u-6-2-3",
                  unitCode: "6.2.3",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Cây Quyết định (DecisionTree & plot_tree) và Rừng Ngẫu nhiên (RandomForest)",
                  signature:
                        "DecisionTreeClassifier/Regressor(max_depth=...) | plot_tree(...) | RandomForestClassifier(n_estimators=...)",
                  meaning: "**`DecisionTree`** chia không gian dữ liệu bằng chuỗi câu hỏi nhị phân kiểu `cột <= ngưỡng` (như sơ đồ cây rẽ nhánh, vẽ trực quan bằng **`plot_tree`**). Một cây đơn không giới hạn `max_depth` rất dễ học vẹt từng điểm nhiễu. **`RandomForest`** khắc phục bằng kỹ thuật **Bagging**: huấn luyện song song nhiều cây độc lập trên các tập con ngẫu nhiên (cả dòng lẫn cột), rồi tổng hợp biểu quyết/trung bình để giảm mạnh phương sai (overfit) và cho ra độ quan trọng cột `feature_importances_`.",
                  why: "Cây và Rừng là lựa chọn hàng đầu cho dữ liệu bảng vì xử lý tự nhiên quan hệ phi tuyến mà không bắt buộc chuẩn hóa thang đo.",
                  dataMechanism:
                        "`DecisionTree` tách nút để giảm độ hỗn loạn (Gini/Entropy); `RandomForest(n_estimators=10)` gộp kết quả 10 cây độc lập.",
                  exampleFromNotebook:
                        'from sklearn.tree import DecisionTreeClassifier, plot_tree\nfrom sklearn.ensemble import RandomForestClassifier\nX = [[0, 1], [1, 0], [5, 6], [6, 5]]\ny = [0, 0, 1, 1]\ndt = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X, y)\nrf = RandomForestClassifier(n_estimators=10, random_state=42).fit(X, y)\nprint("DT depth:", dt.get_depth(), "| RF pred:", rf.predict([[5.5, 5.5]]), "| imp:", rf.feature_importances_.round(2))',
                  exampleOutput:
                        "DT depth: 1 | RF pred: [1] | imp: [0.57 0.43]",
                  beginnerGotcha:
                        "Để `max_depth=None` trên `DecisionTree` làm cây mọc sâu tới tận từng mẫu đơn lẻ (Train 100% nhưng Test tụt dốc). Thuộc tính `feature_importances_` của cây/rừng hay thiên vị các cột có nhiều giá trị phân biệt liên tục.",
                  realWorldLink:
                        "Mở khóa `DecisionTreeClassifier`, `RandomForestClassifier`, `plot_tree`, `feature_importances_` (`income` C29, C30, C38, C39).",
            },
            {
                  id: "u-6-2-3b",
                  unitCode: "6.2.3b",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "ColumnTransformer & Pipeline (make_pipeline)",
                  signature:
                        'ColumnTransformer([("num", scaler, num_cols), ("cat", ohe, cat_cols)]) | make_pipeline(StandardScaler(), SVC())',
                  meaning: "Bảng dữ liệu thực tế có cả cột số lẫn cột chữ cần xử lý khác nhau, và bước xử lý lại phải nối tiếp với mô hình. **`ColumnTransformer`** chia luồng song song: áp dụng bộ biến đổi riêng cho từng nhóm cột (vd `StandardScaler` cho cột số, `OneHotEncoder` cho cột chữ) rồi ghép lại. **`Pipeline` / `make_pipeline`** xâu chuỗi các bước tiền xử lý và mô hình cuối thành **một `Estimator` duy nhất**.",
                  why: "Gom tiền xử lý và mô hình vào một khối duy nhất giúp gọi `.fit(X_train, y_train)` và `.predict(X_test)` gọn gàng; khi đưa Pipeline vào Cross-Validation, mỗi bước tiền xử lý được fit riêng trên phần train của fold, giúp ngăn rò rỉ do tiền xử lý.",
                  dataMechanism:
                        "Khi gọi `pipe.fit(X_tr, y_tr)`, `Pipeline` tự gọi `.fit_transform(X_tr)` ở các bước đầu và `.fit()` ở mô hình cuối. Khi gọi `pipe.predict(X_val)`, nó tự gọi `.transform(X_val)` rồi `.predict()`.",
                  exampleFromNotebook:
                        'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\nimport pandas as pd\ndf = pd.DataFrame({"age": [20, 45, 25, 50], "city": ["HN", "HCM", "HN", "HCM"]})\ny = [0, 1, 0, 1]\nprep = ColumnTransformer([("num", StandardScaler(), ["age"]), ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"])])\npipe = make_pipeline(prep, LogisticRegression()).fit(df, y)\nprint("Pred:", pipe.predict(pd.DataFrame({"age": [48], "city": ["HCM"]})))',
                  exampleOutput: "Pred: [1]",
                  beginnerGotcha:
                        "Quên bọc `StandardScaler()` vào trong `Pipeline` mà lại chuẩn hóa toàn bộ bảng trước khi chạy `GridSearchCV` hoặc Cross-Validation vẫn gây Data Leakage giữa các fold.",
                  realWorldLink:
                        "Mở khóa `make_pipeline(StandardScaler(), SVC(...))` (`us` C20).",
            },
            {
                  id: "u-6-2-3c",
                  unitCode: "6.2.3c",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: 'Máy Vector Hỗ trợ: SVC & SVR (Lề rộng nhất, kernel="rbf", C, gamma)',
                  signature:
                        'SVC(kernel="rbf", C=10.0, gamma="scale") | SVR(kernel="rbf", C=1.0)',
                  meaning: '**SVM (`SVC` cho phân loại, `SVR` cho hồi quy)** không chỉ tìm một ranh giới phân tách bất kỳ, mà tìm **siêu phẳng có lề (margin) rộng nhất** giữa các lớp để an toàn hơn trước điểm mới. Khi dữ liệu không thể tách bằng đường thẳng, tham số **`kernel="rbf"`** ánh xạ dữ liệu sang không gian nhiều chiều hơn để uốn cong ranh giới. Hai nút chỉnh chính: **`C`** (nhỏ = lề rộng chấp nhận vài điểm sai, lớn = ép phân tách khít) và **`gamma`** (lớn = mỗi điểm chỉ ảnh hưởng vùng hẹp quanh nó, dễ overfit).',
                  why: "RBF-SVM rất mạnh trên các vector đặc trưng liên tục kích thước vừa như đặc trưng âm thanh MFCC.",
                  dataMechanism:
                        "Vì `SVC`/`SVR` tính khoảng cách giữa các vector, bắt buộc đặt sau `StandardScaler` trong `make_pipeline(StandardScaler(), SVC(...))`.",
                  exampleFromNotebook:
                        'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC, SVR\nimport numpy as np\nX = np.array([[0.0, 1.0], [1.0, 0.0], [5.0, 6.0], [6.0, 5.0]])\ny_cls = np.array([0, 0, 1, 1])\ny_reg = np.array([1.0, 1.2, 5.0, 5.2])\nsvc_pipe = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10.0)).fit(X, y_cls)\nsvr_pipe = make_pipeline(StandardScaler(), SVR(kernel="rbf", C=10.0)).fit(X, y_reg)\nprint("SVC:", svc_pipe.predict([[5.5, 5.5]]), "SVR:", svr_pipe.predict([[5.5, 5.5]]).round(2))',
                  exampleOutput: "SVC: [1] SVR: [5.07]",
                  beginnerGotcha:
                        "Đưa dữ liệu **chưa chuẩn hóa thang đo** vào `SVC`/`SVR` khiến cột có biên độ lớn bóp méo toàn bộ khoảng cách. Ngoài ra `SVC` mặc định không tính `.predict_proba()`, muốn dùng phải truyền `probability=True`.",
                  realWorldLink:
                        'Mở khóa `make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10.0))` (`us` C20).',
            },
            {
                  id: "u-6-2-4",
                  unitCode: "6.2.4",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Gradient Boosting (GradientBoostingClassifier, XGBoost / LightGBM)",
                  signature:
                        "GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3)",
                  meaning: "Khác với `RandomForest` xây nhiều cây độc lập rồi gộp kết quả, **Gradient Boosting** thêm từng cây nhỏ theo thứ tự. Mô hình ban đầu tạo dự đoán; sau đó thuật toán tính hướng cần điều chỉnh để làm giảm hàm mất mát (loss). Với squared-error regression, hướng này tương ứng với phần dư `giá trị thật - dự đoán`; với các loss khác, thuật toán dùng **pseudo-residual** (độ dốc âm của loss theo dự đoán), nên không phải lúc nào cũng là phép trừ sai số đơn giản. Cây tiếp theo học cách xấp xỉ hướng điều chỉnh đó, rồi được cộng vào mô hình với bước nhỏ do `learning_rate` điều tiết. Cách xây tuần tự này có thể hiệu quả trên nhiều bộ dữ liệu bảng, nhưng không có mô hình nào luôn chính xác nhất cho mọi dữ liệu.",
                  why: "Xây cây theo từng bước để giảm loss có hệ thống là một lựa chọn mạnh cho nhiều bài toán dữ liệu bảng; cần so sánh trên tập validation để biết nó có phù hợp với dữ liệu cụ thể hay không.",
                  dataMechanism:
                        "Dự đoán cuối là tổng có trọng số: $F(x) = F_0(x) + \\text{lr} \\cdot \\text{cây}_1(x) + \\text{lr} \\cdot \\text{cây}_2(x) + \\dots$",
                  exampleFromNotebook:
                        'from sklearn.ensemble import GradientBoostingClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny = np.array([0, 0, 0, 1, 1, 1])\ngb = GradientBoostingClassifier(n_estimators=20, learning_rate=0.1, max_depth=2, random_state=42).fit(X, y)\nprint("Pred [3.5]:", gb.predict([[3.5]]), "train_score:", round(gb.score(X, y), 2))',
                  exampleOutput: "Pred [3.5]: [1] train_score: 1.0",
                  beginnerGotcha:
                        "Đặt `max_depth` quá sâu hoặc `n_estimators` quá lớn kèm `learning_rate` cao khiến Gradient Boosting học thuộc cả nhiễu (overfit nhanh hơn Random Forest).",
                  realWorldLink:
                        "Năng lực ML cổ điển Intermediate thực chiến ngoài 2 notebook.",
            },
            {
                  id: "u-6-2-4b",
                  unitCode: "6.2.4b",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Kết hợp Mô hình Ensemble: VotingClassifier (hard vs soft) & StackingClassifier",
                  signature:
                        'VotingClassifier(estimators=..., voting="soft") | StackingClassifier(estimators=..., final_estimator=...)',
                  meaning: 'Mỗi họ mô hình có điểm mù riêng (Linear chỉ cắt thẳng, Tree cắt bậc thang). Thay vì chọn một, **Ensemble** kết hợp nhiều mô hình khác họ: **`VotingClassifier`** lấy kết quả bằng **bỏ phiếu nhãn cứng (`voting="hard"`)** hoặc **trung bình xác suất (`voting="soft"`)**; **`StackingClassifier`** thông minh hơn bằng cách huấn luyện thêm một mô hình tầng 2 (`final_estimator`) học cách tin tưởng mô hình nền nào nhiều hơn.',
                  why: "Kết hợp các mô hình có điểm mạnh và lỗi khác nhau đôi khi cải thiện độ ổn định hoặc chất lượng dự đoán; lợi ích phụ thuộc vào dữ liệu và cần được xác nhận trên validation.",
                  dataMechanism:
                        "`StackingClassifier` dùng Cross-Validation nội bộ tạo dự đoán **out-of-fold** (trên phần dữ liệu mô hình nền chưa từng thấy) làm bảng đầu vào `(N, M)` cho `final_estimator`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import VotingClassifier, StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny = np.array([0, 0, 0, 1, 1, 1])\nests = [("lr", LogisticRegression()), ("dt", DecisionTreeClassifier(max_depth=2, random_state=42))]\nvot = VotingClassifier(ests, voting="soft").fit(X, y)\nstk = StackingClassifier(ests, final_estimator=LogisticRegression(), cv=3).fit(X, y)\nprint("Voting:", vot.predict([[3.5]]), "Stacking:", stk.predict([[3.5]]))',
                  exampleOutput: "Voting: [1] Stacking: [1]",
                  beginnerGotcha:
                        'Tự huấn luyện mô hình nền và `final_estimator` của Stacking trên **cùng một tập train không qua CV out-of-fold** sẽ gây overfit nặng (`StackingClassifier` tự xử lý CV nội bộ an toàn). `VotingClassifier(voting="soft")` đòi mọi mô hình con phải hỗ trợ `.predict_proba()`.',
                  realWorldLink:
                        "Kỹ thuật kết hợp đa mô hình trong các bài toán bảng thi đấu và sản xuất.",
            },
            {
                  id: "u-6-3-1",
                  unitCode: "6.3.1",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phân cụm Tâm (K-Means: cluster_centers_, inertia_, Elbow) & silhouette_score",
                  signature:
                        'KMeans(n_clusters=3, n_init="auto").fit(X) | km.inertia_ | silhouette_score(X, labels)',
                  meaning: "**Học không giám sát (Unsupervised Learning)** chỉ có `X` mà **không có nhãn `y`**: thuật toán tự tìm cấu trúc nhóm ẩn. **`KMeans`** chia dữ liệu thành `k` cụm qua 2 bước lặp: gán mỗi điểm về **tâm cụm (`cluster_centers_`)** gần nhất, rồi dời tâm về trung bình các điểm trong cụm. **`inertia_`** là tổng bình phương khoảng cách từ các điểm tới tâm cụm của chúng (`inertia_` càng nhỏ cụm càng gọn). Để chọn `k` hợp lý, ta dùng **Elbow Method** (vẽ `inertia_` theo `k` và tìm điểm gập khuỷu tay) và **`silhouette_score`** (thuộc `[-1, 1]`, đo độ gắn kết nội cụm so với khoảng cách tới cụm lân cận; càng gần `1` càng tách rõ).",
                  why: "Hoàn thiện trụ cột Clustering của Scikit-learn: phân khúc khách hàng, nhóm tài liệu hoặc dữ liệu chưa gán nhãn.",
                  dataMechanism:
                        "Sau `km.fit(X_scaled)`, `km.labels_` chứa chỉ số cụm `0..k-1`, `km.cluster_centers_` có shape `(k, D)`, và `km.inertia_` là một số thực `>= 0`.",
                  exampleFromNotebook:
                        'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nkm = KMeans(n_clusters=3, n_init="auto", random_state=42).fit(X)\nprint("labels:", km.labels_, "inertia:", round(km.inertia_, 3), "sil:", round(silhouette_score(X, km.labels_), 2))\nprint("centers shape:", km.cluster_centers_.shape)',
                  exampleOutput:
                        "labels: [2 2 0 0 1 1] inertia: 0.06 sil: 0.96\ncenters shape: (3, 2)",
                  beginnerGotcha:
                        "Bắt buộc chuẩn hóa (`StandardScaler`) trước khi chạy K-Means vì thuật toán dựa hoàn toàn vào khoảng cách Euclidean! Ngoài ra, các số `0, 1, 2` trong `labels_` chỉ là tên nhóm bất kỳ, không mang ý nghĩa thứ tự.",
                  realWorldLink:
                        "Hoàn thiện trụ cột thứ 3 (`Clustering`) theo tài liệu chính thức Scikit-learn.",
            },
            {
                  id: "u-6-3-2",
                  unitCode: "6.3.2",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phân cụm Mật độ DBSCAN (eps, min_samples & nhãn nhiễu -1)",
                  signature: "DBSCAN(eps=0.5, min_samples=3).fit_predict(X)",
                  meaning: "`KMeans` luôn ép mọi điểm phải thuộc một cụm hình cầu và bắt chọn trước `k`. **`DBSCAN`** giải quyết bằng cách định nghĩa cụm theo **mật độ**: nếu trong bán kính **`eps`** quanh một điểm có ít nhất **`min_samples`** điểm láng giềng, vùng đó nối thành cụm với hình dạng uốn lượn tự do; những điểm đứng cô lập thưa thớt không đủ mật độ sẽ tự động bị gắn nhãn **`-1` (nhiễu / outlier)**.",
                  why: "Phát hiện các cụm hình dạng bất kỳ (như hình lưỡi liềm) và tự động tách riêng các điểm nhiễu mà không cần đoán trước số cụm.",
                  dataMechanism:
                        "`DBSCAN(...).fit_predict(X_scaled)` trả về mảng nhãn: `0, 1, ...` cho các cụm đặc và `-1` cho toàn bộ điểm nhiễu.",
                  exampleFromNotebook:
                        'from sklearn.cluster import DBSCAN\nimport numpy as np\nX = np.array([[0, 0], [0.1, 0], [0, 0.1], [5, 5], [5.1, 5], [5, 5.1], [20, 20]])\nlabels = DBSCAN(eps=0.5, min_samples=3).fit_predict(X)\nprint("DBSCAN labels:", labels)',
                  exampleOutput: "DBSCAN labels: [ 0  0  0  1  1  1 -1]",
                  beginnerGotcha:
                        "`DBSCAN` **không có phương thức `.predict(X_new)`** cho điểm mới (chỉ có `.fit_predict(X)`). Đặt `eps` quá nhỏ sẽ biến gần như mọi điểm thành nhiễu `-1`, còn `eps` quá lớn sẽ gộp tất cả thành 1 cụm.",
                  realWorldLink:
                        "Phân cụm không gian/tọa độ thực tế có chứa điểm nhiễu.",
            },
            {
                  id: "u-6-3-2b",
                  unitCode: "6.3.2b",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phân cụm Phân cấp AgglomerativeClustering",
                  signature:
                        'AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X)',
                  meaning: '**`AgglomerativeClustering`** (phân cụm phân cấp từ dưới lên) bắt đầu bằng việc coi **mỗi điểm là một cụm riêng**, sau đó lặp đi lặp lại việc **gộp 2 cụm gần nhau nhất** lại thành một cụm lớn hơn cho đến khi còn đúng `n_clusters` cụm (hoặc đạt ngưỡng khoảng cách). Tham số `linkage` (`"ward"`, `"complete"`, `"average"`) quy định cách đo khoảng cách giữa hai cụm.',
                  why: "Tạo cấu trúc cây phân cấp tự nhiên, phù hợp khi muốn nhìn mối quan hệ lồng nhau giữa các nhóm hoặc cụm có kích thước không đều.",
                  dataMechanism:
                        "Chỉ chạy trên dữ liệu hiện có qua `.fit_predict(X)` và trả về mảng nhãn cụm `0..n_clusters-1`.",
                  exampleFromNotebook:
                        'from sklearn.cluster import AgglomerativeClustering\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nlabels = AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X)\nprint("Agglomerative labels:", labels)',
                  exampleOutput: "Agglomerative labels: [2 2 1 1 0 0]",
                  beginnerGotcha:
                        "Giống `DBSCAN`, `AgglomerativeClustering` **không có `.predict(X_new)`** cho điểm dữ liệu mới và tốn nhiều bộ nhớ khi `N` rất lớn (hàng trăm nghìn dòng) vì phải tính ma trận khoảng cách cặp.",
                  realWorldLink:
                        "Hoàn thiện bộ 3 thuật toán Clustering kinh điển (K-Means, DBSCAN, Agglomerative).",
            },
            {
                  id: "u-6-3-3",
                  unitCode: "6.3.3",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Giảm chiều Tuyến tính: PCA & TruncatedSVD (explained_variance_ratio_)",
                  signature:
                        "PCA(n_components=0.95) | pca.explained_variance_ratio_ | TruncatedSVD(n_components=2)",
                  meaning: "Khi dữ liệu có hàng trăm cột trùng lặp thông tin, mô hình vừa chậm vừa dễ nhiễu. **`PCA` (Principal Component Analysis)** xoay hệ trục tọa độ sang các trục mới vuông góc nhau (thành phần chính) sao cho các trục đầu giữ lại nhiều thông tin (phương sai) nhất — đọc tỷ lệ thông tin giữ được từng trục qua **`explained_variance_ratio_`**. Khi làm việc với ma trận thưa (chứa toàn số `0`, như bảng đếm từ văn bản), việc trừ trung bình ở `PCA` sẽ làm nổ bộ nhớ, nên ta dùng **`TruncatedSVD`** chạy trực tiếp trên ma trận thưa.",
                  why: "Nén đặc trưng nhiều chiều xuống ít chiều hơn để tăng tốc mô hình, giảm nhiễu mà vẫn giữ phần lớn thông tin gốc.",
                  dataMechanism:
                        "Truyền số nguyên `n_components=2` lấy đúng 2 trục; truyền số thực `0.95` khiến `PCA` tự chọn số trục ít nhất có tổng `explained_variance_ratio_ >= 95%`. Cả hai đều có `.transform(X_test)`.",
                  exampleFromNotebook:
                        'from sklearn.decomposition import PCA, TruncatedSVD\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[1, 2, 10], [2, 4, 20], [3, 6, 30], [4, 8, 39]], dtype=float)\nX_s = StandardScaler().fit_transform(X)\npca = PCA(n_components=2).fit(X_s)\nsvd = TruncatedSVD(n_components=2).fit(X)\nprint("PCA var ratio:", pca.explained_variance_ratio_.round(3))\nprint("SVD shape:", svd.transform(X).shape)',
                  exampleOutput: "PCA var ratio: [1. 0.]\nSVD shape: (4, 2)",
                  beginnerGotcha:
                        "Phải `StandardScaler` trước `PCA` (nếu không, cột có số lớn như `10..39` sẽ chiếm sạch phương sai). Nhớ fit `PCA` chỉ trên `X_train` rồi mới `.transform(X_test)` để tránh Data Leakage.",
                  realWorldLink:
                        "Hoàn thiện trụ cột thứ 4 (`Dimensionality reduction`) cho vector đặc trưng nhiều chiều.",
            },
            {
                  id: "u-6-3-3b",
                  unitCode: "6.3.3b",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Trực quan hóa Phi tuyến với t-SNE (TSNE)",
                  signature:
                        "TSNE(n_components=2, perplexity=30, random_state=42).fit_transform(X)",
                  meaning: "`PCA` chỉ chiếu thẳng nên nhiều cụm cong phức tạp bị chồng lên nhau khi hạ xuống 2D. **`TSNE` (t-SNE)** là thuật toán giảm chiều **phi tuyến** tính xác suất láng giềng để giữ các điểm gần nhau ở không gian gốc tiếp tục tụ cạnh nhau trên bản đồ `2D`/`3D`, giúp mắt người dễ quan sát độ tách cụm của embedding.",
                  why: "Kiểm tra trực quan xem các vector đặc trưng (như embedding từ mạng nơ-ron hay MFCC) có gom cụm tốt theo từng lớp hay không.",
                  dataMechanism:
                        "`TSNE(n_components=2, perplexity=2, random_state=42).fit_transform(X)` trả về tọa độ `(N, 2)` chỉ dùng để vẽ biểu đồ phân tán.",
                  exampleFromNotebook:
                        'from sklearn.manifold import TSNE\nimport numpy as np\nX = np.array([[0, 0, 0], [0.1, 0.1, 0], [5, 5, 5], [5.1, 5.2, 5.0]], dtype=float)\nemb_2d = TSNE(n_components=2, perplexity=2, random_state=42).fit_transform(X)\nprint("t-SNE shape:", emb_2d.shape)',
                  exampleOutput: "t-SNE shape: (4, 2)",
                  beginnerGotcha:
                        "**Tuyệt đối không dùng `t-SNE` làm đầu vào train mô hình ML!** Nó **không có `.transform(X_test)`** cho điểm dữ liệu mới và khoảng cách toàn cục giữa các cụm xa nhau trên ảnh t-SNE không phản ánh khoảng cách thật.",
                  realWorldLink:
                        "Vẽ trực quan 2D cho embedding âm thanh và mạng nơ-ron ở các giai đoạn sau.",
            },
            {
                  id: "u-6-3-4",
                  unitCode: "6.3.4",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phát hiện Bất thường (IsolationForest)",
                  signature:
                        "IsolationForest(contamination=0.05, random_state=42).fit(X) | preds in {1, -1}",
                  meaning: "Khi muốn tìm giao dịch gian lận hay dữ liệu cảm biến hỏng mà không có đủ nhãn lỗi để phân loại, **`IsolationForest`** dựng một rừng cây cắt ngẫu nhiên không gian dữ liệu. Trực giác rất tự nhiên: một **điểm bất thường (outlier)** đứng tách biệt ngoài rìa nên chỉ cần **rất ít nhát cắt ngẫu nhiên** là bị cô lập một mình (đường đi trên cây ngắn), trong khi điểm bình thường nằm giữa đám đông cần nhiều nhát cắt sâu hơn.",
                  why: "Phát hiện ngoại lệ / bất thường tự động trên dữ liệu chưa gán nhãn.",
                  dataMechanism:
                        "`.predict(X)` hoặc `.fit_predict(X)` trả về **`1`** (inlier — bình thường) và **`-1`** (outlier — bất thường) dựa theo tỷ lệ ước lượng `contamination`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import IsolationForest\nimport numpy as np\nX = np.array([[0, 0], [0.1, -0.1], [-0.1, 0.2], [0.2, 0.1], [9.5, 9.5]])\npreds = IsolationForest(contamination=0.2, random_state=42).fit_predict(X)\nprint("Preds:", preds)',
                  exampleOutput: "Preds: [ 1  1  1  1 -1]",
                  beginnerGotcha:
                        "Nhãn trả về là **`{1, -1}`** chứ không phải `{0, 1}` (rất dễ đếm nhầm số outlier nếu dùng `preds.sum()`!). Tham số `contamination` là tỷ lệ ngoại lệ dự kiến trong tập train chứ không phải ngưỡng xác suất.",
                  realWorldLink:
                        "Hoàn thiện nhóm Outlier / Anomaly Detection trong tài liệu chính thức Scikit-learn.",
            },
            {
                  id: "u-6-4-1",
                  unitCode: "6.4.1",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Cross-Validation: KFold, StratifiedKFold & GroupKFold",
                  signature:
                        "KFold(n_splits=5) | StratifiedKFold(n_splits=5) | GroupKFold(n_splits=3).split(X, y, groups)",
                  meaning: "Đánh giá trên chỉ một lần chia Train/Val có thể phụ thuộc vào những mẫu tình cờ rơi vào tập Val. **Cross-Validation (CV)** chia dữ liệu thành `k` phần (**fold**), lần lượt dùng `k-1` phần để huấn luyện và 1 phần để chấm điểm, rồi tổng hợp `k` kết quả. **`KFold(n_splits=5)`** chia thành các fold liên tiếp theo thứ tự dữ liệu và mặc định `shuffle=False` (không xáo trộn); chỉ xáo trộn khi đặt `shuffle=True`. **`StratifiedKFold`** cố giữ tỷ lệ nhãn `y` gần giống nhau giữa các fold, hữu ích cho phân loại, nhất là khi lớp mất cân bằng. **`GroupKFold`** giữ toàn bộ mẫu cùng một nhóm `groups` (ví dụ các đoạn cắt từ cùng một file âm thanh hoặc cùng bệnh nhân) trong một fold để nhóm đó không xuất hiện đồng thời ở train và validation.",
                  why: "Đánh giá độ ổn định của mô hình công bằng hơn và ngăn rò rỉ khi nhiều dòng dữ liệu bắt nguồn từ cùng một đối tượng gốc.",
                  dataMechanism:
                        "`StratifiedKFold(5)` trên 100 mẫu (80 lớp 0, 20 lớp 1) chia mỗi fold 20 mẫu luôn đúng tỷ lệ `16:4`. `GroupKFold` không bao giờ xé lẻ cùng một `group_id` sang cả Train lẫn Val.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import StratifiedKFold, GroupKFold\nimport numpy as np\nX = np.zeros((6, 2))\ny = np.array([0, 0, 0, 1, 1, 1])\ngroups = np.array([10, 10, 20, 20, 30, 30])\nfor _, va in StratifiedKFold(n_splits=3).split(X, y):\n    print("Stratified Val y:", y[va])\nfor _, va in GroupKFold(n_splits=3).split(X, y, groups):\n    print("Group Val groups:", groups[va])',
                  exampleOutput:
                        "Stratified Val y: [0 1]\nStratified Val y: [0 1]\nStratified Val y: [0 1]\nGroup Val groups: [30 30]\nGroup Val groups: [20 20]\nGroup Val groups: [10 10]",
                  beginnerGotcha:
                        "Dùng `KFold` thường không biết rằng các mẫu có chung nguồn; nếu những bản cắt hoặc biến thể của cùng một bản ghi âm rơi vào cả train lẫn validation, điểm CV có thể lạc quan. Dùng `GroupKFold` khi cần giữ các mẫu cùng nguồn trong một fold.",
                  realWorldLink:
                        "Mở khóa `StratifiedKFold` (`income` C28) và nguyên lý chia 10 fold tách biệt nguồn UrbanSound8K (`us` C16, C19).",
            },
            {
                  id: "u-6-4-1b",
                  unitCode: "6.4.1b",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chẩn đoán Underfitting vs Overfitting (learning_curve & validation_curve)",
                  signature:
                        "learning_curve(est, X, y, cv=3) | validation_curve(est, X, y, param_name=..., param_range=...)",
                  meaning: "Khi mô hình cho điểm Val kém, ta cần biết lý do để sửa đúng chỗ: **Underfitting (High Bias)** là mô hình quá đơn giản nên điểm **cả Train lẫn Val cùng thấp**; **Overfitting (High Variance)** là mô hình học vẹt nên điểm **Train rất cao nhưng Val tụt mạnh**. **`learning_curve`** vẽ điểm Train/Val khi tăng dần số lượng mẫu huấn luyện (giúp biết thêm dữ liệu có cứu được không), còn **`validation_curve`** vẽ điểm Train/Val theo từng giá trị của một siêu tham số (như `max_depth`) để chọn điểm cân bằng trước khi overfit.",
                  why: "Tránh đoán mò: biết khi nào cần thêm dữ liệu/tăng độ phức tạp (Underfit) vs khi nào cần giảm độ sâu/tăng regularization (Overfit).",
                  dataMechanism:
                        "Cả hai hàm trả về `(train_scores, val_scores)` trên từng fold CV để lấy trung bình theo từng mốc.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import validation_curve, learning_curve\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\n_, tr_lc, va_lc = learning_curve(DecisionTreeClassifier(max_depth=3, random_state=42), X, y, train_sizes=[0.5, 1.0], cv=3)\ntr_vc, va_vc = validation_curve(DecisionTreeClassifier(random_state=42), X, y, param_name="max_depth", param_range=[1, 6], cv=3)\nprint("LC val means:", va_lc.mean(axis=1).round(2), "| VC val means:", va_vc.mean(axis=1).round(2))',
                  exampleOutput:
                        "LC val means: [0.9  0.87] | VC val means: [0.83 0.87]",
                  beginnerGotcha:
                        "Luôn chọn mô hình và siêu tham số dựa trên **điểm Validation / CV**, tuyệt đối không chọn mô hình chỉ vì điểm Train đạt `1.00`.",
                  realWorldLink:
                        "Đọc biểu đồ chẩn đoán quá khớp và độ hội tụ khi huấn luyện mô hình.",
            },
            {
                  id: "u-6-4-2",
                  unitCode: "6.4.2",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Tìm Siêu tham số (GridSearchCV vs RandomizedSearchCV, .best_*, n_jobs)",
                  signature:
                        'GridSearchCV(est, grid, cv=skf, scoring="f1_macro", n_jobs=-1) | RandomizedSearchCV(..., n_iter=20)',
                  meaning: "**Siêu tham số (Hyperparameter)** là các nút cấu hình bạn phải chọn *trước* khi `.fit()` (như `max_depth`, `C`). Thay vì thử tay từng cặp, **`GridSearchCV`** thử **vét cạn mọi tổ hợp** trên lưới tham số qua `k` fold CV; còn khi lưới quá lớn, **`RandomizedSearchCV`** chỉ bốc ngẫu nhiên **`n_iter`** tổ hợp giúp chạy nhanh hơn nhiều. Sau khi tìm xong cấu hình CV cao nhất, cả hai mặc định tự động `refit` trên toàn bộ Train để tạo **`.best_estimator_`** và lưu cấu hình/điểm CV tốt nhất tại **`.best_params_`** và **`.best_score_`**. Tham số `n_jobs=-1` huy động tất cả nhân CPU chạy song song.",
                  why: "Tự động hóa tìm cấu hình tối ưu có kiểm chứng chéo thay vì đoán mò hoặc nhìn lén tập Test.",
                  dataMechanism:
                        "`3` giá trị `max_depth` × `2` giá trị `min_samples_leaf` với `cv=5` → chạy `3 × 2 × 5 = 30` lượt fit con, cộng thêm `1` lần refit cuối tạo `.best_estimator_`.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import GridSearchCV, RandomizedSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\ngrid = {"max_depth": [2, 4, 6], "min_samples_leaf": [1, 3]}\ngs = GridSearchCV(DecisionTreeClassifier(random_state=42), grid, cv=3, scoring="f1_macro", n_jobs=-1).fit(X, y)\nrs = RandomizedSearchCV(DecisionTreeClassifier(random_state=42), grid, n_iter=3, cv=3, scoring="f1_macro", random_state=42).fit(X, y)\nprint("Grid best:", gs.best_params_, round(gs.best_score_, 2))\nprint("Rand best:", rs.best_params_, round(rs.best_score_, 2))',
                  exampleOutput:
                        "Grid best: {'max_depth': 2, 'min_samples_leaf': 1} 0.88\nRand best: {'min_samples_leaf': 1, 'max_depth': 2} 0.88",
                  beginnerGotcha:
                        "Đưa `.best_score_` (điểm trên CV) đi báo cáo như điểm Test độc lập là sai phương pháp. Phải đưa `Pipeline` vào `GridSearchCV` chứ không chuẩn hóa bảng bên ngoài trước khi tìm kiếm.",
                  realWorldLink:
                        "Mở khóa `GridSearchCV` với `.best_score_`, `.best_params_`, `.best_estimator_`, `n_jobs` (`income` C29, C30, C33).",
            },
            {
                  id: "u-6-4-3",
                  unitCode: "6.4.3",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Thước đo Đánh giá Hồi quy (MAE, MSE, RMSE, R²)",
                  signature:
                        "mean_absolute_error | mean_squared_error | root_mean_squared_error | r2_score",
                  meaning: "Để đo mô hình dự đoán số liên tục tốt đến đâu, ta so sánh giá trị thật `y` và dự đoán $\\hat{y}$: **`MAE`** (`mean_absolute_error`) là trung bình $|y - \\hat{y}|$, giữ nguyên đơn vị gốc và không quá nhạy ngoại lệ; **`MSE`** (`mean_squared_error`) bình phương sai số nên phóng đại rất mạnh các ca đoán lệch lớn; **`RMSE`** (`root_mean_squared_error`) lấy căn bậc hai của `MSE` để vừa phạt nặng lỗi lớn vừa quay lại đơn vị gốc; **`R²`** (`r2_score`) đo tỷ lệ biến thiên của `y` mà mô hình giải thích được (`1.0` hoàn hảo, `0.0` bằng đoán trung bình).",
                  why: "Chọn thước đo khớp với rủi ro bài toán: cần phạt nặng sai số cực đoan dùng `RMSE`, cần ổn định với ngoại lệ dùng `MAE`.",
                  dataMechanism:
                        "Với sai số `[1, 1, 10]`: `MAE = (1+1+10)/3 = 4.0`; `MSE = (1+1+100)/3 = 34.0`; `RMSE = sqrt(34.0) ≈ 5.83` (vọt lên vì lỗi `10` bị bình phương).",
                  exampleFromNotebook:
                        'from sklearn.metrics import mean_absolute_error, mean_squared_error, root_mean_squared_error, r2_score\ny_true = [10.0, 20.0, 30.0]\ny_pred = [11.0, 19.0, 20.0]\nprint("MAE:", round(mean_absolute_error(y_true, y_pred), 2), "MSE:", round(mean_squared_error(y_true, y_pred), 2))\nprint("RMSE:", round(root_mean_squared_error(y_true, y_pred), 2), "R2:", round(r2_score(y_true, y_pred), 2))',
                  exampleOutput: "MAE: 4.0 MSE: 34.0\nRMSE: 5.83 R2: 0.49",
                  beginnerGotcha:
                        "Nhiều người tưởng `R²` luôn nằm trong `[0, 1]`, nhưng trên tập Test khi mô hình rất tệ, **`R²` có thể âm** (nghĩa là mô hình còn tệ hơn cả việc đoán mọi mẫu bằng một hằng số trung bình $\\bar{y}$!). Tuyệt đối không dùng Accuracy hay F1 cho đầu ra số liên tục. Hàm `root_mean_squared_error` yêu cầu **Scikit-learn >= 1.4**.",
                  realWorldLink:
                        "Khép kín thước đo đánh giá cho trụ cột `Regression` (`6.1.2`, `6.2.1–6.2.3`).",
            },
            {
                  id: "u-6-4-4",
                  unitCode: "6.4.4",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Thước đo Phân loại (Confusion Matrix, Precision/Recall/F1/Macro-F1, ROC-AUC)",
                  signature:
                        'confusion_matrix | classification_report(output_dict=True, zero_division=0) | roc_auc_score | class_weight="balanced"',
                  meaning: 'Khi 98% mẫu thuộc lớp 0, một mô hình đoán bừa toàn 0 vẫn đạt `Accuracy = 98%` nhưng vô dụng hoàn toàn với lớp 1. Ta phải nhìn sâu hơn bằng: **`Confusion Matrix`** (bảng đếm số ca đoán đúng/nhầm từng cặp lớp); **`Precision`** (trong các ca mô hình báo Dương, có bao nhiêu % là Dương thật — độ chuẩn); **`Recall`** (trong tất cả ca Dương thật, mô hình bắt được bao nhiêu % — độ phủ); **`F1`** (cân bằng Precision & Recall) và **`Macro-F1`** (trung bình cộng đều F1 của mọi lớp, không bị lớp đông áp đảo); **`ROC-AUC`** (đo khả năng xếp hạng xác suất ca Dương cao hơn ca Âm). Đặt `class_weight="balanced"` tự tăng trọng số phạt khi sai trên lớp hiếm.',
                  why: "Đánh giá công bằng bài toán lệch lớp và xuất báo cáo ra bảng `DataFrame` để so sánh nhiều mô hình.",
                  dataMechanism:
                        "`classification_report(..., output_dict=True)` trả về `dict` lồng nhau đọc thẳng được vào `pd.DataFrame(report).T`.",
                  exampleFromNotebook:
                        'from sklearn.metrics import confusion_matrix, classification_report, roc_auc_score\ny_true = [0, 0, 1, 1]\ny_prob = [0.1, 0.4, 0.65, 0.9]\ny_pred = [1 if p >= 0.5 else 0 for p in y_prob]\nprint("CM:\\n", confusion_matrix(y_true, y_pred))\nprint("AUC:", roc_auc_score(y_true, y_prob))\nprint("Macro:", classification_report(y_true, y_pred, output_dict=True, zero_division=0)["macro avg"])',
                  exampleOutput:
                        "CM:\n [[2 0]\n [0 2]]\nAUC: 1.0\nMacro: {'precision': 1.0, 'recall': 1.0, 'f1-score': 1.0, 'support': 4.0}",
                  beginnerGotcha:
                        "Quên `zero_division=0` trong `classification_report` sẽ gây cảnh báo chia cho 0 khi có lớp không được dự đoán lần nào. Truyền nhãn cứng `y_pred` thay vì xác suất `y_prob` vào `roc_auc_score` sẽ cho đường cong AUC bị cắt gãy thiếu chính xác.",
                  realWorldLink:
                        "Mở khóa `classification_report`, `ConfusionMatrixDisplay` (`income` C31, C36, C37) và `accuracy_score`, `confusion_matrix` (`us` C20, C40, C41).",
            },
            {
                  id: "u-6-4-4b",
                  unitCode: "6.4.4b",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Hiệu chỉnh Xác suất (CalibratedClassifierCV) & Tinh chỉnh Ngưỡng (Threshold Tuning)",
                  signature:
                        "CalibratedClassifierCV(est, cv=3) | y_pred = (probs[:, 1] >= 0.3).astype(int)",
                  meaning: "Con số `.predict_proba()` từ một số mô hình (như cây hoặc `SVC`) đôi khi quá tự tin hoặc chưa đúng tỷ lệ xác suất thực tế (vd báo `0.8` nhưng thực tế chỉ đúng 60%). **`CalibratedClassifierCV`** bọc ngoài mô hình để hiệu chỉnh lại xác suất đầu ra cho tin cậy. Sau đó, thay vì giữ cứng ngưỡng mặc định `0.5`, **Threshold Tuning** hạ ngưỡng xuống (vd `0.3`) để tăng `Recall` khi sợ bỏ sót (bệnh/gian lận), hoặc nâng lên (vd `0.7`) để tăng `Precision` khi sợ báo nhầm.",
                  why: "Điều chỉnh quyết định mô hình theo đúng chi phí sai lầm ngoài thực tế.",
                  dataMechanism:
                        "`(probs[:, 1] >= 0.3)` biến mọi xác suất từ `0.3` trở lên thành lớp `1`, giúp bắt được nhiều ca dương hơn.",
                  exampleFromNotebook:
                        'from sklearn.calibration import CalibratedClassifierCV\nfrom sklearn.tree import DecisionTreeClassifier\nimport numpy as np\nX = np.array([[0], [1], [2], [3], [4], [5]])\ny = np.array([0, 0, 0, 1, 1, 1])\ncal = CalibratedClassifierCV(DecisionTreeClassifier(max_depth=2, random_state=42), cv=3).fit(X, y)\nprobs = cal.predict_proba(X)[:, 1]\nprint("Calibrated probs:", probs.round(2))\nprint("Threshold 0.3:", (probs >= 0.3).astype(int))',
                  exampleOutput:
                        "Calibrated probs: [0.39 0.39 0.39 0.61 0.61 0.61]\nThreshold 0.3: [1 1 1 1 1 1]",
                  beginnerGotcha:
                        "Tinh chỉnh ngưỡng `threshold` dựa trên tập `Test` là **rò rỉ dữ liệu** — bắt buộc phải chọn ngưỡng trên tập `Validation` (hoặc OOF CV) rồi mới khóa cố định để chấm lên `Test`!",
                  realWorldLink:
                        "Hiệu chỉnh xác suất và ngưỡng quyết định cho bài toán lệch lớp.",
            },
            {
                  id: "u-6-4-4c",
                  unitCode: "6.4.4c",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Lưu & Nạp lại Mô hình với joblib (dump / load)",
                  signature:
                        'joblib.dump(model, "model.joblib") | model = joblib.load("model.joblib")',
                  meaning: "Huấn luyện mô hình có thể mất hàng phút đến hàng giờ; mỗi lần mở app dự đoán mà phải `.fit()` lại từ đầu là không thực tế. Thư viện **`joblib`** chuyên dụng cho đối tượng chứa mảng NumPy lớn: **`joblib.dump(model, path)`** đóng gói toàn bộ mô hình (cùng trọng số, `mean_`, `classes_`) xuống đĩa thành file `.joblib`, và **`joblib.load(path)`** nạp lại nguyên trạng để gọi `.predict()` ngay lập tức.",
                  why: "Tách biệt hoàn toàn pha huấn luyện (offline) và pha suy luận/triển khai sản phẩm.",
                  dataMechanism:
                        "`joblib.dump(pipe, buffer)` tuần tự hóa đối tượng Python/NumPy; `joblib.load(buffer)` khôi phục lại đúng đối tượng `Pipeline` đã fit.",
                  exampleFromNotebook:
                        'import io, joblib\nfrom sklearn.linear_model import LogisticRegression\nclf = LogisticRegression().fit([[0], [1], [5], [6]], [0, 0, 1, 1])\nbuf = io.BytesIO()\njoblib.dump(clf, buf)\nbuf.seek(0)\nloaded = joblib.load(buf)\nprint("Loaded pred:", loaded.predict([[5.5]]))',
                  exampleOutput: "Loaded pred: [1]",
                  beginnerGotcha:
                        "Chỉ lưu mô hình cuối mà quên lưu bộ `StandardScaler` / `OneHotEncoder` đi kèm sẽ khiến dữ liệu mới không được chuẩn hóa đúng như lúc học — giải pháp tốt nhất là bọc tất cả vào một `Pipeline` rồi `joblib.dump(pipe, ...)` cả khối.",
                  realWorldLink: "Mở khóa `joblib.dump` (`income` C31).",
            },
            {
                  id: "u-6-4-5",
                  unitCode: "6.4.5",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Kiểm định Giả thuyết (p-value, ttest_ind, chi2_contingency) & Tương quan (pearsonr vs spearmanr)",
                  signature:
                        "stats.ttest_ind(a, b) | stats.chi2_contingency(table) | stats.pearsonr vs stats.spearmanr",
                  meaning: 'Khi mô hình A hơn mô hình B `1.5%`, làm sao biết đó là hơn thật hay chỉ do ngẫu nhiên? **Kiểm định giả thuyết** đặt giả thuyết rỗng $H_0$ ("không có khác biệt/liên hệ nào") rồi tính **`p-value`** (xác suất nhận được kết quả ít nhất cực đoan như quan sát, nếu $H_0$ và các giả định của phép kiểm định đúng; nếu nhỏ hơn ngưỡng đã chọn, chẳng hạn `0.05`, ta có bằng chứng để bác bỏ $H_0$, nhưng `p-value` không phải xác suất $H_0$ đúng). **`ttest_ind`** so sánh trung bình 2 nhóm số độc lập; **`chi2_contingency`** kiểm tra liên hệ giữa 2 biến phân loại trên bảng tần suất `crosstab`. Về đo tương quan 2 biến số: **`pearsonr`** đo độ thẳng **tuyến tính** (dễ bị outlier kéo lệch), còn **`spearmanr`** đo xu hướng tăng/giảm **đơn điệu theo thứ tự hạng** (kháng outlier mạnh).',
                  why: "Tránh kết luận vội vàng từ chênh lệch ngẫu nhiên trên cỡ mẫu nhỏ và đo đúng tương quan khi dữ liệu phi tuyến hoặc có ngoại lệ.",
                  dataMechanism:
                        "Mỗi hàm trả về cặp `(statistic, p_value)`: nếu `p_value < 0.05`, kết quả có ý nghĩa thống kê ở mức 5%.",
                  exampleFromNotebook:
                        'from scipy import stats\nimport numpy as np\n_, p_t = stats.ttest_ind([0.81, 0.82, 0.80], [0.75, 0.74, 0.76])\nchi2, p_c, _, _ = stats.chi2_contingency([[30, 10], [10, 30]])\nr_p, _ = stats.pearsonr([1, 2, 3, 4, 100], [2, 4, 6, 8, 9])\nr_s, _ = stats.spearmanr([1, 2, 3, 4, 100], [2, 4, 6, 8, 9])\nprint("p_ttest:", round(p_t, 4), "p_chi2:", round(p_c, 6))\nprint("Pearson:", round(r_p, 2), "Spearman:", round(r_s, 2))',
                  exampleOutput:
                        "p_ttest: 0.0018 p_chi2: 2.2e-05\nPearson: 0.64 Spearman: 1.0",
                  beginnerGotcha:
                        "Đừng thần thánh hóa `p < 0.05`: với bảng hàng trăm nghìn dòng, một khác biệt cực nhỏ vô nghĩa thực tế cũng cho `p < 1e-10`! Ngoài ra `pearsonr` bị điểm ngoại lệ `100` kéo tụt xuống `0.64` trong khi `spearmanr` vẫn nhận ra xu hướng tăng tuyệt đối `1.0`.",
                  realWorldLink:
                        'Giải thích cơ sở khoa học cho lưu ý *"chênh 1–3% có thể là nhiễu"* (`us` C35) và kiểm định EDA bảng (`income`).',
            },
            {
                  id: "u-6-4-5b",
                  unitCode: "6.4.5b",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phân phối Xác suất với scipy.stats (norm, binom: pdf, cdf, ppf)",
                  signature:
                        "stats.norm(loc=0, scale=1).cdf(1.96) | .ppf(0.975) | stats.binom(n=10, p=0.5).pmf(5)",
                  meaning: "Để tính xác suất hay tìm ngưỡng phân vị lý thuyết thay vì đếm thủ công, `scipy.stats` cung cấp các đối tượng phân phối như **`norm`** (phân phối chuẩn hình chuông cho số liên tục) và **`binom`** (phân phối nhị thức đếm số lần thành công trong `n` lần tung). Cả hai dùng chung bộ phương thức chuẩn: **`.pdf(x)`** / **`.pmf(k)`** (mật độ / xác suất tại đúng giá trị đó), **`.cdf(x)`** (xác suất tích lũy $P(X \\le x)$), và **`.ppf(q)`** (hàm ngược: cho xác suất `q` để tìm lại ngưỡng giá trị $x$).",
                  why: "Tính nhanh khoảng tin cậy, ngưỡng phân vị chuẩn hóa (`z-score`) và kiểm tra xác suất lý thuyết.",
                  dataMechanism:
                        "Với chuẩn tắc `norm(0, 1)`: `cdf(1.96) ≈ 0.975` (97.5% diện tích nằm bên trái `1.96`), và hàm ngược `ppf(0.975) ≈ 1.96`.",
                  exampleFromNotebook:
                        'from scipy import stats\ndist_n = stats.norm(loc=0, scale=1)\ndist_b = stats.binom(n=10, p=0.5)\nprint("norm cdf(1.96):", round(dist_n.cdf(1.96), 3), "ppf(0.975):", round(dist_n.ppf(0.975), 2))\nprint("binom pmf(5):", round(dist_b.pmf(5), 3))',
                  exampleOutput:
                        "norm cdf(1.96): 0.975 ppf(0.975): 1.96\nbinom pmf(5): 0.246",
                  beginnerGotcha:
                        "Phân phối liên tục như `norm` dùng `.pdf()` (mật độ xác suất — có thể lớn hơn `1`!), còn phân phối rời rạc như `binom` mới dùng `.pmf()` (xác suất đúng bằng `k`).",
                  realWorldLink:
                        "Tính khoảng tin cậy và xác suất trong phân tích thống kê dữ liệu.",
            },
      ],
      mcqs: [
            {
                  id: "q-6-1-1-a",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-1"],
                  prompt: "Trong `scikit-learn`, quy ước đặt dấu gạch dưới ở cuối tên thuộc tính (như `mean_`, `classes_`, `best_score_`) biểu thị điều gì?",
                  options: [
                        "Thuộc tính riêng tư cấm người dùng đọc từ bên ngoài lớp",
                        "Thuộc tính chứa tham số/thống kê được học ra sau khi chạy `.fit()`",
                        "Siêu tham số do người dùng truyền vào lúc khởi tạo mô hình",
                        "Phương thức nội bộ chuẩn bị bị xóa bỏ ở phiên bản sau",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Mọi thuộc tính sinh ra trong quá trình học từ dữ liệu sau `.fit()` đều kết thúc bằng một dấu `_` (còn siêu tham số truyền lúc khởi tạo không có `_`).",
            },
            {
                  id: "q-6-1-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-1"],
                  prompt: "Trong giao thức chung của `scikit-learn`, phương thức nào trả về **xác suất dự đoán cho từng lớp** thay vì chỉ trả nhãn lớp cuối cùng?",
                  options: [
                        ".predict(X)",
                        ".transform(X)",
                        ".predict_proba(X)",
                        ".fit_predict(X)",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`.predict(X)` trả nhãn cứng, `.transform(X)` biến đổi đặc trưng, `.fit_predict(X)` dùng cho phân cụm, còn `.predict_proba(X)` trả ma trận xác suất `(N, số_lớp)`.",
            },
            {
                  id: "q-6-1-1b-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-1b"],
                  prompt: "Hàm nào trong `sklearn.datasets` dùng để **tạo mới dữ liệu giả lập** cho bài toán phân loại với số mẫu và số đặc trưng tùy chỉnh?",
                  options: [
                        "load_iris",
                        "make_classification",
                        "train_test_split",
                        "StandardScaler",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Nhóm `make_*` (như `make_classification`) sinh dữ liệu giả lập theo tham số truyền vào, còn `load_*` nạp tập dữ liệu có sẵn.",
            },
            {
                  id: "q-6-1-2-a",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-2"],
                  prompt: "Khi phân loại mức thu nhập `INCOME_CLASS` (tạo ra từ cột thu nhập `PERNP`), điều gì xảy ra nếu quên bỏ cột `PERNP` ra khỏi ma trận đầu vào `X`?",
                  options: [
                        "Tốc độ huấn luyện chậm đi đáng kể do dư thêm một cột số thực lớn",
                        "Cột `PERNP` tự động bị loại bỏ khi gọi hàm `train_test_split`",
                        "Độ chính xác gần 100% giả tạo vì đã học thẳng từ biến đáp án (Target Leakage)",
                        "Scikit-learn báo `ValueError` vì `X` và `y` không được trùng đơn vị",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Giữ biến tạo nên nhãn mục tiêu trong `X` gây rò rỉ đáp án (Target Leakage), khiến kết quả luyện cao giả tạo nhưng vô dụng khi dự đoán thực tế.",
            },
            {
                  id: "q-6-1-2-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-2"],
                  prompt: "Cho bảng `df` gồm `1000` dòng và `12` cột (`11` cột đầu vào + `1` cột nhãn `y`). Shape chuẩn của `X` và `y` khi đưa vào `scikit-learn` là gì?",
                  options: [
                        "`X` shape `(1000, 11)`, `y` shape `(1000,)`",
                        "`X` shape `(11, 1000)`, `y` shape `(1, 1000)`",
                        "`X` shape `(1000,)`, `y` shape `(1000, 11)`",
                        "`X` shape `(1000, 12)`, `y` shape `(1000, 1)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`scikit-learn` quy ước `X` là ma trận 2D `(số_mẫu, số_đặc_trưng)` và `y` là vector 1D `(số_mẫu,)`.",
            },
            {
                  id: "q-6-1-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 20,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-3", "u-6-1-3b"],
                  prompt: "Chuỗi thao tác nào dưới đây gây ra lỗi **Data Leakage** nghiêm trọng?",
                  codeSnippet:
                        "scaler = StandardScaler()\nX_train_s = scaler.fit_transform(X_train)\nX_test_s = scaler.fit_transform(X_test)",
                  options: [
                        "Khởi tạo `StandardScaler()` mà không truyền tham số `with_mean=True`",
                        "Chạy `fit_transform(X_train)` trước khi tách cột nhãn phân loại",
                        "Truyền `X_train` dưới dạng mảng NumPy 2D thay vì Pandas DataFrame",
                        "Gọi `.fit_transform(X_test)` khiến scaler học lại `mean/std` của chính tập test",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Tập test chỉ được dùng `.transform(X_test)` theo đúng `mean_` và `scale_` đã học từ `X_train`.",
            },
            {
                  id: "q-6-1-3-b",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-3"],
                  prompt: "Vì sao phải gọi `train_test_split` **trước** khi tính các ngưỡng chia nhóm thu nhập `.quantile(1/3)`?",
                  options: [
                        "Để tránh thông tin phân bố của tập `Test` rò rỉ vào ngưỡng chia nhãn của tập `Train`",
                        "Vì hàm `.quantile()` của Pandas không chạy được trên toàn bộ DataFrame",
                        "Để hàm `train_test_split` tự động chuyển cột số thành kiểu `int64`",
                        "Vì `stratify=y` chỉ hoạt động khi chưa có bất kỳ cột số thực nào",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mọi ngưỡng thống kê tính trên dữ liệu gộp trước khi chia tập đều làm thông tin của `Test` rò rỉ (Data Leakage) vào quy trình chuẩn bị dữ liệu.",
            },
            {
                  id: "q-6-1-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-4"],
                  prompt: "Bộ chuẩn hóa nào bền vững nhất trước các giá trị ngoại lệ (outlier) cực lớn vì sử dụng `median` và khoảng tứ phân vị `IQR`?",
                  options: [
                        "`RobustScaler`",
                        "`StandardScaler`",
                        "`MinMaxScaler`",
                        "`PolynomialFeatures`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`StandardScaler` dùng `mean`/`std` còn `MinMaxScaler` dùng `min`/`max` nên đều bị outlier kéo lệch mạnh; `RobustScaler` dùng `median` và `IQR`.",
            },
            {
                  id: "q-6-1-4b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-4b"],
                  prompt: 'Khi dùng `OneHotEncoder()`, quên truyền tham số `handle_unknown="ignore"` sẽ gây ra lỗi gì khi dự đoán trên tập `Test`?',
                  options: [
                        "Mọi cột chữ tự động bị xóa sạch khỏi bảng dữ liệu",
                        "Chương trình báo lỗi crash nếu tập `Test` xuất hiện một nhãn chữ mới chưa từng có ở `Train`",
                        "Tất cả các dòng ở tập `Test` bị gộp chung thành một cột duy nhất",
                        "Mô hình tự động chuyển sang dùng `OrdinalEncoder` thay thế",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`handle_unknown="ignore"` giúp `OneHotEncoder` mã hóa nhãn lạ thành toàn số `0` thay vì ném lỗi `ValueError`.',
            },
            {
                  id: "q-6-1-4c-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-1-4c"],
                  prompt: "Cho bảng `X` có `2` cột `[a, b]`. Khi qua `PolynomialFeatures(degree=2, include_bias=False)`, đầu ra có bao nhiêu cột?",
                  options: ["2 cột", "3 cột", "5 cột", "6 cột"],
                  correctIndex: 2,
                  explanation:
                        "Với `include_bias=False` (bỏ cột số `1`), đầu ra gồm 5 cột: `[a, b, a², ab, b²]`.",
            },
            {
                  id: "q-6-1-5-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-5"],
                  prompt: "Khi tự viết Custom Transformer kế thừa `(BaseEstimator, TransformerMixin)`, quên câu lệnh nào trong hàm `fit(self, X, y=None)` sẽ làm gãy `.fit_transform(X)`?",
                  options: [
                        "Quên chuyển `y` sang kiểu số nguyên trong `fit`",
                        "Quên `return self` ở cuối hàm `fit`",
                        "Quên gọi `super().__init__()` bên trong `fit`",
                        "Quên trả về `X.copy()` ở cuối hàm `fit`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`TransformerMixin.fit_transform` gọi `self.fit(X, y).transform(X)`, nên `fit` bắt buộc phải trả về `self`.",
            },
            {
                  id: "q-6-1-5b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-5b"],
                  prompt: "Phương pháp tuyển chọn đặc trưng nào thuộc nhóm **Wrapper** (huấn luyện mô hình lặp lại để loại dần các cột yếu nhất)?",
                  options: [
                        "`SelectKBest`",
                        "`StandardScaler`",
                        "`RFE`",
                        "`SelectFromModel`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`SelectKBest` là Filter (chấm độc lập), `SelectFromModel` là Embedded (lấy từ 1 lần fit), còn `RFE` (Recursive Feature Elimination) là Wrapper loại dần cột qua nhiều vòng.",
            },
            {
                  id: "q-6-2-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 20,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-1b"],
                  prompt: "Trong `LogisticRegression(C=...)` và `SVC(C=...)`, giảm giá trị `C` từ `10.0` xuống `0.01` có tác dụng gì?",
                  options: [
                        "Tăng tốc độ học của thuật toán lên gấp 1000 lần",
                        "Chuyển từ regularization `L2` sang regularization `L1`",
                        "Tăng mạnh hình phạt regularization, làm mô hình đơn giản hơn (giảm overfit)",
                        "Giảm hình phạt regularization, ép mô hình khớp sát từng điểm nhiễu trong train",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`C` là nghịch đảo của độ mạnh regularization (`1/lambda`), nên `C` nhỏ tương ứng phạt rất mạnh.",
            },
            {
                  id: "q-6-2-1-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-1b"],
                  prompt: "Điểm khác biệt đặc trưng giữa phạt `L1` (`Lasso`) và phạt `L2` (`Ridge`) trên vector trọng số `w` là gì?",
                  options: [
                        "`L1` luôn làm trọng số tăng lớn hơn để tối đa hóa độ chính xác",
                        "`L1` có xu hướng đẩy các trọng số kém quan trọng về đúng `0`; `L2` co nhỏ đều trọng số gần `0`",
                        "`L2` chỉ chạy được cho bài toán phân loại, còn `L1` chỉ dùng cho hồi quy",
                        "`L1` không có siêu tham số điều chỉnh độ mạnh của hình phạt",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`L1` (tổng trị tuyệt đối) tạo nghiệm thưa bằng cách triệt tiêu hẳn một số trọng số về `0`, còn `L2` (tổng bình phương) giữ trọng số nhỏ và mượt.",
            },
            {
                  id: "q-6-2-1-c",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-1"],
                  prompt: "Dù tên có chữ `Regression`, mô hình `LogisticRegression` thực chất giải quyết loại bài toán nào?",
                  options: [
                        "Bài toán Phân loại (Classification) dự đoán xác suất và nhãn lớp rời rạc",
                        "Bài toán Hồi quy dự đoán giá nhà liên tục không giới hạn",
                        "Bài toán Phân cụm không cần nhãn `y`",
                        "Bài toán Giảm chiều dữ liệu thay thế cho `PCA`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`LogisticRegression` đưa tổng có trọng số qua hàm Sigmoid/Softmax để ra xác suất phân loại lớp rời rạc.",
            },
            {
                  id: "q-6-2-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-2-2"],
                  prompt: "Vì sao dữ liệu sau khi qua `StandardScaler` không đưa thẳng được vào `MultinomialNB`?",
                  options: [
                        "Mô hình `MultinomialNB` chỉ hỗ trợ bài toán hồi quy biến số liên tục",
                        "Lệnh `StandardScaler` làm số chiều của ma trận bị giảm xuống còn `1`",
                        "Hàm `MultinomialNB.fit` không tương thích trực tiếp với mảng NumPy",
                        "`StandardScaler` sinh giá trị âm trong khi `MultinomialNB` đòi số `>= 0`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`MultinomialNB` tính xác suất từ tần suất đếm (`>= 0`), nên sẽ báo `ValueError: Negative values in data` khi nhận đầu vào âm.",
            },
            {
                  id: "q-6-2-3-a",
                  notebookId: "income_prediction",
                  cellIndex: 29,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3", "u-6-2-3b", "u-6-2-3c"],
                  prompt: "Chọn tất cả phát biểu đúng về `DecisionTree`, `RandomForest`, `SVC` và `Pipeline`:",
                  options: [
                        "`RandomForest` huấn luyện nhiều cây trên các mẫu ngẫu nhiên rồi tổng hợp để giảm phương sai",
                        "`make_pipeline(StandardScaler(), SVC())` tự động tránh Data Leakage khi đánh giá trên từng tập",
                        '`SVC` với `kernel="rbf"` không bị ảnh hưởng khi các cột đặc trưng lệch thang đo `10^5` lần',
                        "`DecisionTree` không giới hạn `max_depth` dễ học vẹt sát từng điểm dữ liệu train",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "`SVC` dựa vào khoảng cách nên cực kỳ nhạy với thang đo (bắt buộc phải scale trước khi đưa vào `SVC`).",
            },
            {
                  id: "q-6-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3", "u-6-2-3c"],
                  prompt: "Mô hình nào dưới đây dựa vào **khoảng cách / biên hình học** trong không gian đặc trưng nên rất nhạy cảm nếu quên chuẩn hóa thang đo (`StandardScaler`)?",
                  options: [
                        "`DecisionTreeClassifier`",
                        "`RandomForestClassifier`",
                        "`GradientBoostingClassifier`",
                        "`SVC`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`SVC` tìm siêu phẳng tối đa hóa lề khoảng cách giữa các điểm nên cột có biên độ lớn sẽ áp đảo nếu không chuẩn hóa thang đo; còn các mô hình cây chỉ so sánh ngưỡng từng cột đơn lẻ.",
            },
            {
                  id: "q-6-2-3b-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3b", "u-6-2-3c"],
                  prompt: "Lợi ích chính của việc ghép `StandardScaler()` và `SVC()` vào cùng một `make_pipeline(...)` là gì?",
                  options: [
                        "Tự động chuyển mọi cột văn bản sang số nguyên không cần mã hóa",
                        "Giúp `SVC` chạy trực tiếp trên GPU CUDA mà không cần CPU",
                        "Tự động tách biệt `fit_transform` trên tập train và `transform` trên tập val/test",
                        "Loại bỏ hoàn toàn nhu cầu chia dữ liệu thành tập train và tập test",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`Pipeline` bảo đảm bước chuẩn hóa chỉ học thống kê trên dữ liệu huấn luyện của từng fold/split và áp dụng thuần `.transform()` lên tập đánh giá.",
            },
            {
                  id: "q-6-2-4-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-4", "u-6-2-3"],
                  prompt: "Điểm khác biệt kiến trúc giữa `RandomForest` và `GradientBoosting` là gì?",
                  options: [
                        "`RandomForest` xây cây độc lập song song; `GradientBoosting` xây tuần tự sửa sai số",
                        "`GradientBoosting` chỉ chạy được phân loại nhị phân, còn `RandomForest` chạy đa lớp",
                        "`RandomForest` bắt buộc chuẩn hóa mọi đặc trưng về `[0, 1]` trước khi chia cây",
                        "Mọi cây thành phần trong `GradientBoosting` luôn giữ mặc định `max_depth=None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`RandomForest` là Bagging (song song giảm variance), còn `GradientBoosting` là Boosting (tuần tự giảm bias theo phần dư).",
            },
            {
                  id: "q-6-2-4b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-2-4b"],
                  prompt: "Vì sao `StackingClassifier` sử dụng Cross-Validation out-of-fold nội bộ để tạo đầu vào cho `final_estimator`?",
                  options: [
                        "Để chuyển toàn bộ nhãn lớp thành số âm",
                        "Để `final_estimator` học trên dự đoán trung thực chưa từng thấy, tránh overfit nặng",
                        "Vì `final_estimator` chỉ chấp nhận dữ liệu chưa chuẩn hóa",
                        "Để giảm số lượng mô hình nền xuống còn 1 mô hình",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Nếu `final_estimator` học trên dự đoán in-sample của mô hình nền, nó sẽ tin mù quáng vào mô hình dễ học vẹt trên tập train.",
            },
            {
                  id: "q-6-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-3-1"],
                  prompt: "Vì sao cùng một tập dữ liệu khách hàng gồm cột `tuổi` (`20..60`) và `thu_nhập` (`1000..100000`), chạy `KMeans` chưa chuẩn hóa lại cho kết quả cụm hoàn toàn sai lệch?",
                  options: [
                        "Thuật toán `KMeans` tự động xóa bỏ các cột có giá trị nhỏ hơn 100",
                        "Khoảng cách Euclidean bị cột `thu_nhập` lớn hơn áp đảo hoàn toàn",
                        "Thuật toán `KMeans` yêu cầu mọi cột đặc trưng phải là số nguyên dương",
                        "Thuộc tính `inertia_` bị tràn số học khi dữ liệu có giá trị trên 1000",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`KMeans` tối thiểu hóa tổng bình phương khoảng cách Euclidean nên cột có biên độ lớn sẽ áp đảo hoàn toàn các cột khác nếu chưa chuẩn hóa.",
            },
            {
                  id: "q-6-3-2-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-3-2"],
                  prompt: "Trong kết quả trả về từ `DBSCAN(...).fit_predict(X)`, giá trị nhãn `-1` biểu thị điều gì?",
                  options: [
                        "Nhóm đặc biệt chứa các dòng có giá trị bị thiếu `NaN`",
                        "Cụm lớn nhất tìm thấy trong toàn bộ tập dữ liệu",
                        "Các điểm cô lập được gán nhãn nhiễu (`noise`/`outlier`)",
                        "Tâm hình học trung bình của toàn bộ tập dữ liệu",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`DBSCAN` đánh số các cụm hợp lệ `0, 1, 2, ...` và gán `-1` cho toàn bộ điểm nhiễu không đủ mật độ láng giềng.",
            },
            {
                  id: "q-6-3-2b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-3-2b"],
                  prompt: "Cơ chế hoạt động của `AgglomerativeClustering` là gì?",
                  options: [
                        "Chọn ngẫu nhiên `k` tâm cụm rồi dời tâm cho đến khi hội tụ",
                        "Cắt ngẫu nhiên không gian bằng các siêu phẳng để cô lập điểm lẻ",
                        "Coi mỗi điểm là một cụm riêng rồi gộp dần 2 cụm gần nhất từ dưới lên",
                        "Chiếu dữ liệu xuống 2D theo xác suất láng giềng để vẽ đồ thị",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`AgglomerativeClustering` là phân cụm phân cấp từ dưới lên (bottom-up), gộp dần các cụm gần nhau nhất đến khi đạt `n_clusters`.",
            },
            {
                  id: "q-6-3-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-3-3b"],
                  prompt: "Cách sử dụng nào dưới đây là **sai nguyên tắc** đối với `t-SNE`?",
                  options: [
                        "Chạy `PCA` giảm từ 256 xuống 50 chiều trước khi chạy `t-SNE` để tăng tốc độ tính",
                        "Kiểm tra trực quan xem các điểm dữ liệu cùng nhãn có tụ gần nhau cục bộ không",
                        "Chiếu embedding 256 chiều xuống 2D để vẽ biểu đồ phân tán quan sát độ tách cụm",
                        "Đưa `TSNE(n_components=2)` vào `Pipeline` rồi gọi `.transform(X_test)` để dự đoán",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`t-SNE` không học phép chiếu tổng quát (không có `.transform(X_test)`) và không bảo toàn khoảng cách toàn cục nên chỉ dùng để vẽ trực quan.",
            },
            {
                  id: "q-6-3-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-3-3", "u-6-3-3b"],
                  prompt: "Khi cần giảm chiều trên ma trận thưa (sparse matrix từ văn bản TF-IDF) hoặc chỉ muốn vẽ trực quan 2D cụm lân cận, cặp lựa chọn tương ứng là gì?",
                  options: [
                        "`TruncatedSVD` cho ma trận thưa; `TSNE` để vẽ trực quan `2D`/`3D`",
                        "`TSNE` cho ma trận thưa; `PCA` để sinh nhãn lớp giả",
                        "`PCA` cho ma trận thưa; `TruncatedSVD` chỉ vẽ biểu đồ tròn",
                        "Cả ba thuật toán đều cho phép biến đổi tập test mới bằng `.transform()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`TruncatedSVD` chạy trực tiếp trên ma trận thưa không cần trừ trung bình, còn `t-SNE` chỉ dùng để trực quan hóa cụm `2D/3D` (không có `.transform()` cho dữ liệu mới).",
            },
            {
                  id: "q-6-3-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-3-4"],
                  prompt: "Mô hình `IsolationForest` trả về hai giá trị nhãn dự đoán nào qua `.predict(X)`?",
                  options: ["1 và -1", "0 và -1", "True và False", "0 và 1"],
                  correctIndex: 0,
                  explanation:
                        "Trong Scikit-learn, các bộ phát hiện bất thường dùng `1` cho inlier (bình thường) và `-1` cho outlier (bất thường).",
            },
            {
                  id: "q-6-4-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-1"],
                  prompt: "Khi một file âm thanh gốc được cắt/tăng cường thành `3` phiên bản khác nhau, chiến lược Cross-Validation nào tránh được việc cùng một file nằm ở cả Train và Val?",
                  options: [
                        "`StratifiedKFold`",
                        "`GroupKFold`",
                        "`train_test_split` ngẫu nhiên",
                        "`KFold`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`GroupKFold` (với `groups=ten_file_goc`) giữ toàn bộ các biến thể xuất phát từ cùng một nguồn nằm trọn trong 1 fold.",
            },
            {
                  id: "q-6-4-1-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-1b"],
                  prompt: "Để xem điểm đánh giá thay đổi ra sao khi **tăng dần số lượng mẫu huấn luyện** (`10% → 100%`), ta dùng hàm nào của `scikit-learn`?",
                  options: [
                        "`validation_curve`",
                        "`StratifiedKFold`",
                        "`learning_curve`",
                        "`GroupKFold`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`learning_curve` đo điểm train/val theo kích thước tập huấn luyện, còn `validation_curve` đo theo sự thay đổi của một siêu tham số.",
            },
            {
                  id: "q-6-4-2-a",
                  notebookId: "income_prediction",
                  cellIndex: 29,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-2"],
                  prompt: "Với lưới tìm kiếm gồm `4` giá trị `max_depth`, `3` giá trị `min_samples_leaf` và `cv=5`, `GridSearchCV` huấn luyện bao nhiêu mô hình con trước lần refit cuối?",
                  options: ["12", "20", "60", "7"],
                  correctIndex: 2,
                  explanation:
                        "Tổng số lượt fit con trong CV là `4 × 3 × 5 = 60` lần.",
            },
            {
                  id: "q-6-4-3-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-3"],
                  prompt: "Chọn tất cả phát biểu đúng về các thước đo Hồi quy (`MAE`, `MSE`, `RMSE`, `R²`):",
                  options: [
                        "`RMSE` phạt nặng các ca đoán lệch rất lớn hơn nhiều so với `MAE`",
                        "`MAE` giữ nguyên đơn vị của biến mục tiêu `y`",
                        "Giá trị `R²` luôn bị chặn trong khoảng `[0, 1]` và không bao giờ âm",
                        "`R² = 0.0` tương đương hiệu năng của việc đoán mọi mẫu bằng giá trị trung bình của `y`",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "Trên tập Test khi mô hình hoạt động rất tệ, **`R²` có thể nhận giá trị âm** (tệ hơn cả đường cơ sở đoán giá trị trung bình).",
            },
            {
                  id: "q-6-4-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-3"],
                  prompt: "Khi đánh giá mô hình hồi quy, giá trị `r2_score(y_true, y_pred) < 0` (âm) có ý nghĩa gì?",
                  options: [
                        "Mô hình đạt độ chính xác tuyệt đối không có sai số",
                        "Mô hình dự đoán còn **tệ hơn** cả đường cơ sở đoán hằng số trung bình `mean(y_true)`",
                        "Toàn bộ giá trị nhãn `y_true` đều là số âm",
                        "Hàm `r2_score` gặp lỗi chia cho 0 do dữ liệu có giá trị `NaN`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`R² = 1` là hoàn hảo, `R² = 0` tương đương đoán bằng trung bình `mean(y_true)`, và `R² < 0` nghĩa là mô hình dự đoán kém hơn cả đường cơ sở đơn giản đó.",
            },
            {
                  id: "q-6-4-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-4b"],
                  prompt: "Để tăng `Recall` cho lớp bệnh hiếm (chỉ có 2% mẫu dương) bằng cách hạ ngưỡng từ `0.5` xuống `0.25`, ta cần tìm ngưỡng này trên tập nào?",
                  options: [
                        "Chọn ngẫu nhiên giá trị `0.25` cố định mà không cần đánh giá độ đo nào",
                        "Chỉ tìm trên tập `Train` nơi mô hình thường cho xác suất dự đoán sát `1.0`",
                        "Tìm trực tiếp trên tập `Test` sau khi đã huấn luyện xong mô hình cuối cùng",
                        "Tìm trên tập `Validation` hoặc OOF CV trước khi khóa ngưỡng áp lên `Test`",
                  ],
                  correctIndex: 3,
                  explanation:
                        "Mọi tinh chỉnh siêu tham số hay ngưỡng quyết định thực hiện trên tập `Test` đều gây rò rỉ dữ liệu đánh giá cuối cùng.",
            },
            {
                  id: "q-6-4-4-b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-4"],
                  prompt: "Khi dữ liệu có 98% lớp âm và 2% lớp dương (mất cân bằng nặng), thước đo nào phản ánh công bằng chất lượng nhận diện trên cả hai lớp?",
                  options: [
                        "Training Loss",
                        "Số lượng mẫu đúng tuyệt đối",
                        "Accuracy",
                        "Macro-F1",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`Macro-F1` tính trung bình cộng F1 của từng lớp với trọng số bằng nhau nên không bị lớp chiếm đa số che lấp.",
            },
            {
                  id: "q-6-4-5-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-5"],
                  prompt: "Khi dữ liệu tăng đều theo đường cong phi tuyến và có một vài điểm ngoại lệ rất lớn, hệ số nào đo đúng xu hướng đơn điệu hơn?",
                  options: [
                        "`scipy.stats.spearmanr`",
                        "`scipy.stats.ttest_ind`",
                        "`scipy.stats.chi2_contingency`",
                        "`scipy.stats.pearsonr`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`spearmanr` tính tương quan trên thứ tự hạng (rank) nên giữ ổn định trước quan hệ cong đơn điệu và các điểm ngoại lệ cực đoan.",
            },
            {
                  id: "q-6-4-5b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-5b"],
                  prompt: "Trên đối tượng phân phối `stats.norm(0, 1)`, phương thức nào nhận **xác suất tích lũy `0.975`** để tìm ngược lại **ngưỡng giá trị `1.96`**?",
                  options: [
                        ".pdf(0.975)",
                        ".cdf(0.975)",
                        ".ppf(0.975)",
                        ".pmf(0.975)",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`.cdf(x)` đi từ giá trị `x` ra xác suất tích lũy, còn `.ppf(q)` là hàm ngược đi từ xác suất `q` ra ngưỡng phân vị `x`.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-6-1-1",
                  notebookId: "income_prediction",
                  cellIndex: 38,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-1"],
                  prompt: "Đọc mảng độ quan trọng đặc trưng học được từ mô hình Random Forest đã `.fit()`:",
                  codeTemplate:
                        "imp = pd.Series(rf_model.___BLANK___, index=X_train.columns)",
                  answer: "feature_importances_",
                  choices: [
                        "feature_importances_",
                        "feature_importances",
                        "coef_",
                        "classes_",
                  ],
                  hint: "Thuộc tính kết thúc bằng dấu gạch dưới lưu tầm quan trọng từng cột của cây.",
                  explanation:
                        "Theo quy ước Scikit-learn, thuộc tính học sau `.fit()` luôn có `_` ở cuối (`feature_importances_`).",
            },
            {
                  id: "fb-6-1-1b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-1b"],
                  prompt: "Sinh nhanh `100` mẫu dữ liệu giả lập có `5` đặc trưng cho bài toán phân loại:",
                  codeTemplate:
                        "from sklearn.datasets import ___BLANK___\nX, y = ___BLANK___(n_samples=100, n_features=5, random_state=42)",
                  answer: "make_classification",
                  blanks: [
                        {
                              id: "b1",
                              answer: "make_classification",
                              hint: "Hàm sinh dữ liệu phân loại tổng hợp trong sklearn.datasets",
                        },
                        {
                              id: "b2",
                              answer: "make_classification",
                              hint: "Gọi hàm vừa import với n_samples=100",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "make_classification",
                        "load_iris",
                        "make_regression",
                        "make_blobs",
                  ],
                  hint: "Hàm sinh dữ liệu phân loại trong `sklearn.datasets`.",
                  explanation:
                        "`make_classification(...)` tạo bộ `(X, y)` giả lập cho bài toán phân loại có nhãn.",
            },
            {
                  id: "fb-6-1-2",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-2"],
                  prompt: 'Tách ma trận đặc trưng `X` (bỏ cột đích `"income_cls"`) và vector nhãn `y`:',
                  codeTemplate:
                        'X = df.___BLANK___(columns=["income_cls"])\ny = df["income_cls"]',
                  answer: "drop",
                  choices: ["drop", "dropna", "pop", "select"],
                  hint: "Phương thức DataFrame loại bỏ cột đáp án khỏi bảng đặc trưng.",
                  explanation:
                        "Loại bỏ cột đích (và mọi cột sinh trực tiếp từ đáp án) khỏi `X` để chống Target Leakage.",
            },
            {
                  id: "fb-6-1-3",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-3", "u-6-1-3b"],
                  prompt: "Chia chỉ số dòng thành tập train và test sao cho giữ đúng tỷ lệ nhãn `y`, sau đó áp dụng chuẩn hóa lên tập test bằng `scaler` đã fit:",
                  codeTemplate:
                        "tr, te = train_test_split(idx, test_size=0.3, ___BLANK___=y, random_state=42)\nX_te_s = scaler.___BLANK___(X_te)",
                  answer: "stratify",
                  blanks: [
                        {
                              id: "b1",
                              answer: "stratify",
                              hint: "Tham số giữ đều tỷ lệ từng lớp",
                        },
                        {
                              id: "b2",
                              answer: "transform",
                              hint: "Phương thức chỉ áp dụng thống kê đã fit từ train lên test",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "stratify",
                        "transform",
                        "fit_transform",
                        "shuffle",
                        "fit",
                  ],
                  hint: "Tham số phân tầng chia tập và phương thức không fit lại trên tập test.",
                  explanation:
                        "`stratify=y` giữ tỷ lệ các lớp, còn `scaler.transform(X_te)` tránh Data Leakage.",
            },
            {
                  id: "fb-6-1-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-4c"],
                  prompt: "Tạo thêm các đặc trưng bậc 2 và tích chéo giữa hai cột mà không thêm cột hằng số 1:",
                  codeTemplate:
                        "poly = PolynomialFeatures(degree=2, ___BLANK___=False)",
                  answer: "include_bias",
                  choices: [
                        "include_bias",
                        "interaction_only",
                        "sparse",
                        "handle_unknown",
                  ],
                  hint: "Tham số tắt cột toàn số `1` mặc định của `PolynomialFeatures`.",
                  explanation:
                        "`include_bias=False` bỏ cột hằng số `1` vì mô hình tuyến tính đã tự có tham số `intercept_`.",
            },
            {
                  id: "fb-6-1-5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-5"],
                  prompt: "Hoàn thiện lớp Custom Transformer tương thích đầy đủ với `Pipeline`:",
                  codeTemplate:
                        "class Clipper(BaseEstimator, ___BLANK___):\n    def fit(self, X, y=None):\n        return ___BLANK___\n    def transform(self, X): return np.clip(X, 0, 100)",
                  answer: "TransformerMixin",
                  blanks: [
                        {
                              id: "b1",
                              answer: "TransformerMixin",
                              hint: "Mixin tự cung cấp method fit_transform",
                        },
                        {
                              id: "b2",
                              answer: "self",
                              hint: "Giá trị bắt buộc phải trả về từ hàm fit",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "TransformerMixin",
                        "self",
                        "ClassifierMixin",
                        "X",
                        "None",
                  ],
                  hint: "Lớp Mixin chuẩn cho Transformer và đối tượng trả về của hàm `fit`.",
                  explanation:
                        "Kế thừa `TransformerMixin` và `return self` trong `fit()` giúp Custom Transformer tự có `.fit_transform()`.",
            },
            {
                  id: "fb-6-2-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-1b"],
                  prompt: "Tạo mô hình hồi quy tuyến tính có phạt regularization `L1` để tự động triệt tiêu trọng số của đặc trưng thừa về `0`:",
                  codeTemplate:
                        "from sklearn.linear_model import ___BLANK___\nreg = ___BLANK___(alpha=0.1).fit(X_tr, y_tr)",
                  answer: "Lasso",
                  blanks: [
                        {
                              id: "b1",
                              answer: "Lasso",
                              hint: "Mô hình hồi quy tuyến tính dùng phạt L1",
                        },
                        {
                              id: "b2",
                              answer: "Lasso",
                              hint: "Khởi tạo với alpha=0.1",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "Lasso",
                        "Ridge",
                        "LinearRegression",
                        "LogisticRegression",
                  ],
                  hint: "Tên mô hình hồi quy tuyến tính gắn phạt L1 trong `sklearn.linear_model`.",
                  explanation:
                        "`Lasso` dùng chuẩn `L1` có khả năng đẩy nhiều hệ số đặc trưng kém quan trọng về đúng `0`.",
            },
            {
                  id: "fb-6-2-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-2"],
                  prompt: "Khởi tạo bộ phân loại láng giềng gần nhất xét `7` điểm lân cận và huấn luyện trên dữ liệu đã chuẩn hóa:",
                  codeTemplate:
                        "knn = KNeighborsClassifier(___BLANK___=7).fit(X_train_scaled, y_train)",
                  answer: "n_neighbors",
                  choices: ["n_neighbors", "k", "n_clusters", "max_depth"],
                  hint: "Tên tham số số lượng láng giềng của lớp KNeighbors trong Scikit-learn.",
                  explanation:
                        "`n_neighbors=7` quy định số hàng xóm gần nhất được lấy biểu quyết.",
            },
            {
                  id: "fb-6-2-3",
                  notebookId: "urbansound8k",
                  cellIndex: 20,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3b", "u-6-2-3c"],
                  prompt: "Đóng gói bước chuẩn hóa thang đo nối tiếp ngay trước mô hình `SVC` bằng hàm tạo pipeline nhanh:",
                  codeTemplate:
                        'svm_model = ___BLANK___(StandardScaler(), SVC(kernel="rbf", C=10.0))',
                  answer: "make_pipeline",
                  choices: [
                        "make_pipeline",
                        "ColumnTransformer",
                        "GridSearchCV",
                        "VotingClassifier",
                  ],
                  hint: "Hàm tiện ích nối tuần tự nhiều bước xử lý và mô hình không cần đặt tên thủ công.",
                  explanation:
                        "`make_pipeline(...)` tự sinh tên các bước và đảm bảo không rò rỉ dữ liệu.",
            },
            {
                  id: "fb-6-2-3b",
                  notebookId: "income_prediction",
                  cellIndex: 38,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3"],
                  prompt: "Vẽ sơ đồ cây quyết định `dt_model` với độ sâu tối đa `3` và tô màu theo lớp:",
                  codeTemplate:
                        "from sklearn.tree import ___BLANK___\n___BLANK___(dt_model, max_depth=3, filled=True, ax=ax)",
                  answer: "plot_tree",
                  blanks: [
                        {
                              id: "b1",
                              answer: "plot_tree",
                              hint: "Hàm trực quan hóa cây quyết định trong sklearn.tree",
                        },
                        {
                              id: "b2",
                              answer: "plot_tree",
                              hint: "Gọi hàm vừa import lên dt_model",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "plot_tree",
                        "DecisionTreeClassifier",
                        "RandomForestClassifier",
                        "SVC",
                  ],
                  hint: "Hàm vẽ cây quyết định thuộc `sklearn.tree`.",
                  explanation:
                        "`plot_tree(model, max_depth=3, filled=True)` vẽ các nhánh rẽ ngưỡng của cây quyết định.",
            },
            {
                  id: "fb-6-2-3b-ct",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3b", "u-6-1-4b"],
                  prompt: "Áp dụng `StandardScaler()` cho `num_cols` và `OneHotEncoder()` cho `cat_cols` song song trên từng nhóm cột:",
                  codeTemplate:
                        'prep = ___BLANK___([\n    ("num", StandardScaler(), num_cols),\n    ("cat", OneHotEncoder(), cat_cols),\n])',
                  answer: "ColumnTransformer",
                  choices: [
                        "ColumnTransformer",
                        "make_pipeline",
                        "GridSearchCV",
                        "Pipeline",
                  ],
                  hint: "Lớp của `sklearn.compose` chia nhóm cột số và cột phân loại cho từng transformer riêng.",
                  explanation:
                        "`ColumnTransformer` áp dụng các bước biến đổi khác nhau lên từng tập cột (`num_cols`, `cat_cols`) rồi ghép kết quả lại.",
            },
            {
                  id: "fb-6-2-4",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-4b"],
                  prompt: "Kết hợp nhiều bộ phân loại bằng cách lấy trung bình xác suất dự đoán từ `.predict_proba()`:",
                  codeTemplate:
                        'ens = VotingClassifier(estimators=[("rf", rf), ("lr", lr)], voting=___BLANK___)',
                  answer: '"soft"',
                  acceptedAnswers: ["'soft'", '"soft"'],
                  choices: ['"soft"', '"hard"', '"mean"', '"auto"'],
                  hint: "Chế độ bỏ phiếu dựa trên xác suất thay vì nhãn cứng.",
                  explanation:
                        '`voting="soft"` cộng trung bình xác suất dự đoán của các mô hình con để chọn lớp cao nhất.',
            },
            {
                  id: "fb-6-3-1",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-3-1"],
                  prompt: "Đọc tổng bình phương khoảng cách từ các điểm tới tâm cụm (dùng để vẽ biểu đồ Elbow chọn số cụm `k`):",
                  codeTemplate:
                        'km = KMeans(n_clusters=k, n_init="auto").fit(X_scaled)\nelbow_vals.append(km.___BLANK___)',
                  answer: "inertia_",
                  choices: [
                        "inertia_",
                        "cluster_centers_",
                        "silhouette_",
                        "score_",
                  ],
                  hint: "Thuộc tính học được sau fit lưu tổng bình phương khoảng cách nội cụm.",
                  explanation:
                        "`km.inertia_` giảm dần khi tăng `k`; điểm gập khuỷu tay trên đồ thị là gợi ý chọn số cụm.",
            },
            {
                  id: "fb-6-3-2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-3-2"],
                  prompt: "Phân cụm dựa trên mật độ với bán kính láng giềng `0.4` và tối thiểu `5` điểm trong vùng lân cận:",
                  codeTemplate:
                        "cluster_ids = DBSCAN(___BLANK___=0.4, ___BLANK___=5).fit_predict(X_scaled)",
                  answer: "eps",
                  blanks: [
                        {
                              id: "b1",
                              answer: "eps",
                              hint: "Tham số bán kính vùng lân cận",
                        },
                        {
                              id: "b2",
                              answer: "min_samples",
                              hint: "Số điểm tối thiểu để tạo vùng đặc",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "eps",
                        "min_samples",
                        "n_clusters",
                        "n_neighbors",
                        "contamination",
                  ],
                  hint: "Hai tham số định nghĩa bán kính và mật độ điểm của DBSCAN.",
                  explanation:
                        "`eps` và `min_samples` quyết định kích thước và độ chặt của các cụm mật độ trong DBSCAN.",
            },
            {
                  id: "fb-6-3-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-3-3"],
                  prompt: "Tự động giữ đủ số thành phần chính `PCA` sao cho giải thích được tối thiểu `95%` phương sai:",
                  codeTemplate:
                        "pca = PCA(___BLANK___=0.95).fit(X_scaled)\nprint(pca.___BLANK___.sum())",
                  answer: "n_components",
                  blanks: [
                        {
                              id: "b1",
                              answer: "n_components",
                              hint: "Tham số nhận số chiều nguyên hoặc tỷ lệ phương sai 0..1",
                        },
                        {
                              id: "b2",
                              answer: "explained_variance_ratio_",
                              hint: "Thuộc tính chứa tỷ lệ phương sai mỗi thành phần",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "n_components",
                        "explained_variance_ratio_",
                        "components_",
                        "n_features_",
                        "inertia_",
                  ],
                  hint: "Tham số chọn số thành phần chính và thuộc tính tỷ lệ phương sai giải thích.",
                  explanation:
                        "Khi truyền số thực `0.95`, `PCA` tự chọn số trục nhỏ nhất có tổng `explained_variance_ratio_ >= 0.95`.",
            },
            {
                  id: "fb-6-3-4",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-3-4"],
                  prompt: "Khởi tạo mô hình phát hiện bất thường với giả định tỷ lệ nhiễu khoảng `5%` dữ liệu:",
                  codeTemplate:
                        "iso = IsolationForest(___BLANK___=0.05, random_state=42).fit(X)",
                  answer: "contamination",
                  choices: ["contamination", "threshold", "eps", "tol"],
                  hint: "Tham số chỉ định tỷ lệ outlier ước lượng trong tập huấn luyện.",
                  explanation:
                        "`contamination=0.05` đặt ngưỡng quyết định sao cho khoảng 5% mẫu train bị gán là `-1`.",
            },
            {
                  id: "fb-6-4-1",
                  notebookId: "income_prediction",
                  cellIndex: 28,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-1"],
                  prompt: "Chia `5` fold kiểm chứng chéo có xáo trộn và bảo toàn đúng tỷ lệ 3 mức thu nhập trong mỗi fold:",
                  codeTemplate:
                        "skf = ___BLANK___(n_splits=5, shuffle=True, random_state=42)",
                  answer: "StratifiedKFold",
                  choices: [
                        "StratifiedKFold",
                        "KFold",
                        "GroupKFold",
                        "GridSearchCV",
                  ],
                  hint: "Bộ chia CV bảo toàn phân bố tỷ lệ các lớp qua từng fold.",
                  explanation:
                        "`StratifiedKFold` giữ nguyên tỷ lệ từng lớp mục tiêu ở mọi fold.",
            },
            {
                  id: "fb-6-4-2",
                  notebookId: "income_prediction",
                  cellIndex: 29,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-2"],
                  prompt: "Lấy ra mô hình tốt nhất đã tự động refit trên toàn bộ tập train và bộ siêu tham số tương ứng:",
                  codeTemplate:
                        "best_model = search.___BLANK___\nprint(search.___BLANK___)",
                  answer: "best_estimator_",
                  blanks: [
                        {
                              id: "b1",
                              answer: "best_estimator_",
                              hint: "Đối tượng estimator đã refit tốt nhất",
                        },
                        {
                              id: "b2",
                              answer: "best_params_",
                              hint: "Dict chứa cặp siêu tham số tối ưu",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "best_estimator_",
                        "best_params_",
                        "best_score_",
                        "cv_results_",
                  ],
                  hint: "Hai thuộc tính có hậu tố gạch dưới trả mô hình tốt nhất và bộ tham số tốt nhất.",
                  explanation:
                        "Sau `search.fit(...)`, `.best_estimator_` sẵn sàng gọi `.predict()` ngay còn `.best_params_` lưu cấu hình thắng cuộc.",
            },
            {
                  id: "fb-6-4-3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-3"],
                  prompt: "Tính hệ số xác định giải thích phương sai và sai số tuyệt đối trung bình cho bài toán Hồi quy:",
                  codeTemplate:
                        "mae = ___BLANK___(y_true, y_pred)\nr2 = ___BLANK___(y_true, y_pred)",
                  answer: "mean_absolute_error",
                  blanks: [
                        {
                              id: "b1",
                              answer: "mean_absolute_error",
                              hint: "Hàm tính MAE trong sklearn.metrics",
                        },
                        {
                              id: "b2",
                              answer: "r2_score",
                              hint: "Hàm tính hệ số R bình phương",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "mean_absolute_error",
                        "r2_score",
                        "accuracy_score",
                        "f1_score",
                  ],
                  hint: "Hai hàm trong `sklearn.metrics` dành cho biến mục tiêu liên tục.",
                  explanation:
                        "`mean_absolute_error` đo độ lệch tuyệt đối trung bình còn `r2_score` đo tỷ lệ phương sai được mô hình giải thích.",
            },
            {
                  id: "fb-6-4-4",
                  notebookId: "income_prediction",
                  cellIndex: 31,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4", "u-6-4-4c"],
                  prompt: "Lưu mô hình tốt nhất đã huấn luyện ra đĩa bằng `joblib` và tạo báo cáo chi tiết dạng từ điển:",
                  codeTemplate:
                        "joblib.___BLANK___(best_rf, out_path)\nrep = classification_report(y_te, preds, ___BLANK___=True, zero_division=0)",
                  answer: "dump",
                  blanks: [
                        {
                              id: "b1",
                              answer: "dump",
                              hint: "Hàm ghi mô hình ra file của joblib",
                        },
                        {
                              id: "b2",
                              answer: "output_dict",
                              hint: "Tham số trả kết quả dưới dạng dict thay vì chuỗi",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "dump",
                        "output_dict",
                        "load",
                        "save",
                        "return_dict",
                  ],
                  hint: "Hàm xuất file của joblib và tham số trả bảng báo cáo thành dict.",
                  explanation:
                        "`joblib.dump(model, path)` lưu nhanh đối tượng ML/mảng, còn `output_dict=True` giúp chuyển báo cáo vào DataFrame.",
            },
            {
                  id: "fb-6-4-4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4b"],
                  prompt: "Hiệu chỉnh xác suất đầu ra cho mô hình `svc` bằng kiểm chứng chéo:",
                  codeTemplate:
                        "from sklearn.calibration import ___BLANK___\ncal = ___BLANK___(svc, cv=3)",
                  answer: "CalibratedClassifierCV",
                  blanks: [
                        {
                              id: "b1",
                              answer: "CalibratedClassifierCV",
                              hint: "Lớp hiệu chỉnh xác suất của Scikit-learn",
                        },
                        {
                              id: "b2",
                              answer: "CalibratedClassifierCV",
                              hint: "Khởi tạo wrapper hiệu chỉnh quanh svc",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "CalibratedClassifierCV",
                        "GridSearchCV",
                        "StratifiedKFold",
                        "ColumnTransformer",
                  ],
                  hint: "Lớp hiệu chỉnh xác suất (calibration) trong `sklearn.calibration`.",
                  explanation:
                        "`CalibratedClassifierCV` học thêm ánh xạ xác suất đáng tin cậy trên đầu ra của bộ phân loại.",
            },
            {
                  id: "fb-6-4-4c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4"],
                  prompt: "Xuất báo cáo phân loại dạng từ điển Python và tránh cảnh báo chia 0 khi lớp nào đó không được dự đoán:",
                  codeTemplate:
                        "rep = classification_report(y_true, y_pred, output_dict=___BLANK___, ___BLANK___=0)",
                  answer: "True",
                  blanks: [
                        {
                              id: "b1",
                              answer: "True",
                              hint: "Giá trị bool để trả về dict thay vì chuỗi",
                        },
                        {
                              id: "b2",
                              answer: "zero_division",
                              hint: "Tham số gán giá trị khi mẫu số bằng 0",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "True",
                        "zero_division",
                        "False",
                        "class_weight",
                        "balanced",
                  ],
                  hint: "Bật trả về dict và tham số chống cảnh báo chia cho 0.",
                  explanation:
                        "`output_dict=True` trả về `dict` dễ đưa vào `pd.DataFrame(rep).T`, còn `zero_division=0` tránh cảnh báo khi precision/recall chia cho 0.",
            },
            {
                  id: "fb-6-4-5",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-5"],
                  prompt: "Chạy kiểm định Chi-bình phương trên bảng chéo hai biến phân loại `SEX` và `INCOME`:",
                  codeTemplate:
                        'from scipy import stats\nct = pd.crosstab(df["SEX"], df["INCOME"])\nchi2, p_val, _, _ = stats.___BLANK___(ct)',
                  answer: "chi2_contingency",
                  choices: [
                        "chi2_contingency",
                        "ttest_ind",
                        "pearsonr",
                        "spearmanr",
                  ],
                  hint: "Hàm kiểm định tính độc lập giữa hai biến phân loại trên bảng tần suất chéo.",
                  explanation:
                        "`scipy.stats.chi2_contingency(table)` kiểm tra hai biến phân loại có liên quan nhau về mặt thống kê hay không.",
            },
      ],
      reorders: [
            {
                  id: "ro-6-1-3",
                  notebookId: "income_prediction",
                  cellIndex: 26,
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-3", "u-6-1-3b"],
                  prompt: "Sắp xếp 4 bước sau theo đúng thứ tự chống Data Leakage khi chuẩn hóa và đánh giá mô hình:",
                  correctLines: [
                        "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y)",
                        "scaler = StandardScaler()",
                        "X_train_scaled = scaler.fit_transform(X_train)",
                        "X_test_scaled = scaler.transform(X_test)",
                  ],
                  hint: "Chia tập trước khi đụng tới `StandardScaler`, rồi chỉ `fit_transform` trên train và `transform` trên test.",
                  explanation:
                        "Phải tách `train`/`test` trước rồi mới `fit_transform` duy nhất trên `train` và áp lại `.transform` lên `test`.",
            },
      ],
};
