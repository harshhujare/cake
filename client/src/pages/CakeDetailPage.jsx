import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import api, { getImageUrl } from "../services/api";
import "./CakeDetailPage.css";

const CakeDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchCake = async () => {
      try {
        const data = await api.getCake(id);
        setCake(data);
      } catch (err) {
        console.error("Error fetching cake:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCake();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(cake, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="cake-detail-page">
        <Navbar />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading cake details...</p>
        </div>
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="cake-detail-page">
        <Navbar />
        <div className="not-found-container">
          <h2>Cake not found 😢</h2>
          <Link to="/cakes" className="btn btn-primary">
            Browse All Cakes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cake-detail-page">
      <Navbar />

      <div className="detail-container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/cakes">Cakes</Link>
          <span>/</span>
          <span className="current">{cake.name}</span>
        </div>

        <div className="detail-content">
          <div className="detail-image-section">
            <div className="detail-image-wrapper">
              <img
                src={getImageUrl(cake.image)}
                alt={cake.name}
                className="detail-image"
              />
              {cake.isFeatured && (
                <div className="featured-badge">⭐ Featured</div>
              )}
            </div>
          </div>

          <div className="detail-info-section">
            <div className="detail-category">
              {cake.category?.name || "Uncategorized"}
            </div>
            <h1 className="detail-name">{cake.name}</h1>
            <p className="detail-price">₹{cake.price}</p>
            <p className="detail-description">{cake.description}</p>

            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="detail-total">
              Subtotal: <strong>₹{cake.price * quantity}</strong>
            </div>

            <button
              className={`btn btn-primary btn-lg add-to-cart-btn ${added ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
            </button>

            <Link to="/cakes" className="back-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CakeDetailPage;
