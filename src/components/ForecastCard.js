// ForecastCard.js
import React from 'react';
import styled from 'styled-components';

// Card styling
const Card = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 12px;
  text-align: center;
  color: #fff;
  font-size: 0.9rem;
`;

// Text labels
const DateLabel = styled.h4`
  margin: 0 0 10px;
`;

const TempRange = styled.p`
  margin: 5px 0;
`;

const RainText = styled.p`
  margin: 5px 0;
  font-style: italic;
`;

const WindText = styled.p`
  margin: 5px 0;
  font-style: italic;
`;

const Emoji = styled.div`
  font-size: 2rem;
  margin: 5px 0;
`;

// Convert Open-Meteo weather code to emoji
function getEmoji(code) {
  if ([0, 1].includes(code)) return '☀️';
  if ([2, 3].includes(code)) return '⛅';
  if ([45, 48].includes(code)) return '🌫️';
  if ([51, 53, 55].includes(code)) return '🌦️';
  if ([61, 63, 65, 80, 81, 82].includes(code)) return '🌧️';
  if ([66, 67].includes(code)) return '🌨️';
  if ([71, 73, 75, 85, 86].includes(code)) return '❄️';
  if ([95, 96, 99].includes(code)) return '⛈️';
  return '🌡️';
}

function ForecastCard({ day, unit, todayStr }) {
  const dateObj = new Date(day.date);
  const today = new Date();

  // ✅ Use UTC to ensure "Today" matches even if time zones differ
  const isToday =
    today.getUTCFullYear() === dateObj.getUTCFullYear() &&
    today.getUTCMonth() === dateObj.getUTCMonth() &&
    today.getUTCDate() === dateObj.getUTCDate();

  const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const dayText = isToday ? 'Today' : weekday;

  const tempMax =
    unit === 'C' ? `${day.temp_max}°C` : `${Math.round(day.temp_max * 9 / 5 + 32)}°F`;
  const tempMin =
    unit === 'C' ? `${day.temp_min}°C` : `${Math.round(day.temp_min * 9 / 5 + 32)}°F`;

  return (
    <Card>
      <DateLabel>{dayText}</DateLabel>
      <Emoji>{getEmoji(day.condition.code)}</Emoji>
      <TempRange>↑ {tempMax}</TempRange>
      <TempRange>↓ {tempMin}</TempRange>
      <RainText>💧 {day.chance_of_rain} mm</RainText>
      <WindText>🌬️ {day.wind !== undefined ? `${day.wind} km/h` : 'N/A'}</WindText>
    </Card>
  );
}

export default ForecastCard;
