// api.js

// Map Open-Meteo weather codes to condition strings for dynamic background
function mapWeatherCodeToCondition(code) {
  if ([0, 1].includes(code)) return 'Clear';
  if ([2, 3].includes(code)) return 'Clouds';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 80, 81, 82].includes(code)) return 'Rain';
  if ([66, 67].includes(code)) return 'Freezing Rain';
  if ([71, 73, 75, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Unknown';
}

// Fetch current weather data from Open-Meteo API
export async function fetchWeather(city, lat = null, lon = null) {
  // If no coordinates, geocode the city name
  if (!lat || !lon) {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) throw new Error('City not found');
    lat = geoData.results[0].latitude;
    lon = geoData.results[0].longitude;
    city = geoData.results[0].name;
  }

  // Fetch current weather
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
  );

  if (!response.ok) throw new Error('Failed to fetch current weather');
  const data = await response.json();

  // Map weather code to condition like "Clear", "Clouds", etc.
  const condition = mapWeatherCodeToCondition(data.current_weather.weathercode);

  return {
    name: city,
    main: {
      temp: data.current_weather.temperature,
    },
    weather: [
      {
        description: `Wind ${data.current_weather.windspeed} km/h`,
        main: condition, // ✅ This is used for background selection
      },
    ],
  };
}

// Fetch 7-day weather forecast data from Open-Meteo API
export async function fetchForecast(city, lat = null, lon = null) {
  // Geocode city if no lat/lon provided
  if (!lat || !lon) {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) throw new Error('City not found');
    lat = geoData.results[0].latitude;
    lon = geoData.results[0].longitude;
  }

  // Fetch 7-day forecast
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode,windspeed_10m_max&timezone=auto`
  );

  if (!response.ok) throw new Error('Failed to fetch forecast data');
  const data = await response.json();

  // Return forecast array
  return {
    forecast: data.daily.time.map((date, i) => ({
      date,
      temp_max: data.daily.temperature_2m_max[i],
      temp_min: data.daily.temperature_2m_min[i],
      chance_of_rain: data.daily.precipitation_sum[i],
      wind: data.daily.windspeed_10m_max[i],
      condition: {
        code: data.daily.weathercode[i],
        text: '', // Reserved for future
      },
    })),
    alerts: [], // Open-Meteo doesn't return alerts
  };
}
