'use client';

import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTopButton({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 400);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      className="cursor-pointer btn-glow-hover pulse-ring btn-press fixed bottom-5 end-5 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-electric-600 text-white shadow-lg shadow-electric-600/25 hover:-translate-y-1 transition-all duration-200"
    >
      <ChevronUp className="h-4 w-4" />
    </button>
  );
}
