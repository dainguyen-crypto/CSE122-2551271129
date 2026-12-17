# Bài 06: Các món ngon Hà Nội

## Mô tả

Trang trình bày bảng danh sách **8 món ngon Hà Nội** với bố cục 2 cột (ảnh minh họa bên trái, bảng dữ liệu xen kẽ màu dòng bên phải) trên nền kem ấm.

## Ảnh chụp minh họa

![Giao diện ex06](../docs/screenshots/ex06.png)

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Tiêu đề `<h1>`, khung `.bo-cuc` chứa ảnh `images/Bat.gif` và bảng `<table>` gồm `<thead>` (cột `STT`, `Tên món ăn`) và `<tbody>` với 8 dòng món ăn.
- **CSS Grid & Table Styling**:
  - Bố cục `.bo-cuc` dùng `grid-template-columns: 220px 1fr; gap: 24px;`.
  - Bảng gộp viền (`border-collapse: collapse`), đầu bảng nền cam đậm `#e65100` chữ trắng, cột `STT` rộng `60px` căn giữa, cột tên món căn trái.
  - Tạo hiệu ứng sọc ngựa vằn (zebra striping) bằng `tbody tr:nth-child(odd)` (`#ffffff`) và `tbody tr:nth-child(even)` (`#fdf8ef`).

## Cách chạy

`ash
npx live-server ex06
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex06/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Ảnh `images/Bat.gif` hiển thị cân đối bên trái (`max-width: 100%; height: auto`).
- Bảng gồm đủ 8 món ăn, màu nền xen kẽ từng dòng rõ ràng, dễ theo dõi.

## Công nghệ sử dụng

- HTML5 (Table semantics)
- CSS3 (CSS Grid, `:nth-child` selectors)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
