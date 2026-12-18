import Image from 'next/image';
import { notFound } from 'next/navigation';

import { SignForm } from '@/components/signing/sign-form';
import { signingCopy } from '@/lib/signing/copy';
import { readAgreementDraft } from '@/lib/signing/fields';
import { cancellationDate, formatLongDate } from '@/lib/signing/business-days';
import { site } from '@/lib/site';
import { openSigningLink } from '@/server/signing/customer';
import { clientIp } from '@/server/trpc/init';
import { headers } from 'next/headers';

function signingRequest(headerList: Headers): Request {
  const forwarded = headerList.get('x-forwarded-for');
  const realIp = headerList.get('x-real-ip');
  const headersInit = new Headers();
  if (forwarded) headersInit.set('x-forwarded-for', forwarded);
  if (realIp) headersInit.set('x-real-ip', realIp);
  return new Request('https://eliterestorations.com/sign', { headers: headersInit });
}

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sign agreement', robots: { index: false, follow: false } };

export default async function SignAgreementPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const headerList = await headers();
  const ip = clientIp(signingRequest(headerList));
  const opened = await openSigningLink(token, ip, 'read');
  if (opened.kind === 'rate') {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">{signingCopy.rateTitle}</h1>
        <p className="mt-3 text-muted-foreground">{signingCopy.rateBody}</p>
      </main>
    );
  }
  if (opened.kind !== 'open') notFound();

  const fields = readAgreementDraft(opened.row.fields);
  const signed = opened.row.status === 'SIGNED';
  const dates = cancellationDate(opened.row.signedAt ?? new Date());
  const pdf = `/api/sign/${encodeURIComponent(token)}/pdf`;

  return (
    <>
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Image src="/images/logo/logo-black.png" alt="Elite Restorations" width={132} height={60} className="h-auto w-[116px]" priority />
          <a href={site.phone.href} className="text-sm font-medium">
            {site.phone.display}
          </a>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">{signingCopy.heading}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{fields.clientNames}</p>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">{signed ? signingCopy.signedBody : signingCopy.intro}</p>
        <div className="mt-4 overflow-hidden rounded-[10px] border border-border bg-white">
          <iframe title={signingCopy.viewerTitle} src={pdf} className="h-[min(70dvh,640px)] min-h-72 w-full bg-white" />
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <a href={pdf} target="_blank" rel="noreferrer" className="font-medium underline">
            {signingCopy.openPdf}
          </a>
          <a href={`${pdf}?download=1`} className="font-medium underline">
            {signed ? signingCopy.downloadSigned : signingCopy.downloadAgreement}
          </a>
        </div>
        {signed ? (
          <div className="mt-5 rounded-[10px] border border-emerald-700/15 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
            <p className="font-medium">{signingCopy.signedTitle}</p>
            {opened.row.signedSha256 ? <p className="mt-2 font-mono text-xs break-all">{opened.row.signedSha256}</p> : null}
          </div>
        ) : (
          <SignForm
            token={token}
            coOwnerEnabled={opened.row.coOwnerEnabled}
            coOwnerName={fields.coOwnerName}
            transactionLabel={formatLongDate(dates.transaction)}
            cancelLabel={formatLongDate(dates.cancelBy)}
          />
        )}
      </main>
    </>
  );
}
