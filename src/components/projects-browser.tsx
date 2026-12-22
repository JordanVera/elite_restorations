'use client';

import * as React from 'react';

import { Photo } from '@/components/photo';
import { ProjectGallery, ProjectPhotoButton } from '@/components/project-gallery';
import { Button } from '@/components/ui/button';
import type { Img } from '@/lib/images';
import { cn } from '@/lib/utils';

export type BrowserPhoto = {
  id: string;
  category: string;
  image: Img;
};

const BATCH = 24;

export function ProjectsBrowser({
  photos,
  categories,
  locale = 'en',
  allLabel,
  filterLabel,
  loadMoreLabel,
}: {
  photos: BrowserPhoto[];
  categories: string[];
  locale?: 'en' | 'es';
  allLabel?: string;
  filterLabel?: string;
  loadMoreLabel?: string;
}) {
  const es = locale === 'es';
  const all = allLabel ?? (es ? 'Todo' : 'All');
  const filter = filterLabel ?? (es ? 'Filtrar fotos por tipo' : 'Filter photos by category');
  const loadMore = loadMoreLabel ?? (es ? 'Ver más' : 'Load more');
  const [active, setActive] = React.useState(all);
  const [visibleCount, setVisibleCount] = React.useState(BATCH);
  const visible = React.useMemo(
    () => (active === all ? photos : photos.filter((p) => p.category === active)),
    [active, all, photos],
  );
  const galleryImages = React.useMemo(
    () => visible.map((photo) => photo.image),
    [visible],
  );
  const displayed = visible.slice(0, visibleCount);
  const hasMore = visibleCount < visible.length;
  const counts = React.useMemo(() => {
    const map = new Map<string, number>([[all, photos.length]]);
    for (const p of photos) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [all, photos]);

  const selectCategory = (category: string) => {
    setActive(category);
    setVisibleCount(BATCH);
  };

  return (
    <ProjectGallery images={galleryImages}>
      <div>
        <div
          role="group"
          aria-label={filter}
          className="flex flex-wrap gap-x-8 gap-y-3 border-b border-border pb-6"
        >
          {[all, ...categories].map((category) => {
            const selected = category === active;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => selectCategory(category)}
                className={cn(
                  'group relative min-h-11 py-2 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-colors md:min-h-0 md:text-[0.72rem] md:tracking-[0.22em]',
                  selected
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {category}
                <sup className="ml-1.5 text-[0.75rem] text-accent-ink md:text-[0.6rem]">
                  {counts.get(category) ?? 0}
                </sup>
                <span
                  aria-hidden
                  className={cn(
                    'absolute inset-x-0 -bottom-px h-px origin-left bg-accent-ink transition-transform duration-500 ease-out-expo',
                    selected
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {es
            ? `Mostrando ${displayed.length} de ${visible.length} ${
                visible.length === 1 ? 'foto' : 'fotos'
              }${active === all ? '' : ` en ${active}`}`
            : `Showing ${displayed.length} of ${visible.length} ${
                visible.length === 1 ? 'photo' : 'photos'
              }${active === all ? '' : ` in ${active}`}`}
        </p>

        <ul
          key={active}
          className="mt-10 gap-2 sm:columns-2 lg:columns-3 xl:columns-4"
        >
          {displayed.map((photo, i) => (
            <li
              key={photo.id}
              className="anim-fade-up mb-2 break-inside-avoid"
              style={{ ['--d' as string]: `${Math.min(i, 12) * 0.04}s` }}
            >
              <ProjectPhotoButton index={i} alt={photo.image.alt}>
                <Photo
                  image={photo.image}
                  intrinsic
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 96vw"
                />
              </ProjectPhotoButton>
            </li>
          ))}
        </ul>

        {hasMore && (
          <div className="mt-14 flex flex-col items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setVisibleCount((n) => n + BATCH)}
            >
              {loadMore}
            </Button>
            <p className="text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground md:text-[0.72rem]">
              {es
                ? `${visible.length - visibleCount} ${
                    visible.length - visibleCount === 1 ? 'foto más' : 'fotos más'
                  }`
                : `${visible.length - visibleCount} more ${
                    visible.length - visibleCount === 1 ? 'photo' : 'photos'
                  }`}
            </p>
          </div>
        )}
      </div>
    </ProjectGallery>
  );
}
