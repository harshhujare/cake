const express = require("express");
const router = express.Router();
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");
const { auth, adminOnly } = require("../middleware/auth");

// Public
router.get("/", getCategories);
router.get("/:id", getCategory);

// Admin protected
router.post("/", auth, adminOnly, createCategory);
router.put("/:id", auth, adminOnly, updateCategory);
router.delete("/:id", auth, adminOnly, deleteCategory);

module.exports = router;
