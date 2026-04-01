import { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("");
  const [location, setLocation] = useState(null);
  const [places, setPlaces] = useState([]);

  // Get user location
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => alert("Location access denied")
    );
  };

  // Distance calculation (Haversine formula)
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return (R * c).toFixed(2);
  };

  // Fetch nearby places
  const getPlaces = async () => {
    if (!location || !mood) {
      alert("Select mood and location first");
      return;
    }

    let type = "restaurant";
    if (mood === "Work") type = "cafe";
    if (mood === "Quick Bite") type = "fast_food";

    const query = `
      [out:json];
      node
        ["amenity"="${type}"]
        (around:5000, ${location.lat}, ${location.lng});
      out;
    `;

    try {
      const res = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query,
      });

      const data = await res.json();
      setPlaces(data.elements);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>🌍 Smart Nearby Places</h1>

      {/* Mood Buttons */}
      <div className="moods">
        {["Work", "Date", "Quick Bite", "Budget"].map((m) => (
          <button
            key={m}
            className={mood === m ? "active" : ""}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <p className="selected">Selected: {mood || "None"}</p>

      {/* Location */}
      <button className="primary" onClick={getLocation}>
        📍 Get My Location
      </button>

      {location && (
        <p className="location">
          Lat: {location.lat.toFixed(4)} | Lng: {location.lng.toFixed(4)}
        </p>
      )}

      {/* Find Places */}
      <button className="primary" onClick={getPlaces}>
        🔍 Find Nearby Places
      </button>

      {/* Results */}
      <div className="results">
        {places.length === 0 ? (
          <p>No places found</p>
        ) : (
          places.map((place, i) => (
            <div key={i} className="card">
              <h3>{place.tags?.name || "Unnamed Place"}</h3>
              <p>Type: {place.tags?.amenity}</p>

              {location && (
                <p>
                  📍 Distance:{" "}
                  {getDistance(
                    location.lat,
                    location.lng,
                    place.lat,
                    place.lon
                  )} km
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;