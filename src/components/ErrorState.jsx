import React from 'react';
import WeatherIcon from './WeatherIcon';

export default function ErrorState({ type, onRetry }) {
  let title = 'Something went wrong';
  let message = 'Please try again later.';
  let iconName = 'info';

  if (type === 'NETWORK_ERROR') {
    title = 'Network Connection Issue';
    message = 'Please verify your internet connection and try again.';
    iconName = 'info';
  } else if (type === 'CITY_NOT_FOUND') {
    title = 'City Not Found';
    message = 'No city matched your query. Please check your spelling and try again.';
    iconName = 'close';
  }

  return (
    <div className="glass-card error-container animate-fade-in-up" role="alert" aria-live="assertive">
      <div className="error-icon-circle">
        <WeatherIcon name={iconName} size={32} className="error-icon" />
      </div>
      <h2 className="error-title">{title}</h2>
      <p className="error-message">{message}</p>
      {type === 'NETWORK_ERROR' && onRetry && (
        <button onClick={onRetry} className="retry-btn" aria-label="Retry connection">
          Try Again
        </button>
      )}
    </div>
  );
}
