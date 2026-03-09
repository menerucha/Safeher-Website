import Head from 'next/head';
import Link from 'next/link';
import { useApp } from '../lib/context';
import SOSButton from '../components/SOSButton';
import { useState, useEffect } from 'react';

const STATS = [
  { value: '0.3s', label: 'Alert Speed' },
  { value: '100%', label: 'No Login Required' },
  { value: '24/7', label: 'Always Active' },
  { value: '∞', label: 'Location Updates' }
];

const FEATURES = [
  {
    icon: '🚨',
    title: 'One-Tap SOS',
    desc: 'Trigger emergency alerts instantly—no login, no friction. Just hold and go.'
  },
  {
    icon: '📍',
    title: 'Live GPS Tracking',
    desc: 'Real-time high-accuracy location streaming to emergency contacts and responders.'
  },
  {
    icon: '📱',
    title: 'Device Identity',
    desc: 'Your device IS your identity. No account needed, no passwords to forget.'
  },
  {
    icon: '👥',
    title: 'Emergency Contacts',
    desc: 'Add up to 5 trusted people who receive instant alerts when you need help.'
  },
  {
    icon: '🛡️',
    title: 'Safe Zones',
    desc: 'Mark trusted locations. Get alerts when you enter or leave designated areas.'
  },
  {
    icon: '⚡',
    title: 'Low Latency',
    desc: 'Optimized for slow connections. Works on 2G networks in remote areas.'
  }
];

const STEPS = [
  { step: '01', title: 'Open SafeHer', desc: 'No sign-up. No password. Your device is recognized instantly.' },
  { step: '02', title: 'Hold SOS', desc: 'Press and hold the SOS button for 1.5 seconds to activate.' },
  { step: '03', title: 'Alert Sent', desc: 'GPS location broadcast to contacts and emergency services in under a second.' },
  { step: '04', title: 'Stay Connected', desc: 'Live location updates stream continuously until you mark yourself safe.' },
];

export default function Home() {
  const { activeAlert, user } = useApp();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <Head>
        <title>SafeHer — Women Safety & Emergency Platform</title>
        <meta name="description" content="Emergency-first women safety platform. One-tap SOS, no login required." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Active Alert Banner */}
      {activeAlert && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-red-600 px-4 py-2 text-center text-white text-sm font-semibold animate-pulse">
          🚨 EMERGENCY ALERT ACTIVE — Your location is being tracked
        </div>
      )}

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden mesh-bg pt-16">
        {/* Dynamic mouse-follow glow */}
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-opacity"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(225,29,72,0.04), transparent 70%)`
          }}
        />

        {/* Decorative grid */}
        <div className="absolute inset-0 z-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(225,29,72,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(225,29,72,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)'
          }}
        />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl animate-float"
          style={{ background: 'radial-gradient(circle, #e11d48, transparent)' }} />
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-8 blur-3xl animate-float"
          style={{ background: 'radial-gradient(circle, #9f1239, transparent)', animationDelay: '1.5s' }} />

        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-crimson-800/50 bg-crimson-950/30 text-crimson-400 text-xs font-mono font-bold mb-8 animate-fade-in tracking-widest">
            <div className="status-dot" style={{ width: '6px', height: '6px' }}></div>
            EMERGENCY-FIRST SAFETY PLATFORM
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl mb-6 leading-none tracking-tight animate-slide-up">
            Safety at the
            <br />
            <span className="gradient-text text-shadow-glow">Speed of Fear</span>
          </h1>

          <p className="font-body text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            When seconds matter, SafeHer eliminates every barrier. No login, no passwords—
            just one hold of a button between you and help.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/dashboard"
              className="group relative px-8 py-4 rounded-2xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #e11d48, #9f1239)' }}>
              <span className="relative z-10 flex items-center gap-2">
                ⚡ Open Dashboard
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
            <a href="#features"
              className="px-8 py-4 rounded-2xl font-semibold border border-white/10 text-gray-300 hover:text-white hover:border-crimson-700/50 hover:bg-crimson-950/30 transition-all duration-300">
              Learn More ↓
            </a>
          </div>

          {/* Mini SOS Demo */}
          <div className="glass rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 max-w-2xl w-full animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex-1 text-left">
              <h3 className="font-display font-bold text-xl mb-2 text-white">Try it right here</h3>
              <p className="text-sm text-gray-500 mb-1">Hold the SOS button for 1.5s to see it in action</p>
              {activeAlert
                ? <span className="text-xs font-mono text-red-400 animate-pulse">● ALERT ACTIVE — YOU ARE BEING TRACKED</span>
                : <span className="text-xs font-mono text-gray-600">● Ready to protect you</span>
              }
            </div>
            <SOSButton size="small" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <span className="text-xs font-mono tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent"></div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-white/5 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/5">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center py-8 px-4">
              <div className="font-display font-black text-4xl md:text-5xl gradient-text mb-2">{stat.value}</div>
              <div className="font-mono text-xs text-gray-600 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-crimson-600 tracking-widest uppercase">Core Features</span>
          <h2 className="font-display font-black text-4xl md:text-5xl mt-3 mb-4">
            Built for <span className="gradient-text">Real Emergencies</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Every feature designed with one question: does this help in the critical first seconds of an emergency?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <div key={i}
              className="glass rounded-2xl p-6 card-hover border border-white/5"
              style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-display font-bold text-lg mb-2 text-white">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4" style={{ background: 'rgba(22,22,31,0.5)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-xs text-crimson-600 tracking-widest uppercase">The Flow</span>
            <h2 className="font-display font-black text-4xl md:text-5xl mt-3">
              How <span className="gradient-text">SafeHer Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={i} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-crimson-800/50 to-transparent z-0" style={{ width: 'calc(100% - 2rem)' }}></div>
                )}
                <div className="glass rounded-2xl p-6 border border-white/5 relative z-10">
                  <div className="font-mono text-4xl font-black text-crimson-900 mb-4">{step.step}</div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-xs text-crimson-600 tracking-widest uppercase">Under the Hood</span>
          <h2 className="font-display font-black text-4xl mt-3">
            <span className="gradient-text">Tech Stack</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Next.js', desc: 'Frontend Framework', icon: '▲' },
            { name: 'Express.js', desc: 'Backend API', icon: '⚙️' },
            { name: 'MongoDB', desc: 'Database', icon: '🍃' },
            { name: 'Tailwind CSS', desc: 'Styling', icon: '🎨' },
          ].map((tech, i) => (
            <div key={i} className="glass rounded-xl p-5 text-center card-hover border border-white/5">
              <div className="text-2xl mb-2">{tech.icon}</div>
              <div className="font-semibold text-white text-sm">{tech.name}</div>
              <div className="text-xs text-gray-600 mt-1">{tech.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #e11d48, transparent)' }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display font-black text-4xl md:text-5xl mb-4">
            Your safety starts
            <br />
            <span className="gradient-text">right now</span>
          </h2>
          <p className="text-gray-500 mb-8 text-lg">No registration. No waiting. Just protection.</p>
          <Link href="/dashboard"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #e11d48, #be123c)', boxShadow: '0 20px 60px rgba(225,29,72,0.3)' }}>
            <span>🛡️</span>
            Open SafeHer Now
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-crimson-500 to-crimson-800 flex items-center justify-center text-xs font-bold">S</div>
          <span className="font-display font-bold">SafeHer</span>
        </div>
        <p className="text-xs text-gray-700 font-mono">Women Safety &amp; Emergency Assistance Platform</p>
        <p className="text-xs text-gray-800 font-mono mt-1">Built with ❤️ for every woman's safety</p>
      </footer>
    </>
  );
}
