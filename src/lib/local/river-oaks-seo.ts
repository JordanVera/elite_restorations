import { assertCopyAllowed } from '@/lib/copy-guards';
import { composeMeta } from '@/lib/meta-fit';
import { documentTitle, titleFits } from '@/lib/seo';

/** City-indexed trades. Order matches the River Oaks hub: remodel, then recovery. */
export const riverOaksServiceSlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'backsplash',
  'countertops',
  'carpentry',
  'tile-fireplaces',
  'painting-drywall-repair',
  'patios-decks',
  'water-damage-restoration',
  'roofing',
  'roof-replacement',
  'roofing-emergency-tarp-repair',
  'siding',
  'insurance-claims',
] as const;

export type RiverOaksServiceSlug = (typeof riverOaksServiceSlugs)[number];

export const riverOaksHub = {
  en: { href: '/river-oaks-tx', label: 'River Oaks remodeling' },
  es: { href: '/es/river-oaks-tx', label: 'Remodelación en River Oaks' },
} as const;

/** In-body sentence. The link is the live area hub, not this trade URL. */
export const riverOaksHubNote = {
  en: {
    before: 'Kitchens, baths, and floors in this neighborhood are listed together on the ',
    after: ' page.',
  },
  es: {
    before: 'Cocinas, baños y pisos de este vecindario están reunidos en la página de ',
    after: '.',
  },
} as const;

type Meta = { title: string; description: string };

/**
 * Title leads stay within 38 characters so "| Elite Restorations" fits in 60.
 * Descriptions stay within 155 characters and lead with River Oaks.
 */
export const riverOaksMetaEn: Record<RiverOaksServiceSlug, Meta> = {
  'kitchen-remodeling': {
    title: 'River Oaks Kitchen Remodeling',
    description:
      'River Oaks kitchen remodeling in Houston: layout, cabinets, counters, and lighting as one project. Formal rooms. Since 1993. Call (713) 909-0034.',
  },
  'bathroom-remodeling': {
    title: 'River Oaks Bathroom Remodeling',
    description:
      'River Oaks bathroom remodeling in Houston: showers, vanities, and tile, waterproofed before the finish. Since 1993. Call (713) 909-0034.',
  },
  'wood-flooring': {
    title: 'River Oaks Wood Flooring',
    description:
      'River Oaks wood flooring for a Houston remodel: hardwood installation, refinishing, and sanding in public rooms. Since 1993. Call (713) 909-0034.',
  },
  'tile-flooring': {
    title: 'River Oaks Tile Flooring',
    description:
      'River Oaks tile flooring for a Houston kitchen or bath remodel, set on a flat floor in a gallery or bath. Since 1993. Call (713) 909-0034.',
  },
  'vinyl-flooring': {
    title: 'River Oaks Vinyl Flooring',
    description:
      'River Oaks vinyl flooring for a Houston remodel: plank or tile on a flat, dry floor in a service room. Since 1993. Call (713) 909-0034.',
  },
  'laminate-flooring': {
    title: 'River Oaks Laminate Flooring',
    description:
      'River Oaks laminate flooring for dry rooms in a Houston remodel, including a matched repair at a doorway. Since 1993. Call (713) 909-0034.',
  },
  backsplash: {
    title: 'River Oaks Kitchen Backsplash',
    description:
      'River Oaks kitchen backsplash for a Houston remodel: pattern, grout, and sealer behind the counter. Call (713) 909-0034.',
  },
  countertops: {
    title: 'River Oaks Kitchen Countertops',
    description:
      'River Oaks kitchen countertops for a Houston remodel: granite, quartz, or marble, templated on site. Call (713) 909-0034.',
  },
  carpentry: {
    title: 'River Oaks Remodel Carpentry',
    description:
      'River Oaks carpentry for a Houston remodel: trim, built-ins, stairs, and framing sized to the house. Call (713) 909-0034.',
  },
  'tile-fireplaces': {
    title: 'River Oaks Fireplace Tile',
    description:
      'River Oaks fireplace tile for a Houston remodel: a surround built with heat-rated materials. Call (713) 909-0034.',
  },
  'painting-drywall-repair': {
    title: 'River Oaks Painting and Drywall',
    description:
      'River Oaks painting and drywall after a Houston remodel: patch, prime, and interior paint. Call (713) 909-0034.',
  },
  'patios-decks': {
    title: 'River Oaks Patios and Decks',
    description:
      'River Oaks patios and decks in Houston: new builds and rebuilds after a look at the framing. Call (713) 909-0034.',
  },
  'water-damage-restoration': {
    title: 'River Oaks Water Damage Restoration',
    description:
      'River Oaks water damage restoration in Houston: dry the structure, then repair floors and finishes. Call (713) 909-0034.',
  },
  roofing: {
    title: 'River Oaks Roofing',
    description:
      'River Oaks roofing in Houston: inspections, repairs, and replacements, including flashing and vents. Call (713) 909-0034.',
  },
  'roof-replacement': {
    title: 'River Oaks Roof Replacement',
    description:
      'River Oaks roof replacement in Houston: asphalt, metal, tile, or composite, built as one system. Call (713) 909-0034.',
  },
  'roofing-emergency-tarp-repair': {
    title: 'River Oaks Emergency Roof Repair',
    description:
      'River Oaks emergency roof repair in Houston: tarping until the permanent repair can be scheduled. Call (713) 909-0034.',
  },
  siding: {
    title: 'River Oaks Siding',
    description:
      'River Oaks siding in Houston: matched repairs or a full replacement of the street elevation. Call (713) 909-0034.',
  },
  'insurance-claims': {
    title: 'River Oaks Insurance Claim Help',
    description:
      'River Oaks insurance claim help in Houston: documentation for a water or storm claim, plus repairs if you hire us. Call (713) 909-0034.',
  },
};

export const riverOaksMetaEs: Record<RiverOaksServiceSlug, Meta> = {
  'kitchen-remodeling': {
    title: 'River Oaks: remodelación de cocinas',
    description:
      'River Oaks: remodelación de cocinas en Houston, con plano, gabinetes y cubiertas en un solo proyecto. Cuartos formales. Llame al (713) 909-0034.',
  },
  'bathroom-remodeling': {
    title: 'River Oaks: remodelación de baños',
    description:
      'River Oaks: remodelación de baños en Houston, con impermeabilización antes de la loseta y vidrio pedido a la banqueta. Llame al (713) 909-0034.',
  },
  'wood-flooring': {
    title: 'River Oaks: pisos de madera',
    description:
      'River Oaks: pisos de madera para una remodelación en Houston, con instalación o lijado en los cuartos de recibo. Llame al (713) 909-0034.',
  },
  'tile-flooring': {
    title: 'River Oaks: pisos de loseta',
    description:
      'River Oaks: pisos de loseta para remodelar cocinas y baños en Houston, sobre una base pareja en galería o baño. Llame al (713) 909-0034.',
  },
  'vinyl-flooring': {
    title: 'River Oaks: pisos de vinil',
    description:
      'River Oaks: pisos de vinil para una remodelación en Houston, en un piso seco y parejo de un cuarto de servicio. Llame al (713) 909-0034.',
  },
  'laminate-flooring': {
    title: 'River Oaks: pisos laminados',
    description:
      'River Oaks: pisos laminados para cuartos secos en una remodelación en Houston, con un arreglo igualado en la puerta. Llame al (713) 909-0034.',
  },
  backsplash: {
    title: 'River Oaks: backsplash de cocina',
    description:
      'River Oaks: backsplash de cocina para una remodelación en Houston, con el patrón centrado antes del mortero. Llame al (713) 909-0034.',
  },
  countertops: {
    title: 'River Oaks: cubiertas de cocina',
    description:
      'River Oaks: cubiertas de cocina para una remodelación en Houston, plantilladas con los gabinetes puestos. Llame al (713) 909-0034.',
  },
  carpentry: {
    title: 'River Oaks: carpintería',
    description:
      'River Oaks: carpintería de remodelación en Houston, con moldura, empotrados y escaleras. Llame al (713) 909-0034.',
  },
  'tile-fireplaces': {
    title: 'River Oaks: chimenea de loseta',
    description:
      'River Oaks: chimenea de loseta para una remodelación en Houston, con material hecho para el calor. Llame al (713) 909-0034.',
  },
  'painting-drywall-repair': {
    title: 'River Oaks: pintura y drywall',
    description:
      'River Oaks: pintura y drywall después de una remodelación en Houston, con parche e imprimación. Llame al (713) 909-0034.',
  },
  'patios-decks': {
    title: 'River Oaks: patios y decks',
    description:
      'River Oaks: patios y decks en Houston, nuevos o reconstruidos, después de ver la estructura. Llame al (713) 909-0034.',
  },
  'water-damage-restoration': {
    title: 'River Oaks: restauración por agua',
    description:
      'River Oaks: restauración por daño de agua en Houston. Se seca la estructura y luego se reparan los acabados. Llame al (713) 909-0034.',
  },
  roofing: {
    title: 'River Oaks: techos',
    description:
      'River Oaks: techos en Houston, con inspección, reparación y reemplazo, incluidos valles y penetraciones. Llame al (713) 909-0034.',
  },
  'roof-replacement': {
    title: 'River Oaks: reemplazo de techo',
    description:
      'River Oaks: reemplazo de techo en Houston, en asfalto, metal, loseta o composite, como un solo sistema. Llame al (713) 909-0034.',
  },
  'roofing-emergency-tarp-repair': {
    title: 'River Oaks: lona de emergencia',
    description:
      'River Oaks: lona de emergencia para techos en Houston, hasta que se pueda agendar la reparación. Llame al (713) 909-0034.',
  },
  siding: {
    title: 'River Oaks: siding',
    description:
      'River Oaks: siding en Houston, con reparación igualada o reemplazo de lo que se ve desde la calle. Llame al (713) 909-0034.',
  },
  'insurance-claims': {
    title: 'River Oaks: reclamos de seguro',
    description:
      'River Oaks: ayuda con reclamos de seguro en Houston, con documentación del daño y las reparaciones que usted contrata. Llame al (713) 909-0034.',
  },
};

const remodelTrades = new Set<RiverOaksServiceSlug>([
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'backsplash',
  'countertops',
  'carpentry',
  'tile-fireplaces',
  'painting-drywall-repair',
]);

const blocked =
  /77082|281[-.\s]?748[-.\s]?0227|free estimate|estimado gratis|\bmold\b|\bmoho\b|\bcertified\b|\bauthorized\b|\bpreferred\b|\bpartner\b|\bdealer\b|\bguarantee\b|\bendorsed\b|\bofficial\b|\bcertific|\bautorizad|\bpreferid|\bgarant|\bavalad|\boficial\b/i;

function assertMeta(locale: 'en' | 'es', slug: RiverOaksServiceSlug, meta: Meta) {
  const label = `${locale === 'es' ? 'es/' : ''}river-oaks/${slug}`;
  if (!meta.title.startsWith('River Oaks')) {
    throw new Error(`${label} title does not lead with River Oaks: ${meta.title}`);
  }
  if (!titleFits(meta.title)) {
    throw new Error(
      `${label} title does not fit (${documentTitle(meta.title).length}): ${meta.title}`,
    );
  }
  if (documentTitle(meta.title).length > 60) {
    throw new Error(`${label} document title is over 60`);
  }
  if (!meta.description.startsWith('River Oaks')) {
    throw new Error(`${label} description does not lead with River Oaks`);
  }
  if (meta.description.length > 155) {
    throw new Error(`${label} description is ${meta.description.length}`);
  }
  const phone = locale === 'es' ? 'Llame al (713) 909-0034.' : 'Call (713) 909-0034.';
  if (!meta.description.endsWith(phone)) {
    throw new Error(`${label} description is missing the phone line`);
  }
  const blob = `${meta.title}\n${meta.description}`;
  if (blocked.test(blob)) {
    throw new Error(`${label} meta uses a blocked phrase`);
  }
  if (remodelTrades.has(slug) && !/remodel/i.test(blob)) {
    throw new Error(`${label} remodel trade is missing a remodel keyword`);
  }
  assertCopyAllowed(label, blob);
}

function expandRiverOaksDescription(description: string, locale: 'en' | 'es') {
  if (description.length >= 135 && description.length <= 155) return description;
  const phone = locale === 'es' ? ' Llame al (713) 909-0034.' : ' Call (713) 909-0034.';
  if (!description.endsWith(phone.trim())) {
    throw new Error(`River Oaks description is missing the phone: ${description}`);
  }
  const lead = description.slice(0, description.length - phone.trim().length).trim();
  const detail =
    locale === 'es'
      ? 'casas grandes y formales, con más moldura de madera'
      : 'larger houses with formal rooms and more wood trim';
  const since = locale === 'es' ? 'Desde 1993.' : 'Since 1993.';
  const owned = locale === 'es' ? 'Empresa familiar desde 1993.' : 'Family-owned since 1993.';
  return composeMeta(lead, detail, [owned, since], phone);
}

for (const slug of riverOaksServiceSlugs) {
  riverOaksMetaEn[slug].description = expandRiverOaksDescription(riverOaksMetaEn[slug].description, 'en');
  riverOaksMetaEs[slug].description = expandRiverOaksDescription(riverOaksMetaEs[slug].description, 'es');
}

const enTitles = new Set<string>();
const esTitles = new Set<string>();
const enDescriptions = new Set<string>();
const esDescriptions = new Set<string>();

for (const slug of riverOaksServiceSlugs) {
  const en = riverOaksMetaEn[slug];
  const es = riverOaksMetaEs[slug];
  assertMeta('en', slug, en);
  assertMeta('es', slug, es);
  if (enTitles.has(en.title)) throw new Error(`Duplicate River Oaks title: ${en.title}`);
  if (esTitles.has(es.title)) throw new Error(`Duplicate River Oaks Spanish title: ${es.title}`);
  if (enDescriptions.has(en.description)) throw new Error(`Duplicate River Oaks description: ${en.description}`);
  if (esDescriptions.has(es.description)) throw new Error(`Duplicate River Oaks Spanish description: ${es.description}`);
  enTitles.add(en.title);
  esTitles.add(es.title);
  enDescriptions.add(en.description);
  esDescriptions.add(es.description);
}

const hubCopy = [
  `${riverOaksHubNote.en.before}${riverOaksHub.en.label}${riverOaksHubNote.en.after}`,
  `${riverOaksHubNote.es.before}${riverOaksHub.es.label}${riverOaksHubNote.es.after}`,
].join('\n');
if (blocked.test(hubCopy)) throw new Error('River Oaks hub note uses a blocked phrase');
assertCopyAllowed('river-oaks-hub', riverOaksHubNote.en.before + riverOaksHub.en.label + riverOaksHubNote.en.after);
assertCopyAllowed(
  'es/river-oaks-hub',
  riverOaksHubNote.es.before + riverOaksHub.es.label + riverOaksHubNote.es.after,
);

export function riverOaksHeading(title: string, locale: 'en' | 'es'): readonly [string, string] {
  if (locale === 'es') {
    return ['River Oaks', title.replace(/^River Oaks:\s*/, '')];
  }
  return ['River Oaks', title.replace(/^River Oaks\s+/, '')];
}
