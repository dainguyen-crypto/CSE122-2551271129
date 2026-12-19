# Bài 18: Bài viết Bông điên điển & Danh sách ẩm thực 2 cột

## Mô tả

Trang bài viết báo chí: tiêu đề cam hai dòng, lưới hai cột (bài viết + ảnh minh
họa), chữ cái đầu thả lớn (drop cap) và hộp "Hương vị miền Nam" viền xanh với
danh sách món ăn chia hai cột.

## Ảnh chụp minh họa

![Giao diện Bài 18](../docs/screenshots/ex18.png)

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── sesbania-flower.jpg
    └── list-bullet.gif
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<main>` → `<article>` → `<header>` chứa `h1` (có `span` phụ đề xuống
  dòng riêng); lưới `.article-grid` gồm `.article-body` (2 đoạn) và ảnh đặt trong
  `<figure class="photo-col">`; hộp phụ là `<aside class="southern-flavors">` với
  `h2` + `ul` 7 món.
- **CSS3**: 7 design token trong `:root` (cam `#e65100`, xanh hộp `#2e7d32`), dark
  override 6 token; drop cap bằng `.article-body p:first-of-type::first-letter`
  (float trái, 3rem); `h1 span { font-size: .6em }` tự theo cỡ tiêu đề; danh sách
  hai cột bằng `columns: 2` + `break-inside: avoid`, bullet `»` qua
  `list-style-image: url("../images/list-bullet.gif")` (đường dẫn tính từ `css/`);
  ảnh `aspect-ratio: 4/3` + `object-fit: cover` + nền chờ khi chưa tải; breakpoint
  `700px` (gộp cột, ảnh nhảy lên đầu nhờ `order: -1`, list về 1 cột).
- **Không dùng JavaScript** — bài thuần HTML/CSS.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt (không cần server, không phụ thuộc thư viện ngoài).

## Kiểm thử đã thực hiện

- Ảnh `sesbania-flower.jpg` đo header JPEG: đúng 180×133 khớp thuộc tính HTML (không lệch CLS).
- Bullet GIF 15×10 render hai cột, không món nào bị cắt đôi qua cột.
- Nền tối theo hệ điều hành; màn hẹp <700px ảnh lên đầu, list về một cột.
