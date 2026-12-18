const mongoose = require("mongoose");

const codeSubmissionSchema = require("../schemas/codeSubmissionSchema");

const CodeSubmission = mongoose.model(
    "CodeSubmission",
    codeSubmissionSchema
);

module.exports = CodeSubmission;