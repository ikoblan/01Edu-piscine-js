function matchCron(cron, date) {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return false;
  }

  const parts = cron.split(" ");
  if (parts.length !== 5) return false;

  const [minExp, hourExp, dayExp, monthExp, weekDayExp] = parts;

  const minute = date.getMinutes();
  const hour = date.getHours();
  const day = date.getDate();
  const month = date.getMonth() + 1;

  const jsDay = date.getDay();
  const cronDay = jsDay === 0 ? 7 : jsDay;

  const values = [minute, hour, day, month, cronDay];
  const expressions = [minExp, hourExp, dayExp, monthExp, weekDayExp];

  for (let i = 0; i < 5; i++) {
    if (expressions[i] === "*") continue;

    if (Number(expressions[i]) !== values[i]) {
      return false;
    }
  }

  return true;
}