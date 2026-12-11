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
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot calculate modulo by zero");
  }
  return a % b;
}

function power(a, b) {
  return Math.pow(a, b);
}

function squareRoot(a) {
  if (a < 0) {
    throw new Error("Cannot calculate square root of a negative number");
  }
  return Math.sqrt(a);
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
