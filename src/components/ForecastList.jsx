import React from 'react';
import WeatherIcon from './WeatherIcon';
import { getWeatherDetails } from '../utils/weatherCodes';
import { formatTemp } from '../utils/temperature';

function ForecastList({ forecast, unit }) {
  if (!forecast || !forecast.daily) {
    return null;
  }

  const {
    time,
    temperature_2m_max,
    temperature_2m_min,
    weathercode,
    windspeed_10m_max,
  } = forecast.daily;

  const FORECAST_DAYS_LIMIT = 5;

  const getDayName = (dateStr) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    const today = new Date();

    if (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    ) {
      return 'Today';
    }

    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="forecast-section animate-fade-in-up">
      <h3 className="forecast-section-title">5-Day Forecast</h3>
      <div className="forecast-grid" role="group" aria-label="5-Day Forecast outlook">
        {time.slice(0, FORECAST_DAYS_LIMIT).map((dateStr, index) => {
          const maxTemp = temperature_2m_max[index];
          const minTemp = temperature_2m_min[index];
          const wmoCode = weathercode[index];
          const maxWind = windspeed_10m_max ? windspeed_10m_max[index] : null;

          const { description, icon } = getWeatherDetails(wmoCode, true);

          return (
            <div
              key={dateStr}
              className="glass-card forecast-card"
              role="listitem"
              aria-label={`Forecast for ${getDayName(dateStr)}: ${description}, Max ${Math.round(
                maxTemp
              )} degrees, Min ${Math.round(minTemp)} degrees`}
            >
              <span className="forecast-day">{getDayName(dateStr)}</span>
              
              <div className="forecast-icon-container">
                <WeatherIcon name={icon} size={36} className="forecast-icon-svg" />
              </div>
              
              <span className="forecast-condition" title={description}>
                {description}
              </span>
              
              <div className="forecast-temps">
                <span className="forecast-temp-hi" title="High Temperature">
                  {formatTemp(maxTemp, unit)}
                </span>
                <span className="forecast-temp-lo" title="Low Temperature">
                  {formatTemp(minTemp, unit)}
                </span>
              </div>

              {maxWind !== null && (
                <div className="forecast-wind-details" title={`Max wind speed: ${maxWind} km/h`}>
                  <WeatherIcon name="wind" size={12} className="forecast-wind-icon" />
                  <span>{Math.round(maxWind)} km/h</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default React.memo(ForecastList);
