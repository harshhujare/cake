import { useLocation, Link, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./OrderSuccessPage.css";

const OrderSuccessPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="success-page">
      <Navbar />

      <div className="success-container">
        <div className="success-card animate-fadeIn">
          <div className="success-icon">🎉</div>
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-subtitle">
            Thank you for your order. We'll start preparing your delicious cake
            right away!
          </p>

          <div className="order-details">
            <div className="detail-row">
              <span className="detail-label">Order ID</span>
              <span className="detail-value">
                #{order._id?.slice(-8).toUpperCase()}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{order.customerName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Delivery Date</span>
              <span className="detail-value">
                {new Date(order.deliveryDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Time Slot</span>
              <span className="detail-value">{order.deliveryTime}</span>
            </div>
            {order.cakeMessage && (
              <div className="detail-row">
                <span className="detail-label">Cake Message</span>
                <span className="detail-value">"{order.cakeMessage}"</span>
              </div>
            )}
            <div className="detail-row">
              <span className="detail-label">Status</span>
              <span className="status-badge">{order.status}</span>
            </div>
          </div>

          <div className="order-items-summary">
            <h3>Items Ordered</h3>
            {order.items?.map((item, index) => (
              <div key={index} className="summary-item">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="summary-total-row">
              <strong>Total</strong>
              <strong>₹{order.totalAmount}</strong>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/cakes" className="btn btn-primary btn-lg">
              Continue Shopping
            </Link>
            <Link to="/" className="btn btn-outline btn-lg">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
