import { Phone } from 'lucide-react';
import Image from 'next/image';
import { Suspense } from 'react';

import { PortalLanguageToggle } from '@/components/portal/language-toggle';
import { PortalLookupForm } from '@/components/portal/portal-lookup';
import { SetHtmlLang } from '@/components/portal/set-html-lang';
import { parsePortalLocale, portalCopy } from '@/lib/selections/portal-copy';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Material selections',
  robots: { index: false, follow: false },
};

export default async function PortalEntryPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; link?: string }>;
}) {
  const query = await searchParams;
  const locale = parsePortalLocale(query.lang);
  const copy = portalCopy(locale);

  return (
    <>
      <SetHtmlLang locale={locale} />
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Image src="/images/logo/logo-black.png" alt="Elite Restorations" width={132} height={60} className="h-auto w-[116px]" priority />
          <div className="flex items-center gap-2">
            <Suspense fallback={null}>
              <PortalLanguageToggle locale={locale} />
            </Suspense>
            <a href={site.phone.href} className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground">
              <Phone className="size-4" aria-hidden />
              <span className="hidden sm:inline">{site.phone.display}</span>
              <span className="sm:hidden">{copy.header.call}</span>
            </a>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-lg px-4 py-10 outline-none sm:px-6 sm:py-14">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{copy.lookup.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.lookup.intro}</p>
        <div className="mt-6 rounded-[12px] border border-border bg-white p-4 sm:p-5">
          <PortalLookupForm locale={locale} linkInvalid={query.link === 'invalid'} />
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          {copy.lookup.help}{' '}
          <a href={site.phone.href} className="font-medium text-foreground underline-offset-4 hover:underline">
            {site.phone.display}
          </a>
        </p>
      </main>
    </>
  );
}
