import { useState } from "react";
import axios from "axios";

const Body = () => {
  const [zipCode, setZipCode] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState(""); // For error messages
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setError("");
    if (zipCode.length !== 5 || isNaN(Number(zipCode))) {
      setError("Please enter a valid 5-digit zipcode");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/weather/${zipCode}`);
      setWeather(res.data);
      setError("");
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError("Weather not found for this zipcode");
      } else {
        setError("Something went wrong. Please try again later.");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-center mt-10">
        <div>
          <label className="input validator join-item">
            <input
              type="text"
              placeholder="Enter Zipcode"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              required
            />
          </label>
        </div>
        <button className="btn btn-neutral join-item" onClick={handleSearch}>
          Search
        </button>
      </div>
      {loading && <p className="mt-4 text-blue-500">Loading...</p>}

      {error && <p className="mt-4 text-red-500">{error}</p>}
      {weather && (
        <div className="text-center">
          <h2 className="py-2 mt-2 text-2xl">{weather.city}</h2>
          <p>Temperature: {weather.temperature}°F</p>
          <p>Condition: {weather.condition}</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Wind Speed: {weather.windSpeed} mph</p>
        </div>
      )}
    </div>
  );
};

export default Body;
