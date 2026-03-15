'use client';

import { useState, useEffect, useCallback } from 'react';
import { Save, Plus, Trash2, Edit3, GripVertical, ChevronUp, ChevronDown, Eye, EyeOff, ExternalLink } from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  INPUT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_DANGER,
  BTN_ICON,
  LoadingSpinner,
  ToggleSwitch,
} from './ui';

interface BilingualText {
  ar: string;
  en: string;
}

interface HeroContent {
  title: BilingualText;
  subtitle: BilingualText;
  primaryCta: BilingualText;
  secondaryCta: BilingualText;
  backgroundImage: string;
  badgeText: BilingualText;
}

interface HomeSectionConfig {
  id: string;
  type: string;
  visible: boolean;
  sortOrder: number;
}

interface TrustStat {
  id: string;
  label: BilingualText;
  value: string;
  icon: string;
  sortOrder: number;
}

interface HomepageData {
  hero: HeroContent;
  trustStats: TrustStat[];
  sections: HomeSectionConfig[];
}

const DEFAULT_HERO: HeroContent = {
  title: { ar: '', en: '' },
  subtitle: { ar: '', en: '' },
  primaryCta: { ar: '', en: '' },
  secondaryCta: { ar: '', en: '' },
  backgroundImage: '',
  badgeText: { ar: '', en: '' },
};

const DEFAULT_DATA: HomepageData = {
  hero: DEFAULT_HERO,
  trustStats: [],
  sections: [],
};

function formatSectionType(type: string): string {
  return type
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

export default function HomepageTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [data, setData] = useState<HomepageData>(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingStatId, setEditingStatId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/homepage');
      if (!res.ok) throw new Error('Failed to fetch homepage data');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load homepage data');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/homepage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to save homepage data');
      showToast('success', 'Homepage settings saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save homepage data');
    } finally {
      setSaving(false);
    }
  };

  const updateHeroBilingual = (
    field: 'title' | 'subtitle' | 'primaryCta' | 'secondaryCta' | 'badgeText',
    lang: 'ar' | 'en',
    value: string
  ) => {
    setData((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: { ...prev.hero[field], [lang]: value },
      },
    }));
  };

  const toggleSectionVisibility = (id: string) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    }));
  };

  const moveSectionUp = (id: string) => {
    setData((prev) => {
      const sorted = [...prev.sections].sort((a, b) => a.sortOrder - b.sortOrder);
      const idx = sorted.findIndex((s) => s.id === id);
      if (idx <= 0) return prev;
      const newSections = sorted.map((s, i) => {
        if (i === idx - 1) return { ...s, sortOrder: idx };
        if (i === idx) return { ...s, sortOrder: idx - 1 };
        return { ...s, sortOrder: i };
      });
      return { ...prev, sections: newSections };
    });
  };

  const moveSectionDown = (id: string) => {
    setData((prev) => {
      const sorted = [...prev.sections].sort((a, b) => a.sortOrder - b.sortOrder);
      const idx = sorted.findIndex((s) => s.id === id);
      if (idx < 0 || idx >= sorted.length - 1) return prev;
      const newSections = sorted.map((s, i) => {
        if (i === idx) return { ...s, sortOrder: idx + 1 };
        if (i === idx + 1) return { ...s, sortOrder: idx };
        return { ...s, sortOrder: i };
      });
      return { ...prev, sections: newSections };
    });
  };

  const addTrustStat = () => {
    const newStat: TrustStat = {
      id: `stat-${Date.now()}`,
      label: { ar: '', en: '' },
      value: '',
      icon: '',
      sortOrder: data.trustStats.length,
    };
    setData((prev) => ({
      ...prev,
      trustStats: [...prev.trustStats, newStat],
    }));
    setEditingStatId(newStat.id);
  };

  const deleteTrustStat = (id: string) => {
    setData((prev) => ({
      ...prev,
      trustStats: prev.trustStats.filter((s) => s.id !== id),
    }));
    if (editingStatId === id) setEditingStatId(null);
  };

  const updateTrustStat = (id: string, updates: Partial<TrustStat>) => {
    setData((prev) => ({
      ...prev,
      trustStats: prev.trustStats.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
    }));
  };

  const updateTrustStatLabel = (id: string, lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      trustStats: prev.trustStats.map((s) =>
        s.id === id ? { ...s, label: { ...s.label, [lang]: value } } : s
      ),
    }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Quick Preview */}
      <div className="flex items-center gap-3">
        <a
          href="/ar"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-electric-500/10 text-electric-500 hover:bg-electric-500/20 text-sm font-semibold transition-all"
        >
          <ExternalLink size={15} />
          Preview Arabic
        </a>
        <a
          href="/en"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-electric-500/10 text-electric-500 hover:bg-electric-500/20 text-sm font-semibold transition-all"
        >
          <ExternalLink size={15} />
          Preview English
        </a>
      </div>

      {/* Section Visibility & Order */}
      <CardShell title="Section Visibility & Order" subtitle="Toggle sections, reorder them with arrows. Save to apply changes.">
        {data.sections.length === 0 ? (
          <p className="text-sm text-foreground/50">No sections configured.</p>
        ) : (
          <div className="space-y-2">
            {data.sections
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((section, idx) => (
                <div
                  key={section.id}
                  className={`flex items-center justify-between py-2.5 px-4 rounded-xl border transition-colors ${
                    section.visible
                      ? 'border-border bg-background hover:bg-muted/30'
                      : 'border-border/50 bg-muted/20 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-electric-500/10 text-electric-500 text-[10px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {formatSectionType(section.type)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      className="p-1 rounded-lg hover:bg-muted/60 text-foreground/40 hover:text-foreground transition-colors disabled:opacity-30"
                      onClick={() => moveSectionUp(section.id)}
                      disabled={idx === 0}
                      title="Move Up"
                    >
                      <ChevronUp size={16} />
                    </button>
                    <button
                      type="button"
                      className="p-1 rounded-lg hover:bg-muted/60 text-foreground/40 hover:text-foreground transition-colors disabled:opacity-30"
                      onClick={() => moveSectionDown(section.id)}
                      disabled={idx === data.sections.length - 1}
                      title="Move Down"
                    >
                      <ChevronDown size={16} />
                    </button>
                    <div className="w-px h-5 bg-border mx-1" />
                    <button
                      type="button"
                      className={`p-1.5 rounded-lg transition-colors ${
                        section.visible
                          ? 'text-electric-500 hover:bg-electric-500/10'
                          : 'text-foreground/30 hover:bg-muted/60'
                      }`}
                      onClick={() => toggleSectionVisibility(section.id)}
                      title={section.visible ? 'Hide Section' : 'Show Section'}
                    >
                      {section.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </CardShell>

      {/* Hero Content */}
      <CardShell title="Hero Content" subtitle="Main hero banner on the homepage">
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.hero.title.ar}
            valueEn={data.hero.title.en}
            onChange={(lang, val) => updateHeroBilingual('title', lang, val)}
            placeholder="Hero title"
          />
          <BilingualInput
            label="Subtitle"
            valueAr={data.hero.subtitle.ar}
            valueEn={data.hero.subtitle.en}
            onChange={(lang, val) => updateHeroBilingual('subtitle', lang, val)}
            placeholder="Hero subtitle"
          />
          <BilingualInput
            label="Primary CTA"
            valueAr={data.hero.primaryCta.ar}
            valueEn={data.hero.primaryCta.en}
            onChange={(lang, val) => updateHeroBilingual('primaryCta', lang, val)}
            placeholder="e.g. Get Started"
          />
          <BilingualInput
            label="Secondary CTA"
            valueAr={data.hero.secondaryCta.ar}
            valueEn={data.hero.secondaryCta.en}
            onChange={(lang, val) => updateHeroBilingual('secondaryCta', lang, val)}
            placeholder="e.g. Learn More"
          />
          <BilingualInput
            label="Badge Text"
            valueAr={data.hero.badgeText.ar}
            valueEn={data.hero.badgeText.en}
            onChange={(lang, val) => updateHeroBilingual('badgeText', lang, val)}
            placeholder="e.g. New!"
          />
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Background Image URL
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={data.hero.backgroundImage}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, backgroundImage: e.target.value },
                }))
              }
              placeholder="https://example.com/hero-bg.jpg"
            />
          </div>
        </div>
      </CardShell>

      {/* Trust Stats */}
      <CardShell
        title="Trust Stats"
        subtitle="Statistics displayed to build trust with visitors"
        action={
          <button type="button" className={BTN_SECONDARY} onClick={addTrustStat}>
            <Plus size={16} />
            Add Stat
          </button>
        }
      >
        {data.trustStats.length === 0 ? (
          <p className="text-sm text-foreground/50">No trust stats yet. Click &quot;Add Stat&quot; to create one.</p>
        ) : (
          <div className="space-y-4">
            {data.trustStats
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((stat) => {
                const isEditing = editingStatId === stat.id;
                return (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          {stat.label.en || stat.label.ar || 'Untitled Stat'}
                        </span>
                        {stat.value && (
                          <span className="text-xs text-foreground/50 bg-muted/50 px-2 py-0.5 rounded-lg">
                            {stat.value}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className={BTN_ICON}
                          onClick={() => setEditingStatId(isEditing ? null : stat.id)}
                          title={isEditing ? 'Collapse' : 'Edit'}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          type="button"
                          className={BTN_ICON + ' hover:text-red-500'}
                          onClick={() => deleteTrustStat(stat.id)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    {isEditing && (
                      <div className="space-y-4 pt-3 border-t border-border">
                        <BilingualInput
                          label="Label"
                          valueAr={stat.label.ar}
                          valueEn={stat.label.en}
                          onChange={(lang, val) => updateTrustStatLabel(stat.id, lang, val)}
                          placeholder="e.g. Happy Customers"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-foreground mb-2">
                              Value
                            </label>
                            <input
                              type="text"
                              className={INPUT_CLASS}
                              value={stat.value}
                              onChange={(e) => updateTrustStat(stat.id, { value: e.target.value })}
                              placeholder="e.g. 500+"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-foreground mb-2">
                              Icon
                            </label>
                            <input
                              type="text"
                              className={INPUT_CLASS}
                              value={stat.icon}
                              onChange={(e) => updateTrustStat(stat.id, { icon: e.target.value })}
                              placeholder="e.g. Users, Shield, Star"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </CardShell>

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Homepage'}
        </button>
      </div>
    </div>
  );
}
