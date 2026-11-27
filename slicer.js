function slice(input, start = 0, end) {
  const length = input.length;

  if (end === undefined) {
    end = length;
  }

  if (start < 0) {
    start = length + start;
  }

  if (end < 0) {
    end = length + end;
  }

  if (start < 0) start = 0;
  if (end > length) end = length;

  if (start >= end) {
    return typeof input === "string" ? "" : [];
  }

  let result = typeof input === "string" ? "" : [];

  for (let i = start; i < end; i++) {
    if (typeof input === "string") {
      result += input[i];
    } else {
      result.push(input[i]);
    }
  }

  return result;
}