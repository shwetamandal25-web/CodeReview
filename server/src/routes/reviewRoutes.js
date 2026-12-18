const express = require("express");

const {
    createReview,
    getCodeReviews,
    getMyReviews
} = require("../controllers/reviewController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create Review
router.post("/", protect, createReview);

// Get Reviews for a Code
router.get("/code/:codeId", protect, getCodeReviews);

// Get My Reviews
router.get("/my", protect, getMyReviews);

module.exports = router;