import { getDictionary } from '@/lib/i18n';
import { listServices, isSectionVisible, getPagesContent } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import Image from 'next/image';
import {
  Home,
  Wrench,
  LayoutGrid,
  Factory,
  Lightbulb,
  BatteryCharging,
  Zap,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';
import type { Locale, Service } from '@/lib/types';

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  wrench: Wrench,
  'layout-grid': LayoutGrid,
  factory: Factory,
  lightbulb: Lightbulb,
  'battery-charging': BatteryCharging,
};

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const services = listServices();
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const pc = getPagesContent();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const visibleServices = services
    .filter((s: Service) => s.visible)
    .sort((a: Service, b: Service) => a.sortOrder - b.sortOrder);

  const sv = (id: string) => isSectionVisible('services', id);

  return (
    <>
      {/* ─── Page Header ─── */}
      {sv('header') && (<section className="relative overflow-hidden border-b border-border/50">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[30%] -start-[10%] w-[400px] h-[400px] rounded-full bg-electric-500/10 blur-[100px]" />
          <div className="absolute -bottom-[20%] -end-[10%] w-[300px] h-[300px] rounded-full bg-electric-400/8 blur-[80px]" />
          <div className="absolute inset-0 grid-pattern opacity-[0.03]" />
        </div>
        <div className="container-premium py-14 lg:py-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5 bg-electric-500/10 border border-electric-500/20 text-electric-600 dark:text-electric-400">
            <Zap size={13} />
            {pc.services.title[lang]}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-4 max-w-3xl mx-auto tracking-tight gradient-text">
            {pc.services.title[lang]}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {pc.services.subtitle[lang]}
          </p>
        </div>
      </section>)}

      {/* ─── Services Grid ─── */}
      {sv('servicesGrid') && (<section className="py-12 lg:py-16">
        <div className="container-premium">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-in">
            {visibleServices.map((service: Service, i: number) => {
              const Icon = iconMap[service.icon] || Wrench;
              const title = isRTL ? service.title.ar : service.title.en;
              const desc = isRTL ? service.description.ar : service.description.en;
              const features = service.features || [];
              const hasImage = service.image && !service.image.startsWith('/images/');

              return (
                <RevealOnScroll key={service.id} delay={i * 0.08}>
                  <div className="cursor-pointer hover-shine hover-border-glow group service-card card-premium rounded-3xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-electric-500/10">
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {hasImage ? (
                        <Image
                          src={service.image}
                          alt={title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-electric-600 via-electric-700 to-electric-900 flex items-center justify-center">
                          <Icon size={56} className="text-white/10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                      {/* Number badge */}
                      <div className="absolute top-4 start-4 z-10 w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500 to-electric-600 text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-electric-500/40 border border-white/20">
                        {String(i + 1).padStart(2, '0')}
                      </div>

                      {/* Icon badge bottom-end */}
                      <div className="absolute bottom-4 end-4 z-10 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center icon-spin-hover">
                        <Icon size={22} className="text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-6">
                      <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2">
                        {title}
                      </h3>

                      <p className="text-foreground/70 text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
                        {desc}
                      </p>

                      {features.length > 0 && (
                        <ul className="space-y-2 mb-5">
                          {features.map((f: any, fi: number) => (
                            <li key={fi} className="flex items-center gap-2 text-xs">
                              <CheckCircle2 size={13} className="text-electric-500 flex-shrink-0" />
                              <span className="text-foreground/80 font-medium">{isRTL ? f.ar : f.en}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <Link
                        href={`/${locale}/quote`}
                        className="btn-glow-hover inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-electric-500 to-electric-600 shadow-lg shadow-electric-500/20 hover:shadow-electric-500/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 shine-effect"
                      >
                        {pc.services.requestService[lang]}
                        <Arrow size={14} />
                      </Link>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>)}

      {/* ─── CTA Banner ─── */}
      {sv('cta') && (<section className="py-12 lg:py-16">
        <div className="container-premium">
          <div className="animated-border rounded-2xl overflow-hidden">
            <div className="relative bg-gradient-to-br from-electric-600 to-electric-800 px-8 py-10 sm:px-12 sm:py-14 text-center">
              {/* Dot pattern overlay */}
              <div className="absolute inset-0 dot-pattern opacity-[0.05] pointer-events-none" />
              {/* Decorative glow orb */}
              <div className="absolute -top-[20%] -end-[5%] w-[250px] h-[250px] rounded-full bg-electric-400/15 blur-[80px] pointer-events-none" />

              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 glow-text">
                  {pc.homepage.cta.title[lang]}
                </h2>
                <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto mb-8">
                  {pc.homepage.cta.text[lang]}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href={`/${locale}/quote`}
                    className="btn-glow-hover shine-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-electric-700 font-bold text-sm shadow-lg shadow-black/10 hover:bg-white/90 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                  >
                    {pc.homepage.cta.primaryBtn[lang]}
                    <Arrow size={15} />
                  </Link>
                  <Link
                    href={`/${locale}/contact`}
                    className="btn-glow-hover inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                  >
                    {pc.homepage.cta.secondaryBtn[lang]}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>)}
    </>
  );
}
