import { useEffect, useRef, useState } from 'react';

/**
 * useIntersectionObserver — fires once when element enters viewport.
 * @param {IntersectionObserverInit} options
 * @returns {{ ref: React.RefObject, isVisible: boolean }}
 */
export function useIntersectionObserver(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // fire only once
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px 100px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}
