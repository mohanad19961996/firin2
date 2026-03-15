'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  SunMedium,
  MoonStar,
  Languages,
  Phone,
  MessageCircle,
  Zap,
  Check,
  ChevronDown,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react';
import type { Locale } from '@/lib/types';

/* ═══════════════════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════════════════ */

interface NavbarProps {
  locale: Locale;
  dict: any;
  config?: any;
}

interface NavItem {
  label: string;
  href: string;
}

/* ═══════════════════════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════════════════════ */

const THEME_KEY = 'ep-theme';
const ACCENT_KEY = 'ep-accent';
const SCROLL_THRESHOLD = 20;
const PHONE_NUMBER = '+966500000000';
const WHATSAPP_NUMBER = '966500000000';

const ACCENT_THEMES = [
  { key: 'royal-purple', swatch: '#8b5cf6' },
  { key: 'electric-blue', swatch: '#3b82f6' },
  { key: 'emerald-energy', swatch: '#10b981' },
  { key: 'sunset-copper', swatch: '#f97316' },
  { key: 'crimson-spark', swatch: '#ef4444' },
  { key: 'desert-sand', swatch: '#f59e0b' },
  { key: 'monochrome', swatch: '#64748b' },
] as const;

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

export function Navbar({ locale, dict, config }: NavbarProps) {
  const pathname = usePathname();
  const isRTL = locale === 'ar';

  // ─── Derive values from config (with fallbacks) ───
  const cfg = config || {};
  const cfgStyle = cfg.style || {};
  const cfgContact = cfg.contact || {};
  const cfgTheme = cfg.theme || {};
  const cfgCta = cfg.cta || {};
  const cfgLogo = cfg.logo || {};
  const cfgMobile = cfg.mobile || {};

  const phoneNumber = cfgContact.phone || PHONE_NUMBER;
  const whatsappNumber = cfgContact.whatsapp || WHATSAPP_NUMBER;
  const showThemeToggle = cfgTheme.showThemeToggle !== false;
  const showAccentPicker = cfgTheme.showAccentPicker !== false;
  const showProgressBar = cfgStyle.scrollProgressBar !== false;
  const showDashboardLink = cfgStyle.showDashboardLink !== false;
  const showLangSwitcher = cfgStyle.showLanguageSwitcher !== false;
  const navHeight = cfgStyle.height || '4.25rem';
  const ctaVisible = cfgCta.visible !== false;

  // Filter accent themes based on config
  const filteredAccentThemes = cfgTheme.availableAccents
    ? ACCENT_THEMES.filter(t => cfgTheme.availableAccents.includes(t.key))
    : ACCENT_THEMES;

  /* ─── State ──────────────────────────────────────────────────────── */
  const [scrolled, setScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [accentTheme, setAccentTheme] = useState('royal-purple');
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const themeDropdownRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  /* ─── Navigation Items (from config or fallback) ───────────────── */
  const navItems: NavItem[] = cfg.links
    ? cfg.links
        .filter((l: any) => l.visible)
        .sort((a: any, b: any) => a.sortOrder - b.sortOrder)
        .map((l: any) => ({
          label: isRTL ? l.label.ar : l.label.en,
          href: l.href === '/' ? `/${locale}` : `/${locale}${l.href}`,
        }))
    : [
        { label: dict.nav.home, href: `/${locale}` },
        { label: dict.nav.about, href: `/${locale}/about` },
        { label: dict.nav.services, href: `/${locale}/services` },
        { label: dict.nav.projects, href: `/${locale}/projects` },
        { label: dict.nav.articles, href: `/${locale}/blog` },
        { label: dict.nav.contact, href: `/${locale}/contact` },
      ];

  /* ─── Active Link Detection ──────────────────────────────────────── */
  const isActive = useCallback(
    (href: string) => {
      if (href === `/${locale}`) {
        return pathname === `/${locale}` || pathname === `/${locale}/`;
      }
      return pathname.startsWith(href);
    },
    [pathname, locale]
  );

  /* ─── Scroll Handler (rAF-throttled) ───────────────────────────── */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > SCROLL_THRESHOLD);
        if (showProgressBar) {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          setScrollPercent(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [showProgressBar]);

  /* ─── Theme Initialization ───────────────────────────────────────── */
  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    const initial = stored || 'light';
    setTheme(initial);
    applyTheme(initial);

    const storedAccent = localStorage.getItem(ACCENT_KEY) || 'royal-purple';
    setAccentTheme(storedAccent);
    applyAccentTheme(storedAccent);
  }, []);

  /* ─── Theme Application ──────────────────────────────────────────── */
  const applyTheme = (mode: 'light' | 'dark') => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, mode);
  };

  const handleThemeChange = (mode: 'light' | 'dark') => {
    setTheme(mode);
    applyTheme(mode);
  };

  /* ─── Accent Theme Application ────────────────────────────────────── */
  const applyAccentTheme = (themeKey: string) => {
    const root = document.documentElement;
    if (themeKey === 'royal-purple') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeKey);
    }
    localStorage.setItem(ACCENT_KEY, themeKey);
  };

  const handleAccentChange = (themeKey: string) => {
    setAccentTheme(themeKey);
    applyAccentTheme(themeKey);
  };

  /* ─── Body Scroll Lock ───────────────────────────────────────────── */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  /* ─── ESC Key Handler ────────────────────────────────────────────── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileOpen) {
          setMobileOpen(false);
          hamburgerRef.current?.focus();
        }
        if (themeDropdownOpen) {
          setThemeDropdownOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, themeDropdownOpen]);

  /* ─── Close Theme Dropdown on Outside Click ──────────────────────── */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        themeDropdownRef.current &&
        !themeDropdownRef.current.contains(e.target as Node)
      ) {
        setThemeDropdownOpen(false);
      }
    };
    if (themeDropdownOpen) {
      document.addEventListener('mousedown', onClick);
    }
    return () => document.removeEventListener('mousedown', onClick);
  }, [themeDropdownOpen]);

  /* ─── Close Mobile Menu on Route Change ──────────────────────────── */
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  /* ─── Language Switcher Path ─────────────────────────────────────── */
  const targetLocale = locale === 'ar' ? 'en' : 'ar';
  const switchedPath = pathname.replace(`/${locale}`, `/${targetLocale}`);

  /* ═══════════════════════════════════════════════════════════════════
     RENDER HELPERS
     ═══════════════════════════════════════════════════════════════════ */

  /* ─── Logo (with animation) ────────────────────────────────────── */
  const logoLine1 = isRTL
    ? (cfgLogo.textLine1?.ar || 'كهرباء النخبة')
    : (cfgLogo.textLine1?.en || 'Brand');
  const logoLine2 = isRTL
    ? (cfgLogo.textLine2?.ar || 'حلول كهربائية')
    : (cfgLogo.textLine2?.en || 'Electrical Solutions');
  const accentFirst = cfgLogo.accentFirstWord !== false;
  const showLogoIcon = cfgLogo.showIcon !== false;

  const renderLogo = () => {
    const words = logoLine1.split(' ');
    const firstWord = words[0];
    const rest = words.slice(1).join(' ');

    return (
      <Link
        href={`/${locale}`}
        className="flex items-center gap-2.5 group logo-pulse"
        aria-label={dict.siteNameShort}
      >
        {showLogoIcon && (
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 shadow-lg shadow-electric-500/25 group-hover:shadow-electric-500/50 group-hover:scale-105 transition-all duration-300">
            <Zap className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
          </div>
        )}
        <div className="flex flex-col leading-none">
          <span className="text-[1.1rem] font-extrabold tracking-tight text-foreground group-hover:text-electric-500 transition-colors duration-300 gradient-text">
            {accentFirst ? (
              <>
                <span className="text-electric-400">{firstWord}</span>{' '}
                <span>{rest}</span>
              </>
            ) : (
              <span>{logoLine1}</span>
            )}
          </span>
          <span className="text-[0.55rem] font-bold tracking-[0.15em] uppercase mt-0.5 text-foreground">
            {logoLine2}
          </span>
        </div>
      </Link>
    );
  };

  /* ─── Compact Language Switcher ──────────────────────────────────── */
  const renderCompactLangSwitcher = () => (
    <Link
      href={switchedPath}
      className="group/lang flex items-center gap-2 h-9 px-3.5 rounded-lg text-[13px] font-bold transition-all duration-200 text-foreground hover:text-electric-500 bg-electric-500/5 hover:bg-electric-500/15 border border-electric-500/15 hover:border-electric-500/30"
      aria-label={
        locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'
      }
    >
      <Languages className="w-4 h-4" />
      <span>{locale === 'ar' ? 'English' : 'عربي'}</span>
    </Link>
  );

  /* ─── Theme Controls ───────────────────────────────────────────── */
  const currentSwatch = ACCENT_THEMES.find(t => t.key === accentTheme)?.swatch || '#8b5cf6';

  const renderThemeControls = () => (
    <div className="flex items-center gap-1">
      {/* Dark / Light mode toggle */}
      {showThemeToggle && (
        <button
          onClick={() => handleThemeChange(theme === 'dark' ? 'light' : 'dark')}
          className="cursor-pointer flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200 text-foreground hover:text-electric-500 hover:bg-electric-500/10 border border-transparent hover:border-electric-500/15"
          aria-label={theme === 'dark' ? dict.theme.light : dict.theme.dark}
          title={theme === 'dark' ? dict.theme.light : dict.theme.dark}
        >
          {theme === 'dark' ? <SunMedium className="w-[18px] h-[18px]" /> : <MoonStar className="w-[18px] h-[18px]" />}
        </button>
      )}

      {/* Theme color dropdown — opens on hover */}
      {showAccentPicker && (
        <div
          className="relative"
          ref={themeDropdownRef}
          onMouseEnter={() => setThemeDropdownOpen(true)}
          onMouseLeave={() => setThemeDropdownOpen(false)}
        >
          <button
            onClick={() => setThemeDropdownOpen((prev) => !prev)}
            className="flex items-center gap-1.5 h-9 px-2.5 rounded-lg transition-all duration-200 hover:bg-electric-500/10 border border-transparent hover:border-electric-500/15"
            aria-expanded={themeDropdownOpen}
            aria-haspopup="true"
            aria-label={dict.theme.accentColor}
          >
            <Sparkles className="w-4 h-4 text-foreground" />
            <span
              className="w-4 h-4 rounded-full border-2 border-background shadow-sm"
              style={{ backgroundColor: currentSwatch }}
            />
            <ChevronDown
              className={`w-3 h-3 text-foreground transition-transform duration-200 ${themeDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown wrapper — pt-2 acts as invisible hover bridge */}
          <div
            className="absolute top-full end-0 z-50 w-56 pt-2 transition-all duration-200"
            style={{
              opacity: themeDropdownOpen ? 1 : 0,
              transform: themeDropdownOpen ? 'translateY(0)' : 'translateY(4px)',
              pointerEvents: themeDropdownOpen ? 'auto' : 'none',
            }}
          >
          <div className="py-2.5 px-2 rounded-xl border border-border/60 bg-background backdrop-blur-2xl shadow-xl animate-fade-in-up">
            {/* Panel title */}
            <div className="px-2.5 pb-2 mb-1.5 border-b border-border/30">
              <span className="text-[11px] font-bold text-foreground uppercase tracking-widest">{dict.theme.accentColor}</span>
            </div>

            {/* Theme list */}
            <div className="space-y-0.5">
            {filteredAccentThemes.map((t) => {
              const isSelected = accentTheme === t.key;
              return (
              <button
                key={t.key}
                onClick={() => handleAccentChange(t.key)}
                className={`cursor-pointer flex items-center gap-3 w-full px-2.5 py-2 rounded-lg text-start transition-all duration-150 ${
                  isSelected
                    ? 'bg-electric-500/10'
                    : 'hover:bg-muted/50'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex-shrink-0 transition-transform duration-200 ${isSelected ? 'scale-110' : ''}`}
                  style={{ backgroundColor: t.swatch }}
                />
                <span className={`text-[13px] flex-1 ${
                  isSelected ? 'text-foreground font-semibold' : 'text-foreground font-medium'
                }`}>
                  {dict.theme.themes?.[t.key] || t.key}
                </span>
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-electric-500 flex-shrink-0" strokeWidth={2.5} />
                )}
              </button>
              );
            })}
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );

  /* ─── CTA Button ─────────────────────────────────────────────────── */
  const ctaLabel = cfgCta.label
    ? (isRTL ? cfgCta.label.ar : cfgCta.label.en) || dict.nav.getQuote
    : dict.nav.getQuote;
  const ctaHref = cfgCta.href ? `/${locale}${cfgCta.href}` : `/${locale}/quote`;
  const ctaStyleType = cfgCta.style || 'gradient';

  const ctaStyleClasses = ctaStyleType === 'solid'
    ? 'text-white bg-electric-500 hover:bg-electric-600 shadow-md shadow-electric-500/20'
    : ctaStyleType === 'outline'
    ? 'text-electric-500 border-2 border-electric-500 hover:bg-electric-500/10'
    : 'text-white bg-gradient-to-r from-electric-500 to-electric-600 hover:from-electric-400 hover:to-electric-500 shadow-md shadow-electric-500/20 hover:shadow-electric-500/30';

  const renderCTA = () => (
    <Link
      href={ctaHref}
      className={`shine-effect btn-press btn-glow-hover relative inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide active:scale-[0.97] transition-all duration-200 ${ctaStyleClasses}`}
    >
      <Zap className="w-3.5 h-3.5" />
      <span>{ctaLabel}</span>
    </Link>
  );

  /* ═══════════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════════ */

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-card bg-[color-mix(in_srgb,rgb(var(--el-50))_60%,white_40%)] dark:bg-[color-mix(in_srgb,rgb(var(--el-950))_60%,hsl(222,47%,8%)_40%)] backdrop-blur-2xl border-b border-[rgb(var(--el-500)/0.15)] shadow-lg shadow-black/5 shadow-soft'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="container-premium" aria-label="Main navigation">
          <div className="relative flex items-center justify-between" style={{ height: navHeight }}>

            {/* ─── START: Logo + Compact Language Switcher ──────── */}
            <div className="flex items-center gap-3">
              {renderLogo()}
              {showLangSwitcher && (
              <div className="hidden lg:block">
                {renderCompactLangSwitcher()}
              </div>
            )}
            </div>

            {/* ─── CENTER: Desktop Navigation Links ────────────── */}
            <ul className="hidden lg:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`nav-link-hover cursor-pointer relative px-3 py-1.5 rounded-lg text-[13px] font-bold uppercase tracking-wide transition-all duration-200 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'text-electric-500'
                          : 'text-foreground hover:text-electric-500'
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-electric-400 to-electric-600" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* ─── END: Theme + CTA + Dashboard + Hamburger ── */}
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center gap-2">
                {(showThemeToggle || showAccentPicker) && renderThemeControls()}
                {showDashboardLink && (
                  <a
                    href="/dashboard"
                    className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200 text-foreground hover:text-electric-500 hover:bg-electric-500/10 border border-transparent hover:border-electric-500/15"
                    title="Dashboard"
                  >
                    <LayoutDashboard className="w-[18px] h-[18px]" />
                  </a>
                )}
                {ctaVisible && renderCTA()}
              </div>

              {/* Mobile Hamburger */}
              <button
                ref={hamburgerRef}
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`cursor-pointer lg:hidden relative flex items-center justify-center w-9 h-9 rounded-lg transition-colors duration-200 ${
                  'hover:bg-muted/60'
                }`}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? dict.common.close : 'Menu'}
              >
                <div className="relative w-5 h-4 flex flex-col justify-between">
                  <span
                    className={`block h-[2px] w-full rounded-full transition-all duration-300 origin-center ${
                      'bg-foreground'
                    } ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`}
                  />
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-300 ${
                      'bg-foreground'
                    } ${mobileOpen ? 'w-0 opacity-0' : 'w-3/4 opacity-100'}`}
                  />
                  <span
                    className={`block h-[2px] w-full rounded-full transition-all duration-300 origin-center ${
                      'bg-foreground'
                    } ${mobileOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
                  />
                </div>
              </button>
            </div>

          </div>
        </nav>

        {/* ─── Scroll Progress Bar ──────────────────────────────── */}
        {showProgressBar && (
          <div className="scroll-progress-track">
            <div
              className="scroll-progress-bar"
              style={{ transform: `scaleX(${scrollPercent / 100})` }}
            />
          </div>
        )}
      </header>

      {/* ═══════════════════════════════════════════════════════════════
         MOBILE MENU — CSS transitions
         ═══════════════════════════════════════════════════════════════ */}

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-xl lg:hidden transition-opacity duration-400 ease-out ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        className={`fixed top-0 bottom-0 z-50 w-[85vw] max-w-[380px] bg-background/95 backdrop-blur-2xl border-border/50 shadow-2xl lg:hidden overflow-y-auto ${
          isRTL
            ? `start-0 border-e ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`
            : `end-0 border-s ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`
        }`}
        style={{
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="flex flex-col min-h-full">
          {/* ─── Gradient Accent Line ───────────────────────── */}
          <div className="h-1 bg-gradient-to-r from-electric-500 via-electric-400 to-electric-600" />
          {/* ─── Mobile Header ─────────────────────────────── */}
          <div className="flex items-center justify-between px-5 border-b border-border/40" style={{ height: navHeight }}>
            {renderLogo()}
            <button
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-muted/60 transition-colors"
              aria-label={dict.common.close}
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* ─── Mobile Nav Links ───────────────────────────── */}
          <div className="flex-1 px-5 pt-5 pb-4">
            <ul className="space-y-1">
              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li
                    key={item.href}
                    style={{
                      opacity: mobileOpen ? 1 : 0,
                      transform: mobileOpen ? 'none' : `translateX(${isRTL ? '-20px' : '20px'})`,
                      transition: `opacity 0.3s ease ${0.05 + idx * 0.04}s, transform 0.3s ease ${0.05 + idx * 0.04}s`,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[0.95rem] font-medium transition-all duration-200 ${
                        active
                          ? 'text-electric-500 bg-electric-500/10'
                          : 'text-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-electric-500 flex-shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* ─── Mobile Theme + Lang Row ──────────────────── */}
            {(cfgMobile.showThemeControls !== false || cfgMobile.showLanguageSwitcher !== false) && (
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border/40">
                {cfgMobile.showThemeControls !== false && (
                  <div className="flex flex-1 gap-1 p-1 rounded-xl bg-muted/40 border border-border/30">
                    <button
                      onClick={() => handleThemeChange('light')}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        theme === 'light'
                          ? 'bg-background text-electric-500 shadow-sm'
                          : 'text-foreground'
                      }`}
                      aria-pressed={theme === 'light'}
                    >
                      <SunMedium className="w-4 h-4" />
                      <span>{dict.theme.light}</span>
                    </button>
                    <button
                      onClick={() => handleThemeChange('dark')}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        theme === 'dark'
                          ? 'bg-background text-electric-500 shadow-sm'
                          : 'text-foreground'
                      }`}
                      aria-pressed={theme === 'dark'}
                    >
                      <MoonStar className="w-4 h-4" />
                      <span>{dict.theme.dark}</span>
                    </button>
                  </div>
                )}

                {cfgMobile.showLanguageSwitcher !== false && (
                  <Link
                    href={switchedPath}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-electric-500/15 bg-electric-500/5 hover:bg-electric-500/10 transition-all duration-200 text-sm font-bold text-foreground hover:text-electric-500 whitespace-nowrap"
                    aria-label={
                      locale === 'ar'
                        ? 'Switch to English'
                        : 'التبديل إلى العربية'
                    }
                  >
                    <Languages className="w-4 h-4" />
                    <span>{dict.lang.switchTo}</span>
                  </Link>
                )}
              </div>
            )}

            {/* ─── Mobile Accent Color Swatches ──────────── */}
            {cfgMobile.showAccentSwatches !== false && (
              <div className="mt-5 pt-5 border-t border-border/40">
                <p className="text-[11px] font-bold text-foreground uppercase tracking-widest mb-3 px-1">
                  {dict.theme.accentColor}
                </p>
                <div className="flex items-center gap-2.5 px-1 mb-2">
                  {filteredAccentThemes.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => handleAccentChange(t.key)}
                      aria-label={dict.theme.themes?.[t.key] || t.key}
                    >
                      <span
                        className={`block w-8 h-8 rounded-full transition-all duration-200 ${
                          accentTheme === t.key
                            ? 'ring-2 ring-electric-500 ring-offset-2 ring-offset-background scale-110'
                            : 'hover:scale-110 opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: t.swatch }}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-xs font-semibold text-electric-500 px-1">
                  {dict.theme.themes?.[accentTheme] || accentTheme}
                </p>
              </div>
            )}
          </div>

          {/* ─── Mobile CTA Buttons ─────────────────────────── */}
          <div className="px-5 pb-6 space-y-3">
            {cfgMobile.showCta !== false && ctaVisible && (
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className={`shine-effect flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold active:scale-[0.98] transition-all duration-200 ${
                  ctaStyleType === 'solid'
                    ? 'text-white bg-electric-500 hover:bg-electric-600 shadow-lg shadow-electric-500/20'
                    : ctaStyleType === 'outline'
                    ? 'text-electric-500 border-2 border-electric-500 hover:bg-electric-500/10'
                    : 'text-white bg-gradient-to-r from-electric-500 to-electric-700 shadow-lg shadow-electric-500/20 hover:shadow-electric-500/30'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>{ctaLabel}</span>
              </Link>
            )}

            {cfgMobile.showContactButtons !== false && (
              <div className="flex gap-3">
                {cfgContact.showPhoneButton !== false && (
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border border-border/60 bg-background hover:bg-muted/50 text-foreground hover:text-foreground transition-all duration-200"
                    aria-label={dict.nav.callNow}
                  >
                    <Phone className="w-4 h-4" />
                    <span>{dict.nav.callNow}</span>
                  </a>
                )}
                {cfgContact.showWhatsappButton !== false && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20 transition-all duration-200"
                    aria-label={dict.nav.whatsapp}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{dict.nav.whatsapp}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from going behind the fixed navbar */}
      <div style={{ height: navHeight }} aria-hidden="true" />
    </>
  );
}
