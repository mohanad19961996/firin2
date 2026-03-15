'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Save,
  GripVertical,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Edit3,
  Zap,
  Phone,
  MessageCircle,
  Palette,
  SunMedium,
  MoonStar,
  Menu,
  MousePointer,
  Sparkles,
  Globe,
  LayoutDashboard,
  Type,
  Link as LinkIcon,
  ToggleLeft,
  Smartphone,
  Monitor,
  PanelTop,
} from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  INPUT_CLASS,
  SELECT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_DANGER,
  BTN_ICON,
  LoadingSpinner,
  ToggleSwitch,
} from './ui';

// ─── Types ───────────────────────────────────────────────────────────────────

interface BilingualText { ar: string; en: string; }

interface NavLinkConfig {
  id: string; label: BilingualText; href: string; visible: boolean; sortOrder: number;
}

interface NavbarConfig {
  logo: {
    textLine1: BilingualText; textLine2: BilingualText;
    accentFirstWord: boolean; showIcon: boolean;
  };
  links: NavLinkConfig[];
  cta: {
    visible: boolean; label: BilingualText; href: string; icon: string;
    style: 'gradient' | 'outline' | 'solid';
  };
  theme: {
    showThemeToggle: boolean; showAccentPicker: boolean;
    defaultMode: 'light' | 'dark'; defaultAccent: string; availableAccents: string[];
  };
  contact: {
    phone: string; whatsapp: string;
    showPhoneButton: boolean; showWhatsappButton: boolean;
  };
  mobile: {
    showCta: boolean; showContactButtons: boolean; showThemeControls: boolean;
    showAccentSwatches: boolean; showLanguageSwitcher: boolean;
  };
  style: {
    height: string; backdropBlur: boolean; scrollProgressBar: boolean;
    showDashboardLink: boolean; showLanguageSwitcher: boolean;
    hoverEffect: 'underline' | 'background' | 'glow';
    activeIndicator: 'underline' | 'dot' | 'background';
    borderBottom: boolean;
  };
}

const ACCENT_OPTIONS = [
  { key: 'royal-purple', color: '#8b5cf6', label: 'Royal Purple' },
  { key: 'electric-blue', color: '#3b82f6', label: 'Electric Blue' },
  { key: 'emerald-energy', color: '#10b981', label: 'Emerald Energy' },
  { key: 'sunset-copper', color: '#f97316', label: 'Sunset Copper' },
  { key: 'crimson-spark', color: '#ef4444', label: 'Crimson Spark' },
  { key: 'desert-sand', color: '#f59e0b', label: 'Desert Sand' },
  { key: 'monochrome', color: '#64748b', label: 'Monochrome' },
];

const DEFAULT_CONFIG: NavbarConfig = {
  logo: { textLine1: { ar: '', en: '' }, textLine2: { ar: '', en: '' }, accentFirstWord: true, showIcon: true },
  links: [],
  cta: { visible: true, label: { ar: '', en: '' }, href: '/quote', icon: 'Zap', style: 'gradient' },
  theme: { showThemeToggle: true, showAccentPicker: true, defaultMode: 'light', defaultAccent: 'royal-purple', availableAccents: ACCENT_OPTIONS.map(a => a.key) },
  contact: { phone: '', whatsapp: '', showPhoneButton: true, showWhatsappButton: true },
  mobile: { showCta: true, showContactButtons: true, showThemeControls: true, showAccentSwatches: true, showLanguageSwitcher: true },
  style: { height: '4.25rem', backdropBlur: true, scrollProgressBar: true, showDashboardLink: true, showLanguageSwitcher: true, hoverEffect: 'underline', activeIndicator: 'underline', borderBottom: true },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function NavbarTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [data, setData] = useState<NavbarConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('logo');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/navbar');
      if (!res.ok) throw new Error('Failed to fetch navbar config');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load navbar config');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/navbar', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to save');
      showToast('success', 'Navbar configuration saved! Refresh the site to see changes.');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  // ─── Link Helpers ───
  const addLink = () => {
    const newLink: NavLinkConfig = {
      id: `link-${Date.now()}`,
      label: { ar: '', en: '' },
      href: '/',
      visible: true,
      sortOrder: data.links.length,
    };
    setData(prev => ({ ...prev, links: [...prev.links, newLink] }));
    setEditingLinkId(newLink.id);
  };

  const deleteLink = (id: string) => {
    setData(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
    if (editingLinkId === id) setEditingLinkId(null);
  };

  const updateLink = (id: string, updates: Partial<NavLinkConfig>) => {
    setData(prev => ({
      ...prev,
      links: prev.links.map(l => l.id === id ? { ...l, ...updates } : l),
    }));
  };

  const updateLinkLabel = (id: string, lang: 'ar' | 'en', value: string) => {
    setData(prev => ({
      ...prev,
      links: prev.links.map(l => l.id === id ? { ...l, label: { ...l.label, [lang]: value } } : l),
    }));
  };

  const moveLinkOrder = (id: string, direction: 'up' | 'down') => {
    setData(prev => {
      const sorted = [...prev.links].sort((a, b) => a.sortOrder - b.sortOrder);
      const idx = sorted.findIndex(l => l.id === id);
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
      const temp = sorted[idx].sortOrder;
      sorted[idx] = { ...sorted[idx], sortOrder: sorted[swapIdx].sortOrder };
      sorted[swapIdx] = { ...sorted[swapIdx], sortOrder: temp };
      return { ...prev, links: sorted };
    });
  };

  const toggleAccent = (key: string) => {
    setData(prev => {
      const accents = prev.theme.availableAccents.includes(key)
        ? prev.theme.availableAccents.filter(a => a !== key)
        : [...prev.theme.availableAccents, key];
      return { ...prev, theme: { ...prev.theme, availableAccents: accents } };
    });
  };

  if (loading) return <LoadingSpinner />;

  // ─── Section tabs ───
  const sections = [
    { id: 'logo', label: 'Logo', icon: <Zap size={16} /> },
    { id: 'links', label: 'Navigation Links', icon: <Menu size={16} /> },
    { id: 'cta', label: 'CTA Button', icon: <MousePointer size={16} /> },
    { id: 'theme', label: 'Theme Controls', icon: <Palette size={16} /> },
    { id: 'contact', label: 'Contact Info', icon: <Phone size={16} /> },
    { id: 'mobile', label: 'Mobile Menu', icon: <Smartphone size={16} /> },
    { id: 'style', label: 'Style & Effects', icon: <Sparkles size={16} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-muted/40 border border-border/30">
        {sections.map(sec => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveSection(sec.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeSection === sec.id
                ? 'bg-background text-electric-500 shadow-sm border border-border/50'
                : 'text-foreground/60 hover:text-foreground hover:bg-muted/50'
            }`}
          >
            {sec.icon}
            <span className="hidden sm:inline">{sec.label}</span>
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════════════════
         LOGO SECTION
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'logo' && (
        <CardShell title="Logo Configuration" subtitle="Brand name, tagline, and icon settings">
          <div className="space-y-5">
            <BilingualInput
              label="Brand Name (Line 1)"
              valueAr={data.logo.textLine1.ar}
              valueEn={data.logo.textLine1.en}
              onChange={(lang, val) => setData(prev => ({
                ...prev, logo: { ...prev.logo, textLine1: { ...prev.logo.textLine1, [lang]: val } }
              }))}
              placeholder="e.g. Brand Name"
            />
            <BilingualInput
              label="Tagline (Line 2)"
              valueAr={data.logo.textLine2.ar}
              valueEn={data.logo.textLine2.en}
              onChange={(lang, val) => setData(prev => ({
                ...prev, logo: { ...prev.logo, textLine2: { ...prev.logo.textLine2, [lang]: val } }
              }))}
              placeholder="e.g. Electrical Solutions / حلول كهربائية"
            />
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <ToggleSwitch
                  checked={data.logo.showIcon}
                  onChange={() => setData(prev => ({ ...prev, logo: { ...prev.logo, showIcon: !prev.logo.showIcon } }))}
                />
                <span className="text-sm font-medium text-foreground">Show Lightning Icon</span>
              </div>
              <div className="flex items-center gap-3">
                <ToggleSwitch
                  checked={data.logo.accentFirstWord}
                  onChange={() => setData(prev => ({ ...prev, logo: { ...prev.logo, accentFirstWord: !prev.logo.accentFirstWord } }))}
                />
                <span className="text-sm font-medium text-foreground">Accent First Word</span>
              </div>
            </div>

            {/* Live preview */}
            <div className="rounded-xl border border-border/60 bg-muted/20 p-5">
              <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mb-3">Preview</p>
              <div className="flex items-center gap-2.5">
                {data.logo.showIcon && (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                )}
                <div className="flex flex-col leading-none">
                  <span className="text-[1.1rem] font-extrabold text-foreground">
                    {data.logo.accentFirstWord ? (
                      <>
                        <span className="text-electric-400">{(data.logo.textLine1.en || 'Brand').split(' ')[0]}</span>{' '}
                        <span>{(data.logo.textLine1.en || 'Brand').split(' ').slice(1).join(' ')}</span>
                      </>
                    ) : (
                      data.logo.textLine1.en || 'Elite Power'
                    )}
                  </span>
                  <span className="text-[0.55rem] font-bold tracking-[0.15em] uppercase mt-0.5 text-foreground/60">
                    {data.logo.textLine2.en || 'Electrical Solutions'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         NAVIGATION LINKS
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'links' && (
        <CardShell
          title="Navigation Links"
          subtitle="Add, remove, reorder and toggle visibility of nav links"
          action={
            <button type="button" className={BTN_SECONDARY} onClick={addLink}>
              <Plus size={16} /> Add Link
            </button>
          }
        >
          {data.links.length === 0 ? (
            <p className="text-sm text-foreground/50">No navigation links. Click &quot;Add Link&quot; to create one.</p>
          ) : (
            <div className="space-y-2">
              {[...data.links].sort((a, b) => a.sortOrder - b.sortOrder).map((link, idx) => {
                const isEditing = editingLinkId === link.id;
                return (
                  <div key={link.id} className={`rounded-xl border transition-all ${isEditing ? 'border-electric-500/30 bg-electric-500/[0.02]' : 'border-border bg-background'}`}>
                    <div className="flex items-center gap-3 p-3.5">
                      {/* Order controls */}
                      <div className="flex flex-col gap-0.5">
                        <button type="button" onClick={() => moveLinkOrder(link.id, 'up')} disabled={idx === 0} className="p-0.5 rounded hover:bg-muted/60 text-foreground/30 hover:text-foreground disabled:opacity-20"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveLinkOrder(link.id, 'down')} disabled={idx === data.links.length - 1} className="p-0.5 rounded hover:bg-muted/60 text-foreground/30 hover:text-foreground disabled:opacity-20"><ArrowDown size={12} /></button>
                      </div>

                      {/* Link info */}
                      <div className="flex-1 min-w-0">
                        <span className={`text-sm font-semibold ${link.visible ? 'text-foreground' : 'text-foreground/40 line-through'}`}>
                          {link.label.en || 'Untitled'}
                        </span>
                        <span className="text-xs text-foreground/30 font-mono ms-2">{link.href}</span>
                      </div>

                      {/* Actions */}
                      <ToggleSwitch checked={link.visible} onChange={() => updateLink(link.id, { visible: !link.visible })} size="sm" />
                      <button type="button" className={BTN_ICON} onClick={() => setEditingLinkId(isEditing ? null : link.id)}><Edit3 size={14} /></button>
                      <button type="button" className={BTN_ICON + ' hover:text-red-500'} onClick={() => deleteLink(link.id)}><Trash2 size={14} /></button>
                    </div>

                    {isEditing && (
                      <div className="px-3.5 pb-4 pt-2 border-t border-border/30 space-y-4">
                        <BilingualInput
                          label="Label"
                          valueAr={link.label.ar}
                          valueEn={link.label.en}
                          onChange={(lang, val) => updateLinkLabel(link.id, lang, val)}
                          placeholder="Link label"
                        />
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">URL Path</label>
                          <input
                            type="text"
                            className={INPUT_CLASS}
                            value={link.href}
                            onChange={(e) => updateLink(link.id, { href: e.target.value })}
                            placeholder="/about"
                          />
                          <p className="text-[10px] text-foreground/40 mt-1">Locale prefix is added automatically (e.g. /about becomes /ar/about)</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         CTA BUTTON
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'cta' && (
        <CardShell title="CTA Button" subtitle="Call-to-action button shown in the navbar">
          <div className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <ToggleSwitch
                checked={data.cta.visible}
                onChange={() => setData(prev => ({ ...prev, cta: { ...prev.cta, visible: !prev.cta.visible } }))}
              />
              <span className="text-sm font-medium text-foreground">Show CTA Button</span>
            </div>

            <BilingualInput
              label="Button Text"
              valueAr={data.cta.label.ar}
              valueEn={data.cta.label.en}
              onChange={(lang, val) => setData(prev => ({
                ...prev, cta: { ...prev.cta, label: { ...prev.cta.label, [lang]: val } }
              }))}
              placeholder="Get a Quote"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Link URL</label>
                <input
                  type="text" className={INPUT_CLASS} value={data.cta.href}
                  onChange={(e) => setData(prev => ({ ...prev, cta: { ...prev.cta, href: e.target.value } }))}
                  placeholder="/quote"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Button Style</label>
                <select
                  className={SELECT_CLASS}
                  value={data.cta.style}
                  onChange={(e) => setData(prev => ({ ...prev, cta: { ...prev.cta, style: e.target.value as any } }))}
                >
                  <option value="gradient">Gradient (Premium)</option>
                  <option value="solid">Solid</option>
                  <option value="outline">Outline</option>
                </select>
              </div>
            </div>

            {/* Style preview */}
            <div className="rounded-xl border border-border/60 bg-muted/20 p-5">
              <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mb-3">Preview</p>
              <div className="flex gap-3">
                {data.cta.style === 'gradient' && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-electric-500 to-electric-600 shadow-md">
                    <Zap size={13} /> {data.cta.label.en || 'Get a Quote'}
                  </span>
                )}
                {data.cta.style === 'solid' && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-electric-500">
                    <Zap size={13} /> {data.cta.label.en || 'Get a Quote'}
                  </span>
                )}
                {data.cta.style === 'outline' && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-electric-500 border-2 border-electric-500/40">
                    <Zap size={13} /> {data.cta.label.en || 'Get a Quote'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         THEME CONTROLS
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'theme' && (
        <CardShell title="Theme Controls" subtitle="Dark/Light mode toggle and accent color picker settings">
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-background">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500"><SunMedium size={18} /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Theme Toggle</p>
                    <p className="text-xs text-foreground/40">Light / Dark mode switch</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={data.theme.showThemeToggle}
                  onChange={() => setData(prev => ({ ...prev, theme: { ...prev.theme, showThemeToggle: !prev.theme.showThemeToggle } }))}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-background">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-electric-500/10 flex items-center justify-center text-electric-500"><Palette size={18} /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Accent Picker</p>
                    <p className="text-xs text-foreground/40">Color theme dropdown</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={data.theme.showAccentPicker}
                  onChange={() => setData(prev => ({ ...prev, theme: { ...prev.theme, showAccentPicker: !prev.theme.showAccentPicker } }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Default Mode</label>
                <select
                  className={SELECT_CLASS}
                  value={data.theme.defaultMode}
                  onChange={(e) => setData(prev => ({ ...prev, theme: { ...prev.theme, defaultMode: e.target.value as any } }))}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Default Accent</label>
                <select
                  className={SELECT_CLASS}
                  value={data.theme.defaultAccent}
                  onChange={(e) => setData(prev => ({ ...prev, theme: { ...prev.theme, defaultAccent: e.target.value } }))}
                >
                  {ACCENT_OPTIONS.map(a => (
                    <option key={a.key} value={a.key}>{a.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Available Accents */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Available Accent Themes</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ACCENT_OPTIONS.map(accent => {
                  const isEnabled = data.theme.availableAccents.includes(accent.key);
                  return (
                    <button
                      key={accent.key}
                      type="button"
                      onClick={() => toggleAccent(accent.key)}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                        isEnabled
                          ? 'border-electric-500/30 bg-electric-500/5'
                          : 'border-border bg-background opacity-50'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full flex-shrink-0 border-2 border-white/50 shadow-sm" style={{ backgroundColor: accent.color }} />
                      <span className="text-xs font-medium text-foreground">{accent.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         CONTACT INFO
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'contact' && (
        <CardShell title="Contact Information" subtitle="Phone and WhatsApp numbers shown in the navbar">
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                <input
                  type="text" className={INPUT_CLASS} value={data.contact.phone} dir="ltr"
                  onChange={(e) => setData(prev => ({ ...prev, contact: { ...prev.contact, phone: e.target.value } }))}
                  placeholder="+966500000000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">WhatsApp Number</label>
                <input
                  type="text" className={INPUT_CLASS} value={data.contact.whatsapp} dir="ltr"
                  onChange={(e) => setData(prev => ({ ...prev, contact: { ...prev.contact, whatsapp: e.target.value } }))}
                  placeholder="966500000000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-background">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-electric-500" />
                  <span className="text-sm font-medium text-foreground">Show Phone Button</span>
                </div>
                <ToggleSwitch
                  checked={data.contact.showPhoneButton}
                  onChange={() => setData(prev => ({ ...prev, contact: { ...prev.contact, showPhoneButton: !prev.contact.showPhoneButton } }))}
                  size="sm"
                />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-background">
                <div className="flex items-center gap-3">
                  <MessageCircle size={16} className="text-emerald-500" />
                  <span className="text-sm font-medium text-foreground">Show WhatsApp Button</span>
                </div>
                <ToggleSwitch
                  checked={data.contact.showWhatsappButton}
                  onChange={() => setData(prev => ({ ...prev, contact: { ...prev.contact, showWhatsappButton: !prev.contact.showWhatsappButton } }))}
                  size="sm"
                />
              </div>
            </div>
          </div>
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         MOBILE MENU
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'mobile' && (
        <CardShell title="Mobile Menu" subtitle="Control what appears in the mobile navigation panel">
          <div className="space-y-3">
            {[
              { key: 'showCta', label: 'CTA Button', desc: 'Get a Quote button at bottom', icon: <Zap size={16} className="text-electric-500" /> },
              { key: 'showContactButtons', label: 'Contact Buttons', desc: 'Call & WhatsApp buttons', icon: <Phone size={16} className="text-blue-500" /> },
              { key: 'showThemeControls', label: 'Theme Controls', desc: 'Light/Dark mode toggle', icon: <SunMedium size={16} className="text-amber-500" /> },
              { key: 'showAccentSwatches', label: 'Color Swatches', desc: 'Accent color selector', icon: <Palette size={16} className="text-purple-500" /> },
              { key: 'showLanguageSwitcher', label: 'Language Switcher', desc: 'AR/EN toggle', icon: <Globe size={16} className="text-emerald-500" /> },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between p-4 rounded-xl border border-border bg-background">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center">{item.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-xs text-foreground/40">{item.desc}</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={(data.mobile as any)[item.key]}
                  onChange={() => setData(prev => ({
                    ...prev, mobile: { ...prev.mobile, [item.key]: !(prev.mobile as any)[item.key] }
                  }))}
                />
              </div>
            ))}
          </div>
        </CardShell>
      )}

      {/* ═══════════════════════════════════════════════════════════════
         STYLE & EFFECTS
         ═══════════════════════════════════════════════════════════════ */}
      {activeSection === 'style' && (
        <CardShell title="Style & Effects" subtitle="Visual appearance, hover effects, and UI behavior">
          <div className="space-y-6">
            {/* Toggle Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'backdropBlur', label: 'Backdrop Blur', desc: 'Glass effect on scroll' },
                { key: 'scrollProgressBar', label: 'Scroll Progress', desc: 'Reading progress bar' },
                { key: 'showDashboardLink', label: 'Dashboard Link', desc: 'Admin shortcut icon' },
                { key: 'showLanguageSwitcher', label: 'Language Switcher', desc: 'AR/EN toggle button' },
                { key: 'borderBottom', label: 'Bottom Border', desc: 'Subtle separator line' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-background">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-[11px] text-foreground/40">{item.desc}</p>
                  </div>
                  <ToggleSwitch
                    checked={(data.style as any)[item.key]}
                    onChange={() => setData(prev => ({
                      ...prev, style: { ...prev.style, [item.key]: !(prev.style as any)[item.key] }
                    }))}
                    size="sm"
                  />
                </div>
              ))}
            </div>

            {/* Hover Effect */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Link Hover Effect</label>
                <select
                  className={SELECT_CLASS}
                  value={data.style.hoverEffect}
                  onChange={(e) => setData(prev => ({ ...prev, style: { ...prev.style, hoverEffect: e.target.value as any } }))}
                >
                  <option value="underline">Underline Slide</option>
                  <option value="background">Background Fill</option>
                  <option value="glow">Glow Effect</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Active Link Indicator</label>
                <select
                  className={SELECT_CLASS}
                  value={data.style.activeIndicator}
                  onChange={(e) => setData(prev => ({ ...prev, style: { ...prev.style, activeIndicator: e.target.value as any } }))}
                >
                  <option value="underline">Accent Underline</option>
                  <option value="dot">Dot Indicator</option>
                  <option value="background">Background Highlight</option>
                </select>
              </div>
            </div>

            {/* Navbar Height */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Navbar Height</label>
              <select
                className={SELECT_CLASS}
                value={data.style.height}
                onChange={(e) => setData(prev => ({ ...prev, style: { ...prev.style, height: e.target.value } }))}
              >
                <option value="3.5rem">Compact (3.5rem)</option>
                <option value="4rem">Default (4rem)</option>
                <option value="4.25rem">Comfortable (4.25rem)</option>
                <option value="5rem">Tall (5rem)</option>
              </select>
            </div>
          </div>
        </CardShell>
      )}

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Navbar Config'}
        </button>
      </div>
    </div>
  );
}
