import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { isAdmin } = useAuth();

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

      <Link to="/login" className="site-login">
        Log in
      </Link>
    </nav>
  );
}