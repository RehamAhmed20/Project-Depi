// كل الـ Routes (الربط بين الرابط والصفحة) في المشروع بتتكتب هنا.
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import PlaceDetails from "./pages/PlaceDetails";

export default function App() {
  return (
    <Routes>
      {/* مؤقت: صفحة Home هتبقى من شغل Member 2، شيلي السطر ده لما تتدمج */}
      <Route path="/" element={<h1>Home page (Member 2)</h1>} />

      {/* صفحات Member 1 */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* صفحة محمية: لازم تسجيل دخول */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="/placeDetails/:id" element={<PlaceDetails />} />

    </Routes>
  );
}