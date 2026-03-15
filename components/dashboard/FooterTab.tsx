'use client';

import { useState, useEffect, useCallback } from 'react';
import { Save } from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  BTN_PRIMARY,
  LoadingSpinner,
} from './ui';

interface BilingualText {
  ar: string;
  en: string;
}

interface FooterData {
  about: BilingualText;
  quickLinksTitle: BilingualText;
  servicesTitle: BilingualText;
  contactTitle: BilingualText;
  rights: BilingualText;
  privacy: BilingualText;
  terms: BilingualText;
}

const DEFAULT_FOOTER: FooterData = {
  about: { ar: '', en: '' },
  quickLinksTitle: { ar: '', en: '' },
  servicesTitle: { ar: '', en: '' },
  contactTitle: { ar: '', en: '' },
  rights: { ar: '', en: '' },
  privacy: { ar: '', en: '' },
  terms: { ar: '', en: '' },
};

export default function FooterTab({
  showToast,
}: {
  showToast: (type: 'success' | 'error', msg: string) => void;
}) {
  const [footer, setFooter] = useState<FooterData>(DEFAULT_FOOTER);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchFooter = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/footer');
      if (!res.ok) throw new Error('Failed to fetch footer data');
      const data = await res.json();
      setFooter(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load footer data');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchFooter();
  }, [fetchFooter]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/footer', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(footer),
      });
      if (!res.ok) throw new Error('Failed to save footer data');
      showToast('success', 'Footer saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save footer data');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (
    field: keyof FooterData,
    lang: 'ar' | 'en',
    value: string
  ) => {
    setFooter((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* About Text */}
      <CardShell title="About Text">
        <BilingualInput
          label="About"
          valueAr={footer.about.ar}
          valueEn={footer.about.en}
          onChange={(lang, val) => updateField('about', lang, val)}
          type="textarea"
          placeholder="Footer about description"
        />
      </CardShell>

      {/* Section Titles */}
      <CardShell title="Section Titles">
        <div className="space-y-5">
          <BilingualInput
            label="Quick Links Title"
            valueAr={footer.quickLinksTitle.ar}
            valueEn={footer.quickLinksTitle.en}
            onChange={(lang, val) => updateField('quickLinksTitle', lang, val)}
            placeholder="Quick Links"
          />
          <BilingualInput
            label="Services Title"
            valueAr={footer.servicesTitle.ar}
            valueEn={footer.servicesTitle.en}
            onChange={(lang, val) => updateField('servicesTitle', lang, val)}
            placeholder="Our Services"
          />
          <BilingualInput
            label="Contact Title"
            valueAr={footer.contactTitle.ar}
            valueEn={footer.contactTitle.en}
            onChange={(lang, val) => updateField('contactTitle', lang, val)}
            placeholder="Contact Info"
          />
        </div>
      </CardShell>

      {/* Bottom Bar */}
      <CardShell title="Bottom Bar">
        <div className="space-y-5">
          <BilingualInput
            label="Rights Text"
            valueAr={footer.rights.ar}
            valueEn={footer.rights.en}
            onChange={(lang, val) => updateField('rights', lang, val)}
            placeholder="All rights reserved"
          />
          <BilingualInput
            label="Privacy Link Text"
            valueAr={footer.privacy.ar}
            valueEn={footer.privacy.en}
            onChange={(lang, val) => updateField('privacy', lang, val)}
            placeholder="Privacy Policy"
          />
          <BilingualInput
            label="Terms Link Text"
            valueAr={footer.terms.ar}
            valueEn={footer.terms.en}
            onChange={(lang, val) => updateField('terms', lang, val)}
            placeholder="Terms & Conditions"
          />
        </div>
      </CardShell>

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Footer'}
        </button>
      </div>
    </div>
  );
}
