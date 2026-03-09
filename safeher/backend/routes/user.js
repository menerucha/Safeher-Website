const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get or create user by deviceId
router.post('/identify', async (req, res) => {
  try {
    const { deviceId, name, phone } = req.body;
    if (!deviceId) return res.status(400).json({ error: 'deviceId is required' });

    let user = await User.findOne({ deviceId });
    if (!user) {
      user = new User({ deviceId, name: name || 'SafeHer User', phone: phone || null });
      await user.save();
    } else {
      user.lastSeen = new Date();
      if (name) user.name = name;
      if (phone) user.phone = phone;
      await user.save();
    }
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update profile
router.put('/profile', async (req, res) => {
  try {
    const { deviceId, name, phone, safeWord } = req.body;
    if (!deviceId) return res.status(400).json({ error: 'deviceId is required' });

    const user = await User.findOneAndUpdate(
      { deviceId },
      { name, phone, safeWord, lastSeen: new Date() },
      { new: true, upsert: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add emergency contact
router.post('/emergency-contact', async (req, res) => {
  try {
    const { deviceId, contact } = req.body;
    if (!deviceId || !contact) return res.status(400).json({ error: 'deviceId and contact required' });

    const user = await User.findOne({ deviceId });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.emergencyContacts.length >= 5) {
      return res.status(400).json({ error: 'Maximum 5 emergency contacts allowed' });
    }

    user.emergencyContacts.push(contact);
    await user.save();
    res.json({ success: true, contacts: user.emergencyContacts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Remove emergency contact
router.delete('/emergency-contact/:deviceId/:contactId', async (req, res) => {
  try {
    const { deviceId, contactId } = req.params;
    const user = await User.findOne({ deviceId });
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.emergencyContacts = user.emergencyContacts.filter(c => c._id.toString() !== contactId);
    await user.save();
    res.json({ success: true, contacts: user.emergencyContacts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user
router.get('/:deviceId', async (req, res) => {
  try {
    const user = await User.findOne({ deviceId: req.params.deviceId });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
