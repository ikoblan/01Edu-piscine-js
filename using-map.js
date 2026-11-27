const citiesOnly = (arr) => {
  return arr.map(item => item.city);
};

const upperCasingStates = (states) => {
  return states.map(state =>
    state
      .split(" ")
      .map(word => word[0].toUpperCase() + word.slice(1))
      .join(" ")
  );
};

const fahrenheitToCelsius = (temps) => {
  return temps.map(temp => {
    const fahrenheit = parseInt(temp);
    const celsius = Math.floor((fahrenheit - 32) * 5 / 9);
    return `${celsius}°C`;
  });
};

const trimTemp = (arr) => {
  return arr.map(item => ({
    ...item,
    temperature: item.temperature.replace(/\s+/g, "")
  }));
};

const tempForecasts = (arr) => {
  return arr.map(item => {
    const fahrenheit = parseInt(item.temperature);
    const celsius = Math.floor((fahrenheit - 32) * 5 / 9);

    const formattedState = item.state
      .split(" ")
      .map(word => word[0].toUpperCase() + word.slice(1))
      .join(" ");

    return `${celsius}°Celsius in ${item.city}, ${formattedState}`;
  });
};