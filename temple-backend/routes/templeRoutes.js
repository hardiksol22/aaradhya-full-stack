const express = require('express');
const router = express.Router();
const Temple = require('../models/Temple');

// GET all temples (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { state, city, deity, name, category } = req.query;
    let query = {};

    if (state) query.state = state;
    if (city) query.city = city;
    if (deity) query.deity = deity;
    if (category) query.category = { $regex: category, $options: 'i' };
    if (name) query.name = { $regex: name, $options: 'i' }; 

    const temples = await Temple.find(query);
    res.json(temples);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single temple by ID
router.get('/:id', async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ message: 'Temple not found' });
    res.json(temple);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;