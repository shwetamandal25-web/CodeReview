const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
    {
        codeSubmission: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CodeSubmission",
            required: true
        },

        reviewer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        feedback: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 1000
        },

        rating: {
            type: Number,
            min: 1,
            max: 5,
            default: 5
        },

        suggestions: {
            type: String,
            trim: true,
            maxlength: 500,
            default: ""
        },

        isHelpful: {
            type: Boolean,
            default: false
        },

        status: {
            type: String,
            enum: ["pending", "reviewed"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = reviewSchema;