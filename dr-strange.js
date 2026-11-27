function addWeek(date) {
  const days = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
    "secondFriday", "secondSaturday", "secondSunday"
  ];

  const epoch = new Date("0001-01-01T00:00:00Z");

  const diffInMs = date.getTime() - epoch.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  const index = ((diffInDays % 14) + 14) % 14;

  return days[index];
}


function timeTravel({ date, hour, minute, second }) {
  const newDate = new Date(date.getTime());

  newDate.setHours(hour);
  newDate.setMinutes(minute);
  newDate.setSeconds(second);

  return newDate;
}