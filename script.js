function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "STOP dividing by zero 🙄";
  return a / b;
}

function operate(operator, a, b) {
  if (operator === '+') return add(a, b);
  if (operator === '-') return subtract(a, b);
  if (operator === '*') return multiply(a, b);
  if (operator === '/') return divide(a, b);
}

// state
let firstNumber = '';
let operator = '';
let secondNumber = '';
let resultDisplayed = false; // tracks if a result is currently shown

// display elements
const resultDisplay = document.querySelector('.result');
const expressionDisplay = document.querySelector('.expression');

// buttons
const digitButtons = document.querySelectorAll('.btn.digit');
const operatorButtons = document.querySelectorAll('.btn.operator[data-op]');
const equalsButton = document.querySelector('#equals');
const clearButton = document.querySelector('#clear');

// update the main display
function updateDisplay(value) {
  resultDisplay.textContent = value;
}

// digit clicks
digitButtons.forEach(button => {
  button.addEventListener('click', () => {
    const digit = button.textContent;

    // if a result was just shown, start fresh
    if (resultDisplayed) {
      firstNumber = '';
      resultDisplayed = false;
    }

    if (operator === '') {
      // still entering first number
      firstNumber += digit;
      updateDisplay(firstNumber);
    } else {
      // entering second number
      secondNumber += digit;
      updateDisplay(secondNumber);
    }

    expressionDisplay.textContent = `${firstNumber} ${operator} ${secondNumber}`;
  });
});

// operator clicks
operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    const clickedOp = button.dataset.op;

    // don't do anything if no first number yet
    if (firstNumber === '') return;

    // if both numbers exist, evaluate first before storing new operator
    if (firstNumber !== '' && operator !== '' && secondNumber !== '') {
      const result = operate(operator, parseFloat(firstNumber), parseFloat(secondNumber));
      if (typeof result === 'string') {
        // it's an error message
        updateDisplay(result);
        firstNumber = '';
        operator = '';
        secondNumber = '';
        return;
      }
      firstNumber = String(Math.round(result * 1e9) / 1e9);
      secondNumber = '';
      updateDisplay(firstNumber);
    }

    // store operator, don't evaluate yet
    operator = clickedOp;
    resultDisplayed = false;
    expressionDisplay.textContent = `${firstNumber} ${operator}`;
  });
});

// equals click
equalsButton.addEventListener('click', () => {
  // need all three to proceed
  if (firstNumber === '' || operator === '' || secondNumber === '') return;

  const result = operate(operator, parseFloat(firstNumber), parseFloat(secondNumber));

  expressionDisplay.textContent = `${firstNumber} ${operator} ${secondNumber} =`;

  if (typeof result === 'string') {
    // snarky divide by zero message
    updateDisplay(result);
    firstNumber = '';
    operator = '';
    secondNumber = '';
    return;
  }

  // round long decimals
  const rounded = Math.round(result * 1e9) / 1e9;
  updateDisplay(rounded);

  // result becomes the new firstNumber for chaining
  firstNumber = String(rounded);
  operator = '';
  secondNumber = '';
  resultDisplayed = true;
});

// clear
clearButton.addEventListener('click', () => {
  firstNumber = '';
  operator = '';
  secondNumber = '';
  resultDisplayed = false;
  updateDisplay('0');
  expressionDisplay.textContent = '';
});
const backspaceButton = document.querySelector('#backspace');

backspaceButton.addEventListener('click', () => {
  if (operator === '') {
    firstNumber = firstNumber.slice(0, -1);
    updateDisplay(firstNumber || '0');
  } else {
    secondNumber = secondNumber.slice(0, -1);
    updateDisplay(secondNumber || '0');
  }
  expressionDisplay.textContent = `${firstNumber} ${operator} ${secondNumber}`;
});