import { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "679d212b799a9023385a82a8809556cc";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeather(res.data);
      setError("");
    } catch (err) {
      setError("City not found");
      setWeather(null);
    }
  };

  return (
    <div className="container-fluid min-vh-100 bg-primary d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow-lg w-100" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-3">🌤 Weather App</h3>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button className="btn btn-primary w-100 mb-3" onClick={getWeather}>
          Get Weather
        </button>

        {error && <p className="text-danger text-center">{error}</p>}

        {weather && (
          <div className="text-center">
            <h4>{weather.name}</h4>
            <p className="mb-1">{weather.weather[0].main}</p>
            <h2>{weather.main.temp}°C</h2>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
