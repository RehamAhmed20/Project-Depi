import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Footer() {
  const goTop = () => window.scrollTo(0, 0);

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div>
          <h3>💎 Hidden Gems</h3>
          <p>Discover the underrated places of Egypt. A DEPI graduation project.</p>
        </div>

        <div className="site-footer-links">
          <Link to="/explore" onClick={goTop}>Explore</Link>
          <Link to="/map" onClick={goTop}>Map</Link>
          <Link to="/login" onClick={goTop}>Suggest a place</Link>
        </div>
      </div>

      <div className="site-footer-bottom">
        <small>
          Sample places, reviews and accounts are demo content. Photos are placeholders.
        </small>
      </div>
    </footer>
  );
}