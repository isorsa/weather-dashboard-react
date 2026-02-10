import "./styles.css";
import { useState } from "react";

export default function App() {
  const weatherData = {
    "New York": {
      temperature: 28,
      windspeed: 12,
      humidity: 65,
    },
    "Los Angeles": {
      temperature: 34,
      windspeed: 8,
      humidity: 40,
    },
    Chicago: {
      temperature: 24,
      windspeed: 15,
      humidity: 70,
    },
    Miami: {
      temperature: 31,
      windspeed: 10,
      humidity: 80,
    },
    Seattle: {
      temperature: 22,
      windspeed: 9,
      humidity: 75,
    },
  };

  const [search, setSearch] = useState("");
  const [result, setResult] = useState({});
  const [city, setCity] = useState("");
  const [history, setHistory] = useState({});

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const handleSearch = () => {
    const res = weatherData[search];
    if (res) {
      setCity(search);
      setResult(res);
      setHistory({ ...history, [search]: result });
    } else {
      setCity("");
      setResult({});
    }
  };

  const handleHistoryClick = (event) => {
    const val = event.target.value;
    setCity(val);
    setResult(weatherData[val]);
  };

  return (
    <div className="App">
      <h1>Weather Dashboard</h1>

      <input type="text" onChange={handleInput} placeholder="Enter city..." />
      <button onClick={handleSearch}>Submit</button>
      {city ? (
        <div style={{ marginTop: "20px" }}>
          <div>City: {city}</div>
          <div>Temperature: {result.temperature}</div>
          <div>Humidity: {result.humidity}</div>
          <div>Wind speed: {result.windspeed}</div>
        </div>
      ) : (
        <div style={{ marginTop: "20px" }}>No City Found</div>
      )}
      {history &&
        Object.entries(history).map((item) => (
          <button value={item[0]} onClick={handleHistoryClick}>
            {item[0]}
          </button>
        ))}
    </div>
  );
}
