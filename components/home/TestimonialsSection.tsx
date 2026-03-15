import { Star, Quote } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale, Testimonial } from '@/lib/types';

interface TestimonialsSectionProps {
  locale: Locale;
  dict: any;
  testimonials: Testimonial[];
}

export function TestimonialsSection({ locale, dict, testimonials }: TestimonialsSectionProps) {
  const isRTL = locale === 'ar';
  const visible = testimonials.filter(t => t.visible);

  return (
    <section className="py-10 relative overflow-hidden grain" id="testimonials">
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute -top-[10%] start-[-5%] w-[250px] h-[250px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />
      <div className="container-premium relative z-10">
        <RevealOnScroll className="text-center mb-8">
          <span className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-4">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-electric-600 dark:text-electric-400 uppercase tracking-wider">{isRTL ? 'آراء العملاء' : 'Testimonials'}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            {dict.testimonials.title.split(' ').map((word: string, i: number, arr: string[]) =>
              i === arr.length - 1 ? (
                <span key={i} className="gradient-text">{word}</span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </h2>
          <p className="text-sm text-muted-foreground">{dict.testimonials.subtitle}</p>
        </RevealOnScroll>

        <RevealOnScroll animation="fade-up" stagger staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {visible.map((t, i) => {
            const name = isRTL ? t.name.ar : t.name.en;
            const role = isRTL ? t.role.ar : t.role.en;
            const text = isRTL ? t.text.ar : t.text.en;
            const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2);

            return (
              <div key={t.id} className="card-inner-glow shadow-soft glow-follow group relative rounded-2xl bg-card border border-border/50 p-6 transition-all duration-500 hover:border-electric-500/25 hover:shadow-[0_12px_40px_-12px_rgb(var(--el-500)/0.12)] cursor-pointer hover-shine">
                  {/* Top accent line */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-electric-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl" />

                  {/* Quote icon */}
                  <div className="mb-4">
                    <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center transition-all duration-400 group-hover:bg-electric-500 group-hover:shadow-md group-hover:shadow-electric-500/20">
                      <Quote size={16} className="text-electric-500 group-hover:text-white transition-colors duration-400" />
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3 transition-all duration-300">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        size={13}
                        className={`transition-all duration-300 ${si < t.rating ? 'fill-amber-400 text-amber-400' : 'text-border'}`}
                        style={{ transitionDelay: `${si * 50}ms` }}
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-sm text-foreground/80 leading-relaxed mb-5 line-clamp-4">
                    &ldquo;{text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-electric-500/20">
                      {initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{name}</div>
                      <div className="text-[11px] text-muted-foreground">{role}</div>
                    </div>
                  </div>
                </div>
            );
          })}
        </RevealOnScroll>
      </div>
    </section>
  );
}
