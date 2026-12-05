// MEMBER 4 - Shared favorites state for the logged-in user.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import {
  getFavoritesByUser,
  addFavorite,
  removeFavorite,
} from "../services/favoriteService";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState("");
  const pendingIds = useRef(new Set());

  useEffect(() => {
    let isActive = true;

    if (!user?.id) {
      setFavorites([]);
      setLoading(false);
      setError("");
      return () => {
        isActive = false;
      };
    }

    setFavorites([]);
    setLoading(true);
    setError("");

    getFavoritesByUser(user.id)
      .then((records) => {
        if (isActive) setFavorites(Array.isArray(records) ? records : []);
      })
      .catch((requestError) => {
        console.error("Could not load favorites:", requestError);
        if (isActive) setError("Could not load your favorites. Please try again.");
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [user?.id]);

  const isFavorite = useCallback(
    (placeId) =>
      favorites.some(
        (favorite) => String(favorite.placeId) === String(placeId)
      ),
    [favorites]
  );

  const toggleFavorite = useCallback(async (placeId) => {
    if (!user?.id) {
      throw new Error("Please log in to save places.");
    }

    const normalizedId = String(placeId);
    if (pendingIds.current.has(normalizedId)) return;

    pendingIds.current.add(normalizedId);

    try {
      const existing = favorites.find(
        (favorite) => String(favorite.placeId) === normalizedId
      );

      if (existing) {
        await removeFavorite(existing.id);
        setFavorites((current) =>
          current.filter(
            (favorite) => String(favorite.id) !== String(existing.id)
          )
        );
      } else {
        const created = await addFavorite(user.id, normalizedId);
        setFavorites((current) => {
          const alreadySaved = current.some(
            (favorite) => String(favorite.placeId) === normalizedId
          );
          return alreadySaved ? current : [...current, created];
        });
      }
    } finally {
      pendingIds.current.delete(normalizedId);
    }
  }, [favorites, user?.id]);

  const value = {
    favorites,
    loading,
    error,
    isFavorite,
    toggleFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider.");
  }
  return context;
}
