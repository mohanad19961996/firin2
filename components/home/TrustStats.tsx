import { Award, CheckCircle, Zap, Shield } from 'lucide-react';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale, TrustStat } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = {
  award: Award,
  'check-circle': CheckCircle,
  zap: Zap,
  shield: Shield,
};

interface TrustStatsProps {
  locale: Locale;
  stats: TrustStat[];
}

export function TrustStats({ locale, stats }: TrustStatsProps) {
  return (
    <section className="relative z-10 -mt-8 pb-4">
      <div className="container-premium">
        <RevealOnScroll animation="fade-up" stagger staggerDelay={80} className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {stats.map((stat, i) => {
              const Icon = iconMap[stat.icon] || Zap;
              const label = locale === 'ar' ? stat.label.ar : stat.label.en;
              return (
                <div key={stat.id} className="stat-card animated-border group flex flex-col items-center justify-center py-4 px-3 rounded-xl bg-card/90 backdrop-blur-sm text-center max-h-28 hover-glow card-inner-glow shadow-soft transition-all duration-300 cursor-pointer hover-shine">
                  <div className="icon-spin-hover inline-flex items-center justify-center w-10 h-10 rounded-lg bg-electric-500/10 text-electric-500 mb-2 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/25 transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <div className="text-2xl lg:text-3xl font-black text-foreground tracking-tight leading-none mb-1 stat-number">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    {label}
                  </div>
                </div>
              );
            })}
        </RevealOnScroll>
      </div>
    </section>
  );
}
