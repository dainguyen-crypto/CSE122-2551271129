# Bài 22: Chế độ Tối / Sáng với CSS Variables + JavaScript

## Mô tả

Trang demo **chuyển đổi giao diện Tối / Sáng** bằng biến CSS: toàn bộ màu sắc
khai báo một lần trong `:root`, lớp tối ghi đè ngay trên `<body>`; nút gạt
viên thuốc (JavaScript thêm/bỏ class) đổi màu cả trang mượt nhờ `transition`,
đồng bộ sẵn với tùy chọn Dark mode của hệ thống khi tải trang.

## Ảnh chụp minh họa

Chế độ Sáng:

![Giao diện Bài 22 chế độ Sáng](screenshots/ex22.png)

Chế độ Tối:

![Giao diện Bài 22 chế độ Tối](screenshots/ex22-dark.png)

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── screenshots/
    ├── ex22.png
    └── ex22-dark.png
```

## Đặc tả kỹ thuật (theo đề)

- **Biến sáng** (`:root`): nền `#ffffff`, chữ `#0f172a`, thẻ `#f1f5f9`,
  viền `#e2e8f0`, nhấn `#2563eb`.
- **Biến tối** (`body.toi` — tên class nguyên văn theo đề): `#0f172a`,
  `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`.
- Header trái ghi "Chế độ Tối / Sáng", phải là nút gạt viên thuốc
  **64px × 32px**, chấm tròn trắng trượt `translateX(32px)`.
- Kỹ thuật bắt buộc: CSS custom properties + toggle class bằng JS +
  `transition` chuyển màu mượt.
- Responsive: dưới `520px` các thẻ dồn 1 cột.

## Cài đặt

Không cần cài đặt gì — chỉ mở tệp `ex22/index.html` bằng trình duyệt.

## Cách chạy

```bash
npx live-server ex22
# hoặc
python -m http.server 8000
```

Mở `http://localhost:8000/ex22/`.

## Kiểm thử

- Bật/tắt nút gạt: nền, chữ, thẻ, viền, màu nhấn đổi đồng thời, không giật.
- Hệ thống đang ở Dark mode → tải trang là bản Tối, nút gạt đã bật sẵn.
- Thu cửa sổ dưới `520px`: lưới thẻ còn 1 cột.
- Link "Về đầu trang" (`#top`) cuộn lên đúng vị trí.
- Console không lỗi.

## Công nghệ sử dụng

- HTML5
- CSS3 (Custom Properties, `transition`, Media Queries)
- JavaScript ES6+ (`classList.toggle`, `matchMedia`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
