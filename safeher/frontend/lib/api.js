import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// Device ID management
export const getDeviceId = () => {
  if (typeof window === 'undefined') return null;
  let id = localStorage.getItem('safeher_device_id');
  if (!id) {
    id = 'dev_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
    localStorage.setItem('safeher_device_id', id);
  }
  return id;
};

// User API
export const userAPI = {
  identify: (deviceId, name, phone) =>
    api.post('/users/identify', { deviceId, name, phone }),
  getUser: (deviceId) =>
    api.get(`/users/${deviceId}`),
  updateProfile: (deviceId, data) =>
    api.put('/users/profile', { deviceId, ...data }),
  addContact: (deviceId, contact) =>
    api.post('/users/emergency-contact', { deviceId, contact }),
  removeContact: (deviceId, contactId) =>
    api.delete(`/users/emergency-contact/${deviceId}/${contactId}`),
};

// SOS API
export const sosAPI = {
  trigger: (deviceId, location, message) =>
    api.post('/sos/trigger', { deviceId, location, message }),
  updateLocation: (deviceId, alertId, location) =>
    api.post('/sos/location-update', { deviceId, alertId, location }),
  cancel: (deviceId, alertId) =>
    api.post('/sos/cancel', { deviceId, alertId }),
  resolve: (deviceId, alertId) =>
    api.post('/sos/resolve', { deviceId, alertId }),
  getActive: (deviceId) =>
    api.get(`/sos/active/${deviceId}`),
  getHistory: (deviceId) =>
    api.get(`/sos/history/${deviceId}`),
  getAlert: (alertId) =>
    api.get(`/sos/alert/${alertId}`),
};

// Safe Zones API
export const safeZonesAPI = {
  add: (deviceId, zone) =>
    api.post('/safezones', { deviceId, ...zone }),
  get: (deviceId) =>
    api.get(`/safezones/${deviceId}`),
  delete: (zoneId) =>
    api.delete(`/safezones/${zoneId}`),
};

// Geolocation helper
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        altitude: pos.coords.altitude,
        timestamp: new Date().toISOString()
      }),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
};

export const watchLocation = (callback, errorCallback) => {
  if (!navigator.geolocation) return null;
  return navigator.geolocation.watchPosition(
    (pos) => callback({
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
      accuracy: pos.coords.accuracy,
      timestamp: new Date().toISOString()
    }),
    errorCallback,
    { enableHighAccuracy: true, timeout: 5000 }
  );
};

export const stopWatchLocation = (watchId) => {
  if (watchId && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
  }
};

export default api;
