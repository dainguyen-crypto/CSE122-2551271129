# Bài 26: Form đăng ký câu lạc bộ Lập trình Web (Bootstrap 6)

## Mô tả

Form **"Đăng ký Câu lạc bộ Lập trình Web"** dựng bằng Bootstrap 6: thẻ Card chứa form lưới,
trường nhập `form-control` trong `form-field`, nhóm radio trong `form-group`, xác thực bằng
thuộc tính `data-bs-validate` và thông báo kết quả qua `alert` điều khiển bằng JavaScript.

## Ảnh chụp minh họa

![Giao diện Bài 26](screenshots/ex26.png)

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── screenshots/
    └── ex26.png
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Nạp Bootstrap 6.0.0-alpha.2 qua CDN (JS `type="module"`, sau đó tới `js/script.js`);
  thân `<body class="bg-1 py-7">`.
  - Thẻ `.card.club-card.shadow-sm.mx-auto`; đầu thẻ `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`;
    thân `.card-body.p-7`.
  - Form `form#frmClb.row.g-5` mang `data-bs-validate`: hai hàng `md:col-6.form-field`
    (Họ và tên, Mã sinh viên, Email `type="email"`, Lớp là `select#lop.form-control` — theo đề
    dùng `form-control`, không dùng `.form-select`), nhóm radio `name="kn"` trong
    `.col-12.form-group` (`d-flex.flex-wrap.gap-7`, mặc định chọn HTML/CSS), `textarea#mucTieu`
    `rows="3"`, checkbox `#camKet` `checked required`, cụm nút `btn-solid theme-secondary`
    (reset) và `btn-solid theme-success` (submit).
  - Sau form: `div#ketQua.alert.theme-success.mt-5.mb-0.d-none` với `role="alert"`.
- **CSS3**: `css/style.css` đúng một quy tắc theo đề: `.club-card { max-width: 720px; }`.
- **JavaScript (ES6+)**: `js/script.js` chặn submit mặc định, chỉ chạy khi `form.checkValidity()`
  đạt; ghép họ tên + mã SV + lớp + nhãn radio đang chọn vào `#ketQua` rồi bỏ lớp `d-none`;
  sự kiện `reset` ẩn lại thông báo.

## Cách chạy

```bash
npx live-server ex26
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex26/`.

## Kiểm thử hiển thị & chức năng

- Bỏ trống họ tên rồi submit: trình duyệt chặn, `data-bs-validate` viền đỏ trường thiếu.
- Điền đủ: hiện `Đăng ký thành công: Nguyễn Văn A (2251172001 - 64KTPM1) | Kỹ năng: HTML / CSS3`.
- Bấm "Nhập lại": thông báo ẩn và form về giá trị mặc định.

## Kết quả kiểm toán tự động (probe headless Chrome, đo 24/12)

Probe 13 kiểm tra chạy luồng thật bằng `requestSubmit` — **toàn bộ PASS**: chặn khi thiếu
trường, hiện/ẩn `#ketQua` đúng nhịp submit/reset, nhãn radio lấy từ `label[for]` (không hardcode).
Nghi vấn khoảng cách `form-field` được đo riêng bằng gap-probe: **8px = đúng `0.5rem` đề ghi**
→ không có lỗi thật, không bịa commit sửa.

## Quyết định đặt tên

Bảng thông số đề bài (id 62) ấn định tên lớp/id tiếng Việt (`club-card`, `frmClb`, `hoTen`,
`maSv`, `mucTieu`, `camKet`, `ketQua`) và cơ chế `data-bs-validate` — **giữ nguyên theo đề**.

## Công nghệ sử dụng

- HTML5 (form validation native + `data-bs-validate`)
- Bootstrap 6.0.0-alpha.2 (Card, form-field/form-group, alert, spacing utilities)
- JavaScript ES6+ (IIFE, `addEventListener`, DOM API)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
