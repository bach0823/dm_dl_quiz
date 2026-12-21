---
name: ipynb-quiz-capacitor-apk
description: >-
  Quy trình & checklist xây dựng Web App / PWA học thuộc InputCell từ file .ipynb và đóng gói
  thành APK Android qua Capacitor (Vite + React) trên Windows: phủ toàn bộ cell dài, lưu tiến độ
  IndexedDB, Service Worker Network-First, fix file picker SAF, Edge-to-Edge WindowInsets và build Gradle APK.
---

# `.ipynb` Quiz App & Capacitor Android APK

Tài liệu tổng hợp các quy tắc kỹ thuật và quy trình build cho ứng dụng trắc nghiệm học thuộc `inputcell` từ Jupyter Notebook (`.ipynb`) chạy trên cả Web/PWA và Android APK (Capacitor).

## 1. Sinh câu hỏi trắc nghiệm để học thuộc `inputcell`
- **Phủ toàn bộ nội dung cell dài (`coverMode: 'full'`):** Không cắt giảm số block khi cell có nhiều đoạn; chia nối tiếp theo `def`/`class`/`# comment`/dòng trống/độ dài (~9–13 dòng/đoạn) và sinh câu hỏi cho **tất cả các đoạn**, gắn nhãn `Đoạn X/Y (Dòng A–B)`.
- **Không lọc bỏ `import` / `print` / dữ liệu ở chế độ mặc định:** Khi mục tiêu là học thuộc toàn bộ `inputcell`, giữ lại cả dòng `import`, `print`, dict/list; chỉ tách riêng chế độ `core` làm tùy chọn phụ.
- **Lưu tiến độ & nhảy cóc:** Tự động lưu `InProgressSession` (`questions`, `currentIdx`, `answersById`) sau mỗi lần chuyển câu/chọn đáp án; cung cấp lưới nhảy cóc `1..N`, nút `Câu trước`, `Bỏ qua` và xác nhận 2 chạm khi nộp bài chưa trả lời hết.

## 2. Tương thích Web/PWA & Android WebView
- **Lưu trữ (`IndexedDB`):** Dùng `IndexedDB` thay vì `localStorage` để tránh giới hạn ~5 MB khi lưu nhiều notebook và phiên làm dở trong APK WebView.
- **Đường dẫn tương đối:** Đặt `base: './'` trong `vite.config.ts`; mọi tham chiếu trong `index.html` và `fetch(...)` dùng `./...`.
- **Service Worker (`public/sw.js` & `src/main.tsx`):**
  - Dùng **Network-First** cho HTML/navigation (`navigate`, `/`, `*.html`) để tránh lỗi MIME `text/html` sau khi rebuild đổi hash JS/CSS.
  - Chỉ đăng ký `./sw.js` khi `!Capacitor.isNativePlatform()` và `protocol` là `http:`/`https:`.
  - **Bẫy Service Worker fallback cache khi không có server preview:** vì `public/sw.js` bắt lỗi mạng `.catch(() => caches.match(...))`, nếu chưa chạy `npm run preview -- --port 4173 --strictPort --host 127.0.0.1` thì mở `http://localhost:4173/` vẫn hiển thị **bundle cũ từ cache** mà không báo lỗi console. Sau mỗi lần `npm run build` để kiểm tra web cục bộ, đảm bảo server preview đang chạy và đối chiếu tên file `./assets/index-*.js` thực tế trình duyệt tải về khớp với `dist/index.html`.
- **File Picker `.ipynb` trên Android:** Android SAF không lọc theo đuôi `.ipynb`. Dùng `<label>` bọc `<input type="file" accept="*/*">` (ẩn bằng `opacity: 0; position: absolute`, không dùng `display: none` hay `accept=".ipynb"`), rồi kiểm tra đuôi `.ipynb` trong JS.
- **Edge-to-Edge trên Android 15+ (SDK 35–37):** Trong `android/.../MainActivity.java`, gắn `ViewCompat.setOnApplyWindowInsetsListener` lên `android.R.id.content` cho `WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()` để WebView không bị đẩy lên thanh trạng thái hoặc tai thỏ. Không đặt `scrollbar-gutter: stable` trong CSS mobile.
- **UX Lộ trình mặc định (ít lựa chọn) & Tối giản `Tra cứu & Tự do`:** Màn hình chính mở thẳng vào Lộ trình từng chặng với 1 nút CTA chính (`Bắt đầu học ngay` / `Học tiếp Bước X/Y`); tách chế độ tự do vào tab phụ `Tra cứu & Tự do` và gom gọn thành **2 mục chính** thay vì 4 tab + thanh lọc hiện thường trực: (1) `Thực chiến Notebook` (mở mặc định bảng 60 cell chú thích và **ẩn** bộ dropdown lọc quiz); (2) `Kho Từ khóa & Câu hỏi` (kèm thanh tìm kiếm tức thì theo từ khóa/cú pháp/code + nút chuyển `Từ khóa` / `Trắc nghiệm` / `Điền khuyết`), vẫn giữ nguyên hash route `#/sandbox/<mode>` để không vỡ điều hướng. Gộp các cụm cấp độ quá nhỏ (`< 4` mục) để tránh bài lẻ 1–3 bước.
- **Lọc lộ trình 3 chế độ (`Đầy đủ` / `NB 1 only` / `NB 2 only`):** lưu `roadmapScope: 'all' | 'income_prediction' | 'urbansound8k'` trong `PathProgressState` (`IndexedDB`, mặc định `'all'`). Khi lọc ẩn/hiện chặng và bài, giữ nguyên `lessonId` để không mất `completedLessonIds` lúc chuyển chế độ và tính lại `Module Quiz` + `Spiral Review` chỉ trên các chặng/bài đang hiển thị.
- **Trình học tập trung (`LessonPlayer`):**
  - Đặt thanh mũi tên **`← Bước trước` / `Bước tiếp →` ngay dưới top bar** và **sticky footer** (`sticky bottom-0`) cho nút hành động chính (`Kiểm tra` / `Tiếp tục` / `Đã hiểu, tiếp tục`).
  - **Word wrap & tô màu cú pháp:** Bật `min-w-0 flex-1 whitespace-pre-wrap break-words` + tô màu cú pháp Python nhẹ bằng regex (không cần thư viện ngoài) trên mọi khối code và chữ ký hàm.
  - **Điền khuyết `multi-blank` inline (2 chế độ) & tránh cắt chữ trên Tailwind:** hỗ trợ cả **`token-bank` click-to-fill** (bấm chip thả vào ô đang chọn, tự nhảy ô kế tiếp, luôn xáo trộn `choices` bằng `shuffleDeterministic`) lẫn **`free-typing`** (ô `<input>` inline trong dòng code `___BLANK___`, `Enter` nộp), chấm và tô xanh/hồng **độc lập từng ô**. Vì Tailwind dùng `box-sizing: border-box`, với `<input>` có `px-2 border` luôn đặt `width: calc(${Math.max(4, val.length)}ch + 1.75rem)` để cộng bù padding/viền (tránh cắt ký tự cuối trên di động).
  - **Dạng `reorder`, `multi_select`, `walkthrough` & badge `Module Quiz`:**
    - `reorder`: dùng **kéo-thả trực tiếp trong 1 khung** bằng Pointer Events (`setPointerCapture`, `touchAction: 'none'`, `GripVertical`) + hỗ trợ phím `ArrowUp`/`ArrowDown`. Chụp tọa độ khung và các dòng **1 lần duy nhất ở `onPointerDown`** (`dragSnapshotRef`), kẹp `deltaY` trong `[minDelta, maxDelta]` của khung `overflow-hidden`, dịch chuyển các dòng khác bằng `translateY(±rowStep)` và chỉ commit `moveRow` ở `onPointerUp` (tuyệt đối không mutate mảng và đọc lại `getBoundingClientRect()` giữa `onPointerMove`), giữ tô màu cú pháp và xáo trộn thứ tự ban đầu khác đáp án.
    - `multi_select`: hiển thị checkbox + nhãn **"Chọn tất cả đáp án đúng" (KHÔNG lộ số lượng cần chọn)**, tách rõ trạng thái **đáp án đúng bị bỏ sót (`isMissedMulti`)** bằng viền nét đứt vàng + nhãn `Còn thiếu` thay vì tô xanh lá + `CheckCircle2` giống ô đã chọn đúng; đồng bộ trên cả `LessonPlayer` và `McqQuizView`, lưu tương thích ngược với schema `IndexedDB` hiện có.
    - `walkthrough` trong `LessonPlayer`: hiển thị khối `CodeBlock` liền mạch toàn đoạn ở đầu thẻ; nếu `notebookId === 'general'`, đổi nhãn sang `Tổng hợp code vừa học` và ẩn `Cell #...`.
    - `Module Quiz`: gắn badge rõ trên `RoadmapView` cho bài tổng kết cuối mỗi chặng, và **tách `question.id` theo scope riêng (`mq:...` / `spiral:...`)** cho mọi câu tái sử dụng sang `Module Quiz` hoặc câu ôn chèn cuối bài vì `LessonPlayer` và `IndexedDB` khóa đáp án trực tiếp theo `question.id`.
  - **Modal đường tắt Cell tại chỗ:** nối nút shortcut trong `LessonPlayer` tới cả walkthrough biên soạn lẫn bảng cell chú thích đầy đủ (kiểm tra lệch chỉ số `cellIndex` 0-based vs `cell` 1-based). Đặt `useEffect` bắt phím `Escape` **trước** mọi early `return` để tuân thủ React Rules of Hooks.
  - **Điều hướng màn hình đọc Cell dài & reset bước:** đặt thanh dính đáy **`← Cell trước` / `k/N` / `Cell tiếp →`** kèm `window.scrollTo({ top: 0, behavior: 'smooth' })`. Khi chuyển bước `Bước trước` / `Bước tiếp` trong `LessonPlayer`, gọi hàm xóa đáp án đã lưu của bước đích nếu UX yêu cầu làm lại sạch.
  - Cuối mỗi bài cung cấp nút **ôn lại riêng các câu làm sai**, bảng tổng hợp lỗi và nút **mở nhanh Cell gốc** sau khi kiểm tra đáp án.
- **Light / Dark Mode (Tailwind v4):** khai báo `@custom-variant dark (&:where(.dark, .dark *));` trong `src/index.css`; đặt script đồng bộ `localStorage` / `prefers-color-scheme` ngay trong `<head>` của `index.html` để tránh chớp sáng khi mở app. Khi dùng rule thích ứng `html.dark .<utility>:not([class*="dark:..."])`, đặt **ngoài `@layer base`** (sau `@layer utilities`) trên nền Zinc trung tính (`#09090b` / `#18181b` / `#27272a`) + sắc độ nhẹ `10–14%` cho hộp trạng thái và bao gồm đủ các biến thể opacity/disabled (`bg-indigo-50/40`, `border-indigo-100`, `disabled:bg-slate-300`).
- **Điều hướng Web & nút Back Android (không cần cài `@capacitor/app`):** Đồng bộ URL hash (`#/`, `#/lesson/<id>`, `#/sandbox/<mode>`) + `popstate` trên Web; trong `MainActivity.java`, đăng ký `OnBackPressedCallback` gọi `window.__handleAppBack()` theo thứ tự: đóng modal → thoát bài học về lộ trình → quay từ tab tự do về lộ trình → trả `false` để thoát app ở màn hình gốc.

## 3. Quy trình build & cài đè `.apk` trên Windows (PowerShell)
Đảm bảo `android/local.properties` chứa `sdk.dir=C\:\\Users\\<USER>\\AppData\\Local\\Android\\Sdk` và dùng JBR của Android Studio cho Gradle:

```powershell
npm run build
npx cap sync android
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
Push-Location android; .\gradlew assembleDebug; Pop-Location
```

Cài đè lên điện thoại qua USB (giữ nguyên dữ liệu `IndexedDB` nếu cùng `applicationId` và debug keystore):
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" install -r "android\app\build\outputs\apk\debug\app-debug.apk"
```

- Không giả định `adb` có sẵn trong `PATH`; luôn kiểm tra thiết bị và cài qua `& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"`. Khi chạy Python inline từ PowerShell có nhiều dấu nháy, ưu tiên here-string `@' ... '@ | python -`.
