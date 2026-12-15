const THURU = [
  "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
  "Thứ năm", "Thứ sáu", "Thứ bảy"
];

function render(date) {
  document.querySelector(".to-lich .nam").textContent = date.getFullYear();
  document.querySelector(".to-lich .thang").textContent = "Tháng " + (date.getMonth() + 1);
  document.querySelector(".to-lich .ngay").textContent = date.getDate();
  document.querySelector(".to-lich .thu").textContent = THURU[date.getDay()];
}

function renderGreeting() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio <= 17) {
    loiChao = "Chào buổi chiều!";
  }
  document.getElementById("loi-chao").textContent = loiChao;
}

document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = parseInt(document.getElementById("input-ngay").value, 10);
  const thang = parseInt(document.getElementById("input-thang").value, 10);
  const nam = parseInt(document.getElementById("input-nam").value, 10);

  const date = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày hợp lệ (vd: 31/02 sẽ bị Date tự đẩy sang tháng sau)
  if (
    isNaN(ngay) || isNaN(thang) || isNaN(nam) ||
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày không hợp lệ, vui lòng nhập lại!");
    return;
  }

  render(date);
});

// Hiển thị lịch hôm nay khi mở trang
render(new Date());
renderGreeting();