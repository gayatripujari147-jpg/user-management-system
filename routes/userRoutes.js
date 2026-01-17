const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Get profile
router.get("/profile", protect, getUserProfile);

// Update profile
router.put("/profile", protect, updateUserProfile);


router.delete("/profile", protect, deleteUserProfile);

module.exports = router;


