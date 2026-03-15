'use client';

import { useState, useEffect, useCallback, useRef, ReactNode, Suspense } from 'react';
import dynamic from 'next/dynamic';
import {
  LayoutDashboard,
  Settings,
  Home,
  Wrench,
  FolderOpen,
  FileText,
  Gift,
  MessageSquare,
  HelpCircle,
  Mail,
  ClipboardList,
  Search,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  X,
  ChevronRight,
  Menu,
  AlertCircle,
  CheckCircle,
  Zap,
  Bell,
  ExternalLink,
  PanelLeftClose,
  PanelLeft,
  Globe,
  Palette,
  Sun,
  Moon,
  ArrowLeft,
  Check,
  Info,
  PanelBottom,
  Type,
} from 'lucide-react';

// Lazy-loaded Tab Components for faster initial load
const OverviewTab = dynamic(() => import('@/components/dashboard/OverviewTab'), { ssr: false });
const SettingsTab = dynamic(() => import('@/components/dashboard/SettingsTab'), { ssr: false });
const HomepageTab = dynamic(() => import('@/components/dashboard/HomepageTab'), { ssr: false });
const PagesTab = dynamic(() => import('@/components/dashboard/PagesTab'), { ssr: false });
const ServicesTab = dynamic(() => import('@/components/dashboard/ServicesTab'), { ssr: false });
const ProjectsTab = dynamic(() => import('@/components/dashboard/ProjectsTab'), { ssr: false });
const ArticlesTab = dynamic(() => import('@/components/dashboard/ArticlesTab'), { ssr: false });
const OffersTab = dynamic(() => import('@/components/dashboard/OffersTab'), { ssr: false });
const TestimonialsTab = dynamic(() => import('@/components/dashboard/TestimonialsTab'), { ssr: false });
const FAQsTab = dynamic(() => import('@/components/dashboard/FAQsTab'), { ssr: false });
const ContactTab = dynamic(() => import('@/components/dashboard/ContactTab'), { ssr: false });
const QuotesTab = dynamic(() => import('@/components/dashboard/QuotesTab'), { ssr: false });
const SEOTab = dynamic(() => import('@/components/dashboard/SEOTab'), { ssr: false });
const NavbarTab = dynamic(() => import('@/components/dashboard/NavbarTab'), { ssr: false });
const ThemeTab = dynamic(() => import('@/components/dashboard/ThemeTab'), { ssr: false });
const AboutTab = dynamic(() => import('@/components/dashboard/AboutTab'), { ssr: false });
const FooterTab = dynamic(() => import('@/components/dashboard/FooterTab'), { ssr: false });
const PagesContentTab = dynamic(() => import('@/components/dashboard/PagesContentTab'), { ssr: false });

// ─── Types ───────────────────────────────────────────────────────────────────

type TabId =
  | 'overview'
  | 'settings'
  | 'homepage'
  | 'pages'
  | 'services'
  | 'projects'
  | 'articles'
  | 'offers'
  | 'testimonials'
  | 'faqs'
  | 'contact'
  | 'quotes'
  | 'seo'
  | 'navbar'
  | 'theme'
  | 'about'
  | 'footer'
  | 'pages-content';

interface SidebarGroup {
  title: string;
  items: { id: TabId; label: string; icon: ReactNode; badge?: number }[];
}

// ─── Constants ───────────────────────────────────────────────────────────────

const INPUT_CLASS =
  'w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 outline-none transition-all placeholder:text-foreground/40';

const THEME_KEY = 'ep-theme';
const ACCENT_KEY = 'ep-accent';

const ACCENT_THEMES = [
  { key: 'royal-purple', label: 'Purple', swatch: '#8b5cf6' },
  { key: 'electric-blue', label: 'Blue', swatch: '#3b82f6' },
  { key: 'emerald-energy', label: 'Green', swatch: '#10b981' },
  { key: 'sunset-copper', label: 'Orange', swatch: '#f97316' },
  { key: 'crimson-spark', label: 'Red', swatch: '#ef4444' },
  { key: 'desert-sand', label: 'Gold', swatch: '#f59e0b' },
  { key: 'monochrome', label: 'Gray', swatch: '#64748b' },
] as const;

// ─── Main Dashboard Component ────────────────────────────────────────────────

export default function DashboardPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [unreadQuotes, setUnreadQuotes] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [accentTheme, setAccentTheme] = useState('royal-purple');
  const [accentPickerOpen, setAccentPickerOpen] = useState(false);
  const accentPickerRef = useRef<HTMLDivElement>(null);

  // Theme initialization
  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    setTheme(stored || 'light');
    const storedAccent = localStorage.getItem(ACCENT_KEY) || 'royal-purple';
    setAccentTheme(storedAccent);
  }, []);

  // Close accent picker on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (accentPickerRef.current && !accentPickerRef.current.contains(e.target as Node)) {
        setAccentPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    const root = document.documentElement;
    if (next === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, next);
  };

  const handleAccentChange = (key: string) => {
    setAccentTheme(key);
    const root = document.documentElement;
    if (key === 'royal-purple') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', key);
    }
    localStorage.setItem(ACCENT_KEY, key);
    setAccentPickerOpen(false);
  };

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  // Auth check
  useEffect(() => {
    fetch('/api/auth/check')
      .then((r) => r.json())
      .then((d) => { if (d.authenticated) setAuthenticated(true); })
      .catch(() => {})
      .finally(() => setAuthLoading(false));
  }, []);

  // Fetch badge counts
  useEffect(() => {
    if (!authenticated) return;
    const fetchCounts = async () => {
      try {
        const [cRes, qRes] = await Promise.all([fetch('/api/contact'), fetch('/api/quotes')]);
        const contacts = await cRes.json();
        const quotes = await qRes.json();
        setUnreadMessages(Array.isArray(contacts) ? contacts.filter((m: any) => !m.read).length : 0);
        setUnreadQuotes(Array.isArray(quotes) ? quotes.filter((q: any) => !q.read).length : 0);
      } catch {}
    };
    fetchCounts();
    const interval = setInterval(fetchCounts, 30000);
    return () => clearInterval(interval);
  }, [authenticated]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setAuthenticated(false);
  };

  // Sidebar groups
  const sidebarGroups: SidebarGroup[] = [
    {
      title: 'Dashboard',
      items: [
        { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
      ],
    },
    {
      title: 'Content',
      items: [
        { id: 'services', label: 'Services', icon: <Wrench size={18} /> },
        { id: 'projects', label: 'Projects', icon: <FolderOpen size={18} /> },
        { id: 'articles', label: 'Articles', icon: <FileText size={18} /> },
        { id: 'offers', label: 'Offers', icon: <Gift size={18} /> },
        { id: 'testimonials', label: 'Testimonials', icon: <MessageSquare size={18} /> },
        { id: 'faqs', label: 'FAQs', icon: <HelpCircle size={18} /> },
        { id: 'about', label: 'About Page', icon: <Info size={18} /> },
        { id: 'footer', label: 'Footer', icon: <PanelBottom size={18} /> },
        { id: 'pages-content', label: 'Pages Text', icon: <Type size={18} /> },
      ],
    },
    {
      title: 'Inbox',
      items: [
        { id: 'contact', label: 'Messages', icon: <Mail size={18} />, badge: unreadMessages },
        { id: 'quotes', label: 'Quotes', icon: <ClipboardList size={18} />, badge: unreadQuotes },
      ],
    },
    {
      title: 'Configuration',
      items: [
        { id: 'theme', label: 'Theme & Design', icon: <Palette size={18} /> },
        { id: 'pages', label: 'Pages & Sections', icon: <Globe size={18} /> },
        { id: 'navbar', label: 'Navbar', icon: <Menu size={18} /> },
        { id: 'homepage', label: 'Homepage', icon: <Home size={18} /> },
        { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
        { id: 'seo', label: 'SEO', icon: <Search size={18} /> },
      ],
    },
  ];

  const currentLabel = sidebarGroups.flatMap(g => g.items).find(i => i.id === activeTab)?.label || '';

  // ─── Auth Loading ────────────────────────────────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center shadow-lg shadow-electric-500/25">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <Loader2 className="absolute -bottom-1 -right-1 h-5 w-5 animate-spin text-electric-500" />
          </div>
          <p className="text-sm font-medium text-foreground/60">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // ─── Login Screen ────────────────────────────────────────────────────────
  if (!authenticated) {
    return <LoginScreen onSuccess={() => setAuthenticated(true)} />;
  }

  // ─── Dashboard ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background flex">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[100] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl border text-sm font-semibold transition-all animate-in slide-in-from-top-2 ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
          }`}
        >
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {toast.message}
          <button onClick={() => setToast(null)} className="ml-2 opacity-50 hover:opacity-100">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ════ Sidebar ════ */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col bg-card border-r border-border transition-all duration-300 ${
          sidebarCollapsed ? 'lg:w-[72px]' : 'lg:w-[260px]'
        } w-[280px] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border flex-shrink-0">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center shadow-md shadow-electric-500/20">
                <Zap className="w-4.5 h-4.5 text-white" />
              </div>
              <div className="leading-none">
                <p className="text-sm font-bold text-foreground">Dashboard</p>
                <p className="text-[10px] text-foreground/50 font-medium">Dashboard</p>
              </div>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="mx-auto w-9 h-9 rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center shadow-md shadow-electric-500/20">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
          )}
          <button
            type="button"
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-muted/60 text-foreground/50 hover:text-foreground transition-colors"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
          </button>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-lg hover:bg-muted/60"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-5">
          {sidebarGroups.map((group) => (
            <div key={group.title}>
              {!sidebarCollapsed && (
                <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest px-3 mb-2">
                  {group.title}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        sidebarCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
                      } ${
                        isActive
                          ? 'bg-electric-500/10 text-electric-500 shadow-sm'
                          : 'text-foreground/60 hover:bg-muted/60 hover:text-foreground'
                      }`}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <span className="flex-shrink-0">{item.icon}</span>
                      {!sidebarCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.badge !== undefined && item.badge > 0 && (
                            <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold bg-red-500 text-white">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                      {sidebarCollapsed && item.badge !== undefined && item.badge > 0 && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-border flex-shrink-0">
          <a
            href="/ar"
            target="_blank"
            rel="noopener"
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground/60 hover:bg-muted/60 hover:text-foreground transition-all mb-1 ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
            title="View Website"
          >
            <ExternalLink size={18} />
            {!sidebarCollapsed && <span>View Website</span>}
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
            title="Logout"
          >
            <LogOut size={18} />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ════ Main Content ════ */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 h-14 bg-card/80 backdrop-blur-xl border-b border-border px-4 lg:px-6 flex items-center gap-3 flex-shrink-0">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 hover:bg-muted/60 rounded-xl transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <LayoutDashboard size={15} className="text-foreground/40" />
            <ChevronRight size={13} className="text-foreground/30" />
            <span className="text-foreground font-semibold">{currentLabel}</span>
          </div>

          <div className="flex-1" />

          {/* Navbar Actions */}
          <div className="flex items-center gap-1.5">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="relative p-2 rounded-xl hover:bg-muted/60 transition-all text-foreground/60 hover:text-foreground"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Accent Color Picker */}
            <div className="relative" ref={accentPickerRef}>
              <button
                type="button"
                onClick={() => setAccentPickerOpen(!accentPickerOpen)}
                className="p-2 rounded-xl hover:bg-muted/60 transition-all text-foreground/60 hover:text-foreground flex items-center gap-1.5"
                title="Accent Color"
              >
                <div
                  className="w-4 h-4 rounded-full ring-2 ring-border"
                  style={{ backgroundColor: ACCENT_THEMES.find(a => a.key === accentTheme)?.swatch || '#8b5cf6' }}
                />
                <Palette size={16} className="hidden sm:block" />
              </button>

              {accentPickerOpen && (
                <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-2xl shadow-2xl p-3 min-w-[200px] z-50">
                  <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest px-1 mb-2">Accent Color</p>
                  <div className="grid grid-cols-4 gap-2">
                    {ACCENT_THEMES.map((accent) => (
                      <button
                        key={accent.key}
                        type="button"
                        onClick={() => handleAccentChange(accent.key)}
                        className="group flex flex-col items-center gap-1"
                        title={accent.label}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl transition-all duration-200 flex items-center justify-center group-hover:scale-110 ${
                            accentTheme === accent.key ? 'ring-2 ring-offset-2 ring-offset-card ring-foreground/30 scale-110' : ''
                          }`}
                          style={{ backgroundColor: accent.swatch }}
                        >
                          {accentTheme === accent.key && <Check size={14} className="text-white" />}
                        </div>
                        <span className="text-[9px] font-medium text-foreground/50">{accent.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setActiveTab(unreadMessages > 0 ? 'contact' : 'quotes')}
              className="relative p-2 rounded-xl hover:bg-muted/60 transition-colors text-foreground/60 hover:text-foreground"
              title="Notifications"
            >
              <Bell size={18} />
              {(unreadMessages + unreadQuotes > 0) && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 ring-2 ring-card" />
              )}
            </button>

            {/* Divider */}
            <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

            {/* Back to Website */}
            <a
              href="/ar"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-electric-500/10 text-electric-500 hover:bg-electric-500/20 text-sm font-semibold transition-all"
              title="Back to Website"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Back to Site</span>
            </a>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-8 max-w-7xl mx-auto w-full">
            <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-electric-500" /></div>}>
              {activeTab === 'overview' && <OverviewTab showToast={showToast} />}
              {activeTab === 'settings' && <SettingsTab showToast={showToast} />}
              {activeTab === 'theme' && <ThemeTab showToast={showToast} />}
              {activeTab === 'pages' && <PagesTab showToast={showToast} />}
              {activeTab === 'navbar' && <NavbarTab showToast={showToast} />}
              {activeTab === 'homepage' && <HomepageTab showToast={showToast} />}
              {activeTab === 'services' && <ServicesTab showToast={showToast} />}
              {activeTab === 'projects' && <ProjectsTab showToast={showToast} />}
              {activeTab === 'articles' && <ArticlesTab showToast={showToast} />}
              {activeTab === 'offers' && <OffersTab showToast={showToast} />}
              {activeTab === 'testimonials' && <TestimonialsTab showToast={showToast} />}
              {activeTab === 'faqs' && <FAQsTab showToast={showToast} />}
              {activeTab === 'contact' && <ContactTab showToast={showToast} />}
              {activeTab === 'quotes' && <QuotesTab showToast={showToast} />}
              {activeTab === 'seo' && <SEOTab showToast={showToast} />}
              {activeTab === 'about' && <AboutTab showToast={showToast} />}
              {activeTab === 'footer' && <FooterTab showToast={showToast} />}
              {activeTab === 'pages-content' && <PagesContentTab showToast={showToast} />}
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── Login Screen ────────────────────────────────────────────────────────────

function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        onSuccess();
      } else {
        const data = await res.json();
        setError(data.error || 'Invalid password');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 mb-6 shadow-2xl shadow-electric-500/25">
            <Zap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back</h1>
          <p className="text-foreground/60 mt-2 text-sm">Sign in to the dashboard</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={INPUT_CLASS + ' pl-10 pr-10'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-500 bg-red-500/10 px-4 py-3 rounded-xl font-medium">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold text-sm hover:from-electric-600 hover:to-electric-700 shadow-lg shadow-electric-500/25 hover:shadow-electric-500/35 transition-all active:scale-[0.98] disabled:opacity-50"
              disabled={loading}
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-foreground/40 mt-6">
          Admin Dashboard &middot; Secure Access
        </p>
      </div>
    </div>
  );
}
