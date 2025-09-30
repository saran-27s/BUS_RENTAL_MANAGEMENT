const mongoose = require('mongoose');

const BusSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  capacity: { type: Number, required: true },
  pricePerKm: { type: Number, required: true },
  mileage: { type: Number, required: true },
  features: [{ type: String }], // AC, Wi-Fi, etc.
  source: { type: String, required: true },
  destination: { type: String, required: true },
  image: { type: String, default: '/uploads/default-bus.jpg' },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Bus', BusSchema);
