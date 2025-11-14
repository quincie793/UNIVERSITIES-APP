import { useState } from "react";
import axios from "axios";
import "./App.css";

interface University {
  name: string;
  country: string;
  web_pages: string[];
}

function App() {
  const [country, setCountry] = useState("");
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUniversities = async () => {
    if (!country.trim()) return;
    setLoading(true);
    setError("");
    setUniversities([]);

    try {
      const response = await axios.get(
        `http://universities.hipolabs.com/search?country=${country}`
      );
  
      const uniList = response.data.map((uni: University) => ({
        name: uni.name,
        country: uni.country,
        web_pages: uni.web_pages,
      }));
      setUniversities(uniList);

      if (uniList.length === 0) setError("No universities found.");
    } catch (err) {
      setError("Error fetching data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Universities Finder</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter country name"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <button onClick={fetchUniversities}>Get Universities</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="university-list">
        {universities.map((uni, index) => (
          <li key={index}>
            <a
              href={uni.web_pages[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="clickable"
            >
              {uni.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}



export default App;
