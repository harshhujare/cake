import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import api, { getImageUrl } from "../../services/api";
import "./AdminPages.css";

const CakesManagePage = () => {
  const { userToken: token, user: admin, logout } = useUser();
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    isFeatured: false,
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [cakesData, catsData] = await Promise.all([
        api.getAllCakesAdmin(token),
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

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
      description: "",
      category: "",
      isFeatured: false,
    });
    setImageFile(null);
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (cake) => {
    setForm({
      name: cake.name,
      price: cake.price,
      description: cake.description,
      category: cake.category?._id || "",
      isFeatured: cake.isFeatured,
    });
    setEditing(cake._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("isFeatured", form.isFeatured);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (editing) {
        await api.updateCake(token, editing, formData);
      } else {
        await api.createCake(token, formData);
      }
      resetForm();
      fetchData();
    } catch (err) {
      console.error("Error saving cake:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this cake?")) return;
    try {
      await api.deleteCake(token, id);
      fetchData();
    } catch (err) {
      console.error("Error deleting cake:", err);
    }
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
          <Link to="/admin/orders" className="sidebar-link">
            📦 Orders
          </Link>
          <Link to="/admin/cakes" className="sidebar-link active">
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
          <h1>Cakes Management</h1>
          <button
            className="btn btn-primary"
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
          >
            {showForm ? "Cancel" : "+ Add Cake"}
          </button>
        </div>

        {showForm && (
          <form className="admin-form" onSubmit={handleSubmit}>
            <h3>{editing ? "Edit Cake" : "Add New Cake"}</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                  min="0"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                />
              </div>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                />
                Featured on homepage
              </label>
            </div>
            <button type="submit" className="btn btn-primary">
              {editing ? "Update Cake" : "Add Cake"}
            </button>
          </form>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakes.map((cake) => (
                  <tr key={cake._id}>
                    <td>
                      <img
                        src={getImageUrl(cake.image)}
                        alt={cake.name}
                        className="table-img"
                      />
                    </td>
                    <td>
                      <strong>{cake.name}</strong>
                    </td>
                    <td>₹{cake.price}</td>
                    <td>{cake.category?.name || "—"}</td>
                    <td>{cake.isFeatured ? "⭐" : "—"}</td>
                    <td>
                      <div className="action-btns">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(cake)}
                        >
                          ✏️
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(cake._id)}
                        >
                          🗑️
                        </button>
                      </div>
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

export default CakesManagePage;
