function sums(n) {
  const result = [];

  function generate(remaining, min, path) {
    if (remaining === 0) {
      if (path.length > 1) {
        result.push([...path]);
      }
      return;
    }

    for (let i = min; i <= remaining; i++) {
      if (path.length === 0 && i === n) continue;

      path.push(i);
      generate(remaining - i, i, path);
      path.pop();
    }
  }

  generate(n, 1, []);
  return result;
}

console.log(sums(4)); 
