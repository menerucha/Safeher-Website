import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getDeviceId, userAPI, sosAPI, getCurrentLocation, watchLocation, stopWatchLocation } from './api';

const AppContext = createContext({});

export const AppProvider = ({ children }) => {
  const [deviceId, setDeviceId] = useState(null);
  const [user, setUser] = useState(null);
  const [activeAlert, setActiveAlert] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [alertHistory, setAlertHistory] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 4000);
  }, []);

  // Init device
  useEffect(() => {
    const id = getDeviceId();
    setDeviceId(id);

    // Try to load existing user
    userAPI.identify(id)
      .then(res => setUser(res.data.user))
      .catch(() => {});

    // Check for active alert
    sosAPI.getActive(id)
      .then(res => { if (res.data.alert) setActiveAlert(res.data.alert); })
      .catch(() => {});
  }, []);

  // Watch location when active alert
  useEffect(() => {
    if (activeAlert && !watchId) {
      const id = watchLocation(
        (loc) => {
          setLocation(loc);
          // Update location on server
          if (activeAlert?.alertId) {
            sosAPI.updateLocation(deviceId, activeAlert.alertId, loc).catch(() => {});
          }
        },
        (err) => setLocationError(err.message)
      );
      setWatchId(id);
    }
    if (!activeAlert && watchId) {
      stopWatchLocation(watchId);
      setWatchId(null);
    }
    return () => { if (watchId) stopWatchLocation(watchId); };
  }, [activeAlert]);

  const triggerSOS = async () => {
    setLoading(true);
    try {
      let loc = location;
      if (!loc) {
        try { loc = await getCurrentLocation(); setLocation(loc); } catch (e) {}
      }
      const res = await sosAPI.trigger(deviceId, loc || { latitude: 0, longitude: 0 });
      setActiveAlert(res.data.alert);
      showToast('🚨 SOS Alert triggered! Help is on the way.', 'emergency');
    } catch (err) {
      showToast('Failed to trigger SOS. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const cancelSOS = async () => {
    if (!activeAlert) return;
    setLoading(true);
    try {
      await sosAPI.cancel(deviceId, activeAlert.alertId);
      setActiveAlert(null);
      showToast('SOS Alert cancelled.', 'success');
    } catch (err) {
      showToast('Failed to cancel SOS.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resolveSOS = async () => {
    if (!activeAlert) return;
    setLoading(true);
    try {
      await sosAPI.resolve(deviceId, activeAlert.alertId);
      setActiveAlert(null);
      showToast('✅ You are safe. Alert resolved.', 'success');
    } catch (err) {
      showToast('Failed to resolve SOS.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data) => {
    try {
      const res = await userAPI.updateProfile(deviceId, data);
      setUser(res.data.user);
      showToast('Profile updated successfully.', 'success');
    } catch (err) {
      showToast('Failed to update profile.', 'error');
    }
  };

  const addEmergencyContact = async (contact) => {
    try {
      const res = await userAPI.addContact(deviceId, contact);
      setUser(prev => ({ ...prev, emergencyContacts: res.data.contacts }));
      showToast('Emergency contact added.', 'success');
      return true;
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to add contact.', 'error');
      return false;
    }
  };

  const removeEmergencyContact = async (contactId) => {
    try {
      const res = await userAPI.removeContact(deviceId, contactId);
      setUser(prev => ({ ...prev, emergencyContacts: res.data.contacts }));
      showToast('Contact removed.', 'success');
    } catch (err) {
      showToast('Failed to remove contact.', 'error');
    }
  };

  const loadHistory = async () => {
    try {
      const res = await sosAPI.getHistory(deviceId);
      setAlertHistory(res.data.alerts);
    } catch (err) {}
  };

  const getLocation = async () => {
    try {
      const loc = await getCurrentLocation();
      setLocation(loc);
      return loc;
    } catch (err) {
      setLocationError(err.message);
      showToast('Could not get location: ' + err.message, 'error');
      return null;
    }
  };

  return (
    <AppContext.Provider value={{
      deviceId, user, setUser, activeAlert, location, locationError,
      loading, toast, alertHistory,
      triggerSOS, cancelSOS, resolveSOS,
      updateProfile, addEmergencyContact, removeEmergencyContact,
      loadHistory, getLocation, showToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
