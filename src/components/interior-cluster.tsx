import { SiteLink } from '@/components/site-link';

import { assertCopyAllowed } from '@/lib/copy-guards';
import {
  getInteriorCluster,
  interiorClusterId,
  type InteriorClusterCopy,
  type InteriorClusterId,
} from '@/lib/interior-cluster-copy';

export { interiorClusterId };
export type { InteriorClusterId };

type Chunk = string | { href: string; label: string };

const inlineLinkClass =
  'underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink';

const linkClass =
  'tap-link underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink';

function Chunks({ chunks }: { chunks: Chunk[] }) {
  return chunks.map((chunk, index) =>
    typeof chunk === 'string' ? (
      <span key={index}>{chunk}</span>
    ) : (
      <SiteLink key={`${chunk.href}-${index}`} href={chunk.href} className={inlineLinkClass}>
        {chunk.label}
      </SiteLink>
    ),
  );
}

function textOf(chunks: Chunk[]) {
  return chunks.map((chunk) => (typeof chunk === 'string' ? chunk : chunk.label)).join('');
}

function Steps({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <ol className="mt-8 grid gap-8 md:grid-cols-2">
      {items.map((step, index) => (
        <li key={step.title} className="border-t border-border pt-5">
          <p className="eyebrow text-accent-ink">{String(index + 1).padStart(2, '0')}</p>
          <h4 className="font-display mt-3 text-2xl leading-snug">{step.title}</h4>
          <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

function ClusterBody({ cluster, id }: { cluster: InteriorClusterCopy; id: string }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="border-t border-border py-16 md:py-24">
      <div className="gutter mx-auto max-w-[120rem]">
        <p className="eyebrow text-accent-ink">Houston</p>
        <h2 id={`${id}-heading`} className="font-display t-lg mt-4 max-w-[22ch]">
          {cluster.heading}
        </h2>
        <div className="mt-6 max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground">
          {cluster.paragraphs.map((paragraph) => (
            <p key={textOf(paragraph)}>
              <Chunks chunks={paragraph} />
            </p>
          ))}
        </div>
        {cluster.links && cluster.links.length > 0 ? (
          <ul className="mt-8 flex max-w-5xl flex-wrap gap-x-8 gap-y-3">
            {cluster.links.map((item) => (
              <li key={item.href}>
                <SiteLink href={item.href} className={linkClass}>
                  {item.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        ) : null}
        {cluster.timeline ? (
          <div className="mt-16 max-w-5xl">
            <h3 className="font-display text-4xl leading-tight">{cluster.timeline.heading}</h3>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
              {cluster.timeline.intro}
            </p>
            <Steps items={cluster.timeline.steps} />
          </div>
        ) : null}
        {cluster.cost ? (
          <div className="mt-16 max-w-5xl">
            <h3 className="font-display text-4xl leading-tight">{cluster.cost.heading}</h3>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
              <Chunks chunks={cluster.cost.intro} />
            </p>
            <Steps items={cluster.cost.factors} />
          </div>
        ) : null}
        {cluster.projects && cluster.projects.length > 0 ? (
          <div className="mt-16">
            <h3 className="font-display text-4xl leading-tight">
              {cluster.projectsHeading ?? 'Projects'}
            </h3>
            {cluster.projectsIntro ? (
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                {cluster.projectsIntro}
              </p>
            ) : null}
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {cluster.projects.map((project) => (
                <li key={project.href} className="border-t border-border pt-5">
                  <SiteLink
                    href={project.href}
                    className="font-display text-2xl leading-snug hover:text-accent-ink"
                  >
                    {project.label}
                  </SiteLink>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{project.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function InteriorCluster({
  id,
  locale = 'en',
}: {
  id: InteriorClusterId;
  locale?: 'en' | 'es';
}) {
  return <ClusterBody cluster={getInteriorCluster(id, locale)} id={`${locale}-${id}`} />;
}

const cityRestorationLinks = {
  en: [
    { href: '/water-damage-restoration', label: 'water damage restoration' },
    { href: '/restoration-company-houston', label: 'restoration company in Houston' },
    { href: '/fire-damage-restoration', label: 'Fire and smoke restoration' },
    { href: '/houston-storm-damage', label: 'Houston storm damage' },
    { href: '/insurance-claims', label: 'insurance claims help' },
    { href: '/restoration', label: 'Houston restoration services' },
  ],
  es: [
    { href: '/es/water-damage-restoration', label: 'restauración por daño de agua' },
    { href: '/es/restoration-company-houston', label: 'empresa de restauración en Houston' },
    { href: '/es/fire-damage-restoration', label: 'Restauración por fuego y humo' },
    { href: '/es/houston-storm-damage', label: 'daño por tormenta en Houston' },
    { href: '/es/insurance-claims', label: 'ayuda con el reclamo' },
    { href: '/es/restoration', label: 'restauración en Houston' },
  ],
} as const;

function cityRestorationSentence(areaName: string, locale: 'en' | 'es') {
  if (locale === 'es') {
    return `El secado en ${areaName} es parte de la restauración por daño de agua, con nuestra empresa de restauración en Houston. Restauración por fuego y humo, el daño por tormenta en Houston y la ayuda con el reclamo son el mismo trabajo, desde nuestra oficina en el oeste de Houston. También está la restauración en Houston. Somos una empresa familiar y servimos a Houston desde 1993.`;
  }
  return `Drying in ${areaName} is part of our water damage restoration, scheduled by our restoration company in Houston. Fire and smoke restoration, Houston storm damage, and insurance claims help are the same restoration work, from our office in west Houston. See also Houston restoration services. Elite Restorations is family-owned and has been serving Houston since 1993.`;
}

for (const areaName of ['Katy', 'Copperfield', 'The Woodlands', 'West University']) {
  assertCopyAllowed(`city-restoration:${areaName}`, cityRestorationSentence(areaName, 'en'));
  assertCopyAllowed(`es/city-restoration:${areaName}`, cityRestorationSentence(areaName, 'es'));
}

export function CityRestorationLinks({
  areaName,
  locale,
}: {
  areaName: string;
  locale: 'en' | 'es';
}) {
  const links = cityRestorationLinks[locale];
  return (
    <p className="measure mt-7 text-lg leading-relaxed text-muted-foreground">
      {locale === 'es' ? (
        <>
          El secado en {areaName} es parte de la{' '}
          <SiteLink href={links[0].href} className={linkClass}>
            {links[0].label}
          </SiteLink>
          , con nuestra{' '}
          <SiteLink href={links[1].href} className={linkClass}>
            {links[1].label}
          </SiteLink>
          .{' '}
          <SiteLink href={links[2].href} className={linkClass}>
            {links[2].label}
          </SiteLink>
          , el{' '}
          <SiteLink href={links[3].href} className={linkClass}>
            {links[3].label}
          </SiteLink>{' '}
          y la{' '}
          <SiteLink href={links[4].href} className={linkClass}>
            {links[4].label}
          </SiteLink>{' '}
          son el mismo trabajo, desde nuestra oficina en el oeste de Houston. También está la{' '}
          <SiteLink href={links[5].href} className={linkClass}>
            {links[5].label}
          </SiteLink>
          . Somos una empresa familiar y servimos a Houston desde 1993.
        </>
      ) : (
        <>
          Drying in {areaName} is part of our{' '}
          <SiteLink href={links[0].href} className={linkClass}>
            {links[0].label}
          </SiteLink>
          , scheduled by our{' '}
          <SiteLink href={links[1].href} className={linkClass}>
            {links[1].label}
          </SiteLink>
          .{' '}
          <SiteLink href={links[2].href} className={linkClass}>
            {links[2].label}
          </SiteLink>
          ,{' '}
          <SiteLink href={links[3].href} className={linkClass}>
            {links[3].label}
          </SiteLink>
          , and{' '}
          <SiteLink href={links[4].href} className={linkClass}>
            {links[4].label}
          </SiteLink>{' '}
          are the same restoration work, from our office in west Houston. See also{' '}
          <SiteLink href={links[5].href} className={linkClass}>
            {links[5].label}
          </SiteLink>
          . Elite Restorations is family-owned and has been serving Houston since 1993.
        </>
      )}
    </p>
  );
}
