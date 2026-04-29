import { memo, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import Skeleton from '../ui/Skeleton';
import { BLUR_PLACEHOLDER } from '../../utils/imageLoader';
import { cn } from '../../utils/cn';

const Top10Item = memo(function Top10Item({ item, index }) {
  const navigate = useNavigate();
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleClick = useCallback(() => {
    navigate(`/player/${item.id}`);
  }, [navigate, item.id]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
      className="top10-item flex-shrink-0 cursor-pointer group"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`Rank ${item.rank}: ${item.title}`}
    >
      {/* Rank number — sits to the LEFT, partially behind poster */}
      <div className="top10-rank">{item.rank}</div>

      {/* Poster card */}
      <div className="top10-poster">
        {(!isVisible || (!imgLoaded && !imgError)) && (
          <Skeleton className="absolute inset-0 rounded-none" />
        )}
        {isVisible && (
          <img
            src={imgError ? BLUR_PLACEHOLDER : item.image}
            alt={item.title}
            width={160}
            height={240}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={cn(
              'w-full h-full object-cover transition-all duration-500',
              imgLoaded ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
        </div>
        {/* Title at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <p className="text-white text-xs font-semibold truncate">{item.title}</p>
        </div>
      </div>
    </motion.div>
  );
});

export default Top10Item;
