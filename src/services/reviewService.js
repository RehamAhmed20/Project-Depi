import api from "./api";

// Get all reviews for one place.
export const getReviewsByPlace = async (placeId) => {
  const response = await api.get("/reviews", {
    params: { placeId: String(placeId) },
  });
  return response.data;
};

// Keep the place's rating and reviewCount synchronized with its reviews.
export const updatePlaceRating = async (placeId) => {
  const [reviewsResponse, placeResponse] = await Promise.all([
    api.get("/reviews", { params: { placeId: String(placeId) } }),
    api.get(`/places/${placeId}`),
  ]);

  const reviews = reviewsResponse.data;
  const averageRating = reviews.length
    ? Number(
        (
          reviews.reduce((total, review) => total + Number(review.rating || 0), 0) /
          reviews.length
        ).toFixed(1)
      )
    : null;

  const updatedPlace = {
    ...placeResponse.data,
    rating: averageRating,
    reviewCount: reviews.length,
  };

  const response = await api.patch(`/places/${placeId}`, {
    rating: updatedPlace.rating,
    reviewCount: updatedPlace.reviewCount,
  });

  return response.data;
};

export const addReview = async ({ placeId, user, rating, comment }) => {
  const review = {
    placeId: String(placeId),
    userId: String(user.id),
    userName: user.name || user.email || "User",
    rating: Number(rating),
    comment: comment.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const response = await api.post("/reviews", review);
  await updatePlaceRating(placeId);
  return response.data;
};

export const editReview = async (reviewId, changes, placeId) => {
  const response = await api.patch(`/reviews/${reviewId}`, {
    ...changes,
    rating: Number(changes.rating),
    comment: changes.comment.trim(),
    updatedAt: new Date().toISOString(),
  });
  await updatePlaceRating(placeId);
  return response.data;
};

export const removeReview = async (reviewId, placeId) => {
  await api.delete(`/reviews/${reviewId}`);
  await updatePlaceRating(placeId);
};
