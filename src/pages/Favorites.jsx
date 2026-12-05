// MEMBER 4 - Show all approved places saved by the current user.
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { getAllPlaces, getAllCategories } from "../services/placeService";
import FavoriteButton from "../components/FavoriteButton";
import "../styles/favorites-map.css";

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0-5z" />
    </svg>
  );
}

function Stars({ rating }) {
  const value = Number(rating) || 0;
  const percent = Math.min(100, Math.max(0, (value / 5) * 100));

  return (
    <span className="stars" aria-label={rating == null ? "No rating yet" : `Rated ${value.toFixed(1)} out of 5`}>
      <span className="stars-empty">★★★★★</span>
      <span className="stars-filled" style={{ width: `${percent}%` }}>★★★★★</span>
    </span>
  );
}

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, loading: favoritesLoading, error: favoritesError } = useFavorites();
  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const [placesData, categoriesData] = await Promise.all([
          getAllPlaces(),
          getAllCategories(),
        ]);
        if (active) {
          setPlaces(placesData.filter((place) =>
            !place.status || place.status.toLowerCase() === "approved"
          ));
          setCategories(categoriesData);
        }
      } catch (requestError) {
        console.error("Error loading favorites page:", requestError);
        if (active) setError("We couldn't load your saved places. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const savedPlaces = useMemo(() => {
    const savedIds = new Set(favorites.map((favorite) => String(favorite.placeId)));
    return places.filter((place) => savedIds.has(String(place.id)));
  }, [places, favorites]);

  if (loading || favoritesLoading) {
    return <main className="favorites-page"><div className="favorites-state">Loading your favorites...</div></main>;
  }

  if (error || favoritesError) {
    return (
      <main className="favorites-page">
        <div className="favorites-state favorites-error">
          <h2>Something went wrong</h2>
          <p>{error || favoritesError}</p>
          <button className="favorites-action" onClick={() => window.location.reload()}>Try again</button>
        </div>
      </main>
    );
  }

  return (
    <main className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-heading">
          <div>
            <span className="favorites-eyebrow">YOUR PERSONAL COLLECTION</span>
            <h1>Your favorites</h1>
            <p>All the places you have saved, together in one place.</p>
          </div>
          <Link to="/explore" className="favorites-browse-link">Discover places <span>→</span></Link>
        </div>

        <div className="favorites-count">
          <span>{savedPlaces.length} {savedPlaces.length === 1 ? "place" : "places"} saved</span>
          <span aria-hidden="true">♥</span>
        </div>

        {savedPlaces.length === 0 ? (
          <section className="favorites-empty">
            <div className="favorites-empty-icon">♡</div>
            <h2>No favorites yet</h2>
            <p>Explore Hidden Gems Egypt and tap the heart on any place you want to save.</p>
            <Link to="/explore" className="favorites-action">Explore places</Link>
          </section>
        ) : (
          <div className="explore-places favorites-grid">
            {savedPlaces.map((place) => {
              const category = categories.find((item) =>
                String(item.id) === String(place.categoryId)
              );
              const rating = place.rating != null ? Number(place.rating) : null;

              return (
                <article
                  className="place-card"
                  key={place.id}
                  onClick={() => navigate(`/placeDetails/${place.id}`)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(`/placeDetails/${place.id}`);
                  }}
                  role="link"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                >
                  <div className="place-card-media">
                    {place.images?.[0] ? (
                      <img src={place.images[0]} alt={place.name} />
                    ) : (
                      <div className="place-card-placeholder" />
                    )}
                    {category && <span className="place-card-badge">{category.name}</span>}
                    <FavoriteButton placeId={place.id} />
                  </div>

                  <div className="place-card-body">
                    <h3>{place.name}</h3>
                    {place.city && (
                      <p className="place-card-city"><PinIcon />{place.city}</p>
                    )}
                    <div className="place-card-rating">
                      <Stars rating={rating} />
                      {rating != null ? (
                        <>
                          <span className="rating-value">{rating.toFixed(1)}</span>
                          <span className="rating-count">({place.reviewCount ?? 0})</span>
                        </>
                      ) : (
                        <span className="rating-count">No reviews yet</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
