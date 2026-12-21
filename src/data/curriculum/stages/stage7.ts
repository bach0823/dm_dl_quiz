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
                  title: "Sóng âm 1D, STFT, Mel-Spectrogram & Chuẩn hóa dB/Z-score",
                  subtitle: "librosa.load, fix_length, STFT, Mel-Spectrogram, power_to_db & Z-score.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "7.1b",
                  title: "MFCC, Vẽ phổ, Augmentation Âm thanh & Cache float16",
                  subtitle: "MFCC 1D, specshow, time_stretch/pitch_shift, SpecAugment & cache float16.",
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
                  meaning: "Âm thanh thực tế là dao động nén-giãn áp suất không khí liên tục theo thời gian. Để lưu vào máy tính, micro đo áp suất tại các mốc thời gian cách đều nhau thành một **mảng 1D các số thực** gọi là **waveform** (`0.0` là im lặng, độ lớn là mức rung tức thời). **Sample Rate (`sr`, đơn vị Hz)** là số lần đo mỗi giây; vì một chu kỳ sóng sin cần ít nhất **2 điểm đo** (1 đỉnh, 1 đáy) để nhận dạng đúng, tần số tối đa không bị méo (định lý **Nyquist**) là `sr / 2` (với `22050` Hz là `11025` Hz). Đặt `mono=True` để gộp âm thanh nhiều kênh (như stereo trái/phải) về 1 kênh trung bình, còn `sr=22050` đổi tốc độ lấy mẫu của mọi tệp về cùng chuẩn và trả về **tuple 2 phần tử `(wav, sr)`**.",
                  why: "Khi dữ liệu trộn nhiều tệp thu ở tốc độ lấy mẫu (`16000`, `44100`, `48000` Hz) và số kênh khác nhau, không đồng bộ `sr` và `mono=True` sẽ làm cùng 1 giây âm thanh có số mẫu và số chiều lệch nhau.",
                  dataMechanism:
                        "Tệp stereo `2` giây ở `44100` Hz `(88200, 2)` → gộp 2 kênh & nội suy lại còn `22050` mẫu/giây → tuple `(wav, 22050)` với `wav.shape == (44100,)`.",
                  exampleFromNotebook:
                        'import io, numpy as np, soundfile as sf, librosa\nt = np.linspace(0, 2, 88200, endpoint=False)\nleft = np.sin(2 * np.pi * 440 * t)\nright = 0.5 * np.sin(2 * np.pi * 440 * t)\nstereo = np.stack([left, right], axis=1)\nbuf = io.BytesIO()  # tệp WAV ảo trong RAM\nsf.write(buf, stereo, 44100, format="WAV")\nbuf.seek(0)\nwav, sr = librosa.load(buf, sr=22050, mono=True)\nprint("sr:", sr, "| ndim:", wav.ndim, "| shape:", wav.shape)',
                  exampleOutput: "sr: 22050 | ndim: 1 | shape: (44100,)",
                  beginnerGotcha:
                        "1) Truyền `sr=None` khiến Librosa giữ tốc độ lấy mẫu gốc từng tệp, làm sai lệch trục thời gian giữa các mẫu. 2) `librosa.load(...)` trả về **tuple `(wav, sr)`**; nếu quên giải nén mà viết `wav = librosa.load(...)` thì `wav` là tuple chứ không phải mảng NumPy.",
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
                        'import numpy as np, librosa\nshort_wav = np.ones(44100, dtype=np.float32)\nlong_wav = np.ones(100000, dtype=np.float32)\nprint("Short ->", librosa.util.fix_length(short_wav, size=88200).shape)\nprint("Long  ->", librosa.util.fix_length(long_wav, size=88200).shape)',
                  exampleOutput: "Short -> (88200,)\nLong  -> (88200,)",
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
                  meaning: "Sóng âm 1D gộp mọi âm thanh lại theo thời gian nên không lộ rõ tần số nào (trầm hay bổng, đơn vị Hz) xuất hiện lúc nào; còn nếu chạy phép biến đổi Fourier trên *cả* đoạn 4 giây thì lại trộn mất thứ tự thời gian. **STFT** (Short-Time Fourier Transform) giải quyết bằng cách cắt sóng thành từng cửa sổ ngắn dài `n_fft` mẫu (`2048` mẫu ≈ `93 ms`), tách ra `n_fft // 2 + 1 = 1025` vạch (**bin**) tần số từ `0` đến `sr / 2`, rồi trượt cửa sổ đi một bước nhảy `hop_length` mẫu (`512` mẫu ≈ `23 ms`, chồng lấn 75%). `n_fft` lớn tách tần số mịn nhưng nhòe mốc thời gian; `hop_length` nhỏ tạo nhiều khung hơn. Với mặc định `center=True`, `88200` mẫu cho `1 + 88200 // 512 = 173` khung. `librosa.stft` trả về ma trận **số phức** `(1025, 173)` (chứa biên độ và pha), còn `np.abs(D) ** 2` cho **phổ công suất thực** (năng lượng từng tần số theo thời gian).",
                  why: "Chuyển tín hiệu 1D thành bản đồ 2D `(tần số × thời gian)` để nhận biết *tần số nào* xuất hiện *vào thời điểm nào*.",
                  dataMechanism:
                        "`wav (88200,)` → các khung `n_fft=2048` trượt mỗi `hop_length=512` (`center=True`) → `stft` tạo `(1025, 173)` `complex64` → `np.abs(D) ** 2` cho phổ công suất `(1025, 173)` `float32`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nD = librosa.stft(wav, n_fft=2048, hop_length=512)\npower = np.abs(D) ** 2\nprint("STFT:", D.shape, D.dtype, "| Power:", power.shape, power.dtype)',
                  exampleOutput:
                        "STFT: (1025, 173) complex64 | Power: (1025, 173) float32",
                  beginnerGotcha:
                        "1) Đổi `hop_length` (ví dụ `512` → `256`) làm số khung tăng gần gấp đôi (`173` → `345`), khiến kích thước đầu vào bị lệch khỏi kiến trúc CNN. 2) Đầu ra `librosa.stft` là số phức (`complex64`); không thể vẽ hay đưa vào CNN nếu chưa lấy độ lớn `np.abs(D)` hoặc công suất `np.abs(D) ** 2`.",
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
                  meaning: "Phổ STFT có `1025` bin chia **đều nhau theo Hz**, nhưng tai người cảm nhận cao độ không tuyến tính: ta phân biệt rất rõ `200 Hz` với `400 Hz` (gấp đôi tần số), nhưng `8200 Hz` với `8400 Hz` (cùng `+200 Hz`) lại nghe gần như giống nhau. Giữ cả `1025` hàng gây thừa thãi ở dải cao và làm ảnh quá lớn cho CNN. **Thang Mel** uốn trục tần số theo đúng độ nhạy tai người: `librosa.feature.melspectrogram(...)` tự chạy STFT tính công suất `(1025, 173)` rồi nhân có trọng số qua `n_mels=128` **bộ lọc tam giác** — hẹp và dày ở tần số thấp để giữ chi tiết, rộng và thưa ở tần số cao để gộp bớt — thu được ma trận năng lượng 2D `(128, 173)`.",
                  why: "Nén chiều tần số từ `1025` xuống `128` dải theo thính giác người, giúp 2D CNN học họa tiết âm thanh gọn và sát thực tế hơn.",
                  dataMechanism:
                        "`wav (88200,)` → STFT công suất `(1025, 173)` → nhân `128` bộ lọc Mel → `mel` shape `(128, 173)` `float32`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\nprint("Mel:", mel.shape, "| min/max:", round(float(mel.min()), 2), round(float(mel.max()), 1))',
                  exampleOutput: "Mel: (128, 173) | min/max: 2.39 418.7",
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
                        'import numpy as np, librosa\nt4 = np.linspace(0, 4, 88200, endpoint=False)\nsig = np.where(t4 < 2.0, 0.0001, 1.0) * np.sin(2 * np.pi * 440 * t4)\nmel = librosa.feature.melspectrogram(y=sig.astype(np.float32), sr=22050, n_fft=2048, hop_length=512, n_mels=128)\ndb = librosa.power_to_db(mel, ref=np.max)\nprint("Raw mel:", round(float(mel.min()), 6), "to", round(float(mel.max()), 1), "| dB:", round(float(db.min()), 1), "to", round(float(db.max()), 1))',
                  exampleOutput: "Raw mel: 0.0 to 12121.1 | dB: -80.0 to 0.0",
                  beginnerGotcha:
                        "1) Mặc định `ref=1.0` chứ không phải `np.max`; quên `ref=np.max` khiến giá trị dB phụ thuộc độ lớn tuyệt đối từng tệp thay vì quy đỉnh về `0 dB`. 2) Nhầm truyền biên độ `np.abs(stft)` vào `power_to_db` thay vì `amplitude_to_db` sẽ làm sai thang dB đi một nửa (hệ số `10` thay vì `20`).",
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
                  meaning: "Các mô hình học máy cổ điển như `SVC` hay `RandomForest` nhận một vector đặc trưng 1D cho mỗi mẫu thay vì ảnh 2D `(128, 173)`. Trên phổ Log-Mel, các dải tần kề nhau thường biến thiên cùng lúc (tương quan cao); **MFCC** (Mel-Frequency Cepstral Coefficients) dùng phép biến đổi cosine rời rạc (**DCT** — tương tự cơ chế nén ảnh JPEG) để tách đường bao mượt của phổ (đại diện cho **âm sắc**, giúp phân biệt tiếng sủa với tiếng còi) vào `n_mfcc=40` hệ số chính mỗi khung, cho ma trận `(40, 173)` (`axis=0` là 40 hệ số, `axis=1` là 173 khung thời gian). Để nén tiếp thành 1 vector cố định cho cả clip, ta lấy `mfcc.mean(axis=1)` (mức âm sắc điển hình) và `mfcc.std(axis=1)` (độ biến động theo thời gian) dọc qua trục thời gian rồi ghép bằng `np.concatenate` thành vector `(80,)` (lưu ý phép tóm tắt này bỏ thứ tự trước-sau của các khung).",
                  why: "Tạo đầu vào vector 1D gọn nhẹ `(80,)` cho baseline ML cổ điển (`SVC`, `RandomForest`) để đối chiếu hiệu năng với 2D CNN.",
                  dataMechanism:
                        "`wav` → Log-Mel → DCT lấy 40 hệ số mỗi khung `(40, 173)` → `mean(axis=1)` `(40,)` & `std(axis=1)` `(40,)` → `np.concatenate` thành vector 1D `(80,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nmfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40)\nfeat = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC 2D:", mfcc.shape, "-> 1D feat:", feat.shape)',
                  exampleOutput: "MFCC 2D: (40, 173) -> 1D feat: (80,)",
                  beginnerGotcha:
                        "Lấy `mean(axis=0)` thay vì `mean(axis=1)` sẽ gộp nhầm 40 hệ số và giữ lại trục thời gian `(173,)`, làm sai hoàn toàn ý nghĩa đặc trưng âm sắc.",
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
                  meaning: 'Nếu vẽ ma trận `db (128, 173)` bằng `plt.imshow(db)`, tọa độ ảnh mặc định đặt hàng `0` ở **đỉnh trên** làm dải tần thấp bị lộn ngược lên trên, và hai trục chỉ hiện số thứ tự hàng/cột vì mảng NumPy không mang thông tin giây hay Hz. Hàm `librosa.display.specshow(...)` giải quyết cả hai: nó dựa vào `hop_length / sr` để quy đổi chỉ số cột thành **giây (`0..4s`)** (`x_axis="time"`), đồng thời lật đúng chiều và chia vạch trục dọc theo **tần số Hz của thang Mel** tăng dần từ dưới lên (`y_axis="mel"`).',
                  why: "Giúp kiểm tra trực quan ảnh phổ Log-Mel để đọc chính xác sự kiện âm thanh xảy ra ở giây nào và vùng tần số nào.",
                  dataMechanism:
                        "Ma trận `db (128, 173)` + `sr=22050, hop_length=512` → `specshow` vẽ bản đồ nhiệt với trục X là `Time` (giây) và trục Y là `Hz` (thang Mel tăng dần từ dưới lên).",
                  exampleFromNotebook:
                        'import numpy as np, librosa, matplotlib.pyplot as plt\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\ndb = librosa.power_to_db(librosa.feature.melspectrogram(y=wav, sr=22050, hop_length=512), ref=np.max)\nfig, ax = plt.subplots()\nlibrosa.display.specshow(db, sr=22050, hop_length=512, x_axis="time", y_axis="mel", ax=ax)\nprint("Axes:", ax.get_xlabel(), "|", ax.get_ylabel())',
                  exampleOutput: "Axes: Time | Hz",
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
                  meaning: "Khi tập `train` ít mẫu, mô hình dễ học vẹt từng tệp ghi âm gốc. Nếu chỉ tua nhanh băng ghi âm bình thường, cả tốc độ lẫn cao độ đều tăng vọt; thay vào đó, **Data Augmentation** trên sóng 1D tách riêng hai hiệu ứng này qua miền tần số (STFT): `librosa.effects.time_stretch(wav, rate=r)` đổi **tốc độ phát** nhưng **giữ nguyên cao độ** (`rate > 1` nhanh và ngắn đi, `rate < 1` chậm và dài ra — nên **bắt buộc gọi lại `fix_length`**); còn `librosa.effects.pitch_shift(wav, sr=22050, n_steps=k)` dịch **cao độ** lên/xuống `k` nửa cung (12 nửa cung = 1 quãng tám, tần số nhân đôi) rồi đưa về **đúng độ dài mảng ban đầu**. Tuyệt đối **chỉ áp dụng trên `train`**, tắt hoàn toàn trên `val`/`test` để đánh giá trung thực trên âm thanh gốc.",
                  why: "Tạo biến thể tự nhiên cho tập `train` để chống overfitting mà không làm sai lệch tập `val`/`test`.",
                  dataMechanism:
                        "`wav (22050,)` → `time_stretch(wav, rate=1.1)` co thành `(20045,)` → `fix_length(..., size=22050)` bù `0.0` về `(22050,)`. Còn `pitch_shift(wav, sr=22050, n_steps=2)` giữ nguyên `(22050,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(22050).astype(np.float32)\nstretched = librosa.effects.time_stretch(wav, rate=1.1)\nfixed = librosa.util.fix_length(stretched, size=22050)\npitched = librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)\nprint("Stretched:", stretched.shape, "Fixed:", fixed.shape, "Pitched:", pitched.shape)',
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
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "SpecAugment trên phổ 2D & Bảo vệ Tensor bằng .clone()",
                  signature:
                        "aug = spec.clone(); aug[:, f0:f0+w, :] = 0.0; aug[:, :, t0:t0+w] = 0.0",
                  meaning: "Với ảnh phổ đầu vào cho 2D CNN có dạng `(1, 128, 173)` (1 kênh × 128 dải Mel × 173 khung thời gian), **SpecAugment** tăng cường dữ liệu trực tiếp trên tập `train` bằng cách che khuất ngẫu nhiên một băng tần số `aug[:, f0:f0+w, :] = 0.0` (mất một đoạn cao độ suốt cả clip) hoặc một khoảng thời gian `aug[:, :, t0:t0+w] = 0.0` (mất một khoảnh khắc ở mọi tần số). Vì phổ đã chuẩn hóa Z-score có trung bình bằng `0.0`, gán `0.0` thay thế dải đó bằng mức trung tính, ép CNN suy luận từ ngữ cảnh xung quanh. Do phép gán `aug = spec` trong Python/PyTorch chỉ tạo thêm tên trỏ vào cùng vùng nhớ, ta phải gọi `aug = spec.clone()` để cấp phát bản sao độc lập trước khi gán `0.0`.",
                  why: "Chống overfitting ngay trên tensor phổ 2D với chi phí tính toán gần như bằng không mà vẫn bảo toàn dữ liệu cache gốc.",
                  dataMechanism:
                        "`spec (1, 128, 173)` → `aug = spec.clone()` tách vùng nhớ mới → che dải tần `[:, 20:35, :] = 0.0` và dải thời gian `[:, :, 50:70] = 0.0` trên `aug`, còn `spec` giữ nguyên.",
                  exampleFromNotebook:
                        'import torch\nspec = torch.ones((1, 128, 173))\naug = spec.clone()\naug[:, 20:35, :] = 0.0\naug[:, :, 50:70] = 0.0\nprint("Orig freq sum:", float(spec[:, 20:35, :].sum()), "| Aug freq sum:", float(aug[:, 20:35, :].sum()), "| Aug time sum:", float(aug[:, :, 50:70].sum()))',
                  exampleOutput:
                        "Orig freq sum: 2595.0 | Aug freq sum: 0.0 | Aug time sum: 0.0",
                  beginnerGotcha:
                        "Quên `.clone()` mà gán thẳng `spec[:, 20:35, :] = 0.0` sẽ sửa tại chỗ lên bản cache trong RAM, khiến ảnh phổ gốc bị xóa dần qua từng epoch.",
                  realWorldLink: "Mở khóa hàm `spec_augment` (`us` C11).",
            },
            {
                  id: "u-7-1-3c",
                  unitCode: "7.1.3c",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  term: "Lưu trữ Cache float16 (.half()) & Nạp lại .float()",
                  signature:
                        "torch.save(spec.half(), cache_path) | spec = torch.load(cache_path).float()",
                  meaning: "Trong lúc huấn luyện, mô hình duyệt qua toàn bộ dữ liệu nhiều vòng (**epoch**); nếu mỗi epoch lại đọc `.wav` và tính lại STFT/Mel thì CPU sẽ nghẽn cổ chai trong khi GPU chờ. Ta chỉ cần tính phổ một lần rồi lưu tensor ra tệp `.pt` bằng `torch.save(...)`. Số thực mặc định `float32` tốn `4 bytes` (32 bit, chính xác ~7 chữ số), còn `float16` (`.half()`) chỉ tốn `2 bytes` (16 bit, chính xác ~3–4 chữ số); vì phổ sau Z-score chủ yếu nằm quanh `[-5, +5]`, chuyển sang `float16` **giảm 50% dung lượng lưu trữ** mà không mất chi tiết quan trọng. Khi nạp tệp `.pt` vào mô hình PyTorch đang dùng trọng số `float32`, gọi `.float()` để đổi ngược lại.",
                  why: "Cắt một nửa dung lượng lưu cache `.pt` và loại bỏ bước đọc/biến đổi `.wav` lặp lại ở mỗi epoch.",
                  dataMechanism:
                        "`spec float32 (128, 173)` (`88576` B) → `.half()` thành `float16` (`44288` B) → `torch.save` ra `.pt` → `torch.load(...).float()` khôi phục `float32`.",
                  exampleFromNotebook:
                        'import io, torch\nspec = torch.randn((128, 173), dtype=torch.float32)\nbuf = io.BytesIO()  # tệp .pt ảo trong RAM\ntorch.save(spec.half(), buf)\nbuf.seek(0)\nrestored = torch.load(buf, weights_only=True).float()\nprint("Orig:", spec.dtype, spec.nbytes, "B | Half:", spec.half().dtype, spec.half().nbytes, "B | Restored:", restored.dtype)',
                  exampleOutput:
                        "Orig: torch.float32 88576 B | Half: torch.float16 44288 B | Restored: torch.float32",
                  beginnerGotcha:
                        "Nạp tensor `float16` từ cache rồi đưa thẳng vào mạng PyTorch dùng trọng số `float32` mà quên `.float()` sẽ gây lỗi `RuntimeError: expected scalar type Float but found Half`.",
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
                        "Cùng 4 giây nhưng khác số mẫu nên lệch thời lượng khi chạy `fix_length`",
                        "Hàm `librosa.load` báo lỗi `ValueError` khi nhận tham số `sr=None`",
                        "Mọi đoạn âm thanh tự động bị cắt ngắn xuống còn 1 giây đầu tiên",
                        "Tham số `sr=None` tự động tách âm thanh thành 4 kênh âm rời nhau",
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
                  prerequisites: ["u-7-1-2", "u-7-1-2c", "u-7-1-2e", "u-7-1-2b"],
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
                  id: "q-7-1-3-c",
                  notebookId: "urbansound8k",
                  cellIndex: 11,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-3b"],
                  prompt: "Nếu `spec` lấy từ bộ nhớ cache dùng chung trong RAM giữa các epoch, điều gì xảy ra khi gán `spec[:, 20:35, :] = 0.0` trực tiếp mà quên gọi `spec.clone()`?",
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
                        "Trong đánh giá chuẩn, tập `val`/`test` giữ nguyên không áp dụng Augmentation ngẫu nhiên để đo công bằng trên dữ liệu gốc. Với SpecAugment phải `.clone()`, và `.half()` giúp giảm một nửa dung lượng lưu `.pt`.",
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
                  prerequisites: ["u-7-1-1", "u-7-1-1b", "u-7-1-2a", "u-7-1-2", "u-7-1-2c", "u-7-1-2e"],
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
