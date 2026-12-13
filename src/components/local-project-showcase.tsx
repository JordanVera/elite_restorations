import { LinkedCopy } from '@/components/linked-copy';
import { Photo } from '@/components/photo';
import type { LocalProjectCard } from '@/lib/area-hubs/types';
import type { Img } from '@/lib/images';

const gallerySizes = '(min-width: 64rem) 36rem, (min-width: 40rem) 50vw, 100vw';

/**
 * Local-project cards stay text-only. Hubs that have photographs render
 * those files in a gallery, with width, height, and lazy loading.
 */
export function LocalProjectShowcase({
  headingId,
  heading,
  intro,
  projects,
  photos,
  photoNote,
  emptyLabel,
}: {
  headingId: string;
  heading: string;
  intro: string;
  projects: readonly LocalProjectCard[];
  photos?: readonly Img[];
  photoNote?: string;
  emptyLabel: string;
}) {
  const gallery = photos ?? [];
  return (
    <section aria-labelledby={headingId} className="border-t border-border py-20 md:py-28">
      <div className="gutter mx-auto max-w-[120rem]">
        <h2 id={headingId} className="font-display t-lg max-w-[18ch]">
          {heading}
        </h2>
        <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
          <LinkedCopy text={intro} />
        </p>
        {photoNote ? (
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            <LinkedCopy text={photoNote} />
          </p>
        ) : null}
        {gallery.length > 0 ? (
          <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2">
            {gallery.map((photo) => (
              <li key={photo.src} className="bg-background">
                <figure>
                  <Photo image={photo} sizes={gallerySizes} intrinsic />
                  <figcaption className="px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                    {photo.alt}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2">
          {projects.map((project) => {
            const hasImage = project.image.src.trim().length > 0;
            return (
              <li key={project.title} className="bg-background p-6 md:p-8">
                {hasImage ? (
                  <p className="text-sm text-muted-foreground">{project.image.alt}</p>
                ) : gallery.length > 0 ? null : (
                  <p className="text-sm tracking-wide text-accent-ink">{emptyLabel}</p>
                )}
                <h3 className="font-display mt-4 text-2xl leading-tight">{project.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{project.trade}</p>
                <p className="measure mt-4 leading-relaxed text-muted-foreground">
                  <LinkedCopy text={project.summary} />
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
