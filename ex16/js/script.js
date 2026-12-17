/* ============ BÀI 16: TO-DO LIST ============ */

/* ----- MẢNG TRẠNG THÁI: dữ liệu duy nhất, giao diện chỉ là "bản vẽ" ----- */
const tasks = [
  { text: "Đọc chương HTML5 cơ bản", done: true  },
  { text: "Làm bài tập CSS Grid",    done: false },
  { text: "Quay video OBS nộp bài",  done: false }
];

const formEl    = document.getElementById("todo-form");
const inputEl   = document.getElementById("new-task");
const errorEl   = document.getElementById("input-error");
const listEl    = document.getElementById("task-list");
const counterEl = document.getElementById("counter");

/* ----- Tạo 1 phần tử <li> từ 1 công việc ----- */
function createItem(task, index) {
  const li = document.createElement("li");
  li.className = task.done ? "todo-item done" : "todo-item";
  li.dataset.index = index;                    // lưu vị trí trong mảng

  const box = document.createElement("span");
  box.className = "checkbox";

  const title = document.createElement("span");
  title.className = "title";
  title.textContent = task.text;           // textContent: an toàn với "<" ">"

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "delete-btn";
  removeBtn.textContent = "Xoá";

  li.append(box, title, removeBtn);
  return li;
}

/* ----- VẼ LẠI toàn bộ danh sách + bộ đếm ----- */
function render() {
  listEl.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Chưa có việc nào. Thêm việc mới nhé!";
    listEl.appendChild(empty);
  } else {
    tasks.forEach((task, index) => listEl.appendChild(createItem(task, index)));
  }

  updateCounter();
}

/* ----- Tự động đếm số việc CHƯA hoàn thành ----- */
function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  counterEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

/* ----- Ẩn dòng báo lỗi khi người dùng nhập hợp lệ ----- */
function clearError() {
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

  clearError();
  tasks.push({ text, done: false });
  inputEl.value = "";                          // xoá trắng ô nhập
  inputEl.focus();
  render();
});

/* ----- ĐÁNH DẤU / XOÁ: gắn 1 listener cho cả ul (event delegation) ----- */
listEl.addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) return;                           // click vào dòng trống -> bỏ qua

  const index = Number(item.dataset.index);

  if (event.target.closest(".delete-btn")) {
    tasks.splice(index, 1);                 // xoá khỏi mảng -> vẽ lại số thứ tự
  } else {
    tasks[index].done = !tasks[index].done;
  }

  render();
});

/* ----- Khởi động ----- */
render();
