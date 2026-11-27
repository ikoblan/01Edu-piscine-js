function chunk(array, size) {
  if (!Array.isArray(array)) {
    throw new TypeError("First argument must be an array");
  }

  if (typeof size !== "number" || size <= 0) {
    throw new TypeError("Size must be a positive integer");
  }

  const result = [];

  for (let i = 0; i < array.length; i += size) {
    const subArray = [];

    for (let j = i; j < i + size && j < array.length; j++) {
      subArray.push(array[j]);
    }

    result.push(subArray);
  }

  return result;
}