// App.js
import React, { useState } from 'react';
import styled from 'styled-components';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import { fetchWeather, fetchForecast } from './api';
import RainChart from './components/RainChart';

// Pick a background image based on the general weather condition
function getBackgroundByWeather(condition) { 
  const keyword = condition.toLowerCase();

  if (keyword.includes('clear')) return 'url(https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80)'; // Sunny blue sky
  if (keyword.includes('cloud')) return 'url(https://images.unsplash.com/photo-1504457046788-2b8a33c70f04?auto=format&fit=crop&w=1600&q=80)'; // Overcast
  if (keyword.includes('rain')) return 'url(https://images.unsplash.com/photo-1526674183561-2e1eac2b9f78?auto=format&fit=crop&w=1600&q=80)'; // Rainy street
  if (keyword.includes('snow')) return 'url(https://images.unsplash.com/photo-1608889177087-2fa02fa83374?auto=format&fit=crop&w=1600&q=80)'; // Snowy trees
  if (keyword.includes('thunder')) return 'url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80)'; // Lightning storm
  if (keyword.includes('fog') || keyword.includes('mist')) return 'url(https://images.unsplash.com/photo-1502209524165-ccd1a5fd7bfa?auto=format&fit=crop&w=1600&q=80)'; // Foggy road

  // Default fallback background
  return 'url(https://images.unsplash.com/photo-1508610048659-a06b669e9aa6?auto=format&fit=crop&w=1600&q=80)';
}


// Add a matching semi-transparent overlay color for better visibility
function getOverlayColor(condition = '') {
  const code = condition.toLowerCase();
  if (code.includes('clear')) return 'rgba(255, 213, 79, 0.3)';
  if (code.includes('cloud')) return 'rgba(160, 160, 160, 0.3)';
  if (code.includes('rain')) return 'rgba(64, 156, 255, 0.3)';
  if (code.includes('thunder')) return 'rgba(123, 31, 162, 0.3)';
  if (code.includes('snow')) return 'rgba(255, 255, 255, 0.3)';
  if (code.includes('fog') || code.includes('mist')) return 'rgba(200, 200, 200, 0.3)';
  return 'rgba(0, 0, 0, 0.2)';
}

// App layout with background and color overlay
const AppContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => !['$bg', '$overlay'].includes(prop),
})`
  text-align: center;
  padding: 40px;
  min-height: 100vh;
  color: white;
  font-family: 'Inter', sans-serif;
  background-image: ${(props) => `${props.$overlay}, ${props.$bg}`};
  background-size: cover;
  background-position: center;
  transition: background 0.5s ease-in-out;
`;

const GlassPanel = styled.main`
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  padding: 30px;
  border-radius: 16px;
  width: 90%;
  max-width: 1200px;
  margin: 40px auto 0;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 8px;
`;

const SubTitle = styled.p`
  font-size: 1rem;
  margin: 0 0 24px;
  color: #ddd;
`;

const Input = styled.input.attrs(() => ({
  type: 'text',
  'aria-label': 'Enter city name',
}))`
  padding: 10px;
  font-size: 16px;
  width: 250px;
  border-radius: 8px;
  border: 2px solid #555;
  margin-right: 10px;
  background: #1e1e1e;
  color: #fff;
  &::placeholder { color: #aaa; }
`;

const Button = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  background: #333;
  color: #fff;
  border: none;
  border-radius: 8px;
  margin: 10px 5px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: 0.2s ease;
  &:hover {
    background: #444;
    transform: scale(1.03);
  }
`;

const Message = styled.p` margin-top: 20px; `;

const ForecastContainer = styled.div.attrs(() => ({
  role: 'region',
  'aria-label': '7-day weather forecast',
}))`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 10px;
  margin-top: 20px;
`;

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState('C');

  const todayStr = new Date().toISOString().slice(0, 10);

  const handleSearch = async () => {
    setError('');
    setWeather(null);
    setForecast([]);

    if (!city.trim()) return setError('Please enter a city name.');
    setLoading(true);
    try {
      const data = await fetchWeather(city);
      const fc = await fetchForecast(city);
      setWeather(data);
      setForecast(fc.forecast);
    } catch {
      setError('Could not fetch weather. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) return setError('Geolocation not supported');
    setLoading(true);
    setError('');
    setWeather(null);
    setForecast([]);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const data = await fetchWeather('', coords.latitude, coords.longitude);
          const fc = await fetchForecast('', coords.latitude, coords.longitude);
          setWeather(data);
          setForecast(fc.forecast);
          setCity(data.name);
        } catch {
          setError('Could not fetch weather for your location');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Unable to retrieve your location');
        setLoading(false);
      }
    );
  };

  const weatherMain = weather?.weather?.[0]?.main || '';
  const backgroundImage = getBackgroundByWeather(weatherMain);
  const overlayColor = getOverlayColor(weatherMain);

  return (
    <AppContainer $bg={backgroundImage} $overlay={`linear-gradient(${overlayColor}, ${overlayColor})`}>
      <GlassPanel>
        <Title>React Weather App</Title>
        <SubTitle>
          Today is {new Date().toLocaleDateString('en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </SubTitle>

        <div>
          <Input
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button onClick={handleSearch}>Search</Button>
          <Button onClick={handleUseMyLocation}>Use My Location</Button>
        </div>

        <Button onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>
          Switch to °{unit === 'C' ? 'F' : 'C'}
        </Button>

        {loading && <Message role="status">Loading...</Message>}
        {error && <Message role="alert">{error}</Message>}
        {weather && <WeatherCard weather={weather} unit={unit} />}

        {forecast.length > 0 && (
          <>
            <h2 style={{ color: '#fff', marginTop: '30px' }}>7‑Day Forecast</h2>
            <ForecastContainer>
              {forecast.map((day, idx) => (
                <ForecastCard key={idx} day={day} unit={unit} todayStr={todayStr} />
              ))}
            </ForecastContainer>
            <div style={{ marginTop: '30px' }}>
              <RainChart forecast={forecast} />
            </div>
          </>
        )}
      </GlassPanel>
    </AppContainer>
  );
}

export default App;
