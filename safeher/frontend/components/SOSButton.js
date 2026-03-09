import { useApp } from '../lib/context';
import { useState, useRef } from 'react';

export default function SOSButton({ size = 'large' }) {
  const { triggerSOS, cancelSOS, resolveSOS, activeAlert, loading, location } = useApp();
  const [holding, setHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimer = useRef(null);
  const progressTimer = useRef(null);
  const HOLD_DURATION = 1500;

  const startHold = () => {
    if (activeAlert || loading) return;
    setHolding(true);
    const start = Date.now();
    progressTimer.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setHoldProgress(progress);
    }, 30);
    holdTimer.current = setTimeout(async () => {
      clearInterval(progressTimer.current);
      setHolding(false);
      setHoldProgress(0);
      await triggerSOS();
    }, HOLD_DURATION);
  };

  const cancelHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    if (progressTimer.current) clearInterval(progressTimer.current);
    setHolding(false);
    setHoldProgress(0);
  };

  const isSmall = size === 'small';

  return (
    <div className={`flex flex-col items-center gap-4 ${isSmall ? '' : ''}`}>
      <div className={`relative flex items-center justify-center ${isSmall ? '' : ''}`}>
        {/* Rings */}
        {activeAlert && (
          <>
            <div className="ring-pulse"></div>
            <div className="ring-pulse"></div>
            <div className="ring-pulse"></div>
          </>
        )}
        {/* Hold progress circle */}
        {holding && (
          <svg
            className="absolute"
            style={{ width: isSmall ? 120 : 200, height: isSmall ? 120 : 200, top: isSmall ? -5 : -10, left: isSmall ? -5 : -10 }}
            viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(225,29,72,0.2)" strokeWidth="4" />
            <circle
              cx="100" cy="100" r="90"
              fill="none" stroke="#e11d48" strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 90}`}
              strokeDashoffset={`${2 * Math.PI * 90 * (1 - holdProgress / 100)}`}
              transform="rotate(-90 100 100)"
              style={{ transition: 'stroke-dashoffset 0.03s linear' }}
            />
          </svg>
        )}

        <button
          className={`sos-btn ${activeAlert ? 'active' : ''} ${isSmall ? '!w-28 !h-28' : ''}`}
          onMouseDown={!activeAlert ? startHold : undefined}
          onMouseUp={!activeAlert ? cancelHold : undefined}
          onMouseLeave={!activeAlert ? cancelHold : undefined}
          onTouchStart={!activeAlert ? startHold : undefined}
          onTouchEnd={!activeAlert ? cancelHold : undefined}
          disabled={loading}
          aria-label="SOS Emergency Button"
          style={isSmall ? { width: '110px', height: '110px' } : {}}>
          <div className="flex flex-col items-center justify-center gap-1">
            <span className={`font-display font-black text-white ${isSmall ? 'text-2xl' : 'text-4xl'} tracking-wider text-shadow-glow`}>
              {activeAlert ? '🚨' : 'SOS'}
            </span>
            {!isSmall && (
              <span className="font-mono text-xs text-red-200 opacity-80">
                {activeAlert ? 'ACTIVE' : holding ? 'HOLD...' : 'HOLD 1.5s'}
              </span>
            )}
          </div>
        </button>
      </div>

      {/* Location status */}
      {!isSmall && (
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
          <div className={`w-1.5 h-1.5 rounded-full ${location ? 'bg-green-500' : 'bg-gray-600'}`}></div>
          {location
            ? `GPS: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
            : 'Location: waiting...'}
        </div>
      )}

      {/* Cancel / Resolve buttons */}
      {activeAlert && (
        <div className="flex gap-3 mt-2">
          <button
            onClick={resolveSOS}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-green-600/20 border border-green-600/40 text-green-400 hover:bg-green-600/30 transition-all">
            ✅ I'm Safe
          </button>
          <button
            onClick={cancelSOS}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700/50 transition-all">
            Cancel
          </button>
        </div>
      )}

      {!activeAlert && !isSmall && (
        <p className="text-xs text-gray-600 font-body text-center max-w-xs">
          Press and hold for 1.5 seconds to trigger SOS alert
        </p>
      )}
    </div>
  );
}
