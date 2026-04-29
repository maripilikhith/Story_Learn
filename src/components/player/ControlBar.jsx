import { memo, useState, useRef, useCallback, useEffect } from 'react';
import { formatDuration } from '../../utils/imageLoader';
import VolumeSlider from './VolumeSlider';
import SpeedSelector from './SpeedSelector';

/* ════════════════════════════════════════════════════════════
   SVG ICONS — pixel-matching the reference screenshot
════════════════════════════════════════════════════════════ */

function PlayIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5,3 20,12 5,21" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <rect x="5"  y="3" width="4" height="18" rx="1" />
      <rect x="15" y="3" width="4" height="18" rx="1" />
    </svg>
  );
}
function RewindIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 4v6h6" />
      <path d="M3.51 15a9 9 0 1 0 .49-3.61" />
      <text x="8.5" y="14.5" fontSize="6.5" fill="currentColor" stroke="none"
        fontFamily="Inter,sans-serif" fontWeight="700">10</text>
    </svg>
  );
}
function ForwardIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 4v6h-6" />
      <path d="M20.49 15a9 9 0 1 1-.49-3.61" />
      <text x="8.5" y="14.5" fontSize="6.5" fill="currentColor" stroke="none"
        fontFamily="Inter,sans-serif" fontWeight="700">10</text>
    </svg>
  );
}
function NextEpisodeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="4,4 16,12 4,20" />
      <rect x="17" y="4" width="3" height="16" rx="1" />
    </svg>
  );
}
function SubtitlesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="6"  y1="10" x2="18" y2="10" />
      <line x1="6"  y1="14" x2="13" y2="14" />
    </svg>
  );
}
function FullscreenIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="15,3 21,3 21,9" />
      <polyline points="9,21 3,21 3,15" />
      <line x1="21" y1="3"  x2="14" y2="10" />
      <line x1="3"  y1="21" x2="10" y2="14" />
    </svg>
  );
}
function ExitFullscreenIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="4,14 10,14 10,20" />
      <polyline points="20,10 14,10 14,4" />
      <line x1="10" y1="14" x2="3"  y2="21" />
      <line x1="21" y1="3"  x2="14" y2="10" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════
   SEEK BAR — red fill, buffered track, hover thumb
════════════════════════════════════════════════════════════ */
const SeekBarInline = memo(function SeekBarInline({ currentTime, duration, buffered, onSeek }) {
  const trackRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(false);

  const pct    = duration > 0 ? (currentTime / duration) * 100 : 0;
  const bufPct = duration > 0 ? (buffered   / duration) * 100 : 0;

  const calcAndSeek = useCallback((e) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || !duration) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * duration);
  }, [duration, onSeek]);

  const handleMouseDown = useCallback((e) => {
    e.stopPropagation();
    setDragging(true);
    calcAndSeek(e);
  }, [calcAndSeek]);

  const handleMouseMove = useCallback((e) => {
    if (dragging) calcAndSeek(e);
  }, [dragging, calcAndSeek]);

  const handleMouseUp = useCallback(() => setDragging(false), []);

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging, handleMouseMove, handleMouseUp]);

  const trackH = hovering || dragging ? 5 : 3;

  return (
    <div
      ref={trackRef}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseDown={handleMouseDown}
      style={{
        width: '100%', height: 22,
        display: 'flex', alignItems: 'center',
        cursor: 'pointer', userSelect: 'none',
        marginBottom: 4,
      }}
    >
      <div style={{
        position: 'relative', width: '100%', height: trackH,
        background: 'rgba(255,255,255,0.2)',
        borderRadius: 99,
        transition: 'height 0.12s ease',
      }}>
        {/* Buffered region */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${bufPct}%`,
          background: 'rgba(255,255,255,0.28)',
          borderRadius: 99,
        }} />
        {/* Played region */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${pct}%`,
          background: '#E50914',
          borderRadius: 99,
        }} />
        {/* Thumb dot */}
        {(hovering || dragging) && (
          <div style={{
            position: 'absolute',
            left: `${pct}%`, top: '50%',
            transform: 'translate(-50%, -50%)',
            width: 14, height: 14, borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 0 6px rgba(0,0,0,0.6)',
            zIndex: 2, flexShrink: 0,
          }} />
        )}
      </div>
    </div>
  );
});

/* ════════════════════════════════════════════════════════════
   ICON BUTTON HELPER
════════════════════════════════════════════════════════════ */
function IconBtn({ onClick, label, children, id, style = {} }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      id={id}
      onClick={onClick}
      aria-label={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: hov ? '#fff' : 'rgba(255,255,255,0.82)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '4px 6px', borderRadius: 4,
        transition: 'color 0.15s',
        flexShrink: 0,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

/* ════════════════════════════════════════════════════════════
   CONTROL BAR
════════════════════════════════════════════════════════════ */
const ControlBar = memo(function ControlBar({
  isPlaying, displayTime, duration, buffered,
  speed, volume, isMuted, isFullscreen,
  onTogglePlay, onSeek, onSkipBack, onSkipForward,
  onVolumeChange, onToggleMute, onSpeedChange, onToggleFullscreen,
}) {
  return (
    <div style={{
      padding: '0 20px 16px 20px',
      background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 75%, transparent 100%)',
    }}>
      {/* ── SEEK BAR ─────────────────────────────────────────── */}
      <SeekBarInline
        currentTime={displayTime}
        duration={duration}
        buffered={buffered}
        onSeek={onSeek}
      />

      {/* ── CONTROLS ROW ─────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>

        {/* LEFT: Play · Rwd · Fwd · Volume · Timestamp */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>

          <IconBtn onClick={onTogglePlay} label={isPlaying ? 'Pause' : 'Play'} id="play-pause-btn">
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </IconBtn>

          <IconBtn onClick={onSkipBack} label="Rewind 10 seconds" id="skip-back-btn">
            <RewindIcon />
          </IconBtn>

          <IconBtn onClick={onSkipForward} label="Skip forward 10 seconds" id="skip-fwd-btn">
            <ForwardIcon />
          </IconBtn>

          <VolumeSlider
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />

          {/* Timestamp — "12:45 / 48:20" */}
          <span style={{
            color: 'rgba(255,255,255,0.72)',
            fontSize: 13,
            fontFamily: "'Inter', monospace",
            fontWeight: 500,
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            marginLeft: 8,
            userSelect: 'none',
          }}>
            {formatDuration(displayTime)}&nbsp;/&nbsp;{formatDuration(duration)}
          </span>
        </div>

        {/* SPACER */}
        <div style={{ flex: 1 }} />

        {/* RIGHT: Next · Subtitles · Speed · Fullscreen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>

          <IconBtn label="Next episode" id="next-episode-btn">
            <NextEpisodeIcon />
          </IconBtn>

          <IconBtn label="Subtitles" id="subtitles-btn">
            <SubtitlesIcon />
          </IconBtn>

          {/* Speed pill — "1.25x" box as in reference */}
          <SpeedSelector speed={speed} onSpeedChange={onSpeedChange} />

          <IconBtn
            onClick={onToggleFullscreen}
            label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            id="fullscreen-btn"
          >
            {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
          </IconBtn>

        </div>
      </div>
    </div>
  );
});

export default ControlBar;
