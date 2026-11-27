function sunnySunday(date) {
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    const startDate = new Date('0001-01-01');
    startDate.setFullYear(1, 0, 1);
    startDate.setHours(0, 0, 0, 0);

    const diffInMs = date.getTime() - startDate.getTime();

    const totalDays = Math.floor(diffInMs / 86400000);

    return days[totalDays % 6];
}