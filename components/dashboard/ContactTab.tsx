'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mail, Phone, User, Eye, MessageSquare, Clock, Inbox, Download } from 'lucide-react';
import {
  TabGroup,
  DataTable,
  Modal,
  Badge,
  BTN_PRIMARY,
  BTN_SECONDARY,
  BTN_GHOST,
  LoadingSpinner,
} from './ui';

interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  serviceType: string;
  read: boolean;
  createdAt: string;
}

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

export default function ContactTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [markingRead, setMarkingRead] = useState(false);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/contact');
      if (!res.ok) throw new Error('Failed to fetch messages');
      const data = await res.json();
      setMessages(data);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const markAsRead = async (msg: ContactMessage) => {
    if (msg.read) return;
    try {
      setMarkingRead(true);
      const res = await fetch('/api/contact', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id, read: true }),
      });
      if (!res.ok) throw new Error('Failed to mark as read');
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m))
      );
      setSelectedMessage((prev) =>
        prev && prev.id === msg.id ? { ...prev, read: true } : prev
      );
      showToast('success', 'Message marked as read');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to mark as read');
    } finally {
      setMarkingRead(false);
    }
  };

  const exportCSV = () => {
    if (messages.length === 0) return;
    const escapeCSV = (value: string) => {
      const str = String(value ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return '"' + str.replace(/"/g, '""') + '"';
      }
      return str;
    };
    const headers = ['Name', 'Email', 'Phone', 'Subject', 'Service', 'Message', 'Date', 'Read'];
    const rows = messages.map((m) => [
      escapeCSV(m.name),
      escapeCSV(m.email),
      escapeCSV(m.phone),
      escapeCSV(m.subject),
      escapeCSV(m.serviceType),
      escapeCSV(m.message),
      escapeCSV(m.createdAt),
      m.read ? 'Yes' : 'No',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contact-messages.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  const filteredMessages = messages
    .filter((msg) => {
      if (activeTab === 'unread') return !msg.read;
      if (activeTab === 'read') return msg.read;
      return true;
    })
    .filter((msg) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        msg.name.toLowerCase().includes(q) ||
        msg.subject.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const tabs = [
    { key: 'all', label: 'All', count: messages.length },
    { key: 'unread', label: 'Unread', count: unreadCount },
    { key: 'read', label: 'Read', count: messages.length - unreadCount },
  ];

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (msg: ContactMessage) => (
        <div className="flex items-center gap-2">
          {!msg.read && (
            <span className="w-2 h-2 rounded-full bg-electric-500 flex-shrink-0" />
          )}
          <span className={`font-medium ${!msg.read ? 'text-foreground' : 'text-foreground/70'}`}>
            {msg.name}
          </span>
        </div>
      ),
    },
    {
      key: 'subject',
      label: 'Subject',
      render: (msg: ContactMessage) => (
        <span className={!msg.read ? 'font-medium text-foreground' : 'text-foreground/70'}>
          {msg.subject}
        </span>
      ),
    },
    {
      key: 'serviceType',
      label: 'Service Type',
      render: (msg: ContactMessage) => (
        <Badge variant="info">{msg.serviceType}</Badge>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      render: (msg: ContactMessage) => (
        <span className="text-foreground/60 text-xs">{formatRelativeTime(msg.createdAt)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (msg: ContactMessage) =>
        msg.read ? (
          <Badge variant="default">Read</Badge>
        ) : (
          <Badge variant="success">Unread</Badge>
        ),
    },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <TabGroup tabs={tabs} active={activeTab} onChange={setActiveTab} />
        <button type="button" className={BTN_SECONDARY} onClick={exportCSV}>
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <DataTable
        data={filteredMessages}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or subject..."
        emptyIcon={<Inbox className="w-8 h-8 text-foreground/30" />}
        emptyTitle="No messages found"
        emptyDescription="Contact messages will appear here when customers reach out."
        actions={(msg) => (
          <button
            type="button"
            className={BTN_GHOST}
            onClick={() => setSelectedMessage(msg)}
            title="View message"
          >
            <Eye size={16} />
          </button>
        )}
      />

      {/* Message Detail Modal */}
      <Modal
        open={!!selectedMessage}
        onClose={() => setSelectedMessage(null)}
        title="Contact Message"
        subtitle={selectedMessage ? formatRelativeTime(selectedMessage.createdAt) : ''}
        size="md"
      >
        {selectedMessage && (
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-electric-500/10">
                  <User size={16} className="text-electric-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Name</p>
                  <p className="text-sm font-semibold text-foreground">{selectedMessage.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Mail size={16} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Email</p>
                  <p className="text-sm font-semibold text-foreground break-all">{selectedMessage.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Phone size={16} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 font-medium">Phone</p>
                  <p className="text-sm font-semibold text-foreground">{selectedMessage.phone}</p>
                </div>
              </div>
            </div>

            {/* Subject */}
            <div>
              <p className="text-xs text-foreground/50 font-medium mb-1">Subject</p>
              <p className="text-base font-semibold text-foreground">{selectedMessage.subject}</p>
            </div>

            {/* Service Type */}
            <div>
              <p className="text-xs text-foreground/50 font-medium mb-1.5">Service Type</p>
              <Badge variant="info">{selectedMessage.serviceType}</Badge>
            </div>

            {/* Message */}
            <div>
              <p className="text-xs text-foreground/50 font-medium mb-1.5">Message</p>
              <div className="p-4 rounded-xl bg-muted/40 border border-border">
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
              </div>
            </div>

            {/* Date/Time */}
            <div className="flex items-center gap-2 text-foreground/50">
              <Clock size={14} />
              <span className="text-xs">{formatFullDate(selectedMessage.createdAt)}</span>
            </div>

            {/* Mark as Read */}
            {!selectedMessage.read && (
              <div className="flex justify-end pt-2 border-t border-border">
                <button
                  type="button"
                  className={BTN_PRIMARY}
                  onClick={() => markAsRead(selectedMessage)}
                  disabled={markingRead}
                >
                  <MessageSquare size={16} />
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
