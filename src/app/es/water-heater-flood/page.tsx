import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { waterHeaterFloodEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: waterHeaterFloodEs.metaTitle,
  description: waterHeaterFloodEs.description,
  path: waterHeaterFloodEs.path,
  locale: 'es',
  image: waterHeaterFloodEs.examplePhotos[0]?.image.src,
  languages: languageAlternates('/water-heater-flood', waterHeaterFloodEs.path),
});

export default function SpanishWaterHeaterFloodPage() {
  return <CaseStudyView study={waterHeaterFloodEs} locale="es" />;
}
