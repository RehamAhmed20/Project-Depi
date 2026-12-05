// MEMBER 4 - Reusable heart button for place cards.
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

function HeartIcon({ filled }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? "#e0364a" : "none"}
      stroke={filled ? "#e0364a" : "#234b3c"}
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 5.5 3 2-1.9 3.5-3 5.5-3C21 5 22.8 8.6 21.5 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export default function FavoriteButton({ placeId, className = "place-card-heart" }) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const [saving, setSaving] = useState(false);
  const saved = isFavorite(placeId);

  async function handleClick(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    if (saving) return;
    setSaving(true);
    try {
      await toggleFavorite(placeId);
    } catch (error) {
      console.error("Could not update favorite:", error);
      window.alert("Could not update favorites. Please make sure the server is running.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={saving}
      aria-label={saved ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={saved}
      title={saved ? "Remove from favorites" : "Add to favorites"}
    >
      <HeartIcon filled={saved} />
    </button>
  );
}
