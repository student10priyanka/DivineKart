const authRoutes = require("./routes/auth.route");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DivineKart API is Running 🚀",
  });
});

module.exports = app;