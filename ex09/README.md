# Bài 09: Trang Hồ sơ cá nhân (CV Online)

## Mô tả

Trang hồ sơ cá nhân trực tuyến (**Nguyễn Văn An**) được trình bày theo dạng thẻ CV 2 cột: cột trái nền xanh đậm chứa ảnh đại diện chữ tròn tạo bằng CSS và thông tin liên hệ, cột phải nền trắng trình bày giới thiệu, kỹ năng, học vấn và liên kết.

## Ảnh chụp minh họa

![Giao diện ex09](../docs/screenshots/ex09.png)

## Cấu trúc thư mục

```text
ex09/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<article class="the-cv">` chia thành `<aside class="cot-trai">` (avatar chữ `.avatar`, `<h1>`, `.chuc-danh`, danh sách `.lien-he`) và `<section class="cot-phai">` (các mục *Giới thiệu*, danh sách chip `.ky-nang`, *Học vấn*, *Liên kết*).
- **CSS Grid & Flexbox**:
  - `.the-cv` rộng `860px`, bo góc `12px`, `grid-template-columns: 280px 1fr`.
  - Cột trái dùng `linear-gradient(180deg, #1565C0, #0d3f7a)`, hình tròn `.avatar` (`110px × 110px`, `border-radius: 50%`) vẽ hoàn toàn bằng CSS và căn giữa chữ bằng Flexbox.
  - Danh sách kỹ năng `.ky-nang` dùng `display: flex; flex-wrap: wrap; gap: 10px;` tạo các thẻ chip bo tròn `border-radius: 999px`.

## Cách chạy

`ash
npx live-server ex09
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex09/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Avatar chữ tròn `"NA"` căn giữa gọn gàng trên cột trái màu xanh chuyển sắc.
- Các chip kỹ năng (`HTML5`, `CSS3`, `JavaScript`, `Bootstrap`, `Git`) tự xuống dòng cân đối trên cột phải.

## Công nghệ sử dụng

- HTML5 (`<article>`, `<aside>`, `<section>`)
- CSS3 (CSS Grid, Flexbox, Linear Gradient, Border Radius)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
