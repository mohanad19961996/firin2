'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Save,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Building2,
  Target,
  Heart,
  Award,
  BarChart3,
  Layers,
  GitBranch,
  Megaphone,
  Image,
} from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  INPUT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_DANGER,
  LoadingSpinner,
} from './ui';

// ─── Types ────────────────────────────────────────────────────────────────────

interface BilingualText {
  ar: string;
  en: string;
}

interface CoreValue {
  title: BilingualText;
  description: BilingualText;
}

interface WhyChooseItem {
  title: BilingualText;
  description: BilingualText;
}

interface StatItem {
  value: string;
  label: BilingualText;
}

interface ProcessStep {
  title: BilingualText;
  description: BilingualText;
}

interface AboutData {
  heroEyebrow: BilingualText;
  heroHeadline: BilingualText;
  heroSubheadline: BilingualText;
  heroCta1: BilingualText;
  heroCta2: BilingualText;
  heroImage: string;
  heroTrust: { ar: string[]; en: string[] };
  heroFloatingStatValue: BilingualText;
  heroFloatingStatLabel: BilingualText;
  whoWeAreHeading: BilingualText;
  whoWeAreText: BilingualText;
  missionHeading: BilingualText;
  missionText: BilingualText;
  visionHeading: BilingualText;
  visionText: BilingualText;
  coreValues: CoreValue[];
  whyChooseTitle: BilingualText;
  whyChooseItems: WhyChooseItem[];
  statsTitle: BilingualText;
  stats: StatItem[];
  sectorsTitle: BilingualText;
  sectors: BilingualText[];
  processTitle: BilingualText;
  processSteps: ProcessStep[];
  ctaTitle: BilingualText;
  ctaText: BilingualText;
  ctaBtn1: BilingualText;
  ctaBtn2: BilingualText;
}

const DEFAULT_BILINGUAL: BilingualText = { ar: '', en: '' };

const DEFAULT_DATA: AboutData = {
  heroEyebrow: { ...DEFAULT_BILINGUAL },
  heroHeadline: { ...DEFAULT_BILINGUAL },
  heroSubheadline: { ...DEFAULT_BILINGUAL },
  heroCta1: { ...DEFAULT_BILINGUAL },
  heroCta2: { ...DEFAULT_BILINGUAL },
  heroImage: '',
  heroTrust: { ar: [], en: [] },
  heroFloatingStatValue: { ...DEFAULT_BILINGUAL },
  heroFloatingStatLabel: { ...DEFAULT_BILINGUAL },
  whoWeAreHeading: { ...DEFAULT_BILINGUAL },
  whoWeAreText: { ...DEFAULT_BILINGUAL },
  missionHeading: { ...DEFAULT_BILINGUAL },
  missionText: { ...DEFAULT_BILINGUAL },
  visionHeading: { ...DEFAULT_BILINGUAL },
  visionText: { ...DEFAULT_BILINGUAL },
  coreValues: [],
  whyChooseTitle: { ...DEFAULT_BILINGUAL },
  whyChooseItems: [],
  statsTitle: { ...DEFAULT_BILINGUAL },
  stats: [],
  sectorsTitle: { ...DEFAULT_BILINGUAL },
  sectors: [],
  processTitle: { ...DEFAULT_BILINGUAL },
  processSteps: [],
  ctaTitle: { ...DEFAULT_BILINGUAL },
  ctaText: { ...DEFAULT_BILINGUAL },
  ctaBtn1: { ...DEFAULT_BILINGUAL },
  ctaBtn2: { ...DEFAULT_BILINGUAL },
};

// ─── Collapsible Section ──────────────────────────────────────────────────────

function CollapsibleSection({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-6 py-4 text-left hover:bg-muted/30 transition-colors rounded-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-electric-500/10 text-electric-500">
            {icon}
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        {open ? (
          <ChevronDown size={18} className="text-foreground/50" />
        ) : (
          <ChevronRight size={18} className="text-foreground/50" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-6 pt-2 border-t border-border">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AboutTab({
  showToast,
}: {
  showToast: (type: 'success' | 'error', msg: string) => void;
}) {
  const [data, setData] = useState<AboutData>(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/about');
      if (!res.ok) throw new Error('Failed to fetch about page data');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load about page data');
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
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to save about page data');
      showToast('success', 'About page saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save about page data');
    } finally {
      setSaving(false);
    }
  };

  // ─── Update Helpers ───────────────────────────────────────────────────────

  const updateBilingual = (field: keyof AboutData, lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      [field]: { ...(prev[field] as BilingualText), [lang]: value },
    }));
  };

  const updateHeroTrust = (lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      heroTrust: {
        ...prev.heroTrust,
        [lang]: value.split(',').map((s) => s.trim()),
      },
    }));
  };

  // Core Values
  const addCoreValue = () => {
    setData((prev) => ({
      ...prev,
      coreValues: [
        ...prev.coreValues,
        { title: { ar: '', en: '' }, description: { ar: '', en: '' } },
      ],
    }));
  };

  const removeCoreValue = (index: number) => {
    setData((prev) => ({
      ...prev,
      coreValues: prev.coreValues.filter((_, i) => i !== index),
    }));
  };

  const updateCoreValue = (index: number, field: 'title' | 'description', lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      coreValues: prev.coreValues.map((item, i) =>
        i === index ? { ...item, [field]: { ...item[field], [lang]: value } } : item
      ),
    }));
  };

  // Why Choose Us
  const addWhyChooseItem = () => {
    setData((prev) => ({
      ...prev,
      whyChooseItems: [
        ...prev.whyChooseItems,
        { title: { ar: '', en: '' }, description: { ar: '', en: '' } },
      ],
    }));
  };

  const removeWhyChooseItem = (index: number) => {
    setData((prev) => ({
      ...prev,
      whyChooseItems: prev.whyChooseItems.filter((_, i) => i !== index),
    }));
  };

  const updateWhyChooseItem = (index: number, field: 'title' | 'description', lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      whyChooseItems: prev.whyChooseItems.map((item, i) =>
        i === index ? { ...item, [field]: { ...item[field], [lang]: value } } : item
      ),
    }));
  };

  // Stats
  const addStat = () => {
    setData((prev) => ({
      ...prev,
      stats: [...prev.stats, { value: '', label: { ar: '', en: '' } }],
    }));
  };

  const removeStat = (index: number) => {
    setData((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== index),
    }));
  };

  const updateStatValue = (index: number, value: string) => {
    setData((prev) => ({
      ...prev,
      stats: prev.stats.map((item, i) =>
        i === index ? { ...item, value } : item
      ),
    }));
  };

  const updateStatLabel = (index: number, lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      stats: prev.stats.map((item, i) =>
        i === index ? { ...item, label: { ...item.label, [lang]: value } } : item
      ),
    }));
  };

  // Sectors
  const addSector = () => {
    setData((prev) => ({
      ...prev,
      sectors: [...prev.sectors, { ar: '', en: '' }],
    }));
  };

  const removeSector = (index: number) => {
    setData((prev) => ({
      ...prev,
      sectors: prev.sectors.filter((_, i) => i !== index),
    }));
  };

  const updateSector = (index: number, lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      sectors: prev.sectors.map((item, i) =>
        i === index ? { ...item, [lang]: value } : item
      ),
    }));
  };

  // Process Steps
  const addProcessStep = () => {
    setData((prev) => ({
      ...prev,
      processSteps: [
        ...prev.processSteps,
        { title: { ar: '', en: '' }, description: { ar: '', en: '' } },
      ],
    }));
  };

  const removeProcessStep = (index: number) => {
    setData((prev) => ({
      ...prev,
      processSteps: prev.processSteps.filter((_, i) => i !== index),
    }));
  };

  const updateProcessStep = (index: number, field: 'title' | 'description', lang: 'ar' | 'en', value: string) => {
    setData((prev) => ({
      ...prev,
      processSteps: prev.processSteps.map((item, i) =>
        i === index ? { ...item, [field]: { ...item[field], [lang]: value } } : item
      ),
    }));
  };

  // ─── Render ─────────────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4 pb-24">
      {/* 1. Hero Section */}
      <CollapsibleSection title="Hero Section" icon={<Sparkles size={18} />} defaultOpen>
        <div className="space-y-5">
          <BilingualInput
            label="Eyebrow Text"
            valueAr={data.heroEyebrow.ar}
            valueEn={data.heroEyebrow.en}
            onChange={(lang, val) => updateBilingual('heroEyebrow', lang, val)}
            placeholder="e.g. About Us"
          />
          <BilingualInput
            label="Headline"
            valueAr={data.heroHeadline.ar}
            valueEn={data.heroHeadline.en}
            onChange={(lang, val) => updateBilingual('heroHeadline', lang, val)}
            placeholder="Main headline"
          />
          <BilingualInput
            label="Subheadline"
            valueAr={data.heroSubheadline.ar}
            valueEn={data.heroSubheadline.en}
            onChange={(lang, val) => updateBilingual('heroSubheadline', lang, val)}
            type="textarea"
            placeholder="Supporting text under the headline"
          />
          <BilingualInput
            label="CTA Button 1"
            valueAr={data.heroCta1.ar}
            valueEn={data.heroCta1.en}
            onChange={(lang, val) => updateBilingual('heroCta1', lang, val)}
            placeholder="e.g. Contact Us"
          />
          <BilingualInput
            label="CTA Button 2"
            valueAr={data.heroCta2.ar}
            valueEn={data.heroCta2.en}
            onChange={(lang, val) => updateBilingual('heroCta2', lang, val)}
            placeholder="e.g. Our Services"
          />
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Image size={16} className="text-electric-500" />
              Hero Image URL
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={data.heroImage}
              onChange={(e) => setData((prev) => ({ ...prev, heroImage: e.target.value }))}
              placeholder="https://example.com/hero-image.jpg"
            />
          </div>

          {/* Hero Trust Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                Trust Items
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 uppercase tracking-wider">EN</span>
              </label>
              <input
                type="text"
                className={INPUT_CLASS}
                dir="ltr"
                value={data.heroTrust.en.join(', ')}
                onChange={(e) => updateHeroTrust('en', e.target.value)}
                placeholder="Item 1, Item 2, Item 3"
              />
              <p className="text-xs text-foreground/50 mt-1">Comma-separated list</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                Trust Items
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 uppercase tracking-wider">AR</span>
              </label>
              <input
                type="text"
                className={INPUT_CLASS}
                dir="rtl"
                value={data.heroTrust.ar.join(', ')}
                onChange={(e) => updateHeroTrust('ar', e.target.value)}
                placeholder="عنصر 1, عنصر 2, عنصر 3"
              />
              <p className="text-xs text-foreground/50 mt-1 text-right">Comma-separated list</p>
            </div>
          </div>

          {/* Floating Stat */}
          <div className="p-4 rounded-xl border border-border/50 bg-muted/20 space-y-4">
            <p className="text-sm font-semibold text-foreground/70">Floating Stat Badge</p>
            <BilingualInput
              label="Value"
              valueAr={data.heroFloatingStatValue.ar}
              valueEn={data.heroFloatingStatValue.en}
              onChange={(lang, val) => updateBilingual('heroFloatingStatValue', lang, val)}
              placeholder="e.g. 15+"
            />
            <BilingualInput
              label="Label"
              valueAr={data.heroFloatingStatLabel.ar}
              valueEn={data.heroFloatingStatLabel.en}
              onChange={(lang, val) => updateBilingual('heroFloatingStatLabel', lang, val)}
              placeholder="e.g. Years of Experience"
            />
          </div>
        </div>
      </CollapsibleSection>

      {/* 2. Company Overview */}
      <CollapsibleSection title="Company Overview" icon={<Building2 size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Who We Are - Heading"
            valueAr={data.whoWeAreHeading.ar}
            valueEn={data.whoWeAreHeading.en}
            onChange={(lang, val) => updateBilingual('whoWeAreHeading', lang, val)}
            placeholder="e.g. Who We Are"
          />
          <BilingualInput
            label="Who We Are - Text"
            valueAr={data.whoWeAreText.ar}
            valueEn={data.whoWeAreText.en}
            onChange={(lang, val) => updateBilingual('whoWeAreText', lang, val)}
            type="textarea"
            placeholder="Company description text"
          />
        </div>
      </CollapsibleSection>

      {/* 3. Mission & Vision */}
      <CollapsibleSection title="Mission & Vision" icon={<Target size={18} />}>
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-foreground/70 border-b border-border pb-2">Mission</p>
            <BilingualInput
              label="Heading"
              valueAr={data.missionHeading.ar}
              valueEn={data.missionHeading.en}
              onChange={(lang, val) => updateBilingual('missionHeading', lang, val)}
              placeholder="e.g. Our Mission"
            />
            <BilingualInput
              label="Text"
              valueAr={data.missionText.ar}
              valueEn={data.missionText.en}
              onChange={(lang, val) => updateBilingual('missionText', lang, val)}
              type="textarea"
              placeholder="Mission statement"
            />
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-foreground/70 border-b border-border pb-2">Vision</p>
            <BilingualInput
              label="Heading"
              valueAr={data.visionHeading.ar}
              valueEn={data.visionHeading.en}
              onChange={(lang, val) => updateBilingual('visionHeading', lang, val)}
              placeholder="e.g. Our Vision"
            />
            <BilingualInput
              label="Text"
              valueAr={data.visionText.ar}
              valueEn={data.visionText.en}
              onChange={(lang, val) => updateBilingual('visionText', lang, val)}
              type="textarea"
              placeholder="Vision statement"
            />
          </div>
        </div>
      </CollapsibleSection>

      {/* 4. Core Values */}
      <CollapsibleSection title="Core Values" icon={<Heart size={18} />}>
        <div className="space-y-4">
          {data.coreValues.length === 0 && (
            <p className="text-sm text-foreground/50">No core values yet. Click &quot;Add Value&quot; to create one.</p>
          )}
          {data.coreValues.map((item, index) => (
            <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Value {index + 1}
                  {item.title.en && ` — ${item.title.en}`}
                </span>
                <button
                  type="button"
                  className={BTN_DANGER + ' !px-3 !py-1.5 !text-xs'}
                  onClick={() => removeCoreValue(index)}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
              <BilingualInput
                label="Title"
                valueAr={item.title.ar}
                valueEn={item.title.en}
                onChange={(lang, val) => updateCoreValue(index, 'title', lang, val)}
                placeholder="Value title"
              />
              <BilingualInput
                label="Description"
                valueAr={item.description.ar}
                valueEn={item.description.en}
                onChange={(lang, val) => updateCoreValue(index, 'description', lang, val)}
                type="textarea"
                placeholder="Value description"
              />
            </div>
          ))}
          <button type="button" className={BTN_SECONDARY} onClick={addCoreValue}>
            <Plus size={16} />
            Add Value
          </button>
        </div>
      </CollapsibleSection>

      {/* 5. Why Choose Us */}
      <CollapsibleSection title="Why Choose Us" icon={<Award size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Section Title"
            valueAr={data.whyChooseTitle.ar}
            valueEn={data.whyChooseTitle.en}
            onChange={(lang, val) => updateBilingual('whyChooseTitle', lang, val)}
            placeholder="e.g. Why Choose Us"
          />
          <div className="space-y-4">
            {data.whyChooseItems.length === 0 && (
              <p className="text-sm text-foreground/50">No items yet. Click &quot;Add Item&quot; to create one.</p>
            )}
            {data.whyChooseItems.map((item, index) => (
              <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Item {index + 1}
                    {item.title.en && ` — ${item.title.en}`}
                  </span>
                  <button
                    type="button"
                    className={BTN_DANGER + ' !px-3 !py-1.5 !text-xs'}
                    onClick={() => removeWhyChooseItem(index)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
                <BilingualInput
                  label="Title"
                  valueAr={item.title.ar}
                  valueEn={item.title.en}
                  onChange={(lang, val) => updateWhyChooseItem(index, 'title', lang, val)}
                  placeholder="Item title"
                />
                <BilingualInput
                  label="Description"
                  valueAr={item.description.ar}
                  valueEn={item.description.en}
                  onChange={(lang, val) => updateWhyChooseItem(index, 'description', lang, val)}
                  type="textarea"
                  placeholder="Item description"
                />
              </div>
            ))}
            <button type="button" className={BTN_SECONDARY} onClick={addWhyChooseItem}>
              <Plus size={16} />
              Add Item
            </button>
          </div>
        </div>
      </CollapsibleSection>

      {/* 6. Statistics */}
      <CollapsibleSection title="Statistics" icon={<BarChart3 size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Section Title"
            valueAr={data.statsTitle.ar}
            valueEn={data.statsTitle.en}
            onChange={(lang, val) => updateBilingual('statsTitle', lang, val)}
            placeholder="e.g. Our Numbers"
          />
          <div className="space-y-4">
            {data.stats.length === 0 && (
              <p className="text-sm text-foreground/50">No statistics yet. Click &quot;Add Stat&quot; to create one.</p>
            )}
            {data.stats.map((item, index) => (
              <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Stat {index + 1}
                    {item.value && ` — ${item.value}`}
                  </span>
                  <button
                    type="button"
                    className={BTN_DANGER + ' !px-3 !py-1.5 !text-xs'}
                    onClick={() => removeStat(index)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Value</label>
                  <input
                    type="text"
                    className={INPUT_CLASS}
                    value={item.value}
                    onChange={(e) => updateStatValue(index, e.target.value)}
                    placeholder="e.g. 500+"
                  />
                </div>
                <BilingualInput
                  label="Label"
                  valueAr={item.label.ar}
                  valueEn={item.label.en}
                  onChange={(lang, val) => updateStatLabel(index, lang, val)}
                  placeholder="e.g. Projects Completed"
                />
              </div>
            ))}
            <button type="button" className={BTN_SECONDARY} onClick={addStat}>
              <Plus size={16} />
              Add Stat
            </button>
          </div>
        </div>
      </CollapsibleSection>

      {/* 7. Sectors */}
      <CollapsibleSection title="Sectors" icon={<Layers size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Section Title"
            valueAr={data.sectorsTitle.ar}
            valueEn={data.sectorsTitle.en}
            onChange={(lang, val) => updateBilingual('sectorsTitle', lang, val)}
            placeholder="e.g. Sectors We Serve"
          />
          <div className="space-y-4">
            {data.sectors.length === 0 && (
              <p className="text-sm text-foreground/50">No sectors yet. Click &quot;Add Sector&quot; to create one.</p>
            )}
            {data.sectors.map((item, index) => (
              <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Sector {index + 1}
                    {item.en && ` — ${item.en}`}
                  </span>
                  <button
                    type="button"
                    className={BTN_DANGER + ' !px-3 !py-1.5 !text-xs'}
                    onClick={() => removeSector(index)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
                <BilingualInput
                  label="Sector Name"
                  valueAr={item.ar}
                  valueEn={item.en}
                  onChange={(lang, val) => updateSector(index, lang, val)}
                  placeholder="Sector name"
                />
              </div>
            ))}
            <button type="button" className={BTN_SECONDARY} onClick={addSector}>
              <Plus size={16} />
              Add Sector
            </button>
          </div>
        </div>
      </CollapsibleSection>

      {/* 8. Work Process */}
      <CollapsibleSection title="Work Process" icon={<GitBranch size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Section Title"
            valueAr={data.processTitle.ar}
            valueEn={data.processTitle.en}
            onChange={(lang, val) => updateBilingual('processTitle', lang, val)}
            placeholder="e.g. How We Work"
          />
          <div className="space-y-4">
            {data.processSteps.length === 0 && (
              <p className="text-sm text-foreground/50">No steps yet. Click &quot;Add Step&quot; to create one.</p>
            )}
            {data.processSteps.map((item, index) => (
              <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-electric-500/10 text-electric-500 text-[10px] font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {item.title.en || `Step ${index + 1}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={BTN_DANGER + ' !px-3 !py-1.5 !text-xs'}
                    onClick={() => removeProcessStep(index)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
                <BilingualInput
                  label="Title"
                  valueAr={item.title.ar}
                  valueEn={item.title.en}
                  onChange={(lang, val) => updateProcessStep(index, 'title', lang, val)}
                  placeholder="Step title"
                />
                <BilingualInput
                  label="Description"
                  valueAr={item.description.ar}
                  valueEn={item.description.en}
                  onChange={(lang, val) => updateProcessStep(index, 'description', lang, val)}
                  type="textarea"
                  placeholder="Step description"
                />
              </div>
            ))}
            <button type="button" className={BTN_SECONDARY} onClick={addProcessStep}>
              <Plus size={16} />
              Add Step
            </button>
          </div>
        </div>
      </CollapsibleSection>

      {/* 9. CTA Section */}
      <CollapsibleSection title="CTA Section" icon={<Megaphone size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.ctaTitle.ar}
            valueEn={data.ctaTitle.en}
            onChange={(lang, val) => updateBilingual('ctaTitle', lang, val)}
            placeholder="e.g. Ready to Get Started?"
          />
          <BilingualInput
            label="Text"
            valueAr={data.ctaText.ar}
            valueEn={data.ctaText.en}
            onChange={(lang, val) => updateBilingual('ctaText', lang, val)}
            type="textarea"
            placeholder="Supporting CTA text"
          />
          <BilingualInput
            label="Button 1"
            valueAr={data.ctaBtn1.ar}
            valueEn={data.ctaBtn1.en}
            onChange={(lang, val) => updateBilingual('ctaBtn1', lang, val)}
            placeholder="e.g. Contact Us"
          />
          <BilingualInput
            label="Button 2"
            valueAr={data.ctaBtn2.ar}
            valueEn={data.ctaBtn2.en}
            onChange={(lang, val) => updateBilingual('ctaBtn2', lang, val)}
            placeholder="e.g. View Projects"
          />
        </div>
      </CollapsibleSection>

      {/* Sticky Save Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-end">
          <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
