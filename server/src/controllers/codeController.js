const CodeSubmission = require("../models/CodeSubmission");


const createCode = async (req, res) => {
    try {
        const { title, language, description, code, tags } = req.body;

        const newCode = await CodeSubmission.create({
            title,
            language,
            description,
            code,
            tags,
            author: req.user.userId
        });

        res.status(201).json({
            message: "Code submitted successfully",
            code: newCode
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to submit code",
            error: error.message
        });
    }
};


const getAllCodes = async (req, res) => {
    try {
        const codes = await CodeSubmission.find({
            status: "active"
        }).populate("author", "name email");

        res.status(200).json(codes);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get codes",
            error: error.message
        });
    }
};

const getCodeById = async (req, res) => {
    try {
        const code = await CodeSubmission.findById(req.params.id)
            .populate("author", "name email");

        if (!code) {
            return res.status(404).json({
                message: "Code not found"
            });
        }

        res.status(200).json(code);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get code",
            error: error.message
        });
    }
};

const getMyCodes = async (req, res) => {
    try {
        const codes = await CodeSubmission.find({
            author: req.user.userId
        });

        res.status(200).json(codes);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get your submissions",
            error: error.message
        });
    }
};

module.exports = {
    createCode,
    getAllCodes,
    getCodeById,
    getMyCodes
};