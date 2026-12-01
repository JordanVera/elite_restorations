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
    heading: 'Kitchens in Houston and Copperfield.',
    paragraphs: [
      [
        'Kitchen remodeling and ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ' are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. The citywide kitchen visit is ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        '. Copperfield, the brick houses along Highway 6, has its own ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchen remodeling in Copperfield' },
        ' page and a ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        ' neighborhood page. Bathrooms in those houses are ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathroom remodeling in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        '.',
      ],
    ],
    projects: kitchenProjects,
  },
  'hub-bath': {
    heading: 'Bathrooms in Houston and Copperfield.',
    paragraphs: [
      [
        'Bathroom remodeling and ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' are scheduled from our office in west Houston (77082). Elite Restorations is family-owned and has been serving Houston since 1993. The citywide bath visit is ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathroom remodeling in Houston' },
        '. Copperfield has its own ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        ' page, next to ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchen remodeling in Copperfield' },
        ' and the ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        ' neighborhood page. The citywide kitchen page is ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        '.',
      ],
    ],
    projects: bathProjects,
  },
  'houston-kitchen': {
    heading: 'From Houston kitchens to Copperfield.',
    paragraphs: [
      [
        'This page is the Houston visit. The overview is ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ', and the bath overview is ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        '. ',
        { href: '/bathroom-remodeling-houston-tx', label: 'Bathroom remodeling in Houston' },
        ' is the citywide bath page. Copperfield sits along Highway 6 in west Houston. ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'Kitchen remodeling in Copperfield' },
        ', ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        ', and the ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        ' page describe those houses. We schedule the visit from our office in west Houston (77082). Family-owned, serving Houston since 1993.',
      ],
    ],
    projects: kitchenProjects.slice(0, 2),
  },
  'houston-bath': {
    heading: 'From Houston baths to Copperfield.',
    paragraphs: [
      [
        'This page is the Houston bath visit. The overview is ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ', and kitchens are on ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' and ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        '. Copperfield, along Highway 6, has ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        ', ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchen remodeling in Copperfield' },
        ', and a ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        ' neighborhood page. The visit is scheduled from our office in west Houston (77082). Family-owned, serving Houston since 1993.',
      ],
    ],
    projects: bathProjects.slice(0, 2),
  },
  'copperfield-kitchen': {
    heading: 'Copperfield kitchens, and the Houston pages.',
    paragraphs: [
      [
        'Copperfield kitchens were often still separate from the family room, or updated one piece at a time. This page is that visit. The overview is ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ', and the citywide page is ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        '. Baths in the same houses are ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        ', with ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ' and ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathroom remodeling in Houston' },
        ' beside it. The neighborhood write-up is ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '. Our office in west Houston (77082) schedules the work. Family-owned, serving Houston since 1993.',
      ],
    ],
    projects: kitchenProjects.slice(0, 2),
  },
  'copperfield-bath': {
    heading: 'Copperfield baths, and the Houston pages.',
    paragraphs: [
      [
        'A Copperfield bath is usually a primary bath and a hall bath. Waterproofing goes in before the new tile. This page is that visit. The overview is ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        ', and the citywide page is ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathroom remodeling in Houston' },
        '. Kitchens here are ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchen remodeling in Copperfield' },
        ', with ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' and ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        ' for the wider city. The neighborhood page is ',
        { href: '/copperfield-tx', label: 'Copperfield' },
        '. Call (713) 909-0034. Our office in west Houston (77082) is open Monday through Saturday, 8:00 AM to 6:00 PM.',
      ],
    ],
    projects: bathProjects.slice(0, 2),
  },
  'copperfield-city': {
    heading: 'Kitchens and baths in Copperfield.',
    paragraphs: [
      [
        'Kitchen work in these houses is on ',
        { href: '/kitchen-remodeling-copperfield-tx', label: 'kitchen remodeling in Copperfield' },
        ', and baths are on ',
        { href: '/bathroom-remodeling-copperfield-tx', label: 'bathroom remodeling in Copperfield' },
        '. The citywide pages are ',
        { href: '/kitchen-remodeling-houston-tx', label: 'kitchen remodeling in Houston' },
        ' and ',
        { href: '/bathroom-remodeling-houston-tx', label: 'bathroom remodeling in Houston' },
        '. The overviews are ',
        { href: '/kitchen-remodeling', label: 'kitchen remodeling' },
        ' and ',
        { href: '/bathroom-remodeling', label: 'bathroom remodeling' },
        '. Project photographs linked from those pages name a neighborhood only when that project page names one. None of them is labeled as a Copperfield street. We schedule the visit from our office in west Houston (77082). Family-owned, serving Houston since 1993.',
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

const projectIntro = 'Project pages already on the site. A neighborhood is named only when that project page names one.';

function assertClusterCopy() {
  assertCopyAllowed('project-intro', projectIntro);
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
        <p className="eyebrow text-accent-ink">Also on this site</p>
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
            <h3 className="font-display mt-12 text-3xl">Project pages already on the site.</h3>
            <p className="measure mt-4 text-muted-foreground">
              A neighborhood is named only when that project page names one.
            </p>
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
