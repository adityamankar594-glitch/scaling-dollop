import React from 'react';

export default function WeatherIcon({ name, className = '', size = 48, ...props }) {
  const svgProps = {
    className: `weather-svg ${className}`,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    ...props
  };

  switch (name) {
    case 'sunny':
      return (
        <svg {...svgProps} stroke="url(#sunny-grad)">
          <defs>
            <linearGradient id="sunny-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="4" fill="#fbbf24" fillOpacity="0.3" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );

    case 'night-clear':
      return (
        <svg {...svgProps} stroke="url(#moon-grad)">
          <defs>
            <linearGradient id="moon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="#e0e7ff" fillOpacity="0.2" />
        </svg>
      );

    case 'mainly-clear':
    case 'partly-cloudy':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="sun-behind-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41" stroke="url(#sun-behind-grad)" />
          <circle cx="12" cy="12" r="4" stroke="url(#sun-behind-grad)" />
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="url(#cloud-grad)" stroke="url(#cloud-grad)" />
        </svg>
      );

    case 'night-cloudy':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="moon-behind-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="url(#moon-behind-grad)" stroke="url(#moon-behind-grad)" />
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="url(#cloud-grad)" stroke="url(#cloud-grad)" />
        </svg>
      );

    case 'overcast':
      return (
        <svg {...svgProps} stroke="url(#cloud-grad)">
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="url(#cloud-grad)" fillOpacity="0.2" />
        </svg>
      );

    case 'fog':
      return (
        <svg {...svgProps} stroke="url(#fog-grad)">
          <defs>
            <linearGradient id="fog-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" />
          <path d="M5 22h14M8 25h8" strokeWidth="1.5" />
        </svg>
      );

    case 'drizzle':
    case 'rain':
    case 'rain-showers':
      return (
        <svg {...svgProps} stroke="url(#rain-grad)">
          <defs>
            <linearGradient id="rain-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="rgba(255, 255, 255, 0.2)" />
          <path d="M16 19v3M12 21v3M8 19v3" strokeWidth="2.5" />
        </svg>
      );

    case 'snow':
    case 'snow-showers':
      return (
        <svg {...svgProps} stroke="url(#snow-grad)">
          <defs>
            <linearGradient id="snow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
          </defs>
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="rgba(255, 255, 255, 0.15)" />
          <path d="M8 20h.01M12 22h.01M16 20h.01M10 23h.01M14 23h.01" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'thunderstorm':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="thunder-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <path d="M17.5 19H9a5 5 0 0 1-5-5c0-2.5 2-4.5 4.5-4.5h.5A5.5 5.5 0 0 1 19 14.5a3.5 3.5 0 0 1-1.5 4.5Z" fill="url(#thunder-cloud)" stroke="url(#thunder-cloud)" />
          <path d="m13 18-3 4h5l-3 4" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1.5" />
        </svg>
      );

    case 'wind':
      return (
        <svg {...svgProps}>
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
        </svg>
      );

    case 'location':
      return (
        <svg {...svgProps}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );

    case 'search':
      return (
        <svg {...svgProps}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );

    case 'close':
      return (
        <svg {...svgProps}>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      );
  }
}
