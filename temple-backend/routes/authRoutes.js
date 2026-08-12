const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// 🟢 1. REGISTER (SIGN UP) ROUTE
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check karein ki user pehle se toh nahi hai
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email!' });
    }

    // Password ko hide (hash) karein security ke liye
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Naya user create karein
    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    // Database mein save karein
    await newUser.save();
    
    res.status(201).json({ message: 'Registration successful! Please login.' });
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// 🔵 2. LOGIN ROUTE
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // User ko email se dhoondhein
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found! Please register first.' });
    }

    // Password match karein
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password!' });
    }

    // Secure Login Token banayein
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || 'fallback_secret_key', 
      { expiresIn: '1d' } // 1 din ke baad login expire hoga
    );
    
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;