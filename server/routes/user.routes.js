const express = require("express");
const router = express.Router();
const {
  signup,
  loginUser,
  getProfile,
  updateProfile,
} = require("../controllers/user.controller");
const { auth } = require("../middleware/auth");

router.post("/signup", signup);
router.post("/login", loginUser);
router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);

module.exports = router;
