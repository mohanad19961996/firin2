import { Award, ShieldCheck, BadgeCheck, DollarSign, Clock, Headphones } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale } from '@/lib/types';

const itemIcons = [Award, ShieldCheck, BadgeCheck, DollarSign, Clock, Headphones];
const iconGradients = [
  'linear-gradient(135deg, rgb(var(--el-500)), rgb(var(--el-600)))',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #f59e0b, #d97706)',
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #a855f7, #9333ea)',
  'linear-gradient(135deg, #f43f5e, #e11d48)',
];
const accentColors = [
  'rgb(var(--el-500))',
  '#10b981',
  '#f59e0b',
  '#3b82f6',
  '#a855f7',
  '#f43f5e',
];

interface WhyChooseUsProps {
  locale: Locale;
  dict: any;
}

export function WhyChooseUs({ locale, dict }: WhyChooseUsProps) {
  const items = dict.whyUs.items || [];
  const isRTL = locale === 'ar';

  return (
    <section className="py-10 md:py-14 relative overflow-hidden aurora-bg" id="why-us">
      <div className="grain" />
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(rgb(var(--el-500)) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />
      <div className="absolute -top-[10%] end-[-5%] w-[300px] h-[300px] rounded-full bg-electric-500/[0.06] blur-[80px] pointer-events-none" />

      <div className="container-premium relative z-10">
        <RevealOnScroll className="text-center mb-8">
          <span className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-4">
            <Award size={12} className="text-electric-500" />
            <span className="text-electric-600 dark:text-electric-400 uppercase tracking-wider">{isRTL ? 'مميزاتنا' : 'Our Advantages'}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            {isRTL ? (
              <>{'لماذا '}<span className="gradient-text">{'تختارنا'}</span></>
            ) : (
              <>{'Why '}<span className="gradient-text">{'Choose Us'}</span></>
            )}
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
            {dict.whyUs.subtitle || (isRTL ? 'نلتزم بأعلى معايير الجودة والاحترافية' : 'Committed to the highest standards of quality and professionalism')}
          </p>
        </RevealOnScroll>

        <RevealOnScroll animation="fade-up" stagger staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item: any, i: number) => {
            const Icon = itemIcons[i] || Award;
            const grad = iconGradients[i] || iconGradients[0];
            const accent = accentColors[i] || accentColors[0];
            return (
              <div key={i} className="group tilt-card card-glow-border hover-glow glow-follow card-inner-glow shadow-soft rounded-xl p-5 bg-card relative overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer hover-shine">
                <div className="absolute top-0 inset-x-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: grad }} />
                <span className="absolute top-3 end-3 text-4xl font-black opacity-[0.03] select-none pointer-events-none text-foreground">{String(i + 1).padStart(2, '0')}</span>
                <div className="icon-spin-hover w-11 h-11 rounded-lg flex items-center justify-center text-white shadow-md mb-3" style={{ background: grad }}>
                  <Icon size={20} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1 group-hover:text-electric-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            );
          })}
        </RevealOnScroll>
      </div>
    </section>
  );
}
