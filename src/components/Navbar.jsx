import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="site-navbar">
      <Link to="/" className="site-logo">
        <img src="/images/khafaya-navbar-logo-exact-color.png" alt="Khafaya" />
      </Link>

      <div className="site-nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/map">Map</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/suggest-place">Suggest a place</NavLink>
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
      </div>

      {user ? (
        <div className="site-auth-actions">
          <Link to="/profile" className="site-login">
            {user.name}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="site-login"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link to="/login" className="site-login">
          Log in
        </Link>
      )}
    </nav>
  );
}