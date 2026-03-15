'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParallax } from '@/components/shared/useParallax';
import {
  Zap,
  ArrowRight,
  ArrowLeft,
  Phone,
  Home,
  Wrench,
  Factory,
  Lightbulb,
  Award,
  Clock,
  Users,
  ShieldCheck,
  BadgeCheck,
} from 'lucide-react';
import type { Locale, Service } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  wrench: Wrench,
  factory: Factory,
  lightbulb: Lightbulb,
};

interface HeroSectionProps {
  locale: Locale;
  dict: any;
  hero: any;
  services?: Service[];
}

export function HeroSection({ locale, dict, hero, services = [] }: HeroSectionProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const title = isRTL ? hero.title.ar : hero.title.en;
  const subtitle = isRTL ? hero.subtitle.ar : hero.subtitle.en;
  const primaryCta = isRTL ? hero.primaryCta.ar : hero.primaryCta.en;
  const secondaryCta = isRTL ? hero.secondaryCta.ar : hero.secondaryCta.en;
  const badge = isRTL ? hero.badgeText.ar : hero.badgeText.en;

  const words = title.split(' ');
  const [mounted, setMounted] = useState(false);
  const visibleServices = services.filter(s => s.visible).slice(0, 4);
  const parallaxRef = useParallax(0.25);

  useEffect(() => { setMounted(true); }, []);

  const trustItems = isRTL
    ? [
        { icon: Award, value: '٨+', label: 'سنوات خبرة' },
        { icon: Users, value: '١٢٠+', label: 'مشروع' },
        { icon: Clock, value: '٢٤/٧', label: 'دعم' },
      ]
    : [
        { icon: Award, value: '8+', label: 'Years' },
        { icon: Users, value: '120+', label: 'Projects' },
        { icon: Clock, value: '24/7', label: 'Support' },
      ];

  const anim = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'none' : 'translateY(20px)',
    transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  return (
    <section className="hero-section aurora-bg grain relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgb(var(--el-500) / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--el-500) / 0.6) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[20%] end-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-electric-500/[0.07] to-transparent blur-[120px]" />
        <div className="absolute -bottom-[20%] start-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-electric-500/[0.05] to-transparent blur-[120px]" />
      </div>

      <div className="container-premium relative z-10 pt-16 pb-10 lg:pt-24 lg:pb-14">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div style={anim(0.1)} className="stagger-in">
            <span className="badge-glow shadow-soft inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-500/[0.08] border border-electric-500/20 mb-6">
              <Zap size={12} className="text-electric-500" />
              <span className="text-xs font-bold tracking-wider text-electric-600 dark:text-electric-400 uppercase">{badge}</span>
            </span>
          </div>

          {/* Title */}
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-foreground leading-[1.1] tracking-tight mb-4" style={anim(0.15)}>
            {words.map((word: string, i: number) => (
              <span key={i}>
                {i > 0 && ' '}
                {i < 2 ? (
                  <span className="gradient-text glow-text text-shimmer">{word}</span>
                ) : (
                  <span>{word}</span>
                )}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed" style={anim(0.25)}>
            {subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8" style={anim(0.35)}>
            <Link
              href={`/${locale}/quote`}
              className="shine-effect btn-press btn-ripple btn-glow-hover group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white overflow-hidden shadow-lg shadow-electric-500/25 hover:shadow-electric-500/40 hover:-translate-y-0.5 transition-all duration-300 bg-gradient-to-r from-electric-500 to-electric-600"
            >
              <Zap size={15} className="relative z-10" />
              <span className="relative z-10">{primaryCta}</span>
              <Arrow size={14} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="btn-morph btn-press btn-glow-hover group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-foreground border-2 border-border/80 hover:border-electric-500/40 hover:bg-electric-500/5 transition-all duration-300"
            >
              <Phone size={14} className="text-electric-500" />
              {secondaryCta}
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mb-6" style={anim(0.45)}>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-border to-transparent mx-auto mb-4" />
            <div className="flex items-center justify-center gap-5">
              {[
                { icon: ShieldCheck, label: isRTL ? 'مرخص' : 'Licensed' },
                { icon: BadgeCheck, label: isRTL ? 'مؤمن' : 'Insured' },
                { icon: Award, label: isRTL ? 'معتمد' : 'Certified' },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <badge.icon size={14} className="text-electric-500" />
                  <span className="font-semibold">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Indicators Row */}
          <div className="flex items-center justify-center gap-3 flex-wrap" style={anim(0.5)}>
            {trustItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-card/80 border border-border/50 border-s-2 border-s-electric-500/40 card-inner-glow cursor-pointer hover-lift">
                  <div className="flex items-center justify-center w-8 h-8 rounded-md bg-electric-500/10 text-electric-500">
                    <Icon size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-foreground text-sm leading-tight">{item.value}</span>
                    <span className="text-[11px] text-muted-foreground font-medium">{item.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Decorative floating dot */}
          <div className="absolute bottom-8 end-8 w-2 h-2 rounded-full bg-electric-500/30 float-gentle hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
