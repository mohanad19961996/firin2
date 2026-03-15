import type { MetadataRoute } from 'next';
import { listProjects, listArticles } from '@/lib/storage';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://example.com';
  const locales = ['ar', 'en'];
  const now = new Date().toISOString();

  const staticPages = ['', '/about', '/services', '/projects', '/blog', '/contact', '/quote'];

  const staticEntries = locales.flatMap((locale) =>
    staticPages.map((page) => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: page === '' ? 1 : 0.8,
    }))
  );

  const projects = listProjects().filter(p => p.visible);
  const projectEntries = locales.flatMap((locale) =>
    projects.map((p) => ({
      url: `${baseUrl}/${locale}/projects/${p.slug}`,
      lastModified: p.updatedAt || now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  );

  const articles = listArticles().filter(a => a.visible);
  const articleEntries = locales.flatMap((locale) =>
    articles.map((a) => ({
      url: `${baseUrl}/${locale}/blog/${a.slug}`,
      lastModified: a.updatedAt || now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  );

  return [...staticEntries, ...projectEntries, ...articleEntries];
}
