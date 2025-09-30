const express = require('express');
const Bus = require('../models/Bus');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all buses with filtering
router.get('/', async (req, res) => {
  try {
    const { capacity, maxPrice, features, source, destination } = req.query;
    let filter = {};

    if (capacity) filter.capacity = { $gte: parseInt(capacity) };
    if (maxPrice) filter.pricePerKm = { $lte: parseFloat(maxPrice) };
    if (features) filter.features = { $in: features.split(',') };
    if (source) filter.source = new RegExp(source, 'i');
    if (destination) filter.destination = new RegExp(destination, 'i');

    const buses = await Bus.find(filter).populate('driver', 'name email');
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single bus
router.get('/:id', async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id).populate('driver', 'name email');
    if (!bus) return res.status(404).json({ message: 'Bus not found' });
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
