'use client';

import { useState, useEffect, useCallback } from 'react';
import { Save, Globe, Instagram, Linkedin, Youtube, Twitter, MapPin } from 'lucide-react';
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

interface SiteSettings {
  businessName: BilingualText;
  tagline: BilingualText;
  phone: string;
  whatsapp: string;
  email: string;
  address: BilingualText;
  workingHours: BilingualText;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  mapEmbedUrl: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  businessName: { ar: '', en: '' },
  tagline: { ar: '', en: '' },
  phone: '',
  whatsapp: '',
  email: '',
  address: { ar: '', en: '' },
  workingHours: { ar: '', en: '' },
  socialLinks: { facebook: '', twitter: '', instagram: '', linkedin: '', youtube: '' },
  mapEmbedUrl: '',
};

export default function SettingsTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/settings');
      if (!res.ok) throw new Error('Failed to fetch settings');
      const data = await res.json();
      setSettings(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load settings');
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
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error('Failed to save settings');
      showToast('success', 'Settings saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const updateBilingual = (
    field: 'businessName' | 'tagline' | 'address' | 'workingHours',
    lang: 'ar' | 'en',
    value: string
  ) => {
    setSettings((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  const updateSocial = (key: keyof SiteSettings['socialLinks'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Business Info */}
      <CardShell title="Business Info">
        <div className="space-y-5">
          <BilingualInput
            label="Business Name"
            valueAr={settings.businessName.ar}
            valueEn={settings.businessName.en}
            onChange={(lang, val) => updateBilingual('businessName', lang, val)}
            placeholder="Enter business name"
          />
          <BilingualInput
            label="Tagline"
            valueAr={settings.tagline.ar}
            valueEn={settings.tagline.en}
            onChange={(lang, val) => updateBilingual('tagline', lang, val)}
            placeholder="Enter tagline"
          />
        </div>
      </CardShell>

      {/* Contact Details */}
      <CardShell title="Contact Details">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={settings.phone}
              onChange={(e) => setSettings((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+966 ..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">WhatsApp</label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={settings.whatsapp}
              onChange={(e) => setSettings((p) => ({ ...p, whatsapp: e.target.value }))}
              placeholder="+966 ..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
            <input
              type="email"
              className={INPUT_CLASS}
              value={settings.email}
              onChange={(e) => setSettings((p) => ({ ...p, email: e.target.value }))}
              placeholder="info@example.com"
            />
          </div>
        </div>
      </CardShell>

      {/* Address & Hours */}
      <CardShell title="Address & Working Hours">
        <div className="space-y-5">
          <BilingualInput
            label="Address"
            valueAr={settings.address.ar}
            valueEn={settings.address.en}
            onChange={(lang, val) => updateBilingual('address', lang, val)}
            placeholder="Enter address"
          />
          <BilingualInput
            label="Working Hours"
            valueAr={settings.workingHours.ar}
            valueEn={settings.workingHours.en}
            onChange={(lang, val) => updateBilingual('workingHours', lang, val)}
            placeholder="e.g. Sun-Thu 9AM-6PM"
          />
        </div>
      </CardShell>

      {/* Social Links */}
      <CardShell title="Social Links">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Globe size={16} className="text-blue-500" />
              Facebook
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={settings.socialLinks.facebook}
              onChange={(e) => updateSocial('facebook', e.target.value)}
              placeholder="https://facebook.com/..."
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Twitter size={16} className="text-sky-500" />
              Twitter
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={settings.socialLinks.twitter}
              onChange={(e) => updateSocial('twitter', e.target.value)}
              placeholder="https://twitter.com/..."
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Instagram size={16} className="text-pink-500" />
              Instagram
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={settings.socialLinks.instagram}
              onChange={(e) => updateSocial('instagram', e.target.value)}
              placeholder="https://instagram.com/..."
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Linkedin size={16} className="text-blue-600" />
              LinkedIn
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={settings.socialLinks.linkedin}
              onChange={(e) => updateSocial('linkedin', e.target.value)}
              placeholder="https://linkedin.com/..."
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Youtube size={16} className="text-red-500" />
              YouTube
            </label>
            <input
              type="url"
              className={INPUT_CLASS}
              value={settings.socialLinks.youtube}
              onChange={(e) => updateSocial('youtube', e.target.value)}
              placeholder="https://youtube.com/..."
            />
          </div>
        </div>
      </CardShell>

      {/* Map */}
      <CardShell title="Map">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
            <MapPin size={16} className="text-electric-500" />
            Map Embed URL
          </label>
          <input
            type="url"
            className={INPUT_CLASS}
            value={settings.mapEmbedUrl}
            onChange={(e) => setSettings((p) => ({ ...p, mapEmbedUrl: e.target.value }))}
            placeholder="https://www.google.com/maps/embed?..."
          />
        </div>
      </CardShell>

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
