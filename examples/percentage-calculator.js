
// CalculatorBasket - Percentage Calculator
// Website: https://calculatorbasket.com/
// Standalone JavaScript example

function calculatePercentage(value, total) {
  if (!Number.isFinite(value) || !Number.isFinite(total)) {
    throw new Error("Please enter valid numbers.");
  }

  if (total <= 0) {
    throw new Error("Total must be greater than zero.");
  }

  return (value / total) * 100;
}

function percentageOf(percent, number) {
  if (!Number.isFinite(percent) || !Number.isFinite(number)) {
    throw new Error("Please enter valid numbers.");
  }

  return (percent / 100) * number;
}

// Usage examples
console.log(calculatePercentage(75, 100)); // 75
console.log(calculatePercentage(450, 500)); // 90
console.log(percentageOf(20, 500)); // 100

// Online calculator:
// https://calculatorbasket.com/percentage/
