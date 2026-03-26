import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { user, logout, isAdmin } = useUser();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          {/* Logo */}
          <div className="navbar-logo">
            <Link to="/">
              <h2 className="logo-text">
                🎂 <span className="logo-sweet">Sweet</span>
                <span className="logo-delights">Delights</span>
              </h2>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <ul className="navbar-menu desktop-menu">
            <li>
              <Link
                to="/"
                className={`nav-link ${isActive("/") ? "active" : ""}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cakes"
                className={`nav-link ${isActive("/cakes") ? "active" : ""}`}
              >
                Cakes
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`nav-link ${isActive("/contact") ? "active" : ""}`}
              >
                Contact
              </Link>
            </li>
            {isAdmin && (
              <li>
                <Link
                  to="/admin"
                  className={`nav-link admin-link ${location.pathname.startsWith("/admin") ? "active" : ""}`}
                >
                  🛠 Admin Panel
                </Link>
              </li>
            )}
          </ul>

          {/* Cart, Auth & Mobile Toggle */}
          <div className="navbar-actions">
            <Link to="/cart" className="cart-btn">
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            {user ? (
              <div className="user-menu" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span className="user-greeting">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <Link to="/my-orders" className="btn btn-outline btn-sm">
                  My Orders
                </Link>
                <button
                  className="btn btn-outline btn-sm logout-nav-btn"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-nav-btns">
                <Link
                  to="/login"
                  className="btn btn-outline btn-sm login-nav-btn"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="btn btn-primary btn-sm signup-nav-btn"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className={`menu-toggle ${isMenuOpen ? "active" : ""}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <ul className={`navbar-menu mobile-menu ${isMenuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" className="nav-link" onClick={toggleMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/cakes" className="nav-link" onClick={toggleMenu}>
              Cakes
            </Link>
          </li>
          <li>
            <Link to="/about" className="nav-link" onClick={toggleMenu}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="nav-link" onClick={toggleMenu}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/cart" className="nav-link" onClick={toggleMenu}>
              Cart ({cartCount})
            </Link>
          </li>
          {isAdmin && (
            <li>
              <Link
                to="/admin"
                className="nav-link admin-link"
                onClick={toggleMenu}
              >
                🛠 Admin Panel
              </Link>
            </li>
          )}
          {user ? (
            <>
              <li>
                <Link to="/my-orders" className="nav-link" onClick={toggleMenu}>
                  My Orders
                </Link>
              </li>
              <li>
                <button
                  className="nav-link mobile-logout"
                  onClick={() => {
                    logout();
                    toggleMenu();
                  }}
                >
                  Logout ({user.name.split(" ")[0]})
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="nav-link" onClick={toggleMenu}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="nav-link" onClick={toggleMenu}>
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
