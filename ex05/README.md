# Bài 05: Công ty Hoa tươi Nhân Ái

## Mô tả

Trang giới thiệu doanh nghiệp **Công ty Hoa tươi Nhân Ái** sử dụng bố cục 2 cột gồm cột ảnh hoa hồng bên trái và cột nội dung giới thiệu, thông tin liên hệ cùng dòng bản quyền bên phải.

## Ảnh chụp minh họa

![Giao diện ex05](../docs/screenshots/ex05.png)

## Cấu trúc thư mục

```text
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Tiêu đề `<h1>`, vùng chia cột `.bo-cuc-2-cot` gồm khối ảnh `images/Rose.gif` và khối `.noi-dung` chứa hai đề mục `<h2 class="nhan-muc">`, danh sách không thứ tự `<ul>` kiểu vuông (`.ds-vuong`) và tròn (`.ds-tron`), kèm dòng bản quyền cuối trang.
- **CSS Grid**: Dùng `display: grid; grid-template-columns: 220px 1fr; gap: 24px;` cho `.bo-cuc-2-cot`.
- **Kiểu dáng**: Tiêu đề chính màu `#c2185b`, nhãn mục `.nhan-muc` có nền hồng `#ffc0cb` dạng `inline-block`, dòng bản quyền căn giữa gạch chân màu `#0000ee`.

## Cách chạy

`ash
npx live-server ex05
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex05/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Ảnh động `images/Rose.gif` hiển thị ở cột trái `220px`, không đè lên cột nội dung bên phải.
- Hai danh sách gạch đầu dòng hình vuông và hình tròn tách biệt rõ ràng dưới từng nhãn hồng.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
