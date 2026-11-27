function isValid(date) {
  if (date instanceof Date) {
    return !isNaN(date.getTime());
  }

  if (typeof date === "number") {
    return !isNaN(new Date(date).getTime());
  }

  return false;
}

function isAfter(date1, date2) {
  if (!isValid(date1) || !isValid(date2)) return false;
  return new Date(date1).getTime() > new Date(date2).getTime();
}

function isBefore(date1, date2) {
  if (!isValid(date1) || !isValid(date2)) return false;
  return new Date(date1).getTime() < new Date(date2).getTime();
}

function isFuture(date) {
  if (!isValid(date)) return false;
  return new Date(date).getTime() > Date.now();
}

function isPast(date) {
  if (!isValid(date)) return false;
  return new Date(date).getTime() < Date.now();
}