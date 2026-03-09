import Head from 'next/head';
import { useApp } from '../lib/context';
import { safeZonesAPI } from '../lib/api';
import { useState, useEffect } from 'react';

export default function SafeZones() {
  const { deviceId, location, getLocation, showToast } = useApp();
  const [zones, setZones] = useState([]);
  const [form, setForm] = useState({ name: '', latitude: '', longitude: '', radius: 200 });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useCurrentLoc, setUseCurrentLoc] = useState(false);

  useEffect(() => {
    if (deviceId) {
      safeZonesAPI.get(deviceId).then(res => setZones(res.data.zones)).catch(() => {});
    }
  }, [deviceId]);

  const handleUseCurrentLocation = async () => {
    const loc = location || await getLocation();
    if (loc) {
      setForm(f => ({ ...f, latitude: loc.latitude.toFixed(6), longitude: loc.longitude.toFixed(6) }));
      setUseCurrentLoc(true);
      showToast('Current location filled in.', 'success');
    }
  };

  const handleAdd = async () => {
    if (!form.name || !form.latitude || !form.longitude) {
      showToast('Please fill all required fields.', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await safeZonesAPI.add(deviceId, {
        name: form.name,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        radius: parseInt(form.radius) || 200
      });
      setZones(z => [...z, res.data.zone]);
      setForm({ name: '', latitude: '', longitude: '', radius: 200 });
      setShowForm(false);
      setUseCurrentLoc(false);
      showToast('Safe zone added!', 'success');
    } catch (err) {
      showToast('Failed to add safe zone.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (zoneId) => {
    try {
      await safeZonesAPI.delete(zoneId);
      setZones(z => z.filter(z2 => z2._id !== zoneId));
      showToast('Safe zone removed.', 'success');
    } catch (err) {
      showToast('Failed to delete zone.', 'error');
    }
  };

  return (
    <>
      <Head><title>Safe Zones — SafeHer</title></Head>
      <div className="min-h-screen mesh-bg pt-20 pb-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-2">Safe Zones</h1>
            <p className="text-gray-500 text-sm">Mark trusted locations — home, office, family. Your personal safety perimeters.</p>
          </div>

          <div className="space-y-3 mb-6">
            {zones.length === 0 ? (
              <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                <div className="text-5xl mb-4">🛡️</div>
                <h3 className="font-semibold text-white mb-2">No safe zones defined</h3>
                <p className="text-gray-600 text-sm mb-6">Add locations where you feel safe</p>
                <button onClick={() => setShowForm(true)}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #e11d48, #9f1239)' }}>
                  + Add Safe Zone
                </button>
              </div>
            ) : (
              zones.map((zone, i) => (
                <div key={zone._id} className="glass rounded-xl p-4 border border-white/5 card-hover animate-slide-up">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-700/50 to-green-900/50 border border-green-700/30 flex items-center justify-center text-lg flex-shrink-0">🛡️</div>
                      <div>
                        <div className="font-semibold text-white">{zone.name}</div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5">
                          {zone.latitude.toFixed(4)}, {zone.longitude.toFixed(4)}
                        </div>
                        <div className="text-xs text-green-700 mt-1">Radius: {zone.radius}m</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://www.google.com/maps?q=${zone.latitude},${zone.longitude}`}
                        target="_blank" rel="noopener noreferrer"
                        className="text-xs px-2 py-1 rounded border border-white/10 text-gray-500 hover:text-white transition-all">
                        📍 Map
                      </a>
                      <button
                        onClick={() => handleDelete(zone._id)}
                        className="text-xs px-2 py-1 rounded border border-red-900/30 text-red-800 hover:text-red-500 hover:bg-red-950/20 transition-all">
                        🗑
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {zones.length > 0 && !showForm && (
            <button onClick={() => setShowForm(true)}
              className="w-full glass rounded-xl p-4 border border-dashed border-crimson-800/40 text-crimson-600 hover:text-crimson-400 hover:border-crimson-700/60 transition-all text-sm font-medium flex items-center justify-center gap-2 mb-6">
              + Add Another Safe Zone
            </button>
          )}

          {showForm && (
            <div className="glass rounded-2xl p-6 border border-crimson-800/30 animate-slide-up">
              <h3 className="font-display font-bold text-white mb-4">Add Safe Zone</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Zone Name *</label>
                  <input type="text" className="input-field" placeholder="e.g., Home, Office, Mom's house"
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>

                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">Latitude *</label>
                    <input type="number" step="0.000001" className="input-field" placeholder="18.9220"
                      value={form.latitude} onChange={e => setForm({...form, latitude: e.target.value})} />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">Longitude *</label>
                    <input type="number" step="0.000001" className="input-field" placeholder="72.8347"
                      value={form.longitude} onChange={e => setForm({...form, longitude: e.target.value})} />
                  </div>
                </div>

                <button onClick={handleUseCurrentLocation}
                  className="w-full py-2.5 rounded-xl text-sm border border-green-800/40 text-green-600 hover:text-green-400 hover:bg-green-950/20 transition-all flex items-center justify-center gap-2">
                  📍 Use My Current Location
                </button>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Safety Radius (meters)</label>
                  <input type="number" className="input-field" placeholder="200" min="50" max="5000"
                    value={form.radius} onChange={e => setForm({...form, radius: e.target.value})} />
                </div>

                <div className="flex gap-3 pt-2">
                  <button onClick={handleAdd} disabled={loading}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #e11d48, #9f1239)' }}>
                    {loading ? 'Adding...' : 'Add Safe Zone'}
                  </button>
                  <button onClick={() => setShowForm(false)}
                    className="px-4 py-3 rounded-xl text-sm border border-white/10 text-gray-400 hover:text-white transition-all">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
