import { Link } from "react-router-dom";
import "../styles/home.css";

const categories = [
  { icon: "☕", name: "Hidden Cafes", count: "12 places" },
  { icon: "🍽️", name: "Restaurants", count: "25 places" },
  { icon: "🌿", name: "Natural Places", count: "18 places" },
  { icon: "🏛️", name: "Tourist Attractions", count: "15 places" },
  { icon: "🛍️", name: "Local Shops", count: "10 places" },
  { icon: "💎", name: "Unique Destinations", count: "8 places" },
];

const featuredPlaces = [
  {
    id: 1,
    name: "Elephantine Garden Cafe",
    city: "Aswan",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500",
  },
  {
    id: 2,
    name: "Old Cairo Koshary Corner",
    city: "Cairo",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500",
  },
  {
    id: 3,
    name: "Corniche Window Cafe",
    city: "Alexandria",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500",
  },
  {
    id: 4,
    name: "West Bank Farm Breakfast",
    city: "Luxor",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500",
  },
];

function PlaceCard({ place }) {
  return (
    <div className="home-place-card">
      <img src={place.image} alt={place.name} />

      <div className="home-place-info">
        <h3>{place.name}</h3>
        <p>📍 {place.city}</p>
        <span>⭐ {place.rating} / 5</span>
      </div>
    </div>
  );
}

export default function Home() {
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

          <div className="home-search">
            <input
              type="text"
              placeholder='Try "hidden", "cafe" or "Aswan"'
            />

            <Link to="/explore">Search</Link>
          </div>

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
            {categories.map((category) => (
              <div className="home-category-card" key={category.name}>
                <span>{category.icon}</span>

                <div>
                  <h3>{category.name}</h3>
                  <p>{category.count}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Places */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Featured places</h2>
            <Link to="/explore">See top rated →</Link>
          </div>

          <div className="home-places">
            {featuredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* Recently Added */}
        <section className="home-section">
          <div className="home-section-header">
            <h2>Recently added</h2>
            <Link to="/explore">Browse everything →</Link>
          </div>

          <div className="home-places">
            {featuredPlaces.slice().reverse().map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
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