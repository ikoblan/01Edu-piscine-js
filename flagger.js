function flags(obj) {
  const result = {
    alias: { h: 'help' },
    description: ''
  };

  const allFlags = Object.keys(obj);
  
  allFlags.forEach(flag => {
    if (flag !== 'help') {
      const short = flag[0];
      result.alias[short] = flag;
    }
  });

  let flagsToDescribe = [];
  if (obj.hasOwnProperty('help')) {
    flagsToDescribe = Array.isArray(obj.help) ? obj.help : [obj.help];
  } else {
    flagsToDescribe = allFlags;
  }

  const descriptionParts = flagsToDescribe.map(flag => {
    const desc = obj[flag];
    const short = flag[0];
    return `-${short}, --${flag}: ${desc}`;
  });

  result.description = descriptionParts.join('\n');

  return result;
}