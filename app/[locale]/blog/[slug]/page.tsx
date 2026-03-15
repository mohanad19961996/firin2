import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Clock,
  User,
  Calendar,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Tag,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { getArticleBySlug, listArticles } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale } from '@/lib/types';

export async function generateStaticParams() {
  const articles = listArticles();
  const locales: Locale[] = ['ar', 'en'];
  return locales.flatMap((locale) =>
    articles.map((a) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const dict = getDictionary(locale as Locale);
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: 'Not Found' };
  }

  const isRTL = locale === 'ar';
  const title = isRTL ? article.title.ar : article.title.en;
  const excerpt = isRTL ? article.excerpt.ar : article.excerpt.en;

  return {
    title: `${title} | ${dict.articles.title}`,
    description: excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale as Locale);
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const Chevron = isRTL ? ChevronLeft : ChevronRight;

  const title = isRTL ? article.title.ar : article.title.en;
  const category = isRTL ? article.category.ar : article.category.en;
  const excerpt = isRTL ? article.excerpt.ar : article.excerpt.en;
  const body = isRTL ? article.body.ar : article.body.en;
  const author = isRTL ? article.author.ar : article.author.en;

  const publishDate = new Date(article.createdAt).toLocaleDateString(
    isRTL ? 'ar-SA' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  // Related articles: same category, exclude current, up to 3
  const allArticles = listArticles().filter((a) => a.visible && a.id !== article.id);
  const relatedArticles = allArticles
    .filter((a) => a.category.en === article.category.en)
    .slice(0, 3);
  const fallbackArticles =
    relatedArticles.length < 3
      ? allArticles
          .filter((a) => a.category.en !== article.category.en)
          .slice(0, 3 - relatedArticles.length)
      : [];
  const related = [...relatedArticles, ...fallbackArticles].slice(0, 3);

  return (
    <>
      {/* Hero / Header */}
      <section className="relative hero-section overflow-hidden">
        {/* Ambient glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] start-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.15] dark:opacity-[0.12]" style={{ background: 'rgb(var(--el-400))' }} />
          <div className="absolute bottom-[-10%] end-[-5%] w-[500px] h-[500px] rounded-full blur-[100px] opacity-[0.10] dark:opacity-[0.08]" style={{ background: 'rgb(var(--el-500))' }} />
        </div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgb(var(--el-300) / 0.4) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--el-300) / 0.4) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="container-premium py-10 sm:py-20 relative z-10">
          {/* Breadcrumb */}
          <RevealOnScroll>
            <nav className="flex items-center gap-2 text-sm text-foreground mb-8 flex-wrap">
              <Link href={`/${locale}`} className="hover:text-electric-500 transition-colors animated-underline">{dict.nav.home}</Link>
              <Chevron size={14} />
              <Link href={`/${locale}/blog`} className="hover:text-electric-500 transition-colors animated-underline">{dict.nav.articles}</Link>
              <Chevron size={14} />
              <span className="text-foreground font-medium line-clamp-1">{title}</span>
            </nav>
          </RevealOnScroll>

          <RevealOnScroll className="max-w-3xl">
            {/* Category Badge */}
            <span className="badge-glow inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold mb-6">
              <BookOpen size={13} className="text-electric-500" />
              <span className="text-foreground">{category}</span>
            </span>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground mb-8 tracking-tight leading-tight gradient-text">
              {title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-foreground">
              {/* Author with gradient avatar border */}
              <span className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 p-[2px] shadow-lg shadow-electric-500/20">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                    <User size={14} className="text-electric-500" />
                  </div>
                </div>
                <span className="text-foreground font-medium">{dict.articles.by} {author}</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={15} className="text-electric-500" />
                {dict.articles.publishedOn} {publishDate}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={15} className="text-electric-500" />
                {article.readingTime} {dict.articles.min} {dict.articles.readingTime}
              </span>
            </div>

            <div className="w-20 h-1.5 rounded-full bg-gradient-to-r from-electric-500 to-electric-400 mt-8" />
          </RevealOnScroll>

          {/* Hero Cover Image */}
          {article.coverImage && (
            <RevealOnScroll className="mt-12">
              <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden card-premium group">
                <Image
                  src={article.coverImage}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none rounded-3xl" />
              </div>
            </RevealOnScroll>
          )}
        </div>
      </section>

      {/* Article Body */}
      <section className="section-padding">
        <div className="container-premium">
          <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
              {/* Excerpt highlight */}
              <div className="card-premium card-glow-border p-7 sm:p-10 mb-12 relative overflow-hidden">
                {/* Inner accent */}
                <div className="absolute top-0 start-0 w-1.5 h-full bg-gradient-to-b from-electric-500 to-electric-400 rounded-full" />
                <p className="text-lg text-foreground leading-relaxed italic ps-4">
                  {excerpt}
                </p>
              </div>
            </RevealOnScroll>

            {/* Prose body */}
            <RevealOnScroll>
              <article
                className="prose prose-lg dark:prose-invert max-w-none
                  prose-headings:text-foreground prose-headings:font-bold
                  prose-p:text-foreground prose-p:leading-relaxed
                  prose-a:text-electric-500 prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-foreground
                  prose-blockquote:border-electric-500 prose-blockquote:bg-electric-500/5 prose-blockquote:rounded-r-xl prose-blockquote:py-1
                "
              >
                {/* Render body text as paragraphs split by double newlines or periods */}
                {body.split(/\n\n+/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </article>
            </RevealOnScroll>

            {/* Tags */}
            {article.tags.length > 0 && (
              <RevealOnScroll>
                <div className="mt-14 pt-10 border-t border-border">
                  <div className="card-premium p-6 flex items-center gap-4 flex-wrap stagger-in">
                    <div className="icon-box-glow w-9 h-9 rounded-xl flex items-center justify-center">
                      <Tag size={15} className="text-electric-500" />
                    </div>
                    {article.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-xl bg-electric-500/10 text-foreground text-xs font-semibold border border-electric-500/20 hover:border-electric-500/40 hover:bg-electric-500/15 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            )}

            {/* Author Section */}
            <RevealOnScroll>
              <div className="mt-14 card-premium card-glow-border p-7 sm:p-10 flex items-center gap-6 relative overflow-hidden">
                {/* Inner glow */}
                <div className="absolute top-0 end-0 w-[150px] h-[150px] rounded-full blur-[50px] opacity-[0.06] pointer-events-none" style={{ background: 'rgb(var(--el-400))' }} />

                {/* Avatar with gradient border */}
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-500 via-electric-400 to-electric-600 p-[3px] shadow-xl shadow-electric-500/20">
                  <div className="w-full h-full rounded-[13px] bg-card flex items-center justify-center">
                    <User size={24} className="text-electric-500" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-foreground font-medium mb-1">{isRTL ? 'كتبه' : 'Written by'}</p>
                  <p className="text-lg font-bold text-foreground">{author}</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="section-padding">
          <div className="container-premium">
            <RevealOnScroll className="text-center mb-14">
              <div className="badge-glow inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold mb-6">
                <Sparkles size={15} className="text-electric-500" />
                <span className="text-foreground">{dict.articles.relatedArticles}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {dict.articles.relatedArticles}
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((ra, i) => {
                const raTitle = isRTL ? ra.title.ar : ra.title.en;
                const raCategory = isRTL ? ra.category.ar : ra.category.en;
                const raExcerpt = isRTL ? ra.excerpt.ar : ra.excerpt.en;

                return (
                  <RevealOnScroll key={ra.id} delay={i * 0.1}>
                    <Link
                      href={`/${locale}/blog/${ra.slug}`}
                      className="block group h-full"
                    >
                      <div className="card-premium magnetic-card h-full flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2">
                        {/* Cover Image */}
                        <div className="relative h-48 overflow-hidden">
                          {ra.coverImage ? (
                            <Image
                              src={ra.coverImage}
                              alt={raTitle}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-electric-900/50 to-electric-950/50" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute top-4 start-4 z-10">
                            <span className="badge-glow px-3.5 py-1.5 text-xs font-bold rounded-full">
                              <span className="text-foreground">{raCategory}</span>
                            </span>
                          </div>
                        </div>
                        {/* Content */}
                        <div className="p-6 flex-1 flex flex-col bg-card relative z-10">
                          <h3 className="text-base font-bold text-foreground mb-3 line-clamp-2 group-hover:text-electric-500 transition-colors">
                            {raTitle}
                          </h3>
                          <p className="text-sm text-foreground line-clamp-2 mb-5 flex-1 leading-relaxed">
                            {raExcerpt}
                          </p>
                          <div className="flex items-center justify-between text-xs text-foreground pt-4 border-t border-border/50">
                            <span className="flex items-center gap-1.5">
                              <Clock size={13} className="text-electric-500" />
                              {ra.readingTime} {dict.articles.min}
                            </span>
                            <span className="flex items-center gap-1.5 text-electric-500 font-semibold group-hover:gap-2.5 transition-all duration-300">
                              {dict.articles.readMore}
                              <Arrow size={13} />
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
