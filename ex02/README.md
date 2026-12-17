# Bài 02: Quảng cáo tour du lịch Trung Hoa

## Mô tả

Trang giới thiệu hành trình du lịch Trung Hoa (*“Bất đáo Trường Thành phi hảo hán”...*) của Công ty du lịch Hoàn Mỹ, nổi bật với khung nền chuyển sắc vàng đồng và ảnh minh họa Vạn Lý Trường Thành thả nổi bên phải văn bản.

## Ảnh chụp minh họa

![Giao diện ex02](../docs/screenshots/ex02.png)

## Cấu trúc thư mục

```text
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── greatwall.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Sử dụng `<article class="banner">` chứa tiêu đề `<h1>`, hình ảnh `<img class="anh-noi" src="images/greatwall.jpg" alt="Vạn Lý Trường Thành">` và 3 đoạn văn mô tả lộ trình tham quan.
- **Bố cục & Màu sắc**: `body` đặt nền xám (`gray`) và căn giữa thẻ `.banner` (`max-width: 820px`) có nền `linear-gradient(160deg, #C9A227, #A8861B)` cùng `box-shadow`.
- **Xử lý ảnh nổi**: `.anh-noi` rộng `260px`, đặt `float: right`, viền trắng mờ `3px solid rgba(255,255,255,0.85)` và bo góc nhẹ để chữ ôm gọn xung quanh ảnh.

## Cách chạy

`ash
npx live-server ex02
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex02/index.html` bằng trình duyệt web hoặc qua **Live Server** trong VS Code.

## Kiểm tra hiển thị

- Ảnh `images/greatwall.jpg` hiển thị đầy đủ ở góc phải, không đè chữ.
- Chữ trắng nổi bật trên nền vàng đồng, các đoạn văn căn đều hai lề (`text-align: justify`).

## Công nghệ sử dụng

- HTML5
- CSS3 (Flexbox, Linear Gradient, Float)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
