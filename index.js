const calc = require("./calculator");

const operation = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

let result;

try {
  if (operation === "add") {
    result = calc.add(a, b);
  } else if (operation === "subtract") {
    result = calc.subtract(a, b);
  } else if (operation === "multiply") {
    result = calc.multiply(a, b);
  } else if (operation === "divide") {
    result = calc.divide(a, b);
  } else if (operation === "mod") {
    result = calc.modulo(a, b);
  } else if (operation === "pow") {
    result = calc.power(a, b);
  } else if (operation === "sqrt") {
    result = calc.squareRoot(a);
  } else {
    console.log("Usage: node index.js <add|subtract|multiply|divide|mod|pow|sqrt> <a> [b]");
    process.exit(1);
  }

  console.log("Result: " + result);
} catch (error) {
  console.log("Error: " + error.message);
}
