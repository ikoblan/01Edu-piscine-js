function multiply(a, b) {
  let result = 0;
  let negative = false;

  // Handle signs
  if (a < 0) {
    a = -a;
    negative = !negative;
  }
  if (b < 0) {
    b = -b;
    negative = !negative;
  }

  // Repeated addition
  for (let i = 0; i < b; i++) {
    result += a;
  }

  return negative ? -result : result;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero");
  }

  let negative = false;
  let quotient = 0;

  // Handle signs
  if (a < 0) {
    a = -a;
    negative = !negative;
  }
  if (b < 0) {
    b = -b;
    negative = !negative;
  }

  // Repeated subtraction
  while (a >= b) {
    a -= b;
    quotient++;
  }

  return negative ? -quotient : quotient;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error("Division by zero");
  }

  let negative = a < 0;

  if (a < 0) a = -a;
  if (b < 0) b = -b;

  // Repeated subtraction
  while (a >= b) {
    a -= b;
  }

  return negative ? -a : a;
}