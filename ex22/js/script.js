/* ============ BÀI 22: SÁNG / TỐI VỚI CSS VARIABLES ============ */

const toggle = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");

/* Chỉ làm ĐÚNG 2 việc: lật class trên <body> + ghi lại dòng trạng thái */
function render() {
  const isDark = toggle.checked;

  // Tham số 2 của classList.toggle() = "buộc thêm / buộc bỏ" class
  document.body.classList.toggle("dark", isDark);

  statusText.textContent =
    `Đây là giao diện ở chế độ ${isDark ? "Tối (đang bật)." : "Sáng (đang tắt)."}`;
}

/* "change" chạy khi gạt bằng chuột HOẶC bằng phím Space */
toggle.addEventListener("change", render);

/* Mặc định theo cài đặt Sáng/Tối của hệ thống, rồi mới đồng bộ giao diện */
toggle.checked = window.matchMedia("(prefers-color-scheme: dark)").matches;
render();
