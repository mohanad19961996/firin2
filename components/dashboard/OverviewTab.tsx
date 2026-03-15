'use client';

import { useEffect, useState } from 'react';
import {
  Wrench,
  FolderOpen,
  FileText,
  MessageSquare,
  Mail,
  ClipboardList,
  Clock,
  User,
  Briefcase,
} from 'lucide-react';
import {
  StatCard,
  CardShell,
  MiniBarChart,
  ProgressRing,
  ActivityItem,
  Badge,
  LoadingSpinner,
} from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────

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

interface Service {
  id: string;
  visible: boolean;
  featured: boolean;
  [key: string]: any;
}

interface Project {
  id: string;
  visible: boolean;
  featured: boolean;
  [key: string]: any;
}

interface Article {
  id: string;
  visible: boolean;
  featured: boolean;
  [key: string]: any;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function formatRelativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? 's' : ''} ago`;
  if (diffHr < 24) return `${diffHr} hour${diffHr !== 1 ? 's' : ''} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay !== 1 ? 's' : ''} ago`;
  if (diffWeek < 5) return `${diffWeek} week${diffWeek !== 1 ? 's' : ''} ago`;
  return `${diffMonth} month${diffMonth !== 1 ? 's' : ''} ago`;
}

function quoteStatusVariant(status: QuoteRequest['status']): 'default' | 'success' | 'warning' | 'danger' | 'info' {
  switch (status) {
    case 'new': return 'danger';
    case 'reviewed': return 'warning';
    case 'contacted': return 'info';
    case 'completed': return 'success';
    default: return 'default';
  }
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function OverviewTab({
  showToast,
}: {
  showToast: (t: 'success' | 'error', m: string) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [offers, setOffers] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [
          servicesRes,
          projectsRes,
          articlesRes,
          contactRes,
          quotesRes,
          testimonialsRes,
          offersRes,
          faqsRes,
        ] = await Promise.all([
          fetch('/api/services'),
          fetch('/api/projects'),
          fetch('/api/articles'),
          fetch('/api/contact'),
          fetch('/api/quotes'),
          fetch('/api/testimonials'),
          fetch('/api/offers'),
          fetch('/api/faqs'),
        ]);

        const [
          servicesData,
          projectsData,
          articlesData,
          contactData,
          quotesData,
          testimonialsData,
          offersData,
          faqsData,
        ] = await Promise.all([
          servicesRes.json(),
          projectsRes.json(),
          articlesRes.json(),
          contactRes.json(),
          quotesRes.json(),
          testimonialsRes.json(),
          offersRes.json(),
          faqsRes.json(),
        ]);

        setServices(Array.isArray(servicesData) ? servicesData : []);
        setProjects(Array.isArray(projectsData) ? projectsData : []);
        setArticles(Array.isArray(articlesData) ? articlesData : []);
        setMessages(Array.isArray(contactData) ? contactData : []);
        setQuotes(Array.isArray(quotesData) ? quotesData : []);
        setTestimonials(Array.isArray(testimonialsData) ? testimonialsData : []);
        setOffers(Array.isArray(offersData) ? offersData : []);
        setFaqs(Array.isArray(faqsData) ? faqsData : []);
      } catch (err) {
        showToast('error', 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [showToast]);

  if (loading) return <LoadingSpinner />;

  // ─── Derived data ───────────────────────────────────────────────────────

  const unreadMessages = messages.filter((m) => !m.read);
  const pendingQuotes = quotes.filter((q) => q.status === 'new');

  const visibleServices = services.filter((s) => s.visible).length;
  const featuredServices = services.filter((s) => s.featured).length;
  const visibleProjects = projects.filter((p) => p.visible).length;
  const visibleArticles = articles.filter((a) => a.visible).length;

  const pctVisibleServices = services.length > 0 ? (visibleServices / services.length) * 100 : 0;
  const pctFeaturedServices = services.length > 0 ? (featuredServices / services.length) * 100 : 0;
  const pctVisibleProjects = projects.length > 0 ? (visibleProjects / projects.length) * 100 : 0;
  const pctVisibleArticles = articles.length > 0 ? (visibleArticles / articles.length) * 100 : 0;

  const chartData = [
    { label: 'Services', value: services.length },
    { label: 'Projects', value: projects.length },
    { label: 'Articles', value: articles.length },
    { label: 'Testimonials', value: testimonials.length },
    { label: 'Offers', value: offers.length },
    { label: 'FAQs', value: faqs.length },
  ];

  const sortedMessages = [...messages]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const sortedQuotes = [...quotes]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentActivity = [
    ...messages.map((m) => ({
      type: 'message' as const,
      id: m.id,
      title: `New message from ${m.name}: "${m.subject}"`,
      date: m.createdAt,
    })),
    ...quotes.map((q) => ({
      type: 'quote' as const,
      id: q.id,
      title: `Quote request from ${q.name} for ${q.serviceNeeded}`,
      date: q.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  // ─── Render ─────────────────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Services"
          value={services.length}
          icon={<Wrench size={20} />}
          color="electric"
        />
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={<FolderOpen size={20} />}
          color="green"
        />
        <StatCard
          label="Total Articles"
          value={articles.length}
          icon={<FileText size={20} />}
          color="purple"
        />
        <StatCard
          label="Total Testimonials"
          value={testimonials.length}
          icon={<MessageSquare size={20} />}
          color="blue"
        />
        <div className="relative">
          <StatCard
            label="Unread Messages"
            value={unreadMessages.length}
            icon={<Mail size={20} />}
            color="amber"
          />
          {unreadMessages.length > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] flex items-center justify-center rounded-full bg-amber-500 text-white text-xs font-bold px-1.5 shadow-lg">
              {unreadMessages.length}
            </span>
          )}
        </div>
        <div className="relative">
          <StatCard
            label="Pending Quotes"
            value={pendingQuotes.length}
            icon={<ClipboardList size={20} />}
            color="red"
          />
          {pendingQuotes.length > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold px-1.5 shadow-lg">
              {pendingQuotes.length}
            </span>
          )}
        </div>
      </div>

      {/* Row 2: Content Status + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardShell title="Content Status" subtitle="Visibility and feature breakdown">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                value={pctVisibleServices}
                max={100}
                size={72}
                strokeWidth={6}
                color="electric"
              />
              <span className="text-xs text-foreground/60 font-medium text-center">Visible Services</span>
              <span className="text-[10px] text-foreground/40">{visibleServices}/{services.length}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                value={pctFeaturedServices}
                max={100}
                size={72}
                strokeWidth={6}
                color="amber"
              />
              <span className="text-xs text-foreground/60 font-medium text-center">Featured Services</span>
              <span className="text-[10px] text-foreground/40">{featuredServices}/{services.length}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                value={pctVisibleProjects}
                max={100}
                size={72}
                strokeWidth={6}
                color="green"
              />
              <span className="text-xs text-foreground/60 font-medium text-center">Visible Projects</span>
              <span className="text-[10px] text-foreground/40">{visibleProjects}/{projects.length}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                value={pctVisibleArticles}
                max={100}
                size={72}
                strokeWidth={6}
                color="blue"
              />
              <span className="text-xs text-foreground/60 font-medium text-center">Visible Articles</span>
              <span className="text-[10px] text-foreground/40">{visibleArticles}/{articles.length}</span>
            </div>
          </div>
        </CardShell>

        <CardShell title="Quick Stats" subtitle="Content counts at a glance">
          <MiniBarChart data={chartData} height={120} color="electric" />
        </CardShell>
      </div>

      {/* Row 3: Recent Messages + Recent Quotes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardShell title="Recent Messages" subtitle="Last 5 contact messages" noPadding>
          <div className="divide-y divide-border">
            {sortedMessages.length === 0 && (
              <div className="flex items-center justify-center py-10 text-sm text-foreground/50">
                No messages yet
              </div>
            )}
            {sortedMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex items-start gap-3 px-6 py-4 hover:bg-muted/20 transition-colors"
              >
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 flex-shrink-0 mt-0.5">
                  <User size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-foreground truncate">{msg.name}</span>
                    <Badge variant={msg.read ? 'default' : 'warning'}>
                      {msg.read ? 'Read' : 'Unread'}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground/70 truncate">{msg.subject}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-foreground/40">
                    <Clock size={12} />
                    <span>{formatRelativeTime(msg.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardShell>

        <CardShell title="Recent Quotes" subtitle="Last 5 quote requests" noPadding>
          <div className="divide-y divide-border">
            {sortedQuotes.length === 0 && (
              <div className="flex items-center justify-center py-10 text-sm text-foreground/50">
                No quote requests yet
              </div>
            )}
            {sortedQuotes.map((quote) => (
              <div
                key={quote.id}
                className="flex items-start gap-3 px-6 py-4 hover:bg-muted/20 transition-colors"
              >
                <div className="p-2 rounded-xl bg-red-500/10 text-red-500 flex-shrink-0 mt-0.5">
                  <Briefcase size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-foreground truncate">{quote.name}</span>
                    <Badge variant={quoteStatusVariant(quote.status)}>
                      {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground/70 truncate">{quote.serviceNeeded}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-foreground/40">
                    <Clock size={12} />
                    <span>{formatRelativeTime(quote.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardShell>
      </div>

      {/* Row 4: Recent Activity */}
      <CardShell title="Recent Activity" subtitle="Latest messages and quote requests combined">
        {recentActivity.length === 0 && (
          <div className="flex items-center justify-center py-10 text-sm text-foreground/50">
            No recent activity
          </div>
        )}
        <div className="divide-y divide-border">
          {recentActivity.map((item) => (
            <ActivityItem
              key={`${item.type}-${item.id}`}
              icon={
                item.type === 'message' ? (
                  <Mail size={16} />
                ) : (
                  <ClipboardList size={16} />
                )
              }
              title={item.title}
              time={formatRelativeTime(item.date)}
              color={item.type === 'message' ? 'amber' : 'red'}
            />
          ))}
        </div>
      </CardShell>
    </div>
  );
}
