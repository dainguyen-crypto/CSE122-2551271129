(() => {
  "use strict";

  const form = document.getElementById("frmClb");
  const resultBox = document.getElementById("ketQua");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const checkedSkill = form.querySelector('input[name="kn"]:checked');
    const skillLabel = checkedSkill
      ? form.querySelector(`label[for="${checkedSkill.id}"]`).textContent
      : "";

    resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${skillLabel}`;
    resultBox.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    resultBox.classList.add("d-none");
  });
})();
