'use client';

import { useEffect } from 'react';

export function RevealActivator() {
  useEffect(() => {
    const w = window as any;
    if (w.__scanReveal) {
      w.__scanReveal();
      // Also watch for new elements added dynamically
      const mo = new MutationObserver(() => {
        clearTimeout(mo._dt as any);
        (mo as any)._dt = setTimeout(() => w.__scanReveal?.(), 80);
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
  }, []);

  return null;
}
