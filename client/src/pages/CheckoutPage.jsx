import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import api from "../services/api";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user, userToken } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    deliveryAddress: "",
    deliveryDate: "",
    deliveryTime: "",
    cakeMessage: "",
  });

  // Auto-fill from logged-in user
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        customerName: user.name || prev.customerName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        deliveryAddress: user.address || prev.deliveryAddress,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty");
      return;
    }

    if (!userToken) {
      setError("Please login to place an order");
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...form,
        items: cart.map((item) => ({
          cake: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
      };

      const order = await api.createOrder(orderData, userToken);
      clearCart();
      navigate("/order-success", { state: { order } });
    } catch (err) {
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!userToken) {
    return (
      <div className="checkout-page">
        <Navbar />
        <div className="empty-cart">
          <h2>Please login to checkout</h2>
          <p style={{ marginBottom: "1rem", color: "var(--color-text-light)" }}>
            You need an account to place orders
          </p>
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
          <Link
            to="/signup"
            className="btn btn-outline"
            style={{ marginLeft: "1rem" }}
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <Navbar />
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <Link to="/cakes" className="btn btn-primary">
            Browse Cakes
          </Link>
        </div>
      </div>
    );
  }

  // Minimum delivery date = tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="checkout-page">
      <Navbar />

      <div className="checkout-container">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h3 className="form-section-title">📋 Delivery Details</h3>

            <div className="form-group">
              <label htmlFor="customerName">Full Name *</label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="deliveryAddress">Delivery Address *</label>
              <textarea
                id="deliveryAddress"
                name="deliveryAddress"
                value={form.deliveryAddress}
                onChange={handleChange}
                placeholder="Full delivery address"
                rows={3}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="deliveryDate">Delivery Date *</label>
                <input
                  type="date"
                  id="deliveryDate"
                  name="deliveryDate"
                  value={form.deliveryDate}
                  onChange={handleChange}
                  min={minDate}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="deliveryTime">Delivery Time *</label>
                <select
                  id="deliveryTime"
                  name="deliveryTime"
                  value={form.deliveryTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time slot</option>
                  <option value="09:00 - 11:00">09:00 - 11:00 AM</option>
                  <option value="11:00 - 13:00">11:00 AM - 01:00 PM</option>
                  <option value="13:00 - 15:00">01:00 - 03:00 PM</option>
                  <option value="15:00 - 17:00">03:00 - 05:00 PM</option>
                  <option value="17:00 - 19:00">05:00 - 07:00 PM</option>
                  <option value="19:00 - 21:00">07:00 - 09:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cakeMessage">Message on Cake (Optional)</label>
              <input
                type="text"
                id="cakeMessage"
                name="cakeMessage"
                value={form.cakeMessage}
                onChange={handleChange}
                placeholder='e.g., "Happy Birthday Sarah!"'
                maxLength={50}
              />
              <span className="char-count">
                {form.cakeMessage.length}/50 characters
              </span>
            </div>

            {error && <div className="form-error">{error}</div>}

            <div className="upi-payment-section" style={{ textAlign: "center", margin: "20px 0", padding: "15px", border: "1px dashed var(--color-primary)", borderRadius: "8px" }}>
              <h4>Scan to Pay with UPI</h4>
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="Demo UPI QR Code" style={{ width: "150px", height: "150px", margin: "10px auto", display: "block" }} />
              <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", margin: "0" }}>This is a demo QR code for UPI payment</p>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg place-order-btn"
              disabled={loading}
            >
              {loading ? "Placing Order..." : `Place Order — ₹${cartTotal}`}
            </button>
          </form>

          <div className="order-preview">
            <h3 className="preview-title">🛒 Order Summary</h3>
            <div className="preview-items">
              {cart.map((item) => (
                <div key={item._id} className="preview-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="preview-item-img"
                  />
                  <div className="preview-item-info">
                    <span className="preview-item-name">{item.name}</span>
                    <span className="preview-item-qty">× {item.quantity}</span>
                  </div>
                  <span className="preview-item-price">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
            <div className="preview-divider"></div>
            <div className="preview-total">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
