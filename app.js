// Read the two input values and validate them before calculating.
function getNumbers() {
  const firstInput = document.getElementById("firstNumber").value.trim();
  const secondInput = document.getElementById("secondNumber").value.trim();

  if (firstInput === "" || secondInput === "") {
    showResult("Please enter both numbers.", true);
    return null;
  }

  const firstNumber = Number(firstInput);
  const secondNumber = Number(secondInput);

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    showResult("Please enter valid numeric values.", true);
    return null;
  }

  return { firstNumber, secondNumber };
}

// Display a result or an error message.
function showResult(message, isError = false) {
  const resultElement = document.getElementById("result");
  resultElement.textContent = message;
  resultElement.classList.toggle("error", isError);
}

// Four explicit arithmetic functions.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    showResult("Cannot divide by zero. Please enter a non-zero second number.", true);
    return null;
  }
  return a / b;
}

// Connect each operation button to its matching function.
function calculate(operation) {
  const numbers = getNumbers();

  if (numbers === null) {
    return;
  }

  const { firstNumber, secondNumber } = numbers;
  let answer;

  switch (operation) {
    case "add":
      answer = add(firstNumber, secondNumber);
      break;
    case "subtract":
      answer = subtract(firstNumber, secondNumber);
      break;
    case "multiply":
      answer = multiply(firstNumber, secondNumber);
      break;
    case "divide":
      answer = divide(firstNumber, secondNumber);
      break;
    default:
      showResult("Unknown operation. Please choose one of the four buttons.", true);
      return;
  }

  if (answer === null) {
    return;
  }

  showResult(`Result: ${answer}`);
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});
