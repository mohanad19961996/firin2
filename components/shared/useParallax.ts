'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * Lightweight parallax effect for background elements.
 * Moves child elements at a fraction of scroll speed for depth illusion.
 */
export function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Only apply when element is in viewport
    if (rect.bottom < 0 || rect.top > viewportHeight) return;

    const scrollProgress = rect.top / viewportHeight;
    const offset = scrollProgress * speed * 100;

    ref.current.style.transform = `translateY(${offset}px)`;
  }, [speed]);

  useEffect(() => {
    // Skip on reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return ref;
}
