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
                  title: "Dữ liệu ML có giám sát, Chia tập & Giao thức Scikit-learn",
                  subtitle: "X/y và bộ dữ liệu mẫu; Train/Validation/Test; Estimator, Transformer, fit/predict, SimpleImputer và baseline.",
                  difficulty: "basic",
            },
            {
                  groupCode: "6.1b",
                  title: "Tiền xử lý Dữ liệu: Scalers & Encoders",
                  subtitle: "Standard/MinMax/RobustScaler, OrdinalEncoder và OneHotEncoder; KNNImputer và feature engineering là phần mở rộng.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.2",
                  title: "Mô hình Có giám sát & Thước đo Đánh giá",
                  subtitle: "Linear/LogisticRegression, regularization, DecisionTree, RandomForest, SVC, hồi quy và chỉ số phân loại.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.2b",
                  title: "Pipeline, ColumnTransformer & Mô hình Mở rộng",
                  subtitle: "Pipeline/ColumnTransformer là cốt lõi; [Mở rộng] feature selection, Gradient Boosting và ensemble.",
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
                  title: "Cross-Validation, Chẩn đoán & Tìm Siêu tham số",
                  subtitle: "KFold/Stratified/GroupKFold, learning/validation_curve, GridSearchCV và RandomizedSearchCV.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "6.4b",
                  title: "Calibration, Lưu Mô hình & Thống kê Mở rộng",
                  subtitle: "joblib; [Mở rộng] calibration/threshold, kiểm định giả thuyết, tương quan và phân phối scipy.stats.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-6-1-2",
                  unitCode: "6.1.1",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Supervised Learning (Regression vs Classification), Features (X) & Target (y)",
                  signature:
                        "X: (N, D) features | y: (N,) continuous (Regression) vs discrete labels (Classification)",
                  meaning: "• Học có giám sát học từ ví dụ gồm đầu vào `X` (các cột đặc trưng) và đáp án tương ứng `y` (target).\n• Mỗi dòng của `X` khớp với một phần tử trong `y`; `X` thường có dạng `(số_mẫu, số_cột)`, còn `y` là vector 1D.\n• Dự đoán số liên tục là hồi quy; dự đoán nhãn rời rạc là phân loại. Không đưa cột tạo ra `y` vào `X`, nếu không mô hình có thể nhìn thấy đáp án (target leakage).",
                  why: "Xác định đúng `y` là số liên tục hay nhãn rời rạc quyết định trực tiếp việc chọn mô hình và thước đo đánh giá — dùng nhầm thước đo phân loại cho bài hồi quy sẽ vô nghĩa.",
                  dataMechanism:
                        "Tách bảng gốc thành ma trận đặc trưng `X` shape `(N, num_features)` (2D) và vector đáp án `y` shape `(N,)` (1D).",
                  exampleFromNotebook:
                        'import numpy as np\nX = np.array([[25, 40], [45, 50], [32, 38]])  # 3 người, 2 cột: tuổi & giờ làm\ny_reg = np.array([35000.0, 95000.0, 52000.0])  # Regression: số tiền liên tục\ny_cls = np.array([0, 2, 1])                    # Classification: 3 nhóm rời rạc\nprint("X:", X.shape, "| y_reg:", y_reg.dtype, "| y_cls:", y_cls.dtype)',
                  exampleOutput: "X: (3, 2) | y_reg: float64 | y_cls: int64",
                  beginnerGotcha:
                        "Mỗi dòng `X` phải giữ đúng cặp với đáp án cùng vị trí trong `y`; xáo trộn một bên riêng lẻ làm hỏng dữ liệu học.",
                  realWorldLink:
                        "Cấu trúc đặc trưng và nhãn xuất hiện khi phân loại mức thu nhập và khi phân loại các lớp âm thanh.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [26] },
                        { nbId: "urbansound8k_cnn", cells: [19] },
                  ],
            },
            {
                  id: "u-6-1-1b",
                  unitCode: "6.1.2",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Dữ liệu mẫu sklearn.datasets (load_* vs make_*)",
                  signature:
                        "load_iris(return_X_y=True) | make_classification(...) | make_regression(..., noise=...) | make_blobs(..., cluster_std=...)",
                  meaning: "• `load_*` nạp bộ dữ liệu mẫu có sẵn; `make_*` tạo dữ liệu giả lập theo kích thước và quy luật đã chọn.\n• Các hàm thường trả về đặc trưng `X` và nhãn `y`, sẵn sàng cho thử nghiệm.\n• `random_state` cố định cách sinh dữ liệu để kết quả có thể lặp lại.",
                  why: "Giúp kiểm chứng nhanh thuật toán trên dữ liệu sạch, biết trước quy luật trước khi áp dụng lên dữ liệu thật phức tạp.",
                  dataMechanism:
                        "`load_iris(return_X_y=True)` trả về ngay cặp `(X, y)` của 150 bông hoa (4 đặc trưng); `make_classification(n_samples=60, n_features=4)` sinh mảng `X` `(60, 4)` và `y` `(60,)`; `make_regression(..., noise=0.5)` sinh nhãn số thực có nhiễu; `make_blobs(n_samples=60, centers=3, cluster_std=0.8)` sinh 3 cụm 2D và nhãn cụm `0, 1, 2`.",
                  exampleFromNotebook:
                        'from sklearn.datasets import load_iris, make_classification, make_regression, make_blobs\nX_real, y_real = load_iris(return_X_y=True)\nX_cls, y_cls = make_classification(n_samples=60, n_features=4, random_state=42)\nX_reg, y_reg = make_regression(n_samples=60, n_features=3, noise=0.5, random_state=42)\nX_blob, y_blob = make_blobs(n_samples=60, centers=3, cluster_std=0.8, random_state=42)\nprint("iris:", X_real.shape, y_real.shape, "| cls:", X_cls.shape, y_cls.shape)\nprint("reg:", X_reg.shape, round(float(y_reg.std()), 2), "| blobs:", X_blob.shape, len(set(y_blob)))',
                  exampleOutput:
                        "iris: (150, 4) (150,) | cls: (60, 4) (60,)\nreg: (60, 3) 73.04 | blobs: (60, 2) 3",
                  beginnerGotcha:
                        "Quên `random_state` khiến bộ dữ liệu giả lập thay đổi giữa các lần chạy; `load_iris()` không trả trực tiếp `(X, y)` nếu thiếu `return_X_y=True`.",
                  realWorldLink:
                        "Dùng tạo dữ liệu giả lập kiểm thử nhanh mô hình phân loại, hồi quy và phân cụm.",
                  tier: "core",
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
                  meaning: "• Tách `Train` để học, `Validation` để chọn cấu hình và `Test` để đánh giá cuối cùng trên dữ liệu chưa dùng.\n• `train_test_split` chia cặp `X`/`y`; `stratify=y` cố giữ tỷ lệ nhãn gần nhau giữa các phần.\n• Data leakage là đưa thông tin từ tập đánh giá vào bước học hoặc chuẩn bị dữ liệu; hãy chia trước khi tính thống kê/ngưỡng từ dữ liệu.",
                  why: "Bảo đảm điểm đánh giá trên tập `Test` phản ánh trung thực năng lực mô hình khi gặp dữ liệu mới ngoài đời.",
                  dataMechanism:
                        "Với 20 dòng và tỷ lệ nhãn 3:1, tách test 20% trước rồi lấy 25% phần còn lại làm validation cho kết quả 12/4/4 dòng; `stratify` giữ gần tỷ lệ 3:1 ở mỗi phần (`np.unique(..., return_counts=True)[1]` đếm số mẫu mỗi lớp).",
                  exampleFromNotebook:
                        'from sklearn.model_selection import train_test_split\nimport numpy as np\nX = np.arange(40).reshape(20, 2)\ny = np.array([0] * 15 + [1] * 5)  # 75% lớp 0, 25% lớp 1 (tỷ lệ 3:1)\nX_train_val, X_test, y_train_val, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\nX_train, X_val, y_train, y_val = train_test_split(X_train_val, y_train_val, test_size=0.25, stratify=y_train_val, random_state=42)\nprint("Train:", X_train.shape, np.unique(y_train, return_counts=True)[1], "| Val:", X_val.shape, np.unique(y_val, return_counts=True)[1], "| Test:", X_test.shape, np.unique(y_test, return_counts=True)[1])',
                  exampleOutput:
                        "Train: (12, 2) [9 3] | Val: (4, 2) [3 1] | Test: (4, 2) [3 1]",
                  beginnerGotcha:
                        "Không tính thống kê dùng để biến đổi dữ liệu trên cả bảng rồi mới chia; tập Test phải được giữ kín cho đến lúc đánh giá cuối.",
                  realWorldLink:
                        "Quy trình tạo nhãn thu nhập bắt đầu bằng việc chia chỉ số dòng trước khi tính các ngưỡng.",
                  tier: "core",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [26] }],
            },
            {
                  id: "u-6-1-1",
                  unitCode: "6.1.4",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Giao thức Estimator trong Scikit-learn (fit, transform, predict)",
                  signature:
                        "est.fit(X, y) | trans.transform(X) | clf.predict(X) | fit_transform(X_train)",
                  meaning: "• Estimator là đối tượng học quy luật từ dữ liệu qua `.fit()`; đầu vào thường là `X` và, với học có giám sát, thêm nhãn `y`.\n• Transformer học phép biến đổi rồi dùng `.transform()`; Predictor dùng `.predict()` để tạo dự đoán.\n• `.fit_transform()` gộp học và biến đổi trên dữ liệu huấn luyện; dấu `_` cuối tên thuộc tính thường đánh dấu giá trị được học sau `.fit()`.",
                  advancedNote:
                        "Các nhóm đối tượng có thể hỗ trợ những phương thức khác nhau; hãy kiểm tra tài liệu của estimator cụ thể thay vì mặc định mọi lớp đều có `.predict_proba()` hoặc `.score()`.",
                  why: "Nắm quy ước API thống nhất giúp bạn dùng cùng khung gọi `.fit()` / `.predict()` với nhiều kiểu estimator khác nhau.",
                  dataMechanism:
                        "Trong ví dụ, một estimator đồ chơi học trung bình nhãn trong `.fit()` rồi lặp lại giá trị đó cho mỗi dòng `.predict()`. `.fit()` trả về chính đối tượng để có thể nối lời gọi; thuộc tính `mean_` được tạo từ dữ liệu lúc học.",
                  exampleFromNotebook:
                        "class MeanEstimator:\n    def fit(self, X, y):\n        self.mean_ = sum(y) / len(y)\n        return self\n    def predict(self, X):\n        return [self.mean_] * len(X)\nmodel = MeanEstimator().fit([[1], [2], [3]], [10, 20, 30])\nprint(model.predict([[4], [5]]), model.mean_)",
                  exampleOutput: "[20.0, 20.0] 20.0",
                  beginnerGotcha:
                        "Không gọi `.fit()` trước khi dùng `.predict()` hoặc đọc thuộc tính học được; lúc đó mô hình chưa có quy luật từ dữ liệu.",
                  realWorldLink:
                        "Dùng chung một giao thức giúp chuyển giữa các bộ biến đổi và mô hình dự đoán trong Scikit-learn.",
                  tier: "core",
            },
            {
                  id: "u-6-1-3b",
                  unitCode: "6.1.5",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Transformer: fit_transform trên Train và transform trên dữ liệu đánh giá (StandardScaler)",
                  signature:
                        "scaler.fit_transform(X_train) | scaler.transform(X_test)",
                  meaning: "• Transformer học thông tin cần thiết từ dữ liệu bằng `.fit()` rồi áp dụng phép biến đổi bằng `.transform()`.\n• `StandardScaler` trừ trung bình và chia độ lệch chuẩn của từng cột để đưa dữ liệu về thang đo chuẩn hóa.\n• Dùng `.fit_transform()` trên Train; chỉ dùng `.transform()` trên Validation/Test để tái sử dụng thống kê đã học.",
                  why: "Nếu gọi `.fit_transform(X_test)`, tập `Test` bị biến đổi theo thống kê của chính nó — gây Data Leakage.",
                  dataMechanism:
                        "Scaler học trung bình `[2, 20]` và độ lệch chuẩn khoảng `[0.82, 8.16]` từ `X_train`, rồi dùng lại các giá trị đó cho `X_test`. Dòng `[3, 30]` cao hơn trung bình đúng một độ lệch chuẩn ở cả hai cột, nên kết quả là `[1.22, 1.22]`.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import StandardScaler\nimport numpy as np\nX_train = np.array([[1.0, 10.0], [2.0, 20.0], [3.0, 30.0]])\nX_test = np.array([[3.0, 30.0]])\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\nprint("Train shape:", X_train_scaled.shape, "Test:", X_test_scaled.round(2))',
                  exampleOutput: "Train shape: (3, 2) Test: [[1.22 1.22]]",
                  beginnerGotcha:
                        "Không gọi `.fit_transform()` lần nữa trên Test; việc đó sẽ học thống kê từ chính tập cần đánh giá và làm sai quy trình.",
                  advancedNote:
                        "Thứ tự các phép biến đổi quan trọng: dữ liệu cần được làm hợp lệ trước khi tính các thống kê dùng cho chuẩn hóa.",
                  realWorldLink:
                        "Chuẩn hóa đặc trưng và áp lại thống kê đã học trong quy trình SVM trên dữ liệu âm thanh.",
                  tier: "core",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [20] }],
            },
            {
                  id: "u-6-1-3c",
                  unitCode: "6.1.6",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "shared",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Điền Giá trị Thiếu với SimpleImputer",
                  signature:
                        'SimpleImputer(strategy="mean" | "median" | "most_frequent") | .fit() | .transform()',
                  meaning: "• Dữ liệu có thể thiếu ô; `SimpleImputer` học một giá trị thay thế từ tập Train.\n• `mean`/`median` thường dùng cho số; `most_frequent` chọn giá trị xuất hiện nhiều nhất và dùng được với nhãn chữ.\n• Fit imputer trên Train rồi gọi `.transform()` cho Validation/Test để tránh rò rỉ.",
                  why: "Giữ được các dòng có ô thiếu mà không dùng thống kê của tập đánh giá.",
                  dataMechanism:
                        "Imputer số học median `2` từ `[1, 3]` rồi thay ô thiếu bằng `2`. Imputer chữ học `HN` là giá trị phổ biến nhất và dùng lại giá trị đó cho ô thiếu mới.",
                  exampleFromNotebook:
                        'from sklearn.impute import SimpleImputer\nimport numpy as np\nnum_imp = SimpleImputer(strategy="median").fit([[1.0], [3.0]])\ncat_imp = SimpleImputer(strategy="most_frequent").fit([["HN"], ["HCM"], ["HN"]])\nprint("number:", num_imp.transform([[np.nan]]).ravel())\nprint("category:", cat_imp.transform([[np.nan]]).ravel())',
                  exampleOutput: "number: [2.]\ncategory: ['HN']",
                  beginnerGotcha:
                        "Không fit imputer trên toàn bộ dữ liệu trước khi chia tập; median hoặc giá trị phổ biến khi đó đã dùng cả thông tin của Test.",
                  advancedNote:
                        "Mặc định SimpleImputer xem `np.nan` là giá trị thiếu; với dấu thiếu khác, cần cấu hình `missing_values` tương ứng.",
                  realWorldLink:
                        "Điền ô thiếu bằng thống kê chỉ học từ dữ liệu huấn luyện.",
            },
            {
                  id: "u-6-1-2b",
                  unitCode: "6.1.7",
                  stageOrder: 6,
                  lessonGroup: "6.1",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  term: "Mô hình Cơ sở Đối chứng (DummyClassifier & DummyRegressor)",
                  signature:
                        'DummyClassifier(strategy="most_frequent") | DummyRegressor(strategy="median")',
                  meaning: "• Baseline là mốc đơn giản để biết quy tắc đoán không học từ `X` làm được đến đâu.\n• `DummyClassifier` có thể luôn chọn lớp phổ biến; `DummyRegressor` có thể luôn đoán trung bình hoặc trung vị của `y_train`.\n• So sánh mô hình với baseline giúp phát hiện trường hợp mô hình phức tạp không tạo thêm giá trị.",
                  why: "Tránh ảo tưởng thành tích trên dữ liệu lệch lớp: nếu 90% mẫu thuộc lớp 0, quy tắc luôn đoán lớp 0 vẫn dự đoán đúng 90% mẫu mà không cần học từ đặc trưng.",
                  dataMechanism:
                        '`DummyClassifier(strategy="most_frequent")` học lớp xuất hiện nhiều nhất trong `y_train` rồi lặp lớp đó cho từng mẫu. `DummyRegressor(strategy="mean")` trong ví dụ luôn trả trung bình `(10 + 20 + 30) / 3 = 20`.',
                  exampleFromNotebook:
                        'from sklearn.dummy import DummyClassifier, DummyRegressor\nimport numpy as np\nX_tr = np.zeros((5, 2))\ny_tr = np.array([0, 0, 0, 0, 1])\ndum_c = DummyClassifier(strategy="most_frequent").fit(X_tr, y_tr)\ndum_r = DummyRegressor(strategy="mean").fit([[0], [1], [2]], [10.0, 20.0, 30.0])\nprint("Class predictions:", dum_c.predict([[9, 9], [8, 8]]))\nprint("Regression prediction:", dum_r.predict([[99]]))',
                  exampleOutput:
                        "Class predictions: [0 0]\nRegression prediction: [20.]",
                  beginnerGotcha:
                        "Baseline không phải mô hình hữu ích cho mọi mục tiêu; nó là mốc so sánh, không phải cam kết rằng mô hình phức tạp luôn tốt hơn.",
                  realWorldLink:
                        "Bước thiết lập baseline bắt buộc trong mọi quy trình chuẩn của Scikit-learn trước khi thử mô hình mạnh.",
                  tier: "core",
            },
            {
                  id: "u-6-1-4",
                  unitCode: "6.1b.1",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chuẩn hóa Dữ liệu (StandardScaler vs MinMaxScaler vs RobustScaler)",
                  signature:
                        "StandardScaler() | MinMaxScaler() | RobustScaler()",
                  meaning: "• `StandardScaler` dùng trung bình và độ lệch chuẩn; phù hợp khi muốn mỗi cột có tâm gần `0` và độ phân tán chuẩn hóa.\n• `MinMaxScaler` co dữ liệu theo min/max, thường vào `[0, 1]`.\n• `RobustScaler` dùng median và IQR nên ít bị giá trị ngoại lệ kéo lệch hơn.",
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
                  tier: "core",
            },
            {
                  id: "u-6-1-4b",
                  unitCode: "6.1b.2",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Mã hóa Biến có thứ tự (OrdinalEncoder)",
                  signature:
                        'OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]])',
                  meaning: "• Biến phân loại là cột chứa các nhãn như `Thấp`, `Trung`, `Cao` thay vì số đo.\n• `OrdinalEncoder` đổi mỗi nhãn thành một số; truyền `categories` để khai báo đúng thứ tự tự nhiên.\n• Mã số chỉ nên thể hiện thứ tự khi thứ tự đó có ý nghĩa trong bài toán.",
                  why: "Giữ đúng bản chất có thứ tự hay không thứ tự của biến phân loại, tránh tạo ra phép so sánh lớn/nhỏ giả tạo giữa các danh mục.",
                  dataMechanism:
                        'Với danh sách thứ tự `Thấp < Trung < Cao`, encoder gán lần lượt `0, 1, 2`; đầu vào `[["Thấp"], ["Cao"], ["Trung"]]` vì vậy thành `[0, 2, 1]`.',
                  exampleFromNotebook:
                        'from sklearn.preprocessing import OrdinalEncoder\ncategories = [["Thấp"], ["Cao"], ["Trung"]]\nencoder = OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]])\nprint(encoder.fit_transform(categories).ravel())',
                  exampleOutput: "[0. 2. 1.]",
                  beginnerGotcha:
                        "Không dùng mã số của `OrdinalEncoder` cho danh mục không có thứ tự tự nhiên như tên thành phố; khi đó các số sẽ gợi ra thứ tự giả.",
                  realWorldLink:
                        "Mã hóa biến phân loại có thứ tự và danh nghĩa trên dữ liệu bảng thực tế.",
                  tier: "core",
            },
            {
                  id: "u-6-1-4e",
                  unitCode: "6.1b.3",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Mã hóa Biến Danh nghĩa với OneHotEncoder",
                  signature:
                        'OneHotEncoder(handle_unknown="ignore", sparse_output=False)',
                  meaning: '• `OneHotEncoder` tạo một cột 0/1 cho mỗi danh mục, không gán danh mục này lớn hơn danh mục khác.\n• `.fit()` ghi nhớ các danh mục trong Train; `.transform()` bật cột tương ứng với nhãn đầu vào.\n• `handle_unknown="ignore"` cho nhãn mới đầu ra một hàng toàn số 0 thay vì báo lỗi.',
                  why: "Dùng cho biến phân loại không có thứ tự tự nhiên như thành phố hoặc loại sản phẩm.",
                  dataMechanism:
                        'Encoder học hai thành phố `HCM` và `HN`; mỗi nhãn bật đúng một cột. Thành phố chưa từng gặp không bật cột nào khi `handle_unknown="ignore"`.',
                  exampleFromNotebook:
                        'from sklearn.preprocessing import OneHotEncoder\nencoder = OneHotEncoder(sparse_output=False, handle_unknown="ignore").fit([["HN"], ["HCM"]])\nprint(encoder.transform([["HN"], ["HCM"]]))\nprint("unknown:", encoder.transform([["Hue"]]))',
                  exampleOutput: "[[0. 1.]\n [1. 0.]]\nunknown: [[0. 0.]]",
                  beginnerGotcha:
                        'Không dùng OneHotEncoder với `handle_unknown="error"` nếu tập đánh giá có thể chứa danh mục chưa xuất hiện trong Train.',
                  realWorldLink:
                        "Mã hóa các danh mục không có thứ tự trước khi đưa dữ liệu bảng vào mô hình.",
            },
            {
                  id: "u-6-1-4d",
                  unitCode: "6.1b.4",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Điền khuyết theo Láng giềng (KNNImputer)",
                  signature: "KNNImputer(n_neighbors=2)",
                  meaning: "`SimpleImputer` điền mọi ô thiếu `NaN` trong cùng một cột bằng **cùng một con số chung** (như `median`), bỏ qua thông tin ở các cột khác của dòng đó. **`KNNImputer`** giải quyết bằng cách tìm `k` (`n_neighbors`) **dòng láng giềng giống nhất** với dòng bị thiếu dựa trên khoảng cách Euclid — thước đo độ chênh lệch giữa các dòng từ những cột *không bị thiếu* — rồi lấy trung bình giá trị của `k` hàng xóm đó để điền vào ô `NaN`. Nếu trước đó đã chuẩn hóa dữ liệu bằng `StandardScaler`, ta gọi **`.inverse_transform()`** của scaler (tính ngược `x_scaled * scale_ + mean_`) để quy đổi giá trị vừa điền về lại đơn vị gốc dễ đọc.",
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
                  tier: "later",
            },
            {
                  id: "u-6-1-4c",
                  unitCode: "6.1b.5",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Tạo Đặc trưng Phi tuyến (PolynomialFeatures)",
                  signature: "PolynomialFeatures(degree=2, include_bias=False)",
                  meaning: "Mô hình tuyến tính trên các cột gốc dự đoán bằng tổng có trọng số của các cột đó, nên không tự biểu diễn được quan hệ cong như `x²` hay tương tác như `tuổi × giờ_làm`. **`PolynomialFeatures`** tạo thêm cột lũy thừa (`a²`, `b²`) và cột tích tương tác (`a * b`); mô hình tuyến tính sau đó có thể học quan hệ cong hoặc tương tác nhờ các cột mới.",
                  why: "Giúp mô hình tuyến tính đơn giản học được các ranh giới cong phi tuyến mà không cần đổi sang mô hình phức tạp.",
                  dataMechanism:
                        "Đầu vào `2` cột `[a, b] = [2.0, 3.0]` qua `PolynomialFeatures(degree=2, include_bias=False)` sinh `5` cột `[a, b, a², ab, b²] = [2., 3., 4., 6., 9.]`. Tắt `include_bias=False` để không sinh thêm cột toàn số `1` dư thừa.",
                  exampleFromNotebook:
                        'from sklearn.preprocessing import PolynomialFeatures\nimport numpy as np\nX = np.array([[2.0, 3.0]])\npoly = PolynomialFeatures(degree=2, include_bias=False)\nprint("Transformed:", poly.fit_transform(X))\nprint("Shape:", poly.fit_transform(X).shape)',
                  exampleOutput:
                        "Transformed: [[2. 3. 4. 6. 9.]]\nShape: (1, 5)",
                  beginnerGotcha:
                        "Tăng `degree=3` hay `4` trên bảng có 30–50 cột gốc có thể làm số cột bùng nổ lên hàng nghìn đến hàng chục nghìn, gây tốn RAM và khiến mô hình khớp cả nhiễu trong Train nên dự đoán kém trên dữ liệu mới.",
                  realWorldLink:
                        "Tạo đặc trưng tương tác trong các bài toán hồi quy và phân loại bảng.",
                  tier: "later",
            },
            {
                  id: "u-6-1-5",
                  unitCode: "6.1b.6",
                  stageOrder: 6,
                  lessonGroup: "6.1b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Custom Transformer (BaseEstimator, TransformerMixin & return self)",
                  signature:
                        "class MyTrans(BaseEstimator, TransformerMixin): def fit(self, X, y=None): return self",
                  meaning: "Khi cần tự định nghĩa một phép biến đổi dữ liệu, ta có thể tạo Transformer theo giao thức của `scikit-learn`. Kế thừa **`BaseEstimator`** và **`TransformerMixin`**, rồi định nghĩa `fit(self, X, y=None)` để học nếu cần và `transform(self, X)` để trả về dữ liệu đã biến đổi. Với phép biến đổi không cần học tham số, `fit` vẫn phải trả về `self`; nhờ `TransformerMixin`, `.fit_transform(X)` gọi `fit` rồi `transform`.",
                  why: "Đóng gói logic tiền xử lý riêng thành một khối hợp chuẩn `scikit-learn`, bảo đảm chạy kiểm chứng chéo an toàn không rò rỉ dữ liệu.",
                  dataMechanism:
                        "Trong ví dụ, `fit_transform(X)` gọi `fit(X)` trước rồi `transform(X)`. `fit` trả về chính đối tượng bằng `return self`, còn `transform` nhân từng phần tử của mảng `X` với `2`.",
                  exampleFromNotebook:
                        "from sklearn.base import BaseEstimator, TransformerMixin\nimport numpy as np\nclass DoubleTransformer(BaseEstimator, TransformerMixin):\n    def fit(self, X, y=None):\n        return self\n    def transform(self, X):\n        return X * 2\nX = np.array([[1.0, 3.0]])\nprint(DoubleTransformer().fit_transform(X))",
                  exampleOutput: "[[2. 6.]]",
                  beginnerGotcha:
                        "Quên `return self` ở cuối hàm `fit()` sẽ khiến `.fit_transform()` trả về `None` rồi báo lỗi `AttributeError: 'NoneType' object has no attribute 'transform'`!",
                  realWorldLink:
                        "Đóng gói phép biến đổi riêng theo giao thức chung của `scikit-learn`.",
                  tier: "later",
            },
            {
                  id: "u-6-2-1",
                  unitCode: "6.2.1",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Hồi quy Tuyến tính (LinearRegression)",
                  signature:
                        "LinearRegression().fit(X, y) | .coef_ | .intercept_ | .predict(X_new)",
                  meaning: "• `LinearRegression` dự đoán một số liên tục bằng tổng có trọng số của các đặc trưng cộng độ lệch: `ŷ = w₁x₁ + ... + b`.\n• `.fit(X, y)` tìm các trọng số `coef_` và độ lệch `intercept_` phù hợp với dữ liệu huấn luyện.\n• `.predict(X_new)` áp dụng công thức đã học để dự đoán cho dòng mới.",
                  why: "Là điểm khởi đầu (baseline) nhanh, dễ giải thích trọng số và là nền toán học trực tiếp cho tầng `nn.Linear` trong PyTorch.",
                  dataMechanism:
                        "Các cặp `x=[1,2,3]`, `y=[3,5,7]` nằm trên công thức `y=2x+1`; sau `.fit()`, hệ số là `2` và độ lệch là `1`, nên đầu vào `4` cho dự đoán `9`.",
                  exampleFromNotebook:
                        'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit([[1], [2], [3]], [3, 5, 7])\nprint("slope:", model.coef_.round(1), "intercept:", round(model.intercept_, 1))\nprint("prediction:", model.predict([[4]]).round(1))',
                  exampleOutput: "slope: [2.] intercept: 1.0\nprediction: [9.]",
                  beginnerGotcha:
                        "Hồi quy tuyến tính dự đoán giá trị số; để dự đoán nhãn lớp rời rạc cần chọn mô hình phân loại.",
                  realWorldLink:
                        "Hồi quy tuyến tính là mốc dễ diễn giải cho dự đoán một giá trị số liên tục.",
                  tier: "core",
            },
            {
                  id: "u-6-2-1c",
                  unitCode: "6.2.2",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Phân loại Tuyến tính với LogisticRegression",
                  signature:
                        "LogisticRegression().fit(X, y) | .predict_proba(X) | .predict(X)",
                  meaning: "• `LogisticRegression` dùng tổng có trọng số của đặc trưng để ước lượng xác suất thuộc lớp.\n• Với hai lớp, hàm sigmoid đưa điểm số về khoảng 0–1; với nhiều lớp, mô hình tạo xác suất cho từng lớp.\n• `.predict()` chọn nhãn lớp từ các xác suất đó; đây là mô hình phân loại dù tên có chữ Regression.",
                  why: "Là mô hình phân loại tuyến tính dễ làm mốc và có thể xem xác suất dự đoán.",
                  dataMechanism:
                        "Mô hình học trọng số từ `X` và nhãn rời rạc `y`; với đầu vào mới, xác suất lớn nhất quyết định nhãn được trả về.",
                  exampleFromNotebook:
                        'from sklearn.linear_model import LogisticRegression\nX = [[1], [2], [4], [5]]\ny = [0, 0, 1, 1]\nmodel = LogisticRegression().fit(X, y)\nprint("classes:", model.classes_, "prediction:", model.predict([[4]]))',
                  exampleOutput: "classes: [0 1] prediction: [1]",
                  beginnerGotcha:
                        "Không dùng LogisticRegression để dự đoán đại lượng liên tục như giá nhà; nhãn đích của nó là các lớp rời rạc.",
                  realWorldLink:
                        "Dùng mô hình tuyến tính để dự đoán nhãn phân loại thay vì số liên tục.",
            },
            {
                  id: "u-6-2-1b",
                  unitCode: "6.2.3",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Regularization L1 (Lasso) vs L2 (Ridge) & Nghịch đảo C vs alpha",
                  signature:
                        "Ridge(alpha=1.0) | Lasso(alpha=0.1) | LogisticRegression(C=1.0)",
                  meaning: "• Regularization thêm mức phạt vào hàm học để hạn chế trọng số quá lớn.\n• `Lasso` dùng phạt L1 và có thể đưa một số hệ số về `0`; `Ridge` dùng phạt L2 và thường co hệ số về gần `0`.\n• `alpha` lớn làm phạt mạnh hơn ở Ridge/Lasso; `C` nhỏ làm phạt mạnh hơn ở LogisticRegression.",
                  why: "Kiểm soát độ phức tạp mô hình tuyến tính và hiểu đúng ý nghĩa tham số `C` (SVM/Logistic) và `weight_decay` (`L2` trong PyTorch).",
                  dataMechanism:
                        "Trên cột thứ 2 gần như nhiễu, `Lasso(alpha=0.5)` ép trọng số về `0.0`, trong khi `Ridge(alpha=1.0)` giữ cả hai trọng số ở mức nhỏ (`1.67` và `-0.03`). Với `LogisticRegression(C=0.01)`, hình phạt rất mạnh ép `coef_` thu nhỏ gần `0` (`[[0.02 -0.]]`).",
                  exampleFromNotebook:
                        'from sklearn.linear_model import Ridge, Lasso, LogisticRegression\nimport numpy as np\nX = np.array([[1.0, 0.0], [2.0, 0.1], [3.0, -0.1], [4.0, 0.0]])\ny_reg = np.array([2.0, 4.0, 6.0, 8.0])\nprint("Ridge coef:", Ridge(alpha=1.0).fit(X, y_reg).coef_.round(2))\nprint("Lasso coef:", Lasso(alpha=0.5).fit(X, y_reg).coef_.round(2))\nprint("LogReg C=0.01 coef:", LogisticRegression(C=0.01).fit(X, [0, 0, 1, 1]).coef_.round(2))',
                  exampleOutput:
                        "Ridge coef: [ 1.67 -0.03]\nLasso coef: [1.6 0. ]\nLogReg C=0.01 coef: [[ 0.02 -0.  ]]",
                  beginnerGotcha:
                        "Không suy ra mức phạt chỉ từ cùng một con số `C` và `alpha`: ý nghĩa, thang đo và giá trị mặc định phụ thuộc vào mô hình. Chuẩn hóa thường hữu ích khi các cột có thang đo khác nhau, nhưng không phải yêu cầu tuyệt đối cho mọi dữ liệu và mọi mô hình.",
                  realWorldLink:
                        "Weight decay là một cách hạn chế trọng số lớn khi huấn luyện mạng nơ-ron.",
                  tier: "core",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [26] }],
            },
            {
                  id: "u-6-2-3",
                  unitCode: "6.2.4",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Cây Quyết định (DecisionTreeClassifier & DecisionTreeRegressor)",
                  signature:
                        "DecisionTreeClassifier(max_depth=...) | DecisionTreeRegressor(max_depth=...)",
                  meaning: "• Cây quyết định đặt các câu hỏi dạng `cột <= ngưỡng` để chia dữ liệu thành các nhánh nhỏ hơn.\n• `DecisionTreeClassifier` chọn lớp phổ biến trong nút lá; `DecisionTreeRegressor` dự đoán trung bình giá trị ở nút lá.\n• `max_depth` giới hạn số tầng, giúp kiểm soát độ phức tạp của cây.",
                  why: "Xử lý tự nhiên quan hệ phi tuyến, không yêu cầu chuẩn hóa thang đo (`StandardScaler`) và dễ giải thích từng nhánh rẽ quyết định.",
                  dataMechanism:
                        "Sau `.fit()`, một dòng mới đi theo các nhánh điều kiện tới nút lá; ví dụ lớp gần `5.5` được dự đoán là `1`, còn giá trị hồi quy tại lá là trung bình các nhãn trong lá.",
                  exampleFromNotebook:
                        'from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor\nX = [[0], [1], [5], [6]]\nclassifier = DecisionTreeClassifier(max_depth=1, random_state=42).fit(X, [0, 0, 1, 1])\nregressor = DecisionTreeRegressor(max_depth=1, random_state=42).fit(X, [10, 12, 50, 52])\nprint("class:", classifier.predict([[5.5]]), "regression:", regressor.predict([[5.5]]))',
                  exampleOutput: "class: [1] regression: [51.]",
                  beginnerGotcha:
                        "Cây quá sâu có thể ghi nhớ cả nhiễu của tập Train; giới hạn độ sâu rồi đánh giá trên dữ liệu chưa dùng để kiểm tra khả năng khái quát.",
                  realWorldLink:
                        "Cây quyết định được dùng để dự đoán lớp thu nhập và giải thích trực quan các nhánh quyết định.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [29, 39] },
                  ],
            },
            {
                  id: "u-6-2-3e",
                  unitCode: "6.2.5",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Vẽ Cây Quyết định với plot_tree",
                  signature:
                        "plot_tree(estimator, feature_names=..., filled=True)",
                  meaning: "• `plot_tree` biến các câu hỏi rẽ nhánh đã học thành sơ đồ cây.\n• `feature_names` gắn tên cột vào các điều kiện; `filled=True` tô màu nút theo kết quả.\n• Hàm vẽ lên Figure Matplotlib, vì vậy có thể đóng Figure sau khi tạo hình.",
                  why: "Sơ đồ giúp lần theo điều kiện mà cây dùng để đi tới một dự đoán.",
                  dataMechanism:
                        "Sau khi cây đã fit, `plot_tree` đọc các nút và ngưỡng đã học để vẽ nhánh; `get_depth()` cho biết độ sâu được in ra trong ví dụ.",
                  exampleFromNotebook:
                        'from sklearn.tree import DecisionTreeClassifier, plot_tree\nimport matplotlib.pyplot as plt\nmodel = DecisionTreeClassifier(max_depth=1, random_state=42).fit([[0], [1], [5], [6]], [0, 0, 1, 1])\nplot_tree(model, feature_names=["x"], filled=True)\nplt.close()\nprint("depth:", model.get_depth())',
                  exampleOutput: "depth: 1",
                  beginnerGotcha:
                        "Cần gọi `.fit()` trước khi vẽ; nếu cây chưa học dữ liệu, sơ đồ không thể hiện các nhánh quyết định đã huấn luyện.",
                  realWorldLink:
                        "Sơ đồ cây giúp giải thích một số quyết định phân loại dữ liệu thu nhập.",
            },
            {
                  id: "u-6-2-3d",
                  unitCode: "6.2.6",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Rừng Ngẫu nhiên (RandomForest & feature_importances_)",
                  signature:
                        "RandomForestClassifier(n_estimators=100, random_state=42) | rf.feature_importances_",
                  meaning: "• `RandomForestClassifier` huấn luyện nhiều cây trên các mẫu lấy ngẫu nhiên rồi gộp phiếu dự đoán.\n• `feature_importances_` xếp hạng cột theo mức giảm độ lẫn trong các phép chia của rừng.\n• Giá trị này mô tả cách mô hình dùng cột, không chứng minh cột đó gây ra kết quả.",
                  why: "Kết hợp nhiều cây cho dự đoán phân loại và so sánh mức độ phụ thuộc của mô hình vào các cột trên dữ liệu Validation.",
                  dataMechanism:
                        "Sau `.fit()`, `rf.estimators_` chứa các cây thành phần; `feature_importances_` có một điểm cho mỗi cột và tổng các điểm thường bằng `1`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import RandomForestClassifier\nX_train = [[0, 0], [1, 9], [5, 1], [6, 8]]\ny_train = [0, 0, 1, 1]\nrf = RandomForestClassifier(n_estimators=30, random_state=42).fit(X_train, y_train)\nprint("prediction:", rf.predict([[5.5, 5.5]]), "importance:", rf.feature_importances_.round(2))',
                  exampleOutput: "prediction: [1] importance: [0.67 0.33]",
                  beginnerGotcha:
                        "Điểm quan trọng dựa trên mức giảm độ lẫn có thể thiên vị cột liên tục hoặc nhiều giá trị khác nhau; không diễn giải nó như quan hệ nhân quả.",
                  realWorldLink:
                        "Rừng ngẫu nhiên xếp hạng các đặc trưng trong bài toán phân loại thu nhập.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [30, 38] },
                  ],
            },
            {
                  id: "u-6-2-3f",
                  unitCode: "6.2.7",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Đo Mức quan trọng bằng permutation_importance",
                  signature:
                        "permutation_importance(model, X_val, y_val, n_repeats=5)",
                  meaning: "• `permutation_importance` đo mức mô hình mất điểm khi xáo trộn từng cột trên dữ liệu đánh giá.\n• Cột làm điểm giảm nhiều thường quan trọng hơn đối với dự đoán trên tập đó.\n• Đây là mức phụ thuộc của mô hình, không phải bằng chứng nhân quả.",
                  why: "Đánh giá mức đóng góp trên dữ liệu chưa dùng để fit, bổ sung cho điểm importance nội bộ của rừng.",
                  dataMechanism:
                        "Hàm tính điểm gốc, xáo từng cột nhiều lần rồi tính lại điểm; chênh lệch trung bình giữa hai điểm được lưu trong `importances_mean`.",
                  exampleFromNotebook:
                        "from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train = [[0, 0], [1, 9], [5, 1], [6, 8]]\ny_train = [0, 0, 1, 1]\nX_val = [[0.1, 0.5], [0.9, 7], [5.2, 3], [6.1, 6]]\ny_val = [0, 0, 1, 1]\nmodel = RandomForestClassifier(n_estimators=30, random_state=42).fit(X_train, y_train)\nresult = permutation_importance(model, X_val, y_val, n_repeats=5, random_state=42)\nprint(result.importances_mean.round(2))",
                  exampleOutput: "[0.6 0. ]",
                  beginnerGotcha:
                        "Nếu hai cột chứa thông tin trùng nhau, xáo một cột có thể không làm điểm giảm vì mô hình còn dùng cột kia.",
                  realWorldLink:
                        "So sánh mức phụ thuộc của mô hình vào các đặc trưng trên dữ liệu đánh giá.",
            },
            {
                  id: "u-6-2-3c",
                  unitCode: "6.2.8",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: 'Máy Vector Hỗ trợ: SVC & SVR (Lề rộng nhất, kernel="rbf", C, gamma)',
                  signature:
                        'SVC(kernel="rbf", C=10.0, gamma="scale") | SVR(kernel="rbf", C=10.0, epsilon=0.1)',
                  meaning: "• SVM tìm ranh giới phân tách có lề rộng; `SVC` dùng cho phân loại và `SVR` cho hồi quy.\n• Kernel `rbf` cho phép tạo ranh giới cong khi dữ liệu không thể tách bằng một đường thẳng.\n• `C` điều chỉnh mức phạt lỗi; `gamma` điều chỉnh phạm vi ảnh hưởng của mỗi điểm trong kernel RBF; `epsilon` ở `SVR` đặt biên độ sai số nhỏ quanh đường dự đoán không bị phạt.",
                  why: "RBF-SVM thường cho kết quả tốt trên các vector đặc trưng số liên tục kích thước vừa như đặc trưng âm thanh MFCC.",
                  dataMechanism:
                        "Vì `SVC`/`SVR` tính khoảng cách giữa các vector đặc trưng, cần đặt sau `StandardScaler` trong `make_pipeline(StandardScaler(), SVC(...))` (gộp chuỗi bước biến đổi + mô hình, học kỹ ở `6.2b.1`) để mọi cột cùng thang đo.",
                  exampleFromNotebook:
                        'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC, SVR\nimport numpy as np\nX = np.array([[0.0, 1.0], [1.0, 0.0], [5.0, 6.0], [6.0, 5.0]])\ny_cls = np.array([0, 0, 1, 1])\ny_reg = np.array([1.0, 1.2, 5.0, 5.2])\nsvc_pipe = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=10.0, gamma="scale")).fit(X, y_cls)\nsvr_pipe = make_pipeline(StandardScaler(), SVR(kernel="rbf", C=10.0, epsilon=0.1)).fit(X, y_reg)\nprint("SVC:", svc_pipe.predict([[5.5, 5.5]]), "SVR:", svr_pipe.predict([[5.5, 5.5]]).round(2))',
                  exampleOutput: "SVC: [1] SVR: [5.07]",
                  beginnerGotcha:
                        "SVC/SVR dựa trên khoảng cách nên thang đo các cột có thể làm thay đổi kết quả; đặt bộ chuẩn hóa trong Pipeline để fit trên Train.",
                  realWorldLink:
                        "SVM được dùng làm baseline trên vector đặc trưng số trích từ âm thanh.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [19, 20] },
                  ],
            },
            {
                  id: "u-6-2-2",
                  unitCode: "6.2.9",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] K-Nearest Neighbors (KNeighborsClassifier & KNeighborsRegressor)",
                  signature:
                        "KNeighborsClassifier(n_neighbors=5) | KNeighborsRegressor(n_neighbors=5)",
                  meaning: "Không phải mô hình nào cũng tìm một công thức như `w*x + b`. **KNN (K-Nearest Neighbors)** là mô hình **phi tham số** (không học trọng số cố định lúc `.fit()`, mà lưu lại toàn bộ mẫu train). Khi cần dự đoán một điểm mới, KNN tính **khoảng cách (mặc định là Euclidean)** tới tất cả điểm train, chọn **`k` (`n_neighbors`) hàng xóm gần nhất**, rồi lấy **nhãn phổ biến nhất** (`KNeighborsClassifier`) hoặc **trung bình giá trị** của `k` hàng xóm đó (`KNeighborsRegressor`).",
                  why: "Cho trực giác rõ về ranh giới cục bộ: `k` nhỏ khiến dự đoán dễ bị ảnh hưởng bởi từng điểm nhiễu; `k` lớn làm mượt biên nhưng có thể bỏ qua chi tiết cục bộ.",
                  dataMechanism:
                        "Khi `n_neighbors=2` trên dữ liệu đã chuẩn hóa, điểm truy vấn `[0.2, 0.2]` gần 2 mẫu đầu (`y_cls=[0, 0]`, `y_reg=[10, 20]`) nên bộ phân loại trả `[0]` và bộ hồi quy trả trung bình `(10+20)/2 = [15.]`.",
                  exampleFromNotebook:
                        'from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0, 1], [3, 3], [3, 4]])\ny_cls = np.array([0, 0, 1, 1])\ny_reg = np.array([10, 20, 50, 60])\nsc = StandardScaler()\nX_s = sc.fit_transform(X)\nq_s = sc.transform([[0.2, 0.2]])\nprint("KNN cls:", KNeighborsClassifier(n_neighbors=2).fit(X_s, y_cls).predict(q_s))\nprint("KNN reg:", KNeighborsRegressor(n_neighbors=2).fit(X_s, y_reg).predict(q_s))',
                  exampleOutput: "KNN cls: [0]\nKNN reg: [15.]",
                  beginnerGotcha:
                        "Đưa dữ liệu **chưa chuẩn hóa thang đo** vào KNN khiến cột có đơn vị lớn chi phối toàn bộ khoảng cách. Ngoài ra, KNN dự đoán chậm khi tập train có rất nhiều dòng vì mỗi lần `.predict()` phải đo khoảng cách tới các điểm đã lưu.",
                  realWorldLink:
                        "Hoàn thiện mô hình láng giềng gần nhất cho cả phân loại và hồi quy.",
                  tier: "later",
            },
            {
                  id: "u-6-2-2b",
                  unitCode: "6.2.10",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Naive Bayes (GaussianNB & MultinomialNB)",
                  signature: "GaussianNB() | MultinomialNB(alpha=1.0)",
                  meaning: '**Naive Bayes** dựa trên định lý xác suất Bayes: để đoán xem mẫu `X` thuộc lớp nào, mô hình kết hợp tỷ lệ xuất hiện sẵn có của mỗi lớp với xác suất gặp các đặc trưng của `X` trong lớp đó. Chữ **"Naive" (ngây thơ)** là vì mô hình giả định các cột đặc trưng độc lập có điều kiện với nhau khi đã biết lớp (đây là giả định đơn giản hóa của mô hình, không phải điều được bảo đảm đúng trên mọi dữ liệu). **`GaussianNB`** dành cho số thực liên tục (ước lượng trung bình và phương sai mỗi cột theo phân phối hình chuông Gaussian); **`MultinomialNB(alpha=1.0)`** dành cho **số đếm không âm** (như tần suất từ trong văn bản), với tham số **`alpha=1.0`** thực hiện **làm mượt Laplace** (cộng thêm lượng `alpha` vào số đếm mỗi đặc trưng để tránh xác suất nhân ra đúng `0` nếu một từ chưa từng xuất hiện ở lớp đó trong tập train).',
                  why: "Huấn luyện và dự đoán rất nhanh (chỉ tính thống kê trên từng cột), thường dùng làm mô hình nền (baseline) cho dữ liệu nhiều chiều hoặc phân loại văn bản.",
                  dataMechanism:
                        "Sau khi fit, `GaussianNB.theta_` lưu trung bình của từng cột trong mỗi lớp (ở lớp `0` là `[-1.0, 0.35]`), còn `GaussianNB.var_` lưu phương sai tương ứng (`[0.04, 0.02]`). `MultinomialNB(alpha=1.0)` cộng lượng làm mượt vào số đếm nên vẫn tính được xác suất dương ngay cả khi một đặc trưng chưa xuất hiện ở một lớp.",
                  exampleFromNotebook:
                        'from sklearn.naive_bayes import GaussianNB, MultinomialNB\nimport numpy as np\nX_cont = np.array([[-1.2, 0.5], [-0.8, 0.2], [2.5, 3.1], [3.0, 3.4]])\nX_counts = np.array([[3, 0], [2, 1], [0, 4], [1, 5]])\ny = np.array([0, 0, 1, 1])\ngnb = GaussianNB().fit(X_cont, y)\nmnb = MultinomialNB(alpha=1.0).fit(X_counts, y)\nprint("GaussianNB:", gnb.predict([[2.8, 3.2]]), "| theta_[0]:", gnb.theta_[0].round(2), "| var_[0]:", gnb.var_[0].round(2))\nprint("MultinomialNB:", mnb.predict([[0, 3]]), "| proba:", mnb.predict_proba([[0, 3]]).round(2))',
                  exampleOutput:
                        "GaussianNB: [1] | theta_[0]: [-1.    0.35] | var_[0]: [0.04 0.02]\nMultinomialNB: [1] | proba: [[0.03 0.97]]",
                  beginnerGotcha:
                        "Đưa dữ liệu đã qua `StandardScaler` vào **`MultinomialNB`** sẽ gây lỗi `ValueError: Negative values in data` vì `StandardScaler` tạo ra số âm còn `MultinomialNB` yêu cầu đầu vào `>= 0`.",
                  realWorldLink:
                        "Làm baseline xác suất nhanh cho phân loại số liên tục và văn bản đếm từ.",
                  tier: "later",
            },
            {
                  id: "u-6-2-4",
                  unitCode: "6.2.11",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Gradient Boosting (GradientBoosting* & HistGradientBoosting*)",
                  signature:
                        "GradientBoostingClassifier(...) | HistGradientBoostingClassifier(max_iter=100)",
                  meaning: "Khác với `RandomForest` xây nhiều cây độc lập rồi gộp kết quả, **Gradient Boosting** thêm từng cây nông theo thứ tự tuần tự. Mô hình ban đầu tạo dự đoán cơ sở; sau đó các cây tiếp theo giúp giảm hàm mất mát: với `GradientBoostingRegressor` và squared error, bước điều chỉnh dựa trên phần dư `giá trị thật - dự đoán`; với phân loại, thuật toán dùng độ dốc của hàm mất mát. **`HistGradientBoostingClassifier` / `HistGradientBoostingRegressor`** chia cột số thành các khoảng histogram và có thể xử lý ô `NaN` trực tiếp. Hiệu năng so với biến thể khác phụ thuộc vào kích thước, dạng dữ liệu và cấu hình.",
                  advancedNote:
                        "XGBoost và LightGBM là các thư viện độc lập có triển khai những biến thể Gradient Boosting khác; chúng không thuộc `scikit-learn` và cần học như phần mở rộng riêng.",
                  why: "Xây cây tuần tự để giảm hàm mất mát; `HistGradientBoosting*` còn cho phép xử lý giá trị thiếu trực tiếp trong các cột số.",
                  dataMechanism:
                        "Dự đoán tổng hợp là chuỗi cộng dồn: `F(x) = F_0(x) + lr * cây_1(x) + ...`. Trong ví dụ, `GradientBoostingClassifier` và `GradientBoostingRegressor` chạy trên dữ liệu sạch, còn `HistGradientBoostingClassifier` (`max_iter` là số vòng lặp tối đa, `min_samples_leaf` là số mẫu tối thiểu ở mỗi lá) `.fit` và `.predict` thẳng trên mảng chứa `np.nan`.",
                  exampleFromNotebook:
                        'from sklearn.ensemble import GradientBoostingClassifier, GradientBoostingRegressor, HistGradientBoostingClassifier\nimport numpy as np\nX = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny_cls = np.array([0, 0, 0, 1, 1, 1])\ny_reg = np.array([1.0, 2.0, 3.0, 7.0, 8.0, 9.0])\ngbc = GradientBoostingClassifier(n_estimators=20, learning_rate=0.1, max_depth=2, random_state=42).fit(X, y_cls)\ngbr = GradientBoostingRegressor(n_estimators=20, learning_rate=0.1, max_depth=2, random_state=42).fit(X, y_reg)\nX_nan = np.array([[0.0], [np.nan], [1.0], [4.0], [5.0], [6.0]])\nhgb = HistGradientBoostingClassifier(min_samples_leaf=1, max_iter=15, random_state=42).fit(X_nan, y_cls)\nprint("GBC:", gbc.predict([[3.5]]), "| GBR:", gbr.predict([[3.5]]).round(2), "| HGB(NaN):", hgb.predict([[np.nan]]))',
                  exampleOutput: "GBC: [1] | GBR: [6.84] | HGB(NaN): [0]",
                  beginnerGotcha:
                        "Đặt `max_depth` quá sâu hoặc `n_estimators` quá lớn kèm `learning_rate` cao có thể khiến mô hình khớp cả điểm bất thường trong Train, nên dự đoán dữ liệu mới kém hơn.",
                  realWorldLink:
                        "Năng lực ML cổ điển Intermediate thực chiến ngoài 2 notebook.",
                  tier: "later",
            },
            {
                  id: "u-6-4-3",
                  unitCode: "6.2.12",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Thước đo Đánh giá Hồi quy (MAE, MSE, RMSE, R²)",
                  signature:
                        "mean_absolute_error | mean_squared_error | root_mean_squared_error | r2_score",
                  meaning: "Để đo mô hình dự đoán số liên tục tốt đến đâu, ta so sánh giá trị thật `y` và dự đoán `y_hat`:\n- **`MAE`** (`mean_absolute_error`): trung bình `|y - y_hat|`, giữ đơn vị gốc và ít nhạy ngoại lệ.\n- **`MSE`** (`mean_squared_error`): trung bình `(y - y_hat)²`, phạt rất nặng ca lệch lớn.\n- **`RMSE`** (`root_mean_squared_error`): `sqrt(MSE)`, vừa phạt nặng lỗi lớn vừa giữ đơn vị gốc.\n- **`R²`** (`r2_score`): `1 - sum((y - y_hat)²) / sum((y - mean_y)²)` (`1.0` hoàn hảo, `0.0` bằng đoán trung bình, âm nếu tệ hơn đoán trung bình).",
                  why: "Chọn thước đo khớp với rủi ro bài toán: cần phạt nặng sai số cực đoan dùng `RMSE`, cần ổn định với ngoại lệ dùng `MAE`.",
                  dataMechanism:
                        "Với sai số `[1, 1, 10]`: `MAE = (1+1+10)/3 = 4.0`; `MSE = (1+1+100)/3 = 34.0`; `RMSE = sqrt(34.0) ≈ 5.83` (vọt lên vì lỗi `10` bị bình phương).",
                  exampleFromNotebook:
                        'from sklearn.metrics import mean_absolute_error, mean_squared_error, root_mean_squared_error, r2_score\ny_true = [10.0, 20.0, 30.0]\ny_pred = [11.0, 19.0, 20.0]\nprint("MAE:", round(mean_absolute_error(y_true, y_pred), 2), "MSE:", round(mean_squared_error(y_true, y_pred), 2))\nprint("RMSE:", round(root_mean_squared_error(y_true, y_pred), 2), "R2:", round(r2_score(y_true, y_pred), 2))',
                  exampleOutput: "MAE: 4.0 MSE: 34.0\nRMSE: 5.83 R2: 0.49",
                  beginnerGotcha:
                        "Nhiều người tưởng `R²` luôn nằm trong `[0, 1]`, nhưng trên tập Test khi mô hình rất tệ, **`R²` có thể âm** (nghĩa là mô hình còn tệ hơn cả việc đoán mọi mẫu bằng một hằng số trung bình `mean_y`!). Tuyệt đối không dùng Accuracy hay F1 cho đầu ra số liên tục. Hàm `root_mean_squared_error` yêu cầu **Scikit-learn >= 1.4**.",
                  realWorldLink:
                        "Khép kín thước đo đánh giá cho trụ cột `Regression` (`6.1.2`, `6.2.1–6.2.3`).",
                  tier: "core",
            },
            {
                  id: "u-6-4-4e",
                  unitCode: "6.2.13",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Hàm đo Phân loại Độc lập (accuracy_score, precision_score, recall_score, f1_score)",
                  signature:
                        'accuracy_score(y_true, y_pred) | precision_score(..., average=...) | recall_score(...) | f1_score(..., average="macro")',
                  meaning: "• `accuracy_score` là tỷ lệ dự đoán đúng trên mọi mẫu.\n• `precision_score` đo trong các dự đoán dương có bao nhiêu đúng; `recall_score` đo trong các ca dương thật có bao nhiêu được tìm thấy.\n• `f1_score` cân bằng Precision và Recall; tham số `average` xác định cách gộp điểm giữa nhiều lớp.",
                  advancedNote:
                        "Khi một lớp không xuất hiện trong `y_pred` hoặc `y_true`, `precision_score`/`recall_score`/`f1_score` sẽ cảnh báo chia cho `0`; truyền `zero_division=0` để trả về `0.0` an toàn.",
                  why: 'Tính trực tiếp đúng một con số thước đo bạn cần (như `accuracy_score` khi chọn mô hình trên tập Val hoặc `f1_score(..., average="macro")` khi lớp mất cân bằng).',
                  dataMechanism:
                        'Trên `8` mẫu (`5` lớp `0`, `3` lớp `1`) có `TP=1, FP=1, FN=2`: `accuracy_score = 5/8 = 0.62`, `precision_score = 1/2 = 0.50`, `recall_score = 1/3 = 0.33`, `f1_score = 2×0.5×0.33/(0.5+0.33) = 0.40`. Vì lớp `0` đông hơn (`5` mẫu, F1 = `0.73`), `average="weighted"` (`0.60`) cao hơn `average="macro"` (`0.56`).',
                  exampleFromNotebook:
                        'from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\ny_true = [0, 0, 0, 0, 0, 1, 1, 1]\ny_pred = [0, 0, 0, 0, 1, 1, 0, 0]\nprint("Acc:", round(accuracy_score(y_true, y_pred), 2),\n      "| Prec(bin):", round(precision_score(y_true, y_pred, average="binary", zero_division=0), 2),\n      "| Rec(bin):", round(recall_score(y_true, y_pred, average="binary", zero_division=0), 2),\n      "| F1(bin):", round(f1_score(y_true, y_pred, average="binary", zero_division=0), 2))\nprint("F1 macro:", round(f1_score(y_true, y_pred, average="macro", zero_division=0), 2),\n      "| weighted:", round(f1_score(y_true, y_pred, average="weighted", zero_division=0), 2))',
                  exampleOutput:
                        "Acc: 0.62 | Prec(bin): 0.5 | Rec(bin): 0.33 | F1(bin): 0.4\nF1 macro: 0.56 | weighted: 0.6",
                  beginnerGotcha:
                        'Truyền bài toán đa lớp (3 lớp trở lên) vào `precision_score`/`recall_score`/`f1_score` mà quên đổi `average="binary"` mặc định sang `"macro"` hoặc `"weighted"` sẽ báo lỗi `ValueError: Target is multiclass but average=\'binary\'`!',
                  realWorldLink:
                        "Chọn thước đo phân loại phù hợp khi đánh giá các lớp âm thanh có tần suất khác nhau.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [20, 40, 41] },
                  ],
            },
            {
                  id: "u-6-4-4",
                  unitCode: "6.2.14",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Confusion Matrix & ConfusionMatrixDisplay",
                  signature:
                        "confusion_matrix(y_true, y_pred) | ConfusionMatrixDisplay.from_predictions(y_true, y_pred)",
                  meaning: "• `confusion_matrix(y_true, y_pred)` đếm dự đoán đúng/sai; hàng là nhãn thật, cột là nhãn dự đoán.\n• `ConfusionMatrixDisplay.from_predictions` dựng hình từ `y_true` và `y_pred` để nhìn các cặp lớp bị nhầm.\n• Với hai lớp, các ô có thể đọc thành TN, FP, FN, TP; với nhiều lớp, mỗi hàng/cột tương ứng một lớp.",
                  why: "Đánh giá công bằng bài toán lệch lớp, vẽ nhanh ma trận nhầm lẫn rõ số bằng `ConfusionMatrixDisplay` và xuất `classification_report` ra `DataFrame`.",
                  dataMechanism:
                        "Với nhãn `[0,0,1,1]` và dự đoán `[0,1,1,0]`, ma trận là `[[1,1],[1,1]]`: mỗi lớp có một dự đoán đúng và một dự đoán nhầm.",
                  exampleFromNotebook:
                        "from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay\nimport matplotlib.pyplot as plt\ny_true = [0, 0, 1, 1]\ny_pred = [0, 1, 1, 0]\nprint(confusion_matrix(y_true, y_pred))\nConfusionMatrixDisplay.from_predictions(y_true, y_pred)\nplt.close()",
                  exampleOutput: "[[1 1]\n [1 1]]",
                  beginnerGotcha:
                        "Kiểm tra thứ tự hàng/cột và danh sách nhãn khi đọc ma trận; chỉ nhìn số trên đường chéo có thể bỏ qua loại lỗi mô hình đang mắc.",
                  realWorldLink:
                        "Ma trận nhầm lẫn giúp xem mô hình đang nhầm lớp nào trong bài toán thu nhập và âm thanh.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [36, 37] },
                        { nbId: "urbansound8k_cnn", cells: [40, 41] },
                  ],
            },
            {
                  id: "u-6-4-4f",
                  unitCode: "6.2.15",
                  stageOrder: 6,
                  lessonGroup: "6.2",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Báo cáo theo lớp với classification_report",
                  signature:
                        "classification_report(y_true, y_pred, output_dict=True, zero_division=0)",
                  meaning: "• `classification_report` tổng hợp Precision, Recall, F1-score và số mẫu (`support`) cho từng lớp.\n• Báo cáo cũng có thể gồm Macro average và Weighted average để so sánh cách gộp điểm.\n• `output_dict=True` trả cấu trúc từ điển để đọc hoặc chuyển thành bảng.",
                  why: "Xem kết quả theo từng lớp thay vì để điểm tổng che khuất lớp ít mẫu.",
                  dataMechanism:
                        "Hàm đếm kết quả theo nhãn rồi tính các thước đo cho từng lớp; `zero_division=0` chọn giá trị an toàn khi một phép chia không có mẫu.",
                  exampleFromNotebook:
                        'from sklearn.metrics import classification_report\ny_true = [0, 0, 0, 1, 1]\ny_pred = [0, 0, 1, 1, 0]\nreport = classification_report(y_true, y_pred, output_dict=True, zero_division=0)\nprint("classes:", sorted(k for k in report if k in ["0", "1"]))\nprint("macro F1:", round(report["macro avg"]["f1-score"], 2))',
                  exampleOutput: "classes: ['0', '1']\nmacro F1: 0.58",
                  beginnerGotcha:
                        "Khi lớp không có dự đoán nào, chọn rõ `zero_division` để biết báo cáo sẽ thể hiện trường hợp đó ra sao.",
                  realWorldLink:
                        "Báo cáo theo từng lớp giúp phân tích các mức thu nhập hoặc lớp âm thanh bị nhận diện sai.",
            },
            {
                  id: "u-6-2-3b",
                  unitCode: "6.2b.1",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Pipeline & make_pipeline (ghép tiền xử lý với mô hình)",
                  signature:
                        'Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]) | make_pipeline(...)',
                  meaning: "• `Pipeline` nối các bước biến đổi theo thứ tự, rồi đưa kết quả vào mô hình cuối.\n• `.fit()` học các bước trung gian trên phần dữ liệu huấn luyện; `.predict()` áp dụng lại các phép biến đổi đã học trước khi dự đoán.\n• `make_pipeline` tạo Pipeline với tên bước tự sinh; Pipeline giúp đặt tiền xử lý bên trong từng lượt đánh giá để tránh rò rỉ.",
                  why: "Gom tiền xử lý và mô hình vào một khối duy nhất để `.fit(X_train, y_train)` và `.predict(X_test)` chạy theo cùng một luồng. Khi đánh giá bằng kiểm chứng chéo (chia dữ liệu thành nhiều lượt train/đánh giá), mỗi lượt fit `Pipeline` trên phần train của lượt đó rồi biến đổi phần đánh giá bằng các thống kê đã học, tránh để bước tiền xử lý học từ phần đang được đánh giá.",
                  dataMechanism:
                        "Khi gọi `pipe.fit(X_train, y_train)`, các bước trung gian lần lượt học và biến đổi Train. Khi gọi `pipe.predict(X_new)`, chúng chỉ áp dụng thống kê đã học rồi chuyển dữ liệu tới mô hình cuối.",
                  exampleFromNotebook:
                        "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nX = [[0.0], [1.0], [5.0], [6.0]]\ny = [0, 0, 1, 1]\npipe = make_pipeline(StandardScaler(), LogisticRegression()).fit(X, y)\nprint(pipe.predict([[5.5]]))",
                  exampleOutput: "[1]",
                  beginnerGotcha:
                        "Khi chia dữ liệu thành nhiều lượt để đánh giá, chuẩn hóa toàn bộ bảng trước các lượt chia sẽ làm lộ thống kê của phần đánh giá. Đặt scaler trong `Pipeline` để mỗi lượt chỉ fit nó trên phần train của lượt đó.",
                  realWorldLink:
                        "Gom bước chuẩn hóa và mô hình SVM thành một quy trình fit/dự đoán thống nhất.",
                  tier: "core",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [20] }],
            },
            {
                  id: "u-6-2-3g",
                  unitCode: "6.2b.2",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Biến đổi từng nhóm cột với ColumnTransformer",
                  signature:
                        'ColumnTransformer([("num", scaler, num_cols), ("cat", encoder, cat_cols)])',
                  meaning: "• Bảng có thể chứa cột số và cột danh mục cần phép biến đổi khác nhau.\n• `ColumnTransformer` nhận tên bước, transformer và danh sách cột cho từng nhóm rồi ghép kết quả.\n• Đặt nó trong Pipeline để mỗi lần fit chỉ học từ phần huấn luyện tương ứng.",
                  why: "Kết hợp xử lý số và danh mục mà không phải biến đổi toàn bảng theo cùng một cách.",
                  dataMechanism:
                        "Bước `num` chuẩn hóa cột tuổi, còn bước `cat` tạo cột 0/1 cho thành phố; hai đầu ra được ghép thành một ma trận đặc trưng cho mô hình.",
                  exampleFromNotebook:
                        'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LogisticRegression\nimport pandas as pd\ndf = pd.DataFrame({"age": [20, 45, 25, 50], "city": ["HN", "HCM", "HN", "HCM"]})\ny = [0, 1, 0, 1]\nprep = ColumnTransformer([("num", StandardScaler(), ["age"]), ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"])])\npipe = make_pipeline(prep, LogisticRegression()).fit(df, y)\nprint(pipe.predict(pd.DataFrame({"age": [48], "city": ["HCM"]})))',
                  exampleOutput: "[1]",
                  beginnerGotcha:
                        "Tên cột trong danh sách phải khớp dữ liệu đầu vào; chỉ định nhầm nhóm có thể khiến transformer nhận kiểu dữ liệu không phù hợp.",
                  realWorldLink:
                        "Xử lý đồng thời cột số và cột danh mục trong cùng một quy trình dự đoán.",
            },
            {
                  id: "u-6-1-5b",
                  unitCode: "6.2b.3",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Tuyển chọn Đặc trưng — Nhóm Filter (SelectKBest)",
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
                  tier: "later",
            },
            {
                  id: "u-6-1-5c",
                  unitCode: "6.2b.4",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Tuyển chọn Đặc trưng theo Mô hình: Wrapper (RFE) & Embedded (SelectFromModel)",
                  signature:
                        "RFE(est, n_features_to_select=2) | SelectFromModel(est, threshold='mean')",
                  meaning: "Khác với `Filter` chấm từng cột riêng, hai cách này dùng một mô hình có điểm quan trọng cho từng cột. **Wrapper (`RFE`)** huấn luyện mô hình nhiều lần, mỗi vòng loại cột có điểm quan trọng thấp nhất cho tới khi còn `n_features_to_select` cột. **Embedded (`SelectFromModel`)** huấn luyện mô hình một lần rồi giữ các cột có điểm quan trọng vượt ngưỡng `threshold`; với cây quyết định, điểm này là `feature_importances_`, biểu thị mức đóng góp của cột vào các phép chia của cây.",
                  why: "Xét được tương tác giữa nhiều cột cùng lúc thay vì chấm từng cột độc lập như `SelectKBest`.",
                  dataMechanism:
                        'Chia dữ liệu trước, rồi chỉ fit bộ chọn cột trên `Train`. Trong ví dụ, cây quyết định cung cấp `feature_importances_`; `RFE(..., n_features_to_select=2)` lặp lại việc huấn luyện để chọn đúng `2` cột, còn `SelectFromModel(..., threshold="mean")` giữ các cột có điểm ít nhất bằng trung bình. Số cột được giữ bởi `SelectFromModel` phụ thuộc điểm số và ngưỡng; hai phương thức có thể chọn kết quả khác nhau.',
                  exampleFromNotebook:
                        'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.feature_selection import RFE, SelectFromModel\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_classification(n_samples=60, n_features=5, n_informative=2, random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\nbase = DecisionTreeClassifier(max_depth=3, random_state=42)\nrfe = RFE(base, n_features_to_select=2).fit(X_tr, y_tr)\nsfm = SelectFromModel(base, threshold="mean").fit(X_tr, y_tr)\nprint("RFE mask:", rfe.get_support(), "test shape:", rfe.transform(X_te).shape)\nprint("SFM mask:", sfm.get_support(), "test shape:", sfm.transform(X_te).shape)',
                  exampleOutput:
                        "RFE mask: [ True False False  True False] test shape: (18, 2)\nSFM mask: [ True False False False False] test shape: (18, 1)",
                  beginnerGotcha:
                        "Fit bộ chọn đặc trưng trên Train, không dùng nhãn Test để quyết định cột được giữ. Mô hình cây không cần chuẩn hóa chỉ để tính `feature_importances_`; mô hình khác có thể có nhu cầu khác nhau.",
                  realWorldLink:
                        "Rút gọn đặc trưng dựa trên trọng số hoặc độ quan trọng của mô hình.",
                  tier: "later",
            },
            {
                  id: "u-6-2-4b",
                  unitCode: "6.2b.5",
                  stageOrder: 6,
                  lessonGroup: "6.2b",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Kết hợp Mô hình bằng Bỏ phiếu: VotingClassifier (hard vs soft)",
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
                  tier: "later",
            },
            {
                  id: "u-6-3-1",
                  unitCode: "6.3.1",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Học Không Giám sát & Phân cụm K-Means (cluster_centers_, labels_, inertia_)",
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
                        "Nếu các cột có thang đo khác nhau, cột có giá trị lớn hơn có thể chi phối khoảng cách Euclidean của `KMeans`; khi đó chuẩn hóa như `StandardScaler` thường hữu ích. Nếu các cột đã cùng thang đo phù hợp, việc chuẩn hóa không phải lúc nào cũng cần thiết. Các số `0, 1, 2` trong `labels_` chỉ là mã định danh nhóm, không mang ý nghĩa lớn hơn hay nhỏ hơn.",
                  realWorldLink:
                        "Khởi đầu trụ cột Clustering trong Học không giám sát của Scikit-learn.",
                  tier: "later",
            },
            {
                  id: "u-6-3-1b",
                  unitCode: "6.3.2",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Chọn Số Cụm & Đánh giá Cụm (Elbow Method vs silhouette_score)",
                  signature:
                        "km.inertia_ (Elbow) | silhouette_score(X, labels)",
                  meaning: "Không có nhãn `y` nên ta không dùng `Accuracy` để chọn số cụm `k`. Nếu chỉ nhìn `inertia_`, tăng `k` thì `inertia_` giảm hoặc giữ nguyên (khi `k = N`, mỗi điểm tự làm tâm nên `inertia_ = 0`), vì vậy chọn `inertia_` nhỏ nhất sẽ không hợp lý. **Elbow Method** vẽ `inertia_` theo `k` để tìm nơi thêm cụm làm giảm `inertia_` ít hơn. **`silhouette_score`** lấy trung bình điểm silhouette của từng mẫu; mỗi điểm được tính bằng `(b - a) / max(a, b)`, trong đó `a` là khoảng cách trung bình đến các điểm cùng cụm và `b` là khoảng cách trung bình đến cụm gần nhất khác. Điểm gần `1` gợi ý cụm tách rõ, gần `0` là chồng lấn, còn điểm âm gợi ý mẫu có thể gần cụm khác hơn cụm đang được gán.",
                  why: "Có thước đo định lượng để chọn số cụm `k` hợp lý và so sánh chất lượng phân cụm giữa các thuật toán khác nhau.",
                  dataMechanism:
                        "Trên dữ liệu có 3 cụm tự nhiên: từ `k=2` sang `k=3`, `inertia` rơi mạnh từ `4.461` xuống `0.011` và `silhouette` đạt đỉnh `0.96`; tăng lên `k=4` làm `silhouette` tụt xuống `0.64` vì xé lẻ một cụm gọn sẵn.",
                  exampleFromNotebook:
                        'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nX_s = StandardScaler().fit_transform(X)\nfor k in [2, 3, 4]:\n    km = KMeans(n_clusters=k, n_init="auto", random_state=42).fit(X_s)\n    sil = silhouette_score(X_s, km.labels_)\n    print(f"k={k} -> inertia={km.inertia_:.3f}, silhouette={sil:.2f}")',
                  exampleOutput:
                        "k=2 -> inertia=4.461, silhouette=0.61\nk=3 -> inertia=0.011, silhouette=0.96\nk=4 -> inertia=0.006, silhouette=0.64",
                  beginnerGotcha:
                        "`silhouette_score` cần có ít nhất `2` cụm và ít hơn `N` cụm; nếu mọi mẫu nhận cùng một nhãn hoặc mỗi mẫu là một cụm riêng, điểm số không xác định và hàm sẽ báo lỗi.",
                  realWorldLink:
                        "Hoàn thiện đánh giá và chọn số cụm cho trụ cột Clustering.",
                  tier: "later",
            },
            {
                  id: "u-6-3-2",
                  unitCode: "6.3.3",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Phân cụm Mật độ DBSCAN (eps, min_samples & nhãn nhiễu -1)",
                  signature: "DBSCAN(eps=0.5, min_samples=3).fit_predict(X)",
                  meaning: "`KMeans` yêu cầu chọn trước `k` và gán mọi điểm cho một tâm; cách dựa trên khoảng cách này thường hợp hơn với cụm gọn, nên có thể không phù hợp với cụm hình dạng bất quy tắc hoặc dữ liệu có nhiễu. **`DBSCAN`** định nghĩa cụm theo mật độ: nếu trong bán kính **`eps`** quanh một điểm có ít nhất **`min_samples`** điểm (tính cả chính nó), điểm đó là **điểm lõi (core point)**; các điểm láng giềng nối với vùng lõi tạo thành cụm có thể uốn lượn. Điểm cô lập không nối được với cụm lõi nào nhận nhãn **`-1` (nhiễu / outlier)**.",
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
                  tier: "later",
            },
            {
                  id: "u-6-3-2b",
                  unitCode: "6.3.4",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Phân cụm Phân cấp AgglomerativeClustering",
                  signature:
                        'AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X)',
                  meaning: '**`AgglomerativeClustering`** (phân cụm phân cấp từ dưới lên) bắt đầu bằng việc coi **mỗi điểm là một cụm riêng**, sau đó lặp đi lặp lại việc **gộp 2 cụm gần nhau nhất** lại thành một cụm lớn hơn cho đến khi còn đúng `n_clusters` cụm (hoặc nếu đặt `n_clusters=None` cùng `distance_threshold=...` thì dừng khi khoảng cách gộp vượt ngưỡng). Tham số `linkage` quy định cách đo độ gần giữa hai cụm: **`"ward"`** (mặc định, gộp cặp làm tổng phương sai nội cụm tăng ít nhất — chỉ chạy với khoảng cách Euclidean), **`"complete"`** (khoảng cách giữa 2 điểm xa nhất của 2 cụm), và **`"average"`** (khoảng cách trung bình giữa các cặp điểm). Vì đo khoảng cách nên cần chuẩn hóa thang đo (`StandardScaler`) trước khi gom cụm.',
                  why: "Tạo cấu trúc cây phân cấp tự nhiên, phù hợp khi muốn nhìn mối quan hệ lồng nhau giữa các nhóm hoặc cụm có kích thước không đều.",
                  dataMechanism:
                        'Chuẩn hóa `X` bằng `StandardScaler`, sau đó `AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X_s)` gộp dần các điểm gần nhất để trả về mảng nhãn cụm `0..2`.',
                  exampleFromNotebook:
                        'from sklearn.cluster import AgglomerativeClustering\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\nX = np.array([[0, 0], [0.2, 0.1], [5, 5], [5.1, 4.9], [0, 5], [0.1, 4.8]])\nX_s = StandardScaler().fit_transform(X)\nlabels = AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X_s)\nprint("Agglomerative labels:", labels)',
                  exampleOutput: "Agglomerative labels: [2 2 1 1 0 0]",
                  beginnerGotcha:
                        "Giống `DBSCAN`, `AgglomerativeClustering` **không có `.predict(X_new)`** cho điểm dữ liệu mới và tốn nhiều bộ nhớ khi `N` rất lớn (hàng trăm nghìn dòng) vì phải tính ma trận khoảng cách cặp.",
                  realWorldLink:
                        "Hoàn thiện bộ 3 thuật toán Clustering kinh điển (K-Means, DBSCAN, Agglomerative).",
                  tier: "later",
            },
            {
                  id: "u-6-3-3",
                  unitCode: "6.3.5",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Giảm chiều Tuyến tính: PCA & TruncatedSVD (explained_variance_ratio_)",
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
                        "Trong ví dụ này, các cột khác thang đo nên chuẩn hóa trước để cột có số lớn không lấn át các cột khác. Nếu cột đã cùng thang đo hoặc đơn vị mang ý nghĩa cần giữ, hãy chọn có chuẩn hóa theo mục tiêu phân tích. Dù chọn cách nào, chỉ fit `PCA` trên `X_train` rồi `.transform(X_test)` để tránh Data Leakage.",
                  realWorldLink:
                        "Hoàn thiện trụ cột thứ 4 (`Dimensionality reduction`) cho vector đặc trưng nhiều chiều.",
                  tier: "later",
            },
            {
                  id: "u-6-3-3b",
                  unitCode: "6.3.6",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Trực quan hóa Phi tuyến với t-SNE (TSNE)",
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
                        "`TSNE` của scikit-learn không có `.transform(X_new)` để đặt điểm mới vào bản đồ đã học, nên kết quả này chủ yếu dùng để trực quan hóa chứ không phải phép biến đổi áp dụng nhất quán cho dữ liệu mới. Khoảng cách toàn cục giữa các cụm xa nhau trên hình cũng không phản ánh nhất thiết khoảng cách thật.",
                  realWorldLink:
                        "Vẽ trực quan 2D cho embedding âm thanh và mạng nơ-ron ở các giai đoạn sau.",
                  tier: "later",
            },
            {
                  id: "u-6-3-4",
                  unitCode: "6.3.7",
                  stageOrder: 6,
                  lessonGroup: "6.3",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Phát hiện Bất thường (IsolationForest)",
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
                  tier: "later",
            },
            {
                  id: "u-6-4-1",
                  unitCode: "6.4.1",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Cross-Validation: KFold & StratifiedKFold",
                  signature: "KFold(n_splits=5) | StratifiedKFold(n_splits=5)",
                  meaning: "• Cross-Validation chia dữ liệu thành `k` phần (fold), luân phiên giữ một phần để đánh giá và dùng phần còn lại để huấn luyện.\n• `KFold` chia theo thứ tự mẫu; `shuffle=True` xáo trộn trước khi chia.\n• `StratifiedKFold` cố giữ tỷ lệ nhãn gần nhau trong mỗi fold, hữu ích khi phân loại lệch lớp.",
                  why: "Đánh giá độ ổn định của mô hình công bằng hơn và ngăn rò rỉ khi nhiều dòng dữ liệu bắt nguồn từ cùng một đối tượng gốc.",
                  dataMechanism:
                        "Với nhãn đã xếp `[0,0,0,1,1,1]`, `KFold(3)` có thể tạo các fold mất cân bằng; `StratifiedKFold(3)` cố đặt một mẫu mỗi lớp vào từng fold.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import KFold, StratifiedKFold\nimport numpy as np\nX = np.zeros((6, 1))\ny = np.array([0, 0, 0, 1, 1, 1])\nplain = [y[val].tolist() for _, val in KFold(3).split(X, y)]\nstratified = [y[val].tolist() for _, val in StratifiedKFold(3).split(X, y)]\nprint("KFold:", plain, "Stratified:", stratified)',
                  exampleOutput:
                        "KFold: [[0, 0], [0, 1], [1, 1]] Stratified: [[0, 1], [0, 1], [0, 1]]",
                  beginnerGotcha:
                        "Fold ngẫu nhiên không tự biết các dòng có cùng nguồn gốc; nếu cùng một người hoặc tệp xuất hiện ở cả Train và Validation, điểm đánh giá có thể bị lạc quan.",
                  realWorldLink:
                        "Khi nhiều mẫu đến từ cùng một nguồn, việc giữ nguồn đó trong một fold giúp tránh đánh giá lạc quan.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [16, 19] },
                  ],
            },
            {
                  id: "u-6-4-1d",
                  unitCode: "6.4.2",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Giữ nhóm nguồn bằng GroupKFold",
                  signature:
                        "GroupKFold(n_splits=3).split(X, y, groups=groups)",
                  meaning: "• `GroupKFold` giữ các mẫu có cùng mã nhóm trong cùng một fold đánh giá.\n• `groups` mô tả nguồn chung như một tệp âm thanh hoặc một người tham gia.\n• Cách chia này ngăn các bản ghi liên quan xuất hiện đồng thời ở Train và Validation.",
                  why: "Tránh đánh giá quá lạc quan khi nhiều dòng là biến thể của cùng một đối tượng gốc.",
                  dataMechanism:
                        "Mỗi lần chia giữ trọn các dòng có chung `groups` ở phía đánh giá; trong ví dụ, mỗi fold kiểm tra một group duy nhất.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import GroupKFold\nX = [[0], [1], [2], [3], [4], [5]]\ny = [0, 0, 1, 1, 0, 1]\ngroups = [10, 10, 20, 20, 30, 30]\nfolds = list(GroupKFold(n_splits=3).split(X, y, groups))\nprint("folds:", len(folds), "groups per test fold:", [len({groups[i] for i in test}) for _, test in folds])',
                  exampleOutput: "folds: 3 groups per test fold: [1, 1, 1]",
                  beginnerGotcha:
                        "Không truyền `groups` vào `.split()` thì GroupKFold không biết những dòng nào cần được giữ cùng nhau.",
                  realWorldLink:
                        "Giữ các đoạn cắt từ cùng một bản ghi âm ở cùng một fold khi đánh giá.",
            },
            {
                  id: "u-6-4-1c",
                  unitCode: "6.4.3",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Chấm điểm Cross-Validation tự động (cross_val_score & cross_validate)",
                  signature:
                        'cross_val_score(pipe, X, y, cv=5, scoring="accuracy") | cross_validate(pipe, X, y, cv=5, scoring=..., return_train_score=True)',
                  meaning: 'Sau khi biết cách chia fold (`KFold`, `StratifiedKFold`, `GroupKFold`), việc tự viết vòng lặp `for` để nhân bản mô hình, gọi `.fit()` trên `k-1` fold rồi `.score()` trên fold còn lại rất dài dòng và dễ quên tách tiền xử lý. **`cross_val_score(pipe, X, y, cv=5, scoring="accuracy")`** tự động chạy toàn bộ quy trình CV và trả về một mảng 1D gồm `k` điểm số (với phân loại và `cv=5`, mặc định dùng `StratifiedKFold(5)`). Khi cần xem nhiều thông tin hơn một mảng điểm đơn lẻ, **`cross_validate`** trả về một từ điển (`dict`) chứa **`test_score`** (điểm từng fold), **`fit_time`** (thời gian huấn luyện từng fold), **`score_time`** (thời gian chấm điểm), và tùy chọn **`train_score`** (khi bật `return_train_score=True`) hoặc nhiều thước đo `scoring` cùng lúc.',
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
                  tier: "core",
            },
            {
                  id: "u-6-4-1b",
                  unitCode: "6.4.4",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Underfitting, Overfitting & learning_curve",
                  signature:
                        "learning_curve(estimator, X, y, train_sizes=..., cv=...)",
                  meaning: "• Underfitting xảy ra khi mô hình quá đơn giản và điểm Train lẫn Validation đều thấp.\n• Overfitting xảy ra khi điểm Train cao nhưng điểm Validation thấp hơn rõ rệt.\n• `learning_curve` so sánh hai điểm số khi tăng số mẫu huấn luyện để xem thêm dữ liệu có thể giúp ích không.",
                  why: "Tránh đoán mò: biết khi nào cần thêm dữ liệu/tăng độ phức tạp (Underfit) vs khi nào cần giảm độ sâu/tăng regularization (Overfit).",
                  dataMechanism:
                        "`learning_curve` trả kích thước tập và điểm Train/Validation qua từng mức dữ liệu; khoảng cách điểm Train–Validation giúp nhận ra dấu hiệu overfit.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import learning_curve\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\nsizes, train_scores, val_scores = learning_curve(DecisionTreeClassifier(max_depth=3, random_state=42), X, y, train_sizes=[0.5, 1.0], cv=3)\nprint("sizes:", sizes.tolist(), "score shapes:", train_scores.shape, val_scores.shape)',
                  exampleOutput: "sizes: [20, 40] score shapes: (2, 3) (2, 3)",
                  beginnerGotcha:
                        "Chọn cấu hình theo điểm Validation/CV thay vì chỉ chọn mô hình có điểm Train cao nhất.",
                  realWorldLink:
                        "Đọc biểu đồ chẩn đoán quá khớp và độ hội tụ khi huấn luyện mô hình.",
                  tier: "core",
            },
            {
                  id: "u-6-4-1e",
                  unitCode: "6.4.5",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "So sánh siêu tham số với validation_curve",
                  signature:
                        "validation_curve(estimator, X, y, param_name=..., param_range=..., cv=...)",
                  meaning: "• `validation_curve` đo điểm Train và Validation khi thay đổi một siêu tham số.\n• `param_name` chọn tham số; `param_range` là các giá trị cần so sánh.\n• Chọn vùng có điểm Validation tốt mà không tạo khoảng cách Train–Validation quá lớn.",
                  why: "Giúp thấy một siêu tham số quá thấp có thể làm mô hình đơn giản, còn quá cao có thể khiến mô hình overfit.",
                  dataMechanism:
                        "Hàm fit từng giá trị trong `param_range` trên các fold rồi trả hai ma trận điểm; mỗi hàng ứng với một giá trị tham số và mỗi cột ứng với một fold.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\ntrain_scores, val_scores = validation_curve(DecisionTreeClassifier(random_state=42), X, y, param_name="max_depth", param_range=[1, 3], cv=3)\nprint("train/validation shapes:", train_scores.shape, val_scores.shape)',
                  exampleOutput: "train/validation shapes: (2, 3) (2, 3)",
                  beginnerGotcha:
                        "Không chọn tham số chỉ theo điểm Train; dùng điểm Validation/CV để tránh ưu tiên cấu hình học thuộc dữ liệu.",
                  realWorldLink:
                        "So sánh độ sâu cây theo điểm huấn luyện và kiểm chứng chéo.",
            },
            {
                  id: "u-6-4-2",
                  unitCode: "6.4.6",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "income_prediction",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "Tìm Siêu tham số với GridSearchCV (best_*, step__param)",
                  signature:
                        'GridSearchCV(pipe, {"step__param": [...]}, cv=5, scoring=...) | .best_params_ | .best_estimator_',
                  meaning: "• Siêu tham số là cấu hình chọn trước khi huấn luyện, như độ sâu cây hoặc mức phạt `C`.\n• `GridSearchCV` thử mọi tổ hợp trong lưới trên các fold rồi chọn cấu hình có điểm CV tốt nhất.\n• Với Pipeline, viết tên tham số dạng `ten_buoc__ten_tham_so`; mặc định tìm kiếm fit lại estimator tốt nhất trên dữ liệu truyền vào.",
                  why: "Tự động hóa tìm cấu hình tối ưu có kiểm chứng chéo mà vẫn bọc trọn `Pipeline` an toàn chống Data Leakage nhờ cú pháp `step__param`.",
                  dataMechanism:
                        "Lưới có 3 giá trị độ sâu và 2 giá trị lá, với 3 fold, cần `3 × 2 × 3 = 18` lượt fit trong CV; sau đó `refit=True` fit lại cấu hình thắng trên toàn bộ dữ liệu được truyền vào.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import GridSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[0], [1], [2], [3], [4], [5]]\ny = [0, 0, 0, 1, 1, 1]\nsearch = GridSearchCV(DecisionTreeClassifier(random_state=42), {"max_depth": [1, 2, 3]}, cv=3).fit(X, y)\nprint("best depth:", search.best_params_["max_depth"], "folds:", len(search.cv_results_["mean_test_score"]))',
                  exampleOutput: "best depth: 1 folds: 3",
                  beginnerGotcha:
                        "Điểm CV dùng để chọn cấu hình không phải điểm Test độc lập; giữ Test ngoài quá trình tìm kiếm.",
                  realWorldLink:
                        "Tìm cấu hình cây và rừng bằng kiểm chứng chéo là một bước thực hành trong bài toán phân loại thu nhập.",
                  tier: "core",
                  realWorldRefs: [
                        { nbId: "income_prediction", cells: [28, 29, 30, 33] },
                  ],
            },
            {
                  id: "u-6-4-2b",
                  unitCode: "6.4.7",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  tier: "core",
                  term: "Lấy mẫu cấu hình với RandomizedSearchCV",
                  signature:
                        "RandomizedSearchCV(estimator, param_distributions=..., n_iter=20, cv=5)",
                  meaning: "• `RandomizedSearchCV` chọn ngẫu nhiên `n_iter` tổ hợp từ không gian tham số rồi đánh giá bằng Cross-Validation.\n• Khác `GridSearchCV`, nó không cần thử mọi tổ hợp.\n• Hữu ích khi không gian cấu hình lớn và cần giới hạn ngân sách thử nghiệm.",
                  why: "Có thể khảo sát nhiều loại giá trị với số lượt fit được kiểm soát.",
                  dataMechanism:
                        "Trong ví dụ, đặt `n_iter=4` nghĩa là tìm kiếm đánh giá bốn cấu hình đã lấy mẫu; sau đó lưu bộ tham số và estimator có điểm CV tốt nhất.",
                  exampleFromNotebook:
                        'from sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nX, y = make_classification(n_samples=60, random_state=42)\nsearch = RandomizedSearchCV(DecisionTreeClassifier(random_state=42), {"max_depth": [1, 2, 3, 4], "min_samples_leaf": [1, 2, 3]}, n_iter=4, cv=3, random_state=42).fit(X, y)\nprint("sampled:", len(search.cv_results_["params"]), "best keys:", sorted(search.best_params_))',
                  exampleOutput:
                        "sampled: 4 best keys: ['max_depth', 'min_samples_leaf']",
                  beginnerGotcha:
                        "Với không gian tham số dạng danh sách nhỏ, một cấu hình tốt có thể không được lấy mẫu; tăng `n_iter` sẽ tăng cơ hội khảo sát nhưng cũng tăng thời gian.",
                  realWorldLink:
                        "Dùng tìm kiếm lấy mẫu khi số tổ hợp tham số cần thử quá lớn.",
            },
            {
                  id: "u-6-2-4c",
                  unitCode: "6.4.8",
                  stageOrder: 6,
                  lessonGroup: "6.4",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Kết hợp Mô hình Phân tầng: StackingClassifier (final_estimator & out-of-fold)",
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
                        "Nếu mô hình tầng 2 học từ dự đoán của mô hình nền trên đúng các dòng mà mô hình nền đã fit, các dự đoán đó có thể quá lạc quan. Dự đoán out-of-fold giúp tránh việc dùng dự đoán trên chính dòng đã fit; nó giảm một nguồn rò rỉ trong stacking nhưng không bảo đảm toàn bộ mô hình không overfit.",
                  realWorldLink:
                        "Kỹ thuật kết hợp đa mô hình phân tầng trong bài toán dữ liệu bảng.",
                  tier: "later",
            },
            {
                  id: "u-6-4-4c",
                  unitCode: "6.4b.1",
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
                        "Nên lưu cả bước tiền xử lý và mô hình trong một `Pipeline`, nếu không dữ liệu mới có thể được biến đổi khác lúc huấn luyện. `joblib.load` dùng cơ chế giải tuần tự hóa; không nạp file `.joblib` từ nguồn không đáng tin cậy vì việc này có thể thực thi mã độc.",
                  realWorldLink:
                        "Lưu mô hình đã huấn luyện để nạp lại khi cần dự đoán.",
                  tier: "core",
                  realWorldRefs: [{ nbId: "income_prediction", cells: [31] }],
            },
            {
                  id: "u-6-4-4d",
                  unitCode: "6.4b.2",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: '[Mở rộng] Xếp hạng Xác suất (ROC-AUC) & Xử lý Lệch lớp (class_weight="balanced")',
                  signature:
                        'roc_auc_score(y_true, y_prob) | LogisticRegression(class_weight="balanced")',
                  meaning: '**`ROC-AUC`** (tính bằng **`roc_auc_score(y_true, y_prob)`**) không phụ thuộc một ngưỡng cắt cố định (như `0.5`): nó quét mọi ngưỡng trên xác suất dự đoán lớp dương (`y_prob`) để vẽ đường cong giữa tỷ lệ bắt đúng ca dương **`TPR = TP / (TP + FN)`** (chính là `Recall`) và tỷ lệ báo nhầm trên ca âm **`FPR = FP / (FP + TN)`**. Diện tích dưới đường cong (`AUC`) đo khả năng mô hình **xếp xác suất của một ca Dương cao hơn một ca Âm** (`0.5` tương đương đoán ngẫu nhiên, `1.0` là xếp hạng tách biệt hoàn toàn). Còn khi huấn luyện trên dữ liệu lệch lớp, đặt **`class_weight="balanced"`** tự động tăng trọng số phạt khi đoán sai lớp hiếm theo tỉ lệ nghịch tần suất lớp.',
                  why: "Đánh giá chất lượng xếp hạng xác suất tổng thể qua `ROC-AUC` và giúp mô hình không bỏ mặc lớp thiểu số khi `.fit()`.",
                  dataMechanism:
                        'Trên tập lệch `5:1`, mô hình mặc định `LogisticRegression()` thiên về lớp `0` nên tại `x=6` chỉ dự đoán xác suất lớp `1` là `0.32` (nhãn `[0]`). Khi bật `class_weight="balanced"`, hình phạt lớp `1` tăng gấp 5 lần nên kéo xác suất lớp `1` tại `x=6` lên `0.53` (đổi dự đoán sang `[1]`).',
                  exampleFromNotebook:
                        'from sklearn.metrics import roc_auc_score\nfrom sklearn.linear_model import LogisticRegression\nimport numpy as np\ny_true = [0, 0, 1, 1]\ny_prob = [0.1, 0.4, 0.65, 0.9]\nprint("ROC-AUC:", roc_auc_score(y_true, y_prob))\nX = np.array([[0], [1], [2], [3], [4], [9]])\ny = np.array([0, 0, 0, 0, 0, 1])  # Lệch lớp 5:1\nclf_def = LogisticRegression().fit(X, y)\nclf_bal = LogisticRegression(class_weight="balanced").fit(X, y)\nprint("Default  pred [6]:", clf_def.predict([[6]]), "proba:", clf_def.predict_proba([[6]]).round(2))\nprint("Balanced pred [6]:", clf_bal.predict([[6]]), "proba:", clf_bal.predict_proba([[6]]).round(2))',
                  exampleOutput:
                        "ROC-AUC: 1.0\nDefault  pred [6]: [0] proba: [[0.68 0.32]]\nBalanced pred [6]: [1] proba: [[0.47 0.53]]",
                  beginnerGotcha:
                        "Truyền nhãn cứng `y_pred` (`0/1`) thay vì xác suất `y_prob` vào `roc_auc_score` làm mất toàn bộ thông tin xếp hạng theo ngưỡng.",
                  realWorldLink:
                        "Đo khả năng xếp hạng xác suất với `roc_auc_score` và xử lý mất cân bằng lớp lúc huấn luyện.",
                  tier: "later",
            },
            {
                  id: "u-6-4-4b",
                  unitCode: "6.4b.3",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Hiệu chỉnh Xác suất (CalibratedClassifierCV) & Tinh chỉnh Ngưỡng (Threshold Tuning)",
                  signature:
                        "CalibratedClassifierCV(est, cv=3) | y_pred = (probs[:, 1] >= 0.3).astype(int)",
                  meaning: "Con số `.predict_proba()` từ một số mô hình chưa được hiệu chỉnh chuẩn xác suất: chẳng hạn `DecisionTree` chỉ lấy tỷ lệ lớp ở lá (hay ra `0.0`/`1.0`), còn `SVC` tối ưu khoảng cách lề chứ không tối ưu xác suất. **`CalibratedClassifierCV`** bọc ngoài mô hình và dùng Cross-Validation để học một phép ánh xạ giúp xác suất đầu ra sát với tần suất đúng thực tế (vd mức `0.8` thực sự đúng khoảng `80%`). Sau đó, thay vì giữ cứng ngưỡng mặc định `0.5`, **Threshold Tuning** hạ ngưỡng xuống (vd `0.3`) để bắt thêm các ca mấp mé (tăng `Recall` khi sợ bỏ sót bệnh/gian lận), hoặc nâng lên (vd `0.7`) để tăng `Precision` khi sợ báo nhầm.",
                  why: "Điều chỉnh quyết định mô hình theo đúng chi phí sai lầm ngoài thực tế.",
                  dataMechanism:
                        "Mỗi giá trị trong `probs[:, 1]` là xác suất dự đoán cho lớp `1`. So sánh với ngưỡng `0.5` hoặc `0.3` tạo nhãn `1` nếu xác suất đạt ngưỡng, ngược lại tạo nhãn `0`; hạ ngưỡng có thể bắt thêm mẫu nhưng cũng có thể tăng báo nhầm.",
                  exampleFromNotebook:
                        'from sklearn.calibration import CalibratedClassifierCV\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nX, y = make_classification(n_samples=60, n_features=4, random_state=42)\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\ncal = CalibratedClassifierCV(DecisionTreeClassifier(max_depth=2, random_state=42), cv=3).fit(X_train, y_train)\nprobs = cal.predict_proba(X_val[:8])[:, 1]\nprint("Calibrated probs:", probs.round(2))\nprint("Threshold 0.5:   ", (probs >= 0.5).astype(int))\nprint("Threshold 0.3:   ", (probs >= 0.3).astype(int))',
                  exampleOutput:
                        "Calibrated probs: [0.77 0.77 0.77 0.12 0.77 0.12 0.37 0.12]\nThreshold 0.5:    [1 1 1 0 1 0 0 0]\nThreshold 0.3:    [1 1 1 0 1 0 1 0]",
                  beginnerGotcha:
                        "Tinh chỉnh ngưỡng `threshold` dựa trên tập `Test` là **rò rỉ dữ liệu** — bắt buộc phải chọn ngưỡng trên tập `Validation` (hoặc OOF CV) rồi mới khóa cố định để chấm lên `Test`!",
                  realWorldLink:
                        "Hiệu chỉnh xác suất và ngưỡng quyết định cho bài toán lệch lớp.",
                  tier: "later",
            },
            {
                  id: "u-6-4-5",
                  unitCode: "6.4b.4",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Kiểm định Giả thuyết Thống kê (p-value, ttest_ind & chi2_contingency)",
                  signature:
                        "stats.ttest_ind(a, b) | stats.chi2_contingency(table)",
                  meaning: 'Khi mô hình A hơn mô hình B `1.5%` trên vài lần chạy, làm sao biết đó là khác biệt thật hay chỉ do dao động ngẫu nhiên? **Kiểm định giả thuyết** đặt giả thuyết rỗng `H0` ("không có khác biệt hay liên hệ nào") rồi tính **`p-value`** — xác suất quan sát được kết quả cực đoan ít nhất như mẫu hiện tại nếu `H0` và các giả định kiểm định đúng (lưu ý `p-value` **không phải** xác suất `H0` đúng). Nếu `p-value` nhỏ hơn ngưỡng chọn trước (thường `0.05`), ta bác bỏ `H0`. **`ttest_ind(a, b)`** so sánh trung bình 2 nhóm số độc lập (mặc định giả định phương sai bằng nhau; truyền `equal_var=False` để dùng Welch\'s t-test khi phương sai khác nhau); **`chi2_contingency(table)`** kiểm tra xem 2 biến phân loại có liên hệ với nhau không trên bảng tần suất chéo (`pd.crosstab`).',
                  why: "Tránh kết luận vội vàng từ chênh lệch ngẫu nhiên trên cỡ mẫu nhỏ và kiểm định liên hệ giữa các biến phân loại khi khám phá dữ liệu.",
                  dataMechanism:
                        "`ttest_ind` trả về `(t_stat, p_value)`; `chi2_contingency` trả về bộ 4 `(chi2_stat, p_value, dof, expected)`. Trong ví dụ, `t_stat = 7.35` (`p = 0.0018 < 0.05`) và `chi2 = 18.05` (`p = 2.2e-05 < 0.05`) đều bác bỏ `H0`.",
                  exampleFromNotebook:
                        'from scipy import stats\nt_stat, p_t = stats.ttest_ind([0.81, 0.82, 0.80], [0.75, 0.74, 0.76])\nchi2, p_c, _, _ = stats.chi2_contingency([[30, 10], [10, 30]])\nprint("t:", round(float(t_stat), 2), "p_ttest:", round(float(p_t), 4), "| chi2:", round(float(chi2), 2), "p_chi2:", round(float(p_c), 6))',
                  exampleOutput:
                        "t: 7.35 p_ttest: 0.0018 | chi2: 18.05 p_chi2: 2.2e-05",
                  beginnerGotcha:
                        'Đừng đồng nhất `p < 0.05` với "khác biệt lớn có ích thực tế": với bảng hàng trăm nghìn dòng, một chênh lệch cực nhỏ vô nghĩa ngoài đời cũng cho `p < 1e-10`.',
                  realWorldLink:
                        "Dùng kiểm định thống kê để thận trọng hơn khi diễn giải khác biệt giữa các kết quả.",
                  tier: "later",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [35] }],
            },
            {
                  id: "u-6-4-5c",
                  unitCode: "6.4b.5",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Đo Tương quan Tuyến tính vs Đơn điệu (pearsonr vs spearmanr)",
                  signature: "stats.pearsonr(x, y) | stats.spearmanr(x, y)",
                  meaning: "Để đo mức độ đi cùng nhau giữa 2 cột số, `scipy.stats` cung cấp hai phép đo có hệ số trong `[-1, 1]`: **`pearsonr`** đo mức độ dữ liệu bám theo một đường thẳng tuyến tính và có thể bị ảnh hưởng mạnh bởi điểm ngoại lệ. **`spearmanr`** đổi giá trị thành thứ hạng trước khi đo tương quan; nó nhận diện xu hướng tăng hoặc giảm đơn điệu (kể cả quan hệ cong đơn điệu). Việc dùng thứ hạng làm giảm ảnh hưởng của khoảng cách giá trị cực lớn, nhưng thứ hạng vẫn có thể thay đổi khi có ngoại lệ.",
                  why: "Chọn đúng hệ số tương quan giúp không bỏ sót mối liên hệ phi tuyến hoặc bị vài điểm ngoại lệ bóp méo kết luận.",
                  dataMechanism:
                        "Cả hai hàm trả về đối tượng kết quả có thể giải nén thành `(r, p_value)`. Trong ví dụ `[1, 2, 3, 4, 100]` vs `[2, 4, 6, 8, 9]`, điểm ngoại lệ `100` kéo `pearsonr` tụt xuống `0.64` (`p = 0.24`, không đủ ý nghĩa tuyến tính), còn `spearmanr` thấy thứ tự hạng tăng khớp hoàn toàn nên đạt `1.0` (`p = 0.0`).",
                  exampleFromNotebook:
                        'from scipy import stats\nx = [1, 2, 3, 4, 100]\ny = [2, 4, 6, 8, 9]\nr_p, p_p = stats.pearsonr(x, y)\nr_s, p_s = stats.spearmanr(x, y)\nprint("Pearson:", round(float(r_p), 2), "p=", round(float(p_p), 3), "| Spearman:", round(float(r_s), 2), "p=", round(float(p_s), 3))',
                  exampleOutput: "Pearson: 0.64 p= 0.24 | Spearman: 1.0 p= 0.0",
                  beginnerGotcha:
                        "**Tương quan cao (`r ≈ 0.9`) không chứng minh quan hệ nhân quả** (hai biến có thể cùng chịu ảnh hưởng bởi một biến thứ 3). Ngoài ra `pearsonr = 0` chỉ có nghĩa là không có quan hệ *đường thẳng*, vẫn có thể có quan hệ chữ U đối xứng.",
                  realWorldLink:
                        "Đo tương quan đặc trưng số khi phân tích dữ liệu (EDA) có điểm ngoại lệ hoặc quan hệ phi tuyến.",
                  tier: "later",
            },
            {
                  id: "u-6-4-5b",
                  unitCode: "6.4b.6",
                  stageOrder: 6,
                  lessonGroup: "6.4b",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  term: "[Mở rộng] Phân phối Xác suất với scipy.stats (norm, binom: pdf, cdf, ppf)",
                  signature:
                        "stats.norm(loc=0, scale=1).pdf(0) | .cdf(1.96) | .ppf(0.975) | stats.binom(n=10, p=0.5).pmf(5)",
                  meaning: "Để tính xác suất hay tìm ngưỡng phân vị lý thuyết thay vì đếm thủ công, `scipy.stats` cung cấp các đối tượng phân phối như **`norm`** (phân phối chuẩn hình chuông cho số liên tục với trung bình `loc` và độ lệch chuẩn `scale`) và **`binom`** (phân phối nhị thức đếm số lần thành công trong `n` lần thử độc lập, xác suất mỗi lần là `p`). Cả hai dùng chung bộ phương thức chuẩn: **`.pdf(x)`** / **`.pmf(k)`** (mật độ tại `x` / xác suất tại đúng số nguyên `k`), **`.cdf(x)`** (xác suất tích lũy `P(X <= x)`), và **`.ppf(q)`** (hàm ngược: cho xác suất tích lũy `q` để tìm lại ngưỡng giá trị `x`).",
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
                  tier: "later",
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
                  prompt: "Sau khi estimator đã học xong, phương thức nào dùng để tạo nhãn dự đoán cho các dòng mới thay vì áp dụng một phép biến đổi đặc trưng?",
                  options: [
                        ".fit(X, y)",
                        ".transform(X)",
                        ".predict(X)",
                        ".fit_transform(X)",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`.predict(X)` tạo dự đoán từ estimator đã fit; `.transform(X)` áp dụng phép biến đổi đã học lên đặc trưng. `.fit()` học từ dữ liệu, còn `.fit_transform()` gộp học và biến đổi cho transformer.",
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
                  prompt: "Vì sao cần chia dữ liệu trước khi tính các ngưỡng phân vị dùng để tạo nhãn?",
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
                  prerequisites: ["u-6-1-4e"],
                  assesses: ["u-6-1-4e"],
                  prompt: "Tập đánh giá có thể chứa một danh mục chưa xuất hiện khi fit. Cấu hình nào để `OneHotEncoder` biến danh mục đó thành hàng toàn số 0 khi transform?",
                  options: [
                        '`OneHotEncoder(handle_unknown="ignore")`',
                        '`OneHotEncoder(handle_unknown="error")`',
                        '`OrdinalEncoder(handle_unknown="ignore")`',
                        '`StandardScaler(handle_unknown="ignore")`',
                  ],
                  correctIndex: 0,
                  explanation:
                        '`handle_unknown="ignore"` giữ phép biến đổi chạy được và mã hóa danh mục mới thành hàng toàn số 0; chế độ `error` sẽ dừng với `ValueError`.',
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
                  prompt: "Trong `LogisticRegression(C=...)`, giảm giá trị `C` từ `10.0` xuống `0.01` có tác dụng gì?",
                  options: [
                        "Tăng tốc độ học của thuật toán lên gấp 1000 lần",
                        "Chuyển từ regularization `L2` sang regularization `L1`",
                        "Tăng mạnh hình phạt regularization, giới hạn hệ số lớn và làm mô hình đơn giản hơn",
                        "Giảm hình phạt regularization, cho phép các hệ số lớn hơn",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`C` nhỏ tương ứng mức phạt regularization mạnh hơn; trên LogisticRegression, điều đó thường hạn chế các hệ số lớn.",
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
                  prerequisites: ["u-6-2-1c"],
                  assesses: ["u-6-2-1c"],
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
                  prerequisites: [
                        "u-6-2-3",
                        "u-6-2-3d",
                        "u-6-2-3b",
                        "u-6-2-3c",
                  ],
                  assesses: ["u-6-2-3", "u-6-2-3d", "u-6-2-3b", "u-6-2-3c"],
                  prompt: "Chọn tất cả phát biểu đúng về `DecisionTree`, `RandomForest`, `SVC` và `Pipeline`:",
                  options: [
                        "`RandomForest` huấn luyện nhiều cây trên các mẫu được lấy ngẫu nhiên rồi tổng hợp dự đoán",
                        "Khi fit riêng trên tập train/từng fold CV, `make_pipeline(StandardScaler(), SVC())` học scaler trên phần train rồi áp dụng nó lên phần đánh giá",
                        '`SVC` với `kernel="rbf"` cho kết quả không đổi dù đơn vị các cột khác nhau rất nhiều',
                        "`max_depth` đặt giới hạn số tầng mà cây quyết định có thể phát triển",
                        "Khi `Pipeline` được đưa vào CV, scaler được fit một lần trên toàn bộ dữ liệu trước khi chia fold",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "Đúng: `RandomForest` tổng hợp dự đoán từ nhiều cây; `max_depth` giới hạn độ sâu; và khi Pipeline được đánh giá theo fold, scaler được fit trên phần train của fold đó. `SVC` RBF nhạy với thang đo, còn Pipeline không fit scaler một lần trên toàn dữ liệu trước CV.",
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
                        "Scaler được fit trên toàn bộ dữ liệu trước khi chia nên mỗi fold dùng chung thống kê",
                        "Bước scale học thống kê trên phần train của từng lượt rồi áp dụng cùng thống kê lên phần đánh giá",
                        "Pipeline làm cho dữ liệu đánh giá không còn cần được biến đổi",
                        "Pipeline tự chia dữ liệu thành train và test trước khi fit",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`Pipeline` bảo đảm bước chuẩn hóa chỉ học thống kê trên dữ liệu huấn luyện của từng fold/split và áp dụng thuần `.transform()` lên tập đánh giá.",
            },
            {
                  id: "q-6-2-4-a",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3d", "u-6-2-4"],
                  assesses: ["u-6-2-4"],
                  prompt: "Điểm khác biệt kiến trúc giữa `RandomForest` và `GradientBoosting` là gì?",
                  options: [
                        "`RandomForest` huấn luyện nhiều cây rồi gộp kết quả; `GradientBoosting` thêm cây tuần tự để giảm hàm mất mát",
                        "`GradientBoosting` chỉ chạy được phân loại nhị phân, còn `RandomForest` chạy đa lớp",
                        "`RandomForest` cần chuẩn hóa mọi đặc trưng về `[0, 1]` trước khi chia cây",
                        "Các cây trong `GradientBoosting` được fit độc lập rồi mới gộp kết quả",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`RandomForest` gộp nhiều cây đã huấn luyện, còn `GradientBoosting` thêm các cây theo thứ tự để tiếp tục giảm hàm mất mát.",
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
                        "Dự đoán out-of-fold được tạo trên các dòng mà mô hình nền không dùng để fit trong lượt đó; nhờ vậy `final_estimator` không chỉ học từ dự đoán in-sample quá lạc quan.",
            },
            {
                  id: "q-6-3-1-a",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-3-1"],
                  assesses: ["u-6-3-1"],
                  prompt: "Với `KMeans` dùng khoảng cách Euclidean, vì sao cột `doanh_thu` trong bảng có giá trị hàng chục nghìn có thể chi phối cột `tuổi` chỉ từ `20` đến `60` nếu chưa chuẩn hóa?",
                  options: [
                        "Khoảng cách giữa các giá trị doanh thu có thể lớn hơn nhiều, nên đóng góp lớn hơn vào khoảng cách giữa các dòng",
                        "`KMeans` bỏ qua mọi cột có giá trị nhỏ hơn `100`",
                        "Tâm cụm được tính bằng trung vị nên doanh thu không ảnh hưởng tới phép chia",
                        "Số cụm `k` tự động gán trọng số thấp hơn cho cột có giá trị lớn",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`KMeans` so sánh khoảng cách Euclidean; chênh lệch số học lớn ở một cột có thể lấn át chênh lệch ở cột khác nếu các thang đo không phù hợp.",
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
                  prerequisites: ["u-6-4-1d"],
                  assesses: ["u-6-4-1d"],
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
                  prerequisites: ["u-6-4-4e"],
                  assesses: ["u-6-4-4e"],
                  prompt: "Khi dữ liệu có 98% lớp âm và 2% lớp dương, muốn so sánh chất lượng dự đoán của từng lớp mà không để lớp đông lấn át kết quả, nên chọn thước đo nào?",
                  options: [
                        "Training Loss",
                        "Số lượng dự đoán đúng",
                        "Accuracy",
                        "Macro-F1",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`Macro-F1` tính F1 riêng cho mỗi lớp rồi lấy trung bình với trọng số bằng nhau, nên lớp ít mẫu vẫn có tiếng nói ngang với lớp đông.",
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
                        "`spearmanr` đo tương quan trên thứ hạng nên phù hợp để nhận diện xu hướng đơn điệu không tuyến tính; thứ hạng vẫn có thể thay đổi khi có ngoại lệ.",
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
                  prompt: 'Vì sao nên huấn luyện `DummyClassifier(strategy="most_frequent")` trước khi đánh giá một mô hình phân loại phức tạp trên tập dữ liệu mất cân bằng lớp?',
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
                  prerequisites: ["u-6-1-3c"],
                  assesses: ["u-6-1-3c"],
                  prompt: 'Khi cột phân loại kiểu chữ (như `"east"`, `"west"`, `NaN`) có ô thiếu, cấu hình `SimpleImputer` nào điền bằng giá trị xuất hiện nhiều nhất?',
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
                  prerequisites: ["u-6-2-4"],
                  assesses: ["u-6-2-4"],
                  prompt: "Điều gì đúng về HistGradientBoostingClassifier khi một cột số có giá trị thiếu?",
                  options: [
                        "Có thể xử lý NaN trực tiếp trong quá trình fit",
                        "Bắt buộc xóa mọi dòng chứa NaN trước khi fit",
                        "Tự biến mọi NaN thành nhãn lớp mới",
                        "Chỉ xử lý NaN nếu dữ liệu đã qua OneHotEncoder",
                  ],
                  correctIndex: 0,
                  explanation:
                        "HistGradientBoostingClassifier hỗ trợ giá trị thiếu trong các đặc trưng số; hành vi này không có nghĩa mọi estimator đều xử lý NaN như vậy.",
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
                        "Gần `+1` nghĩa là điểm thường gần cụm khác hơn cụm được gán; gần `0` nghĩa là cụm tách rõ",
                        "Gần `+1` nghĩa là điểm gần cụm của mình hơn cụm gần nhất khác; gần `0` gợi ý chồng lấn, còn số âm có thể báo điểm gần cụm khác hơn",
                        "Gần `0` nghĩa là mọi điểm nằm đúng tại tâm cụm và không có khoảng cách nội cụm",
                        "Giá trị âm chứng minh các cụm có thể phân tách hoàn hảo bằng một đường thẳng",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`silhouette_score` so sánh khoảng cách tới cụm đang gán với khoảng cách tới cụm gần nhất khác: điểm gần `+1` gợi ý tách rõ, gần `0` gợi ý chồng lấn, còn số âm có thể cho thấy điểm gần cụm khác hơn.",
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
                        '`precision_score`, `recall_score` và `f1_score` mặc định `average="binary"`; với bài toán đa lớp (≥ 3 lớp) phải chỉ định `average="macro"` hoặc `"weighted"`.',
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
                        "`StandardScaler()` bọc bên ngoài mô hình `LogisticRegression` cho nhãn số thực",
                        "`PCA(n_components=1)` thay thế toàn bộ bước huấn luyện mô hình dự đoán cơ bản",
                  ],
                  correctIndex: 1,
                  explanation:
                        '`DummyRegressor(strategy="median")` dự đoán mọi mẫu bằng trung vị tập Train, tạo mốc tối thiểu cho bài toán hồi quy (tương ứng `DummyClassifier` cho phân loại).',
            },
            {
                  id: "q-6-2-3d-perm",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3d", "u-6-2-3f"],
                  assesses: ["u-6-2-3f"],
                  prompt: "Vì sao nên dùng `permutation_importance` trên tập `Validation`/`Test` thay vì chỉ đọc `.feature_importances_` có sẵn từ `RandomForest`?",
                  options: [
                        "Vì `RandomForest` không có thuộc tính `.feature_importances_` sau khi gọi `.fit()`",
                        "Vì `permutation_importance` đo mức giảm điểm trên dữ liệu đánh giá khi xáo từng cột, còn `.feature_importances_` tóm tắt các phép chia của rừng",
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
                  prompt: "Đã có `y_true` và `y_pred`; phương thức nào trong `sklearn.metrics` dựng ma trận nhầm lẫn từ hai mảng nhãn đó?",
                  options: [
                        "`ConfusionMatrixDisplay.from_predictions(y_true, y_pred)`",
                        "`confusion_matrix(y_true, y_pred).predict()`",
                        "`classification_report(y_true, y_pred).plot()`",
                        "`accuracy_score(y_true, y_pred).imshow()`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ConfusionMatrixDisplay.from_predictions` nhận nhãn thật và nhãn dự đoán để tính rồi vẽ ma trận nhầm lẫn.",
            },
            {
                  id: "q-6-4-3-read",
                  notebookId: "general",
                  difficulty: "advanced",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-3b", "u-6-4-2"],
                  assesses: ["u-6-4-2"],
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
                        '`80 * 0.25 = 20` mẫu test; `Pipeline` đặt tên bước là `"clf"` nên `GridSearchCV` truy cập siêu tham số `C` bằng cú pháp `"clf__C"` (gạch dưới kép), giúp fitting `StandardScaler` tách biệt trong từng fold CV.',
            },
            {
                  id: "q-6-1-4b-ordinal",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-4b"],
                  assesses: ["u-6-1-4b"],
                  prompt: "Để mã hóa thứ tự `Thấp < Trung < Cao` đúng như ý nghĩa dữ liệu, cấu hình nào phù hợp?",
                  options: [
                        '`OrdinalEncoder(categories=[["Thấp", "Trung", "Cao"]])`',
                        "`OrdinalEncoder()` trên mọi danh mục mà không kiểm tra thứ tự",
                        "`StandardScaler()` trực tiếp trên chữ",
                        "Gán số theo thứ tự chữ cái rồi coi khoảng cách là có ý nghĩa",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Truyền danh sách `categories` giúp `OrdinalEncoder` ánh xạ theo thứ tự tự nhiên đã nêu thay vì dựa vào thứ tự sắp xếp mặc định.",
            },
            {
                  id: "q-6-2-1-linear",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-1"],
                  assesses: ["u-6-2-1"],
                  prompt: "Fit `LinearRegression` trên các cặp đầu vào–mục tiêu trong đoạn code. Mô hình dự đoán bao nhiêu cho một đầu vào mới là `4`?",
                  codeSnippet:
                        "from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit([[0], [2], [5]], [3, 9, 18])\nprint(model.predict([[4]]).round(1))",
                  options: ["`[12.]`", "`[15.]`", "`[13.]`", "`[14.]`"],
                  correctIndex: 1,
                  explanation:
                        "Các cặp huấn luyện nằm trên quan hệ `y = 3x + 3`, nên dự đoán tại `x=4` là `15`.",
            },
            {
                  id: "q-6-4-1e-validation",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-1e"],
                  assesses: ["u-6-4-1e"],
                  prompt: "Muốn so sánh điểm Train và Validation khi thay `max_depth` từ `1` đến `5`, nên dùng hàm nào?",
                  options: [
                        "`learning_curve` chỉ thay đổi số mẫu",
                        '`validation_curve` với `param_name="max_depth"`',
                        "`GroupKFold` để thay đổi độ sâu",
                        "`train_test_split` để tự chọn siêu tham số",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`validation_curve` thay đổi một siêu tham số theo `param_range` và trả điểm Train/Validation cho các giá trị đó.",
            },
            {
                  id: "q-6-4-2b-randomized",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-2b"],
                  assesses: ["u-6-4-2b"],
                  prompt: "Khi không gian siêu tham số rất lớn và muốn giới hạn số cấu hình được thử, lựa chọn nào phù hợp?",
                  options: [
                        "`GridSearchCV` luôn thử đúng một cấu hình",
                        "`RandomizedSearchCV` với `n_iter` giới hạn số lần lấy mẫu",
                        "`KFold` tự chọn cấu hình mô hình",
                        "`cross_val_score` tự thay mọi siêu tham số",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`RandomizedSearchCV` lấy tối đa `n_iter` cấu hình ngẫu nhiên rồi đánh giá chúng bằng kiểm chứng chéo.",
            },
            {
                  id: "q-6-1-3c-median",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-1-3c"],
                  assesses: ["u-6-1-3c"],
                  prompt: "Imputer học trung vị từ cột Train `[2, 4, 8]`. Giá trị nào sẽ thay ô thiếu của một dòng mới?",
                  codeSnippet:
                        'from sklearn.impute import SimpleImputer\nimport numpy as np\nimputer = SimpleImputer(strategy="median").fit([[2.0], [4.0], [8.0]])\nprint(imputer.transform([[np.nan]]).ravel())',
                  options: ["`[4.]`", "`[4.67]`", "`[8.]`", "`[0.]`"],
                  correctIndex: 0,
                  explanation:
                        "`SimpleImputer` lưu trung vị `4` khi fit trên Train rồi dùng lại giá trị đó để điền ô thiếu mới.",
            },
            {
                  id: "q-6-1-4-minmax-middle",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-1-4"],
                  assesses: ["u-6-1-4"],
                  prompt: "`MinMaxScaler` được fit trên `[2, 6, 14]`. Sau khi biến đổi, giá trị `6` xấp xỉ bằng bao nhiêu?",
                  codeSnippet:
                        "from sklearn.preprocessing import MinMaxScaler\nimport numpy as np\nscaler = MinMaxScaler().fit(np.array([[2.0], [6.0], [14.0]]))\nprint(round(float(scaler.transform([[6.0]])[0, 0]), 2))",
                  options: ["`0.25`", "`0.33`", "`0.50`", "`0.67`"],
                  correctIndex: 1,
                  explanation:
                        "`MinMaxScaler` đưa giá trị nhỏ nhất của Train về `0` và lớn nhất về `1`; `6` được tính là `(6 - 2) / (14 - 2) ≈ 0.33`.",
            },
            {
                  id: "q-6-1-4b-order-trace",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-1-4b"],
                  assesses: ["u-6-1-4b"],
                  prompt: "Thứ tự danh mục được khai báo là `starter < skilled < expert`. Encoder trả về dãy nào cho `expert` rồi `starter`?",
                  codeSnippet:
                        'from sklearn.preprocessing import OrdinalEncoder\nlevels = [["starter", "skilled", "expert"]]\nencoder = OrdinalEncoder(categories=levels)\nprint(encoder.fit_transform([["expert"], ["starter"]]).ravel())',
                  options: ["`[2. 0.]`", "`[0. 2.]`", "`[1. 0.]`", "`[2. 1.]`"],
                  correctIndex: 0,
                  explanation:
                        "Danh mục được ánh xạ theo đúng thứ tự đã truyền: `starter → 0`, `skilled → 1`, `expert → 2`.",
            },
            {
                  id: "q-6-1-4e-nominal",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-4e"],
                  assesses: ["u-6-1-4e"],
                  prompt: "Một cột chứa tên các phòng ban không có thứ tự tự nhiên. Bộ mã hóa nào biểu diễn từng danh mục bằng cột 0/1 mà không tạo thứ bậc giả?",
                  options: [
                        "`OneHotEncoder`",
                        "`OrdinalEncoder`",
                        "`StandardScaler`",
                        "`SimpleImputer`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`OneHotEncoder` tạo cột chỉ báo riêng cho từng danh mục; `OrdinalEncoder` gán số có thể khiến các tên phòng ban trông như có thứ tự.",
            },
            {
                  id: "q-6-2-1-coef-intercept",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-1"],
                  assesses: ["u-6-2-1"],
                  prompt: "Sau khi fit mô hình trên các cặp trong code, hệ số góc và độ lệch được lưu ở các thuộc tính nào và có giá trị gì?",
                  codeSnippet:
                        'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit([[2], [4], [5]], [7, 13, 16])\nprint("coef:", model.coef_.round(1), "intercept:", round(model.intercept_, 1))',
                  options: [
                        "`coef: [3.] intercept: 1.0`",
                        "`coef: [1.] intercept: 3.0`",
                        "`coef: [3.] intercept: 0.0`",
                        "`coef: [2.] intercept: 3.0`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Các mẫu tuân theo `y = 3x + 1`; `.coef_` lưu hệ số góc `3`, còn `.intercept_` lưu độ lệch `1`.",
            },
            {
                  id: "q-6-2-1c-proba",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-1c"],
                  assesses: ["u-6-2-1c"],
                  prompt: "Một ứng dụng cần xác suất cho từng lớp từ `LogisticRegression` để hiển thị mức độ tin cậy, không chỉ nhãn được chọn. Nên gọi phương thức nào?",
                  options: [
                        "`.predict(X)`",
                        "`.predict_proba(X)`",
                        "`.fit(X, y)`",
                        "`.transform(X)`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`.predict_proba(X)` trả xác suất cho từng lớp; `.predict(X)` trả nhãn lớp được chọn từ các xác suất đó.",
            },
            {
                  id: "q-6-2-3-leaf-regression",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-3"],
                  assesses: ["u-6-2-3"],
                  prompt: "Một dòng mới đi tới lá của `DecisionTreeRegressor` chứa các giá trị mục tiêu `6`, `10`, `14`. Giá trị dự đoán tại lá đó là gì?",
                  options: ["`6`", "`10`", "`14`", "`30`"],
                  correctIndex: 1,
                  explanation:
                        "`DecisionTreeRegressor` dự đoán trung bình các giá trị mục tiêu trong lá: `(6 + 10 + 14) / 3 = 10`.",
            },
            {
                  id: "q-6-2-3e-plot-fitted",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-2-3e"],
                  assesses: ["u-6-2-3e"],
                  prompt: "Một cây vừa được tạo nhưng chưa học dữ liệu. Cần làm gì trước khi `plot_tree` có thể hiển thị các ngưỡng chia đã học?",
                  options: [
                        "Gọi `.fit(X_train, y_train)` trên cây",
                        "Gọi `.predict(X_test)` để tạo trước nhãn dự đoán",
                        "Gọi `.transform(X_train)` để biến đổi các cột",
                        "Đặt `filled=True` khi khởi tạo cây",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`plot_tree` vẽ các nhánh và ngưỡng mà estimator đã học; trước đó cần fit cây trên dữ liệu huấn luyện.",
            },
            {
                  id: "q-6-2-3f-permutation-drop",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3f"],
                  assesses: ["u-6-2-3f"],
                  prompt: "Trên tập đánh giá, điểm của mô hình là `0.84`; xáo cột A làm điểm giảm xuống `0.52`, còn xáo cột B chỉ giảm xuống `0.80`. Kết luận nào phù hợp với `permutation_importance`?",
                  options: [
                        "Cột A có mức quan trọng hoán vị lớn hơn trên tập đánh giá này vì xáo nó làm điểm giảm nhiều hơn",
                        "Cột B quan trọng hơn vì điểm sau khi xáo vẫn gần điểm ban đầu",
                        "Cột A gây ra nhãn mục tiêu vì điểm giảm nhiều",
                        "Cần bỏ cột A khỏi dữ liệu vì mọi mức giảm điểm đều cho thấy lỗi mô hình",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Phép đo so sánh điểm trước và sau khi xáo từng cột; mức giảm lớn hơn cho thấy dự đoán trên tập đánh giá phụ thuộc nhiều hơn vào cột đó, không chứng minh quan hệ nhân quả.",
            },
            {
                  id: "q-6-2-3g-column-shape",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-3g"],
                  assesses: ["u-6-2-3g"],
                  prompt: "Sau khi chuẩn hóa một cột số và one-hot encode cột có ba danh mục, có bao nhiêu cột đầu ra được ghép lại?",
                  codeSnippet:
                        'import pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\ndf = pd.DataFrame({"hours": [20, 30, 40, 50], "team": ["red", "blue", "red", "gold"]})\nprep = ColumnTransformer([("num", StandardScaler(), ["hours"]), ("cat", OneHotEncoder(sparse_output=False), ["team"])])\nprint(prep.fit_transform(df).shape)',
                  options: ["`(4, 3)`", "`(4, 4)`", "`(4, 5)`", "`(3, 4)`"],
                  correctIndex: 1,
                  explanation:
                        "Cột `hours` cho một đầu ra số, còn ba danh mục tạo ba cột one-hot; bốn dòng đầu vào vẫn cho bốn dòng đầu ra, nên shape là `(4, 4)`.",
            },
            {
                  id: "q-6-4-1-kfold-limits",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-1"],
                  assesses: ["u-6-4-1"],
                  prompt: "Nhãn của dữ liệu đã được xếp theo lớp trước khi dùng `KFold(n_splits=3)`. Thuộc tính nào không được bảo đảm về các fold đánh giá?",
                  options: [
                        "Mỗi mẫu xuất hiện đúng một lần ở phần đánh giá qua các fold",
                        "Mỗi fold có kích thước gần bằng nhau (chênh lệch tối đa một mẫu)",
                        "Mỗi tập train gồm các mẫu còn lại ngoài fold đánh giá tương ứng",
                        "Tỷ lệ lớp trong mỗi fold gần bằng tỷ lệ lớp của toàn bộ dữ liệu",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`KFold` phân chia theo các dòng chứ không cố giữ tỷ lệ lớp; khi cần tỷ lệ nhãn gần giống nhau giữa các fold, dùng `StratifiedKFold`.",
            },
            {
                  id: "q-6-4-1d-groups-source",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-1d"],
                  assesses: ["u-6-4-1d"],
                  prompt: "Mỗi bản ghi âm được cắt thành nhiều đoạn. Khi gọi `GroupKFold.split(X, y, groups=...)`, nên đặt gì trong `groups` để các đoạn cùng nguồn được giữ cùng fold?",
                  options: [
                        "Mã bản ghi âm gốc tương ứng với từng dòng, lặp lại cho các đoạn cùng nguồn",
                        "Nhãn âm thanh `y` để mỗi fold chỉ chứa một lớp",
                        "Một số khác nhau cho từng dòng để mọi đoạn thành một nhóm riêng",
                        "Chỉ số của fold mà người học muốn tạo",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`groups` phải ghi mã nguồn chung trên từng hàng; các dòng có cùng mã sẽ được giữ cùng nhau khi chia fold.",
            },
            {
                  id: "q-6-4-1e-validation-shape",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-1e"],
                  assesses: ["u-6-4-1e"],
                  prompt: "`validation_curve` thử ba giá trị `max_depth` qua hai fold. Shape của cả hai ma trận điểm Train và Validation là gì?",
                  codeSnippet:
                        'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_classification(n_samples=60, n_features=4, random_state=42)\ntrain_scores, val_scores = validation_curve(DecisionTreeClassifier(random_state=42), X, y, param_name="max_depth", param_range=[1, 2, 4], cv=2)\nprint(train_scores.shape, val_scores.shape)',
                  options: ["`(2, 3)`", "`(3, 2)`", "`(6,)`", "`(3, 3)`"],
                  correctIndex: 1,
                  explanation:
                        "Mỗi hàng ứng với một giá trị trong `param_range`, mỗi cột ứng với một fold; ba giá trị và hai fold cho shape `(3, 2)` ở cả hai mảng.",
            },
            {
                  id: "q-6-4-2b-fit-budget",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-2b"],
                  assesses: ["u-6-4-2b"],
                  prompt: "Một `RandomizedSearchCV` lấy `n_iter=6` cấu hình và dùng `cv=4`. Có bao nhiêu lượt fit trong các fold trước lần refit cuối?",
                  codeSnippet:
                        'from sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\nsearch = RandomizedSearchCV(DecisionTreeClassifier(), {"max_depth": [1, 2, 3, 4, 5, 6, 7]}, n_iter=6, cv=4, random_state=42)\nprint("candidates:", search.n_iter, "folds:", search.cv)',
                  options: ["`10`", "`24`", "`6`", "`30`"],
                  correctIndex: 1,
                  explanation:
                        "Sáu cấu hình được đánh giá trên bốn fold nên có `6 × 4 = 24` lượt fit trước lần refit cuối.",
            },
            {
                  id: "q-6-4-4-confusion-cell",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-4"],
                  assesses: ["u-6-4-4"],
                  prompt: "Với thứ tự nhãn `[0, 1]`, ma trận có hàng là nhãn thật và cột là nhãn dự đoán. Có bao nhiêu mẫu lớp `1` bị dự đoán nhầm thành `0`?",
                  codeSnippet:
                        "from sklearn.metrics import confusion_matrix\ny_true = [0, 0, 0, 1, 1, 1, 1]\ny_pred = [0, 1, 0, 0, 1, 1, 0]\nprint(confusion_matrix(y_true, y_pred, labels=[0, 1]))",
                  options: ["`1`", "`2`", "`3`", "`4`"],
                  correctIndex: 1,
                  explanation:
                        "Các ca thật thuộc lớp `1` nằm ở hàng thứ hai; dự đoán thành lớp `0` nằm ở cột đầu tiên, ô đó bằng `2`.",
            },
            {
                  id: "q-6-4-4f-support",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-4f"],
                  assesses: ["u-6-4-4f"],
                  prompt: "Trong báo cáo dạng dict, `support` của lớp `1` là bao nhiêu nếu nhãn thật chứa ba mẫu lớp `1`?",
                  codeSnippet:
                        'from sklearn.metrics import classification_report\ny_true = [0, 0, 1, 1, 1]\ny_pred = [0, 1, 1, 0, 1]\nreport = classification_report(y_true, y_pred, output_dict=True, zero_division=0)\nprint(report["1"]["support"])',
                  options: ["`2`", "`3`", "`4`", "`5`"],
                  correctIndex: 1,
                  explanation:
                        "`support` đếm số mẫu thật của lớp, không phải số dự đoán đúng; ở đây `y_true` có ba mẫu lớp `1`.",
            },
            {
                  id: "q-6-4-4c-load-joblib",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4c"],
                  assesses: ["u-6-4-4c"],
                  prompt: "Một mô hình đã được ghi xuống `rating.joblib`. Biểu thức nào nạp lại estimator đã fit để có thể gọi `.predict()`?",
                  codeSnippet: 'import joblib\npath = "rating.joblib"',
                  options: [
                        '`joblib.dump(model, "rating.joblib")`',
                        '`model = joblib.load("rating.joblib")`',
                        '`model = joblib.read("rating.joblib")`',
                        '`model = joblib.load("rating.joblib").fit(X, y)`',
                  ],
                  correctIndex: 1,
                  explanation:
                        "`joblib.load(path)` khôi phục đối tượng đã lưu; nếu lưu cả Pipeline, đối tượng nạp lại còn chứa các bước tiền xử lý đã fit.",
            },
            {
                  id: "q-6-1-1b-random-state",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-1-1b"],
                  assesses: ["u-6-1-1b"],
                  prompt: "Hai lần gọi `make_classification` với cùng tham số và cùng `random_state=17` thường cho kết quả nào?",
                  options: [
                        "Cùng dữ liệu giả lập `X` và nhãn `y`",
                        "Cùng số dòng ở tập test dù `test_size` khác nhau",
                        "Cùng điểm số khi fit mọi mô hình trên dữ liệu đó",
                        "Cùng `X` nhưng tự tạo nhãn `y` khác nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Cố định `random_state` làm quá trình sinh dữ liệu giả lập có thể lặp lại; nó không cố định điểm số của mọi mô hình hay kích thước tập test.",
            },
            {
                  id: "q-6-1-1-fit-transform",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-1-1"],
                  assesses: ["u-6-1-1"],
                  prompt: "Với một transformer chưa học dữ liệu, lời gọi nào vừa học phép biến đổi từ `X_train` vừa trả về dữ liệu Train đã biến đổi?",
                  options: [
                        "`.transform(X_train)`",
                        "`.fit(X_train)`",
                        "`.fit_transform(X_train)`",
                        "`.predict(X_train)`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`.fit_transform(X_train)` kết hợp học quy tắc biến đổi với áp dụng quy tắc đó lên Train; `.fit()` chỉ học còn `.transform()` chỉ áp dụng quy tắc đã học.",
            },
            {
                  id: "q-6-1-2b-baseline-compare",
                  notebookId: "general",
                  difficulty: "basic",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-2b"],
                  assesses: ["u-6-1-2b"],
                  prompt: "Trên cùng phép đánh giá, `DummyClassifier` đạt accuracy `0.90` còn mô hình phức tạp đạt `0.88`. Kết luận nào phù hợp nhất khi so với baseline?",
                  options: [
                        "Mô hình phức tạp đã chứng minh học tốt hơn vì dùng nhiều tham số hơn",
                        "Trên accuracy hiện tại, mô hình phức tạp chưa vượt mốc đoán đơn giản",
                        "Baseline đã học được quy luật từ các cột `X` tốt hơn mô hình kia",
                        "Chỉ cần xóa dữ liệu của lớp ít mẫu để hai điểm bằng nhau",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Baseline cho biết quy tắc đơn giản không học từ `X` đạt mức nào; điểm thấp hơn baseline trên cùng phép đánh giá chưa cho thấy mô hình phức tạp tạo thêm giá trị.",
            },
            {
                  id: "q-6-1-3c-leakage",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-3c"],
                  assesses: ["u-6-1-3c"],
                  prompt: "Một cột Train có các giá trị `1` và `3`, còn Validation có một ô thiếu cùng giá trị `1000`. Quy trình nào điền ô thiếu mà không để phân bố Validation ảnh hưởng giá trị thay thế?",
                  options: [
                        'Fit `SimpleImputer(strategy="median")` chỉ trên Train, rồi transform Validation',
                        "Ghép Train và Validation, fit imputer trên bảng ghép rồi tách lại",
                        "Fit một imputer mới trên Validation trước khi thay ô thiếu",
                        "Đổi ô thiếu thành `1000` để khớp với giá trị lớn nhất đã thấy",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Imputer phải học median từ Train; fit trên dữ liệu gộp hoặc Validation sẽ đưa thông tin của tập đánh giá vào bước chuẩn bị dữ liệu.",
            },
            {
                  id: "q-6-1-4-standardization",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-1-4"],
                  assesses: ["u-6-1-4"],
                  prompt: "`StandardScaler` được fit trên `[4, 8, 12]`. Sau khi áp dụng cùng scaler, giá trị `16` xấp xỉ bao nhiêu?",
                  codeSnippet:
                        "from sklearn.preprocessing import StandardScaler\nimport numpy as np\nscaler = StandardScaler().fit(np.array([[4.0], [8.0], [12.0]]))\nprint(round(float(scaler.transform([[16.0]])[0, 0]), 2))",
                  options: ["`1.00`", "`2.45`", "`0.82`", "`1.63`"],
                  correctIndex: 1,
                  explanation:
                        "Train có mean `8` và độ lệch chuẩn quần thể khoảng `3.27`; vì vậy `(16 - 8) / 3.27 ≈ 2.45`.",
            },
            {
                  id: "q-6-2-3-class-leaf",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-3"],
                  assesses: ["u-6-2-3"],
                  prompt: "Một dòng đi tới lá của `DecisionTreeClassifier` có ba nhãn Train `0`, `1`, `1`. Cây dự đoán lớp nào tại lá đó?",
                  options: [
                        "`0`",
                        "`1`",
                        "`2/3`",
                        "Nhãn của dòng Train cuối cùng",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Bộ phân loại cây chọn lớp phổ biến nhất trong lá; ở đây lớp `1` xuất hiện hai trong ba lần.",
            },
            {
                  id: "q-6-2-3c-svr",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3c"],
                  assesses: ["u-6-2-3c"],
                  prompt: "Một bài toán dự đoán nhiệt độ ngày mai cần đầu ra số liên tục. Với SVM, estimator nào phù hợp hơn?",
                  options: [
                        "`SVC`",
                        "`SVR`",
                        "`DecisionTreeClassifier`",
                        "`KMeans`",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`SVR` là Support Vector Regression cho mục tiêu liên tục; `SVC` phân loại nhãn rời rạc.",
            },
            {
                  id: "q-6-2-3d-causality",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3d"],
                  assesses: ["u-6-2-3d"],
                  prompt: "Sau khi fit Random Forest, `feature_importances_` của hai cột lần lượt là `[0.75, 0.25]`. Kết luận nào được hỗ trợ trực tiếp bởi các giá trị này?",
                  options: [
                        "Thước đo importance gán cho cột thứ nhất mức giảm độ lẫn tích lũy lớn hơn",
                        "Cột thứ nhất gây ra `75%` giá trị mục tiêu",
                        "Xóa cột thứ hai sẽ tăng accuracy đúng `25` điểm phần trăm",
                        "Mô hình dự đoán đúng `75%` mẫu nhờ cột thứ nhất",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`feature_importances_` phản ánh phần giảm độ lẫn được cộng dồn và chuẩn hóa cho từng đặc trưng qua các nút của rừng; đây không phải số lần chia, cũng không chứng minh quan hệ nhân quả hay mức tăng accuracy sau khi bỏ cột.",
            },
            {
                  id: "q-6-2-3e-feature-names",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3e"],
                  assesses: ["u-6-2-3e"],
                  prompt: "Cây đã fit trên cột `age` và `hours`. Lời gọi nào làm `plot_tree` hiện tên đặc trưng và tô màu các nút theo lớp?",
                  options: [
                        '`plot_tree(model, feature_names=["age", "hours"], filled=True)`',
                        '`plot_tree(model, class_names=["age", "hours"], filled=True)`',
                        '`plot_tree(model, feature_names=["age", "hours"], rounded=True)`',
                        '`plot_tree(model, filled=["age", "hours"], feature_names=True)`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`feature_names` gắn tên cột vào các điều kiện; `filled=True` tô màu nút theo kết quả phân lớp.",
            },
            {
                  id: "q-6-1-4b-nominal-trap",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-4b"],
                  assesses: ["u-6-1-4b"],
                  prompt: "Một nhóm dùng `OrdinalEncoder` cho tên các phòng ban không có thứ tự tự nhiên. Rủi ro nào cần chú ý?",
                  options: [
                        "Các mã số có thể tạo ra thứ bậc giả giữa những phòng ban",
                        "Encoder sẽ biến các tên phòng ban thành nhãn mục tiêu",
                        "Các mã số làm mất mọi khác biệt giữa các phòng ban",
                        "Encoder sẽ học thứ tự từ giá trị của biến mục tiêu",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`OrdinalEncoder` biểu diễn nhãn bằng số có thứ tự; với danh mục không có thứ tự tự nhiên, các mã đó có thể hàm ý quan hệ lớn/nhỏ không tồn tại.",
            },
            {
                  id: "q-6-1-4e-fit-train",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-1-4e"],
                  assesses: ["u-6-1-4e"],
                  prompt: "Một nhóm fit riêng `OneHotEncoder` trên Train và Validation rồi ghép hai đầu ra theo vị trí cột. Vấn đề nào có thể xảy ra?",
                  options: [
                        "Hai encoder có thể học danh sách hoặc thứ tự cột khác nhau nên đầu ra không cùng schema",
                        "Validation sẽ buộc encoder đổi các giá trị danh mục thành số liên tục",
                        "Fit riêng sẽ làm mỗi hàng có số cột bằng số dòng của Validation",
                        "Encoder sẽ dùng nhãn Validation làm thứ tự cột của Train",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Fit encoder trên Train để ghi nhớ một schema, rồi dùng cùng encoder transform Validation; fit riêng có thể tạo các cột không tương ứng.",
            },
            {
                  id: "q-6-2-1-linear-combine",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-1"],
                  assesses: ["u-6-2-1"],
                  prompt: "Mô hình có `coef_=[2, -1]`, `intercept_=3`; với hai đặc trưng `[4, 5]`, dự đoán theo công thức đã học là bao nhiêu?",
                  options: ["`6`", "`10`", "`-2`", "`12`"],
                  correctIndex: 0,
                  explanation:
                        "Tính tổng có trọng số cộng độ lệch: `2×4 + (-1)×5 + 3 = 6`.",
            },
            {
                  id: "q-6-2-1c-predict-max",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-2-1c"],
                  assesses: ["u-6-2-1c"],
                  prompt: "Các lớp theo thứ tự là `[bronze, silver, gold]`; xác suất dự đoán tương ứng là `[0.15, 0.70, 0.15]`. `predict` chọn nhãn nào?",
                  options: ["`bronze`", "`silver`", "`gold`", "`0.70`"],
                  correctIndex: 1,
                  explanation:
                        "Xác suất lớn nhất nằm ở vị trí thứ hai, tương ứng với nhãn `silver` trong thứ tự lớp đã cho.",
            },
            {
                  id: "q-6-2-3f-correlated",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3f"],
                  assesses: ["u-6-2-3f"],
                  prompt: "Hai cột có thông tin gần như trùng nhau. Xáo cột A riêng lẻ làm điểm mô hình giảm rất ít. Kết luận nào phù hợp nhất?",
                  options: [
                        "Mô hình có thể còn dựa vào cột B để giữ thông tin tương tự",
                        "Cột A không chứa thông tin hữu ích trong mọi mô hình",
                        "Cột B gây ra biến mục tiêu vì điểm không đổi nhiều",
                        "Cần xóa cả hai cột vì phép đo không thể đánh giá mô hình",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Khi các cột tương quan, mô hình có thể dùng cột còn lại sau khi một cột bị xáo; mức giảm nhỏ không chứng minh cột đó vô ích.",
            },
            {
                  id: "q-6-4-4e-precision-recall",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-4e"],
                  assesses: ["u-6-4-4e"],
                  prompt: "Trong sàng lọc bệnh, bỏ sót ca dương tính là rủi ro lớn. Nhóm nên ưu tiên thước đo nào để biết đã tìm được bao nhiêu ca dương tính thật?",
                  options: [
                        "`recall`",
                        "`precision`",
                        "`accuracy`",
                        "`support`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Recall là tỷ lệ ca dương tính thật được tìm thấy (`TP / (TP + FN)`); nó trực tiếp phản ánh số ca dương bị bỏ sót.",
            },
            {
                  id: "q-6-4-4-multiclass-cell",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "trace",
                  prerequisites: ["u-6-4-4"],
                  assesses: ["u-6-4-4"],
                  prompt: "Trong ma trận nhầm lẫn nhiều lớp, hàng là nhãn thật và cột là nhãn dự đoán. Ô ở hàng `cat`, cột `dog` đếm trường hợp nào?",
                  options: [
                        "Mẫu thật là `cat` nhưng được dự đoán thành `dog`",
                        "Mẫu thật là `dog` nhưng được dự đoán thành `cat`",
                        "Mẫu được dự đoán đúng là `cat`",
                        "Tổng số mẫu thật thuộc cả hai lớp",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Chọn hàng theo nhãn thật rồi cột theo nhãn dự đoán; ô đó là số mẫu `cat` bị phân loại thành `dog`.",
            },
            {
                  id: "q-6-4-4f-averaging",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-4f"],
                  assesses: ["u-6-4-4f"],
                  prompt: "Lớp A có support `90` và F1 `0.9`; lớp B có support `10` và F1 `0.3`. Cách gộp nào cho lớp A trọng số lớn hơn vì có nhiều mẫu thật hơn?",
                  options: [
                        "`weighted average`",
                        "`macro average`",
                        "`support`",
                        "`output_dict=True`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Weighted average cân mỗi lớp theo support; macro average lấy trung bình các lớp với trọng số ngang nhau.",
            },
            {
                  id: "q-6-2-3g-route-columns",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-2-3g"],
                  assesses: ["u-6-2-3g"],
                  prompt: "Bảng có cột số `price` và cột danh mục `plan`. Cấu hình nào gửi mỗi nhóm cột qua phép biến đổi phù hợp?",
                  options: [
                        '`ColumnTransformer([("num", StandardScaler(), ["price"]), ("cat", OneHotEncoder(), ["plan"])])',
                        '`ColumnTransformer([("num", OneHotEncoder(), ["price"]), ("cat", StandardScaler(), ["plan"])])',
                        '`Pipeline([("num", StandardScaler()), ("cat", OneHotEncoder())])`',
                        '`ColumnTransformer([("all", StandardScaler(), ["price", "plan"])])`',
                  ],
                  correctIndex: 0,
                  explanation:
                        "`ColumnTransformer` gắn mỗi transformer với danh sách cột tương ứng: scaler cho `price` và encoder cho `plan`.",
            },
            {
                  id: "q-6-4-1-kfold-shuffle",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-1"],
                  assesses: ["u-6-4-1"],
                  prompt: "Các dòng dữ liệu độc lập được lưu theo từng lô thu thập; dùng `KFold` thường và muốn chia ngẫu nhiên thay vì theo vị trí dòng. Thay đổi nào phù hợp?",
                  options: [
                        "Đặt `shuffle=True` trong `KFold`",
                        "Đổi sang `GroupKFold` nhưng không truyền mã nhóm",
                        "Đặt `n_splits=1` để đảo thứ tự dòng",
                        "Truyền nhãn `y` vào `KFold` để tự giữ tỷ lệ lớp",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`KFold` không xáo trước theo mặc định; `shuffle=True` xáo các mẫu trước khi chia, còn `StratifiedKFold` mới hướng tới giữ tỷ lệ nhãn.",
            },
            {
                  id: "q-6-4-1d-group-splitter",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-1d"],
                  assesses: ["u-6-4-1d"],
                  prompt: "Một người tham gia có nhiều bản ghi. Muốn đánh giá trên người chưa xuất hiện ở phần huấn luyện của fold đó, cách chia nào phù hợp?",
                  options: [
                        "Dùng `GroupKFold` với mã người tham gia trong `groups`",
                        "Dùng `KFold` không shuffle để giữ nguyên thứ tự các dòng",
                        "Dùng `StratifiedKFold` với mã người tham gia làm nhãn `y`",
                        "Dùng `train_test_split` riêng cho từng dòng rồi gộp kết quả",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`GroupKFold` giữ các mẫu cùng một người trong một nhóm khi chia fold; do đó nhóm được đánh giá không đồng thời xuất hiện trong phần train tương ứng.",
            },
            {
                  id: "q-6-4-1c-train-score",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-1c"],
                  assesses: ["u-6-4-1c"],
                  prompt: "Cần điểm Train và điểm đánh giá cho từng fold để quan sát khoảng cách giữa chúng. Cấu hình nào của `cross_validate` đáp ứng nhu cầu đó?",
                  options: [
                        "`cross_validate(..., return_train_score=True)`",
                        "`cross_val_score(..., return_train_score=True)`",
                        "`cross_validate(..., scoring=...)` mà không bật điểm Train",
                        "`cross_val_score(..., cv=1)` để trả cả hai loại điểm",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`cross_validate` có thể trả khóa `train_score` khi đặt `return_train_score=True`, bên cạnh điểm đánh giá cho từng fold.",
            },
            {
                  id: "q-6-4-1e-curve-choice",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-1e"],
                  assesses: ["u-6-4-1e"],
                  prompt: "Trong `validation_curve`, độ sâu 2 cho Train `0.78` và Validation `0.76`; độ sâu 10 cho Train `1.00` và Validation `0.61`. Với mục tiêu chọn theo Validation và tránh khoảng cách lớn, nên ưu tiên giá trị nào?",
                  options: [
                        "`max_depth=2`",
                        "`max_depth=10`",
                        "Cả hai vì điểm Train khác nhau",
                        "Không thể dùng điểm Validation để so sánh",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Độ sâu 2 có điểm Validation cao hơn và khoảng cách Train–Validation nhỏ hơn; điểm Train hoàn hảo ở độ sâu 10 không bù cho kết quả Validation thấp.",
            },
            {
                  id: "q-6-4-2b-sampled-vs-grid",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "confusable",
                  prerequisites: ["u-6-4-2b"],
                  assesses: ["u-6-4-2b"],
                  prompt: "Không gian tham số có `100` tổ hợp; `RandomizedSearchCV` dùng `n_iter=12`. Nhận định nào phân biệt đúng cách tìm kiếm này với `GridSearchCV`?",
                  options: [
                        "Nó đánh giá 12 cấu hình được lấy mẫu, nên có thể không thử cấu hình tốt nhất trong toàn bộ không gian",
                        "Nó đánh giá đủ 100 tổ hợp rồi chỉ lưu lại 12 kết quả cao nhất",
                        "Nó lấy 12 fold từ mỗi cấu hình nhưng không tìm tham số",
                        "Nó bỏ qua kiểm chứng chéo vì đã lấy mẫu cấu hình",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`n_iter` giới hạn số cấu hình được lấy mẫu để đánh giá; khác với GridSearchCV duyệt toàn bộ lưới đã khai báo.",
            },
            {
                  id: "q-6-4-4c-save-pipeline",
                  notebookId: "general",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "spot_bug",
                  prerequisites: ["u-6-4-4c"],
                  assesses: ["u-6-4-4c"],
                  prompt: "Một ứng dụng nhận dữ liệu thô khi suy luận; scaler được fit trước mô hình. Đối tượng nào nên lưu để lần sau còn áp dụng đúng cùng phép tiền xử lý?",
                  options: [
                        "Pipeline đã fit gồm scaler và estimator",
                        "Estimator cuối cùng, rồi fit scaler lại trên dữ liệu suy luận",
                        "Chỉ scaler, rồi dùng nó thay cho estimator",
                        "Bảng train đã chuẩn hóa thay cho đối tượng mô hình",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Lưu cả Pipeline đã fit giữ lại scaler cùng estimator và cho phép nạp lại rồi dự đoán từ dữ liệu thô theo cùng quy trình.",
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
                  prerequisites: ["u-6-2-3d"],
                  assesses: ["u-6-2-3d"],
                  prompt: "Đọc mức quan trọng các cột từ mô hình Random Forest đã được fit:",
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
                        "`make_pipeline(...)` tự sinh tên các bước. Khi pipeline được fit trong từng fold CV, transformer được học trên phần train của fold rồi áp dụng lên phần đánh giá, tránh rò rỉ thống kê từ fold đó.",
            },
            {
                  id: "fb-6-2-3b",
                  notebookId: "income_prediction",
                  cellIndex: 39,
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-2-3e"],
                  assesses: ["u-6-2-3e"],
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
                  prerequisites: ["u-6-1-4e", "u-6-2-3g"],
                  assesses: ["u-6-2-3g"],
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
                  prerequisites: ["u-6-4-4f"],
                  assesses: ["u-6-4-4f"],
                  prompt: "Tạo báo cáo phân loại dạng từ điển để có thể đọc các chỉ số theo từng lớp:",
                  codeTemplate:
                        "report = classification_report(y_true, y_pred, ___BLANK___=True, zero_division=0)",
                  answer: "output_dict",
                  blanks: [
                        {
                              id: "b1",
                              answer: "output_dict",
                              hint: "Tham số yêu cầu kết quả trả về dạng dict",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: [
                        "output_dict",
                        "normalize",
                        "return_dict",
                        "as_frame",
                  ],
                  hint: "Tham số yêu cầu `classification_report` trả cấu trúc từ điển thay vì chuỗi văn bản.",
                  explanation:
                        "`output_dict=True` trả báo cáo theo cấu trúc từ điển, gồm các chỉ số cho từng lớp và điểm tổng hợp.",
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
                        '`cross_val_score(pipe, X, y, cv=5, scoring="accuracy")` chạy 5 fold trên `Pipeline` để tránh rò rỉ dữ liệu và trả mảng điểm kiểm chứng.',
            },
            {
                  id: "fb-6-4-4c-joblib",
                  notebookId: "shared",
                  difficulty: "intermediate",
                  topic: "sklearn_ml",
                  questionType: "concept",
                  prerequisites: ["u-6-4-4c"],
                  assesses: ["u-6-4-4c"],
                  prompt: "Lưu mô hình đã fit vào đường dẫn `model.joblib` bằng joblib:",
                  codeTemplate: 'joblib.___BLANK___(model, "model.joblib")',
                  answer: "dump",
                  choices: ["dump", "save", "write", "store"],
                  hint: "Hàm ghi một đối tượng Python ra tệp trong joblib.",
                  explanation:
                        "`joblib.dump(model, path)` tuần tự hóa mô hình đã học xuống tệp để có thể nạp lại sau.",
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
