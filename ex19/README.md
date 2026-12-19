# Bài 19: Trang địa danh Mũi Né – Huyền bí và quyến rũ

## Mô tả

Trang giới thiệu địa danh đồi cát Mũi Né: lưới hai cột (ảnh trái có chú thích,
chữ phải), tiêu đề vàng đồng nổi khối bằng bóng đỏ và khung nội dung viền nét
đứt, từ khoá địa danh tô đỏ đậm.

## Ảnh chụp minh họa

![Giao diện Bài 19](../docs/screenshots/ex19.png)

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── mui-ne-dunes.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<main class="mui-ne-page">` lưới hai cột; ảnh đặt trong
  `<figure class="photo-col">` kèm `<figcaption>` chú thích; `img` khai báo
  `width="500" height="325"` và `fetchpriority="high"` + `decoding="async"` (ảnh
  above-the-fold nên không dùng `loading="lazy"` — lazy sẽ làm chậm LCP); phần
  chữ là `<section class="intro" aria-label="Giới thiệu Mũi Né">`; từ khoá
  `Phan Thiết`, `Hòn Rơm` bọc `<strong class="highlight">`.
- **CSS3**: 11 design token trong `:root` (vàng đồng `#c9a227`, cam viền `#e07b00`,
  đỏ nổi bật `#e53935`), dark override 9 token; tiêu đề nổi khối bằng
  `text-shadow` hai lớp đỏ; `.intro` viền `2px dashed` bo góc; `grid-template-columns:
  300px 1fr` + `min-width: 0` cho cột chữ để text dài không vỡ cột; breakpoint
  `700px` gộp một cột.
- **Không dùng JavaScript** — bài thuần HTML/CSS.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt (không cần server, không phụ thuộc thư viện ngoài).

## Kiểm thử đã thực hiện

- Ảnh `mui-ne-dunes.jpg` đo header JPEG: đúng 500×325 khớp thuộc tính HTML.
- Chú thích ảnh nghiêng, xám, căn giữa; khung nét đứt không vỡ ở cột hẹp.
- Nền tối theo hệ điều hành; màn hẹp <700px ảnh nằm trên, chữ dưới.
