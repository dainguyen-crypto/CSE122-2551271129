# Bài 27: Danh lam thắng cảnh — Card, Dialog & Accordion (Bootstrap 6)

## Mô tả

Trang sản phẩm du lịch **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của Bootstrap 6:
lưới thẻ Card, hộp thoại Dialog (dựng trên `<dialog>` gốc của trình duyệt) và Accordion
trên `<details>` — đóng/mở độc quyền không cần JavaScript.

## Ảnh chụp minh họa

![Giao diện Bài 27](screenshots/ex27.png)

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── screenshots/
    └── ex27.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS `type="module"`); nền `.bg-1`,
  nội dung trong `.container`; tiêu đề `h2.text-center.fg-danger` "Danh lam thắng cảnh".
  - Lưới 3 thẻ `.row.g-7`, mỗi cột `sm:col-6 lg:col-4`; thẻ `.card.h-100.shadow-sm` gồm
    `img.card-img-top`, `h5.card-title`, `p.card-text.fg-3` và nút
    `button.btn-solid.theme-danger.mt-auto.w-100` mở hộp thoại bằng
    `data-bs-toggle="dialog" data-bs-target="#md"` kèm `data-title`/`data-info`.
  - Accordion `div.accordion.theme-primary#ac` gồm 2 `details.accordion-item[name="ac"]`
    (mục đầu `open`), mỗi mục có `summary.accordion-header` kèm `svg.accordion-icon`.
  - Hộp thoại `dialog#md.dialog`: `.dialog-header` (`h5.dialog-title#mdTitle` + `.btn-close`),
    `.dialog-body#mdBody`, `.dialog-footer` với nút `btn-solid.theme-secondary`
    `data-bs-dismiss="dialog"`.
- **CSS3**: `css/style.css` theo đề: `.card-img-top { height: 175px; object-fit: cover; }`.
- **JavaScript (ES6+, inline `type="module"`)**: lắng nghe sự kiện `show.bs.dialog` trên `#md`,
  đọc `event.relatedTarget.dataset.title` / `.info` của nút vừa bấm để điền tiêu đề và nội dung.

## Cách chạy

```bash
npx live-server ex27
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex27/`.

## Kiểm thử hiển thị & chức năng

- Bấm "Chi tiết" từng thẻ: dialog hiện đúng tên + lịch trình/giá của địa danh vừa chọn;
  nút "Đóng" và phím Esc đóng được dialog (trình duyệt tự lo backdrop và focus-trap).
- Bấm mở mục accordion kia: mục đang mở tự đóng nhờ `name="ac"`.
- Thu hẹp màn hình: lưới co 3 → 2 → 1 cột, thẻ giữ chiều cao đều.

## Kết quả kiểm toán tự động (probe headless Chrome, đo 24/12)

Probe 12 kiểm tra — **toàn bộ PASS** (dialog điền đúng từ cả 2 trigger thử, accordion độc quyền
hai chiều, lưới đúng breakpoint). Hai khuyết điểm thật tìm ra và sửa bằng commit riêng:

- Ảnh thẻ thiếu `width`/`height` nội tại → khai báo số đo thật đo từ file JPEG
  (768×1024, 1280×853, 1280×763) — sửa `00c86e1`;
- Tiêu đề `h2` áp sát mép trên làm dấu tiếng Việt bị cắt (đo `Range` rect = −3px) → thêm
  `mt-7` theo thang khoảng cách Bootstrap — sửa `2e5b196`.

## Quyết định đặt tên

Bảng thông số đề bài (id 63) ấn định bộ lớp Bootstrap 6 (`bg-1`, `fg-danger`, `fg-3`,
`theme-danger`, `theme-primary`, `btn-solid`…) và tên ảnh `2-son-doong.jpg`, `5-mekong.jpg`,
`6-phong-nha.jpg` — **giữ nguyên theo đề**. Đề không cho chuỗi cụ thể của `data-info`
nên nội dung "Lịch trình: … · Giá vé: …" là dữ liệu demo tự viết.

## Công nghệ sử dụng

- HTML5 (`<dialog>` native, `<details name>` exclusive accordion)
- Bootstrap 6.0.0-alpha.2 (Card, Dialog, Accordion, grid breakpoint)
- JavaScript ES6+ (module inline, sự kiện `show.bs.dialog`, `dataset`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
