import Head from 'next/head';
import Link from 'next/link';
import { useApp } from '../lib/context';
import SOSButton from '../components/SOSButton';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const { user, activeAlert, location, locationError, deviceId, getLocation, alertHistory, loadHistory } = useApp();
  const [mapUrl, setMapUrl] = useState(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    if (location) {
      setMapUrl(`https://www.openstreetmap.org/export/embed.html?bbox=${location.longitude - 0.01},${location.latitude - 0.01},${location.longitude + 0.01},${location.latitude + 0.01}&layer=mapnik&marker=${location.latitude},${location.longitude}`);
    }
  }, [location]);

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleString();
  };

  const STATUS_COLOR = activeAlert
    ? 'border-red-500/40 bg-red-950/20'
    : 'border-green-500/20 bg-green-950/10';

  const quick = [
    { href: '/contacts', icon: '👥', label: 'Contacts', sub: `${user?.emergencyContacts?.length || 0} added` },
    { href: '/safezones', icon: '🛡️', label: 'Safe Zones', sub: 'Manage zones' },
    { href: '/history', icon: '📋', label: 'Alert History', sub: `${alertHistory.length} records` },
    { href: '/profile', icon: '👤', label: 'My Profile', sub: user?.name || 'Set up profile' },
  ];

  return (
    <>
      <Head><title>Dashboard — SafeHer</title></Head>

      <div className="min-h-screen mesh-bg pt-20 pb-12 px-4">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-8 animate-slide-up">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-1">
                  {activeAlert ? '🚨 Emergency Active' : `Hello, ${user?.name?.split(' ')[0] || 'Stay Safe'}`}
                </h1>
                <p className="text-sm text-gray-500 font-mono">
                  Device: <span className="text-crimson-600">{deviceId?.slice(0, 20)}...</span>
                </p>
              </div>
              <div className={`glass rounded-xl px-4 py-3 border text-sm font-mono ${STATUS_COLOR}`}>
                <div className={`flex items-center gap-2 ${activeAlert ? 'text-red-400' : 'text-green-400'}`}>
                  <div className={`status-dot ${activeAlert ? 'red' : ''}`}></div>
                  {activeAlert ? 'ALERT ACTIVE' : 'STATUS: SAFE'}
                </div>
              </div>
            </div>
          </div>

          {/* Active Alert Card */}
          {activeAlert && (
            <div className="glass rounded-2xl p-6 border border-red-500/40 bg-red-950/20 mb-6 animate-fade-in">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-red-400 mb-1">🚨 Emergency Alert In Progress</h3>
                  <p className="text-sm text-gray-400 mb-2">Alert ID: <span className="font-mono text-xs">{activeAlert.alertId}</span></p>
                  <p className="text-xs text-gray-600">Started: {formatTime(activeAlert.createdAt)}</p>
                  {location && (
                    <p className="text-xs text-green-600 mt-1">
                      📍 Live: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                    </p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <span className="text-4xl animate-pulse">🆘</span>
                </div>
              </div>
            </div>
          )}

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* SOS Panel */}
            <div className="lg:col-span-1">
              <div className="glass rounded-2xl p-8 border border-white/5 flex flex-col items-center text-center h-full justify-center">
                <h2 className="font-display font-bold text-lg text-white mb-6">Emergency SOS</h2>
                <SOSButton size="large" />
              </div>
            </div>

            {/* Right Panels */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Location */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <span>📍</span> Live Location
                  </h3>
                  <button
                    onClick={getLocation}
                    className="text-xs px-3 py-1.5 rounded-lg border border-crimson-800/40 text-crimson-400 hover:bg-crimson-900/20 transition-all">
                    Refresh GPS
                  </button>
                </div>

                {locationError && (
                  <div className="rounded-xl p-3 bg-yellow-950/30 border border-yellow-800/30 text-yellow-600 text-xs mb-3">
                    ⚠️ {locationError}
                  </div>
                )}

                {location ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Latitude', val: location.latitude.toFixed(6) },
                        { label: 'Longitude', val: location.longitude.toFixed(6) },
                        { label: 'Accuracy', val: location.accuracy ? `±${Math.round(location.accuracy)}m` : 'N/A' },
                        { label: 'Updated', val: new Date(location.timestamp).toLocaleTimeString() },
                      ].map((item, i) => (
                        <div key={i} className="rounded-lg p-3 bg-white/3 border border-white/5">
                          <div className="text-xs text-gray-600 mb-0.5">{item.label}</div>
                          <div className="font-mono text-sm text-white">{item.val}</div>
                        </div>
                      ))}
                    </div>
                    {mapUrl && (
                      <div className="mt-3 rounded-xl overflow-hidden border border-white/5 h-40">
                        <iframe
                          src={mapUrl}
                          width="100%" height="160"
                          className="rounded-xl"
                          title="Your Location Map"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <a
                      href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-xs text-crimson-500 hover:text-crimson-400 flex items-center gap-1 mt-1">
                      Open in Google Maps ↗
                    </a>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-3">📡</div>
                    <p className="text-gray-600 text-sm mb-4">Location not yet obtained</p>
                    <button
                      onClick={getLocation}
                      className="px-4 py-2 rounded-xl text-sm bg-crimson-900/30 border border-crimson-800/40 text-crimson-400 hover:bg-crimson-900/50 transition-all">
                      Get My Location
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                {quick.map((q, i) => (
                  <Link key={i} href={q.href}
                    className="glass rounded-xl p-4 border border-white/5 card-hover flex items-center gap-3 group">
                    <span className="text-2xl">{q.icon}</span>
                    <div>
                      <div className="font-semibold text-sm text-white group-hover:text-crimson-400 transition-colors">{q.label}</div>
                      <div className="text-xs text-gray-600">{q.sub}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          {alertHistory.length > 0 && (
            <div className="mt-6 glass rounded-2xl p-6 border border-white/5">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span>📋</span> Recent Alerts
              </h3>
              <div className="space-y-2">
                {alertHistory.slice(0, 3).map((alert, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 text-sm">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        alert.status === 'active' ? 'bg-red-500' :
                        alert.status === 'resolved' ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                      <span className="font-mono text-xs text-gray-500">{alert.alertId.slice(0, 12)}...</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                        alert.status === 'active' ? 'bg-red-900/40 text-red-400' :
                        alert.status === 'resolved' ? 'bg-green-900/40 text-green-400' :
                        'bg-gray-800/40 text-gray-500'
                      }`}>{alert.status}</span>
                      <span className="text-xs text-gray-700">{new Date(alert.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/history" className="text-xs text-crimson-500 hover:text-crimson-400 mt-3 block">
                View all history →
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
