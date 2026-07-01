export const weatherCodes = {
  0: { description: 'Clear Sky', bgClass: 'weather-sunny', icon: 'sunny' },
  1: { description: 'Mainly Clear', bgClass: 'weather-sunny', icon: 'mainly-clear' },
  2: { description: 'Partly Cloudy', bgClass: 'weather-cloudy', icon: 'partly-cloudy' },
  3: { description: 'Overcast', bgClass: 'weather-cloudy', icon: 'overcast' },
  45: { description: 'Foggy', bgClass: 'weather-cloudy', icon: 'fog' },
  48: { description: 'Depositing Rime Fog', bgClass: 'weather-cloudy', icon: 'fog' },
  51: { description: 'Light Drizzle', bgClass: 'weather-rainy', icon: 'drizzle' },
  53: { description: 'Moderate Drizzle', bgClass: 'weather-rainy', icon: 'drizzle' },
  55: { description: 'Dense Drizzle', bgClass: 'weather-rainy', icon: 'drizzle' },
  56: { description: 'Light Freezing Drizzle', bgClass: 'weather-rainy', icon: 'drizzle' },
  57: { description: 'Dense Freezing Drizzle', bgClass: 'weather-rainy', icon: 'drizzle' },
  61: { description: 'Slight Rain', bgClass: 'weather-rainy', icon: 'rain' },
  63: { description: 'Moderate Rain', bgClass: 'weather-rainy', icon: 'rain' },
  65: { description: 'Heavy Rain', bgClass: 'weather-rainy', icon: 'rain' },
  66: { description: 'Light Freezing Rain', bgClass: 'weather-rainy', icon: 'rain' },
  67: { description: 'Heavy Freezing Rain', bgClass: 'weather-rainy', icon: 'rain' },
  71: { description: 'Slight Snowfall', bgClass: 'weather-snowy', icon: 'snow' },
  73: { description: 'Moderate Snowfall', bgClass: 'weather-snowy', icon: 'snow' },
  75: { description: 'Heavy Snowfall', bgClass: 'weather-snowy', icon: 'snow' },
  77: { description: 'Snow Grains', bgClass: 'weather-snowy', icon: 'snow' },
  80: { description: 'Slight Rain Showers', bgClass: 'weather-rainy', icon: 'rain-showers' },
  81: { description: 'Moderate Rain Showers', bgClass: 'weather-rainy', icon: 'rain-showers' },
  82: { description: 'Violent Rain Showers', bgClass: 'weather-rainy', icon: 'rain-showers' },
  85: { description: 'Slight Snow Showers', bgClass: 'weather-snowy', icon: 'snow-showers' },
  86: { description: 'Heavy Snow Showers', bgClass: 'weather-snowy', icon: 'snow-showers' },
  95: { description: 'Thunderstorm', bgClass: 'weather-rainy', icon: 'thunderstorm' },
  96: { description: 'Thunderstorm with Slight Hail', bgClass: 'weather-rainy', icon: 'thunderstorm' },
  99: { description: 'Thunderstorm with Heavy Hail', bgClass: 'weather-rainy', icon: 'thunderstorm' },
};

export function getWeatherDetails(code, isDay = 1) {
  const isDayBool = isDay === 1 || isDay === true;
  const details = weatherCodes[code] || { description: 'Unknown Weather', bgClass: 'weather-sunny', icon: 'sunny' };
  
  if (!isDayBool) {
    let bgClass = 'weather-night';
    let icon = details.icon;
    
    if (details.icon === 'sunny' || details.icon === 'mainly-clear') {
      icon = 'night-clear';
    } else if (details.icon === 'partly-cloudy') {
      icon = 'night-cloudy';
    }
    
    return { ...details, bgClass, icon };
  }
  
  return details;
}
