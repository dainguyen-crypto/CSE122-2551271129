/* ============ BÀI 16: TO-DO LIST ============ */

/* ----- MẢNG TRẠNG THÁI: dữ liệu duy nhất, giao diện chỉ là "bản vẽ" ----- */
const danhSach = [
  { text: "Đọc chương HTML5 cơ bản", done: true  },
  { text: "Làm bài tập CSS Grid",    done: false },
  { text: "Quay video OBS nộp bài",  done: false }
];

const formEl    = document.getElementById("form-viec");
const inputEl   = document.getElementById("input-viec");
const errorEl   = document.getElementById("loi-nhap");
const listEl    = document.getElementById("danh-sach-viec");
const counterEl = document.getElementById("chan-trang");

/* ----- Tạo 1 phần tử <li> từ 1 công việc ----- */
function taoDong(congViec, index) {
  const li = document.createElement("li");
  li.className = congViec.done ? "cong-viec hoan-thanh" : "cong-viec";
  li.dataset.index = index;                    // lưu vị trí trong mảng

  const box = document.createElement("span");
  box.className = "o-kiem";

  const title = document.createElement("span");
  title.className = "ten-viec";
  title.textContent = congViec.text;           // textContent: an toàn với "<" ">"

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "nut-xoa";
  removeBtn.textContent = "Xoá";

  li.append(box, title, removeBtn);
  return li;
}

/* ----- VẼ LẠI toàn bộ danh sách + bộ đếm ----- */
function veLai() {
  listEl.replaceChildren();

  if (danhSach.length === 0) {
    const empty = document.createElement("li");
    empty.className = "trong";
    empty.textContent = "Chưa có việc nào. Thêm việc mới nhé!";
    listEl.appendChild(empty);
  } else {
    danhSach.forEach((congViec, index) => listEl.appendChild(taoDong(congViec, index)));
  }

  demViec();
}

/* ----- Tự động đếm số việc CHƯA hoàn thành ----- */
function demViec() {
  const conLai = danhSach.filter((congViec) => !congViec.done).length;
  counterEl.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

/* ----- Ẩn dòng báo lỗi khi người dùng nhập hợp lệ ----- */
function anLoi() {
  errorEl.hidden = true;
  errorEl.textContent = "";
}

/* ----- THÊM: submit của <form> bắt cả nút Thêm lẫn phím Enter ----- */
formEl.addEventListener("submit", (event) => {
  event.preventDefault();                      // chặn trình duyệt tải lại trang

  const text = inputEl.value.trim();
  if (text === "") {                           // validation: không cho rỗng
    errorEl.textContent = "Nhập tên công việc trước khi thêm.";
    errorEl.hidden = false;
    inputEl.focus();
    return;
  }

  anLoi();
  danhSach.push({ text, done: false });
  inputEl.value = "";                          // xoá trắng ô nhập
  inputEl.focus();
  veLai();
});

/* ----- ĐÁNH DẤU / XOÁ: gắn 1 listener cho cả ul (event delegation) ----- */
listEl.addEventListener("click", (event) => {
  const item = event.target.closest(".cong-viec");
  if (!item) return;                           // click vào dòng trống -> bỏ qua

  const index = Number(item.dataset.index);

  if (event.target.closest(".nut-xoa")) {
    danhSach.splice(index, 1);                 // xoá khỏi mảng -> vẽ lại số thứ tự
  } else {
    danhSach[index].done = !danhSach[index].done;
  }

  veLai();
});

/* ----- Khởi động ----- */
veLai();
