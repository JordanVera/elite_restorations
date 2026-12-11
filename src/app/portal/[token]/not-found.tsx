import { Mail, Phone } from 'lucide-react';

import { site } from '@/lib/site';
import { portalCopy } from '@/lib/selections/portal-copy';

export default function PortalNotFound() {
  const copy = portalCopy('en').closed.invalid;
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">{copy.title}</h1>
      <p className="mt-3 text-muted-foreground">{copy.body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        <a href={site.phone.href} className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-foreground px-4 font-medium text-white">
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
