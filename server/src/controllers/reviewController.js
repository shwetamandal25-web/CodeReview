const Review = require("../models/Review");
const CodeSubmission = require("../models/CodeSubmission");

const createReview = async (req, res) => {
    try {
        const { codeSubmission, feedback, rating, suggestions } = req.body;

        const code = await CodeSubmission.findById(codeSubmission);

        if (!code) {
            return res.status(404).json({
                message: "Code submission not found"
            });
        }

        if (code.author.toString() === req.user.userId) {
            return res.status(400).json({
                message: "You cannot review your own code"
            });
        }

        const review = await Review.create({
            codeSubmission,
            reviewer: req.user.userId,
            feedback,
            rating,
            suggestions
        });

        res.status(201).json({
            message: "Review submitted successfully",
            review
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to submit review",
            error: error.message
        });
    }
};

const getCodeReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            codeSubmission: req.params.codeId
        }).populate("reviewer", "name email");

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get reviews",
            error: error.message
        });
    }
};


const getMyReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            reviewer: req.user.userId
        }).populate("codeSubmission", "title language");

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get your reviews",
            error: error.message
        });
    }
};

module.exports = {
    createReview,
    getCodeReviews,
    getMyReviews
};