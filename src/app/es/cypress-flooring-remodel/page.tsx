import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { cypressFlooringEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: cypressFlooringEs.metaTitle,
  description: cypressFlooringEs.description,
  path: cypressFlooringEs.path,
  locale: 'es',
  image: cypressFlooringEs.jobPhotos[0]?.src,
  languages: languageAlternates('/cypress-flooring-remodel', cypressFlooringEs.path),
});

export default function SpanishCypressFlooringCasePage() {
  return <CaseStudyView study={cypressFlooringEs} locale="es" />;
}
