// RainChart.js

// Import React to use JSX
import React from 'react';

// Import the Line chart from react-chartjs-2
import { Line } from 'react-chartjs-2';

// Import specific parts of the Chart.js library
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler,
} from 'chart.js';

// Register all the components with Chart.js so they can be used in the chart
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler);

// This component displays a line graph showing how much rain is expected each day
function RainChart({ forecast }) {
  // Create an array of weekday names (e.g. "Mon", "Tue") from forecast dates
  const labels = forecast.map(day =>
    new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })
  );

  // Create an array of daily rain values (in mm) from forecast data
  const rainData = forecast.map(day => day.chance_of_rain);

  // Prepare the data object for the chart
  const data = {
    labels, // x-axis labels: the weekday names
    datasets: [
      {
        label: 'Daily Rainfall (mm)', // Label that shows on hover
        data: rainData,               // y-axis values: rain amounts
        fill: true,                   // Fill area under the line
        tension: 0.4,                 // Curve tension (smoothness)
        borderColor: '#00c6ff',       // Color of the line
        backgroundColor: 'rgba(0, 198, 255, 0.3)', // Color under the line
        pointBackgroundColor: '#fff', // Color of the data point dots
      },
    ],
  };

  // Set chart options (appearance and behavior)
  const options = {
    responsive: true,               // Make chart resize for screen size
    plugins: {
      tooltip: { enabled: true },   // Enable tooltips on hover
    },
    scales: {
      y: {
        beginAtZero: true,         // y-axis starts at 0
        title: {
          display: true,
          text: 'Rain (mm)',       // Label for y-axis
        },
      },
    },
  };

  return (
    <div>
      <h3 style={{ color: '#fff', marginBottom: '10px' }}>Rain Forecast</h3>
      {/* Render the Line chart using data and options */}
      <Line data={data} options={options} />
    </div>
  );
}

export default RainChart; // Export this component so it can be used in App.js
