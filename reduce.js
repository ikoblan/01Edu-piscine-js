function fold(array, fn, acc) {
  for (let i = 0; i < array.length; i++) {
    acc = fn(acc, array[i], i, array);
  }
  return acc;
}

function foldRight(array, fn, acc) {
  for (let i = array.length - 1; i >= 0; i--) {
    acc = fn(acc, array[i], i, array);
  }
  return acc;
}

function reduce(array, fn) {
  if (array.length === 0) throw new TypeError("Reduce of empty array with no initial value");
  let acc = array[0];
  for (let i = 1; i < array.length; i++) {
    acc = fn(acc, array[i], i, array);
  }
  return acc;
}

function reduceRight(array, fn) {
  if (array.length === 0) throw new TypeError("Reduce of empty array with no initial value");
  let acc = array[array.length - 1];
  for (let i = array.length - 2; i >= 0; i--) {
    acc = fn(acc, array[i], i, array);
  }
  return acc;
}