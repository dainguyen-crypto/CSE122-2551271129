/* ===== BÀI 17: KIỂM TRA DỮ LIỆU BIỂU MẪU PHÍA TRÌNH DUYỆT ===== */

const form = document.getElementById("signup-form");
const statusEl = document.getElementById("form-status");

/* Mỗi trường tự mô tả mình: ô nhập, dòng báo lỗi, hàm kiểm tra, lời chúc.
   Thêm/bớt trường chỉ cần sửa mảng này, không đụng vòng lặp bên dưới. */
const rules = [
  {
    inputId: "full-name",
    errorId: "error-full-name",
    okText: "Họ tên hợp lệ.",
    check(value) {
      const name = value.trim();
      if (!name) return "Vui lòng nhập họ và tên.";
      if (name.length < 2) return "Họ tên phải có ít nhất 2 ký tự.";
      if (/\d/.test(name)) return "Họ tên không được chứa chữ số.";
      return "";
    },
  },
  {
    inputId: "email",
    errorId: "error-email",
    okText: "Email hợp lệ.",
    check(value) {
      const mail = value.trim();
      if (!mail) return "Vui lòng nhập email.";
      if (!/^[^\s@]+@[^\s.@]+(\.[^\s.@]{2,})+$/.test(mail)) {
        return "Email phải có dạng ten@nhomkhau.vn.";
      }
      return "";
    },
  },
  {
    inputId: "password",
    errorId: "error-password",
    okText: "Mật khẩu đủ mạnh.",
    check(value) {
      if (!value) return "Vui lòng nhập mật khẩu.";
      if (value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự.";
      if (!/[a-zA-Z]/.test(value) || !/\d/.test(value)) {
        return "Mật khẩu cần cả chữ và số.";
      }
      return "";
    },
  },
  {
    inputId: "confirm-password",
    errorId: "error-confirm",
    okText: "Hai mật khẩu khớp nhau.",
    check(value) {
      if (!value) return "Vui lòng nhập lại mật khẩu.";
      if (value !== document.getElementById("password").value) {
        return "Mật khẩu nhập lại không khớp.";
      }
      return "";
    },
  },
];

/* Gắn hoặc gỡ trạng thái cho một trường. Trả về true nếu trường hợp lệ.
   Dùng textContent chứ không innerHTML -> chuỗi người dùng nhập không thành HTML. */
function applyState(rule) {
  const input = document.getElementById(rule.inputId);
  const error = document.getElementById(rule.errorId);
  const message = rule.check(input.value);

  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "" && input.value !== "");
  error.classList.toggle("invalid", message !== "");
  error.classList.toggle("valid", message === "");
  error.textContent = message || rule.okText;

  return message === "";
}

/* ----- Kiểm ngay khi gõ: phản hồi tức thì cho chính ô vừa nhập ----- */
rules.forEach((rule) => {
  const input = document.getElementById(rule.inputId);
  input.addEventListener("input", () => {
    applyState(rule);
    // "Xác nhận mật khẩu" phụ thuộc "Mật khẩu": đổi mật khẩu thì kiểm tra lại ô kia
    if (rule.inputId === "password") {
      const confirmRule = rules.find((r) => r.inputId === "confirm-password");
      const confirmInput = document.getElementById(confirmRule.inputId);
      if (confirmInput.value) applyState(confirmRule);
    }
    hideStatus();
  });
});

/* ----- Kiểm toàn bộ khi gửi ----- */
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const failed = rules.filter((rule) => !applyState(rule));

  if (failed.length) {
    showStatus("");
    document.getElementById(failed[0].inputId).focus();
    return;
  }

  showStatus("Dữ liệu hợp lệ. Biểu mẫu đã được kiểm tra thành công.");
  form.reset();
  rules.forEach((rule) => {
    const input = document.getElementById(rule.inputId);
    const error = document.getElementById(rule.errorId);
    input.classList.remove("valid", "invalid");
    error.classList.remove("valid", "invalid");
    error.textContent = "";
  });
});

function showStatus(message) {
  statusEl.textContent = message;
  statusEl.hidden = message === "";
}

function hideStatus() {
  if (!statusEl.hidden) showStatus("");
}
