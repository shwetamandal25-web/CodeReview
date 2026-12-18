const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const codeRoutes = require("./routes/codeRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({
        message: "CodeReview API is running"
    });
});


app.use("/api/auth", authRoutes);
app.use("/api/codes", codeRoutes);
app.use("/api/reviews", reviewRoutes);

app.use(errorMiddleware);

module.exports = app;