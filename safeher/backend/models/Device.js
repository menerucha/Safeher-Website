const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true, index: true },
  nickname: { type: String, default: '' },
  lastSeen: { type: Date, default: Date.now },
  totalAlerts: { type: Number, default: 0 },
  emergencyContacts: [{
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    relationship: { type: String }
  }],
  settings: {
    autoShareLocation: { type: Boolean, default: true },
    fakeCallEnabled: { type: Boolean, default: true },
    safeCheckInterval: { type: Number, default: 30 } // minutes
  }
}, { timestamps: true });

module.exports = mongoose.model('Device', deviceSchema);
