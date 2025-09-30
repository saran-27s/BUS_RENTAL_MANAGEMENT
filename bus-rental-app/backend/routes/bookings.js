const express = require('express');
const Booking = require('../models/Booking');
const Bus = require('../models/Bus');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { buses, tripDistance, tripDate } = req.body;
    
    const busDetails = await Bus.find({ _id: { $in: buses } });
    const totalPrice = busDetails.reduce((sum, bus) => sum + (bus.pricePerKm * tripDistance), 0);

    const booking = new Booking({
      user: req.user._id,
      buses,
      tripDistance,
      totalPrice,
      tripDate
    });

    await booking.save();
    await booking.populate('buses user');
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('buses')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
