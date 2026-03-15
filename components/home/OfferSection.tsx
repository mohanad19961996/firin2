'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Timer } from 'lucide-react';
import type { Locale, Offer } from '@/lib/types';

interface OfferSectionProps {
  locale: Locale;
  dict: any;
  offer: Offer | null;
}

function useCountdown(endDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(endDate).getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  return timeLeft;
}

export function OfferSection({ locale, dict, offer }: OfferSectionProps) {
  if (!offer || !offer.visible) return null;

  const isRTL = locale === 'ar';
  const title = isRTL ? offer.title.ar : offer.title.en;
  const subtitle = isRTL ? offer.subtitle.ar : offer.subtitle.en;
  const badge = isRTL ? offer.badge.ar : offer.badge.en;
  const ctaText = isRTL ? offer.ctaText.ar : offer.ctaText.en;
  const countdown = useCountdown(offer.endDate);

  const timeBlocks = [
    { value: countdown.days, label: dict.offer.days },
    { value: countdown.hours, label: dict.offer.hours },
    { value: countdown.minutes, label: dict.offer.minutes },
    { value: countdown.seconds, label: dict.offer.seconds },
  ];

  return (
    <section className="py-6 lg:py-8" id="offer">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative animated-border rounded-2xl overflow-hidden">
          {/* Dark gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-900 via-electric-950 to-black" />
          <div className="absolute top-0 start-0 end-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />

          <div className="relative z-10 px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
              {/* Left: badge + title */}
              <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                <span className="badge-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
                  <Timer size={12} className="text-amber-400" />
                  {badge}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-1 leading-tight glow-text">
                  {title}
                </h2>
                <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                  {subtitle}
                </p>
              </div>

              {/* Center: countdown */}
              {offer.countdownActive && (
                <div className="flex items-center gap-2">
                  {timeBlocks.map((block, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="flex flex-col items-center hover:scale-105 transition-transform duration-300">
                        <div className="w-14 h-14 rounded-xl bg-white/[0.08] border border-white/[0.1] backdrop-blur-sm flex items-center justify-center text-lg font-black text-white stat-number hover:bg-white/[0.12] transition-colors">
                          {String(block.value).padStart(2, '0')}
                        </div>
                        <span className="mt-1 text-[9px] text-gray-500 font-semibold uppercase tracking-wider">{block.label}</span>
                      </div>
                      {i < timeBlocks.length - 1 && (
                        <span className="text-amber-500/40 text-lg font-bold">:</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Right: CTA */}
              <div className="relative">
                <Link
                  href={offer.ctaLink || `/${locale}/quote`}
                  className="shine-effect btn-glow-hover relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
                >
                  {ctaText}
                  <Zap size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
