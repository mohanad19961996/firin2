import { ClipboardList, Ruler, Hammer, CheckSquare, Sparkles } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale } from '@/lib/types';

const stepIcons = [ClipboardList, Ruler, Hammer, CheckSquare, Sparkles];

interface ProcessSectionProps {
  locale: Locale;
  dict: any;
}

export function ProcessSection({ locale, dict }: ProcessSectionProps) {
  const steps = dict.process.steps || [];
  const isRTL = locale === 'ar';

  return (
    <section className="py-10 relative overflow-hidden aurora-bg" id="process">
      <div className="absolute -bottom-[10%] start-[-5%] w-[250px] h-[250px] rounded-full bg-electric-500/[0.05] blur-[80px] pointer-events-none" />
      <div className="container-premium relative z-10">
        <RevealOnScroll animation="fade-up" className="text-center mb-8">
          <span className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-4">
            <ClipboardList size={12} className="text-electric-500" />
            <span className="text-electric-600 dark:text-electric-400 uppercase tracking-wider">{isRTL ? 'خطوات العمل' : 'How We Work'}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            {dict.process.title.split(' ').map((word: string, i: number, arr: string[]) =>
              i === arr.length - 1 ? (
                <span key={i} className="gradient-text">{word}</span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </h2>
          <p className="text-sm text-muted-foreground">{dict.process.subtitle}</p>
        </RevealOnScroll>

        {/* Horizontal scrollable timeline */}
        <RevealOnScroll animation="scale-up">
        <div className="bg-card/50 rounded-2xl border border-border/30 py-6 px-4 hover-glow transition-all duration-500">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            <div className="flex items-center justify-center min-w-max gap-0 stagger-in">
              {steps.map((step: any, i: number) => {
                const Icon = stepIcons[i] || Sparkles;
                return (
                  <div key={i} className="flex items-center">
                    {/* Step card */}
                    <div className="group tilt-card bg-card rounded-xl border border-border/50 p-4 w-[160px] text-center flex flex-col items-center gap-2 hover:border-electric-500/30 hover:shadow-md hover:shadow-electric-500/[0.06] transition-all duration-300 cursor-pointer hover-lift hover-shine">
                      <div className="number-badge text-xs">{i + 1}</div>
                      <div className="w-10 h-10 rounded-lg bg-electric-500/10 flex items-center justify-center icon-spin-hover group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/25 transition-all duration-300">
                        <Icon size={20} className="text-electric-500 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-sm font-semibold text-foreground leading-tight group-hover:text-electric-500 transition-colors">
                        {step.title}
                      </h3>
                      {step.description && (
                        <p className="text-[10px] text-muted-foreground leading-snug">{step.description}</p>
                      )}
                    </div>
                    {/* Connecting line (not after last) */}
                    {i < steps.length - 1 && (
                      <div className="gradient-line w-12 mx-1 flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
