import { memo, useState, useCallback } from 'react';

function VolumeHighIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" stroke="none" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

function VolumeMuteIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" stroke="none" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

const VolumeSlider = memo(function VolumeSlider({ volume, isMuted, onVolumeChange, onToggleMute }) {
  const [hovering, setHovering] = useState(false);

  const handleChange = useCallback((e) => {
    onVolumeChange(Number(e.target.value));
  }, [onVolumeChange]);

  const displayVol = isMuted ? 0 : volume;

  return (
    <div
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}
    >
      {/* Speaker icon button */}
      <button
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'rgba(255,255,255,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '4px 6px', borderRadius: 4,
          transition: 'color 0.15s',
          flexShrink: 0,
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
      >
        {isMuted || volume === 0 ? <VolumeMuteIcon /> : <VolumeHighIcon />}
      </button>

      {/* Slider — slides in when hovering */}
      <div style={{
        overflow: 'hidden',
        width: hovering ? 72 : 0,
        transition: 'width 0.22s ease',
        flexShrink: 0,
      }}>
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={displayVol}
          onChange={handleChange}
          className="volume-slider"
          style={{
            width: 72,
            display: 'block',
            background: `linear-gradient(to right, #fff ${displayVol * 100}%, rgba(255,255,255,0.25) ${displayVol * 100}%)`,
          }}
          aria-label="Volume"
        />
      </div>
    </div>
  );
});

export default VolumeSlider;
