function invert(obj) {
  const invertedObj = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      
      invertedObj[value] = key;
    }
  }

  return invertedObj;
}