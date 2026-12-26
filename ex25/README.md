# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả

Trang giới thiệu du lịch **"Khám phá Việt Nam"** dựng trên Bootstrap 6: thanh điều hướng co giãn
bằng Drawer (`lg:navbar-expand`), khối Hero dựng bằng tiện ích, lưới 12 cột với tiền tố breakpoint
(`row g-7` + `md:col-4`) và ba thẻ Card đồng chiều cao.

## Ảnh chụp minh họa

![Giao diện Bài 25](screenshots/ex25.png)

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── screenshots/
    └── ex25.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS dạng `type="module"`); thân `<body class="bg-1">`.
  - Navbar `nav.navbar.lg:navbar-expand.bg-primary` với `data-bs-theme="dark"`, brand
    `.navbar-brand.fw-bold`, nút thu gọn `button.btn-icon.navbar-toggler` mang
    `data-bs-toggle="drawer" data-bs-target="#menu"`; menu là `dialog#menu.drawer.drawer-end`
    gồm `.drawer-header` (`.drawer-title` + `.btn-close` có `data-bs-dismiss="drawer"`) và
    `.drawer-body` chứa `ul.nav.navbar-nav.ms-auto` ba liên kết (Trang chủ `.active`
    `aria-current="page"`).
  - Hero `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với `h1.fs-3xl.fw-bold` và `p.fg-3.mb-0`.
  - Lưới `.row.g-7`, mỗi địa danh `.md:col-4` > `.card.h-100.shadow-sm` (`img.card-img-top`,
    `h5.card-title`, `p.card-text.fg-3`, `a.btn-outline.theme-primary.btn-sm.align-self-start`).
  - Chân trang `.bg-black.fg-white.text-center.py-5.mt-7`.
- **CSS3**: `css/style.css` duy nhất một quy tắc theo đề: `.card-img-top { height: 180px; object-fit: cover; }`.
- **Không có `js/`**: toàn bộ tương tác (drawer) do Bootstrap 6 đảm nhiệm qua thuộc tính data.

## Cách chạy

```bash
npx live-server ex25
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex25/`.

## Kiểm thử hiển thị & chức năng

- Thu hẹp cửa sổ dưới breakpoint `lg`: navbar hiện nút toggler, bấm mở drawer từ cạnh phải,
  nút đóng và Esc đóng được drawer.
- Lưới 3 thẻ đều cao bằng nhau (`h-100`), ảnh cắt theo chiều cao cố định 180px không méo.
- Console sạch lỗi JS và lỗi tải tài nguyên.

## Kết quả kiểm toán tự động (probe headless Chrome, đo 24/12)

Probe 16 kiểm tra chạy trên trang thật — **toàn bộ PASS**, gồm: drawer mở bằng click thật
(không chỉ tồn tại DOM), lưới `md:col-4` đúng 3 cột, `.card-img-top` đo `computed` =
180px + `object-fit: cover`, navbar mang `data-bs-theme="dark"`, brand/link đúng lớp đề yêu cầu.
Một khuyết điểm thật tìm ra và sửa bằng commit riêng:

- Ảnh thẻ thiếu `width`/`height` nội tại → khai báo số đo thật đo từ file JPEG
  (1280×855, 1280×960, 1280×854) — sửa `14115ea`.

## Quyết định đặt tên

Bảng thông số đề bài (id 61) ấn định tên lớp Bootstrap 6 (`bg-1`, `fg-3`, `fs-3xl`,
`theme-primary`, `btn-solid`, `btn-icon`…) và tên ảnh `1-vinh-ha-long.jpg`,
`3-thac-ban-gioc.jpg`, `4-fansipan.jpg` — **giữ nguyên theo đề**, đổi tên sẽ lệch đặc tả.

## Công nghệ sử dụng

- HTML5
- Bootstrap 6.0.0-alpha.2 (CDN, Drawer, Grid breakpoint, tiện ích spacing/color)
- CSS3 (một quy tắc chiều cao ảnh theo đề)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
