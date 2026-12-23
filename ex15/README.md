# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả

Ứng dụng **Máy tính bỏ túi (Calculator)** hỗ trợ nhập biểu thức nhiều phép tính ưu tiên toán học (`+`, `−`, `×`, `÷`, `%`, `( )`), số thập phân, xóa sạch (`C`), nhập từ bàn phím và xử lý các trường hợp ngoại lệ như chia cho 0 hoặc lỗi cú pháp.

## Ảnh chụp minh họa

![Giao diện Bài 15](screenshots/ex15.png)

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── screenshots/
│   └── ex15.png
└── js/
    └── script.js
```

## Yêu cầu & Đặc tả kỹ thuật

- **HTML5**: Vỏ máy tính `<div class="may-tinh">`, màn hình `.man-hinh` gồm 2 dòng (`.phep-tinh` và `.ket-qua`), bàn phím 19 nút bấm theo lưới 4 cột × 5 hàng, nạp `js/script.js` trước `</body>` với `defer`.
- **CSS3**:
  - `.may-tinh` rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
  - `.man-hinh` nền `#022c22`, chữ `#4ade80`, font monospace, căn phải; `.ket-qua` cỡ `34px`.
  - Lưới bàn phím `grid-template-columns: repeat(4, 1fr)`: nút số `0–9` và `.` nền `#25313f` (nút `0` kéo dài `grid-column: span 2`), phép tính `+`, `−`, `×`, `÷`, `%`, `( )` nền `#0d6efd`, nút `C` nền `#dc2626`, nút `=` nền `#16a34a`.
- **JavaScript (ES6+)**:
  - Tự xây dựng bộ tách token (`tokenize`) và phân tích đệ quy (`evaluateTokens`) thay vì dùng `eval()` hay `new Function()`.
  - Hỗ trợ thứ tự ưu tiên nhân/chia trước cộng/trừ, dấu ngoặc đơn, phần trăm (`%`), số âm, chia cho 0 (`Lỗi chia 0`) và phím tắt bàn phím (`0–9`, `+ - * / % ( )`, `Enter`, `Backspace`, `Escape`).

## Cách chạy

```bash
npx live-server ex15
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại địa chỉ `http://localhost:8000/ex15/`.

## Kiểm thử chức năng & ngoại lệ

- `12 + 8 × 3` → bấm `=` → hiển thị `36` (đúng thứ tự ưu tiên `×` trước `+`).
- `(10 + 5) × 2` → `30`; `50% × 200` → `100`.
- `10 ÷ 0` → hiển thị `Lỗi chia 0`; biểu thức thiếu ngoặc/toán hạng → `Lỗi biểu thức`.
- Bấm `C` hoặc `Escape` → xóa sạch biểu thức về `0`.

## Kết quả kiểm toán tự động (probe giả lập phím, headless Chrome)

Bản cuối đạt **25/25 assertion** (đo 21/12). Bốn khuyết điểm thật tìm ra từ audit 18/12
đã sửa bằng commit riêng:

- `Ctrl+C` / `Cmd+C` / `Ctrl+Alt+…` không còn nhập số hay xóa màn hình — keydown bỏ qua
  tổ hợp phím gợi ý (guard `ctrlKey/metaKey/altKey`, sửa `f982aeb`);
- Focus đang nằm trên nút: Enter/Space dùng click native, không bị xử lý hai lần
  (`f982aeb`);
- Dấu `-` đầu biểu thức thay được bằng phép toán khác (`69cc18d`);
- `prefers-reduced-motion: reduce` tắt transition/scale của nút (`08eccf1`).

Ca biểu thức đã kiểm chứng: `2+3*4→14`, `2*(3+4)→14`, `(2+3)*4→20`, `50%→0.5`,
`0.1+0.2→0.3` (làm tròn 12 chữ số), `5/0→Lỗi chia 0`, `(1→Lỗi biểu thức` (không tự
đóng ngoặc), `(1)→1`, `9*9*9*9*9→kết quả hợp lệ`, `Escape→0`.

Chuỗi độc hại không tới được parser: `constructor`, `[]` bị lọc ký tự từng ký tự →
biểu thức rỗng, giữ nguyên `0`; `alert(1)` còn lại `(1)` → `1`. Mã **không dùng**
`eval`/`new Function`.

## Quyết định đặt tên

Bảng thông số đề bài (id 51) ấn định `.may-tinh`, `.man-hinh`, `.phep-tinh`,
`.ket-qua` — giữ nguyên tên tiếng Việt theo đề.

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, CSS Grid, Flexbox, Media Queries)
- JavaScript ES6+ (Recursive Descent Expression Evaluator)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
