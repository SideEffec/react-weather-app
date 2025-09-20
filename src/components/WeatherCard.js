// WeatherCard.js
import React from 'react';                    // Import React so we can use JSX and components
import styled from 'styled-components';       // Import styled-components to write CSS in JS

// Define a styled Card component with dark background and centered white text
const Card = styled.div`
  background: rgba(0, 0, 0, 0.8);             // Slightly transparent black background
  padding: 25px;                              // Space inside the box
  border-radius: 16px;                        // Rounded corners
  color: white;                               // White text
  width: 280px;                               // Fixed width for layout
  margin: 20px auto;                          // Center horizontally with vertical margin
  text-align: center;                         // Center text inside the card
`;

// Styled component for the temperature number
const Temp = styled.h2`
  font-size: 3rem;                            // Large font size
  margin: 0;                                  // No space above or below
`;

// Styled component for the city name
const City = styled.h1`
  margin: 0 0 15px;                           // Bottom margin only
`;

// Styled component for the weather description (like “Wind 12 km/h”)
const Description = styled.p`
  font-style: italic;                         // Italic text style
  margin: 10px 0;                             // Spacing around the paragraph
`;

// Main functional component that displays the current weather
function WeatherCard({ weather, unit }) {
  // Destructure needed data from the weather prop
  const { name, main, weather: weatherInfo } = weather;

  // Convert the temperature to either Celsius or Fahrenheit
  const temp = unit === 'C'
    ? `${Math.round(main.temp)}°C`
    : `${Math.round((main.temp * 9) / 5 + 32)}°F`;

  // Render the card with city, temperature, and a weather description
  return (
    <Card>
      <City>{name}</City>                                       {/* City name */}
      <Temp>{temp}</Temp>                                       {/* Temperature with unit */}
      <Description>{weatherInfo[0]?.description || 'Current Weather'}</Description>
    </Card>
  );
}

export default WeatherCard; // Export so we can use this component in App.js
