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

  return found || null;
}

export async function registerRequest({ name, email, password }) {
  const cleanEmail = normalizeEmail(email);

  const res = await api.get("/users");
  const existing = res.data.some((u) => normalizeEmail(u.email) === cleanEmail);
  if (existing) {
    throw new Error("This email is already registered.");
  }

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