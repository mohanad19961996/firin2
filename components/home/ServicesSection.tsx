'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Home,
  Wrench,
  LayoutGrid,
  Factory,
  Lightbulb,
  BatteryCharging,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
} from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale, Service } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  wrench: Wrench,
  'layout-grid': LayoutGrid,
  factory: Factory,
  lightbulb: Lightbulb,
  'battery-charging': BatteryCharging,
};

/* Alternating gradient pairs using actual colors for reliability */
const gradientStyles = [
  'linear-gradient(135deg, rgb(var(--el-600)), rgb(var(--el-800)))',
  'linear-gradient(135deg, #7c3aed, #6b21a8)',
  'linear-gradient(135deg, #2563eb, #0891b2)',
  'linear-gradient(135deg, #059669, #0d9488)',
  'linear-gradient(135deg, #d97706, #ea580c)',
  'linear-gradient(135deg, #e11d48, #db2777)',
];

interface ServicesSectionProps {
  locale: Locale;
  dict: any;
  services: Service[];
}

export function ServicesSection({ locale, dict, services }: ServicesSectionProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const Chevron = isRTL ? ChevronLeft : ChevronRight;
  const visibleServices = services.filter(s => s.visible).slice(0, 6);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section className="py-14 md:py-20 relative aurora-bg" id="services">
      <div className="container-premium">
        {/* Header */}
        <RevealOnScroll className="text-center mb-12">
          <span className="badge-glow mb-4 inline-flex">
            {dict.nav?.services || (isRTL ? 'خدماتنا' : 'Our Services')}
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {isRTL ? (
              <>{'ما نقدمه من '}<span className="gradient-text">{'خدمات'}</span></>
            ) : (
              <>{dict.services.title.split(' ').slice(0, -1).join(' ')}{' '}<span className="gradient-text">{dict.services.title.split(' ').slice(-1)}</span></>
            )}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">{dict.services.subtitle}</p>
        </RevealOnScroll>

        {/* Grid */}
        <RevealOnScroll animation="fade-up" stagger staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, i) => {
            const Icon = iconMap[service.icon] || Wrench;
            const title = isRTL ? service.title.ar : service.title.en;
            const desc = isRTL ? service.description.ar : service.description.en;
            const features = service.features || [];
            const gradBg = gradientStyles[i % gradientStyles.length];
            const isExpanded = expandedId === service.id;
            const hasMoreFeatures = features.length > 3;

            return (
              <div key={service.id} className="group h-full">
                  <div className={`glow-follow card-inner-glow cursor-pointer hover-shine hover-border-glow relative rounded-2xl bg-card border overflow-hidden transition-all duration-500 h-full ${
                    isExpanded
                      ? 'border-electric-500/40 shadow-soft'
                      : 'border-border/60 hover:border-electric-500/30 hover:shadow-[0_20px_50px_-15px_rgb(var(--el-500)/0.18)]'
                  }`}>

                    {/* Gradient header band with icon */}
                    <div className="relative px-6 py-8 overflow-hidden" style={{ background: gradBg }}>
                      {/* Decorative circles */}
                      <div className="absolute -top-6 -end-6 w-24 h-24 rounded-full bg-white/10" />
                      <div className="absolute -bottom-4 -start-4 w-16 h-16 rounded-full bg-white/5" />

                      {/* Number */}
                      <span className="absolute top-4 end-4 text-white/20 text-4xl font-black leading-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      {/* Icon */}
                      <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-white/10">
                        <Icon size={26} className="text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-electric-500 transition-colors duration-300">{title}</h3>
                      <p className={`text-[13px] text-muted-foreground leading-relaxed mb-4 ${isExpanded ? '' : 'line-clamp-2'}`}>{desc}</p>

                      {/* Features - always show first 3 */}
                      {features.length > 0 && (
                        <ul className="space-y-2 mb-3">
                          {features.slice(0, 3).map((f: any, fi: number) => (
                            <li key={fi} className="flex items-start gap-2 text-[12px] text-foreground/70">
                              <CheckCircle2 size={14} className="text-electric-500 flex-shrink-0 mt-0.5" />
                              <span className={isExpanded ? '' : 'line-clamp-1'}>{isRTL ? f.ar : f.en}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Expandable extra features */}
                      {hasMoreFeatures && (
                        <div className="expandable-content" data-expanded={isExpanded ? 'true' : 'false'}>
                          <div>
                            <ul className="space-y-2 mb-3">
                              {features.slice(3).map((f: any, fi: number) => (
                                <li key={fi} className="flex items-start gap-2 text-[12px] text-foreground/70">
                                  <CheckCircle2 size={14} className="text-electric-500 flex-shrink-0 mt-0.5" />
                                  <span>{isRTL ? f.ar : f.en}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Actions row */}
                      <div className="flex items-center justify-between pt-2">
                        <Link
                          href={`/${locale}/quote`}
                          className="btn-text p-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="flex items-center gap-1.5 text-xs font-bold text-electric-500 transition-all duration-300 hover:gap-2.5">
                            {isRTL ? 'اطلب عرض سعر' : 'Get a Quote'}
                            <Chevron size={14} className="transition-transform duration-300" />
                          </span>
                        </Link>

                        {hasMoreFeatures && (
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : service.id)}
                            className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-electric-500 transition-colors duration-300"
                          >
                            {isExpanded
                              ? (isRTL ? 'أقل' : 'Less')
                              : (isRTL ? 'المزيد' : 'More')
                            }
                            <ChevronDown
                              size={14}
                              className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
            );
          })}
        </RevealOnScroll>

        {/* View All */}
        <RevealOnScroll className="text-center mt-10">
          <Link
            href={`/${locale}/services`}
            className="btn-press btn-ripple shadow-soft inline-flex items-center gap-2 text-sm px-7 py-3 font-semibold rounded-xl border-2 border-electric-500/20 text-electric-500 hover:bg-electric-500 hover:text-white hover:border-electric-500 hover:shadow-lg hover:shadow-electric-500/25 transition-all duration-300"
          >
            {dict.services.viewAll}
            <Arrow size={14} />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
