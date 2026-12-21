import type { StageDataBundle } from "./types";

export const STAGE_7_BUNDLE: StageDataBundle = {
      stageOrder: 7,
      id: "stage_7_librosa_audio",
      topic: "librosa_audio",
      title: "Giai đoạn 7: Xử lý Âm thanh & Biểu diễn Phổ (Librosa)",
      description:
            "Sóng âm 1D, Sample Rate/Nyquist, mono=True, fix_length, STFT (n_fft, hop_length), Mel & power_to_db + Z-score, MFCC 1D, specshow, Augmentation (time_stretch, pitch_shift, SpecAugment/.clone) và cache float16.",
      outcome: "Làm chủ pipeline tiền xử lý, trực quan hóa phổ và tăng cường âm thanh với Librosa; kiểm chứng chuyển giao trên urbansound8k_cnn.",
      lessons: [
            {
                  groupCode: "7.1",
                  title: "Từ Sóng âm 1D sang Ảnh phổ 2D & Augmentation",
                  subtitle: "librosa.load, fix_length, STFT/Mel, power_to_db + Z-score, MFCC, specshow, time_stretch/pitch_shift, SpecAugment & cache float16.",
                  difficulty: "intermediate",
            },
      ],
      cards: [
            {
                  id: "u-7-1-1",
                  unitCode: "7.1.1",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "librosa_audio",
                  term: "Sóng âm số 1D, Sample Rate (Nyquist) & librosa.load(..., mono=True)",
                  signature:
                        "wav, sr = librosa.load(path, sr=22050, mono=True)",
                  meaning: "Âm thanh thực tế là sóng rung liên tục; máy tính lưu nó bằng cách đo biên độ áp suất đều đặn theo thời gian thành một **mảng 1D các số thực** (gọi là **waveform**). **Sample Rate (`sr`, đơn vị Hz)** là số lần đo mỗi giây (ví dụ `22050` Hz = `22050` mẫu/giây); theo **định lý Nyquist**, hệ thống bắt được tần số tối đa bằng `sr / 2` (`11025` Hz). Đặt `mono=True` để gộp âm thanh nhiều kênh (stereo trái/phải) về **1 kênh đơn**. Hàm `librosa.load(path, sr=22050, mono=True)` đọc tệp âm thanh, đổi về đúng `sr` và trả về **tuple 2 phần tử `(wav, sr)`**.",
                  why: "Các tệp âm thanh thực tế có tốc độ lấy mẫu (`16000`, `44100`, `48000` Hz) và số kênh (1 kênh vs 2 kênh) khác nhau; nếu không đồng bộ về cùng `sr` và `mono=True`, cùng 1 giây âm thanh sẽ có số mẫu hoàn toàn khác nhau.",
                  dataMechanism:
                        "File `.wav` stereo `2` giây ở `44100` Hz → `librosa.load(p, sr=22050, mono=True)` gộp thành 1 kênh và lấy mẫu lại còn `22050` điểm/giây → trả về tuple `(wav, 22050)` với `wav.shape == (44100,)`.",
                  exampleFromNotebook:
                        'import numpy as np, soundfile as sf, librosa\nt = np.linspace(0, 2, 44100, endpoint=False)\nleft = np.sin(2 * np.pi * 440 * t)\nright = 0.5 * np.sin(2 * np.pi * 440 * t)\nstereo = np.stack([left, right], axis=1)\nsf.write("clip_2s.wav", stereo, 22050)\nwav, sr = librosa.load("clip_2s.wav", sr=22050, mono=True)\nprint("sr:", sr, "| ndim:", wav.ndim, "| shape:", wav.shape)',
                  exampleOutput: "sr: 22050 | ndim: 1 | shape: (44100,)",
                  beginnerGotcha:
                        "1) Thiếu `sr=22050` (hoặc truyền `sr=None`) khiến Librosa giữ tốc độ lấy mẫu gốc từng tệp, làm sai lệch trục thời gian giữa các mẫu. 2) `librosa.load(...)` trả về **tuple `(wav, sr)`**, nếu quên giải nén mà viết `wav = librosa.load(...)` thì `wav` là tuple chứ không phải mảng NumPy.",
                  realWorldLink:
                        "Mở khóa phần nạp tệp trong `load_and_preprocess_waveform` (`us` C9).",
            },
            {
                  id: "u-7-1-1b",
                  unitCode: "7.1.1b",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "librosa_audio",
                  term: "Chuẩn hóa độ dài sóng âm: librosa.util.fix_length",
                  signature: "wav = librosa.util.fix_length(wav, size=88200)",
                  meaning: "Sau khi đồng bộ `sr=22050`, các đoạn âm thanh vẫn có thời lượng khác nhau (ví dụ `2` giây chỉ có `44100` mẫu, còn `4.5` giây có `100000` mẫu). Vì mạng nơ-ron xử lý theo lô (**batch**) đòi hỏi mọi mẫu phải có **cùng kích thước chính xác**, ta dùng `librosa.util.fix_length(wav, size=N)`: nếu `wav` ngắn hơn `N`, hàm **đệm thêm số `0.0`** (khoảng lặng) vào cuối; nếu dài hơn `N`, hàm **cắt bỏ phần đuôi** để giữ đúng `N` mẫu đầu (`88200` mẫu = `22050 × 4` giây).",
                  why: "Ép mọi đoạn âm thanh bất kể dài ngắn về cùng một độ dài cố định `88200` mẫu để có thể xếp chồng thành batch đưa vào mô hình.",
                  dataMechanism:
                        "Mảng `short_wav` `(44100,)` < `88200` → nối thêm `44100` số `0.0` ở cuối → `(88200,)`. Mảng `long_wav` `(100000,)` > `88200` → cắt bỏ `11800` mẫu cuối → `(88200,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nshort_wav = np.ones(44100, dtype=np.float32)\nlong_wav = np.ones(100000, dtype=np.float32)\nprint("Short ->", librosa.util.fix_length(short_wav, size=88200).shape)\nprint("Long  ->", librosa.util.fix_length(long_wav, size=88200).shape)',
                  exampleOutput: "Short -> (88200,)\nLong  -> (88200,)",
                  beginnerGotcha:
                        "Truyền thiếu tên tham số `size=` (viết `fix_length(wav, 88200)`) sẽ báo lỗi `TypeError` trên Librosa mới vì `size` là tham số bắt buộc truyền theo từ khóa. Luôn gọi `fix_length` sau `librosa.load(sr=22050)`.",
                  realWorldLink:
                        "Mở khóa bước chuẩn hóa độ dài trong `load_and_preprocess_waveform` (`us` C9).",
            },
            {
                  id: "u-7-1-2",
                  unitCode: "7.1.2",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Biến đổi STFT (n_fft, hop_length) & Thang Mel (melspectrogram)",
                  signature:
                        "mel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)",
                  meaning: "Sóng âm 1D `(88200,)` cho biết biên độ thay đổi theo thời gian nhưng chưa cho thấy rõ tần số nào xuất hiện ở từng thời điểm. **STFT** (Short-Time Fourier Transform) lấy một khung gồm `n_fft=2048` mẫu, áp dụng phép Fourier để biểu diễn thành các thành phần tần số (với tín hiệu thực có `2048 // 2 + 1 = 1025` bin tần số), rồi dịch cửa sổ `hop_length=512` mẫu và lặp lại. Với Librosa mặc định `center=True`, số khung là `1 + floor(88200 / 512) = 173`; mỗi cột vì vậy ứng với một thời điểm lân cận. `melspectrogram` lấy công suất ở các bin rồi cộng có trọng số qua các bộ lọc Mel để gộp chúng thành `n_mels=128` dải: các dải thấp được chia chi tiết hơn, còn dải cao được gộp rộng hơn. Kết quả là ma trận công suất 2D `(128, 173)` — không phải ảnh màu hay tần số gốc 1025 bin.",
                  why: "Biến sóng âm 1D thành lưới 2D (128 dải tần Mel × 173 khung thời gian) giúp 2D CNN học họa tiết âm thanh giống như nhận diện ảnh.",
                  dataMechanism:
                        "`wav (88200,)` → mỗi khung 2048 mẫu được phân tích thành 1025 bin tần số → cửa sổ tiến 512 mẫu tạo 173 khung (với `center=True`) → các bộ lọc Mel gộp công suất bin thành 128 dải → `mel` có shape `(128, 173)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\nprint("Mel shape:", mel.shape)',
                  exampleOutput: "Mel shape: (128, 173)",
                  beginnerGotcha:
                        "Đổi `hop_length` (ví dụ từ `512` xuống `256`) sẽ làm số khung thời gian tăng gấp đôi (`345`), khiến kích thước ma trận lệch khỏi kiến trúc CNN đã thiết kế. Ngoài ra, giá trị `mel` thô trải quá rộng (`0.0002` đến hàng nghìn), chưa thể đưa thẳng vào mạng.",
                  realWorldLink:
                        "Mở khóa bước tính phổ Mel trong `compute_log_mel_spectrogram` (`us` C9).",
            },
            {
                  id: "u-7-1-2c",
                  unitCode: "7.1.2c",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Nén thang Decibel (power_to_db) & Chuẩn hóa Z-score",
                  signature:
                        "db = librosa.power_to_db(mel, ref=np.max) | norm = (db - db.mean()) / (db.std() + 1e-6)",
                  meaning: "Giá trị năng lượng thô từ `melspectrogram` trải cực rộng từ `10⁻⁶` đến `10⁴`, nếu đưa thẳng vào mạng nơ-ron sẽ làm gradient mất ổn định. Vì tai người cảm nhận độ to theo **thang logarit**, hàm `librosa.power_to_db(mel, ref=np.max)` chuyển năng lượng sang **đơn vị decibel (dB)** bằng logarit, lấy giá trị lớn nhất của phổ làm mốc `0 dB` (các vùng nhỏ hơn nằm gọn trong khoảng âm như `[-80, 0]` dB). Tiếp theo, phép chuẩn hóa **Z-score** trừ trung bình và chia độ lệch chuẩn `(db - db.mean()) / (db.std() + 1e-6)` đưa toàn bộ lưới 2D về **trung bình ≈ `0` và độ lệch chuẩn ≈ `1`**, giữ nguyên shape `(128, 173)`.",
                  why: "Nén biên độ chênh lệch hàng triệu lần về thang dB ổn định và đưa phân phối dữ liệu về quanh `0` để 2D CNN hội tụ nhanh.",
                  dataMechanism:
                        "`mel (128, 173)` (dải `10⁻⁴..10³`) → `power_to_db(..., ref=np.max)` → `db` trong `[-80, 0]` → Z-score `(db - mean)/(std + 1e-6)` → `norm (128, 173)` (`mean ≈ 0.0, std ≈ 1.0`).",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\ndb = librosa.power_to_db(mel, ref=np.max)\nnorm = (db - db.mean()) / (db.std() + 1e-6)\nprint("dB:", round(float(db.min()), 1), "to", round(float(db.max()), 1), "| Z mean/std:", round(float(norm.mean()), 2), round(float(norm.std()), 2))',
                  exampleOutput: "dB: -22.4 to 0.0 | Z mean/std: 0.0 1.0",
                  beginnerGotcha:
                        "1) Bỏ qua `power_to_db` mà Z-score thẳng trên `mel` vẫn để lại phân phối lệch cực mạnh làm CNN khó học. 2) Quên cộng `+ 1e-6` ở mẫu số Z-score sẽ sinh ra `NaN` khi gặp tệp âm thanh hoàn toàn im lặng (`db.std() == 0`).",
                  realWorldLink:
                        "Mở khóa hoàn chỉnh hàm `compute_log_mel_spectrogram` (`us` C9).",
            },
            {
                  id: "u-7-1-2b",
                  unitCode: "7.1.2b",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "MFCC & Tổng hợp Vector 1D (mean/std) cho ML cổ điển",
                  signature:
                        "mfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40) | np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])",
                  meaning: "Các mô hình học máy cổ điển như `SVC` hay `RandomForest` thường cần một vector đặc trưng 1D cho mỗi mẫu, trong khi phổ Mel là ma trận `(128, 173)`. **MFCC** (Mel-Frequency Cepstral Coefficients) được tính từ phổ Mel đã đổi sang thang log; phép biến đổi cosine rời rạc (DCT) trên các giá trị log-Mel tạo ra hệ số gọn hơn, thường dùng để mô tả hình dạng phổ/âm sắc. `librosa.feature.mfcc(..., n_mfcc=40)` trả về 40 hệ số theo từng khung, shape `(40, 173)`. Để tạo một vector cố định cho cả đoạn âm thanh, `mfcc.mean(axis=1)` lấy trung bình của từng hệ số qua 173 khung (mức điển hình), còn `mfcc.std(axis=1)` đo mức thay đổi của hệ số đó theo thời gian. Ghép hai nhóm 40 số bằng `np.concatenate` được vector `(80,)`. Cách gộp này bỏ thứ tự thời gian; nó tóm tắt đoạn âm thanh chứ không giữ lại chuỗi khung ban đầu.",
                  why: "Tạo đầu vào vector 1D gọn nhẹ `(80,)` cho các mô hình ML baseline cổ điển (`SVC`, `RandomForest`) để so sánh công bằng với 2D CNN.",
                  dataMechanism:
                        "`wav` → phổ Mel → log-Mel → DCT lấy 40 MFCC mỗi khung, shape `(40, 173)` → trung bình và độ lệch chuẩn của từng hệ số qua trục thời gian (`axis=1`), mỗi kết quả shape `(40,)` → ghép thành vector `(80,)`; thứ tự 173 khung không còn trong vector này.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwav = np.random.randn(88200).astype(np.float32)\nmfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40)\nfeat = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC 2D:", mfcc.shape, "-> 1D feat:", feat.shape)',
                  exampleOutput: "MFCC 2D: (40, 173) -> 1D feat: (80,)",
                  beginnerGotcha:
                        "Lấy `mean(axis=0)` thay vì `mean(axis=1)` sẽ giữ nhầm chiều thời gian `(173,)` thay vì tổng hợp theo 40 hệ số MFCC, làm sai hoàn toàn ý nghĩa đặc trưng âm sắc.",
                  realWorldLink:
                        "Mở khóa `extract_mfcc_features` cho baseline ML (`us` C19).",
            },
            {
                  id: "u-7-1-2d",
                  unitCode: "7.1.2d",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Trực quan hóa phổ âm thanh: librosa.display.specshow",
                  signature:
                        'librosa.display.specshow(db, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)',
                  meaning: 'Nếu dùng `plt.imshow(db)` thông thường để vẽ ma trận phổ `(128, 173)`, hai trục chỉ hiện chỉ số hàng/cột (`0..128`, `0..173`) và trục tần số còn bị lộn ngược. Hàm `librosa.display.specshow(...)` chuyên vẽ phổ âm thanh: dựa vào `sr`, `hop_length`, `x_axis="time"` và `y_axis="mel"`, nó tự động quy đổi trục ngang thành **giây (`0..4s`)** và trục dọc thành **tần số Hz theo thang Mel** tăng dần từ dưới lên trên.',
                  why: "Giúp kiểm tra trực quan ảnh phổ Log-Mel, xác định chính xác âm thanh xuất hiện ở giây nào và dải tần số nào.",
                  dataMechanism:
                        "Ma trận `db (128, 173)` + `sr=22050, hop_length=512` → `specshow` vẽ bản đồ nhiệt với trục X là `Time` (giây) và trục Y là `Hz` (thang Mel).",
                  exampleFromNotebook:
                        'import numpy as np, librosa, matplotlib.pyplot as plt\nwav = np.random.randn(88200).astype(np.float32)\ndb = librosa.power_to_db(librosa.feature.melspectrogram(y=wav, sr=22050, hop_length=512), ref=np.max)\nfig, ax = plt.subplots()\nlibrosa.display.specshow(db, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)\nprint("Axes:", ax.get_xlabel(), "|", ax.get_ylabel())',
                  exampleOutput: "Axes: Time | Hz",
                  exampleImage: "./charts/u-7-1-2d.png",
                  beginnerGotcha:
                        "Nếu bạn tính `melspectrogram` với `hop_length=256` nhưng gọi `specshow` mà quên truyền `hop_length=256`, hàm sẽ dùng mặc định `512` làm trục thời gian hiển thị bị giãn sai gấp đôi.",
                  realWorldLink:
                        "Mở khóa các cell vẽ phổ kiểm tra dữ liệu (`us` C12, C46).",
            },
            {
                  id: "u-7-1-3",
                  unitCode: "7.1.3",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Tăng cường sóng âm 1D: time_stretch & pitch_shift",
                  signature:
                        "librosa.effects.time_stretch(wav, rate=1.1) | librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)",
                  meaning: "Khi tập `train` ít dữ liệu, mô hình dễ học vẹt từng tệp gốc. **Data Augmentation** tạo các biến thể tự nhiên cho tập `train`: `librosa.effects.time_stretch(wav, rate=r)` đổi **tốc độ phát** mà giữ nguyên cao độ (`rate > 1` nhanh và ngắn hơn, `rate < 1` chậm và dài hơn — nên **bắt buộc gọi lại `fix_length`**); còn `librosa.effects.pitch_shift(wav, sr=22050, n_steps=k)` dịch **cao độ** lên/xuống `k` nửa cung nhưng vẫn giữ nguyên độ dài mảng. Tuyệt đối **chỉ augment trên `train`**, tắt hoàn toàn trên `val`/`test`.",
                  why: "Ép mô hình học bản chất âm thanh thay vì nhớ máy móc từng file train gốc.",
                  dataMechanism:
                        "`wav (22050,)` → `time_stretch(wav, rate=1.1)` co ngắn thành `(20045,)` → `fix_length(..., size=22050)` bù `0` về `(22050,)`. Còn `pitch_shift(wav, sr=22050, n_steps=2)` giữ nguyên `(22050,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwav = np.random.randn(22050).astype(np.float32)\nstretched = librosa.effects.time_stretch(wav, rate=1.1)\nfixed = librosa.util.fix_length(stretched, size=22050)\npitched = librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)\nprint("Stretched:", stretched.shape, "Fixed:", fixed.shape, "Pitched:", pitched.shape)',
                  exampleOutput:
                        "Stretched: (20045,) Fixed: (22050,) Pitched: (22050,)",
                  beginnerGotcha:
                        "1) Quên gọi lại `fix_length` sau `time_stretch` làm mảng bị lệch khỏi `TARGET_SAMPLES`. 2) Từ `librosa >= 0.10`, phải truyền `rate=` và `n_steps=` dạng keyword (`time_stretch(wav, rate=1.1)`). 3) Bật augmentation trên `val`/`test` làm sai lệch kết quả đánh giá.",
                  realWorldLink:
                        "Mở khóa `apply_time_stretch` và `apply_pitch_shift` (`us` C11).",
            },
            {
                  id: "u-7-1-3b",
                  unitCode: "7.1.3b",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "SpecAugment trên phổ 2D & Bảo vệ Tensor bằng .clone()",
                  signature:
                        "aug = spec.clone(); aug[:, f0:f0+w, :] = 0.0; aug[:, :, t0:t0+w] = 0.0",
                  meaning: "**SpecAugment** là kỹ thuật tăng cường dữ liệu trực tiếp trên **ảnh phổ Log-Mel 2D** của tập `train`: chọn ngẫu nhiên một dải tần số (hàng) hoặc một dải thời gian (cột) rồi gán toàn bộ vùng đó về `0.0` (che khuất). Việc này buộc CNN phải học thông tin từ các phần còn lại của phổ thay vì ỷ lại vào một điểm nổi bật. Trước khi gán `0.0`, phải gọi `aug = spec.clone()` để tạo **bản sao độc lập** trong RAM, tránh sửa đè lên bản phổ gốc đang được cache.",
                  why: "Chống overfitting trên ảnh phổ 2D với chi phí tính toán cực thấp và bảo toàn dữ liệu gốc trong bộ nhớ.",
                  dataMechanism:
                        "`spec` `(1, 128, 173)` → `aug = spec.clone()` tách vùng nhớ mới → gán `aug[:, 20:35, :] = 0.0` → dải tần `20..34` trên `aug` thành `0.0`, còn `spec` gốc giữ nguyên.",
                  exampleFromNotebook:
                        'import torch\nspec = torch.ones((1, 128, 173))\naug = spec.clone()\naug[:, 20:35, :] = 0.0\nprint("Orig sum:", float(spec[:, 20:35, :].sum()), "| Aug sum:", float(aug[:, 20:35, :].sum()))',
                  exampleOutput: "Orig sum: 2595.0 | Aug sum: 0.0",
                  beginnerGotcha:
                        "Quên `.clone()` mà gán thẳng `spec[:, 20:35, :] = 0.0` sẽ sửa trực tiếp lên bản cache trong RAM, khiến ảnh phổ gốc bị xóa dần qua từng epoch.",
                  realWorldLink: "Mở khóa hàm `spec_augment` (`us` C11).",
            },
            {
                  id: "u-7-1-3c",
                  unitCode: "7.1.3c",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Lưu trữ Cache float16 (.half()) & Nạp lại .float()",
                  signature:
                        "torch.save(spec.half(), cache_path) | spec = torch.load(cache_path).float()",
                  meaning: "Tính lại STFT và Log-Mel từ file `.wav` ở mỗi epoch làm CPU nghẽn cổ chai. Giải pháp là tính trước một lần rồi lưu tensor kết quả ra tệp `.pt` bằng `torch.save(...)`. Trước khi lưu, gọi `.half()` để nén từ số thực `float32` (32-bit) xuống **`float16`** (16-bit), giúp **giảm 50% dung lượng ổ đĩa** mà không làm hỏng hình dạng phổ. Khi nạp tệp `.pt` lên để đưa vào mô hình PyTorch chuẩn (`float32`), gọi `.float()` để đổi ngược về `float32`.",
                  why: "Giảm một nửa dung lượng lưu cache và tăng tốc huấn luyện nhiều lần vì không phải đọc và biến đổi `.wav` lặp đi lặp lại.",
                  dataMechanism:
                        "`spec` `float32` `(128, 173)` (`88576` bytes) → `.half()` thành `float16` (`44288` bytes) → `torch.save` ra `.pt` → khi train gọi `.float()` về `float32`.",
                  exampleFromNotebook:
                        'import torch\nspec = torch.randn((128, 173), dtype=torch.float32)\ncached = spec.half()\nrestored = cached.float()\nprint("Orig:", spec.dtype, spec.nbytes, "B | Half:", cached.dtype, cached.nbytes, "B | Restored:", restored.dtype)',
                  exampleOutput:
                        "Orig: torch.float32 88576 B | Half: torch.float16 44288 B | Restored: torch.float32",
                  beginnerGotcha:
                        "Nạp tensor `float16` từ cache rồi đưa thẳng vào mạng PyTorch đang dùng trọng số `float32` mà quên `.float()` sẽ gây lỗi `RuntimeError: expected scalar type Float but found Half`.",
                  realWorldLink:
                        "Mở khóa `build_feature_cache` và bước `.half()` / `.float()` (`us` C13, C14).",
            },
      ],
      mcqs: [
            {
                  id: "q-7-1-1-a",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-1", "u-7-1-1b"],
                  prompt: "Chuyện gì xảy ra nếu tải các tệp `.wav` bằng `wav, sr = librosa.load(path, sr=None)` khi các tệp có tần số lấy mẫu gốc khác nhau (`16000` Hz và `44100` Hz)?",
                  options: [
                        "Cùng thời lượng 4 giây nhưng các tệp khác nhau về số mẫu gây lệch thời gian thực tế khi fix_length",
                        "Hàm `librosa.load` báo lỗi `ValueError` khi nhận tham số `sr=None`",
                        "Mọi đoạn âm thanh tự động bị cắt ngắn xuống còn đúng 1 giây đầu tiên",
                        "Tham số `sr=None` tự động tách âm thanh thành 4 kênh âm thanh rời nhau",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`sr=None` giữ nguyên sample rate gốc từng tệp (`16000` vs `44100` mẫu/giây), khiến `fix_length(size=88200)` hiểu nhầm `4` giây của tệp `16000` Hz (`64000` mẫu) là ngắn và đệm thêm khoảng lặng sai thực tế.",
            },
            {
                  id: "q-7-1-1-b",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-1b"],
                  prompt: "Với `wav` có độ dài `30000` mẫu, lệnh `out = librosa.util.fix_length(wav, size=88200)` xử lý phần thiếu như thế nào?",
                  options: [
                        "Nhân đôi lặp lại đoạn `wav` nhiều lần cho tới khi đủ `88200` mẫu",
                        "Đệm thêm `58200` giá trị `0.0` (khoảng lặng) vào cuối mảng để đạt `(88200,)`",
                        "Kéo giãn tốc độ phát của `wav` cho dài ra thành `88200` mẫu",
                        "Báo lỗi `ValueError` vì `wav` ngắn hơn kích thước `size` yêu cầu",
                  ],
                  correctIndex: 1,
                  explanation:
                        "`librosa.util.fix_length` không lặp lại hay kéo giãn âm thanh; khi mảng ngắn hơn `size`, nó đệm các giá trị `0.0` vào cuối mảng cho đủ `88200` phần tử.",
            },
            {
                  id: "q-7-1-2-c",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-2"],
                  prompt: "Trong `librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)`, hai tham số `hop_length` và `n_mels` quyết định chiều nào của ma trận đầu ra `(128, 173)`?",
                  options: [
                        "`n_mels=128` quyết định số dải tần (hàng), `hop_length=512` quyết định số khung thời gian (cột)",
                        "`hop_length=512` quyết định số dải tần (hàng), `n_mels=128` quyết định số kênh stereo",
                        "Cả `n_mels` và `hop_length` đều chỉ dùng để tính tần số Nyquist `sr / 2`",
                        "`n_mels` quyết định số giây của tệp, còn `hop_length` là độ dài đầu ra của `fix_length`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mỗi cửa sổ STFT trượt với bước nhảy `hop_length=512` tạo ra `88200 // 512 + 1 ≈ 173` khung thời gian (trục cột), còn `n_mels=128` chia phổ thành 128 dải tần Mel (trục hàng).",
            },
            {
                  id: "q-7-1-2-b",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-2", "u-7-1-2c"],
                  prompt: "Nếu bỏ qua `librosa.power_to_db` mà đưa thẳng đầu ra `melspectrogram` vào Z-score, điều gì xảy ra?",
                  options: [
                        "Hàm `melspectrogram` trả về chuỗi ký tự thay vì mảng số thực",
                        "Mảng bị mất hoàn toàn chiều tần số `128` còn `1D`",
                        "PyTorch từ chối nhận bất kỳ mảng NumPy nào chưa qua `power_to_db`",
                        "Giá trị năng lượng trải quá rộng (`10^-6..10^4`) làm mất ổn định huấn luyện",
                  ],
                  correctIndex: 3,
                  explanation:
                        "`power_to_db` nén biên độ năng lượng theo thang logarit dB (ví dụ `[-80, 0]`) giúp phân bố giá trị ổn định và phù hợp với cách tai người cảm nhận độ to trước khi chuẩn hóa Z-score.",
            },
            {
                  id: "q-7-1-2-a",
                  notebookId: "urbansound8k",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "confusable",
                  prerequisites: ["u-7-1-2", "u-7-1-2c", "u-7-1-2b"],
                  prompt: "Vì sao notebook `urbansound8k_cnn` dùng **Log-Mel Spectrogram (`2D`)** cho 2D CNN nhưng lại rút **MFCC mean/std (`1D`)** cho baseline SVC/RandomForest?",
                  options: [
                        "SVC chỉ nhận diện tối đa 2 nhãn phân loại nếu truyền vào đặc trưng MFCC",
                        "2D CNN học lưới thời gian-tần số, còn SVC/RF cần vector đặc trưng 1D",
                        "Log-Mel không chuyển được sang mảng NumPy còn MFCC thì chuyển trực tiếp",
                        "MFCC đạt độ chính xác cao hơn nhiều nhưng tiêu tốn quá nhiều VRAM GPU",
                  ],
                  correctIndex: 1,
                  explanation:
                        "2D CNN trượt kernel trên lưới 2D `(128, 173)`, trong khi mô hình ML cổ điển (`SVC`, `RandomForest`) nhận vector 1D `(80,)` được gộp từ `mean(axis=1)` và `std(axis=1)` của 40 hệ số MFCC.",
            },
            {
                  id: "q-7-1-3-a",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-1b", "u-7-1-3"],
                  prompt: "Trong hàm `apply_time_stretch(wav)`, vì sao ngay sau `librosa.effects.time_stretch` bắt buộc phải gọi lại `librosa.util.fix_length(..., size=TARGET_SAMPLES)`?",
                  options: [
                        "Hàm `time_stretch` trả về một `tuple` gồm 2 mảng tách biệt nhau",
                        "Hàm `time_stretch` tự động nâng tần số lấy mẫu lên mức `48000` Hz",
                        "Thay đổi tốc độ phát làm số mẫu bị co giãn lệch khỏi `88200` mẫu chuẩn",
                        "Hàm `time_stretch` đổi kiểu dữ liệu của mảng sóng thành chuỗi `bytes`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Phát nhanh (`rate > 1`) làm đoạn sóng ngắn hơn `88200`, phát chậm (`rate < 1`) làm dài hơn `88200`, nên phải gọi lại `fix_length` để chuẩn hóa độ dài trước khi tính spectrogram.",
            },
            {
                  id: "q-7-1-3-c",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-3b"],
                  prompt: "Trong hàm `spec_augment(spec)`, điều gì xảy ra nếu bạn gán `spec[:, 20:35, :] = 0.0` trực tiếp lên tensor đầu vào mà quên gọi `spec.clone()`?",
                  options: [
                        "Tensor `spec` gốc trong bộ nhớ RAM bị ghi đè mất dữ liệu vĩnh viễn qua các epoch",
                        "PyTorch tự động nhân đôi kích thước tensor từ `(1, 128, 173)` lên `(2, 128, 173)`",
                        "Giá trị `0.0` tự động chuyển thành `NaN` làm hàm `specshow` báo lỗi",
                        "Không có ảnh hưởng gì vì phép gán chỉ số trong PyTorch luôn tạo bản sao mới",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Phép gán chỉ số `spec[...] = 0.0` sửa đổi tại chỗ (in-place) trên vùng nhớ của `spec`. Nếu `spec` là tensor dùng chung từ cache RAM, bạn phải gọi `aug = spec.clone()` trước khi che mặt nạ.",
            },
            {
                  id: "q-7-1-3-b",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-3", "u-7-1-3b", "u-7-1-3c"],
                  prompt: "Chọn tất cả nguyên tắc đúng khi tăng cường dữ liệu (Data Augmentation) và lưu cache trong `urbansound8k_cnn`:",
                  options: [
                        "Chỉ tạo bản `stretch`/`pitch` và SpecAugment cho `train`, giữ nguyên `val` và `test`",
                        "SpecAugment phải gọi `.clone()` trước khi gán `0.0` để tránh ghi đè lên bản cache gốc",
                        "Bật `time_stretch` ngẫu nhiên trên cả tập `test` giúp tăng độ công bằng khi đánh giá",
                        "Lưu đặc trưng cache bằng `float16` (`.half()`) giúp giảm gần 50% dung lượng ổ đĩa",
                  ],
                  correctIndex: 0,
                  correctIndices: [0, 1, 3],
                  explanation:
                        "Tập `val`/`test` dùng để đo lường công bằng dữ liệu thực tế nên không bao giờ được áp dụng Augmentation. Với SpecAugment phải `.clone()`, và `.half()` giúp giảm một nửa dung lượng lưu `.pt`.",
            },
      ],
      fillBlanks: [
            {
                  id: "fb-7-1-1",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-1", "u-7-1-1b"],
                  prompt: "Nạp file âm thanh đơn kênh ở `22050` Hz và đệm/cắt về đúng `TARGET_SAMPLES` mẫu:",
                  codeTemplate:
                        "wav, _ = librosa.load(p, sr=22050, ___BLANK___=True)\nwav = librosa.util.___BLANK___(wav, size=TARGET_SAMPLES)",
                  answer: "mono",
                  blanks: [
                        {
                              id: "b1",
                              answer: "mono",
                              hint: "Tham số gộp stereo thành 1 kênh đơn",
                        },
                        {
                              id: "b2",
                              answer: "fix_length",
                              hint: "Hàm cắt hoặc đệm 0 về độ dài chuẩn",
                        },
                  ],
                  inputMode: "token-bank",
                  choices: ["mono", "fix_length", "pad", "resample", "stereo"],
                  hint: "Tham số chọn đơn kênh và hàm chuẩn hóa độ dài mảng sóng của Librosa.",
                  explanation:
                        "`mono=True` gộp về 1 kênh và `fix_length(..., size=TARGET_SAMPLES)` giữ mọi tệp cùng độ dài `88200` mẫu.",
            },
            {
                  id: "fb-7-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-2c"],
                  prompt: "Chuyển năng lượng Mel-Spectrogram sang thang logarit decibel với mốc chuẩn là giá trị lớn nhất của phổ:",
                  codeTemplate:
                        "log_mel = librosa.___BLANK___(mel_spec, ref=np.max)",
                  answer: "power_to_db",
                  choices: [
                        "power_to_db",
                        "melspectrogram",
                        "mfcc",
                        "specshow",
                  ],
                  hint: "Hàm chuyển đổi thang công suất sang đơn vị dB của Librosa.",
                  explanation:
                        "`librosa.power_to_db(mel_spec, ref=np.max)` nén biên độ năng lượng về thang decibel ổn định số học trước khi Z-score.",
            },
            {
                  id: "fb-7-1-2b",
                  notebookId: "urbansound8k",
                  cellIndex: 12,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-2d"],
                  prompt: "Hiển thị phổ Log-Mel `spec` kèm trục thời gian và trục tần số Mel chuẩn bằng Librosa:",
                  codeTemplate:
                        'librosa.display.___BLANK___(spec, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)',
                  answer: "specshow",
                  choices: [
                        "specshow",
                        "imshow",
                        "power_to_db",
                        "melspectrogram",
                  ],
                  hint: "Hàm vẽ phổ chuyên dụng trong module librosa.display.",
                  explanation:
                        "`librosa.display.specshow` tự quy đổi trục X sang giây và trục Y sang tần số Hz theo thang Mel.",
            },
            {
                  id: "fb-7-1-3",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-3c"],
                  prompt: "Nén spectrogram sang `float16` trước khi lưu tệp `.pt` vào thư mục cache:",
                  codeTemplate:
                        "torch.save(spec.___BLANK___(), cache_file_path)",
                  answer: "half",
                  choices: ["half", "float", "clone", "long"],
                  hint: "Phương thức rút gọn độ chính xác xuống 16-bit floating point.",
                  explanation:
                        "`.half()` chuyển từ `float32` sang `float16` giúp giảm một nửa dung lượng đĩa (sau đó gọi `.float()` khi nạp lên train).",
            },
      ],
      reorders: [
            {
                  id: "ro-7-1-1",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-1", "u-7-1-1b", "u-7-1-2", "u-7-1-2c"],
                  prompt: "Sắp xếp các bước biến một tệp `.wav` thành ảnh phổ Log-Mel 2D đã chuẩn hóa Z-score cho 2D CNN:",
                  correctLines: [
                        "wav, _ = librosa.load(path, sr=22050, mono=True)",
                        "wav = librosa.util.fix_length(wav, size=88200)",
                        "mel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)",
                        "db = librosa.power_to_db(mel, ref=np.max)",
                        "norm = (db - db.mean()) / (db.std() + 1e-6)",
                  ],
                  hint: "Đi từ nạp sóng 1D → chuẩn hóa độ dài → biến đổi Mel 2D → chuyển sang dB → chuẩn hóa Z-score.",
                  explanation:
                        "Pipeline bắt buộc phải đồng bộ `sr` và độ dài `88200` trước khi tính `melspectrogram`, rồi nén logarit `power_to_db` trước khi chuẩn hóa Z-score.",
            },
            {
                  id: "ro-7-1-2",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-1b", "u-7-1-2", "u-7-1-3"],
                  prompt: "Sắp xếp đúng thứ tự khi áp dụng `time_stretch` trên sóng âm `wav` rồi tính phổ Mel:",
                  correctLines: [
                        "stretched = librosa.effects.time_stretch(wav, rate=1.1)",
                        "fixed = librosa.util.fix_length(stretched, size=88200)",
                        "mel = librosa.feature.melspectrogram(y=fixed, sr=22050, n_fft=2048, hop_length=512, n_mels=128)",
                  ],
                  hint: "`time_stretch` làm thay đổi độ dài mảng sóng nên phải chuẩn hóa lại độ dài trước khi tính phổ.",
                  explanation:
                        "Sau `time_stretch`, số mẫu không còn bằng `88200` nữa; gọi `fix_length` ngay sau đó giúp đảm bảo ma trận Mel đầu ra luôn giữ đúng `173` khung thời gian.",
            },
      ],
};
