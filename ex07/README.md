# Bài 07: Chương trình khuyến mãi Double Rich

## Mô tả

Trang thông tin quảng bá **“Công nghệ dầu gội dưỡng tóc mới — TỎA SÁNG CÙNG DOUBLE RICH”**, trình bày theo bố cục chia cột có đường kẻ dọc ở giữa, kèm ảnh sản phẩm thả nổi và các mục thể lệ tham gia, nhận giải.

## Ảnh chụp minh họa

![Giao diện ex07](../docs/screenshots/ex07.png)

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<article class="khung-km">` gồm `<header>` chứa `<h1>`, dải tiêu đề phụ `.dai-phu`, khối nội dung `.than-bai` gồm cột trái, đường ngăn `.ket-vo`, cột phải (ảnh `images/DoubleRich.jpg`, mục *Sản phẩm khuyến mãi*, *Đối tượng tham gia*) và khối `.nhan-giai` (*Cách thức nhận giải*).
- **CSS Grid & Styling**:
  - `.khung-km` rộng `860px`, nền trắng, `box-shadow`.
  - Dải tiêu đề chính nền đỏ `#C8102E` chữ trắng in nghiêng; dải phụ `.dai-phu` nền hồng nhạt `#FBE3E8` chữ `#C8102E`.
  - `.than-bai` chia lưới `grid-template-columns: 1fr 1px 1fr` tạo đường kẻ dọc `#CCCCCC` ở giữa.
  - Dùng `::before { content: "□ "; }` trước mỗi `<h2>` để tạo ký hiệu ô vuông đầu mục.

## Cách chạy

`ash
npx live-server ex07
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex07/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Ảnh `images/DoubleRich.jpg` (`width: 200px; float: right`) nằm gọn bên phải nội dung cột phải.
- Đường kẻ dọc phân tách ở giữa hiển thị liền mạch, chữ tiêu đề và nội dung căn lề ngay ngắn.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, Float, `::before` pseudo-element)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
