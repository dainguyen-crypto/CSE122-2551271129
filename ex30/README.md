# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả

Trang **Admin Dashboard** khép lại chuỗi bài Bootstrap 6: bố cục toàn màn hình
`container-fluid` với sidebar ngược màu cố định 230px, hàng 4 thẻ chỉ số KPI kèm thanh
tiến độ 6px và khối "Tiến độ theo chương" dựng bằng `list-group` + `badge`.

## Ảnh chụp minh họa

![Giao diện Bài 30](screenshots/ex30.png)

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
└── screenshots/
    └── ex30.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS `type="module"`); thân `<body class="bg-1">`;
  khung ngoài `.container-fluid.px-0` > `.row.g-0.min-vh-100`.
  - Sidebar `aside.sidebar.bg-inverse.fg-white.p-5`: `h5.fw-bold.border-bottom.pb-3`
    "CSE.TLU Admin" + menu dọc `ul.nav.flex-column.gap-1.mt-5`; mục đang chọn
    `.active.bg-primary.fg-white.rounded` với `aria-current="page"`, các mục còn lại
    `.fg-white.fg-opacity-50`.
  - Vùng `main.col.p-7`: thanh tiêu đề `h3.fw-bold.mb-0` + nút
    `button.btn-solid.theme-primary.btn-sm` "+ Thêm bài tập"; hàng KPI `.row.g-5.mb-7`
    với 4 cột `.md:col-3` > `.card.shadow-sm.border-0.h-100` (nhãn `div.fg-3.text-sm`,
    số lớn `h3.fw-bold.fg-*`, `.progress` > `.progress-bar.theme-*[role="progressbar"]`
    kèm `aria-valuenow/min/max`); khối "Tiến độ theo chương" `.card.shadow-sm.border-0`
    gồm `.card-header.bg-white.fw-bold` + `ul.list-group.list-group-flush` 4 dòng
    `li.list-group-item.d-flex.justify-content-between.align-items-center` với badge trạng thái.
- **CSS3**: `css/style.css` đúng hai quy tắc theo đề:
  `.sidebar { width: 230px; }` và `.progress { --bs-progress-height: 6px; }`
  (CSS Bootstrap 6 nằm trong `@layer` nên quy tắc ngoài layer thắng mà không cần `!important`).
- **Không có `js/`**: dashboard tĩnh, toàn bộ là cấu trúc + tiện ích Bootstrap.

## Cách chạy

```bash
npx live-server ex30
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex30/`.

## Kiểm thử hiển thị & chức năng

- Sidebar giữ đúng 230px, vùng `main` tự chiếm phần còn lại; hàng KPI 4 → 1 cột khi dưới 768px.
- Thanh tiến độ cao đúng 6px, độ rộng theo `style="width: …%"` khớp `aria-valuenow`.
- Console sạch lỗi JS và lỗi tải tài nguyên.

## Kết quả kiểm toán tự động (probe headless Chrome, đo 25/12)

Probe 9 kiểm tra — **9/9 PASS**, đo số trực tiếp bằng `getComputedStyle`:
sidebar = 230px, progress = 6px, đủ 4 thẻ KPI đúng giá trị 128/96/32/7.8, đủ 4 dòng
list-group đúng badge, header không dùng `fst-italic` trái đề. Không phát hiện khuyết điểm
thật nào → nháp C6 đã hủy có bằng chứng, không bịa commit sửa.

## Quyết định đặt tên

Bảng thông số đề bài (id 66) ấn định `bg-inverse`/`fg-white`/`fg-opacity-50` thay các lớp v5
(`bg-dark`/`text-white`…), `btn-solid theme-*` thay `btn-primary`, tiền tố breakpoint `md:` —
**giữ nguyên theo đề**.

## Công nghệ sử dụng

- HTML5 (ngữ nghĩa `aside`/`main`, ARIA progressbar)
- Bootstrap 6.0.0-alpha.2 (Grid, Card, Progress, List group, Badge)
- CSS3 (`@layer` precedence, custom property `--bs-progress-height`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
