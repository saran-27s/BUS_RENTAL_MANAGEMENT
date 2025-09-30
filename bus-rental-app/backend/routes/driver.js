const express = require('express');
const Bus = require('../models/Bus');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get assigned buses for driver
router.get('/assigned-buses', auth, authorize('driver'), async (req, res) => {
  try {
    const buses = await Bus.find({ driver: req.user._id });
    res.json(buses);
  } catch (error) {
    console.error('Get assigned buses error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Update bus status (available/occupied)
router.put('/bus/:id/status', auth, authorize('driver'), async (req, res) => {
  try {
    const { isAvailable } = req.body;
    
    const bus = await Bus.findOne({ _id: req.params.id, driver: req.user._id });
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found or not assigned to you' });
    }

    bus.isAvailable = isAvailable;
    await bus.save();
    
    res.json({ message: 'Bus status updated successfully', bus });
  } catch (error) {
    console.error('Update bus status error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
