function replica(target, ...sources) {
  sources.forEach((source) => {
    Object.keys(source).forEach((key) => {
      const sourceValue = source[key];
      const targetValue = target[key];

      if (isPlainObject(sourceValue) && isPlainObject(targetValue)) {
        replica(target[key], sourceValue);
      } else if (Array.isArray(sourceValue) && Array.isArray(targetValue)) {
        replica(target[key], sourceValue);
      } else if (isPlainObject(sourceValue) || Array.isArray(sourceValue)) {
        target[key] = Array.isArray(sourceValue) ? [] : {};
        replica(target[key], sourceValue);
      } else {
        target[key] = sourceValue;
      }
    });
  });
  return target;
}

function isPlainObject(val) {
  return (
    val !== null &&
    typeof val === 'object' &&
    !(val instanceof RegExp) &&
    !(val instanceof Date) &&
    !Array.isArray(val)
  );
}