'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuid } from 'uuid';
import { Plus, Pencil, Trash2, ArrowLeft, Loader2, FileText } from 'lucide-react';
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

interface Article {
  id: string;
  slug: string;
  title: BilingualText;
  category: BilingualText;
  excerpt: BilingualText;
  body: BilingualText;
  coverImage: string;
  author: BilingualText;
  readingTime: string;
  featured: boolean;
  visible: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const emptyArticle = (): Article => ({
  id: '',
  slug: 'new-electrical-article',
  title: { ar: 'مقال كهربائي جديد', en: 'New Electrical Article' },
  category: { ar: 'كهرباء عامة', en: 'General Electrical' },
  excerpt: { ar: 'ملخص المقال هنا', en: 'Article excerpt goes here' },
  body: { ar: 'محتوى المقال هنا', en: 'Article content goes here' },
  coverImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
  author: { ar: 'المؤلف', en: 'Author' },
  readingTime: '5',
  featured: false,
  visible: true,
  tags: ['electrical', 'tips'],
  createdAt: '',
  updatedAt: '',
});

// ─── Component ──────────────────────────────────────────────────────────────

export default function ArticlesTab({ showToast }: Props) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Article | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [tagsInput, setTagsInput] = useState('');

  // ─── Fetch ──────────────────────────────────────────────────────────────

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/articles');
      if (!res.ok) throw new Error('Failed to fetch articles');
      const data = await res.json();
      setArticles(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // ─── Filtered ───────────────────────────────────────────────────────────

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          a.title.en.toLowerCase().includes(search.toLowerCase()) ||
          a.title.ar.includes(search)
      ),
    [articles, search]
  );

  // ─── Save ───────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!editing) return;
    try {
      setSaving(true);
      const now = new Date().toISOString();
      const payload: Article = {
        ...editing,
        id: isNew ? uuid() : editing.id,
        createdAt: isNew ? now : editing.createdAt,
        updatedAt: now,
      };
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to save article');
      showToast('success', isNew ? 'Article created successfully' : 'Article updated successfully');
      setEditing(null);
      setIsNew(false);
      await fetchArticles();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save article');
    } finally {
      setSaving(false);
    }
  };

  // ─── Delete ─────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/articles', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete article');
      showToast('success', 'Article deleted successfully');
      setDeleteTarget(null);
      await fetchArticles();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to delete article');
    }
  };

  // ─── Inline Toggle ─────────────────────────────────────────────────────

  const toggleField = async (article: Article, field: 'visible' | 'featured') => {
    try {
      const updated = { ...article, [field]: !article[field], updatedAt: new Date().toISOString() };
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update article');
      await fetchArticles();
    } catch (err: any) {
      showToast('error', err.message || 'Failed to update');
    }
  };

  // ─── Start editing helper ──────────────────────────────────────────────

  const startEditing = (article: Article, creating: boolean) => {
    setIsNew(creating);
    setEditing({ ...article });
    setTagsInput(article.tags.join(', '));
  };

  // ─── Bilingual field helper ─────────────────────────────────────────────

  const setBilingual = (field: keyof Article, lang: 'ar' | 'en', val: string) => {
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
            {isNew ? 'Add Article' : 'Edit Article'}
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
              placeholder="Article title"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Slug</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="article-slug"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Reading Time</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={editing.readingTime}
                  onChange={(e) => setEditing({ ...editing, readingTime: e.target.value })}
                  placeholder="e.g. 5 min read"
                />
              </div>
            </div>
            <BilingualInput
              label="Category"
              valueEn={editing.category.en}
              valueAr={editing.category.ar}
              onChange={(lang, val) => setBilingual('category', lang, val)}
              placeholder="e.g. Technology"
            />
            <BilingualInput
              label="Author"
              valueEn={editing.author.en}
              valueAr={editing.author.ar}
              onChange={(lang, val) => setBilingual('author', lang, val)}
              placeholder="Author name"
            />
          </div>
        </CardShell>

        {/* Content */}
        <CardShell title="Content">
          <div className="space-y-5">
            <BilingualInput
              label="Excerpt"
              valueEn={editing.excerpt.en}
              valueAr={editing.excerpt.ar}
              onChange={(lang, val) => setBilingual('excerpt', lang, val)}
              type="textarea"
              placeholder="Brief article excerpt"
            />
            <BilingualInput
              label="Body"
              valueEn={editing.body.en}
              valueAr={editing.body.ar}
              onChange={(lang, val) => setBilingual('body', lang, val)}
              type="textarea"
              placeholder="Full article content"
            />
          </div>
        </CardShell>

        {/* Media */}
        <CardShell title="Media">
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
        </CardShell>

        {/* Tags */}
        <CardShell title="Tags">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Tags <span className="text-foreground/40 font-normal">(comma-separated)</span>
            </label>
            <input
              type="text"
              className={INPUT_CLASS}
              value={tagsInput}
              onChange={(e) => {
                setTagsInput(e.target.value);
                setEditing({
                  ...editing,
                  tags: e.target.value
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean),
                });
              }}
              placeholder="technology, energy, innovation"
            />
            {editing.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {editing.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-electric-500/10 text-electric-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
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
          </div>
        </CardShell>

        <div className="flex items-center gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
            {saving && <Loader2 size={16} className="animate-spin" />}
            {saving ? 'Saving...' : isNew ? 'Create Article' : 'Update Article'}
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
        searchPlaceholder="Search articles..."
        headerAction={
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => startEditing(emptyArticle(), true)}
          >
            <Plus size={16} />
            Add Article
          </button>
        }
        emptyIcon={<FileText className="w-8 h-8 text-foreground/30" />}
        emptyTitle="No articles found"
        emptyDescription="Create your first article to get started."
        columns={[
          {
            key: 'title',
            label: 'Title (EN)',
            render: (a) => <span className="font-medium text-foreground">{a.title.en}</span>,
          },
          {
            key: 'category',
            label: 'Category (EN)',
            render: (a) => <span className="text-foreground/60">{a.category.en}</span>,
          },
          {
            key: 'readingTime',
            label: 'Reading Time',
            render: (a) => <span className="text-foreground/60 text-xs">{a.readingTime}</span>,
          },
          {
            key: 'visible',
            label: 'Visible',
            align: 'center',
            render: (a) => (
              <ToggleSwitch
                checked={a.visible}
                onChange={() => toggleField(a, 'visible')}
                size="sm"
              />
            ),
          },
          {
            key: 'featured',
            label: 'Featured',
            align: 'center',
            render: (a) => (
              <ToggleSwitch
                checked={a.featured}
                onChange={() => toggleField(a, 'featured')}
                size="sm"
              />
            ),
          },
        ]}
        actions={(a) => (
          <>
            <button
              type="button"
              className={BTN_ICON}
              onClick={() => startEditing(a, false)}
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              className={BTN_ICON + ' hover:text-red-500'}
              onClick={() => setDeleteTarget(a)}
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Article"
        message={`Are you sure you want to delete "${deleteTarget?.title.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
