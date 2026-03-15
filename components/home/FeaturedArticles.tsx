import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Clock, Calendar, BookOpen } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import type { Locale, Article } from '@/lib/types';

interface FeaturedArticlesProps {
  locale: Locale;
  dict: any;
  articles: Article[];
}

export function FeaturedArticles({ locale, dict, articles }: FeaturedArticlesProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const featured = articles.filter(a => a.featured && a.visible).slice(0, 3);

  return (
    <section className="py-12 sm:py-16 relative overflow-hidden grain" id="articles">
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute -top-[10%] end-[-5%] w-[250px] h-[250px] rounded-full bg-electric-500/[0.04] blur-[80px] pointer-events-none" />

      <div className="container-premium relative z-10">
        <RevealOnScroll className="text-center mb-8">
          <span className="badge-glow mb-3">
            {isRTL ? 'مقالات' : 'Articles'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="gradient-text">{dict.articles.title}</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">{dict.articles.subtitle}</p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((article, i) => {
            const title = isRTL ? article.title.ar : article.title.en;
            const category = isRTL ? article.category.ar : article.category.en;
            const excerpt = isRTL ? article.excerpt.ar : article.excerpt.en;
            const hasImage = article.coverImage && !article.coverImage.startsWith('/images/');

            return (
              <RevealOnScroll key={article.id} delay={i * 0.06}>
                <Link href={`/${locale}/blog/${article.slug}`} className="block group h-full">
                  <div className="magnetic-card card-inner-glow bg-card rounded-xl border border-border/50 overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-electric-500/30 hover:shadow-soft hover:-translate-y-1">
                    <div className="relative h-[160px] overflow-hidden">
                      {hasImage ? (
                        <Image
                          src={article.coverImage}
                          alt={title}
                          fill
                          className="img-zoom object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-electric-600 to-electric-900">
                          <div className="absolute inset-0 dot-pattern opacity-10" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <BookOpen size={48} className="text-white/15" />
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent z-10" />

                      <div className="absolute top-3 start-3 z-20">
                        <span className="px-2.5 py-1 text-[10px] font-bold rounded-md bg-electric-500 text-white shadow-md shadow-electric-500/25">
                          {category}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="text-sm font-bold text-foreground mb-1.5 line-clamp-2 underline-draw">
                        {title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1 leading-relaxed">
                        {excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t border-border/40">
                        <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock size={11} className="text-electric-500" />
                            {article.readingTime} {dict.articles.min}
                          </span>
                          {article.createdAt && (
                            <span className="flex items-center gap-1">
                              <Calendar size={11} className="text-electric-500" />
                              {new Date(article.createdAt).toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', { month: 'short', day: 'numeric' })}
                            </span>
                          )}
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-electric-500 group-hover:gap-2 transition-all duration-300">
                          {dict.articles.readMore}
                          <Arrow size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll className="text-center mt-8">
          <Link href={`/${locale}/blog`} className="btn-press border-expand inline-flex items-center gap-2 text-sm font-semibold px-7 py-3 rounded-lg border border-electric-500 text-electric-500 hover:bg-electric-500 hover:text-white hover:-translate-y-0.5 shadow-soft transition-all duration-300">
            {dict.articles.viewAll}
            <Arrow size={14} />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
