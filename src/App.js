// Updated to match exact design
import { useState, useEffect } from "react";

function CountryCard({ name, flag }) {
  return (
    <div style={{
      background: "#1a1d27",
      borderRadius: "12px",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      boxShadow: "0 2px 12px rgba(0,0,0,0.35)",
      border: "1px solid #22253a",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 28px rgba(99,179,237,0.18)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.35)";
      }}
    >
      <img
        src={flag}
        alt={`Flag of ${name}`}
        style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }}
      />
      <div style={{ padding: "12px 10px", width: "100%", textAlign: "center" }}>
        <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#cbd5e0" }}>
          {name}
        </span>
      </div>
    </div>
  );
}

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data: ", err);
        setError("Failed to load countries.");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0f1117", minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0f1117; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0f1117; }
        ::-webkit-scrollbar-thumb { background: #2d3148; border-radius: 3px; }
      `}</style>

      <header style={{
        background: "#12151f",
        borderBottom: "1px solid #1e2235",
        padding: "20px 24px",
        textAlign: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <h1 style={{
          fontSize: "1.6rem",
          fontWeight: 700,
          background: "linear-gradient(90deg, #63b3ed, #9f7aea)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          🌍 World Countries
        </h1>
      </header>

      <main style={{ padding: "32px 24px", maxWidth: "1400px", margin: "0 auto" }}>
        {loading && (
          <p style={{ textAlign: "center", color: "#718096", padding: "60px 0" }}>
            Loading countries…
          </p>
        )}
        {error && (
          <p style={{ textAlign: "center", color: "#fc8181", padding: "60px 0" }}>
            {error}
          </p>
        )}
        {!loading && !error && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "20px",
          }}>
            {countries.map((c, i) => (
              <CountryCard key={c.abbr + i} name={c.name} flag={c.flag} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;