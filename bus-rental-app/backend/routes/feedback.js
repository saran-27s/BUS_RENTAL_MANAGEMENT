const express = require('express');
const Feedback = require('../models/Feedback');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create feedback
router.post('/', auth, async (req, res) => {
  try {
    const { bus, rating, comment } = req.body;
    
    if (!rating || !comment) {
      return res.status(400).json({ message: 'Rating and comment are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const feedback = new Feedback({
      user: req.user._id,
      bus: bus || null,
      rating: parseInt(rating),
      comment
    });

    await feedback.save();
    await feedback.populate(['user', 'bus']);
    
    res.json({ message: 'Feedback submitted successfully', feedback });
  } catch (error) {
    console.error('Create feedback error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get all feedback (public)
router.get('/', async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('user', 'name')
      .populate('bus', 'name model')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(feedback);
  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
