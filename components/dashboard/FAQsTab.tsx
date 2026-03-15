'use client';

import { useState, useEffect, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import {
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import {
  BilingualInput,
  ToggleSwitch,
  Badge,
  Modal,
  ConfirmDialog,
  LoadingSpinner,
  EmptyState,
  SearchBar,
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

interface FAQ {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  category: string;
  visible: boolean;
  sortOrder: number;
}

type FAQDraft = Omit<FAQ, 'id'>;

interface Props {
  showToast: (t: 'success' | 'error', m: string) => void;
}

const emptyBilingual = (): BilingualText => ({ ar: '', en: '' });

const blankDraft = (): FAQDraft => ({
  question: { ar: 'سؤال جديد هنا؟', en: 'New question here?' },
  answer: { ar: 'إجابة السؤال هنا', en: 'Answer to the question here' },
  category: 'General',
  visible: true,
  sortOrder: 0,
});

// ─── Component ──────────────────────────────────────────────────────────────

export default function FAQsTab({ showToast }: Props) {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<FAQDraft>(blankDraft());

  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [deleteTarget, setDeleteTarget] = useState<FAQ | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────

  const fetchFaqs = useCallback(async () => {
    try {
      const res = await fetch('/api/faqs');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setFaqs(data);
    } catch {
      showToast('error', 'Failed to load FAQs');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  // ── Helpers ─────────────────────────────────────────────────────────────

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openAdd = () => {
    setEditingId(null);
    setDraft(blankDraft());
    setModalOpen(true);
  };

  const openEdit = (faq: FAQ) => {
    setEditingId(faq.id);
    setDraft({
      question: { ...faq.question },
      answer: { ...faq.answer },
      category: faq.category,
      visible: faq.visible,
      sortOrder: faq.sortOrder,
    });
    setModalOpen(true);
  };

  const setBilingual = (field: 'question' | 'answer', lang: 'ar' | 'en', val: string) => {
    setDraft((d) => ({ ...d, [field]: { ...d[field], [lang]: val } }));
  };

  // ── Save ────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!draft.question.en.trim()) {
      showToast('error', 'English question is required');
      return;
    }
    setSaving(true);
    try {
      const body = editingId
        ? { ...draft, id: editingId }
        : { ...draft, id: uuid() };
      const res = await fetch('/api/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save');
      showToast('success', editingId ? 'FAQ updated' : 'FAQ created');
      setModalOpen(false);
      fetchFaqs();
    } catch {
      showToast('error', 'Failed to save FAQ');
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch('/api/faqs', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('success', 'FAQ deleted');
      setDeleteTarget(null);
      fetchFaqs();
    } catch {
      showToast('error', 'Failed to delete FAQ');
    }
  };

  // ── Inline Toggle ─────────────────────────────────────────────────────

  const toggleVisible = async (faq: FAQ) => {
    try {
      const updated = { ...faq, visible: !faq.visible };
      const res = await fetch('/api/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to update');
      fetchFaqs();
    } catch {
      showToast('error', 'Failed to update FAQ');
    }
  };

  // ── Filter & Sort ──────────────────────────────────────────────────────

  const filtered = [...faqs]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .filter((faq) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        faq.question.en.toLowerCase().includes(q) ||
        faq.question.ar.toLowerCase().includes(q) ||
        faq.answer.en.toLowerCase().includes(q) ||
        faq.category.toLowerCase().includes(q)
      );
    });

  // ── Render ──────────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">FAQs</h2>
          <p className="text-sm text-foreground/60 mt-1">
            Manage frequently asked questions
          </p>
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
          <Plus size={18} /> Add FAQ
        </button>
      </div>

      {/* Search */}
      {faqs.length > 0 && (
        <div className="max-w-sm mb-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search questions, answers, categories..."
          />
        </div>
      )}

      {/* Accordion List */}
      {faqs.length === 0 ? (
        <EmptyState
          icon={<HelpCircle className="w-8 h-8 text-foreground/30" />}
          title="No FAQs yet"
          description="Add your first frequently asked question."
          action={
            <button type="button" className={BTN_PRIMARY} onClick={openAdd}>
              <Plus size={18} /> Add FAQ
            </button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<HelpCircle className="w-8 h-8 text-foreground/30" />}
          title="No matching FAQs"
          description="Try a different search term."
        />
      ) : (
        <div className="rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border">
          {filtered.map((faq) => {
            const expanded = expandedIds.has(faq.id);
            return (
              <div key={faq.id}>
                {/* Accordion Header */}
                <div className="flex items-center gap-3 px-5 py-4 hover:bg-muted/20 transition-colors">
                  <button
                    type="button"
                    className="flex-shrink-0 p-1 rounded-lg hover:bg-muted/60 transition-colors text-foreground/50"
                    onClick={() => toggleExpand(faq.id)}
                  >
                    {expanded ? (
                      <ChevronDown size={18} />
                    ) : (
                      <ChevronRight size={18} />
                    )}
                  </button>

                  <button
                    type="button"
                    className="flex-1 text-left min-w-0"
                    onClick={() => toggleExpand(faq.id)}
                  >
                    <span className="font-medium text-foreground text-sm">
                      {faq.question.en}
                    </span>
                  </button>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {faq.category && (
                      <Badge variant="info">{faq.category}</Badge>
                    )}
                    <ToggleSwitch
                      checked={faq.visible}
                      onChange={() => toggleVisible(faq)}
                      size="sm"
                    />
                    <button
                      type="button"
                      className={BTN_ICON}
                      onClick={() => openEdit(faq)}
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className={BTN_ICON + ' hover:!text-red-500'}
                      onClick={() => setDeleteTarget(faq)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Accordion Body */}
                {expanded && (
                  <div className="px-5 pb-4 pl-14">
                    <div className="rounded-xl bg-muted/30 p-4 space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1">
                          Answer (EN)
                        </p>
                        <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                          {faq.answer.en || '—'}
                        </p>
                      </div>
                      {faq.answer.ar && (
                        <div>
                          <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1">
                            Answer (AR)
                          </p>
                          <p className="text-sm text-foreground/80 whitespace-pre-wrap" dir="rtl">
                            {faq.answer.ar}
                          </p>
                        </div>
                      )}
                      {faq.question.ar && (
                        <div>
                          <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1">
                            Question (AR)
                          </p>
                          <p className="text-sm text-foreground/80" dir="rtl">
                            {faq.question.ar}
                          </p>
                        </div>
                      )}
                      <div className="flex items-center gap-3 text-xs text-foreground/50 pt-1">
                        <span>Sort: {faq.sortOrder}</span>
                        <span>{faq.visible ? 'Visible' : 'Hidden'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit FAQ' : 'Add FAQ'}
        subtitle="Provide question and answer in both languages"
        size="lg"
      >
        <div className="space-y-5">
          <BilingualInput
            label="Question"
            valueEn={draft.question.en}
            valueAr={draft.question.ar}
            onChange={(lang, val) => setBilingual('question', lang, val)}
            placeholder="Enter the question"
          />
          <BilingualInput
            label="Answer"
            valueEn={draft.answer.en}
            valueAr={draft.answer.ar}
            onChange={(lang, val) => setBilingual('answer', lang, val)}
            type="textarea"
            placeholder="Enter the answer"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Category</label>
              <input
                type="text"
                className={INPUT_CLASS}
                value={draft.category}
                onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                placeholder="e.g. Billing, General"
              />
            </div>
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
            <div className="flex items-center pb-1">
              <ToggleSwitch
                checked={draft.visible}
                onChange={(v) => setDraft((d) => ({ ...d, visible: v }))}
                label="Visible"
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
              {editingId ? 'Update FAQ' : 'Create FAQ'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete FAQ"
        message={`Are you sure you want to delete "${deleteTarget?.question.en}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
