import Head from 'next/head';
import { useApp } from '../lib/context';
import { sosAPI } from '../lib/api';
import { useEffect, useState } from 'react';

const STATUS_MAP = {
  active: { color: 'text-red-400 bg-red-950/30 border-red-800/30', label: 'ACTIVE' },
  resolved: { color: 'text-green-400 bg-green-950/30 border-green-800/30', label: 'RESOLVED' },
  cancelled: { color: 'text-gray-400 bg-gray-800/30 border-gray-700/30', label: 'CANCELLED' },
  acknowledged: { color: 'text-blue-400 bg-blue-950/30 border-blue-800/30', label: 'ACK' },
};

export default function History() {
  const { deviceId, showToast } = useApp();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (deviceId) {
      sosAPI.getHistory(deviceId)
        .then(res => setAlerts(res.data.alerts))
        .catch(() => showToast('Failed to load history', 'error'))
        .finally(() => setLoading(false));
    }
  }, [deviceId]);

  const formatDuration = (start, end) => {
    if (!end) return 'Ongoing';
    const ms = new Date(end) - new Date(start);
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    return min > 0 ? `${min}m ${sec}s` : `${sec}s`;
  };

  return (
    <>
      <Head><title>Alert History — SafeHer</title></Head>
      <div className="min-h-screen mesh-bg pt-20 pb-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-2">Alert History</h1>
            <p className="text-gray-500 text-sm">Complete record of all SOS alerts triggered from this device.</p>
          </div>

          {loading ? (
            <div className="text-center py-20 text-gray-600">
              <div className="text-4xl mb-4 animate-pulse">📋</div>
              <p>Loading history...</p>
            </div>
          ) : alerts.length === 0 ? (
            <div className="glass rounded-2xl p-16 border border-white/5 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-semibold text-white mb-2">No alerts yet</h3>
              <p className="text-gray-600 text-sm">Your SOS history will appear here. Stay safe!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert, i) => {
                const st = STATUS_MAP[alert.status] || STATUS_MAP.cancelled;
                const isSelected = selected === alert.alertId;
                return (
                  <div key={alert._id}
                    className="glass rounded-xl border border-white/5 card-hover overflow-hidden animate-slide-up"
                    style={{ animationDelay: `${i * 0.05}s` }}>
                    <button
                      className="w-full text-left p-4"
                      onClick={() => setSelected(isSelected ? null : alert.alertId)}>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="text-xl">
                            {alert.status === 'active' ? '🚨' : alert.status === 'resolved' ? '✅' : '🔕'}
                          </div>
                          <div>
                            <div className="font-mono text-xs text-gray-600">{alert.alertId.slice(0, 18)}...</div>
                            <div className="text-sm font-medium text-white mt-0.5">
                              {new Date(alert.createdAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-mono border ${st.color}`}>{st.label}</span>
                          <span className="text-gray-700 text-xs">{isSelected ? '▲' : '▼'}</span>
                        </div>
                      </div>
                    </button>

                    {isSelected && (
                      <div className="border-t border-white/5 p-4 bg-white/2 animate-fade-in">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          {[
                            { label: 'Alert ID', val: alert.alertId },
                            { label: 'Status', val: alert.status.toUpperCase() },
                            { label: 'Created', val: new Date(alert.createdAt).toLocaleString() },
                            { label: 'Resolved', val: alert.resolvedAt ? new Date(alert.resolvedAt).toLocaleString() : 'N/A' },
                            { label: 'Duration', val: formatDuration(alert.createdAt, alert.resolvedAt) },
                            { label: 'Message', val: alert.message || 'Emergency SOS' },
                          ].map((item, j) => (
                            <div key={j} className="rounded-lg p-2.5 bg-white/3 border border-white/5">
                              <div className="text-gray-600 mb-0.5">{item.label}</div>
                              <div className="text-white font-mono break-all">{item.val}</div>
                            </div>
                          ))}
                        </div>
                        {alert.initialLocation && (
                          <div className="mt-3">
                            <div className="text-xs text-gray-600 mb-1">Initial Location</div>
                            <a
                              href={`https://www.google.com/maps?q=${alert.initialLocation.latitude},${alert.initialLocation.longitude}`}
                              target="_blank" rel="noopener noreferrer"
                              className="text-xs text-crimson-500 hover:text-crimson-400 font-mono">
                              📍 {alert.initialLocation.latitude?.toFixed(5)}, {alert.initialLocation.longitude?.toFixed(5)} ↗
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
