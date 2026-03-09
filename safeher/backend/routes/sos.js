const express = require('express');
const router = express.Router();
const SOSAlert = require('../models/SOSAlert');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

// Trigger SOS
router.post('/trigger', async (req, res) => {
  try {
    const { deviceId, location, message } = req.body;
    if (!deviceId) return res.status(400).json({ error: 'deviceId is required' });
    if (!location || !location.latitude || !location.longitude) {
      return res.status(400).json({ error: 'Valid location required' });
    }

    // Cancel any existing active alerts for this device
    await SOSAlert.updateMany(
      { deviceId, status: 'active' },
      { status: 'cancelled', resolvedAt: new Date() }
    );

    const alert = new SOSAlert({
      alertId: uuidv4(),
      deviceId,
      initialLocation: location,
      locationHistory: [location],
      message: message || 'Emergency SOS Alert Triggered',
      status: 'active'
    });

    // Link to user if exists
    const user = await User.findOne({ deviceId });
    if (user) alert.userId = user._id;

    await alert.save();

    res.json({
      success: true,
      alert: {
        alertId: alert.alertId,
        status: alert.status,
        createdAt: alert.createdAt,
        location: alert.initialLocation
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update location for active SOS
router.post('/location-update', async (req, res) => {
  try {
    const { deviceId, alertId, location } = req.body;
    if (!deviceId || !alertId || !location) {
      return res.status(400).json({ error: 'deviceId, alertId, and location required' });
    }

    const alert = await SOSAlert.findOne({ alertId, deviceId, status: 'active' });
    if (!alert) return res.status(404).json({ error: 'Active alert not found' });

    alert.locationHistory.push(location);
    if (alert.locationHistory.length > 100) {
      alert.locationHistory = alert.locationHistory.slice(-100);
    }
    await alert.save();

    res.json({ success: true, locationCount: alert.locationHistory.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel/Resolve SOS
router.post('/cancel', async (req, res) => {
  try {
    const { deviceId, alertId } = req.body;
    if (!deviceId || !alertId) return res.status(400).json({ error: 'deviceId and alertId required' });

    const alert = await SOSAlert.findOneAndUpdate(
      { alertId, deviceId },
      { status: 'cancelled', resolvedAt: new Date() },
      { new: true }
    );

    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json({ success: true, alert });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Resolve SOS
router.post('/resolve', async (req, res) => {
  try {
    const { deviceId, alertId } = req.body;
    const alert = await SOSAlert.findOneAndUpdate(
      { alertId, deviceId },
      { status: 'resolved', resolvedAt: new Date() },
      { new: true }
    );
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json({ success: true, alert });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get active SOS for device
router.get('/active/:deviceId', async (req, res) => {
  try {
    const alert = await SOSAlert.findOne({
      deviceId: req.params.deviceId,
      status: 'active'
    }).sort({ createdAt: -1 });
    res.json({ success: true, alert: alert || null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get alert history for device
router.get('/history/:deviceId', async (req, res) => {
  try {
    const alerts = await SOSAlert.find({ deviceId: req.params.deviceId })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-locationHistory');
    res.json({ success: true, alerts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get alert by ID (for emergency responders)
router.get('/alert/:alertId', async (req, res) => {
  try {
    const alert = await SOSAlert.findOne({ alertId: req.params.alertId });
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json({ success: true, alert });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all active alerts (admin/responder view)
router.get('/active-all', async (req, res) => {
  try {
    const alerts = await SOSAlert.find({ status: 'active' })
      .populate('userId', 'name phone emergencyContacts')
      .sort({ createdAt: -1 });
    res.json({ success: true, alerts, count: alerts.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
