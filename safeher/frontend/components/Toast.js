import { useApp } from '../lib/context';
import { useEffect, useState } from 'react';

const ICONS = {
  emergency: '🚨',
  error: '❌',
  success: '✅',
  info: 'ℹ️',
  warning: '⚠️'
};

const COLORS = {
  emergency: 'border-red-500 bg-red-950/90',
  error: 'border-red-500 bg-red-950/90',
  success: 'border-green-500 bg-green-950/90',
  info: 'border-crimson-600 bg-gray-900/90',
  warning: 'border-amber-500 bg-amber-950/90'
};

export default function Toast() {
  const { toast } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (toast) {
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  if (!toast) return null;

  return (
    <div className={`toast ${visible ? 'show' : ''}`}>
      <div className={`glass border rounded-xl px-5 py-4 flex items-center gap-3 shadow-2xl ${COLORS[toast.type] || COLORS.info}`}>
        <span className="text-xl">{ICONS[toast.type] || ICONS.info}</span>
        <p className="font-body font-medium text-sm text-white">{toast.message}</p>
      </div>
    </div>
  );
}
