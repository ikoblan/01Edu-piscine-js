function currify(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return function(arg) {
        return curried(...args, arg);
      };
    }
  };
}