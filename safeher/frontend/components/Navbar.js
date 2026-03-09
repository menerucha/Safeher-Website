import Link from 'next/link';
import { useRouter } from 'next/router';
import { useApp } from '../lib/context';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/dashboard', label: 'Dashboard', icon: '⚡' },
  { href: '/contacts', label: 'Contacts', icon: '👥' },
  { href: '/safezones', label: 'Safe Zones', icon: '🛡️' },
  { href: '/history', label: 'History', icon: '📋' },
  { href: '/profile', label: 'Profile', icon: '👤' },
];

export default function Navbar() {
  const router = useRouter();
  const { activeAlert, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5" style={{background: 'rgba(10,10,15,0.85)'}}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-crimson-500 to-crimson-800 flex items-center justify-center text-sm font-bold shadow-lg shadow-crimson-900/50">S</div>
          <span className="font-display font-bold text-xl tracking-tight">
            Safe<span className="gradient-text">Her</span>
          </span>
          {activeAlert && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-red-600 text-white animate-pulse">SOS ACTIVE</span>
          )}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                router.pathname === link.href
                  ? 'bg-crimson-900/50 text-crimson-400 border border-crimson-800/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}>
              <span className="text-base">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        {/* Status + Mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
            <div className={`status-dot ${activeAlert ? 'red' : ''}`}></div>
            <span className="hidden sm:block">{activeAlert ? 'ALERT' : user ? 'SAFE' : 'READY'}</span>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 py-2 px-4" style={{background: 'rgba(10,10,15,0.97)'}}>
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 text-sm font-medium transition-all ${
                router.pathname === link.href
                  ? 'bg-crimson-900/50 text-crimson-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}>
              <span className="text-lg">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
