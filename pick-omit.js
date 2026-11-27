function invert(obj) {
  const result = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      result[value] = key;
    }
  }
  return result;
}

function pick(obj, keys) {
  const result = {};
  const keysToPick = Array.isArray(keys) ? keys : [keys];

  keysToPick.forEach(key => {
    if (key in obj) {
      result[key] = obj[key];
    }
  });
  return result;
}

function omit(obj, keys) {
  const result = {};
  const keysToOmit = Array.isArray(keys) ? keys : [keys];

  Object.keys(obj).forEach(key => {
    if (!keysToOmit.includes(key)) {
      result[key] = obj[key];
    }
  });
  return result;
}