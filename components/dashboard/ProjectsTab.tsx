'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuid } from 'uuid';
import { Plus, Pencil, Trash2, ArrowLeft, Loader2, FolderKanban, X } from 'lucide-react';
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

interface Project {
  id: string;
  slug: string;
  title: BilingualText;
  category: BilingualText;
  location: BilingualText;
  clientType: BilingualText;
  startDate: string;
  endDate: string;
  duration: BilingualText;
  scope: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  outcome: BilingualText;
  coverImage: string;
  galleryImages: string[];
  technologies: string[];
  featured: boolean;
  visible: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const emptyProject = (): Project => ({
  id: '',
  slug: 'new-electrical-project',
  title: { ar: 'مشروع كهربائي جديد', en: 'New Electrical Project' },
  category: { ar: 'سكني', en: 'Residential' },
  location: { ar: 'الرياض', en: 'Riyadh' },
  clientType: { ar: 'عميل سكني', en: 'Residential Client' },
  startDate: new Date().toISOString().split('T')[0],
  endDate: '',
  duration: { ar: '30 يومًا', en: '30 days' },
  scope: { ar: 'وصف نطاق المشروع هنا', en: 'Describe the project scope here' },
  challenge: { ar: 'التحدي الرئيسي للمشروع', en: 'Main project challenge' },
  solution: { ar: 'الحل المقدم', en: 'Solution provided' },
  outcome: { ar: 'نتيجة المشروع', en: 'Project outcome' },
  coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  galleryImages: [],
  technologies: ['Schneider Breakers', 'PVC Conduit'],
  featured: false,
  visible: true,
  sortOrder: 0,
  createdAt: '',
  updatedAt: '',
});

// ─── Component ──────────────────────────────────────────────────────────────

export default function ProjectsTab({ showToast }: Props) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [techInput, setTechInput] = useState('');
  const [galleryInput, setGalleryInput] = useState('');

  // ─── Fetch ──────────────────────────────────────────────────────────────

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/projects');
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // ─── Filtered ───────────────────────────────────────────────────────────

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.title.en.toLowerCase().includes(search.toLowerCase()) ||
          p.title.ar.includes(search)
      ),
    [projects, search]
  );

  // ─── Save ───────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!editing) return;
    try {
      setSaving(true);
      const now = new Date().toISOString();
      const payload: Project = {
        ...editing,
        id: isNew ? uuid() : editing.id,
        createdAt: isNew ? now : editing.createdAt,
        updatedAt: now,
      };
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to save project');
      showToast('success', isNew ? 'Project created successfully' : 'Project updated successfully');
      setEditing(null);
      setIsNew(false);
      await fetchProjects();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  // ─── Delete ─────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete project');
      showToast('success', 'Project deleted successfully');
      setDeleteTarget(null);
      await fetchProjects();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to delete project');
    }
  };

  // ─── Inline Toggle ─────────────────────────────────────────────────────

  const toggleField = async (project: Project, field: 'visible' | 'featured') => {
    try {
      const updated = { ...project, [field]: !project[field], updatedAt: new Date().toISOString() };
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update project');
      await fetchProjects();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to update');
    }
  };

  // ─── Sync tech input when entering edit ─────────────────────────────────

  const startEditing = (project: Project, creating: boolean) => {
    setIsNew(creating);
    setEditing({ ...project });
    setTechInput(project.technologies.join(', '));
    setGalleryInput('');
  };

  // ─── Gallery helpers ────────────────────────────────────────────────────

  const addGalleryImage = () => {
    if (!editing || !galleryInput.trim()) return;
    setEditing({ ...editing, galleryImages: [...editing.galleryImages, galleryInput.trim()] });
    setGalleryInput('');
  };

  const removeGalleryImage = (index: number) => {
    if (!editing) return;
    setEditing({ ...editing, galleryImages: editing.galleryImages.filter((_, i) => i !== index) });
  };

  // ─── Bilingual field helper ─────────────────────────────────────────────

  const setBilingual = (field: keyof Project, lang: 'ar' | 'en', val: string) => {
    if (!editing) return;
    const current = editing[field] as BilingualText;
    setEditing({ ...editing, [field]: { ...current, [lang]: val } });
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
            {isNew ? 'Add Project' : 'Edit Project'}
          </h2>
        </div>

        {/* Basic Info */}
        <CardShell title="Basic Information">
          <div className="space-y-5">
            <BilingualInput
              label="Title"
              valueEn={editing.title.en}
              valueAr={editing.title.ar}
              onChange={(lang, val) => setBilingual('title', lang, val)}
              placeholder="Project title"
            />
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Slug</label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="project-slug"
              />
            </div>
            <BilingualInput
              label="Category"
              valueEn={editing.category.en}
              valueAr={editing.category.ar}
              onChange={(lang, val) => setBilingual('category', lang, val)}
              placeholder="e.g. Commercial"
            />
            <BilingualInput
              label="Location"
              valueEn={editing.location.en}
              valueAr={editing.location.ar}
              onChange={(lang, val) => setBilingual('location', lang, val)}
              placeholder="Project location"
            />
            <BilingualInput
              label="Client Type"
              valueEn={editing.clientType.en}
              valueAr={editing.clientType.ar}
              onChange={(lang, val) => setBilingual('clientType', lang, val)}
              placeholder="e.g. Government"
            />
          </div>
        </CardShell>

        {/* Timeline */}
        <CardShell title="Timeline">
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Start Date</label>
                <input
                  type="date"
                  className={INPUT_CLASS}
                  value={editing.startDate}
                  onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">End Date</label>
                <input
                  type="date"
                  className={INPUT_CLASS}
                  value={editing.endDate}
                  onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                />
              </div>
            </div>
            <BilingualInput
              label="Duration"
              valueEn={editing.duration.en}
              valueAr={editing.duration.ar}
              onChange={(lang, val) => setBilingual('duration', lang, val)}
              placeholder="e.g. 6 months"
            />
          </div>
        </CardShell>

        {/* Details */}
        <CardShell title="Details">
          <div className="space-y-5">
            <BilingualInput
              label="Scope"
              valueEn={editing.scope.en}
              valueAr={editing.scope.ar}
              onChange={(lang, val) => setBilingual('scope', lang, val)}
              type="textarea"
              placeholder="Project scope"
            />
            <BilingualInput
              label="Challenge"
              valueEn={editing.challenge.en}
              valueAr={editing.challenge.ar}
              onChange={(lang, val) => setBilingual('challenge', lang, val)}
              type="textarea"
              placeholder="Key challenges"
            />
            <BilingualInput
              label="Solution"
              valueEn={editing.solution.en}
              valueAr={editing.solution.ar}
              onChange={(lang, val) => setBilingual('solution', lang, val)}
              type="textarea"
              placeholder="Solution provided"
            />
            <BilingualInput
              label="Outcome"
              valueEn={editing.outcome.en}
              valueAr={editing.outcome.ar}
              onChange={(lang, val) => setBilingual('outcome', lang, val)}
              type="textarea"
              placeholder="Project outcome"
            />
          </div>
        </CardShell>

        {/* Media */}
        <CardShell title="Media">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Cover Image URL</label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={editing.coverImage}
                onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Gallery Images</label>
              <div className="space-y-2">
                {editing.galleryImages.map((url, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={url}
                      onChange={(e) => {
                        const imgs = [...editing.galleryImages];
                        imgs[i] = e.target.value;
                        setEditing({ ...editing, galleryImages: imgs });
                      }}
                    />
                    <button type="button" className={BTN_ICON + ' hover:text-red-500 flex-shrink-0'} onClick={() => removeGalleryImage(i)}>
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className={INPUT_CLASS}
                    value={galleryInput}
                    onChange={(e) => setGalleryInput(e.target.value)}
                    placeholder="Add image URL and press Add"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addGalleryImage();
                      }
                    }}
                  />
                  <button type="button" className={BTN_SECONDARY + ' flex-shrink-0'} onClick={addGalleryImage}>
                    <Plus size={16} />
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Technologies <span className="text-foreground/40 font-normal">(comma-separated)</span>
              </label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={techInput}
                onChange={(e) => {
                  setTechInput(e.target.value);
                  setEditing({
                    ...editing,
                    technologies: e.target.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean),
                  });
                }}
                placeholder="React, Node.js, PostgreSQL"
              />
              {editing.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {editing.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-electric-500/10 text-electric-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardShell>

        {/* Settings */}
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
            {saving ? 'Saving...' : isNew ? 'Create Project' : 'Update Project'}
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
        searchPlaceholder="Search projects..."
        headerAction={
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => startEditing(emptyProject(), true)}
          >
            <Plus size={16} />
            Add Project
          </button>
        }
        emptyIcon={<FolderKanban className="w-8 h-8 text-foreground/30" />}
        emptyTitle="No projects found"
        emptyDescription="Create your first project to get started."
        columns={[
          {
            key: 'title',
            label: 'Title (EN)',
            render: (p) => <span className="font-medium text-foreground">{p.title.en}</span>,
          },
          {
            key: 'category',
            label: 'Category (EN)',
            render: (p) => <span className="text-foreground/60">{p.category.en}</span>,
          },
          {
            key: 'visible',
            label: 'Visible',
            align: 'center',
            render: (p) => (
              <ToggleSwitch
                checked={p.visible}
                onChange={() => toggleField(p, 'visible')}
                size="sm"
              />
            ),
          },
          {
            key: 'featured',
            label: 'Featured',
            align: 'center',
            render: (p) => (
              <ToggleSwitch
                checked={p.featured}
                onChange={() => toggleField(p, 'featured')}
                size="sm"
              />
            ),
          },
        ]}
        actions={(p) => (
          <>
            <button
              type="button"
              className={BTN_ICON}
              onClick={() => startEditing(p, false)}
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              className={BTN_ICON + ' hover:text-red-500'}
              onClick={() => setDeleteTarget(p)}
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
