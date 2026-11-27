function countLeapYears(date) {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return 0;
  }

  const year = date.getFullYear();
  const y = year - 1; 

  return (
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400)
  );
}