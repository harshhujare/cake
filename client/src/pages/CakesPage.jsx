import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import api, { getImageUrl } from "../services/api";
import "./CakesPage.css";

const CakesPage = () => {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cakesData, catsData] = await Promise.all([
          api.getCakes(),
          api.getCategories(),
        ]);
        setCakes(cakesData);
        setCategories(catsData);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredCakes =
    selectedCategory === "All"
      ? cakes
      : cakes.filter((cake) => cake.category?._id === selectedCategory);

  const handleAddToCart = (cake) => {
    addToCart(cake);
  };

  return (
    <div className="cakes-page">
      <Navbar />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title animate-fadeIn">Our Delicious Cakes</h1>
          <p className="page-subtitle animate-fadeIn">
            Handcrafted with love, baked fresh daily
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="filter-section">
        <div className="container">
          <div className="category-filters">
            <button
              className={`filter-btn ${selectedCategory === "All" ? "active" : ""}`}
              onClick={() => setSelectedCategory("All")}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                className={`filter-btn ${selectedCategory === cat._id ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat._id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cakes Grid */}
      <section className="cakes-section">
        <div className="container">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading cakes...</p>
            </div>
          ) : (
            <>
              <div className="cakes-grid">
                {filteredCakes.map((cake, index) => (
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

              {filteredCakes.length === 0 && (
                <div className="no-results">
                  <p>No cakes found in this category.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">Sweet Delights</h3>
              <p className="footer-text">
                Making your celebrations sweeter since 2020
              </p>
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
                📧 adityak@gmail.com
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

export default CakesPage;
