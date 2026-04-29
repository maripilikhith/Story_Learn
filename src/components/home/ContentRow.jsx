import { memo, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import MediaCard from './MediaCard';
import Skeleton from '../ui/Skeleton';

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="15,18 9,12 15,6" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="9,18 15,12 9,6" />
    </svg>
  );
}

const ContentRow = memo(function ContentRow({
  title,
  items = [],
  loading = false,
  cardVariant = 'landscape',
}) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });
  const rowRef = useRef(null);

  const scrollLeft  = useCallback(() => rowRef.current?.scrollBy({ left: -500, behavior: 'smooth' }), []);
  const scrollRight = useCallback(() => rowRef.current?.scrollBy({ left: 500,  behavior: 'smooth' }), []);

  return (
    <section ref={ref} style={{ marginBottom: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, paddingLeft: 32, paddingRight: 32 }}>
        <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>{title}</h2>
        <span style={{ color: '#E50914', marginTop: 1 }}><ChevronRight /></span>
      </div>

      {/* Scroll container with arrow reveal on hover */}
      <div className="content-row-wrap" style={{ position: 'relative' }}>

        {/* Left arrow */}
        <button
          onClick={scrollLeft}
          className="content-row-arrow"
          style={{
            position: 'absolute', left: 8, top: '50%', transform: 'translateY(-60%)',
            zIndex: 20, width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.12)',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
          aria-label="Scroll left"
        >
          <ChevronLeft />
        </button>

        {/* Scrollable track — first/last card padded by 32px so never clipped */}
        <div
          ref={rowRef}
          className="scrollbar-hide"
          style={{
            display: 'flex',
            gap: 12,
            overflowX: 'auto',
            paddingLeft: 32,
            paddingRight: 32,
            paddingBottom: 8,
            scrollSnapType: 'x mandatory',
          }}
        >
          {loading || !isVisible
            ? Array.from({ length: 6 }).map((_, i) => (
                <Skeleton
                  key={i}
                  style={{
                    flexShrink: 0,
                    borderRadius: 8,
                    width:  cardVariant === 'landscape' ? 220 : 155,
                    height: cardVariant === 'landscape' ? 160 : 240,
                  }}
                />
              ))
            : items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.07, ease: 'easeOut' }}
                  style={{ scrollSnapAlign: 'start', flexShrink: 0 }}
                >
                  <MediaCard item={item} variant={cardVariant} />
                </motion.div>
              ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={scrollRight}
          className="content-row-arrow"
          style={{
            position: 'absolute', right: 8, top: '50%', transform: 'translateY(-60%)',
            zIndex: 20, width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.12)',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
          aria-label="Scroll right"
        >
          <ChevronRight />
        </button>

        {/* Edge fade — left */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 32, background: 'linear-gradient(to right, #0a0a0a, transparent)', pointerEvents: 'none', zIndex: 10 }} />
        {/* Edge fade — right */}
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 32, background: 'linear-gradient(to left, #0a0a0a, transparent)', pointerEvents: 'none', zIndex: 10 }} />
      </div>
    </section>
  );
});

export default ContentRow;
