function letterSpaceNumber(str) {
  const find = /[a-z] \d\b/gi
  return str.match(find) || []
}