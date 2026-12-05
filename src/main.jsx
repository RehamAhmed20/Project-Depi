import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import "leaflet/dist/leaflet.css";
import "./styles/base.css";
import "./styles/auth.css";
import "./styles/favorites-map.css";

// ملحوظة: FavoritesProvider وملفات الـ CSS اتشالت مؤقتًا
// لأنها بتاعة باقي الفريق ولسه مش موجودة عندي. هترجع لما يتدمجوا.

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);