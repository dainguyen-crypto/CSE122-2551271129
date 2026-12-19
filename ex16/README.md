# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả

Ứng dụng to-do list thuần JavaScript: thêm công việc mới (có kiểm tra dữ liệu nhập),
đánh dấu hoàn thành, xoá từng việc và tự động đếm số việc chưa hoàn thành.
Giao diện tím sáng, hỗ trợ nền tối, thu nhỏ màn hình và giảm chuyển động.

## Ảnh chụp minh họa

![Giao diện Bài 16](../docs/screenshots/ex16.png)

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: `<main>` bọc `<article class="app">`; form thêm việc có `novalidate` với
  `<label class="sr-only">` cho ô nhập; hộp lỗi `#input-error` dùng `role="alert"` +
  `aria-live="assertive"`; danh sách `<ul id="task-list">`; footer đếm việc còn lại có
  `aria-live="polite"`.
- **CSS3**: 18 design token trong `:root` (chính `#6d28d9`); override 16 token trong
  `@media (prefers-color-scheme: dark)`; `:focus-visible` vẽ vòng `--ring`; breakpoint
  `700px` / `480px`; tôn trọng `@media (prefers-reduced-motion: reduce)`.
- **JavaScript (ES6+)**: mảng `tasks` là nguồn dữ liệu duy nhất, `render()` vẽ lại từ mảng;
  tạo phần tử bằng `document.createElement` + `textContent` (an toàn với `<` `>`);
  ô đánh dấu là `<button class="checkbox" aria-pressed>` nên Tab tới được và máy đọc màn
  hình đọc được trạng thái; toggle sửa tại chỗ để giữ focus bàn phím; bỏ qua chuỗi trống
  và báo lỗi bằng tiếng Việt.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt (không cần server, không phụ thuộc thư viện ngoài).

## Kiểm thử đã thực hiện

- Thêm / đánh dấu / xoá / đếm lại số việc chưa hoàn thành — đúng trên Chrome.
- Nhập chuỗi trống → hiện thông báo lỗi, không thêm dòng mới.
- Điều hướng bằng phím: Tab tới nút đánh dấu, Enter/Space đổi trạng thái, focus không nhảy
  khỏi nút sau khi toggle (lỗi a11y đã sửa ở commit `fix(ex16): make task checkbox keyboard-operable`).
- Nền tối tự đổi theo hệ điều hành; tắt animation bằng `prefers-reduced-motion`.
