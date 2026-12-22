import type { StageDataBundle } from "./types";

export const STAGE_7_BUNDLE: StageDataBundle = {
      stageOrder: 7,
      id: "stage_7_librosa_audio",
      topic: "librosa_audio",
      title: "Giai đoạn 7: Xử lý Âm thanh & Biểu diễn Phổ (Librosa)",
      description:
            "Sóng âm 1D, Sample Rate/Nyquist, mono=True, fix_length, STFT (n_fft, hop_length), Mel & power_to_db + Z-score, MFCC 1D, specshow và Augmentation sóng âm 1D (time_stretch, pitch_shift).",
      outcome: "Làm chủ pipeline tiền xử lý, trực quan hóa phổ và tăng cường âm thanh với Librosa; kiểm chứng chuyển giao trên urbansound8k_cnn.",
      lessons: [
            {
                  groupCode: "7.1",
                  title: "Sóng âm 1D, STFT, Mel-Spectrogram & Chuẩn hóa dB/Z-score",
                  subtitle: "librosa.load, fix_length, STFT, Mel-Spectrogram, power_to_db & Z-score.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "7.1b",
                  title: "MFCC, Vẽ phổ & Augmentation Sóng âm 1D",
                  subtitle: "MFCC 1D, specshow, time_stretch & pitch_shift trên NumPy + Librosa.",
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
                  meaning: "Âm thanh thực tế là dao động áp suất không khí liên tục; micro lấy mẫu đều đặn theo thời gian thành một **mảng 1D số thực** (**waveform**).\n- **Sample Rate (`sr`, Hz):** số mẫu mỗi giây; theo định lý **Nyquist**, tần số tối đa không bị gập sai lệch (**aliasing**) phải nhỏ hơn **`sr / 2`** (`11025.0` Hz khi `sr=22050`).\n- **`librosa.load(path, sr=22050, mono=True)`:** đọc tệp và đổi sang `22050` Hz nếu cần. Nếu đã có mảng waveform, `librosa.resample(wav, orig_sr=..., target_sr=...)` tạo mảng mới ở tốc độ đích; số mẫu đổi theo tốc độ để thời lượng gần như giữ nguyên. `mono=True` gộp nhiều kênh thành một; `mono=False` giữ từng kênh (tệp stereo cho mảng 2D, tệp mono có thể vẫn 1D).",
                  why: "Khi dữ liệu trộn nhiều tệp thu ở tốc độ lấy mẫu (`16000`, `44100`, `48000` Hz) và số kênh khác nhau, không đồng bộ `sr` và `mono=True` sẽ làm cùng 1 giây âm thanh có số mẫu và số chiều lệch nhau.",
                  dataMechanism:
                        "Tệp đầu vào stereo dài 2 giây ở `44100` Hz có `88200` mẫu mỗi kênh. `librosa.load(..., sr=22050, mono=True)` đổi còn `44100` mẫu tổng cộng và gộp kênh, nên `wav.shape == (44100,)`. Khi lấy mẫu ở `8` Hz (giới hạn Nyquist `4` Hz), thành phần `5` Hz có thể cho cùng dãy mẫu như `-3` Hz; đây là aliasing.",
                  exampleFromNotebook:
                        'import librosa\nwav, sr = librosa.load("stereo.wav", sr=22050, mono=True)\nprint("sr:", sr, "| Nyquist:", sr / 2, "Hz | ndim:", wav.ndim, "| shape:", wav.shape)',
                  exampleOutput:
                        "sr: 22050 | Nyquist: 11025.0 Hz | ndim: 1 | shape: (44100,)",
                  beginnerGotcha:
                        "1) Truyền `sr=None` khiến Librosa giữ tốc độ lấy mẫu gốc từng tệp, làm sai lệch trục thời gian giữa các mẫu. 2) `librosa.load(...)` trả về **tuple `(wav, sr)`**; nếu quên giải nén mà viết `wav = librosa.load(...)` thì `wav` là tuple chứ không phải mảng NumPy.",
                  advancedNote:
                        "Nếu đã nạp sẵn mảng `wav` trong RAM và chỉ muốn đổi sample rate, dùng **`librosa.resample(wav, orig_sr=44100, target_sr=22050)`**. Về kỹ thuật I/O: `librosa.load` ưu tiên backend **`soundfile`** (nhanh, chuẩn cho `.wav`/`.flac`) trước khi fallback sang **`audioread`** cho định dạng nén như `.mp3`.",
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
                  meaning: "Sau khi đồng bộ `sr=22050`, các đoạn thu vẫn có thời lượng khác nhau (ví dụ `2` giây có `44100` mẫu, `4.5` giây có `100000` mẫu). Vì giá trị `0.0` trong waveform biểu diễn trạng thái im lặng, `librosa.util.fix_length(wav, size=N)` chuẩn hóa độ dài mà không làm méo tốc độ phát: nếu `wav` ngắn hơn `N`, hàm **đệm thêm `0.0`** (khoảng lặng) vào cuối; nếu dài hơn `N`, hàm **cắt bỏ phần đuôi** để giữ đúng `N` mẫu đầu (`88200` mẫu = `4` giây × `22050` Hz).",
                  why: "Ép mọi đoạn âm thanh về cùng kích thước cố định để xếp chồng thành batch đưa vào mô hình.",
                  dataMechanism:
                        "`short_wav (44100,)` < `88200` → nối `44100` số `0.0` vào cuối → `(88200,)` | `long_wav (100000,)` > `88200` → cắt `11800` mẫu cuối → `(88200,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nshort_wav = np.ones(44100, dtype=np.float32)\nlong_wav = np.ones(100000, dtype=np.float32)\npadded = librosa.util.fix_length(short_wav, size=88200)\ntrimmed = librosa.util.fix_length(long_wav, size=88200)\nprint("Short ->", padded.shape, "| last 3:", padded[-3:])\nprint("Long  ->", trimmed.shape, "| last 3:", trimmed[-3:])',
                  exampleOutput:
                        "Short -> (88200,) | last 3: [0. 0. 0.]\nLong  -> (88200,) | last 3: [1. 1. 1.]",
                  beginnerGotcha:
                        "Truyền thiếu tên tham số `size=` (viết `fix_length(wav, 88200)`) sẽ báo lỗi `TypeError` trên Librosa mới vì `size` là tham số bắt buộc truyền theo từ khóa.",
                  realWorldLink:
                        "Mở khóa bước chuẩn hóa độ dài trong `load_and_preprocess_waveform` (`us` C9).",
            },
            {
                  id: "u-7-1-2a",
                  unitCode: "7.1.2a",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Biến đổi STFT: Cửa sổ trượt (n_fft, hop_length) & Phổ công suất",
                  signature:
                        "D = librosa.stft(wav, n_fft=2048, hop_length=512); power = np.abs(D) ** 2",
                  meaning: "Sóng âm 1D gộp các tần số theo thời gian nên chưa cho thấy tần số nào xuất hiện lúc nào. **STFT** (`librosa.stft`) phân tích các cửa sổ liên tiếp, mỗi cửa sổ dài `n_fft` mẫu và cách cửa kế tiếp `hop_length` mẫu. Mỗi cửa sổ tạo `n_fft // 2 + 1` bin tần số từ `0` đến `sr / 2`.\n- **Đánh đổi tần số–thời gian:** cửa sổ dài hơn tạo nhiều bin tần số nên phân biệt tần số gần nhau tốt hơn, nhưng với cùng `hop_length` thì cho ít khung thời gian hơn. Ví dụ với sóng dài `88200` mẫu và `center=True`, `(2048, 512)` cho `1025` bin và `173` khung; `(512, 256)` cho `257` bin và `345` khung.\n- Kết quả `D` là ma trận số phức; với đầu vào `float32` như ví dụ, kiểu kết quả là `complex64`. `np.abs(D)` cho độ lớn, `np.angle(D)` cho pha, còn `np.abs(D) ** 2` cho phổ công suất thực.",
                  why: "Chuyển tín hiệu 1D thành bản đồ 2D `(tần số × thời gian)` để nhận biết *tần số nào* xuất hiện *vào thời điểm nào*.",
                  dataMechanism:
                        "`wav (88200,)` với `center=True`: `(n_fft=2048, hop_length=512)` cho `D1` shape `(1025, 173)` `complex64`, `np.abs(D1) ** 2` cho `float32` và `np.angle(D1)` có cùng shape `(1025, 173)`; đổi sang `(n_fft=512, hop_length=256)` cho `D2` shape `(257, 345)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwav = np.zeros(88200, dtype=np.float32)\nD1 = librosa.stft(wav, n_fft=2048, hop_length=512, center=True)\nD2 = librosa.stft(wav, n_fft=512, hop_length=256, center=True)\npower1 = np.abs(D1) ** 2\nprint("(2048, 512):", D1.shape, D1.dtype, "| Power:", power1.shape, power1.dtype)\nprint("(512, 256) :", D2.shape, D2.dtype, "| phase shape:", np.angle(D1).shape)',
                  exampleOutput:
                        "(2048, 512): (1025, 173) complex64 | Power: (1025, 173) float32\n(512, 256) : (257, 345) complex64 | phase shape: (1025, 173)",
                  beginnerGotcha:
                        "1) Đổi `hop_length` (ví dụ `512` → `256`) làm số khung tăng gần gấp đôi (`173` → `345`), khiến kích thước đầu vào bị lệch khỏi kiến trúc CNN. 2) Đầu ra `librosa.stft` là số phức (`complex64`); không thể vẽ hay đưa vào CNN nếu chưa lấy độ lớn `np.abs(D)` hoặc công suất `np.abs(D) ** 2`.",
                  advancedNote:
                        "Với mặc định **`center=True`**, Librosa tự đệm `n_fft // 2` giá trị `0.0` ở hai đầu `wav` để cửa sổ đầu/cuối đặt tâm đúng mẫu đầu và mẫu cuối, nên tổng số khung là `1 + len(wav) // hop_length`.",
                  realWorldLink:
                        "Nền tảng bước biến đổi thời gian–tần số bên trong `compute_log_mel_spectrogram` (`us` C9).",
            },
            {
                  id: "u-7-1-2",
                  unitCode: "7.1.2",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Thang Mel & Phổ Mel-Spectrogram (librosa.feature.melspectrogram)",
                  signature:
                        "mel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)",
                  meaning: "Phổ STFT chia tần số thành các bin cách đều theo Hz, nhưng khoảng cách Hz bằng nhau không tương ứng với cảm nhận cao độ bằng nhau ở mọi vùng. **Thang Mel** sắp xếp các dải theo cảm nhận cao độ, với độ phân giải dày hơn ở tần số thấp và thưa hơn ở tần số cao. `librosa.feature.melspectrogram(...)` mặc định tính phổ công suất từ sóng rồi áp dụng `n_mels` bộ lọc tam giác phân bố trên thang Mel; mỗi bộ lọc gộp năng lượng của một vùng bin lân cận thành một dải. Với `n_mels=128`, đầu ra có 128 dải tần và giữ nguyên số khung thời gian (`173` trong ví dụ). Đầu vào `float32` cho kết quả `float32` như ví dụ.",
                  why: "Nén chiều tần số từ `1025` xuống `128` dải theo thính giác người, giúp 2D CNN học họa tiết âm thanh gọn và sát thực tế hơn.",
                  dataMechanism:
                        "`wav (88200,)` → STFT công suất `(1025, 173)` → nhân `128` bộ lọc Mel → `mel` shape `(128, 173)` `float32`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwav = np.ones(88200, dtype=np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\nprint("Mel:", mel.shape, mel.dtype, "| min/max:", round(float(mel.min()), 2), round(float(mel.max()), 1))',
                  exampleOutput:
                        "Mel: (128, 173) float32 | min/max: 0.0 5616.3",
                  beginnerGotcha:
                        "1) Truyền trực tiếp sóng `wav` qua đối số vị trí dễ nhầm với tham số `S=` (phổ công suất có sẵn), nên luôn viết rõ `y=wav`. 2) Giá trị của `mel` là năng lượng thô lệch nhau hàng nghìn lần giữa vùng êm và đỉnh lớn, chưa ổn định để đưa thẳng vào mạng nơ-ron.",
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
                  term: "Nén thang Decibel: librosa.power_to_db",
                  signature: "db = librosa.power_to_db(mel, ref=np.max)",
                  meaning: "Vì công suất tỷ lệ với **bình phương biên độ**, một âm thanh lớn hơn âm nền `100` lần về biên độ sẽ có công suất lớn hơn `10.000` lần; trên thang tuyến tính `mel`, các chi tiết nhỏ bị ép sát `0` còn đỉnh lớn áp đảo toàn bộ. Tai người cũng cảm nhận độ to theo **tỷ lệ nhân (logarit)**: tăng công suất `10` lần tương ứng mức tăng đều `+10 dB`. Hàm `librosa.power_to_db(mel, ref=np.max)` tính `10 * log10(mel / ref)` lấy giá trị lớn nhất của phổ làm mốc `0 dB` (`log10(1) = 0`), và mặc định cắt đáy `top_db=80` nên các vùng quá nhỏ hơn đỉnh `80 dB` đều nằm gọn trong `[-80, 0]` dB.",
                  why: "Nén dải công suất trải rộng nhiều bậc lũy thừa về thang logarit `[-80, 0]` dB ổn định, giúp cả trực quan hóa và huấn luyện không bị các đỉnh lớn lấn át.",
                  dataMechanism:
                        "`mel (128, 173)` (công suất ≥ `0`, chênh hàng nghìn–triệu lần) → `10 * log10(mel / max)` & chặn đáy `top_db=80` → `db (128, 173)` trong `[-80.0, 0.0]`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nmel = np.array([[0.0, 1e-8, 1.0, 10000.0]], dtype=np.float32)\ndb = librosa.power_to_db(mel, ref=np.max)\nprint("Raw mel:", round(float(mel.min()), 6), "to", round(float(mel.max()), 1), "| dB:", round(float(db.min()), 1), "to", round(float(db.max()), 1))',
                  exampleOutput: "Raw mel: 0.0 to 10000.0 | dB: -80.0 to 0.0",
                  beginnerGotcha:
                        "1) Mặc định `ref=1.0` chứ không phải `np.max`; trên thang dB thô, quên `ref=np.max` khiến giá trị dB phụ thuộc độ lớn tuyệt đối từng tệp thay vì quy đỉnh về `0 dB` (tuy nhiên nếu ngay sau đó bạn chuẩn hóa Z-score từng mẫu như trong `urbansound8k` C9 thì hằng số cộng do `ref=1.0` sẽ bị triệt tiêu, còn `top_db=80` mặc định vẫn cắt tính theo đỉnh lớn nhất của mẫu). 2) Nhầm truyền biên độ `np.abs(stft)` vào `power_to_db` thay vì `amplitude_to_db` sẽ làm sai thang dB đi một nửa (hệ số `10` thay vì `20`).",
                  realWorldLink:
                        "Bước nén logarit trong `compute_log_mel_spectrogram` (`us` C9) và đầu vào cho `specshow`.",
            },
            {
                  id: "u-7-1-2e",
                  unitCode: "7.1.2e",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Chuẩn hóa Z-score cho phổ Log-Mel: (db - mean) / (std + 1e-6)",
                  signature: "norm = (db - db.mean()) / (db.std() + 1e-6)",
                  meaning: "Sau `power_to_db`, toàn bộ ma trận `db` nằm ở miền âm (`[-80, 0]` dB), nên giá trị trung bình lệch xa `0` và độ trải thay đổi tùy clip ồn hay êm. Trọng số mạng CNN lại thường khởi tạo quanh `0`, nên đầu vào lệch hẳn về một phía sẽ làm gradient cập nhật kém ổn định. Phép chuẩn hóa **Z-score** gồm 2 bước: trừ `db.mean()` để **dịch tâm** phân phối về `0`, rồi chia `db.std()` (độ lệch chuẩn — mức phân tán quanh trung bình) để **co giãn độ rộng** về `1`. Cộng thêm số cực nhỏ `1e-6` vào mẫu số để tránh chia cho `0` sinh ra `NaN` khi gặp tệp im lặng hoàn toàn (`db.std() == 0`).",
                  why: "Đưa ảnh phổ 2D về phân phối chuẩn hóa (`mean ≈ 0`, `std ≈ 1`) giúp CNN hội tụ ổn định và không phát sinh `NaN` với đoạn âm thanh im lặng.",
                  dataMechanism:
                        "`db (128, 173)` trong `[-80, 0]` → dịch tâm `- mean` & chia tỉ lệ `/ (std + 1e-6)` → `norm (128, 173)` có `mean ≈ 0.0, std ≈ 1.0`.",
                  exampleFromNotebook:
                        'import numpy as np\ndb = np.linspace(-80.0, 0.0, 128 * 173, dtype=np.float32).reshape(128, 173)\nnorm = (db - db.mean()) / (db.std() + 1e-6)\nsilent = np.zeros((128, 173), dtype=np.float32)\nsilent_norm = (silent - silent.mean()) / (silent.std() + 1e-6)\nprint("Z mean/std:", round(float(norm.mean()), 2), round(float(norm.std()), 2), "| Silent max:", float(silent_norm.max()))',
                  exampleOutput: "Z mean/std: 0.0 1.0 | Silent max: 0.0",
                  beginnerGotcha:
                        "1) Bỏ qua `power_to_db` mà Z-score thẳng trên `mel` vẫn để lại phân phối lệch cực mạnh làm CNN khó học. 2) Quên `+ 1e-6` ở mẫu số sẽ gây ra `NaN` lan sang toàn bộ `loss` ngay khi gặp một đoạn âm thanh im lặng hoàn toàn.",
                  realWorldLink:
                        "Mở khóa hoàn chỉnh hàm `compute_log_mel_spectrogram` (`us` C9).",
            },
            {
                  id: "u-7-1-2b",
                  unitCode: "7.1.2b",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "MFCC & Tổng hợp Vector 1D (mean/std) cho ML cổ điển",
                  signature:
                        "mfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40) | np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])",
                  meaning: "MFCC là **Mel-Frequency Cepstral Coefficients**, đặc trưng gọn mô tả phổ âm thanh trên các dải Mel. `librosa.feature.mfcc` tính năng lượng Mel theo từng khung, đổi sang dB rồi áp dụng **DCT** (biến đổi cosin rời rạc) để biểu diễn phân bố năng lượng bằng các hệ số: bậc thấp tóm tắt thay đổi rộng của phổ, bậc cao giữ chi tiết nhanh hơn. Với `n_mfcc=40`, 40 hệ số cho mỗi trong `173` khung tạo ma trận `(40, 173)`.\n- Mô hình ML cổ điển như `SVC` và `RandomForest` thường cần một vector cho mỗi âm thanh. `mfcc.mean(axis=1)` và `mfcc.std(axis=1)` tính trung bình và độ lệch chuẩn của từng hệ số qua các khung; mỗi phép cho vector `(40,)`. Nối chúng bằng `np.concatenate` tạo vector `(80,)`.\n- Một đặc trưng bổ sung là `librosa.feature.zero_crossing_rate(wav)`: nó đo tỉ lệ mẫu liền kề đổi dấu trong từng khung, có thể bổ sung thông tin về độ nhiễu của âm thanh.",
                  why: "Tạo đầu vào vector 1D gọn nhẹ `(80,)` cho baseline ML cổ điển (`SVC`, `RandomForest`) để đối chiếu hiệu năng với 2D CNN.",
                  dataMechanism:
                        "`wav` → 40 hệ số MFCC cho mỗi một trong `173` khung → `mfcc (40, 173)` → `mean(axis=1)` và `std(axis=1)` cho hai vector `(40,)` → `np.concatenate` tạo `(80,)` đặc trưng cho âm thanh.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\ncycle = np.linspace(-1.0, 1.0, 50, dtype=np.float32)\nwav = np.concatenate([cycle] * 1764)\nmfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40)\nfeat = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC 2D:", mfcc.shape, "-> 1D feat:", feat.shape)',
                  exampleOutput: "MFCC 2D: (40, 173) -> 1D feat: (80,)",
                  beginnerGotcha:
                        "Lấy `mean(axis=0)` thay vì `mean(axis=1)` sẽ gộp nhầm 40 hệ số và giữ lại trục thời gian `(173,)`, làm sai hoàn toàn ý nghĩa đặc trưng âm sắc.",
                  advancedNote:
                        "Các hệ số bậc thấp của DCT mô tả đường bao mượt của âm sắc (giúp phân biệt tiếng sủa với tiếng còi), còn hệ số bậc cao chứa dao động mảnh ít quan trọng bị cắt bỏ. Có thể ghép thêm đặc trưng 1D khác như `librosa.feature.zero_crossing_rate`, `spectral_centroid` (tâm sáng phổ) và `rms` (năng lượng khung).",
                  realWorldLink:
                        "Mở khóa `extract_mfcc_features` cho baseline ML (`us` C19).",
            },
            {
                  id: "u-7-1-2d",
                  unitCode: "7.1.2d",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Trực quan hóa phổ âm thanh: librosa.display.specshow",
                  signature:
                        'librosa.display.specshow(db, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)',
                  meaning: "Ma trận `db (128, 173)` chứa các giá trị theo dải tần và khung thời gian, nhưng chỉ số hàng/cột không tự mang đơn vị giây hay Hz. `librosa.display.specshow(...)` dùng `hop_length / sr` để đổi cột thành thời gian khi chọn trục thời gian; với trục Mel, nó đặt các dải tần theo thứ tự thấp đến cao và gắn vạch tần số bằng Hz. Nhờ vậy, người xem có thể xác định thời điểm và vùng tần số của một họa tiết âm thanh.",
                  why: "Giúp kiểm tra trực quan ảnh phổ Log-Mel để đọc chính xác sự kiện âm thanh xảy ra ở giây nào và vùng tần số nào.",
                  dataMechanism:
                        "Ma trận `db (128, 173)` + `sr=22050, hop_length=512` → `specshow` vẽ bản đồ nhiệt với trục X là `Time` (giây) và trục Y là `Hz` (thang Mel tăng dần từ dưới lên).",
                  exampleFromNotebook:
                        'import numpy as np, librosa, matplotlib.pyplot as plt\ndb = np.zeros((128, 173), dtype=np.float32)\nfig, ax = plt.subplots()\nlibrosa.display.specshow(db, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)\nprint("Input dB shape:", db.shape, "| axis modes: time, mel")',
                  exampleOutput:
                        "Input dB shape: (128, 173) | axis modes: time, mel",
                  exampleImage: "./charts/u-7-1-2d.png",
                  beginnerGotcha:
                        "Nếu tính `melspectrogram` với `hop_length=256` nhưng gọi `specshow` mà quên truyền `hop_length=256`, hàm sẽ dùng mặc định `512` làm trục thời gian hiển thị giãn sai gấp đôi.",
                  realWorldLink:
                        "Mở khóa các cell vẽ phổ kiểm tra dữ liệu (`us` C12, C46).",
            },
            {
                  id: "u-7-1-3",
                  unitCode: "7.1.3",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Tăng cường sóng âm 1D: time_stretch & pitch_shift",
                  signature:
                        "librosa.effects.time_stretch(wav, rate=1.1) | librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)",
                  meaning: "**Tăng cường dữ liệu âm thanh (data augmentation)** tạo biến thể của bản ghi huấn luyện để mô hình không chỉ ghi nhớ các tệp đã thấy. `librosa.effects.time_stretch(wav, rate=r)` phân tích sóng bằng STFT, thay đổi vị trí khung theo thời gian rồi dựng lại sóng: `rate > 1` phát nhanh và làm mảng ngắn hơn; `rate < 1` phát chậm và làm mảng dài hơn; cao độ được giữ gần như nguyên. Chỉ gọi `librosa.util.fix_length` sau đó nếu bước tiếp theo yêu cầu mọi mảng có cùng số mẫu.\n- `librosa.effects.pitch_shift(wav, sr=22050, n_steps=k)` dịch cao độ `k` nửa cung nhưng giữ thời lượng và số mẫu. Mỗi 12 nửa cung là một quãng tám; dịch 440 Hz lên 2 nửa cung cho khoảng 494 Hz (`440 × 2 ** (2 / 12)`). Trong quy trình phân loại thông thường, chỉ tăng cường mẫu `train`; giữ `val` và `test` nguyên gốc để đánh giá trên dữ liệu chưa biến đổi.",
                  why: "Tạo biến thể tự nhiên cho tập `train` để chống overfitting mà không làm sai lệch tập `val`/`test`.",
                  dataMechanism:
                        "Với `22050` mẫu ở `sr=22050`, sóng dài 1 giây. `rate=1.1` cho khoảng `20045` mẫu; `rate=0.8` cho khoảng `27562` mẫu. Nếu cần độ dài cố định, `fix_length(..., size=22050)` đưa sóng chậm về `22050` mẫu. `pitch_shift(..., n_steps=2)` giữ số mẫu nhưng đổi cao độ theo hệ số `2 ** (2 / 12)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\ncycle = np.linspace(-1.0, 1.0, 50, dtype=np.float32)\nwav = np.concatenate([cycle] * 441)\nfast = librosa.effects.time_stretch(wav, rate=1.1)\nslow = librosa.effects.time_stretch(wav, rate=0.8)\nfixed = librosa.util.fix_length(slow, size=22050)\npitched = librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)\nprint("fast:", fast.shape, "| slow:", slow.shape, "| fixed:", fixed.shape, "| pitched:", pitched.shape)',
                  exampleOutput:
                        "fast: (20045,) | slow: (27562,) | fixed: (22050,) | pitched: (22050,)",
                  beginnerGotcha:
                        "1) `time_stretch` đổi số mẫu; nếu bước tiếp theo cần kích thước cố định, hãy gọi `fix_length` với đúng `size`. 2) Trong Librosa mới, truyền `rate=` và `n_steps=` theo tên tham số như trong ví dụ. 3) Tăng cường cả `val`/`test` làm kết quả không còn đo trên các bản ghi gốc.",
                  realWorldLink:
                        "Mở khóa `apply_time_stretch` và `apply_pitch_shift` (`us` C11).",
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
                  assesses: ["u-7-1-1"],
                  prompt: "Chuyện gì xảy ra nếu tải các tệp `.wav` bằng `wav, sr = librosa.load(path, sr=None)` khi các tệp có tần số lấy mẫu gốc khác nhau (`16000` Hz và `44100` Hz)?",
                  options: [
                        "Cùng 4 giây nhưng khác số mẫu nên lệch thời lượng",
                        "Hàm `librosa.load` báo lỗi `ValueError` ngay khi nhận tham số `sr=None` từ người dùng",
                        "Mọi đoạn âm thanh đầu vào tự động bị cắt ngắn xuống còn đúng 1 giây đầu tiên",
                        "Tham số `sr=None` tự động tách âm thanh đơn kênh thành 4 kênh âm rời nhau",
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
                  assesses: ["u-7-1-1b"],
                  prompt: "Với `wav` có độ dài `30000` mẫu, lệnh `out = librosa.util.fix_length(wav, size=88200)` xử lý phần thiếu như thế nào?",
                  options: [
                        "Nhân đôi lặp lại đoạn `wav` nhiều lần cho tới khi đủ `88200` mẫu",
                        "Đệm thêm `58200` giá trị `0.0` ở cuối mảng để đạt đủ `(88200,)`",
                        "Kéo giãn tốc độ phát của `wav` cho dài ra thành đúng `88200` mẫu",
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
                  prerequisites: ["u-7-1-2a", "u-7-1-2"],
                  assesses: ["u-7-1-2"],
                  prompt: "Với `wav` dài `4` giây ở `sr=22050` (`88200` mẫu) và `center=True` mặc định, trong `librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)`, hai tham số `hop_length=512` và `n_mels=128` quyết định chiều nào của ma trận `(128, 173)`?",
                  options: [
                        "`n_mels=128` quyết định số dải tần (hàng), `hop_length=512` quyết định số khung thời gian (cột)",
                        "`hop_length=512` quyết định số dải tần (hàng), `n_mels=128` quyết định số kênh stereo",
                        "`n_mels=128` và `hop_length=512` đều chỉ dùng để tính tần số Nyquist `sr / 2`",
                        "`n_mels=128` quyết định số giây của tệp, `hop_length=512` là độ dài đầu ra `fix_length`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mỗi cửa sổ STFT trượt với bước nhảy `hop_length=512` (cùng `center=True` mặc định) tạo ra `88200 // 512 + 1 = 173` khung thời gian (trục cột), còn `n_mels=128` chia phổ thành 128 dải tần Mel (trục hàng).",
            },
            {
                  id: "q-7-1-2-b",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-2", "u-7-1-2c", "u-7-1-2e"],
                  assesses: ["u-7-1-2c"],
                  prompt: "Nếu bỏ qua `librosa.power_to_db` mà đưa thẳng đầu ra `melspectrogram` vào Z-score, điều gì xảy ra?",
                  options: [
                        "Hàm `melspectrogram` trả về chuỗi ký tự thay vì mảng số thực",
                        "Mảng bị mất hoàn toàn chiều tần số `128` và co về dạng `1D`",
                        "PyTorch từ chối nhận mảng NumPy chưa đi qua `power_to_db`",
                        "Giá trị năng lượng trải quá rộng làm mất ổn định huấn luyện",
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
                  prerequisites: [
                        "u-7-1-2",
                        "u-7-1-2c",
                        "u-7-1-2e",
                        "u-7-1-2b",
                  ],
                  assesses: ["u-7-1-2b"],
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
                  assesses: ["u-7-1-3"],
                  prompt: "Với `TARGET_SAMPLES = 88200` (4 giây ở `22050` Hz), vì sao ngay sau `librosa.effects.time_stretch` thường cần gọi `librosa.util.fix_length(..., size=TARGET_SAMPLES)` trước khi gom batch?",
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
                  id: "q-7-1-2a-stft",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-2a"],
                  assesses: ["u-7-1-2a"],
                  prompt: "Khi chạy `D = librosa.stft(wav, n_fft=2048, hop_length=512)`, kiểu dữ liệu của `D` và cách chuyển sang phổ công suất (power spectrogram) là gì?",
                  options: [
                        "`D` mang kiểu số phức (`complex64`); lấy `np.abs(D) ** 2` thành power",
                        "`D` luôn mang kiểu số nguyên `int16`, cần chia cho `2048` để quy đổi thành power",
                        "`D` là mảng 1 chiều dài đúng `2048` phần tử, phải gọi `D.reshape(128, -1)` trước",
                        "`D` đã là phổ decibel sẵn nên không cần qua `np.abs(D)` hay hàm `power_to_db`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`librosa.stft` trả về ma trận số phức chứa cả biên độ và pha; `np.abs(D) ** 2` lấy bình phương biên độ để ra phổ công suất thực (bỏ phần pha).",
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
                  assesses: ["u-7-1-1", "u-7-1-1b"],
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
                  assesses: ["u-7-1-2c"],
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
                  assesses: ["u-7-1-2d"],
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
                  id: "fb-7-1-3-pitch",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "concept",
                  prerequisites: ["u-7-1-3"],
                  assesses: ["u-7-1-3"],
                  prompt: "Dịch cao độ sóng âm `wav` (tần số lấy mẫu `22050` Hz) lên `2` nửa cung trên tập Train bằng Librosa:",
                  codeTemplate:
                        "aug = librosa.effects.___BLANK___(wav, sr=22050, n_steps=2)",
                  answer: "pitch_shift",
                  choices: [
                        "pitch_shift",
                        "time_stretch",
                        "fix_length",
                        "stft",
                  ],
                  hint: "Hàm dịch cao độ (semitones) trong `librosa.effects` giữ nguyên độ dài sóng.",
                  explanation:
                        "`librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)` nâng hoặc hạ cao độ theo số nửa cung (`n_steps`) mà giữ nguyên độ dài đoạn âm thanh.",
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
                  prerequisites: [
                        "u-7-1-1",
                        "u-7-1-1b",
                        "u-7-1-2a",
                        "u-7-1-2",
                        "u-7-1-2c",
                        "u-7-1-2e",
                  ],
                  assesses: [
                        "u-7-1-1",
                        "u-7-1-1b",
                        "u-7-1-2",
                        "u-7-1-2c",
                        "u-7-1-2e",
                  ],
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
                  assesses: ["u-7-1-3"],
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
