export function all(obj) {
  return new Promise((resolve, reject) => {
    const keys = Object.keys(obj);
    const results = {};
    let completed = 0;

    if (keys.length === 0) {
      return resolve({});
    }

    keys.forEach((key) => {
      Promise.resolve(obj[key])
        .then((value) => {
          results[key] = value;
          completed++;

          if (completed === keys.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  });
}