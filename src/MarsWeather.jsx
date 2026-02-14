import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
);

function MarsWeather() {
  const [weatherData, setWeatherData] = useState([]);

  useEffect(() => {
    // Fake Mars data (simulate API)
    const data = [
      {
        terrestrial_date: "2024-01-01",
        sol: 1,
        season: "Winter",
        max_temp: 20,
        min_temp: -5,
        pressure: 720,
        sunrise: "06:00",
        sunset: "18:00",
        atmo_opacity: "Sunny"
      },
      {
        terrestrial_date: "2024-01-02",
        sol: 2,
        season: "Winter",
        max_temp: 10,
        min_temp: -25,
        pressure: 730,
        sunrise: "06:10",
        sunset: "18:05",
        atmo_opacity: "Cloudy"
      },
      {
        terrestrial_date: "2024-01-03",
        sol: 3,
        season: "Winter",
        max_temp: -5,
        min_temp: -40,
        pressure: 710,
        sunrise: "06:20",
        sunset: "18:10",
        atmo_opacity: "Dusty"
      }
    ];

    setWeatherData(data);
  }, []);

  const chartData = {
    labels: weatherData.map(d => `Sol ${d.sol}`),
    datasets: [
      {
        label: "Max Temperature (°C)",
        data: weatherData.map(d => d.max_temp),
        borderColor: "#ff4d6d",
        backgroundColor: "rgba(255,77,109,0.2)",
        tension: 0.4
      },
      {
        label: "Min Temperature (°C)",
        data: weatherData.map(d => d.min_temp),
        borderColor: "#4da6ff",
        backgroundColor: "rgba(77,166,255,0.2)",
        tension: 0.4
      }
    ]
  };

  return (
    <div>
      <Line data={chartData} />

      {weatherData.map((data, index) => (
        <div key={index} style={{ marginTop: "20px" }}>
          <p><b>Date:</b> {data.terrestrial_date}</p>
          <p><b>Sol:</b> {data.sol}</p>
          <p><b>Season:</b> {data.season}</p>
          <p><b>Max Temp:</b> {data.max_temp}°C</p>
          <p><b>Min Temp:</b> {data.min_temp}°C</p>
          <p><b>Pressure:</b> {data.pressure} Pa</p>
          <p><b>Sunrise:</b> {data.sunrise}</p>
          <p><b>Sunset:</b> {data.sunset}</p>
          <p><b>Atmospheric Opacity:</b> {data.atmo_opacity}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default MarsWeather;