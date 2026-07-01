import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="skeleton-container" aria-label="Loading layout preview">
      <div className="glass-card skeleton-main-card">
        <div className="skeleton skeleton-city"></div>
        <div className="skeleton skeleton-date"></div>
        <div className="skeleton-main-row">
          <div className="skeleton skeleton-icon"></div>
          <div className="skeleton skeleton-temp"></div>
        </div>
        <div className="skeleton skeleton-desc"></div>
        <div className="skeleton-stats-grid">
          <div className="skeleton skeleton-stat-item"></div>
          <div className="skeleton skeleton-stat-item"></div>
        </div>
      </div>
      
      <div className="skeleton-forecast-container">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="glass-card skeleton-forecast-card">
            <div className="skeleton skeleton-forecast-day"></div>
            <div className="skeleton skeleton-forecast-icon"></div>
            <div className="skeleton skeleton-forecast-desc"></div>
            <div className="skeleton skeleton-forecast-temp"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
