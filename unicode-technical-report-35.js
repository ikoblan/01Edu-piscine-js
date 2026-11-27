function format(date, pattern) {
  const years = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const dayOfWeek = date.getDay();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
  ];

  const pad = (n) => String(n).padStart(2, '0');
  const getEra = (long = false) => {
    const era = years >= 0 ? (long ? "Anno Domini" : "AD") : (long ? "Before Christ" : "BC");
    return era;
  };

  const tokens = {
    'yyyy': Math.abs(years).toString().padStart(4, '0'),
    'y': Math.abs(years).toString(),
    
    'GGGG': getEra(true),
    'G': getEra(false),
    
    'MMMM': monthNames[month],
    'MMM': monthNames[month].slice(0, 3),
    'MM': pad(month + 1),
    'M': (month + 1).toString(),
    
    'dd': pad(day),
    'd': day.toString(),
    
    'EEEE': dayNames[dayOfWeek],
    'E': dayNames[dayOfWeek].slice(0, 3),
    
    'HH': pad(hours),
    'H': hours.toString(),
    
    'hh': pad(hours % 12 || 12),
    'h': (hours % 12 || 12).toString(),
    
    'mm': pad(minutes),
    'm': minutes.toString(),
    
    'ss': pad(seconds),
    's': seconds.toString(),
    
    'a': hours < 12 ? 'AM' : 'PM'
  };

  const regex = /yyyy|y|GGGG|G|MMMM|MMM|MM|M|dd|d|EEEE|E|HH|H|hh|h|mm|m|ss|s|a/g;

  return pattern.replace(regex, (match) => {
    return tokens[match] !== undefined ? tokens[match] : match;
  });
}