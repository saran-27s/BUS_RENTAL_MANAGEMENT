const express = require('express');
const multer = require('multer');
const Bus = require('../models/Bus');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Feedback = require('../models/Feedback');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// File upload configuration
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Bus management
router.post('/buses', auth, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const busData = { ...req.body };
    if (req.file) busData.image = `/uploads/${req.file.filename}`;
    if (busData.features) busData.features = busData.features.split(',');

    const bus = new Bus(busData);
    await bus.save();
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/buses/:id', auth, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.image = `/uploads/${req.file.filename}`;
    if (updateData.features) updateData.features = updateData.features.split(',');

    const bus = await Bus.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/buses/:id', auth, authorize('admin'), async (req, res) => {
  try {
    await Bus.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bus deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Driver management
router.get('/drivers', auth, authorize('admin'), async (req, res) => {
  try {
    const drivers = await User.find({ role: 'driver' }).populate('assignedBuses');
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/assign-bus', auth, authorize('admin'), async (req, res) => {
  try {
    const { driverId, busId } = req.body;
    
    await User.findByIdAndUpdate(driverId, { $addToSet: { assignedBuses: busId } });
    await Bus.findByIdAndUpdate(busId, { driver: driverId });
    
    res.json({ message: 'Bus assigned successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View all bookings
router.get('/bookings', auth, authorize('admin'), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('buses')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View feedback
router.get('/feedback', auth, authorize('admin'), async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('user', 'name email')
      .populate('bus', 'name model')
      .sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

// Add these routes to your existing admin.js file

// Unassign driver from bus
router.post('/unassign-bus', auth, authorize('admin'), async (req, res) => {
  try {
    const { busId } = req.body;
    
    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    if (bus.driver) {
      // Remove bus from driver's assigned buses
      await User.findByIdAndUpdate(bus.driver, { 
        $pull: { assignedBuses: busId } 
      });
    }
    
    // Remove driver from bus
    await Bus.findByIdAndUpdate(busId, { 
      $unset: { driver: "" } 
    });
    
    res.json({ message: 'Driver unassigned successfully' });
  } catch (error) {
    console.error('Unassign bus error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Update booking status
router.put('/bookings/:id/status', auth, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;
    
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const booking = await Booking.findByIdAndUpdate(
      id, 
      { status },
      { new: true }
    ).populate(['user', 'buses']);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({ message: 'Booking status updated successfully', booking });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: error.message });
  }
});

