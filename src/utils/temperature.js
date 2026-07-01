export function celsiusToFahrenheit(celsius) {
  if (celsius === undefined || celsius === null) return 0;
  return (celsius * 9) / 5 + 32;
}

export function formatTemp(tempInCelsius, unit = 'C') {
  if (tempInCelsius === undefined || tempInCelsius === null) return '--';
  const val = unit === 'F' ? celsiusToFahrenheit(tempInCelsius) : tempInCelsius;
  return `${Math.round(val)}°${unit}`;
}
