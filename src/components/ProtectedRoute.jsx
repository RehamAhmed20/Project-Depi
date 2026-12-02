// MEMBER 1 - ضعي أي صفحة جوه الكومبوننت ده علشان تتطلب تسجيل دخول (أو صلاحية أدمن).
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  const location = useLocation();

  // لو مفيش يوزر مسجّل: ودّيه لصفحة Login، وافتكر كان عايز يروح فين
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // لو الصفحة للأدمن بس واليوزر مش أدمن: ودّيه للرئيسية
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // غير كده: اعرض الصفحة عادي
  return children;
}