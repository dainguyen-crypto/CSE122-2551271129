# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

## Mô tả

Ứng dụng hiển thị **đồng hồ LED 7 thanh thời gian thực** theo định dạng `hh:mm:ss` bằng bộ ảnh số GIF (`00.gif`–`09.gif`) và hai dấu hai chấm nhấp nháy (`haicham.gif`) trên nền đen `#000000`, kết hợp khung lời chào tự động thay đổi theo giờ hệ thống.

## Ảnh chụp minh họa

![Giao diện ex13](../docs/screenshots/ex13.png)

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Sử dụng `<main class="clock-app">`, khối đồng hồ `<div class="clock-display">` chứa 8 thẻ `<img>` (`hour-tens`, `hour-ones`, `:`, `minute-tens`, `minute-ones`, `:`, `second-tens`, `second-ones`) có `alt` mô tả đầy đủ, khối `<div class="greeting-card" aria-live="polite">`, và nạp `js/script.js` trước `</body>`.
- **CSS3**:
  - Căn giữa toàn trang bằng Flexbox; khung đồng hồ nền đen `#000000` bo góc `14px`, dùng `image-rendering: pixelated` để ảnh GIF `16×21 px` hiển thị sắc nét khi phóng lớn.
  - Dấu hai chấm nhấp nháy mỗi `0.5s` bằng `@keyframes colon-blink`.
  - Khung lời chào nền trắng `#FFFFFF`, chữ đỏ `#C62828`, font `"Times New Roman", Georgia, serif`, hỗ trợ responsive cho màn hình từ `320px`.
- **JavaScript thuần**:
  - Tách hàng chục (`Math.floor(value / 10)`) và hàng đơn vị (`value % 10`) để gán ảnh `images/0X.gif` tương ứng.
  - Hiển thị lời chào theo 3 khung giờ (`< 12h`: `"Chào buổi sáng!"`, `12h–17h`: `"Chào buổi chiều!"`, `>= 18h`: `"Chào buổi tối!"`).
  - Gọi `updateClock()` ngay khi tải trang và lặp lại mỗi `1000ms` bằng `setInterval`.

## Cách chạy

`ash
npx live-server ex13
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex13/index.html` bằng trình duyệt web hoặc sử dụng **Live Server** trong VS Code.

## Kiểm thử hiển thị & chức năng

- Mở trang: 8 ảnh GIF hiển thị ngay lập tức theo đúng giờ hệ thống, không trễ 1 giây đầu, dấu hai chấm nhấp nháy đều.
- Các giá trị `< 10` (vd `05:09:07`) hiển thị đúng `00.gif`, `05.gif`, `09.gif`, `07.gif`.
- Thay đổi giờ hệ thống hoặc kiểm tra cả 5 khung giờ đều hiển thị đúng câu chào tương ứng.
- Kiểm tra từ `320px` đến `1280px`: không tràn ngang, Console sạch lỗi.

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, Flexbox, `@keyframes`, Media Queries)
- JavaScript (`Date`, `Math.floor`, `setInterval`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
