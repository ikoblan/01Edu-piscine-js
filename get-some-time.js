function firstDayWeek(week, year) {
  const y = Number(year);

  const jan1 = new Date(Date.UTC(y, 0, 1));
  jan1.setUTCFullYear(y);

  const day = jan1.getUTCDay();

  const mondayOffset = (day + 6) % 7;

  const week1Monday = new Date(jan1);
  week1Monday.setUTCDate(jan1.getUTCDate() - mondayOffset);

  let result;

  if (week === 1 && week1Monday.getUTCFullYear() < y) {
    result = jan1;
  } else {
    result = new Date(week1Monday);
    result.setUTCDate(week1Monday.getUTCDate() + (week - 1) * 7);
  }

  return formatDate(result);
}

function formatDate(date) {
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = String(date.getUTCFullYear()).padStart(4, "0");
  return `${dd}-${mm}-${yyyy}`;
}