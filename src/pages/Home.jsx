
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/home.css";
import { getAllPlaces, getAllCategories } from "../services/placeService";

const categoryIcons = {
  "Hidden Cafés": "☕",
  Restaurants: "🍽️",
  Nature: "🌿",
  Historical: "🏛️",
  "Tourist Attractions": "🏛️",
  Adventure: "🧗",
  "Unique Destinations": "💎",
  "Local Shops": "🛍️",
};

function PlaceCard({ place }) {
  return (
    <div className="home-place-card">
      <Link to="/explore" className="home-card-link">
        {place.images?.[0] ? (
          <img src={place.images[0]} alt={place.name} />
        ) : (
          <div className="home-image-placeholder">
            <span>🌿</span>
            <p>Image coming soon</p>
          </div>
        )}

        <div className="home-place-info">
          <h3>{place.name}</h3>
          <p>📍 {place.city}</p>

          {place.rating != null ? (
            <span>⭐ {Number(place.rating).toFixed(1)} / 5</span>
          ) : (
            <span>✨ Discover this place</span>
          )}
        </div>
      </Link>
    </div>
  );
}

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const placesData = await getAllPlaces();
        const categoriesData = await getAllCategories();

        const approvedPlaces = placesData.filter(
          (place) =>
            !place.status ||
            place.status.toLowerCase() === "approved"
        );

        setPlaces(approvedPlaces);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error loading Home data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/explore?search=${encodeURIComponent(search.trim())}`);
    } else {
      navigate("/explore");
    }
  };

  const featuredPlaces = [...places]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 4);

  const recentlyAdded = [...places]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 4);

  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="home-navbar">
        <Link to="/" className="home-logo">
          🌿 Hidden Gems
        </Link>

        <div className="home-nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/map">Map</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/suggest-place">Suggest a place</Link>
        </div>

        <Link to="/login" className="home-login">
          Log in
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <h1>
            Find the places only
            <br />
            locals talk about
          </h1>

          <p>
            Quiet cafes, family kitchens, secret waterfalls and local
            favorites. Discover Egypt beyond the usual tourist spots.
          </p>

          <form className="home-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder='Try "hidden", "cafe" or "Aswan"'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>

          <Link to="/explore" className="home-explore-btn">
            Explore all places
          </Link>
        </div>
      </section>

      <main className="home-container">

        {/* Categories */}
        <section className="home-section">
          <h2>Popular categories</h2>

          <div className="home-categories">
            {categories.map((category) => {
              const count = places.filter(
                (place) =>
                  String(place.categoryId) === String(category.id)
              ).length;

              return (
                <Link
                  to={`/explore?category=${category.id}`}
                  className="home-category-card"
                  key={category.id}
                >
                  <span>
                    {categoryIcons[category.name] || "📍"}
                  </span>

                  <div>
                    <h3>{category.name}</h3>
                    <p>{count} places</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Places */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Featured places</h2>
            <Link to="/explore">See all →</Link>
          </div>

          {loading ? (
            <p>Loading places...</p>
          ) : (
            <div className="home-places">
              {featuredPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          )}
        </section>

        {/* Recently Added */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Recently added</h2>
            <Link to="/explore">Browse everything →</Link>
          </div>

          {loading ? (
            <p>Loading places...</p>
          ) : (
            <div className="home-places">
              {recentlyAdded.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          )}
        </section>

      </main>

      {/* Suggest Place */}
      <section className="home-suggest">
        <div>
          <h2>Know a place that deserves to be found?</h2>
          <p>
            Suggest it. Once an admin approves it, everyone can see it.
          </p>
          <Link to="/login">Suggest a place</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div>
          <h3>🌿 Hidden Gems</h3>
          <p>Discover the underrated places of Egypt.</p>
        </div>

        <div className="home-footer-links">
          <Link to="/explore">Explore</Link>
          <Link to="/map">Map</Link>
          <Link to="/login">Suggest a place</Link>
        </div>

        <small>
          © 2026 Hidden Gems. All rights reserved.
        </small>
      </footer>

    </div>
  );
}
