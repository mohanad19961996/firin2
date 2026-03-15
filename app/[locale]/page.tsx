import dynamic from 'next/dynamic';
import { getDictionary } from '@/lib/i18n';
import { getHomepage, listServices, listProjects, listArticles, getActiveOffer, listTestimonials, listFAQs, isSectionVisible, getPagesContent } from '@/lib/storage';
import type { Locale } from '@/lib/types';

// Above-fold: eagerly imported (first thing user sees)
import { HeroSection } from '@/components/home/HeroSection';

// Below-fold: ALL lazy-loaded (compile on demand, not on first load)
const TrustStats = dynamic(() => import('@/components/home/TrustStats').then(m => ({ default: m.TrustStats })));
const ServicesSection = dynamic(() => import('@/components/home/ServicesSection').then(m => ({ default: m.ServicesSection })));
const WhyChooseUs = dynamic(() => import('@/components/home/WhyChooseUs').then(m => ({ default: m.WhyChooseUs })));
const FeaturedProjects = dynamic(() => import('@/components/home/FeaturedProjects').then(m => ({ default: m.FeaturedProjects })));
const FeaturedArticles = dynamic(() => import('@/components/home/FeaturedArticles').then(m => ({ default: m.FeaturedArticles })));
const ProcessSection = dynamic(() => import('@/components/home/ProcessSection').then(m => ({ default: m.ProcessSection })));
const TestimonialsSection = dynamic(() => import('@/components/home/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })));
const CTASection = dynamic(() => import('@/components/home/CTASection').then(m => ({ default: m.CTASection })));
const OfferSection = dynamic(() => import('@/components/home/OfferSection').then(m => ({ default: m.OfferSection })));
const FAQSection = dynamic(() => import('@/components/home/FAQSection').then(m => ({ default: m.FAQSection })));

// Map section types to components
const sectionComponents: Record<string, React.ElementType> = {
  hero: HeroSection,
  trustStats: TrustStats,
  services: ServicesSection,
  whyUs: WhyChooseUs,
  featuredProjects: FeaturedProjects,
  featuredArticles: FeaturedArticles,
  process: ProcessSection,
  offer: OfferSection,
  testimonials: TestimonialsSection,
  faq: FAQSection,
  cta: CTASection,
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const baseDict = getDictionary(locale as Locale);
  const homepage = getHomepage();
  const pc = getPagesContent();
  const lang = locale as 'ar' | 'en';

  // Override hardcoded dict sections with editable pages-content data
  const dict = {
    ...baseDict,
    services: {
      ...baseDict.services,
      title: pc.services.title[lang],
      subtitle: pc.services.subtitle[lang],
      viewAll: pc.services.viewAll[lang],
    },
    whyUs: {
      title: pc.homepage.whyUs.title[lang],
      subtitle: pc.homepage.whyUs.subtitle[lang],
      items: pc.homepage.whyUs.items.map((item: any) => ({
        title: item.title[lang],
        description: item.description[lang],
      })),
    },
    process: {
      title: pc.homepage.process.title[lang],
      subtitle: pc.homepage.process.subtitle[lang],
      steps: pc.homepage.process.steps.map((step: any) => ({
        title: step.title[lang],
        description: step.description[lang],
      })),
    },
    testimonials: {
      title: pc.homepage.testimonials.title[lang],
      subtitle: pc.homepage.testimonials.subtitle[lang],
    },
    faq: {
      title: pc.homepage.faq.title[lang],
      subtitle: pc.homepage.faq.subtitle[lang],
    },
    cta: {
      title: pc.homepage.cta.title[lang],
      text: pc.homepage.cta.text[lang],
      primaryBtn: pc.homepage.cta.primaryBtn[lang],
      secondaryBtn: pc.homepage.cta.secondaryBtn[lang],
    },
  };

  // Sort sections by order, filter visible
  const visibleSections = homepage.sections
    .filter(s => s.visible && isSectionVisible('home', s.type))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const visibleTypes = new Set(visibleSections.map(s => s.type));

  // Only load data for sections that are actually visible
  const services = visibleTypes.has('hero') || visibleTypes.has('services') ? listServices() : [];
  const projects = visibleTypes.has('featuredProjects') ? listProjects() : [];
  const articles = visibleTypes.has('featuredArticles') ? listArticles() : [];
  const offer = visibleTypes.has('offer') ? (getActiveOffer() || null) : null;
  const testimonials = visibleTypes.has('testimonials') ? listTestimonials() : [];
  const faqs = visibleTypes.has('faq') ? listFAQs() : [];

  // Props map for each section type
  const propsMap: Record<string, any> = {
    hero: { locale, dict, hero: homepage.hero, services },
    trustStats: { locale, stats: homepage.trustStats },
    services: { locale, dict, services },
    whyUs: { locale, dict },
    featuredProjects: { locale, dict, projects },
    featuredArticles: { locale, dict, articles },
    process: { locale, dict },
    offer: { locale, dict, offer },
    testimonials: { locale, dict, testimonials },
    faq: { locale, dict, faqs },
    cta: { locale, dict },
  };

  return (
    <>
      {visibleSections.map((section) => {
        const Component = sectionComponents[section.type];
        if (!Component) return null;
        const props = propsMap[section.type] || { locale, dict };
        return <Component key={section.id} {...props} />;
      })}
    </>
  );
}
