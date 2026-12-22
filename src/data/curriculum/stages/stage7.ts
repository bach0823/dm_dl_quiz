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
                  prompt: "Hai clip đều dài `4` giây: một clip có `22050` mẫu/giây, clip kia `44100`. Nếu cả hai được đưa thẳng vào `fix_length(..., size=88200)` trước khi phân tích, điều gì xảy ra với clip thứ hai?",
                  codeSnippet:
                        'import numpy as np, librosa\na = np.zeros(4 * 22050, dtype=np.float32)\nb = np.zeros(4 * 44100, dtype=np.float32)\nfixed_a = librosa.util.fix_length(a, size=88200)\nfixed_b = librosa.util.fix_length(b, size=88200)\nb_at_22050 = librosa.resample(b, orig_sr=44100, target_sr=22050)\nprint("seconds at original rates:", fixed_a.size / 22050, fixed_b.size / 44100)\nprint("resampled shape:", b_at_22050.shape)',
                  options: [
                        "Clip thứ hai bị cắt còn `2` giây; đổi sample rate về cùng `22050` trước khi chuẩn hóa số mẫu sẽ giữ đủ `4` giây",
                        "Cả hai vẫn dài `4` giây vì sample rate gốc được giữ cùng với số mẫu khi `fix_length` cắt mảng",
                        "Resample clip thứ nhất lên `44100` Hz rồi dùng `size=88200`; cả hai clip khi đó vẫn dài `4` giây",
                        "Đặt `mono=True` sẽ làm sample rate của hai clip bằng nhau cùng lúc với việc gộp kênh",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`fix_length` làm việc theo số mẫu, không theo thời lượng. `88200` mẫu tương ứng `4` giây ở `22050` Hz nhưng chỉ `2` giây ở `44100` Hz; resample về sample rate chung trước khi dùng cùng kích thước chuẩn.",
            },
            {
                  id: "q-7-1-1-mono",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-1"],
                  assesses: ["u-7-1-1"],
                  prompt: "Một tệp stereo dài `1` giây có hai kênh khác nhau và `sr=22050`. `librosa.load(..., mono=True)` và `mono=False` trả về shape nào?",
                  codeSnippet:
                        'import numpy as np, librosa, soundfile as sf\nsr = 22050\ntime = np.arange(sr, dtype=np.float32) / sr\nstereo = np.stack([np.sin(2 * np.pi * 220 * time), np.sin(2 * np.pi * 440 * time)], axis=1).astype(np.float32)\nsf.write("stereo.wav", stereo, sr)\nmono, _ = librosa.load("stereo.wav", sr=sr, mono=True)\nchannels, _ = librosa.load("stereo.wav", sr=sr, mono=False)\nprint("mono:", mono.shape, "| channels:", channels.shape)',
                  options: [
                        "`mono=True` trộn kênh thành `(22050,)`; `mono=False` giữ riêng hai kênh thành `(2, 22050)`",
                        "`mono=True` giữ `(2, 22050)`; `mono=False` trộn hai kênh thành `(22050,)`",
                        "Cả hai đều trả về `(22050,)`; `mono=False` chỉ đổi sample rate",
                        "`mono=True` trả về `(22050, 2)` theo cách lưu trong WAV; `mono=False` trả về `(2, 22050)`",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Librosa trả waveform mono thành một chiều sau khi trộn hai kênh. Với `mono=False`, mỗi kênh được giữ riêng và đặt ở trục đầu, nên shape là `(channels, samples)`.",
            },
            {
                  id: "q-7-1-1-nyquist",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "basic",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-1"],
                  assesses: ["u-7-1-1"],
                  prompt: "Một sóng `9000 Hz` được lấy mẫu ở `sr=16000`. Phổ của dãy mẫu rời rạc sẽ có đỉnh tại tần số nào trong khoảng `0–8000 Hz`?",
                  codeSnippet:
                        "import numpy as np\nsr = 16000\ntime = np.arange(sr, dtype=np.float32) / sr\nsamples = np.sin(2 * np.pi * 9000 * time)\nfreqs = np.fft.rfftfreq(samples.size, d=1 / sr)\npeak = freqs[np.argmax(np.abs(np.fft.rfft(samples)))]\nprint(peak)",
                  options: [
                        "`7000 Hz`, do thành phần vượt giới hạn Nyquist bị alias xuống tần số thấp hơn",
                        "`8000 Hz`, vì mọi tần số cao hơn bị đặt đúng tại giới hạn Nyquist",
                        "`9000 Hz`, vì tần số lấy mẫu chỉ quyết định số điểm chứ không giới hạn tần số biểu diễn",
                        "`16000 Hz`, vì aliasing dịch tần số lên bằng sample rate",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Với `sr=16000`, Nyquist là `8000 Hz`. Sóng `9000 Hz` vượt giới hạn này; các mẫu của nó có cùng độ lớn phổ với một thành phần `7000 Hz` (`16000 - 9000`), nên xuất hiện alias.",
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
                  prompt: "Với waveform `[0, 1, 2, ..., 9]`, `librosa.util.fix_length(wav, size=6)` giữ lại phần nào?",
                  codeSnippet:
                        "import numpy as np, librosa\nwav = np.arange(10, dtype=np.float32)\nout = librosa.util.fix_length(wav, size=6)\nprint(out.tolist())",
                  options: [
                        "Giữ sáu mẫu đầu `[0, 1, 2, 3, 4, 5]` và bỏ phần dư ở cuối",
                        "Giữ sáu mẫu cuối `[4, 5, 6, 7, 8, 9]` và bỏ phần đầu",
                        "Giữ đủ mười mẫu rồi thêm bốn số `0` vào cuối",
                        "Chọn lại sáu mẫu cách đều để waveform có cùng thời lượng nhưng tốc độ khác",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mảng dài hơn `size` bị cắt ở cuối; hàm không dịch cửa sổ để lấy phần cuối và cũng không resample hay đổi tốc độ phát.",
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
                  prompt: "Một lời gọi `melspectrogram` với `n_mels=64` và `hop_length=256` trả về ma trận `(64, 130)`. Tham số nào quyết định mỗi trục?",
                  codeSnippet:
                        'import numpy as np, librosa\ntime = np.arange(33075, dtype=np.float32) / 22050\nwave = np.sin(2 * np.pi * 330 * time).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wave, sr=22050, n_fft=2048, hop_length=256, n_mels=64)\nprint("shape:", mel.shape)',
                  options: [
                        "`n_mels` đặt số dải tần ở hàng; `hop_length` điều khiển khoảng cách giữa khung và do đó ảnh hưởng số cột thời gian",
                        "`hop_length` đặt số hàng tần số; `n_mels` điều khiển số cột thời gian",
                        "`n_mels` đặt số hàng, còn `hop_length` là số mẫu mỗi khung nên không ảnh hưởng số cột",
                        "`n_mels` đặt số FFT bins trước khi lọc, còn `hop_length` là số mẫu trong mỗi cửa sổ chứ không phải bước dịch",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`n_mels=64` chọn 64 dải Mel nên tạo 64 hàng. `hop_length=256` là số mẫu dịch giữa các khung liên tiếp; thay đổi nó làm thay đổi số cột thời gian, không đổi số dải Mel.",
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
                  prompt: "Một phổ công suất được chuyển bằng `power_to_db(..., ref=np.max)` rồi chuẩn hóa Z-score. Phát biểu nào mô tả đúng vai trò của hai bước?",
                  codeSnippet:
                        'import numpy as np, librosa\nmel = np.array([[1.0, 10.0, 100.0], [2.0, 20.0, 200.0]], dtype=np.float32)\ndb = librosa.power_to_db(mel, ref=np.max)\nnorm = (db - db.mean()) / (db.std() + 1e-6)\nprint("dB max:", round(float(db.max()), 1), "| normalized mean/std:", round(float(norm.mean()), 2), round(float(norm.std()), 2), "| shape:", norm.shape)',
                  options: [
                        "dB nén dải công suất và đặt đỉnh làm mốc; Z-score sau đó đưa trung bình về gần `0` và chuẩn hóa độ phân tán",
                        "dB đặt trung bình bằng `0`; Z-score đặt đỉnh bằng `0` và loại bỏ các giá trị thấp",
                        "Z-score phải chạy trước vì nó đổi phổ sang công suất không âm để `power_to_db` xử lý",
                        "Đặt đỉnh phổ ở `0 dB` đã chuẩn hóa trung bình và độ phân tán, nên Z-score không thay đổi các thống kê đó",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`power_to_db` dùng logarit để nén dải giá trị; `ref=np.max` đặt giá trị lớn nhất ở `0 dB`. Z-score là bước riêng: trừ trung bình rồi chia độ lệch chuẩn, đồng thời giữ nguyên shape của ma trận.",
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
                  prompt: "Vì sao `np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])` tạo vector cố định thay vì giữ từng khung thời gian?",
                  codeSnippet:
                        'import numpy as np\nmfcc = np.array([[0.0, 2.0, 4.0], [4.0, 4.0, 4.0], [-1.0, 1.0, 3.0]], dtype=np.float32)\nsummary = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC:", mfcc.shape, "| pooled:", summary.shape)',
                  options: [
                        "Trục `1` là các khung thời gian: mỗi hệ số được tóm tắt bằng mean và std, rồi hai vector được nối thành `(6,)` trong đoạn code này",
                        "`axis=1` tính trung bình các hệ số trong mỗi khung, nên vector sau khi nối có độ dài gấp đôi số khung",
                        "`axis=1` gộp thời gian nhưng cũng gộp tất cả hệ số thành một scalar, nên vector cuối chỉ có hai giá trị",
                        "`np.concatenate` giữ nguyên ma trận ban đầu vì hai thống kê có cùng chiều",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Shape MFCC là `(n_mfcc, n_frames)`: `axis=1` gộp các khung thời gian, để lại một mean và một std cho mỗi hệ số. Với ba hàng trong ma trận này, hai vector ba phần tử được nối thành `(6,)`; thao tác này bỏ thứ tự khung thời gian.",
            },
            {
                  id: "q-7-1-2b-zcr",
                  notebookId: "urbansound8k",
                  cellIndex: 19,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "confusable",
                  prerequisites: ["u-7-1-2b"],
                  assesses: ["u-7-1-2b"],
                  prompt: "Khi tính cả MFCC đã gộp mean/std và `zero_crossing_rate`, đại lượng nào còn giữ từng khung thời gian?",
                  codeSnippet:
                        'import numpy as np, librosa\nwave = np.tile(np.array([-1.0, 1.0], dtype=np.float32), 16)\nzcr = librosa.feature.zero_crossing_rate(wave, frame_length=8, hop_length=4)\nmfcc = np.arange(3 * zcr.shape[1], dtype=np.float32).reshape(3, zcr.shape[1])\npooled = np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])\nprint("MFCC:", mfcc.shape, "| pooled:", pooled.shape, "| ZCR:", zcr.shape)',
                  options: [
                        "`pooled` is `(6,)` cho ba hệ số mẫu, còn ZCR có shape `(1, n_frames)` và vẫn biểu diễn từng khung; ZCR chưa được ghép vào vector MFCC",
                        "`pooled` có shape `(12, n_frames)` vì `concatenate` giữ thời gian; ZCR đã trở thành một scalar trung bình",
                        "ZCR là ma trận `(12, n_frames)` vì dùng chung waveform với MFCC; vector gộp có 12 phần tử",
                        "Cả hai đều thành scalar vì `mean` và `zero_crossing_rate` loại bỏ trục khung",
                  ],
                  correctIndex: 0,
                  explanation:
                        "Mean/std gộp MFCC theo thời gian thành hai vector dài `n_mfcc`, rồi nối chúng. `zero_crossing_rate` là đặc trưng riêng theo khung, nên shape có một hàng và cùng số cột khung như MFCC.",
            },
            {
                  id: "q-7-1-2d-hop",
                  notebookId: "urbansound8k",
                  cellIndex: 12,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "spot_bug",
                  prerequisites: ["u-7-1-2d"],
                  assesses: ["u-7-1-2d"],
                  prompt: "`db` được tính với `hop_length=256` ở `sr=16000`, nhưng khi gọi `specshow` lại truyền `hop_length=512`. Trục X của hình sẽ bị ảnh hưởng thế nào?",
                  codeSnippet:
                        'import numpy as np, librosa, matplotlib.pyplot as plt\nsr = 16000\ntime = np.arange(sr, dtype=np.float32) / sr\nwave = np.sin(2 * np.pi * (250 * time + 100 * time ** 2)).astype(np.float32)\nmel = librosa.feature.melspectrogram(y=wave, sr=sr, n_fft=1024, hop_length=256, n_mels=64)\ndb = librosa.power_to_db(mel, ref=np.max)\nfig, (correct_ax, wrong_ax) = plt.subplots(1, 2)\nlibrosa.display.specshow(db, sr=sr, hop_length=256, x_axis="time", y_axis="mel", ax=correct_ax)\nlibrosa.display.specshow(db, sr=sr, hop_length=512, x_axis="time", y_axis="mel", ax=wrong_ax)\ncorrect_width = np.diff(correct_ax.get_xlim())[0]\nwrong_width = np.diff(wrong_ax.get_xlim())[0]\nprint("time-axis width ratio:", round(wrong_width / correct_width, 2))',
                  options: [
                        "Khoảng thời gian gán cho mỗi cột bị gấp đôi; trục thời gian nhìn dài hơn dù dữ liệu phổ không đổi",
                        "Trục thời gian bị co còn một nửa vì Librosa chia số khung cho `hop_length` lớn hơn",
                        "Trục tần số Mel bị kéo giãn gấp đôi, còn trục thời gian vẫn đúng",
                        "Các giá trị trong `db` bị tính lại với cửa sổ lớn hơn nên cả shape lẫn mức dB đổi",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`specshow` dùng `hop_length / sr` để gán thời gian cho mỗi cột. Truyền `512` thay vì `256` làm khoảng thời gian hiển thị cho mỗi cột lớn gấp đôi; nó không sửa hay tính lại dữ liệu `db`.",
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
                  prompt: "Sau khi làm chậm clip bằng `time_stretch(rate=0.75)`, mã dùng `fix_length(..., size=16000)` để đưa mảng về một giây ở `16000` Hz. Ý nghĩa đúng của bước cuối là gì?",
                  codeSnippet:
                        'import numpy as np, librosa\nsr = 16000\ntime = np.arange(sr, dtype=np.float32) / sr\nwave = np.sin(2 * np.pi * (220 * time + 80 * time ** 2)).astype(np.float32)\nslow = librosa.effects.time_stretch(wave, rate=0.75)\nfixed = librosa.util.fix_length(slow, size=sr)\nprint("after stretch:", slow.shape, "| after fix:", fixed.shape, "| kept stretched prefix:", np.allclose(fixed, slow[:sr]))',
                  options: [
                        "`time_stretch` làm mảng dài hơn; `fix_length` cắt phần cuối để khớp số mẫu nhưng không đảo ngược việc làm chậm",
                        "`fix_length` phát hiện `rate=0.75` rồi tăng tốc lại để khôi phục chính xác nội dung ban đầu",
                        "`time_stretch` đổi sample rate xuống `12000` Hz, còn `fix_length` đổi nó về `16000` Hz",
                        "`fix_length` đổi cao độ để bù cho phần thời lượng bị thêm vào",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`rate < 1` làm waveform chậm hơn và dài hơn. `fix_length` chỉ cắt hoặc đệm mẫu để chuẩn hóa kích thước; nó không phục hồi tốc độ hay nội dung đã biến đổi.",
            },
            {
                  id: "q-7-1-3d-octave",
                  notebookId: "urbansound8k",
                  cellIndex: 13,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "confusable",
                  prerequisites: ["u-7-1-3d"],
                  assesses: ["u-7-1-3d"],
                  prompt: "Một clip mẫu ở `16000 Hz` có âm `440 Hz`. Sau `pitch_shift(..., n_steps=-12)`, kết quả nào phù hợp với định nghĩa `n_steps`?",
                  codeSnippet:
                        'import numpy as np, librosa\nsr = 8000\ntime = np.arange(sr, dtype=np.float32) / sr\nwave = (0.6 * np.sin(2 * np.pi * 220 * time) + 0.3 * np.sin(2 * np.pi * 440 * time)).astype(np.float32)\nshifted = librosa.effects.pitch_shift(wave, sr=sr, n_steps=-5)\nfreqs = np.fft.rfftfreq(shifted.size, d=1 / sr)\npeak = freqs[np.argmax(np.abs(np.fft.rfft(shifted)))]\nprint("peak:", round(peak), "| input/output samples:", wave.shape, shifted.shape)',
                  options: [
                        "Cao độ giảm một quãng tám, xấp xỉ `220 Hz`; số mẫu đầu ra vẫn bằng đầu vào",
                        "Tốc độ phát giảm một nửa và số mẫu tăng gấp đôi như `time_stretch(rate=0.5)`",
                        "Cao độ tăng một quãng tám lên xấp xỉ `880 Hz`; số mẫu vẫn bằng đầu vào",
                        "Sample rate giảm xuống `8000 Hz`, còn cao độ của sóng không đổi",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`12` nửa cung là một quãng tám; `n_steps=-12` dịch xuống một quãng tám. `pitch_shift` thay cao độ nhưng giữ nguyên số mẫu của waveform, không đổi tốc độ phát như `time_stretch`.",
            },
            {
                  id: "q-7-1-2a-stft",
                  notebookId: "urbansound8k",
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-2a", "u-7-1-2c"],
                  assesses: ["u-7-1-2a"],
                  prompt: "Với waveform `float32`, sau khi tính `D = librosa.stft(...)`, phát biểu nào phân biệt đúng STFT với phổ công suất?",
                  codeSnippet:
                        'import numpy as np, librosa\ntime = np.arange(4096, dtype=np.float32) / 22050\nwave = (0.7 * np.sin(2 * np.pi * 440 * time) + 0.2 * np.sin(2 * np.pi * 880 * time)).astype(np.float32)\nD = librosa.stft(wave, n_fft=1024, hop_length=256)\npower = np.abs(D) ** 2\nprint("D:", D.dtype, D.shape, "| power:", power.dtype, power.shape, "| max:", round(float(power.max()), 2))',
                  options: [
                        "`D` đã chứa công suất thực; `np.abs(D)` chỉ đổi cách hiển thị mà không đổi biểu diễn",
                        "`D` là ma trận số phức; `np.abs(D)` lấy độ lớn, bình phương độ lớn mới tạo phổ công suất",
                        "`D` đã là ma trận độ lớn thực; bình phương trực tiếp là đủ để có phổ công suất",
                        "`D` là ma trận số phức; lấy `np.abs(D)` đã cho công suất nên không cần bình phương",
                  ],
                  correctIndex: 1,
                  explanation:
                        "STFT giữ giá trị phức; `np.abs(D)` lấy độ lớn từng hệ số và `** 2` tạo công suất thực. Bản thân STFT chưa phải phổ công suất hay dB.",
            },
            {
                  id: "q-7-1-2a-hop",
                  notebookId: "urbansound8k",
                  cellIndex: 9,
                  difficulty: "intermediate",
                  topic: "librosa_audio",
                  questionType: "trace",
                  prerequisites: ["u-7-1-2a"],
                  assesses: ["u-7-1-2a"],
                  prompt: "Cùng một waveform được phân tích với `n_fft=1024`: một lần dùng `hop_length=512`, lần kia `256`. Thay đổi nào xảy ra với ma trận STFT?",
                  codeSnippet:
                        'import numpy as np, librosa\ntime = np.arange(4096, dtype=np.float32) / 22050\nwave = np.sin(2 * np.pi * 440 * time).astype(np.float32)\nwide_hop = librosa.stft(wave, n_fft=1024, hop_length=512)\nnarrow_hop = librosa.stft(wave, n_fft=1024, hop_length=256)\nprint("512:", wide_hop.shape, "| 256:", narrow_hop.shape)',
                  options: [
                        "Số hàng tần số giữ nguyên; bước nhảy ngắn hơn tạo nhiều cột thời gian hơn vì các khung cách nhau gần hơn",
                        "Số hàng tần số tăng gấp đôi; số cột không đổi vì `hop_length` đặt độ phân giải tần số",
                        "Cả số hàng và số cột giảm một nửa vì `hop_length` thay độ dài cửa sổ `n_fft`",
                        "Số cột giảm vì mỗi khung bao phủ ít mẫu hơn; số hàng giữ nguyên",
                  ],
                  correctIndex: 0,
                  explanation:
                        "`n_fft` giữ độ dài cửa sổ và số hàng tần số; `hop_length` là bước dịch giữa các cửa sổ. Giảm bước dịch làm các khung chồng lấp nhiều hơn và tăng số cột thời gian.",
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
