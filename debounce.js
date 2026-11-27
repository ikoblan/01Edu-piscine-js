export function debounce(func, wait) {
  let timeoutId;

  return function(...args) {
    const context = this;

    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}

export function opDebounce(func, wait, options = { leading: false }) {
  let timeoutId;

  return function(...args) {
    const context = this;
    const isLeading = options.leading && !timeoutId;

    clearTimeout(timeoutId);

    if (isLeading) {
      func.apply(context, args);
    }

    timeoutId = setTimeout(() => {
      if (!options.leading) {
        func.apply(context, args);
      }
      timeoutId = null;
    }, wait);
  };
}