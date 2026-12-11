import type { Metadata } from 'next';

import { CaseStudyView } from '@/components/case-study';
import { katyRoofEs } from '@/lib/es/case-studies';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: katyRoofEs.metaTitle,
  description: katyRoofEs.description,
  path: katyRoofEs.path,
  locale: 'es',
  image: katyRoofEs.jobPhotos[0]?.src,
  languages: languageAlternates('/katy-stone-home-roof', katyRoofEs.path),
});

export default function SpanishKatyRoofCasePage() {
  return <CaseStudyView study={katyRoofEs} locale="es" />;
}
