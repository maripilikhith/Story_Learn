/**
 * imageLoader.js — Shared utilities for image fallback and time formatting.
 */

// Tiny 4×4px blurred base64 placeholder shown before images load
export const BLUR_PLACEHOLDER =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAEklEQVQImWNg' +
  'YGD4z8BQDwAEgAF/QualIQAAAABJRU5ErkJggg==';

/**
 * formatDuration — converts seconds → "M:SS" string (e.g. 125 → "2:05")
 */
export function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
