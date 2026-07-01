import React, { useState, useEffect, useRef } from 'react';
import WeatherIcon from './WeatherIcon';
import { getCoordinates } from '../services/weatherApi';

export default function SearchBar({ onSelectCity, onSearchName, onMyLocation, recents, loading }) {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!inputValue.trim()) {
      setSuggestions([]);
      setSelectedIndex(-1);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      try {
        const results = await getCoordinates(inputValue, controller.signal);
        setSuggestions(results);
        setSelectedIndex(-1);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Suggestions fetch error:', err);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [inputValue]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClear = () => {
    setInputValue('');
    setSuggestions([]);
    setSelectedIndex(-1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      const selected = suggestions[selectedIndex];
      onSelectCity(selected);
      setInputValue(`${selected.name}, ${selected.country}`);
    } else {
      onSearchName(inputValue.trim());
    }
    setSuggestions([]);
  };

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setSuggestions([]);
      setSelectedIndex(-1);
    }
  };

  const selectSuggestion = (city) => {
    onSelectCity(city);
    setInputValue(`${city.name}, ${city.country}`);
    setSuggestions([]);
  };

  return (
    <div className="search-section" ref={containerRef}>
      <form onSubmit={handleSubmit} role="search" className="search-form">
        <div className="search-input-wrapper">
          <WeatherIcon name="search" size={20} className="search-icon-inside" />
          
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            aria-label="City search input"
            aria-autocomplete="list"
            aria-expanded={suggestions.length > 0}
            aria-controls="suggestions-dropdown"
          />

          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="search-clear-btn"
              aria-label="Clear text input"
              disabled={loading}
            >
              <WeatherIcon name="close" size={16} />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="search-submit-btn"
          disabled={loading || !inputValue.trim()}
          aria-label="Submit search query"
        >
          Search
        </button>

        <button
          type="button"
          onClick={onMyLocation}
          className="location-btn"
          disabled={loading}
          aria-label="Use current location coordinates"
          title="Use My Location"
        >
          <WeatherIcon name="location" size={20} />
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul
          id="suggestions-dropdown"
          className="suggestions-list glass-card"
          role="listbox"
          aria-label="Search suggestions"
        >
          {suggestions.map((city, idx) => (
            <li
              key={`${city.id || idx}-${city.latitude}`}
              className={`suggestion-item ${idx === selectedIndex ? 'highlighted' : ''}`}
              role="option"
              aria-selected={idx === selectedIndex}
              onClick={() => selectSuggestion(city)}
            >
              <span className="suggestion-name">{city.name}</span>
              <span className="suggestion-details">
                {city.admin1 ? `${city.admin1}, ` : ''}
                {city.country}
              </span>
            </li>
          ))}
        </ul>
      )}

      {recents.length > 0 && (
        <div className="recents-container">
          <span className="recents-title">Recent:</span>
          <div className="recents-list" role="group" aria-label="Recent searches list">
            {recents.map((city, idx) => (
              <button
                key={`${city.name}-${idx}`}
                type="button"
                className="recent-pill-btn"
                onClick={() => onSelectCity(city)}
                disabled={loading}
                aria-label={`Search again for ${city.name}`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
