'use client';

import Link from 'next/link';

import { IconArrowRight } from '@/components/icons';
import { Photo } from '@/components/photo';
import { ProjectGallery, ProjectPhotoButton } from '@/components/project-gallery';
import type { Img } from '@/lib/images';
import type { ProjectTransformation, TransformationPhase } from '@/lib/projects';
import { cn } from '@/lib/utils';

type PhaseLabels = Record<TransformationPhase, string>;

const pairSizes = '(min-width: 1280px) 24vw, (min-width: 768px) 40vw, 46vw';
const rowSizes = '(min-width: 1024px) 30vw, 92vw';

function frameClass(image: Img, locked: boolean) {
  if (locked) return 'aspect-[4/3]';
  return image.height > image.width ? 'aspect-[3/4]' : 'aspect-[3/2]';
}

function PhotoGrid({
  images,
  start,
  zoomPrefix,
  priority,
  layout,
}: {
  images: Img[];
  start: number;
  zoomPrefix: string;
  priority: boolean;
  layout: 'stack' | 'row';
}) {
  const row = layout === 'row';
  const paired = !row && images.length > 1;

  return (
    <ul
      className={cn(
        'mt-4 grid gap-2',
        row ? 'grid-cols-1 sm:grid-cols-3' : paired ? 'grid-cols-2' : 'grid-cols-1',
      )}
    >
      {images.map((image, photoIndex) => {
        const span = paired && images.length === 3 && photoIndex === images.length - 1;
        return (
          <li key={image.src} className={span ? 'col-span-2' : undefined}>
            <ProjectPhotoButton
              index={start + photoIndex}
              alt={image.alt}
              zoomPrefix={zoomPrefix}
              className="overflow-hidden bg-surface-2"
            >
              <div className={cn('relative', span ? 'aspect-[4/3]' : frameClass(image, row))}>
                <Photo
                  image={image}
                  sizes={row ? rowSizes : pairSizes}
                  priority={priority && photoIndex === 0}
                />
              </div>
            </ProjectPhotoButton>
          </li>
        );
      })}
    </ul>
  );
}

function TransformationCard({
  item,
  index,
  phaseLabels,
  zoomPrefix,
  locale,
}: {
  item: ProjectTransformation;
  index: number;
  phaseLabels: PhaseLabels;
  zoomPrefix: string;
  locale: 'en' | 'es';
}) {
  const images = item.groups.flatMap((group) => group.images);
  const placed = item.groups.map((group, groupIndex) => ({
    group,
    start: item.groups
      .slice(0, groupIndex)
      .reduce((sum, entry) => sum + entry.images.length, 0),
  }));
  const main = placed.filter((entry) => entry.group.phase !== 'inspection');
  const inspection = placed.find((entry) => entry.group.phase === 'inspection');
  const number = String(index + 1).padStart(2, '0');
  const headingId = `transformation-${item.id}`;

  return (
    <article aria-labelledby={headingId} className="border-t border-border py-10 md:py-14">
      <ProjectGallery images={images}>
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-16">
          <div className="md:col-span-5">
            <p className="eyebrow text-accent-ink">
              {number}
              {item.kicker ? `  /  ${item.kicker}` : ''}
            </p>
            <h3 id={headingId} className="t-md mt-4">
              {item.trade}
            </h3>
            <p className="eyebrow mt-4 text-muted-foreground">
              {item.place}
              <span aria-hidden> · </span>
              <span className="sr-only">, </span>
              {item.when}
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">{item.summary}</p>
            <Link
              href={locale === 'es' ? `/es/projects/${item.slug}` : `/projects/${item.slug}`}
              className="tap-link mt-6 items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-foreground transition-colors hover:text-accent-ink md:text-[0.72rem]"
            >
              {item.linkLabel}
              <IconArrowRight className="size-4 text-accent-ink" aria-hidden />
            </Link>
          </div>
        </div>

        <div
          className={cn(
            'mt-10 grid gap-8 md:gap-10',
            main.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2',
          )}
        >
          {main.map(({ group, start }, groupIndex) => (
            <div key={group.phase}>
              <h4 className="eyebrow text-muted-foreground">{phaseLabels[group.phase]}</h4>
              <PhotoGrid
                images={group.images}
                start={start}
                zoomPrefix={zoomPrefix}
                priority={index === 0 && groupIndex === 0}
                layout="stack"
              />
            </div>
          ))}
        </div>

        {inspection ? (
          <div className="mt-10">
            <h4 className="eyebrow text-muted-foreground">{phaseLabels.inspection}</h4>
            <PhotoGrid
              images={inspection.group.images}
              start={inspection.start}
              zoomPrefix={zoomPrefix}
              priority={false}
              layout="row"
            />
          </div>
        ) : null}
      </ProjectGallery>
    </article>
  );
}

export function ProjectTransformations({
  eyebrow,
  title,
  lede,
  items,
  phaseLabels,
  locale = 'en',
  zoomPrefix = 'View larger photo',
}: {
  eyebrow: string;
  title: string;
  lede: string;
  items: ProjectTransformation[];
  phaseLabels: PhaseLabels;
  locale?: 'en' | 'es';
  zoomPrefix?: string;
}) {
  return (
    <section aria-labelledby="transformations-heading" className="pb-6 md:pb-10">
      <div className="gutter mx-auto max-w-[120rem]">
        <header className="max-w-3xl pt-2 md:pt-4">
          <p className="eyebrow text-accent-ink">{eyebrow}</p>
          <h2 id="transformations-heading" className="t-lg mt-4">
            {title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground">{lede}</p>
        </header>
        <div className="mt-10 md:mt-14">
          {items.map((item, index) => (
            <TransformationCard
              key={item.id}
              item={item}
              index={index}
              phaseLabels={phaseLabels}
              zoomPrefix={zoomPrefix}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
