import { Download, Eye, FileText } from 'lucide-react';
import Link from 'next/link';

import { DOCUMENT_CATEGORY_LABELS, type CustomerDocument } from '@/lib/portal/documents';
import { documentCopy, warrantyPath } from '@/lib/portal/document-copy';
import type { PortalLocale } from '@/lib/selections/portal-copy';
import { formatBytes } from '@/lib/selections/uploads';

function formatUploaded(value: string, locale: PortalLocale): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(locale === 'es' ? 'es-US' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Chicago',
  });
}

export function PortalDocuments({
  token,
  locale,
  documents,
}: {
  token: string;
  locale: PortalLocale;
  documents: CustomerDocument[];
}) {
  const copy = documentCopy(locale);
  const labels = DOCUMENT_CATEGORY_LABELS[locale];

  return (
    <section className="mt-10" aria-labelledby="portal-documents-heading">
      <h2 id="portal-documents-heading" className="text-lg font-semibold">
        {copy.heading}
      </h2>
      <div className="mt-4 rounded-[12px] border border-border bg-white p-5">
        <h3 className="font-medium">{copy.warrantyTitle}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.warrantyBody}</p>
        <Link href={warrantyPath(locale)} className="mt-3 inline-flex text-sm font-medium underline underline-offset-2">
          {copy.warrantyLink}
        </Link>
      </div>
      {documents.length === 0 ? (
        <div className="mt-4 rounded-[12px] border border-dashed border-border bg-white px-5 py-8 text-center">
          <FileText className="mx-auto size-5 text-muted-foreground" aria-hidden />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.empty}</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-border overflow-hidden rounded-[12px] border border-border bg-white">
          {documents.map((document) => {
            const href = `/api/portal/${encodeURIComponent(token)}/documents/${encodeURIComponent(document.id)}/download`;
            return (
              <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
                <div className="min-w-0">
                  <p className="font-medium">{document.title}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] text-muted-foreground">
                    <span className="inline-flex rounded-full bg-surface-2 px-2 py-0.5 font-medium text-foreground/80">
                      {labels[document.category]}
                    </span>
                    <span>
                      {copy.uploaded} {formatUploaded(document.createdAt, locale)}
                    </span>
                    <span>{formatBytes(document.sizeBytes)}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`${href}?inline=1`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-input bg-white px-3 text-sm font-medium hover:bg-surface-2"
                  >
                    <Eye className="size-4" aria-hidden /> {copy.view}
                  </a>
                  <a
                    href={href}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-foreground px-3 text-sm font-medium text-white hover:bg-foreground/85"
                  >
                    <Download className="size-4" aria-hidden /> {copy.download}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
