const express = require("express");
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderStats,
  getOrder,
  updateOrderStatus,
  getMyOrders,
} = require("../controllers/order.controller");
const { auth, adminOnly } = require("../middleware/auth");

// Customer (must be logged in)
router.post("/", auth, createOrder);
router.get("/myorders", auth, getMyOrders);

// Admin protected
router.get("/", auth, adminOnly, getOrders);
router.get("/stats", auth, adminOnly, getOrderStats);
router.get("/:id", auth, adminOnly, getOrder);
router.put("/:id/status", auth, adminOnly, updateOrderStatus);

module.exports = router;
