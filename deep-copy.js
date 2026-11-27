function deepCopy(input) {
  if (input === null || typeof input !== 'object') {
    return input;
  }

  if (input instanceof Date) return new Date(input);
  if (input instanceof RegExp) return new RegExp(input.source, input.flags);

  const copy = Array.isArray(input) ? [] : {};

  for (let key in input) {
    if (Object.prototype.hasOwnProperty.call(input, key)) {
      copy[key] = deepCopy(input[key]);
    }
  }

  return copy;
}