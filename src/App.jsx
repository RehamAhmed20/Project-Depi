// All routes are defined here.
import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import AdminDashboard from "./pages/AdminDashboard";
import PlaceForm from "./pages/PlaceForm";
import SuggestPlace from "./pages/SuggestPlace";
import PlaceDetails from "./pages/PlaceDetails";
import Map from "./pages/Map";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/map" element={<Map />} />
        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/suggest-place"
          element={
            <ProtectedRoute>
              <SuggestPlace />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/places/new"
          element={
            <ProtectedRoute adminOnly>
              <PlaceForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/places/:id/edit"
          element={
            <ProtectedRoute adminOnly>
              <PlaceForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/placeDetails/:id"
          element={<PlaceDetails />}
        />
      </Routes>

      <Footer />
    </>
  );
}