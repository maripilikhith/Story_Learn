import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Double-chevron icon matching reference "SKIP INTRO >>" */
function DoubleChevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5,4 13,12 5,20" />
      <polygon points="11,4 19,12 11,20" />
    </svg>
  );
}

const SkipIntro = memo(function SkipIntro({ visible, onSkip }) {
  const [hov, setHov] = useState(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="skip-intro"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onClick={onSkip}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          id="skip-intro-btn"
          aria-label="Skip intro"
          style={{
            position: 'absolute',
            bottom: 88,           /* sits just above the control bar */
            right: 28,
            zIndex: 25,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 20px',
            background: hov ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.65)',
            border: '1.5px solid rgba(255,255,255,0.35)',
            borderRadius: 6,
            color: '#fff',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'background 0.18s ease',
            userSelect: 'none',
          }}
        >
          Skip Intro
          <DoubleChevron />
        </motion.button>
      )}
    </AnimatePresence>
  );
});

export default SkipIntro;
