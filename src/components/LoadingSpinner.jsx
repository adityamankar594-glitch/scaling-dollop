import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="spinner-container" role="status" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true"></div>
      <p className="loading-text">Fetching weather data...</p>
    </div>
  );
}
