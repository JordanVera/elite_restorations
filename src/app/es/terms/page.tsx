import type { Metadata } from 'next';

import { LegalDocument } from '@/components/legal-document';
import { legalEffectiveDateEs, termsSectionsEs } from '@/lib/es/legal';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Términos de uso',
  description:
    'Términos del sitio de Elite Restorations: solicitudes de estimado, formularios de emergencia, fotos que envía y notas de seguro. Houston, Texas.',
  path: '/es/terms',
  locale: 'es',
  languages: languageAlternates('/terms', '/es/terms'),
});

export default function SpanishTermsPage() {
  return (
    <LegalDocument
      eyebrow="Términos"
      title="Términos de uso."
      lede={`Términos en lenguaje claro para este sitio y los formularios de solicitud. Vigentes desde el ${legalEffectiveDateEs}. El trabajo en sí se acuerda aparte si usted nos contrata.`}
      path="/es/terms"
      sections={termsSectionsEs}
      homeCrumb={{ name: 'Inicio', path: '/es' }}
    />
  );
}
