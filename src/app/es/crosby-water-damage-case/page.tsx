import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { crosbyWaterEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: crosbyWaterEs.metaTitle,
  description: crosbyWaterEs.description,
  path: crosbyWaterEs.path,
  locale: 'es',
  image: crosbyWaterEs.jobPhotos[0]?.src,
  languages: languageAlternates('/crosby-water-damage-case', crosbyWaterEs.path),
});

export default function SpanishCrosbyWaterCasePage() {
  return <CaseStudyView study={crosbyWaterEs} locale="es" />;
}
