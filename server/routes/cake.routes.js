const express = require("express");
const router = express.Router();
const {
  getCakes,
  getCake,
  createCake,
  updateCake,
  deleteCake,
  getAllCakesAdmin,
} = require("../controllers/cake.controller");
const { auth, adminOnly } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

// Public
router.get("/", getCakes);

// Admin protected (must be before /:id to avoid route conflict)
router.get("/admin/all", auth, adminOnly, getAllCakesAdmin);
router.post("/", auth, adminOnly, upload.single("image"), createCake);
router.put("/:id", auth, adminOnly, upload.single("image"), updateCake);
router.delete("/:id", auth, adminOnly, deleteCake);

// Public (dynamic param — must come after static admin routes)
router.get("/:id", getCake);

module.exports = router;
