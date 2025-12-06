const express = require('express');
const Part = require('../models/Part');

const router = express.Router();

// GET /api/parts make model year
router.get('/', async (req, res) => {
  try {
    const { make, model, year, q } = req.query;
    const filter = {};

    if (make) filter.make = make;
    if (model) filter.model = model;
    if (year) filter.year = Number(year);

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ];
    }

    const parts = await Part.find(filter).sort({ createdAt: -1 });
    res.json(parts);
  } catch (err) {
    console.error('Error fetching parts:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/parts
router.post('/', async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      condition,
      make,
      model,
      year,
      sellerName,
    } = req.body;

    if (!title || !price || !make || !model || !year || !sellerName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const part = new Part({
      title,
      description,
      price,
      condition,
      make,
      model,
      year,
      sellerName,
    });

    const saved = await part.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating part:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
