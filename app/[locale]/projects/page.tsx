import { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { listProjects, listServices, getPagesContent } from '@/lib/storage';
import { ShopPage } from '@/components/shop/ShopPage';
import type { Locale } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pc = getPagesContent();
  return {
    title: pc.projects.title[locale as 'ar' | 'en'],
    description: pc.projects.subtitle[locale as 'ar' | 'en'],
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const products = listProjects();
  const services = listServices();
  const pagesContent = getPagesContent();

  return (
    <ShopPage
      locale={locale as Locale}
      products={products}
      services={services}
      dict={dict}
      pagesContent={pagesContent}
    />
  );
}
