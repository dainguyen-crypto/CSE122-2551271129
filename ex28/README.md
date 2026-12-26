# Bài 28: Trình chiếu ảnh Carousel & Tab (Bootstrap 6)

## Mô tả

Trang **"Khám phá điểm đến"** dựng hai thành phần tương tác của Bootstrap 6: Carousel trình chiếu
3 kỳ quan với dải điều khiển phủ trên slide (`carousel-overlay-controls`) và cụm `nav-pills`
chuyển tab nội dung (`tab-content`).

## Ảnh chụp minh họa

![Giao diện Bài 28](screenshots/ex28.png)

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
└── screenshots/
    └── ex28.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS `type="module"`); thân `<body class="bg-1">`;
  tiêu đề `h1.text-center.fg-primary.fw-bold`.
  - Carousel `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow`:
    `.carousel-inner` với 3 `.carousel-item` (item đầu `.active`, mỗi item `.position-relative`),
    caption `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3`
    chứa `h5` + `p.mb-0`; `.carousel-overlay-controls` gồm nút prev/next
    `button.btn-icon.btn-subtle.theme-secondary` (`data-bs-slide`, trong nút có
    `span.carousel-icon-prev/-next` + `span.visually-hidden`) và `.carousel-indicators` 3 nút
    (nút đầu `.active` + `aria-current="true"`).
  - Tab: `div.d-flex.justify-content-center.mt-9` chứa `ul.nav.nav-pills[role="tablist"]` với 3
    `button.nav-link[data-bs-toggle="tab"]`; vùng `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`
    với 3 `div.tab-pane` (`#t1` hiển thị mặc định).
- **CSS3**: `css/style.css` đúng hai quy tắc theo đề: `.container { max-width: 900px; }` và
  `.carousel-item img { height: 360px; object-fit: cover; }`.
- **Không có `js/`**: quay slide và chuyển tab do Bootstrap 6 đảm nhiệm qua thuộc tính data.

## Cách chạy

```bash
npx live-server ex28
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex28/`.

## Kiểm thử hiển thị & chức năng

- Bấm nút phải/trái: slide đổi, chỉ báo (indicator) chạy theo; bấm trực tiếp indicator nhảy đúng slide.
- Bấm từng pill: nội dung tab tương ứng hiện, pill chuyển `.active`.
- Console sạch lỗi JS và lỗi tải tài nguyên.

## Kết quả kiểm toán tự động (probe headless + browser thật, đo 25/12)

- Probe headless 8 kiểm tra: cấu trúc overlay/controls/indicators, caption, tab markup — PASS;
  hiện tượng "bấm next không đổi slide" sau đó được xác minh là **lỗi giả của chế độ
  virtual-time** (transition CSS không kịp hoàn tất trong headless) — trình duyệt thật cho thấy
  class `active` nhảy đúng sang slide 2, carousel hoạt động chuẩn, **không sửa gì thêm**.
- Một khuyết điểm thật tìm ra và sửa bằng commit riêng: ảnh slide thiếu `width`/`height` nội tại
  → khai báo số đo thật đo từ file JPEG (1280×855, 768×1024, 1280×960) — sửa `360ac67`.

## Quyết định đặt tên

Bảng thông số đề bài (id 64) ấn định id `#trinh` và bộ lớp overlay
(`carousel-overlay`, `carousel-overlay-controls`, `btn-icon`, `btn-subtle`, `theme-secondary`,
`bg-body`…) cùng tên ảnh `1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg` —
**giữ nguyên theo đề**.

## Công nghệ sử dụng

- HTML5
- Bootstrap 6.0.0-alpha.2 (Carousel overlay, Nav pills/Tabs, spacing utilities)
- CSS3 (hai quy tắc theo đề)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
