import { useEffect, useState } from "react"

const REGIONS =["all","Africa","Americas","Asia","Europe","Oceania"];
export default function App() {
  
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [sortPopulation, setSortPopulation] = useState(false);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);

      let url = "https://restcountries.com/v3.1/all";

      if (search.length >= 2) {
        url = `https://restcountries.com/v3.1/name/${search}`;
      } else if (region !== "all") {
        url = `https://restcountries.com/v3.1/region/${region}`;
      }

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch countries");
      }

      let data = await res.json();

      
      if (search.length >= 2 && region !== "all") {
        data = data.filter((c) => c.region === region);
      }

      
      if (sortPopulation) {
        data.sort((a, b) => (b.population || 0) - (a.population || 0));
      }

      setCountries(data);
    } catch (err) {
      setError(err.message);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, [search, region]);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Countries Explorer</h1>

      
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          style={{ marginLeft: 10 }}
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <button
          onClick={() => setSortPopulation(!sortPopulation)}
          style={{ marginLeft: 10 }}
        >
          Sort by Population
        </button>
      </div>

      
      {loading && <p>Loading countries...</p>}

      
      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={fetchCountries}>Retry</button>
        </div>
      )}

      
      {!loading && !error && countries.length === 0 && (
        <p>No results found.</p>
      )}

    
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
          gap: 20,
        }}
      >
        {countries.map((country) => (
          <div
            key={country.cca3}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              borderRadius: 6,
            }}
          >
            <img
              src={country.flags?.png}
              alt={country.name?.common}
              style={{ width: "100%" }}
            />

            <h3>{country.name?.common || "Unknown Country"}</h3>

            <p>Region: {country.region || "Unknown"}</p>

            <p>
              Population:{" "}
              {country.population
                ? country.population.toLocaleString()
                : "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}