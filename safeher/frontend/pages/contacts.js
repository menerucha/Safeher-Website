import Head from 'next/head';
import { useApp } from '../lib/context';
import { useState } from 'react';

const RELATIONS = ['Mother', 'Father', 'Sister', 'Brother', 'Friend', 'Partner', 'Spouse', 'Colleague', 'Neighbour', 'Other'];

export default function Contacts() {
  const { user, addEmergencyContact, removeEmergencyContact, deviceId } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', relation: 'Friend' });
  const [adding, setAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const contacts = user?.emergencyContacts || [];

  const handleAdd = async () => {
    if (!form.name || !form.phone) return;
    setAdding(true);
    const success = await addEmergencyContact(form);
    if (success) {
      setForm({ name: '', phone: '', relation: 'Friend' });
      setShowForm(false);
    }
    setAdding(false);
  };

  return (
    <>
      <Head><title>Emergency Contacts — SafeHer</title></Head>
      <div className="min-h-screen mesh-bg pt-20 pb-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-2">Emergency Contacts</h1>
            <p className="text-gray-500 text-sm">These people will be notified instantly when you trigger an SOS alert.</p>
          </div>

          {/* Info */}
          <div className="glass rounded-xl p-4 border border-crimson-900/30 bg-crimson-950/10 mb-6 text-sm text-crimson-400 flex items-start gap-2">
            <span>ℹ️</span>
            <span>Up to 5 emergency contacts. They'll receive your real-time GPS location when you trigger SOS.</span>
          </div>

          {/* Contacts List */}
          <div className="space-y-3 mb-6">
            {contacts.length === 0 ? (
              <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                <div className="text-5xl mb-4">👥</div>
                <h3 className="font-semibold text-white mb-2">No contacts yet</h3>
                <p className="text-gray-600 text-sm mb-6">Add trusted people who will be alerted in emergencies</p>
                <button onClick={() => setShowForm(true)}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #e11d48, #9f1239)' }}>
                  + Add First Contact
                </button>
              </div>
            ) : (
              contacts.map((c, i) => (
                <div key={c._id || i} className="glass rounded-xl p-4 border border-white/5 flex items-center justify-between gap-4 card-hover animate-slide-up">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-crimson-700 to-crimson-900 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {c.name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{c.name}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2">
                        <span>📞 {c.phone}</span>
                        <span className="text-gray-700">·</span>
                        <span className="text-crimson-700">{c.relation}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeEmergencyContact(c._id)}
                    className="text-gray-700 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-950/20 text-xs">
                    🗑 Remove
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Add Contact Button */}
          {contacts.length > 0 && contacts.length < 5 && !showForm && (
            <button onClick={() => setShowForm(true)}
              className="w-full glass rounded-xl p-4 border border-dashed border-crimson-800/40 text-crimson-600 hover:text-crimson-400 hover:border-crimson-700/60 transition-all text-sm font-medium flex items-center justify-center gap-2">
              + Add Emergency Contact ({contacts.length}/5)
            </button>
          )}

          {/* Add Form */}
          {showForm && contacts.length < 5 && (
            <div className="glass rounded-2xl p-6 border border-crimson-800/30 animate-slide-up">
              <h3 className="font-display font-bold text-white mb-4">Add Emergency Contact</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Full Name *</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Contact's full name"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Phone Number *</label>
                  <input
                    type="tel"
                    className="input-field"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Relation</label>
                  <select
                    className="input-field"
                    value={form.relation}
                    onChange={e => setForm({...form, relation: e.target.value})}>
                    {RELATIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleAdd}
                    disabled={adding || !form.name || !form.phone}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #e11d48, #9f1239)' }}>
                    {adding ? 'Adding...' : 'Add Contact'}
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="px-4 py-3 rounded-xl text-sm border border-white/10 text-gray-400 hover:text-white transition-all">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {contacts.length >= 5 && (
            <div className="text-center text-xs text-gray-600 font-mono mt-4">
              Maximum 5 emergency contacts reached
            </div>
          )}
        </div>
      </div>
    </>
  );
}
