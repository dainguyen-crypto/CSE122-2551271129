# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả

Trang **hệ thống bài tập Lập trình Web** dựng bố cục 4 vùng (banner · menu ·
nội dung · quảng cáo) bằng `grid-template-areas` — thay thế hoàn toàn thẻ
`<frameset>` lỗi thời; có bản tối theo hệ thống, tự gộp 1 cột trên màn hẹp.

## Ảnh chụp minh họa

![Giao diện Bài 21](screenshots/ex21.png)

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
└── screenshots/
    └── ex21.png
```

Tên ảnh giữ **nguyên văn theo đề** (`LogoTT.gif`, `Nen_banner.jpg`,
`Qcao01.gif`, `Qcao02.gif`).

## Đặc tả kỹ thuật (theo đề)

- Bản đồ vùng: `grid-template-areas: "banner banner banner" "menu main ads"`
  với cột `200px 1fr 180px`; dòng `auto 1fr` để banner không bị kéo cao.
- Banner: nền đỏ `#C62828` + ảnh nền `Nen_banner.jpg` (lớp phủ gradient đỏ
  giữ chữ đọc được), trái là `LogoTT.gif`, tiêu đề "Hệ thống bài tập Lập
  trình Web".
- Menu dọc 200px: gradient `#C62828 → #8E0000`, đúng 4 liên kết: Ngôn ngữ
  HTML · Ngôn ngữ JavaScript · Các đối tượng trong JavaScript · CSS và bố
  cục hiện đại.
- Nội dung: khối bài tập HTML cơ bản, dải danh sách bài nền vàng, hộp mẫu.
- Cột quảng cáo phải: `Qcao01.gif`, `Qcao02.gif`.
- ≤ `720px`: bỏ 3 cột, xếp chồng banner → menu → main → ads.

## Cài đặt

Không cần cài đặt gì — chỉ mở tệp `ex21/index.html` bằng trình duyệt.

## Cách chạy

```bash
npx live-server ex21
# hoặc
python -m http.server 8000
```

Mở `http://localhost:8000/ex21/`.

## Kiểm thử

- Resize qua mốc `720px`: 4 vùng → 1 cột theo đúng thứ chồng.
- Banner cao sát nội dung (không bị `min-height: 100vh` kéo giãn).
- Hệ thống đang Dark mode: nền/chữ đổi, banner vẫn giữ nhận diện đỏ.
- Tab qua menu: hover/focus-visible hiện rõ nền đậm + outline.
- Console không lỗi, không request 404.

## Công nghệ sử dụng

- HTML5 (`<header>` / `<nav>` / `<main>` / `<aside>`)
- CSS3 (Grid Areas, custom properties, gradient, Media Queries)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
