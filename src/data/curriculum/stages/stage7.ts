import type { StageDataBundle } from "./types";

export const STAGE_7_BUNDLE: StageDataBundle = {
      stageOrder: 7,
      id: "stage_7_librosa_audio",
      topic: "librosa_audio",
      title: "Giai đoạn 7: Xử lý Âm thanh & Biểu diễn Phổ (Librosa)",
      description:
            "Waveform 1D, sample rate/Nyquist, mono=True/False, resample, fix_length, STFT, Mel/dB, Z-score, MFCC và đặc trưng theo khung, specshow, time_stretch và pitch_shift.",
      outcome: "Chuẩn hóa waveform, trích xuất và trực quan hóa đặc trưng phổ, rồi tạo biến thể thời gian hoặc cao độ bằng Librosa.",
      lessons: [
            {
                  groupCode: "7.1",
                  title: "Sóng âm 1D, STFT, Mel-Spectrogram & Chuẩn hóa dB/Z-score",
                  subtitle: "librosa.load, mono=False, resample, fix_length, STFT, Mel, dB & Z-score.",
                  difficulty: "intermediate",
            },
            {
                  groupCode: "7.1b",
                  title: "MFCC, Vẽ phổ & Augmentation Sóng âm 1D",
                  subtitle: "MFCC và đặc trưng 1D, specshow, time_stretch & pitch_shift.",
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
                  tier: "core",
                  term: "Sóng âm số 1D, Sample Rate (Nyquist) & librosa.load(..., mono=True)",
                  signature:
                        "wav, sr = librosa.load(path, sr=22050, mono=True)",
                  meaning: "Âm thanh số là dãy mẫu lấy đều theo thời gian; một kênh tạo waveform 1D, còn stereo thường có hai kênh.\n- Ví dụ tạo WAV stereo tạm bằng `tempfile` và `soundfile.write` để chạy được mà không cần file ngoài; thư mục tạm tự dọn sau khối `with`.\n- `librosa.load(path, sr=22050, mono=True)` đọc tệp, đổi sample rate nếu cần và trộn kênh; `mono=False` giữ các kênh riêng.\n- `sr` là số mẫu mỗi giây. Giới hạn Nyquist là `sr / 2` (dưới `11025 Hz` khi `sr=22050`); `librosa.resample(wav, orig_sr=..., target_sr=...)` đổi sample rate của mảng đã có mà vẫn giữ gần nguyên thời lượng.",
                  why: "Đồng bộ số mẫu mỗi giây và số kênh để các đoạn âm thanh có cùng cách biểu diễn trước khi phân tích.",
                  dataMechanism:
                        "Một tệp stereo dài `1` giây ở `44100` Hz có `44100` mẫu mỗi kênh. Khi đổi sang `22050` Hz, mỗi kênh còn `22050` mẫu; `mono=True` trộn hai kênh thành waveform `(22050,)`, còn `mono=False` giữ dạng hai kênh `(2, 22050)`. Tần số trên giới hạn Nyquist có thể bị biểu diễn thành tần số thấp hơn (aliasing).",
                  exampleFromNotebook:
                        'import os, tempfile, numpy as np, soundfile as sf, librosa\nsamples = np.zeros((44100, 2), dtype=np.float32)\nwith tempfile.TemporaryDirectory() as folder:\n    path = os.path.join(folder, "stereo.wav")\n    sf.write(path, samples, 44100)\n    mono, sr = librosa.load(path, sr=22050, mono=True)\n    stereo, _ = librosa.load(path, sr=22050, mono=False)\nresampled = librosa.resample(mono, orig_sr=22050, target_sr=16000)\nprint("sr:", sr, "| Nyquist:", sr / 2, "Hz | mono:", mono.shape, "| stereo:", stereo.shape, "| resampled:", resampled.shape)',
                  exampleOutput:
                        "sr: 22050 | Nyquist: 11025.0 Hz | mono: (22050,) | stereo: (2, 22050) | resampled: (16000,)",
                  beginnerGotcha:
                        "`librosa.load(...)` trả về một cặp `(waveform, sr)`. Hãy nhận cả hai giá trị hoặc dùng `_` cho giá trị không cần; nếu gán cả cặp vào `wav`, `wav` sẽ không phải mảng âm thanh.",
                  advancedNote:
                        "Nếu dùng `sr=None`, Librosa giữ sample rate gốc của mỗi tệp; điều này hữu ích khi cần giữ bản gốc nhưng đòi hỏi tự đồng bộ sample rate trước khi so sánh độ dài theo thời gian.",
                  realWorldLink:
                        "Chuẩn hóa sample rate và số kênh trước khi trích xuất đặc trưng âm thanh.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-1b",
                  unitCode: "7.1.2",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "basic",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Chuẩn hóa độ dài sóng âm: librosa.util.fix_length",
                  signature: "wav = librosa.util.fix_length(wav, size=88200)",
                  meaning: "Các clip có thể có số mẫu khác nhau dù đã cùng sample rate.\n- `librosa.util.fix_length(wav, size=N)` trả về mảng dài đúng `N`: thêm số `0` ở cuối nếu thiếu, hoặc cắt phần cuối nếu thừa.\n- Số `0` thêm vào biểu diễn khoảng lặng; thao tác này đổi độ dài mảng chứ không đổi tốc độ phát của phần âm thanh còn lại.",
                  why: "Dùng cùng số mẫu để các phép tính sau nhận đầu vào có kích thước nhất quán.",
                  dataMechanism:
                        "`short_wav (44100,)` < `88200` → nối `44100` số `0.0` vào cuối → `(88200,)` | `long_wav (100000,)` > `88200` → cắt `11800` mẫu cuối → `(88200,)`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nshort_wav = np.ones(44100, dtype=np.float32)\nlong_wav = np.ones(100000, dtype=np.float32)\npadded = librosa.util.fix_length(short_wav, size=88200)\ntrimmed = librosa.util.fix_length(long_wav, size=88200)\nprint("Short ->", padded.shape, "| last 3:", padded[-3:])\nprint("Long  ->", trimmed.shape, "| last 3:", trimmed[-3:])',
                  exampleOutput:
                        "Short -> (88200,) | last 3: [0. 0. 0.]\nLong  -> (88200,) | last 3: [1. 1. 1.]",
                  beginnerGotcha:
                        "`fix_length` chỉ thêm số 0 hoặc cắt phần đuôi; nó không kéo giãn hay làm chậm âm thanh.",
                  realWorldLink:
                        "Dùng số mẫu cố định để các clip có thể được so sánh bằng cùng một phép tính.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-2a",
                  unitCode: "7.1.3",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Biến đổi STFT: Cửa sổ trượt (n_fft, hop_length) & Phổ công suất",
                  signature:
                        "D = librosa.stft(wav, n_fft=2048, hop_length=512); power = np.abs(D) ** 2",
                  meaning: "Waveform 1D cho biết biên độ theo thời gian, nhưng không cho thấy rõ tần số nào xuất hiện ở từng thời điểm.\n- `librosa.stft` chia waveform thành các cửa sổ dài `n_fft`, dịch mỗi lần `hop_length` mẫu và tạo ma trận tần số × thời gian.\n- Mỗi giá trị số phức của `D` lưu phần thực và phần ảo để biểu diễn độ lớn cùng pha (vị trí của sóng trong chu kỳ); với đầu vào `float32`, kiểu thường gặp là `complex64`. `np.abs(D) ** 2` bình phương độ lớn để tạo phổ công suất.",
                  why: "Biến một dãy sóng thành ma trận cho biết các thành phần tần số thay đổi thế nào theo thời gian.",
                  dataMechanism:
                        "Với `wav` dài `88200` mẫu và `center=True`, `n_fft=2048` tạo `1025` hàng tần số, còn `hop_length=512` tạo `173` cột thời gian. Bình phương độ lớn của `D` giữ nguyên shape nhưng cho giá trị công suất thực.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwave = np.zeros(88200, dtype=np.float32)\nD = librosa.stft(wave, n_fft=2048, hop_length=512)\npower = np.abs(D) ** 2\nprint("STFT:", D.shape, D.dtype, "| Power:", power.shape, power.dtype)',
                  exampleOutput:
                        "STFT: (1025, 173) complex64 | Power: (1025, 173) float32",
                  beginnerGotcha:
                        "`librosa.stft` trả về số phức, không phải phổ công suất; hãy dùng `np.abs(D) ** 2` khi cần công suất.",
                  advancedNote:
                        "Với `center=True` (mặc định), Librosa đệm nửa cửa sổ ở hai đầu để đặt khung đầu/cuối quanh biên tín hiệu; số khung phụ thuộc vào `len(wav)` và `hop_length`.",
                  realWorldLink:
                        "Dùng STFT để xem năng lượng của các tần số thay đổi theo thời gian.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-2",
                  unitCode: "7.1.4",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Thang Mel & Phổ Mel-Spectrogram (librosa.feature.melspectrogram)",
                  signature:
                        "mel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)",
                  meaning: "Các tần số cách đều theo Hz không phản ánh đều cảm nhận cao độ; thang Mel chia tần số thành dải dày hơn ở thấp và thưa hơn ở cao.\n- `librosa.feature.melspectrogram(y=wav, ...)` tính năng lượng theo các dải Mel; `n_mels` chọn số dải.\n- Với `n_mels=128`, ma trận có `128` hàng tần số và giữ số cột thời gian của đầu vào đã phân tích.",
                  why: "Tóm tắt phổ thành số dải dễ đọc hơn mà vẫn giữ lại thứ tự thời gian của âm thanh.",
                  dataMechanism:
                        "`wav (88200,)` → STFT công suất `(1025, 173)` → nhân `128` bộ lọc Mel → `mel` shape `(128, 173)` `float32`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nwav = np.ones(88200, dtype=np.float32)\nmel = librosa.feature.melspectrogram(y=wav, sr=22050, n_fft=2048, hop_length=512, n_mels=128)\nprint("Mel:", mel.shape, mel.dtype, "| min/max:", round(float(mel.min()), 2), round(float(mel.max()), 1))',
                  exampleOutput:
                        "Mel: (128, 173) float32 | min/max: 0.0 5616.3",
                  beginnerGotcha:
                        "Viết rõ `y=wav` để Librosa hiểu rằng đầu vào là waveform; tham số `S=` có ý nghĩa khác và nhận phổ đã tính sẵn.",
                  realWorldLink:
                        "Dùng phổ Mel để biểu diễn dải tần âm thanh theo trục tần số và thời gian.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-2c",
                  unitCode: "7.1.5",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Nén thang Decibel: librosa.power_to_db",
                  signature: "db = librosa.power_to_db(mel, ref=np.max)",
                  meaning: "Giá trị công suất của phổ có thể trải trên một dải rất rộng; thang tuyến tính khiến các giá trị nhỏ khó so sánh với đỉnh lớn.\n- `librosa.power_to_db(mel, ref=np.max)` đổi công suất sang decibel theo logarit và đặt giá trị lớn nhất làm mốc `0 dB`.\n- Với `top_db=80` mặc định, giá trị thấp nhất bị giới hạn cách đỉnh tối đa `80 dB`.",
                  why: "Đưa công suất về thang dB để những khác biệt nhỏ không bị che lấp bởi các đỉnh lớn.",
                  dataMechanism:
                        "`mel (128, 173)` (công suất ≥ `0`, chênh hàng nghìn–triệu lần) → `10 * log10(mel / max)` & chặn đáy `top_db=80` → `db (128, 173)` trong `[-80.0, 0.0]`.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\nmel = np.array([[0.0, 1e-8, 1.0, 10000.0]], dtype=np.float32)\ndb = librosa.power_to_db(mel, ref=np.max)\nprint("Raw mel:", round(float(mel.min()), 6), "to", round(float(mel.max()), 1), "| dB:", round(float(db.min()), 1), "to", round(float(db.max()), 1))',
                  exampleOutput: "Raw mel: 0.0 to 10000.0 | dB: -80.0 to 0.0",
                  beginnerGotcha:
                        "Nếu muốn đỉnh của phổ là `0 dB`, hãy truyền `ref=np.max`; mặc định `ref=1.0` dùng mốc khác.",
                  realWorldLink:
                        "Chuyển phổ công suất sang thang dB để dễ so sánh các mức năng lượng.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-2e",
                  unitCode: "7.1.6",
                  stageOrder: 7,
                  lessonGroup: "7.1",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Chuẩn hóa Z-score cho phổ Log-Mel: (db - mean) / (std + 1e-6)",
                  signature: "norm = (db - db.mean()) / (db.std() + 1e-6)",
                  meaning: "Các phổ dB khác nhau có thể có trung bình và độ phân tán khác nhau.\n- Z-score trừ `db.mean()` để đưa tâm dữ liệu về gần `0`, rồi chia `db.std()` để chuẩn hóa độ phân tán.\n- Cộng `1e-6` vào mẫu số để tránh chia cho `0` khi mọi giá trị trong phổ bằng nhau, chẳng hạn một phổ im lặng.",
                  why: "Chuẩn hóa tâm và độ phân tán giúp so sánh các phổ có mức âm lượng khác nhau trên cùng thang đo.",
                  dataMechanism:
                        "`db (128, 173)` trong `[-80, 0]` → dịch tâm `- mean` & chia tỉ lệ `/ (std + 1e-6)` → `norm (128, 173)` có `mean ≈ 0.0, std ≈ 1.0`.",
                  exampleFromNotebook:
                        'import numpy as np\ndb = np.linspace(-80.0, 0.0, 128 * 173, dtype=np.float32).reshape(128, 173)\nnorm = (db - db.mean()) / (db.std() + 1e-6)\nsilent = np.zeros((128, 173), dtype=np.float32)\nsilent_norm = (silent - silent.mean()) / (silent.std() + 1e-6)\nprint("Z mean/std:", round(float(norm.mean()), 2), round(float(norm.std()), 2), "| Silent max:", float(silent_norm.max()))',
                  exampleOutput: "Z mean/std: 0.0 1.0 | Silent max: 0.0",
                  beginnerGotcha:
                        "Nếu bỏ `+ 1e-6`, phổ có độ lệch chuẩn bằng `0` sẽ khiến phép chia không xác định.",
                  realWorldLink:
                        "Chuẩn hóa phổ dB trước khi dùng các phép so sánh hoặc phân tích tiếp theo.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [9] }],
            },
            {
                  id: "u-7-1-2b",
                  unitCode: "7.1b.1",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "MFCC & Tổng hợp Vector 1D (mean/std) cho ML cổ điển",
                  signature:
                        "mfcc = librosa.feature.mfcc(y=wav, sr=22050, n_mfcc=40) | np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])",
                  meaning: "MFCC (Mel-Frequency Cepstral Coefficients) là các hệ số tóm tắt hình dạng phổ theo thang Mel; Librosa tính chúng qua từng khung bằng biến đổi cosin rời rạc (DCT).\n- Với `n_mfcc=40`, `mfcc` có shape `(40, 173)`. `mean(axis=1)` và `std(axis=1)` tóm tắt mỗi hệ số qua thời gian thành hai vector `(40,)`; nối lại tạo vector `(80,)`.\n- `zero_crossing_rate` đo tỉ lệ các cặp mẫu liền nhau đổi dấu trong từng khung; đây là đặc trưng riêng, không nằm trong vector MFCC 80 chiều.",
                  why: "Tóm tắt chuỗi khung thời gian thành một vector đặc trưng cố định để làm đầu vào cho mô hình ML cổ điển.",
                  dataMechanism:
                        "`wav (88200,)` → `mfcc (40, 173)` → `mean(axis=1)` và `std(axis=1)` tạo hai vector `(40,)` → nối thành `(80,)`. `zero_crossing_rate` tạo một giá trị cho mỗi khung thời gian.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\ncycle = np.linspace(-1.0, 1.0, 50, dtype=np.float32)\nwave = np.concatenate([cycle] * 1764)\nmfcc = librosa.feature.mfcc(y=wave, sr=22050, n_mfcc=40)\nfeat = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nzcr = librosa.feature.zero_crossing_rate(wave)\nprint("MFCC:", mfcc.shape, "| 1D:", feat.shape, "| ZCR:", zcr.shape)',
                  exampleOutput: "MFCC: (40, 173) | 1D: (80,) | ZCR: (1, 173)",
                  beginnerGotcha:
                        "Lấy `mean(axis=0)` thay vì `mean(axis=1)` sẽ gộp nhầm 40 hệ số và giữ lại trục thời gian `(173,)`, làm sai hoàn toàn ý nghĩa đặc trưng âm sắc.",
                  advancedNote:
                        "`spectral_centroid` ước lượng tâm năng lượng theo tần số (thường dùng như thước đo độ sáng), còn `rms` đo mức năng lượng hiệu dụng từng khung. Chúng là các đặc trưng bổ sung, không được ghép vào vector `(80,)` trong ví dụ này.",
                  realWorldLink:
                        "MFCC và các đặc trưng theo từng khung có thể tóm tắt âm thanh thành vector cho mô hình ML cổ điển.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [19] }],
            },
            {
                  id: "u-7-1-2d",
                  unitCode: "7.1b.2",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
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
                        "Vẽ phổ thành bản đồ nhiệt có trục thời gian và tần số dễ đọc.",
                  realWorldRefs: [
                        { nbId: "urbansound8k_cnn", cells: [12, 46] },
                  ],
            },
            {
                  id: "u-7-1-3",
                  unitCode: "7.1b.3",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Thay đổi tốc độ phát, giữ gần nguyên cao độ: librosa.effects.time_stretch",
                  signature:
                        "stretched = librosa.effects.time_stretch(wav, rate=1.1)",
                  meaning: "Khi cần tạo phiên bản phát nhanh hoặc chậm hơn mà không cố ý đổi cao độ, dùng `librosa.effects.time_stretch(wav, rate=r)`.\n- `rate > 1` phát nhanh hơn và làm mảng ngắn lại; `rate < 1` phát chậm hơn và làm mảng dài ra.\n- Cao độ được giữ gần nguyên; nếu bước sau cần số mẫu cố định, gọi `librosa.util.fix_length` trên kết quả.",
                  why: "Thay đổi tốc độ của bản ghi để kiểm tra hoặc mở rộng độ đa dạng của âm thanh mà không chủ ý đổi cao độ.",
                  dataMechanism:
                        "Với waveform dài `22050` mẫu ở `sr=22050`, thời lượng ban đầu là một giây. `rate=1.1` tạo mảng ngắn hơn, còn `rate=0.8` tạo mảng dài hơn; `fix_length(..., size=22050)` đưa mảng chậm về độ dài chuẩn.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\ncycle = np.linspace(-1.0, 1.0, 50, dtype=np.float32)\nwave = np.concatenate([cycle] * 441)\nfast = librosa.effects.time_stretch(wave, rate=1.1)\nslow = librosa.effects.time_stretch(wave, rate=0.8)\nfixed = librosa.util.fix_length(slow, size=22050)\nprint("fast:", fast.shape, "| slow:", slow.shape, "| fixed:", fixed.shape)',
                  exampleOutput:
                        "fast: (20045,) | slow: (27562,) | fixed: (22050,)",
                  beginnerGotcha:
                        "`time_stretch` làm đổi số mẫu; hãy dùng `fix_length` sau đó nếu bước tiếp theo yêu cầu độ dài cố định.",
                  realWorldLink:
                        "Tạo biến thể nhanh/chậm của waveform mà không cố ý đổi cao độ.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [11] }],
            },
            {
                  id: "u-7-1-3d",
                  unitCode: "7.1b.4",
                  stageOrder: 7,
                  lessonGroup: "7.1b",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  tier: "core",
                  term: "Dịch cao độ theo nửa cung: librosa.effects.pitch_shift",
                  signature:
                        "shifted = librosa.effects.pitch_shift(wav, sr=22050, n_steps=2)",
                  meaning: "Dùng `librosa.effects.pitch_shift(wav, sr=..., n_steps=k)` để làm âm thanh cao hoặc thấp hơn mà không chủ ý đổi thời lượng.\n- `n_steps` đếm nửa cung; số dương nâng cao độ, số âm hạ cao độ, và `12` nửa cung tương ứng một quãng tám.\n- Librosa cần sample rate để xác định cao độ; số mẫu đầu ra vẫn bằng số mẫu waveform đầu vào.",
                  why: "Tạo biến thể cao độ cho bản ghi mà vẫn giữ chiều dài clip để các bước sau có thể dùng cùng kích thước.",
                  dataMechanism:
                        "Một âm `440 Hz` dịch lên `2` nửa cung có tần số gần `494 Hz` (`440 × 2 ** (2 / 12)`). Với waveform `(22050,)`, `pitch_shift` trả về waveform cùng shape.",
                  exampleFromNotebook:
                        'import numpy as np, librosa\ntime = np.arange(22050, dtype=np.float32) / 22050\nwave = np.sin(2 * np.pi * 440 * time).astype(np.float32)\nshifted = librosa.effects.pitch_shift(wave, sr=22050, n_steps=2)\nprint("before:", wave.shape, "| after:", shifted.shape)',
                  exampleOutput: "before: (22050,) | after: (22050,)",
                  beginnerGotcha:
                        "`n_steps=2` là dịch lên hai nửa cung, không phải tăng tốc phát; muốn đổi tốc độ dùng `time_stretch`.",
                  realWorldLink:
                        "Tạo biến thể cao độ nhưng giữ nguyên số mẫu của waveform.",
                  realWorldRefs: [{ nbId: "urbansound8k_cnn", cells: [11] }],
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
                        "Cùng thời lượng nhưng khác số mẫu; dùng chung `size` có thể đệm hoặc cắt sai thời lượng thực",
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
                  questionType: "concept",
                  prerequisites: ["u-7-1-2", "u-7-1-2c", "u-7-1-2e"],
                  assesses: ["u-7-1-2c", "u-7-1-2e"],
                  prompt: "Vì sao thường chuyển phổ công suất sang dB trước khi chuẩn hóa Z-score?",
                  options: [
                        "Vì Z-score chỉ nhận dữ liệu dạng chuỗi ký tự",
                        "Vì phép đổi sang dB làm mất trục thời gian của phổ",
                        "Vì dB nén dải công suất rộng trước khi Z-score dịch tâm và co giãn dữ liệu",
                        "Vì Z-score tự động tính lại phổ Mel từ waveform",
                  ],
                  correctIndex: 2,
                  explanation:
                        "`power_to_db` nén dải công suất theo logarit; sau đó Z-score trừ trung bình và chia độ lệch chuẩn. Hai bước có vai trò khác nhau.",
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
                        "u-7-1-2b",
                        "u-7-1-2c",
                        "u-6-2-3c",
                        "u-6-2-3d",
                  ],
                  assesses: ["u-7-1-2b"],
                  prompt: "Vì sao phổ Log-Mel giữ ma trận thời gian–tần số, còn MFCC mean/std có thể rút thành vector 1D cho SVC hoặc RandomForest?",
                  options: [
                        "SVC chỉ nhận diện tối đa hai nhãn nếu đầu vào là MFCC",
                        "Ma trận giữ mẫu theo thời gian và dải tần; mean/std gộp mỗi hệ số MFCC qua thời gian",
                        "Log-Mel không thể biểu diễn bằng mảng số còn MFCC thì có thể",
                        "MFCC luôn có độ chính xác cao hơn phổ Log-Mel",
                  ],
                  correctIndex: 1,
                  explanation:
                        "Ma trận Log-Mel giữ hai trục dải tần và thời gian. Với MFCC, `mean(axis=1)` và `std(axis=1)` gộp mỗi trong 40 hệ số qua thời gian thành vector `(80,)` phù hợp với đầu vào của SVC hoặc RandomForest.",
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
                  prompt: "Với `TARGET_SAMPLES = 88200` (4 giây ở `22050` Hz), vì sao cần gọi `librosa.util.fix_length(..., size=TARGET_SAMPLES)` sau `time_stretch` nếu bước sau yêu cầu các clip cùng số mẫu?",
                  options: [
                        "Hàm `time_stretch` trả về một `tuple` gồm 2 mảng tách biệt nhau",
                        "Hàm `time_stretch` tự động nâng tần số lấy mẫu lên mức `48000` Hz",
                        "Thay đổi tốc độ phát làm số mẫu bị co giãn lệch khỏi `88200` mẫu chuẩn",
                        "Hàm `time_stretch` đổi kiểu dữ liệu của mảng sóng thành chuỗi `bytes`",
                  ],
                  correctIndex: 2,
                  explanation:
                        "Phát nhanh (`rate > 1`) làm đoạn sóng ngắn hơn `88200`, còn phát chậm (`rate < 1`) làm dài hơn; `fix_length` đưa kết quả về số mẫu cần thiết trước bước tính phổ.",
            },
            {
                  id: "q-7-1-2a-stft",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-2a", "u-7-1-2c"],
                  assesses: ["u-7-1-2a"],
                  prompt: "Khi chạy `D = librosa.stft(wav, n_fft=2048, hop_length=512)`, `D` có dạng dữ liệu nào và tạo phổ công suất ra sao?",
                  options: [
                        "`D` mang kiểu số phức (`complex64`); lấy `np.abs(D) ** 2` thành power",
                        "`D` luôn mang kiểu số nguyên `int16`, cần chia cho `2048` để quy đổi thành power",
                        "`D` là mảng 1 chiều dài đúng `2048` phần tử, phải gọi `D.reshape(128, -1)` trước",
                        "`D` đã là phổ decibel sẵn nên không cần qua `np.abs(D)` hay hàm `power_to_db`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`librosa.stft` trả về ma trận số phức; `np.abs(D)` lấy độ lớn của từng phần tử, rồi bình phương để tạo phổ công suất thực.",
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
                        "`librosa.power_to_db(mel_spec, ref=np.max)` nén phổ công suất về thang decibel và đặt đỉnh làm mốc `0 dB`.",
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
                  prerequisites: ["u-7-1-3d"],
                  assesses: ["u-7-1-3d"],
                  prompt: "Dịch cao độ waveform `wav` (sample rate `22050` Hz) lên `2` nửa cung bằng Librosa:",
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
                  prompt: "Sắp xếp các bước biến một tệp `.wav` thành ma trận phổ Log-Mel đã chuẩn hóa Z-score:",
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
                  prompt: "Sắp xếp đúng thứ tự khi áp dụng `time_stretch` trên waveform `wav` rồi tính phổ Mel:",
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
