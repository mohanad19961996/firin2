'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, Zap } from 'lucide-react';
import type { Project, Locale } from '@/lib/types';

interface ProjectsGridProps {
  projects: Project[];
  locale: Locale;
  dict: any;
}

const CATEGORY_KEYS = ['all', 'residential', 'commercial', 'industrial', 'smart', 'backup'] as const;

export function ProjectsGrid({ projects, locale, dict }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const isRTL = locale === 'ar';

  const categoryLabels: Record<string, string> = {
    all: dict.projects.allCategories,
    residential: dict.projects.residential,
    commercial: dict.projects.commercial,
    industrial: dict.projects.industrial,
    smart: dict.projects.smart,
    backup: dict.projects.backup,
  };

  const categoryMap: Record<string, string[]> = {
    residential: ['Residential', 'Residential Renovation', 'سكني', 'تجديد سكني'],
    commercial: ['Commercial', 'تجاري'],
    industrial: ['Industrial', 'صناعي'],
    smart: ['Smart Systems', 'أنظمة ذكية'],
    backup: ['Backup Power', 'طاقة احتياطية'],
  };

  const visibleProjects = projects.filter((p) => p.visible);

  const filteredProjects =
    activeCategory === 'all'
      ? visibleProjects
      : visibleProjects.filter((p) => {
          const catEn = p.category.en;
          const catAr = p.category.ar;
          const matches = categoryMap[activeCategory] || [];
          return matches.includes(catEn) || matches.includes(catAr);
        });

  return (
    <>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {CATEGORY_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeCategory === key
                ? 'bg-electric-500 text-white shadow-lg shadow-electric-500/30 badge-glow'
                : 'bg-card border border-border text-foreground hover:border-electric-500/40 hover:text-foreground'
            }`}
          >
            {categoryLabels[key]}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-in">
        {filteredProjects.map((project, idx) => {
          const title = isRTL ? project.title.ar : project.title.en;
          const category = isRTL ? project.category.ar : project.category.en;
          const location = isRTL ? project.location.ar : project.location.en;
          const duration = isRTL ? project.duration.ar : project.duration.en;

          return (
            <div
              key={project.id}
              style={{
                animation: `fadeInScale 0.35s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.05}s both`,
              }}
            >
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className="block group h-full"
              >
                <div className="cursor-pointer hover-shine hover-border-glow project-card shine-effect card-glow-border glow-follow shadow-soft border-2 border-border/50 hover:border-electric-500/30 overflow-hidden card-lift h-full flex flex-col transition-colors duration-300">
                  <div className="relative h-56 overflow-hidden">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={title}
                        fill
                        className="object-cover img-zoom"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-electric-900/30 to-electric-950/40 flex items-center justify-center">
                        <Zap
                          size={64}
                          className="text-electric-500/20 group-hover:text-electric-500/40 transition-colors duration-500"
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <div className="absolute top-4 start-4 z-20">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-electric-500/90 text-white backdrop-blur-sm">
                        {category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col bg-card relative z-10">
                    <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-electric-500 transition-colors underline-draw">
                      {title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-foreground mt-auto">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-electric-500/60" />
                        {location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-electric-500/60" />
                        {duration}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <Zap size={48} className="mx-auto text-foreground/30 mb-4" />
          <p className="text-foreground text-lg">{dict.projects.noProjects}</p>
        </div>
      )}
    </>
  );
}
