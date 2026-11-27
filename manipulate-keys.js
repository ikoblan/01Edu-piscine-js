function filterKeys(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => callback(key))
  );
}

function mapKeys(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [callback(key), value])
  );
}

function reduceKeys(obj, callback, initialValue) {
  const keys = Object.keys(obj);
  return initialValue === undefined ? keys.reduce(callback) : keys.reduce(callback, initialValue);
}

function filterValues(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, val]) => callback(val, key, obj))
  );
}

function mapValues(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, val]) => [key, callback(val, key, obj)])
  );
}

function reduceValues(obj, callback, initialValue) {
  const values = Object.values(obj);
  return initialValue === undefined ? values.reduce(callback) : values.reduce(callback, initialValue);
}

function invert(obj) {
  const result = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[obj[key]] = key;
    }
  }
  return result;
}

function pick(obj, keys) {
  const result = {};
  const keysToPick = Array.isArray(keys) ? keys : [keys];
  keysToPick.forEach(key => {
    if (key in obj) result[key] = obj[key];
  });
  return result;
}

function omit(obj, keys) {
  const result = {};
  const keysToOmit = Array.isArray(keys) ? keys : [keys];
  Object.keys(obj).forEach(key => {
    if (!keysToOmit.includes(key)) result[key] = obj[key];
  });
  return result;
}

function fusion(obj1, obj2) {
  const result = { ...obj1 };
  for (const key in obj2) {
    const val1 = obj1[key];
    const val2 = obj2[key];
    if (!(key in obj1)) {
      result[key] = val2;
    } else if (Array.isArray(val1) && Array.isArray(val2)) {
      result[key] = val1.concat(val2);
    } else if (typeof val1 === 'string' && typeof val2 === 'string') {
      result[key] = `${val1} ${val2}`;
    } else if (typeof val1 === 'number' && typeof val2 === 'number') {
      result[key] = val1 + val2;
    } else if (val1 && typeof val1 === 'object' && val2 && typeof val2 === 'object' && !Array.isArray(val1) && !Array.isArray(val2)) {
      result[key] = fusion(val1, val2);
    } else {
      result[key] = val2;
    }
  }
  return result;
}