import fs from 'fs';
import path from 'path';
import type {
  SiteSettings,
  Service,
  Project,
  Article,
  Offer,
  Testimonial,
  FAQ,
  ContactMessage,
  QuoteRequest,
  SEOSettings,
  HomeSectionConfig,
  HeroContent,
  TrustStat,
  PagesData,
  NavbarConfig,
  ThemeSettings,
} from './types';

// NOTE: JSON file storage works for self-hosted / VPS deployments.
// For serverless (Vercel, Netlify), swap this adapter for a DB (Supabase, Planetscale, etc.)

const DATA_DIR = path.join(process.cwd(), 'data');

function readJSON<T>(filename: string): T {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

function writeJSON<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Settings ───
export function getSettings(): SiteSettings {
  return readJSON<SiteSettings>('settings.json');
}

export function updateSettings(data: Partial<SiteSettings>): SiteSettings {
  const current = getSettings();
  const updated = { ...current, ...data };
  writeJSON('settings.json', updated);
  return updated;
}

// ─── Homepage ───
interface HomepageData {
  hero: HeroContent;
  trustStats: TrustStat[];
  sections: HomeSectionConfig[];
}

export function getHomepage(): HomepageData {
  return readJSON<HomepageData>('homepage.json');
}

export function updateHomepage(data: Partial<HomepageData>): HomepageData {
  const current = getHomepage();
  const updated = { ...current, ...data };
  writeJSON('homepage.json', updated);
  return updated;
}

// ─── Footer ───
interface FooterData {
  about: { ar: string; en: string };
  quickLinksTitle: { ar: string; en: string };
  servicesTitle: { ar: string; en: string };
  contactTitle: { ar: string; en: string };
  rights: { ar: string; en: string };
  privacy: { ar: string; en: string };
  terms: { ar: string; en: string };
}

export function getFooter(): FooterData {
  return readJSON<FooterData>('footer.json');
}

export function updateFooter(data: Partial<FooterData>): FooterData {
  const current = getFooter();
  const updated = { ...current, ...data };
  writeJSON('footer.json', updated);
  return updated;
}

// ─── Services ───
export function listServices(): Service[] {
  return readJSON<Service[]>('services.json');
}

export function getServiceBySlug(slug: string): Service | undefined {
  return listServices().find((s) => s.slug === slug);
}

export function upsertService(service: Service): Service {
  const services = listServices();
  const idx = services.findIndex((s) => s.id === service.id);
  if (idx >= 0) {
    services[idx] = { ...services[idx], ...service, updatedAt: new Date().toISOString() };
  } else {
    services.push({ ...service, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  writeJSON('services.json', services);
  return service;
}

export function deleteService(id: string): boolean {
  const services = listServices().filter((s) => s.id !== id);
  writeJSON('services.json', services);
  return true;
}

// ─── Projects ───
export function listProjects(): Project[] {
  return readJSON<Project[]>('projects.json');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return listProjects().find((p) => p.slug === slug);
}

export function upsertProject(project: Project): Project {
  const projects = listProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    projects[idx] = { ...projects[idx], ...project, updatedAt: new Date().toISOString() };
  } else {
    projects.push({ ...project, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  writeJSON('projects.json', projects);
  return project;
}

export function deleteProject(id: string): boolean {
  const projects = listProjects().filter((p) => p.id !== id);
  writeJSON('projects.json', projects);
  return true;
}

// ─── Articles ───
export function listArticles(): Article[] {
  return readJSON<Article[]>('articles.json');
}

export function getArticleBySlug(slug: string): Article | undefined {
  return listArticles().find((a) => a.slug === slug);
}

export function upsertArticle(article: Article): Article {
  const articles = listArticles();
  const idx = articles.findIndex((a) => a.id === article.id);
  if (idx >= 0) {
    articles[idx] = { ...articles[idx], ...article, updatedAt: new Date().toISOString() };
  } else {
    articles.push({ ...article, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  writeJSON('articles.json', articles);
  return article;
}

export function deleteArticle(id: string): boolean {
  const articles = listArticles().filter((a) => a.id !== id);
  writeJSON('articles.json', articles);
  return true;
}

// ─── Offers ───
export function listOffers(): Offer[] {
  return readJSON<Offer[]>('offers.json');
}

export function getActiveOffer(): Offer | undefined {
  const now = new Date();
  return listOffers().find(
    (o) => o.visible && new Date(o.startDate) <= now && new Date(o.endDate) >= now
  );
}

export function upsertOffer(offer: Offer): Offer {
  const offers = listOffers();
  const idx = offers.findIndex((o) => o.id === offer.id);
  if (idx >= 0) {
    offers[idx] = { ...offers[idx], ...offer, updatedAt: new Date().toISOString() };
  } else {
    offers.push({ ...offer, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  writeJSON('offers.json', offers);
  return offer;
}

export function deleteOffer(id: string): boolean {
  const offers = listOffers().filter((o) => o.id !== id);
  writeJSON('offers.json', offers);
  return true;
}

// ─── Testimonials ───
export function listTestimonials(): Testimonial[] {
  return readJSON<Testimonial[]>('testimonials.json');
}

export function upsertTestimonial(t: Testimonial): Testimonial {
  const list = listTestimonials();
  const idx = list.findIndex((x) => x.id === t.id);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...t };
  } else {
    list.push(t);
  }
  writeJSON('testimonials.json', list);
  return t;
}

export function deleteTestimonial(id: string): boolean {
  const list = listTestimonials().filter((t) => t.id !== id);
  writeJSON('testimonials.json', list);
  return true;
}

// ─── FAQs ───
export function listFAQs(): FAQ[] {
  return readJSON<FAQ[]>('faqs.json');
}

export function upsertFAQ(faq: FAQ): FAQ {
  const list = listFAQs();
  const idx = list.findIndex((f) => f.id === faq.id);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...faq };
  } else {
    list.push(faq);
  }
  writeJSON('faqs.json', list);
  return faq;
}

export function deleteFAQ(id: string): boolean {
  const list = listFAQs().filter((f) => f.id !== id);
  writeJSON('faqs.json', list);
  return true;
}

// ─── Contact Messages ───
export function listContactMessages(): ContactMessage[] {
  return readJSON<ContactMessage[]>('contact-messages.json');
}

export function addContactMessage(msg: ContactMessage): ContactMessage {
  const list = listContactMessages();
  list.unshift(msg);
  writeJSON('contact-messages.json', list);
  return msg;
}

export function markMessageRead(id: string): boolean {
  const list = listContactMessages();
  const msg = list.find((m) => m.id === id);
  if (msg) {
    msg.read = true;
    writeJSON('contact-messages.json', list);
    return true;
  }
  return false;
}

// ─── Quote Requests ───
export function listQuoteRequests(): QuoteRequest[] {
  return readJSON<QuoteRequest[]>('quote-requests.json');
}

export function addQuoteRequest(req: QuoteRequest): QuoteRequest {
  const list = listQuoteRequests();
  list.unshift(req);
  writeJSON('quote-requests.json', list);
  return req;
}

export function updateQuoteStatus(id: string, status: QuoteRequest['status']): boolean {
  const list = listQuoteRequests();
  const req = list.find((r) => r.id === id);
  if (req) {
    req.status = status;
    req.read = true;
    writeJSON('quote-requests.json', list);
    return true;
  }
  return false;
}

// ─── Pages Config ───
export function getPages(): PagesData {
  try {
    return readJSON<PagesData>('pages.json');
  } catch {
    return { pages: [] };
  }
}

export function updatePages(data: PagesData): PagesData {
  writeJSON('pages.json', data);
  return data;
}

/** Get config for a specific page. Returns null if not found. */
export function getPageConfig(pageId: string) {
  const data = getPages();
  return data.pages.find((p) => p.id === pageId) || null;
}

/** Check if a section is visible on a given page. Defaults to true if not configured. */
export function isSectionVisible(pageId: string, sectionId: string): boolean {
  const page = getPageConfig(pageId);
  if (!page) return true; // Default to visible if page not configured
  const section = page.sections.find((s) => s.id === sectionId);
  return section ? section.visible : true; // Default to visible if section not configured
}

// ─── Navbar Config ───
export function getNavbarConfig(): NavbarConfig {
  try {
    return readJSON<NavbarConfig>('navbar.json');
  } catch {
    return null as any;
  }
}

export function updateNavbarConfig(data: NavbarConfig): NavbarConfig {
  writeJSON('navbar.json', data);
  return data;
}

// ─── SEO ───
export function getSEO(): SEOSettings {
  return readJSON<SEOSettings>('seo.json');
}

export function updateSEO(data: Partial<SEOSettings>): SEOSettings {
  const current = getSEO();
  const updated = { ...current, ...data };
  writeJSON('seo.json', updated);
  return updated;
}

// ─── Theme ───
export function getTheme(): ThemeSettings {
  try {
    return readJSON<ThemeSettings>('theme.json');
  } catch {
    return {
      defaultMode: 'light',
      defaultAccent: 'royal-purple',
      availableAccents: ['royal-purple', 'electric-blue', 'emerald-energy', 'sunset-copper', 'crimson-spark', 'desert-sand', 'monochrome'],
      activeTemplate: 'default',
      cardStyle: 'solid',
      animationIntensity: 'normal',
      borderRadius: 'rounded',
      fontPairing: 'cairo-inter',
    };
  }
}

export function updateTheme(data: Partial<ThemeSettings>): ThemeSettings {
  const current = getTheme();
  const updated = { ...current, ...data };
  writeJSON('theme.json', updated);
  return updated;
}

// ─── About Page ───
export function getAbout(): any {
  return readJSON<any>('about.json');
}

export function updateAbout(data: any): any {
  const current = getAbout();
  const updated = { ...current, ...data };
  writeJSON('about.json', updated);
  return updated;
}

// ─── Pages Content ───
export function getPagesContent(): any {
  return readJSON<any>('pages-content.json');
}

export function updatePagesContent(data: any): any {
  const current = getPagesContent();
  const updated = deepMerge(current, data);
  writeJSON('pages-content.json', updated);
  return updated;
}

function deepMerge(target: any, source: any): any {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key]) &&
      target[key] &&
      typeof target[key] === 'object' &&
      !Array.isArray(target[key])
    ) {
      output[key] = deepMerge(target[key], source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
}

