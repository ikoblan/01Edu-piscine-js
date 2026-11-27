function ionOut(str) {
  const regex = /\b\w*(?<=t)ion\b/g;

  const matches = str.match(regex);


  if (!matches) {
    return [];
  }

  return matches.map(word => word.replace('ion', ''));
}