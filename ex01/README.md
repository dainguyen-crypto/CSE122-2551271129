# Bài 01: Trang thơ Bốn mùa

## Mô tả

Trang web trình bày bài thơ **Bốn mùa** gồm ba khổ thơ xen kẽ các đường kẻ phân cách, đặt trong một khung thẻ căn giữa màn hình với bảng màu tương phản rõ ràng giữa khổ xanh và khổ đỏ.

## Ảnh chụp minh họa

![Giao diện ex01](../docs/screenshots/ex01.png)

## Cấu trúc thư mục

```text
ex01/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Dùng `<article class="khung-tho">` bao toàn bộ bài thơ, thẻ `<h1>` cho tiêu đề `"BỐN MÙA"`, ba thẻ `<p class="kho ...">` kết hợp `<br>` ngắt dòng và `<hr>` ngăn cách giữa các khổ.
- **CSS Variables (`:root`)**: Khai báo các biến màu `--nen-khung` (`#fffde7`), `--vien-khung` (`#9e9e9e`), `--nen-tieu-de` (`#ffd9e6`), `--mau-do` (`#d40000`) và `--mau-xanh` (`#0033cc`).
- **Bố cục & Kiểu chữ**: Dùng Flexbox trên `body` để căn giữa khung thơ (`width: 640px; max-width: 100%`), phông chữ `"Times New Roman", serif`, các khổ thơ in nghiêng với `line-height: 1.7`.

## Cách chạy

`ash
npx live-server ex01
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex01/index.html` bằng trình duyệt web hoặc sử dụng tiện ích **Live Server** trong VS Code.

## Kiểm tra hiển thị

- Tiêu đề `"BỐN MÙA"` hiển thị chữ đỏ trên nền hồng nhạt, căn giữa.
- Ba khổ thơ hiển thị đúng màu xen kẽ (xanh – đỏ – xanh) với hai đường kẻ ngang màu xanh dài `55%` khung.
- Khung thơ co giãn gọn khi thu hẹp cửa sổ trình duyệt nhờ `max-width: 100%`.

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, Flexbox)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
