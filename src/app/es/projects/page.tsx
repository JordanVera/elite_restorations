import type { Metadata } from 'next';

import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ProjectIndexList } from '@/components/project-index-list';
import { ProjectTransformations } from '@/components/project-transformations';
import { ProjectsBrowser, type BrowserPhoto } from '@/components/projects-browser';
import { withSpanishImage } from '@/lib/es/image-text';
import { esTransformationSection } from '@/lib/es/project-pages';
import {
  esTransformationPhaseLabels,
  spanishProjectTransformations,
} from '@/lib/es/project-stories';
import { projectCategories, projects } from '@/lib/projects';
import { languageAlternates, pageMetadata } from '@/lib/seo';

const categoryNames: Record<string, string> = {
  Kitchens: 'Cocinas',
  Bathrooms: 'Baños',
  Floors: 'Pisos',
  Details: 'Detalles',
  'Roof & exterior': 'Techo y exterior',
  Recovery: 'Restauración',
  Commercial: 'Comercial',
};

export const metadata: Metadata = pageMetadata({
  title: 'Fotos de proyectos en Houston',
  description:
    'Cocinas, baños y pisos, luego daño de agua, de Elite Restorations en Houston. Empresa familiar desde 1993.',
  path: '/es/projects',
  locale: 'es',
  image: '/images/projects/kitchens/coffered-ceiling-island.jpg',
  languages: languageAlternates('/projects', '/es/projects'),
});

export default function SpanishProjectsPage() {
  const photos: BrowserPhoto[] = projects.flatMap((project) =>
    project.gallery.map((image) => ({
      id: image.src,
      category: categoryNames[project.category] ?? project.category,
      image: withSpanishImage(image),
    })),
  );

  return (
    <>
      <PageHero
        eyebrow="Proyectos"
        title={['Trabajo elegido,', 'primero la remodelación.']}
        lede="Fotos de cocinas, baños y pisos, luego restauración por daño de agua, y después los demás oficios, en el área de Houston. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[{ name: 'Proyectos', path: '/es/projects' }]}
      />
      <ProjectIndexList locale="es" />
      <ProjectTransformations
        eyebrow={esTransformationSection.eyebrow}
        title={esTransformationSection.title}
        lede={esTransformationSection.lede}
        items={spanishProjectTransformations}
        phaseLabels={esTransformationPhaseLabels}
        locale="es"
        zoomPrefix="Ver la foto más grande"
      />
      <section aria-label="Fotos de proyectos" className="py-14 md:py-20">
        <div className="gutter mx-auto max-w-[120rem]">
          <ProjectsBrowser
            photos={photos}
            categories={projectCategories.map((category) => categoryNames[category] ?? category)}
            locale="es"
          />
        </div>
      </section>
      <CtaBand
        title="¿Tiene un cuarto en mente?"
        body="Mándenos fotos, un dibujo o una frase. Le ayudamos a ver qué se puede hacer. Llame al (713) 909-0034."
        href="/es/contact"
        buttonLabel="Pedir un estimado"
        textLabel="Envíanos un texto"
        sectionLabel="Pedir un estimado"
      />
    </>
  );
}
