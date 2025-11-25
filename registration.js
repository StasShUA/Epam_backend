const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const users = [];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/registration', async (req, res) => {
  try {
    const { email, name, password } = req.body;
    const errors = [];

    if (!email || !emailRegex.test(email)) errors.push("Invalid email");
    if (!name || name.length < 2) errors.push("Invalid username: minimum 2 characters");
    if (!password || password.length < 8 || !/[A-Za-z]/.test(password)) {
      errors.push("Invalid password: minimum 8 characters, must include letters");
    }

    if (errors.length > 0) return res.status(400).json({ errors });

    const existingUser = users.find(u => u.email === email);
    if (existingUser) return res.status(409).json({ error: "A user with this email is already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { email, name, password: hashedPassword };
    users.push(newUser);

    const access_token = jwt.sign({ email }, 'secretKey', { expiresIn: '1h' });

    return res.status(201).json({ access_token });
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
