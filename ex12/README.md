# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả

Ứng dụng web mô phỏng **tờ lịch bloc truyền thống**, tự động hiển thị ngày hiện tại và lời chào theo khung giờ hệ thống khi mở trang, đồng thời cho phép người dùng tra cứu thứ trong tuần cho bất kỳ ngày dương lịch hợp lệ nào mà không tải lại trang.

## Ảnh chụp minh họa

![Giao diện ex12](../docs/screenshots/ex12.png)

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5 & Accessibility**:
  - Sử dụng `<main class="khung-bai">`, khối tờ lịch `<div class="to-lich" id="ket-qua" aria-live="polite">` gồm 4 dòng (`.nam`, `.thang`, `.ngay`, `.thu`), dòng lời chào `<p class="chao" id="loi-chao">`, biểu mẫu `<form class="form-lich" id="form-lich" novalidate>` với 3 ô nhập gắn `for`/`id` và vùng thông báo lỗi `#loi-nhap` (`role="alert"`).
- **CSS3**:
  - Quản lý bảng màu và bo góc qua CSS Variables trong `:root`.
  - Khung chính `.khung-bai` rộng tối đa `420px`, nền trắng mờ `rgba(255, 255, 255, 0.94)`, bo góc `10px`, đổ bóng; nền trang sử dụng họa tiết chấm lặp thuần CSS (`radial-gradient`).
  - Màu sắc chuẩn đặc tả: Năm (`#C62828`, `14px`), Tháng (`#1565C0`, `18px`), Ngày (`#C62828`, `52px`, đậm), Thứ (`#1565C0`, `18px`), Lời chào (`#C62828`, `17px`, in nghiêng), Viền form (`2px solid #1565C0`).
  - Hỗ trợ trạng thái `:hover`, `:focus-visible`, `:active`, `:disabled` và responsive qua `@media (max-width: 460px)`.
- **JavaScript (ES6+)**:
  - Dùng `new Date(year, monthIndex, day)` và `new Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để tính thứ tiếng Việt.
  - Tính lời chào theo `new Date().getHours()` (`< 12h`: sáng, `12h–17h`: chiều, `>= 18h`: tối).
  - Xử lý `submit` với `event.preventDefault()`, đồng bộ giá trị form ban đầu theo ngày hiển thị, kiểm tra số nguyên chặt chẽ và phát hiện ngày tràn tháng (`31/02`, `29/02` năm không nhuận, `31/04`, ...).

## Cách chạy

`ash
npx live-server ex12
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex12/index.html` bằng trình duyệt web hoặc sử dụng **Live Server** trong VS Code.

## Kiểm thử chức năng & ngoại lệ

- **Khởi tạo**: Mở trang hiển thị đúng ngày hiện tại, lời chào theo giờ máy tính và đồng bộ giá trị trong 3 ô nhập.
- **Dữ liệu hợp lệ**: Nhập `24/12/2026` → `Thứ Năm`; `29/02/2024` (năm nhuận) → `Thứ Năm`; `20/12/2026` → `Chủ Nhật`; trang không tải lại khi bấm **In lịch** hoặc nhấn `Enter`.
- **Dữ liệu sai / rỗng**: Nhập `31/02/2026`, `29/02/2025` hoặc bỏ trống ô → hiển thị thông báo lỗi tại `#loi-nhap`, focus vào ô sai và giữ nguyên tờ lịch hợp lệ trước đó.
- **Responsive & Console**: Hiển thị ổn định từ `320px` đến `1280px`, không có lỗi Console hay lỗi 404.

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, Flexbox, Media Queries)
- JavaScript ES6+ (`Date`, `Intl.DateTimeFormat`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
