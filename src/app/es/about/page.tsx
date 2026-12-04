import type { Metadata } from 'next';

import { AboutHero } from '@/components/about/about-hero';
import { AreaMarquee } from '@/components/about/area-marquee';
import { FamilyEssay } from '@/components/about/family-essay';
import { HabitCards } from '@/components/about/habit-cards';
import { ProcessRail } from '@/components/about/process-rail';
import { TeamGrid } from '@/components/about/team-grid';
import { WorkHighlights } from '@/components/about/work-highlights';
import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq-section';
import { homeownerEs } from '@/lib/faqs/homeowner';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Nuestro equipo de restauración',
  description:
    'Empresa familiar de restauración en Houston, Texas, desde 1993. Agua, tormenta y remodelación. Llame al (713) 909-0034.',
  path: '/es/about',
  locale: 'es',
  image: '/images/about/george_family.jpeg',
  languages: languageAlternates('/about', '/es/about'),
});

export default function SpanishAboutPage() {
  return (
    <>
      <AboutHero locale="es" />
      <FamilyEssay locale="es" />
      <HabitCards locale="es" />
      <TeamGrid locale="es" />
      <WorkHighlights locale="es" />
      <ProcessRail locale="es" />
      <AreaMarquee locale="es" />
      <FaqSection
        id="about-faq-heading"
        title="Conviene saber."
        items={[homeownerEs.areas, homeownerEs.years, homeownerEs.spanish]}
      />
      <CtaBand
        title="Veamos la casa con usted."
        body="Una cocina que lleva tiempo planeando, o una fuga que apareció de la noche a la mañana. De las dos formas, empieza con una conversación."
        href="/es/contact"
        buttonLabel="Pedir un estimado"
        textLabel="Envíanos un texto"
      />
    </>
  );
}
