function cutFirst(str) {
  if (str.length <= 2) return "";
  return str.slice(2);
}

function cutLast(str) {
  if (str.length <= 2) return "";
  return str.slice(0, str.length - 2);
}

function cutFirstLast(str) {
  if (str.length <= 4) return "";
  return str.slice(2, str.length - 2);
}

function keepFirst(str) {
  return str.slice(0, 2);
}

function keepLast(str) {
  if (str.length <= 2) return str;
  return str.slice(str.length - 2);
}

function keepFirstLast(str) {
  if (str.length <= 2) return str;
  if (str.length <= 4) return str;

  return str.slice(0, 2) + str.slice(str.length - 2);
}