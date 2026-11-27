function every(array, predicate) {
  for (let i = 0; i < array.length; i++) {
    if (!predicate(array[i], i, array)) return false;
  }
  return true;
}

function some(array, predicate) {
  for (let i = 0; i < array.length; i++) {
    if (predicate(array[i], i, array)) return true;
  }
  return false;
}

function none(array, predicate) {
  for (let i = 0; i < array.length; i++) {
    if (predicate(array[i], i, array)) return false;
  }
  return true;
}