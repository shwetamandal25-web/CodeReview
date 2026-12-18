const mongoose = require("mongoose");

const codeSubmissionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        language: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        code: {
            type: String,
            required: true
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        tags: {
            type: [String],
            default: []
        },

        isPublic: {
            type: Boolean,
            default: true
        },

        status: {
            type: String,
            enum: ["active", "deleted"],
            default: "active"
        },

        views: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = codeSubmissionSchema;