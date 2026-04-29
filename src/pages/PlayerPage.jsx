import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useContentData } from '../hooks/useContentData';
import VideoPlayer from '../components/player/VideoPlayer';

const PAGE_VARIANTS = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};

export default function PlayerPage() {
  const { id } = useParams();
  const { data: episode, loading } = useContentData(id);

  // Fallback: any content item without videoSrc gets the demo video
  const resolvedEpisode = episode && !episode.videoSrc
    ? {
        ...episode,
        videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        show:     'The Quantum Heist',
        number:   1,
        chapter:  'CHAPTER ONE: THE GRID PARADOX',
        duration: 2891,
      }
    : episode;

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {loading ? (
        /* Loading state — dark skeleton */
        <div style={{
          width: '100%', height: '100%',
          background: '#0a0a0a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            border: '3px solid rgba(255,255,255,0.15)',
            borderTopColor: '#E50914',
            animation: 'spin 0.8s linear infinite',
          }} />
        </div>
      ) : resolvedEpisode ? (
        <VideoPlayer episode={resolvedEpisode} />
      ) : (
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 16, color: '#fff',
        }}>
          <p style={{ fontSize: 22, fontWeight: 700 }}>Episode not found</p>
          <Link to="/" style={{ color: '#E50914', textDecoration: 'underline' }}>
            ← Back to Home
          </Link>
        </div>
      )}
    </motion.div>
  );
}
