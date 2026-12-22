import { SiteLink } from '@/components/site-link';

import { areaPages } from '@/lib/area-pages';
import { landingsForService } from '@/lib/local-landings';
import { neighborhoods } from '@/lib/neighborhoods';
import { getService } from '@/lib/services';

export function AreasWeServe({ serviceSlug }: { serviceSlug: string }) {
  const service = getService(serviceSlug);
  const pages = landingsForService(serviceSlug);
  if (!service || pages.length === 0) return null;

  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="scroll-mt-28 border-t border-border py-16 md:py-20"
    >
      <div className="gutter mx-auto max-w-[120rem]">
        <p className="eyebrow text-accent-ink">Greater Houston</p>
        <h2 id="areas-heading" className="font-display t-lg mt-4 max-w-[16ch]">
          Areas we serve
        </h2>
        <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
          {service.name} is scheduled from our office in west Houston. The closest
          neighborhoods have their own pages. Every community below has a page
          for this service.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {areaPages.map((area) => (
            <li key={area.slug}>
              <SiteLink
                href={area.path}
                className="tap-link font-display text-3xl transition-colors hover:text-accent-ink"
              >
                {area.name}
              </SiteLink>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {neighborhoods.map((area) => (
            <li key={area.slug}>
              <SiteLink
                href={area.path}
                className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {area.name}
              </SiteLink>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {pages.map((page) => (
            <li key={page.slug}>
              <SiteLink
                href={page.path}
                className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {page.areaName}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
