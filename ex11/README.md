# Bài 11: Thư viện ảnh Việt Nam

## Mô tả

Trang **Thư viện ảnh Việt Nam** trưng bày bộ sưu tập 6 danh thắng tiêu biểu trên nền giao diện tối hiện đại, sử dụng thẻ ngữ nghĩa `<figure>` và `<figcaption>` theo bố cục lưới 3 cột × 2 hàng.

## Ảnh chụp minh họa

![Giao diện ex11](../docs/screenshots/ex11.png)

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Khung `.thu-vien` gồm `<header>` và `.luoi-anh` chứa 6 thẻ `<figure>` (mỗi thẻ gồm `<img>` có `alt` đầy đủ và chú thích `<figcaption>`).
- **CSS Grid & Image Sizing**:
  - Nền tối `#0f172a`, thẻ ảnh nền `#1e293b`, bo góc `10px`, `overflow: hidden`.
  - `.luoi-anh` dùng `display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;`.
  - Ảnh đồng bộ chiều cao `170px` với `object-fit: cover; display: block;` giúp 6 khung ảnh đều nhau mà không bị méo hình.

## Cách chạy

`ash
npx live-server ex11
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex11/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Toàn bộ 6 ảnh trong `images/` tải đủ, sắp xếp ngay ngắn thành 3 cột × 2 hàng.
- Các chú thích `Hình 1` đến `Hình 6` nằm gọn dưới mỗi ảnh với khoảng cách đồng đều.

## Công nghệ sử dụng

- HTML5 (`<figure>`, `<figcaption>`)
- CSS3 (CSS Grid, `object-fit: cover`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
