'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { portalCopy, type PortalLocale } from '@/lib/selections/portal-copy';
import { cn } from '@/lib/utils';

export function PortalLanguageToggle({ locale }: { locale: PortalLocale }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const copy = portalCopy(locale);

  function choose(next: PortalLocale) {
    const query = new URLSearchParams(params.toString());
    query.set('lang', next);
    router.replace(`${pathname}?${query.toString()}`);
  }

  return (
    <div className="portal-no-print inline-flex rounded-[8px] border border-border bg-white p-0.5 text-xs" role="group" aria-label={copy.language.label}>
      {(['en', 'es'] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => choose(option)}
          aria-pressed={locale === option}
          className={cn('rounded-[6px] px-2 py-1', locale === option ? 'bg-foreground text-white' : 'text-muted-foreground')}
        >
          {copy.language[option]}
        </button>
      ))}
    </div>
  );
}
