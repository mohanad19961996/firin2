'use client';

import { ReactNode, useState } from 'react';
import {
  X,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowUpDown,
  Search,
  Filter,
} from 'lucide-react';

// ─── Style Constants ─────────────────────────────────────────────────────────

export const INPUT_CLASS =
  'w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 outline-none transition-all placeholder:text-foreground/40';
export const TEXTAREA_CLASS =
  'w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 outline-none transition-all min-h-[120px] resize-y placeholder:text-foreground/40';
export const SELECT_CLASS =
  'w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 outline-none transition-all appearance-none cursor-pointer';
export const BTN_PRIMARY =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold text-sm hover:from-electric-600 hover:to-electric-700 shadow-lg shadow-electric-500/20 hover:shadow-electric-500/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_SECONDARY =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-muted/60 transition-all';
export const BTN_DANGER =
  'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all';
export const BTN_GHOST =
  'inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/60 transition-all text-foreground text-sm';
export const BTN_ICON =
  'p-2 rounded-lg hover:bg-muted/60 transition-all text-foreground/60 hover:text-foreground';

// ─── Bilingual Input ─────────────────────────────────────────────────────────

export function BilingualInput({
  label,
  valueAr,
  valueEn,
  onChange,
  type = 'input',
  placeholder,
}: {
  label: string;
  valueAr: string;
  valueEn: string;
  onChange: (lang: 'ar' | 'en', val: string) => void;
  type?: 'input' | 'textarea';
  placeholder?: string;
}) {
  const isTextarea = type === 'textarea';
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
          {label}
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 uppercase tracking-wider">EN</span>
        </label>
        {isTextarea ? (
          <textarea className={TEXTAREA_CLASS} value={valueEn} onChange={(e) => onChange('en', e.target.value)} placeholder={placeholder} />
        ) : (
          <input type="text" className={INPUT_CLASS} value={valueEn} onChange={(e) => onChange('en', e.target.value)} placeholder={placeholder} />
        )}
      </div>
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
          {label}
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 uppercase tracking-wider">AR</span>
        </label>
        {isTextarea ? (
          <textarea className={TEXTAREA_CLASS} dir="rtl" value={valueAr} onChange={(e) => onChange('ar', e.target.value)} placeholder={placeholder} />
        ) : (
          <input type="text" className={INPUT_CLASS} dir="rtl" value={valueAr} onChange={(e) => onChange('ar', e.target.value)} placeholder={placeholder} />
        )}
      </div>
    </div>
  );
}

// ─── Toggle Switch ───────────────────────────────────────────────────────────

export function ToggleSwitch({
  checked,
  onChange,
  label,
  size = 'md',
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
}) {
  const dims = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
  const knob = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const translate = size === 'sm' ? 'translate-x-[18px]' : 'translate-x-6';
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex ${dims} items-center rounded-full transition-colors duration-200 ${
          checked ? 'bg-electric-500' : 'bg-foreground/20'
        }`}
      >
        <span
          className={`inline-block ${knob} transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? translate : 'translate-x-1'
          }`}
        />
      </button>
      {label && <span className="text-sm text-foreground font-medium">{label}</span>}
    </label>
  );
}

// ─── Section Heading ─────────────────────────────────────────────────────────

export function SectionHeading({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-foreground">{children}</h2>
      {subtitle && <p className="text-sm text-foreground/60 mt-1">{subtitle}</p>}
    </div>
  );
}

// ─── Card Shell ──────────────────────────────────────────────────────────────

export function CardShell({
  children,
  className = '',
  title,
  subtitle,
  action,
  noPadding,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  noPadding?: boolean;
}) {
  return (
    <div className={`rounded-2xl border border-border bg-card shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            {title && <h3 className="font-semibold text-foreground">{title}</h3>}
            {subtitle && <p className="text-xs text-foreground/60 mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </div>
  );
}

// ─── Stat Card ───────────────────────────────────────────────────────────────

export function StatCard({
  label,
  value,
  icon,
  color = 'electric',
  trend,
  subtitle,
}: {
  label: string;
  value: number | string;
  icon?: ReactNode;
  color?: string;
  trend?: { value: string; up: boolean };
  subtitle?: string;
}) {
  const colorMap: Record<string, { bg: string; text: string; iconBg: string }> = {
    electric: { bg: 'bg-electric-500/5', text: 'text-electric-500', iconBg: 'bg-electric-500/10' },
    amber: { bg: 'bg-amber-500/5', text: 'text-amber-500', iconBg: 'bg-amber-500/10' },
    green: { bg: 'bg-emerald-500/5', text: 'text-emerald-500', iconBg: 'bg-emerald-500/10' },
    red: { bg: 'bg-red-500/5', text: 'text-red-500', iconBg: 'bg-red-500/10' },
    purple: { bg: 'bg-purple-500/5', text: 'text-purple-500', iconBg: 'bg-purple-500/10' },
    blue: { bg: 'bg-blue-500/5', text: 'text-blue-500', iconBg: 'bg-blue-500/10' },
  };
  const c = colorMap[color] || colorMap.electric;
  return (
    <div className={`rounded-2xl border border-border ${c.bg} p-5 transition-all hover:shadow-md group`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-foreground/70">{label}</p>
        {icon && (
          <div className={`p-2 rounded-xl ${c.iconBg} ${c.text} transition-transform group-hover:scale-110`}>
            {icon}
          </div>
        )}
      </div>
      <p className={`text-3xl font-extrabold ${c.text}`}>{value}</p>
      {(trend || subtitle) && (
        <div className="flex items-center gap-2 mt-2">
          {trend && (
            <span className={`text-xs font-semibold ${trend.up ? 'text-emerald-500' : 'text-red-500'}`}>
              {trend.up ? '↑' : '↓'} {trend.value}
            </span>
          )}
          {subtitle && <span className="text-xs text-foreground/50">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────

export function Badge({
  children,
  variant = 'default',
}: {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
}) {
  const variants: Record<string, string> = {
    default: 'bg-foreground/10 text-foreground',
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    danger: 'bg-red-500/10 text-red-600 dark:text-red-400',
    info: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
}

// ─── Modal ───────────────────────────────────────────────────────────────────

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  if (!open) return null;
  const sizeMap = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl', xl: 'max-w-6xl' };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] bg-black/50 backdrop-blur-sm overflow-y-auto pb-10">
      <div className={`${sizeMap[size]} w-full mx-4 bg-card rounded-2xl border border-border shadow-2xl`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h3 className="text-lg font-bold text-foreground">{title}</h3>
            {subtitle && <p className="text-sm text-foreground/60 mt-0.5">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} className={BTN_ICON}>
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ─── Confirm Dialog ──────────────────────────────────────────────────────────

export function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmLabel = 'Delete',
  variant = 'danger',
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'warning';
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-2xl border border-border p-6 max-w-md w-full mx-4 shadow-2xl">
        <div className="flex items-start gap-3 mb-4">
          <div className={`p-2 rounded-xl ${variant === 'danger' ? 'bg-red-500/10' : 'bg-amber-500/10'}`}>
            <AlertCircle className={`w-5 h-5 ${variant === 'danger' ? 'text-red-500' : 'text-amber-500'}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{title}</h3>
            <p className="text-sm text-foreground/60 mt-1">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" className={BTN_SECONDARY} onClick={onCancel}>Cancel</button>
          <button type="button" className={BTN_DANGER} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

// ─── Loading Spinner ─────────────────────────────────────────────────────────

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="relative">
        <Loader2 className="h-8 w-8 animate-spin text-electric-500" />
      </div>
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="p-4 rounded-2xl bg-foreground/5 mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
      {description && <p className="text-sm text-foreground/60 max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─── Search Bar ──────────────────────────────────────────────────────────────

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
      <input
        type="text"
        className={INPUT_CLASS + ' pl-10'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

// ─── Data Table ──────────────────────────────────────────────────────────────

interface Column<T> {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  actions,
  emptyIcon,
  emptyTitle,
  emptyDescription,
  headerAction,
  pageSize = 10,
}: {
  data: T[];
  columns: Column<T>[];
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  actions?: (item: T) => ReactNode;
  emptyIcon?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  headerAction?: ReactNode;
  pageSize?: number;
}) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(data.length / pageSize);
  const pageData = data.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <div>
      {(searchValue !== undefined || headerAction) && (
        <div className="flex items-center gap-3 mb-4">
          {searchValue !== undefined && onSearchChange && (
            <div className="flex-1 max-w-sm">
              <SearchBar value={searchValue} onChange={onSearchChange} placeholder={searchPlaceholder} />
            </div>
          )}
          <div className="flex-1" />
          {headerAction}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`py-3.5 px-4 font-semibold text-foreground/70 text-xs uppercase tracking-wider ${
                      col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                    style={col.width ? { width: col.width } : undefined}
                  >
                    {col.label}
                  </th>
                ))}
                {actions && (
                  <th className="py-3.5 px-4 font-semibold text-foreground/70 text-xs uppercase tracking-wider text-right w-24">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pageData.map((item) => (
                <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`py-3.5 px-4 ${
                        col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {col.render(item)}
                    </td>
                  ))}
                  {actions && (
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1">{actions(item)}</div>
                    </td>
                  )}
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={columns.length + (actions ? 1 : 0)}>
                    <EmptyState
                      icon={emptyIcon || <Filter className="w-8 h-8 text-foreground/30" />}
                      title={emptyTitle || 'No items found'}
                      description={emptyDescription}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/20">
            <p className="text-xs text-foreground/60">
              Showing {page * pageSize + 1}-{Math.min((page + 1) * pageSize, data.length)} of {data.length}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage(0)}
                disabled={page === 0}
                className="p-1.5 rounded-lg hover:bg-muted/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronsLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setPage(page - 1)}
                disabled={page === 0}
                className="p-1.5 rounded-lg hover:bg-muted/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="px-3 text-sm font-medium text-foreground">
                {page + 1} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage(page + 1)}
                disabled={page >= totalPages - 1}
                className="p-1.5 rounded-lg hover:bg-muted/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => setPage(totalPages - 1)}
                disabled={page >= totalPages - 1}
                className="p-1.5 rounded-lg hover:bg-muted/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronsRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Tabs ────────────────────────────────────────────────────────────────────

export function TabGroup({
  tabs,
  active,
  onChange,
}: {
  tabs: { key: string; label: string; count?: number }[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-muted/40 border border-border/50 w-fit">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            active === tab.key
              ? 'bg-background text-foreground shadow-sm'
              : 'text-foreground/60 hover:text-foreground'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`ml-1.5 text-xs font-bold ${active === tab.key ? 'text-electric-500' : ''}`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ─── Mini Chart (CSS-based bar chart) ────────────────────────────────────────

export function MiniBarChart({
  data,
  height = 80,
  color = 'electric',
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const colorMap: Record<string, string> = {
    electric: 'bg-electric-500',
    green: 'bg-emerald-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
  };
  const barColor = colorMap[color] || colorMap.electric;
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full relative group">
            <div
              className={`w-full rounded-t-md ${barColor} transition-all duration-500 opacity-80 hover:opacity-100`}
              style={{ height: `${(d.value / max) * height * 0.85}px`, minHeight: d.value > 0 ? 4 : 0 }}
            />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card border border-border px-2 py-1 rounded-lg text-xs font-bold text-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
              {d.value}
            </div>
          </div>
          <span className="text-[10px] text-foreground/50 font-medium truncate w-full text-center">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Progress Ring ───────────────────────────────────────────────────────────

export function ProgressRing({
  value,
  max = 100,
  size = 64,
  strokeWidth = 5,
  color = 'electric',
  label,
}: {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / max, 1);
  const offset = circumference * (1 - progress);
  const colorMap: Record<string, string> = {
    electric: 'stroke-electric-500',
    green: 'stroke-emerald-500',
    blue: 'stroke-blue-500',
    amber: 'stroke-amber-500',
    red: 'stroke-red-500',
  };
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" className="stroke-foreground/10" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={colorMap[color] || colorMap.electric}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm font-bold text-foreground">{Math.round(progress * 100)}%</span>
        {label && <span className="text-[9px] text-foreground/50 font-medium">{label}</span>}
      </div>
    </div>
  );
}

// ─── Activity Item ───────────────────────────────────────────────────────────

export function ActivityItem({
  icon,
  title,
  time,
  color = 'electric',
}: {
  icon: ReactNode;
  title: string;
  time: string;
  color?: string;
}) {
  const colorMap: Record<string, string> = {
    electric: 'bg-electric-500/10 text-electric-500',
    green: 'bg-emerald-500/10 text-emerald-500',
    amber: 'bg-amber-500/10 text-amber-500',
    red: 'bg-red-500/10 text-red-500',
    blue: 'bg-blue-500/10 text-blue-500',
  };
  return (
    <div className="flex items-start gap-3 py-3">
      <div className={`p-2 rounded-xl ${colorMap[color] || colorMap.electric} flex-shrink-0`}>{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground font-medium">{title}</p>
        <p className="text-xs text-foreground/50 mt-0.5">{time}</p>
      </div>
    </div>
  );
}
