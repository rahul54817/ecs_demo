const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        message: "Hello from ECS Fargate!",
        environment: process.env.NODE_ENV || "development",
        hostname: process.env.HOSTNAME
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Healthy"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});