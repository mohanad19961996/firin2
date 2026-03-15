// ─── Locale & Bilingual ───────────────────────────────────────────────────────

export type Locale = 'ar' | 'en';

export type BilingualText = {
  ar: string;
  en: string;
};

// ─── Site Settings ────────────────────────────────────────────────────────────

export interface SiteSettings {
  businessName: BilingualText;
  tagline: BilingualText;
  phone: string;
  whatsapp: string;
  email: string;
  address: BilingualText;
  workingHours: BilingualText;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  mapEmbedUrl: string;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export interface HeroContent {
  title: BilingualText;
  subtitle: BilingualText;
  primaryCta: BilingualText;
  secondaryCta: BilingualText;
  backgroundImage: string;
  badgeText: BilingualText;
}

// ─── Home Section Config ──────────────────────────────────────────────────────

export interface HomeSectionConfig {
  id: string;
  type: string;
  visible: boolean;
  sortOrder: number;
}

// ─── Trust Stats ──────────────────────────────────────────────────────────────

export interface TrustStat {
  id: string;
  label: BilingualText;
  value: string;
  icon: string;
  sortOrder: number;
}

// ─── Services ─────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  slug: string;
  title: BilingualText;
  description: BilingualText;
  icon: string;
  image: string;
  features: BilingualText[];
  visible: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  slug: string;
  title: BilingualText;
  category: BilingualText;
  location: BilingualText;
  clientType: BilingualText;
  startDate: string;
  endDate: string;
  duration: BilingualText;
  scope: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  outcome: BilingualText;
  coverImage: string;
  galleryImages: string[];
  technologies: string[];
  featured: boolean;
  visible: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Articles ─────────────────────────────────────────────────────────────────

export interface Article {
  id: string;
  slug: string;
  title: BilingualText;
  category: BilingualText;
  excerpt: BilingualText;
  body: BilingualText;
  coverImage: string;
  author: BilingualText;
  readingTime: string;
  featured: boolean;
  visible: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ─── Offers ───────────────────────────────────────────────────────────────────

export interface Offer {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  badge: BilingualText;
  ctaText: BilingualText;
  ctaLink: string;
  startDate: string;
  endDate: string;
  countdownActive: boolean;
  visible: boolean;
  theme: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: BilingualText;
  role: BilingualText;
  text: BilingualText;
  avatar: string;
  rating: number;
  featured: boolean;
  visible: boolean;
  sortOrder: number;
}

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export interface FAQ {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  category: string;
  visible: boolean;
  sortOrder: number;
}

// ─── Contact Messages ─────────────────────────────────────────────────────────

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  serviceType: string;
  read: boolean;
  createdAt: string;
}

// ─── Quote Requests ───────────────────────────────────────────────────────────

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectType: string;
  serviceNeeded: string;
  location: string;
  budgetRange: string;
  preferredTime: string;
  message: string;
  status: 'new' | 'reviewed' | 'contacted' | 'completed';
  read: boolean;
  createdAt: string;
}

// ─── Page & Section Config ───────────────────────────────────────────────────

export interface SectionConfig {
  id: string;
  label: string;
  visible: boolean;
  sortOrder: number;
}

export interface PageConfig {
  id: string;
  label: BilingualText;
  slug: string;
  visible: boolean;
  sections: SectionConfig[];
}

export interface PagesData {
  pages: PageConfig[];
}

// ─── Navbar Config ───────────────────────────────────────────────────────────

export interface NavLinkConfig {
  id: string;
  label: BilingualText;
  href: string;
  visible: boolean;
  sortOrder: number;
}

export interface NavCtaConfig {
  visible: boolean;
  label: BilingualText;
  href: string;
  icon: string;
  style: 'gradient' | 'outline' | 'solid';
}

export interface NavThemeConfig {
  showThemeToggle: boolean;
  showAccentPicker: boolean;
  defaultMode: 'light' | 'dark';
  defaultAccent: string;
  availableAccents: string[];
}

export interface NavContactConfig {
  phone: string;
  whatsapp: string;
  showPhoneButton: boolean;
  showWhatsappButton: boolean;
}

export interface NavLogoConfig {
  textLine1: BilingualText;
  textLine2: BilingualText;
  accentFirstWord: boolean;
  showIcon: boolean;
}

export interface NavMobileConfig {
  showCta: boolean;
  showContactButtons: boolean;
  showThemeControls: boolean;
  showAccentSwatches: boolean;
  showLanguageSwitcher: boolean;
}

export interface NavStyleConfig {
  height: string;
  backdropBlur: boolean;
  scrollProgressBar: boolean;
  showDashboardLink: boolean;
  showLanguageSwitcher: boolean;
  hoverEffect: 'underline' | 'background' | 'glow';
  activeIndicator: 'underline' | 'dot' | 'background';
  borderBottom: boolean;
}

export interface NavbarConfig {
  logo: NavLogoConfig;
  links: NavLinkConfig[];
  cta: NavCtaConfig;
  theme: NavThemeConfig;
  contact: NavContactConfig;
  mobile: NavMobileConfig;
  style: NavStyleConfig;
}

// ─── SEO Settings ─────────────────────────────────────────────────────────────

export interface SEOSettings {
  titleTemplate: BilingualText;
  defaultDescription: BilingualText;
  ogImage: string;
  twitterHandle: string;
}

// ─── Theme Settings ──────────────────────────────────────────────────────────

export interface ThemeSettings {
  defaultMode: 'light' | 'dark';
  defaultAccent: string;
  availableAccents: string[];
  activeTemplate: string;
  cardStyle: 'solid' | 'glass' | 'gradient-border' | 'spotlight';
  animationIntensity: 'none' | 'subtle' | 'normal' | 'rich';
  borderRadius: 'sharp' | 'rounded' | 'pill';
  fontPairing: 'cairo-inter' | 'cairo-poppins' | 'system';
}
