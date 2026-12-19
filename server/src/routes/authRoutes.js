
const express = require("express");

const {
    registerUser,
    loginUser,
    getMyProfile,
    updateMyProfile
} = require("../controllers/authController");

const {
    validateRegister,
    validateLogin
} = require("../middleware/validateMiddleware");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Register
router.post(
    "/register",
    validateRegister,
    registerUser
);

// Login
router.post(
    "/login",
    validateLogin,
    loginUser
);

// Get Profile
router.get(
    "/profile",
    protect,
    getMyProfile
);

// Update Profile
router.put(
    "/profile",
    protect,
    updateMyProfile
);

module.exports = router;
