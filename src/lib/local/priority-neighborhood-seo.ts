import { assertCopyAllowed } from '@/lib/copy-guards';
import { documentTitle, titleFits } from '@/lib/seo';

export const priorityNeighborhoodSlugs = [
  'memorial',
  'river-oaks',
  'west-university',
  'bellaire',
] as const;

export type PriorityNeighborhoodSlug = (typeof priorityNeighborhoodSlugs)[number];

export const priorityRemodelServiceSlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
] as const;

export type PriorityRemodelServiceSlug = (typeof priorityRemodelServiceSlugs)[number];

type Meta = { title: string; description: string };

const neighborhoodName: Record<PriorityNeighborhoodSlug, string> = {
  memorial: 'Memorial',
  'river-oaks': 'River Oaks',
  'west-university': 'West University',
  bellaire: 'Bellaire',
};

/**
 * Click-through titles for Memorial, West University, and Bellaire remodel pages.
 * River Oaks titles stay in river-oaks-seo.ts. Leads stay within 39 characters
 * so "| Elite Restorations" fits in 60. Descriptions stay within 155 characters.
 */
export const priorityNeighborhoodMetaEn: Record<
  Exclude<PriorityNeighborhoodSlug, 'river-oaks'>,
  Record<PriorityRemodelServiceSlug, Meta>
> = {
  memorial: {
    'kitchen-remodeling': {
      title: 'Memorial Kitchen Remodel & Renovation',
      description:
        'Memorial kitchen renovation and cabinet replacement in TX: cabinets, counters, and a layout drawn with the dining room. Call (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'Memorial Bathroom Remodeling',
      description:
        'Memorial bathroom remodeling in TX: showers, tubs, and vanities, waterproofed before tile. Family-owned since 1993. Call (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'Memorial Wood Flooring',
      description:
        'Memorial wood flooring in TX: hardwood installation, sanding, and refinishing on a checked slab. Family-owned since 1993. Call (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'Memorial Tile Flooring',
      description:
        'Memorial tile flooring in TX for kitchens and baths, set on a flat slab after a straight-edge check. Family-owned since 1993. Call (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'Memorial Vinyl Flooring',
      description:
        'Memorial vinyl flooring in TX: plank or tile on a flat, dry floor that carpet used to hide. Family-owned since 1993. Call (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'Memorial Laminate Flooring',
      description:
        'Memorial laminate flooring in TX for dry rooms, including a matched repair at a doorway on a large first floor. Since 1993. Call (713) 909-0034.',
    },
  },
  'west-university': {
    'kitchen-remodeling': {
      title: 'West University Kitchen Remodeling',
      description:
        'West University kitchen remodeling in TX on tight lots: cabinets scribed to plaster and a measured walkway. Since 1993. Call (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'West University Bathroom Remodeling',
      description:
        'West University bathroom remodeling in TX: compact showers, waterproofing, and glass ordered from the curb. Since 1993. Call (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'West University Wood Flooring',
      description:
        'West University wood flooring in TX: sand original boards or replace soft spots over a pier. Family-owned since 1993. Call (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'West University Tile Flooring',
      description:
        'West University tile flooring in TX for wet rooms, set on a stiff, flat base after the floor is checked. Since 1993. Call (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'West University Vinyl Flooring',
      description:
        'West University vinyl flooring in TX on a dry, even floor, including the joint at a later addition. Family-owned since 1993. Call (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'West University Laminate Flooring',
      description:
        'West University laminate flooring in TX for dry rooms, after every hump a rug used to cover is checked. Since 1993. Call (713) 909-0034.',
    },
  },
  bellaire: {
    'kitchen-remodeling': {
      title: 'Bellaire Kitchen Remodeling',
      description:
        'Bellaire kitchen remodeling in TX for ranches and rebuilds: walls, drains, and cabinets measured on this lot. Since 1993. Call (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'Bellaire Bathroom Remodeling',
      description:
        'Bellaire bathroom remodeling in TX: hall baths and primary baths, waterproofed before the tile you see. Since 1993. Call (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'Bellaire Wood Flooring',
      description:
        'Bellaire wood flooring in TX: original hardwood over a crawl space, sanded only when the boards still have thickness. Call (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'Bellaire Tile Flooring',
      description:
        'Bellaire tile flooring in TX for baths and kitchens, set after the ranch floor or the rebuild slab is checked. Since 1993. Call (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'Bellaire Vinyl Flooring',
      description:
        'Bellaire vinyl flooring in TX on a flat, dry floor, including a ridge that carpet hid on a small lot. Family-owned since 1993. Call (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'Bellaire Laminate Flooring',
      description:
        'Bellaire laminate flooring in TX for dry rooms, with the doorway height settled before the planks go down. Since 1993. Call (713) 909-0034.',
    },
  },
};

export const priorityNeighborhoodMetaEs: Record<
  Exclude<PriorityNeighborhoodSlug, 'river-oaks'>,
  Record<PriorityRemodelServiceSlug, Meta>
> = {
  memorial: {
    'kitchen-remodeling': {
      title: 'Memorial: remodelación de cocinas',
      description:
        'Memorial: remodelación de cocinas en TX, con gabinetes, cubiertas y un plano junto al comedor. Empresa familiar desde 1993. Llame al (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'Memorial: remodelación de baños',
      description:
        'Memorial: remodelación de baños en TX, con regaderas, tinas y lavabos, e impermeabilización antes de la loseta. Llame al (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'Memorial: pisos de madera',
      description:
        'Memorial: pisos de madera en TX, con instalación, lijado o restauración sobre una losa revisada. Empresa familiar desde 1993. Llame al (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'Memorial: pisos de loseta',
      description:
        'Memorial: pisos de loseta en TX para cocinas y baños, sobre una losa pareja después de pasar la regla. Desde 1993. Llame al (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'Memorial: pisos de vinil',
      description:
        'Memorial: pisos de vinil en TX, en duela o loseta, sobre un piso seco y parejo que la alfombra tapaba. Desde 1993. Llame al (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'Memorial: pisos laminados',
      description:
        'Memorial: pisos laminados en TX para cuartos secos, incluido un arreglo igualado en una puerta. Empresa familiar desde 1993. Llame al (713) 909-0034.',
    },
  },
  'west-university': {
    'kitchen-remodeling': {
      title: 'West University: cocinas',
      description:
        'West University: remodelación de cocinas en TX, en lotes cortos, con gabinetes ajustados al yeso y un paso medido. Llame al (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'West University: baños',
      description:
        'West University: remodelación de baños en TX, con regaderas compactas, impermeabilización y vidrio pedido a la banqueta. Llame al (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'West University: pisos de madera',
      description:
        'West University: pisos de madera en TX, con lijado de duela original o cambio de tablas blandas sobre un pilar. Llame al (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'West University: pisos de loseta',
      description:
        'West University: pisos de loseta en TX para cuartos húmedos, sobre una base rígida y pareja después de revisar el piso. Llame al (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'West University: pisos de vinil',
      description:
        'West University: pisos de vinil en TX, sobre un piso seco y parejo, incluido el encuentro con una adición posterior. Llame al (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'West University: pisos laminados',
      description:
        'West University: pisos laminados en TX para cuartos secos, después de revisar cada joroba que una alfombra tapaba. Llame al (713) 909-0034.',
    },
  },
  bellaire: {
    'kitchen-remodeling': {
      title: 'Bellaire: remodelación de cocinas',
      description:
        'Bellaire: remodelación de cocinas en TX, en ranchos y reconstrucciones, con muros, drenajes y gabinetes medidos en el lote. Llame al (713) 909-0034.',
    },
    'bathroom-remodeling': {
      title: 'Bellaire: remodelación de baños',
      description:
        'Bellaire: remodelación de baños en TX, de pasillo o principales, con impermeabilización antes de la loseta que se ve. Llame al (713) 909-0034.',
    },
    'wood-flooring': {
      title: 'Bellaire: pisos de madera',
      description:
        'Bellaire: pisos de madera en TX, duela original sobre un hueco, lijada solo cuando las tablas todavía tienen espesor. Llame al (713) 909-0034.',
    },
    'tile-flooring': {
      title: 'Bellaire: pisos de loseta',
      description:
        'Bellaire: pisos de loseta en TX para baños y cocinas, después de revisar el piso del rancho o la losa de la reconstrucción. Llame al (713) 909-0034.',
    },
    'vinyl-flooring': {
      title: 'Bellaire: pisos de vinil',
      description:
        'Bellaire: pisos de vinil en TX, sobre un piso seco y parejo, incluido un lomo que la alfombra tapaba en un lote corto. Llame al (713) 909-0034.',
    },
    'laminate-flooring': {
      title: 'Bellaire: pisos laminados',
      description:
        'Bellaire: pisos laminados en TX para cuartos secos, con la altura de la puerta resuelta antes de poner las tablas. Llame al (713) 909-0034.',
    },
  },
};

const blocked =
  /77082|281[-.\s]?748[-.\s]?0227|free estimate|estimado gratis|\bmold\b|\bmoho\b|\bcertified\b|\bauthorized\b|\bpreferred\b|\bpartner\b|\bdealer\b|\bguarantee\b|\bendorsed\b|\bofficial\b/i;

function assertMeta(
  locale: 'en' | 'es',
  area: Exclude<PriorityNeighborhoodSlug, 'river-oaks'>,
  slug: PriorityRemodelServiceSlug,
  meta: Meta,
) {
  const name = neighborhoodName[area];
  const label = `${locale === 'es' ? 'es/' : ''}${area}/${slug}`;
  if (!meta.title.startsWith(name) && !meta.title.startsWith(`${name}:`)) {
    throw new Error(`${label} title does not lead with ${name}: ${meta.title}`);
  }
  if (!titleFits(meta.title)) {
    throw new Error(`${label} title does not fit (${documentTitle(meta.title).length}): ${meta.title}`);
  }
  if (meta.description.length < 135 || meta.description.length > 155) {
    throw new Error(`${label} description is ${meta.description.length}: ${meta.description}`);
  }
  if (!meta.description.includes(name)) {
    throw new Error(`${label} description is missing ${name}`);
  }
  const phone = locale === 'es' ? 'Llame al (713) 909-0034.' : 'Call (713) 909-0034.';
  if (!meta.description.endsWith(phone)) {
    throw new Error(`${label} description is missing the phone line`);
  }
  const blob = `${meta.title}\n${meta.description}`;
  if (blocked.test(blob)) throw new Error(`${label} meta uses a blocked phrase`);
  if (locale === 'en' && !/remodel|floor/i.test(blob)) {
    throw new Error(`${label} is missing a remodel or floor keyword`);
  }
  assertCopyAllowed(label, blob);
}

const enTitles = new Set<string>();
const esTitles = new Set<string>();
const enDescriptions = new Set<string>();
const esDescriptions = new Set<string>();

for (const area of ['memorial', 'west-university', 'bellaire'] as const) {
  for (const slug of priorityRemodelServiceSlugs) {
    const en = priorityNeighborhoodMetaEn[area][slug];
    const es = priorityNeighborhoodMetaEs[area][slug];
    assertMeta('en', area, slug, en);
    assertMeta('es', area, slug, es);
    if (enTitles.has(en.title)) throw new Error(`Duplicate priority title: ${en.title}`);
    if (esTitles.has(es.title)) throw new Error(`Duplicate priority Spanish title: ${es.title}`);
    if (enDescriptions.has(en.description)) {
      throw new Error(`Duplicate priority description: ${en.description}`);
    }
    if (esDescriptions.has(es.description)) {
      throw new Error(`Duplicate priority Spanish description: ${es.description}`);
    }
    enTitles.add(en.title);
    esTitles.add(es.title);
    enDescriptions.add(en.description);
    esDescriptions.add(es.description);
  }
}

export function priorityNeighborhoodMeta(
  locale: 'en' | 'es',
  areaSlug: string,
  serviceSlug: string,
): Meta | undefined {
  if (areaSlug === 'river-oaks') return undefined;
  if (areaSlug !== 'memorial' && areaSlug !== 'west-university' && areaSlug !== 'bellaire') {
    return undefined;
  }
  if (!(priorityRemodelServiceSlugs as readonly string[]).includes(serviceSlug)) return undefined;
  const table = locale === 'es' ? priorityNeighborhoodMetaEs : priorityNeighborhoodMetaEn;
  return table[areaSlug][serviceSlug as PriorityRemodelServiceSlug];
}
