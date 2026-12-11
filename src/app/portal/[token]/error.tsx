'use client';

import { Mail, Phone } from 'lucide-react';

import { site } from '@/lib/site';

export default function PortalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">We couldn&apos;t open this page</h1>
      <p className="mt-3 text-muted-foreground">Refresh and try again. If it keeps happening, call or text us and we&apos;ll help.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        <button type="button" onClick={() => reset()} className="inline-flex h-10 items-center rounded-[8px] bg-foreground px-4 font-medium text-white">
          Try again
        </button>
        <a href={site.phone.href} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-input bg-white px-4 font-medium">
          <Phone className="size-4" aria-hidden /> {site.phone.display}
        </a>
        <a href={site.phone.sms} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-input bg-white px-4 font-medium">
          Text
        </a>
        <a href={`mailto:${site.email}`} className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-input bg-white px-4 font-medium">
          <Mail className="size-4" aria-hidden /> Email us
        </a>
      </div>
    </main>
  );
}
