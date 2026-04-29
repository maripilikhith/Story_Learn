import { memo, useState, useRef, useCallback, useEffect } from 'react';

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const SpeedSelector = memo(function SpeedSelector({ speed, onSpeedChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleSelect = useCallback((s) => {
    onSpeedChange(s);
    setOpen(false);
  }, [onSpeedChange]);

  return (
    <div ref={ref} style={{ position: 'relative', flexShrink: 0 }}>
      {/* Speed pill button — "1.25x" matching reference */}
      <button
        onClick={() => setOpen((v) => !v)}
        id="speed-selector-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{
          padding: '4px 10px',
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: 5,
          color: '#fff',
          fontSize: 12,
          fontWeight: 700,
          fontFamily: "'Inter', sans-serif",
          cursor: 'pointer',
          minWidth: 52,
          textAlign: 'center',
          letterSpacing: '0.02em',
          transition: 'background 0.15s',
          userSelect: 'none',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
      >
        {speed === 1 ? '1x' : `${speed}x`}
      </button>

      {/* Dropdown */}
      {open && (
        <ul
          role="listbox"
          aria-label="Playback speed"
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 8px)',
            right: 0,
            background: 'rgba(18,18,18,0.97)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7)',
            zIndex: 50,
            minWidth: 90,
            listStyle: 'none',
            padding: '4px 0',
            margin: 0,
          }}
        >
          {SPEEDS.map((s) => (
            <li key={s}>
              <button
                onClick={() => handleSelect(s)}
                role="option"
                aria-selected={speed === s}
                style={{
                  width: '100%',
                  padding: '9px 16px',
                  textAlign: 'left',
                  background: speed === s ? 'rgba(229,9,20,0.18)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: speed === s ? '#f87171' : 'rgba(255,255,255,0.72)',
                  fontSize: 13,
                  fontWeight: speed === s ? 700 : 400,
                  fontFamily: "'Inter', sans-serif",
                  transition: 'background 0.12s, color 0.12s',
                }}
                onMouseEnter={(e) => {
                  if (speed !== s) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = '#fff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (speed !== s) {
                    e.currentTarget.style.background = 'none';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }
                }}
              >
                {s === 1 ? 'Normal' : `${s}x`}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

export default SpeedSelector;
