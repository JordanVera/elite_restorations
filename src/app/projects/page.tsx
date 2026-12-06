import type { Metadata } from 'next';

import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import {
  ProjectsBrowser,
  type BrowserPhoto,
} from '@/components/projects-browser';
import { compareProjectIndex, projectCategories, projects } from '@/lib/projects';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Houston Project Photos',
  description:
    'Water damage, bathrooms, floors, and kitchens by Elite Restorations in Houston. Family-owned since 1993.',
  path: '/projects',
  image: '/images/projects/restoration/air-movers-drying.jpg',
  languages: languageAlternates('/projects', '/es/projects'),
});

export default function ProjectsPage() {
  const ordered = [...projects].sort(compareProjectIndex);
  const photos: BrowserPhoto[] = ordered.flatMap((p) =>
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
        title={['Selected work,', 'water damage first.']}
        lede="Photos from water damage restoration, bathrooms, floors, and kitchens, then the other trades, across Greater Houston."
        crumbs={[{ name: 'Projects', path: '/projects' }]}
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
