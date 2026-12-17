# Bài 08: Trang chuyên mục "Ai? Cái gì? Ở đâu? ..."

## Mô tả

Trang tin tức tổng hợp gồm phần đầu trang, thanh điều hướng chuyên mục bên trái (*Tình yêu và gia đình*, *Sức khỏe*, *Du lịch*, *Ẩm thực*, *Âm nhạc*) và vùng nội dung chính chứa các bài viết ngắn kèm ảnh minh họa.

## Ảnh chụp minh họa

![Giao diện ex08](../docs/screenshots/ex08.png)

## Cấu trúc thư mục

```text
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── Nhac_dan_ca.jpg
    ├── Suc_khoe_03.jpg
    ├── comtrua.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    └── traucau.jpg
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Khung `.khung-trang` gồm `<header class="dau-trang">`, thanh điều hướng `<nav class="menu-trai">` sử dụng liên kết neo (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`) và `<main class="noi-dung">` chia từng `<section>` chứa các `<article>`.
- **CSS Grid & Cuộn mượt**:
  - `html { scroll-behavior: smooth; }` cho phép cuộn mượt tới từng chuyên mục khi bấm menu trái.
  - `.khung-trang` rộng `940px`, phần `.than-trang` dùng `grid-template-columns: 210px 1fr`.
  - Thanh tiêu đề chuyên mục `.bar-muc` nền xanh `#1668C1`, chữ trắng, bo góc `4px`; ảnh minh họa `.anh-nho` rộng `140px` đặt `float: right`.

## Cách chạy

`ash
npx live-server ex08
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex08/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Toàn bộ 7 hình ảnh trong `images/` hiển thị đầy đủ cạnh từng bài viết.
- Khi bấm các mục trong thanh điều hướng bên trái, trang cuộn tới đúng chuyên mục tương ứng.

## Công nghệ sử dụng

- HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`)
- CSS3 (CSS Grid, `scroll-behavior: smooth`, Float)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
