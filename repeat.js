function repeat(str, count) {
  if (typeof count !== "number" || !Number.isInteger(count)) {
    throw new TypeError("Count должен быть целым числом");
  }

  if (count < 0) {
    throw new RangeError("Count не может быть отрицательным");
  }

  let result = "";

  for (let i = 0; i < count; i++) {
    result += str;
  }

  return result;
}
