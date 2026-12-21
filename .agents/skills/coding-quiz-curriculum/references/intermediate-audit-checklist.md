# Checklist Trụ cột Intermediate & Kiểm định Độc lập (Theo Tài liệu Chính thức)

Tài liệu tham chiếu này dùng để rà soát độ phủ kiến thức ở mức **Intermediate thực chiến** cho các đề cương/kho bài tập Python + ML/DL trước khi đối chiếu vào `.ipynb`/`.py` mẫu, tránh việc chỉ nhặt API xuất hiện trong file mẫu hoặc vá theo từng đoạn code test đơn lẻ.

---

## 1. Python Nền tảng & Intermediate (`GĐ 0–1`)
- **Nền tảng & Bộ nhớ:**
  - Biến là nhãn tham chiếu, hằng số `UPPER_SNAKE_CASE`, `int`, `float`, `str`, `bool`, `None`, `float('inf')`.
  - Built-ins vô hướng & tập hợp (`len`, `type`, `isinstance`, `abs`, `round` banker's rounding, `min`, `max`, `sum`, `any`, `all`, `print`).
  - `==` vs `is`, short-circuiting `and`/`or`/`not`, `//`/`%`/`**`, chuỗi/`f-string`/`.strip`/`.split`/`.join`/`.isdigit`.
  - `list` (indexing, `.append`, `.extend`, `.sort` vs `sorted`, slicing), `enumerate`, `zip`, `tuple` (`(x,)`), unpacking, `_`.
  - `dict` (`.get`, `.items`, `.keys`, `.setdefault`, dict lồng nhau), `hashable`, `set` (`set()` vs `{}`), `Mutable` vs `Immutable` & `copy()` vs `copy.deepcopy()`.
  - Hàm `def` (bẫy mutable default `=[]`), `LEGB` scope (`UnboundLocalError`), đệ quy (`Base Case`), `assert`.
  - Ngoại lệ (`try/except/else/finally`, `raise`), ngữ cảnh `with`, `pathlib.Path` vs `os.path` (`join/splitext/basename/exists`), `os.makedirs`, `os.environ.get`, `open` (`r/w/a`, `utf-8-sig`), `csv.reader`, `json.load`/`loads`/`dump`/`dumps`.
- **Intermediate & OOP:**
  - Comprehension (`list`/`dict`/`set`) & scope riêng trong Python 3; `lambda` (bẫy late-binding closure), `map`, `filter`, `sorted(..., key=...)`.
  - `*args`/`**kwargs` (gom khi định nghĩa vs bung `*tuple`/`**dict` khi gọi).
  - Iterator (`iter`/`next`/`StopIteration`), Generator (`yield`), Generator Expression `(...)`.
  - Closures (`nonlocal`), Decorator (`@`, `@functools.wraps`), `functools` (`partial`, `lru_cache`), `contextlib` (`@contextmanager`).
  - `itertools` (`chain`, `product`, `islice`), `collections` (`Counter`, `defaultdict`), `random`, `re`, `warnings`, `time`, `enum.Enum`.
  - `Type Hints` & `@dataclass` (`field(default_factory=...)`), `logging`, `unittest`/`pytest`, `argparse` & `tqdm`, `if __name__ == "__main__":`.
  - Concurrency căn bản: `threading`, `multiprocessing`, `concurrent.futures`, `asyncio` (`async`/`await`).
  - OOP đầy đủ: `class`, `__init__`, `self`, `attr` vs `method`, method chaining, `Inheritance`, `super().__init__()`, overriding (`bool ← int`), magic methods (`__len__`, `__getitem__`, `__str__`, `__repr__`, `__enter__`/`__exit__`, `__add__`), `_protected`/`__private`, `@classmethod`, `@staticmethod`, `@property`.

---

## 2. NumPy & Toán nền Không gian Đa chiều
- **Cấu trúc & `dtype`:** `ndarray` `1D–4D`, `.ndim`, `.shape`, `.size` (attribute khác `Tensor.size()`), `.dtype`, tạo mảng (`zeros/ones/full/empty/eye`, `arange` vs `linspace`, `default_rng` vs `np.random.seed`), quy tắc cố định `dtype` & bẫy mất dữ liệu (`float` gán vào `int` cắt phần thập phân, tràn vòng `uint8`, `float16`).
- **Biến đổi & Bộ nhớ:** `.reshape(-1)`, `flatten` vs `ravel`, `.T`, `expand_dims`/`squeeze`, `.item()`, `concatenate`/`stack`/`vstack`/`hstack`/`insert`/`append`/`delete`/`split`, slicing `View` vs fancy indexing/boolean mask `Copy` (`np.ix_`), quy tắc lặp `for row in arr2d:` duyệt theo trục `0`.
- **Phép toán, Đại số & Broadcasting:** `ufuncs`, `*` vs `@` vs `np.dot` (phân biệt `1D·1D → scalar`, `1D (k,) · 2D (k, 1) → (1,)`, `2D·2D → 2D`), Broadcasting 3 bước từ phải sang trái, `np.linalg` (`norm`, `inv`, `det`, `eig`, `solve`), `np.einsum`, `np.meshgrid`, `np.memmap`.
- **Boolean, Trục & Thống kê:** Truthiness (`>= 2` phần tử gây `ValueError` với `if`/`and`/`or`, khác biệt mảng 1 phần tử shape `(1,)` vs scalar thuần), `&`/`|`/`~`, `.any()`/`.all()`, `axis=0` vs `axis=1`, `keepdims=True`, `np.where` (3 tham số vs 1 tham số trả tuple), `np.argwhere`/`nonzero`/`clip`/`unique(..., return_counts=True)`, `argmax`/`argmin`, `np.sort` vs `np.argsort` + `[::-1][:k]`, `nan`/`inf` (`np.isnan`, `np.nanmean`), `mean/median/std`, `quantile`, Z-score (`1e-6`), `log/dB`.

---

## 3. Matplotlib & Seaborn
- **`pyplot` (`plt.*`):** `plt.rcParams`, `plt.figure`, `plot`/`bar`/`barh`/`hist`/`scatter` (tham số `c=` theo mảng nhãn + `cmap`, `s`, `marker`, `edgecolors`, `alpha`, `linestyle`), `title`/`xlabel`/`ylabel`/`xlim`/`ylim`/`yscale('log')`/`legend()`, `plt.gca().invert_yaxis()`, `plt.bar_label`, `plt.grid`, `plt.colorbar`, `plt.savefig(..., dpi=150, bbox_inches="tight")` luôn đứng **trước** `plt.show()`.
- **OOP (`Figure`/`Axes`) & Nâng cao:** `plt.subplots(..., squeeze=False)`, `ax.set(...)`, `fig.supxlabel`/`supylabel`, tọa độ thanh `bar.get_x/y/width/height`, `ax.text`, `ax.containers` + `ax.bar_label`, xoay nhãn (`ax.tick_params`, `plt.setp(ax.get_xticklabels(), ...)`), `plt.tight_layout()`, `ax.imshow` + `fig.colorbar`, `Artist` (`Line2D`, `Tick`, `Spine`), `GridSpec`/`subplot_mosaic`/`sharex`/`sharey`/`twinx`, `contour`/`contourf`, `errorbar`, `fill_between`, `annotate`.
- **Seaborn (Long-form):** `data=df, x=..., y=..., hue=..., ax=...`, `countplot` (không nhận cả `x` lẫn `y`, `hue=x, legend=False` từ 0.14+), `histplot`/`kdeplot`, `barplot` vs `countplot`, `boxplot`, `scatterplot`/`lineplot`, `sns.heatmap(annot=True, fmt="d" vs ".2f")`.

---

## 4. Pandas Intermediate
- **Cấu trúc & Index:** `Series`/`DataFrame`/`Index`, Index Alignment, `reset_index(drop=True)`, `pd.read_csv`, `.head`/`.shape`/`.info`/`.describe`/`.nunique`/`.tolist`/`display`.
- **Truy xuất & Làm sạch:** `df["c"]` vs `df[["c"]]`, `loc` (gồm điểm cuối) vs `iloc` (bỏ điểm cuối), `SettingWithCopyWarning` (`.copy()` / `df.loc[mask, col]`), `&`/`|`/`~` bọc ngoặc, `.isin`, `.isna`/`.notna`, `pd.to_numeric(errors=...)`, `.astype`, `.fillna`/`.dropna`/`.drop`/`.drop_duplicates`.
- **Chuỗi, Thời gian, Binning & Chuỗi trượt:** `.str.*` (`na=False`), `pd.to_datetime`/`.dt.*`, `pd.cut` vs `pd.qcut` (chống leakage), `.shift()`, `.rolling()`, `.resample()`.
- **Biến đổi, Gom nhóm, Xoay/Ghép & Vẽ nhanh:** `.map(dict)` vs `.replace(dict)`, `.set_index()`, `.apply()`, `.rename()`, `pd.get_dummies`, `pd.Categorical(..., ordered=True)`, tối ưu RAM (`category`/downcast/`chunksize`), `pipe`/`assign`, `groupby().agg().reset_index()`, `MultiIndex` (`stack`, `unstack`, `xs`, `swaplevel`), `sort_values`, `nlargest`, `idxmin`, `.reindex(..., fill_value=0)`, `to_csv(index=False)`, `pivot_table`/`crosstab`/`melt`, `pd.merge` vs `pd.concat`, `.T`, `itertuples(index=False)`, `.plot.bar`/`.plot.barh(ax=...)` + `ax.containers`.

---

## 5. Scikit-learn (6/6 Trụ cột), ML Cổ điển & SciPy
- **Giao thức chung `sklearn`:** 4 vai trò `Estimator` (`.fit`), `Transformer` (`.transform`/`.fit_transform`), `Predictor` (`.predict`/`.predict_proba`/`.decision_function`), `Clusterer` (`.fit_predict`), quy ước thuộc tính học được hậu tố `_` sau `.fit()`, `sklearn.datasets` (`make_blobs`, `make_classification`, `make_regression`, `load_*`).
- **Chia tập & Preprocessing/Feature Selection:** `Train/Val/Test`, `train_test_split`, Data Leakage, `SimpleImputer`/`KNNImputer`, `StandardScaler`/`MinMaxScaler`/`RobustScaler`, `OneHotEncoder`/`OrdinalEncoder`, `PolynomialFeatures`, `ColumnTransformer` + `Pipeline`/`make_pipeline`, `SelectKBest`/`RFE`/`SelectFromModel`, Custom Transformer (`BaseEstimator`, `TransformerMixin`).
- **6 Trụ cột mô hình:**
  1. `Classification`: `LogisticRegression` (`L1/L2`, `C`), `DecisionTreeClassifier` (`plot_tree`), `RandomForestClassifier` (`feature_importances_`), `SVC` (`kernel="rbf"`, `C`, `gamma`), `GradientBoosting`/`XGBoost`/`LightGBM`, `KNN`, `Naive Bayes`, `Voting`/`Stacking`.
  2. `Regression`: `LinearRegression`, `Ridge`/`Lasso`, `DecisionTreeRegressor`/`SVR` + Metrics (`MAE`, `MSE`, `RMSE`, `R²`).
  3. `Clustering` (Unsupervised): `KMeans` (`n_clusters`, `init="k-means++"`, `n_init`, `cluster_centers_`, `inertia_`, Elbow), `DBSCAN`/`AgglomerativeClustering`, `silhouette_score`.
  4. `Dimensionality reduction`: `PCA` (`n_components`, `explained_variance_ratio_`), `TruncatedSVD`, `t-SNE`.
  5. `Outlier/Anomaly`: `IsolationForest`.
  6. `Model selection & Đánh giá`: Under/Overfitting (Bias–Variance), `KFold`/`StratifiedKFold`/`GroupKFold`, `GridSearchCV`/`RandomizedSearchCV` (`.best_params_`, `.best_score_`, `.best_estimator_`, `n_jobs`), `learning_curve`/`validation_curve`, `ConfusionMatrixDisplay`, `Accuracy` vs `Precision/Recall/F1/Macro-F1/ROC-AUC/PR-AUC`, `classification_report(output_dict=True, zero_division=0)`, `class_weight="balanced"`, `CalibratedClassifierCV` & threshold tuning, `joblib.dump`/`load`.
- **SciPy (`scipy.stats`):** phân phối cơ bản, kiểm định giả thuyết (`ttest_ind`, `chi2_contingency`), `pearsonr` vs `spearmanr`.

---

## 6. Librosa & Deep Learning (`PyTorch`)
- **Âm thanh (`librosa`):** sóng âm 1D, `SAMPLE_RATE`/Nyquist, `mono=True`, `librosa.load`, `fix_length`, STFT (`n_fft`, `hop_length`), `melspectrogram` → `power_to_db` → Z-score `(1e-6)`, `specshow`, `MFCC` (`mean/std(axis=1)`), Augmentation (`time_stretch`, `pitch_shift`, SpecAugment + `.clone()`), `float16` cache (`.half()` / `torch.save`).
- **PyTorch nền → Thực chiến:**
  - Perceptron đơn tầng (tổng trọng số, bias/ngưỡng, cập nhật lỗi, giới hạn tuyến tính XOR) → `MLP` + `ReLU`.
  - `torch.Tensor`, `unsqueeze`/`squeeze`/`permute`/`torch.flatten(x, 1)`/`.size()`, `CUDA/cuDNN` (`manual_seed`, `cuda.manual_seed_all`, `cudnn.deterministic/benchmark`, `get_device_properties/name`).
  - `MSE`/`BCEWithLogitsLoss`/`CrossEntropyLoss` vs `Logits`/`Softmax`.
  - `Autograd`/`Backprop`, 5 bước train (`zero_grad → forward → loss → backward → step`), `SGD`/`AdamW`/`weight_decay`/`param_groups`, `clip_grad_norm_`, `StepLR`/`CosineAnnealingLR`/`ReduceLROnPlateau`/Warmup, `torch.nn.init`, `Mixed Precision` (`torch.amp.autocast`, `GradScaler`).
  - `2D CNN` (`Conv2d(bias=False)` → `BatchNorm2d` → `ReLU(inplace=True)` → `MaxPool2d` → `Dropout2d` → `AdaptiveAvgPool2d` → `Linear`/`Dropout`), `nn.Sequential`, đếm `param.numel()` (`requires_grad`), `nn.Embedding`, `ResidualBlock` (`ResNet` skip connection), `Transfer Learning`, `1D CNN`/`RNN-LSTM`, Hooks.
  - `Dataset`/`DataLoader` (`__len__`, `__getitem__`, `collate_fn`, `shuffle`), `model.train()` vs `model.eval()` + `@torch.no_grad()`, Early Stopping, lưu/resume checkpoint đầy đủ (`model`/`optimizer`/`scheduler`/`epoch` + `map_location=DEVICE`), Ablation Study, Error Analysis & suy luận 1 mẫu.
