
import { createContext, useContext, useState } from "react";
import {
  loginRequest,
  registerRequest,
  updateUser,
} from "../services/authService";

const AuthContext = createContext(null);
const STORAGE_KEY = "hiddenGemsUser";

function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

// Never keep the password in the session
function withoutPassword(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSavedUser);

  function saveSession(rawUser) {
    const safeUser = withoutPassword(rawUser);

    setUser(safeUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));

    return safeUser;
  }

  async function login(email, password) {
    const found = await loginRequest(
      email.trim().toLowerCase(),
      password
    );

    if (!found) {
      throw new Error("Wrong email or password.");
    }

    return saveSession(found);
  }

  async function register(name, email, password) {
    const created = await registerRequest({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    return saveSession(created);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  async function updateProfile(changes) {
    if (!user) {
      throw new Error(
        "You must be logged in to update your profile."
      );
    }

    const updated = await updateUser(user.id, changes);

    return saveSession(updated);
  }

  const value = {
    user,
    isAdmin: user?.role === "admin",
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
