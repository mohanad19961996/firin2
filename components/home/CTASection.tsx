import Link from 'next/link';
import { Zap, Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale } from '@/lib/types';

interface CTASectionProps {
  locale: Locale;
  dict: any;
}

export function CTASection({ locale, dict }: CTASectionProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const stats = [
    { value: '8+', label: isRTL ? 'سنوات' : 'Years' },
    { value: '120+', label: isRTL ? 'مشروع' : 'Projects' },
    { value: '100%', label: isRTL ? 'رضا' : 'Satisfaction' },
  ];

  return (
    <section className="py-8 lg:py-10">
      <div className="max-w-5xl mx-auto px-4">
        <RevealOnScroll animation="fade-up">
        <div className="relative animated-border rounded-2xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-600 via-electric-700 to-electric-800" />
          <div className="absolute inset-0 dot-pattern opacity-[0.05] pointer-events-none" />
          <div className="absolute -top-[20%] -end-[5%] w-[250px] h-[250px] rounded-full bg-electric-400/15 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-15%] start-[-5%] w-[200px] h-[200px] rounded-full bg-white/[0.04] blur-[60px] pointer-events-none" />

          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
              {/* Text side */}
              <div className={`flex-1 ${isRTL ? 'lg:order-2 text-right' : ''}`}>
                <h2 className="glow-text text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-2 leading-tight">
                  {dict.cta.title}
                </h2>
                <p className="text-sm text-white/70 max-w-md mb-5 leading-relaxed">
                  {dict.cta.text}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/${locale}/quote`}
                    className="btn-press shine-effect btn-glow-hover group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-electric-700 font-bold text-sm hover:bg-white/90 hover:-translate-y-0.5 shadow-lg shadow-black/10 transition-all duration-300"
                  >
                    {dict.cta.primaryBtn}
                    <Arrow size={14} className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                  <a
                    href="tel:+966500000000"
                    className="btn-glow-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white/25 text-white font-bold text-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                  >
                    <Phone size={14} />
                    {dict.cta.secondaryBtn}
                  </a>
                </div>
              </div>

              {/* Inline stats */}
              <div className={`flex items-center gap-4 ${isRTL ? 'lg:order-1' : ''}`}>
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="text-center px-4 py-3 rounded-xl bg-white/[0.08] border border-white/[0.08] hover:bg-white/[0.12] hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="counter-glow text-2xl font-black text-white stat-number">{stat.value}</div>
                      <div className="text-[10px] text-white/55 font-semibold mt-0.5">{stat.label}</div>
                    </div>
                    {i < stats.length - 1 && <div className="w-px h-8 bg-white/10" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
