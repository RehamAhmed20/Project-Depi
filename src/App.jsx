// كل الـ Routes (الربط بين الرابط والصفحة) في المشروع بتتكتب هنا.
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import AdminDashboard from "./pages/AdminDashboard";
import PlaceForm from "./pages/PlaceForm";
import SuggestPlace from "./pages/SuggestPlace";

export default function App() {
  return (
    <>
      {/* النافبار ثابت فوق في كل الصفحات */}
      <Navbar />

      <Routes>
        {/* مؤقت: صفحة Home هتبقى من شغل Member 2، شيلي السطر ده لما تتدمج */}
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />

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

        {/* اقتراح مكان (يوزر مسجل) */}
        <Route
          path="/suggest-place"
          element={
            <ProtectedRoute>
              <SuggestPlace />
            </ProtectedRoute>
          }
        />

        {/* صفحات الأدمن (Member 5) */}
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
      </Routes>

      <Footer />
    </>
  );
}