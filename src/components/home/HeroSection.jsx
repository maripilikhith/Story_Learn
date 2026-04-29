import { memo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BLUR_PLACEHOLDER } from '../../utils/imageLoader';

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round" strokeWidth="2.5" />
    </svg>
  );
}

const HeroSection = memo(function HeroSection({ data }) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  const handlePlay = useCallback(() => {
    if (!data) return;
    navigate(`/player/${data.id}`);
  }, [navigate, data]);

  if (!data) return null;

  return (
    <section className="hero-section relative w-full overflow-hidden" style={{ height: '88vh', minHeight: 560 }}>

      {/* ── Full-bleed background image ──────────────────────── */}
      <div className="absolute inset-0">
        {/* Tiny blur-up placeholder */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${BLUR_PLACEHOLDER})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            filter: 'blur(24px)',
            transform: 'scale(1.08)',
            opacity: imgLoaded ? 0 : 1,
            transition: 'opacity 0.6s ease',
          }}
        />

        <img
          src={data.image}
          alt={data.title}
          fetchPriority="high"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',  /* ← shows head/face */
            opacity: imgLoaded ? 1 : 0,
            transition: 'opacity 0.7s ease',
          }}
        />

        {/* Left vignette — text area stays dark */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #0a0a0a 0%, #0a0a0a 28%, rgba(10,10,10,0.55) 55%, transparent 100%)',
          }}
        />
        {/* Bottom fade → page background */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '45%',
            background: 'linear-gradient(to top, #0a0a0a 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Hero content (left-aligned, vertically centred-ish) ── */}
      <div
        className="relative z-10 h-full flex flex-col justify-center"
        style={{ maxWidth: 680, paddingLeft: 'clamp(24px, 5vw, 80px)', paddingBottom: 60 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Badges row */}
          <div className="flex items-center gap-3 mb-5">
            <span className="hero-badge-original">ORIGINAL</span>
            <span className="hero-badge-track">{data.track}</span>
          </div>

          {/* Main title */}
          <h1 className="hero-title">{data.title}</h1>

          {/* Description */}
          <p className="hero-desc">{data.description}</p>

          {/* CTA buttons */}
          <div className="flex items-center gap-4 flex-wrap mt-8">
            <button className="hero-btn-play" onClick={handlePlay} id="hero-play-btn">
              <PlayIcon />
              <span>Play</span>
            </button>
            <button className="hero-btn-info" id="hero-info-btn">
              <InfoIcon />
              <span>More Info</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default HeroSection;
