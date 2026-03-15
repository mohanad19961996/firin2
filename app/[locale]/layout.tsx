import dynamic from 'next/dynamic';
import { Cairo, Inter } from 'next/font/google';
import { getDictionary, getDirection } from '@/lib/i18n';
import { getNavbarConfig, getTheme } from '@/lib/storage';
import { Navbar } from '@/components/layout/Navbar';
import { PrefetchRoutes } from '@/components/shared/PrefetchRoutes';
import type { Locale } from '@/lib/types';
import '@/app/globals.css';

// Lazy load the Footer since it's below the fold on every page
const Footer = dynamic(() => import('@/components/layout/Footer').then(m => ({ default: m.Footer })));

const cairo = Cairo({
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-cairo',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export async function generateStaticParams() {
  return [{ locale: 'ar' }, { locale: 'en' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: {
      default: dict.siteName,
      template: `%s | ${dict.siteName}`,
    },
    description: locale === 'ar'
      ? 'اسم المشروع'
      : 'Project Name',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const dir = getDirection(locale as Locale);
  const fontClass = locale === 'ar' ? cairo.variable : inter.variable;
  const navbarConfig = getNavbarConfig();
  const themeConfig = getTheme();

  // Build CSS class for card style, animation intensity, border radius
  const themeDataAttrs: Record<string, string> = {};
  if (themeConfig.cardStyle && themeConfig.cardStyle !== 'solid') {
    themeDataAttrs['data-card-style'] = themeConfig.cardStyle;
  }
  if (themeConfig.animationIntensity && themeConfig.animationIntensity !== 'normal') {
    themeDataAttrs['data-animation'] = themeConfig.animationIntensity;
  }
  if (themeConfig.borderRadius && themeConfig.borderRadius !== 'rounded') {
    themeDataAttrs['data-radius'] = themeConfig.borderRadius;
  }

  return (
    <html lang={locale} dir={dir} className={`${cairo.variable} ${inter.variable}`} suppressHydrationWarning {...themeDataAttrs}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var defaultMode = ${JSON.stringify(themeConfig.defaultMode || 'light')};
                  var defaultAccent = ${JSON.stringify(themeConfig.defaultAccent || 'royal-purple')};
                  var theme = localStorage.getItem('ep-theme') || defaultMode;
                  if (theme === 'dark') document.documentElement.classList.add('dark');
                  var accent = localStorage.getItem('ep-accent') || defaultAccent;
                  if (accent && accent !== 'royal-purple') document.documentElement.setAttribute('data-theme', accent);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${locale === 'ar' ? 'font-cairo' : 'font-inter'} min-h-screen`}>
        <Navbar locale={locale as Locale} dict={dict} config={navbarConfig} />
        <PrefetchRoutes />
        <main>{children}</main>
        <Footer locale={locale as Locale} dict={dict} />
      </body>
    </html>
  );
}
