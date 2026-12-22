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
                  meaning: "Âm thanh thực tế là dao động nén-giãn áp suất không khí liên tục theo thời gian. Để lưu vào máy tính, micro đo áp suất tại các mốc thời gian cách đều nhau thành một **mảng 1D các số thực** gọi là **waveform** (`0.0` là im lặng, độ lớn là mức rung tức thời). **Sample Rate (`sr`, đơn vị Hz)** là số lần đo mỗi giây; vì một chu kỳ sóng sin cần ít nhất **2 điểm đo** (1 đỉnh, 1 đáy) để phân biệt được dao động, tần số tối đa không bị gập tần số sai lệch (**aliasing**, theo định lý **Nyquist**) phải **nhỏ hơn hẳn `sr / 2`** (ngưỡng `sr / 2` là `11025.0` Hz khi `sr=22050`; nếu `sr=8` Hz thì giới hạn Nyquist là `4` Hz, nên sóng `5` Hz vượt quá `4` Hz bị gập thành dao động giống `-3` Hz). Khi nạp file bằng **`librosa.load(path, sr=22050, mono=True)`**: đặt `mono=True` để gộp âm thanh nhiều kênh (như stereo trái/phải) về mảng 1D `(samples,)`, còn nếu giữ **`mono=False`** trên file stereo thì hàm trả về mảng 2D dạng **`(channels, samples)`**; tham số `sr=22050` đồng bộ tốc độ lấy mẫu (hoặc có thể tự đổi tần số lấy mẫu sau bằng **`librosa.resample(wav, orig_sr=44100, target_sr=22050)`**). Về mặt kỹ thuật đọc file: `librosa.load` ưu tiên backend **`soundfile`** (nhanh, chuẩn cho `.wav`/`.flac`) trước khi fallback sang **`audioread`** (cho các định dạng nén như `.mp3`).",
                  why: "Khi dữ liệu trộn nhiều tệp thu ở tốc độ lấy mẫu (`16000`, `44100`, `48000` Hz) và số kênh khác nhau, không đồng bộ `sr` và `mono=True` sẽ làm cùng 1 giây âm thanh có số mẫu và số chiều lệch nhau.",
                  dataMechanism:
                        "Trong ví dụ: `np.linspace` chia đều 2 giây ở `44100` Hz (`88200` điểm), `np.stack(..., axis=1)` ghép 2 kênh thành `(88200, 2)`, rồi `soundfile` + `io.BytesIO` + `buf.seek(0)` ghi WAV giả lập trong RAM và tua con trỏ về đầu để `librosa.load(..., sr=22050, mono=True)` đọc lại thành `(wav, 22050)` với `wav.shape == (44100,)`. Phần kiểm tra Nyquist (`sr=8`, giới hạn `4` Hz) cho thấy sóng `5` Hz trùng pha đảo dấu `-3` Hz.",
                  exampleFromNotebook:
                        'import io, numpy as np, soundfile as sf, librosa\nt = np.linspace(0, 2, 88200, endpoint=False)\nstereo = np.stack([np.sin(2 * np.pi * 440 * t), 0.5 * np.sin(2 * np.pi * 440 * t)], axis=1)\nbuf = io.BytesIO()  # WAV ảo trong RAM\nsf.write(buf, stereo, 44100, format="WAV")\nbuf.seek(0)  # tua về đầu buffer để đọc\nwav, sr = librosa.load(buf, sr=22050, mono=True)\nt8 = np.arange(8) / 8.0\nalias = np.allclose(np.sin(2 * np.pi * 5 * t8), -np.sin(2 * np.pi * 3 * t8))\nprint("sr:", sr, "| Nyquist:", sr / 2, "Hz | ndim:", wav.ndim, "| shape:", wav.shape)\nprint("sr=8 Nyquist=4Hz | 5Hz aliases to -3Hz:", alias)',
                  exampleOutput:
                        "sr: 22050 | Nyquist: 11025.0 Hz | ndim: 1 | shape: (44100,)\nsr=8 Nyquist=4Hz | 5Hz aliases to -3Hz: True",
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
                  meaning: "Sóng âm 1D gộp mọi âm thanh lại theo thời gian nên không lộ rõ tần số nào (trầm hay bổng, đơn vị Hz) xuất hiện lúc nào; còn nếu chạy biến đổi Fourier trên *cả* đoạn 4 giây thì lại mất thứ tự thời gian. **STFT** (Short-Time Fourier Transform) cắt sóng thành từng cửa sổ ngắn dài `n_fft` mẫu, tách ra `n_fft // 2 + 1` vạch (**bin**) tần số từ `0` đến `sr / 2`, rồi trượt đi một bước `hop_length` mẫu. Có sự đánh đổi giữa tần số và thời gian: `(n_fft=2048, hop_length=512)` tách tần số mịn (`1025` bin) với `173` khung thời gian; còn `(n_fft=512, hop_length=256)` chỉ có `257` bin tần số thô hơn nhưng bắt thời điểm mịn gấp đôi (`345` khung). Với mặc định **`center=True`**, Librosa tự đệm `n_fft // 2` số `0.0` ở cả hai đầu `wav` để cửa sổ đầu/cuối đặt tâm đúng vào mẫu đầu và mẫu cuối, nên tổng số khung là `1 + len(wav) // hop_length`. `librosa.stft` trả về ma trận **số phức** (`complex64`) chứa cả **biên độ (`np.abs(D)`)** lẫn **pha (`np.angle(D)`)** (độ lệch thời gian của từng sóng thành phần); lấy `np.abs(D) ** 2` giữ lại **phổ công suất thực** (năng lượng) và bỏ pha.",
                  why: "Chuyển tín hiệu 1D thành bản đồ 2D `(tần số × thời gian)` để nhận biết *tần số nào* xuất hiện *vào thời điểm nào*.",
                  dataMechanism:
                        "`wav (88200,)` với `center=True`: `(n_fft=2048, hop_length=512)` cho `D1` shape `(1025, 173)` `complex64`, `np.abs(D1) ** 2` cho `float32` và `np.angle(D1)` có cùng shape `(1025, 173)`; đổi sang `(n_fft=512, hop_length=256)` cho `D2` shape `(257, 345)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nD1 = librosa.stft(wav, n_fft=2048, hop_length=512, center=True)\nD2 = librosa.stft(wav, n_fft=512, hop_length=256, center=True)\npower1 = np.abs(D1) ** 2\nprint("(2048, 512):", D1.shape, D1.dtype, "| Power:", power1.shape, power1.dtype)\nprint("(512, 256) :", D2.shape, D2.dtype, "| phase shape:", np.angle(D1).shape)',
                  exampleOutput:
                        "(2048, 512): (1025, 173) complex64 | Power: (1025, 173) float32\n(512, 256) : (257, 345) complex64 | phase shape: (1025, 173)",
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
                  meaning: "Phổ STFT có `1025` bin chia **đều nhau theo Hz**, nhưng tai người cảm nhận cao độ không tuyến tính: ta phân biệt rất rõ `200 Hz` với `400 Hz` (gấp đôi tần số), nhưng `8200 Hz` với `8400 Hz` (cùng `+200 Hz`) lại nghe gần như giống nhau. **Thang Mel** là thang đo cao độ cảm nhận của thính giác người — gần như tuyến tính ở tần số thấp (dưới ~`1000 Hz`) và giãn theo logarit ở tần số cao. Hàm `librosa.feature.melspectrogram(...)` tự chạy STFT tính công suất `(1025, 173)` rồi nhân có trọng số qua `n_mels=128` **bộ lọc tam giác** phân bố đều theo thang Mel — hẹp và dày ở tần số thấp để giữ chi tiết, rộng và thưa ở tần số cao để gộp bớt — thu được ma trận năng lượng 2D `(128, 173)` kiểu `float32`.",
                  why: "Nén chiều tần số từ `1025` xuống `128` dải theo thính giác người, giúp 2D CNN học họa tiết âm thanh gọn và sát thực tế hơn.",
                  dataMechanism:
                        "`wav (88200,)` → STFT công suất `(1025, 173)` → nhân `128` bộ lọc Mel → `mel` shape `(128, 173)` `float32`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nnp.random.seed(42)\nwav = np.random.randn(88200).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\nprint("Mel:", mel.shape, mel.dtype, "| min/max:", round(float(mel.min()), 2), round(float(mel.max()), 1))',
                  exampleOutput: "Mel: (128, 173) float32 | min/max: 2.39 418.7",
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
                  meaning: "Các mô hình học máy cổ điển như `SVC` hay `RandomForest` nhận một vector đặc trưng 1D cho mỗi mẫu thay vì ảnh 2D `(128, 173)`. Trên phổ Log-Mel, các dải tần kề nhau thường biến thiên cùng lúc (tương quan cao); **MFCC** (Mel-Frequency Cepstral Coefficients) dùng phép biến đổi cosine rời rạc (**DCT** — phân tích đường cong phổ theo các sóng cosin tần suất tăng dần, tương tự cơ chế nén JPEG) để nén phần lớn năng lượng tập trung vào **các hệ số bậc thấp** (những hàng đầu tiên, mô tả **đường bao mượt của âm sắc** giúp phân biệt tiếng sủa với tiếng còi), còn các hệ số bậc cao chứa dao động mảnh ít quan trọng hơn sẽ bị cắt bỏ khi chỉ giữ `n_mfcc=40` hàng đầu, cho ma trận `(40, 173)` (`axis=0` là 40 hệ số, `axis=1` là 173 khung thời gian). Để nén tiếp thành 1 vector cố định cho cả clip, ta lấy `mfcc.mean(axis=1)` và `mfcc.std(axis=1)` dọc trục thời gian rồi ghép bằng `np.concatenate` thành vector `(80,)`. Ngoài MFCC, Librosa còn có các đặc trưng phổ/năng lượng 1D hay ghép kèm trong ML cổ điển như **`librosa.feature.zero_crossing_rate`** (tần suất đổi dấu sóng — phân biệt tiếng rít/ồn vs âm trầm), **`spectral_centroid`** (tâm sáng của phổ tần số) và **`rms`** (biên độ năng lượng trung bình theo khung).",
                  why: "Tạo đầu vào vector 1D gọn nhẹ `(80,)` cho baseline ML cổ điển (`SVC`, `RandomForest`) để đối chiếu hiệu năng với 2D CNN.",
                  dataMechanism:
                        "`wav` → Log-Mel → DCT nén phần lớn độ lớn vào các hệ số thấp (`[:5]` trung bình `110.9` vs `[35:]` chỉ `10.2`), lấy 40 hàng `(40, 173)` → `mean(axis=1)` `(40,)` & `std(axis=1)` `(40,)` → `np.concatenate` thành `(80,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nt = np.linspace(0, 4, 88200, endpoint=False)\nwav = (np.sin(2 * np.pi * 300 * t) + 0.5 * np.sin(2 * np.pi * 600 * t)).astype(np.float32)\nmfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40)\nfeat = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC 2D:", mfcc.shape, "| low mean abs:", round(float(np.abs(mfcc[:5]).mean()), 1), "vs high:", round(float(np.abs(mfcc[35:]).mean()), 1), "-> 1D feat:", feat.shape)',
                  exampleOutput:
                        "MFCC 2D: (40, 173) | low mean abs: 110.9 vs high: 10.2 -> 1D feat: (80,)",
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
                  meaning: "Khi tập `train` ít mẫu, mô hình dễ học vẹt từng tệp ghi âm gốc. Nếu chỉ tua nhanh băng ghi âm bình thường, cả tốc độ lẫn cao độ đều tăng vọt; thay vào đó, **Data Augmentation** trên sóng 1D dùng biến đổi trên miền tần số (**STFT**): `librosa.effects.time_stretch(wav, rate=r)` tách sóng qua STFT, thay đổi tốc độ bước khung theo thời gian rồi tái tạo lại sóng (`istft`) nên đổi **tốc độ phát** nhưng **giữ nguyên cao độ** (`rate > 1` nhanh và ngắn đi, `rate < 1` chậm và dài ra — nên **bắt buộc gọi lại `fix_length`**); còn `librosa.effects.pitch_shift(wav, sr=22050, n_steps=k)` dùng `time_stretch` trên STFT kết hợp lấy mẫu lại về số mẫu cũ để dịch **cao độ** lên/xuống `k` nửa cung (12 nửa cung = 1 quãng tám) mà giữ nguyên độ dài mảng ban đầu. Tuyệt đối **chỉ áp dụng trên `train`**, tắt hoàn toàn trên `val`/`test` để đánh giá trung thực trên âm thanh gốc.",
                  why: "Tạo biến thể tự nhiên cho tập `train` để chống overfitting mà không làm sai lệch tập `val`/`test`.",
                  dataMechanism:
                        "Trên sóng sin `440 Hz` 1 giây (`22050` mẫu): `rate=1.1` co thành `(20045,)`, `rate=0.8` giãn thành `(27562,)` rồi `fix_length(..., size=22050)` cắt về `(22050,)` (trong ví dụ, `librosa.fft_frequencies(sr=22050, n_fft=2048)` trả mảng tần số Hz cho từng bin STFT để kiểm chứng đỉnh phổ STFT vẫn ở ~`441 Hz`); còn `pitch_shift(..., n_steps=2)` giữ `(22050,)` và nâng đỉnh phổ lên ~`495 Hz`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nt = np.linspace(0, 1, 22050, endpoint=False)\nwav = np.sin(2 * np.pi * 440 * t).astype(np.float32)\nfast = librosa.effects.time_stretch(wav, rate=1.1)\nslow = librosa.effects.time_stretch(wav, rate=0.8)\nfixed = librosa.util.fix_length(slow, size=22050)\npitched = librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)\nfreqs = librosa.fft_frequencies(sr=22050, n_fft=2048)\npk = lambda y: round(float(freqs[np.abs(librosa.stft(y, n_fft=2048)).mean(axis=1).argmax()]))\nprint("fast:", fast.shape, "| slow:", slow.shape, "| fixed:", fixed.shape, "| pitched:", pitched.shape)\nprint("peak bin Hz -> orig:", pk(wav), "| slow:", pk(fixed), "| pitch+2:", pk(pitched))',
                  exampleOutput:
                        "fast: (20045,) | slow: (27562,) | fixed: (22050,) | pitched: (22050,)\npeak bin Hz -> orig: 441 | slow: 441 | pitch+2: 495",
                  beginnerGotcha:
                        "1) Quên gọi lại `fix_length` sau `time_stretch` làm mảng bị lệch khỏi `TARGET_SAMPLES`. 2) Từ `librosa >= 0.10`, phải truyền `rate=` và `n_steps=` dạng keyword (`time_stretch(wav, rate=1.1)`). 3) Bật augmentation trên `val`/`test` làm sai lệch kết quả đánh giá.",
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
                  id: "q-7-1-2a-stft",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-2a"],
                  assesses: ["u-7-1-2a"],
                  prompt: "Khi chạy `D = librosa.stft(wav, n_fft=2048, hop_length=512)`, kiểu dữ liệu của `D` và cách chuyển sang phổ công suất (power spectrogram) là gì?",
                  options: [
                        "`D` mang kiểu số phức (`complex64`), và lấy `np.abs(D) ** 2` để thu phổ công suất thực",
                        "`D` luôn mang kiểu số nguyên `int16`, cần chia cho `2048` để thành power",
                        "`D` là mảng 1 chiều dài `2048`, phải gọi `D.reshape(128, -1)`",
                        "`D` đã là phổ decibel sẵn nên không cần `np.abs(D)` hay `power_to_db`",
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
