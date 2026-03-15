'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Save,
  ChevronDown,
  ChevronRight,
  Plus,
  Trash2,
  Phone,
  FileText,
  Wrench,
  FolderOpen,
  Newspaper,
  Home,
} from 'lucide-react';
import {
  CardShell,
  BilingualInput,
  INPUT_CLASS,
  BTN_PRIMARY,
  LoadingSpinner,
} from './ui';

// ─── Types ────────────────────────────────────────────────────────────────────

interface BilingualText {
  ar: string;
  en: string;
}

interface ContactFormLabels {
  name: BilingualText;
  phone: BilingualText;
  email: BilingualText;
  subject: BilingualText;
  message: BilingualText;
  serviceType: BilingualText;
  sending: BilingualText;
  success: BilingualText;
  error: BilingualText;
}

interface ContactSection {
  title: BilingualText;
  subtitle: BilingualText;
  send: BilingualText;
  callCta: BilingualText;
  whatsappCta: BilingualText;
  emailCta: BilingualText;
  businessHours: BilingualText;
  address: BilingualText;
  emergencyText: BilingualText;
  formLabels: ContactFormLabels;
}

interface QuoteFormLabels {
  name: BilingualText;
  phone: BilingualText;
  email: BilingualText;
  projectType: BilingualText;
  serviceNeeded: BilingualText;
  location: BilingualText;
  budgetRange: BilingualText;
  preferredTime: BilingualText;
  message: BilingualText;
  submit: BilingualText;
  submitting: BilingualText;
  success: BilingualText;
}

interface TrustStrip {
  title: BilingualText;
  text: BilingualText;
  badges: BilingualText[];
}

interface QuoteSection {
  title: BilingualText;
  subtitle: BilingualText;
  benefits: BilingualText[];
  stepText: BilingualText;
  timeEstimate: BilingualText;
  requiredNote: BilingualText;
  trustStrip: TrustStrip;
  formLabels: QuoteFormLabels;
  projectTypes: BilingualText[];
  budgetRanges: BilingualText[];
}

interface ServicesSection {
  title: BilingualText;
  subtitle: BilingualText;
  viewAll: BilingualText;
  requestService: BilingualText;
}

interface ProjectCategories {
  residential: BilingualText;
  commercial: BilingualText;
  industrial: BilingualText;
  smart: BilingualText;
  backup: BilingualText;
}

interface ProjectDetails {
  projectDetails: BilingualText;
  scope: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  outcome: BilingualText;
  duration: BilingualText;
  location: BilingualText;
  clientType: BilingualText;
  startDate: BilingualText;
  endDate: BilingualText;
  technologies: BilingualText;
  gallery: BilingualText;
  requestSimilar: BilingualText;
  relatedProjects: BilingualText;
  noProjects: BilingualText;
}

interface ProjectsSection {
  title: BilingualText;
  subtitle: BilingualText;
  viewAll: BilingualText;
  viewProject: BilingualText;
  filter: BilingualText;
  search: BilingualText;
  allCategories: BilingualText;
  categories: ProjectCategories;
  details: ProjectDetails;
}

interface ArticlesSection {
  title: BilingualText;
  subtitle: BilingualText;
  viewAll: BilingualText;
  readMore: BilingualText;
  readingTime: BilingualText;
  min: BilingualText;
  allCategories: BilingualText;
  relatedArticles: BilingualText;
  tableOfContents: BilingualText;
  publishedOn: BilingualText;
  by: BilingualText;
  noArticles: BilingualText;
}

interface WhyUsItem {
  title: BilingualText;
  description: BilingualText;
}

interface ProcessStep {
  title: BilingualText;
  description: BilingualText;
}

interface HomepageSection {
  whyUs: {
    title: BilingualText;
    subtitle: BilingualText;
    items: WhyUsItem[];
  };
  process: {
    title: BilingualText;
    subtitle: BilingualText;
    steps: ProcessStep[];
  };
  testimonials: {
    title: BilingualText;
    subtitle: BilingualText;
  };
  faq: {
    title: BilingualText;
    subtitle: BilingualText;
  };
  cta: {
    title: BilingualText;
    text: BilingualText;
    primaryBtn: BilingualText;
    secondaryBtn: BilingualText;
  };
}

interface PagesContentData {
  contact: ContactSection;
  quote: QuoteSection;
  services: ServicesSection;
  projects: ProjectsSection;
  articles: ArticlesSection;
  homepage: HomepageSection;
}

const B: BilingualText = { ar: '', en: '' };

const DEFAULT_DATA: PagesContentData = {
  contact: {
    title: { ...B }, subtitle: { ...B }, send: { ...B },
    callCta: { ...B }, whatsappCta: { ...B }, emailCta: { ...B },
    businessHours: { ...B }, address: { ...B }, emergencyText: { ...B },
    formLabels: {
      name: { ...B }, phone: { ...B }, email: { ...B }, subject: { ...B },
      message: { ...B }, serviceType: { ...B }, sending: { ...B },
      success: { ...B }, error: { ...B },
    },
  },
  quote: {
    title: { ...B }, subtitle: { ...B }, benefits: [], stepText: { ...B },
    timeEstimate: { ...B }, requiredNote: { ...B },
    trustStrip: { title: { ...B }, text: { ...B }, badges: [] },
    formLabels: {
      name: { ...B }, phone: { ...B }, email: { ...B },
      projectType: { ...B }, serviceNeeded: { ...B }, location: { ...B },
      budgetRange: { ...B }, preferredTime: { ...B }, message: { ...B },
      submit: { ...B }, submitting: { ...B }, success: { ...B },
    },
    projectTypes: [],
    budgetRanges: [],
  },
  services: {
    title: { ...B }, subtitle: { ...B }, viewAll: { ...B }, requestService: { ...B },
  },
  projects: {
    title: { ...B }, subtitle: { ...B }, viewAll: { ...B }, viewProject: { ...B },
    filter: { ...B }, search: { ...B }, allCategories: { ...B },
    categories: {
      residential: { ...B }, commercial: { ...B }, industrial: { ...B },
      smart: { ...B }, backup: { ...B },
    },
    details: {
      projectDetails: { ...B }, scope: { ...B }, challenge: { ...B },
      solution: { ...B }, outcome: { ...B }, duration: { ...B },
      location: { ...B }, clientType: { ...B }, startDate: { ...B },
      endDate: { ...B }, technologies: { ...B }, gallery: { ...B },
      requestSimilar: { ...B }, relatedProjects: { ...B }, noProjects: { ...B },
    },
  },
  articles: {
    title: { ...B }, subtitle: { ...B }, viewAll: { ...B }, readMore: { ...B },
    readingTime: { ...B }, min: { ...B }, allCategories: { ...B },
    relatedArticles: { ...B }, tableOfContents: { ...B },
    publishedOn: { ...B }, by: { ...B }, noArticles: { ...B },
  },
  homepage: {
    whyUs: { title: { ...B }, subtitle: { ...B }, items: [] },
    process: { title: { ...B }, subtitle: { ...B }, steps: [] },
    testimonials: { title: { ...B }, subtitle: { ...B } },
    faq: { title: { ...B }, subtitle: { ...B } },
    cta: { title: { ...B }, text: { ...B }, primaryBtn: { ...B }, secondaryBtn: { ...B } },
  },
};

// ─── Collapsible Section ──────────────────────────────────────────────────────

function CollapsibleSection({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-6 py-4 text-left hover:bg-muted/30 transition-colors rounded-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-electric-500/10 text-electric-500">
            {icon}
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        {open ? (
          <ChevronDown size={18} className="text-foreground/50" />
        ) : (
          <ChevronRight size={18} className="text-foreground/50" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-6 pt-2 border-t border-border">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Sub-section heading ──────────────────────────────────────────────────────

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-xl border border-border/50 bg-muted/20 space-y-4">
      <p className="text-sm font-semibold text-foreground/70 border-b border-border pb-2">{title}</p>
      {children}
    </div>
  );
}

// ─── Bilingual Array Item ─────────────────────────────────────────────────────

function BilingualArrayManager({
  items,
  label,
  onUpdate,
  onAdd,
  onRemove,
  itemLabel = 'Item',
}: {
  items: BilingualText[];
  label: string;
  onUpdate: (index: number, lang: 'ar' | 'en', value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  itemLabel?: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground/70">{label}</p>
      {items.length === 0 && (
        <p className="text-sm text-foreground/50">No {label.toLowerCase()} yet. Click &quot;Add {itemLabel}&quot; to create one.</p>
      )}
      {items.map((item, index) => (
        <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              {itemLabel} {index + 1}
              {item.en && ` — ${item.en}`}
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500 text-white font-semibold text-xs hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all"
              onClick={() => onRemove(index)}
            >
              <Trash2 size={14} />
              Remove
            </button>
          </div>
          <BilingualInput
            label={itemLabel}
            valueAr={item.ar}
            valueEn={item.en}
            onChange={(lang, val) => onUpdate(index, lang, val)}
            placeholder={`${itemLabel} text`}
          />
        </div>
      ))}
      <button
        type="button"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-muted/60 transition-all"
        onClick={onAdd}
      >
        <Plus size={16} />
        Add {itemLabel}
      </button>
    </div>
  );
}

// ─── Title+Description Array Manager ──────────────────────────────────────────

function TitleDescArrayManager({
  items,
  label,
  onUpdate,
  onAdd,
  onRemove,
  itemLabel = 'Item',
}: {
  items: { title: BilingualText; description: BilingualText }[];
  label: string;
  onUpdate: (index: number, field: 'title' | 'description', lang: 'ar' | 'en', value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  itemLabel?: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground/70">{label}</p>
      {items.length === 0 && (
        <p className="text-sm text-foreground/50">No {label.toLowerCase()} yet. Click &quot;Add {itemLabel}&quot; to create one.</p>
      )}
      {items.map((item, index) => (
        <div key={index} className="rounded-xl border border-border bg-background p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-electric-500/10 text-electric-500 text-[10px] font-bold flex items-center justify-center">
                {index + 1}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {item.title.en || `${itemLabel} ${index + 1}`}
              </span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500 text-white font-semibold text-xs hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all"
              onClick={() => onRemove(index)}
            >
              <Trash2 size={14} />
              Remove
            </button>
          </div>
          <BilingualInput
            label="Title"
            valueAr={item.title.ar}
            valueEn={item.title.en}
            onChange={(lang, val) => onUpdate(index, 'title', lang, val)}
            placeholder={`${itemLabel} title`}
          />
          <BilingualInput
            label="Description"
            valueAr={item.description.ar}
            valueEn={item.description.en}
            onChange={(lang, val) => onUpdate(index, 'description', lang, val)}
            type="textarea"
            placeholder={`${itemLabel} description`}
          />
        </div>
      ))}
      <button
        type="button"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-muted/60 transition-all"
        onClick={onAdd}
      >
        <Plus size={16} />
        Add {itemLabel}
      </button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PagesContentTab({
  showToast,
}: {
  showToast: (type: 'success' | 'error', msg: string) => void;
}) {
  const [data, setData] = useState<PagesContentData>(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/pages-content');
      if (!res.ok) throw new Error('Failed to fetch pages content data');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      showToast('error', err.message || 'Failed to load pages content data');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch('/api/pages-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to save pages content data');
      showToast('success', 'Pages content saved successfully');
    } catch (err: any) {
      showToast('error', err.message || 'Failed to save pages content data');
    } finally {
      setSaving(false);
    }
  };

  // ─── Generic Update Helpers ───────────────────────────────────────────────

  /** Update a bilingual field in a top-level section. */
  function updateField<S extends keyof PagesContentData>(
    section: S,
    field: string,
    lang: 'ar' | 'en',
    value: string,
  ) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      sectionData[field] = { ...sectionData[field], [lang]: value };
      return { ...prev, [section]: sectionData };
    });
  }

  /** Update a bilingual field inside a nested object (e.g. contact.formLabels.name). */
  function updateNestedField<S extends keyof PagesContentData>(
    section: S,
    nested: string,
    field: string,
    lang: 'ar' | 'en',
    value: string,
  ) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      sectionData[nested] = { ...sectionData[nested], [field]: { ...sectionData[nested][field], [lang]: value } };
      return { ...prev, [section]: sectionData };
    });
  }

  /** Update a bilingual item in a simple array (e.g. quote.benefits). */
  function updateArrayItem<S extends keyof PagesContentData>(
    section: S,
    arrayKey: string,
    index: number,
    lang: 'ar' | 'en',
    value: string,
  ) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      const arr = [...sectionData[arrayKey]];
      arr[index] = { ...arr[index], [lang]: value };
      sectionData[arrayKey] = arr;
      return { ...prev, [section]: sectionData };
    });
  }

  function addArrayItem<S extends keyof PagesContentData>(section: S, arrayKey: string) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      sectionData[arrayKey] = [...sectionData[arrayKey], { ar: '', en: '' }];
      return { ...prev, [section]: sectionData };
    });
  }

  function removeArrayItem<S extends keyof PagesContentData>(section: S, arrayKey: string, index: number) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      sectionData[arrayKey] = sectionData[arrayKey].filter((_: any, i: number) => i !== index);
      return { ...prev, [section]: sectionData };
    });
  }

  /** Update a bilingual item in a nested array (e.g. quote.trustStrip.badges). */
  function updateNestedArrayItem<S extends keyof PagesContentData>(
    section: S,
    nested: string,
    arrayKey: string,
    index: number,
    lang: 'ar' | 'en',
    value: string,
  ) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      const nestedObj = { ...sectionData[nested] };
      const arr = [...nestedObj[arrayKey]];
      arr[index] = { ...arr[index], [lang]: value };
      nestedObj[arrayKey] = arr;
      sectionData[nested] = nestedObj;
      return { ...prev, [section]: sectionData };
    });
  }

  function addNestedArrayItem<S extends keyof PagesContentData>(section: S, nested: string, arrayKey: string) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      const nestedObj = { ...sectionData[nested] };
      nestedObj[arrayKey] = [...nestedObj[arrayKey], { ar: '', en: '' }];
      sectionData[nested] = nestedObj;
      return { ...prev, [section]: sectionData };
    });
  }

  function removeNestedArrayItem<S extends keyof PagesContentData>(section: S, nested: string, arrayKey: string, index: number) {
    setData((prev) => {
      const sectionData = { ...prev[section] } as any;
      const nestedObj = { ...sectionData[nested] };
      nestedObj[arrayKey] = nestedObj[arrayKey].filter((_: any, i: number) => i !== index);
      sectionData[nested] = nestedObj;
      return { ...prev, [section]: sectionData };
    });
  }

  // ─── Homepage-specific helpers ────────────────────────────────────────────

  function updateHomepageField(sub: keyof HomepageSection, field: string, lang: 'ar' | 'en', value: string) {
    setData((prev) => {
      const homepage = { ...prev.homepage };
      const subObj = { ...homepage[sub] } as any;
      subObj[field] = { ...subObj[field], [lang]: value };
      (homepage as any)[sub] = subObj;
      return { ...prev, homepage };
    });
  }

  function updateHomepageTitleDescArray(
    sub: 'whyUs' | 'process',
    arrayKey: 'items' | 'steps',
    index: number,
    field: 'title' | 'description',
    lang: 'ar' | 'en',
    value: string,
  ) {
    setData((prev) => {
      const homepage = { ...prev.homepage };
      const subObj = { ...homepage[sub] } as any;
      const arr = [...subObj[arrayKey]];
      arr[index] = { ...arr[index], [field]: { ...arr[index][field], [lang]: value } };
      subObj[arrayKey] = arr;
      (homepage as any)[sub] = subObj;
      return { ...prev, homepage };
    });
  }

  function addHomepageTitleDescItem(sub: 'whyUs' | 'process', arrayKey: 'items' | 'steps') {
    setData((prev) => {
      const homepage = { ...prev.homepage };
      const subObj = { ...homepage[sub] } as any;
      subObj[arrayKey] = [...subObj[arrayKey], { title: { ar: '', en: '' }, description: { ar: '', en: '' } }];
      (homepage as any)[sub] = subObj;
      return { ...prev, homepage };
    });
  }

  function removeHomepageTitleDescItem(sub: 'whyUs' | 'process', arrayKey: 'items' | 'steps', index: number) {
    setData((prev) => {
      const homepage = { ...prev.homepage };
      const subObj = { ...homepage[sub] } as any;
      subObj[arrayKey] = subObj[arrayKey].filter((_: any, i: number) => i !== index);
      (homepage as any)[sub] = subObj;
      return { ...prev, homepage };
    });
  }

  // ─── Render ─────────────────────────────────────────────────────────────────

  if (loading) return <LoadingSpinner />;

  const contactFormLabelKeys: (keyof ContactFormLabels)[] = [
    'name', 'phone', 'email', 'subject', 'message', 'serviceType', 'sending', 'success', 'error',
  ];

  const quoteFormLabelKeys: (keyof QuoteFormLabels)[] = [
    'name', 'phone', 'email', 'projectType', 'serviceNeeded', 'location',
    'budgetRange', 'preferredTime', 'message', 'submit', 'submitting', 'success',
  ];

  const projectCategoryKeys: (keyof ProjectCategories)[] = [
    'residential', 'commercial', 'industrial', 'smart', 'backup',
  ];

  const projectDetailKeys: (keyof ProjectDetails)[] = [
    'projectDetails', 'scope', 'challenge', 'solution', 'outcome', 'duration',
    'location', 'clientType', 'startDate', 'endDate', 'technologies', 'gallery',
    'requestSimilar', 'relatedProjects', 'noProjects',
  ];

  const articleFields: { key: keyof ArticlesSection; label: string }[] = [
    { key: 'title', label: 'Title' },
    { key: 'subtitle', label: 'Subtitle' },
    { key: 'viewAll', label: 'View All' },
    { key: 'readMore', label: 'Read More' },
    { key: 'readingTime', label: 'Reading Time' },
    { key: 'min', label: 'Min' },
    { key: 'allCategories', label: 'All Categories' },
    { key: 'relatedArticles', label: 'Related Articles' },
    { key: 'tableOfContents', label: 'Table of Contents' },
    { key: 'publishedOn', label: 'Published On' },
    { key: 'by', label: 'By' },
    { key: 'noArticles', label: 'No Articles Message' },
  ];

  return (
    <div className="space-y-4 pb-24">
      {/* ─── 1. Contact Page ───────────────────────────────────────────────── */}
      <CollapsibleSection title="Contact Page" icon={<Phone size={18} />} defaultOpen>
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.contact.title.ar}
            valueEn={data.contact.title.en}
            onChange={(lang, val) => updateField('contact', 'title', lang, val)}
            placeholder="e.g. Contact Us"
          />
          <BilingualInput
            label="Subtitle"
            valueAr={data.contact.subtitle.ar}
            valueEn={data.contact.subtitle.en}
            onChange={(lang, val) => updateField('contact', 'subtitle', lang, val)}
            type="textarea"
            placeholder="Contact page description"
          />
          <BilingualInput
            label="Send Button"
            valueAr={data.contact.send.ar}
            valueEn={data.contact.send.en}
            onChange={(lang, val) => updateField('contact', 'send', lang, val)}
            placeholder="e.g. Send Message"
          />
          <BilingualInput
            label="Call CTA"
            valueAr={data.contact.callCta.ar}
            valueEn={data.contact.callCta.en}
            onChange={(lang, val) => updateField('contact', 'callCta', lang, val)}
            placeholder="e.g. Call Us Directly"
          />
          <BilingualInput
            label="WhatsApp CTA"
            valueAr={data.contact.whatsappCta.ar}
            valueEn={data.contact.whatsappCta.en}
            onChange={(lang, val) => updateField('contact', 'whatsappCta', lang, val)}
            placeholder="e.g. Chat on WhatsApp"
          />
          <BilingualInput
            label="Email CTA"
            valueAr={data.contact.emailCta.ar}
            valueEn={data.contact.emailCta.en}
            onChange={(lang, val) => updateField('contact', 'emailCta', lang, val)}
            placeholder="e.g. Send an Email"
          />
          <BilingualInput
            label="Business Hours"
            valueAr={data.contact.businessHours.ar}
            valueEn={data.contact.businessHours.en}
            onChange={(lang, val) => updateField('contact', 'businessHours', lang, val)}
            placeholder="e.g. Sat - Thu, 8 AM - 10 PM"
          />
          <BilingualInput
            label="Address"
            valueAr={data.contact.address.ar}
            valueEn={data.contact.address.en}
            onChange={(lang, val) => updateField('contact', 'address', lang, val)}
            placeholder="e.g. Address"
          />
          <BilingualInput
            label="Emergency Text"
            valueAr={data.contact.emergencyText.ar}
            valueEn={data.contact.emergencyText.en}
            onChange={(lang, val) => updateField('contact', 'emergencyText', lang, val)}
            placeholder="e.g. 24/7 Emergency Service"
          />

          {/* Form Labels */}
          <SubSection title="Form Labels">
            <div className="space-y-4">
              {contactFormLabelKeys.map((key) => (
                <BilingualInput
                  key={key}
                  label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  valueAr={data.contact.formLabels[key].ar}
                  valueEn={data.contact.formLabels[key].en}
                  onChange={(lang, val) => updateNestedField('contact', 'formLabels', key, lang, val)}
                  placeholder={`Form label: ${key}`}
                  type={key === 'success' || key === 'error' ? 'textarea' : 'input'}
                />
              ))}
            </div>
          </SubSection>
        </div>
      </CollapsibleSection>

      {/* ─── 2. Quote Page ─────────────────────────────────────────────────── */}
      <CollapsibleSection title="Quote Page" icon={<FileText size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.quote.title.ar}
            valueEn={data.quote.title.en}
            onChange={(lang, val) => updateField('quote', 'title', lang, val)}
            placeholder="e.g. Request a Quote"
          />
          <BilingualInput
            label="Subtitle"
            valueAr={data.quote.subtitle.ar}
            valueEn={data.quote.subtitle.en}
            onChange={(lang, val) => updateField('quote', 'subtitle', lang, val)}
            type="textarea"
            placeholder="Quote page description"
          />
          <BilingualInput
            label="Step Text"
            valueAr={data.quote.stepText.ar}
            valueEn={data.quote.stepText.en}
            onChange={(lang, val) => updateField('quote', 'stepText', lang, val)}
            placeholder="e.g. Step 1 of 1"
          />
          <BilingualInput
            label="Time Estimate"
            valueAr={data.quote.timeEstimate.ar}
            valueEn={data.quote.timeEstimate.en}
            onChange={(lang, val) => updateField('quote', 'timeEstimate', lang, val)}
            placeholder="e.g. ~3 min"
          />
          <BilingualInput
            label="Required Note"
            valueAr={data.quote.requiredNote.ar}
            valueEn={data.quote.requiredNote.en}
            onChange={(lang, val) => updateField('quote', 'requiredNote', lang, val)}
            placeholder="e.g. Fields marked with (*) are required"
          />

          {/* Benefits */}
          <BilingualArrayManager
            items={data.quote.benefits}
            label="Benefits"
            itemLabel="Benefit"
            onUpdate={(i, lang, val) => updateArrayItem('quote', 'benefits', i, lang, val)}
            onAdd={() => addArrayItem('quote', 'benefits')}
            onRemove={(i) => removeArrayItem('quote', 'benefits', i)}
          />

          {/* Trust Strip */}
          <SubSection title="Trust Strip">
            <BilingualInput
              label="Title"
              valueAr={data.quote.trustStrip.title.ar}
              valueEn={data.quote.trustStrip.title.en}
              onChange={(lang, val) => updateNestedField('quote', 'trustStrip', 'title', lang, val)}
              placeholder="Trust strip title"
            />
            <BilingualInput
              label="Text"
              valueAr={data.quote.trustStrip.text.ar}
              valueEn={data.quote.trustStrip.text.en}
              onChange={(lang, val) => updateNestedField('quote', 'trustStrip', 'text', lang, val)}
              type="textarea"
              placeholder="Trust strip text"
            />
            <BilingualArrayManager
              items={data.quote.trustStrip.badges}
              label="Badges"
              itemLabel="Badge"
              onUpdate={(i, lang, val) => updateNestedArrayItem('quote', 'trustStrip', 'badges', i, lang, val)}
              onAdd={() => addNestedArrayItem('quote', 'trustStrip', 'badges')}
              onRemove={(i) => removeNestedArrayItem('quote', 'trustStrip', 'badges', i)}
            />
          </SubSection>

          {/* Form Labels */}
          <SubSection title="Form Labels">
            <div className="space-y-4">
              {quoteFormLabelKeys.map((key) => (
                <BilingualInput
                  key={key}
                  label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  valueAr={data.quote.formLabels[key].ar}
                  valueEn={data.quote.formLabels[key].en}
                  onChange={(lang, val) => updateNestedField('quote', 'formLabels', key, lang, val)}
                  placeholder={`Form label: ${key}`}
                  type={key === 'success' ? 'textarea' : 'input'}
                />
              ))}
            </div>
          </SubSection>

          {/* Project Types */}
          <BilingualArrayManager
            items={data.quote.projectTypes}
            label="Project Types"
            itemLabel="Type"
            onUpdate={(i, lang, val) => updateArrayItem('quote', 'projectTypes', i, lang, val)}
            onAdd={() => addArrayItem('quote', 'projectTypes')}
            onRemove={(i) => removeArrayItem('quote', 'projectTypes', i)}
          />

          {/* Budget Ranges */}
          <BilingualArrayManager
            items={data.quote.budgetRanges}
            label="Budget Ranges"
            itemLabel="Range"
            onUpdate={(i, lang, val) => updateArrayItem('quote', 'budgetRanges', i, lang, val)}
            onAdd={() => addArrayItem('quote', 'budgetRanges')}
            onRemove={(i) => removeArrayItem('quote', 'budgetRanges', i)}
          />
        </div>
      </CollapsibleSection>

      {/* ─── 3. Services Page ──────────────────────────────────────────────── */}
      <CollapsibleSection title="Services Page" icon={<Wrench size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.services.title.ar}
            valueEn={data.services.title.en}
            onChange={(lang, val) => updateField('services', 'title', lang, val)}
            placeholder="e.g. Our Specialized Services"
          />
          <BilingualInput
            label="Subtitle"
            valueAr={data.services.subtitle.ar}
            valueEn={data.services.subtitle.en}
            onChange={(lang, val) => updateField('services', 'subtitle', lang, val)}
            type="textarea"
            placeholder="Services page description"
          />
          <BilingualInput
            label="View All"
            valueAr={data.services.viewAll.ar}
            valueEn={data.services.viewAll.en}
            onChange={(lang, val) => updateField('services', 'viewAll', lang, val)}
            placeholder="e.g. View All Services"
          />
          <BilingualInput
            label="Request Service"
            valueAr={data.services.requestService.ar}
            valueEn={data.services.requestService.en}
            onChange={(lang, val) => updateField('services', 'requestService', lang, val)}
            placeholder="e.g. Request This Service"
          />
        </div>
      </CollapsibleSection>

      {/* ─── 4. Projects Page ──────────────────────────────────────────────── */}
      <CollapsibleSection title="Projects Page" icon={<FolderOpen size={18} />}>
        <div className="space-y-5">
          <BilingualInput
            label="Title"
            valueAr={data.projects.title.ar}
            valueEn={data.projects.title.en}
            onChange={(lang, val) => updateField('projects', 'title', lang, val)}
            placeholder="e.g. Our Completed Projects"
          />
          <BilingualInput
            label="Subtitle"
            valueAr={data.projects.subtitle.ar}
            valueEn={data.projects.subtitle.en}
            onChange={(lang, val) => updateField('projects', 'subtitle', lang, val)}
            type="textarea"
            placeholder="Projects page description"
          />
          <BilingualInput
            label="View All"
            valueAr={data.projects.viewAll.ar}
            valueEn={data.projects.viewAll.en}
            onChange={(lang, val) => updateField('projects', 'viewAll', lang, val)}
            placeholder="e.g. View All Projects"
          />
          <BilingualInput
            label="View Project"
            valueAr={data.projects.viewProject.ar}
            valueEn={data.projects.viewProject.en}
            onChange={(lang, val) => updateField('projects', 'viewProject', lang, val)}
            placeholder="e.g. View Project Details"
          />
          <BilingualInput
            label="Filter"
            valueAr={data.projects.filter.ar}
            valueEn={data.projects.filter.en}
            onChange={(lang, val) => updateField('projects', 'filter', lang, val)}
            placeholder="e.g. Filter Projects"
          />
          <BilingualInput
            label="Search"
            valueAr={data.projects.search.ar}
            valueEn={data.projects.search.en}
            onChange={(lang, val) => updateField('projects', 'search', lang, val)}
            placeholder="e.g. Search projects..."
          />
          <BilingualInput
            label="All Categories"
            valueAr={data.projects.allCategories.ar}
            valueEn={data.projects.allCategories.en}
            onChange={(lang, val) => updateField('projects', 'allCategories', lang, val)}
            placeholder="e.g. All Categories"
          />

          {/* Categories */}
          <SubSection title="Categories">
            <div className="space-y-4">
              {projectCategoryKeys.map((key) => (
                <BilingualInput
                  key={key}
                  label={key.charAt(0).toUpperCase() + key.slice(1)}
                  valueAr={data.projects.categories[key].ar}
                  valueEn={data.projects.categories[key].en}
                  onChange={(lang, val) => updateNestedField('projects', 'categories', key, lang, val)}
                  placeholder={`Category: ${key}`}
                />
              ))}
            </div>
          </SubSection>

          {/* Details */}
          <SubSection title="Detail Labels">
            <div className="space-y-4">
              {projectDetailKeys.map((key) => (
                <BilingualInput
                  key={key}
                  label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  valueAr={data.projects.details[key].ar}
                  valueEn={data.projects.details[key].en}
                  onChange={(lang, val) => updateNestedField('projects', 'details', key, lang, val)}
                  placeholder={`Detail label: ${key}`}
                  type={key === 'noProjects' ? 'textarea' : 'input'}
                />
              ))}
            </div>
          </SubSection>
        </div>
      </CollapsibleSection>

      {/* ─── 5. Articles Page ──────────────────────────────────────────────── */}
      <CollapsibleSection title="Articles Page" icon={<Newspaper size={18} />}>
        <div className="space-y-5">
          {articleFields.map(({ key, label }) => (
            <BilingualInput
              key={key}
              label={label}
              valueAr={data.articles[key].ar}
              valueEn={data.articles[key].en}
              onChange={(lang, val) => updateField('articles', key, lang, val)}
              placeholder={label}
              type={key === 'subtitle' || key === 'noArticles' ? 'textarea' : 'input'}
            />
          ))}
        </div>
      </CollapsibleSection>

      {/* ─── 6. Homepage Sections ──────────────────────────────────────────── */}
      <CollapsibleSection title="Homepage Sections" icon={<Home size={18} />}>
        <div className="space-y-6">
          {/* Why Us */}
          <SubSection title="Why Us">
            <BilingualInput
              label="Title"
              valueAr={data.homepage.whyUs.title.ar}
              valueEn={data.homepage.whyUs.title.en}
              onChange={(lang, val) => updateHomepageField('whyUs', 'title', lang, val)}
              placeholder="e.g. Why Choose Us?"
            />
            <BilingualInput
              label="Subtitle"
              valueAr={data.homepage.whyUs.subtitle.ar}
              valueEn={data.homepage.whyUs.subtitle.en}
              onChange={(lang, val) => updateHomepageField('whyUs', 'subtitle', lang, val)}
              type="textarea"
              placeholder="Why us description"
            />
            <TitleDescArrayManager
              items={data.homepage.whyUs.items}
              label="Items"
              itemLabel="Item"
              onUpdate={(i, field, lang, val) => updateHomepageTitleDescArray('whyUs', 'items', i, field, lang, val)}
              onAdd={() => addHomepageTitleDescItem('whyUs', 'items')}
              onRemove={(i) => removeHomepageTitleDescItem('whyUs', 'items', i)}
            />
          </SubSection>

          {/* Process */}
          <SubSection title="Process">
            <BilingualInput
              label="Title"
              valueAr={data.homepage.process.title.ar}
              valueEn={data.homepage.process.title.en}
              onChange={(lang, val) => updateHomepageField('process', 'title', lang, val)}
              placeholder="e.g. How We Work"
            />
            <BilingualInput
              label="Subtitle"
              valueAr={data.homepage.process.subtitle.ar}
              valueEn={data.homepage.process.subtitle.en}
              onChange={(lang, val) => updateHomepageField('process', 'subtitle', lang, val)}
              type="textarea"
              placeholder="Process description"
            />
            <TitleDescArrayManager
              items={data.homepage.process.steps}
              label="Steps"
              itemLabel="Step"
              onUpdate={(i, field, lang, val) => updateHomepageTitleDescArray('process', 'steps', i, field, lang, val)}
              onAdd={() => addHomepageTitleDescItem('process', 'steps')}
              onRemove={(i) => removeHomepageTitleDescItem('process', 'steps', i)}
            />
          </SubSection>

          {/* Testimonials */}
          <SubSection title="Testimonials">
            <BilingualInput
              label="Title"
              valueAr={data.homepage.testimonials.title.ar}
              valueEn={data.homepage.testimonials.title.en}
              onChange={(lang, val) => updateHomepageField('testimonials', 'title', lang, val)}
              placeholder="e.g. What Our Clients Say"
            />
            <BilingualInput
              label="Subtitle"
              valueAr={data.homepage.testimonials.subtitle.ar}
              valueEn={data.homepage.testimonials.subtitle.en}
              onChange={(lang, val) => updateHomepageField('testimonials', 'subtitle', lang, val)}
              type="textarea"
              placeholder="Testimonials description"
            />
          </SubSection>

          {/* FAQ */}
          <SubSection title="FAQ">
            <BilingualInput
              label="Title"
              valueAr={data.homepage.faq.title.ar}
              valueEn={data.homepage.faq.title.en}
              onChange={(lang, val) => updateHomepageField('faq', 'title', lang, val)}
              placeholder="e.g. Frequently Asked Questions"
            />
            <BilingualInput
              label="Subtitle"
              valueAr={data.homepage.faq.subtitle.ar}
              valueEn={data.homepage.faq.subtitle.en}
              onChange={(lang, val) => updateHomepageField('faq', 'subtitle', lang, val)}
              type="textarea"
              placeholder="FAQ description"
            />
          </SubSection>

          {/* CTA */}
          <SubSection title="CTA Section">
            <BilingualInput
              label="Title"
              valueAr={data.homepage.cta.title.ar}
              valueEn={data.homepage.cta.title.en}
              onChange={(lang, val) => updateHomepageField('cta', 'title', lang, val)}
              placeholder="e.g. Need Reliable Service?"
            />
            <BilingualInput
              label="Text"
              valueAr={data.homepage.cta.text.ar}
              valueEn={data.homepage.cta.text.en}
              onChange={(lang, val) => updateHomepageField('cta', 'text', lang, val)}
              type="textarea"
              placeholder="CTA supporting text"
            />
            <BilingualInput
              label="Primary Button"
              valueAr={data.homepage.cta.primaryBtn.ar}
              valueEn={data.homepage.cta.primaryBtn.en}
              onChange={(lang, val) => updateHomepageField('cta', 'primaryBtn', lang, val)}
              placeholder="e.g. Get a Free Quote"
            />
            <BilingualInput
              label="Secondary Button"
              valueAr={data.homepage.cta.secondaryBtn.ar}
              valueEn={data.homepage.cta.secondaryBtn.en}
              onChange={(lang, val) => updateHomepageField('cta', 'secondaryBtn', lang, val)}
              placeholder="e.g. Call Us Now"
            />
          </SubSection>
        </div>
      </CollapsibleSection>

      {/* ─── Sticky Save Button ────────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-end">
          <button type="button" className={BTN_PRIMARY} onClick={handleSave} disabled={saving}>
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
