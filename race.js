export function race(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((p) => {
      Promise.resolve(p).then(resolve).catch(reject);
    });
  });
}

export function some(promises, count) {
  if (count <= 0 || promises.length === 0) {
    return Promise.resolve([]);
  }

  return new Promise((resolve) => {
    const results = [];
    let resolvedCount = 0;
    let hasResolved = false;

    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          if (hasResolved) return;

          results[index] = val;
          resolvedCount++;

          if (resolvedCount === count) {
            hasResolved = true;
            resolve(results.filter(() => true));
          }
        })
        .catch(() => {});
    });
  });
}