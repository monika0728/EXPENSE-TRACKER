const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("./User");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = new User({
    email: req.body.email,
    password: hashed,
  });

  await user.save();
  res.send("User created");
});

// Login
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.send("User not found");

  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) return res.send("Invalid password");

  res.send("Login success");
});

module.exports = router;