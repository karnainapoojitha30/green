



import React from "react";
import { Link } from "react-router-dom";

function Navbar({ toggleTheme, theme, isLoggedIn, cart, logout }) {

  const isDark = theme === "dark";

  return (
    <nav
      className={`navbar navbar-expand-lg ${isDark ? "navbar-dark" : "navbar-light"}`}
      style={{
        background: isDark
          ? "linear-gradient(90deg,#0f2027,#203a43,#2c5364)"
          : "linear-gradient(90deg,#e0ffe9,#c6f7d4,#a8f0c1)",
        boxShadow: isDark
          ? "0 0 15px rgba(0,255,170,0.6)"
          : "0 0 10px rgba(0,150,0,0.4)",
        padding: "10px 25px"
      }}
    >
      <div className="container-fluid">

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{
            fontSize: "26px",
            color: isDark ? "#00ffae" : "#006400",
            textShadow: isDark ? "0 0 10px #00ffae" : "none"
          }}
        >
          🌿 GoGreen
        </Link>

        {/* Hamburger Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Center Menu */}
          <ul className="navbar-nav mx-auto g-5 text-center">

            <li className="nav-item">
              <Link className="nav-link fw-bold " to="/">🏠 Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/about">ℹ️ About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/categories">🌱 Categories</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/favourites">❤️ Favourites</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/contact">📞 Contact</Link>
            </li>

          </ul>

          {/* Right Side Buttons */}
          <div className="d-flex flex-column flex-lg-row gap-2 align-items-center">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn"
              style={{
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                background: isDark ? "#00ffae" : "#006400",
                color: "#fff"
              }}
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            {/* Not Logged In */}
            {!isLoggedIn && (
              <>
                <Link to="/login">
                  <button
                    className="btn"
                    style={{
                      border: `2px solid ${isDark ? "#00ffae" : "#006400"}`,
                      color: isDark ? "#00ffae" : "#006400"
                    }}
                  >
                    Login
                  </button>
                </Link>

                <Link to="/signup">
                  <button
                    className="btn"
                    style={{
                      background: isDark ? "#00ffae" : "#006400",
                      color: "#fff",
                      fontWeight: "bold"
                    }}
                  >
                    Sign Up
                  </button>
                </Link>
              </>
            )}

            {/* Logged In */}
            {isLoggedIn && (
              <>
                <Link to="/dashboard">
                  <button className="btn btn-success">
                    Dashboard
                  </button>
                </Link>

                <Link to="/orders">
                  <button className="btn btn-primary">
                    My Orders
                  </button>
                </Link>

                <Link to="/cart">
                  <button className="btn btn-warning">
                    🛒 Cart ({cart.length})
                  </button>
                </Link>

                <button
                  onClick={logout}
                  className="btn btn-danger"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;