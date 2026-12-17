# Bài 03: Giới thiệu Vịnh Hạ Long

## Mô tả

Trang bài viết giới thiệu di sản thiên nhiên thế giới **Vịnh Hạ Long** với đoạn mở đầu (sapo) nổi bật, chữ cái đầu đoạn phóng lớn (Drop Cap) và ảnh minh họa căn phải trong khung bài viết trên nền xanh đại dương.

## Ảnh chụp minh họa

![Giao diện ex03](../docs/screenshots/ex03.png)

## Cấu trúc thư mục

```text
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Dùng `<article class="bai-viet">` gồm `<h1>`, đoạn tóm tắt `<p class="sapo">`, ảnh `images/vinh-ha-long.jpg` và các đoạn nội dung `<p class="than-bai">`.
- **CSS hiện đại**:
  - `body` dùng nền chuyển sắc xanh biển `linear-gradient(180deg, #7ec8e3, #0a5c8a)`.
  - `.bai-viet` có `max-width: 820px`, `display: flow-root` để tự chứa phần tử `float` bên trong mà không tràn khung.
  - Tạo chữ cái lớn đầu đoạn bằng pseudo-element `p.than-bai::first-letter` (`font-size: 3em; float: left`).

## Cách chạy

`ash
npx live-server ex03
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex03/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Khối sapo nền xanh đậm `#0b3d5c` chữ trắng in nghiêng hiển thị rõ ràng phía trên bài viết.
- Ảnh `images/vinh-ha-long.jpg` nằm gọn bên phải, chữ cái đầu mỗi đoạn `.than-bai` phóng lớn đúng kiểu Drop Cap.

## Công nghệ sử dụng

- HTML5
- CSS3 (`flow-root`, `::first-letter`, Linear Gradient)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
