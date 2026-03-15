import { getDictionary } from '@/lib/i18n';
import { isSectionVisible, getPagesContent } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { QuoteForm } from '@/components/shared/QuoteForm';
import Image from 'next/image';
import {
  Zap,
  Shield,
  Clock,
  CheckCircle,
  FileText,
  Star,
} from 'lucide-react';
import type { Locale } from '@/lib/types';

export default async function QuotePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const pc = getPagesContent();
  const quoteText = {
    title: pc.quote.title[lang],
    subtitle: pc.quote.subtitle[lang],
    stepText: pc.quote.stepText[lang],
    timeEstimate: pc.quote.timeEstimate[lang],
    requiredNote: pc.quote.requiredNote[lang],
  };
  const sv = (id: string) => isSectionVisible('quote', id);

  const benefits = (pc.quote.benefits || []).map((b: any) => ({ text: b[lang] }));
  const benefitIcons = [CheckCircle, Clock, Shield, FileText];

  return (
    <>
      {/* ─── Page Header ─── */}
      {sv('header') && (<section className="relative overflow-hidden aurora-bg grain border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
        <div className="absolute top-0 end-0 w-96 h-96 bg-electric-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 start-0 w-96 h-96 bg-electric-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container-premium py-10 lg:py-20 text-center relative z-10">
          <div className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5 bg-electric-500/10 border border-electric-500/20 text-electric-600 dark:text-electric-400">
            <Zap size={13} />
            {quoteText.title}
          </div>
          <h1 className="gradient-text text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-4 max-w-3xl mx-auto tracking-tight">
            {quoteText.title}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {quoteText.subtitle}
          </p>
        </div>
      </section>)}

      {/* ─── Trust Indicators — Icon Box Glow Cards ─── */}
      {sv('trustIndicators') && (<section className="relative z-10 py-8 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container-premium">
          <RevealOnScroll>
            <div className="stagger-in grid grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((item: any, i: number) => {
                const Icon = benefitIcons[i] || CheckCircle;
                const trustIcons = [Shield, Star, Clock, CheckCircle];
                const TrustIcon = trustIcons[i] || Shield;
                return (
                  <div
                    key={i}
                    className="cursor-pointer hover-shine card-premium tilt-card card-inner-glow shadow-soft glow-follow group p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]"
                  >
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="icon-box-glow icon-spin-hover mb-3 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-electric-500/40 group-hover:scale-110 transition-all duration-300">
                        <Icon size={22} />
                      </div>
                      <span className="text-sm font-bold text-foreground">
                        {item.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>)}

      {/* ─── Quote Form Section — Premium Container with Accent Bar ─── */}
      {sv('quoteForm') && (<section className="py-10 lg:py-14 relative">
        <div className="absolute -top-[10%] end-[-5%] w-[300px] h-[300px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />
        <div className="container-premium">
          <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
              <div className="card-premium card-glow-border card-inner-glow shadow-soft-lg overflow-hidden">
                {/* Accent top bar */}
                <div className="h-2 bg-gradient-to-r from-electric-400 via-electric-500 to-electric-600" />

                <div className="relative z-10 p-8 sm:p-10">
                  {/* Step indicator with badge-glow */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="badge-glow">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-electric-500 text-white text-xs font-bold">1</span>
                      <span className="text-xs font-bold text-electric-600 dark:text-electric-400">
                        {quoteText.stepText}
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 text-xs text-foreground font-semibold">
                      <Clock size={13} />
                      <span>{quoteText.timeEstimate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-8">
                    <div className="icon-box-glow">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-extrabold text-foreground">
                        {quoteText.title}
                      </h2>
                      <p className="text-sm text-foreground">
                        {quoteText.requiredNote}
                      </p>
                    </div>
                  </div>

                  <QuoteForm locale={locale} dict={dict} />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>)}

      {/* ─── Trust Strip ─── */}
      {sv('trustStrip') && (<section className="py-10 lg:py-14">
        <div className="container-premium">
          <div className="rounded-2xl bg-gradient-to-r from-electric-600 to-electric-700 px-8 py-8 sm:px-12 sm:py-10 text-center shine-effect shadow-soft-lg">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              {pc.quote.trustStrip.title[lang]}
            </h2>
            <p className="text-sm text-white/80 max-w-lg mx-auto mb-5">
              {pc.quote.trustStrip.text[lang]}
            </p>
            <div className="flex items-center justify-center gap-6">
              {(pc.quote.trustStrip.badges || []).map((b: any, i: number) => {
                const badgeIcons = [Shield, Star, Clock];
                const BadgeIcon = badgeIcons[i] || Shield;
                return (
                  <div key={i} className="flex items-center gap-2 text-white/90">
                    <BadgeIcon size={16} />
                    <span className="text-xs font-semibold hidden sm:block">{b[lang]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>)}
    </>
  );
}
