(() => {
  "use strict";

  const expressionDisplay = document.getElementById("expression-display");
  const resultDisplay = document.getElementById("result-display");
  const keypad = document.getElementById("keypad");

  const BINARY_OPERATORS = new Set(["+", "−", "×", "÷"]);

  let expression = "";
  let lastResult = "0";
  let justEvaluated = false;

  function formatExpressionForDisplay(raw) {
    return raw
      .replace(/([+−×÷])/g, " $1 ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function updateDisplay(resultText = lastResult) {
    expressionDisplay.textContent = formatExpressionForDisplay(expression);
    resultDisplay.textContent = resultText;
  }

  function clearAll() {
    expression = "";
    lastResult = "0";
    justEvaluated = false;
    updateDisplay("0");
  }

  function getLastNumberSegment(expr) {
    const match = expr.match(/(\d*\.?\d*)$/);
    return match ? match[0] : "";
  }

  function appendDigitOrDot(value) {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    if (value === ".") {
      const currentNumber = getLastNumberSegment(expression);
      if (currentNumber.includes(".")) {
        return;
      }
      if (currentNumber === "") {
        const prevChar = expression.slice(-1);
        if (prevChar === ")" || prevChar === "%") {
          expression += "×0.";
        } else {
          expression += "0.";
        }
        updateDisplay();
        return;
      }
    }

    const prevChar = expression.slice(-1);
    if (prevChar === ")" || prevChar === "%") {
      expression += `×${value}`;
    } else {
      expression += value;
    }
    updateDisplay();
  }

  function appendOperator(op) {
    if (justEvaluated) {
      if (lastResult.startsWith("Lỗi")) {
        expression = "";
      } else {
        expression = lastResult.replace("-", "−");
      }
      justEvaluated = false;
    }

    if (op === "%") {
      const prevChar = expression.slice(-1);
      if (/\d|\)/.test(prevChar)) {
        expression += "%";
        updateDisplay();
      }
      return;
    }

    if (expression === "") {
      if (op === "−") {
        expression = "−";
        updateDisplay();
      }
      return;
    }

    const prevChar = expression.slice(-1);
    if (prevChar === "(") {
      if (op === "−") {
        expression += "−";
        updateDisplay();
      }
      return;
    }

    if (BINARY_OPERATORS.has(prevChar)) {
      if (op === "−" && expression.slice(-2, -1) !== "(" && expression.length > 1) {
        expression = expression.slice(0, -1) + op;
      } else if (expression.length > 1 || op === "−") {
        expression = expression.slice(0, -1) + op;
      }
      updateDisplay();
      return;
    }

    expression += op;
    updateDisplay();
  }

  function toggleParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const prevChar = expression.slice(-1);

    if (openCount > closeCount && /[\d)%]/.test(prevChar)) {
      expression += ")";
    } else if (/[\d)%]/.test(prevChar)) {
      expression += "×(";
    } else {
      expression += "(";
    }
    updateDisplay();
  }

  function tokenize(expr) {
    const tokens = [];
    let index = 0;

    while (index < expr.length) {
      const ch = expr[index];

      if (ch === " ") {
        index += 1;
        continue;
      }

      if (/\d|\./.test(ch)) {
        let numStr = "";
        let dotCount = 0;
        while (index < expr.length && /[\d.]/.test(expr[index])) {
          if (expr[index] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("SYNTAX");
            }
          }
          numStr += expr[index];
          index += 1;
        }
        if (numStr === ".") {
          throw new Error("SYNTAX");
        }
        tokens.push({ type: "number", value: Number(numStr) });
        continue;
      }

      if (ch === "(" || ch === ")" || ch === "%" || BINARY_OPERATORS.has(ch)) {
        tokens.push({ type: "operator", value: ch });
        index += 1;
        continue;
      }

      throw new Error("SYNTAX");
    }

    return tokens;
  }

  function evaluateTokens(tokens) {
    let pos = 0;

    function peek() {
      return tokens[pos] || null;
    }

    function consume() {
      const current = tokens[pos];
      pos += 1;
      return current;
    }

    function parseExpression() {
      let left = parseTerm();
      while (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "−")) {
        const op = consume().value;
        const right = parseTerm();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek() && peek().type === "operator" && (peek().value === "×" || peek().value === "÷")) {
        const op = consume().value;
        const right = parseUnary();
        if (op === "÷") {
          if (right === 0) {
            throw new Error("DIV_ZERO");
          }
          left /= right;
        } else {
          left *= right;
        }
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "−")) {
        const op = consume().value;
        const val = parseUnary();
        return op === "−" ? -val : val;
      }
      return parsePostfix();
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === "operator" && peek().value === "%") {
        consume();
        val /= 100;
      }
      return val;
    }

    function parsePrimary() {
      const token = peek();
      if (!token) {
        throw new Error("SYNTAX");
      }

      if (token.type === "number") {
        consume();
        return token.value;
      }

      if (token.type === "operator" && token.value === "(") {
        consume();
        const inner = parseExpression();
        const closing = peek();
        if (!closing || closing.value !== ")") {
          throw new Error("SYNTAX");
        }
        consume();
        return inner;
      }

      throw new Error("SYNTAX");
    }

    const value = parseExpression();
    if (pos !== tokens.length || !Number.isFinite(value)) {
      throw new Error("SYNTAX");
    }
    return value;
  }

  function formatNumberResult(num) {
    if (Object.is(num, -0)) {
      return "0";
    }
    const cleaned = Number(num.toPrecision(12));
    return String(cleaned);
  }

  function evaluateCurrentExpression() {
    if (expression.trim() === "") {
      return;
    }

    try {
      const tokens = tokenize(expression);
      const value = evaluateTokens(tokens);
      lastResult = formatNumberResult(value);
      justEvaluated = true;
      updateDisplay(lastResult);
    } catch (err) {
      lastResult = err.message === "DIV_ZERO" ? "Lỗi chia 0" : "Lỗi biểu thức";
      justEvaluated = true;
      updateDisplay(lastResult);
    }
  }

  function handleBackspace() {
    if (justEvaluated) {
      clearAll();
      return;
    }
    expression = expression.slice(0, -1);
    updateDisplay(expression === "" ? "0" : lastResult);
  }

  keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
      return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "equals") {
      evaluateCurrentExpression();
    } else if (action === "paren") {
      toggleParenthesis();
    } else if (value) {
      if (/^[\d.]$/.test(value)) {
        appendDigitOrDot(value);
      } else {
        appendOperator(value);
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const fromButton = event.target instanceof Element && event.target.closest("button");
    if (fromButton && (event.key === "Enter" || event.key === " ")) return;
    const { key } = event;
    if (/^[\d.]$/.test(key)) {
      appendDigitOrDot(key);
    } else if (key === "+") {
      appendOperator("+");
    } else if (key === "-") {
      appendOperator("−");
    } else if (key === "*") {
      appendOperator("×");
    } else if (key === "/") {
      event.preventDefault();
      appendOperator("÷");
    } else if (key === "%") {
      appendOperator("%");
    } else if (key === "(" || key === ")") {
      if (justEvaluated) {
        expression = "";
        justEvaluated = false;
      }
      if (key === "(" && /[\d)%]/.test(expression.slice(-1))) {
        expression += "×(";
      } else {
        expression += key;
      }
      updateDisplay();
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      evaluateCurrentExpression();
    } else if (key === "Backspace") {
      handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      clearAll();
    }
  });

  updateDisplay("0");
})();
