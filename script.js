const resultEl = document.getElementById("result");
const expressionEl = document.getElementById("expression");
const keypad = document.getElementById("keypad");

let currentValue = "0";
let previousValue = null;
let operator = null;
let waitingForNext = false;
let justCalculated = false;

const MAX_DIGITS = 15;

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

function compute(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") {
    if (b === 0) return null;
    return a / b;
  }
  return b;
}

function cleanNumber(number) {
  return Number(number.toPrecision(12));
}

function updateDisplay() {
  resultEl.textContent = currentValue;

  resultEl.classList.remove("size-medium", "size-small");
  if (currentValue.length > 12) {
    resultEl.classList.add("size-small");
  } else if (currentValue.length > 8) {
    resultEl.classList.add("size-medium");
  }

  document.querySelectorAll(".key-operator").forEach(function (button) {
    const isActive = operator !== null && waitingForNext && button.dataset.value === operator;
    button.classList.toggle("active-operator", isActive);
  });
}

function showExpression(text) {
  expressionEl.textContent = text;
}

function resetIfError() {
  if (currentValue === "Error") {
    clearAll();
  }
}

function inputDigit(digit) {
  resetIfError();

  if (justCalculated) {
    currentValue = digit;
    previousValue = null;
    operator = null;
    justCalculated = false;
    showExpression("");
  } else if (waitingForNext) {
    currentValue = digit;
    waitingForNext = false;
  } else {
    if (currentValue.replace("-", "").replace(".", "").length >= MAX_DIGITS) return;
    currentValue = currentValue === "0" ? digit : currentValue + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  resetIfError();

  if (justCalculated || waitingForNext) {
    currentValue = "0.";
    if (justCalculated) {
      previousValue = null;
      operator = null;
      showExpression("");
    }
    justCalculated = false;
    waitingForNext = false;
  } else if (!currentValue.includes(".")) {
    currentValue = currentValue + ".";
  }
  updateDisplay();
}

function chooseOperator(nextOperator) {
  resetIfError();

  if (operator !== null && !waitingForNext) {
    const answer = compute(parseFloat(previousValue), parseFloat(currentValue), operator);
    if (answer === null) {
      showError();
      return;
    }
    currentValue = String(cleanNumber(answer));
  }

  previousValue = currentValue;
  operator = nextOperator;
  waitingForNext = true;
  justCalculated = false;

  showExpression(previousValue + " " + symbols[operator]);
  updateDisplay();
}

function calculate() {
  resetIfError();

  if (operator === null || waitingForNext) return;

  const first = parseFloat(previousValue);
  const second = parseFloat(currentValue);
  const answer = compute(first, second, operator);

  if (answer === null) {
    showError();
    return;
  }

  showExpression(previousValue + " " + symbols[operator] + " " + currentValue + " =");

  currentValue = String(cleanNumber(answer));
  previousValue = null;
  operator = null;
  justCalculated = true;
  updateDisplay();
}

function showError() {
  currentValue = "Error";
  previousValue = null;
  operator = null;
  waitingForNext = false;
  justCalculated = false;
  showExpression("Cannot divide by zero");
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  waitingForNext = false;
  justCalculated = false;
  showExpression("");
  updateDisplay();
}

function deleteLast() {
  resetIfError();
  if (waitingForNext || justCalculated) return;

  currentValue = currentValue.slice(0, -1);
  if (currentValue === "" || currentValue === "-") {
    currentValue = "0";
  }
  updateDisplay();
}

function toggleSign() {
  resetIfError();
  if (currentValue === "0") return;

  currentValue = currentValue.startsWith("-") ? currentValue.slice(1) : "-" + currentValue;
  updateDisplay();
}

function percent() {
  resetIfError();
  currentValue = String(cleanNumber(parseFloat(currentValue) / 100));
  waitingForNext = false;
  updateDisplay();
}

keypad.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "digit") inputDigit(value);
  else if (action === "decimal") inputDecimal();
  else if (action === "operator") chooseOperator(value);
  else if (action === "equals") calculate();
  else if (action === "clear") clearAll();
  else if (action === "delete") deleteLast();
  else if (action === "sign") toggleSign();
  else if (action === "percent") percent();
});

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") inputDigit(key);
  else if (key === ".") inputDecimal();
  else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault();
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") deleteLast();
  else if (key === "Escape" || key === "Delete") clearAll();
  else if (key === "%") percent();
});

updateDisplay();
