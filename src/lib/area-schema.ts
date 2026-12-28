import { getAreaPage, type AreaPage } from '@/lib/area-pages';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { parseLocalLandingSlug } from '@/lib/local-paths';
import { areaHubPlaceType } from '@/lib/place-labels';
import { absoluteUrl, businessSchemaNode } from '@/lib/seo';
import { getService } from '@/lib/services';
import { site } from '@/lib/site';

const OFFICE_POSTAL_CODE = '77082';
const FLOORING_SLUGS = [
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
] as const;

/** Remodel first, with baths and floors ahead of kitchens, then restoration and roofing. */
const SERVICE_SLUG_ORDER = [
  'bathroom-remodeling',
  ...FLOORING_SLUGS,
  'kitchen-remodeling',
  'water-damage-restoration',
  'roofing',
  'roof-replacement',
  'roofing-emergency-tarp-repair',
  'backsplash',
  'countertops',
  'carpentry',
  'tile-fireplaces',
  'siding',
  'patios-decks',
  'painting-drywall-repair',
  'insurance-claims',
] as const;

const bannedSchema =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|endorsed|official)\b|public adjuster|free estimate|281-748-0227|\bmold\b/i;

function bareSlug(slug: string) {
  return slug.endsWith('-tx') ? slug.slice(0, -3) : slug;
}

function isOfficeZip(code: string) {
  return code === OFFICE_POSTAL_CODE || code === site.address.postalCode;
}

function englishPage(page: AreaPage) {
  return getAreaPage(page.slug) ?? page;
}

/** ZIP codes written on this page, excluding the office ZIP. */
export function postalCodesMentioned(page: AreaPage) {
  const text = [
    page.title,
    page.description,
    page.lede,
    ...page.paragraphs,
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join('\n');
  const codes: string[] = [];
  const seen = new Set<string>();
  for (const match of text.matchAll(/\b(7\d{4})\b/g)) {
    const code = match[1] ?? '';
    if (!code || isOfficeZip(code) || seen.has(code)) continue;
    seen.add(code);
    codes.push(code);
  }
  return codes;
}

/**
 * ZIP codes for this area. English copy is the source when both languages
 * exist, so the Spanish page cannot publish a different service area.
 * A declared `postalCodes` list wins over codes found in the copy.
 */
export function areaPostalCodes(page: AreaPage) {
  const source = englishPage(page);
  if (source.postalCodes) {
    const office = source.postalCodes.filter((code) => isOfficeZip(code));
    if (office.length > 0) {
      throw new Error(`${source.path} lists the office ZIP as a service area`);
    }
    for (const code of source.postalCodes) {
      if (!/^7\d{4}$/.test(code)) {
        throw new Error(`${source.path} has a malformed ZIP: ${code}`);
      }
    }
    return [...source.postalCodes];
  }
  return postalCodesMentioned(source);
}

function serviceSlugFromHref(href: string) {
  const slug = href.replace(/^\/es\//, '').replace(/^\//, '');
  const landing = parseLocalLandingSlug(slug)?.serviceSlug;
  if (landing) return landing;
  // County hubs link the Houston service page instead of a city trade URL.
  return getService(slug) ? slug : undefined;
}

function serviceSlugs(page: AreaPage) {
  return page.services.map((service) => {
    const slug = serviceSlugFromHref(service.cityHref);
    if (!slug || !getService(slug)) {
      throw new Error(`${page.path} service link is not a city page: ${service.cityHref}`);
    }
    return slug;
  });
}

function serviceTypesFor(page: AreaPage) {
  const slugs = serviceSlugs(page);
  const present = new Set(slugs);
  const types: string[] = [];
  const push = (name: string) => {
    if (!types.includes(name)) types.push(name);
  };
  if (present.has('bathroom-remodeling')) push('Bathroom Remodeling');
  if (FLOORING_SLUGS.some((slug) => present.has(slug))) push('Flooring');
  if (present.has('kitchen-remodeling')) push('Kitchen Remodeling');
  for (const slug of SERVICE_SLUG_ORDER) {
    if (!present.has(slug)) continue;
    if (slug === 'kitchen-remodeling' || slug === 'bathroom-remodeling') continue;
    const service = getService(slug);
    if (!service) throw new Error(`${page.path} is missing service ${slug}`);
    push(service.name);
  }
  for (const slug of slugs) {
    const service = getService(slug);
    if (service) push(service.name);
  }
  const lead: string[] = [];
  if (present.has('bathroom-remodeling')) lead.push('Bathroom Remodeling');
  if (FLOORING_SLUGS.some((slug) => present.has(slug))) lead.push('Flooring');
  if (present.has('kitchen-remodeling')) lead.push('Kitchen Remodeling');
  for (let index = 0; index < lead.length; index += 1) {
    if (types[index] !== lead[index]) {
      throw new Error(`${page.path} serviceType is not remodel-first`);
    }
  }
  return types;
}

function placeNameFor(page: AreaPage) {
  const source = englishPage(page);
  if (bareSlug(source.slug) === 'west-university') return 'West University Place, TX';
  return source.schemaName ?? `${source.name}, Houston, TX`;
}

function localityFor(page: AreaPage, placeType: 'City' | 'AdministrativeArea' | 'Place') {
  if (placeType === 'AdministrativeArea') return 'Houston';
  const bare = bareSlug(englishPage(page).slug);
  if (bare === 'west-university') return 'West University Place';
  return englishPage(page).name;
}

function postalAddress(locality: string, postalCode?: string) {
  return {
    '@type': 'PostalAddress',
    addressLocality: locality,
    addressRegion: 'TX',
    addressCountry: 'US',
    ...(postalCode ? { postalCode } : {}),
  };
}

function areaServedFor(page: AreaPage) {
  const source = englishPage(page);
  const placeType = areaHubPlaceType(source.slug);
  const placeId = `${absoluteUrl(source.path)}#place`;
  const placeName = placeNameFor(page);
  const locality = localityFor(page, placeType);
  const place: Record<string, unknown> = {
    '@type': placeType,
    '@id': placeId,
    name: placeName,
  };
  if (placeType === 'AdministrativeArea') {
    place.containedInPlace = {
      '@type': 'City',
      name: 'Houston, TX',
      address: postalAddress('Houston'),
    };
  }
  const zips = areaPostalCodes(page).map((postalCode) => ({
    '@type': 'Place',
    '@id': `${absoluteUrl(source.path)}#zip-${postalCode}`,
    name: `${source.name} ${postalCode}`,
    address: postalAddress(locality, postalCode),
    containedInPlace: { '@id': placeId },
  }));
  return zips.length > 0 ? [place, ...zips] : place;
}

/** @ids on entities. A `{ "@id" }` reference is a link, not a second entity. */
function definedIds(value: unknown, found: string[]) {
  if (Array.isArray(value)) {
    for (const item of value) definedIds(item, found);
    return;
  }
  if (!value || typeof value !== 'object') return;
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  const reference = keys.length === 1 && keys[0] === '@id';
  if (!reference && typeof record['@id'] === 'string') found.push(record['@id']);
  for (const [key, child] of Object.entries(record)) {
    if (key === '@id') continue;
    definedIds(child, found);
  }
}

function assertNoEmpty(value: unknown, label: string) {
  if (value === null || value === undefined) throw new Error(`${label} has an empty field`);
  if (typeof value === 'string' && value.trim() === '') throw new Error(`${label} has an empty field`);
  if (Array.isArray(value)) {
    if (value.length === 0) throw new Error(`${label} has an empty list`);
    value.forEach((item, index) => assertNoEmpty(item, `${label}[${index}]`));
    return;
  }
  if (typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assertNoEmpty(child, `${label}.${key}`);
    }
  }
}

function graphNodes(data: Record<string, unknown>) {
  const graph = data['@graph'];
  if (!Array.isArray(graph)) return undefined;
  return graph.filter((node): node is Record<string, unknown> => Boolean(node) && typeof node === 'object');
}

function nodeType(node: Record<string, unknown>) {
  return node['@type'];
}

function assertGraph(page: AreaPage, data: Record<string, unknown>) {
  assertNoEmpty(data, page.path);
  const json = JSON.stringify(data);
  if (bannedSchema.test(json)) {
    throw new Error(`${page.path} schema uses a banned phrase`);
  }
  assertCopyAllowed(page.path, json);
  const graph = graphNodes(data);
  if (!graph) throw new Error(`${page.path} schema is missing @graph`);
  const ids: string[] = [];
  definedIds(data, ids);
  if (new Set(ids).size !== ids.length) {
    throw new Error(`${page.path} schema repeats an @id`);
  }
  for (const id of ids) {
    if (!id.startsWith(`${site.url}/`)) throw new Error(`${page.path} has a bad @id`);
  }
  const businessId = businessSchemaNode()['@id'];
  if (ids.includes(businessId)) {
    throw new Error(`${page.path} redefines the sitewide business`);
  }
  const service = graph.find((node) => nodeType(node) === 'Service');
  const webPage = graph.find((node) => nodeType(node) === 'WebPage');
  const provider = service?.provider;
  const publisher = webPage?.publisher;
  const providerId =
    provider && typeof provider === 'object' ? (provider as Record<string, unknown>)['@id'] : undefined;
  const publisherId =
    publisher && typeof publisher === 'object' ? (publisher as Record<string, unknown>)['@id'] : undefined;
  if (providerId !== businessId || publisherId !== businessId) {
    throw new Error(`${page.path} is not linked to the sitewide business`);
  }
  const served = JSON.stringify(service?.areaServed);
  if (
    typeof served !== 'string' ||
    served.includes(OFFICE_POSTAL_CODE) ||
    served.includes(site.address.postalCode)
  ) {
    throw new Error(`${page.path} markets the office ZIP`);
  }
}

/**
 * JSON-LD for an English or Spanish area hub. New hubs use the same builder.
 * The business entity stays the sitewide `#business` node from the layout,
 * so this graph links to that `@id` instead of declaring it a second time.
 */
export function areaPageJsonLd(page: AreaPage, locale: 'en' | 'es' = 'en') {
  const source = englishPage(page);
  const placeName = placeNameFor(page);
  const pageUrl = absoluteUrl(page.path);
  const serviceName =
    locale === 'es'
      ? `Remodelación y restauración en ${placeName}`
      : `Remodeling and restoration in ${placeName}`;
  const businessId = businessSchemaNode()['@id'];
  const service = {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: serviceName,
    serviceType: serviceTypesFor(page),
    description: page.description,
    url: pageUrl,
    inLanguage: locale === 'es' ? 'es-US' : 'en-US',
    areaServed: areaServedFor(page),
    provider: { '@id': businessId },
  };
  const webPage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: serviceName,
    description: page.description,
    inLanguage: locale === 'es' ? 'es-US' : 'en-US',
    about: { '@id': `${absoluteUrl(source.path)}#place` },
    mainEntity: { '@id': service['@id'] },
    publisher: { '@id': businessId },
  };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [service, webPage],
  } as Record<string, unknown>;
  assertGraph(page, data);
  return data;
}
