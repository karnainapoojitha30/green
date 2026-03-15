import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">
          <h2 className="footer-logo">🌿Go Green</h2>
          <p>
            Bringing nature closer to you. Explore indoor,
            outdoor and decorative plants for a greener lifestyle.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/favourites">Favourites</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Plant Categories</h3>
          <ul>
            <li>Indoor Plants</li>
            <li>Outdoor Plants</li>
            <li>Decorative Plants</li>
            <li>Succulents</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: gogreen@gmail.com</p>
          <p>Phone: +91 98765 43210</p>

          <div className="social-icons">
            <span>🌿</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2026 Go Green. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;