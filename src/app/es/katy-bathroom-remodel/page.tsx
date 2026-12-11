import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { katyBathroomEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: katyBathroomEs.metaTitle,
  description: katyBathroomEs.description,
  path: katyBathroomEs.path,
  locale: 'es',
  image: katyBathroomEs.jobPhotos[0]?.src,
  languages: languageAlternates('/katy-bathroom-remodel', katyBathroomEs.path),
});

export default function SpanishKatyBathroomCasePage() {
  return <CaseStudyView study={katyBathroomEs} locale="es" />;
}
