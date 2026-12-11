import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { cypressKitchenEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: cypressKitchenEs.metaTitle,
  description: cypressKitchenEs.description,
  path: cypressKitchenEs.path,
  locale: 'es',
  image: cypressKitchenEs.jobPhotos[0]?.src,
  languages: languageAlternates('/cypress-kitchen-remodel', cypressKitchenEs.path),
});

export default function SpanishCypressKitchenCasePage() {
  return <CaseStudyView study={cypressKitchenEs} locale="es" />;
}
