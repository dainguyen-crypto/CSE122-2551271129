# CSE122 — Bài tập Thực hành Thiết kế Web (`2551271129`)

Kho lưu trữ các bài thực hành học phần **CSE122 — Thiết kế Web**, được triển khai theo hướng tách biệt rõ HTML5 ngữ nghĩa, CSS3 hiện đại và JavaScript ES6+ thuần, kèm tài liệu hướng dẫn và ảnh minh họa cho từng bài tập.

## Cấu trúc thư mục

```text
CSE122-2551271129/
├── .gitignore          # Loại trừ các file tạm của hệ điều hành, node_modules và trình soạn thảo
├── package.json        # Cấu hình script chạy máy chủ tĩnh (start / serve)
├── README.md           # Tài liệu tổng quan repository
├── docs/
│   └── screenshots/    # Ảnh chụp giao diện minh họa cho ex01–ex15
├── ex01/               # Bài 01 - Trang thơ Bốn mùa
├── ex02/               # Bài 02 - Quảng cáo tour du lịch Trung Hoa
├── ex03/               # Bài 03 - Giới thiệu Vịnh Hạ Long
├── ex04/               # Bài 04 - Đà Nẵng — Thành phố đáng sống
├── ex05/               # Bài 05 - Công ty Hoa tươi Nhân Ái
├── ex06/               # Bài 06 - Các món ngon Hà Nội
├── ex07/               # Bài 07 - Chương trình khuyến mãi Double Rich
├── ex08/               # Bài 08 - Trang chuyên mục "Ai? Cái gì? Ở đâu? ..."
├── ex09/               # Bài 09 - Trang Hồ sơ cá nhân (CV Online)
├── ex10/               # Bài 10 - Biểu mẫu liên hệ (HTML5 Form)
├── ex11/               # Bài 11 - Thư viện ảnh Việt Nam
├── ex12/               # Bài 12 - Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
├── ex13/               # Bài 13 - Đồng hồ số điện tử thời gian thực (setInterval)
├── ex14/               # Bài 14 - Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam
└── ex15/               # Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
```

Mỗi thư mục `exXX/` đều có cấu trúc chuẩn gồm `index.html`, `README.md`, `css/style.css`, kèm `images/` (nếu bài sử dụng hình ảnh) và `js/script.js` (nếu bài có xử lý tương tác JavaScript).

## Danh sách bài tập

| STT | Thư mục | Tên bài tập | Công nghệ | Tài liệu chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 01 | [`ex01/`](./ex01/index.html) | Trang thơ Bốn mùa | HTML5, CSS3 | [README.md](./ex01/README.md) |
| 02 | [`ex02/`](./ex02/index.html) | Quảng cáo tour du lịch Trung Hoa | HTML5, CSS3 | [README.md](./ex02/README.md) |
| 03 | [`ex03/`](./ex03/index.html) | Giới thiệu Vịnh Hạ Long | HTML5, CSS3 | [README.md](./ex03/README.md) |
| 04 | [`ex04/`](./ex04/index.html) | Đà Nẵng — Thành phố đáng sống | HTML5, CSS3 | [README.md](./ex04/README.md) |
| 05 | [`ex05/`](./ex05/index.html) | Công ty Hoa tươi Nhân Ái | HTML5, CSS3 | [README.md](./ex05/README.md) |
| 06 | [`ex06/`](./ex06/index.html) | Các món ngon Hà Nội | HTML5, CSS3 | [README.md](./ex06/README.md) |
| 07 | [`ex07/`](./ex07/index.html) | Chương trình khuyến mãi Double Rich | HTML5, CSS3 | [README.md](./ex07/README.md) |
| 08 | [`ex08/`](./ex08/index.html) | Trang chuyên mục "Ai? Cái gì? Ở đâu? ..." | HTML5, CSS3 | [README.md](./ex08/README.md) |
| 09 | [`ex09/`](./ex09/index.html) | Trang Hồ sơ cá nhân (CV Online) | HTML5, CSS3 | [README.md](./ex09/README.md) |
| 10 | [`ex10/`](./ex10/index.html) | Biểu mẫu liên hệ (HTML5 Form) | HTML5, CSS3 | [README.md](./ex10/README.md) |
| 11 | [`ex11/`](./ex11/index.html) | Thư viện ảnh Việt Nam (`figure` / `figcaption`) | HTML5, CSS3 | [README.md](./ex11/README.md) |
| 12 | [`ex12/`](./ex12/index.html) | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | HTML5, CSS3, JS ES6+ | [README.md](./ex12/README.md) |
| 13 | [`ex13/`](./ex13/index.html) | Đồng hồ số điện tử thời gian thực (`setInterval`) | HTML5, CSS3, JS | [README.md](./ex13/README.md) |
| 14 | [`ex14/`](./ex14/index.html) | Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam | HTML5, CSS3, JS | [README.md](./ex14/README.md) |
| 15 | [`ex15/`](./ex15/index.html) | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | HTML5, CSS3, JS ES6+ | [README.md](./ex15/README.md) |

## Công nghệ & Quy chuẩn thực hiện

- **HTML5**: Tổ chức tài liệu chuẩn ngữ nghĩa (`<main>`, `<header>`, `<nav>`, `<article>`, `<section>`, `<figure>`), gắn `label`, `alt` và `width`/`height` đầy đủ cho biểu mẫu và hình ảnh.
- **CSS3**: Tách riêng trong `css/style.css`, sử dụng biến `:root`, Flexbox, CSS Grid, pseudo-elements (`::first-letter`, `::before`), Media Queries responsive và `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Tách riêng trong `js/script.js` với `defer` đặt trước `</body>`, dùng `addEventListener`, `Date`, `Intl.DateTimeFormat('vi-VN')`, `setInterval`, DOM rendering và bộ tính toán biểu thức an toàn (không dùng `eval`).
- **Git Workflow**: Commit rõ ràng theo từng giai đoạn phát triển với chuẩn Conventional Commits (`feat`, `fix`, `docs`, `style`, `chore`).

## Hướng dẫn mở và chạy bài tập

```bash
git clone https://github.com/dainguyen-crypto/CSE122-2551271129.git
cd CSE122-2551271129

# Chạy máy chủ tĩnh bằng npm / npx hoặc Python
npm start
# hoặc
npx live-server .
# hoặc
python -m http.server 8000
```

Sau khi chạy, mở trình duyệt tại `http://localhost:8000/ex14/` hoặc `http://localhost:8000/ex15/` (tương tự cho `ex01/`–`ex13/`).

## Ảnh minh họa mẫu (Bài 14 & Bài 15)

| Bài 14: 6 Kỳ quan thiên nhiên Việt Nam | Bài 15: Máy tính bỏ túi |
| :---: | :---: |
| ![Giao diện ex14](./docs/screenshots/ex14.png) | ![Giao diện ex15](./docs/screenshots/ex15.png) |

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`)
- **MSSV**: `2551271129`
- **Học phần**: CSE122 — Thiết kế Web
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
