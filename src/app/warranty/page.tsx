import type { Metadata } from 'next';

import { LegalDocument } from '@/components/legal-document';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { warrantyDescription, warrantyLede, warrantySections, warrantyTitle } from '@/lib/warranty';

export const metadata: Metadata = pageMetadata({
  title: warrantyTitle,
  description: warrantyDescription,
  path: '/warranty',
  languages: languageAlternates('/warranty', '/es/warranty'),
});

export default function WarrantyPage() {
  return (
    <LegalDocument
      eyebrow="Warranty"
      title="Workmanship warranty."
      lede={warrantyLede}
      path="/warranty"
      sections={warrantySections}
    />
  );
}
