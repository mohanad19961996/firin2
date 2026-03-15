import { getDictionary } from '@/lib/i18n';
import { isSectionVisible, getAbout } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';
import {
  Shield,
  Target,
  Eye,
  Heart,
  Sparkles,
  Zap,
  ArrowRight,
  ArrowLeft,
  Award,
  CheckCircle2,
  Users,
  Clock,
  BadgeCheck,
  Lightbulb,
  Search,
  FileText,
  Wrench,
  ClipboardCheck,
  Home,
  Building2,
  Briefcase,
  Store,
  Settings,
  Factory,
  Phone,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Locale } from '@/lib/types';

const valueIcons = [Shield, Award, Eye, BadgeCheck, Lightbulb, Heart];
const whyIcons = [Wrench, Shield, Target, Clock, CheckCircle2];
const processIcons = [Search, FileText, Wrench, ClipboardCheck];
const sectorIcons = [Home, Building2, Briefcase, Store, Settings, Factory];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const lang = locale as 'ar' | 'en';

  const raw = getAbout();
  const about = {
    heroEyebrow: raw.heroEyebrow[lang],
    heroHeadline: raw.heroHeadline[lang],
    heroSubheadline: raw.heroSubheadline[lang],
    heroCta1: raw.heroCta1[lang],
    heroCta2: raw.heroCta2[lang],
    heroTrust: raw.heroTrust[lang],
    heroImage: raw.heroImage,
    heroFloatingStatValue: raw.heroFloatingStatValue[lang],
    heroFloatingStatLabel: raw.heroFloatingStatLabel[lang],
    whoWeAre: raw.whoWeAre[lang],
    whoWeAreText: raw.whoWeAreText[lang],
    mission: raw.mission[lang],
    missionText: raw.missionText[lang],
    vision: raw.vision[lang],
    visionText: raw.visionText[lang],
    values: raw.values[lang],
    valuesItems: (raw.valuesItems || []).map((v: any) => ({ title: v.title[lang], description: (v.text || v.description)?.[lang] || '' })),
    whyChooseTitle: raw.whyChooseTitle[lang],
    whyChooseItems: (raw.whyChooseItems || []).map((v: any) => ({ title: v.title[lang], description: (v.text || v.description)?.[lang] || '' })),
    statsTitle: raw.statsTitle[lang],
    stats: (raw.stats || []).map((s: any) => ({ value: s.value, label: s.label[lang] })),
    sectorsTitle: raw.sectorsTitle[lang],
    sectors: (raw.sectors || []).map((s: any) => s.title?.[lang] || s[lang] || ''),
    processTitle: raw.processTitle[lang],
    processSteps: (raw.processSteps || []).map((s: any) => ({ title: s.title[lang], description: (s.text || s.description)?.[lang] || '' })),
    ctaTitle: raw.ctaTitle[lang],
    ctaText: raw.ctaText[lang],
    ctaBtn1: raw.ctaBtn1[lang],
    ctaBtn2: raw.ctaBtn2[lang],
  };
  const sv = (sectionId: string) => isSectionVisible('about', sectionId);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════════════════════════ */}
      {sv('hero') && (<section className="relative overflow-hidden aurora-bg grain">
        {/* Layered background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/40" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgb(var(--el-500) / 0.5) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--el-500) / 0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />
        {/* Soft radial glow */}
        <div className="absolute top-0 end-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-electric-500/[0.06] to-transparent blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-electric-500/[0.04] to-transparent blur-[80px] pointer-events-none" />

        <div className="container-premium relative z-10 pt-14 pb-10 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text column */}
            <div className={isRTL ? 'lg:order-2' : ''}>
              <RevealOnScroll>
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-500/10 border border-electric-500/20 mb-6">
                  <Zap size={14} className="text-electric-500" />
                  <span className="text-xs font-bold tracking-wide text-electric-600 dark:text-electric-400 uppercase">
                    {about.heroEyebrow}
                  </span>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.1}>
                <h1 className="text-[clamp(1.6rem,4vw,2.75rem)] font-extrabold text-foreground leading-[1.15] tracking-tight mb-5">
                  {about.heroHeadline}
                </h1>
              </RevealOnScroll>

              <RevealOnScroll delay={0.2}>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                  {about.heroSubheadline}
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={0.3}>
                <div className="flex flex-wrap items-center gap-3 mb-10">
                  <Link
                    href={`/${locale}/quote`}
                    className="btn-press group shine-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-electric-500 to-electric-600 shadow-lg shadow-electric-500/20 hover:shadow-electric-500/35 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Zap size={15} />
                    {about.heroCta1}
                    <Arrow size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                  <Link
                    href={`/${locale}/contact`}
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-foreground border border-border hover:border-electric-500/30 hover:bg-electric-500/5 transition-all duration-200"
                  >
                    <Phone size={14} />
                    {about.heroCta2}
                  </Link>
                </div>
              </RevealOnScroll>

              {/* Trust strip */}
              <RevealOnScroll delay={0.4}>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {(about.heroTrust as string[]).map((item: string, i: number) => (
                    <span key={i} className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-electric-500/10">
                        <CheckCircle2 size={11} className="text-electric-500" />
                      </span>
                      {item}
                    </span>
                  ))}
                </div>
              </RevealOnScroll>
            </div>

            {/* Image column */}
            <RevealOnScroll animation={isRTL ? 'fade-left' : 'fade-right'} className={isRTL ? 'lg:order-1' : ''}>
              <div className="relative">
                {/* Main image */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-soft-lg">
                  <Image
                    src={about.heroImage}
                    alt={isRTL ? 'About image' : 'About image'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>

                {/* Floating accent card */}
                <div className="absolute -bottom-4 -start-4 sm:-start-6 z-20 flex items-center gap-3 px-5 py-3 rounded-xl bg-card/95 backdrop-blur-md shadow-soft border border-border/50 float-gentle">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-electric-500 text-white shadow-md shadow-electric-500/25">
                    <Award size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-foreground">{about.heroFloatingStatValue}</p>
                    <p className="text-[10px] text-muted-foreground font-medium">{about.heroFloatingStatLabel}</p>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute -top-2 -end-2 w-20 h-20 rounded-2xl border-2 border-electric-500/20 pointer-events-none" />
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Bottom separator */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — COMPANY OVERVIEW
          ═══════════════════════════════════════════════════════════ */}
      {sv('companyOverview') && (<section className="py-10 lg:py-12 relative">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto">
            <RevealOnScroll className="text-center">
              <span className="badge-glow mb-5">
                <Building2 size={13} />
                {about.whoWeAre}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-8 leading-snug">
                <span className="gradient-text">{about.whoWeAre}</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={0.15}>
              <div className="card-glow-border card-inner-glow relative rounded-2xl bg-card border border-border/60 p-8 sm:p-10 hover:border-electric-500/20 transition-all duration-300">
                {/* Decorative start-side accent border */}
                <div className="absolute top-6 bottom-6 start-0 w-1 rounded-full bg-gradient-to-b from-electric-500 via-electric-400 to-transparent" />
                <p className="text-base sm:text-lg text-muted-foreground leading-[1.9] ps-6 sm:ps-8">
                  {about.whoWeAreText}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3 — MISSION & VISION
          ═══════════════════════════════════════════════════════════ */}
      {sv('missionVision') && (<section className="py-10 lg:py-12 bg-muted/30 relative overflow-hidden grain">
        {/* Soft ambient glow */}
        <div className="absolute top-1/2 start-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-electric-500/[0.04] blur-[100px] pointer-events-none" />

        <div className="container-premium relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mission */}
            <RevealOnScroll animation={isRTL ? 'fade-right' : 'fade-left'}>
              <div className="card-glow-border card-inner-glow relative rounded-2xl bg-card border border-border/60 p-8 sm:p-10 h-full group hover:border-electric-500/25 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                {/* Top accent line on hover */}
                <div className="absolute top-0 start-8 end-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-electric-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="icon-spin-hover flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-electric-600 text-white shadow-md shadow-electric-500/20">
                    <Target size={22} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">{about.mission}</h3>
                </div>
                <p className="text-muted-foreground leading-[1.85] text-[15px]">
                  {about.missionText}
                </p>
              </div>
            </RevealOnScroll>

            {/* Vision */}
            <RevealOnScroll animation={isRTL ? 'fade-left' : 'fade-right'}>
              <div className="card-glow-border card-inner-glow relative rounded-2xl bg-card border border-border/60 p-8 sm:p-10 h-full group hover:border-electric-500/25 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <div className="absolute top-0 start-8 end-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-electric-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="icon-spin-hover flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20">
                    <Eye size={22} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">{about.vision}</h3>
                </div>
                <p className="text-muted-foreground leading-[1.85] text-[15px]">
                  {about.visionText}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4 — CORE VALUES
          ═══════════════════════════════════════════════════════════ */}
      {sv('coreValues') && (<section className="py-10 lg:py-12 relative">
        <div className="container-premium">
          <RevealOnScroll className="text-center mb-12">
            <span className="badge-glow mb-4">
              <Heart size={13} />
              {about.values}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              <span className="gradient-text">{about.values}</span>
            </h2>
          </RevealOnScroll>

          <div className="stagger-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {about.valuesItems.map((item: any, i: number) => {
              const Icon = valueIcons[i] || Shield;
              return (
                <RevealOnScroll key={i} delay={i * 0.08}>
                  <div className="tilt-card card-inner-glow group relative rounded-2xl bg-card border border-border/60 p-7 h-full hover:border-electric-500/25 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                    {/* Number watermark */}
                    <span className="absolute top-4 end-5 text-6xl font-black opacity-[0.03] select-none leading-none pointer-events-none text-foreground">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="relative z-10">
                      <div className="icon-spin-hover flex items-center justify-center w-11 h-11 rounded-xl bg-electric-500/10 text-electric-500 mb-5 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/25 transition-all duration-300">
                        <Icon size={20} />
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5 — WHY CHOOSE US
          ═══════════════════════════════════════════════════════════ */}
      {sv('whyChooseUs') && (<section className="py-10 lg:py-12 bg-muted/30 relative overflow-hidden aurora-bg">
        <div className="absolute end-0 top-0 w-[350px] h-[350px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />

        <div className="container-premium relative z-10">
          <RevealOnScroll className="text-center mb-12">
            <span className="badge-glow mb-4">
              <Sparkles size={13} />
              {isRTL ? 'مميزاتنا' : 'Our Advantages'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              <span className="gradient-text">{about.whyChooseTitle}</span>
            </h2>
          </RevealOnScroll>

          <div className="stagger-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(about.whyChooseItems as any[]).map((item: any, i: number) => {
              const Icon = whyIcons[i] || CheckCircle2;
              return (
                <RevealOnScroll key={i} delay={i * 0.08} className={i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <div className="group card-inner-glow relative rounded-2xl bg-card border border-border/60 p-7 h-full hover:border-electric-500/25 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="icon-spin-hover flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-electric-500/10 text-electric-500 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/25 transition-all duration-300">
                        <Icon size={20} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 6 — TRUST METRICS
          ═══════════════════════════════════════════════════════════ */}
      {sv('trustMetrics') && (<section className="py-10 lg:py-12 relative overflow-hidden">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        <div className="container-premium relative z-10">
          <RevealOnScroll className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              <span className="gradient-text">{about.statsTitle}</span>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {(about.stats as any[]).map((stat: any, i: number) => {
              const statIcons = [Award, Clock, Users, Zap];
              const Icon = statIcons[i] || Zap;
              return (
                <RevealOnScroll key={i} delay={i * 0.1}>
                  <div className="stat-card animated-border card-inner-glow group relative rounded-2xl bg-card border border-border/60 p-6 sm:p-8 text-center h-full hover:border-electric-500/25 hover:shadow-soft transition-all duration-300">
                    {/* Top accent on hover */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] rounded-full bg-electric-500 opacity-0 group-hover:opacity-100 group-hover:w-20 transition-all duration-300" />
                    <div className="icon-spin-hover flex items-center justify-center w-12 h-12 rounded-xl bg-electric-500/10 text-electric-500 mx-auto mb-4 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/25 transition-all duration-300">
                      <Icon size={22} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-foreground mb-2 tracking-tight stat-number">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground font-semibold">
                      {stat.label}
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 7 — SECTORS WE SERVE
          ═══════════════════════════════════════════════════════════ */}
      {sv('sectors') && (<section className="py-10 lg:py-12 bg-muted/30 relative grain">
        <div className="container-premium">
          <RevealOnScroll className="text-center mb-10">
            <span className="badge-glow mb-4">
              <Building2 size={13} />
              {isRTL ? 'قطاعاتنا' : 'Our Sectors'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              <span className="gradient-text">{about.sectorsTitle}</span>
            </h2>
          </RevealOnScroll>

          <div className="stagger-in grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {(about.sectors as string[]).map((sector: string, i: number) => {
              const Icon = sectorIcons[i] || Building2;
              return (
                <RevealOnScroll key={i} delay={i * 0.06}>
                  <div className="group glow-follow shadow-soft card-inner-glow relative rounded-2xl bg-card border border-border/60 p-5 sm:p-6 text-center h-full hover:border-electric-500/25 hover:-translate-y-1.5 hover:shadow-soft-lg transition-all duration-300">
                    <div className="icon-spin-hover flex items-center justify-center w-12 h-12 rounded-xl bg-electric-500/10 text-electric-500 mx-auto mb-3 group-hover:bg-electric-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-electric-500/20 transition-all duration-300">
                      <Icon size={22} />
                    </div>
                    <p className="text-sm font-bold text-foreground leading-snug">{sector}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 8 — WORK PROCESS
          ═══════════════════════════════════════════════════════════ */}
      {sv('workProcess') && (<section className="py-10 lg:py-12 relative">
        <div className="container-premium">
          <RevealOnScroll className="text-center mb-12">
            <span className="badge-glow mb-4">
              <Settings size={13} />
              {isRTL ? 'منهجية العمل' : 'Our Process'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              <span className="gradient-text">{about.processTitle}</span>
            </h2>
          </RevealOnScroll>

          {/* Process timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Connecting vertical line with glow */}
            <div className="hidden md:block absolute start-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-electric-500/30 via-electric-500/15 to-transparent" />
            <div className="hidden md:block absolute start-5 top-0 bottom-0 w-[6px] bg-gradient-to-b from-electric-500/10 via-electric-500/5 to-transparent blur-[3px] pointer-events-none" />

            <div className="space-y-4">
              {(about.processSteps as any[]).map((step: any, i: number) => {
                const Icon = processIcons[i] || Wrench;
                return (
                  <RevealOnScroll key={i} delay={i * 0.12}>
                    <div className="group relative flex items-start gap-5 md:gap-8">
                      {/* Step circle */}
                      <div className="relative z-10 flex-shrink-0">
                        <div className="icon-spin-hover flex items-center justify-center w-12 h-12 rounded-xl bg-electric-500 text-white shadow-lg shadow-electric-500/20 group-hover:shadow-electric-500/35 transition-shadow duration-300">
                          <Icon size={20} />
                        </div>
                        <span className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-card border-2 border-electric-500 text-electric-500 text-[9px] font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 rounded-2xl bg-card border border-border/60 p-5 sm:p-6 card-inner-glow hover-glow group-hover:border-electric-500/20 group-hover:shadow-soft transition-all duration-300">
                        <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>)}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 9 — FINAL CTA
          ═══════════════════════════════════════════════════════════ */}
      {sv('finalCta') && (<section className="py-14 lg:py-18">
        <div className="container-premium">
          <RevealOnScroll>
            <div className="relative rounded-3xl overflow-hidden">
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-electric-600 via-electric-700 to-electric-800" />
              <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }} />
              {/* Soft glow */}
              <div className="absolute top-0 end-0 w-[300px] h-[300px] rounded-full bg-white/[0.06] blur-[60px] pointer-events-none" />

              <div className="relative z-10 px-8 py-10 sm:px-14 sm:py-12 lg:px-20 lg:py-14 text-center">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight leading-snug">
                  {about.ctaTitle}
                </h2>
                <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                  {about.ctaText}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href={`/${locale}/quote`}
                    className="btn-press group shine-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-electric-700 font-bold text-sm shadow-lg hover:bg-white/95 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Zap size={15} />
                    {about.ctaBtn1}
                    <Arrow size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                  <Link
                    href={`/${locale}/contact`}
                    className="shine-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/25 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/40 transition-all duration-200"
                  >
                    <Phone size={14} />
                    {about.ctaBtn2}
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>)}
    </>
  );
}
