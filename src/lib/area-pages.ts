import { getAreaHubEn } from '@/lib/area-hubs/en';
import type { AreaHubExpansion } from '@/lib/area-hubs/types';
import { hubPlainText } from '@/lib/area-hubs/types';
import { getArticle } from '@/lib/articles';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { generalAreaNotes, generalAreaSlugs, type GeneralAreaSlug } from '@/lib/general-area-notes';
import { getAreaProfile } from '@/lib/local/areas';
import { localLandingSlug, parseLocalLandingSlug } from '@/lib/local-paths';
import { composeMeta, zipListPhrase } from '@/lib/meta-fit';
import { postalPlaceLabel } from '@/lib/place-labels';
import { titleFits } from '@/lib/seo';
import { getServiceArea } from '@/lib/service-areas';
import { getService, isCityIndexedService, servicePath, services } from '@/lib/services';
import { applySlippingAreaHubSeo } from '@/lib/local/slipping-hub-seo';

/** Neighborhoods beside the office in west Houston. Slugs match `site.serviceArea`. */
export const nearOfficeSlugs = ['westchase', 'alief'] as const;

export type AreaPage = {
  slug: string;
  path: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  paragraphs: readonly string[];
  faqs: readonly { q: string; a: string }[];
  services: readonly { href: string; label: string; cityHref: string }[];
  also: readonly { href: string; label: string }[];
  /** Visible hero eyebrow. Near-office pages keep the default. */
  heroEyebrow?: string;
  /** Visible H1 lines. Near-office pages keep the default. */
  heroTitle?: readonly string[];
  /** Visible H2 above the essay. Used when a slipping hub rewrite names the rooms. */
  aboutHeading?: string;
  /** Visible H2 above the service cards. */
  servicesHeading?: string;
  /** Small label above the essay. Near-office pages use a West Houston label. */
  aboutEyebrow?: string;
  /** Schema place name. Near-office pages keep "{name}, Houston, TX". */
  schemaName?: string;
  /** Replaces the default services paragraph. */
  servicesIntro?: string;
  /** Replaces "In {name}" under each service card. */
  serviceCaption?: string;
  /** Long-form neighborhood copy, timelines, and text-only project cards. */
  hub?: AreaHubExpansion;
  /**
   * ZIP codes this hub serves. When set, schema uses this list instead of
   * codes mentioned in the copy. The office ZIP is never a service target.
   */
  postalCodes?: readonly string[];
};

/**
 * The twelve area hubs that must link the core Houston services.
 * Baths and floors lead. Kitchen is on the list and is not the first item.
 */
export const featuredAreaHubSlugs = [
  'bellaire',
  'memorial',
  'cinco-ranch',
  'the-heights',
  'spring-branch',
  'sugar-land',
  'west-university',
  'river-oaks',
  'energy-corridor',
  'katy',
  'the-woodlands',
  'pearland',
] as const;

/**
 * City-indexed services with baths and floors first, then kitchens, then
 * water damage, then the remaining trades in catalog order.
 */
export const generalAreaServiceOrder = [
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'kitchen-remodeling',
  'backsplash',
  'countertops',
  'carpentry',
  'tile-fireplaces',
  'water-damage-restoration',
  'painting-drywall-repair',
  'insurance-claims',
] as const;

const notes: Record<
  (typeof nearOfficeSlugs)[number],
  {
    lede: string;
    description: string;
    paragraphs: readonly string[];
    faqs: readonly { q: string; a: string }[];
  }
> = {
  westchase: {
    lede:
      'Visits are scheduled from our office in west Houston, in the Crestwater neighborhood near George Bush Park, a short drive west of the Westchase district. Remodeling, roofing, and restoration for Westchase are scheduled from that address.',
    description:
      'Westchase 77042, Houston, TX. Remodeling for kitchens, baths, and floors, then restoration, a short drive from our office in west Houston.',
    paragraphs: [
      'Westchase is the district of offices, townhomes, and single-family houses along Westheimer, Richmond, and the Sam Houston Tollway. It is not one floor plan. A townhome with a shared wall and a single-family house from the late 1970s can sit a few blocks apart, and the work follows the building.',
      'Most of that housing went up from the 1970s through the 1990s. On this side of Houston that usually means a concrete slab rather than a crawlspace. Kitchens and baths have often been updated once already. We look at what is there before we assume the drains, the floor, or the roof match the year on the outside.',
      'Townhome sections often have an association that reviews exterior color, fences, and sometimes a roof. Single-family streets are less uniform. A kitchen or a bath inside the house is usually outside that review. A permit, when the work needs one, is a City of Houston permit. We confirm the address.',
      'The office is not in the middle of the district. Our office in west Houston is near George Bush Park and the east side of Barker Reservoir, about 7 miles west of the Westchase core along Richmond in a straight line. The drive is Westheimer or Richmond. Traffic on the tollway changes the time, so we agree on a visit window when we talk.',
      'This side of town drains toward the reservoir and the local bayous. Heavy rain ponds on flat streets. Low ground near the reservoir pools has taken storm water in past tropical storms. Higher pads have not all seen the same water. A water-heater leak and water that rose from outside are different visits, and sometimes different insurance policies. Your insurer decides coverage. We document and, if you hire us, dry and repair.',
      'Hail and wind are the same regional weather as the rest of west Houston. Roofs here are often asphalt on one or two stories. We inspect before we say a repair will hold. South and west walls fade first when the house has siding. Yards are usually modest, so a deck or a patio is sized to the lot and sloped away from the slab.',
      'There is no separate Westchase storefront. The visit is at the property. The links below open each service as it applies in Westchase, from kitchens and baths to roofs, water damage, and the notes that go with a claim.',
    ],
    faqs: [
      {
        q: 'Is the Elite Restorations office in the Westchase district?',
        a: 'Visits are scheduled from our office in west Houston, in Crestwater near George Bush Park. That is a short drive west of the Westchase core along Richmond and Westheimer, about 7 miles in a straight line. Westchase work is scheduled from that address. There is not a second storefront in the district.',
      },
      {
        q: 'What kind of houses are common in Westchase?',
        a: 'Townhomes and single-family houses, many built from the 1970s through the 1990s, usually on concrete slabs. Some sections have an association that reviews exterior changes. Others do not. We ask, and we still measure the house, because a slab from that era is not always flat and the roof is not always ready for a simple repair.',
      },
      {
        q: 'Does Westchase flood?',
        a: 'Some low ground near Barker Reservoir and the bayou drainage has taken storm water in past tropical storms. Many streets only see ponding in heavy rain. We look at this house, not the district as one ground height. A water visit starts with where the water entered this house. Wind and hail are separate from rising water, and your insurer decides which policy applies.',
      },
      {
        q: 'Which services do you schedule in Westchase?',
        a: 'The same list as the rest of our Houston work: kitchens, baths, counters, backsplashes, flooring, carpentry, fireplaces, roofs, tarping, siding, decks and patios, painting and drywall, water damage, and claim documentation. Each has its own Westchase page. The work still comes from the visit.',
      },
    ],
  },
  alief: {
    lede:
      'Alief is the southwest Houston community just south of our office in west Houston. We schedule the work from our office in west Houston.',
    description:
      'Alief, Houston, TX, just south of our office in west Houston. Remodeling, roofing, and restoration.',
    paragraphs: [
      'Alief runs along Bellaire Boulevard south of the office: ranch houses and two-story homes, not a high-rise district. Most of the houses date from the 1970s through the 1990s and sit on slabs. Kitchens and baths have often been updated one piece at a time, so one room can mix decades. We look at what you want replaced.',
      'Bellaire Boulevard at Dairy Ashford is about 4 miles south of our office in west Houston in a straight line. Beechnut and Bellaire are the usual drives. There is no Alief office. The visit is at the property.',
      'Alief is part of Houston, not a separate city hall. Associations exist in some subdivisions and not in others. When a permit is required, it is typically a City of Houston permit. Interior remodeling is rarely an association review. Roofs, paint, and fences are the items an association is more likely to care about, and only where one exists.',
      'Keegans Bayou and the wider Brays Bayou drainage run through this part of southwest Houston. Heavy rain floods streets. Some low blocks have taken storm water. A supply-line leak on a slab is still the more ordinary call, and it shows up at the base of the drywall. We meter before we dry, and a wall stays open until it is dry. Humidity is why dehumidifiers are part of a dry-out here.',
      'Roofs are typically asphalt on one and two stories. South and west slopes age faster. We look at all of them before we recommend a repair. Exteriors are often brick with some siding and trim. A siding repair is matched to the faded board, not to a chip from the year the house was built. Yards are ordinary suburban lots, which makes staging easier than on a street inside the Loop, and a patio still has to slope away from the slab.',
      'Lots have driveways. That matters for a dumpster, a stone delivery, or a roof tear-off. It does not make the house square, and it does not tell us whether the slab is flat enough for new flooring. Vinyl and laminate will show a ridge that carpet hid. Wood has to acclimate in the house. Tile needs a flat substrate, and a shower is waterproofed before the finish.',
      'The service list below is everything we schedule in Alief, each linked to the page for that trade in this community. The neighborhood name does not pick the work.',
    ],
    faqs: [
      {
        q: 'How far is Alief from the office?',
        a: 'Visits are scheduled from our office in west Houston, just north of Alief. Bellaire Boulevard at Dairy Ashford is about 4 miles south in a straight line. The drive is Bellaire Boulevard or Beechnut. Work in Alief is scheduled from our office in west Houston, and traffic changes the drive time.',
      },
      {
        q: 'Are Alief houses usually pier-and-beam?',
        a: 'Usually they are slabs. The common house is a ranch or a two-story from the 1970s through the 1990s. That matters when a sink or a shower has to move, because the drain is under concrete. We confirm this house before we promise a layout. An older exception can exist. We look rather than argue from the decade.',
      },
      {
        q: 'What should a roof inspection cover in Alief?',
        a: 'All the slopes, not only the front. South and west faces age faster. Rubber collars, valleys, and metal joints fail while the main roof still looks calm from the street. We photograph the roof and say whether a repair will hold. Elite works with your insurance company as your contractor, documents the damage and gives your insurer a repair estimate. Your insurer decides coverage.',
      },
      {
        q: 'Do you only remodel kitchens in Alief?',
        a: 'No. Kitchens are one trade. Baths, flooring, carpentry, roofs, siding, decks, painting, water damage, and claim documentation are on the list below, each with an Alief page. A kitchen that was updated in pieces is a common starting point. It is not the only one.',
      },
    ],
  },
};

function hubDetail(slug: string) {
  const area = getServiceArea(slug);
  if (area) return area.clause;
  if (slug === 'fort-bend-county') {
    return 'kitchens, baths, and floors in the county cities, then water damage restoration';
  }
  throw new Error(`Missing area clause for ${slug}`);
}

function hubDescription(name: string, slug: string, current: string) {
  const profile = getAreaProfile(slug);
  const zips = zipListPhrase(current, { inWord: 'in', andWord: 'and' });
  const near = profile ? `Near ${profile.landmark}.` : '';
  const text = composeMeta(
    `${name} kitchen, bath, and floor remodeling${zips}.`,
    `for ${hubDetail(slug)}`,
    ['Water damage restoration follows.', near, 'Family-owned since 1993.', 'Since 1993.'],
    ' Call (713) 909-0034.',
  );
  if (text.includes('77082')) throw new Error(`${slug} area description markets 77082`);
  return text;
}

function buildAreaPage(areaSlug: (typeof nearOfficeSlugs)[number]): AreaPage {
  const area = getServiceArea(areaSlug);
  const note = notes[areaSlug];
  if (!area) throw new Error(`Missing service area for ${areaSlug}`);
  const title =
    areaSlug === 'westchase'
      ? 'Westchase 77042, Houston, TX'
      : postalPlaceLabel(area.name, area.slug);
  if (!titleFits(title)) throw new Error(`Area title does not fit: ${title}`);
  return {
    slug: `${area.slug}-tx`,
    path: `/${area.slug}-tx`,
    name: area.name,
    title,
    description: hubDescription(area.name, area.slug, note.description),
    lede: note.lede,
    paragraphs: note.paragraphs,
    faqs: note.faqs,
    services: services.filter((service) => isCityIndexedService(service.slug)).map((service) => ({
      href: servicePath(service.slug),
      label: service.name,
      cityHref: `/${localLandingSlug(service.slug, area.slug)}`,
    })),
    also: [
      {
        href: '/laminate-flooring',
        label: 'Laminate floor installation in Houston',
      },
      { href: '/entire-home-repipe', label: 'Entire home re-pipe in Houston' },
      { href: '/sewer-drain-line-replacement', label: 'Sewer drain line replacement in Houston' },
    ],
  };
}

const serviceLeadRank = new Map<string, number>(
  generalAreaServiceOrder.map((slug, index) => [slug, index]),
);

const coreServiceLinks = [
  { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
  { href: '/wood-flooring', label: 'Wood flooring' },
  { href: '/tile-flooring', label: 'Tile flooring' },
  { href: '/vinyl-flooring', label: 'Vinyl flooring' },
  { href: '/laminate-flooring', label: 'Laminate flooring' },
  { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
  { href: '/water-damage-restoration', label: 'Water damage restoration' },
  { href: '/fire-damage-restoration', label: 'Fire damage restoration' },
  { href: '/entire-home-repipe', label: 'Entire home re-pipe' },
  { href: '/sewer-drain-line-replacement', label: 'Sewer drain line replacement' },
] as const;

/** City hubs inside Fort Bend. The county page links here instead of inventing county trade URLs. */
const fortBendCityLinks = [
  { href: '/sugar-land-tx', label: 'Sugar Land' },
  { href: '/richmond-tx', label: 'Richmond' },
  { href: '/fulshear-tx', label: 'Fulshear' },
  { href: '/cinco-ranch-tx', label: 'Cinco Ranch' },
  { href: '/missouri-city-tx', label: 'Missouri City' },
  { href: '/rosenberg-tx', label: 'Rosenberg' },
  { href: '/sienna-tx', label: 'Sienna' },
] as const;

function orderedServiceLinks(cityHrefFor: (serviceSlug: string) => string): AreaPage['services'] {
  return services
    .filter((service) => isCityIndexedService(service.slug))
    .slice()
    .sort(
      (a, b) => (serviceLeadRank.get(a.slug) ?? 100) - (serviceLeadRank.get(b.slug) ?? 100),
    )
    .map((service) => ({
      href: servicePath(service.slug),
      label: service.name,
      cityHref: cityHrefFor(service.slug),
    }));
}

function remodelingTitle(name: string) {
  const candidates = [
    `${name} Remodeling: Kitchens, Baths, Floors`,
    `${name} Remodeling: Kitchens, Baths`,
    `${name}: Kitchens, Baths, Floors`,
    `${name} Remodeling`,
    name,
  ];
  const title = candidates.find((candidate) => titleFits(candidate));
  if (!title) throw new Error(`No remodeling title fits: ${name}`);
  return title;
}

function buildGeneralAreaPage(areaSlug: GeneralAreaSlug): AreaPage {
  const note = generalAreaNotes[areaSlug];
  if (areaSlug === 'fort-bend-county') {
    const name = 'Fort Bend County';
    return {
      slug: 'fort-bend-county-tx',
      path: '/fort-bend-county-tx',
      name,
      title: remodelingTitle(name),
      description: hubDescription(name, areaSlug, note.description),
      lede: note.lede,
      paragraphs: note.paragraphs,
      faqs: note.faqs,
      heroEyebrow: 'Service area',
      heroTitle: ['Fort Bend County remodeling', 'Kitchens, baths, and floors'],
      aboutEyebrow: 'Remodeling',
      schemaName: 'Fort Bend County, TX',
      servicesIntro:
        'These links open the Houston service pages. Kitchens, baths, and floors come first, then water damage and roofing. Fort Bend city pages are listed under them. The visit is still one address.',
      serviceCaption: 'Houston service page',
      services: orderedServiceLinks((serviceSlug) => servicePath(serviceSlug)),
      also: [...coreServiceLinks, ...fortBendCityLinks],
    };
  }
  const area = getServiceArea(areaSlug);
  if (!area) throw new Error(`Missing service area for ${areaSlug}`);
  const title = remodelingTitle(area.name);
  const hub = getAreaHubEn(areaSlug);
  return {
    slug: `${area.slug}-tx`,
    path: `/${area.slug}-tx`,
    name: area.name,
    title: hub?.title ?? title,
    description: hub?.description ?? hubDescription(area.name, area.slug, note.description),
    lede: hub?.lede ?? note.lede,
    paragraphs: hub?.intro ?? note.paragraphs,
    faqs: hub?.faqs ?? note.faqs,
    heroEyebrow: 'Service area',
    heroTitle: hub?.h1 ?? [`${area.name} remodeling`, 'Kitchens, baths, and floors'],
    aboutEyebrow: 'Remodeling',
    schemaName: postalPlaceLabel(area.name, area.slug),
    servicesIntro: hub?.servicesIntro,
    services: orderedServiceLinks((serviceSlug) => `/${localLandingSlug(serviceSlug, area.slug)}`),
    also: coreServiceLinks,
    ...(hub ? { hub } : {}),
  };
}

export const areaPages: readonly AreaPage[] = [
  ...nearOfficeSlugs.map(buildAreaPage),
  ...generalAreaSlugs.map(buildGeneralAreaPage),
].map(applySlippingAreaHubSeo);

const bySlug = new Map(areaPages.map((page) => [page.slug, page]));

export function getAreaPage(slug: string) {
  return bySlug.get(slug);
}

const generalPageSlugs = new Set(generalAreaSlugs.map((slug) => `${slug}-tx`));
const blockedAreaCopy = /77082|281-748-0227|free estimate|\bInc\.|\bmold\b/i;

for (const page of areaPages) {
  if (getService(page.slug) || getArticle(page.slug) || parseLocalLandingSlug(page.slug)) {
    throw new Error(`Area page slug collides with another route: ${page.slug}`);
  }
  if (page.description.length > 155) {
    throw new Error(`Area description too long (${page.description.length}): ${page.description}`);
  }
  if (page.faqs.length < 3) {
    throw new Error(`${page.path} needs at least 3 FAQs`);
  }
  if (!generalPageSlugs.has(page.slug)) continue;
  const blob = [
    page.title,
    page.description,
    page.lede,
    page.servicesIntro ?? '',
    page.serviceCaption ?? '',
    ...page.paragraphs,
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...page.also.map((link) => link.label),
    page.hub ? hubPlainText(page.hub) : '',
  ].join('\n');
  if (blockedAreaCopy.test(blob)) {
    throw new Error(`${page.path} includes a blocked phrase`);
  }
  if (!blob.includes('our office in west Houston')) {
    throw new Error(`${page.path} missing office line`);
  }
  for (const href of ['/kitchen-remodeling', '/bathroom-remodeling', '/wood-flooring', '/tile-flooring', '/vinyl-flooring', '/laminate-flooring']) {
    if (!page.also.some((link) => link.href === href)) {
      throw new Error(`${page.path} missing ${href}`);
    }
  }
  if (page.also.some((link) => /fire%20|fire restoration|\/fire-restoration/i.test(link.href))) {
    throw new Error(`${page.path} links the old fire URL`);
  }
  const featuredHub = new Set(featuredAreaHubSlugs.map((slug) => `${slug}-tx`));
  if (featuredHub.has(page.slug)) {
    const hrefs = page.also.map((link) => link.href);
    const at = (href: string) => hrefs.indexOf(href);
    if (hrefs[0] !== '/bathroom-remodeling' || at('/kitchen-remodeling') === 0) {
      throw new Error(`${page.path} leads with kitchen`);
    }
    const remodel = [
      '/bathroom-remodeling',
      '/wood-flooring',
      '/tile-flooring',
      '/vinyl-flooring',
      '/laminate-flooring',
      '/kitchen-remodeling',
    ];
    const recovery = [
      '/water-damage-restoration',
      '/fire-damage-restoration',
      '/entire-home-repipe',
      '/sewer-drain-line-replacement',
    ];
    for (const href of recovery) {
      if (at(href) < 0) throw new Error(`${page.path} missing ${href}`);
    }
    const firstRecovery = Math.min(...recovery.map((href) => at(href)));
    for (const href of remodel) {
      if (at(href) > firstRecovery) throw new Error(`${page.path} puts ${href} after restoration`);
    }
    const leadCard = page.services[0]?.cityHref ?? '';
    if (!leadCard.includes('bathroom-remodeling')) {
      throw new Error(`${page.path} service cards lead with ${leadCard}`);
    }
  }
  if (page.slug === 'fort-bend-county-tx') {
    const invented = [...page.services.map((link) => link.cityHref), ...page.also.map((link) => link.href)].filter(
      (href) => href.includes('fort-bend-county'),
    );
    if (invented.length > 0) {
      throw new Error(`${page.path} invented a county trade URL: ${invented.join(', ')}`);
    }
    for (const city of fortBendCityLinks) {
      if (!page.also.some((link) => link.href === city.href)) {
        throw new Error(`${page.path} missing ${city.href}`);
      }
    }
  }
  assertCopyAllowed(page.path, blob);
}
