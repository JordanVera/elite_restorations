/**
 * Slug, name, and group only. Header, footer, and mobile nav use this
 * instead of the full service catalog so page copy stays on the server.
 * `services.ts` checks that this list matches the catalog at build time.
 */

export type ServiceGroup =
  | 'Interiors'
  | 'Plumbing'
  | 'Floors'
  | 'Roof & exterior'
  | 'Recovery';

/**
 * Group order for grouped lists such as the restoration company page.
 * The header, footer, mobile menu, and services index are flat lists and do not use this.
 */
export const serviceGroups: ServiceGroup[] = [
  'Recovery',
  'Floors',
  'Interiors',
  'Plumbing',
  'Roof & exterior',
];

/**
 * Standing order for compareServiceOrder (city lists, related services, grouped lists).
 * Header, footer, and mobile menus use the services-page order instead.
 * There is no single flooring page. The four flooring services are that slot.
 * Everything else keeps its catalog order after these.
 */
export const leadServiceSlugs = [
  'water-damage-restoration',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'kitchen-remodeling',
] as const;

export type ServiceNavItem = {
  slug: string;
  name: string;
  group: ServiceGroup;
};

export const serviceNav: ServiceNavItem[] = [
  { slug: "kitchen-remodeling", name: "Kitchen Remodeling", group: "Interiors" },
  { slug: "bathroom-remodeling", name: "Bathroom Remodeling", group: "Interiors" },
  { slug: "entire-home-repipe", name: "Entire Home Re-pipe", group: "Plumbing" },
  { slug: "sewer-drain-line-replacement", name: "Sewer Drain Line Replacement", group: "Plumbing" },
  { slug: "backsplash", name: "Backsplash", group: "Interiors" },
  { slug: "countertops", name: "Countertops", group: "Interiors" },
  { slug: "wood-flooring", name: "Wood Flooring", group: "Floors" },
  { slug: "tile-flooring", name: "Tile Flooring", group: "Floors" },
  { slug: "vinyl-flooring", name: "Vinyl Flooring", group: "Floors" },
  { slug: "laminate-flooring", name: "Laminate Flooring", group: "Floors" },
  { slug: "carpentry", name: "Carpentry", group: "Interiors" },
  { slug: "tile-fireplaces", name: "Tile Fireplaces", group: "Interiors" },
  { slug: "roofing", name: "Roofing", group: "Roof & exterior" },
  { slug: "roof-replacement", name: "Roof Replacement", group: "Roof & exterior" },
  { slug: "roofing-emergency-tarp-repair", name: "Emergency Roof Tarping & Repair", group: "Roof & exterior" },
  { slug: "siding", name: "Siding", group: "Roof & exterior" },
  { slug: "patios-decks", name: "Patios & Decks", group: "Roof & exterior" },
  { slug: "water-damage-restoration", name: "Water Damage Restoration", group: "Recovery" },
  { slug: "insurance-claims", name: "Insurance Claims Help", group: "Recovery" },
  { slug: "painting-drywall-repair", name: "Painting & Drywall Repair", group: "Recovery" },
  { slug: "emergency-board-up", name: "Emergency Board-Up", group: "Recovery" },
  { slug: "fence-installation-repair", name: "Fence Installation & Repair", group: "Roof & exterior" },
  { slug: "gutters", name: "Gutters", group: "Roof & exterior" },
  { slug: "patios", name: "Patios", group: "Roof & exterior" },
  { slug: "gazebos", name: "Gazebos", group: "Roof & exterior" },
  { slug: "decks", name: "Decks", group: "Roof & exterior" },
  { slug: "commercial-storm-restoration", name: "Commercial & Multifamily Storm Restoration", group: "Recovery" },
  { slug: "fire-damage-restoration", name: "Fire Damage Restoration", group: "Recovery" },
  { slug: "hail-damage-roof-repair", name: "Hail Damage Roof Repair", group: "Roof & exterior" },
];

const navSlugs = new Set(serviceNav.map((service) => service.slug));
const catalogIndex = new Map(serviceNav.map((service, index) => [service.slug, index]));
const leadIndex = new Map<string, number>(
  leadServiceSlugs.map((slug, index) => [slug, index]),
);

/** Lower sorts first. Lead services, then the original catalog. */
export function serviceDisplayRank(slug: string) {
  const lead = leadIndex.get(slug);
  if (lead !== undefined) return lead;
  const catalog = catalogIndex.get(slug);
  return leadServiceSlugs.length + (catalog ?? 1000);
}

export function compareServiceOrder(a: string, b: string) {
  return serviceDisplayRank(a) - serviceDisplayRank(b);
}

/**
 * Homepage grid only. City lists and related services keep compareServiceOrder.
 * The services index and the header, footer, and mobile menus use compareServicesPageOrder.
 * Kitchen, bathroom, and flooring lead. Water damage and the other
 * restoration, storm, and roofing work follow. Everything else keeps display order.
 */
const homeServiceSlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'water-damage-restoration',
  'roofing',
  'roof-replacement',
  'roofing-emergency-tarp-repair',
  'hail-damage-roof-repair',
  'insurance-claims',
  'emergency-board-up',
  'fire-damage-restoration',
  'commercial-storm-restoration',
] as const;

const homeServiceIndex = new Map<string, number>(
  homeServiceSlugs.map((slug, index) => [slug, index]),
);

export function compareHomeServiceOrder(a: string, b: string) {
  const ar = homeServiceIndex.get(a);
  const br = homeServiceIndex.get(b);
  const aRank = ar === undefined ? homeServiceSlugs.length + serviceDisplayRank(a) : ar;
  const bRank = br === undefined ? homeServiceSlugs.length + serviceDisplayRank(b) : br;
  return aRank - bRank;
}

/**
 * Services index and the header, footer, and mobile menus.
 * Same sequence as the homepage core links, then every
 * other trade in the standing catalog order.
 */
const servicesPageLeadSlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'water-damage-restoration',
  'roofing',
  'insurance-claims',
  'commercial-storm-restoration',
] as const;

const servicesPageLeadIndex = new Map<string, number>(
  servicesPageLeadSlugs.map((slug, index) => [slug, index]),
);

export function compareServicesPageOrder(a: string, b: string) {
  const ar = servicesPageLeadIndex.get(a);
  const br = servicesPageLeadIndex.get(b);
  const aRank = ar === undefined ? servicesPageLeadSlugs.length + serviceDisplayRank(a) : ar;
  const bRank = br === undefined ? servicesPageLeadSlugs.length + serviceDisplayRank(b) : br;
  return aRank - bRank;
}

/** Header dropdown, footer services column, and mobile services list. */
export function orderedServiceNav() {
  return [...serviceNav].sort((a, b) => compareServicesPageOrder(a.slug, b.slug));
}

const flooringSlugs = new Set([
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
]);

const waterTopic =
  /water|flood|leak|pipe|burst|freeze|slab-moisture|agua|inund|fuga|tuber|helad|congel/i;
const bathTopic = /bath|bañ/i;
const floorTopic = /floor|piso|laminate|vinyl|duela/i;
const kitchenTopic = /kitchen|cocina/i;

/**
 * Blog and project index ordering. 0 water, 1 bathroom, 2 flooring, 3 kitchen, 4 the rest.
 * Matched on the service field, slug, and title. Not on the article body.
 */
export function contentLeadBucket(item: { slug: string; title: string; service?: string }) {
  const service = item.service ?? '';
  if (service === 'water-damage-restoration') return 0;
  if (service === 'bathroom-remodeling') return 1;
  if (flooringSlugs.has(service)) return 2;
  if (service === 'kitchen-remodeling') return 3;
  const label = `${item.slug} ${item.title}`;
  if (waterTopic.test(label)) return 0;
  if (bathTopic.test(label)) return 1;
  if (floorTopic.test(label)) return 2;
  if (kitchenTopic.test(label)) return 3;
  return 4;
}

export function servicesInGroup(group: ServiceGroup) {
  return serviceNav
    .filter((service) => service.group === group)
    .sort((a, b) => compareServiceOrder(a.slug, b.slug));
}

export function isServicePagePath(pathname: string) {
  const slug = pathname.replace(/^\//, '').split('/')[0] ?? '';
  return slug.length > 0 && navSlugs.has(slug);
}
