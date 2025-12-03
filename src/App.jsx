import { useRef, useState } from "react";
import "./App.css";

function App() {
  const inputRef = useRef("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "7a5e9a50b5dbca1c8c13f83d9337426b";

  const getWeather = async () => {
    const city = inputRef.current.value;
    if (!city) alert("Please enter city name...");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    setWeather(data);
    
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 className="title">🌤 Weather App</h2>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter city"
            ref={inputRef}

            className="input"
          />

          <button onClick={getWeather} className="btn">
            Search
          </button>
        </div>

        {weather && weather.main && (
          <div className="result">
            <h3 className="city">{weather.name}</h3>
            <h1 className="temp">{weather.main.temp}°C</h1>
            <p className="desc">🌤{weather.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
