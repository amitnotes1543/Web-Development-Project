const firstInput = document.getElementById("first");
const secondInput = document.getElementById("second");
const result = document.getElementById("result");
const message = document.getElementById("message");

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
    throw new Error("Cannot divide by zero.");
  }
  return a / b;
}

const operations = {
  add: add,
  subtract: subtract,
  multiply: multiply,
  divide: divide
};

document.querySelectorAll("[data-operation]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (firstInput.value === "" || secondInput.value === "") {
      message.textContent = "Please enter both numbers.";
      result.textContent = "—";
      return;
    }

    const first = Number(firstInput.value);
    const second = Number(secondInput.value);

    try {
      const answer = operations[button.dataset.operation](first, second);
      result.textContent = answer;
      message.textContent = "";
    } catch (error) {
      result.textContent = "—";
      message.textContent = error.message;
    }
  });
});