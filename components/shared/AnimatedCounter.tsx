'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState('0');

  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.unobserve(el);

        if (!targetNum) {
          setDisplay(value);
          return;
        }

        const duration = 1500;
        const start = performance.now();

        function tick(now: number) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * targetNum);

          if (progress < 1) {
            setDisplay(`${current}${suffix}`);
            requestAnimationFrame(tick);
          } else {
            setDisplay(`${targetNum}${suffix}`);
          }
        }

        requestAnimationFrame(tick);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetNum, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
