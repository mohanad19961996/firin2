'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const ROUTES = ['/about', '/services', '/projects', '/blog', '/contact', '/quote'];

export function PrefetchRoutes() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname?.split('/')[1] || 'ar';

  useEffect(() => {
    // Wait for current page to fully load, then prefetch others
    const timer = setTimeout(() => {
      ROUTES.forEach((route, i) => {
        setTimeout(() => {
          router.prefetch(`/${locale}${route}`);
        }, i * 300); // stagger prefetches to not block main thread
      });
    }, 2000); // start 2s after page load

    return () => clearTimeout(timer);
  }, [locale, router]);

  return null;
}
