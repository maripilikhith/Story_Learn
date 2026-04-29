import { memo, useRef, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlayer } from '../../hooks/usePlayer';
import { useKeyboard } from '../../hooks/useKeyboard';
import ControlBar from './ControlBar';
import SkipIntro from './SkipIntro';

/* ── Buffering spinner ─────────────────────────────────────── */
function Spinner() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none', zIndex: 30,
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        border: '3px solid rgba(255,255,255,0.15)',
        borderTopColor: '#fff',
        animation: 'spin 0.85s linear infinite',
      }} />
    </div>
  );
}

/* ── Back arrow icon ───────────────────────────────────────── */
function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15,18 9,12 15,6" />
    </svg>
  );
}

const VideoPlayer = memo(function VideoPlayer({ episode }) {
  const videoRef     = useRef(null);
  const containerRef = useRef(null);
  const hideTimer    = useRef(null);

  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const player = usePlayer(videoRef);

  /* ── Auto-hide controls after 3 s ─────────────────────────── */
  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (player.isPlaying) setShowControls(false);
    }, 3000);
  }, [player.isPlaying]);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  /* Always show controls when paused */
  useEffect(() => {
    if (!player.isPlaying) {
      setShowControls(true);
      clearTimeout(hideTimer.current);
    }
  }, [player.isPlaying]);

  /* Track fullscreen state */
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  /* ── Keyboard shortcuts ────────────────────────────────────── */
  useKeyboard({
    togglePlay:      player.togglePlay,
    skipForward:     () => player.skipBy(10),
    skipBack:        () => player.skipBy(-10),
    toggleMute:      player.toggleMute,
    toggleFullscreen: () => {
      if (!document.fullscreenElement) containerRef.current?.requestFullscreen();
      else document.exitFullscreen();
    },
  }, true);

  const handleContainerClick = useCallback(() => {
    player.togglePlay();
    resetHideTimer();
  }, [player, resetHideTimer]);

  const toggleFS = useCallback(() => {
    if (!document.fullscreenElement) containerRef.current?.requestFullscreen();
    else document.exitFullscreen();
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={resetHideTimer}
      onClick={handleContainerClick}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        background: '#000',
        overflow: 'hidden',
        userSelect: 'none',
        cursor: showControls ? 'default' : 'none',
      }}
    >
      {/* ── POSTER fallback (always visible until video plays) ── */}
      {episode?.poster && (
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${episode.poster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          zIndex: 0,
        }} />
      )}

      {/* ── VIDEO ELEMENT ──────────────────────────────────────── */}
      <video
        ref={videoRef}
        src={episode?.videoSrc}
        poster={episode?.poster}
        preload="metadata"
        playsInline
        id="main-video"
        onClick={(e) => e.stopPropagation()} // container handles click
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',        /* fill frame like the reference */
          zIndex: 1,
        }}
      />

      {/* ── BUFFERING SPINNER ──────────────────────────────────── */}
      {player.isBuffering && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          <Spinner />
        </div>
      )}

      {/* ── TOP OVERLAY: back arrow + title + chapter ──────────── */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            key="top-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              zIndex: 20,
              padding: '24px 28px 80px',
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
              pointerEvents: 'none',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, pointerEvents: 'auto' }}>
              {/* Back arrow */}
              <a
                href="/"
                aria-label="Back to home"
                style={{
                  color: 'rgba(255,255,255,0.85)',
                  display: 'flex', alignItems: 'center',
                  textDecoration: 'none',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
              >
                <BackIcon />
              </a>

              {/* Title block */}
              <div>
                <p style={{
                  color: '#fff',
                  fontSize: 17,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {episode?.show} • E{episode?.number}
                </p>
                <p style={{
                  color: 'rgba(255,255,255,0.45)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  margin: '4px 0 0',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {episode?.chapter}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SKIP INTRO BUTTON ──────────────────────────────────── */}
      <SkipIntro visible={player.showSkipIntro} onSkip={player.skipIntro} />

      {/* ── BOTTOM CONTROLS OVERLAY ────────────────────────────── */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            key="bottom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              zIndex: 20,
            }}
          >
            <ControlBar
              isPlaying={player.isPlaying}
              displayTime={player.displayTime}
              duration={player.duration}
              buffered={player.buffered}
              speed={player.speed}
              volume={player.volume}
              isMuted={player.isMuted}
              isFullscreen={isFullscreen}
              onTogglePlay={player.togglePlay}
              onSeek={player.seek}
              onSkipBack={() => player.skipBy(-10)}
              onSkipForward={() => player.skipBy(10)}
              onVolumeChange={player.setVolumeLevel}
              onToggleMute={player.toggleMute}
              onSpeedChange={player.setPlaybackSpeed}
              onToggleFullscreen={toggleFS}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default VideoPlayer;
