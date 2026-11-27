function nasa(N) {
  if (typeof N !== "number" || N < 1) {
    throw new TypeError("N must be a positive integer");
  }

  let result = "";

  for (let i = 1; i <= N; i++) {
    let value;

    if (i % 3 === 0 && i % 5 === 0) {
      value = "NASA";
    } else if (i % 3 === 0) {
      value = "NA";
    } else if (i % 5 === 0) {
      value = "SA";
    } else {
      value = i;
    }

    if (i < N) {
      result += value + " ";
    } else {
      result += value;
    }
  }

  return result;
}