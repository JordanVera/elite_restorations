'use client';

import { useEffect } from 'react';

import type { PortalLocale } from '@/lib/selections/portal-copy';

/** The root document lang follows the marketing route. The portal sets it for this visit. */
export function SetHtmlLang({ locale }: { locale: PortalLocale }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = locale;
    return () => {
      root.lang = previous;
    };
  }, [locale]);
  return null;
}
