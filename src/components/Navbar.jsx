import { Link, NavLink } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="site-navbar">
      <Link to="/" className="site-logo">
        💎 Hidden Gems
      </Link>

      <div className="site-nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/map">Map</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/suggest-place">Suggest a place</NavLink>
      </div>

      <Link to="/login" className="site-login">
        Log in
      </Link>
    </nav>
  );
}