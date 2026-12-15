(() => {
  "use strict";

  const MIN_YEAR = 1900;
  const MAX_YEAR = 9999;

  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  });

  const yearElement = document.querySelector("#ket-qua .nam");
  const monthElement = document.querySelector("#ket-qua .thang");
  const dayElement = document.querySelector("#ket-qua .ngay");
  const weekdayElement = document.querySelector("#ket-qua .thu");
  const greetingElement = document.getElementById("loi-chao");

  const formElement = document.getElementById("form-lich");
  const dayInput = document.getElementById("input-ngay");
  const monthInput = document.getElementById("input-thang");
  const yearInput = document.getElementById("input-nam");
  const errorElement = document.getElementById("loi-nhap");

  const inputFields = [dayInput, monthInput, yearInput];

  /**
   * Returns a Vietnamese greeting matching the given hour of day (0-23).
   */
  function getGreetingByHour(hour) {
    if (hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour <= 17) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  /**
   * Formats the weekday name in Vietnamese using Intl.DateTimeFormat.
   */
  function formatWeekday(date) {
    return weekdayFormatter.format(date);
  }

  /**
   * Updates the calendar sheet DOM elements from a valid Date object.
   */
  function renderCalendar(date) {
    yearElement.textContent = String(date.getFullYear());
    monthElement.textContent = `Tháng ${date.getMonth() + 1}`;
    dayElement.textContent = String(date.getDate());
    weekdayElement.textContent = formatWeekday(date);
  }

  /**
   * Updates the greeting text based on the current system hour.
   */
  function renderGreeting(now = new Date()) {
    greetingElement.textContent = getGreetingByHour(now.getHours());
  }

  /**
   * Syncs the form inputs with the initially displayed date.
   */
  function syncFormInputs(date) {
    dayInput.value = String(date.getDate());
    monthInput.value = String(date.getMonth() + 1);
    yearInput.value = String(date.getFullYear());
  }

  /**
   * Parses a raw string as a strict base-10 integer, returning null if invalid.
   */
  function parseStrictInteger(rawValue) {
    const trimmed = rawValue.trim();
    if (!/^-?\d+$/.test(trimmed)) {
      return null;
    }
    const parsed = Number(trimmed);
    return Number.isSafeInteger(parsed) ? parsed : null;
  }

  /**
   * Validates day, month, and year inputs and constructs a verified Date.
   */
  function validateAndCreateDate(dayRaw, monthRaw, yearRaw) {
    const day = parseStrictInteger(dayRaw);
    if (day === null || day < 1 || day > 31) {
      return {
        isValid: false,
        message: "Vui lòng nhập Ngày là số nguyên từ 1 đến 31.",
        targetInput: dayInput
      };
    }

    const month = parseStrictInteger(monthRaw);
    if (month === null || month < 1 || month > 12) {
      return {
        isValid: false,
        message: "Vui lòng nhập Tháng là số nguyên từ 1 đến 12.",
        targetInput: monthInput
      };
    }

    const year = parseStrictInteger(yearRaw);
    if (year === null || year < MIN_YEAR || year > MAX_YEAR) {
      return {
        isValid: false,
        message: `Vui lòng nhập Năm là số nguyên từ ${MIN_YEAR} đến ${MAX_YEAR}.`,
        targetInput: yearInput
      };
    }

    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return {
        isValid: false,
        message: `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`,
        targetInput: dayInput
      };
    }

    return {
      isValid: true,
      date
    };
  }

  /**
   * Clears any visible validation message and invalid field styles.
   */
  function clearError() {
    errorElement.textContent = "";
    errorElement.hidden = true;
    inputFields.forEach((input) => {
      input.classList.remove("o-nhap-loi");
      input.removeAttribute("aria-invalid");
    });
  }

  /**
   * Displays a validation error and highlights the offending input field.
   */
  function showError(message, targetInput) {
    clearError();
    errorElement.textContent = message;
    errorElement.hidden = false;
    if (targetInput) {
      targetInput.classList.add("o-nhap-loi");
      targetInput.setAttribute("aria-invalid", "true");
      targetInput.focus();
    }
  }

  /**
   * Handles calendar lookup form submission without reloading the page.
   */
  function handleFormSubmit(event) {
    event.preventDefault();

    const result = validateAndCreateDate(
      dayInput.value,
      monthInput.value,
      yearInput.value
    );

    if (!result.isValid) {
      showError(result.message, result.targetInput);
      return;
    }

    clearError();
    renderCalendar(result.date);
    renderGreeting();
  }

  /**
   * Initializes the calendar view and attaches DOM event listeners.
   */
  function init() {
    const today = new Date();
    renderCalendar(today);
    syncFormInputs(today);
    renderGreeting(today);

    formElement.addEventListener("submit", handleFormSubmit);
    inputFields.forEach((input) => {
      input.addEventListener("input", clearError);
    });
  }

  init();
})();
