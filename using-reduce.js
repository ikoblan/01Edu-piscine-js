const adder = (numbers, initialValue = 0) => {
  return numbers.reduce((sum, num) => sum + num, initialValue);
};

const sumOrMul = (numbers, initialValue = 0) => {
  return numbers.reduce((acc, num) => {
    return num % 2 === 0
      ? acc * num   
      : acc + num;  
  }, initialValue);
};

const funcExec = (funcs, initialValue) => {
  return funcs.reduce((acc, fn) => fn(acc), initialValue);
};