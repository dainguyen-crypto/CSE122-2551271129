# Bài 04: Đà Nẵng — Thành phố đáng sống

## Mô tả

Trang giới thiệu thành phố **Đà Nẵng** với tiêu đề hai dòng viết hoa, ảnh banner toàn chiều rộng bo góc, thanh tiêu đề phụ nền xanh và chữ cái đầu đoạn phóng lớn màu đỏ.

## Ảnh chụp minh họa

![Giao diện ex04](../docs/screenshots/ex04.png)

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Tiêu đề `<h1>` lồng `<span>` để tách dòng phụ `"THÀNH PHỐ ĐÁNG SỐNG"`, ảnh banner `<img class="anh-banner" src="images/da-nang.jpg">`, tiêu đề phụ `<h2>` và hai đoạn văn có nhấn mạnh bằng `<strong>`.
- **CSS**:
  - `h1` viết hoa toàn bộ (`text-transform: uppercase`), màu xanh `#1565C0`; `h1 span` hiển thị thành khối riêng (`display: block`) cỡ `0.7em`.
  - `.anh-banner` rộng `100%`, giới hạn chiều cao `max-height: 280px` và dùng `object-fit: cover` để ảnh không méo tỷ lệ.
  - `h2` nền xanh `#1565C0`, chữ trắng căn lề phải; `p::first-letter` tạo chữ cái đầu màu đỏ `#c62828` cỡ `3rem`.

## Cách chạy

`ash
npx live-server ex04
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex04/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Ảnh `images/da-nang.jpg` phủ đầy chiều rộng, giữ đúng tỷ lệ không bị kéo giãn.
- Tiêu đề `<h1>`, dải `<h2>` căn phải và Drop Cap đầu đoạn hiển thị đúng màu sắc thiết kế.

## Công nghệ sử dụng

- HTML5
- CSS3 (`object-fit`, `::first-letter`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
