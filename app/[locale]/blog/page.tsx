import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { listArticles, isSectionVisible, getPagesContent } from '@/lib/storage';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { ArticlesGrid } from '@/components/shared/ArticlesGrid';
import { Sparkles } from 'lucide-react';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pc = getPagesContent();
  return {
    title: pc.articles.title[locale as 'ar' | 'en'],
    description: pc.articles.subtitle[locale as 'ar' | 'en'],
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const articles = listArticles();
  const sv = (id: string) => isSectionVisible('blog', id);
  const lang = locale as 'ar' | 'en';
  const pc = getPagesContent();

  return (
    <>
      {/* Page Header */}
      {sv('header') && (<section className="relative bg-gradient-to-b from-background to-muted/40 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
        <div className="absolute -top-24 -end-24 w-96 h-96 bg-electric-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -start-24 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
        <div className="container-premium py-12 lg:py-16 text-center relative z-10">
          <div className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5 bg-electric-500/10 border border-electric-500/20 text-electric-600 dark:text-electric-400">
            <Sparkles size={13} />
            {pc.articles.title[lang]}
          </div>
          <h1 className="gradient-text text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight">
            {pc.articles.title[lang]}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            {pc.articles.subtitle[lang]}
          </p>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>)}

      {/* Articles Section */}
      {sv('articlesGrid') && (<section className="py-12 lg:py-16">
        <div className="container-premium">
          <ArticlesGrid
            articles={articles}
            locale={locale as Locale}
            dict={dict}
          />
        </div>
      </section>)}
    </>
  );
}
