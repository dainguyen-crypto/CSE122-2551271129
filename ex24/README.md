# Bài 24: Bảng giá 3 gói khóa học (Pricing Table)

## Mô tả

**Bảng giá ba gói** (Starter · Pro · Team) dựng bằng CSS thuần, không dùng
framework: lưới 3 cột đều nhau, gói Pro ở giữa nổi bật bằng viền + nâng
`translateY` + bóng màu nhận diện; ba nút CTA thẳng hàng đáy nhờ `flex: 1`
trên danh sách quyền lợi.

## Ảnh chụp minh họa

![Giao diện Bài 24](screenshots/ex24.png)

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── css/
│   └── style.css
└── screenshots/
    └── ex24.png
```

## Đặc tả kỹ thuật (theo đề)

- Lưới `repeat(3, 1fr)`; **không nạp Bootstrap**.
- Gói giữa nổi bật: viền `2px solid #4f46e5`, `translateY(-10px)`,
  bóng `rgba(79, 70, 229, 0.22)`.
- Nội dung 3 gói nguyên văn đề: Starter `0đ` (12 bài HTML/CSS · Video hướng
  dẫn · Hỗ trợ qua email · "Bắt đầu") · Pro `499k/tháng` (30 bài HTML/CSS/JS ·
  Bootstrap 6 · Chấm bài + phản hồi · Hỗ trợ 1-1 · "Đăng ký ngay" nền
  `#4f46e5` chữ trắng) · Team `1.2 tr/tháng` (Mọi quyền lợi gói Pro · Dự án
  nhóm · Mentor riêng · "Liên hệ").
- 3 thẻ cao bằng nhau, nút CTA thẳng đáy nhờ `flex: 1` trên `.features`.
- ≤ `768px`: 1 cột, bỏ `translateY` của gói Pro.
- Nhãn gói (`CƠ BẢN` / `PHỔ BIẾN NHẤT` / `NÂNG CAO`) là hộp `inline-flex`
  canh giữa; nút có `:focus-visible` ring; tôn trọng `prefers-reduced-motion`.

## Cài đặt

Không cần cài đặt gì — chỉ mở tệp `ex24/index.html` bằng trình duyệt.

## Cách chạy

```bash
npx live-server ex24
# hoặc
python -m http.server 8000
```

Mở `http://localhost:8000/ex24/`.

## Kiểm thử

- 3 nút CTA thẳng hàng đáy dù số dòng quyền lợi khác nhau (test `flex: 1`).
- Tab tới từng nút CTA: viền focus xuất hiện; mỗi nút có `aria-label` riêng.
- Thu cửa sổ ≤ `768px`: xếp 1 cột, gói Pro không còn bị nâng.
- Bật giảm chuyển động trong OS: hover không còn bay/nâng thẻ.
- Console không lỗi.

## Công nghệ sử dụng

- HTML5
- CSS3 (Grid, Flexbox, custom properties, Media Queries)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
