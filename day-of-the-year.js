function dayOfTheYear(date) {
  if (!(date instanceof Date) || isNaN(date.getTime())) return 0;

  const year = date.getUTCFullYear();

  const jan1 = new Date(Date.UTC(year, 0, 1));
  jan1.setUTCFullYear(year); 

  const diffMs = date.getTime() - jan1.getTime();

  return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
}