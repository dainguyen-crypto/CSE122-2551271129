# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Mô tả

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** sử dụng lưới CSS Grid 3 cột × 2 hàng và kết xuất danh sách thẻ kỳ quan từ mảng dữ liệu đối tượng JavaScript.

## Ảnh chụp minh họa

![Giao diện Bài 14](screenshots/ex14.png)

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   └── ex14.png
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Dải `<header>` tiêu đề, đoạn dẫn nhập `<p class="dan-nhap">`, lưới chứa `<div class="luoi-ky-quan" id="luoi-ky-quan">` và nạp `js/script.js` trước `</body>` với `defer`.
- **CSS3**:
  - `<header>` nền `#2E7D32`, chữ `#FFEB3B`, căn giữa, `padding: 18px`.
  - `.dan-nhap` chữ `#1b5e20`, in nghiêng, `padding: 14px 24px`, viền dưới `#e0e6df`.
  - `.luoi-ky-quan` dùng `grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 20px 24px;` (responsive xuống 2 cột dưới `900px` và 1 cột dưới `600px`).
  - Thẻ `<article class="the">` viền `1px solid #e0e6df`, bo góc `8px`, ảnh cao `150px` (`object-fit: cover`) kèm `border-bottom: 3px solid #2E7D32`.
- **JavaScript (ES6+)**: Kết xuất 6 thẻ từ mảng đối tượng `WONDERS` bằng `document.createElement` và `textContent`.

## Cách chạy

```bash
npx live-server ex14
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex14/`.

## Kiểm thử hiển thị & chức năng

- Kiểm tra đủ 6 thẻ từ `1. Vịnh Hạ Long` đến `6. Động Phong Nha` hiển thị chính xác nội dung và ảnh tải thành công.
- Kiểm tra responsive ở `320px`, `375px`, `768px`, `1280px`: không tràn ngang, lưới tự co về 2 cột và 1 cột.
- Console trình duyệt sạch lỗi (`0` lỗi JS, `0` lỗi 404).

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, CSS Grid, Media Queries)
- JavaScript ES6+ (`DocumentFragment`, DOM manipulation)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
