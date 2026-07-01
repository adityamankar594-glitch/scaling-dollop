import React from 'react';
import WeatherIcon from './WeatherIcon';

export default function EmptyState() {
  return (
    <div className="glass-card empty-container animate-fade-in-up">
      <div className="empty-icon-circle">
        <WeatherIcon name="sunny" size={56} className="empty-icon-pulse" />
      </div>
      <h2 className="empty-title">Weather Forecast</h2>
      <p className="empty-message">
        Search for a city or use your current location to check today's weather conditions and the 5-day outlook.
      </p>
    </div>
  );
}
