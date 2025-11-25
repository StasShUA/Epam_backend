const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const users = [];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const errors = [];

    if (!email || !emailRegex.test(email)) errors.push("Invalid email");
    if (!password || password.length < 8 || !/[A-Za-z]/.test(password)) {
      errors.push("Invalid password: minimum 8 characters, must include letters");
    }

    if (errors.length > 0) return res.status(400).json({ errors });

    const user = users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: "User is not authorized" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "User is not authorized" });

    const access_token = jwt.sign({ email }, 'secretKey', { expiresIn: '1h' });

    return res.status(200).json({ access_token });
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
