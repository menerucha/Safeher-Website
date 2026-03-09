const express = require('express');
const router = express.Router();
const SafeZone = require('../models/SafeZone');

// Add safe zone
router.post('/', async (req, res) => {
  try {
    const { deviceId, name, latitude, longitude, radius } = req.body;
    if (!deviceId || !name || !latitude || !longitude) {
      return res.status(400).json({ error: 'deviceId, name, latitude, longitude required' });
    }
    const zone = new SafeZone({ deviceId, name, latitude, longitude, radius: radius || 200 });
    await zone.save();
    res.json({ success: true, zone });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get safe zones for device
router.get('/:deviceId', async (req, res) => {
  try {
    const zones = await SafeZone.find({ deviceId: req.params.deviceId });
    res.json({ success: true, zones });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete safe zone
router.delete('/:zoneId', async (req, res) => {
  try {
    await SafeZone.findByIdAndDelete(req.params.zoneId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
