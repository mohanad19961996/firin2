'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Save,
  ChevronDown,
  ChevronRight,
  GripVertical,
  Eye,
  EyeOff,
  Home,
  Info,
  Wrench,
  FolderOpen,
  FileText,
  Mail,
  ClipboardList,
  Globe,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  CardShell,
  BTN_PRIMARY,
  LoadingSpinner,
  ToggleSwitch,
} from './ui';

// ─── Types ───────────────────────────────────────────────────────────────────

interface SectionConfig {
  id: string;
  label: string;
  visible: boolean;
  sortOrder: number;
}

interface PageConfig {
  id: string;
  label: { ar: string; en: string };
  slug: string;
  visible: boolean;
  sections: SectionConfig[];
}

interface PagesData {
  pages: PageConfig[];
}

// ─── Page Icons ──────────────────────────────────────────────────────────────

const PAGE_ICONS: Record<string, React.ReactNode> = {
  home: <Home size={18} />,
  about: <Info size={18} />,
  services: <Wrench size={18} />,
  projects: <FolderOpen size={18} />,
  blog: <FileText size={18} />,
  contact: <Mail size={18} />,
  quote: <ClipboardList size={18} />,
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function PagesTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [data, setData] = useState<PagesData>({ pages: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedPage, setExpandedPage] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/pages');
      if (!res.ok) throw new Error('Failed to fetch pages config');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load pages config');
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
      const res = await fetch('/api/pages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to save pages config');
      showToast('success', 'Pages configuration saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save pages config');
    } finally {
      setSaving(false);
    }
  };

  // Toggle page visibility
  const togglePageVisibility = (pageId: string) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) =>
        p.id === pageId ? { ...p, visible: !p.visible } : p
      ),
    }));
  };

  // Toggle section visibility
  const toggleSectionVisibility = (pageId: string, sectionId: string) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) =>
        p.id === pageId
          ? {
              ...p,
              sections: p.sections.map((s) =>
                s.id === sectionId ? { ...s, visible: !s.visible } : s
              ),
            }
          : p
      ),
    }));
  };

  // Move section up/down
  const moveSectionOrder = (pageId: string, sectionId: string, direction: 'up' | 'down') => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) => {
        if (p.id !== pageId) return p;
        const sorted = [...p.sections].sort((a, b) => a.sortOrder - b.sortOrder);
        const idx = sorted.findIndex((s) => s.id === sectionId);
        if (idx < 0) return p;
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= sorted.length) return p;
        // Swap sortOrders
        const tempOrder = sorted[idx].sortOrder;
        sorted[idx] = { ...sorted[idx], sortOrder: sorted[swapIdx].sortOrder };
        sorted[swapIdx] = { ...sorted[swapIdx], sortOrder: tempOrder };
        return { ...p, sections: sorted };
      }),
    }));
  };

  if (loading) return <LoadingSpinner />;

  const visibleCount = data.pages.filter((p) => p.visible).length;
  const totalSections = data.pages.reduce((sum, p) => sum + p.sections.length, 0);
  const visibleSections = data.pages.reduce(
    (sum, p) => sum + p.sections.filter((s) => s.visible).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-background p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric-500/10 flex items-center justify-center">
              <Globe size={20} className="text-electric-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{data.pages.length}</p>
              <p className="text-xs text-foreground/50 font-medium">Total Pages</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-background p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <Eye size={20} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{visibleCount}/{data.pages.length}</p>
              <p className="text-xs text-foreground/50 font-medium">Visible Pages</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-background p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <GripVertical size={20} className="text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{visibleSections}/{totalSections}</p>
              <p className="text-xs text-foreground/50 font-medium">Visible Sections</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pages List */}
      <CardShell title="All Pages" subtitle="Control page visibility and manage sections for every page on the site">
        <div className="space-y-3">
          {data.pages.map((page) => {
            const isExpanded = expandedPage === page.id;
            const sortedSections = [...page.sections].sort(
              (a, b) => a.sortOrder - b.sortOrder
            );
            const pageSectionsVisible = page.sections.filter((s) => s.visible).length;

            return (
              <div
                key={page.id}
                className={`rounded-xl border transition-all duration-200 ${
                  isExpanded
                    ? 'border-electric-500/30 bg-electric-500/[0.02] shadow-sm'
                    : 'border-border bg-background hover:bg-muted/20'
                }`}
              >
                {/* Page Header Row */}
                <div className="flex items-center gap-3 p-4">
                  {/* Expand/Collapse */}
                  <button
                    type="button"
                    onClick={() => setExpandedPage(isExpanded ? null : page.id)}
                    className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-muted/60 transition-colors text-foreground/50 hover:text-foreground"
                  >
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>

                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      page.visible
                        ? 'bg-electric-500/10 text-electric-500'
                        : 'bg-muted/50 text-foreground/30'
                    }`}
                  >
                    {PAGE_ICONS[page.id] || <Globe size={18} />}
                  </div>

                  {/* Name + Slug + Meta */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-semibold ${page.visible ? 'text-foreground' : 'text-foreground/40 line-through'}`}>
                        {page.label.en}
                      </span>
                      <span className="text-xs text-foreground/30 font-medium">{page.label.ar}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-foreground/40 font-mono">
                        /{page.slug || '(root)'}
                      </span>
                      <span className="text-[10px] text-foreground/30">
                        {pageSectionsVisible}/{page.sections.length} sections visible
                      </span>
                    </div>
                  </div>

                  {/* Page Visibility Toggle */}
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium ${page.visible ? 'text-emerald-500' : 'text-foreground/30'}`}>
                      {page.visible ? 'Visible' : 'Hidden'}
                    </span>
                    <ToggleSwitch
                      checked={page.visible}
                      onChange={() => togglePageVisibility(page.id)}
                      size="sm"
                    />
                  </div>
                </div>

                {/* Expanded Sections Panel */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-border/50">
                    <div className="flex items-center justify-between mb-3 mt-2">
                      <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest">
                        Sections
                      </p>
                      <p className="text-[10px] text-foreground/30">
                        Use arrows to reorder • Toggle to show/hide
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      {sortedSections.map((section, idx) => (
                        <div
                          key={section.id}
                          className={`flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all ${
                            section.visible
                              ? 'bg-background border border-border/50'
                              : 'bg-muted/20 border border-transparent'
                          }`}
                        >
                          {/* Sort Order Badge */}
                          <span className="text-[10px] font-bold text-foreground/25 w-5 text-center tabular-nums">
                            {idx + 1}
                          </span>

                          {/* Section Name */}
                          <span
                            className={`flex-1 text-sm font-medium ${
                              section.visible ? 'text-foreground' : 'text-foreground/30 line-through'
                            }`}
                          >
                            {section.label}
                          </span>

                          {/* Reorder Buttons */}
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => moveSectionOrder(page.id, section.id, 'up')}
                              disabled={idx === 0}
                              className="p-1 rounded hover:bg-muted/60 transition-colors text-foreground/30 hover:text-foreground disabled:opacity-20 disabled:cursor-not-allowed"
                              title="Move up"
                            >
                              <ArrowUp size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSectionOrder(page.id, section.id, 'down')}
                              disabled={idx === sortedSections.length - 1}
                              className="p-1 rounded hover:bg-muted/60 transition-colors text-foreground/30 hover:text-foreground disabled:opacity-20 disabled:cursor-not-allowed"
                              title="Move down"
                            >
                              <ArrowDown size={14} />
                            </button>
                          </div>

                          {/* Section Visibility Icon + Toggle */}
                          <div className="flex items-center gap-2">
                            {section.visible ? (
                              <Eye size={14} className="text-emerald-500" />
                            ) : (
                              <EyeOff size={14} className="text-foreground/20" />
                            )}
                            <ToggleSwitch
                              checked={section.visible}
                              onChange={() => toggleSectionVisibility(page.id, section.id)}
                              size="sm"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {sortedSections.length === 0 && (
                      <p className="text-sm text-foreground/40 py-4 text-center">
                        No sections configured for this page.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardShell>

      {/* Save Button */}
      <div className="flex justify-end">
        <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Pages Config'}
        </button>
      </div>
    </div>
  );
}
