# Bài 10: Biểu mẫu liên hệ (HTML5 Form)

## Mô tả

Trang biểu mẫu **“Liên hệ với chúng tôi”** gồm phần đầu thẻ màu xanh ngọc, các trường nhập liệu bố cục 2 cột (*Họ và tên*, *Email*, *Số điện thoại*, *Chủ đề*), vùng nhập nội dung dài, ô xác nhận checkbox và cụm nút *Gửi liên hệ* / *Nhập lại*.

## Ảnh chụp minh họa

![Giao diện ex10](../docs/screenshots/ex10.png)

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5 Form**:
  - Dùng `<article class="the-form">` chứa `<header>` và `<form>`.
  - Gắn `<label for="...">` cho từng trường: `type="text"`, `type="email"`, `type="tel"`, `<select>`, `<textarea>`, `<input type="checkbox">` và cặp nút `type="submit"` / `type="reset"`.
- **CSS Grid & Flexbox**:
  - `.the-form` rộng `660px`, bo góc `12px`, phần đầu nền xanh ngọc `#0f766e`.
  - Nhóm trường song song `.dong-2-cot` dùng `grid-template-columns: 1fr 1fr; gap: 16px;`.
  - Hỗ trợ trạng thái `:focus` đổi màu viền input sang `#0f766e` và nhóm nút `.dong-nut` căn ngang bằng Flexbox.

## Cách chạy

`ash
npx live-server ex10
# hoặc
python -m http.server 8000
`

Mở trực tiếp tệp `ex10/index.html` bằng trình duyệt web hoặc **Live Server**.

## Kiểm tra hiển thị

- Click vào nhãn từng ô nhập liệu sẽ tự động focus vào ô tương ứng.
- Bấm nút **Nhập lại** khôi phục giá trị form về trạng thái ban đầu.

## Công nghệ sử dụng

- HTML5 (Form controls & labels)
- CSS3 (CSS Grid, Flexbox, `:focus` state)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
