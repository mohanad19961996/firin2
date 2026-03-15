'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, MapPin, Calendar, Zap, Eye, ExternalLink } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { QuickViewModal } from '@/components/shared/QuickViewModal';
import type { Locale, Project } from '@/lib/types';

interface FeaturedProjectsProps {
  locale: Locale;
  dict: any;
  projects: Project[];
}

export function FeaturedProjects({ locale, dict, projects }: FeaturedProjectsProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const featured = projects.filter(p => p.featured && p.visible).slice(0, 6);
  const [quickViewProject, setQuickViewProject] = useState<Project | null>(null);

  return (
    <section className="py-12 sm:py-16 relative overflow-hidden aurora-bg" id="projects">
      <div className="absolute -bottom-[10%] start-[-5%] w-[250px] h-[250px] rounded-full bg-electric-500/[0.05] blur-[80px] pointer-events-none" />
      <div className="container-premium relative z-10">
        <RevealOnScroll className="text-center mb-8">
          <span className="badge-glow mb-3">
            {isRTL ? 'مشاريعنا' : 'Our Projects'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="gradient-text">{dict.projects.title}</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">{dict.projects.subtitle}</p>
        </RevealOnScroll>

        <RevealOnScroll animation="fade-up" stagger staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, i) => {
            const title = isRTL ? project.title.ar : project.title.en;
            const category = isRTL ? project.category.ar : project.category.en;
            const location = isRTL ? project.location.ar : project.location.en;
            const hasImage = project.coverImage && !project.coverImage.startsWith('/images/');

            return (
              <div key={project.id} onClick={() => setQuickViewProject(project)} className="block group h-full cursor-pointer">
                  <div className="project-card shine-effect card-inner-glow hover-shine hover-border-glow relative bg-card rounded-xl border border-border/50 overflow-hidden h-full transition-all duration-300 hover:border-electric-500/30 hover:shadow-soft hover:-translate-y-1">
                    <div className="relative h-[180px] overflow-hidden">
                      {hasImage ? (
                        <Image
                          src={project.coverImage}
                          alt={title}
                          fill
                          className="img-zoom object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-electric-600 to-electric-900">
                          <div className="absolute inset-0 dot-pattern opacity-10" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Zap size={48} className="text-white/15" />
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />

                      <div className="absolute top-3 start-3 z-20">
                        <span className="px-2.5 py-1 text-[10px] font-bold rounded-md bg-electric-500 text-white shadow-md shadow-electric-500/25">
                          {category}
                        </span>
                      </div>

                      <button
                        className="absolute top-3 end-12 z-20 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60"
                        onClick={(e) => { e.stopPropagation(); setQuickViewProject(project); }}
                      >
                        <Eye size={14} />
                      </button>

                      <Link
                        href={`/${locale}/projects/${project.slug}`}
                        className="absolute top-3 end-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={14} />
                      </Link>
                    </div>

                    <div className="p-4">
                      <h3 className="text-sm font-bold text-foreground mb-2.5 underline-draw">
                        {title}
                      </h3>

                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin size={11} className="text-electric-500" /> {location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={11} className="text-electric-500" /> {isRTL ? project.duration.ar : project.duration.en}
                        </span>
                      </div>

                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {project.technologies.slice(0, 3).map((tech, ti) => (
                            <span
                              key={ti}
                              className="px-2 py-0.5 text-[10px] font-semibold rounded bg-electric-500/5 text-electric-600 dark:text-electric-400 border border-electric-500/15"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
            );
          })}
        </RevealOnScroll>

        <RevealOnScroll className="text-center mt-8">
          <Link href={`/${locale}/projects`} className="btn-press border-expand inline-flex items-center gap-2 text-sm font-semibold px-7 py-3 rounded-lg border border-electric-500 text-electric-500 hover:bg-electric-500 hover:text-white hover:-translate-y-0.5 shadow-soft transition-all duration-300">
            {dict.projects.viewAll}
            <Arrow size={14} />
          </Link>
        </RevealOnScroll>
      </div>

      {quickViewProject && (
        <QuickViewModal
          project={quickViewProject}
          locale={locale}
          onClose={() => setQuickViewProject(null)}
        />
      )}
    </section>
  );
}
