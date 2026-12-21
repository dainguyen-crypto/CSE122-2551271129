# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả

**Thư viện ảnh 6 danh thắng Việt Nam** xếp lưới 3 cột; mỗi ô ảnh bo góc,
rê chuột (hoặc Tab bàn phím) thì ảnh phóng to mượt `scale(1.12)` bên trong
khung cắt tràn `overflow: hidden`, kèm lớp phủ tên địa danh bằng gradient
`position: absolute` ở đáy ô ảnh.

## Ảnh chụp minh họa

![Giao diện Bài 23](screenshots/ex23.png)

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── screenshots/
    └── ex23.png
```

Tên ảnh giữ **nguyên văn theo đề** (`1-vinh-ha-long.jpg` … `6-phong-nha.jpg`).

## Đặc tả kỹ thuật (theo đề)

- Lưới 3 cột, khoảng cách đều giữa các ô.
- Mỗi ô ảnh: bo góc `12px`, bóng mềm, `overflow: hidden`; `<img>` cao
  `180px`, `object-fit: cover`.
- Hover: `transform: scale(1.12)` chuyển đổi mượt.
- Lớp phủ tên địa danh: `position: absolute` + `linear-gradient` từ trong
  suốt xuống đáy, chữ trắng.
- Bàn phím: `:focus-visible` trên thẻ kích hoạt đúng hiệu ứng như hover.
- Responsive: `900px` → 2 cột, `600px` → 1 cột; nền tối theo hệ thống.

## Cài đặt

Không cần cài đặt gì — chỉ mở tệp `ex23/index.html` bằng trình duyệt.

## Cách chạy

```bash
npx live-server ex23
# hoặc
python -m http.server 8000
```

Mở `http://localhost:8000/ex23/`.

## Kiểm thử

- Rê chuột vào ảnh: ảnh phóng to trong khung, caption hiện trên lớp gradient.
- Tab qua 6 thẻ: cùng hiệu ứng phóng to + viền focus hiển thị.
- Thu cửa sổ qua mốc `900px` và `600px`: lưới co 2 cột rồi 1 cột.
- Ảnh có `width`/`height` khai báo — tải chậm không nhảy layout.
- Console không lỗi, không request 404.

## Công nghệ sử dụng

- HTML5 (`<figure>` / `<figcaption>`)
- CSS3 (Grid, `transform`, `transition`, gradient overlay, `:focus-visible`)

## Tác giả

- **Sinh viên**: Nguyen Khac Dai (`dainguyen-crypto`) — MSSV: `2551271129`
- **Repository**: https://github.com/dainguyen-crypto/CSE122-2551271129
