import { memo, useCallback, useRef, useState } from 'react';
import { cn } from '../../utils/cn';
import { formatDuration, getProgressPercent } from '../../utils/imageLoader';

const SeekBar = memo(function SeekBar({ currentTime, duration, buffered, onSeek }) {
  const barRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hoverPercent, setHoverPercent] = useState(null);

  const getPercent = useCallback((clientX) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  }, []);

  const handleClick = useCallback((e) => {
    const pct = getPercent(e.clientX);
    onSeek(pct * duration);
  }, [getPercent, duration, onSeek]);

  const handleMouseMove = useCallback((e) => {
    setHoverPercent(getPercent(e.clientX) * 100);
    if (isDragging) {
      const pct = getPercent(e.clientX);
      onSeek(pct * duration);
    }
  }, [getPercent, isDragging, duration, onSeek]);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    const pct = getPercent(e.clientX);
    onSeek(pct * duration);
  }, [getPercent, duration, onSeek]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleMouseLeave = useCallback(() => {
    setHoverPercent(null);
    setIsDragging(false);
  }, []);

  const progressPct = getProgressPercent(currentTime, duration);
  const bufferedPct = getProgressPercent(buffered, duration);

  return (
    <div
      ref={barRef}
      className="relative w-full h-1 group/seek cursor-pointer"
      style={{ height: isDragging ? 5 : undefined }}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      role="slider"
      aria-valuenow={Math.round(currentTime)}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-label="Seek bar"
    >
      {/* Track background */}
      <div className="absolute inset-0 rounded-full bg-white/20 group-hover/seek:h-[5px] transition-all duration-150" />

      {/* Buffered range */}
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-white/30 transition-none"
        style={{ width: `${bufferedPct}%` }}
      />

      {/* Played progress */}
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-red-600 transition-none"
        style={{ width: `${progressPct}%` }}
      />

      {/* Hover ghost line */}
      {hoverPercent !== null && (
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-white/20 pointer-events-none"
          style={{ width: `${hoverPercent}%` }}
        />
      )}

      {/* Thumb dot */}
      <div
        className={cn(
          'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-red-500 shadow-lg',
          'opacity-0 group-hover/seek:opacity-100 transition-opacity duration-150',
          isDragging && 'opacity-100'
        )}
        style={{ left: `${progressPct}%` }}
      />

      {/* Hover timestamp tooltip */}
      {hoverPercent !== null && (
        <div
          className="absolute bottom-4 -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded pointer-events-none"
          style={{ left: `${hoverPercent}%` }}
        >
          {formatDuration((hoverPercent / 100) * duration)}
        </div>
      )}
    </div>
  );
});

export default SeekBar;
