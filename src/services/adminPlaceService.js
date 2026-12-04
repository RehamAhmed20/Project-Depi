// MEMBER 5 - admin place management (create / edit / delete / approve).
// Reading all places still uses getAllPlaces from placeService.js.
import api from "./api";

export const getPlaceById = (id) => api.get(`/places/${id}`).then((r) => r.data);
export const createPlace = (data) => api.post("/places", data).then((r) => r.data);
export const updatePlace = (id, data) => api.patch(`/places/${id}`, data).then((r) => r.data);
export const deletePlace = (id) => api.delete(`/places/${id}`).then((r) => r.data);

// status: "approved" | "pending" | "rejected"
export const setPlaceStatus = (id, status) => updatePlace(id, { status });
