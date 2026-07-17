const express = require("express");
const router = express.Router();
const { 
  registerClient, 
  loginClient, 
  getProfile, 
  updateProfile, 
  changePassword 
} = require("../controllers/clientAuthController");
const { clientAuth } = require("../middlewares/clientAuth");

router.post("/register", registerClient);
router.post("/login", loginClient);

// Protected routes
router.get("/profile", clientAuth, getProfile);
router.put("/profile", clientAuth, updateProfile);
router.put("/change-password", clientAuth, changePassword);

module.exports = router;
