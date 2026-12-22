import {
  areaOverviewSlugs,
  costGuideSlugs,
  houstonPostSlugs,
  legacyArticleSlugs,
  neighborhoodSlugs,
  serviceAreaSlugs,
  waterCauseSlugs,
} from './locale-paths';
import { serviceNav } from './service-nav';

/**
 * Permanent redirects for URLs that used to 404 after the WordPress site
 * and the early Next routes moved.
 *
 * Sources, checked against the live route list so none of them overwrite a
 * page that exists today:
 * - Wayback Machine HTML paths on eliterestorations.com
 * - Search Console pages that are not live routes
 * - The old `/services/:slug` move (already redirected) plus the Spanish twin
 * - Area and city URLs that omit the current `-tx` suffix, including the
 *   neighborhood hubs (`/the-heights` → `/the-heights-tx`, and the same in
 *   Spanish and under `/services`)
 *
 * Trailing-slash copies are separate rules so a slash URL reaches the final
 * page in one hop, ahead of the generic slash strip in next.config.ts.
 * Next.js `permanent: true` is the permanent redirect this site already uses.
 */

export type PermanentRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

/** City service pages exist for these slugs. Kept in sync with services.ts. */
export const cityIndexedRedirectSlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'backsplash',
  'countertops',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'carpentry',
  'tile-fireplaces',
  'roofing',
  'roof-replacement',
  'roofing-emergency-tarp-repair',
  'siding',
  'patios-decks',
  'water-damage-restoration',
  'insurance-claims',
  'painting-drywall-repair',
] as const;

export function assertCityIndexedRedirectSlugs(slugs: ReadonlySet<string>) {
  if (
    slugs.size !== cityIndexedRedirectSlugs.length ||
    cityIndexedRedirectSlugs.some((slug) => !slugs.has(slug))
  ) {
    throw new Error('City service redirects are out of date with cityIndexedServiceSlugs.');
  }
}

const SOURCE_LIMIT = 4096;
/**
 * Next compiles each source to a regex and rejects anything whose regex is
 * longer than 4096. The compiled form is a little longer than the source,
 * so chunks stay under this tighter budget.
 */
const SOURCE_BUDGET = 4000;

/**
 * English legacy paths from Wayback and Search Console.
 * Spanish, `/services`, and `/es/services` copies are added below.
 * There is no single flooring page. Wood is the first flooring service.
 */
const englishExact: ReadonlyArray<readonly [string, string]> = [
  ['/tarp-my-roof', '/roofing-emergency-tarp-repair'],
  ['/flooring', '/wood-flooring'],
  ['/flooring-installation-houston', '/wood-flooring'],
  ['/kitchens', '/kitchen-remodeling'],
  ['/bathroom', '/bathroom-remodeling'],
  ['/drywall-repair', '/painting-drywall-repair'],
  ['/fire-restoration', '/fire-damage-restoration'],
  ['/fire-restoration-houston', '/fire-damage-restoration'],
  ['/fire-damage', '/fire-damage-restoration'],
  ['/restoration-fire', '/fire-damage-restoration'],
  // A space in the source does not match the encoded request, so
  // /FIRE%20RESTORATION was falling through to a 404. The encoded form is
  // what browsers and Google request. The proxy also catches other casings.
  ['/FIRE%20RESTORATION', '/fire-damage-restoration'],
  ['/fire%20restoration', '/fire-damage-restoration'],
  // Mixed case misses the two encoded forms above, then `/services/:slug`
  // sends `/services/Fire%20Restoration` to `/Fire%20Restoration`.
  ['/Fire%20Restoration', '/fire-damage-restoration'],
  ['/water-damage-mediation', '/water-damage-restoration'],
  ['/water_damage', '/water-damage-restoration'],
  ['/countertop-installation-houston', '/countertops-houston-tx'],
  ['/commercial', '/commercial-storm-restoration'],
  ['/commercial-construction', '/commercial-storm-restoration'],
  ['/commercial-remodeling-houston', '/commercial-storm-restoration'],
  ['/outdoor-living-area', '/patios-decks'],
  ['/outdoor-living-area-2', '/patios-decks'],
  ['/about-elite-restorations', '/about'],
  ['/about-us', '/about'],
  ['/quote', '/estimate-request'],
  ['/testimonial', '/testimonials'],
  ['/references', '/testimonials'],
  ['/photogallery', '/projects'],
  ['/faq', '/resources'],
  ['/remodeling', '/services'],
  ['/remodeling-3', '/services'],
  ['/remodeling-construction', '/services'],
  ['/remodeling-services', '/services'],
  ['/remodeling-houston', '/houston-tx'],
  ['/100-discount-coupon-2', '/'],
  ['/green-energy-solution-2', '/'],
  ['/green_energy', '/'],
  ['/curabitur-ut-felis-vel-mi-finibus-post-with-cover', '/blog'],
  ['/glavrida-sit-amet-post-with-inline-images', '/blog'],
  ['/lorem-dolor-amet-post-with-inline-images', '/blog'],
  ['/lorem-ipsum-blog-post', '/blog'],
  ['/morbi-mi-neque-consectetur-ut-convallis', '/blog'],
  ['/nulla-glavrida-post-with-media-text', '/blog'],
  ['/proin-accumsan-justo-cursus-nulla-vestibulum-bibendum', '/blog'],
  ['/ut-vulputate-accumsan-lorem', '/blog'],
  ['/heights', '/the-heights-tx'],
  ['/heights-tx', '/the-heights-tx'],
  ['/theheights', '/the-heights-tx'],
  ['/west-u', '/west-university-tx'],
  ['/west-u-tx', '/west-university-tx'],
  ['/westuniversity', '/west-university-tx'],
  ['/west-university-place', '/west-university-tx'],
  ['/west-university-place-tx', '/west-university-tx'],
  ['/riveroaks', '/river-oaks-tx'],
  ['/riveroaks-tx', '/river-oaks-tx'],
  ['/springbranch', '/spring-branch-tx'],
  ['/springbranch-tx', '/spring-branch-tx'],
  ['/cincoranch', '/cinco-ranch-tx'],
  ['/cincoranch-tx', '/cinco-ranch-tx'],
  // Service areas that have city pages and no `/{area}-tx` hub. The bare
  // name and the `-tx` hub both 404 today, including `/clear-lake-tx`.
  // Bathroom remodeling is the remodel-first city page for that place.
  ['/galleria-area', '/bathroom-remodeling-galleria-area-tx'],
  ['/galleria-area-tx', '/bathroom-remodeling-galleria-area-tx'],
  ['/medical-center', '/bathroom-remodeling-medical-center-tx'],
  ['/medical-center-tx', '/bathroom-remodeling-medical-center-tx'],
  ['/bunker-hill', '/bathroom-remodeling-bunker-hill-tx'],
  ['/bunker-hill-tx', '/bathroom-remodeling-bunker-hill-tx'],
  ['/piney-point', '/bathroom-remodeling-piney-point-tx'],
  ['/piney-point-tx', '/bathroom-remodeling-piney-point-tx'],
  ['/hunters-creek', '/bathroom-remodeling-hunters-creek-tx'],
  ['/hunters-creek-tx', '/bathroom-remodeling-hunters-creek-tx'],
  ['/bear-creek', '/bathroom-remodeling-bear-creek-tx'],
  ['/bear-creek-tx', '/bathroom-remodeling-bear-creek-tx'],
  ['/stafford', '/bathroom-remodeling-stafford-tx'],
  ['/stafford-tx', '/bathroom-remodeling-stafford-tx'],
  ['/clear-lake', '/bathroom-remodeling-clear-lake-tx'],
  ['/clear-lake-tx', '/bathroom-remodeling-clear-lake-tx'],
  ['/baytown', '/bathroom-remodeling-baytown-tx'],
  ['/baytown-tx', '/bathroom-remodeling-baytown-tx'],
  ['/galveston', '/bathroom-remodeling-galveston-tx'],
  ['/galveston-tx', '/bathroom-remodeling-galveston-tx'],
  ['/texas-city', '/bathroom-remodeling-texas-city-tx'],
  ['/texas-city-tx', '/bathroom-remodeling-texas-city-tx'],
  ['/magnolia', '/bathroom-remodeling-magnolia-tx'],
  ['/magnolia-tx', '/bathroom-remodeling-magnolia-tx'],
  // Hail repair has no city landing. The Atascocita roofing page is the live target.
  ['/hail-damage-roof-repair-atascocita-tx', '/roofing-atascocita-tx'],
];

/**
 * Any casing of "Fire Restoration" under `/services`. Next matches redirect
 * sources case-sensitively, so `/services/Fire%20Restoration` missed the
 * encoded uppercase and lowercase rules and hopped through `/services/:slug`.
 */
const fireRestorationServiceSlug =
  '[Ff][Ii][Rr][Ee]%20[Rr][Ee][Ss][Tt][Oo][Rr][Aa][Tt][Ii][Oo][Nn]';
const fireRestorationServiceRules: PermanentRedirect[] = [
  ...both(`/services/:fireRestoration(${fireRestorationServiceSlug})`, '/fire-damage-restoration'),
  ...both(
    `/es/services/:fireRestoration(${fireRestorationServiceSlug})`,
    '/es/fire-damage-restoration',
  ),
  ...both(`/:fireRestoration(${fireRestorationServiceSlug})`, '/fire-damage-restoration'),
  ...both(`/es/:fireRestoration(${fireRestorationServiceSlug})`, '/es/fire-damage-restoration'),
];

function spanishDestination(destination: string) {
  return destination === '/' ? '/es' : `/es${destination}`;
}

function bareHubSlug(slug: string) {
  if (!slug.endsWith('-tx')) throw new Error(`Area hub slug is missing -tx: ${slug}`);
  return slug.slice(0, -3);
}

/** Area and neighborhood hubs, plus every city service URL, without `-tx`. */
const missingTxSlugs = [
  ...areaOverviewSlugs.map(bareHubSlug),
  ...neighborhoodSlugs.map(bareHubSlug),
  ...cityIndexedRedirectSlugs.flatMap((service) =>
    serviceAreaSlugs.map((area) => `${service}-${area}`),
  ),
];

const staticLivePaths = [
  '/',
  '/es',
  '/about',
  '/es/about',
  '/contact',
  '/es/contact',
  '/blog',
  '/es/blog',
  '/services',
  '/es/services',
  '/projects',
  '/es/projects',
  '/resources',
  '/es/resources',
  '/resources/homeowners',
  '/es/resources/homeowners',
  '/resources/realtors',
  '/es/resources/realtors',
  '/testimonials',
  '/es/testimonials',
  '/emergency',
  '/es/emergency',
  '/privacy',
  '/es/privacy',
  '/terms',
  '/es/terms',
  '/restoration',
  '/es/restoration',
  '/estimate-request',
  '/es/estimate-request',
  '/insurance-log',
  '/es/insurance-log',
  '/houston-storm-damage',
  '/es/houston-storm-damage',
  '/restoration-company-houston',
  '/es/restoration-company-houston',
  '/insurance-claims/companies',
  '/es/insurance-claims/companies',
  '/water-heater-flood',
  '/es/water-heater-flood',
  '/kitchen-remodel-case-study',
  '/es/kitchen-remodel-case-study',
  '/restoration-vs-remodel',
  '/es/restoration-vs-remodel',
  '/warranty',
  '/es/warranty',
  '/certainteed-roofing-houston',
  '/es/certainteed-roofing-houston',
  '/james-hardie-siding-houston',
  '/es/james-hardie-siding-houston',
  '/sherwin-williams-painting-houston',
  '/es/sherwin-williams-painting-houston',
  '/floor-and-decor-flooring-installation-houston',
  '/es/floor-and-decor-flooring-installation-houston',
  '/expo-stone-countertops-houston',
  '/es/expo-stone-countertops-houston',
  '/abc-supply-roofing-siding-houston',
  '/es/abc-supply-roofing-siding-houston',
  '/ferguson-plumbing-fixtures-installation-houston',
  '/es/ferguson-plumbing-fixtures-installation-houston',
] as const;

/** Destinations that are themselves redirects. Sending traffic there adds a hop. */
const redirectDestinations = new Set<string>([
  '/portfolio',
  '/water-restoration',
  '/countertop',
  '/siding-services',
  '/refund-policy',
  '/privacy-policy',
  '/top-5-benefits-of-remodeling-your-kitchen-in-2025',
  ...houstonPostSlugs.map((slug) => `/blog/${slug}`),
  ...legacyArticleSlugs.map((slug) => `/blog/${slug}`),
]);

function livePaths() {
  const paths = new Set<string>(staticLivePaths);
  for (const service of serviceNav) {
    paths.add(`/${service.slug}`);
    paths.add(`/es/${service.slug}`);
  }
  for (const slug of [...houstonPostSlugs, ...legacyArticleSlugs]) {
    paths.add(`/${slug}`);
    paths.add(`/es/blog/${slug}`);
  }
  for (const slug of [...costGuideSlugs, ...waterCauseSlugs, ...areaOverviewSlugs, ...neighborhoodSlugs]) {
    paths.add(`/${slug}`);
    paths.add(`/es/${slug}`);
  }
  for (const service of cityIndexedRedirectSlugs) {
    for (const area of serviceAreaSlugs) {
      const path = `/${service}-${area}-tx`;
      paths.add(path);
      paths.add(`/es${path}`);
    }
  }
  return paths;
}

function both(source: string, destination: string): PermanentRedirect[] {
  return [
    { source, destination, permanent: true },
    { source: `${source}/`, destination, permanent: true },
  ];
}

function chunkSlugs(slugs: readonly string[], wrapperLength: number) {
  const max = SOURCE_BUDGET - wrapperLength;
  const chunks: string[][] = [];
  let current: string[] = [];
  let length = 0;
  for (const slug of slugs) {
    const add = slug.length + (current.length > 0 ? 1 : 0);
    if (current.length > 0 && length + add > max) {
      chunks.push(current);
      current = [slug];
      length = slug.length;
    } else {
      current.push(slug);
      length += add;
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

type MissingTxPrefix = '' | '/es' | '/services' | '/es/services';

function missingTxDestination(prefix: MissingTxPrefix) {
  if (prefix === '/es' || prefix === '/es/services') return '/es/:slug-tx';
  return '/:slug-tx';
}

function missingTxRules(prefix: MissingTxPrefix) {
  const param = prefix === '' ? '/:slug' : `${prefix}/:slug`;
  const wrapper = `${param}()`.length + 1;
  return chunkSlugs(missingTxSlugs, wrapper).flatMap((slugs) =>
    both(`${param}(${slugs.join('|')})`, missingTxDestination(prefix)),
  );
}

const archivePairs: ReadonlyArray<readonly [string, string]> = [
  ['/feed', '/'],
  ['/:prefix+/feed', '/'],
  ['/category/services/:rest*', '/services'],
  ['/category/testimonials/:rest*', '/testimonials'],
  ['/category/:rest*', '/blog'],
  ['/tag/:rest*', '/blog'],
  ['/page/:n(\\d+)', '/blog'],
  ['/blog/page/:n(\\d+)', '/blog'],
  ['/es/category/:rest*', '/es/blog'],
  ['/es/tag/:rest*', '/es/blog'],
  ['/es/page/:n(\\d+)', '/es/blog'],
  ['/es/blog/page/:n(\\d+)', '/es/blog'],
  ['/dt_team_category/:rest*', '/about'],
  ['/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug*', '/blog'],
  ['/es/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug*', '/es/blog'],
];

function buildLegacyRedirects() {
  const live = livePaths();
  const paths = new Map<string, string>();

  const remember = (source: string, destination: string) => {
    if (!source.startsWith('/') || source.length < 2) {
      throw new Error(`Legacy redirect source is not a path: ${source}`);
    }
    if (source.endsWith('/')) throw new Error(`Legacy redirect source has a trailing slash: ${source}`);
    if (live.has(source)) throw new Error(`Legacy redirect would override a live page: ${source}`);
    if (!live.has(destination)) {
      throw new Error(`Legacy redirect destination is not live: ${source} -> ${destination}`);
    }
    if (redirectDestinations.has(destination)) {
      throw new Error(`Legacy redirect destination is itself a redirect: ${destination}`);
    }
    if (source === destination) throw new Error(`Legacy redirect loops: ${source}`);
    const previous = paths.get(source);
    if (previous && previous !== destination) {
      throw new Error(`Legacy redirect conflict for ${source}: ${previous} vs ${destination}`);
    }
    paths.set(source, destination);
  };

  for (const [source, destination] of englishExact) {
    remember(source, destination);
    remember(`/es${source}`, spanishDestination(destination));
    remember(`/services${source}`, destination);
    remember(`/es/services${source}`, spanishDestination(destination));
  }

  const missingTx = new Set<string>();
  for (const slug of missingTxSlugs) {
    if (missingTx.has(slug)) throw new Error(`Duplicate area alias: ${slug}`);
    missingTx.add(slug);
    if (paths.has(`/${slug}`)) {
      throw new Error(`Area alias overlaps a named legacy URL: /${slug}`);
    }
    const destinations: Array<[MissingTxPrefix, string]> = [
      ['', `/${slug}-tx`],
      ['/es', `/es/${slug}-tx`],
      ['/services', `/${slug}-tx`],
      ['/es/services', `/es/${slug}-tx`],
    ];
    for (const [prefix, destination] of destinations) {
      remember(`${prefix}/${slug}`, destination);
    }
  }

  for (const destination of paths.values()) {
    if (paths.has(destination)) {
      throw new Error(`Legacy redirect chains through ${destination}`);
    }
  }

  const exactRules = [...paths.entries()]
    .filter(([source]) => !missingTx.has(source.split('/').pop() ?? ''))
    .flatMap(([source, destination]) => both(source, destination));

  const serviceMissingTx = [
    ...missingTxRules('/services'),
    ...missingTxRules('/es/services'),
  ];
  const rootMissingTx = [...missingTxRules(''), ...missingTxRules('/es')];
  const archives = archivePairs.flatMap(([source, destination]) => both(source, destination));

  const rules = [
    ...fireRestorationServiceRules,
    ...exactRules,
    ...serviceMissingTx,
    ...rootMissingTx,
    ...archives,
  ];
  const seenSources = new Set<string>();
  for (const rule of rules) {
    if (rule.source.length > SOURCE_LIMIT) {
      throw new Error(`Redirect source is longer than ${SOURCE_LIMIT}: ${rule.source.length}`);
    }
    if (seenSources.has(rule.source)) throw new Error(`Duplicate redirect source: ${rule.source}`);
    seenSources.add(rule.source);
  }

  return {
    /** Named legacy URLs and `/services` copies. Place before `/services/:slug`. */
    beforeServicesSlug: [...fireRestorationServiceRules, ...exactRules, ...serviceMissingTx],
    /** WordPress archives, feeds without a trailing segment, and date permalinks. */
    archives,
    /** `/{area}` and `/{service}-{area}` without `-tx`, in English and Spanish. */
    rootMissingTx,
    /** Finite old paths, not counting the trailing-slash twin or archive wildcards. */
    paths,
    stats: {
      rules: rules.length,
      paths: paths.size,
      archiveRules: archives.length,
    },
  };
}

export const legacyRedirects = buildLegacyRedirects();

const legacyRedirectSources = new Set(legacyRedirects.paths.keys());

/** True for a finite legacy path this module redirects. Archive wildcards are separate. */
export function isLegacyRedirectPath(pathname: string) {
  return legacyRedirectSources.has(pathname);
}
