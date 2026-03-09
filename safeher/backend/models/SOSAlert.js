const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  accuracy: { type: Number, default: null },
  altitude: { type: Number, default: null },
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

const sosAlertSchema = new mongoose.Schema({
  alertId: {
    type: String,
    required: true,
    unique: true
  },
  deviceId: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'cancelled', 'acknowledged'],
    default: 'active'
  },
  initialLocation: locationSchema,
  locationHistory: [locationSchema],
  message: {
    type: String,
    default: 'Emergency SOS Alert Triggered'
  },
  resolvedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

sosAlertSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('SOSAlert', sosAlertSchema);
