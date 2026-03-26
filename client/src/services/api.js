const API_BASE = "http://localhost:5000/api";
const SERVER_BASE = "http://localhost:5000";

// Resolves a cake image URL correctly.
// Cloudinary images are already full URLs; local uploads are relative paths like /uploads/xxx.jpg
export const getImageUrl = (path) => {
  if (!path) return "/placeholder-cake.jpg";
  if (path.startsWith("http")) return path; // Cloudinary / external URL
  return `${SERVER_BASE}${path}`; // Local disk upload
};

const api = {
  getCakes: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/cakes${query ? `?${query}` : ""}`);
    if (!res.ok) throw new Error("Failed to fetch cakes");
    return res.json();
  },

  getCake: async (id) => {
    const res = await fetch(`${API_BASE}/cakes/${id}`);
    if (!res.ok) throw new Error("Failed to fetch cake");
    return res.json();
  },

  getCategories: async () => {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
  },

  createOrder: async (orderData, token) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to create order");
    }
    return res.json();
  },

  // ── User Auth ──
  userSignup: async (data) => {
    const res = await fetch(`${API_BASE}/users/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Signup failed");
    }
    return res.json();
  },

  userLogin: async (email, password) => {
    const res = await fetch(`${API_BASE}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Login failed");
    }
    return res.json();
  },

  getUserProfile: async (token) => {
    const res = await fetch(`${API_BASE}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Not authenticated");
    return res.json();
  },

  // ── Admin: Cakes ──
  getAllCakesAdmin: async (token) => {
    const res = await fetch(`${API_BASE}/cakes/admin/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch cakes");
    return res.json();
  },

  createCake: async (token, formData) => {
    const res = await fetch(`${API_BASE}/cakes`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error("Failed to create cake");
    return res.json();
  },

  updateCake: async (token, id, formData) => {
    const res = await fetch(`${API_BASE}/cakes/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error("Failed to update cake");
    return res.json();
  },

  deleteCake: async (token, id) => {
    const res = await fetch(`${API_BASE}/cakes/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to delete cake");
    return res.json();
  },

  // ── Admin: Categories ──
  createCategory: async (token, data) => {
    const res = await fetch(`${API_BASE}/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create category");
    return res.json();
  },

  updateCategory: async (token, id, data) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update category");
    return res.json();
  },

  deleteCategory: async (token, id) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to delete category");
    return res.json();
  },

  // ── Admin: Orders ──
  getOrders: async (token, params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/orders${query ? `?${query}` : ""}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch orders");
    return res.json();
  },

  getMyOrders: async (token) => {
    const res = await fetch(`${API_BASE}/orders/myorders`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch orders");
    return res.json();
  },

  getOrderStats: async (token) => {
    const res = await fetch(`${API_BASE}/orders/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch stats");
    return res.json();
  },

  getOrder: async (token, id) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch order");
    return res.json();
  },

  updateOrderStatus: async (token, id, status) => {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error("Failed to update order status");
    return res.json();
  },
};

export default api;
