import type { Metadata } from 'next';

import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ProjectIndexList } from '@/components/project-index-list';
import { ProjectTransformations } from '@/components/project-transformations';
import {
  ProjectsBrowser,
  type BrowserPhoto,
} from '@/components/projects-browser';
import {
  projectCategories,
  projects,
  projectTransformations,
  transformationIntro,
  transformationPhaseLabels,
} from '@/lib/projects';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Houston Project Photos',
  description:
    'Kitchens, bathrooms, and floors, then water damage restoration, by Elite Restorations in Houston. Family-owned since 1993.',
  path: '/projects',
  image: '/images/projects/kitchens/coffered-ceiling-island.jpg',
  languages: languageAlternates('/projects', '/es/projects'),
});

export default function ProjectsPage() {
  const photos: BrowserPhoto[] = projects.flatMap((p) =>
    p.gallery.map((image) => ({
      id: image.src,
      category: p.category,
      image,
    })),
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title={['Selected work,', 'remodeling first.']}
        lede="Photos from kitchens, bathrooms, and floors, then water damage restoration, then the other trades, across Greater Houston."
        crumbs={[{ name: 'Projects', path: '/projects' }]}
      />
      <ProjectIndexList />
      <ProjectTransformations
        eyebrow={transformationIntro.eyebrow}
        title={transformationIntro.title}
        lede={transformationIntro.lede}
        items={projectTransformations}
        phaseLabels={transformationPhaseLabels}
      />
      <section aria-label="Project photos" className="py-14 md:py-20">
        <div className="gutter mx-auto max-w-[120rem]">
          <ProjectsBrowser photos={photos} categories={projectCategories} />
        </div>
      </section>
      <CtaBand
        title="Have a room in mind?"
        body="Send us photos, a sketch, or just a sentence. We will help you sort out what is possible."
      />
    </>
  );
}
