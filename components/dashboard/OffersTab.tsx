'use client';

import { useState, useEffect, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import {
  Plus,
  Pencil,
  Trash2,
  Tag,
  Eye,
  EyeOff,
  Timer,
  Calendar,
  Loader2,
} from 'lucide-react';
import {
  BilingualInput,
  ToggleSwitch,
  CardShell,
  Badge,
  Modal,
  ConfirmDialog,
  LoadingSpinner,
  EmptyState,
  INPUT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_ICON,
} from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────

interface BilingualText {
  ar: string;
  en: string;
}

interface Offer {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  badge: BilingualText;
  ctaText: BilingualText;
  ctaLink: string;
  startDate: string;
  endDate: string;
  countdownActive: boolean;
  visible: boolean;
  theme: string;
  createdAt: string;
  updatedAt: string;
}

type OfferDraft = Omit<Offer, 'id' | 'createdAt' | 'updatedAt'>;

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const blankDraft = (): OfferDraft => ({
  title: { ar: 'عرض خاص جديد', en: 'New Special Offer' },
  subtitle: { ar: 'وصف العرض هنا', en: 'Offer description here' },
  badge: { ar: 'عرض', en: 'DEAL' },
  ctaText: { ar: 'احجز الآن', en: 'Book Now' },
  ctaLink: '/contact',
  startDate: new Date().toISOString().split('T')[0],
  endDate: '',
  countdownActive: true,
  visible: true,
  theme: 'default',
});

function getOfferStatus(start: string, end: string): { label: string; variant: 'success' | 'danger' | 'warning' } {
  const now = new Date();
  const s = new Date(start);
  const e = new Date(end);
  if (now < s) return { label: 'Upcoming', variant: 'warning' };
  if (now > e) return { label: 'Expired', variant: 'danger' };
  return { label: 'Active', variant: 'success' };
}

function formatDate(d: string): string {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function OffersTab({ showToast }: Props) {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<OfferDraft>(blankDraft());

  const [deleteTarget, setDeleteTarget] = useState<Offer | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────

  const fetchOffers = useCallback(async () => {
    try {
      const res = await fetch('/api/offers');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setOffers(data);
    } catch {
      showToast('error', 'Failed to load offers');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  // ── Helpers ─────────────────────────────────────────────────────────────

  const openAdd = () => {
    setEditingId(null);
    setDraft(blankDraft());
    setModalOpen(true);
  };

  const openEdit = (offer: Offer) => {
    setEditingId(offer.id);
    setDraft({
      title: { ...offer.title },
      subtitle: { ...offer.subtitle },
      badge: { ...offer.badge },
      ctaText: { ...offer.ctaText },
      ctaLink: offer.ctaLink,
      startDate: offer.startDate,
      endDate: offer.endDate,
      countdownActive: offer.countdownActive,
      visible: offer.visible,
      theme: offer.theme,
    });
    setModalOpen(true);
  };

  const setBilingual = (field: 'title' | 'subtitle' | 'badge' | 'ctaText', lang: 'ar' | 'en', val: string) => {
    setDraft((d) => ({ ...d, [field]: { ...d[field], [lang]: val } }));
  };

  // ── Save ────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!draft.title.en.trim()) {
      showToast('error', 'English title is required');
      return;
    }
    setSaving(true);
    try {
      const now = new Date().toISOString();
      const body = editingId
        ? { ...draft, id: editingId, updatedAt: now }
        : { ...draft, id: uuid(), createdAt: now, updatedAt: now };
      const res = await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save');
      showToast('success', editingId ? 'Offer updated' : 'Offer created');
      setModalOpen(false);
      fetchOffers();
    } catch {
      showToast('error', 'Failed to save offer');
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/offers', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('success', 'Offer deleted');
      setDeleteTarget(null);
      fetchOffers();
    } catch {
      showToast('error', 'Failed to delete offer');
    }
  };

  // ── Inline Toggle ─────────────────────────────────────────────────────

  const toggleOfferField = async (offer: Offer, field: 'visible' | 'countdownActive') => {
    try {
      const updated = { ...offer, [field]: !offer[field], updatedAt: new Date().toISOString() };
      const res = await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update');
      fetchOffers();
    } catch {
      showToast('error', 'Failed to update offer');
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Offers</h2>
          <p className="text-sm text-foreground/60 mt-1">
            Manage promotional offers displayed on the website
          </p>
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
          <Plus size={18} /> Add Offer
        </button>
      </div>

      {/* Cards List */}
      {offers.length === 0 ? (
        <EmptyState
          icon={<Tag className="w-8 h-8 text-foreground/30" />}
          title="No offers yet"
          description="Create your first promotional offer to get started."
          action={
            <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
              <Plus size={18} /> Add Offer
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {offers.map((offer) => {
            const status = getOfferStatus(offer.startDate, offer.endDate);
            return (
              <CardShell key={offer.id}>
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Left info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="font-semibold text-foreground text-lg truncate">
                        {offer.title.en}
                      </h3>
                      <Badge variant={status.variant}>{status.label}</Badge>
                      {offer.badge.en && <Badge variant="purple">{offer.badge.en}</Badge>}
                    </div>
                    {offer.title.ar && (
                      <p className="text-sm text-foreground/60 mb-2" dir="rtl">
                        {offer.title.ar}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-foreground/50 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDate(offer.startDate)} — {formatDate(offer.endDate)}
                      </span>
                      {offer.theme && (
                        <span className="px-2 py-0.5 rounded bg-foreground/5 font-medium">
                          {offer.theme}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="flex items-center gap-4">
                    <ToggleSwitch
                      checked={offer.visible}
                      onChange={() => toggleOfferField(offer, 'visible')}
                      label="Visible"
                      size="sm"
                    />
                    <ToggleSwitch
                      checked={offer.countdownActive}
                      onChange={() => toggleOfferField(offer, 'countdownActive')}
                      label="Countdown"
                      size="sm"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className={BTN_ICON}
                      onClick={() => openEdit(offer)}
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className={BTN_ICON + ' hover:!text-red-500'}
                      onClick={() => setDeleteTarget(offer)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </CardShell>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Offer' : 'Add Offer'}
        subtitle="Fill in all fields for both languages"
        size="lg"
      >
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueEn={draft.title.en}
            valueAr={draft.title.ar}
            onChange={(lang, val) => setBilingual('title', lang, val)}
            placeholder="Offer title"
          />
          <BilingualInput
            label="Subtitle"
            valueEn={draft.subtitle.en}
            valueAr={draft.subtitle.ar}
            onChange={(lang, val) => setBilingual('subtitle', lang, val)}
            placeholder="Short subtitle"
          />
          <BilingualInput
            label="Badge"
            valueEn={draft.badge.en}
            valueAr={draft.badge.ar}
            onChange={(lang, val) => setBilingual('badge', lang, val)}
            placeholder="e.g. NEW, HOT DEAL"
          />
          <BilingualInput
            label="CTA Text"
            valueEn={draft.ctaText.en}
            valueAr={draft.ctaText.ar}
            onChange={(lang, val) => setBilingual('ctaText', lang, val)}
            placeholder="Button text"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">CTA Link</label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={draft.ctaLink}
                onChange={(e) => setDraft((d) => ({ ...d, ctaLink: e.target.value }))}
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Start Date</label>
              <input
                type="date"
                className={INPUT_CLASS}
                value={draft.startDate}
                onChange={(e) => setDraft((d) => ({ ...d, startDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">End Date</label>
              <input
                type="date"
                className={INPUT_CLASS}
                value={draft.endDate}
                onChange={(e) => setDraft((d) => ({ ...d, endDate: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Theme</label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={draft.theme}
              onChange={(e) => setDraft((d) => ({ ...d, theme: e.target.value }))}
              placeholder="e.g. summer, ramadan, default"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <ToggleSwitch
              checked={draft.visible}
              onChange={(v) => setDraft((d) => ({ ...d, visible: v }))}
              label="Visible"
            />
            <ToggleSwitch
              checked={draft.countdownActive}
              onChange={(v) => setDraft((d) => ({ ...d, countdownActive: v }))}
              label="Countdown Active"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button
              type="button"
              className={BTN_SECONDARY}
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={BTN_PRIMARY}
              onClick={handleSave}
              disabled={saving}
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              {editingId ? 'Update Offer' : 'Create Offer'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Offer"
        message={`Are you sure you want to delete "${deleteTarget?.title.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
