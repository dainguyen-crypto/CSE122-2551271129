# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả

Biểu mẫu đăng ký tài khoản với kiểm tra dữ liệu phía trình duyệt: họ tên, email,
mật khẩu và xác nhận mật khẩu được validate ngay khi gõ, có thông báo lỗi/đúng
ngay dưới từng trường và hộp trạng thái khi gửi thành công.

## Ảnh chụp minh họa

![Giao diện Bài 17](../docs/screenshots/ex17.png)

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<main>` bọc `<form class="signup-card" id="signup-form" novalidate>`; mỗi
  trường là `.field-group` gồm `<label>`, `<input>` có `aria-describedby` nối sang
  `<div class="field-error" aria-live="polite">`; hộp trạng thái `#form-status` ẩn bằng
  thuộc tính `hidden`.
- **CSS3**: 17 design token trong `:root` (chính cam `#c2410c`, đúng `#16a34a`, sai `#dc2626`);
  dark palette override 15 token; viền lỗi đỏ / viền đúng xanh bằng lớp `.invalid` / `.valid`;
  `:focus-visible` cho ô nhập và nút; breakpoint `700px` / `480px`;
  `@media (prefers-reduced-motion: reduce)`.
- **JavaScript (ES6+)**: mảng `rules = [{ inputId, errorId, okText, check(value) }]` — thêm/bớt
  trường không đụng vòng lặp; validate theo sự kiện `input` (phản hồi tức thì); đổi mật khẩu
  tự re-validate ô xác nhận; `submit` luôn `preventDefault()`, nếu có lỗi thì focus ô sai đầu
  tiên, nếu hợp lệ thì hiện `#form-status`, `form.reset()` và gỡ hết lớp trạng thái.
  Thông báo ghi bằng `textContent` (không `innerHTML`) nên chuỗi nhập không thành HTML.
  Email dùng regex theo miền: `/^[^\s@]+@[^\s.@]+(\.[^\s.@]{2,})+$/` — chặn dấu chấm liền
  và dấu chấm đuôi (`a@b..vn`, `a@c.vn.`) nhưng vẫn chấp nhận `ten@nhomkhau.vn`.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt (không cần server, không phụ thuộc thư viện ngoài).

## Kiểm thử đã thực hiện

- Để trống họ tên / email thiếu `@` / mật khẩu < 6 ký tự / xác nhận không khớp — cả 4 báo đúng chỗ.
- `a@b..vn`, `a@c.vn.`, `a@c..vn.` bị từ chối; `dai@example.vn`, `a@b.co.uk` chấp nhận
  (lỗi domain sai từng lọt qua regex cũ, sửa ở `fix(ex17): reject malformed email domains in validation`).
- Chống XSS: nhập `<img src=x onerror=...>` vào họ tên — không thẻ nào được sinh ra (test harness 24/24 PASS).
- Nền tối và giảm chuyển động theo hệ điều hành.
