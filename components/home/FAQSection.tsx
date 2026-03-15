'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale, FAQ } from '@/lib/types';

interface FAQSectionProps {
  locale: Locale;
  dict: any;
  faqs: FAQ[];
}

export function FAQSection({ locale, dict, faqs }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isRTL = locale === 'ar';
  const visible = faqs.filter(f => f.visible).slice(0, 6);

  return (
    <section className="py-10 lg:py-14 relative overflow-hidden grain" id="faq">
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute -top-[10%] end-[-5%] w-[250px] h-[250px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />

      <div className="container-premium relative z-10">
        <RevealOnScroll className="text-center mb-8">
          <span className="badge-glow mb-3">
            <HelpCircle size={12} />
            {isRTL ? 'أسئلة شائعة' : 'FAQ'}
          </span>
          <h2 className="gradient-text text-2xl sm:text-3xl font-extrabold mb-2">{dict.faq.title}</h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">{dict.faq.subtitle}</p>
        </RevealOnScroll>

        <RevealOnScroll animation="fade-up" stagger staggerDelay={80} className="max-w-3xl mx-auto flex flex-col gap-3">
          {visible.map((faq, i) => {
            const question = isRTL ? faq.question.ar : faq.question.en;
            const answer = isRTL ? faq.answer.ar : faq.answer.en;
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`faq-item border-expand card-inner-glow bg-card rounded-xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-electric-500/40 shadow-soft'
                    : 'border-border/50 hover:border-electric-500/20'
                }`}
              >
                <button
                  className="w-full flex items-center gap-3 p-4 text-start group cursor-pointer"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`number-badge flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black transition-all duration-300 ${
                      isOpen
                        ? 'bg-electric-500 text-white shadow-md shadow-electric-500/25'
                        : 'bg-electric-500/10 text-electric-500'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`flex-1 font-bold text-sm transition-colors duration-200 ${
                      isOpen ? 'text-electric-500' : 'text-foreground group-hover:text-electric-500'
                    }`}
                  >
                    {question}
                  </span>

                  <ChevronDown
                    size={16}
                    className={`flex-shrink-0 transition-transform duration-300 ease-in-out ${
                      isOpen ? 'rotate-180 text-electric-500' : 'text-muted-foreground'
                    }`}
                  />
                </button>

                <div
                  className="accordion-content"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <div
                    className={`px-4 pb-4 ps-[3.5rem] text-muted-foreground leading-relaxed text-sm transition-opacity duration-300 ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {answer}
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
