import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Zap,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { ScrollToTopButton } from '@/components/shared/ScrollToTopButton';
import { getSettings, listServices, getFooter } from '@/lib/storage';
import type { Locale } from '@/lib/types';

interface FooterProps {
  locale: Locale;
  dict: any;
}

const socialIcons = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

export function Footer({ locale, dict }: FooterProps) {
  const settings = getSettings();
  const footerData = getFooter();
  const lang = locale as 'ar' | 'en';
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  // Use dynamic footer data, fallback to dict
  const footer = {
    about: footerData.about[lang] || dict.footer.about,
    quickLinks: footerData.quickLinksTitle[lang] || dict.footer.quickLinks,
    servicesTitle: footerData.servicesTitle[lang] || dict.footer.servicesTitle,
    contactTitle: footerData.contactTitle[lang] || dict.footer.contactTitle,
    rights: footerData.rights[lang] || dict.footer.rights,
    privacy: footerData.privacy[lang] || dict.footer.privacy,
    terms: footerData.terms[lang] || dict.footer.terms,
  };

  const quickLinks = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.services, href: `/${locale}/services` },
    { label: dict.nav.projects, href: `/${locale}/projects` },
    { label: dict.nav.articles, href: `/${locale}/articles` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  const services = listServices()
    .filter((s) => s.visible)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 6);

  const serviceNames = services.map((s) => ({
    label: s.title[locale],
    href: `/${locale}/services/${s.slug}`,
  }));

  const visibleSocials = (
    Object.entries(settings.socialLinks) as [keyof typeof socialIcons, string][]
  ).filter(([, url]) => url && url.trim().length > 0);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/40 dark:bg-[#070920] text-foreground dot-pattern grain relative" role="contentinfo">
      {/* Top accent line */}
      <div className="gradient-line" />

      {/* Main footer */}
      <div className="container-premium py-8 lg:py-10">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2.5 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500 to-electric-700 shadow-md shadow-electric-500/20">
                <Zap className="h-4.5 w-4.5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-base font-bold gradient-text">
                {settings.businessName[locale]}
              </span>
            </Link>

            <p className="text-xs text-foreground/70 leading-relaxed mb-4 max-w-xs">
              {footer.about}
            </p>

            {visibleSocials.length > 0 && (
              <div className="flex items-center gap-2">
                {visibleSocials.map(([platform, url]) => {
                  const Icon = socialIcons[platform];
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform}
                      className="icon-spin-hover social-hover cursor-pointer flex h-8 w-8 items-center justify-center rounded-lg text-foreground/60 hover:text-electric-500 hover:scale-110 bg-muted/50 dark:bg-white/5 hover:shadow-soft-lg transition-all duration-300 ease-out"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground dark:text-white/90">
              {footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="cursor-pointer text-xs text-foreground/70 hover:text-electric-500 transition-colors underline-draw link-smooth">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground dark:text-white/90">
              {footer.servicesTitle}
            </h3>
            <ul className="space-y-2">
              {serviceNames.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="cursor-pointer text-xs text-foreground/70 hover:text-electric-500 transition-colors duration-300">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground dark:text-white/90">
              {footer.contactTitle}
            </h3>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${settings.phone}`} className="cursor-pointer flex items-start gap-2 text-xs text-foreground/70 hover:text-electric-500 transition-colors">
                  <Phone className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                  <span dir="ltr">{settings.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="cursor-pointer flex items-start gap-2 text-xs text-foreground/70 hover:text-electric-500 transition-colors">
                  <Mail className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs text-foreground/70">
                <MapPin className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                <span>{settings.address[locale]}</span>
              </li>
              <li className="flex items-start gap-2 text-xs text-foreground/70">
                <Clock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                <span>{settings.workingHours[locale]}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-electric-500/10">
        <div className="container-premium py-3">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <p className="text-[11px] text-foreground/60">
              &copy; {currentYear} {settings.businessName[locale]}. {footer.rights}.
            </p>
            <div className="flex items-center gap-4">
              <Link href={`/${locale}/privacy`} className="cursor-pointer text-[11px] text-foreground/60 hover:text-foreground transition-colors">
                {footer.privacy}
              </Link>
              <span className="h-3 w-px bg-border/50" />
              <Link href={`/${locale}/terms`} className="cursor-pointer text-[11px] text-foreground/60 hover:text-foreground transition-colors">
                {footer.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <ScrollToTopButton label={dict.common.scrollToTop} />
    </footer>
  );
}
