import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Calendar,
  Clock,
  User,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Zap,
  Target,
  Lightbulb,
  CheckCircle2,
  FileText,
  ImageIcon,
  Sparkles,
} from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { getProjectBySlug, listProjects } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { GalleryGrid } from '@/components/shared/GalleryGrid';
import type { Locale } from '@/lib/types';

export async function generateStaticParams() {
  const projects = listProjects();
  const locales: Locale[] = ['ar', 'en'];
  return locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const dict = getDictionary(locale as Locale);
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Not Found' };
  }

  const isRTL = locale === 'ar';
  const title = isRTL ? project.title.ar : project.title.en;

  return {
    title: `${title} | ${dict.projects.projectDetails}`,
    description: isRTL ? project.scope.ar : project.scope.en,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale as Locale);
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const Chevron = isRTL ? ChevronLeft : ChevronRight;

  const title = isRTL ? project.title.ar : project.title.en;
  const category = isRTL ? project.category.ar : project.category.en;
  const location = isRTL ? project.location.ar : project.location.en;
  const clientType = isRTL ? project.clientType.ar : project.clientType.en;
  const duration = isRTL ? project.duration.ar : project.duration.en;
  const scope = isRTL ? project.scope.ar : project.scope.en;
  const challenge = isRTL ? project.challenge.ar : project.challenge.en;
  const solution = isRTL ? project.solution.ar : project.solution.en;
  const outcome = isRTL ? project.outcome.ar : project.outcome.en;

  // Related projects: same category, exclude current, up to 3
  const allProjects = listProjects().filter((p) => p.visible && p.id !== project.id);
  const relatedProjects = allProjects
    .filter((p) => p.category.en === project.category.en)
    .slice(0, 3);
  const fallbackProjects =
    relatedProjects.length < 3
      ? allProjects.filter((p) => p.category.en !== project.category.en).slice(0, 3 - relatedProjects.length)
      : [];
  const related = [...relatedProjects, ...fallbackProjects].slice(0, 3);

  // Metadata grid items
  const metadataItems = [
    { icon: MapPin, label: dict.projects.location, value: location },
    { icon: User, label: dict.projects.clientType, value: clientType },
    { icon: Calendar, label: dict.projects.startDate, value: project.startDate },
    { icon: Calendar, label: dict.projects.endDate, value: project.endDate },
    { icon: Clock, label: dict.projects.duration, value: duration },
  ];

  // Detail sections
  const detailSections = [
    { icon: FileText, title: dict.projects.scope, content: scope, color: 'electric' },
    { icon: Target, title: dict.projects.challenge, content: challenge, color: 'amber' },
    { icon: Lightbulb, title: dict.projects.solution, content: solution, color: 'electric' },
    { icon: CheckCircle2, title: dict.projects.outcome, content: outcome, color: 'green' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative hero-section overflow-hidden aurora-bg grain">
        {/* Ambient glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] end-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.15] dark:opacity-[0.12]" style={{ background: 'rgb(var(--el-400))' }} />
          <div className="absolute bottom-[-10%] start-[-5%] w-[500px] h-[500px] rounded-full blur-[100px] opacity-[0.10] dark:opacity-[0.08]" style={{ background: 'rgb(var(--el-500))' }} />
        </div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgb(var(--el-300) / 0.4) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--el-300) / 0.4) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="container-premium py-10 sm:py-20 relative z-10">
          {/* Breadcrumb */}
          <RevealOnScroll>
            <nav className="flex items-center gap-2 text-sm text-foreground mb-8 flex-wrap">
              <Link href={`/${locale}`} className="hover:text-electric-500 transition-colors animated-underline">{dict.nav.home}</Link>
              <Chevron size={14} />
              <Link href={`/${locale}/projects`} className="hover:text-electric-500 transition-colors animated-underline">{dict.nav.projects}</Link>
              <Chevron size={14} />
              <span className="text-foreground font-medium">{title}</span>
            </nav>
          </RevealOnScroll>

          {/* Cover Image Hero Banner */}
          {project.coverImage && (
            <RevealOnScroll className="mb-12">
              <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden card-premium group">
                <Image
                  src={project.coverImage}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />
              </div>
            </RevealOnScroll>
          )}

          <RevealOnScroll className="max-w-3xl">
            <span className="badge-glow inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold mb-6">
              <Zap size={13} className="text-electric-500" />
              <span className="text-foreground">{category}</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground mb-4 tracking-tight leading-tight gradient-text">
              {title}
            </h1>
            <div className="w-20 h-1.5 rounded-full bg-gradient-to-r from-electric-500 to-electric-400 mt-6" />
          </RevealOnScroll>
        </div>
      </section>

      {/* Project Metadata Grid */}
      <section className="section-padding pb-0">
        <div className="container-premium">
          <RevealOnScroll>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 stagger-in">
              {metadataItems.map((item, i) => (
                <div
                  key={i}
                  className="card-premium card-glow-border card-inner-glow shadow-soft glow-follow p-6 text-center group transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="icon-box-glow inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4 transition-all duration-300 group-hover:scale-110">
                    <item.icon size={20} className="text-electric-500" />
                  </div>
                  <p className="text-xs text-foreground mb-1 font-medium">{item.label}</p>
                  <p className="text-sm font-bold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Detail Sections */}
      <section className="section-padding relative overflow-hidden">
        {/* Subtle depth layer */}
        <div className="absolute top-1/3 end-0 w-[350px] h-[350px] rounded-full bg-electric-500/[0.03] blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 start-1/4 w-[300px] h-[300px] rounded-full bg-electric-400/[0.03] blur-[80px] pointer-events-none" />
        <div className="container-premium relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {detailSections.map((section, i) => {
              const colorClasses =
                section.color === 'amber'
                  ? 'bg-amber-500/10 text-amber-500'
                  : section.color === 'green'
                  ? 'bg-emerald-500/10 text-emerald-500'
                  : 'bg-electric-500/10 text-electric-500';

              return (
                <RevealOnScroll key={i} delay={i * 0.1}>
                  <div className="card-premium card-glow-border card-inner-glow p-7 sm:p-9 h-full group transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                    <div className="flex items-start gap-5">
                      <div
                        className={`icon-box-glow flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${colorClasses}`}
                      >
                        <section.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-3">
                          {section.title}
                        </h3>
                        <p className="text-foreground leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding pt-0">
        <div className="container-premium">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-10">
              <div className="icon-box-glow w-10 h-10 rounded-xl flex items-center justify-center">
                <ImageIcon size={18} className="text-electric-500" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {dict.projects.gallery}
              </h2>
            </div>
          </RevealOnScroll>
          <GalleryGrid images={project.galleryImages} title={title} />
        </div>
      </section>

      {/* Technologies / Materials */}
      {project.technologies.length > 0 && (
        <section className="section-padding pt-0">
          <div className="container-premium">
            <RevealOnScroll>
              <div className="flex items-center gap-3 mb-10">
                <div className="icon-box-glow w-10 h-10 rounded-xl flex items-center justify-center">
                  <Sparkles size={18} className="text-electric-500" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  {dict.projects.technologies}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-5 py-2.5 rounded-2xl bg-electric-500/10 text-foreground text-sm font-semibold border border-electric-500/20 hover:border-electric-500/40 hover:bg-electric-500/15 hover:-translate-y-0.5 badge-glow transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding">
        <div className="container-premium">
          <RevealOnScroll className="text-center">
            <div className="card-premium p-10 sm:p-14 max-w-2xl mx-auto relative overflow-hidden">
              {/* Inner glow */}
              <div className="absolute top-0 end-0 w-[200px] h-[200px] rounded-full blur-[60px] opacity-[0.08] pointer-events-none" style={{ background: 'rgb(var(--el-400))' }} />

              <div className="icon-box-glow inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6">
                <Zap size={32} className="text-electric-500" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4 tracking-tight">
                {dict.projects.requestSimilar}
              </h2>
              <p className="text-foreground mb-10 max-w-lg mx-auto leading-relaxed">
                {dict.cta.text}
              </p>
              <Link
                href={`/${locale}/quote`}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-electric-500 via-electric-600 to-electric-500 bg-[length:200%_100%] shadow-xl shadow-electric-500/30 hover:shadow-electric-500/50 hover:-translate-y-1 transition-all duration-300 shine-effect"
              >
                {dict.cta.primaryBtn}
                <Arrow size={16} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="section-padding relative overflow-hidden grain">
          {/* Ambient depth orb */}
          <div className="absolute top-0 start-1/3 w-[400px] h-[400px] rounded-full bg-electric-500/[0.03] blur-[100px] pointer-events-none" />
          <div className="container-premium relative z-10">
            <RevealOnScroll className="text-center mb-14">
              <div className="badge-glow inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold mb-6">
                <Sparkles size={15} className="text-electric-500" />
                <span className="text-foreground">{dict.projects.relatedProjects}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {dict.projects.relatedProjects}
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rp, i) => {
                const rpTitle = isRTL ? rp.title.ar : rp.title.en;
                const rpCategory = isRTL ? rp.category.ar : rp.category.en;
                const rpLocation = isRTL ? rp.location.ar : rp.location.en;
                const rpDuration = isRTL ? rp.duration.ar : rp.duration.en;

                return (
                  <RevealOnScroll key={rp.id} delay={i * 0.1}>
                    <Link
                      href={`/${locale}/projects/${rp.slug}`}
                      className="block group h-full"
                    >
                      <div className="card-premium magnetic-card card-inner-glow hover-glow overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-lg">
                        {/* Image */}
                        <div className="relative h-52 overflow-hidden">
                          {rp.coverImage ? (
                            <Image
                              src={rp.coverImage}
                              alt={rpTitle}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-electric-900/30 to-electric-950/40 flex items-center justify-center">
                              <Zap
                                size={48}
                                className="text-electric-500/20"
                              />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
                          <div className="absolute top-4 start-4 z-20">
                            <span className="badge-glow px-3.5 py-1.5 text-xs font-bold rounded-full">
                              <span className="text-foreground">{rpCategory}</span>
                            </span>
                          </div>
                        </div>
                        {/* Content */}
                        <div className="p-6 bg-card relative z-10 flex-1 flex flex-col">
                          <h3 className="text-base font-bold text-foreground mb-3 line-clamp-2 group-hover:text-electric-500 transition-colors">
                            {rpTitle}
                          </h3>
                          <div className="flex flex-wrap gap-4 text-xs text-foreground mt-auto">
                            <span className="flex items-center gap-1.5">
                              <MapPin size={13} className="text-electric-500" />
                              {rpLocation}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock size={13} className="text-electric-500" />
                              {rpDuration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
