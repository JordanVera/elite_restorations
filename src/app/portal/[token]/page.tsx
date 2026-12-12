import { Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { after } from 'next/server';
import { Suspense } from 'react';

import { PortalLanguageToggle } from '@/components/portal/language-toggle';
import { PortalDocuments } from '@/components/portal/portal-documents';
import { RepresentationAgreement } from '@/components/portal/representation-agreement';
import { ResourceCards } from '@/components/portal/resource-cards';
import { PortalSelections } from '@/components/portal/portal-selections';
import { SetHtmlLang } from '@/components/portal/set-html-lang';
import { formatPortalExpiry } from '@/lib/selections/expiry';
import { portalCopy, parsePortalLocale, type PortalLocale } from '@/lib/selections/portal-copy';
import type { PortalClosedReason } from '@/lib/selections/portal-http';
import { site } from '@/lib/site';
import { getCustomerPortal, recordPortalView, resolvePortal } from '@/server/portal/customer';
import { listCustomerDocuments } from '@/server/portal/documents';
import { storageMode } from '@/server/portal/storage';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Material selections', robots: { index: false, follow: false } };

function PortalHeader({ locale }: { locale: PortalLocale }) {
  const copy = portalCopy(locale);
  return (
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
  );
}

function ContactFooter({ locale }: { locale: PortalLocale }) {
  const copy = portalCopy(locale);
  return (
    <footer className="portal-no-print mx-auto max-w-3xl px-4 pt-4 pb-12 sm:px-6">
      <div className="rounded-[12px] border border-border bg-white p-5 text-sm">
        <p className="font-medium">{copy.footer.title}</p>
        <p className="mt-1 text-muted-foreground">{copy.footer.body}</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <a href={site.phone.href} className="inline-flex items-center gap-2 font-medium hover:underline">
            <Phone className="size-4" aria-hidden /> {site.phone.display}
          </a>
          <a href={site.phone.sms} className="inline-flex items-center gap-2 font-medium hover:underline">
            {copy.header.text}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-medium hover:underline">
            <Mail className="size-4" aria-hidden /> {site.email}
          </a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">{copy.footer.disclaimer}</p>
      </div>
    </footer>
  );
}

function Unavailable({ reason, locale }: { reason: PortalClosedReason; locale: PortalLocale }) {
  const copy = portalCopy(locale);
  const closed = copy.closed[reason];
  return (
    <>
      <SetHtmlLang locale={locale} />
      <PortalHeader locale={locale} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-xl px-4 py-16 text-center outline-none sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">{closed.title}</h1>
        <p className="mt-3 text-muted-foreground">{closed.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <a href={site.phone.href} className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-foreground px-4 font-medium text-white">
            <Phone className="size-4" aria-hidden /> {site.phone.display}
          </a>
          <a href={site.phone.sms} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-input bg-white px-4 font-medium">
            {copy.header.text}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-input bg-white px-4 font-medium">
            <Mail className="size-4" aria-hidden /> {copy.emailUs}
          </a>
        </div>
      </main>
    </>
  );
}

export default async function CustomerPortalPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { token } = await params;
  const query = await searchParams;
  const resolved = await resolvePortal(token);
  const storedLocale = resolved.access === 'open' ? resolved.portal.locale : resolved.locale;
  const locale = query.lang ? parsePortalLocale(query.lang) : storedLocale;
  if (resolved.access === 'invalid') notFound();
  if (resolved.access !== 'open') return <Unavailable reason={resolved.access} locale={locale} />;

  const [view, documents] = await Promise.all([getCustomerPortal(resolved.portal.id), listCustomerDocuments(resolved.portal.id)]);
  if (!view) return <Unavailable reason="invalid" locale={locale} />;
  after(() => recordPortalView(resolved.portal).catch(() => undefined));

  const copy = portalCopy(locale);
  const mode = storageMode();
  return (
    <div className="portal-root">
      <SetHtmlLang locale={locale} />
      <PortalHeader locale={locale} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-4 pt-8 outline-none sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{view.title}</h1>
        {view.propertyAddress ? <p className="mt-1 text-sm text-muted-foreground">{view.propertyAddress}</p> : null}
        {view.expiresAt ? <p className="mt-2 text-sm text-muted-foreground">{formatPortalExpiry(view.expiresAt, locale)}</p> : null}
        <p className="mt-4 leading-relaxed whitespace-pre-line text-foreground/85">{view.welcomeMessage}</p>
        {view.agreement ? <RepresentationAgreement token={token} locale={locale} agreement={view.agreement} /> : null}
        <PortalDocuments token={token} locale={locale} documents={documents} />
        <ResourceCards resources={view.resources} heading={copy.resources.heading} description={copy.resources.description} />
        <PortalSelections
          token={token}
          locale={locale}
          items={view.items}
          uploads={mode === 'blob' ? { mode: 'blob', portalId: resolved.portal.id } : mode === 'local' ? { mode: 'server' } : { mode: 'none' }}
        />
      </main>
      <ContactFooter locale={locale} />
    </div>
  );
}
