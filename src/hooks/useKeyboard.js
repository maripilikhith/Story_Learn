import { useEffect } from 'react';

/**
 * useKeyboard — Keyboard shortcuts for the video player.
 * @param {Object} handlers - { togglePlay, skipForward, skipBack, toggleMute, toggleFullscreen }
 * @param {boolean} enabled - only bind when player is active
 */
export function useKeyboard(handlers, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const { togglePlay, skipForward, skipBack, toggleMute, toggleFullscreen } = handlers;

    const onKeyDown = (e) => {
      // Don't intercept when user is typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay?.();
          break;
        case 'ArrowRight':
          e.preventDefault();
          skipForward?.();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skipBack?.();
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          toggleMute?.();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen?.();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers, enabled]);
}
