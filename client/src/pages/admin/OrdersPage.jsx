import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import api from "../../services/api";
import "./AdminPages.css";

const OrdersPage = () => {
  const { userToken: token, user: admin, logout } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const statuses = [
    "Pending",
    "Confirmed",
    "Baking",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ];

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const data = await api.getOrders(token, params);
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(token, orderId, newStatus);
      fetchOrders();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: "#f39c12",
      Confirmed: "#3498db",
      Baking: "#e67e22",
      "Out for Delivery": "#9b59b6",
      Delivered: "#27ae60",
      Cancelled: "#e74c3c",
    };
    return colors[status] || "#95a5a6";
  };

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>🎂 Sweet Delights</h2>
          <p>Admin Panel</p>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin" className="sidebar-link">
            📊 Dashboard
          </Link>
          <Link to="/admin/orders" className="sidebar-link active">
            📦 Orders
          </Link>
          <Link to="/admin/cakes" className="sidebar-link">
            🍰 Cakes
          </Link>
          <Link to="/admin/categories" className="sidebar-link">
            📁 Categories
          </Link>
          <Link to="/" className="sidebar-link home-link">
            🏠 Home
          </Link>
        </nav>
        <div className="sidebar-footer">
          <p className="admin-name">👤 {admin?.username}</p>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <h1>Orders Management</h1>
          <div className="filter-group">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="status-filter"
            >
              <option value="">All Orders</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : orders.length === 0 ? (
          <p className="no-data">No orders found</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Delivery</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6).toUpperCase()}</td>
                    <td>
                      <strong>{order.customerName}</strong>
                      <br />
                      <small>{order.email}</small>
                    </td>
                    <td>{order.phone}</td>
                    <td>
                      {order.items.map((item, i) => (
                        <div key={i} className="order-item-mini">
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td>
                      <strong>₹{order.totalAmount}</strong>
                    </td>
                    <td>
                      {new Date(order.deliveryDate).toLocaleDateString()}
                      <br />
                      <small>{order.deliveryTime}</small>
                    </td>
                    <td>
                      <span
                        className="status-badge-admin"
                        style={{ background: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusUpdate(order._id, e.target.value)
                        }
                        className="status-select"
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default OrdersPage;
