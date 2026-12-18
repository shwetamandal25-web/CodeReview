const express = require("express");

const {
    createCode,
    getAllCodes,
    getCodeById,
    getMyCodes
} = require("../controllers/codeController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createCode);

router.get("/", protect, getAllCodes);

router.get("/my", protect, getMyCodes);

router.get("/:id", protect, getCodeById);

module.exports = router;