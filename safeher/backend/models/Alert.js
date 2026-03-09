const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  type: { type: String, enum: ['SOS', 'SAFE_CHECK', 'FAKE_CALL', 'MANUAL'], default: 'SOS' },
  status: { type: String, enum: ['ACTIVE', 'RESOLVED', 'CANCELLED'], default: 'ACTIVE' },
  location: {
    latitude: { type: Number },
    longitude: { type: Number },
    accuracy: { type: Number },
    address: { type: String }
  },
  message: { type: String, default: '' },
  contactsNotified: [{ type: String }],
  resolvedAt: { type: Date },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
