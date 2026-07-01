const GEOCODING_API = import.meta.env.VITE_GEOCODING_API;
const WEATHER_API = import.meta.env.VITE_WEATHER_API;

export async function getCoordinates(cityName, signal) {
  if (!cityName || !cityName.trim()) {
    return [];
  }
  const url = `${GEOCODING_API}/search?name=${encodeURIComponent(cityName.trim())}&count=8&language=en`;
  
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error('API_ERROR');
    }
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
}

export async function getWeather(latitude, longitude, signal) {
  const url = `${WEATHER_API}/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,weathercode,windspeed_10m_max&timezone=auto`;
  
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error('API_ERROR');
    }
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
}
