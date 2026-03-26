import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import api from "../../services/api";
import "./AdminPages.css";

const DashboardPage = () => {
  const { userToken: token, user: admin, logout } = useUser();
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, ordersData] = await Promise.all([
          api.getOrderStats(token),
          api.getOrders(token),
        ]);
        setStats(statsData);
        setRecentOrders(ordersData.slice(0, 5));
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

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
          <Link to="/admin" className="sidebar-link active">
            📊 Dashboard
          </Link>
          <Link to="/admin/orders" className="sidebar-link">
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
          <h1>Dashboard</h1>
          <p>Welcome back, {admin?.username}!</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card stat-orders">
                <div className="stat-icon">📦</div>
                <div className="stat-info">
                  <h3>{stats?.totalOrders || 0}</h3>
                  <p>Total Orders</p>
                </div>
              </div>
              <div className="stat-card stat-today">
                <div className="stat-icon">📋</div>
                <div className="stat-info">
                  <h3>{stats?.todayOrders || 0}</h3>
                  <p>Today's Orders</p>
                </div>
              </div>
              <div className="stat-card stat-revenue">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>₹{stats?.totalRevenue?.toLocaleString() || 0}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className="stat-card stat-today-rev">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <h3>₹{stats?.todayRevenue?.toLocaleString() || 0}</h3>
                  <p>Today's Revenue</p>
                </div>
              </div>
            </div>

            <div className="dashboard-section">
              <div className="section-header-admin">
                <h2>Recent Orders</h2>
                <Link to="/admin/orders" className="view-all-link">
                  View All →
                </Link>
              </div>
              {recentOrders.length === 0 ? (
                <p className="no-data">No orders yet</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order._id}>
                          <td>#{order._id.slice(-6).toUpperCase()}</td>
                          <td>{order.customerName}</td>
                          <td>{order.items.length} item(s)</td>
                          <td>₹{order.totalAmount}</td>
                          <td>
                            <span
                              className="status-badge-admin"
                              style={{
                                background: getStatusColor(order.status),
                              }}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
