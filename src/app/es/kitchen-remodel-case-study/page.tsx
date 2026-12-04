import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { kitchenCaseStudyEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: kitchenCaseStudyEs.metaTitle,
  description: kitchenCaseStudyEs.description,
  path: kitchenCaseStudyEs.path,
  locale: 'es',
  image: kitchenCaseStudyEs.examplePhotos[0]?.image.src,
  languages: languageAlternates('/kitchen-remodel-case-study', kitchenCaseStudyEs.path),
});

export default function SpanishKitchenCaseStudyPage() {
  return <CaseStudyView study={kitchenCaseStudyEs} locale="es" />;
}
