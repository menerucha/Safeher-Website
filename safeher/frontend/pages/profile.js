import Head from 'next/head';
import { useApp } from '../lib/context';
import { useState, useEffect } from 'react';

export default function Profile() {
  const { user, updateProfile, deviceId } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', safeWord: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        safeWord: user.safeWord || ''
      });
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile(form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const copyDeviceId = () => {
    if (deviceId) {
      navigator.clipboard.writeText(deviceId);
    }
  };

  return (
    <>
      <Head><title>Profile — SafeHer</title></Head>
      <div className="min-h-screen mesh-bg pt-20 pb-12 px-4">
        <div className="max-w-xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-2">My Profile</h1>
            <p className="text-gray-500 text-sm">Personalize SafeHer — your profile helps emergency responders identify you.</p>
          </div>

          {/* Device ID Card */}
          <div className="glass rounded-2xl p-5 border border-crimson-900/30 bg-crimson-950/10 mb-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="text-xs text-crimson-600 font-mono mb-1 tracking-widest">DEVICE IDENTITY</div>
                <div className="font-mono text-xs text-gray-400 break-all">{deviceId}</div>
                <div className="text-xs text-gray-700 mt-2">This is your unique identifier. No account needed.</div>
              </div>
              <button
                onClick={copyDeviceId}
                className="flex-shrink-0 px-3 py-1.5 rounded-lg border border-crimson-800/40 text-crimson-600 hover:text-crimson-400 text-xs transition-all">
                Copy
              </button>
            </div>
          </div>

          {/* Profile Form */}
          <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
            <h3 className="font-display font-bold text-white text-lg">Personal Information</h3>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">Your Name</label>
              <input type="text" className="input-field" placeholder="Your name (for emergency responders)"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">Phone Number</label>
              <input type="tel" className="input-field" placeholder="+91 XXXXX XXXXX"
                value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              <p className="text-xs text-gray-700 mt-1">Used to contact you in emergencies</p>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">Safe Word <span className="text-gray-700">(optional)</span></label>
              <input type="text" className="input-field" placeholder="A word only you and trusted people know"
                value={form.safeWord} onChange={e => setForm({...form, safeWord: e.target.value})} />
              <p className="text-xs text-gray-700 mt-1">Used to verify your identity to emergency contacts</p>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${saved ? 'bg-green-600/30 border border-green-600/40 text-green-400' : 'text-white'}`}
              style={!saved ? { background: 'linear-gradient(135deg, #e11d48, #9f1239)' } : {}}>
              {saving ? 'Saving...' : saved ? '✅ Saved Successfully' : 'Save Profile'}
            </button>
          </div>

          {/* Privacy Note */}
          <div className="mt-6 glass rounded-xl p-4 border border-white/5">
            <div className="text-xs text-gray-600 flex items-start gap-2">
              <span>🔐</span>
              <div>
                <strong className="text-gray-500">Privacy-First:</strong> Your data is stored locally linked to your device ID only. No personal accounts, no email, no tracking beyond emergency protocols. Your information is only used to help emergency responders assist you.
              </div>
            </div>
          </div>

          {/* Stats */}
          {user && (
            <div className="mt-4 glass rounded-xl p-4 border border-white/5">
              <div className="text-xs text-gray-600 mb-2 font-mono">ACCOUNT STATS</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <div className="font-display font-bold text-2xl gradient-text">{user.emergencyContacts?.length || 0}</div>
                  <div className="text-xs text-gray-700">Emergency Contacts</div>
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-2xl gradient-text">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</div>
                  <div className="text-xs text-gray-700">Member Since</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
