'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, ArrowLeft, BookOpen } from 'lucide-react';
import type { Article, Locale } from '@/lib/types';

interface ArticlesGridProps {
  articles: Article[];
  locale: Locale;
  dict: any;
}

export function ArticlesGrid({ articles, locale, dict }: ArticlesGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const visibleArticles = articles.filter((a) => a.visible);

  const uniqueCategories = Array.from(
    new Map(
      visibleArticles.map((a) => [
        a.category.en,
        { en: a.category.en, ar: a.category.ar },
      ])
    ).values()
  );

  const filteredArticles =
    activeCategory === 'all'
      ? visibleArticles
      : visibleArticles.filter(
          (a) => a.category.en === activeCategory || a.category.ar === activeCategory
        );

  return (
    <>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
            activeCategory === 'all'
              ? 'bg-electric-500 text-white shadow-lg shadow-electric-500/30'
              : 'bg-card border border-border text-foreground hover:border-electric-500/40 hover:text-foreground'
          }`}
        >
          {dict.articles.allCategories}
        </button>
        {uniqueCategories.map((cat) => {
          const label = isRTL ? cat.ar : cat.en;
          const value = cat.en;
          return (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === value
                  ? 'bg-electric-500 text-white shadow-lg shadow-electric-500/30'
                  : 'bg-card border border-border text-foreground hover:border-electric-500/40 hover:text-foreground'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-in">
        {filteredArticles.map((article, idx) => {
          const title = isRTL ? article.title.ar : article.title.en;
          const category = isRTL ? article.category.ar : article.category.en;
          const excerpt = isRTL ? article.excerpt.ar : article.excerpt.en;

          return (
            <div
              key={article.id}
              style={{
                animation: `fadeInScale 0.35s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.05}s both`,
              }}
            >
              <Link
                href={`/${locale}/blog/${article.slug}`}
                className="block group h-full"
              >
                <div className="cursor-pointer hover-shine hover-border-glow magnetic-card card-glow-border glow-follow shadow-soft border-2 border-border/50 hover:border-electric-500/30 h-full flex flex-col overflow-hidden card-lift">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={article.coverImage}
                      alt={title}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 start-4 z-10">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-electric-500/90 text-white backdrop-blur-sm">
                        {category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col bg-card relative z-10">
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-electric-500 transition-colors underline-draw">
                      {title}
                    </h3>
                    <p className="text-sm text-foreground line-clamp-3 mb-4 flex-1">
                      {excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-foreground pt-4 border-t border-border">
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-electric-500/60" />
                        {article.readingTime} {dict.articles.min}
                      </span>
                      <span className="flex items-center gap-1 text-electric-500 font-medium group-hover:gap-2 transition-all">
                        {dict.articles.readMore}
                        <Arrow size={12} />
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
      {filteredArticles.length === 0 && (
        <div className="text-center py-16">
          <BookOpen size={48} className="mx-auto text-foreground/30 mb-4" />
          <p className="text-foreground text-lg">{dict.articles.noArticles}</p>
        </div>
      )}
    </>
  );
}
