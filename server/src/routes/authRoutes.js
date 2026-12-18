const express = require("express");

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const {
    validateRegister,
    validateLogin
} = require("../middleware/validateMiddleware");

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

module.exports = router;