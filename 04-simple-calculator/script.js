const firstInput = document.getElementById("first-number");
const secondInput = document.getElementById("second-number");
const result = document.getElementById("result");
const operationButtons = document.querySelectorAll("[data-operation]");
const clearButton = document.getElementById("clear-button");

function calculate(operation) {
  // Read the values entered by the user.
  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  // Do not calculate when either input is empty or not a valid number.
  if (firstValue === "" || secondValue === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  let answer;

  // Select the calculation based on the button clicked.
  if (operation === "add") {
    answer = firstNumber + secondNumber;
  } else if (operation === "subtract") {
    answer = firstNumber - secondNumber;
  } else if (operation === "multiply") {
    answer = firstNumber * secondNumber;
  } else if (operation === "divide") {
    if (secondNumber === 0) {
      result.textContent = "Cannot divide by zero.";
      return;
    }
    answer = firstNumber / secondNumber;
  }

  result.textContent = `Answer: ${Number(answer.toPrecision(12))}`;
}

// Add a click event to each operation button.
operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});

// Clear both input boxes and restore the starting message.
clearButton.addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  result.textContent = "Your answer will appear here.";
  firstInput.focus();
});
