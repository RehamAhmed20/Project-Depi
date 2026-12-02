// MEMBER 1 - user related API calls.
// WARNING: this is DEMO authentication. Passwords are stored as plain text in db.json
// and checked in the browser. Never do this in a real production app.
import api from "./api";

export async function loginRequest(email, password) {
  const res = await api.get("/users", { params: { email, password } });
  return res.data[0] || null; // null = wrong email or password
}

export async function registerRequest({ name, email, password }) {
  // Check if the email is already used
  const existing = await api.get("/users", { params: { email } });
  if (existing.data.length > 0) throw new Error("This email is already registered.");
  // New accounts are always normal users, never admins
  const res = await api.post("/users", { name, email, password, role: "user" });
  return res.data;
}

export const getUsers = () => api.get("/users").then((r) => r.data);
export const getUser = (id) => api.get(`/users/${id}`).then((r) => r.data);
export const updateUser = (id, data) => api.patch(`/users/${id}`, data).then((r) => r.data);
