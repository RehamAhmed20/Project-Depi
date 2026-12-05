// MEMBER 4 - Favorites API requests.
import api from "./api";

// Return only the favorites saved by the current user.
export const getFavoritesByUser = async (userId) => {
  const response = await api.get("/favorites", {
    params: { userId: String(userId) },
  });
  return response.data;
};

export const addFavorite = async (userId, placeId) => {
  const response = await api.post("/favorites", {
    userId: String(userId),
    placeId: String(placeId),
  });
  return response.data;
};

export const removeFavorite = async (favoriteId) => {
  await api.delete(`/favorites/${favoriteId}`);
};
