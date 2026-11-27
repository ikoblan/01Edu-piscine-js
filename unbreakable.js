function split(str, separator) {
  if (separator === undefined) {
    return [str];
  }

  let result = [];
  let current = "";

  if (separator === "") {
    for (let i = 0; i < str.length; i++) {
      result.push(str[i]);
    }
    return result;
  }

  for (let i = 0; i < str.length; i++) {
    if (str.slice(i, i + separator.length) === separator) {
      result.push(current);
      current = "";
      i += separator.length - 1; 
    } else {
      current += str[i];
    }
  }

  result.push(current);

  return result;
}


function join(arr, separator) {
  if (separator === undefined) {
    separator = ",";
  }

  let result = "";

  for (let i = 0; i < arr.length; i++) {
    result += arr[i];

    if (i < arr.length - 1) {
      result += separator;
    }
  }

  return result;
}