const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// 1. GET User's Saved Temples
router.get('/saved', protect, async (req, res) => {
  try {
    // Populate will fetch full temple details using the ObjectIds saved in user's array
    const user = await User.findById(req.user.id).populate('savedTemples');
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    res.json(user.savedTemples);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST Save a Temple
router.post('/save', protect, async (req, res) => {
  try {
    const { templeId } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    // Check if temple is already saved
    if (user.savedTemples.includes(templeId)) {
      return res.status(400).json({ message: 'Temple already saved' });
    }

    user.savedTemples.push(templeId);
    await user.save();

    res.json({ message: 'Temple saved successfully', savedTemples: user.savedTemples });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. POST Remove a Saved Temple
router.post('/remove', protect, async (req, res) => {
  try {
    const { templeId } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    // Filter out the temple ID
    user.savedTemples = user.savedTemples.filter(
      (id) => id.toString() !== templeId
    );
    await user.save();

    res.json({ message: 'Temple removed successfully', savedTemples: user.savedTemples });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;