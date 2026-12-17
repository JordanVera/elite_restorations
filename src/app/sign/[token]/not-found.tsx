import { Phone } from 'lucide-react';

import { signingCopy } from '@/lib/signing/copy';
import { site } from '@/lib/site';

export default function SigningNotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">{signingCopy.unavailableTitle}</h1>
      <p className="mt-3 text-muted-foreground">{signingCopy.unavailableBody}</p>
      <a href={site.phone.href} className="mt-6 inline-flex h-10 items-center gap-2 rounded-[8px] bg-foreground px-4 text-sm font-medium text-white">
        <Phone className="size-4" aria-hidden /> {site.phone.display}
      </a>
    </main>
  );
}
