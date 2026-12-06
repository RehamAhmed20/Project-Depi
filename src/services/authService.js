// MEMBER 1 - user related API calls.
// WARNING: this is DEMO authentication. Passwords are stored as plain text in db.json
// and checked in the browser. Never do this in a real production app.
import api from "./api";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export async function loginRequest(email, password) {
  const res = await api.get("/users");
  const cleanEmail = normalizeEmail(email);

  const found = res.data.find(
    (u) => normalizeEmail(u.email) === cleanEmail && u.password === password
  );

  return found || null; // null = wrong email or password
}

export async function registerRequest({ name, email, password }) {
  const cleanEmail = normalizeEmail(email);

  // Check if the email is already used (case-insensitive)
  const res = await api.get("/users");
  const existing = res.data.some((u) => normalizeEmail(u.email) === cleanEmail);
  if (existing) {
    throw new Error("This email is already registered.");
  }

  // New accounts are always normal users, never admins
  const created = await api.post("/users", {
    name: String(name || "").trim(),
    email: cleanEmail,
    password,
    role: "user",
  });

  return created.data;
}

export const getUsers = () => api.get("/users").then((r) => r.data);
export const getUser = (id) => api.get(`/users/${id}`).then((r) => r.data);
export const updateUser = (id, data) => api.patch(`/users/${id}`, data).then((r) => r.data);