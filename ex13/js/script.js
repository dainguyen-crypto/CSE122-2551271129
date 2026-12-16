(() => {
  "use strict";

  const IMAGE_DIR = "images/";

  const hourTensImg = document.getElementById("hour-tens");
  const hourOnesImg = document.getElementById("hour-ones");
  const minuteTensImg = document.getElementById("minute-tens");
  const minuteOnesImg = document.getElementById("minute-ones");
  const secondTensImg = document.getElementById("second-tens");
  const secondOnesImg = document.getElementById("second-ones");
  const greetingElement = document.getElementById("greeting-text");

  // Tạo đường dẫn ảnh tương ứng với chữ số từ 0 đến 9 (vd: 5 -> "images/05.gif")
  function getDigitImagePath(digit) {
    return `${IMAGE_DIR}0${digit}.gif`;
  }

  // Chỉ cập nhật thuộc tính src khi chữ số thay đổi
  function setDigitImage(imgElement, digit) {
    const digitText = String(digit);
    if (imgElement.dataset.digit !== digitText) {
      imgElement.src = getDigitImagePath(digit);
      imgElement.dataset.digit = digitText;
    }
  }

  // Tách một số có 2 chữ số (0-59) thành hàng chục và hàng đơn vị
  function renderTwoDigits(value, tensImg, onesImg) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    setDigitImage(tensImg, tens);
    setDigitImage(onesImg, ones);
  }

  // Xác định lời chào theo giờ hiện tại của hệ thống
  function getGreetingByHour(hour) {
    if (hour >= 5 && hour <= 10) {
      return "Chào buổi sáng";
    }
    if (hour >= 11 && hour <= 12) {
      return "Chào buổi trưa";
    }
    if (hour >= 13 && hour <= 17) {
      return "Chào buổi chiều";
    }
    if (hour >= 18 && hour <= 21) {
      return "Chào buổi tối";
    }
    return "Chúc ngủ ngon";
  }

  // Cập nhật đồng hồ và lời chào mỗi giây
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    renderTwoDigits(hours, hourTensImg, hourOnesImg);
    renderTwoDigits(minutes, minuteTensImg, minuteOnesImg);
    renderTwoDigits(seconds, secondTensImg, secondOnesImg);

    const greeting = getGreetingByHour(hours);
    if (greetingElement.textContent !== greeting) {
      greetingElement.textContent = greeting;
    }
  }

  // Hiển thị ngay khi tải trang và lặp lại mỗi 1000ms
  updateClock();
  setInterval(updateClock, 1000);
})();
