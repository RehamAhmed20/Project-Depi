import api from "./api";

// Get all places
export const getAllPlaces = async () => {
  const response = await api.get("/places");
  return response.data;
};

// Get all categories
export const getAllCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};