const mongoose = require('mongoose');

const safeZoneSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  radius: { type: Number, default: 200 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SafeZone', safeZoneSchema);
