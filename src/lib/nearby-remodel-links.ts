import { assertCopyAllowed } from '@/lib/copy-guards';
import { localLandingSlug } from '@/lib/local-paths';

export type NearbyLink = { href: string; label: string };

/**
 * West Houston communities whose kitchen, bathroom, and water-damage pages are
 * generated local landings. Houston and Copperfield are left out: those pages
 * already rank and already link back to the main service pages.
 * Order is remodeling first, then water damage.
 */
const westHoustonAreas = [
  ['Katy', 'Katy'],
  ['Cypress', 'Cypress'],
  ['Memorial', 'Memorial'],
  ['Spring Branch', 'Spring Branch'],
  ['Bellaire', 'Bellaire'],
  ['Energy Corridor', 'the Energy Corridor'],
  ['Jersey Village', 'Jersey Village'],
  ['Bear Creek', 'Bear Creek'],
] as const;

const trades = [
  ['bathroom-remodeling', 'Bathroom remodeling in', 'Remodelación de baños en'],
  ['kitchen-remodeling', 'Kitchen remodeling in', 'Remodelación de cocinas en'],
  ['water-damage-restoration', 'Water damage in', 'Daño de agua en'],
] as const;

function linksFor(
  locale: 'en' | 'es',
  areas: readonly (readonly [string, string])[],
): NearbyLink[] {
  const es = locale === 'es';
  return trades.flatMap(([service, enLabel, esLabel]) =>
    areas.map(([area, name]) => {
      const slug = localLandingSlug(service, area);
      return {
        href: es ? `/es/${slug}` : `/${slug}`,
        label: `${es ? esLabel : enLabel} ${name}`,
      };
    }),
  );
}

export function nearbyRemodelLinks(locale: 'en' | 'es'): NearbyLink[] {
  return linksFor(locale, westHoustonAreas);
}

/** Copperfield's three neighboring communities in the area profiles. */
export function copperfieldNeighborLinks(locale: 'en' | 'es'): NearbyLink[] {
  return linksFor(locale, [
    ['Energy Corridor', 'the Energy Corridor'],
    ['Jersey Village', 'Jersey Village'],
    ['Bear Creek', 'Bear Creek'],
  ]);
}

export const nearbyRemodelEn = {
  heading: 'Kitchen, bathroom, and water damage by area.',
  intro:
    'These local pages are the kitchen, the bathroom, and the water-damage work in west Houston communities other than Houston and Copperfield. Kitchen and bathroom remodeling come first. Water damage restoration follows. Visits are scheduled from our office in west Houston. Call (713) 909-0034.',
  links: nearbyRemodelLinks('en'),
};

export const copperfieldNeighborEn = {
  heading: 'Kitchens, baths, and water damage next door.',
  intro:
    'Copperfield sits next to the Energy Corridor, Jersey Village, and Bear Creek. Kitchen remodeling and bathroom remodeling come first. Water damage restoration follows. Each link is that service in that place.',
  links: copperfieldNeighborLinks('en'),
};

export const copperfieldNeighborEs = {
  heading: 'Cocinas, baños y daño de agua al lado.',
  intro:
    'Copperfield queda junto al Energy Corridor, Jersey Village y Bear Creek. La remodelación de cocinas y de baños va primero. La restauración por daño de agua sigue. Cada enlace es ese servicio en ese lugar.',
  links: copperfieldNeighborLinks('es'),
};

export const nearbyRemodelEs = {
  heading: 'Cocinas, baños y daño de agua por zona.',
  intro:
    'Estas páginas locales son la cocina, el baño y el daño de agua en comunidades del oeste de Houston distintas de Houston y Copperfield. La remodelación de cocinas y de baños va primero. La restauración por daño de agua sigue. Las visitas salen de nuestra oficina en el oeste de Houston. Llame al (713) 909-0034.',
  links: nearbyRemodelLinks('es'),
};

if (nearbyRemodelEn.links[0]?.href.includes('kitchen-remodeling')) {
  throw new Error('Nearby remodel links lead with kitchen');
}

for (const block of [nearbyRemodelEn, nearbyRemodelEs, copperfieldNeighborEn, copperfieldNeighborEs]) {
  assertCopyAllowed(
    block.heading,
    [block.heading, block.intro, ...block.links.map((link) => link.label)].join('\n'),
  );
}
