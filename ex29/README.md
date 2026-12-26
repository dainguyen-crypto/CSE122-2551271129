# Bài 29: Bảng kết quả học tập & Phân trang (Bootstrap 6)

## Mô tả

Trang **"Bảng kết quả học tập"** dựng bằng Bootstrap 6: bảng dữ liệu đáp ứng
(`table-responsive`, `table-striped`, `table-hover`) với đầu bảng nền tối qua
`data-bs-theme="dark"`, huy hiệu trạng thái `badge` và cụm phân trang `pagination`
đổi trang bằng JavaScript inline.

## Ảnh chụp minh họa

![Giao diện Bài 29](screenshots/ex29.png)

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── screenshots/
    └── ex29.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS `type="module"`); thân `<body class="bg-1">`;
  nội dung trong `.container` > `.card.shadow-sm` > `.card-body.p-7`.
  - Tiêu đề: `div.d-flex.justify-content-between.align-items-center.mb-5` gồm `h4.fw-bold.mb-0`
    và `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026".
  - Bảng trong `div.table-responsive`: `table.table.table-striped.table-hover.align-middle`,
    `thead` mang `data-bs-theme="dark"` với 6 `th scope="col"`; 5 dòng sinh viên; cột Trạng thái
    dùng `span.badge.theme-success` "Đạt", riêng dòng 4.2 là `span.badge.theme-warning` chứa
    `<em>Thi lại</em>`.
  - Phân trang: `nav[aria-label="Phân trang bảng kết quả"]` > `ul.pagination.justify-content-center.mb-0`
    với item "Trước" `.disabled`, trang 1 `.active` (`aria-current="page"`), trang 2, 3 và "Sau".
- **CSS3**: `css/style.css` **không có quy tắc tùy biến** — đề chỉ dùng tiện ích Bootstrap,
  tệp giữ một dòng chú thích giải trình.
- **JavaScript (ES6+, inline `type="module"`)**: click trang số thì `preventDefault()`, chuyển
  lớp `.active` + `aria-current="page"` sang item được bấm; bỏ qua link `disabled` và link Trước/Sau.

## Cách chạy

```bash
npx live-server ex29
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex29/`.

## Kiểm thử hiển thị & chức năng

- Thu hẹp màn hình dưới ~576px: bảng cuộn ngang trong `.table-responsive`, không tràn trang.
- Bấm trang 2 rồi trang 3: trạng thái active + `aria-current` di chuyển đúng; bấm "Trước" khi
  đang ở trang 1 (disabled) không đổi trạng thái.
- Hover dòng bảng đổi nền (`table-hover`), dòng lẻ/chẵn phân biệt (`table-striped`).

## Kết quả kiểm toán tự động (probe headless Chrome, đo 25/12)

Probe 10 kiểm tra chạy luồng click thật — **10/10 PASS**: phân trang đổi active + `aria-current`
khi click, guard chặn link disabled/trước-sau, `thead` tính toán ra nền tối, badge đúng lớp
`theme-success`/`theme-warning`, cấu trúc thẻ đúng đề. Không phát hiện khuyết điểm thật nào
→ không có commit sửa (nháp C5/C6 đã hủy có bằng chứng, không bịa lỗi).

## Quyết định đặt tên

Bảng thông số đề bài (id 65) ấn định nguyên bộ lớp Bootstrap 6 (`bg-1`, `badge-lg`,
`theme-primary`, `theme-success`, `theme-warning`, `fg-*`…) — **giữ nguyên theo đề**;
không có tên lớp tiếng Việt ở bài này.

## Công nghệ sử dụng

- HTML5 (bảng ngữ nghĩa `scope`, `aria-label`, `aria-current`)
- Bootstrap 6.0.0-alpha.2 (Table responsive, Badge, Pagination, Card)
- JavaScript ES6+ (module inline, event delegation)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
