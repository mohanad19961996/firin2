'use client';

import { useCallback, useRef } from 'react';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card wrapper that tracks cursor position for glow-follow effect.
 * Uses CSS custom properties --glow-x and --glow-y to position the radial glow.
 */
export function GlowCard({ children, className = '' }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty('--glow-x', `${x}%`);
    ref.current.style.setProperty('--glow-y', `${y}%`);
  }, []);

  return (
    <div
      ref={ref}
      className={`glow-follow ${className}`}
      onMouseMove={handleMouseMove}
    >
      {children}
    </div>
  );
}
