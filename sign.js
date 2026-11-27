// Функция определяет знак числа
function sign(n) {
  if (n > 0) {
    return 1;
  } else if (n < 0) {
    return -1;
  } else {
    return 0;
  }
}

// Функция проверяет, одинаковый ли знак у двух чисел
function sameSign(a, b) {
  return sign(a) === sign(b);
}


// Тесты

// Test sign function
console.log(sign(3));   // 1
console.log(sign(-3));  // -1
console.log(sign(0));   // 0

// Test sameSign function
console.log(sameSign(3, 4));     // true
console.log(sameSign(-3, -4));   // true
console.log(sameSign(0, 0));     // true
console.log(sameSign(3, -4));    // false
console.log(sameSign(0, 4));     // false
console.log(sameSign(0, -4));    // false