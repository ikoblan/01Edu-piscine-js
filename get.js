function get(src, path) {
  if (typeof path !== "string" || !path) return undefined;

  const keys = path.split(".");
  let current = src;

  for (let i = 0; i < keys.length; i++) {
    if (current == null) return undefined;

    const key = keys[i];

    const index = Number(key);
    if (!isNaN(index) && Array.isArray(current)) {
      current = current[index];
    } else {
      current = current[key];
    }
  }

  return current;
}