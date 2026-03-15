'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuid } from 'uuid';
import { Plus, Pencil, Trash2, ArrowLeft, Loader2, Wrench, X } from 'lucide-react';
import {
  DataTable,
  BilingualInput,
  ToggleSwitch,
  CardShell,
  LoadingSpinner,
  EmptyState,
  ConfirmDialog,
  INPUT_CLASS,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_DANGER,
  BTN_ICON,
  BTN_GHOST,
} from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────

interface BilingualText {
  ar: string;
  en: string;
}

interface Service {
  id: string;
  slug: string;
  title: BilingualText;
  description: BilingualText;
  icon: string;
  image: string;
  features: BilingualText[];
  visible: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const emptyService = (): Service => ({
  id: '',
  slug: 'new-electrical-service',
  title: { ar: 'خدمة كهربائية جديدة', en: 'New Electrical Service' },
  description: { ar: 'وصف الخدمة الكهربائية هنا', en: 'Describe the electrical service here' },
  icon: 'wrench',
  image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
  features: [{ ar: 'ميزة جديدة', en: 'New feature' }],
  visible: true,
  featured: false,
  sortOrder: 0,
  createdAt: '',
  updatedAt: '',
});

// ─── Component ──────────────────────────────────────────────────────────────

export default function ServicesTab({ showToast }: Props) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);

  // ─── Fetch ──────────────────────────────────────────────────────────────

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/services');
      if (!res.ok) throw new Error('Failed to fetch services');
      const data = await res.json();
      setServices(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load services');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  // ─── Filtered Data ──────────────────────────────────────────────────────

  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          s.title.en.toLowerCase().includes(search.toLowerCase()) ||
          s.title.ar.includes(search)
      ),
    [services, search]
  );

  // ─── Save ───────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!editing) return;
    try {
      setSaving(true);
      const now = new Date().toISOString();
      const payload: Service = {
        ...editing,
        id: isNew ? uuid() : editing.id,
        createdAt: isNew ? now : editing.createdAt,
        updatedAt: now,
      };
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to save service');
      showToast('success', isNew ? 'Service created successfully' : 'Service updated successfully');
      setEditing(null);
      setIsNew(false);
      await fetchServices();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  // ─── Delete ─────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/services', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete service');
      showToast('success', 'Service deleted successfully');
      setDeleteTarget(null);
      await fetchServices();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to delete service');
    }
  };

  // ─── Inline Toggle ─────────────────────────────────────────────────────

  const toggleField = async (service: Service, field: 'visible' | 'featured') => {
    try {
      const updated = { ...service, [field]: !service[field], updatedAt: new Date().toISOString() };
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update service');
      await fetchServices();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to update');
    }
  };

  // ─── Feature Management Helpers ─────────────────────────────────────────

  const updateFeature = (index: number, lang: 'ar' | 'en', value: string) => {
    if (!editing) return;
    const features = [...editing.features];
    features[index] = { ...features[index], [lang]: value };
    setEditing({ ...editing, features });
  };

  const addFeature = () => {
    if (!editing) return;
    setEditing({ ...editing, features: [...editing.features, emptyBilingual()] });
  };

  const removeFeature = (index: number) => {
    if (!editing) return;
    const features = editing.features.filter((_, i) => i !== index);
    setEditing({ ...editing, features });
  };

  // ─── Edit View ──────────────────────────────────────────────────────────

  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={BTN_GHOST}
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <h2 className="text-xl font-bold text-foreground">
            {isNew ? 'Add Service' : 'Edit Service'}
          </h2>
        </div>

        <CardShell title="Basic Information">
          <div className="space-y-5">
            <BilingualInput
              label="Title"
              valueEn={editing.title.en}
              valueAr={editing.title.ar}
              onChange={(lang, val) =>
                setEditing({ ...editing, title: { ...editing.title, [lang]: val } })
              }
              placeholder="Service title"
            />
            <BilingualInput
              label="Description"
              valueEn={editing.description.en}
              valueAr={editing.description.ar}
              onChange={(lang, val) =>
                setEditing({ ...editing, description: { ...editing.description, [lang]: val } })
              }
              type="textarea"
              placeholder="Service description"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Slug</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="service-slug"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Icon</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={editing.icon}
                  onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                  placeholder="e.g. home, wrench, lightbulb"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Image URL</label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={editing.image}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                placeholder="https://images.unsplash.com/photo-..."
              />
            </div>
          </div>
        </CardShell>

        <CardShell title="Features" subtitle="Add bilingual feature descriptions">
          <div className="space-y-4">
            {editing.features.map((feature, i) => (
              <div key={i} className="relative border border-border rounded-xl p-4">
                <button
                  type="button"
                  className={`absolute top-2 right-2 ${BTN_ICON}`}
                  onClick={() => removeFeature(i)}
                >
                  <X size={16} />
                </button>
                <BilingualInput
                  label={`Feature ${i + 1}`}
                  valueEn={feature.en}
                  valueAr={feature.ar}
                  onChange={(lang, val) => updateFeature(i, lang, val)}
                  placeholder="Feature description"
                />
              </div>
            ))}
            <button type="button" className={BTN_SECONDARY} onClick={addFeature}>
              <Plus size={16} />
              Add Feature
            </button>
          </div>
        </CardShell>

        <CardShell title="Settings">
          <div className="flex flex-wrap items-center gap-8">
            <ToggleSwitch
              checked={editing.visible}
              onChange={(val) => setEditing({ ...editing, visible: val })}
              label="Visible"
            />
            <ToggleSwitch
              checked={editing.featured}
              onChange={(val) => setEditing({ ...editing, featured: val })}
              label="Featured"
            />
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Sort Order</label>
              <input
                type="number"
                className={INPUT_CLASS + ' w-28'}
                value={editing.sortOrder}
                onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })}
              />
            </div>
          </div>
        </CardShell>

        <div className="flex items-center gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
            {saving && <Loader2 size={16} className="animate-spin" />}
            {saving ? 'Saving...' : isNew ? 'Create Service' : 'Update Service'}
          </button>
          <button
            type="button"
            className={BTN_SECONDARY}
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // ─── List View ──────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <DataTable
        data={filtered}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search services..."
        headerAction={
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => {
              setIsNew(true);
              setEditing(emptyService());
            }}
          >
            <Plus size={16} />
            Add Service
          </button>
        }
        emptyIcon={<Wrench className="w-8 h-8 text-foreground/30" />}
        emptyTitle="No services found"
        emptyDescription="Create your first service to get started."
        columns={[
          {
            key: 'title',
            label: 'Title (EN)',
            render: (s) => <span className="font-medium text-foreground">{s.title.en}</span>,
          },
          {
            key: 'slug',
            label: 'Slug',
            render: (s) => <span className="text-foreground/60 text-xs font-mono">{s.slug}</span>,
          },
          {
            key: 'visible',
            label: 'Visible',
            align: 'center',
            render: (s) => (
              <ToggleSwitch
                checked={s.visible}
                onChange={() => toggleField(s, 'visible')}
                size="sm"
              />
            ),
          },
          {
            key: 'featured',
            label: 'Featured',
            align: 'center',
            render: (s) => (
              <ToggleSwitch
                checked={s.featured}
                onChange={() => toggleField(s, 'featured')}
                size="sm"
              />
            ),
          },
        ]}
        actions={(s) => (
          <>
            <button
              type="button"
              className={BTN_ICON}
              onClick={() => {
                setIsNew(false);
                setEditing({ ...s });
              }}
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              className={BTN_ICON + ' hover:text-red-500'}
              onClick={() => setDeleteTarget(s)}
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Service"
        message={`Are you sure you want to delete "${deleteTarget?.title.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
