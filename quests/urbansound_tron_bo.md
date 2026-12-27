# Đọc hiểu UrbanSound8K: trọn bộ nội dung Bước 0 đến 17


Bản nội dung đầy đủ. Cú pháp và cách ghép để agent lo. “Trong notebook” là việc tác giả làm; phần còn lại là kiến thức bổ sung để hiểu.

## Bước 0. Chuyện ta muốn làm

### 1. Nghe và gọi tên
Đang ngồi trong nhà, ngoài đường vang lên “bíp bíp”. Bạn không cần nhìn cũng biết: còi xe. Tai nghe, đầu gọi tên, gần như tức thì.

Bài này dạy máy làm đúng việc đó. Đưa cho nó một đoạn âm thanh ngắn, nó trả về tên tiếng. Việc xếp một thứ vào một nhóm có tên gọi là **phân loại**.

**Bẫy:** Phân loại tiếng không phải là hiểu tiếng. Máy chỉ học cách gọi tên, không biết chó là gì.

**Minh họa:** Ba clip có nút nghe, người học tự đoán rồi mới hiện tên.

### 2. Đầu vào, đầu ra, lớp và nhãn
Trước khi dạy máy, phải nói rõ nó nhận gì và trả gì.

- **Đầu vào:** một clip âm thanh dài tối đa 4 giây.
- **Đầu ra:** đúng một trong 10 tên.

Mỗi nhóm tiếng là một **lớp**. Tên gắn cho một clip cụ thể là **nhãn** của clip đó. Ví dụ: “chó sủa” là một lớp; clip số 7 có nhãn “chó sủa”.

**Bẫy:** Máy luôn trả một trong 10 tên. Đưa tiếng mèo vào, nó vẫn chọn một tên nào đó.

**Minh họa:** Sơ đồ clip → hộp mô hình → 10 ô tên, một ô sáng lên.

### 3. Vì sao không viết luật
Ý đầu tiên có thể là viết luật: “nếu tiếng to và ngắn thì là súng”. Thử xem: tiếng đóng cửa cũng to và ngắn. Thêm luật, lại có ngoại lệ, mãi không hết.

Cách khác: đưa máy thật nhiều clip kèm nhãn, để nó tự tìm ra dấu hiệu. Cách này gọi là **học máy**, và thứ máy tạo ra sau khi học gọi là **mô hình**.

Vậy “tự tìm” diễn ra thế nào?

**Bẫy:** Mô hình học theo dữ liệu được đưa vào. Dữ liệu lệch thì nó học lệch.

**Minh họa:** Danh sách luật dài dần, mỗi luật bị một clip phá vỡ.

### 4. Đoán, so, sửa
Mô hình là một cỗ máy có rất nhiều con số vặn được. Lúc mới, các số này đặt ngẫu nhiên nên nó đoán bừa.

Học là lặp ba việc:

1. **Đoán** trên một vài clip.
2. **So** với nhãn đúng, tính ra một con số đo độ sai, gọi là **loss**.
3. **Sửa** các con số một chút sao cho loss giảm.

Hình dung việc chỉnh đài radio: vặn một chút, nghe rõ hơn thì vặn tiếp. Khác ở chỗ mô hình vặn hàng trăm nghìn núm cùng lúc. Quá trình này gọi là **huấn luyện**, hay **train**.

**Bẫy:** Loss giảm trên clip đã học chưa nói được gì về clip mới.

**Minh họa:** Vài núm vặn và một kim loss tụt dần sau mỗi lần bấm “học”.

### 5. Để dành đề thi
Nếu kiểm tra bằng chính clip đã học, mô hình chỉ cần nhớ là đạt điểm cao. Nên trước khi học, ta chia dữ liệu làm ba:

- **Train:** bài tập để học.
- **Validation:** đề thi thử. Dùng để so các cách làm và chọn cách tốt hơn.
- **Test:** đề thi thật. Cất kỹ, chỉ mở khi mọi lựa chọn đã chốt.

Cần đề thi thử vì ta sẽ thử nhiều lần. Nếu lần nào cũng chấm trên đề thật, ta dần chỉnh theo đề, và điểm đó không còn đáng tin.

**Bẫy:** Xem điểm test rồi quay lại sửa là đã biến test thành validation.

**Minh họa:** Ba hộp, hộp test có ổ khóa.

### 6. Chấm điểm bằng accuracy
Thi xong thì chấm. Cách dễ nhất: số clip đoán đúng chia cho tổng số clip, gọi là **accuracy**.

Ví dụ có 4 clip:

| Clip | Thật | Máy đoán |
|---|---|---|
| 1 | chó | chó |
| 2 | còi | còi |
| 3 | khoan | chó |
| 4 | chó | chó |

Đúng 3 trên 4, accuracy là 75%. Để ý: lớp khoan sai hết mà điểm tổng vẫn trông ổn. Sau này ta sẽ có cách soi từng lớp.

Với 10 lớp, đoán bừa được khoảng 10% nếu các lớp bằng nhau. Đó là mức sàn để so.

**Bẫy:** Một con số accuracy không cho biết sai ở đâu.

**Minh họa:** Bảng trên, bấm từng dòng để chấm.

### 7. Học thuộc
Một bạn thuộc lòng đáp án đề cũ làm đề cũ rất tốt, gặp đề mới thì lúng túng. Mô hình cũng vậy: nó có thể nhớ cả tiếng nền riêng của từng clip thay vì dấu hiệu chung.

Cách phát hiện là so hai điểm. Train 99% mà validation 62% là dấu hiệu rõ của **học thuộc**, tiếng Anh là **overfit**. Ngược lại, cả hai đều thấp nghĩa là mô hình chưa học được, gọi là **underfit**.

**Bẫy:** Train hơn validation một chút là bình thường; đáng lo khi khoảng cách lớn và ngày càng rộng.

**Minh họa:** Hai đường điểm theo thời gian, tách dần nhau.

### 8. Con đường phía trước
Máy tính chỉ làm việc với số, mà thứ ta có là tiếng. Đường đi của bài:

**tiếng → số → ảnh → mô hình → tên**

Đoạn lạ nhất là “ảnh”: ta sẽ vẽ âm thanh thành hình rồi cho mô hình nhìn. Sau đó so với vài cách đơn giản hơn, và thử xem tạo thêm dữ liệu từ dữ liệu cũ có giúp không.

Muốn hiểu đoạn đầu, phải trả lời: tiếng là gì?

**Bẫy:** Đừng cố nhớ cả đường đi ngay. Mỗi phần sẽ quay lại đúng chặng của nó.

**Minh họa:** Bản đồ năm chặng, dùng lại ở đầu mỗi phần, sáng chặng đang học.

## Bước 0b. Tiếng là gì, máy giữ tiếng thế nào

### 9. Rung động
Đặt tay lên cổ rồi nói “a”: bạn thấy rung. Vật rung đẩy không khí quanh nó, lúc dồn lại, lúc giãn ra, chỗ dồn giãn lan tới tai. Đó là âm thanh.

Micro làm việc giống tai: một màng mỏng bị đẩy vào đẩy ra, và chuyển động đó được ghi lại.

**Bẫy:** Không khí không bay từ miệng bạn tới tai người nghe. Cái lan đi là sự dồn giãn.

**Minh họa:** Loa rung, các chấm không khí dồn giãn.

### 10. Đường sóng
Ghi lại vị trí màng micro theo thời gian, ta được một đường lên xuống gọi là **sóng âm**. Trục ngang là thời gian, trục dọc là độ lệch khỏi vị trí nghỉ. Đường ở giữa là im lặng.

Nhìn đường này ta đọc được hai điều: nó lên xuống **mạnh cỡ nào** và **nhanh cỡ nào**.

**Bẫy:** Đường sóng là đồ thị theo thời gian, không phải hình dạng của âm thanh bay trong không khí.

**Minh họa:** Vỗ tay, đường sóng hiện cùng lúc với tiếng.

### 11. Mạnh cỡ nào: biên độ
Gõ bàn nhẹ rồi gõ mạnh. Gõ mạnh, mặt bàn rung xa hơn, đường sóng cao hơn, nghe to hơn. Độ cao của sóng so với đường giữa gọi là **biên độ**.

**Bẫy:** Biên độ gấp đôi không làm tai thấy to gấp đôi. Tai cảm nhận theo kiểu khác, sẽ gặp ở thẻ Decibel.

**Minh họa:** Thanh kéo biên độ, sóng cao thấp và tiếng to nhỏ đổi theo.

### 12. Nhanh cỡ nào: tần số
Hai tiếng to bằng nhau vẫn khác nhau: tiếng còi xe tải trầm, tiếng còi xe đạp bổng. Khác ở tốc độ rung.

Một lần sóng đi lên, đi xuống rồi trở về gọi là một **chu kỳ**. Số chu kỳ trong một giây là **tần số**, đơn vị **Hz**. 200 Hz nghĩa là rung 200 lần mỗi giây. Tần số cao nghe bổng, tần số thấp nghe trầm.

**Bẫy:** Biên độ nói về to nhỏ, tần số nói về cao trầm. Hai thứ độc lập: có tiếng trầm mà to, bổng mà nhỏ.

**Minh họa:** Nghe 200 Hz rồi 2000 Hz; hai sóng trên cùng khung thời gian.

### 13. Đổi đường sóng thành số
Đường sóng liền mạch, có vô số điểm, máy không lưu hết được. Nên nó đo độ cao của sóng theo nhịp đều đặn và chỉ giữ các số đo. Giống quay phim: chụp liên tiếp nhiều ảnh, xem lại thấy như chuyển động liền.

Vậy một đoạn âm thanh trong máy chỉ là một dãy số, ví dụ: 0; 0,31; 0,59; 0,81; 0,95…

**Bẫy:** Một số đơn lẻ không nói lên tiếng gì. Ý nghĩa nằm ở cách cả dãy thay đổi.

**Minh họa:** Sóng liền, các chấm đo hiện dần, rồi sóng mờ đi chỉ còn dãy số.

### 14. Đo bao nhiêu lần: sample rate
Số lần đo trong một giây gọi là **sample rate**. Trong notebook là 22050.

Tính thử: 1 giây là 22.050 số, clip 4 giây là 22.050 × 4 = **88.200 số**. Con số này sẽ còn gặp lại.

**Bẫy:** Phát dãy số bằng sai sample rate thì tiếng nhanh chậm và đổi cao độ, dù các số không đổi.

**Minh họa:** Cùng một clip phát ở đúng và sai tốc độ.

### 15. Đo thưa quá thì sao
Xem phim, đôi khi bánh xe đang lăn tới lại trông như quay ngược: máy quay chụp quá thưa so với tốc độ bánh. Âm thanh cũng vậy.

Đo 2000 lần mỗi giây một tiếng 1500 Hz, các chấm đo nối lại thành một tiếng 500 Hz. Máy không biết mình sai. Hiện tượng này gọi là **aliasing**.

Muốn giữ đúng, mỗi chu kỳ phải được đo hơn hai lần. Vậy chỉ giữ được tần số thấp hơn **một nửa sample rate**. Giới hạn đó gọi là **Nyquist**. Với 22050 thì là khoảng 11.000 Hz.

**Bẫy:** Đo thêm sau này không cứu được. Thông tin đã mất ngay lúc đo thưa.

**Minh họa:** Sóng nhanh, các chấm thưa, đường nối ra sóng chậm; thanh kéo số lần đo.

### 16. Chọn sample rate nào
Đo càng nhiều thì giữ được tần số càng cao, nhưng dữ liệu càng nặng. Vài mức hay gặp:

- 8000 hoặc 16000: thường đủ cho giọng nói, nhẹ.
- 22050: hay dùng khi phân tích tiếng nói chung; notebook chọn mức này.
- 44100: chất lượng đĩa CD, nghe nhạc, nặng gấp đôi 22050.

**Bẫy:** Các file trong một bộ dữ liệu có thể được thu ở sample rate khác nhau. Phải đổi về một mức trước khi dùng.

**Minh họa:** Cùng một clip ở ba mức, nghe và so số lượng số.

### 17. File âm thanh
Dãy số được cất vào file, kèm ghi chú sample rate để lúc phát còn biết nhịp. `.wav` là loại thường giữ nguyên các số đo. `.mp3` thì bỏ bớt những phần tai khó nghe ra để file nhỏ.

**Bẫy:** Đổi mp3 sang wav không lấy lại được phần đã bỏ.

**Minh họa:** Hộp file có nhãn sample rate và dãy số bên trong.

### 18. Một kênh hay hai kênh
Ghi bằng hai micro trái phải được hai dãy số, gọi là **stereo**. Một dãy gọi là **mono**.

Bài này chỉ hỏi “tiếng gì”, không hỏi “từ hướng nào”, nên notebook gộp thành mono bằng cách lấy trung bình hai kênh. Cách khác là giữ cả hai cho mô hình.

**Bẫy:** Hai kênh mà bên này lên đúng lúc bên kia xuống thì trung bình gần như mất tiếng.

**Minh họa:** Đeo tai nghe nghe stereo, rồi nghe bản gộp.

### 19. Tiếng thật là nhiều tần số trộn lại
Tiếng một tần số duy nhất nghe như tiếng “bíp” của máy, đường sóng đều tăm tắp, gọi là **sóng sin**. Tiếng ngoài đời hiếm khi như vậy: còi xe, giọng nói là nhiều tần số vang cùng lúc.

Cộng hai sóng đều, ta được một đường ngoằn ngoèo. Nhìn đường đó rất khó đoán bên trong có gì. Đây là lý do dãy số thô khó đọc: thứ phân biệt các tiếng thường là **trong đó có những tần số nào**.

Làm sao tách ra?

**Bẫy:** Hai đường sóng trông rất khác nhau có thể nghe gần giống nhau.

**Minh họa:** Nghe riêng 200 Hz, riêng 1000 Hz, rồi trộn; ba đường sóng.

### 20. Thử từng tần số một
Ý tưởng: cầm một sóng mẫu đã biết tần số, đặt cạnh tín hiệu, xem hai bên có **cùng nhịp** không. Cách đo: nhân từng cặp số rồi cộng lại.

Tín hiệu: `0, 1, 0, −1`

- Mẫu cùng nhịp `0, 1, 0, −1`: tích là 0, 1, 0, 1, cộng được **2**.
- Mẫu nhịp nhanh hơn `1, −1, 1, −1`: tích là 0, −1, 0, 1, cộng được **0**.

Cùng nhịp thì các tích cùng dấu nên cộng dồn lên. Lệch nhịp thì triệt tiêu nhau. Tổng lớn nghĩa là tần số đó có mặt.

**Bẫy:** Sóng mẫu còn có thể lệch về thời điểm bắt đầu, nên phép tính thật thử mỗi tần số với hai sóng lệch nhau một phần tư chu kỳ. Ở đây chỉ cần nắm ý “cùng nhịp thì cộng dồn”.

**Minh họa:** Bấm từng cột để nhân và cộng; đổi sóng mẫu xem tổng đổi.

### 21. Fourier và phổ
Làm phép thử trên cho rất nhiều tần số, ta được một danh sách: tần số nào mạnh cỡ nào. Việc này là **phép biến đổi Fourier**, máy có cách tính rất nhanh. Danh sách kết quả gọi là **phổ**.

Với tiếng trộn 200 Hz và 1000 Hz, phổ có hai đỉnh đúng ở hai chỗ đó. Đỉnh ở 200 cao gấp đôi nếu tiếng 200 mạnh gấp đôi.

Giống nếm một ly nước rồi kể ra từng nguyên liệu và lượng của nó.

**Bẫy:** Phổ của cả clip cho biết có tần số nào, không cho biết vang **lúc nào**.

**Minh họa:** Sóng trộn bên trái, phổ hai đỉnh bên phải.

### 22. Tiếng thay đổi theo thời gian
Hai clip: “trầm rồi bổng” và “bổng rồi trầm”. Tính phổ cả clip, chúng gần như y hệt, vì cùng chứa hai tần số đó. Nhưng tai nghe khác hẳn, và còi hụ khác tiếng bíp chính ở chỗ cao độ đổi theo thời gian.

Cách giải: đừng tính một lần cho cả clip. Cắt thành nhiều đoạn ngắn, tính phổ từng đoạn.

**Bẫy:** Đoạn dài thì phân biệt tần số rõ hơn nhưng mù mờ về thời điểm; đoạn ngắn thì ngược lại.

**Minh họa:** Hai clip đảo thứ tự, phổ chung giống nhau.

### 23. Cắt đoạn chồng nhau
Các đoạn được cắt **gối lên nhau**: đoạn sau bắt đầu khi đoạn trước chưa hết. Nhờ vậy một tiếng gõ rơi đúng mép đoạn này vẫn nằm giữa đoạn bên cạnh.

Cắt đoạn rồi tính Fourier cho từng đoạn gọi là **STFT**. Mỗi đoạn gọi là một **khung**.

**Bẫy:** Số khung không phải số giây; nó tùy độ dài đoạn và khoảng cách giữa hai đoạn.

**Minh họa:** Cửa sổ trượt trên sóng, mỗi bước cho ra một cột phổ.

### 24. Ảnh phổ
Dựng các cột phổ cạnh nhau theo thứ tự thời gian, ta được một bức ảnh:

- Trái sang phải: thời gian.
- Dưới lên trên: tần số từ thấp đến cao.
- Màu sáng tối: mạnh yếu.

Đó là **ảnh phổ**, tiếng Anh là **spectrogram**. Đây là chặng “ảnh” trên bản đồ: tiếng đã thành thứ nhìn được.

**Bẫy:** Lật ảnh con mèo vẫn là mèo. Lật ảnh phổ lên xuống thì thành một tiếng khác.

**Minh họa:** Ảnh hiện dần theo tiếng đang phát, có vạch chạy.

### 25. Decibel: làm lộ phần yếu
Vẽ ảnh phổ bằng độ mạnh thô, ta gần như chỉ thấy vài chấm sáng trên nền đen. Lý do: chỗ mạnh nhất có thể gấp hàng nghìn, hàng triệu lần chỗ yếu.

Giải pháp là đếm theo **số lần gấp** thay vì hơn bao nhiêu. Đơn vị **decibel (dB)**: năng lượng gấp 10 lần thì cộng 10.

| Gấp mốc | dB |
|---|---|
| 1 | 0 |
| 10 | 10 |
| 1.000 | 30 |
| 1.000.000 | 60 |

Khoảng cách một triệu lần co lại còn 60, phần yếu hiện ra. Tai người cũng cảm nhận độ to gần kiểu này.

**Bẫy:** 0 dB nghĩa là bằng mốc, không phải im lặng. Số âm là yếu hơn mốc.

**Minh họa:** Cùng ảnh phổ trước và sau khi đổi dB.

### 26. Đọc ảnh phổ
Giờ ảnh đã rõ, vài hình hay gặp:

- **Vệt ngang:** một cao độ giữ lâu, như còi xe.
- **Vạch dọc:** tiếng ngắn gắt, nhiều tần số cùng lúc, như tiếng gõ.
- **Vệt lượn:** cao độ đổi dần, như còi hụ.
- **Mảng lấm tấm rộng:** tiếng ồn trải nhiều tần số, như máy chạy.

**Bẫy:** Đây là gợi ý để quan sát, không phải luật. Clip thật thường trộn nhiều hình.

**Minh họa:** Bốn ảnh kèm tiếng; một câu đố ghép tiếng với ảnh.

### 27. Thang Mel: nhìn gần như tai nghe
Nghe 200 Hz rồi 300 Hz: khác rõ. Nghe 8000 Hz rồi 8100 Hz: khó phân biệt, dù cũng cách 100 Hz. Tai nhạy với khác biệt ở vùng thấp hơn vùng cao.

**Thang Mel** là thước đo tần số dựng theo điều đó: kéo rộng vùng thấp, ép hẹp vùng cao. Trên thước này, đoạn 200–300 rộng gấp khoảng 8 lần đoạn 8000–8100.

Gộp ảnh phổ theo các dải Mel rồi đổi sang dB, ta được ảnh **Log-Mel**. Đây chính là thứ mô hình của notebook sẽ nhìn.

**Bẫy:** Mel làm mất bớt chi tiết vùng cao. Hợp với tai người không có nghĩa luôn tốt nhất cho máy.

**Minh họa:** Hai thước đặt song song; ảnh phổ thường cạnh ảnh Log-Mel.

### 28. Gặp mười lớp
Giờ bạn đã biết nhìn, hãy làm quen: máy lạnh, còi xe, trẻ con chơi, chó sủa, khoan, động cơ nổ không tải, súng, máy đục phá, còi hụ, nhạc đường phố.

Mỗi lớp nghe một clip, nhìn ảnh, tự ghi một dấu hiệu nhận ra.

**Bẫy:** Một clip không đại diện cho cả lớp.

**Minh họa:** Lưới 10 ô, mỗi ô có nút nghe và ảnh Log-Mel.

### 29. Vì sao bài này khó
Nghe xong mười lớp, bạn sẽ thấy:

- Tiếng cần nhận bị **tạp âm nền** che, có khi rất nhỏ.
- **Nhiều tiếng chồng nhau** trong một clip.
- **Khác lớp mà giống:** máy lạnh và động cơ nổ không tải đều ù đều.
- **Cùng lớp mà khác:** mỗi con chó sủa một kiểu.

Trong notebook, máy lạnh bị đoán thành động cơ nổ không tải 21 lần: đúng chỗ tai người cũng phân vân.

**Bẫy:** Gặp mẫu đoán sai, nghe lại trước khi kết luận mô hình kém.

**Minh họa:** Nghe cặp dễ lẫn, đoán trước khi xem đáp án.

## Bước 1. Dọn chỗ làm việc

### 30. Đồ nghề
Đã hiểu việc cần làm, giờ chuẩn bị. Không ai tự viết phép Fourier hay mạng học từ đầu; ta dùng **thư viện**, tức bộ công cụ người khác viết sẵn:

| Việc | Thư viện |
|---|---|
| Đọc bảng danh sách | pandas |
| Tính với dãy số | NumPy |
| Đọc và biến đổi âm thanh | librosa |
| Mô hình đơn giản | scikit-learn |
| Mạng nơ-ron | PyTorch |
| Vẽ hình | Matplotlib, Seaborn |

Bảng này để biết ai làm gì, chưa cần nhớ.

**Bẫy:** Khác phiên bản thư viện có thể cho kết quả hoặc cảnh báo khác.

**Minh họa:** Bản đồ năm chặng, gắn tên thư viện vào từng chặng.

### 31. CPU và GPU
**CPU** làm được mọi việc, mỗi lúc ít phép tính. **GPU** làm rất nhiều phép tính giống nhau cùng lúc, hợp với việc huấn luyện. Không có GPU trên máy thì có thể dùng dịch vụ chạy trên mạng, hoặc chạy CPU và chờ lâu hơn.

**Bẫy:** Có GPU chưa chắc đang dùng GPU. Phải kiểm tra.

**Minh họa:** Một người làm lần lượt đối lại cả nhóm làm cùng lúc.

### 32. Để dữ liệu đúng chỗ
Chương trình tìm file theo đường dẫn. Bộ UrbanSound8K có các file âm thanh chia vào thư mục `fold1` đến `fold10`, kèm một file danh sách. Đặt sai chỗ thì chương trình không thấy gì.

**Bẫy:** Đừng đổi tên hay di chuyển file trong bộ, danh sách sẽ không còn khớp.

**Minh họa:** Cây thư mục, một đường dẫn sáng từng khúc.

### 33. Gom các con số cố định
Vài con số được dùng khắp bài: sample rate 22050, độ dài 4 giây, số dải Mel 128. Notebook đặt tất cả ở đầu, mỗi số một tên, gọi là **hằng số**. Muốn đổi chỉ sửa một chỗ.

**Bẫy:** Đổi hằng số mà vẫn dùng dữ liệu đã tính sẵn từ trước thì kết quả chưa đổi theo.

**Minh họa:** Bảng cài đặt; đổi sample rate thì số mẫu của clip tự đổi.

### 34. Chạy lại cho giống: seed
Huấn luyện có nhiều chỗ bốc ngẫu nhiên: giá trị ban đầu của mô hình, thứ tự đưa clip vào. Chạy hai lần có thể ra hai điểm khác nhau.

**Seed** là con số khởi đầu cho bộ bốc ngẫu nhiên. Cùng seed thì bốc ra cùng một chuỗi. Muốn biết kết quả dao động bao nhiêu thì làm ngược lại: chạy vài seed rồi so.

Chỗ làm đã sẵn. Việc tiếp theo là mở dữ liệu ra xem ta thật sự có gì.

**Bẫy:** Seed giúp lặp lại, không giúp đúng hơn. Trên GPU vẫn có thể lệch nhẹ.

**Minh họa:** Bộ bài xáo hai lần cùng seed và khác seed.



## Bước 2. Mở dữ liệu ra xem

### 35. Danh sách đi kèm
Bạn nhận một thùng hàng nghìn file âm thanh. Mở từng file để biết nó là gì thì mất cả tuần. May là bộ dữ liệu kèm một **bảng danh sách**: mỗi dòng mô tả một clip.

File này có đuôi **CSV**, tức bảng lưu dạng chữ, các cột cách nhau bằng dấu phẩy. Tổng cộng 8732 dòng.

**Bẫy:** Bảng ghi có file không bảo đảm file nằm đúng chỗ và mở được.

**Minh họa:** Vài dòng đầu của bảng, bấm một dòng thì nghe clip tương ứng.

### 36. Một dòng nói gì
Những cột đáng chú ý:

| Cột | Nghĩa |
|---|---|
| `slice_file_name` | tên file |
| `classID`, `class` | nhãn |
| `fold` | ngăn chứa clip |
| `fsID` | bản ghi gốc |
| `start`, `end` | đoạn được cắt từ giây nào đến giây nào |
| `salience` | tiếng nổi ở phía trước hay chìm ở nền |

Các thẻ sau mở từng cột quan trọng.

**Bẫy:** Không phải cột nào cũng được đưa vào mô hình. Phần lớn chỉ để tìm file, chia dữ liệu và phân tích.

**Minh họa:** Một dòng phóng to, bấm từng ô để xem giải thích.

### 37. Nhãn viết hai cách
Cột `class` ghi chữ cho người đọc, ví dụ `dog_bark`. Cột `classID` ghi số từ 0 đến 9 cho máy, `dog_bark` là 3. Hai cột nói cùng một điều.

Máy sẽ trả ra số, nên ta lập một danh sách 10 tên xếp đúng theo số đó để đổi ngược lại thành chữ.

**Bẫy:** Xếp tên theo thứ tự gặp trong bảng thay vì theo `classID` thì mọi tên in ra đều sai, mà chương trình không báo gì.

**Minh họa:** Cột số 0–9 nối với cột tên.

### 38. Nhiều clip cùng một gốc
Người làm bộ dữ liệu lấy các bản ghi dài ngoài đời rồi cắt thành nhiều đoạn ngắn. `fsID` là mã của bản ghi dài.

Hai clip cùng `fsID` được thu cùng chỗ, cùng micro, cùng tiếng nền. Nghe chúng gần như anh em.

**Bẫy:** 8732 clip không phải 8732 hoàn cảnh thu âm khác nhau.

**Minh họa:** Một băng dài bị cắt ba đoạn; nghe cả ba.

### 39. Mười ngăn có sẵn
Cột `fold` cho biết clip nằm ở ngăn nào trong 10 ngăn. Các clip cùng gốc được xếp chung một ngăn.

Ta chưa cần biết dùng ngăn thế nào, chỉ cần nhớ là chúng đã được chia cẩn thận. Phần chia dữ liệu sẽ giải thích vì sao không nên xáo lại.

**Bẫy:** Trộn hết các ngăn rồi tự chia sẽ phá sự cẩn thận đó.

**Minh họa:** Mười ngăn tủ, các clip cùng màu gốc rơi vào cùng ngăn.

### 40. Mỗi lớp có bao nhiêu
Đếm số dòng theo từng lớp:

- Bảy lớp có 1000 clip mỗi lớp.
- Còi hụ: 929.
- Còi xe: 429.
- Tiếng súng: 374.

Hai lớp cuối ít hơn hẳn. Mô hình được nghe chúng ít hơn, **có nguy cơ** học kém hơn. Nguy cơ thôi: cuối bài, tiếng súng lại là lớp được tìm ra đầy đủ.

**Bẫy:** Đừng kết luận trước khi đo từng lớp.

**Minh họa:** Biểu đồ cột, hai cột thấp được tô nổi.

### 41. Các ngăn có đều không
Đếm thêm một chiều nữa: mỗi ngăn có bao nhiêu clip của mỗi lớp. Nếu một ngăn gần như không có tiếng súng thì điểm chấm trên ngăn đó nói rất ít về tiếng súng.

**Bẫy:** Tổng số mỗi ngăn gần bằng nhau chưa chắc thành phần bên trong giống nhau.

**Minh họa:** Lưới 10 ngăn × 10 lớp, ô đậm nhạt theo số lượng.

### 42. Nghe tận tai
Bảng và biểu đồ không cho biết dữ liệu nghe ra sao. Mỗi lớp nghe vài clip, hỏi: tiếng cần nhận rõ hay mờ? Có lẫn tiếng khác không? Nhãn có hợp lý không?

**Bẫy:** Chỉ nghe clip rõ nhất sẽ tưởng bài dễ hơn thực tế.

**Minh họa:** Cùng lớp, một clip rõ và một clip chìm trong nền.

### 43. File không giống nhau
Kiểm tra thêm: clip dài nhất 4 giây nhưng nhiều clip ngắn hơn; các file được thu với nhiều sample rate, có file một kênh, có file hai kênh.

Mô hình cần đầu vào cùng kích thước, nên sau này ta phải đưa tất cả về một dạng. Trước đó, còn một câu hỏi: lỡ dữ liệu có chỗ hỏng thì sao?

**Bẫy:** Xem một file rồi cho rằng cả bộ giống vậy.

**Minh họa:** Biểu đồ độ dài clip và bảng đếm sample rate.

## Bước 3. Dữ liệu có chỗ hỏng

### 44. File không mở được
Chương trình đang đọc đến clip thứ 3000 thì một file không mở được: hỏng, thiếu, hoặc đường dẫn sai. Làm gì?

- **Dừng ngay** và báo tên file. Notebook chọn cách này.
- Ghi tên vào danh sách lỗi, đi tiếp, xem lại sau.
- Tải lại file từ nguồn.

Cách chọn tùy tình huống. Nếu lỗi ngay file đầu tiên thì gần như chắc là đặt sai thư mục, dừng lại là đúng. Nếu đang xử lý một triệu file thu từ người dùng và vài file hỏng là bình thường, thì ghi lại rồi đi tiếp hợp lý hơn.

**Bẫy:** Lặng lẽ bỏ qua khiến bạn học trên ít dữ liệu hơn mà không biết.

**Minh họa:** Thanh tiến trình gặp lỗi, ba nút lựa chọn.

### 45. Ô trống
Danh sách của UrbanSound8K gọn gàng và notebook không phải xử lý gì. Dữ liệu ở dự án khác thường không may như vậy. Ví dụ:

| Người | Tuổi | Nghề | Lương |
|---|---|---|---|
| An | 25 | giáo viên | 7 |
| Bình | | thợ điện | 6 |
| Chi | 31 | | 5 |
| Dũng | 40 | thợ điện | |

Việc đầu tiên là đếm: cột nào thiếu, thiếu bao nhiêu.

**Bẫy:** Thiếu có khi bị ghi thành `-1`, `0` hoặc `N/A`; đếm ô rỗng sẽ không thấy.

**Minh họa:** Bảng trên, bấm để tô ô thiếu và đếm.

### 46. Vì sao thiếu
Cùng là ô trống nhưng lý do khác nhau:

- Người nhập quên, hoàn toàn tình cờ.
- Thiếu theo một quy luật: người thu nhập cao ngại khai lương.
- Vốn không có: người chưa đi làm thì không có lương.

Lý do quyết định cách xử lý, nên hỏi trước khi sửa.

**Bẫy:** Coi mọi chỗ thiếu là tình cờ.

**Minh họa:** Ba tình huống, người học chọn loại.

### 47. Ba ngả đường
- **Xóa:** bỏ phần thiếu. Gọn, nhưng mất dữ liệu.
- **Điền:** đặt một giá trị vào. Giữ được dòng, nhưng giá trị đó là đoán.
- **Giữ nguyên:** để trống. Cần công cụ chịu được ô trống.

Cân nhắc: thiếu nhiều hay ít, cột quan trọng không, việc thiếu có ý nghĩa không.

**Bẫy:** Không có cách đúng cho mọi trường hợp.

**Minh họa:** Sơ đồ ngã ba, mỗi nhánh một câu hỏi.

### 48. Xóa dòng
Bỏ những người có ô thiếu. Trong bảng ví dụ, xóa mọi dòng có ô trống thì chỉ còn An: mất ba phần tư.

Có thể nhẹ tay hơn: chỉ xóa dòng thiếu ở cột thật sự cần. Nếu chỉ cần lương thì chỉ mất Dũng. Trong pandas, việc này tên là `dropna`.

Hợp khi thiếu ít và thiếu tình cờ.

**Bẫy:** Nếu người thiếu thuộc cùng một nhóm, xóa đi làm cả bộ lệch.

**Minh họa:** Hai nút “xóa mọi dòng thiếu” và “chỉ xét cột lương”, đếm dòng còn lại.

### 49. Xóa cột
Giả sử bảng có 1000 dòng, cột “số fax” trống ở 950 dòng. Nếu xóa mọi dòng thiếu thì chỉ còn 50 dòng, mất gần hết dữ liệu chỉ vì một cột ít dùng.

Bỏ **cả cột** hợp lý hơn: mất một cột, giữ 1000 dòng. Trong pandas là `drop(columns=...)`.

Không có ngưỡng cố định như “trống trên 50% thì bỏ”. Một cột trống 90% vẫn đáng giữ nếu 10% còn lại rất quan trọng.

**Bẫy:** Đôi khi việc có giá trị hay không lại là tín hiệu. Xem trước khi bỏ.

**Minh họa:** Cột gần trống bị gạch.

### 50. Điền một giá trị có nghĩa
Khi biết ô trống nghĩa là gì thì điền thẳng. Không mua gì: số tiền là 0. Không khai nghề: ghi “không rõ”. Trong pandas, điền ô trống tên là `fillna`.

**Bẫy:** Điền 0 cho tuổi còn thiếu là biến người đó thành trẻ sơ sinh.

**Minh họa:** Ô tiền điền 0 (hợp lý) cạnh ô tuổi điền 0 (vô lý).

### 51. Điền trung bình
Cột số có thể điền **mean**, tức cộng hết rồi chia cho số ô có giá trị. Lương trong bảng: 7, 6, 5 cho mean là 6, điền 6 cho Dũng.

Hợp khi các giá trị tụ quanh nhau, không có số quá lạc đàn.

**Bẫy:** Điền nhiều ô cùng một số làm dữ liệu trông đồng đều giả tạo.

**Minh họa:** Ba cột lương và vạch trung bình.

### 52. Điền trung vị
Thử lương 5, 6, 7, 100. Mean là 29,5, chẳng giống ai. **Median** là số đứng giữa sau khi xếp thứ tự: (6 + 7) / 2 = 6,5.

Khi có vài số cực lớn hoặc cực nhỏ, median đại diện tốt hơn.

**Bẫy:** Mean và median chỉ dùng cho cột số.

**Minh họa:** Trục số với hai vạch mean và median; kéo số 100 ra xa thì mean chạy theo.

### 53. Điền giá trị hay gặp nhất
Cột chữ như nghề không tính trung bình được. Dùng **mode**, giá trị xuất hiện nhiều nhất. Trong bảng ví dụ, “thợ điện” xuất hiện hai lần nên Chi được điền “thợ điện”.

**Bẫy:** Chi chưa chắc là thợ điện. Điền nhiều như vậy làm nhóm phổ biến phình to.

**Minh họa:** Biểu đồ đếm nghề.

### 54. Điền theo dòng thời gian
Nhiệt độ đo mỗi giờ: 25, trống, 29. Giá trị kề nhau thường gần nhau, nên có thể:

- Lấy giá trị trước: 25 (`ffill`).
- Lấy giá trị sau: 29 (`bfill`).
- Lấy khoảng giữa: 27 (`interpolate`).

**Bẫy:** Hai cách sau dùng số đo ở tương lai, không được dùng khi nhiệm vụ là dự đoán tương lai.

**Minh họa:** Đường bị đứt, ba cách nối ba màu.

### 55. Đoán riêng cho từng dòng
Lương của Dũng đang trống. Điền mean là cho Dũng cùng con số với mọi người. Nhưng ta biết Dũng 40 tuổi, là thợ điện.

Ý tưởng: tìm những người **giống Dũng nhất**, ví dụ 3 người thợ điện tuổi gần 40, lương 8, 9, 10, rồi điền trung bình của họ là 9. Cách này tên `KNNImputer`. Nó làm việc trên số, nên cột chữ như nghề phải đổi thành số trước.

Cũng có thể dựng một mô hình nhỏ đoán lương từ các cột khác.

**Bẫy:** Tốn công hơn và chưa chắc hơn median. Thử rồi đo.

**Minh họa:** Tô sáng các dòng giống nhất.

### 56. Giữ lại và đánh dấu
Giả sử người có thu nhập cao hay bỏ trống ô lương. Lúc đó “để trống” tự nó đã nói điều gì đó. Điền median vào là xóa mất dấu vết ấy.

Giải pháp: thêm một cột ghi lại, rồi mới điền.

| Người | Lương | Thiếu lương |
|---|---|---|
| Chi | 5 | không |
| Dũng | 6 | **có** |

Mô hình thấy được cả hai. Một số mô hình, như `HistGradientBoosting`, còn nhận thẳng ô trống mà không cần điền.

**Bẫy:** Không phải mô hình nào cũng nhận ô trống.

**Minh họa:** Bảng mọc thêm cột đánh dấu.

### 57. Tính từ đâu
Bạn điền lương thiếu bằng mean. Mean của dữ liệu nào?

Nếu tính trên cả bảng, con số đó đã trộn thông tin của những dòng sau này dùng làm đề thi. Đề thi đã góp phần vào cách chuẩn bị bài.

Cách đúng: chia train, validation, test **trước**; tính mean **chỉ trên train**; rồi dùng đúng con số ấy điền cho cả ba phần. Khi dùng thật cũng điền bằng con số đó.

**Bẫy:** Tính trên cả bảng rồi mới chia là đã để lộ đề.

**Minh họa:** Mũi tên từ train sang hai tập kia, không có chiều ngược.

### 58. Thiếu nhãn
Nhãn là đáp án. Thiếu đáp án thì gán lại bằng cách nghe, hỏi người thu thập, hoặc bỏ mẫu khỏi phần học có giám sát.

**Bẫy:** Đừng điền nhãn hay gặp nhất: mô hình sẽ học điều bạn bịa.

**Minh họa:** Clip không nhãn, nút nghe để gán.

### 59. Trùng lặp
Một mẫu xuất hiện hai lần trong dữ liệu thì mô hình học nó gấp đôi. Tệ hơn: một bản rơi vào train, bản kia rơi vào test, thế là mô hình được xem trước đề.

Tìm bản trùng hoàn toàn thì dễ (`duplicated`). Khó hơn là trùng gần đúng: cùng một đoạn âm thanh lưu dưới hai tên, hoặc một bản to hơn một chút. Với âm thanh, mã bản ghi gốc như `fsID` giúp gom các bản liên quan.

**Bẫy:** File khác tên vẫn có thể là cùng một đoạn âm thanh.

**Minh họa:** Hai dòng giống nhau bị khoanh.

### 60. Nhãn sai và giá trị vô lý
Tuổi 500, clip chó sủa dán nhãn còi xe. Cách xử lý: sửa nếu biết giá trị đúng, xóa nếu không, hoặc giữ và ghi chú.

**Bẫy:** Số lạ chưa chắc là sai. Kiểm tra nguồn trước khi xóa.

**Minh họa:** Bảng có vài lỗi, người học bấm để tìm.

### 61. Lớp lệch
Quay lại chuyện còi xe (429) và tiếng súng (374) ít hơn các lớp khác (1000). Khi một lớp quá ít, mô hình có thể “lờ” nó đi mà điểm tổng vẫn đẹp. Các hướng:

- **Để nguyên**, theo dõi điểm từng lớp.
- **Class weight:** sai một mẫu lớp ít bị phạt nặng hơn.
- **Oversampling:** lặp lại mẫu lớp ít.
- **Undersampling:** bớt mẫu lớp nhiều.
- **Thu thêm** dữ liệu thật.

Notebook để nguyên vì mức lệch chưa quá lớn. Dữ liệu đã soi xong, việc tiếp theo là chia ra để học và thi.

**Bẫy:** Chỉ cân bằng trên train. Đề thi giữ nguyên.

**Minh họa:** Biểu đồ lớp trước và sau từng cách.



## Bước 4. Chia bài học và đề thi

### 62. Cất đề trước đã
Dữ liệu đã soi xong. Trước khi tính bất cứ con số nào từ nó để dạy mô hình, hãy cất phần thi sang một bên. Cái gì đã nhìn thấy đề thi thì điểm thi không còn khách quan.

**Bẫy:** Tính mean để điền ô trống trên cả bộ rồi mới chia cũng là nhìn đề.

**Minh họa:** Đống clip, một phần được cho vào hộp khóa trước mọi thao tác.

### 63. Xáo trộn rồi chia, nghe hợp lý
Cách đầu tiên ai cũng nghĩ tới: xáo cả 8732 clip, lấy phần lớn để học, phần còn lại để thi.

Nhớ lại các clip cùng gốc. Xáo như vậy thì một đoạn của bản ghi vào phần học, đoạn ngay cạnh nó vào phần thi.

**Bẫy:** Cách này chạy trơn tru, không báo lỗi gì.

**Minh họa:** Ba đoạn cùng gốc bị văng sang hai phía.

### 64. Rò rỉ dữ liệu
Khi đó mô hình chỉ cần nhận ra tiếng nền quen thuộc là đoán đúng, chẳng cần biết tiếng chó ra sao. Điểm thi cao, đem ra ngoài đời thì tụt.

Thông tin của đề thi lọt vào lúc học gọi là **rò rỉ dữ liệu**. Giống học sinh được xem trước vài câu gần y đề thật.

**Bẫy:** Dấu hiệu thường chỉ là điểm đẹp bất thường.

**Minh họa:** Hai cột điểm: cách xáo (cao) và cách giữ nguồn (thấp hơn), ghi rõ là minh họa.

### 65. Dùng các ngăn có sẵn
Vì các clip cùng gốc đã nằm chung ngăn, ta chia theo ngăn là an toàn. Notebook chọn:

| Phần | Ngăn | Số clip |
|---|---|---|
| Train | 1–8 | 7079 |
| Validation | 9 | 816 |
| Test | 10 | 837 |

**Bẫy:** Đổi ngăn thi sẽ đổi điểm, vì ngăn dễ ngăn khó.

**Minh họa:** Mười ngăn tô ba màu.

### 66. Khi không có ngăn sẵn: chia theo nhóm
Dữ liệu của bạn có thể không được chia trước. Nếu nhiều mẫu cùng một người nói, một bệnh nhân hay một bản ghi, hãy giữ **cả nhóm** ở một phía. Tên gọi: **group split**.

**Bẫy:** Phải xác định đúng cái gì làm nên một nhóm.

**Minh họa:** Các chấm cùng màu đi cùng nhau.

### 67. Khi các mẫu độc lập: chia ngẫu nhiên
Nếu không mẫu nào liên quan mẫu nào thì xáo rồi chia là đủ. Muốn mỗi phần giữ tỉ lệ lớp như cả bộ thì chia **stratified**. Ví dụ tiếng súng chiếm khoảng 4% cả bộ thì cũng chiếm khoảng 4% mỗi phần.

**Bẫy:** Giữ tỉ lệ lớp không chống được rò rỉ theo nhóm.

**Minh họa:** Tỉ lệ lớp ở hai phần, có và không stratified.

### 68. Đổi đề nhiều lần: cross-validation
Thi một đề có thể gặp may hay xui. **Cross-validation** lần lượt cho từng ngăn làm đề, các ngăn còn lại để học, rồi lấy trung bình. Ví dụ ba lần được 70, 80, 75 thì báo cáo 75, kèm việc điểm dao động 10.

Người làm UrbanSound8K khuyên làm đủ 10 ngăn. Notebook chỉ thi ngăn 10 để đỡ tốn thời gian.

Đề đã cất. Giờ chuẩn bị các clip để đưa vào học.

**Bẫy:** Một con số từ một ngăn chưa nói được độ ổn định.

**Minh họa:** Mười hàng, ô thi dịch dần.

## Bước 5. Đưa mọi clip về cùng dạng

### 69. Một cái khuôn chung
Ở Bước 2 ta thấy mỗi clip một kiểu:

| Clip | Dài | Sample rate | Kênh |
|---|---|---|---|
| A | 4 giây | 44100 | 2 |
| B | 1 giây | 22050 | 1 |

Mô hình xếp nhiều clip thành một chồng để học cùng lúc, nên tất cả phải **cùng kích thước**. Mỗi clip đi qua một dây chuyền: đổi sample rate → gộp kênh → chỉnh độ dài. Ra khỏi dây chuyền, A và B đều là 88.200 con số.

**Bẫy:** Dây chuyền này phải giữ y nguyên khi dùng mô hình sau này.

**Minh họa:** Các thanh khác cỡ đi qua khuôn, ra bằng nhau.

### 70. Đổi về một nhịp đo
Clip thu ở 44100 có gấp đôi số đo so với 22050 cho cùng một giây. Ta tính lại dãy số theo nhịp 22050, gọi là **resample**. Clip 4 giây từ 176.400 số còn 88.200.

**Bẫy:** Tăng nhịp đo của clip thu thưa không tạo lại được âm cao đã mất.

**Minh họa:** Cùng một sóng với chấm dày và chấm thưa.

### 71. Gộp về một kênh
Clip stereo có hai dãy, trái và phải. Gộp mono là lấy trung bình từng cặp:

| Kênh | Số 1 | Số 2 | Số 3 |
|---|---|---|---|
| Trái | 0,2 | 0,4 | 0,6 |
| Phải | 0,0 | 0,2 | 0,2 |
| Mono | 0,1 | 0,3 | 0,4 |

Bài này hỏi “tiếng gì”, không hỏi “từ đâu”, nên mất thông tin trái phải không đáng lo. Nếu nhiệm vụ là xác định hướng còi xe thì phải giữ cả hai kênh.

**Bẫy:** Quên gộp thì kích thước clip hai kênh khác hẳn và chương trình báo lỗi hoặc hiểu sai.

**Minh họa:** Hai đường nhập một.

### 72. Clip ngắn: nối thêm im lặng
Clip 2 giây có 44.100 số, cần 88.200. Notebook thêm 44.100 số 0 vào **cuối**. Số 0 là im lặng. Việc này gọi là **đệm** (padding).

**Bẫy:** Nếu lớp nào đó luôn ngắn, mô hình có thể học “đoạn im dài” thay vì học tiếng.

**Minh họa:** Đường sóng nối thêm đoạn phẳng.

### 73. Những cách lấp đầy khác
- Lặp lại clip cho đủ dài: hợp với tiếng đều như máy chạy.
- Soi gương: nối bản đảo ngược để chỗ nối mượt.
- Đệm đều hai đầu: tiếng nằm giữa.

Với tiếng ngắn như súng, lặp lại sẽ biến một phát thành nhiều phát.

**Bẫy:** Cách đệm làm thay đổi tiếng mà mô hình nghe.

**Minh họa:** Một clip, bốn kiểu đệm, nghe từng kiểu.

### 74. Clip dài: cắt
Clip dài hơn 4 giây thì phải bỏ bớt. Với clip 10 giây mà tiếng còi vang ở giây 7:

- Giữ 4 giây **đầu** (notebook): mất tiếng còi.
- Cắt **giữa** (giây 3–7): chỉ bắt được một mẩu.
- Cắt **ngẫu nhiên** mỗi lần học: có lần trúng, có lần trượt.
- **Nhiều cửa sổ:** không bỏ sót, nhưng phải quyết định gộp kết quả.

Trong UrbanSound8K clip tối đa 4 giây nên việc cắt hiếm xảy ra. Ra ngoài đời thì gặp thường xuyên.

**Bẫy:** Giữ phần đầu có thể bỏ đúng đoạn có tiếng.

**Minh họa:** Ba khung cắt trên một đường sóng dài.

### 75. Cắt khoảng lặng
Một clip 4 giây có thể gồm 2 giây im, rồi một tiếng gõ, rồi im tiếp. Phần im chiếm chỗ trên ảnh mà không mang tin gì.

**Trim** là cắt bỏ khoảng lặng ở đầu và cuối, theo một ngưỡng: nhỏ hơn mức đỉnh chừng ấy dB thì coi là im. Sau đó vẫn phải đệm lại cho đủ 4 giây.

Notebook không làm bước này.

**Bẫy:** Tiếng rất nhỏ có thể bị coi là im và bị cắt.

**Minh họa:** Trước và sau khi trim.

### 76. Clip to, clip nhỏ
Cùng một chiếc còi, đứng gần thu được sóng cao, đứng xa được sóng thấp. Ta không muốn mô hình nghĩ đó là hai thứ khác nhau.

- **Peak:** đỉnh cao nhất đang là 0,25 thì nhân cả dãy với 4 để đỉnh thành 1.
- **RMS:** chỉnh theo độ mạnh trung bình cả clip, ít bị một tiếng “bụp” đơn lẻ chi phối.

Notebook không chỉnh trên đường sóng. Chênh lệch to nhỏ được xử lý ở bước làm ảnh. Giờ mọi clip đã cùng khuôn, tiếp theo là biến chúng thành ảnh.

**Bẫy:** Khuếch đại clip nhỏ cũng khuếch đại tạp âm.

**Minh họa:** Ba clip trước và sau.

## Bước 6. Làm ảnh cho mô hình

### 77. Chọn độ dài khung
Ở Bước 0b ta cắt tiếng thành khung. Giờ phải chọn số cụ thể. Notebook lấy mỗi khung 2048 số, tức khoảng 0,09 giây. Tên tham số là `n_fft`.

Khung dài phân biệt được hai tần số sát nhau, nhưng không biết tiếng xảy ra chính xác lúc nào. Khung ngắn thì ngược lại.

**Bẫy:** Không chọn được cả hai cùng tốt nhất.

**Minh họa:** Hai ảnh của cùng clip với khung dài và ngắn.

### 78. Chọn bước nhảy
Khung sau bắt đầu cách khung trước 512 số, khoảng 0,023 giây. Tên tham số là `hop_length`. Vì 512 nhỏ hơn 2048, các khung gối lên nhau.

Tính số cột của ảnh: 88.200 / 512 ≈ 172, thêm khung đầu là **173**.

**Bẫy:** Đổi bước nhảy là đổi chiều ngang của ảnh.

**Minh họa:** Thanh kéo bước nhảy, số cột đổi theo.

### 79. Gộp thành 128 dải Mel
Mỗi khung ban đầu có 1025 mức tần số. Ta gộp chúng thành 128 dải theo thang Mel: vùng thấp chia kỹ, vùng cao chia thưa. Ảnh gọn đi 8 lần theo chiều dọc.

Notebook chọn 128 để cân chi tiết với chi phí và không thử số khác. 40 hay 64 cũng hay gặp.

**Bẫy:** Nhiều dải hơn không chắc tốt hơn.

**Minh họa:** Cùng clip ở 40 và 128 dải.

### 80. Đổi sang dB, chọn mốc
dB là so với một mốc. Có hai cách chọn:

- Mốc là chỗ mạnh nhất của từng clip: clip nào cũng có đỉnh 0 dB.
- Một mốc cố định cho mọi clip: notebook chọn cách này (`ref=1.0`).

Mốc cố định giữ cùng một thước cho mọi clip và không gặp rắc rối với clip im hoàn toàn.

**Bẫy:** Train một kiểu mốc, dùng thật kiểu khác là sai mà không báo.

**Minh họa:** Một clip to và một clip nhỏ dưới hai cách.

### 81. Đưa về cùng thang: Z-score
Ảnh của clip to có các số lớn hơn clip nhỏ. Với mỗi ảnh: trừ đi trung bình, rồi chia cho **độ lệch chuẩn**, tức mức các số tản ra quanh trung bình.

Ví dụ ba số 2, 4, 6: trung bình 4, độ lệch chuẩn khoảng 1,63, kết quả là −1,22; 0; 1,22. Kết quả luôn có trung bình 0.

**Bẫy:** Thông tin “tiếng này to hay nhỏ” bị mất.

**Minh họa:** Hai ảnh khác độ sáng trở nên tương đương.

### 82. Lấy trung bình ở đâu
Notebook lấy trung bình và độ lệch chuẩn **của chính clip đó**, nên không cần gì từ clip khác và không thể rò rỉ. Cách khác là tính một lần trên toàn tập train rồi dùng cho mọi clip, giữ được chênh lệch to nhỏ.

**Bẫy:** Nếu dùng thống kê chung thì chỉ được tính từ train.

**Minh họa:** Hai sơ đồ nguồn của con số.

### 83. Một khối 1 × 128 × 173
Đến đây mỗi clip là một khối số:

- **1** kênh, giống ảnh đen trắng.
- **128** hàng: các dải Mel.
- **173** cột: các khung thời gian.

Đây là thứ mô hình chính sẽ nhận.

**Bẫy:** Đảo hàng với cột thì chương trình có thể vẫn chạy nhưng nghĩa đã khác.

**Minh họa:** Ảnh phổ ghi ba con số vào đúng ba chiều.

### 84. Còn cách nhìn nào khác
- **Spectrogram thường:** nhiều chi tiết hơn, nặng hơn.
- **Chroma:** gom theo nốt nhạc, hợp với âm nhạc.
- **Sóng âm thô:** để mô hình tự học từ dãy số, thường cần nhiều dữ liệu.
- **MFCC:** bản tóm tắt gọn, sẽ gặp khi làm mô hình đơn giản.

Ảnh đã có, nhưng chỉ khoảng 7 nghìn clip để học. Có cách nào làm chúng phong phú hơn?

**Bẫy:** Đặc trưng hợp giọng nói chưa chắc hợp tiếng ồn.

**Minh họa:** Một clip dưới bốn cách nhìn.



## Bước 7. Làm dữ liệu phong phú hơn

### 85. Nghe một lần rồi thuộc
Mô hình học đi học lại khoảng 7 nghìn clip. Gặp một tiếng chó mãi, nó có thể nhớ luôn chính bản ghi đó.

Còn người thì nghe chó sủa nhanh chậm, giọng cao giọng thấp đều nhận ra. Ta muốn mô hình cũng được nghe những biến thể ấy.

**Bẫy:** Thêm biến thể không tạo ra hoàn cảnh thu âm mới.

**Minh họa:** Một clip lặp lại nhiều lần, mô hình “thuộc” dần.

### 86. Tăng cường dữ liệu
Từ clip cũ, tạo bản biến đổi nhẹ mà **nhãn vẫn đúng**. Việc này gọi là **augmentation**. Câu hỏi để kiểm tra một phép biến đổi: người nghe bản mới có còn gọi đúng tên không?

Notebook dùng ba phép, lần lượt ở các thẻ sau.

**Bẫy:** Có ích hay không phải đo. Trong lần chạy của notebook, dùng cả ba không làm điểm test tăng.

**Minh họa:** Một clip tỏa ra ba bản.

### 87. Chỉ làm trên bài tập, không làm trên đề
Chỉ tập train được augment. Validation và test giữ nguyên để giống ngoài đời. Thứ tự cũng quan trọng: chia trước, augment sau.

**Bẫy:** Augment trước khi chia thì bản gốc và bản sao rơi vào hai phía.

**Minh họa:** Dấu ×3 trên hộp train, hai hộp kia khóa.

### 88. Kéo nhanh, kéo chậm
**Time stretch** đổi tốc độ mà giữ cao độ. Notebook chọn ngẫu nhiên hệ số từ 0,8 đến 1,2.

Clip 4 giây ở hệ số 0,8 thành 5 giây, phải cắt. Ở 1,2 còn khoảng 3,3 giây, phải đệm. Nên sau khi kéo, clip lại đi qua khuôn 4 giây.

**Bẫy:** Kéo quá tay làm tiếng giả, mô hình học thứ không tồn tại ngoài đời.

**Minh họa:** Nghe chậm, gốc, nhanh; ảnh phổ giãn và co ngang.

### 89. Nâng giọng, hạ giọng
**Pitch shift** đổi cao độ mà giữ độ dài. Notebook đổi tối đa 2 **nửa cung** (khoảng cách giữa hai phím đàn liền nhau). Nâng 2 nửa cung làm tần số tăng khoảng 12%: 440 Hz thành khoảng 494 Hz.

**Bẫy:** Nếu cao độ chính là dấu hiệu nhận ra lớp, đổi nhiều sẽ làm sai nhãn.

**Minh họa:** Ba cao độ; các vệt trên ảnh dịch lên xuống.

### 90. Che bớt ảnh
Hai phép trên sửa tiếng. **SpecAugment** sửa **ảnh phổ**: xóa một dải tần số (tối đa 16 dải Mel) và một đoạn thời gian (tối đa 24 khung), ở vị trí ngẫu nhiên.

Mô hình không thể chỉ dựa vào một chỗ, phải tìm thêm dấu hiệu khác.

**Bẫy:** Che rộng quá thì mất luôn thứ cần nhận, nhất là tiếng ngắn như súng.

**Minh họa:** Ảnh phổ có hai dải bị che, bấm để đổi chỗ che.

### 91. Những phép khác
- Trộn thêm tạp âm: hợp khi ngoài đời ồn hơn dữ liệu.
- Dịch tiếng sớm hoặc muộn: hợp khi tiếng có thể bắt đầu bất kỳ lúc nào.
- **Mixup:** chồng hai clip và chia nhãn theo tỉ lệ.
- Đổi âm lượng: gần như vô ích ở đây, vì Z-score đã xóa chênh lệch to nhỏ.

Notebook không dùng các phép này. Giờ có nhiều biến thể, nhưng tạo ra chúng khá chậm.

**Bẫy:** Chọn phép theo tình huống thật, không phải càng nhiều càng tốt.

**Minh họa:** Mỗi phép một nút nghe.

## Bước 8. Chuẩn bị sẵn và đưa vào học

### 92. Đừng tính lại mãi
Mô hình xem dữ liệu nhiều lượt. Nếu mỗi lượt đều đọc file, resample, kéo giãn, đổi cao độ, tính Mel thì phần lớn thời gian là chờ.

Cách giải: tính một lần, lưu kết quả ra file, các lượt sau chỉ đọc. Gọi là **cache**, notebook lưu dạng file `.pt`.

**Bẫy:** Đổi cách xử lý mà quên xóa cache là vẫn học trên dữ liệu cũ.

**Minh họa:** Hai đồng hồ: tính lại và đọc sẵn.

### 93. Lưu cho gọn
Một ảnh có 128 × 173 = 22.144 số. Lưu mỗi số bằng 32 bit tốn khoảng 86 KB; dùng 16 bit (**float16**) còn khoảng 43 KB. Với hơn 21 nghìn ảnh, chênh gần 1 GB.

Khi nạp thì đổi lại 32 bit cho mô hình.

**Bẫy:** Đổi lại 32 bit không lấy lại độ chính xác đã bỏ, nhưng ở đây sai khác rất nhỏ.

**Minh họa:** Hai khối dung lượng.

### 94. Làm trước hay làm tại chỗ
- **Offline:** stretch và pitch chậm, làm trước khi học. Mỗi clip train có thêm đúng một bản mỗi loại.
- **Online:** che ảnh rất nhanh, làm ngay lúc lấy mẫu, mỗi lần che một chỗ khác.

**Bẫy:** Bản offline cố định, lượt nào mô hình cũng gặp y hệt.

**Minh họa:** Hai dòng thời gian trước và trong lúc học.

### 95. Dataset
Mô hình cần một nơi để hỏi: có bao nhiêu mẫu, và mẫu số i là gì. Nơi đó gọi là **Dataset**, trả về một cặp gồm ảnh phổ và nhãn.

Train có 21.237 mẫu: 7.079 clip gốc, nhân ba gồm bản gốc, bản kéo tốc độ, bản đổi cao độ.

**Bẫy:** 21.237 mẫu không phải 21.237 clip khác nhau.

**Minh họa:** Tủ ngăn kéo đánh số, mở ra một ảnh và nhãn.

### 96. DataLoader
**DataLoader** lấy mẫu từ Dataset và gói thành từng batch. Với train, thứ tự được xáo lại mỗi lượt.

Vì sao xáo? Nếu mọi clip còi xe đi liền nhau, mô hình bị kéo về còi xe một lúc rồi lại quên khi sang lớp khác.

Dữ liệu đã sẵn để học. Nhưng trước khi dựng mạng lớn, nên có một mốc để so.

**Bẫy:** Xáo là xáo trong train, không trộn train với test.

**Minh họa:** Mẫu từ tủ được xếp vào khay.

## Bước 9. Làm cách đơn giản trước

### 97. 75% là giỏi hay dở
Giả sử mạng lớn đạt 75%. Đoán bừa được khoảng 10%, vậy có vẻ tốt. Nhưng nếu một cách rất đơn giản đạt 74% thì công sức kia chẳng đáng.

Cách làm đơn giản để lấy mốc gọi là **baseline**.

**Bẫy:** Làm baseline qua loa khiến mô hình chính trông giỏi giả.

**Minh họa:** Thước đo với các vạch mốc.

### 98. Tóm mỗi clip thành một hàng số
Các mô hình đơn giản (mô hình truyền thống, có trước thời mạng nơ-ron sâu) không tự nhìn ảnh. Ta phải tự rút ra một số ít đặc điểm, giống mô tả một người bằng chiều cao, cân nặng, màu tóc thay vì đưa ảnh.

**Bẫy:** Tóm càng gọn càng mất chi tiết.

**Minh họa:** Ảnh phổ ép thành một hàng ô.

### 99. MFCC
**MFCC** là 40 con số mô tả **dáng chung** của phổ trong một khung: năng lượng dồn vùng nào, lên xuống mượt hay gồ ghề. Nó được tính từ phổ Mel. Mỗi con số gọi là một **hệ số**.

**Bẫy:** Đừng cố gán nghĩa cho từng hệ số.

**Minh họa:** Ảnh Log-Mel cạnh ảnh MFCC.

### 100. Gộp các khung lại
Mỗi khung có 40 số, cả clip có 173 khung. Với mỗi hệ số, lấy **trung bình** và **độ lệch chuẩn** qua các khung: được 40 + 40 = **80 số**.

**Bẫy:** Thứ tự thời gian biến mất: “trầm rồi bổng” giống “bổng rồi trầm”.

**Minh họa:** Bảng 40 × 173 co thành 80 ô.

### 101. SVM: kẻ ranh giới
Hình dung mỗi clip chỉ có 2 số, vẽ được thành một điểm trên giấy. Điểm cùng lớp tụ lại. **SVM** kẻ ranh giới giữa các đám sao cho khoảng trống hai bên rộng nhất. Với 80 số thì không vẽ được nhưng ý vẫn vậy.

Khi đường thẳng không tách nổi, dùng **kernel** để ranh giới được uốn cong. Notebook dùng kernel tên RBF.

**Bẫy:** Hình hai chiều chỉ để hiểu ý.

**Minh họa:** Chấm hai màu, đường ranh và lề.

### 102. Cân lại thang trước khi đo
SVM dựa trên khoảng cách giữa các điểm. Nếu một đặc điểm chạy từ −500 đến 0 còn đặc điểm khác từ −1 đến 1, cái đầu lấn át. **StandardScaler** đưa mỗi cột về cùng thang: trừ trung bình, chia độ lệch chuẩn.

Khác Z-score của ảnh ở chỗ: ở đây tính theo **từng cột** trên tập train.

**Bẫy:** Scaler chỉ học từ train.

**Minh họa:** Đám điểm bẹt trở nên tròn.

### 103. Núm chỉnh C
`C` quyết định phạt lỗi nặng hay nhẹ. C lớn: cố đúng từng điểm train, ranh giới ngoằn ngoèo. C nhỏ: chấp nhận vài điểm sai để ranh giới đơn giản. Notebook thử vài giá trị và chọn theo validation.

Con số do ta chọn trước khi học như vậy gọi là **siêu tham số**.

**Bẫy:** Chọn theo test là làm hỏng đề thi.

**Minh họa:** Thanh kéo C, ranh giới uốn theo.

### 104. Cây quyết định
Giống trò hỏi đáp: “Số thứ 1 lớn hơn −200 không?” Có thì sang trái, không thì sang phải, hỏi tiếp, đến khi ra tên lớp. Máy tự chọn câu hỏi và ngưỡng từ dữ liệu.

**Bẫy:** Cây hỏi quá sâu sẽ học thuộc từng mẫu.

**Minh họa:** Cây ba tầng, một mẫu đi từ gốc đến lá.

### 105. Random Forest
Một cây dễ đổi ý khi dữ liệu đổi chút ít. **Random Forest** trồng nhiều cây, mỗi cây học trên một phần dữ liệu lấy ngẫu nhiên và chỉ xét vài đặc điểm mỗi lần hỏi, rồi cho bỏ phiếu. Ví dụ 100 cây: 60 nói chó sủa, 40 nói trẻ con chơi, kết quả là chó sủa.

Số cây và độ sâu cũng là siêu tham số, chọn trên validation.

**Bẫy:** Thêm cây chủ yếu giúp ổn định, không giỏi lên mãi.

**Minh họa:** Nhiều cây, phiếu rơi vào hộp.

### 106. Đọc hai mốc
| Cách | Điểm test |
|---|---|
| SVM | 69,06% |
| Random Forest | 71,80% |

Vậy mạng nơ-ron phải vượt khoảng 72% mới đáng công. Lưu ý hai mốc này không được augment và nhìn đặc trưng khác.

**Bẫy:** So hai thứ khác điều kiện thì phải nói rõ điều kiện.

**Minh họa:** Hai cột điểm có ghi chú điều kiện, chừa chỗ cho cột CNN.

### 107. Những mốc khác
- **KNN:** hỏi vài clip giống nhất xem chúng là gì; hợp khi cần mốc nhanh.
- **Logistic Regression:** ranh giới thẳng, đơn giản.
- **Gradient Boosting:** thêm dần cây để sửa lỗi các cây trước; mạnh với dữ liệu dạng bảng nhưng cần chỉnh.

Notebook không dùng. Đã có mốc, giờ tới mô hình nhìn thẳng ảnh phổ.

**Bẫy:** Thử quá nhiều mô hình rồi chọn theo validation cũng dần làm quen đề thi thử.

**Minh họa:** Ba hình nhỏ cách ra quyết định.



## Bước 10. Dựng mạng nhìn ảnh phổ

### 108. Để máy tự tìm dấu hiệu
Ở baseline, **ta** quyết định tóm tắt mỗi clip bằng 80 con số. Giả sử dấu hiệu phân biệt tiếng khoan là các vạch lặp rất đều theo thời gian. Lấy trung bình qua thời gian thì nhịp lặp đó biến mất, và mô hình không có cách nào biết nó từng tồn tại.

Cách khác: đưa nguyên ảnh phổ cho mô hình và để nó tự học nên nhìn vào đâu. **Mạng nơ-ron** làm được việc này. Nó gồm nhiều **tầng** nối tiếp: ảnh vào tầng 1, kết quả của tầng 1 vào tầng 2, cứ thế đến tầng cuối thì ra tên tiếng.

Loại mạng chuyên nhìn ảnh gọi là **CNN**. Câu hỏi đầu tiên: nó “nhìn” một bức ảnh bằng cách nào?

**Bẫy:** Tự học dấu hiệu thì thường cần nhiều dữ liệu hơn.

**Minh họa:** Hai đường: 80 số viết tay và cả ảnh đi vào mạng.

### 109. Ô soi trượt trên ảnh
Ảnh đối với máy là một bảng số. CNN cầm một ô nhỏ cũng chứa số, đặt lên một góc ảnh, **nhân từng cặp số chồng lên nhau rồi cộng lại**, ghi kết quả ra. Sau đó nhích ô sang một bước và làm lại. Phép này là **convolution**.

Thử ô 2 × 2 có hàng trên `−1, −1` và hàng dưới `1, 1`, trượt trên ảnh này:

| Hàng | Cột 1 | Cột 2 | Cột 3 |
|---|---|---|---|
| 1 | 0 | 0 | 0 |
| 2 | 5 | 5 | 5 |
| 3 | 5 | 5 | 5 |

Đặt ô lên hàng 1–2: 0×(−1) + 0×(−1) + 5×1 + 5×1 = **10**. Đặt lên hàng 2–3: −5 − 5 + 5 + 5 = **0**.

Kết quả lớn đúng chỗ ảnh chuyển từ tối sang sáng. Ô này là một “máy dò mép ngang”. Trên ảnh phổ, mép đó là nơi một dải tần bắt đầu có tiếng.

**Bẫy:** Giống phép thử Fourier ở ý “khớp thì cộng dồn”, nhưng ở đây mẫu trượt trên ảnh.

**Minh họa:** Ô trượt, bảng kết quả hiện dần.

### 110. Số trong ô do máy học
Ở ví dụ trước ta tự chọn `−1, −1, 1, 1`. Trong mạng thật, **không ai viết sẵn các số này**. Chúng bắt đầu ngẫu nhiên, nên lúc đầu ô chẳng dò ra gì có ích.

Trong lúc học, mỗi số được nhích dần theo hướng làm mạng đoán đúng hơn. Nếu vệt ngang giúp nhận ra còi xe, sẽ có ô dần trở thành máy dò vệt ngang. Mạng tự quyết định cần dò cái gì. Notebook dùng ô 3 × 3, tức mỗi ô có 9 số để học.

**Bẫy:** Đừng mong ô nào cũng có hình dễ hiểu.

**Minh họa:** Các ô từ lộn xộn dần có hình.

### 111. Nhiều ô, nhiều kênh
Một ô chỉ dò được một thứ, mà nhận ra tiếng cần nhiều dấu hiệu: vệt ngang, vạch dọc, vệt chéo. Vì vậy mỗi tầng dùng **nhiều ô cùng lúc**.

Mỗi ô trượt khắp ảnh và cho ra một bảng kết quả riêng: số lớn ở chỗ khớp, số nhỏ ở chỗ không khớp. Mỗi bảng gọi là một **kênh**. Tầng đầu có 32 ô nên cho ra 32 bảng.

Tầng sau lại trượt ô trên 32 bảng đó, nên nó ghép được dấu hiệu nhỏ thành dấu hiệu lớn hơn, ví dụ “nhiều vạch dọc đều nhau”.

**Bẫy:** Kênh ở đây không phải kênh trái phải của stereo.

**Minh họa:** Một ảnh vào, một chồng bảng đi ra.

### 112. ReLU: bỏ phần âm
Bảng kết quả của ô dò có cả số âm (chỗ ngược với mẫu) và số dương (chỗ khớp). **ReLU** áp một luật đơn giản lên từng số: âm thì thành 0, dương thì giữ nguyên.

`−10, −2, 0, 3, 8` thành `0, 0, 0, 3, 8`.

Ích lợi: nếu chỉ có nhân và cộng, mười tầng chồng lên nhau vẫn gộp lại được thành một phép nhân cộng duy nhất. Chỗ “gãy” ở số 0 phá điều đó, nên thêm tầng mới thật sự thêm khả năng.

**Bẫy:** ReLU không thu nhỏ số dương.

**Minh họa:** Đồ thị gãy khúc và bảng số trước, sau.

### 113. BatchNorm: giữ số trong tầm
Số đi qua nhiều tầng có thể phình to hoặc teo dần, khiến tầng sau phải liên tục thích nghi và học chậm.

**BatchNorm** chỉnh lại thang giữa đường, giống Z-score đã gặp: ba số `100, 200, 300` thành khoảng `−1,22; 0; 1,22`. Khác ở chỗ trung bình và độ lệch chuẩn được tính trên cả nhóm mẫu đang học, riêng cho từng kênh, và sau đó mạng còn được học cách co giãn lại nếu cần.

**Bẫy:** Lúc học và lúc đánh giá nó tính khác nhau.

**Minh họa:** Phân bố trước và sau.

### 114. MaxPool: thu nhỏ ảnh
Ảnh 128 × 173 qua 32 ô dò cho ra hàng trăm nghìn số. Cần thu gọn. **MaxPool** chia bảng thành các ô 2 × 2 và mỗi ô chỉ giữ số lớn nhất:

| Trước (4 × 4) | Sau (2 × 2) |
|---|---|
| `1 3 0 0` và `2 9 0 1` | `9 1` |
| `4 0 7 2` và `1 1 3 5` | `4 7` |

Mỗi chiều giảm một nửa, số lượng còn một phần tư. Tín hiệu mạnh nhất vẫn còn, và nếu dấu hiệu lệch đi một ô nhỏ thì kết quả thường không đổi.

**Bẫy:** Vị trí chính xác bị mất dần.

**Minh họa:** Lưới 4×4 co thành 2×2.

### 115. Dropout: đừng ỷ vào một chỗ
Mạng có thể ỷ vào vài dấu hiệu quen: cứ thấy tiếng rì ở một dải nào đó là hô “động cơ”. Gặp clip không có tiếng rì ấy, nó lúng túng.

**Dropout**, chỉ khi đang học, tắt ngẫu nhiên một phần kết quả, mỗi lần một phần khác. Mạng buộc phải tìm thêm dấu hiệu dự phòng. Giống đội bóng mà buổi tập nào cũng vắng vài người: ai cũng phải biết chơi.

Notebook tắt 20% ở khối đầu và tăng dần đến 35% ở khối cuối.

**Bẫy:** Lúc đánh giá thì không tắt gì.

**Minh họa:** Một phần bảng mờ đi, mỗi lần một chỗ.

### 116. Một khối, rồi bốn khối
Năm việc vừa học ghép thành một **ConvBlock**: dò hình (convolution) → chỉnh thang (BatchNorm) → bỏ phần âm (ReLU) → thu nhỏ (MaxPool) → tắt ngẫu nhiên (Dropout).

Notebook xếp bốn khối liền nhau:

| Sau khối | Số bảng | Kích thước mỗi bảng |
|---|---|---|
| đầu vào | 1 | 128 × 173 |
| 1 | 32 | 64 × 86 |
| 2 | 64 | 32 × 43 |
| 3 | 128 | 16 × 21 |
| 4 | 256 | 8 × 10 |

Bảng nhỏ dần nên mỗi ô ở khối sau “nhìn” được một vùng rộng hơn của ảnh gốc. Số bảng tăng vì có nhiều kiểu dấu hiệu phức tạp hơn để dò.

**Bẫy:** Thêm khối mãi thì ảnh nhỏ đến mức hết thông tin.

**Minh họa:** Sơ đồ khối ghi kích thước.

### 117. Gộp còn 256 số
Sau khối 4 còn 256 bảng, mỗi bảng 8 × 10. Duỗi hết thành một hàng là 256 × 80 = **20.480 số**, tầng sau sẽ rất nặng.

Notebook lấy **trung bình của mỗi bảng**. Ví dụ bảng nhỏ `1, 3, 5, 7` thành `4`. Còn đúng 256 số, mỗi số trả lời: “dấu hiệu này có mặt nhiều hay ít trong clip?”. Cách làm này tên là **global average pooling**.

**Bẫy:** Không còn biết dấu hiệu xuất hiện ở lúc nào.

**Minh họa:** Mỗi bảng co thành một chấm.

### 118. Ra mười điểm số
256 số chưa phải câu trả lời. Hai tầng cuối trộn chúng lại, mỗi số ra được tính từ mọi số vào: 256 → 128 → **10**.

10 số cuối là điểm của 10 lớp, gọi là **logits**. Ví dụ rút gọn ba lớp: còi xe `2,0`, chó sủa `1,0`, khoan `0,0`. Điểm cao nhất là còi xe, nên mạng trả lời “còi xe”.

**Bẫy:** Logits không phải phần trăm; có thể âm và không cộng thành 1.

**Minh họa:** Mười thanh, thanh cao nhất sáng.

### 119. Mạng to cỡ nào
Mọi con số mạng tự chỉnh khi học (số trong các ô dò, số trộn ở tầng cuối…) gọi là **tham số**. Mạng này có **422.506** tham số.

Nghe nhiều nhưng thuộc loại nhỏ: nhiều mạng nhìn ảnh phổ biến có hàng triệu đến hàng chục triệu. Mạng nhỏ thì học nhanh và chạy được trên GPU phổ thông.

**Bẫy:** Mạng nhỏ vẫn có thể học thuộc.

**Minh họa:** Biểu đồ tham số theo khối.

### 120. Những kiểu mạng khác
- **CNN 1D:** đọc thẳng sóng âm.
- **CRNN:** thêm phần nhớ thứ tự thời gian, hợp khi trình tự quan trọng.
- **Transfer learning:** mượn mạng đã học trên tập âm thanh lớn, đáng thử khi ít dữ liệu.
- **Transformer:** liên hệ các đoạn xa nhau.

Notebook tự dựng CNN nhỏ. Mạng đã có nhưng các số còn ngẫu nhiên. Giờ cho nó học.

**Bẫy:** Mạng to hơn không chắc hơn; phải đo.

**Minh họa:** Bốn sơ đồ nhỏ.

## Bước 11. Cho mạng học

### 121. Đoán thử
Mạng đã dựng nhưng mọi tham số còn ngẫu nhiên. Đưa một batch ảnh vào đầu mạng, số chảy qua từng tầng, ra 10 điểm cho mỗi ảnh. Chiều đi này gọi là **forward**.

Ví dụ clip thật là còi xe nhưng mạng cho điểm cao nhất ở “khoan”. Chuyện bình thường ở lúc đầu: đoán bừa trong 10 lớp chỉ đúng khoảng 1 trên 10. Muốn sửa, trước hết phải đo xem nó sai bao nhiêu.

**Bẫy:** Chỉ đoán thì mạng chưa học gì.

**Minh họa:** Batch đi qua mạng, ra các hàng điểm.

### 122. Đổi điểm thành phần trăm
Điểm thô khó so: `2,0` là cao hay thấp? **Softmax** đổi các điểm thành những phần dương cộng lại đúng 100%.

Cách làm: lấy số e (khoảng 2,72) mũ lên từng điểm rồi chia cho tổng. Điểm `2, 1, 0` cho `7,39; 2,72; 1`, tổng `11,11`, chia ra được khoảng **67%, 24%, 9%**.

Không cần nhớ công thức, chỉ cần nhớ: điểm cao hơn thì phần lớn hơn, và chênh lệch điểm được khuếch đại.

**Bẫy:** 67% là độ nghiêng của mạng, chưa chắc là tỉ lệ đúng thật.

**Minh họa:** Thanh điểm và thanh phần trăm.

### 123. Sai bao nhiêu
Giờ đo độ sai. Clip thật là còi xe, chỉ cần nhìn mạng dành **bao nhiêu phần cho còi xe**:

| Phần cho lớp đúng | Loss |
|---|---|
| 90% | 0,11 |
| 50% | 0,69 |
| 10% | 2,30 |
| 1% | 4,61 |

Đoán đúng và tự tin thì loss gần 0. Càng dành ít cho đáp án đúng, loss càng tăng vọt. Cách đo này là **cross-entropy**. Có một con số để giảm rồi, câu hỏi tiếp theo là chỉnh tham số theo hướng nào.

**Bẫy:** Loss không phải tỉ lệ đoán sai.

**Minh họa:** Thanh kéo phần trăm, loss vọt lên khi gần 0.

### 124. Nên sửa về phía nào
Thu nhỏ bài toán: mạng chỉ có **một** số `w`, đáp án đúng là 10, loss = (w − 10)².

Đang `w = 0` thì loss 100. Thử nhích lên `w = 1`: loss còn 81. Vậy tăng `w` là đúng hướng, và ở gần chỗ đang đứng, loss giảm khoảng 20 cho mỗi đơn vị.

Con số cho biết **hướng và độ dốc** đó gọi là **gradient**, ở đây là −20. Âm nghĩa là tăng `w` thì loss giảm. Máy tính ra gradient bằng công thức, không phải thử từng nhích.

**Bẫy:** Gradient chỉ đúng ngay quanh chỗ đang đứng.

**Minh họa:** Đường cong hình bát, mũi tên dốc.

### 125. Lan ngược
Mạng thật có hơn 400 nghìn số, mỗi số cần một gradient. Xét mạng tí hon hai số: kết quả = `w2 × (w1 × x)`. Với `x = 1`, `w1 = 2`, `w2 = 3` thì ra 6, đáp án là 10, loss 16.

- Nhích `w1` thêm 0,1: ra 6,3, loss còn 13,69.
- Nhích `w2` thêm 0,1: ra 6,2, loss còn 14,44.

Lúc này `w1` ảnh hưởng mạnh hơn. **Backward** tính mức ảnh hưởng đó cho mọi tham số trong một lượt, bằng cách đi ngược từ loss về đầu và dùng lại kết quả của tầng phía sau.

**Bẫy:** Phải xóa gradient cũ trước mỗi batch, nếu không nó cộng dồn.

**Minh họa:** Mũi tên chạy ngược qua các tầng.

### 126. Bước dài hay ngắn
Biết hướng rồi, đi bao xa? Công thức: số mới = số cũ − **learning rate** × gradient.

Từ `w = 0`, gradient −20:

| Learning rate | w mới | Loss mới |
|---|---|---|
| 0,001 | 0,02 | gần 100, hầu như đứng yên |
| 0,1 | 2 | 64 |
| 1 | 20 | 100, nhảy qua đích |

Với 0,1, làm thêm một lần: gradient giờ là −16, `w` thành 3,6, loss còn khoảng 41. Cứ lặp như vậy là tiến dần về 10. Đó chính là “học”.

**Bẫy:** Không có giá trị đúng cho mọi bài.

**Minh họa:** Viên bi trong bát với ba cỡ bước.

### 127. Optimizer
Công thức ở thẻ trước là cách sửa đơn giản nhất, tên **SGD**. Bộ phận làm việc sửa gọi là **optimizer**.

Vấn đề: tham số này cần bước dài, tham số kia cần bước ngắn. **AdamW**, notebook dùng, nhớ các gradient gần đây của từng tham số: hướng ổn định thì đi mạnh dạn hơn, gradient lắc lư thì dè dặt hơn. Learning rate vẫn là núm chỉnh tổng ta phải chọn.

**Bẫy:** Vẫn phải chọn learning rate.

**Minh họa:** Đường đi của hai kiểu trên cùng địa hình.

### 128. Kìm số quá lớn
Mạng có thể giảm loss bằng cách cho vài **trọng số** (tham số được nhân với đầu vào) phình rất to, tức là dựa gần hết vào vài dấu hiệu.

**Weight decay** kéo mọi trọng số về phía 0 một chút ở mỗi lần sửa, ví dụ bớt một phần rất nhỏ của giá trị hiện tại. Trọng số nào thật sự có ích sẽ được gradient đẩy lại; cái không cần thì teo dần.

**Bẫy:** Kéo mạnh quá thì không học nổi.

**Minh họa:** Độ lớn trọng số có và không có.

### 129. Một vòng, rồi nhiều vòng
Giờ ghép đủ. Với mỗi batch:

1. Xóa gradient cũ.
2. Forward: đoán.
3. Tính loss.
4. Backward: tìm gradient.
5. Optimizer sửa tham số.

Giả sử mỗi batch 32 mẫu thì 21.237 mẫu train thành 664 batch, tức một **epoch** sửa tham số 664 lần. Hết epoch, chấm trên validation để biết mạng có khá lên với clip nó không học.

**Bẫy:** Validation chỉ để chấm, không được sửa trọng số từ nó.

**Minh họa:** Vòng tròn năm bước.

### 130. Đổi sang chế độ chấm
Khi chấm, ta muốn câu trả lời ổn định: cùng một clip phải ra cùng kết quả. Nhưng Dropout đang tắt ngẫu nhiên, còn BatchNorm đang tính theo nhóm mẫu hiện tại.

Chế độ **eval** tắt Dropout và cho BatchNorm dùng số thống kê đã tích lũy khi học. Riêng việc **tắt tính gradient** là chuyện khác: chấm thì không sửa gì nên khỏi tính, nhanh và đỡ tốn bộ nhớ. Học tiếp thì chuyển lại chế độ **train**.

**Bẫy:** Đây là hai việc khác nhau, cần làm cả hai.

**Minh họa:** Công tắc hai vị trí.

### 131. Bước ngắn lại khi chững
Lúc đầu bước dài giúp đi nhanh. Gần đích, bước dài lại làm mạng nhảy qua nhảy lại quanh chỗ tốt.

Dấu hiệu là loss validation đứng yên. Notebook chờ 3 epoch không tốt hơn thì **giảm learning rate một nửa**: 0,001 → 0,0005 → 0,00025. Việc giảm tự động này gọi là **scheduler**.

**Bẫy:** Giảm quá sớm làm mạng đứng lại giữa đường.

**Minh họa:** Đường loss, đánh dấu chỗ giảm.

### 132. Biết lúc dừng
Học thêm mãi, loss train vẫn giảm nhưng loss validation bắt đầu đi ngang hoặc tăng: mạng đang học thuộc.

Luật của notebook: mỗi khi loss validation đạt mức thấp mới, lưu một bản mạng (**checkpoint**). Nếu 8 epoch liền không có mức mới thì dừng (**early stopping**).

Trong lần chạy thật, mức tốt nhất ở epoch 13, dừng ở epoch 21, và bản epoch 13 được dùng.

**Bẫy:** Bản ở epoch cuối thường không phải bản tốt nhất.

**Minh họa:** Đường cong có cờ và điểm dừng.

### 133. Nhìn loss hay accuracy
Hai mạng cùng đoán đúng một clip còi xe: một cái dành 90% cho còi xe, cái kia 40%. **Accuracy** coi hai mạng như nhau; **loss** thấy mạng đầu tốt hơn (0,11 so với 0,92).

Vì loss thay đổi mịn hơn, notebook dùng loss validation để chọn bản tốt nhất, giảm learning rate và dừng.

Mạng đã biết cách học. Nhưng nó học tốt chưa, và còn chỉnh được gì?

**Bẫy:** Hai thước có thể chọn hai epoch khác nhau; phải nói rõ dùng thước nào.

**Minh họa:** Hai đường trên cùng trục.



## Bước 12. Khám bệnh và chỉnh

### 134. Hai đường kể chuyện
Sau khi học, vẽ loss của train và validation qua từng epoch. Ba dáng hay gặp:

- Cả hai còn đi xuống: chưa học xong.
- Train xuống tiếp, validation đứng hoặc đi lên: học thuộc.
- Cả hai cao và phẳng: chưa học được.

**Bẫy:** Đường validation vốn nhấp nhô; một epoch xấu chưa phải bệnh.

**Minh họa:** Ba cặp đường, người học chọn tên bệnh.

### 135. Chữa học thuộc
Mạng đạt train rất cao mà validation kém: nó đang nhớ bài. Có nhiều cách kìm, gọi chung là **regularization**:

| Cách | Ý |
|---|---|
| Thêm dữ liệu | khó nhớ hết hơn |
| Augment | mỗi lần thấy hơi khác |
| Tăng dropout | không ỷ vào một chỗ |
| Tăng weight decay | không cho số phình to |
| Mạng nhỏ hơn | ít chỗ để nhớ |
| Dừng sớm | chưa kịp thuộc |

Đổi **một thứ**, train lại, so với bản cũ trên validation.

**Bẫy:** Đổi nhiều thứ cùng lúc thì không biết cái nào có tác dụng.

**Minh họa:** Bảng triệu chứng và hướng xử lý.

### 136. Chữa chưa học được
Cả train lẫn validation đều kém: mạng chưa nắm được quy luật. Kiểm tra theo thứ tự từ rẻ đến đắt:

1. Dữ liệu đúng chưa? Mở vài ảnh và nhãn ra xem. Nhãn lệch một vị trí cũng gây triệu chứng này.
2. Learning rate quá lớn hay quá nhỏ?
3. Học đủ lâu chưa?
4. Đang kìm quá mạnh không (dropout, weight decay)?
5. Sau cùng mới tăng mạng hoặc đổi đặc trưng.

**Bẫy:** Đừng vội tăng mạng khi lỗi nằm ở dữ liệu.

**Minh họa:** Danh sách kiểm tra theo thứ tự.

### 137. Thử từng núm
Có những con số mạng không tự học được mà ta phải chọn trước: learning rate, số kênh, dropout. Chúng là **siêu tham số**. Chọn bằng cách thử rồi so trên validation.

Notebook thử đúng một thứ, learning rate, giữ nguyên phần còn lại, mỗi mức tối đa 20 epoch:

| Learning rate | Nhận xét chung |
|---|---|
| 0,0003 | bước ngắn, học chậm |
| 0,001 | **được chọn**, loss validation thấp nhất (khoảng 0,755) |
| 0,003 | bước dài hơn |

**Bẫy:** Mức nhỏ có thể thiệt vì 20 epoch chưa đủ để học xong.

**Minh họa:** Ba đường loss chồng nhau.

### 138. Thử nhiều núm cùng lúc
Muốn chỉnh ba núm, mỗi núm ba giá trị?

- **Grid search** thử mọi tổ hợp: 3 × 3 × 3 = **27 lần train**. Nếu mỗi lần 15 phút thì gần 7 giờ.
- **Random search** bốc ngẫu nhiên, ví dụ 10 tổ hợp. Khi chỉ vài núm thật sự quan trọng, cách này thường thử được nhiều giá trị khác nhau của núm đó hơn.

Notebook chỉ chỉnh một núm để tiết kiệm. Cách làm đã chốt, giờ train bản chính thức.

**Bẫy:** Thử càng nhiều trên một validation, càng dần quen đề thi thử.

**Minh họa:** Lưới chấm đều cạnh chấm ngẫu nhiên.

## Bước 13. Bản chính thức và ngày thi

### 139. Train bản chính thức
Lúc thử learning rate, mỗi lần chỉ chạy ngắn để so. Giờ đã chọn 0,001, train lại **từ đầu** cho tử tế, tối đa 50 epoch.

Mạng không chạy hết 50. Sau epoch 13, loss validation không còn lập đáy mới; đủ 8 epoch chờ thì dừng ở **epoch 21**. Bản được giữ lại là bản ở **epoch 13**.

Đây là mạng sẽ đem đi thi.

**Bẫy:** Cho phép 50 không có nghĩa phải chạy đủ 50.

**Minh họa:** Dòng thời gian 21 epoch, cờ ở 13.

### 140. Mở đề thi
Suốt từ đầu, ngăn 10 nằm yên: không dùng để học, không dùng để chọn learning rate, không dùng để quyết định dừng. Giờ mới mở, **837 clip**.

Kết quả: đúng **75,75%**, khoảng 634 clip. So với mốc:

| Cách | Test |
|---|---|
| Đoán bừa | khoảng 10% |
| Random Forest | 71,80% |
| CNN | 75,75% |

CNN hơn mốc đơn giản khoảng 4 điểm. Có hơn, nhưng không cách biệt như nhiều người hình dung.

**Bẫy:** Thấy điểm rồi quay lại chỉnh thì đề thi hết giá trị.

**Minh họa:** Phong bì được mở; cột CNN thêm vào cạnh hai baseline.

## Bước 14. Augmentation có giúp không

### 141. Bật tắt từng thứ
Ta đã bỏ công làm ba kiểu augmentation. Chúng có giúp thật không, hay chỉ tốn thời gian?

Cách trả lời: giữ nguyên mọi thứ, chỉ bật hoặc tắt từng phép, rồi so. Gọi là **ablation study**, giống bỏ lần lượt từng gia vị để biết vị nào làm món ngon.

| Cấu hình | Stretch | Pitch | Che ảnh |
|---|---|---|---|
| 1 | tắt | tắt | tắt |
| 2 | tắt | tắt | bật |
| 3 | bật | tắt | tắt |
| 4 | tắt | bật | tắt |
| 5 | bật | bật | bật |

**Bẫy:** Các điều kiện khác phải giống nhau.

**Minh họa:** Ba công tắc augmentation.

### 142. Kết quả bất ngờ
| Cấu hình | Test |
|---|---|
| Không augment | 75,75% |
| Chỉ SpecAugment | 72,28% |
| Chỉ time stretch | 72,76% |
| Chỉ pitch shift | 73,60% |
| Cả ba | 75,75% |

Cả ba cộng lại **không hơn** không làm gì. Từng cái riêng còn thấp hơn.

**Bẫy:** Đừng viết “augmentation làm tăng độ chính xác” từ bảng này.

**Minh họa:** Năm cột cùng trục bắt đầu từ 0.

### 143. Tính cả cái giá

| | Không augment | Cả ba |
|---|---|---|
| Mẫu mỗi epoch | 7.079 | 21.237 |
| Số epoch đã chạy | 42 | 21 |
| Tổng lượt mẫu | khoảng 297 nghìn | khoảng 446 nghìn |

Bản có augment dừng sớm hơn một nửa số epoch nhưng vẫn xử lý nhiều hơn khoảng 1,5 lần, mà điểm không đổi.

**Bẫy:** So số epoch khi mỗi epoch dài khác nhau là so sai. Notebook không ghi thời gian bản không augment.

**Minh họa:** Hai thanh tổng lượt mẫu.

### 144. Chưa kết luận được gì chắc
Có thể bạn muốn kết luận “augmentation vô dụng”. Cũng chưa được. Mỗi cấu hình chỉ chạy **một lần**, với một seed, thi trên một ngăn.

Chỉ cần đổi seed, điểm đã có thể xê dịch vài phần trăm. Nên chênh 2–3 điểm giữa hai cấu hình có thể là may rủi.

Câu nói đúng mức: “trong lần chạy này, augmentation không làm test accuracy tăng”. Muốn chắc hơn phải chạy nhiều seed, nhiều ngăn rồi xem trung bình và độ dao động.

**Bẫy:** Không dùng điểm test của năm cấu hình để chọn mạng.

**Minh họa:** Cột có thanh dao động, ghi rõ là minh họa.

### 145. Đường học của bản không augment
Vẽ loss theo epoch của bản không augment: nó chạy tới epoch 42. Loss train tiếp tục xuống rất sâu, còn loss validation đi ngang từ lâu.

Khoảng cách giữa hai đường rộng dần: mạng đang nhớ kỹ bài cũ mà không giỏi thêm trên clip mới. Dù vậy điểm test của nó vẫn bằng bản đủ augment.

Hai bản cùng 75,75% chưa chắc sai ở cùng chỗ. Muốn biết phải soi từng lớp.

**Bẫy:** Loss train thấp không phải thành tích.

**Minh họa:** Đường cong của hai bản cạnh nhau.

## Bước 15. Sai ở đâu

### 146. Tách con số 75,75
Mạng đạt 75,75%. Nghĩa là trong 837 clip test, khoảng 634 đúng và 203 sai. Nhưng 203 clip sai đó nằm ở đâu? Có thể rải đều, cũng có thể dồn vào một hai lớp.

Khác biệt này rất quan trọng: nếu bạn làm hệ thống phát hiện còi hụ mà phần sai dồn đúng vào còi hụ, thì 75% chẳng an ủi được gì.

Nên ta soi từng lớp bằng hai câu hỏi: **mạng hô tên lớp này có đáng tin không**, và **mạng có tìm ra đủ không**. Lấy còi xe làm ví dụ.

**Bẫy:** Hai mạng cùng điểm có thể sai ở chỗ rất khác nhau.

**Minh họa:** Con số bấm vào tách thành mười lớp.

### 147. Precision: hô có chuẩn không
Câu hỏi thứ nhất: khi mạng nói “còi xe”, nên tin đến đâu?

Đếm mọi lần mạng nói “còi xe” trên tập test: **23 lần**. Kiểm lại thì cả 23 clip đúng là còi xe.

**Precision** = số lần hô đúng / số lần hô = 23 / 23 = **100%**.

Nghe tuyệt vời. Nhưng một mạng rất dè dặt, chỉ hô “còi xe” đúng một lần cho clip rõ nhất, cũng đạt 100%. Vậy còn phải hỏi nó bỏ sót bao nhiêu.

**Bẫy:** Precision cao vẫn có thể bỏ sót nhiều.

**Minh họa:** 23 lần hô, tất cả xanh.

### 148. Recall: tìm có đủ không
Câu hỏi thứ hai đi từ phía đáp án: trong test có **33 clip còi xe thật**, mạng nhận ra được mấy?

Nó nhận ra 23, còn 10 clip bị gọi thành tên khác.

**Recall** = số tìm đúng / số có thật = 23 / 33 ≈ **70%**.

Ghép hai thẻ: còi xe “đã hô là đúng, nhưng im lặng với gần một phần ba”. Hệ thống báo cháy cần recall cao, thà báo nhầm còn hơn bỏ sót. Bộ lọc thư rác cần precision cao, không muốn vứt nhầm thư quan trọng.

**Bẫy:** Precision chia cho số lần mạng hô; recall chia cho số clip thật có.

**Minh họa:** 33 clip, 10 cái mờ đi.

### 149. F1 và support
Hai con số khó so giữa các lớp. **F1** gộp lại theo công thức 2 × P × R / (P + R).

Còi xe: 2 × 1,00 × 0,70 / 1,70 ≈ **0,82**.

F1 nghiêng về số thấp hơn: precision 100% mà recall 10% thì F1 chỉ khoảng 0,18, không phải 0,55 như khi lấy trung bình.

Đi kèm là **support**, số clip thật của lớp, còi xe là 33. Nó cho biết con số dựa trên bao nhiêu mẫu: với 33 clip, sai thêm một clip đã làm recall đổi khoảng 3 điểm.

**Bẫy:** Support nhỏ thì sai vài clip đã đổi điểm nhiều.

**Minh họa:** Bảng báo cáo mười lớp.

### 150. Gộp mười lớp
Muốn một con số F1 cho cả mười lớp, có hai cách gộp. Thử với hai lớp giả định:

| Lớp | F1 | Số clip |
|---|---|---|
| A | 1,0 | 10 |
| B | 0,5 | 90 |

**Macro** coi hai lớp ngang nhau: (1,0 + 0,5) / 2 = **0,75**.

**Weighted** tính theo số clip: (1,0 × 10 + 0,5 × 90) / 100 = **0,55**.

Trong notebook hai số gần nhau, macro khoảng 0,77 và weighted khoảng 0,76.

**Bẫy:** Đưa điểm F1 phải nói là loại nào.

**Minh họa:** Hai cách cộng trên cùng bảng.

### 151. Ít mẫu chưa chắc tệ
Ở Bước 2 ta đã lo: còi xe và tiếng súng ít clip, chắc sẽ kém. Giờ đối chiếu:

| Lớp | Clip test | Recall |
|---|---|---|
| Tiếng súng | 32 | 100% |
| Còi xe | 33 | khoảng 70% |
| Máy lạnh | 100 | 56% |

Tiếng súng ít mà tìm đủ; máy lạnh nhiều mà sót gần một nửa. Một cách giải thích hợp lý (chưa được kiểm chứng) là tiếng súng ngắn, gắt, hiện rõ thành vạch dọc; còn tiếng ù đều thì giống nhiều tiếng ù khác.

**Bẫy:** Đây là một lần chạy trên một ngăn.

**Minh họa:** Cột recall cạnh cột support.

### 152. Ma trận nhầm lẫn
Recall cho biết máy lạnh bị sót 44 clip, nhưng chưa cho biết chúng **bị gọi thành gì**. Kẻ bảng: hàng là lớp thật, cột là lớp mạng đoán. Đó là **ma trận nhầm lẫn**.

Ví dụ rút gọn hai lớp:

| Thật \ Đoán | chó | còi |
|---|---|---|
| chó | 8 | 2 |
| còi | 3 | 7 |

Đường chéo (8 và 7) là đúng. Số 3 là còi bị gọi thành chó. Chia mỗi hàng cho tổng hàng thành phần trăm gọi là **chuẩn hóa theo hàng**; khi đó đường chéo chính là recall.

**Bẫy:** Chuẩn hóa xong không còn thấy lớp nào ít clip.

**Minh họa:** Ma trận, bấm ô để nghe clip nhầm.

### 153. Ba cặp hay nhầm
Nhìn ma trận thật 10 × 10 và tìm các ô ngoài đường chéo có số lớn nhất:

| Thật | Bị đoán thành | Số clip |
|---|---|---|
| Máy lạnh | Động cơ nổ không tải | 21 |
| Còi hụ | Trẻ con chơi | 19 |
| Động cơ nổ không tải | Máy lạnh | 17 |

Cặp máy lạnh và động cơ nhầm cả hai chiều: tai người cũng thấy hai tiếng ù này giống. Cặp còi hụ và trẻ con thì đáng tò mò hơn, cần nghe lại mới hiểu.

**Bẫy:** A nhầm thành B không có nghĩa B cũng nhầm thành A nhiều như vậy.

**Minh họa:** Nghe và nhìn từng cặp.

### 154. Nghe lại rồi mới sửa
Bảng số chỉ ra chỗ đau, không nói vì sao. Mở từng clip sai và hỏi:

- Người nghe có nhận ra không? Nếu không, có lẽ khó từ dữ liệu.
- Nhãn có đúng không?
- Tiếng cần nhận có bị tiếng khác lấn không?
- Ảnh phổ có khác gì các clip đúng?

Mỗi câu trả lời gợi một hướng: sửa nhãn, thêm dữ liệu loại khó, đổi đặc trưng hoặc đổi mạng. Đổi một thứ, rồi đo lại.

**Bẫy:** Sửa theo lỗi trên test là dùng test để chọn. Khi còn cải tiến, phân tích trên validation.

**Minh họa:** Một mẫu sai có ảnh, nút nghe, nhãn thật, nhãn đoán.

## Bước 16. Gặp một file mới

### 155. Đi đúng dây chuyền cũ
Học và chấm xong, giờ dùng thật: bạn tự ghi một tiếng còi ngoài đường, file stereo, 44100, dài 3 giây.

Mạng chỉ quen một dạng đầu vào, nên file phải đi đúng dây chuyền cũ:

1. Resample về 22050.
2. Gộp mono.
3. Đệm thêm 1 giây cho đủ 4 giây.
4. Tính Log-Mel với đúng tham số cũ.
5. Z-score.
6. Đưa vào mạng ở chế độ eval.

Ảnh ra phải là 1 × 128 × 173 như lúc học.

**Bẫy:** Lệch một bước không báo lỗi, chỉ cho kết quả sai.

**Minh họa:** Hai dây chuyền giống hệt.

### 156. Ba đáp án đầu
Mạng trả 10 điểm; softmax đổi thành phần trăm; xếp từ cao xuống, lấy ba lớp đầu. Một clip còi xe trong notebook:

| Lớp | Phần |
|---|---|
| Còi xe | 51% |
| Khoan | 20% |
| Chó sủa | 15% |

Lớp đầu đúng. Nhưng chỉ một nửa dành cho nó, nên nên hiểu là “nghiêng về còi xe” hơn là “chắc chắn còi xe”. Hiện ba dòng giúp người dùng thấy mức phân vân, điều mà một cái tên đơn độc che mất.

**Bẫy:** 51% chưa chắc nghĩa là những lần như vậy đúng 51%.

**Minh họa:** Ba thanh kèm nút nghe.

### 157. File dài hơn 4 giây
Mạng chỉ nhận đúng 4 giây. File 10 giây thì cắt thành cửa sổ: 0–4, 4–8, và 8–10 (đệm thêm 2 giây). Mỗi cửa sổ cho một kết quả.

Gộp thế nào tùy câu hỏi:

- “Cả file chủ yếu là tiếng gì?” → lấy trung bình phần trăm.
- “Có còi hụ ở đâu không?” → xem cửa sổ nào cho còi hụ cao nhất.

Cho các cửa sổ gối lên nhau giúp tiếng nằm ở mép không bị cắt đôi.

**Bẫy:** Trung bình có thể làm chìm một tiếng rất ngắn.

**Minh họa:** Cửa sổ trượt, mỗi cửa sổ một nhãn.

### 158. Tiếng lạ
Đưa tiếng mèo kêu vào. Mạng không biết nói “tôi không biết”: softmax luôn chia đủ 100% cho 10 lớp.

Cách đỡ đơn giản là đặt **ngưỡng**: nếu lớp cao nhất dưới, chẳng hạn, 60% thì trả “không chắc”. Với ngưỡng này, clip còi xe 51% ở trên cũng bị từ chối: ngưỡng cao thì ít hô bậy hơn nhưng bỏ nhiều hơn.

Cách khác là thu thêm một lớp “tiếng khác” rồi train lại.

**Bẫy:** Mạng có thể rất tự tin với tiếng nó chưa từng nghe.

**Minh họa:** Thanh kéo ngưỡng.

## Bước 17. Nhìn lại

### 159. Đã đi qua những gì
Quay lại câu hỏi đầu chặng: làm sao máy nghe ra tiếng chó sủa?

Micro biến rung động thành dãy số. Dãy số được cắt khung, tách tần số, thành ảnh Log-Mel. CNN học từ hàng nghìn ảnh có nhãn, rồi cho điểm mười lớp.

| Cách | Test |
|---|---|
| SVM | 69,06% |
| Random Forest | 71,80% |
| CNN không augment | 75,75% |
| CNN đủ augment | 75,75% |

Hãy thử tự kể lại đường đi này bằng lời của mình. Kể trôi chảy được nghĩa là bạn đã hiểu bài.

**Bẫy:** Điều kiện của bốn cách không hoàn toàn giống nhau.

**Minh họa:** Bản đồ năm chặng kèm bảng.

### 160. Điều chưa chắc
Một báo cáo tốt nói cả điều chưa chắc. Nếu bị hỏi, đây là những chỗ cần nêu:

- Chỉ thi trên một ngăn, một seed: chưa biết điểm dao động bao nhiêu.
- Chỉ chỉnh learning rate, ba giá trị.
- Learning rate được chọn trên dữ liệu có augment rồi dùng cả cho bản không augment.
- Mỗi clip chỉ có một bản cho mỗi phép augment.
- Baseline không cùng điều kiện với CNN.

**Bẫy:** Nói rõ giới hạn làm kết luận đáng tin hơn, không phải tự chê.

**Minh họa:** Mỗi giới hạn nối về bước liên quan.

### 161. Nếu làm tiếp
Mỗi giới hạn gợi một việc làm tiếp:

| Câu hỏi còn mở | Việc làm |
|---|---|
| Điểm ổn định không? | Chạy đủ 10 fold, vài seed |
| Augmentation có ích không? | Lặp lại ablation nhiều lần, ghi thời gian |
| Ít dữ liệu quá? | Thử transfer learning |
| Vì sao lẫn máy lạnh và động cơ? | Nghe lại mẫu sai, thử đặc trưng khác |

Mỗi lần đổi một thứ, ghi lại kết quả. Đó cũng là cách notebook này được dựng nên.

**Bẫy:** Đổi tất cả một lúc thì không học được gì từ kết quả.

**Minh họa:** Bản đồ có các nhánh thử tiếp.

