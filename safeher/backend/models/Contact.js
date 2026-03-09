const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String },
  relationship: { type: String, default: 'Contact' },
  isPrimary: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);
