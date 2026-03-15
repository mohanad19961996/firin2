'use client';

import { useState, useEffect, useCallback } from 'react';
import { Save, Image, AtSign } from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  INPUT_CLASS,
  BTN_PRIMARY,
  LoadingSpinner,
} from './ui';

interface BilingualText {
  ar: string;
  en: string;
}

interface SEOSettings {
  titleTemplate: BilingualText;
  defaultDescription: BilingualText;
  ogImage: string;
  twitterHandle: string;
}

const DEFAULT_SEO: SEOSettings = {
  titleTemplate: { ar: '', en: '' },
  defaultDescription: { ar: '', en: '' },
  ogImage: '',
  twitterHandle: '',
};

export default function SEOTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [seo, setSeo] = useState<SEOSettings>(DEFAULT_SEO);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSeo = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/seo');
      if (!res.ok) throw new Error('Failed to fetch SEO settings');
      const data = await res.json();
      setSeo(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load SEO settings');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchSeo();
  }, [fetchSeo]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seo),
      });
      if (!res.ok) throw new Error('Failed to save SEO settings');
      showToast('success', 'SEO settings saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save SEO settings');
    } finally {
      setSaving(false);
    }
  };

  const updateBilingual = (
    field: 'titleTemplate' | 'defaultDescription',
    lang: 'ar' | 'en',
    value: string
  ) => {
    setSeo((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Title Template */}
      <CardShell title="Title Template" subtitle="Use %s as a placeholder for the page title">
        <BilingualInput
          label="Title Template"
          valueAr={seo.titleTemplate.ar}
          valueEn={seo.titleTemplate.en}
          onChange={(lang, val) => updateBilingual('titleTemplate', lang, val)}
          placeholder="e.g. %s | Brand Name"
        />
      </CardShell>

      {/* Default Description */}
      <CardShell title="Default Description" subtitle="Fallback meta description for pages without one">
        <BilingualInput
          label="Description"
          valueAr={seo.defaultDescription.ar}
          valueEn={seo.defaultDescription.en}
          onChange={(lang, val) => updateBilingual('defaultDescription', lang, val)}
          type="textarea"
          placeholder="Enter default meta description"
        />
      </CardShell>

      {/* Social / Meta */}
      <CardShell title="Social & Meta" subtitle="Open Graph and Twitter card settings">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Image size={16} className="text-electric-500" />
              OG Image URL
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={seo.ogImage}
              onChange={(e) => setSeo((p) => ({ ...p, ogImage: e.target.value }))}
              placeholder="https://example.com/og-image.jpg"
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <AtSign size={16} className="text-sky-500" />
              Twitter Handle
            </label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={seo.twitterHandle}
              onChange={(e) => setSeo((p) => ({ ...p, twitterHandle: e.target.value }))}
              placeholder="@brand"
            />
          </div>
        </div>
      </CardShell>

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save SEO Settings'}
        </button>
      </div>
    </div>
  );
}
