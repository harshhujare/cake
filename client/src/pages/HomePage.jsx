import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import api, { getImageUrl } from "../services/api";
import "./HomePage.css";

const HomePage = () => {
  const [featuredCakes, setFeaturedCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await api.getCakes({ featured: "true" });
        setFeaturedCakes(data);
      } catch (err) {
        console.error("Error fetching featured cakes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleAddToCart = (cake) => {
    addToCart(cake);
  };

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content animate-fadeIn">
          <div className="hero-badge">✨ Freshly Baked Daily</div>
          <h1 className="hero-title">
            Handcrafted Cakes
            <br />
            <span className="hero-highlight">Made With Love</span>
          </h1>
          <p className="hero-description">
            Indulge in our delicious, artisanal cakes made from the finest
            ingredients. Perfect for any celebration or just to treat yourself.
          </p>
          <div className="hero-buttons">
            <Link to="/cakes" className="btn btn-primary btn-lg">
              Order Now
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Our Story
            </Link>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="floating-cake animate-float">🎂</div>
          <div
            className="floating-cupcake animate-float"
            style={{ animationDelay: "1s" }}
          >
            🧁
          </div>
          <div
            className="floating-donut animate-float"
            style={{ animationDelay: "2s" }}
          >
            🍰
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Featured Cakes</h2>
            <p className="section-subtitle">
              Discover our most popular creations
            </p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading cakes...</p>
            </div>
          ) : (
            <div className="cakes-grid">
              {featuredCakes.map((cake, index) => (
                <div key={cake._id} className="cake-card">
                  <Link
                    to={`/cakes/${cake._id}`}
                    className="cake-image-wrapper"
                  >
                    <img
                      src={getImageUrl(cake.image)}
                      alt={cake.name}
                      className="cake-image"
                    />
                    <div className="cake-category-badge">
                      {cake.category?.name || "Cake"}
                    </div>
                  </Link>
                  <div className="cake-info">
                    <h3 className="cake-name">{cake.name}</h3>
                    <p className="cake-description">{cake.description}</p>
                    <div className="cake-footer">
                      <span className="cake-price">₹{cake.price}</span>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleAddToCart(cake)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-xl">
            <Link to="/cakes" className="btn btn-secondary btn-lg">
              View All Cakes
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🥇</div>
              <h3 className="feature-title">Premium Quality</h3>
              <p className="feature-text">
                Only the finest ingredients make it into our cakes
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3 className="feature-title">Fast Delivery</h3>
              <p className="feature-text">
                Fresh cakes delivered to your doorstep on time
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">Custom Designs</h3>
              <p className="feature-text">
                Personalize your cake with custom messages
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Best Prices</h3>
              <p className="feature-text">Premium cakes at affordable prices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">Sweet Delights</h3>
              <p className="footer-text"></p>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/cakes">Cakes</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Contact Us</h4>
              <p className="footer-text">
                📧 adityaK@gmail.com
                <br />
                📞 8090412588
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Sweet Delights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
