# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả

Một bức ảnh hoa hồng và 13 nút hiệu ứng (Gray, Xray, Invert, FlipH, FlipV, Glow,
Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha). Toàn bộ đổi hiệu ứng
bằng CSS thuần — không một dòng JavaScript.

## Ảnh chụp minh họa

![Giao diện Bài 20](../docs/screenshots/ex20.png)

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── rose.gif
```

## Yêu cầu & Đặc tả kỹ thuật

- **Không dùng JavaScript**: 13 `<input type="radio" name="fx">` đặt ngang hàng với
  `.photo-frame` trong `<main>`; mỗi hiệu ứng là một rule
  `#fx-xxx:checked ~ .photo-frame .fx-image` — radio loại trừ nhau nên không cần
  script gỡ lớp cũ. Nhấn nút là `<label for>` nên không cần chung cha với radio.
- **CSS3 Filter/Transform**: `grayscale`, `invert` kết hợp `contrast`/`brightness`
  (Xray), `blur(5px)`, `opacity(.3)`, `drop-shadow` nhiều lớp (Glow, Bold Shadow),
  `box-shadow` (bóng chữ nhật) đối chiếu `drop-shadow` (bóng theo đường viền thật),
  `transform: scaleX/scaleY(-1)` (FlipH/FlipV), `mask-image` radial-gradient kèm
  tiền tố `-webkit-` cho Safari.
- **SVG Filter**: hiệu ứng Wave gọi `filter: url(#wave-filter)` —
  `feTurbulence` + `feDisplacementMap` định nghĩa trong `<svg class="svg-defs">`;
  SVG ẩn bằng `position:absolute; width:0` chứ không `display:none` (có trình
  duyệt mất luôn bộ lọc).
- **Accessibility**: `h1.sr-only`; thanh nút `role="group"` + `aria-label`; radio
  ẩn bằng opacity/kích thước (vẫn nhận focus) và `:focus-visible` vẽ vòng lên
  label tương ứng; ảnh GIF có `alt` + `width`/`height`.
- **CSS khác**: chữ "Special For You" tạo gradient cắt theo nét chữ
  (`background-clip: text`); `transition` mượt khi đổi hiệu ứng và tắt theo
  `prefers-reduced-motion`; breakpoint `520px`.
- **Ghi chú thiết kế**: bài này không dùng design token `:root` hay chế độ tối —
  nền tối `#05080c` là thiết kế cố định của đề (phòng lab ảnh trên nền đen).

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt (không cần server, không phụ thuộc thư viện ngoài).

## Kiểm thử đã thực hiện

- Cả 13 nút: mỗi nút đúng một hiệu ứng, nút đang chọn nền xanh `#0d6efd`; Tab đủ 13
  radio và vòng focus hiện trên label.
- Wave render gợn sóng thật (bộ lọc SVG hoạt động khi mở bằng file://).
- `aria-live` từng đặt trên `.photo-frame` nhưng nội dung trong đó không bao giờ
  đổi chữ — đã gỡ (`fix(ex20): drop the aria-live region that never announces`).
