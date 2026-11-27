function flow(funcs) {
  return function(...args) {
    return funcs.reduce((acc, fn, index) => {
      return index === 0 ? fn(...acc) : fn(acc);
    }, args);
  }
}