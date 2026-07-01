import React, { useState, useEffect, useCallback, useRef } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import ForecastList from './components/ForecastList';
import TemperatureToggle from './components/TemperatureToggle';
import LoadingSpinner from './components/LoadingSpinner';
import SkeletonCard from './components/SkeletonCard';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';

import { getWeather, getCoordinates } from './services/weatherApi';
import { getWeatherDetails } from './utils/weatherCodes';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [unit, setUnit] = useState(() => {
    try {
      return localStorage.getItem('weather_unit') || 'C';
    } catch {
      return 'C';
    }
  });

  const [recents, setRecents] = useState(() => {
    try {
      const saved = localStorage.getItem('weather_recents');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter(c => c && c.name !== 'Current Location') : [];
    } catch {
      return [];
    }
  });

  const weatherAbortControllerRef = useRef(null);
  const geocodeAbortControllerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('weather_unit', unit);
    } catch (e) {
      console.warn('Could not save unit to localStorage:', e);
    }
  }, [unit]);

  useEffect(() => {
    try {
      localStorage.setItem('weather_recents', JSON.stringify(recents));
    } catch (e) {
      console.warn('Could not save recents to localStorage:', e);
    }
  }, [recents]);

  useEffect(() => {
    if (weather && weather.current_weather) {
      const { weathercode, is_day } = weather.current_weather;
      const { bgClass } = getWeatherDetails(weathercode, is_day);
      
      document.body.className = '';
      document.body.classList.add(bgClass);
    } else {
      document.body.className = '';
    }
  }, [weather]);

  const addToRecents = useCallback((cityObj) => {
    setRecents((prev) => {
      const others = prev.filter((c) => {
        const nameMatches =
          c.name.toLowerCase() === cityObj.name.toLowerCase() &&
          c.country.toLowerCase() === cityObj.country.toLowerCase();
        
        const latDiff = Math.abs(c.latitude - cityObj.latitude);
        const lonDiff = Math.abs(c.longitude - cityObj.longitude);
        const coordsMatch = latDiff < 0.01 && lonDiff < 0.01;

        return !nameMatches && !coordsMatch;
      });
      
      return [cityObj, ...others].slice(0, 5);
    });
  }, []);

  const fetchWeatherForCoordinates = useCallback(async (latitude, longitude, cityData) => {
    if (weatherAbortControllerRef.current) {
      weatherAbortControllerRef.current.abort();
    }

    const controller = new AbortController();
    weatherAbortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const weatherData = await getWeather(latitude, longitude, controller.signal);
      setWeather(weatherData);
      setCity(cityData);
      if (cityData && cityData.name !== 'Current Location') {
        addToRecents(cityData);
      }
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.error('Fetch weather error:', err);
      if (err.message === 'NETWORK_ERROR') {
        setError('NETWORK_ERROR');
      } else {
        setError('GENERIC_ERROR');
      }
      setWeather(null);
    } finally {
      if (weatherAbortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  }, [addToRecents]);

  const handleSelectCity = useCallback((cityObj) => {
    fetchWeatherForCoordinates(cityObj.latitude, cityObj.longitude, {
      name: cityObj.name,
      country: cityObj.country,
      admin1: cityObj.admin1 || '',
      latitude: cityObj.latitude,
      longitude: cityObj.longitude
    });
  }, [fetchWeatherForCoordinates]);

  const handleSearchName = useCallback(async (name) => {
    if (!name.trim()) return;

    if (geocodeAbortControllerRef.current) {
      geocodeAbortControllerRef.current.abort();
    }

    const controller = new AbortController();
    geocodeAbortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const coordsResults = await getCoordinates(name, controller.signal);
      if (coordsResults.length === 0) {
        setError('CITY_NOT_FOUND');
        setWeather(null);
        setLoading(false);
        return;
      }
      
      const bestMatch = coordsResults[0];
      fetchWeatherForCoordinates(bestMatch.latitude, bestMatch.longitude, {
        name: bestMatch.name,
        country: bestMatch.country,
        admin1: bestMatch.admin1 || '',
        latitude: bestMatch.latitude,
        longitude: bestMatch.longitude
      });
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.error('Name search error:', err);
      if (err.message === 'NETWORK_ERROR') {
        setError('NETWORK_ERROR');
      } else {
        setError('GENERIC_ERROR');
      }
      setWeather(null);
      setLoading(false);
    }
  }, [fetchWeatherForCoordinates]);

  const handleMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        let cityData = {
          name: 'Current Location',
          country: 'Local',
          admin1: '',
          latitude,
          longitude
        };

        // Try api-bdc.net first (BigDataCloud's newer CORS-friendly domain, less likely to be blocked by ad blockers/CORS)
        try {
          const bdcUrl = `https://api-bdc.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
          const response = await fetch(bdcUrl);
          if (response.ok) {
            const data = await response.json();
            if (data.city || data.locality || data.countryName) {
              cityData = {
                name: data.city || data.locality || 'Current Location',
                country: data.countryName || 'Local',
                admin1: data.principalSubdivision || '',
                latitude,
                longitude
              };
              fetchWeatherForCoordinates(latitude, longitude, cityData);
              return;
            }
          }
        } catch (e) {
          console.warn('BigDataCloud api-bdc.net reverse geocoding failed, trying Nominatim:', e);
        }

        // Try Nominatim second
        try {
          const nomUrl = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=en`;
          const response = await fetch(nomUrl);
          if (response.ok) {
            const data = await response.json();
            const address = data.address || {};
            const cityName = address.city || address.town || address.village || address.suburb || address.municipality || address.hamlet || address.county;
            const countryName = address.country;
            if (cityName || countryName) {
              cityData = {
                name: cityName || 'Current Location',
                country: countryName || 'Local',
                admin1: address.state || address.region || '',
                latitude,
                longitude
              };
              fetchWeatherForCoordinates(latitude, longitude, cityData);
              return;
            }
          }
        } catch (e) {
          console.warn('Nominatim reverse geocoding failed, trying old BigDataCloud endpoint:', e);
        }

        // Try old BigDataCloud endpoint third
        try {
          const revUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
          const response = await fetch(revUrl);
          if (response.ok) {
            const data = await response.json();
            if (data.city || data.locality || data.countryName) {
              cityData = {
                name: data.city || data.locality || 'Current Location',
                country: data.countryName || 'Local',
                admin1: data.principalSubdivision || '',
                latitude,
                longitude
              };
            }
          }
        } catch (e) {
          console.warn('BigDataCloud api.bigdatacloud.net reverse geocoding failed:', e);
        }

        fetchWeatherForCoordinates(latitude, longitude, cityData);
      },
      (geoError) => {
        console.warn('Geolocation extraction error:', geoError);
        setLoading(false);
        alert('Could not determine your location. Please check your browser location permissions.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [fetchWeatherForCoordinates]);

  const handleRetry = () => {
    if (city) {
      fetchWeatherForCoordinates(city.latitude, city.longitude, city);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1 id="app-heading">Weather Dashboard</h1>
        <p className="app-subtitle">Real-time local forecasts & weekly outlooks</p>
      </header>

      {weather && !loading && (
        <div className="app-header-controls">
          <TemperatureToggle unit={unit} onChange={setUnit} />
        </div>
      )}

      <SearchBar
        onSelectCity={handleSelectCity}
        onSearchName={handleSearchName}
        onMyLocation={handleMyLocation}
        recents={recents}
        loading={loading}
      />

      <main aria-busy={loading}>
        {loading ? (
          <>
            <LoadingSpinner />
            <SkeletonCard />
          </>
        ) : error ? (
          <ErrorState type={error} onRetry={handleRetry} />
        ) : weather && city ? (
          <div className="weather-dashboard-view">
            <WeatherDisplay weather={weather} city={city} unit={unit} />
            <ForecastList forecast={weather} unit={unit} />
          </div>
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}
