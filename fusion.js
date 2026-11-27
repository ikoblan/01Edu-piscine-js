function fusion(obj1, obj2) {
  const result = { ...obj1 }; 

  for (const key in obj2) {
    if (Object.prototype.hasOwnProperty.call(obj2, key)) {
      const val1 = obj1[key];
      const val2 = obj2[key];

      if (!(key in obj1)) {
        result[key] = val2;
        continue;
      }

      if (Array.isArray(val1) && Array.isArray(val2)) {
        result[key] = val1.concat(val2);
      } 
      
      else if (typeof val1 === 'string' && typeof val2 === 'string') {
        result[key] = `${val1} ${val2}`;
      } 
      
      else if (typeof val1 === 'number' && typeof val2 === 'number') {
        result[key] = val1 + val2;
      } 
      
      else if (isObject(val1) && isObject(val2)) {
        result[key] = fusion(val1, val2);
      } 
      
      else {
        result[key] = val2;
      }
    }
  }

  return result;
}

function isObject(val) {
  return val !== null && typeof val === 'object' && !Array.isArray(val);
}