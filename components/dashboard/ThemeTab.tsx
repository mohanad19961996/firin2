'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Save,
  Palette,
  Check,
  Sun,
  Moon,
  Sparkles,
  LayoutTemplate,
  Square,
  RectangleHorizontal,
  Circle,
  Zap,
  Wind,
  Layers,
  Type,
  Eye,
} from 'lucide-react';
import {
  CardShell,
  ToggleSwitch,
  INPUT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  LoadingSpinner,
} from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────

interface ThemeSettings {
  defaultMode: 'light' | 'dark';
  defaultAccent: string;
  availableAccents: string[];
  activeTemplate: string;
  cardStyle: 'solid' | 'glass' | 'gradient-border' | 'spotlight';
  animationIntensity: 'none' | 'subtle' | 'normal' | 'rich';
  borderRadius: 'sharp' | 'rounded' | 'pill';
  fontPairing: 'cairo-inter' | 'cairo-poppins' | 'system';
}

interface DesignTemplate {
  id: string;
  name: string;
  description: string;
  preview: {
    mode: 'light' | 'dark';
    accent: string;
    cardStyle: ThemeSettings['cardStyle'];
    animationIntensity: ThemeSettings['animationIntensity'];
    borderRadius: ThemeSettings['borderRadius'];
  };
  colors: { bg: string; card: string; accent: string; text: string };
}

// ─── Constants ──────────────────────────────────────────────────────────────

const ACCENT_THEMES = [
  { key: 'royal-purple', label: 'Royal Purple', swatch: '#8b5cf6' },
  { key: 'electric-blue', label: 'Electric Blue', swatch: '#3b82f6' },
  { key: 'emerald-energy', label: 'Emerald Energy', swatch: '#10b981' },
  { key: 'sunset-copper', label: 'Sunset Copper', swatch: '#f97316' },
  { key: 'crimson-spark', label: 'Crimson Spark', swatch: '#ef4444' },
  { key: 'desert-sand', label: 'Desert Sand', swatch: '#f59e0b' },
  { key: 'monochrome', label: 'Monochrome', swatch: '#64748b' },
];

const DESIGN_TEMPLATES: DesignTemplate[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'Clean and professional with purple accents',
    preview: { mode: 'light', accent: 'royal-purple', cardStyle: 'solid', animationIntensity: 'normal', borderRadius: 'rounded' },
    colors: { bg: '#ffffff', card: '#ffffff', accent: '#8b5cf6', text: '#1e293b' },
  },
  {
    id: 'dark-electric',
    name: 'Dark Electric',
    description: 'Bold dark theme with electric blue highlights',
    preview: { mode: 'dark', accent: 'electric-blue', cardStyle: 'glass', animationIntensity: 'rich', borderRadius: 'rounded' },
    colors: { bg: '#0f172a', card: '#1e293b', accent: '#3b82f6', text: '#f1f5f9' },
  },
  {
    id: 'nature-fresh',
    name: 'Nature Fresh',
    description: 'Light and refreshing with emerald tones',
    preview: { mode: 'light', accent: 'emerald-energy', cardStyle: 'gradient-border', animationIntensity: 'subtle', borderRadius: 'rounded' },
    colors: { bg: '#ffffff', card: '#ffffff', accent: '#10b981', text: '#1e293b' },
  },
  {
    id: 'warm-sunset',
    name: 'Warm Sunset',
    description: 'Warm tones with copper-orange accents',
    preview: { mode: 'light', accent: 'sunset-copper', cardStyle: 'solid', animationIntensity: 'normal', borderRadius: 'pill' },
    colors: { bg: '#ffffff', card: '#ffffff', accent: '#f97316', text: '#1e293b' },
  },
  {
    id: 'dark-crimson',
    name: 'Dark Crimson',
    description: 'Dark and dramatic with red highlights',
    preview: { mode: 'dark', accent: 'crimson-spark', cardStyle: 'spotlight', animationIntensity: 'rich', borderRadius: 'rounded' },
    colors: { bg: '#0f172a', card: '#1e293b', accent: '#ef4444', text: '#f1f5f9' },
  },
  {
    id: 'minimal-mono',
    name: 'Minimal Mono',
    description: 'Clean monochrome with minimal animations',
    preview: { mode: 'light', accent: 'monochrome', cardStyle: 'solid', animationIntensity: 'none', borderRadius: 'sharp' },
    colors: { bg: '#ffffff', card: '#ffffff', accent: '#64748b', text: '#1e293b' },
  },
  {
    id: 'golden-luxury',
    name: 'Golden Luxury',
    description: 'Premium dark theme with golden accents',
    preview: { mode: 'dark', accent: 'desert-sand', cardStyle: 'glass', animationIntensity: 'normal', borderRadius: 'rounded' },
    colors: { bg: '#0f172a', card: '#1e293b', accent: '#f59e0b', text: '#f1f5f9' },
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    description: 'Light with glass cards and blue accents',
    preview: { mode: 'light', accent: 'electric-blue', cardStyle: 'glass', animationIntensity: 'subtle', borderRadius: 'pill' },
    colors: { bg: '#ffffff', card: '#ffffff', accent: '#3b82f6', text: '#1e293b' },
  },
];

const CARD_STYLES: { key: ThemeSettings['cardStyle']; label: string; description: string }[] = [
  { key: 'solid', label: 'Solid', description: 'Clean solid background cards' },
  { key: 'glass', label: 'Glass', description: 'Frosted glass effect with blur' },
  { key: 'gradient-border', label: 'Gradient Border', description: 'Animated gradient border on hover' },
  { key: 'spotlight', label: 'Spotlight', description: 'Glow effect on hover' },
];

const ANIMATION_LEVELS: { key: ThemeSettings['animationIntensity']; label: string; description: string }[] = [
  { key: 'none', label: 'None', description: 'No animations at all' },
  { key: 'subtle', label: 'Subtle', description: 'Minimal fade transitions' },
  { key: 'normal', label: 'Normal', description: 'Standard hover & scroll effects' },
  { key: 'rich', label: 'Rich', description: 'Full animations with parallax' },
];

const BORDER_RADIUS_OPTIONS: { key: ThemeSettings['borderRadius']; label: string; icon: typeof Square }[] = [
  { key: 'sharp', label: 'Sharp', icon: Square },
  { key: 'rounded', label: 'Rounded', icon: RectangleHorizontal },
  { key: 'pill', label: 'Pill', icon: Circle },
];

const FONT_PAIRINGS: { key: ThemeSettings['fontPairing']; label: string; description: string }[] = [
  { key: 'cairo-inter', label: 'Cairo + Inter', description: 'Default — best for Arabic & English' },
  { key: 'cairo-poppins', label: 'Cairo + Poppins', description: 'Modern geometric feel' },
  { key: 'system', label: 'System Fonts', description: 'Fastest loading, native OS fonts' },
];

const DEFAULT_SETTINGS: ThemeSettings = {
  defaultMode: 'light',
  defaultAccent: 'royal-purple',
  availableAccents: ACCENT_THEMES.map((t) => t.key),
  activeTemplate: 'default',
  cardStyle: 'solid',
  animationIntensity: 'normal',
  borderRadius: 'rounded',
  fontPairing: 'cairo-inter',
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function ThemeTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/theme');
      if (!res.ok) throw new Error('Failed to fetch theme settings');
      const data = await res.json();
      setSettings({ ...DEFAULT_SETTINGS, ...data });
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load theme settings');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/theme', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error('Failed to save theme settings');
      showToast('success', 'Theme settings saved. Refresh your website to see changes.');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save theme settings');
    } finally {
      setSaving(false);
    }
  };

  const applyTemplate = (template: DesignTemplate) => {
    setSettings((prev) => ({
      ...prev,
      activeTemplate: template.id,
      defaultMode: template.preview.mode,
      defaultAccent: template.preview.accent,
      cardStyle: template.preview.cardStyle,
      animationIntensity: template.preview.animationIntensity,
      borderRadius: template.preview.borderRadius,
    }));
  };

  const toggleAccent = (key: string) => {
    setSettings((prev) => {
      const current = prev.availableAccents;
      if (current.includes(key)) {
        if (current.length <= 1) return prev;
        const next = current.filter((k) => k !== key);
        return {
          ...prev,
          availableAccents: next,
          defaultAccent: prev.defaultAccent === key ? next[0] : prev.defaultAccent,
        };
      }
      return { ...prev, availableAccents: [...current, key] };
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* ═══ Design Templates ═══ */}
      <CardShell title="Design Templates" subtitle="Quick-apply a complete design preset to your website">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {DESIGN_TEMPLATES.map((template) => {
            const isActive = settings.activeTemplate === template.id;
            return (
              <button
                key={template.id}
                type="button"
                onClick={() => applyTemplate(template)}
                className={`group relative text-left rounded-xl border-2 transition-all duration-200 overflow-hidden ${
                  isActive
                    ? 'border-electric-500 shadow-lg shadow-electric-500/10'
                    : 'border-border hover:border-electric-500/30 hover:shadow-md'
                }`}
              >
                {/* Template Preview */}
                <div
                  className="h-28 p-3 flex flex-col justify-between relative"
                  style={{ backgroundColor: template.colors.bg }}
                >
                  {/* Mini navbar preview */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center"
                        style={{ backgroundColor: template.colors.accent }}
                      >
                        <Zap className="w-3 h-3 text-white" />
                      </div>
                      <div className="w-12 h-1.5 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.2 }} />
                    </div>
                    <div className="flex gap-1">
                      <div className="w-6 h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.15 }} />
                      <div className="w-6 h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.15 }} />
                      <div className="w-6 h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.15 }} />
                    </div>
                  </div>

                  {/* Mini content preview */}
                  <div className="flex gap-2">
                    <div
                      className="flex-1 h-10 rounded-lg border"
                      style={{
                        backgroundColor: template.colors.card,
                        borderColor: template.colors.accent + '30',
                      }}
                    >
                      <div className="p-1.5">
                        <div className="w-8 h-1 rounded-full mb-1" style={{ backgroundColor: template.colors.accent, opacity: 0.6 }} />
                        <div className="w-full h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.1 }} />
                      </div>
                    </div>
                    <div
                      className="flex-1 h-10 rounded-lg border"
                      style={{
                        backgroundColor: template.colors.card,
                        borderColor: template.colors.accent + '30',
                      }}
                    >
                      <div className="p-1.5">
                        <div className="w-6 h-1 rounded-full mb-1" style={{ backgroundColor: template.colors.accent, opacity: 0.6 }} />
                        <div className="w-full h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.1 }} />
                      </div>
                    </div>
                    <div
                      className="flex-1 h-10 rounded-lg border"
                      style={{
                        backgroundColor: template.colors.card,
                        borderColor: template.colors.accent + '30',
                      }}
                    >
                      <div className="p-1.5">
                        <div className="w-10 h-1 rounded-full mb-1" style={{ backgroundColor: template.colors.accent, opacity: 0.6 }} />
                        <div className="w-full h-1 rounded-full" style={{ backgroundColor: template.colors.text, opacity: 0.1 }} />
                      </div>
                    </div>
                  </div>

                  {/* Active checkmark */}
                  {isActive && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-electric-500 flex items-center justify-center shadow-md">
                      <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    </div>
                  )}
                </div>

                {/* Template Info */}
                <div className="p-3 bg-card border-t border-border">
                  <p className="text-sm font-semibold text-foreground">{template.name}</p>
                  <p className="text-xs text-foreground/50 mt-0.5">{template.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className="w-3 h-3 rounded-full border border-background"
                      style={{ backgroundColor: template.colors.accent }}
                    />
                    <span className="text-[10px] text-foreground/40 font-medium uppercase">
                      {template.preview.mode} · {template.preview.cardStyle}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </CardShell>

      {/* ═══ Default Mode ═══ */}
      <CardShell title="Default Color Mode" subtitle="Choose the default light/dark mode for new visitors">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setSettings((p) => ({ ...p, defaultMode: 'light' }))}
            className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              settings.defaultMode === 'light'
                ? 'border-electric-500 bg-electric-500/5'
                : 'border-border hover:border-electric-500/30'
            }`}
          >
            <div className={`p-2.5 rounded-xl ${settings.defaultMode === 'light' ? 'bg-electric-500/10 text-electric-500' : 'bg-foreground/5 text-foreground/50'}`}>
              <Sun size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Light Mode</p>
              <p className="text-xs text-foreground/50">Clean and bright appearance</p>
            </div>
            {settings.defaultMode === 'light' && <Check size={18} className="ml-auto text-electric-500" />}
          </button>
          <button
            type="button"
            onClick={() => setSettings((p) => ({ ...p, defaultMode: 'dark' }))}
            className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              settings.defaultMode === 'dark'
                ? 'border-electric-500 bg-electric-500/5'
                : 'border-border hover:border-electric-500/30'
            }`}
          >
            <div className={`p-2.5 rounded-xl ${settings.defaultMode === 'dark' ? 'bg-electric-500/10 text-electric-500' : 'bg-foreground/5 text-foreground/50'}`}>
              <Moon size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Dark Mode</p>
              <p className="text-xs text-foreground/50">Easy on the eyes, modern feel</p>
            </div>
            {settings.defaultMode === 'dark' && <Check size={18} className="ml-auto text-electric-500" />}
          </button>
        </div>
      </CardShell>

      {/* ═══ Accent Colors ═══ */}
      <CardShell title="Accent Colors" subtitle="Set the default accent and which colors visitors can pick from">
        {/* Default Accent */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-3">Default Accent Color</p>
          <div className="flex flex-wrap gap-3">
            {ACCENT_THEMES.map((theme) => {
              const isDefault = settings.defaultAccent === theme.key;
              return (
                <button
                  key={theme.key}
                  type="button"
                  onClick={() => setSettings((p) => ({
                    ...p,
                    defaultAccent: theme.key,
                    availableAccents: p.availableAccents.includes(theme.key) ? p.availableAccents : [...p.availableAccents, theme.key],
                  }))}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border-2 transition-all ${
                    isDefault
                      ? 'border-electric-500 bg-electric-500/5'
                      : 'border-border hover:border-electric-500/20'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full transition-transform ${isDefault ? 'scale-110 ring-2 ring-offset-2 ring-offset-card' : ''}`}
                    style={{ backgroundColor: theme.swatch, boxShadow: isDefault ? `0 0 12px ${theme.swatch}50` : undefined }}
                  />
                  <span className={`text-sm font-medium ${isDefault ? 'text-foreground' : 'text-foreground/60'}`}>
                    {theme.label}
                  </span>
                  {isDefault && <Check size={14} className="text-electric-500" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Available for visitors */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-1">Available for Visitors</p>
          <p className="text-xs text-foreground/50 mb-3">Toggle which accent colors visitors can switch to on the website</p>
          <div className="space-y-2">
            {ACCENT_THEMES.map((theme) => {
              const isEnabled = settings.availableAccents.includes(theme.key);
              const isDefault = settings.defaultAccent === theme.key;
              return (
                <div
                  key={theme.key}
                  className="flex items-center justify-between py-2.5 px-4 rounded-xl border border-border bg-background hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full" style={{ backgroundColor: theme.swatch }} />
                    <span className="text-sm font-medium text-foreground">{theme.label}</span>
                    {isDefault && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-electric-500/10 text-electric-500 uppercase">
                        Default
                      </span>
                    )}
                  </div>
                  <ToggleSwitch
                    checked={isEnabled}
                    onChange={() => toggleAccent(theme.key)}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </CardShell>

      {/* ═══ Card Style ═══ */}
      <CardShell title="Card Style" subtitle="Choose how cards appear across the website">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CARD_STYLES.map((style) => {
            const isActive = settings.cardStyle === style.key;
            return (
              <button
                key={style.key}
                type="button"
                onClick={() => setSettings((p) => ({ ...p, cardStyle: style.key }))}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-electric-500 bg-electric-500/5'
                    : 'border-border hover:border-electric-500/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Layers size={18} className={isActive ? 'text-electric-500' : 'text-foreground/40'} />
                  {isActive && <Check size={14} className="text-electric-500" />}
                </div>
                <p className="text-sm font-semibold text-foreground">{style.label}</p>
                <p className="text-xs text-foreground/50 mt-0.5">{style.description}</p>
              </button>
            );
          })}
        </div>
      </CardShell>

      {/* ═══ Animation Intensity ═══ */}
      <CardShell title="Animation Intensity" subtitle="Control how many animations appear on the website">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ANIMATION_LEVELS.map((level) => {
            const isActive = settings.animationIntensity === level.key;
            return (
              <button
                key={level.key}
                type="button"
                onClick={() => setSettings((p) => ({ ...p, animationIntensity: level.key }))}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-electric-500 bg-electric-500/5'
                    : 'border-border hover:border-electric-500/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Wind size={18} className={isActive ? 'text-electric-500' : 'text-foreground/40'} />
                  {isActive && <Check size={14} className="text-electric-500" />}
                </div>
                <p className="text-sm font-semibold text-foreground">{level.label}</p>
                <p className="text-xs text-foreground/50 mt-0.5">{level.description}</p>
              </button>
            );
          })}
        </div>
      </CardShell>

      {/* ═══ Border Radius ═══ */}
      <CardShell title="Border Radius" subtitle="Set the corner roundness for cards, buttons, and inputs">
        <div className="flex gap-3">
          {BORDER_RADIUS_OPTIONS.map((opt) => {
            const isActive = settings.borderRadius === opt.key;
            const Icon = opt.icon;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSettings((p) => ({ ...p, borderRadius: opt.key }))}
                className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  isActive
                    ? 'border-electric-500 bg-electric-500/5'
                    : 'border-border hover:border-electric-500/20'
                }`}
              >
                <Icon size={24} className={isActive ? 'text-electric-500' : 'text-foreground/40'} />
                <p className="text-sm font-semibold text-foreground">{opt.label}</p>
              </button>
            );
          })}
        </div>
      </CardShell>

      {/* ═══ Font Pairing ═══ */}
      <CardShell title="Font Pairing" subtitle="Choose the font combination for your website">
        <div className="space-y-2">
          {FONT_PAIRINGS.map((font) => {
            const isActive = settings.fontPairing === font.key;
            return (
              <button
                key={font.key}
                type="button"
                onClick={() => setSettings((p) => ({ ...p, fontPairing: font.key }))}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  isActive
                    ? 'border-electric-500 bg-electric-500/5'
                    : 'border-border hover:border-electric-500/20'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${isActive ? 'bg-electric-500/10 text-electric-500' : 'bg-foreground/5 text-foreground/40'}`}>
                  <Type size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{font.label}</p>
                  <p className="text-xs text-foreground/50">{font.description}</p>
                </div>
                {isActive && <Check size={18} className="text-electric-500" />}
              </button>
            );
          })}
        </div>
      </CardShell>

      {/* ═══ Save Button ═══ */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Theme Settings'}
        </button>
      </div>
    </div>
  );
}
