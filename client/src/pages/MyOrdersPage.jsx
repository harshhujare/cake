import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";
import api from "../services/api";
import "./MyOrdersPage.css";

const MyOrdersPage = () => {
  const { user, userToken, loading: userLoading } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userToken) return;
      try {
        const data = await api.getMyOrders(userToken);
        setOrders(data);
      } catch (err) {
        setError(err.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    if (!userLoading) {
      if (userToken) {
        fetchOrders();
      } else {
        setLoading(false);
      }
    }
  }, [userToken, userLoading]);

  if (userLoading || loading) {
    return (
      <div className="my-orders-page">
        <Navbar />
        <div className="orders-loading">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!userToken) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="my-orders-page">
      <Navbar />

      <div className="my-orders-container">
        <h1 className="page-title">My Orders</h1>

        {error && <div className="form-error">{error}</div>}

        {orders.length === 0 && !error ? (
          <div className="no-orders">
            <h2>You haven't placed any orders yet!</h2>
            <Link to="/cakes" className="btn btn-primary">
              Browse Cakes
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-id">
                    <strong>Order ID:</strong> #{order._id.slice(-8).toUpperCase()}
                  </div>
                  <div className="order-date">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                  <div className={`order-status badge-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                    {order.status}
                  </div>
                </div>

                <div className="order-body">
                  <div className="order-items-summary">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-line">
                        <span className="item-name">{item.name} × {item.quantity}</span>
                        <span className="item-price">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-footer">
                  <div className="delivery-info">
                    <strong>Delivery:</strong> {new Date(order.deliveryDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })} ({order.deliveryTime})
                  </div>
                  <div className="order-total">
                    <strong>Total:</strong> ₹{order.totalAmount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrdersPage;
