import { memo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import Skeleton from '../ui/Skeleton';
import { BLUR_PLACEHOLDER } from '../../utils/imageLoader';

function MoreIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5"  r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
    </svg>
  );
}

function PlayOverlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  );
}

const CARD_SIZES = {
  landscape: { w: 220, imgH: 130 },
  portrait:  { w: 155, imgH: 230 },
};

const MediaCard = memo(function MediaCard({ item, variant = 'landscape' }) {
  const navigate = useNavigate();
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });
  const [imgLoaded, setImgLoaded]   = useState(false);
  const [imgError,  setImgError]    = useState(false);
  const [hovered,   setHovered]     = useState(false);

  const { w, imgH } = CARD_SIZES[variant] ?? CARD_SIZES.landscape;

  const handleClick = useCallback(() => navigate(`/player/${item.id}`), [navigate, item.id]);

  const footerH = 56; // fixed footer height px

  return (
    <div
      ref={ref}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`Play ${item.title}`}
      style={{
        position: 'relative',
        width: w,
        minWidth: w,
        borderRadius: 8,
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'scale(1.04)' : 'scale(1)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.7)' : '0 4px 16px rgba(0,0,0,0.4)',
        zIndex: hovered ? 10 : 1,
        flexShrink: 0,
      }}
    >
      {/* ── Thumbnail area ── */}
      <div style={{ position: 'relative', width: w, height: imgH, background: '#1a1a1a', overflow: 'hidden' }}>

        {/* Shimmer skeleton */}
        {(!isVisible || (!imgLoaded && !imgError)) && (
          <Skeleton style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
        )}

        {/* Actual image — only mounted when in viewport */}
        {isVisible && (
          <img
            src={imgError ? BLUR_PLACEHOLDER : item.image}
            alt={item.title}
            width={w}
            height={imgH}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: imgLoaded ? 1 : 0,
              transition: 'opacity 0.5s ease',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
              filter: hovered ? 'brightness(1.12)' : 'brightness(1)',
              transitionProperty: 'opacity, transform, filter',
              transitionDuration: '0.4s',
            }}
          />
        )}

        {/* Dark overlay + play icon on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(4px)',
            border: '1.5px solid rgba(255,255,255,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <PlayOverlayIcon />
          </div>
        </div>

        {/* Progress bar — rendered inside thumbnail, above footer */}
        {item.progress !== undefined && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
            background: 'rgba(255,255,255,0.2)',
          }}>
            <div style={{ width: `${item.progress}%`, height: '100%', background: '#E50914' }} />
          </div>
        )}
      </div>

      {/* ── Card footer ── */}
      <div style={{
        background: '#141414',
        padding: '10px 12px',
        height: footerH,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{
            color: '#fff', fontSize: 12, fontWeight: 600,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            marginBottom: 3,
          }}>
            {item.title}
          </p>
          {(item.episode || item.duration) && (
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>
              {[item.episode, item.duration].filter(Boolean).join(' · ')}
            </p>
          )}
          {item.rating && (
            <p style={{ color: '#4ade80', fontSize: 11, fontWeight: 600, marginTop: 2 }}>
              {item.rating} match
            </p>
          )}
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          aria-label="More options"
          style={{
            flexShrink: 0, color: 'rgba(255,255,255,0.3)',
            background: 'none', border: 'none', cursor: 'pointer', padding: 2,
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
        >
          <MoreIcon />
        </button>
      </div>
    </div>
  );
});

export default MediaCard;
