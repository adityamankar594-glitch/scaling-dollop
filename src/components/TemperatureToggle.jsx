import React from 'react';

export default function TemperatureToggle({ unit, onChange }) {
  const isC = unit === 'C';

  return (
    <div className="temp-toggle-container" role="radiogroup" aria-label="Select temperature unit">
      <button
        type="button"
        role="radio"
        aria-checked={isC}
        onClick={() => onChange('C')}
        className={`temp-toggle-option ${isC ? 'active' : ''}`}
        aria-label="Display Celsius"
      >
        °C
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={!isC}
        onClick={() => onChange('F')}
        className={`temp-toggle-option ${!isC ? 'active' : ''}`}
        aria-label="Display Fahrenheit"
      >
        °F
      </button>
      <div className={`temp-toggle-slider ${isC ? 'to-c' : 'to-f'}`} aria-hidden="true" />
    </div>
  );
}
