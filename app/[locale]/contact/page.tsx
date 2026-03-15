import { getDictionary } from '@/lib/i18n';
import { listServices, getSettings, isSectionVisible, getPagesContent } from '@/lib/storage';
import { ContactForm } from '@/components/shared/ContactForm';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Zap,
} from 'lucide-react';
import type { Locale } from '@/lib/types';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const services = listServices().filter((s) => s.visible);
  const settings = getSettings();
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const pc = getPagesContent();
  const contactText = {
    title: pc.contact.title[lang],
    subtitle: pc.contact.subtitle[lang],
    send: pc.contact.send[lang],
    callCta: pc.contact.callCta[lang],
    whatsappCta: pc.contact.whatsappCta[lang],
    emailCta: pc.contact.emailCta[lang],
    businessHours: pc.contact.businessHours[lang],
    address: pc.contact.address[lang],
    emergencyText: pc.contact.emergencyText[lang],
  };

  const address = isRTL ? settings.address.ar : settings.address.en;
  const workingHours = isRTL ? settings.workingHours.ar : settings.workingHours.en;
  const sv = (id: string) => isSectionVisible('contact', id);

  return (
    <>
      {/* ─── Page Header ─── */}
      {sv('header') && (<section className="relative overflow-hidden aurora-bg grain">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
        <div className="absolute top-0 end-0 w-96 h-96 bg-electric-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 start-0 w-96 h-96 bg-electric-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container-premium py-12 lg:py-16 text-center relative z-10">
          <div className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5 bg-electric-500/10 border border-electric-500/20 text-electric-600 dark:text-electric-400">
            <Mail size={13} />
            {contactText.title}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-4 max-w-3xl mx-auto tracking-tight gradient-text">
            {contactText.title}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {contactText.subtitle}
          </p>
        </div>
      </section>)}

      {/* ─── Quick Action Cards ─── */}
      {sv('quickActions') && (<section className="py-8">
        <div className="container-premium">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href={`tel:${settings.phone}`} className="cursor-pointer hover-shine card-premium tilt-card card-glow-border shadow-soft group p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
              <div className="icon-spin-hover w-10 h-10 rounded-xl bg-electric-500/10 flex items-center justify-center text-electric-500 mx-auto mb-3 group-hover:bg-electric-500 group-hover:text-white transition-all duration-300">
                <Phone size={20} />
              </div>
              <span className="font-bold text-foreground text-sm block mb-0.5">{contactText.callCta}</span>
              <span dir="ltr" className="text-xs text-foreground/70">{settings.phone}</span>
            </a>

            <a href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover-shine card-premium tilt-card card-glow-border shadow-soft group p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
              <div className="icon-spin-hover w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto mb-3 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                <MessageCircle size={20} />
              </div>
              <span className="font-bold text-foreground text-sm block mb-0.5">{contactText.whatsappCta}</span>
              <span dir="ltr" className="text-xs text-foreground/70">{settings.whatsapp}</span>
            </a>

            <a href={`mailto:${settings.email}`} className="cursor-pointer hover-shine card-premium tilt-card card-glow-border shadow-soft group p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
              <div className="icon-spin-hover w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mx-auto mb-3 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                <Mail size={20} />
              </div>
              <span className="font-bold text-foreground text-sm block mb-0.5">{contactText.emailCta}</span>
              <span dir="ltr" className="text-xs text-foreground/70">{settings.email}</span>
            </a>
          </div>
        </div>
      </section>)}

      {/* ─── Contact Form & Info ─── */}
      {sv('contactForm') && (<section className="py-10 lg:py-14 relative">
        <div className="absolute -top-[10%] end-[-5%] w-[300px] h-[300px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Form Column */}
            <div className="lg:col-span-3">
              <div className="card-premium card-inner-glow shadow-soft-lg overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-electric-400 via-electric-500 to-electric-600" />
                <div className="p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6">
                    {contactText.send}
                  </h2>
                  <ContactForm
                    locale={locale}
                    dict={dict}
                    services={services.map((s) => ({
                      id: s.id,
                      title: s.title,
                    }))}
                  />
                </div>
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-2 space-y-4">
              {/* Business Hours */}
              <div className="cursor-pointer hover-shine card-premium card-glow-border glow-follow p-5 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center text-electric-500 flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{contactText.businessHours}</h3>
                </div>
                <p className="text-xs text-foreground/70 ps-12 leading-relaxed">{workingHours}</p>
              </div>

              {/* Address */}
              <div className="cursor-pointer hover-shine card-premium card-glow-border glow-follow p-5 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center text-electric-500 flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{contactText.address}</h3>
                </div>
                <p className="text-xs text-foreground/70 ps-12 leading-relaxed">{address}</p>
              </div>

              {/* Phone */}
              <div className="cursor-pointer hover-shine card-premium card-glow-border glow-follow p-5 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center text-electric-500 flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{contactText.callCta}</h3>
                </div>
                <a href={`tel:${settings.phone}`} dir="ltr" className="text-xs text-electric-500 ps-12 font-semibold hover:underline">
                  {settings.phone}
                </a>
              </div>

              {/* Email */}
              <div className="cursor-pointer hover-shine card-premium card-glow-border glow-follow p-5 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center text-electric-500 flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{contactText.emailCta}</h3>
                </div>
                <a href={`mailto:${settings.email}`} dir="ltr" className="text-xs text-electric-500 ps-12 font-semibold hover:underline">
                  {settings.email}
                </a>
              </div>

              {/* Map */}
              <div className="card-premium overflow-hidden">
                {settings.mapEmbedUrl ? (
                  <iframe
                    src={settings.mapEmbedUrl}
                    className="w-full h-48 rounded-2xl"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Location Map"
                  />
                ) : (
                  <div className="w-full h-48 bg-muted/50 flex items-center justify-center">
                    <div className="text-center text-foreground/50">
                      <MapPin size={24} className="mx-auto mb-1" />
                      <span className="text-xs">{address}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Emergency */}
              <div className="animated-border shine-effect hover-glow bg-red-600 p-5 text-center text-white rounded-2xl transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Zap size={18} />
                  <span className="text-sm font-bold">
                    {contactText.emergencyText}
                  </span>
                </div>
                <a href={`tel:${settings.phone}`} dir="ltr" className="text-lg font-extrabold hover:text-amber-300 transition-colors">
                  {settings.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>)}
    </>
  );
}
