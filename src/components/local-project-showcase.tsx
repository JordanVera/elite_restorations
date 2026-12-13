import { LinkedCopy } from '@/components/linked-copy';
import type { LocalProjectCard } from '@/lib/area-hubs/types';

/**
 * Text-only project cards. Image fields stay empty until a photograph is
 * added later, and this component does not request an image file.
 */
export function LocalProjectShowcase({
  headingId,
  heading,
  intro,
  projects,
  emptyLabel,
}: {
  headingId: string;
  heading: string;
  intro: string;
  projects: readonly LocalProjectCard[];
  emptyLabel: string;
}) {
  return (
    <section aria-labelledby={headingId} className="border-t border-border py-20 md:py-28">
      <div className="gutter mx-auto max-w-[120rem]">
        <h2 id={headingId} className="font-display t-lg max-w-[18ch]">
          {heading}
        </h2>
        <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
          <LinkedCopy text={intro} />
        </p>
        <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2">
          {projects.map((project) => {
            const hasImage = project.image.src.trim().length > 0;
            return (
              <li key={project.title} className="bg-background p-6 md:p-8">
                {hasImage ? (
                  // Photographs are not attached on these hubs. The branch
                  // stays for a later card that actually has a src.
                  <p className="text-sm text-muted-foreground">{project.image.alt}</p>
                ) : (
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
