'use client';

import { useState, useEffect, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  MessageSquareQuote,
  Loader2,
  User,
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

interface Testimonial {
  id: string;
  name: BilingualText;
  role: BilingualText;
  text: BilingualText;
  avatar: string;
  rating: number;
  featured: boolean;
  visible: boolean;
  sortOrder: number;
}

type TestimonialDraft = Omit<Testimonial, 'id'>;

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const blankDraft = (): TestimonialDraft => ({
  name: { ar: 'اسم العميل', en: 'Customer Name' },
  role: { ar: 'مدير مشروع', en: 'Project Manager' },
  text: { ar: 'تجربة ممتازة مع الفريق', en: 'Excellent experience with the team' },
  avatar: '',
  rating: 5,
  featured: false,
  visible: true,
  sortOrder: 0,
});

// ─── Star Rating Component ──────────────────────────────────────────────────

function StarRating({
  value,
  onChange,
  readonly = false,
  size = 20,
}: {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
  size?: number;
}) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = readonly ? star <= value : star <= (hovered || value);
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            className={`transition-colors ${
              readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
            } transition-transform`}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
          >
            <Star
              size={size}
              className={
                active
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-none text-foreground/20'
              }
            />
          </button>
        );
      })}
    </div>
  );
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function TestimonialsTab({ showToast }: Props) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TestimonialDraft>(blankDraft());

  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────

  const fetchTestimonials = useCallback(async () => {
    try {
      const res = await fetch('/api/testimonials');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setTestimonials(data);
    } catch {
      showToast('error', 'Failed to load testimonials');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  // ── Helpers ─────────────────────────────────────────────────────────────

  const openAdd = () => {
    setEditingId(null);
    setDraft(blankDraft());
    setModalOpen(true);
  };

  const openEdit = (t: Testimonial) => {
    setEditingId(t.id);
    setDraft({
      name: { ...t.name },
      role: { ...t.role },
      text: { ...t.text },
      avatar: t.avatar,
      rating: t.rating,
      featured: t.featured,
      visible: t.visible,
      sortOrder: t.sortOrder,
    });
    setModalOpen(true);
  };

  const setBilingual = (field: 'name' | 'role' | 'text', lang: 'ar' | 'en', val: string) => {
    setDraft((d) => ({ ...d, [field]: { ...d[field], [lang]: val } }));
  };

  // ── Save ────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!draft.name.en.trim()) {
      showToast('error', 'English name is required');
      return;
    }
    setSaving(true);
    try {
      const body = editingId
        ? { ...draft, id: editingId }
        : { ...draft, id: uuid() };
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save');
      showToast('success', editingId ? 'Testimonial updated' : 'Testimonial created');
      setModalOpen(false);
      fetchTestimonials();
    } catch {
      showToast('error', 'Failed to save testimonial');
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/testimonials', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('success', 'Testimonial deleted');
      setDeleteTarget(null);
      fetchTestimonials();
    } catch {
      showToast('error', 'Failed to delete testimonial');
    }
  };

  // ── Inline Toggle ─────────────────────────────────────────────────────

  const toggleField = async (t: Testimonial, field: 'visible' | 'featured') => {
    try {
      const updated = { ...t, [field]: !t[field] };
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update');
      fetchTestimonials();
    } catch {
      showToast('error', 'Failed to update testimonial');
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  const sorted = [...testimonials].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Testimonials</h2>
          <p className="text-sm text-foreground/60 mt-1">
            Manage customer testimonials shown on the website
          </p>
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
          <Plus size={18} /> Add Testimonial
        </button>
      </div>

      {/* Grid */}
      {sorted.length === 0 ? (
        <EmptyState
          icon={<MessageSquareQuote className="w-8 h-8 text-foreground/30" />}
          title="No testimonials yet"
          description="Add your first customer testimonial."
          action={
            <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
              <Plus size={18} /> Add Testimonial
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sorted.map((t) => (
            <CardShell key={t.id}>
              <div className="flex gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.name.en}
                      className="w-12 h-12 rounded-full object-cover border-2 border-border"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center">
                      <User size={20} className="text-foreground/40" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-foreground">{t.name.en}</h3>
                        {t.featured && <Badge variant="purple">Featured</Badge>}
                        {!t.visible && <Badge variant="default">Hidden</Badge>}
                      </div>
                      <p className="text-xs text-foreground/60">{t.role.en}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        className={BTN_ICON}
                        onClick={() => openEdit(t)}
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className={BTN_ICON + ' hover:!text-red-500'}
                        onClick={() => setDeleteTarget(t)}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-1.5">
                    <StarRating value={t.rating} readonly size={14} />
                  </div>

                  <p className="text-sm text-foreground/70 mt-2 line-clamp-3">
                    {t.text.en}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <ToggleSwitch
                      checked={t.visible}
                      onChange={() => toggleField(t, 'visible')}
                      label="Visible"
                      size="sm"
                    />
                    <ToggleSwitch
                      checked={t.featured}
                      onChange={() => toggleField(t, 'featured')}
                      label="Featured"
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </CardShell>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Testimonial'}
        subtitle="Fill in all fields for both languages"
        size="lg"
      >
        <div className="space-y-5">
          <BilingualInput
            label="Name"
            valueEn={draft.name.en}
            valueAr={draft.name.ar}
            onChange={(lang, val) => setBilingual('name', lang, val)}
            placeholder="Customer name"
          />
          <BilingualInput
            label="Role"
            valueEn={draft.role.en}
            valueAr={draft.role.ar}
            onChange={(lang, val) => setBilingual('role', lang, val)}
            placeholder="e.g. CEO, Customer"
          />
          <BilingualInput
            label="Testimonial Text"
            valueEn={draft.text.en}
            valueAr={draft.text.ar}
            onChange={(lang, val) => setBilingual('text', lang, val)}
            type="textarea"
            placeholder="What the customer said..."
          />

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Avatar URL</label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={draft.avatar}
              onChange={(e) => setDraft((d) => ({ ...d, avatar: e.target.value }))}
              placeholder="https://example.com/avatar.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Rating</label>
            <StarRating
              value={draft.rating}
              onChange={(v) => setDraft((d) => ({ ...d, rating: v }))}
              size={28}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Sort Order</label>
              <input
                type="number"
                className={INPUT_CLASS}
                value={draft.sortOrder}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, sortOrder: parseInt(e.target.value, 10) || 0 }))
                }
                min={0}
              />
            </div>
            <div className="flex items-center gap-6 pb-1">
              <ToggleSwitch
                checked={draft.visible}
                onChange={(v) => setDraft((d) => ({ ...d, visible: v }))}
                label="Visible"
              />
              <ToggleSwitch
                checked={draft.featured}
                onChange={(v) => setDraft((d) => ({ ...d, featured: v }))}
                label="Featured"
              />
            </div>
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
              {editingId ? 'Update Testimonial' : 'Create Testimonial'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Testimonial"
        message={`Are you sure you want to delete the testimonial from "${deleteTarget?.name.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
