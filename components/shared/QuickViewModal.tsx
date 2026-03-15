'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { X, MapPin, Clock, Zap, ArrowRight, ArrowLeft, ExternalLink } from 'lucide-react';

interface QuickViewModalProps {
  project: {
    slug: string;
    coverImage: string;
    title: { ar: string; en: string };
    category: { ar: string; en: string };
    location: { ar: string; en: string };
    duration: { ar: string; en: string };
    scope: { ar: string; en: string };
    technologies: string[];
  };
  locale: string;
  onClose: () => void;
}

export function QuickViewModal({ project, locale, onClose }: QuickViewModalProps) {
  const [visible, setVisible] = useState(false);
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const title = isRTL ? project.title.ar : project.title.en;
  const category = isRTL ? project.category.ar : project.category.en;
  const location = isRTL ? project.location.ar : project.location.en;
  const duration = isRTL ? project.duration.ar : project.duration.en;
  const scope = isRTL ? project.scope.ar : project.scope.en;
  const hasImage = project.coverImage && !project.coverImage.startsWith('/images/');

  // Animate in on mount
  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  // Body scroll lock
  useEffect(() => {
    document.body.classList.add('overflow-hidden');
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  // Escape key closes
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-card/95 backdrop-blur-xl border border-border/50 shadow-2xl transition-all duration-300"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1)' : 'scale(0.95)',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 end-4 z-30 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Cover image */}
        <div className="relative h-[200px] sm:h-[250px] overflow-hidden rounded-t-2xl">
          {hasImage ? (
            <Image
              src={project.coverImage}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-electric-600 to-electric-900">
              <div className="absolute inset-0 dot-pattern opacity-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={64} className="text-white/15" />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Category badge */}
          <div className="absolute top-4 start-4 z-20">
            <span className="px-3 py-1.5 text-xs font-bold rounded-md bg-electric-500 text-white shadow-md shadow-electric-500/25">
              {category}
            </span>
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-3">
            {title}
          </h3>

          {/* Info chips */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/50 text-xs font-medium">
              <MapPin size={13} className="text-electric-500" />
              {location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/50 text-xs font-medium">
              <Clock size={13} className="text-electric-500" />
              {duration}
            </span>
          </div>

          {/* Scope */}
          {scope && (
            <p className="text-sm text-muted-foreground leading-relaxed mt-4 line-clamp-4">
              {scope}
            </p>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-5">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-[10px] font-semibold rounded bg-electric-500/5 text-electric-600 dark:text-electric-400 border border-electric-500/15"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="btn-press shine-effect inline-flex items-center gap-2 text-sm font-semibold px-6 py-2.5 rounded-lg bg-electric-500 text-white hover:bg-electric-600 hover:-translate-y-0.5 shadow-md shadow-electric-500/25 transition-all duration-300"
            >
              {isRTL ? 'عرض المشروع كاملاً' : 'View Full Project'}
              <Arrow size={14} />
            </Link>
            <Link
              href={`/${locale}/quote`}
              className="btn-press inline-flex items-center gap-2 text-sm font-semibold px-6 py-2.5 rounded-lg border border-border text-foreground hover:border-electric-500 hover:text-electric-500 hover:-translate-y-0.5 transition-all duration-300"
            >
              {isRTL ? 'طلب عرض سعر' : 'Request Quote'}
              <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
