'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Mail,
  Phone,
  User,
  Eye,
  Clock,
  FileText,
  MapPin,
  DollarSign,
  Calendar,
  Wrench,
  ChevronDown,
  Download,
} from 'lucide-react';
import {
  TabGroup,
  DataTable,
  Modal,
  Badge,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_GHOST,
  SELECT_CLASS,
  LoadingSpinner,
} from './ui';

interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectType: string;
  serviceNeeded: string;
  location: string;
  budgetRange: string;
  preferredTime: string;
  message: string;
  status: 'new' | 'reviewed' | 'contacted' | 'completed';
  read: boolean;
  createdAt: string;
}

type QuoteStatus = QuoteRequest['status'];

const STATUS_CONFIG: Record<QuoteStatus, { label: string; variant: 'info' | 'warning' | 'purple' | 'success' }> = {
  new: { label: 'New', variant: 'info' },
  reviewed: { label: 'Reviewed', variant: 'warning' },
  contacted: { label: 'Contacted', variant: 'purple' },
  completed: { label: 'Completed', variant: 'success' },
};

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

function formatFullDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }) + ' at ' + date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function QuotesTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [markingRead, setMarkingRead] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchQuotes = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/quotes');
      if (!res.ok) throw new Error('Failed to fetch quotes');
      const data = await res.json();
      setQuotes(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load quotes');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const markAsRead = async (quote: QuoteRequest) => {
    if (quote.read) return;
    try {
      setMarkingRead(true);
      const res = await fetch('/api/quotes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quote.id, read: true }),
      });
      if (!res.ok) throw new Error('Failed to mark as read');
      setQuotes((prev) =>
        prev.map((q) => (q.id === quote.id ? { ...q, read: true } : q))
      );
      setSelectedQuote((prev) =>
        prev && prev.id === quote.id ? { ...prev, read: true } : prev
      );
      showToast('success', 'Quote marked as read');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to mark as read');
    } finally {
      setMarkingRead(false);
    }
  };

  const updateStatus = async (quote: QuoteRequest, newStatus: QuoteStatus) => {
    if (quote.status === newStatus) return;
    try {
      setUpdatingStatus(true);
      const res = await fetch('/api/quotes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quote.id, status: newStatus }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      setQuotes((prev) =>
        prev.map((q) => (q.id === quote.id ? { ...q, status: newStatus } : q))
      );
      setSelectedQuote((prev) =>
        prev && prev.id === quote.id ? { ...prev, status: newStatus } : prev
      );
      showToast('success', `Status updated to ${STATUS_CONFIG[newStatus].label}`);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const exportCSV = () => {
    if (quotes.length === 0) return;
    const escapeCSV = (value: string) => {
      const str = String(value ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return '"' + str.replace(/"/g, '""') + '"';
      }
      return str;
    };
    const headers = ['Name', 'Email', 'Phone', 'Project Type', 'Service', 'Location', 'Budget', 'Preferred Time', 'Message', 'Date', 'Status'];
    const rows = quotes.map((q) => [
      escapeCSV(q.name),
      escapeCSV(q.email),
      escapeCSV(q.phone),
      escapeCSV(q.projectType),
      escapeCSV(q.serviceNeeded),
      escapeCSV(q.location),
      escapeCSV(q.budgetRange),
      escapeCSV(q.preferredTime),
      escapeCSV(q.message),
      escapeCSV(q.createdAt),
      escapeCSV(q.status),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quote-requests.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const unreadCount = quotes.filter((q) => !q.read).length;

  const countByStatus = (status: QuoteStatus) =>
    quotes.filter((q) => q.status === status).length;

  const filteredQuotes = quotes
    .filter((q) => {
      if (activeTab === 'all') return true;
      return q.status === activeTab;
    })
    .filter((q) => {
      if (!search) return true;
      return q.name.toLowerCase().includes(search.toLowerCase());
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const tabs = [
    { key: 'all', label: 'All', count: quotes.length },
    { key: 'new', label: 'New', count: countByStatus('new') },
    { key: 'reviewed', label: 'Reviewed', count: countByStatus('reviewed') },
    { key: 'contacted', label: 'Contacted', count: countByStatus('contacted') },
    { key: 'completed', label: 'Completed', count: countByStatus('completed') },
  ];

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (q: QuoteRequest) => (
        <div className="flex items-center gap-2">
          {!q.read && (
            <span className="w-2 h-2 rounded-full bg-electric-500 flex-shrink-0" />
          )}
          <span className={`font-medium ${!q.read ? 'text-foreground' : 'text-foreground/70'}`}>
            {q.name}
          </span>
        </div>
      ),
    },
    {
      key: 'projectType',
      label: 'Project Type',
      render: (q: QuoteRequest) => (
        <span className="text-foreground/80">{q.projectType}</span>
      ),
    },
    {
      key: 'service',
      label: 'Service',
      render: (q: QuoteRequest) => (
        <span className="text-foreground/80">{q.serviceNeeded}</span>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      render: (q: QuoteRequest) => (
        <span className="text-foreground/60 text-xs">{q.location}</span>
      ),
    },
    {
      key: 'budget',
      label: 'Budget',
      render: (q: QuoteRequest) => (
        <span className="text-foreground/70 text-xs font-medium">{q.budgetRange}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (q: QuoteRequest) => {
        const cfg = STATUS_CONFIG[q.status];
        return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
      },
    },
    {
      key: 'date',
      label: 'Date',
      render: (q: QuoteRequest) => (
        <span className="text-foreground/60 text-xs">{formatRelativeTime(q.createdAt)}</span>
      ),
    },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <TabGroup tabs={tabs} active={activeTab} onChange={setActiveTab} />
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <span className="text-sm text-foreground/60">
              <span className="font-bold text-electric-500">{unreadCount}</span> unread quote{unreadCount !== 1 ? 's' : ''}
            </span>
          )}
          <button type="button" className={BTN_SECONDARY} onClick={exportCSV}>
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <DataTable
        data={filteredQuotes}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name..."
        emptyIcon={<FileText className="w-8 h-8 text-foreground/30" />}
        emptyTitle="No quotes found"
        emptyDescription="Quote requests will appear here when customers submit them."
        actions={(q) => (
          <button
            type="button"
            className={BTN_GHOST}
            onClick={() => setSelectedQuote(q)}
            title="View quote"
          >
            <Eye size={16} />
          </button>
        )}
      />

      {/* Quote Detail Modal */}
      <Modal
        open={!!selectedQuote}
        onClose={() => setSelectedQuote(null)}
        title="Quote Request"
        subtitle={selectedQuote ? formatRelativeTime(selectedQuote.createdAt) : ''}
        size="lg"
      >
        {selectedQuote && (
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-electric-500/10">
                  <User size={16} className="text-electric-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Name</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Mail size={16} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Email</p>
                  <p className="text-sm font-semibold text-foreground break-all">{selectedQuote.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Phone size={16} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Phone</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.phone}</p>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <FileText size={16} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Project Type</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.projectType}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Wrench size={16} className="text-purple-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Service Needed</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.serviceNeeded}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-red-500/10">
                  <MapPin size={16} className="text-red-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Location</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <DollarSign size={16} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Budget Range</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.budgetRange}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Calendar size={16} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Preferred Time</p>
                  <p className="text-sm font-semibold text-foreground">{selectedQuote.preferredTime}</p>
                </div>
              </div>
            </div>

            {/* Message */}
            {selectedQuote.message && (
              <div>
                <p className="text-xs text-foreground/50 font-medium mb-1.5">Message</p>
                <div className="p-4 rounded-xl bg-muted/40 border border-border">
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedQuote.message}
                  </p>
                </div>
              </div>
            )}

            {/* Status Selector */}
            <div>
              <p className="text-xs text-foreground/50 font-medium mb-1.5">Status</p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    className={SELECT_CLASS + ' pr-10 min-w-[180px]'}
                    value={selectedQuote.status}
                    onChange={(e) => updateStatus(selectedQuote, e.target.value as QuoteStatus)}
                    disabled={updatingStatus}
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="contacted">Contacted</option>
                    <option value="completed">Completed</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                </div>
                <Badge variant={STATUS_CONFIG[selectedQuote.status].variant}>
                  {STATUS_CONFIG[selectedQuote.status].label}
                </Badge>
              </div>
            </div>

            {/* Date/Time */}
            <div className="flex items-center gap-2 text-foreground/50">
              <Clock size={14} />
              <span className="text-xs">{formatFullDate(selectedQuote.createdAt)}</span>
            </div>

            {/* Actions */}
            {!selectedQuote.read && (
              <div className="flex justify-end pt-2 border-t border-border">
                <button
                  type="button"
                  className={BTN_PRIMARY}
                  onClick={() => markAsRead(selectedQuote)}
                  disabled={markingRead}
                >
                  <Eye size={16} />
                  {markingRead ? 'Marking...' : 'Mark as Read'}
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
