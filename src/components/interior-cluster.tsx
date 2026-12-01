import Link from 'next/link';

import { assertCopyAllowed } from '@/lib/copy-guards';

type Chunk = string | { href: string; label: string };

type ProjectWriteup = { href: string; label: string; note: string };

type Cluster = {
  heading: string;
  paragraphs: Chunk[][];
  projects?: ProjectWriteup[];
};

const linkClass =
  'underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink';

const kitchenProjects: ProjectWriteup[] = [
  {
    href: '/projects/blackhorse-ranch-cypress',
    label: 'Kitchen in BlackHorse Ranch, Cypress',
    note: 'Cabinets, quartz counters, and a backsplash in the BlackHorse Ranch neighborhood of Cypress.',
  },
  {
    href: '/projects/crosby-water-damage',
    label: 'Kitchen and bath in Crosby',
    note: 'A kitchen and a bathroom in Crosby, rebuilt after water damage, with the photographs already on that page.',
  },
  {
    href: '/projects/coffered-ceilings-marble-islands',
    label: 'Coffered ceilings and marble islands',
    note: 'Kitchen photographs of coffered ceilings, marble islands, and pendant light.',
  },
  {
    href: '/projects/timber-and-lantern-light',
    label: 'Timber and lantern light',
    note: 'Kitchens with beams, wood islands, and lantern pendants.',
  },
  {
    href: '/projects/vaulted-rooms-waterfall-islands',
    label: 'Vaulted rooms and waterfall islands',
    note: 'Open kitchens under a vaulted ceiling, with stone that runs down the island.',
  },
  {
    href: '/projects/hoods-ranges-and-cooking-walls',
    label: 'Hoods, ranges, and cooking walls',
    note: 'Cooking walls, range hoods, and colored cabinetry.',
  },
];

const bathProjects: ProjectWriteup[] = [
  {
    href: '/projects/katy-marble-bathroom',
    label: 'Marble-look bathroom in Katy',
    note: 'A walk-in shower and a corner tub in Katy, with the photographs already on that page.',
  },
  {
    href: '/projects/crosby-water-damage',
    label: 'Bathroom rebuilt in Crosby',
    note: 'The Crosby project page includes the bathroom rebuilt after water damage.',
  },
  {
    href: '/projects/marble-showers-and-patterned-floors',
    label: 'Marble showers and patterned floors',
    note: 'Shower photographs in marble, pebble, herringbone, and large-format tile.',
  },
  {
    href: '/projects/vanities-gold-and-glass',
    label: 'Vanities in gold and glass',
    note: 'Double vanities, mirrors, and marble counters.',
  },
  {
    href: '/projects/charcoal-cream-and-wallpaper-baths',
    label: 'Charcoal, cream, and wallpaper baths',
    note: 'Powder rooms and primary baths already photographed on that page.',
  },
];

const clusters = {
  'hub-kitchen': {
    heading: 'Kitchen remodeling in Houston and Copperfield.',
    paragraphs: [
      [
        'We remodel ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        ' and ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        '. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We also remodel ',
        { href: '/bathroom-remodeling', label: 'bathrooms' },
        ', including ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        '. We work in ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: kitchenProjects,
  },
  'hub-bath': {
    heading: 'Bathroom remodeling in Houston and Copperfield.',
    paragraphs: [
      [
        'We remodel ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        '. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We also remodel ',
        { href: '/kitchen-remodeling', label: 'kitchens' },
        ', including ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        ' and ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        '. We work in ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: bathProjects,
  },
  'houston-kitchen': {
    heading: 'Kitchen remodeling in Houston.',
    paragraphs: [
      [
        'Our ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' covers Houston and Copperfield. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We remodel ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        ' from that office, and we remodel ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        '. ',
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
        ' is available too. We work in ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: kitchenProjects.slice(0, 2),
  },
  'houston-bath': {
    heading: 'Bathroom remodeling in Houston.',
    paragraphs: [
      [
        'Our ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ' covers Houston and Copperfield. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We remodel ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        ' from that office, and we remodel ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        ' and ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        '. ',
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        ' is available too. We work in ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: bathProjects.slice(0, 2),
  },
  'copperfield-kitchen': {
    heading: 'Kitchen remodeling in Copperfield.',
    paragraphs: [
      [
        'We remodel kitchens in Copperfield. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We also remodel ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        ', plus ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        '. ',
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        ' and ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ' use the same office. We work throughout ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: kitchenProjects.slice(0, 2),
  },
  'copperfield-bath': {
    heading: 'Bathroom remodeling in Copperfield.',
    paragraphs: [
      [
        'We remodel bathrooms in Copperfield. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. We also remodel ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        ' and ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        ', plus ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        '. ',
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
        ' and ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' use the same office. We work throughout ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '.',
      ],
    ],
    projects: bathProjects.slice(0, 2),
  },
  'copperfield-city': {
    heading: 'Kitchen and bathroom remodeling in Copperfield.',
    paragraphs: [
      [
        'We remodel ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchens in Copperfield' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathrooms in Copperfield' },
        '. Visits are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. The same crew remodels ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchens in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathrooms in Houston' },
        ', and handles ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' and ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ' across Houston.',
      ],
    ],
  },
};

export type InteriorClusterId = keyof typeof clusters;

const clusterMap: Record<InteriorClusterId, Cluster> = clusters;

export function interiorClusterId(serviceSlug: string, areaSlug?: string): InteriorClusterId | null {
  const trade =
    serviceSlug === 'kitchen-remodeling' ? 'kitchen' : serviceSlug === 'bathroom-remodeling' ? 'bath' : null;
  if (!trade) return null;
  if (!areaSlug) return trade === 'kitchen' ? 'hub-kitchen' : 'hub-bath';
  if (areaSlug === 'houston' || areaSlug === 'copperfield') {
    return `${areaSlug}-${trade}` as InteriorClusterId;
  }
  return null;
}

function textOf(chunks: Chunk[]) {
  return chunks.map((chunk) => (typeof chunk === 'string' ? chunk : chunk.label)).join('');
}

function assertClusterCopy() {
  for (const [id, cluster] of Object.entries(clusterMap)) {
    const blob = [
      cluster.heading,
      ...cluster.paragraphs.map(textOf),
      ...(cluster.projects ?? []).flatMap((project) => [project.label, project.note]),
    ].join('\n');
    assertCopyAllowed(id, blob);
    if (/free estimate|281-748-0227|Elite Restorations Inc/i.test(blob)) {
      throw new Error(`${id} uses a banned company phrase`);
    }
  }
}

assertClusterCopy();

function Chunks({ chunks }: { chunks: Chunk[] }) {
  return chunks.map((chunk, index) =>
    typeof chunk === 'string' ? (
      <span key={index}>{chunk}</span>
    ) : (
      <Link key={chunk.href} href={chunk.href} className={linkClass}>
        {chunk.label}
      </Link>
    ),
  );
}

export function InteriorCluster({ id }: { id: InteriorClusterId }) {
  const cluster = clusterMap[id];
  return (
    <section aria-labelledby={`${id}-heading`} className="border-t border-border py-16 md:py-24">
      <div className="gutter mx-auto max-w-[120rem]">
        <p className="eyebrow text-accent-ink">Houston</p>
        <h2 id={`${id}-heading`} className="font-display t-lg mt-4 max-w-[18ch]">
          {cluster.heading}
        </h2>
        <div className="mt-6 max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground">
          {cluster.paragraphs.map((paragraph) => (
            <p key={textOf(paragraph)}>
              <Chunks chunks={paragraph} />
            </p>
          ))}
        </div>
        {cluster.projects && cluster.projects.length > 0 ? (
          <>
            <h3 className="font-display mt-12 text-3xl">Kitchen and bath projects.</h3>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {cluster.projects.map((project) => (
                <li key={project.href} className="border-t border-border pt-5">
                  <Link href={project.href} className="font-display text-2xl leading-snug hover:text-accent-ink">
                    {project.label}
                  </Link>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{project.note}</p>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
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
    return `El secado en ${areaName} es parte de la restauración por daño de agua, con nuestra empresa de restauración en Houston. Restauración por fuego y humo, el daño por tormenta en Houston y la ayuda con el reclamo son el mismo trabajo, desde nuestra oficina en el oeste de Houston (77082). También está la restauración en Houston. Somos una empresa familiar y servimos a Houston desde 1993.`;
  }
  return `Drying in ${areaName} is part of our water damage restoration, scheduled by our restoration company in Houston. Fire and smoke restoration, Houston storm damage, and insurance claims help are the same restoration work, from our office in west Houston (77082). See also Houston restoration services. Elite Restorations is family-owned and has been serving Houston since 1993.`;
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
          <Link href={links[0].href} className={linkClass}>
            {links[0].label}
          </Link>
          , con nuestra{' '}
          <Link href={links[1].href} className={linkClass}>
            {links[1].label}
          </Link>
          .{' '}
          <Link href={links[2].href} className={linkClass}>
            {links[2].label}
          </Link>
          , el{' '}
          <Link href={links[3].href} className={linkClass}>
            {links[3].label}
          </Link>{' '}
          y la{' '}
          <Link href={links[4].href} className={linkClass}>
            {links[4].label}
          </Link>{' '}
          son el mismo trabajo, desde nuestra oficina en el oeste de Houston (77082). También está la{' '}
          <Link href={links[5].href} className={linkClass}>
            {links[5].label}
          </Link>
          . Somos una empresa familiar y servimos a Houston desde 1993.
        </>
      ) : (
        <>
          Drying in {areaName} is part of our{' '}
          <Link href={links[0].href} className={linkClass}>
            {links[0].label}
          </Link>
          , scheduled by our{' '}
          <Link href={links[1].href} className={linkClass}>
            {links[1].label}
          </Link>
          .{' '}
          <Link href={links[2].href} className={linkClass}>
            {links[2].label}
          </Link>
          ,{' '}
          <Link href={links[3].href} className={linkClass}>
            {links[3].label}
          </Link>
          , and{' '}
          <Link href={links[4].href} className={linkClass}>
            {links[4].label}
          </Link>{' '}
          are the same restoration work, from our office in west Houston (77082). See also{' '}
          <Link href={links[5].href} className={linkClass}>
            {links[5].label}
          </Link>
          . Elite Restorations is family-owned and has been serving Houston since 1993.
        </>
      )}
    </p>
  );
}
