const express = require("express");

const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  res.json({
    success: true,
    message: "Login API Working 🚀",
    user: {
      email,
    },
  });
});

router.post("/register", (req, res) => {
  const { name, email } = req.body;

  res.json({
    success: true,
    message: "Registration Successful 🎉",
    user: {
      name,
      email,
    },
  });
});

module.exports = router;