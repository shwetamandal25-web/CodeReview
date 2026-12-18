const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        role: {
            type: String,
            enum: ["student", "admin"],
            default: "student"
        },

        profileImage: {
            type: String,
            default: ""
        },

        bio: {
            type: String,
            default: "",
            maxlength: 300
        },

        skills: {
            type: [String],
            default: []
        },

        isActive: {
            type: Boolean,
            default: true
        },

        lastLogin: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = userSchema;