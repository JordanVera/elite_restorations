import type { Metadata } from 'next';

import { LegalDocument } from '@/components/legal-document';
import { legalEffectiveDateEs, privacySectionsEs } from '@/lib/es/legal';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Política de privacidad',
  description:
    'Qué recopila Elite Restorations en sus formularios de Houston: nombres, teléfonos, correos, direcciones y fotos del trabajo. No vendemos esa información.',
  path: '/es/privacy',
  locale: 'es',
  languages: languageAlternates('/privacy', '/es/privacy'),
});

export default function SpanishPrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Privacidad"
      title="Política de privacidad."
      lede={`Qué recopilamos en los formularios de contacto, de emergencia y de agentes inmobiliarios, y cómo lo usamos. Vigente desde el ${legalEffectiveDateEs}.`}
      path="/es/privacy"
      sections={privacySectionsEs}
      homeCrumb={{ name: 'Inicio', path: '/es' }}
    />
  );
}
