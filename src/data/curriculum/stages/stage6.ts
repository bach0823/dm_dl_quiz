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
                  title: "Giao thức Scikit-learn, Chia tập & Chống Leakage",
                  subtitle: "Estimator/Transformer/Predictor/Clusterer (_), make_*/load_*, Train/Val/Test & SimpleImputer chống rò rỉ.",
                  difficulty: "basic",
            },
            {
                  groupCode: "6.1b",
                  title: "Tiền xử lý Đặc trưng: Scalers, Encoders, KNNImputer & Feature Selection",
                  subtitle: "Standard/MinMax/RobustScaler, Ordinal/OneHotEncoder, KNNImputer, PolynomialFeatures, Custom Transformer & SelectKBest/RFE/SelectFromModel.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.2",
                  title: "Học Có Giám sát: Tuyến tính, KNN, Naive Bayes & Cây/RF",
                  subtitle: "Linear/Logistic, L1/L2 (C vs alpha), KNN, Gaussian/MultinomialNB, DecisionTree & RandomForest.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.2b",
                  title: "Pipeline, SVM, Boosting & Ensemble (Voting/Stacking)",
                  subtitle: "ColumnTransformer/Pipeline, SVC/SVR, GradientBoosting/XGBoost, Voting & Stacking.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.3",
                  title: "Học Không Giám sát (Clustering, Giảm chiều) & Anomaly Detection",
                  subtitle: "K-Means, Elbow/silhouette_score, DBSCAN, AgglomerativeClustering, PCA/TruncatedSVD vs t-SNE và IsolationForest.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.4",
                  title: "Cross-Validation, Tuning & Đánh giá Mô hình",
                  subtitle: "KFold/Stratified/GroupKFold, learning/validation_curve, Grid/RandomizedSearchCV, MAE..R², F1 & ROC-AUC.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.4b",
                  title: "Calibration, Ngưỡng, Lưu Mô hình & SciPy Stats",
                  subtitle: "Calibration/Threshold, joblib.dump/load, kiểm định ttest/chi2, pearsonr/spearmanr & scipy.stats.norm.",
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
                        "est.fit(X, y) | est.classes_ | trans.transform(X) | clf.predict(X) | clf.predict_proba(X) | clf.score(X, y) | clu.fit_predict(X)",
                  meaning: "Để tránh phải học cách gọi riêng cho từng thuật toán, `scikit-learn` chuẩn hóa mọi mô hình quanh **`Estimator`**: mọi đối tượng đều học từ dữ liệu qua `.fit(...)` và lưu tham số đã học vào thuộc tính có **dấu gạch dưới ở cuối `_`** (khác siêu tham số cấu hình lúc khởi tạo vốn không có `_`). Từ đó chia 4 vai trò:\n- **`Transformer`**: biến đổi dữ liệu qua `.transform(X)` (hoặc gọi gộp `.fit_transform(X)`).\n- **`Predictor`**: dự đoán nhãn qua `.predict(X)`, xác suất lớp qua `.predict_proba(X)` và chấm điểm qua `.score(X, y)`.\n- **`Clusterer`**: gom nhóm không nhãn qua `.fit_predict(X)`.",
                  advancedNote:
                        "Siêu tham số truyền khi khởi tạo như `random_state=42` (cố định hạt giống tái lập) hoặc `n_init=\"auto\"` (chọn số lần thử khởi tạo tâm cụm K-Means) nằm trên `self` không có dấu `_`, còn giá trị học được sau `.fit()` mới mang `_` như `mean_`, `classes_`, `feature_importances_`.",
                  why: "Nắm quy ước API thống nhất giúp bạn đổi từ chuẩn hóa dữ liệu sang cây quyết định hay gom cụm mà vẫn giữ nguyên khung gọi `.fit()` / `.predict()`.",
                  dataMechanism:
                        "Trước `.fit()`: đối tượng chỉ giữ siêu tham số cài đặt (vd `max_depth=2`). Sau `.fit(X, y)`: sinh thuộc tính học được từ dữ liệu như `mean_`, `classes_`, `feature_importances_`. Với `clf`, `.predict(query_s)` trả nhãn `[0]`, `.predict_proba(query_s)` trả xác suất `[[1., 0.]]`, và `.score(X_s, y)` trả độ chính xác `1.0`.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import StandardScaler\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.cluster import KMeans\nX = [[0, 1], [1, 0], [5, 6], [6, 5]]\ny = [0, 0, 1, 1]\nscaler = StandardScaler()                                              # Transformer: chuẩn hóa thang đo\nX_s = scaler.fit_transform(X)                                          # Học mean_, scale_ và biến đổi X\nclf = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X_s, y) # Predictor: học cây phân loại\nclu_labels = KMeans(n_clusters=2, n_init="auto", random_state=42).fit_predict(X_s) # Clusterer: gom nhóm\nquery_s = scaler.transform([[2, 2]])                                   # Áp dụng đúng thang đo đã học\nprint("classes_:", clf.classes_, "pred:", clf.predict(query_s), "proba:", clf.predict_proba(query_s).round(2))\nprint("score:", clf.score(X_s, y), "clu:", clu_labels)',
                  exampleOutput:
                        "classes_: [0 1] pred: [0] proba: [[1. 0.]]\nscore: 1.0 clu: [0 0 1 1]",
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
                        "load_iris(return_X_y=True) | make_classification(...) | make_regression(..., noise=...) | make_blobs(..., cluster_std=...)",
                  meaning: "Khi mới thử nghiệm một mô hình hay kiểm tra xem luồng xử lý có chạy lỗi không, việc tải bảng dữ liệu thật nặng hàng trăm MB rất mất thời gian. Module `sklearn.datasets` giải quyết bằng 2 nhóm hàm tạo sẵn `(X, y)`: nhóm **`load_*`** (như `load_iris`) nạp các bộ dữ liệu kinh điển nhỏ gọn có sẵn trong thư viện; nhóm **`make_*`** (`make_classification` cho phân loại, `make_regression` cho hồi quy với tham số `noise` chỉnh độ nhiễu cộng vào `y`, `make_blobs` cho phân cụm với `centers` số cụm và `cluster_std` chỉnh độ phân tán quanh tâm cụm) tự **sinh dữ liệu giả lập** theo số dòng (`n_samples`) và số cột (`n_features`) bạn chỉ định.",
                  why: "Giúp kiểm chứng nhanh thuật toán trên dữ liệu sạch, biết trước quy luật trước khi áp dụng lên dữ liệu thật phức tạp.",
                  dataMechanism:
                        "`load_iris(return_X_y=True)` trả về ngay cặp `(X, y)` của 150 bông hoa (4 đặc trưng); `make_classification(n_samples=60, n_features=4)` sinh mảng `X` `(60, 4)` và `y` `(60,)`; `make_regression(..., noise=0.5)` sinh nhãn số thực có nhiễu; `make_blobs(n_samples=60, centers=3, cluster_std=0.8)` sinh 3 cụm 2D và nhãn cụm `0, 1, 2`.",
                  exampleFromNotebook:
                        'from sklearn.datasets import load_iris, make_classification, make_regression, make_blobs\nX_real, y_real = load_iris(return_X_y=True)\nX_cls, y_cls = make_classification(n_samples=60, n_features=4, random_state=42)\nX_reg, y_reg = make_regression(n_samples=60, n_features=3, noise=0.5, random_state=42)\nX_blob, y_blob = make_blobs(n_samples=60, centers=3, cluster_std=0.8, random_state=42)\nprint("iris:", X_real.shape, y_real.shape, "| cls:", X_cls.shape, y_cls.shape)\nprint("reg:", X_reg.shape, round(float(y_reg.std()), 2), "| blobs:", X_blob.shape, len(set(y_blob)))',
                  exampleOutput:
                        "iris: (150, 4) (150,) | cls: (60, 4) (60,)\nreg: (60, 3) 73.04 | blobs: (60, 2) 3",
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
                  id: "u-6-1-2b",
                  unitCode: "6.1.2b",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Mô hình Cơ sở Đối chứng (DummyClassifier & DummyRegressor)",
                  signature:
                        'DummyClassifier(strategy="most_frequent") | DummyRegressor(strategy="median")',
                  meaning: "Trước khi kết luận một mô hình phức tạp đạt `85%` Accuracy là tốt, ta cần một **mốc đối chứng tối thiểu (baseline)**: một quy tắc đoán ngây thơ không hề nhìn vào đặc trưng `X` thì đạt được bao nhiêu điểm?\n- **`DummyClassifier(strategy=\"most_frequent\")`**: luôn đoán **nhãn phổ biến nhất** của tập `Train` (hoặc `\"stratified\"` đoán ngẫu nhiên theo tỷ lệ lớp).\n- **`DummyRegressor(strategy=\"median\" | \"mean\")`**: luôn đoán bằng trung vị hoặc trung bình của `y_train`.\nMọi mô hình học máy thực sự phải **vượt rõ rệt** điểm baseline này trên tập Validation.",
                  why: "Tránh ảo tưởng thành tích trên dữ liệu lệch lớp (ví dụ dữ liệu có 90% lớp 0 thì đoán mù toàn 0 cũng đạt `90%` Accuracy!).",
                  dataMechanism:
                        "`y_tr = [0, 0, 0, 0, 1]` có 4/5 mẫu là lớp `0`: `DummyClassifier(strategy=\"most_frequent\").fit(X_tr, y_tr)` luôn trả về `[0]` trên mọi dòng test, đạt accuracy `0.75` trên `[0, 0, 0, 1]`. `DummyRegressor(strategy=\"mean\")` với `y_reg = [10., 20., 30.]` luôn đoán `[20.]`.",
                  exampleFromNotebook:
                        'from sklearn.dummy import DummyClassifier, DummyRegressor\nimport numpy as np\nX_tr = np.zeros((5, 2))\ny_tr = np.array([0, 0, 0, 0, 1])\ndum_c = DummyClassifier(strategy="most_frequent").fit(X_tr, y_tr)\nX_te = np.ones((4, 2))\ny_te = np.array([0, 0, 0, 1])\ndum_r = DummyRegressor(strategy="mean").fit([[0], [1], [2]], [10.0, 20.0, 30.0])\nprint("Dummy cls acc:", dum_c.score(X_te, y_te), "| preds:", dum_c.predict(X_te))\nprint("Dummy reg pred:", dum_r.predict([[99]]))',
                  exampleOutput:
                        "Dummy cls acc: 0.75 | preds: [0 0 0 0]\nDummy reg pred: [20.]",
                  beginnerGotcha:
                        "Không bao giờ dùng `DummyClassifier`/`DummyRegressor` để triển khai thật — chúng chỉ dùng làm thước đo sàn (baseline) để kiểm chứng mô hình chính có thực sự học được tín hiệu từ `X` hay không.",
                  realWorldLink:
                        "Bước thiết lập baseline bắt buộc trong mọi quy trình chuẩn của Scikit-learn trước khi thử mô hình mạnh.",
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
                  meaning: "Nếu chấm điểm mô hình trên chính dữ liệu nó đã học, giống như cho học sinh thi lại đúng đề đã giải thuộc lòng — điểm cao nhưng không đo được khả năng làm bài mới. Vì vậy dữ liệu thường được chia làm 3 phần: **`Train`** (để mô hình học quy luật), **`Validation`** (để tinh chỉnh cấu hình/chọn mô hình), và **`Test`** (khóa kín đến cuối cùng mới mở ra chấm điểm). Có thể gọi `train_test_split` hai lần để tách 3 phần; `stratify=y` giữ tỷ lệ các lớp gần giống nhau nhất có thể ở mỗi lần tách. **Data Leakage (rò rỉ dữ liệu)** xảy ra khi bất kỳ thông tin nào của tập `Test` (kể cả ngưỡng trung bình hay `quantile`) bị tính gộp trước khi chia.",
                  why: "Bảo đảm điểm đánh giá trên tập `Test` phản ánh trung thực năng lực mô hình khi gặp dữ liệu mới ngoài đời.",
                  dataMechanism:
                        "Luôn gọi `train_test_split` **đầu tiên** trước mọi bước tính thống kê hay biến đổi dữ liệu. Trong ví dụ `20` dòng (15 lớp `0`, 5 lớp `1` — tỷ lệ `3:1`): lần 1 tách `20%` thành `Test` (`4` dòng, `[3, 1]`), rồi lấy `25%` của `16` dòng còn lại (`0.25 × 0.8 = 0.2`) thành `Val` (`4` dòng, `[3, 1]`) và `Train` (`12` dòng, `[9, 3]`), giữ nguyên tỷ lệ `3:1` trên cả 3 tập.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import train_test_split\nimport numpy as np\nX = np.arange(40).reshape(20, 2)\ny = np.array([0] * 15 + [1] * 5)  # 75% lớp 0, 25% lớp 1 (tỷ lệ 3:1)\nX_train_val, X_test, y_train_val, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\nX_train, X_val, y_train, y_val = train_test_split(X_train_val, y_train_val, test_size=0.25, stratify=y_train_val, random_state=42)\nprint("Train:", X_train.shape, np.bincount(y_train), "| Val:", X_val.shape, np.bincount(y_val), "| Test:", X_test.shape, np.bincount(y_test))',
                  exampleOutput:
                        "Train: (12, 2) [9 3] | Val: (4, 2) [3 1] | Test: (4, 2) [3 1]",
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
                        'fit_transform(X_train) vs transform(X_test) | SimpleImputer(strategy="median" | "most_frequent") | StandardScaler()',
                  meaning: "Trước khi đưa vào mô hình, dữ liệu thô hay có ô trống `NaN` và các cột lệch thang đo (tuổi `20..60` vs lương `10^7`).\n- **`SimpleImputer(strategy=...)`**: điền ô trống bằng thống kê học từ `Train`: `\"mean\"` (trung bình), `\"median\"` (trung vị), hoặc `\"most_frequent\"` (giá trị phổ biến nhất — dùng được cho cả cột chữ).\n- **`StandardScaler()`**: đưa mỗi cột số về trung bình `0`, độ lệch chuẩn `1` qua `(x - mean) / scale`.\nQuy tắc bắt buộc: trên `Train` gọi **`.fit_transform(X_train)`**; trên `Test` chỉ gọi **`.transform(X_test)`** (dùng lại thống kê của `Train`).",
                  why: "Nếu gọi `.fit_transform(X_test)`, tập `Test` bị biến đổi theo thống kê của chính nó — gây Data Leakage.",
                  dataMechanism:
                        "`imp_num` học `median` `[2.0, 20.0]`, `sc` học `mean_` & `scale_`. Trên `X_te`, `.transform` điền `2.0` rồi chuẩn hóa ra `[[0., 0.]]`; `cat_imp` (`strategy=\"most_frequent\"`) học `'HN'` từ `Train` để điền cho `Test`.",
                  exampleFromNotebook:
                        'from sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX_tr = np.array([[1.0, 10.0], [np.nan, 20.0], [3.0, 30.0]])\nX_te = np.array([[np.nan, 20.0]])\nimp_num = SimpleImputer(strategy="median")\nsc = StandardScaler()\nX_tr_s = sc.fit_transform(imp_num.fit_transform(X_tr))\nX_te_s = sc.transform(imp_num.transform(X_te))\ncat_imp = SimpleImputer(strategy="most_frequent").fit(np.array([["HN"], ["HCM"], ["HN"], [np.nan]], dtype=object))\nprint("Test scaled:", X_te_s.round(2), "| Cat filled:", cat_imp.transform(np.array([[np.nan]], dtype=object))[0, 0])',
                  exampleOutput: "Test scaled: [[0. 0.]] | Cat filled: HN",
                  beginnerGotcha:
                        "Gọi nhầm `sc.fit_transform(X_test)` thay vì `sc.transform(X_test)` là lỗi Data Leakage làm sai lệch hoàn toàn kết quả đánh giá (nếu `X_te` chỉ có 1 dòng thì `std=0`).",
                  advancedNote:
                        "Mặc định `SimpleImputer` tìm `missing_values=np.nan`; nếu cột chữ chứa Python `None` thuần túy, hãy truyền thêm `missing_values=None`.",
                  realWorldLink:
                        "Mở khóa `SimpleImputer` và `StandardScaler` trong pipeline chuẩn (`us` C20, `income`).",
            },
            {
                  id: "u-6-1-4",
                  unitCode: "6.1.4",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chuẩn hóa Dữ liệu (StandardScaler vs MinMaxScaler vs RobustScaler)",
                  signature:
                        "StandardScaler() | MinMaxScaler() | RobustScaler()",
                  meaning: "Các thuật toán đo khoảng cách (như tìm láng giềng gần nhất hay gom cụm) sẽ bị cột có giá trị lớn áp đảo nếu các cột không cùng thang đo. Ba bộ chuẩn hóa chính khác nhau ở cách tính: **`StandardScaler`** trừ đi trung bình `mean` và chia cho độ lệch chuẩn `std` (đưa về tâm `0`); **`MinMaxScaler`** nén toàn bộ giá trị vào đoạn `[0, 1]` theo `min` và `max`; **`RobustScaler`** trừ đi trung vị `median` và chia cho khoảng tứ phân vị `IQR` (`Q3 - Q1`, hiệu giữa mốc 75% và 25% của dữ liệu).",
                  why: "Dữ liệu thu nhập/giá cả thực tế hay có vài giá trị ngoại lệ (outlier) cực lớn làm `mean`, `std`, `max` bị kéo lệch nặng — lúc đó `RobustScaler` giữ cho đa số điểm bình thường không bị nén bẹp.",
                  dataMechanism:
                        "Trên `[1, 2, 3, 100]`: `MinMaxScaler` lấy `min=1, max=100` nên ép `1, 2, 3` sát về `0.00–0.02`; `StandardScaler` bị `100` kéo `mean` lên `26.5` nên `1, 2, 3` đều âm quanh `-0.58`; còn `RobustScaler` dùng `median=2.5` nên các điểm bình thường giữ khoảng cách tương đối ổn định.",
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
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Mã hóa Biến phân loại (OrdinalEncoder vs OneHotEncoder)",
                  signature:
                        'OrdinalEncoder(categories=...) | OneHotEncoder(sparse_output=False, handle_unknown="ignore")',
                  meaning: "Mô hình ML tính toán trên số, nên cột chứa nhãn chữ (biến phân loại) phải được đổi sang số theo đúng bản chất: **`OrdinalEncoder`** gán mỗi nhãn một số nguyên `0, 1, 2...` trong cùng một cột — phù hợp với biến **có thứ tự tự nhiên** (như `Thấp < Trung < Cao`) hoặc đầu vào cho mô hình cây. Ngược lại, với biến **danh nghĩa không có thứ tự** (như `HN`, `HCM`, `Đà Nẵng`), gán `0, 1, 2` dễ làm mô hình tuyến tính tưởng nhầm `Đà Nẵng > HCM`; lúc đó **`OneHotEncoder`** tách mỗi nhãn thành một cột nhị phân `0/1` riêng biệt.",
                  why: "Giữ đúng bản chất có thứ tự hay không thứ tự của biến phân loại, tránh tạo ra phép so sánh lớn/nhỏ giả tạo giữa các danh mục.",
                  dataMechanism:
                        '`OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]])` ép đúng thứ tự `0, 1, 2` thay vì xếp theo bảng chữ cái. `OneHotEncoder(sparse_output=False, handle_unknown="ignore")` trả mảng NumPy thường (không ở dạng thưa) và mã hóa nhãn mới chưa gặp lúc `fit` thành toàn số `0`.',
                  exampleFromNotebook:
                        'from sklearn.preprocessing import OrdinalEncoder, OneHotEncoder\ncats = [["Thấp"], ["Cao"], ["Trung"]]\nord_enc = OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]])\nprint("Ordinal:", ord_enc.fit_transform(cats).ravel())\nohe = OneHotEncoder(sparse_output=False, handle_unknown="ignore").fit([["HN"], ["HCM"]])\nprint("OneHot train:\\n", ohe.transform([["HN"], ["HCM"]]))\nprint("OneHot unknown:", ohe.transform([["Đà Nẵng"]]))',
                  exampleOutput:
                        "Ordinal: [0. 2. 1.]\nOneHot train:\n [[0. 1.]\n [1. 0.]]\nOneHot unknown: [[0. 0.]]",
                  beginnerGotcha:
                        'Với `OneHotEncoder()`, quên `handle_unknown="ignore"` sẽ làm chương trình ném `ValueError` ngay khi tập `Test` xuất hiện một nhãn chữ mới chưa từng có ở `Train`. Với `OrdinalEncoder()`, không truyền `categories=...` sẽ làm nó xếp thứ tự theo bảng chữ cái (`Cao` = 0, `Thấp` = 1, `Trung` = 2) sai ý nghĩa.',
                  realWorldLink:
                        "Mã hóa biến phân loại có thứ tự và danh nghĩa trên dữ liệu bảng thực tế.",
            },
            {
                  id: "u-6-1-4d",
                  unitCode: "6.1.4d",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Điền khuyết theo Láng giềng (KNNImputer)",
                  signature: "KNNImputer(n_neighbors=2)",
                  meaning: "`SimpleImputer` điền mọi ô thiếu `NaN` trong cùng một cột bằng **cùng một con số chung** (như `median`), bỏ qua thông tin ở các cột khác của dòng đó. **`KNNImputer`** giải quyết bằng cách tìm `k` (`n_neighbors`) **dòng láng giềng giống nhất** với dòng bị thiếu dựa trên khoảng cách Euclidean ở những cột *không bị thiếu*, rồi lấy trung bình giá trị của `k` hàng xóm đó để điền vào ô `NaN`. Nếu trước đó đã chuẩn hóa dữ liệu bằng `StandardScaler`, ta gọi **`.inverse_transform()`** của scaler (tính ngược `x_scaled * scale_ + mean_`) để quy đổi giá trị vừa điền về lại đơn vị gốc dễ đọc.",
                  why: "Khi các cột có liên hệ với nhau (như tuổi, thâm niên và thu nhập), điền theo hàng xóm giống mình giữ ngữ cảnh chính xác hơn một giá trị trung vị chung.",
                  dataMechanism:
                        "Chuẩn hóa `X_tr` bằng `StandardScaler` trước khi `imp.fit(...)` để các cột có đơn vị lớn không chi phối khoảng cách Euclidean. Với `[1.2, NaN]` và `n_neighbors=2`, hai láng giềng gần nhất ở cột 1 là `[1.0, 10.0]` và `[1.5, 15.0]`, nên giá trị điền khuyết ở đơn vị gốc là trung bình `(10.0 + 15.0) / 2 = 12.5`.",
                  exampleFromNotebook:
                        'from sklearn.impute import KNNImputer\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX_tr = np.array([[1.0, 10.0], [1.5, 15.0], [9.0, 90.0]])\nX_te = np.array([[1.2, np.nan]])\nsc = StandardScaler()\nimp = KNNImputer(n_neighbors=2).fit(sc.fit_transform(X_tr))\nX_te_scaled_imp = imp.transform(sc.transform(X_te))\nprint("KNNImputer (scaled):", X_te_scaled_imp.round(2))\nprint("Original scale:", sc.inverse_transform(X_te_scaled_imp).round(2))',
                  exampleOutput:
                        "KNNImputer (scaled): [[-0.72 -0.71]]\nOriginal scale: [[ 1.2 12.5]]",
                  beginnerGotcha:
                        "Đưa bảng **chưa chuẩn hóa** vào `KNNImputer` làm cột có số lớn chi phối việc chọn hàng xóm. Ngoài ra, trên bảng hàng trăm nghìn dòng, `KNNImputer` chạy chậm hơn nhiều so với `SimpleImputer` vì phải tính khoảng cách giữa các cặp dòng.",
                  realWorldLink:
                        "Điền giá trị thiếu có xét ngữ cảnh các cột liên quan trên dữ liệu bảng.",
            },
            {
                  id: "u-6-1-4c",
                  unitCode: "6.1.4c",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Tạo Đặc trưng Phi tuyến (PolynomialFeatures)",
                  signature: "PolynomialFeatures(degree=2, include_bias=False)",
                  meaning: "Mô hình tuyến tính chỉ vẽ được đường thẳng theo từng cột riêng lẻ, nên bó tay trước **quan hệ phi tuyến** (đường cong, như diện tích $x^2$) hoặc tương tác chéo giữa 2 cột (như `tuổi × giờ_làm`). **`PolynomialFeatures`** giải quyết bằng cách tự động sinh thêm các cột lũy thừa bậc cao ($a^2, b^2$) và cột tích tương tác ($a \\cdot b$) từ các cột gốc.",
                  why: "Giúp mô hình tuyến tính đơn giản học được các ranh giới cong phi tuyến mà không cần đổi sang mô hình phức tạp.",
                  dataMechanism:
                        "Đầu vào `2` cột `[a, b] = [2.0, 3.0]` qua `PolynomialFeatures(degree=2, include_bias=False)` sinh `5` cột `[a, b, a², ab, b²] = [2., 3., 4., 6., 9.]`. Tắt `include_bias=False` để không sinh thêm cột toàn số `1` dư thừa.",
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
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Custom Transformer (BaseEstimator, TransformerMixin & return self)",
                  signature:
                        "class MyTrans(BaseEstimator, TransformerMixin): def fit(self, X, y=None): return self",
                  meaning: "Khi bạn có một phép biến đổi đặc thù của riêng bài toán (như `np.log1p(x)` tính $\\ln(1+x)$ để làm mượt số lệch phải hay cắt ngưỡng `np.clip`) mà `scikit-learn` không có sẵn, viết hàm rời bên ngoài sẽ không nhét vào chuỗi xử lý (`Pipeline`) hay công cụ dò cấu hình tự động (`GridSearchCV` ở bài 6.4) được. Giải pháp là viết **Custom Transformer** bằng cách kế thừa `(BaseEstimator, TransformerMixin)` và định nghĩa 2 phương thức `fit(self, X, y=None)` (đặt `y=None` mặc định để tương thích cả khi gọi `.fit(X)` lẫn khi `Pipeline` truyền `(X, y)`) + `transform(self, X)`. `BaseEstimator` tự cung cấp `.get_params()`/`.set_params()`, còn `TransformerMixin` tự sinh `.fit_transform()` bằng cách gọi `self.fit(X, y).transform(X)`.",
                  why: "Đóng gói logic tiền xử lý riêng thành một khối hợp chuẩn `scikit-learn`, bảo đảm chạy kiểm chứng chéo an toàn không rò rỉ dữ liệu.",
                  dataMechanism:
                        "Vì `TransformerMixin.fit_transform()` thực thi `return self.fit(X, y).transform(X)`, hàm `fit()` **bắt buộc phải `return self`** để nối chuỗi gọi được `.transform(X)`. Trong ví dụ, `np.maximum(X, 0)` chặn giá trị âm `-5.0` về `0.0` trước khi tính `np.log1p(0.0) = 0.0` và `np.log1p(9.0) ≈ 2.30`.",
                  exampleFromNotebook:
                        "from sklearn.base import BaseEstimator, TransformerMixin\nimport numpy as np\nclass Log1pTransformer(BaseEstimator, TransformerMixin):\n    def fit(self, X, y=None):\n        return self\n    def transform(self, X):\n        return np.log1p(np.maximum(X, 0))\nX = np.array([[-5.0, 9.0]])\nprint(Log1pTransformer().fit_transform(X).round(2))",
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
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Tuyển chọn Đặc trưng — Nhóm Filter (SelectKBest)",
                  signature: "SelectKBest(score_func=f_classif, k=2)",
                  meaning: "Bảng dữ liệu có nhiều cột nhiễu vừa làm mô hình chậm vừa tăng nguy cơ học vẹt. **Nhóm Filter (`SelectKBest`)** lọc cột nhanh nhất vì không cần huấn luyện mô hình dự đoán: nó dùng một phép **chấm điểm thống kê (`score_func`)** đo riêng từng cột với nhãn `y` (như `f_classif` dùng kiểm định F ANOVA cho phân loại, `f_regression` cho hồi quy), rồi giữ lại đúng **`k` cột đạt điểm cao nhất**.",
                  why: "Loại bỏ nhanh các cột ít liên hệ với `y` trước khi huấn luyện mà chi phí tính toán rất nhỏ.",
                  dataMechanism:
                        "`SelectKBest` là một `Transformer`: luôn chia `train_test_split` trước rồi chỉ gọi `.fit(X_tr, y_tr)` trên `Train` để tính và lưu điểm số `scores_` từng cột (`[78.56, 35.58, 3.43, 0.23, 0.04]`), `.get_support()` trả mặt nạ `True/False` đánh dấu `2` cột điểm cao nhất (cột 0 và 1), và `.transform(X_te)` rút gọn tập `Test` từ `(18, 5)` xuống `(18, 2)`.",
                  exampleFromNotebook:
                        'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.feature_selection import SelectKBest, f_classif\nX, y = make_classification(n_samples=60, n_features=5, n_informative=2, random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\nskb = SelectKBest(score_func=f_classif, k=2).fit(X_tr, y_tr)\nX_te_skb = skb.transform(X_te)\nprint("Scores:", skb.scores_.round(2))\nprint("Selected mask:", skb.get_support(), "Test shape:", X_te_skb.shape)',
                  exampleOutput:
                        "Scores: [7.856e+01 3.558e+01 3.430e+00 2.300e-01 4.000e-02]\nSelected mask: [ True  True False False False] Test shape: (18, 2)",
                  beginnerGotcha:
                        "Chạy `SelectKBest` trên **toàn bộ dữ liệu** trước khi chia tập sẽ làm rò rỉ thông tin nhãn `y` của tập `Test` vào quyết định chọn cột! Ngoài ra, `Filter` chấm từng cột độc lập nên có thể bỏ sót cặp cột chỉ mạnh khi đi cùng nhau.",
                  realWorldLink:
                        "Lọc nhanh đặc trưng nhiễu trên dữ liệu nhiều cột.",
            },
            {
                  id: "u-6-1-5c",
                  unitCode: "6.1.5c",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Tuyển chọn Đặc trưng theo Mô hình: Wrapper (RFE) & Embedded (SelectFromModel)",
                  signature:
                        "RFE(est, n_features_to_select=2) | SelectFromModel(est, threshold='mean')",
                  meaning: "Khác với `Filter` chỉ chấm từng cột rời rạc, hai nhóm sau tận dụng chính **mô hình học máy** để đánh giá tổ hợp cột (chẳng hạn mô hình tuyến tính `LogisticRegression` gán một trọng số cho mỗi cột — cột ảnh hưởng lớn có trị tuyệt đối trọng số lớn): **Wrapper (`RFE` — Recursive Feature Elimination)** huấn luyện mô hình lặp đi lặp lại nhiều vòng, mỗi vòng loại bớt cột yếu nhất cho đến khi còn `n_features_to_select` cột; **Embedded (`SelectFromModel`)** chỉ huấn luyện **1 lần** rồi giữ lại những cột có độ quan trọng (`coef_` hoặc `feature_importances_`) vượt ngưỡng `threshold` (vd `'mean'` giữ các cột lớn hơn hoặc bằng mức trung bình).",
                  why: "Xét được tương tác giữa nhiều cột cùng lúc thay vì chấm từng cột độc lập như `SelectKBest`.",
                  dataMechanism:
                        "Chia `train_test_split` trước, `StandardScaler` chỉ `.fit(X_tr)` rồi `.transform` sang `X_te_s` để trọng số `LogisticRegression` so sánh công bằng mà không rò rỉ dữ liệu. `RFE(..., n_features_to_select=2)` luôn trả đúng `2` cột (`(18, 2)` trên `Test`) nhưng phải `.fit()` lại nhiều lần nên chậm hơn; `SelectFromModel(..., threshold=\"mean\")` chỉ `.fit()` một lần nên nhanh hơn, số cột giữ lại phụ thuộc ngưỡng `threshold` (hoặc đặt `max_features`).",
                  exampleFromNotebook:
                        'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.feature_selection import RFE, SelectFromModel\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nX, y = make_classification(n_samples=60, n_features=5, n_informative=2, random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\nsc = StandardScaler().fit(X_tr)\nX_tr_s, X_te_s = sc.transform(X_tr), sc.transform(X_te)\nbase = LogisticRegression(max_iter=500, random_state=42)\nrfe = RFE(base, n_features_to_select=2).fit(X_tr_s, y_tr)\nsfm = SelectFromModel(base, threshold="mean").fit(X_tr_s, y_tr)\nprint("RFE mask:", rfe.get_support(), "test shape:", rfe.transform(X_te_s).shape)\nprint("SFM mask:", sfm.get_support(), "test shape:", sfm.transform(X_te_s).shape)',
                  exampleOutput:
                        "RFE mask: [ True  True False False False] test shape: (18, 2)\nSFM mask: [ True  True False False False] test shape: (18, 2)",
                  beginnerGotcha:
                        "Cả `RFE` lẫn `SelectFromModel` đều phải đặt bên trong `Train` (hoặc `Pipeline` khi chạy kiểm chứng chéo) để không làm rò rỉ nhãn `Test`. Khi dùng mô hình tuyến tính làm bộ chấm điểm, cần chuẩn hóa thang đo trước để trọng số so sánh công bằng giữa các cột.",
                  realWorldLink:
                        "Rút gọn đặc trưng dựa trên trọng số hoặc độ quan trọng của mô hình.",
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
                  meaning: 'Cách đơn giản nhất để dự đoán từ nhiều cột là nhân mỗi cột với một **trọng số (`coef_`)** rồi cộng với độ lệch **`intercept_`**: $z = w_1 x_1 + w_2 x_2 + b$. **`LinearRegression`** dùng thẳng giá trị $z$ này để dự đoán **số liên tục** (Hồi quy). Dù mang chữ "Regression", **`LogisticRegression`** lại là mô hình **Phân loại**: nó đưa $z$ qua hàm nén **Sigmoid** ($\\frac{1}{1 + e^{-z}}$, ép mọi số thực vào `(0, 1)`) cho bài toán nhị phân, hoặc **Softmax** (biến điểm số của nhiều lớp thành các xác suất cộng lại bằng `1`) cho bài toán đa lớp, rồi chọn lớp có xác suất cao nhất.',
                  why: "Là điểm khởi đầu (baseline) nhanh, dễ giải thích trọng số và là nền toán học trực tiếp cho tầng `nn.Linear` trong PyTorch.",
                  dataMechanism:
                        "`.fit(X, y)` học `coef_` và `intercept_`: với `LinearRegression`, $y = 2x + 1$ cho `coef_ = [2.]`, `intercept_ = 1.0`. Với `LogisticRegression` nhị phân, `predict_proba([[4.0]])` trả `[[0.36, 0.64]]` nên chọn lớp `[1]`. Với bài toán 3 lớp (`log3`), hàm Softmax tạo 3 xác suất `[[0.31, 0.52, 0.17]]` có tổng đúng bằng `1.0` và chọn lớp có xác suất cao nhất (`[1]`).",
                  exampleFromNotebook:
                        'from sklearn.linear_model import LinearRegression, LogisticRegression\nimport numpy as np\nX = np.array([[1.0], [2.0], [3.0], [4.0], [5.0], [6.0]])\nlin = LinearRegression().fit(X, np.array([3.0, 5.0, 7.0, 9.0, 11.0, 13.0]))\nlog2 = LogisticRegression().fit(X, np.array([0, 0, 0, 1, 1, 1]))\nlog3 = LogisticRegression().fit(X, np.array([0, 0, 1, 1, 2, 2]))\np3 = log3.predict_proba([[3.2]])\nprint("Linear pred(7):", round(float(lin.predict([[7.0]])[0]), 2), "coef_:", lin.coef_.round(2), "intercept_:", round(float(lin.intercept_), 2))\nprint("Binary pred(4.0):", log2.predict([[4.0]]), "proba:", log2.predict_proba([[4.0]]).round(2), "intercept_:", log2.intercept_.round(2))\nprint("Multiclass pred(3.2):", log3.predict([[3.2]]), "Softmax proba:", p3.round(2), "sum:", round(float(p3.sum()), 2))',
                  exampleOutput:
                        "Linear pred(7): 15.0 coef_: [2.] intercept_: 1.0\nBinary pred(4.0): [1] proba: [[0.36 0.64]] intercept_: [-3.92]\nMulticlass pred(3.2): [1] Softmax proba: [[0.31 0.52 0.17]] sum: 1.0",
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
                  meaning: 'Khi có nhiều cột nhiễu, mô hình tuyến tính dễ đẩy các trọng số `w` lên cực lớn để khớp từng điểm nhiễu trong tập train (học vẹt/overfit). **Regularization** khắc phục bằng cách cộng thêm vào **hàm mất mát (loss — thước đo sai lệch của mô hình mà `.fit()` cố giảm thiểu)** một khoản **"phạt độ lớn trọng số"**: **`L2` (`Ridge`)** phạt theo tổng bình phương $w_i^2$, kéo mọi trọng số nhỏ đều lại; **`L1` (`Lasso`)** phạt theo tổng trị tuyệt đối $|w_i|$, có khả năng **đẩy hẳn trọng số của cột ít đóng góp về đúng `0`**. Chú ý ký hiệu ngược chiều: trong `Ridge`/`Lasso`, **`alpha` càng lớn → phạt càng mạnh**; còn trong `LogisticRegression`/`SVC`, **`C` tỉ lệ nghịch với hệ số phạt $\\lambda$ (`C = 1/lambda`) nên `C` càng nhỏ → phạt càng mạnh**!',
                  why: "Kiểm soát độ phức tạp mô hình tuyến tính và hiểu đúng ý nghĩa tham số `C` (SVM/Logistic) và `weight_decay` (`L2` trong PyTorch).",
                  dataMechanism:
                        "Trên cột thứ 2 gần như nhiễu, `Lasso(alpha=0.5)` ép trọng số về `0.0`, trong khi `Ridge(alpha=1.0)` giữ cả hai trọng số ở mức nhỏ (`1.67` và `-0.03`). Với `LogisticRegression(C=0.01)`, hình phạt rất mạnh ép `coef_` thu nhỏ gần `0` (`[[0.02 -0.]]`).",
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
                  term: "K-Nearest Neighbors (KNeighborsClassifier & KNeighborsRegressor)",
                  signature:
                        "KNeighborsClassifier(n_neighbors=5) | KNeighborsRegressor(n_neighbors=5)",
                  meaning: "Không phải mô hình nào cũng tìm một công thức như $wx + b$. **KNN (K-Nearest Neighbors)** là mô hình **phi tham số** (không học trọng số cố định lúc `.fit()`, mà lưu lại toàn bộ mẫu train). Khi cần dự đoán một điểm mới, KNN tính **khoảng cách (mặc định là Euclidean)** tới tất cả điểm train, chọn **`k` (`n_neighbors`) hàng xóm gần nhất**, rồi lấy **nhãn phổ biến nhất** (`KNeighborsClassifier`) hoặc **trung bình giá trị** của `k` hàng xóm đó (`KNeighborsRegressor`).",
                  why: "Cho trực giác rõ về ranh giới cục bộ (`k` nhỏ dễ theo sát nhiễu/overfit, `k` lớn làm mượt biên nhưng có thể bỏ qua chi tiết cục bộ).",
                  dataMechanism:
                        "Khi `n_neighbors=2` trên dữ liệu đã chuẩn hóa, điểm truy vấn `[0.2, 0.2]` gần 2 mẫu đầu (`y_cls=[0, 0]`, `y_reg=[10, 20]`) nên bộ phân loại trả `[0]` và bộ hồi quy trả trung bình `(10+20)/2 = [15.]`.",
                  exampleFromNotebook:
                        'from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0, 1], [3, 3], [3, 4]])\ny_cls = np.array([0, 0, 1, 1])\ny_reg = np.array([10, 20, 50, 60])\nsc = StandardScaler()\nX_s = sc.fit_transform(X)\nq_s = sc.transform([[0.2, 0.2]])\nprint("KNN cls:", KNeighborsClassifier(n_neighbors=2).fit(X_s, y_cls).predict(q_s))\nprint("KNN reg:", KNeighborsRegressor(n_neighbors=2).fit(X_s, y_reg).predict(q_s))',
                  exampleOutput: "KNN cls: [0]\nKNN reg: [15.]",
                  beginnerGotcha:
                        "Đưa dữ liệu **chưa chuẩn hóa thang đo** vào KNN khiến cột có đơn vị lớn chi phối toàn bộ khoảng cách. Ngoài ra, KNN dự đoán chậm khi tập train có rất nhiều dòng vì mỗi lần `.predict()` phải đo khoảng cách tới các điểm đã lưu.",
                  realWorldLink:
                        "Hoàn thiện mô hình láng giềng gần nhất cho cả phân loại và hồi quy.",
            },
            {
                  id: "u-6-2-2b",
                  unitCode: "6.2.2b",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Naive Bayes (GaussianNB & MultinomialNB)",
                  signature: "GaussianNB() | MultinomialNB(alpha=1.0)",
                  meaning: '**Naive Bayes** dựa trên định lý xác suất Bayes: để đoán xem mẫu $X$ thuộc lớp nào, mô hình kết hợp tỷ lệ xuất hiện sẵn có của mỗi lớp với xác suất gặp các đặc trưng của $X$ trong lớp đó. Chữ **"Naive" (ngây thơ)** là vì mô hình giả định các cột đặc trưng độc lập có điều kiện với nhau khi đã biết lớp (đây là giả định đơn giản hóa của mô hình, không phải điều được bảo đảm đúng trên mọi dữ liệu). **`GaussianNB`** dành cho số thực liên tục (ước lượng trung bình và phương sai mỗi cột theo phân phối hình chuông Gaussian); **`MultinomialNB(alpha=1.0)`** dành cho **số đếm không âm** (như tần suất từ trong văn bản), với tham số **`alpha=1.0`** thực hiện **làm mượt Laplace** (cộng thêm lượng `alpha` vào số đếm mỗi đặc trưng để tránh xác suất nhân ra đúng `0` nếu một từ chưa từng xuất hiện ở lớp đó trong tập train).',
                  why: "Huấn luyện và dự đoán rất nhanh (chỉ tính thống kê trên từng cột), thường dùng làm mô hình nền (baseline) cho dữ liệu nhiều chiều hoặc phân loại văn bản.",
                  dataMechanism:
                        "`GaussianNB` học và lưu `theta_` (trung bình từng cột theo mỗi lớp, ở lớp `0` là `[-1.0, 0.35]`) và `var_` (phương sai `[0.04, 0.02]`). `MultinomialNB(alpha=1.0)` đếm tần suất xuất hiện cộng làm mượt `alpha=1.0` nên vẫn tính được xác suất dương ngay cả khi cột 1 có giá trị `0` ở một lớp.",
                  exampleFromNotebook:
                        'from sklearn.naive_bayes import GaussianNB, MultinomialNB\nimport numpy as np\nX_cont = np.array([[-1.2, 0.5], [-0.8, 0.2], [2.5, 3.1], [3.0, 3.4]])\nX_counts = np.array([[3, 0], [2, 1], [0, 4], [1, 5]])\ny = np.array([0, 0, 1, 1])\ngnb = GaussianNB().fit(X_cont, y)\nmnb = MultinomialNB(alpha=1.0).fit(X_counts, y)\nprint("GaussianNB:", gnb.predict([[2.8, 3.2]]), "| theta_[0]:", gnb.theta_[0].round(2), "| var_[0]:", gnb.var_[0].round(2))\nprint("MultinomialNB:", mnb.predict([[0, 3]]), "| proba:", mnb.predict_proba([[0, 3]]).round(2))',
                  exampleOutput:
                        "GaussianNB: [1] | theta_[0]: [-1.    0.35] | var_[0]: [0.04 0.02]\nMultinomialNB: [1] | proba: [[0.03 0.97]]",
                  beginnerGotcha:
                        "Đưa dữ liệu đã qua `StandardScaler` vào **`MultinomialNB`** sẽ gây lỗi `ValueError: Negative values in data` vì `StandardScaler` tạo ra số âm còn `MultinomialNB` yêu cầu đầu vào `>= 0`.",
                  realWorldLink:
                        "Làm baseline xác suất nhanh cho phân loại số liên tục và văn bản đếm từ.",
            },
            {
                  id: "u-6-2-3",
                  unitCode: "6.2.3",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Cây Quyết định (DecisionTreeClassifier, DecisionTreeRegressor & plot_tree)",
                  signature:
                        'DecisionTreeClassifier(criterion="gini", max_depth=...) | DecisionTreeRegressor(max_depth=...) | plot_tree(dt)',
                  meaning: '**Cây Quyết định (`DecisionTree`)** chia dữ liệu bằng một chuỗi câu hỏi nhị phân kiểu `cột <= ngưỡng` (vẽ sơ đồ các nhánh bằng **`plot_tree`**). Ở mỗi nút, thuật toán chọn cột và ngưỡng tách sao cho các nhánh con **thuần nhất có thể**: bài toán phân loại chọn thước đo qua tham số `criterion=` gồm **`"gini"`** ($1 - \\sum p_i^2$, đo xác suất gán nhầm nhãn — tính nhanh nên là mặc định) hoặc **`"entropy"`** ($-\\sum p_i \\log_2 p_i$, đo độ hỗn loạn thông tin theo logarit — nặng tính toán hơn đôi chút nhưng thường cho cây tương đồng); cả hai đều bằng `0` khi một nút chỉ chứa toàn 1 lớp. Còn bài toán hồi quy giảm sai số bình phương quanh trung bình của nút. Sau khi `.fit()`, gọi **`.get_depth()`** để xem độ sâu thực tế của cây từ gốc tới lá sâu nhất.',
                  why: "Xử lý tự nhiên quan hệ phi tuyến, không yêu cầu chuẩn hóa thang đo (`StandardScaler`) và dễ giải thích từng nhánh rẽ quyết định.",
                  dataMechanism:
                        "Sau `.fit()`, mỗi nút lá trả nhãn chiếm đa số (`DecisionTreeClassifier`) hoặc trung bình giá trị trong lá (`DecisionTreeRegressor`). Không giới hạn `max_depth` làm cây tách sâu tới tận từng mẫu đơn lẻ (học vẹt); `plot_tree(dt_cls, filled=True)` vẽ cây và `plt.close()` đóng figure sau khi dựng.",
                  exampleFromNotebook:
                        'from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree\nimport matplotlib.pyplot as plt\nX = [[0, 1], [1, 0], [5, 6], [6, 5]]\ny_cls = [0, 0, 1, 1]\ny_reg = [10.0, 12.0, 50.0, 52.0]\ndt_cls = DecisionTreeClassifier(criterion="gini", max_depth=2, random_state=42).fit(X, y_cls)\ndt_reg = DecisionTreeRegressor(max_depth=2, random_state=42).fit(X, y_reg)\nplot_tree(dt_cls, filled=True)\nplt.close()\nprint("DT depth:", dt_cls.get_depth(), "| cls pred:", dt_cls.predict([[5.5, 5.5]]), "| reg pred:", dt_reg.predict([[5.5, 5.5]]))',
                  exampleOutput:
                        "DT depth: 1 | cls pred: [1] | reg pred: [52.]",
                  beginnerGotcha:
                        "Để mặc định `max_depth=None` trên `DecisionTree` dễ làm cây mọc quá sâu, đạt điểm cao trên `Train` nhưng tụt dốc trên `Test`. Ngoài ra, một thay đổi nhỏ ở dữ liệu train có thể làm cấu trúc cây rẽ nhánh khác hẳn.",
                  realWorldLink:
                        "Mở khóa `DecisionTreeClassifier` (`income` C29) và `plot_tree` (`income` C39).",
            },
            {
                  id: "u-6-2-3d",
                  unitCode: "6.2.3d",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Rừng Ngẫu nhiên (RandomForest, feature_importances_ & permutation_importance)",
                  signature:
                        "RandomForestClassifier(n_estimators=100, random_state=42) | rf.feature_importances_ | permutation_importance(rf, X_val, y_val, n_repeats=5)",
                  meaning: "Một cây quyết định đơn lẻ rất nhạy với nhiễu (phương sai cao). **`RandomForest`** (`RandomForestClassifier` cho phân loại, `RandomForestRegressor` cho hồi quy) khắc phục bằng kỹ thuật **Bagging**: huấn luyện song song `n_estimators` cây độc lập (mặc định `100` cây), trong đó mỗi cây chỉ nhìn một **tập mẫu con lấy ngẫu nhiên có hoàn lại (bootstrap)** và tại mỗi nút tách chỉ xét một **tập con ngẫu nhiên các cột** để các cây không giống hệt nhau. Cuối cùng, rừng tổng hợp bằng **bỏ phiếu số đông** (phân loại) hoặc **trung bình** (hồi quy).\nĐể đo mức quan trọng từng cột, ngoài **`rf.feature_importances_`** (tính nhanh lúc train trên cây), ta có thể dùng **`permutation_importance(model, X_val, y_val)`** (từ `sklearn.inspection`): xáo trộn ngẫu nhiên từng cột trên tập Validation rồi đo xem điểm số tụt giảm bao nhiêu — cột nào làm tụt điểm mạnh nhất là cột thực sự quan trọng với dự đoán mới.",
                  why: "Giảm mạnh độ bất ổn (variance) so với một cây đơn lẻ và đo đúng mức đóng góp thực tế của từng đặc trưng trên tập Validation bằng `permutation_importance`.",
                  dataMechanism:
                        "Sau `.fit()`, `rf.estimators_` lưu danh sách `100` cây thành phần (`len(rf.estimators_) == 100`), `rf.feature_importances_` đo mức giảm độ lẫn trung bình trên `Train` (`[0.58, 0.42]`), còn `permutation_importance(rf, X, y, n_repeats=5, random_state=42)` xáo từng cột và trả về `.importances_mean` (`[0.6, 0.]` — cột 0 bị xáo gây tụt điểm mạnh nhất).",
                  exampleFromNotebook:
                        'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX = [[0, 0], [1, 9], [5, 1], [6, 8]]\ny = [0, 0, 1, 1]\nrf = RandomForestClassifier(n_estimators=100, random_state=42).fit(X, y)\nperm = permutation_importance(rf, X, y, n_repeats=5, random_state=42)\nprint("RF pred:", rf.predict([[5.5, 5.5]]), "| trees:", len(rf.estimators_), "| imp:", rf.feature_importances_.round(2), "| perm:", perm.importances_mean.round(2))',
                  exampleOutput:
                        "RF pred: [1] | trees: 100 | imp: [0.58 0.42] | perm: [0.6 0. ]",
                  beginnerGotcha:
                        "Thuộc tính `feature_importances_` dựa trên mức giảm độ lẫn khi tách nút nên có xu hướng **thiên vị các cột số liên tục hoặc cột có nhiều giá trị khác nhau**; không nên diễn giải nó như tác động nhân quả.",
                  realWorldLink:
                        "Mở khóa `RandomForestClassifier` và `feature_importances_` (`income` C30, C38, C39).",
            },
            {
                  id: "u-6-2-3b",
                  unitCode: "6.2.3b",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "ColumnTransformer & Pipeline (make_pipeline)",
                  signature:
                        'ColumnTransformer([("num", scaler, num_cols), ("cat", ohe, cat_cols)]) | make_pipeline(StandardScaler(), SVC())',
                  meaning: 'Bảng dữ liệu thực tế có cả cột số lẫn cột chữ cần biến đổi khác nhau, rồi mới đi vào mô hình. **`ColumnTransformer`** nhận danh sách các bộ 3 `("tên_bước", bộ_biến_đổi, danh_sách_cột)` để chạy **song song** trên từng nhóm cột rồi ghép thành một ma trận chung. **`Pipeline`** (hoặc hàm viết gọn **`make_pipeline`** tự sinh tên bước) nối **tuần tự** các bước tiền xử lý và mô hình cuối thành **một `Estimator` duy nhất**.',
                  why: "Gom tiền xử lý và mô hình vào một khối duy nhất giúp gọi `.fit(X_train, y_train)` và `.predict(X_test)` gọn gàng; khi đưa `Pipeline` vào kiểm chứng chéo, mỗi bước tiền xử lý chỉ `.fit` trên phần train của từng fold nên ngăn rò rỉ dữ liệu.",
                  dataMechanism:
                        "Khi gọi `pipe.fit(X_tr, y_tr)`, `Pipeline` tự chạy `.fit_transform(X_tr)` ở các bước trung gian và `.fit()` ở mô hình cuối. Khi gọi `pipe.predict(X_val)`, nó tự chạy `.transform(X_val)` rồi `.predict()`.",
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
                  lessonGroup: "6.2b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: 'Máy Vector Hỗ trợ: SVC & SVR (Lề rộng nhất, kernel="rbf", C, gamma)',
                  signature:
                        'SVC(kernel="rbf", C=10.0, gamma="scale") | SVR(kernel="rbf", C=10.0, epsilon=0.1)',
                  meaning: '**SVM (`SVC` cho phân loại, `SVR` cho hồi quy)** tìm **siêu phẳng** (đường thẳng ở 2D, mặt phẳng ở 3D, tổng quát cho nhiều chiều): `SVC` tối đa hóa **lề (margin — khoảng trống tới các điểm nằm sát ranh giới nhất)** để phân tách an toàn; còn `SVR` tạo một **"ống sai số" bán kính `epsilon`** quanh hàm dự đoán — các điểm có sai số nằm trong `[-epsilon, +epsilon]` không bị phạt, chỉ những điểm rơi ra ngoài ống mới tính phạt. Khi dữ liệu không thể tách thẳng, **`kernel="rbf"`** đo độ gần hình chuông để uốn cong ranh giới. Hai nút chỉnh chính: **`C`** (nhỏ = lề/ống mềm dẻo hơn; lớn = ép khớp khít) và **`gamma`** (`"scale"` tự điều chỉnh theo dữ liệu; `gamma` lớn = mỗi điểm chỉ ảnh hưởng vùng hẹp quanh nó, dễ overfit).',
                  why: "RBF-SVM thường cho kết quả tốt trên các vector đặc trưng số liên tục kích thước vừa như đặc trưng âm thanh MFCC.",
                  dataMechanism:
                        "Vì `SVC`/`SVR` tính khoảng cách giữa các vector đặc trưng, cần đặt sau `StandardScaler` trong `make_pipeline(StandardScaler(), SVC(...))` để mọi cột cùng thang đo.",
                  exampleFromNotebook:
                        'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC, SVR\nimport numpy as np\nX = np.array([[0.0, 1.0], [1.0, 0.0], [5.0, 6.0], [6.0, 5.0]])\ny_cls = np.array([0, 0, 1, 1])\ny_reg = np.array([1.0, 1.2, 5.0, 5.2])\nsvc_pipe = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10.0, gamma="scale")).fit(X, y_cls)\nsvr_pipe = make_pipeline(StandardScaler(), SVR(kernel="rbf", C=10.0, epsilon=0.1)).fit(X, y_reg)\nprint("SVC:", svc_pipe.predict([[5.5, 5.5]]), "SVR:", svr_pipe.predict([[5.5, 5.5]]).round(2))',
                  exampleOutput: "SVC: [1] SVR: [5.07]",
                  beginnerGotcha:
                        "Đưa dữ liệu **chưa chuẩn hóa thang đo** vào `SVC`/`SVR` khiến cột có biên độ lớn bóp méo khoảng cách. Ngoài ra `SVC` mặc định không bật `.predict_proba()`, muốn dùng phải truyền `probability=True`.",
                  realWorldLink:
                        'Mở khóa `make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10.0))` (`us` C20).',
            },
            {
                  id: "u-6-2-4",
                  unitCode: "6.2.4",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Gradient Boosting (GradientBoosting* & HistGradientBoosting*) [& mở rộng XGBoost / LightGBM]",
                  signature:
                        "GradientBoostingClassifier(...) | HistGradientBoostingClassifier(max_iter=100) | [Ngoài sklearn: XGBClassifier / LGBMClassifier]",
                  meaning: "Khác với `RandomForest` xây nhiều cây độc lập rồi gộp kết quả, **Gradient Boosting** thêm từng cây nông theo **thứ tự tuần tự**. Mô hình ban đầu tạo dự đoán cơ sở; sau đó thuật toán tính hướng cần điều chỉnh để giảm hàm mất mát (loss): với `GradientBoostingRegressor` dùng squared error đó là phần dư `giá trị thật - dự đoán`, còn với `GradientBoostingClassifier` thuật toán dùng **pseudo-residual** (độ dốc âm của loss). Ngoài `GradientBoosting*`, Scikit-learn còn có **`HistGradientBoostingClassifier` / `HistGradientBoostingRegressor`**: chia cột số thành các khoảng histogram để chạy **nhanh hơn hẳn** trên tập >10.000 dòng và **xử lý tự nhiên ô `NaN`** mà không cần `SimpleImputer`. **[Phần mở rộng ngoài `sklearn`]:** Các thư viện độc lập bên ngoài như **`XGBoost`** (`XGBClassifier`) và **`LightGBM`** (`LGBMClassifier`) cài đặt cùng nguyên lý Boosting theo histogram.",
                  why: "Xây cây tuần tự để giảm loss có hệ thống và xử lý hiệu quả bảng lớn có `NaN` bằng `HistGradientBoosting*` ngay trong `sklearn`.",
                  dataMechanism:
                        "Dự đoán tổng hợp là chuỗi cộng dồn: $F(x) = F_0(x) + \\text{lr} \\cdot \\text{cây}_1(x) + \\dots$. Trong ví dụ, `GradientBoostingClassifier` và `GradientBoostingRegressor` chạy trên dữ liệu sạch, còn `HistGradientBoostingClassifier` `.fit` và `.predict` thẳng trên mảng chứa `np.nan`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import GradientBoostingClassifier, GradientBoostingRegressor, HistGradientBoostingClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny_cls = np.array([0, 0, 0, 1, 1, 1])\ny_reg = np.array([1.0, 2.0, 3.0, 7.0, 8.0, 9.0])\ngbc = GradientBoostingClassifier(n_estimators=20, learning_rate=0.1, max_depth=2, random_state=42).fit(X, y_cls)\ngbr = GradientBoostingRegressor(n_estimators=20, learning_rate=0.1, max_depth=2, random_state=42).fit(X, y_reg)\nX_nan = np.array([[0.0], [np.nan], [1.0], [4.0], [5.0], [6.0]])\nhgb = HistGradientBoostingClassifier(min_samples_leaf=1, max_iter=15, random_state=42).fit(X_nan, y_cls)\nprint("GBC:", gbc.predict([[3.5]]), "| GBR:", gbr.predict([[3.5]]).round(2), "| HGB(NaN):", hgb.predict([[np.nan]]))',
                  exampleOutput: "GBC: [1] | GBR: [6.84] | HGB(NaN): [0]",
                  beginnerGotcha:
                        "Đặt `max_depth` quá sâu hoặc `n_estimators` quá lớn kèm `learning_rate` cao khiến Gradient Boosting học thuộc cả nhiễu (dễ overfit hơn Random Forest).",
                  realWorldLink:
                        "Năng lực ML cổ điển Intermediate thực chiến ngoài 2 notebook.",
            },
            {
                  id: "u-6-2-4b",
                  unitCode: "6.2.4b",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Kết hợp Mô hình bằng Bỏ phiếu: VotingClassifier (hard vs soft)",
                  signature:
                        'VotingClassifier(estimators=[("lr", lr), ("dt", dt)], voting="soft")',
                  meaning: 'Mỗi họ mô hình có góc nhìn riêng (tuyến tính cắt thẳng, cây cắt bậc thang). Thay vì chỉ tin một mô hình, **`VotingClassifier`** huấn luyện nhiều mô hình nền khác họ trên cùng tập `Train` rồi gộp kết quả theo 2 kiểu: **`voting="hard"`** đếm số phiếu nhãn cứng từ `.predict()` của từng mô hình (nhãn nào nhiều phiếu nhất thắng); **`voting="soft"`** lấy **trung bình xác suất** từ `.predict_proba()` của các mô hình rồi chọn lớp có xác suất trung bình cao nhất.',
                  why: "Kết hợp các mô hình có lỗi sai khác nhau đôi khi giúp dự đoán ổn định hơn; `soft` tận dụng được mức độ tự tin thay vì chỉ đếm phiếu ngang bằng.",
                  dataMechanism:
                        'Với `voting="soft"`, nếu `lr` dự đoán `[0.24, 0.76]` và `dt` dự đoán `[0.0, 1.0]`, trung bình là `[0.12, 0.88]` nên lớp `1` thắng.',
                  exampleFromNotebook:
                        'from sklearn.ensemble import VotingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny = np.array([0, 0, 0, 1, 1, 1])\nests = [("lr", LogisticRegression()), ("dt", DecisionTreeClassifier(max_depth=2, random_state=42))]\nv_hard = VotingClassifier(ests, voting="hard").fit(X, y)\nv_soft = VotingClassifier(ests, voting="soft").fit(X, y)\nprint("Hard:", v_hard.predict([[3.5]]), "| Soft:", v_soft.predict([[3.5]]), "| Soft proba:", v_soft.predict_proba([[3.5]]).round(2))',
                  exampleOutput:
                        "Hard: [1] | Soft: [1] | Soft proba: [[0.12 0.88]]",
                  beginnerGotcha:
                        '`VotingClassifier(voting="soft")` đòi mọi mô hình nền đều phải hỗ trợ `.predict_proba()` (nếu đưa `SVC()` vào, phải bật `probability=True`).',
                  realWorldLink:
                        "Kết hợp nhiều họ mô hình phân loại bằng bỏ phiếu nhãn hoặc xác suất.",
            },
            {
                  id: "u-6-2-4c",
                  unitCode: "6.2.4c",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "Kết hợp Mô hình Phân tầng: StackingClassifier (final_estimator & out-of-fold)",
                  signature:
                        "StackingClassifier(estimators=..., final_estimator=LogisticRegression(), cv=3)",
                  meaning: "Khác với `VotingClassifier` chia đều quyền biểu quyết, **`StackingClassifier`** huấn luyện thêm một **mô hình tầng 2 (`final_estimator`)** để tự học cách kết hợp (tin mô hình nền nào hơn). Để tránh mô hình tầng 2 tin mù quáng vào mô hình nền học vẹt trên tập train, `StackingClassifier` tự động chia tập train thành `cv` phần: mỗi lần giấu đi 1 phần, huấn luyện mô hình nền trên các phần còn lại rồi lấy dự đoán trên phần bị giấu đó (**dự đoán out-of-fold**, tức dự đoán trên dữ liệu mô hình nền chưa nhìn thấy khi fit).",
                  why: "Học được trọng số kết hợp các mô hình nền khác họ một cách khách quan mà không làm rò rỉ dữ liệu train sang tầng 2.",
                  dataMechanism:
                        "Với `M` mô hình nền, các dự đoán out-of-fold ghép thành ma trận mới `(N, M)` (hoặc nhiều cột hơn nếu đa lớp) làm đầu vào cho `final_estimator`; sau đó các mô hình nền được fit lại trên toàn bộ `Train` để phục vụ `.predict()`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny = np.array([0, 0, 0, 1, 1, 1])\nests = [("lr", LogisticRegression()), ("dt", DecisionTreeClassifier(max_depth=2, random_state=42))]\nstk = StackingClassifier(ests, final_estimator=LogisticRegression(), cv=3).fit(X, y)\nprint("Stacking pred:", stk.predict([[3.5]]), "| meta coef_:", stk.final_estimator_.coef_.round(2))',
                  exampleOutput:
                        "Stacking pred: [1] | meta coef_: [[0.54 0.68]]",
                  beginnerGotcha:
                        "Tự viết tay kiểu huấn luyện mô hình nền rồi lấy dự đoán của chúng **trên chính tập train đã học** để dạy `final_estimator` sẽ gây overfit nặng — đó là lý do nên dùng `StackingClassifier` với cơ chế out-of-fold CV tích hợp sẵn.",
                  realWorldLink:
                        "Kỹ thuật kết hợp đa mô hình phân tầng trong bài toán dữ liệu bảng.",
            },
            {
                  id: "u-6-3-1",
                  unitCode: "6.3.1",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Học Không Giám sát & Phân cụm K-Means (cluster_centers_, labels_, inertia_)",
                  signature:
                        'KMeans(n_clusters=3, n_init="auto").fit(X) | km.labels_ | km.cluster_centers_ | km.inertia_',
                  meaning: '**Học không giám sát (Unsupervised Learning)** chỉ có đầu vào `X` mà **không có nhãn đáp án `y`**: thuật toán tự tìm cấu trúc nhóm ẩn trong dữ liệu. **`KMeans`** chia dữ liệu thành `k` (`n_clusters`) cụm qua vòng lặp 2 bước: (1) gán mỗi điểm về **tâm cụm (`cluster_centers_`)** gần nhất theo khoảng cách Euclidean, (2) dời mỗi tâm về trung bình tọa độ các điểm thuộc cụm đó, lặp lại cho tới khi tâm ổn định. **`inertia_`** là tổng bình phương khoảng cách từ mọi điểm tới tâm cụm tương ứng (`inertia_` càng nhỏ các điểm càng tụ sát tâm). Tham số `n_init="auto"` quyết định số lần khởi tạo tâm ngẫu nhiên để chọn lần có `inertia_` nhỏ nhất.',
                  why: "Giải quyết bài toán gom nhóm dữ liệu chưa có nhãn (như phân khúc khách hàng hay nhóm tài liệu tương đồng).",
                  dataMechanism:
                        "Sau `km.fit(X_scaled)`, `km.labels_` chứa chỉ số cụm `0..k-1`, `km.cluster_centers_` có shape `(k, D)`, và `km.inertia_` là một số thực `>= 0`.",
                  exampleFromNotebook:
                        'from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nX_s = StandardScaler().fit_transform(X)\nkm = KMeans(n_clusters=3, n_init="auto", random_state=42).fit(X_s)\nprint("labels:", km.labels_, "| inertia:", round(km.inertia_, 3))\nprint("centers shape:", km.cluster_centers_.shape)',
                  exampleOutput:
                        "labels: [2 2 0 0 1 1] | inertia: 0.011\ncenters shape: (3, 2)",
                  beginnerGotcha:
                        "Cần chuẩn hóa (`StandardScaler`) trước khi chạy `KMeans` vì thuật toán đo khoảng cách Euclidean; nếu không, cột có số lớn sẽ áp đảo các cột khác. Ngoài ra, các số `0, 1, 2` trong `labels_` chỉ là mã định danh nhóm bất kỳ, không mang ý nghĩa lớn hơn hay nhỏ hơn.",
                  realWorldLink:
                        "Khởi đầu trụ cột Clustering trong Học không giám sát của Scikit-learn.",
            },
            {
                  id: "u-6-3-1b",
                  unitCode: "6.3.1b",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chọn Số Cụm & Đánh giá Cụm (Elbow Method vs silhouette_score)",
                  signature:
                        "km.inertia_ (Elbow) | silhouette_score(X, labels)",
                  meaning: "Không có nhãn `y` nên ta không dùng `Accuracy` để chọn số cụm `k`. Nếu chỉ nhìn `inertia_`, tăng `k` thì `inertia_` **luôn giảm** (khi `k = N`, mỗi điểm tự làm tâm nên `inertia_ = 0`), nên chọn `inertia_` nhỏ nhất sẽ sai. Hai công cụ giúp chọn `k`: **Elbow Method** vẽ `inertia_` theo `k` và tìm điểm gập \"khuỷu tay\" nơi tăng thêm cụm không còn giảm `inertia_` đáng kể; **`silhouette_score`** (thuộc `[-1, 1]`) tính cho từng điểm tỷ lệ `(b - a) / max(a, b)`, với `a` là khoảng cách trung bình tới các điểm **cùng cụm** và `b` tới cụm **gần kế bên** — điểm càng gần `1` cụm càng tách rõ, gần `0` là chồng lấn, âm là có dấu hiệu gán nhầm cụm.",
                  why: "Có thước đo định lượng để chọn số cụm `k` hợp lý và so sánh chất lượng phân cụm giữa các thuật toán khác nhau.",
                  dataMechanism:
                        "Trên dữ liệu có 3 cụm tự nhiên: từ `k=2` sang `k=3`, `inertia` rơi mạnh từ `4.461` xuống `0.011` và `silhouette` đạt đỉnh `0.96`; tăng lên `k=4` làm `silhouette` tụt xuống `0.64` vì xé lẻ một cụm gọn sẵn.",
                  exampleFromNotebook:
                        'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nX_s = StandardScaler().fit_transform(X)\nfor k in [2, 3, 4]:\n    km = KMeans(n_clusters=k, n_init="auto", random_state=42).fit(X_s)\n    sil = silhouette_score(X_s, km.labels_)\n    print(f"k={k} -> inertia={km.inertia_:.3f}, silhouette={sil:.2f}")',
                  exampleOutput:
                        "k=2 -> inertia=4.461, silhouette=0.61\nk=3 -> inertia=0.011, silhouette=0.96\nk=4 -> inertia=0.006, silhouette=0.64",
                  beginnerGotcha:
                        "Đừng nhầm `silhouette_score` là chỉ số của riêng `KMeans`: nó nhận mọi mảng `(X, labels)` nên dùng được cho cả `DBSCAN` và `AgglomerativeClustering` (lưu ý chỉ tính được khi có ít nhất 2 cụm và ít hơn `N` cụm).",
                  realWorldLink:
                        "Hoàn thiện đánh giá và chọn số cụm cho trụ cột Clustering.",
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
                  meaning: "`KMeans` luôn ép mọi điểm phải thuộc một cụm hình cầu và bắt chọn trước `k`. **`DBSCAN`** định nghĩa cụm theo **mật độ**: nếu trong bán kính **`eps`** quanh một điểm có ít nhất **`min_samples`** điểm (tính cả chính nó), điểm đó trở thành **điểm lõi (core point)** và kết nối các điểm láng giềng thành cụm có hình dạng uốn lượn tự do. Những điểm đứng cô lập ở vùng thưa không nối được với cụm lõi nào sẽ tự động nhận nhãn **`-1` (nhiễu / outlier)**.",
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
                  meaning: '**`AgglomerativeClustering`** (phân cụm phân cấp từ dưới lên) bắt đầu bằng việc coi **mỗi điểm là một cụm riêng**, sau đó lặp đi lặp lại việc **gộp 2 cụm gần nhau nhất** lại thành một cụm lớn hơn cho đến khi còn đúng `n_clusters` cụm (hoặc nếu đặt `n_clusters=None` cùng `distance_threshold=...` thì dừng khi khoảng cách gộp vượt ngưỡng). Tham số `linkage` quy định cách đo độ gần giữa hai cụm: **`"ward"`** (mặc định, gộp cặp làm tổng phương sai nội cụm tăng ít nhất — chỉ chạy với khoảng cách Euclidean), **`"complete"`** (khoảng cách giữa 2 điểm xa nhất của 2 cụm), và **`"average"`** (khoảng cách trung bình giữa các cặp điểm). Vì đo khoảng cách nên cần chuẩn hóa thang đo (`StandardScaler`) trước khi gom cụm.',
                  why: "Tạo cấu trúc cây phân cấp tự nhiên, phù hợp khi muốn nhìn mối quan hệ lồng nhau giữa các nhóm hoặc cụm có kích thước không đều.",
                  dataMechanism:
                        "Chuẩn hóa `X` bằng `StandardScaler`, sau đó `AgglomerativeClustering(n_clusters=3, linkage=\"ward\").fit_predict(X_s)` gộp dần các điểm gần nhất để trả về mảng nhãn cụm `0..2`.",
                  exampleFromNotebook:
                        'from sklearn.cluster import AgglomerativeClustering\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nX_s = StandardScaler().fit_transform(X)\nlabels = AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X_s)\nprint("Agglomerative labels:", labels)',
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
                  meaning: "Khi dữ liệu có hàng trăm cột trùng lặp thông tin, mô hình vừa chậm vừa dễ nhiễu. **`PCA` (Principal Component Analysis)** xoay hệ trục tọa độ sang các trục mới vuông góc nhau (thành phần chính) sao cho các trục đầu giữ lại nhiều **phương sai (độ phân tán của dữ liệu)** nhất — đọc tỷ lệ thông tin giữ được từng trục qua **`explained_variance_ratio_`**. Khi làm việc với **ma trận thưa** (như `scipy.sparse.csr_matrix` chứa phần lớn giá trị bằng `0`, thường gặp ở bảng đếm từ văn bản), bước trừ trung bình của `PCA` biến các số `0` thành số khác `0` làm tràn RAM, nên ta dùng **`TruncatedSVD`** chạy trực tiếp trên ma trận thưa.",
                  why: "Nén đặc trưng nhiều chiều xuống ít chiều hơn để tăng tốc mô hình, giảm nhiễu mà vẫn giữ phần lớn thông tin gốc.",
                  dataMechanism:
                        "Truyền số thực `PCA(n_components=0.95)` khiến `PCA` tự chọn số trục ít nhất có tổng `explained_variance_ratio_ >= 0.95`: từ `4` cột, chỉ cần `2` trục (`0.815 + 0.185 = 1.0`). Với ma trận thưa thật `csr_matrix` (`4` dòng × `5` cột toàn phần lớn số `0`), `TruncatedSVD(n_components=2)` nén xuống `(4, 2)` trực tiếp mà không phá vỡ cấu trúc thưa. Cả hai đều có `.transform(X_test)`.",
                  exampleFromNotebook:
                        'from sklearn.decomposition import PCA, TruncatedSVD\nfrom sklearn.preprocessing import StandardScaler\nfrom scipy.sparse import csr_matrix\nimport numpy as np\nX = np.array([[1, 2, 10, 0.1], [2, 4, 20, 0.2], [3, 6, 30, 0.1], [4, 8, 39, 0.2]], dtype=float)\nX_s = StandardScaler().fit_transform(X)\npca = PCA(n_components=0.95).fit(X_s)\nX_sparse = csr_matrix([[3, 0, 0, 1, 0], [2, 0, 0, 0, 0], [0, 4, 3, 0, 0], [0, 3, 4, 0, 1]], dtype=float)\nsvd = TruncatedSVD(n_components=2, random_state=42).fit(X_sparse)\nprint("PCA components:", pca.n_components_, "var ratio:", pca.explained_variance_ratio_.round(3))\nprint("SVD shape:", svd.transform(X_sparse).shape, "var ratio:", svd.explained_variance_ratio_.round(3))',
                  exampleOutput:
                        "PCA components: 2 var ratio: [0.815 0.185]\nSVD shape: (4, 2) var ratio: [0.733 0.214]",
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
                  meaning: "`PCA` chỉ chiếu thẳng nên nhiều cụm cong phức tạp bị chồng lên nhau khi hạ xuống 2D. **`TSNE` (t-SNE)** là thuật toán giảm chiều **phi tuyến** tính xác suất láng giềng để giữ các điểm gần nhau ở không gian gốc tiếp tục tụ cạnh nhau trên bản đồ `2D`/`3D`, giúp mắt người dễ quan sát độ tách cụm của embedding. Tham số **`perplexity`** cân bằng giữa giữ láng giềng rất gần và cấu trúc rộng hơn (mặc định `30`, và **bắt buộc nhỏ hơn số mẫu `N`**).",
                  why: "Kiểm tra trực quan xem các vector đặc trưng (như embedding từ mạng nơ-ron hay MFCC) có gom cụm tốt theo từng lớp hay không.",
                  dataMechanism:
                        "`TSNE(n_components=2, perplexity=2, random_state=42).fit_transform(X)` đặt `perplexity=2 < 4` mẫu, trả về tọa độ `(4, 2)` dùng để vẽ biểu đồ phân tán.",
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
                        "`.predict(X)` hoặc `.fit_predict(X)` trả về **`1`** (inlier — bình thường) và **`-1`** (outlier — bất thường). Với `5` điểm và `contamination=0.2` (`20%`), khoảng `1` điểm tách biệt nhất (`[9.5, 9.5]`) nhận nhãn `-1`.",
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
                  meaning: "Đánh giá trên chỉ một lần chia Train/Val có thể phụ thuộc vào những mẫu tình cờ rơi vào tập Val. **Cross-Validation (CV)** chia dữ liệu thành `k` phần (**fold**), lần lượt dùng `k-1` phần để huấn luyện và 1 phần để chấm điểm, rồi tổng hợp `k` kết quả. **`KFold(n_splits=5)`** chia thành các fold liên tiếp theo thứ tự dữ liệu (mặc định `shuffle=False`, chỉ xáo trộn khi đặt `shuffle=True` — dễ mất cân bằng lớp nếu dữ liệu gốc đã sắp xếp theo nhãn). **`StratifiedKFold`** (cũng mặc định `shuffle=False`) cố giữ tỷ lệ nhãn `y` gần giống nhau giữa các fold, hữu ích cho phân loại, nhất là khi lớp mất cân bằng. **`GroupKFold`** giữ toàn bộ mẫu cùng một nhóm `groups` (ví dụ các đoạn cắt từ cùng một file âm thanh hoặc cùng bệnh nhân) trong một fold để nhóm đó không xuất hiện đồng thời ở train và validation.",
                  why: "Đánh giá độ ổn định của mô hình công bằng hơn và ngăn rò rỉ khi nhiều dòng dữ liệu bắt nguồn từ cùng một đối tượng gốc.",
                  dataMechanism:
                        "Trên `y = [0, 0, 0, 1, 1, 1]` đã xếp thứ tự: `KFold(3)` cắt tuần tự thành `[0, 0]`, `[0, 1]`, `[1, 1]` (mất cân bằng nặng ở fold 1 và 3); `StratifiedKFold(3)` luôn giữ mỗi fold `[0, 1]`; còn `GroupKFold(3)` chia trọn từng `group_id` (`30`, `20`, `10`) vào riêng từng fold.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import KFold, StratifiedKFold, GroupKFold\nimport numpy as np\nX = np.zeros((6, 2))\ny = np.array([0, 0, 0, 1, 1, 1])\ngroups = np.array([10, 10, 20, 20, 30, 30])\nprint("KFold y:        ", [y[va].tolist() for _, va in KFold(n_splits=3).split(X, y)])\nprint("Stratified y:   ", [y[va].tolist() for _, va in StratifiedKFold(n_splits=3).split(X, y)])\nprint("GroupKFold grps:", [groups[va].tolist() for _, va in GroupKFold(n_splits=3).split(X, y, groups)])',
                  exampleOutput:
                        "KFold y:         [[0, 0], [0, 1], [1, 1]]\nStratified y:    [[0, 1], [0, 1], [0, 1]]\nGroupKFold grps: [[30, 30], [20, 20], [10, 10]]",
                  beginnerGotcha:
                        "Dùng `KFold` thường không biết rằng các mẫu có chung nguồn; nếu những bản cắt hoặc biến thể của cùng một bản ghi âm rơi vào cả train lẫn validation, điểm CV có thể lạc quan. Dùng `GroupKFold` khi cần giữ các mẫu cùng nguồn trong một fold.",
                  realWorldLink:
                        "Mở khóa `StratifiedKFold` (`income` C28) và nguyên lý chia 10 fold tách biệt nguồn UrbanSound8K (`us` C16, C19).",
            },
            {
                  id: "u-6-4-1c",
                  unitCode: "6.4.1c",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chấm điểm Cross-Validation tự động (cross_val_score & cross_validate)",
                  signature:
                        'cross_val_score(pipe, X, y, cv=5, scoring="accuracy") | cross_validate(pipe, X, y, cv=5, scoring=..., return_train_score=True)',
                  meaning: "Sau khi biết cách chia fold (`KFold`, `StratifiedKFold`, `GroupKFold`), việc tự viết vòng lặp `for` để nhân bản mô hình, gọi `.fit()` trên `k-1` fold rồi `.score()` trên fold còn lại rất dài dòng và dễ quên tách tiền xử lý. **`cross_val_score(pipe, X, y, cv=5, scoring=\"accuracy\")`** tự động chạy toàn bộ quy trình CV và trả về một mảng 1D gồm `k` điểm số (với phân loại và `cv=5`, mặc định dùng `StratifiedKFold(5)`). Khi cần xem nhiều thông tin hơn một mảng điểm đơn lẻ, **`cross_validate`** trả về một từ điển (`dict`) chứa **`test_score`** (điểm từng fold), **`fit_time`** (thời gian huấn luyện từng fold), **`score_time`** (thời gian chấm điểm), và tùy chọn **`train_score`** (khi bật `return_train_score=True`) hoặc nhiều thước đo `scoring` cùng lúc.",
                  why: "Đánh giá nhanh và nhất quán trên `k` fold chỉ bằng 1 dòng gọi hàm, đồng thời theo dõi được thời gian chạy và mức chênh lệch giữa Train vs Test trên từng fold.",
                  dataMechanism:
                        "Đưa `make_pipeline(StandardScaler(), LogisticRegression())` vào `cross_val_score` giúp scaler được fit lại sạch sẽ bên trong từng fold. `cross_val_score` trả mảng 5 điểm (`mean = 0.87`); `cross_validate(..., return_train_score=True)` trả dict chứa 4 khóa `['fit_time', 'score_time', 'test_score', 'train_score']` có độ dài bằng `5`.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import cross_val_score, cross_validate\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\npipe = make_pipeline(StandardScaler(), LogisticRegression())\nscores = cross_val_score(pipe, X, y, cv=5, scoring="accuracy")\nres = cross_validate(pipe, X, y, cv=5, scoring="accuracy", return_train_score=True)\nprint("cross_val_score:", scores.round(2), "mean:", round(float(scores.mean()), 2))\nprint("cross_validate keys:", sorted(res.keys()))\nprint("fit_time len:", len(res["fit_time"]), "| test_score:", res["test_score"].round(2))',
                  exampleOutput:
                        "cross_val_score: [0.83 0.92 1.   0.92 0.67] mean: 0.87\ncross_validate keys: ['fit_time', 'score_time', 'test_score', 'train_score']\nfit_time len: 5 | test_score: [0.83 0.92 1.   0.92 0.67]",
                  beginnerGotcha:
                        "Chạy `StandardScaler().fit_transform(X)` ở ngoài rồi mới truyền vào `cross_val_score(clf, X_scaled, y)` vẫn gây rò rỉ dữ liệu giữa các fold! Luôn bọc bước tiền xử lý và mô hình vào `Pipeline` rồi mới đưa vào `cross_val_score` / `cross_validate`.",
                  realWorldLink:
                        "Đánh giá hiệu năng và thời gian huấn luyện mô hình qua Cross-Validation theo chuẩn tài liệu Scikit-learn.",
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
                  meaning: "Khi mô hình cho điểm Val kém, ta cần biết lý do để sửa đúng chỗ: **Underfitting (High Bias — mô hình quá đơn giản nên sai lệch hệ thống)** làm điểm **cả Train lẫn Val cùng thấp**; **Overfitting (High Variance — mô hình quá nhạy với nhiễu của tập train cụ thể)** làm điểm **Train rất cao nhưng Val tụt mạnh**. **`learning_curve`** vẽ điểm Train/Val khi tăng dần tỷ lệ số lượng mẫu huấn luyện (giúp biết thêm dữ liệu có cải thiện được không), còn **`validation_curve`** vẽ điểm Train/Val theo từng giá trị của một siêu tham số (như `max_depth`) để chọn điểm cân bằng trước khi overfit.",
                  why: "Tránh đoán mò: biết khi nào cần thêm dữ liệu/tăng độ phức tạp (Underfit) vs khi nào cần giảm độ sâu/tăng regularization (Overfit).",
                  dataMechanism:
                        "`learning_curve` trả về **bộ 3 `(train_sizes, train_scores, val_scores)`**, còn `validation_curve` trả về **bộ 2 `(train_scores, val_scores)`** trên từng fold CV để lấy trung bình theo trục fold (`axis=1`). Trong ví dụ: với `learning_curve`, `train` đạt `1.00` còn `val` đạt `0.90 -> 0.87`; với `validation_curve` tại `max_depth=6`, `train` đạt `1.00` trong khi `val` chỉ đạt `0.87` (khoảng cách `train - val` cho thấy mức overfit).",
                  exampleFromNotebook:
                        'from sklearn.model_selection import validation_curve, learning_curve\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\nsizes, tr_lc, va_lc = learning_curve(DecisionTreeClassifier(max_depth=3, random_state=42), X, y, train_sizes=[0.5, 1.0], cv=3)\ntr_vc, va_vc = validation_curve(DecisionTreeClassifier(random_state=42), X, y, param_name="max_depth", param_range=[1, 6], cv=3)\nprint("LC sizes:", sizes.tolist(), "| train:", tr_lc.mean(axis=1).round(2), "| val:", va_lc.mean(axis=1).round(2))\nprint("VC depth=[1,6] -> train:", tr_vc.mean(axis=1).round(2), "| val:", va_vc.mean(axis=1).round(2))',
                  exampleOutput:
                        "LC sizes: [20, 40] | train: [1. 1.] | val: [0.9  0.87]\nVC depth=[1,6] -> train: [0.93 1.  ] | val: [0.83 0.87]",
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
                        'GridSearchCV(pipe, {"step__param": [...]}, cv=skf, scoring="accuracy", n_jobs=-1) | RandomizedSearchCV(..., n_iter=20)',
                  meaning: "**Siêu tham số (Hyperparameter)** là các nút cấu hình bạn phải chọn *trước* khi `.fit()` (như `max_depth`, `C`). Thay vì thử tay từng cặp, **`GridSearchCV`** thử **vét cạn mọi tổ hợp** trên lưới tham số qua `k` fold CV; còn khi lưới quá lớn, **`RandomizedSearchCV`** chỉ bốc ngẫu nhiên **`n_iter`** tổ hợp giúp chạy nhanh hơn nhiều. Sau khi tìm xong cấu hình CV cao nhất, mặc định `refit=True` tự động huấn luyện lại một mô hình trên toàn bộ dữ liệu truyền vào `.fit()` để tạo **`.best_estimator_`** (gọi `.predict(...)` ngay được) và lưu cấu hình/điểm CV tốt nhất tại **`.best_params_`** và **`.best_score_`**. Tham số `n_jobs=-1` huy động tất cả nhân CPU chạy song song.\n**Cú pháp `step__param` khi tìm kiếm trên `Pipeline`:** Vì `Pipeline([(\"sc\", StandardScaler()), (\"svc\", SVC())])` gói nhiều bước bên trong, tên tham số trong `grid` phải gắn tiền tố **`ten_buoc__ten_tham_so`** (dùng **hai dấu gạch dưới `__`** — ví dụ `\"svc__C\"`) để `GridSearchCV` truyền xuống đúng bước đó.",
                  why: "Tự động hóa tìm cấu hình tối ưu có kiểm chứng chéo mà vẫn bọc trọn `Pipeline` an toàn chống Data Leakage nhờ cú pháp `step__param`.",
                  dataMechanism:
                        "`Pipeline([(\"sc\", StandardScaler()), (\"dt\", DecisionTreeClassifier(random_state=42))])` dùng lưới `{\"dt__max_depth\": [2, 4, 6], \"dt__min_samples_leaf\": [1, 3]}` với `3` fold → chạy `3 × 2 × 3 = 18` lượt fit (trong đó `StandardScaler` chỉ `.fit` trên phần train từng fold!) theo thước đo `scoring=\"accuracy\"`, cộng `1` lần refit cuối tạo `gs.best_estimator_`.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import GridSearchCV, RandomizedSearchCV, StratifiedKFold\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\nskf = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)\npipe = Pipeline([("sc", StandardScaler()), ("dt", DecisionTreeClassifier(random_state=42))])\ngrid = {"dt__max_depth": [2, 4, 6], "dt__min_samples_leaf": [1, 3]}\ngs = GridSearchCV(pipe, grid, cv=skf, scoring="accuracy", n_jobs=-1).fit(X, y)\nrs = RandomizedSearchCV(pipe, grid, n_iter=3, cv=skf, scoring="accuracy", random_state=42).fit(X, y)\nprint("Grid best:", gs.best_params_, round(gs.best_score_, 2), "| pred[:3]:", gs.best_estimator_.predict(X[:3]))\nprint("Rand best:", rs.best_params_, round(rs.best_score_, 2))',
                  exampleOutput:
                        "Grid best: {'dt__max_depth': 4, 'dt__min_samples_leaf': 1} 0.95 | pred[:3]: [0 1 1]\nRand best: {'dt__min_samples_leaf': 3, 'dt__max_depth': 6} 0.92",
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
                  meaning: "Để đo mô hình dự đoán số liên tục tốt đến đâu, ta so sánh giá trị thật `y` và dự đoán $\\hat{y}$: **`MAE`** (`mean_absolute_error`) là trung bình $|y - \\hat{y}|$, giữ nguyên đơn vị gốc và không quá nhạy ngoại lệ; **`MSE`** (`mean_squared_error`) bình phương sai số nên phóng đại rất mạnh các ca đoán lệch lớn; **`RMSE`** (`root_mean_squared_error`) lấy căn bậc hai của `MSE` để vừa phạt nặng lỗi lớn vừa quay lại đơn vị gốc; **`R²`** (`r2_score`) bằng $1 - \\frac{\\sum (y - \\hat{y})^2}{\\sum (y - \\bar{y})^2}$, so sánh tổng sai số bình phương của mô hình với việc luôn đoán bằng trung bình $\\bar{y}$ (`1.0` hoàn hảo, `0.0` bằng đoán trung bình, âm nếu tệ hơn đoán trung bình).",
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
                  id: "u-6-4-4e",
                  unitCode: "6.4.4e",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Hàm đo Phân loại Độc lập (accuracy_score, precision_score, recall_score, f1_score)",
                  signature:
                        'accuracy_score(y_true, y_pred) | precision_score(..., average=...) | recall_score(...) | f1_score(..., average="macro")',
                  meaning: "Với dữ liệu lệch lớp (vd 98% lớp `0`), dùng riêng `Accuracy` rất dễ gây ngộ nhận. Gọi lớp quan tâm là **Dương (`1`)** và lớp kia là **Âm (`0`)**: `TP` (đoán đúng Dương), `FP` (báo nhầm Âm thành Dương), `FN` (bỏ sót Dương thành Âm). `sklearn.metrics` cung cấp 4 hàm đo độc lập:\n- **`accuracy_score`**: $\\frac{\\text{số mẫu đúng}}{\\text{tổng số mẫu}}$\n- **`precision_score`**: $\\frac{TP}{TP + FP}$ (độ chuẩn trong các ca báo Dương)\n- **`recall_score`**: $\\frac{TP}{TP + FN}$ (độ phủ bắt được các ca Dương thật)\n- **`f1_score`**: $\\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$ (trung bình điều hòa).\nTham số **`average=`**: `\"binary\"` (mặc định 2 lớp), `\"macro\"` (trung bình cộng đều các lớp — công bằng cho lớp ít mẫu), `\"weighted\"` (trung bình có trọng số theo số mẫu).",
                  advancedNote:
                        "Khi một lớp không xuất hiện trong `y_pred` hoặc `y_true`, `precision_score`/`recall_score`/`f1_score` sẽ cảnh báo chia cho `0`; truyền `zero_division=0` để trả về `0.0` an toàn.",
                  why: "Tính trực tiếp đúng một con số thước đo bạn cần (như `accuracy_score` khi chọn mô hình trên tập Val hoặc `f1_score(..., average=\"macro\")` khi lớp mất cân bằng).",
                  dataMechanism:
                        "Trên `8` mẫu (`5` lớp `0`, `3` lớp `1`) có `TP=1, FP=1, FN=2`: `accuracy_score = 5/8 = 0.62`, `precision_score = 1/2 = 0.50`, `recall_score = 1/3 = 0.33`, `f1_score = 2×0.5×0.33/(0.5+0.33) = 0.40`. Vì lớp `0` đông hơn (`5` mẫu, F1 = `0.73`), `average=\"weighted\"` (`0.60`) cao hơn `average=\"macro\"` (`0.56`).",
                  exampleFromNotebook:
                        'from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\ny_true = [0, 0, 0, 0, 0, 1, 1, 1]\ny_pred = [0, 0, 0, 0, 1, 1, 0, 0]\nprint("Acc:", round(accuracy_score(y_true, y_pred), 2),\n      "| Prec(bin):", round(precision_score(y_true, y_pred, average="binary", zero_division=0), 2),\n      "| Rec(bin):", round(recall_score(y_true, y_pred, average="binary", zero_division=0), 2),\n      "| F1(bin):", round(f1_score(y_true, y_pred, average="binary", zero_division=0), 2))\nprint("F1 macro:", round(f1_score(y_true, y_pred, average="macro", zero_division=0), 2),\n      "| weighted:", round(f1_score(y_true, y_pred, average="weighted", zero_division=0), 2))',
                  exampleOutput:
                        "Acc: 0.62 | Prec(bin): 0.5 | Rec(bin): 0.33 | F1(bin): 0.4\nF1 macro: 0.56 | weighted: 0.6",
                  beginnerGotcha:
                        "Truyền bài toán đa lớp (3 lớp trở lên) vào `precision_score`/`recall_score`/`f1_score` mà quên đổi `average=\"binary\"` mặc định sang `\"macro\"` hoặc `\"weighted\"` sẽ báo lỗi `ValueError: Target is multiclass but average='binary'`!",
                  realWorldLink:
                        "Mở khóa `accuracy_score` (`us` C20, C40, C41) và chọn thước đo `average=\"macro\"` cho bài toán lệch lớp.",
            },
            {
                  id: "u-6-4-4",
                  unitCode: "6.4.4",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Thước đo Phân loại (Confusion Matrix, Precision, Recall, F1 & Macro-F1)",
                  signature:
                        'confusion_matrix(y_true, y_pred) | ConfusionMatrixDisplay.from_predictions(y_true, y_pred, values_format=",") | classification_report(..., output_dict=True, zero_division=0)',
                  meaning: "Khi muốn nhìn **toàn cảnh lỗi nhầm lẫn giữa các lớp** thay vì gọi rời từng hàm, ta dùng **`Confusion Matrix`** (`confusion_matrix(y_true, y_pred)`) — bảng đếm theo quy ước **hàng là nhãn thực tế (`y_true`), cột là nhãn dự đoán (`y_pred`)**. Với 2 lớp `[0, 1]`, 4 ô lần lượt là `[[TN, FP], [FN, TP]]` (trong đó `TN` là đúng Âm, còn `FP`, `FN`, `TP` cho phép đọc ngay xem mô hình hay báo nhầm `FP` hay bỏ sót `FN`). Để vẽ nhanh bảng này thành hình kèm số đếm gọn gàng, dùng **`ConfusionMatrixDisplay.from_predictions(y_true, y_pred, values_format=\",\")`** (`values_format=\",\"` ép in đủ số nguyên có dấu phẩy hàng nghìn như `1,250` thay vì nhảy sang dạng khoa học `1.2e+03`). Để in đầy đủ `Precision`, `Recall`, `F1-score` và `support` (số mẫu thật) cho từng lớp kèm **`macro avg`** (**Macro-F1** — trung bình cộng đều F1 mọi lớp) và `weighted avg`, dùng **`classification_report`**.",
                  why: "Đánh giá công bằng bài toán lệch lớp, vẽ nhanh ma trận nhầm lẫn rõ số bằng `ConfusionMatrixDisplay` và xuất `classification_report` ra `DataFrame`.",
                  dataMechanism:
                        "`classification_report(..., output_dict=True, zero_division=0)` trả về `dict` đọc thẳng vào `pd.DataFrame(report).T`. Trên `CM = [[4, 1], [2, 1]]`, `ConfusionMatrixDisplay.from_predictions` tự tính `confusion_matrix` và dựng biểu đồ nhiệt trực quan; lớp `1` đạt `Precision = 1/2 = 0.50`, `Recall = 1/3 = 0.33`, `F1 = 0.40`, còn `Macro F1 = 0.56`.",
                  exampleFromNotebook:
                        'from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay, classification_report\nimport matplotlib.pyplot as plt\ny_true = [0, 0, 0, 0, 0, 1, 1, 1]\ny_pred = [0, 0, 0, 0, 1, 1, 0, 0]\nprint("CM:\\n", confusion_matrix(y_true, y_pred))\ndisp = ConfusionMatrixDisplay.from_predictions(y_true, y_pred, values_format=",")\nplt.close(disp.figure_)\nrep = classification_report(y_true, y_pred, output_dict=True, zero_division=0)\nprint("Class 1 P/R/F1:", round(rep["1"]["precision"], 2), round(rep["1"]["recall"], 2), round(rep["1"]["f1-score"], 2), "| Macro F1:", round(rep["macro avg"]["f1-score"], 2))',
                  exampleOutput:
                        "CM:\n [[4 1]\n [2 1]]\nClass 1 P/R/F1: 0.5 0.33 0.4 | Macro F1: 0.56",
                  beginnerGotcha:
                        "Quên `zero_division=0` trong `classification_report` sẽ gây cảnh báo chia cho 0 khi có lớp không được dự đoán lần nào.",
                  realWorldLink:
                        "Mở khóa `classification_report`, `ConfusionMatrixDisplay` (`income` C31, C36, C37) và `confusion_matrix` (`us` C20, C40, C41).",
            },
            {
                  id: "u-6-4-4d",
                  unitCode: "6.4.4d",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: 'Xếp hạng Xác suất (ROC-AUC) & Xử lý Lệch lớp (class_weight="balanced")',
                  signature:
                        'roc_auc_score(y_true, y_prob) | LogisticRegression(class_weight="balanced")',
                  meaning: '**`ROC-AUC`** (tính bằng **`roc_auc_score(y_true, y_prob)`**) không phụ thuộc một ngưỡng cắt cố định (như `0.5`): nó quét mọi ngưỡng trên xác suất dự đoán lớp dương (`y_prob`) để vẽ đường cong giữa tỷ lệ bắt đúng ca dương **$\text{TPR} = \frac{TP}{TP + FN}$** (chính là `Recall`) và tỷ lệ báo nhầm trên ca âm **$\text{FPR} = \frac{FP}{FP + TN}$**. Diện tích dưới đường cong (`AUC`) đo khả năng mô hình **xếp xác suất của một ca Dương cao hơn một ca Âm** (`0.5` tương đương đoán ngẫu nhiên, `1.0` là xếp hạng tách biệt hoàn toàn). Còn khi huấn luyện trên dữ liệu lệch lớp, đặt **`class_weight="balanced"`** tự động tăng trọng số phạt khi đoán sai lớp hiếm theo tỉ lệ nghịch tần suất lớp.',
                  why: "Đánh giá chất lượng xếp hạng xác suất tổng thể qua `ROC-AUC` và giúp mô hình không bỏ mặc lớp thiểu số khi `.fit()`.",
                  dataMechanism:
                        "Trên tập lệch `5:1`, mô hình mặc định `LogisticRegression()` thiên về lớp `0` nên tại `x=6` chỉ dự đoán xác suất lớp `1` là `0.32` (nhãn `[0]`). Khi bật `class_weight=\"balanced\"`, hình phạt lớp `1` tăng gấp 5 lần nên kéo xác suất lớp `1` tại `x=6` lên `0.53` (đổi dự đoán sang `[1]`).",
                  exampleFromNotebook:
                        'from sklearn.metrics import roc_auc_score\nfrom sklearn.linear_model import LogisticRegression\nimport numpy as np\ny_true = [0, 0, 1, 1]\ny_prob = [0.1, 0.4, 0.65, 0.9]\nprint("ROC-AUC:", roc_auc_score(y_true, y_prob))\nX = np.array([[0], [1], [2], [3], [4], [9]])\ny = np.array([0, 0, 0, 0, 0, 1])  # Lệch lớp 5:1\nclf_def = LogisticRegression().fit(X, y)\nclf_bal = LogisticRegression(class_weight="balanced").fit(X, y)\nprint("Default  pred [6]:", clf_def.predict([[6]]), "proba:", clf_def.predict_proba([[6]]).round(2))\nprint("Balanced pred [6]:", clf_bal.predict([[6]]), "proba:", clf_bal.predict_proba([[6]]).round(2))',
                  exampleOutput:
                        "ROC-AUC: 1.0\nDefault  pred [6]: [0] proba: [[0.68 0.32]]\nBalanced pred [6]: [1] proba: [[0.47 0.53]]",
                  beginnerGotcha:
                        "Truyền nhãn cứng `y_pred` (`0/1`) thay vì xác suất `y_prob` vào `roc_auc_score` làm mất toàn bộ thông tin xếp hạng theo ngưỡng.",
                  realWorldLink:
                        "Đo khả năng xếp hạng xác suất với `roc_auc_score` và xử lý mất cân bằng lớp lúc huấn luyện.",
            },
            {
                  id: "u-6-4-4b",
                  unitCode: "6.4.4b",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Hiệu chỉnh Xác suất (CalibratedClassifierCV) & Tinh chỉnh Ngưỡng (Threshold Tuning)",
                  signature:
                        "CalibratedClassifierCV(est, cv=3) | y_pred = (probs[:, 1] >= 0.3).astype(int)",
                  meaning: "Con số `.predict_proba()` từ một số mô hình chưa được hiệu chỉnh chuẩn xác suất: chẳng hạn `DecisionTree` chỉ lấy tỷ lệ lớp ở lá (hay ra `0.0`/`1.0`), còn `SVC` tối ưu khoảng cách lề chứ không tối ưu xác suất. **`CalibratedClassifierCV`** bọc ngoài mô hình và dùng Cross-Validation để học một phép ánh xạ giúp xác suất đầu ra sát với tần suất đúng thực tế (vd mức `0.8` thực sự đúng khoảng `80%`). Sau đó, thay vì giữ cứng ngưỡng mặc định `0.5`, **Threshold Tuning** hạ ngưỡng xuống (vd `0.3`) để bắt thêm các ca mấp mé (tăng `Recall` khi sợ bỏ sót bệnh/gian lận), hoặc nâng lên (vd `0.7`) để tăng `Precision` khi sợ báo nhầm.",
                  why: "Điều chỉnh quyết định mô hình theo đúng chi phí sai lầm ngoài thực tế.",
                  dataMechanism:
                        "So với ngưỡng mặc định `0.5` (`[0 1 1 1 1 0 0 0]`), hạ ngưỡng xuống `0.3` chỉ chuyển 2 mẫu mấp mé có xác suất `0.31` (mẫu đầu và mẫu cuối) từ `0` sang `1` (`[1 1 1 1 1 0 0 1]`), trong khi các mẫu an toàn `0.19` vẫn giữ `0`.",
                  exampleFromNotebook:
                        'from sklearn.calibration import CalibratedClassifierCV\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, n_features=4, random_state=42)\ncal = CalibratedClassifierCV(DecisionTreeClassifier(max_depth=2, random_state=42), cv=3).fit(X, y)\nprobs = cal.predict_proba(X[:8])[:, 1]\nprint("Calibrated probs:", probs.round(2))\nprint("Threshold 0.5:   ", (probs >= 0.5).astype(int))\nprint("Threshold 0.3:   ", (probs >= 0.3).astype(int))',
                  exampleOutput:
                        "Calibrated probs: [0.31 0.78 0.75 0.53 0.63 0.19 0.19 0.31]\nThreshold 0.5:    [0 1 1 1 1 0 0 0]\nThreshold 0.3:    [1 1 1 1 1 0 0 1]",
                  beginnerGotcha:
                        "Tinh chỉnh ngưỡng `threshold` dựa trên tập `Test` là **rò rỉ dữ liệu** — bắt buộc phải chọn ngưỡng trên tập `Validation` (hoặc OOF CV) rồi mới khóa cố định để chấm lên `Test`!",
                  realWorldLink:
                        "Hiệu chỉnh xác suất và ngưỡng quyết định cho bài toán lệch lớp.",
            },
            {
                  id: "u-6-4-4c",
                  unitCode: "6.4.4c",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Lưu & Nạp lại Mô hình với joblib (dump / load)",
                  signature:
                        'joblib.dump(model, "model.joblib") | model = joblib.load("model.joblib")',
                  meaning: "Huấn luyện mô hình có thể mất hàng phút đến hàng giờ; mỗi lần mở app dự đoán mà phải `.fit()` lại từ đầu là không thực tế. Thư viện **`joblib`** chuyên dụng cho đối tượng chứa mảng NumPy lớn: **`joblib.dump(model, path)`** đóng gói toàn bộ `Pipeline` (cả bộ tiền xử lý `StandardScaler` lẫn mô hình và các thuộc tính `_` đã học) xuống đĩa thành file `.joblib`, và **`joblib.load(path)`** nạp lại nguyên trạng để gọi `.predict()` ngay lập tức.",
                  why: "Tách biệt hoàn toàn pha huấn luyện (offline) và pha suy luận/triển khai sản phẩm.",
                  dataMechanism:
                        "`joblib.dump(pipe, path)` tuần tự hóa trọn bộ `Pipeline(StandardScaler, LogisticRegression)` ra file `model.joblib` (trong ví dụ dùng `tempfile.TemporaryDirectory()` tạo thư mục tạm tự dọn dẹp); `joblib.load(path)` khôi phục nguyên đối tượng `Pipeline` đã fit để dự đoán thẳng đầu vào thô `[[5.5]]`.",
                  exampleFromNotebook:
                        'from pathlib import Path\nimport tempfile, joblib\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\npipe = make_pipeline(StandardScaler(), LogisticRegression()).fit([[0], [1], [5], [6]], [0, 0, 1, 1])\nwith tempfile.TemporaryDirectory() as tmp:\n    path = Path(tmp) / "model.joblib"\n    joblib.dump(pipe, path)\n    loaded = joblib.load(path)\nprint("Loaded pred:", loaded.predict([[5.5]]))',
                  exampleOutput: "Loaded pred: [1]",
                  beginnerGotcha:
                        "Chỉ lưu mô hình cuối mà quên lưu bộ `StandardScaler` / `OneHotEncoder` đi kèm sẽ khiến dữ liệu mới không được chuẩn hóa đúng như lúc học — giải pháp tốt nhất là bọc tất cả vào một `Pipeline` rồi `joblib.dump(pipe, ...)` cả khối.",
                  realWorldLink: "Mở khóa `joblib.dump` (`income` C31).",
            },
            {
                  id: "u-6-4-5",
                  unitCode: "6.4.5",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Kiểm định Giả thuyết Thống kê (p-value, ttest_ind & chi2_contingency)",
                  signature: "stats.ttest_ind(a, b) | stats.chi2_contingency(table)",
                  meaning: 'Khi mô hình A hơn mô hình B `1.5%` trên vài lần chạy, làm sao biết đó là khác biệt thật hay chỉ do dao động ngẫu nhiên? **Kiểm định giả thuyết** đặt giả thuyết rỗng $H_0$ ("không có khác biệt hay liên hệ nào") rồi tính **`p-value`** — xác suất quan sát được kết quả cực đoan ít nhất như mẫu hiện tại nếu $H_0$ và các giả định kiểm định đúng (lưu ý `p-value` **không phải** xác suất $H_0$ đúng). Nếu `p-value` nhỏ hơn ngưỡng chọn trước (thường `0.05`), ta bác bỏ $H_0$. **`ttest_ind(a, b)`** so sánh trung bình 2 nhóm số độc lập (mặc định giả định phương sai bằng nhau; truyền `equal_var=False` để dùng Welch\'s t-test khi phương sai khác nhau); **`chi2_contingency(table)`** kiểm tra xem 2 biến phân loại có liên hệ với nhau không trên bảng tần suất chéo (`pd.crosstab`).',
                  why: "Tránh kết luận vội vàng từ chênh lệch ngẫu nhiên trên cỡ mẫu nhỏ và kiểm định liên hệ giữa các biến phân loại khi khám phá dữ liệu.",
                  dataMechanism:
                        "`ttest_ind` trả về `(t_stat, p_value)`; `chi2_contingency` trả về bộ 4 `(chi2_stat, p_value, dof, expected)`. Trong ví dụ, `t_stat = 7.35` (`p = 0.0018 < 0.05`) và `chi2 = 18.05` (`p = 2.2e-05 < 0.05`) đều bác bỏ $H_0$.",
                  exampleFromNotebook:
                        'from scipy import stats\nt_stat, p_t = stats.ttest_ind([0.81, 0.82, 0.80], [0.75, 0.74, 0.76])\nchi2, p_c, _, _ = stats.chi2_contingency([[30, 10], [10, 30]])\nprint("t:", round(float(t_stat), 2), "p_ttest:", round(float(p_t), 4), "| chi2:", round(float(chi2), 2), "p_chi2:", round(float(p_c), 6))',
                  exampleOutput:
                        "t: 7.35 p_ttest: 0.0018 | chi2: 18.05 p_chi2: 2.2e-05",
                  beginnerGotcha:
                        'Đừng đồng nhất `p < 0.05` với "khác biệt lớn có ích thực tế": với bảng hàng trăm nghìn dòng, một chênh lệch cực nhỏ vô nghĩa ngoài đời cũng cho `p < 1e-10`.',
                  realWorldLink:
                        'Giải thích cơ sở khoa học cho lưu ý *"chênh 1–3% có thể là nhiễu"* (`us` C35) và kiểm định biến phân loại (`income`).',
            },
            {
                  id: "u-6-4-5c",
                  unitCode: "6.4.5c",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Đo Tương quan Tuyến tính vs Đơn điệu (pearsonr vs spearmanr)",
                  signature: "stats.pearsonr(x, y) | stats.spearmanr(x, y)",
                  meaning: "Để đo mức độ đi cùng nhau giữa 2 cột số (hệ số tương quan `r` trong `[-1, 1]`, gần `+1` là cùng tăng, gần `-1` là nghịch chiều, gần `0` là không có xu hướng), `scipy.stats` cung cấp hai phép đo: **`pearsonr`** đo mức độ dữ liệu bám theo một **đường thẳng tuyến tính** (rất nhạy với điểm ngoại lệ); còn **`spearmanr`** đổi các giá trị thành **thứ tự hạng (rank)** trước rồi mới đo tương quan, nên đo được **xu hướng tăng/giảm đơn điệu** (kể cả đường cong) và kháng ngoại lệ rất mạnh.",
                  why: "Chọn đúng hệ số tương quan giúp không bỏ sót mối liên hệ phi tuyến hoặc bị vài điểm ngoại lệ bóp méo kết luận.",
                  dataMechanism:
                        "Cả hai hàm trả về đối tượng kết quả có thể giải nén thành `(r, p_value)`. Trong ví dụ `[1, 2, 3, 4, 100]` vs `[2, 4, 6, 8, 9]`, điểm ngoại lệ `100` kéo `pearsonr` tụt xuống `0.64` (`p = 0.24`, không đủ ý nghĩa tuyến tính), còn `spearmanr` thấy thứ tự hạng tăng khớp hoàn toàn nên đạt `1.0` (`p = 0.0`).",
                  exampleFromNotebook:
                        'from scipy import stats\nx = [1, 2, 3, 4, 100]\ny = [2, 4, 6, 8, 9]\nr_p, p_p = stats.pearsonr(x, y)\nr_s, p_s = stats.spearmanr(x, y)\nprint("Pearson:", round(float(r_p), 2), "p=", round(float(p_p), 3), "| Spearman:", round(float(r_s), 2), "p=", round(float(p_s), 3))',
                  exampleOutput:
                        "Pearson: 0.64 p= 0.24 | Spearman: 1.0 p= 0.0",
                  beginnerGotcha:
                        "**Tương quan cao (`r ≈ 0.9`) không chứng minh quan hệ nhân quả** (hai biến có thể cùng chịu ảnh hưởng bởi một biến thứ 3). Ngoài ra `pearsonr = 0` chỉ có nghĩa là không có quan hệ *đường thẳng*, vẫn có thể có quan hệ chữ U đối xứng.",
                  realWorldLink:
                        "Đo tương quan đặc trưng số khi phân tích dữ liệu (EDA) có điểm ngoại lệ hoặc quan hệ phi tuyến.",
            },
            {
                  id: "u-6-4-5b",
                  unitCode: "6.4.5b",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Phân phối Xác suất với scipy.stats (norm, binom: pdf, cdf, ppf)",
                  signature:
                        "stats.norm(loc=0, scale=1).pdf(0) | .cdf(1.96) | .ppf(0.975) | stats.binom(n=10, p=0.5).pmf(5)",
                  meaning: "Để tính xác suất hay tìm ngưỡng phân vị lý thuyết thay vì đếm thủ công, `scipy.stats` cung cấp các đối tượng phân phối như **`norm`** (phân phối chuẩn hình chuông cho số liên tục với trung bình `loc` và độ lệch chuẩn `scale`) và **`binom`** (phân phối nhị thức đếm số lần thành công trong `n` lần thử độc lập, xác suất mỗi lần là `p`). Cả hai dùng chung bộ phương thức chuẩn: **`.pdf(x)`** / **`.pmf(k)`** (mật độ tại `x` / xác suất tại đúng số nguyên `k`), **`.cdf(x)`** (xác suất tích lũy $P(X \\le x)$), và **`.ppf(q)`** (hàm ngược: cho xác suất tích lũy `q` để tìm lại ngưỡng giá trị $x$).",
                  why: "Tính nhanh khoảng tin cậy, ngưỡng phân vị chuẩn hóa (`z-score`) và kiểm tra xác suất lý thuyết.",
                  dataMechanism:
                        "Với chuẩn tắc `norm(0, 1)`: tại đỉnh `0`, mật độ `.pdf(0) ≈ 0.399`; `.cdf(1.96) ≈ 0.975` (97.5% diện tích nằm bên trái `1.96`), và hàm ngược `.ppf(0.975) ≈ 1.96`. Với `binom(10, 0.5)`: xác suất ra đúng `5` mặt ngửa trong `10` lần tung là `.pmf(5) ≈ 0.246`.",
                  exampleFromNotebook:
                        'from scipy import stats\ndist_n = stats.norm(loc=0, scale=1)\ndist_b = stats.binom(n=10, p=0.5)\nprint("norm pdf(0):", round(float(dist_n.pdf(0)), 3), "cdf(1.96):", round(float(dist_n.cdf(1.96)), 3), "ppf(0.975):", round(float(dist_n.ppf(0.975)), 2))\nprint("binom pmf(5):", round(float(dist_b.pmf(5)), 3))',
                  exampleOutput:
                        "norm pdf(0): 0.399 cdf(1.96): 0.975 ppf(0.975): 1.96\nbinom pmf(5): 0.246",
                  beginnerGotcha:
                        "Phân phối liên tục như `norm` dùng `.pdf()` (**chiều cao hàm mật độ** — có thể lớn hơn `1` vì xác suất là diện tích dưới đường cong, không phải chiều cao tại một điểm!), còn phân phối rời rạc như `binom` mới dùng `.pmf()` (xác suất đúng bằng `k`, luôn nằm trong `[0, 1]`).",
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
                  assesses: ["u-6-1-1"],
                  prompt: "Trong `scikit-learn`, quy ước đặt dấu gạch dưới ở cuối tên thuộc tính (như `mean_`, `classes_`, `best_score_`) biểu thị điều gì?",
                  options: [
                        "Thuộc tính riêng tư cấm người dùng đọc từ bên ngoài lớp",
                        "Thuộc tính chứa giá trị học được sau khi chạy hàm `.fit()`",
                        "Siêu tham số truyền vào lúc khởi tạo lớp với `.fit()`",
                        "Phương thức nội bộ chuẩn bị bị xóa bỏ ở bản cập nhật sau",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Các thuộc tính được sinh ra từ dữ liệu sau khi gọi `.fit()` trong `scikit-learn` theo quy ước kết thúc bằng một dấu `_` (khác với siêu tham số truyền lúc khởi tạo).",
            },
            {
                  id: "q-6-1-1-b",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-1"],
                  assesses: ["u-6-1-1"],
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
                  assesses: ["u-6-1-1b"],
                  prompt: "Hàm nào trong `sklearn.datasets` dùng để **tạo mới dữ liệu giả lập** cho bài toán phân loại với số mẫu và số đặc trưng tùy chỉnh?",
                  options: [
                        "load_iris",
                        "make_classification",
                        "load_wine",
                        "load_digits",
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
                  assesses: ["u-6-1-2"],
                  prompt: "Khi phân loại mức thu nhập `INCOME_CLASS` (tạo ra từ cột thu nhập `PERNP`), điều gì xảy ra nếu quên bỏ cột `PERNP` ra khỏi ma trận đầu vào `X`?",
                  options: [
                        "Tốc độ huấn luyện chậm hơn do dư thêm một cột số thực có giá trị lớn",
                        "Cột `PERNP` tự động bị loại bỏ khi gọi phương thức `.fit(X, y)`",
                        "Điểm kiểm tra tăng cao giả tạo vì mô hình học thẳng từ biến đáp án",
                        "Scikit-learn báo lỗi `ValueError` vì `X` và `y` không được cùng đơn vị",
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
                  assesses: ["u-6-1-2"],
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
                  assesses: ["u-6-1-3b"],
                  prompt: "Trong đoạn code chuẩn hóa dưới đây, thao tác nào gây lỗi **Data Leakage** nghiêm trọng?",
                  codeSnippet:
                        "scaler = StandardScaler()\nX_train_s = scaler.fit_transform(X_train)\nX_test_s = scaler.fit_transform(X_test)",
                  options: [
                        "Khởi tạo `StandardScaler()` mà không truyền tham số trước khi chuẩn hóa",
                        "Chạy `.fit_transform(X_train)` trước khi tách riêng các cột nhãn phân loại",
                        "Truyền `X_train` dưới dạng mảng NumPy 2D thay vì bảng Pandas DataFrame",
                        "Gọi `.fit_transform(X_test)` làm scaler học lại thống kê trên tập test",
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
                  assesses: ["u-6-1-3"],
                  prompt: "Vì sao phải gọi `train_test_split` **trước** khi tính các ngưỡng chia nhóm thu nhập `.quantile(1/3)`?",
                  options: [
                        "Tránh rò rỉ phân bố tập `Test` vào ngưỡng chia nhãn tập `Train`",
                        "Vì hàm `.quantile()` của Pandas không chạy trên cả bảng dữ liệu",
                        "Để `train_test_split` tự động chuyển cột số sang kiểu `int64`",
                        "Vì `stratify=y` chỉ chạy khi chưa có các cột số thực liên tục",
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
                  assesses: ["u-6-1-4"],
                  prompt: "Bộ chuẩn hóa nào bền vững nhất trước các giá trị ngoại lệ (outlier) cực lớn vì sử dụng `median` và khoảng tứ phân vị `IQR`?",
                  options: [
                        "`RobustScaler`",
                        "`StandardScaler`",
                        "`MinMaxScaler`",
                        "`SimpleImputer`",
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
                  assesses: ["u-6-1-4b"],
                  prompt: 'Khi dùng `OneHotEncoder()`, quên truyền tham số `handle_unknown="ignore"` sẽ gây ra lỗi gì khi dự đoán trên tập `Test`?',
                  options: [
                        "Mọi cột dạng chuỗi bị tự động xóa sạch khỏi bảng dữ liệu đầu vào",
                        "Chương trình ném `ValueError` nếu `Test` có nhãn mới chưa gặp ở `Train`",
                        "Mọi dòng lạ ở tập `Test` bị gộp chung thành một cột danh mục duy nhất",
                        "Bộ biến đổi tự động chuyển sang dùng `OrdinalEncoder` để thay thế",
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
                  assesses: ["u-6-1-4c"],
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
                  assesses: ["u-6-1-5"],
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
                  prerequisites: ["u-6-1-5b", "u-6-1-5c"],
                  assesses: ["u-6-1-5c"],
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
                  assesses: ["u-6-2-1b"],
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
                  assesses: ["u-6-2-1b"],
                  prompt: "Điểm khác biệt đặc trưng giữa phạt `L1` (`Lasso`) và phạt `L2` (`Ridge`) trên vector trọng số `w` là gì?",
                  options: [
                        "`L1` làm tăng biên độ mọi trọng số để tối đa hóa độ chính xác",
                        "`L1` đẩy trọng số yếu về đúng `0`; `L2` co đều trọng số gần `0`",
                        "`L2` chỉ chạy cho bài toán phân loại, còn `L1` chỉ dùng hồi quy",
                        "`L1` không có siêu tham số `alpha` để chỉnh độ mạnh hình phạt",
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
                  assesses: ["u-6-2-1"],
                  prompt: "Dù tên có chữ `Regression`, mô hình `LogisticRegression` thực chất giải quyết loại bài toán nào?",
                  options: [
                        "Bài toán Phân loại dự đoán xác suất và nhãn lớp rời rạc",
                        "Bài toán Hồi quy dự đoán giá nhà liên tục không giới hạn",
                        "Bài toán Phân cụm gom nhóm dữ liệu không cần cột nhãn `y`",
                        "Bài toán Học không giám sát chỉ tìm mẫu ngoại lai bất thường",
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
                  prerequisites: ["u-6-2-2b"],
                  assesses: ["u-6-2-2b"],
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
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3", "u-6-2-3d", "u-6-2-3b", "u-6-2-3c"],
                  assesses: ["u-6-2-3", "u-6-2-3d", "u-6-2-3b", "u-6-2-3c"],
                  prompt: "Chọn tất cả phát biểu đúng về `DecisionTree`, `RandomForest`, `SVC` và `Pipeline`:",
                  options: [
                        "`RandomForest` huấn luyện nhiều cây trên các mẫu ngẫu nhiên rồi tổng hợp để giảm phương sai",
                        "Khi fit riêng trên tập train/từng fold CV, `make_pipeline(StandardScaler(), SVC())` tránh rò rỉ dữ liệu tiền xử lý",
                        '`SVC` với `kernel="rbf"` không bị ảnh hưởng khi các cột đặc trưng lệch thang đo `10^5` lần',
                        "`DecisionTree` không giới hạn `max_depth` dễ học vẹt sát từng điểm dữ liệu train",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "`SVC` dựa vào khoảng cách nên nhạy cảm với thang đo (cần scale trước); đặt `StandardScaler` trong `Pipeline` giúp chỉ học thống kê từ phần train khi chạy đánh giá hoặc CV.",
            },
            {
                  id: "q-6-2-3-b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3", "u-6-2-3d", "u-6-2-3c"],
                  assesses: ["u-6-2-3c"],
                  prompt: "Mô hình nào dưới đây dựa vào **khoảng cách / biên hình học** trong không gian đặc trưng nên rất nhạy cảm nếu quên chuẩn hóa thang đo (`StandardScaler`)?",
                  options: [
                        "`DecisionTreeClassifier`",
                        "`RandomForestClassifier`",
                        "`DecisionTreeRegressor`",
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
                  assesses: ["u-6-2-3b"],
                  prompt: "Lợi ích chính của việc ghép `StandardScaler()` và `SVC()` vào cùng một `make_pipeline(...)` là gì?",
                  options: [
                        "Tự động chuyển mọi cột văn bản sang số nguyên không cần mã hóa",
                        "Giúp `SVC` tự động dò lưới siêu tham số mà không cần tạo `Grid`",
                        "Tự động tách biệt `fit_transform` ở train và `transform` ở test",
                        "Loại bỏ hoàn toàn nhu cầu tách dữ liệu thành tập train và tập test",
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
                  prerequisites: ["u-6-2-4", "u-6-2-3d"],
                  assesses: ["u-6-2-3d", "u-6-2-4"],
                  prompt: "Điểm khác biệt kiến trúc giữa `RandomForest` và `GradientBoosting` là gì?",
                  options: [
                        "`RandomForest` xây cây độc lập song song; `GradientBoosting` xây tuần tự sửa pseudo-residual theo độ dốc âm của loss",
                        "`GradientBoosting` chỉ chạy được phân loại nhị phân, còn `RandomForest` chạy đa lớp",
                        "`RandomForest` bắt buộc chuẩn hóa mọi đặc trưng về `[0, 1]` trước khi chia cây",
                        "Mọi cây thành phần trong `GradientBoosting` luôn giữ mặc định `max_depth=None`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`RandomForest` là Bagging (song song giảm variance), còn `GradientBoosting` là Boosting (xây cây tuần tự giảm bias dựa trên pseudo-residual / độ dốc âm của hàm mất mát).",
            },
            {
                  id: "q-6-2-4b-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-2-4c"],
                  assesses: ["u-6-2-4c"],
                  prompt: "Vì sao `StackingClassifier` sử dụng Cross-Validation out-of-fold nội bộ để tạo đầu vào cho `final_estimator`?",
                  options: [
                        "Chuyển toàn bộ các nhãn lớp đầu vào thành các số âm liên tiếp",
                        "Cho `final_estimator` học trên dự đoán out-of-fold, tránh overfit",
                        "Bắt buộc `final_estimator` chỉ nhận các đặc trưng chưa chuẩn hóa",
                        "Giảm số lượng mô hình nền xuống còn đúng 1 mô hình duy nhất",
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
                  assesses: ["u-6-3-1"],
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
                  assesses: ["u-6-3-2"],
                  prompt: "Trong kết quả trả về từ `DBSCAN(...).fit_predict(X)`, giá trị nhãn `-1` biểu thị điều gì?",
                  options: [
                        "Nhóm đặc biệt chứa các dòng có giá trị bị thiếu `NaN`",
                        "Cụm lớn nhất tìm thấy trong toàn bộ tập dữ liệu",
                        "Các điểm cô lập không đủ mật độ được gán nhãn nhiễu",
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
                  assesses: ["u-6-3-2b"],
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
                  assesses: ["u-6-3-3b"],
                  prompt: "Cách sử dụng nào dưới đây là **sai nguyên tắc** đối với `t-SNE`?",
                  options: [
                        "Chiếu dữ liệu nhiều chiều xuống 2D để quan sát cụm điểm gần nhau",
                        "Kiểm tra trực quan xem các điểm cùng nhãn có tụ gần nhau hay không",
                        "Vẽ biểu đồ phân tán 2D nhằm khảo sát mức độ tách cụm cục bộ",
                        "Dùng `TSNE` trong `Pipeline` để gọi `.transform(X_test)` khi suy luận",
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
                  assesses: ["u-6-3-3", "u-6-3-3b"],
                  prompt: "Khi cần giảm chiều trên ma trận thưa (chứa nhiều số `0`, như bảng đếm từ văn bản) hoặc chỉ muốn vẽ trực quan 2D cụm lân cận, cặp lựa chọn tương ứng là gì?",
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
                  assesses: ["u-6-3-4"],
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
                  assesses: ["u-6-4-1"],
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
                  assesses: ["u-6-4-1b"],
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
                  assesses: ["u-6-4-2"],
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
                  assesses: ["u-6-4-3"],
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
                  questionType: "confusable",
                  prerequisites: ["u-6-4-3"],
                  assesses: ["u-6-4-3"],
                  prompt: "So với `MAE`, vì sao `RMSE` nhạy cảm hơn nhiều khi tập test có vài mẫu dự đoán sai lệch cực lớn?",
                  options: [
                        "Vì `RMSE` bình phương từng sai số trước khi lấy trung bình và khai căn",
                        "Vì `RMSE` luôn cộng thêm giá trị tuyệt đối lớn nhất vào tổng sai số",
                        "Vì `RMSE` bỏ qua toàn bộ các sai số nhỏ hơn `1.0` khi đánh giá",
                        "Vì `RMSE` chỉ tính trên 10% mẫu có sai số lớn nhất trong tập test",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Do bình phương sai số `(y - y_hat)^2` trước khi tính trung bình và lấy căn bậc hai, một sai lệch lớn bị khuếch đại mạnh trên `RMSE` so với `MAE`.",
            },
            {
                  id: "q-6-4-4-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-4b"],
                  assesses: ["u-6-4-4b"],
                  prompt: "Để tăng `Recall` cho lớp bệnh hiếm (chỉ có 2% mẫu dương) bằng cách hạ ngưỡng từ `0.5` xuống `0.25`, ta cần tìm ngưỡng này trên tập nào?",
                  options: [
                        "Chọn ngẫu nhiên giá trị `0.25` cố định mà không cần đánh giá độ đo nào",
                        "Chỉ tìm trên tập `Train` nơi mô hình thường cho xác suất dự đoán sát `1.0`",
                        "Tìm trực tiếp trên tập `Test` sau khi đã huấn luyện xong mô hình cuối cùng",
                        "Tìm trên tập `Validation` hoặc kiểm chứng chéo trước khi áp lên `Test`",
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
                  prerequisites: ["u-6-4-4e", "u-6-4-4"],
                  assesses: ["u-6-4-4"],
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
                  prerequisites: ["u-6-4-5c"],
                  assesses: ["u-6-4-5c"],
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
                  assesses: ["u-6-4-5b"],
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
            {
                  id: "q-6-1-2b-a",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-2", "u-6-1-2b"],
                  assesses: ["u-6-1-2b"],
                  prompt: "Vì sao nên huấn luyện `DummyClassifier(strategy=\"most_frequent\")` trước khi đánh giá một mô hình phân loại phức tạp trên tập dữ liệu mất cân bằng lớp?",
                  options: [
                        "Để tăng tốc độ hội tụ của `GradientBoostingClassifier` ở bước sau",
                        "Để thiết lập điểm sàn tối thiểu của một quy tắc đoán mù không dùng đặc trưng `X`",
                        "Để tự động điền giá trị thiếu trong cột phân loại thay cho `SimpleImputer`",
                        "Để loại bỏ các cột dư thừa có tương quan thấp với nhãn `y`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`DummyClassifier` luôn đoán theo quy tắc đơn giản (như lớp phổ biến nhất) mà không học từ `X`, giúp làm mốc đối chiếu tối thiểu để kiểm chứng mô hình chính có thật sự hữu ích hay không.",
            },
            {
                  id: "q-6-1-3b-mf",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-3b"],
                  assesses: ["u-6-1-3b"],
                  prompt: "Khi cột phân loại kiểu chữ (như `\"HN\"`, `\"HCM\"`, `NaN`) có ô thiếu trong Pipeline Scikit-learn, cấu hình `SimpleImputer` nào hợp lệ?",
                  options: [
                        '`SimpleImputer(strategy="mean")`',
                        '`SimpleImputer(strategy="median")`',
                        '`SimpleImputer(strategy="most_frequent")`',
                        '`StandardScaler(strategy="most_frequent")`',
                  ],
                  correctIndex: 2,
                  explanation:
                        '`strategy="mean"` và `"median"` chỉ áp dụng cho dữ liệu số; `strategy="most_frequent"` điền giá trị xuất hiện nhiều nhất nên dùng được cho cả cột chữ/phân loại.',
            },
            {
                  id: "q-6-1-4d-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-4", "u-6-1-4d"],
                  assesses: ["u-6-1-4d"],
                  prompt: "Vì sao nên đặt `StandardScaler` trước `KNNImputer` trên bảng gồm cột tuổi `[20..60]` và cột thu nhập `[1e7..9e7]`?",
                  options: [
                        "Vì `KNNImputer` không nhận mảng `ndarray`, bắt buộc `StandardScaler` đổi sang `list`",
                        "Vì `KNNImputer` đo khoảng cách Euclidean giữa các dòng nên cột biên độ lớn sẽ chi phối việc chọn hàng xóm",
                        "Vì `StandardScaler` tự điền `NaN` bằng `0` trước khi `KNNImputer` chạy",
                        "Vì nếu không chuẩn hóa thì `.inverse_transform()` của `KNNImputer` sẽ lỗi cú pháp",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`KNNImputer` tìm `n_neighbors` dòng gần nhất dựa trên khoảng cách Euclidean; chuẩn hóa về cùng thang đo bằng `StandardScaler` trước giúp mọi cột đóng góp công bằng khi tìm láng giềng.",
            },
            {
                  id: "q-6-2-4-hgb",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3b", "u-6-2-4", "u-6-4-2"],
                  assesses: ["u-6-2-4", "u-6-4-2"],
                  prompt: "Khi bọc `Pipeline([(\"sc\", StandardScaler()), (\"hgb\", HistGradientBoostingClassifier())])` vào `GridSearchCV`, điều gì đúng?",
                  options: [
                        "Tên siêu tham số trong lưới tìm kiếm phải đặt theo dạng `\"hgb__max_iter\"`",
                        "`HistGradientBoostingClassifier` luôn báo lỗi ngay nếu tập `X` chứa giá trị `NaN`",
                        "Tên siêu tham số trong lưới tìm kiếm viết trực tiếp là `\"max_iter\"` không cần tiền tố",
                        "`GridSearchCV` bỏ qua bước `sc` và chỉ gọi `.fit()` trên bước cuối của `Pipeline`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`GridSearchCV` trên `Pipeline` dùng cú pháp `ten_buoc__ten_tham_so` (2 dấu gạch dưới, vd `\"hgb__max_iter\"`). Đồng thời `HistGradientBoostingClassifier` hỗ trợ `NaN` tự nhiên.",
            },
            {
                  id: "q-6-3-1b-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-3-1b"],
                  assesses: ["u-6-3-1b"],
                  prompt: "Ý nghĩa của chỉ số `silhouette_score(X, labels)` gần `+1` so với gần `0` hoặc âm khi đánh giá phân cụm K-Means là gì?",
                  options: [
                        "Gần `+1` nghĩa là các cụm tách biệt rõ và các điểm bám sát tâm cụm mình; gần `0` là cụm chồng lấn",
                        "Gần `0` là kết quả phân cụm hoàn hảo nhất vì tổng khoảng cách nội cụm bằng `0`",
                        "`silhouette_score` âm cho thấy dữ liệu có độ phân tách tuyến tính tuyệt đối",
                        "Chỉ số này càng lớn hơn `100` thì số cụm `k` được chọn càng chính xác",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`silhouette_score` nằm trong `[-1, 1]`: càng gần `+1` nghĩa là điểm nằm gần các điểm cùng cụm và xa các cụm khác; gần `0` là cụm bị chồng lấn; âm là có điểm bị gán nhầm cụm.",
            },
            {
                  id: "q-6-4-1c-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3b", "u-6-4-1c"],
                  assesses: ["u-6-4-1c"],
                  prompt: "Khác biệt chính giữa `cross_val_score` và `cross_validate` trong `sklearn.model_selection` là gì?",
                  options: [
                        "`cross_val_score` trả về mảng điểm 1D; `cross_validate` trả về `dict` gồm `test_score`, `fit_time`, `score_time` (và `train_score` nếu bật)",
                        "`cross_val_score` tự chống rò rỉ dữ liệu ngay cả khi scaler nằm ngoài `Pipeline`",
                        "`cross_validate` chỉ chạy được với bài toán hồi quy và không hỗ trợ `scoring=`",
                        "`cross_val_score` chạy thêm 1 lượt refit cuối và trả về thuộc tính `.best_estimator_`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`cross_val_score` trả về duy nhất mảng `k` điểm test của từng fold; `cross_validate` trả `dict` chứa thời gian `fit_time`/`score_time`, `test_score` và tùy chọn `train_score` (`return_train_score=True`).",
            },
            {
                  id: "q-6-1-5b-kbest",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-3", "u-6-1-5b"],
                  assesses: ["u-6-1-5b"],
                  prompt: "Khi dùng `SelectKBest(score_func=f_classif, k=2)` để giữ lại 2 cột liên hệ mạnh nhất với `y`, vì sao phải gọi `.fit(X_tr, y_tr)` sau `train_test_split`?",
                  options: [
                        "Vì `SelectKBest` chỉ hỗ trợ biến mục tiêu `y` của tập Train sau chuẩn hóa `StandardScaler`",
                        "Để tránh rò rỉ thông tin nhãn `y` của tập Test vào quyết định chọn cột",
                        "Vì nếu gọi `.fit(X, y)` trước khi chia tập, `k` tự động đổi thành toàn bộ số cột ban đầu",
                        "Vì `.transform(X_te)` không hoạt động nếu bộ chọn được fit trên dữ liệu có kích thước lớn hơn `100`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`SelectKBest` chấm điểm thống kê từng cột với nhãn `y`; nếu `.fit` trên toàn bộ dữ liệu trước khi chia tập sẽ gây data leakage từ `y_te`.",
            },
            {
                  id: "q-6-4-4e-a",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-4e"],
                  assesses: ["u-6-4-4e"],
                  prompt: "Gọi `f1_score(y_true, y_pred)` trên bài toán phân loại `5` lớp mà không truyền `average=` sẽ gặp lỗi gì?",
                  options: [
                        "`KeyError` vì thiếu `accuracy_score` làm mốc so sánh nền",
                        "`ValueError: Target is multiclass but average='binary'`",
                        "Hàm tự chuyển ngầm sang `precision_score` của lớp có chỉ số `0`",
                        "`ZeroDivisionError` bất kể mô hình có dự đoán đúng lớp nào hay không",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`precision_score`, `recall_score` và `f1_score` mặc định `average=\"binary\"`; với bài toán đa lớp (≥ 3 lớp) phải chỉ định `average=\"macro\"` hoặc `\"weighted\"`.",
            },
            {
                  id: "q-6-1-2b-reg",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-2b"],
                  assesses: ["u-6-1-2b"],
                  prompt: "Để lập mốc chuẩn (baseline) cho bài toán **hồi quy** dự đoán giá nhà liên tục bằng giá trị trung vị của tập Train, nên dùng lớp nào?",
                  options: [
                        '`DummyClassifier(strategy="most_frequent")` chạy trực tiếp trên nhãn giá nhà liên tục',
                        '`DummyRegressor(strategy="median")`',
                        '`StandardScaler()` bọc bên ngoài mô hình `LogisticRegression` cho nhãn số thực',
                        '`PCA(n_components=1)` thay thế toàn bộ bước huấn luyện mô hình dự đoán cơ bản',
                  ],
                  correctIndex: 1,
                  explanation:
                        "`DummyRegressor(strategy=\"median\")` dự đoán mọi mẫu bằng trung vị tập Train, tạo mốc tối thiểu cho bài toán hồi quy (tương ứng `DummyClassifier` cho phân loại).",
            },
            {
                  id: "q-6-2-3d-perm",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3d"],
                  assesses: ["u-6-2-3d"],
                  prompt: "Vì sao nên dùng `permutation_importance` trên tập `Validation`/`Test` thay vì chỉ đọc `.feature_importances_` có sẵn từ `RandomForest`?",
                  options: [
                        "Vì `RandomForest` không có thuộc tính `.feature_importances_` sau khi gọi `.fit()`",
                        "Vì `.feature_importances_` thiên vị cột có nhiều giá trị phân biệt và đo trên Train",
                        "Vì `permutation_importance` tự động loại bỏ các cột tương quan cao khỏi bảng dữ liệu gốc",
                        "Vì `permutation_importance` tăng tốc độ dự đoán của mô hình lên gấp 10 lần khi triển khai",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`permutation_importance` xáo trộn từng cột trên tập đánh giá để đo mức sụt giảm điểm thật sự, tránh thiên lệch impurity-based trên tập Train.",
            },
            {
                  id: "q-6-4-4-disp",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4"],
                  assesses: ["u-6-4-4"],
                  prompt: "Cách chuẩn của `sklearn.metrics` để vẽ trực quan Ma trận nhầm lẫn từ mô hình đã fit (hoặc từ `y_true, y_pred`) lên `Axes` Matplotlib là gì?",
                  options: [
                        "Gọi `sns.countplot(x=y_true, y=y_pred)` trực tiếp trên danh sách nhãn nguyên",
                        "Dùng `ConfusionMatrixDisplay.from_estimator(clf, X_te, y_te)` hoặc `.from_predictions(y_te, y_pred)`",
                        "Gọi `plt.hist(confusion_matrix(y_te, y_pred), bins=10)` để gom thành cột tần suất",
                        "Truyền thẳng `classification_report(y_te, y_pred)` dạng chuỗi văn bản vào `ax.imshow`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`ConfusionMatrixDisplay.from_estimator` và `.from_predictions` tính ma trận nhầm lẫn và vẽ thành biểu đồ nhiệt chuẩn kèm nhãn lớp lên Matplotlib.",
            },
            {
                  id: "q-6-4-3-read",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-3b", "u-6-4-3"],
                  assesses: ["u-6-2-3b", "u-6-4-3"],
                  prompt: "Đọc đoạn pipeline tiền xử lý kết hợp `GridSearchCV` bên dưới. Kết quả in ra và lý do chọn cú pháp `clf__C` là gì?",
                  codeSnippet:
                        'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nX, y = make_classification(n_samples=80, n_features=4, random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)\npipe = Pipeline([("scaler", StandardScaler()), ("clf", LogisticRegression())])\ngs = GridSearchCV(pipe, param_grid={"clf__C": [0.1, 1.0, 10.0]}, cv=3)\ngs.fit(X_tr, y_tr)\nprint(sorted(gs.best_params_.keys()), X_te.shape[0])',
                  options: [
                        "`['clf__C'] 20`; dấu `__` trỏ vào tham số `C` của bước `\"clf\"`",
                        "`['C'] 60`; `GridSearchCV` luôn chỉ trả về tên tham số gốc không kèm tiền tố bước",
                        "Lỗi `ValueError` vì `StandardScaler` không được phép đặt trong `GridSearchCV`",
                        "`['clf__C'] 80`; `GridSearchCV` tự động gộp lại cả `X_tr` và `X_te` thành một tập",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`80 * 0.25 = 20` mẫu test; `Pipeline` đặt tên bước là `\"clf\"` nên `GridSearchCV` truy cập siêu tham số `C` bằng cú pháp `\"clf__C\"` (gạch dưới kép), giúp fitting `StandardScaler` tách biệt trong từng fold CV.",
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
                  assesses: ["u-6-1-1"],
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
                  assesses: ["u-6-1-1b"],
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
                  assesses: ["u-6-1-2"],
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
                  assesses: ["u-6-1-3", "u-6-1-3b"],
                  prompt: "Chia chỉ số dòng thành tập train và test sao cho giữ đúng tỷ lệ nhãn `y`, sau đó áp dụng chuẩn hóa lên tập test bằng `scaler` đã fit:",
                  codeTemplate:
                        "# Đã có sẵn bộ chỉ số idx, tập test X_te và scaler đã fit trên train\ntr, te = train_test_split(idx, test_size=0.3, ___BLANK___=y, random_state=42)\nX_te_s = scaler.___BLANK___(X_te)",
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
                  assesses: ["u-6-1-4c"],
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
                        "`include_bias=False` bỏ cột hằng số `1` vì mô hình tuyến tính đã tự quản lý hằng số chặn riêng.",
            },
            {
                  id: "fb-6-1-5",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-5"],
                  assesses: ["u-6-1-5"],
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
                  assesses: ["u-6-2-1b"],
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
                  assesses: ["u-6-2-2"],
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
                  assesses: ["u-6-2-3b"],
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
                  cellIndex: 39,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3"],
                  assesses: ["u-6-2-3"],
                  prompt: "Vẽ sơ đồ cây quyết định `dt_model` với độ sâu tối đa `3` và tô màu theo lớp:",
                  codeTemplate:
                        "from sklearn.tree import ___BLANK___\n___BLANK___(dt_model, max_depth=3, filled=True)",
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
                  assesses: ["u-6-2-3b"],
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
                  assesses: ["u-6-2-4b"],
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
                  prerequisites: ["u-6-3-1", "u-6-3-1b"],
                  assesses: ["u-6-3-1"],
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
                  assesses: ["u-6-3-2"],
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
                  assesses: ["u-6-3-3"],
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
                  assesses: ["u-6-3-4"],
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
                  assesses: ["u-6-4-1"],
                  prompt: "Chia `5` fold kiểm chứng chéo có xáo trộn và cố giữ tỷ lệ 3 mức thu nhập gần giống nhau giữa các fold:",
                  codeTemplate:
                        "cv_splitter = ___BLANK___(n_splits=5, shuffle=True, random_state=42)",
                  answer: "StratifiedKFold",
                  choices: [
                        "StratifiedKFold",
                        "KFold",
                        "GroupKFold",
                        "GridSearchCV",
                  ],
                  hint: "Bộ chia CV cố giữ phân bố tỷ lệ các lớp gần giống nhau qua từng fold.",
                  explanation:
                        "`StratifiedKFold` cố gắng giữ tỷ lệ từng lớp mục tiêu gần giống nhau ở các fold (không lệch phân bố dù tổng số mẫu không chia hết).",
            },
            {
                  id: "fb-6-4-2",
                  notebookId: "income_prediction",
                  cellIndex: 29,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-2"],
                  assesses: ["u-6-4-2"],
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
                  assesses: ["u-6-4-3"],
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
                  assesses: ["u-6-4-4", "u-6-4-4c"],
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
                  assesses: ["u-6-4-4b"],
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
                        "CalibrationDisplay",
                        "IsotonicRegression",
                        "LogisticRegression",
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
                  prerequisites: ["u-6-4-4d"],
                  assesses: ["u-6-4-4d"],
                  prompt: "Tính điểm `ROC-AUC` trên bài toán phân loại nhị phân từ xác suất dự đoán lớp dương `y_prob`:",
                  codeTemplate:
                        "from sklearn.metrics import ___BLANK___\nauc = ___BLANK___(y_true, y_prob)",
                  answer: "roc_auc_score",
                  blanks: [
                        {
                              id: "b1",
                              answer: "roc_auc_score",
                              hint: "Tên hàm tính diện tích dưới đường cong ROC trong sklearn.metrics",
                        },
                        {
                              id: "b2",
                              answer: "roc_auc_score",
                              hint: "Gọi hàm vừa import với nhãn thật và xác suất dự đoán",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "roc_auc_score",
                        "accuracy_score",
                        "f1_score",
                        "classification_report",
                  ],
                  hint: "Hàm trong `sklearn.metrics` đo chất lượng phân tách theo mọi ngưỡng xác suất.",
                  explanation:
                        "`roc_auc_score(y_true, y_prob)` nhận xác suất dự đoán (không dùng nhãn cứng `0/1`) để đánh giá khả năng phân tách hai lớp.",
            },
            {
                  id: "fb-6-4-5",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-5"],
                  assesses: ["u-6-4-5"],
                  prompt: "Chạy kiểm định Chi-bình phương trên bảng chéo hai biến phân loại `SEX` và `INCOME` từ bảng `df`:",
                  codeTemplate:
                        'from scipy import stats\n# Giả sử df có cột "SEX" và "INCOME"\nct = pd.crosstab(df["SEX"], df["INCOME"])\nstat, p_val, _, _ = stats.___BLANK___(ct)',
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
            {
                  id: "fb-6-1-4d",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-4d"],
                  assesses: ["u-6-1-4d"],
                  prompt: "Khởi tạo bộ điền khuyết dựa trên `3` hàng xóm gần nhất sau khi dữ liệu đã được chuẩn hóa thang đo:",
                  codeTemplate: "imp = ___BLANK___(n_neighbors=3)",
                  answer: "KNNImputer",
                  choices: [
                        "KNNImputer",
                        "SimpleImputer",
                        "StandardScaler",
                        "OneHotEncoder",
                  ],
                  hint: "Tên lớp điền khuyết theo láng giềng trong `sklearn.impute`.",
                  explanation:
                        "`KNNImputer(n_neighbors=3)` tìm 3 dòng láng giềng gần nhất trên các cột không thiếu để lấy trung bình điền vào ô `NaN`.",
            },
            {
                  id: "fb-6-4-1c",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-1c"],
                  assesses: ["u-6-4-1c"],
                  prompt: "Chạy đánh giá Cross-Validation `5` fold tự động cho `pipe` theo thước đo accuracy:",
                  codeTemplate:
                        'scores = ___BLANK___(pipe, X, y, cv=5, scoring="accuracy")',
                  answer: "cross_val_score",
                  choices: [
                        "cross_val_score",
                        "GridSearchCV",
                        "StratifiedKFold",
                        "learning_curve",
                  ],
                  hint: "Hàm trong `sklearn.model_selection` trả về mảng điểm số trên k fold.",
                  explanation:
                        "`cross_val_score(pipe, X, y, cv=5, scoring=\"accuracy\")` chạy 5 fold trên `Pipeline` để tránh rò rỉ dữ liệu và trả mảng điểm kiểm chứng.",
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
                  assesses: ["u-6-1-3", "u-6-1-3b"],
                  prompt: "Sắp xếp 4 bước sau theo đúng thứ tự chống Data Leakage khi chuẩn hóa và đánh giá mô hình:",
                  correctLines: [
                        "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)",
                        "scaler = StandardScaler()",
                        "X_train_scaled = scaler.fit_transform(X_train)",
                        "X_test_scaled = scaler.transform(X_test)",
                  ],
                  acceptedLineOrders: [
                        [
                              "scaler = StandardScaler()",
                              "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)",
                              "X_train_scaled = scaler.fit_transform(X_train)",
                              "X_test_scaled = scaler.transform(X_test)",
                        ],
                  ],
                  hint: "Phải có `X_train`/`X_test` và `scaler` trước khi `fit_transform(X_train)`, rồi mới `transform(X_test)`.",
                  explanation:
                        "Phải tách `train`/`test` trước rồi mới `fit_transform` duy nhất trên `train` và áp lại `.transform` lên `test`.",
            },
      ],
};
