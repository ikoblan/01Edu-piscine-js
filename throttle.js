export function throttle(func, wait) {
  let isThrottling = false;
  return function(...args) {
    if (!isThrottling) {
      func.apply(this, args);
      isThrottling = true;
      setTimeout(() => (isThrottling = false), wait);
    }
  };
}

export function opThrottle(func, wait, options = {}) {
  let timeoutId = null;
  let lastArgs = null;
  let lastContext = null;

  const leading = 'leading' in options ? options.leading : false;
  const trailing = 'trailing' in options ? options.trailing : false;

  const invokeFunc = () => {
    if (trailing && lastArgs) {
      func.apply(lastContext, lastArgs);
      lastArgs = null;
      lastContext = null;
      timeoutId = setTimeout(invokeFunc, wait);
    } else {
      timeoutId = null;
    }
  };

  return function(...args) {
    const context = this;

    if (!timeoutId) {
      if (leading) {
        func.apply(context, args);
      } else {
        lastArgs = args;
        lastContext = context;
      }
      timeoutId = setTimeout(invokeFunc, wait);
    } else {
      lastArgs = args;
      lastContext = context;
    }
  };
}