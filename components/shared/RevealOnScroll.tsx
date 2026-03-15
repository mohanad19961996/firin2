'use client';

import React, { useRef, useEffect, useState, Children } from 'react';

type AnimationType =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-up'
  | 'blur-in';

const animationToReveal: Record<AnimationType, string> = {
  'fade-up': 'up',
  'fade-down': 'down',
  'fade-left': 'left',
  'fade-right': 'right',
  'scale-up': 'scale',
  'blur-in': 'blur',
};

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  stagger?: boolean;
  staggerDelay?: number;
}

export function RevealOnScroll({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  threshold = 0.15,
  rootMargin = '-20px',
  once = true,
  stagger = false,
  staggerDelay = 100,
}: RevealOnScrollProps) {
  const reveal = animationToReveal[animation] || 'up';
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  if (stagger) {
    const items = Children.toArray(children);
    return (
      <div ref={ref} className={className}>
        {items.map((child, i) => {
          const itemDelay = delay + (i * staggerDelay) / 1000;
          return (
            <div
              key={i}
              className={`reveal-on-scroll ${isVisible ? 'revealed' : ''}`}
              data-reveal={reveal}
              style={itemDelay > 0 ? { transitionDelay: `${itemDelay}s` } : undefined}
            >
              {child}
            </div>
          );
        })}
      </div>
    );
  }

  const style: React.CSSProperties = {};
  if (delay > 0) style.transitionDelay = `${delay}s`;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${isVisible ? 'revealed' : ''} ${className}`}
      data-reveal={reveal}
      style={Object.keys(style).length > 0 ? style : undefined}
    >
      {children}
    </div>
  );
}
