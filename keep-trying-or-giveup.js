export function retry(count, callback) {
  return async function(...args) {
    let lastError;
    for (let i = 0; i <= count; i++) {
      try {
        return await callback(...args);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  };
}

export function timeout(delay, callback) {
  return async function(...args) {
    let timerId;

    const timer = new Promise((_, reject) => {
      timerId = setTimeout(() => reject(new Error('timeout')), delay);
    });

    try {
      return await Promise.race([
        Promise.resolve(callback(...args)).finally(() => clearTimeout(timerId)),
        timer
      ]);
    } finally {
      clearTimeout(timerId);
    }
  };
}