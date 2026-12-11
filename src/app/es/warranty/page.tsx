import type { Metadata } from 'next';

import { LegalDocument } from '@/components/legal-document';
import {
  warrantyDescriptionEs,
  warrantyLedeEs,
  warrantySectionsEs,
  warrantyTitleEs,
} from '@/lib/es/warranty';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: warrantyTitleEs,
  description: warrantyDescriptionEs,
  path: '/es/warranty',
  locale: 'es',
  languages: languageAlternates('/warranty', '/es/warranty'),
});

export default function SpanishWarrantyPage() {
  return (
    <LegalDocument
      eyebrow="Garantía"
      title="Garantía de mano de obra."
      lede={warrantyLedeEs}
      path="/es/warranty"
      sections={warrantySectionsEs}
      homeCrumb={{ name: 'Inicio', path: '/es' }}
    />
  );
}
