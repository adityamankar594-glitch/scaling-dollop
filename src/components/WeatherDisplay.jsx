import React from 'react';
import WeatherIcon from './WeatherIcon';
import { getWeatherDetails } from '../utils/weatherCodes';
import { formatTemp } from '../utils/temperature';

function WeatherDisplay({ weather, city, unit }) {
  if (!weather || !weather.current_weather) {
    return null;
  }

  const { temperature, windspeed, weathercode, is_day, time } = weather.current_weather;
  const { description, icon } = getWeatherDetails(weathercode, is_day);

  const maxTemp = weather.daily?.temperature_2m_max?.[0];
  const minTemp = weather.daily?.temperature_2m_min?.[0];

  const timeHourPart = time.slice(0, 13);
  const hourlyIndex = weather.hourly?.time?.findIndex((t) => t.startsWith(timeHourPart)) ?? -1;

  const apparentTemp = hourlyIndex !== -1 ? weather.hourly.apparent_temperature[hourlyIndex] : null;
  const humidity = hourlyIndex !== -1 ? weather.hourly.relative_humidity_2m[hourlyIndex] : null;

  const localDate = new Date(time);
  const formattedDate = localDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="glass-card current-weather-card" aria-label={`Current weather in ${city.name}`}>
      <div className="weather-main-header">
        <div>
          <h2 className="weather-city">{city.name}</h2>
          <p className="weather-region">
            {city.admin1 ? `${city.admin1}, ` : ''}
            {city.country}
          </p>
          <p className="weather-date">{formattedDate}</p>
        </div>
        <div className="weather-badge" aria-label="Current condition">
          {description}
        </div>
      </div>

      <div className="weather-content-section">
        <div className="weather-temp-hero">
          <div className="weather-hero-icon-container">
            <WeatherIcon name={icon} size={96} className="hero-icon-svg" />
          </div>
          <div className="weather-temp-hero-text">
            <div className="weather-temp-value" aria-label={`Temperature is ${Math.round(temperature)} degrees`}>
              {formatTemp(temperature, unit)}
            </div>
            {maxTemp !== undefined && maxTemp !== null && minTemp !== undefined && minTemp !== null && (
              <div className="weather-temp-range" aria-label={`Today's high is ${Math.round(maxTemp)} degrees, low is ${Math.round(minTemp)} degrees`}>
                <span className="temp-range-item">
                  <span className="range-label-hi">H:</span> {formatTemp(maxTemp, unit)}
                </span>
                <span className="temp-range-divider">|</span>
                <span className="temp-range-item">
                  <span className="range-label-lo">L:</span> {formatTemp(minTemp, unit)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="weather-details-grid">
        {apparentTemp !== null && (
          <div className="weather-detail-item" aria-label={`Feels like ${Math.round(apparentTemp)} degrees`}>
            <div className="detail-icon-wrapper">
              <WeatherIcon name="sunny" size={20} className="detail-icon" />
            </div>
            <div className="detail-text-col">
              <span className="detail-label">Feels Like</span>
              <span className="detail-value">{formatTemp(apparentTemp, unit)}</span>
            </div>
          </div>
        )}

        {humidity !== null && (
          <div className="weather-detail-item" aria-label={`Humidity is ${humidity} percent`}>
            <div className="detail-icon-wrapper">
              <svg className="detail-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7Z" />
              </svg>
            </div>
            <div className="detail-text-col">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{humidity}%</span>
            </div>
          </div>
        )}

        <div className="weather-detail-item" aria-label={`Wind speed is ${windspeed} kilometers per hour`}>
          <div className="detail-icon-wrapper">
            <WeatherIcon name="wind" size={20} className="detail-icon" />
          </div>
          <div className="detail-text-col">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{windspeed} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(WeatherDisplay);
