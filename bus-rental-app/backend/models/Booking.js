const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Bus' }],
  tripDistance: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  tripDate: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
