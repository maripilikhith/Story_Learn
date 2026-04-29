/**
 * imageLoader.js — Progressive image loading utilities.
 * Generates a tiny blur placeholder and handles load state transitions.
 */

// Tiny 4px blurred base64 placeholder (gray)
export const BLUR_PLACEHOLDER =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAEklEQVQImWNg' +
  'YGD4z8BQDwAEgAF/QualIQAAAABJRU5ErkJggg==';

/**
 * formatDuration — converts seconds to MM:SS string
 */
export function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * getProgressPercent — returns a 0-100 number
 */
export function getProgressPercent(current, total) {
  if (!total) return 0;
  return Math.min(100, (current / total) * 100);
}
