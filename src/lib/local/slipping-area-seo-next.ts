import { assertCopyAllowed } from '@/lib/copy-guards';
import { documentTitle, titleFits } from '@/lib/seo';

export type SlippingFaq = { q: string; a: string };

export type SlippingAreaPage = {
  title: string;
  description: string;
  heroTitle: readonly [string, string];
  scopeHeading: string;
  notesHeading: string;
  lede?: string;
  extraParagraphs: readonly string[];
  faqReplacements: readonly { from: string; q: string; a: string }[];
  localFaqReplacements: readonly { from: string; q: string; a: string }[];
};

/**
 * Dec 20–26, 2026 Search Console: these four area-service pages lost
 * impressions week over week. Same override shape as the prior slipping
 * batch: short title lead, Houston-area description, local H1/H2s, FAQs,
 * and hub plus core-service links. Spanish landings are not in this map.
 */
export const slippingAreaSeoNext: Record<string, SlippingAreaPage> = {
  'bathroom-remodeling-cypress-tx': {
    title: 'Cypress Bathroom Remodel',
    description:
      'Cypress bathroom remodel and renovation: showers, tubs, and vanities on slab houses along US 290. Call (713) 909-0034 today.',
    heroTitle: ['Bathroom remodeling', 'and renovation in Cypress, TX'],
    scopeHeading: 'Cypress showers, tubs, and vanities.',
    notesHeading: 'The slab, the creek, and the permit address.',
    extraParagraphs: [
      'Bathroom renovation in Cypress, TX, is usually a hall bath or a primary bath on a concrete slab. Older ranches near Cypress Creek sit on conventional slabs. Newer two-story houses toward the Grand Parkway are often post-tension, so a drain that moves starts with locating the cables. A shower that stays on its drain does not cut the slab. See [Cypress remodeling](/cypress-tx), [bathroom remodeling](/bathroom-remodeling), and [bathroom remodeling in Copperfield](/bathroom-remodeling-copperfield-tx) for the brick houses just south of here.',
      'Searchers asking for bathroom remodeling Cypress or a bathroom shower renovation in Cypress are asking about the wet wall first: valve, pan, waterproofing, then tile. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that bath. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston. The Cypress floors and kitchen notes are on the [Cypress floors and kitchen](/projects/blackhorse-ranch-cypress) project.',
    ],
    faqReplacements: [
      {
        from: 'What should I decide before a Cypress bath visit?',
        q: 'What should I decide before a Cypress bathroom renovation?',
        a: 'Name the rooms, whether the shower stays on its drain, and whether a second bath can stay in use. A Cypress hall bath and a newer primary bath are different drawings. We measure the door swing, the vanity width, and the slab before tile is chosen.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you remodel bathrooms in Cypress?',
        q: 'Do you remodel and renovate bathrooms in Cypress, TX?',
        a: 'Yes. Cypress bathroom remodeling covers showers, tubs, and vanities. Newer slabs are often post-tension. Older slabs near Cypress Creek are a different pour. We look at this house before we say a layout can change.',
      },
    ],
  },
  'carpentry-baytown-tx': {
    title: 'Baytown Carpentry & Trim',
    description:
      'Baytown carpentry for trim, stairs, built-ins, and door casings on east-side slab houses. Measured at the house. Call (713) 909-0034.',
    heroTitle: ['Carpentry and trim', 'in Baytown, TX'],
    scopeHeading: 'Baytown trim, stairs, and built-ins.',
    notesHeading: 'Profiles, openings, and the city permit.',
    extraParagraphs: [
      'Baytown carpentry is trim, stairs, built-ins, and casings cut to the house that is there. Older streets mix eras. Newer subdivisions are mostly slab houses. A carpenter visit measures the profile you want to keep and the opening you hope to change. We do not cut a wall until we know what it is holding. See [carpentry](/carpentry), [carpentry in Houston](/carpentry-houston-tx), and [carpentry in Clear Lake](/carpentry-clear-lake-tx).',
      'Searchers looking for a carpenter near Baytown are often matching casing after a remodel, or adding a closet built-in in an alcove that is not square. New wood acclimates in the house. Interior carpentry stays inside the existing footprint. We do not add a room as part of trim or a built-in. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston. The drive is I-10 east.',
    ],
    faqReplacements: [
      {
        from: 'Can you match old trim in Baytown?',
        q: 'Can a Baytown carpenter match old casing and trim?',
        a: 'When the profile can still be measured. Bring a loose piece if the casing is hard to see in a photo. We match what is staying and say when a full replacement is the cleaner joint. Paint-grade and stain-grade are different orders.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you have carpenters for houses in Baytown?',
        q: 'Do you send carpenters to houses in Baytown, TX?',
        a: 'Yes. Baytown carpentry covers trim, stairs, built-ins, and openings that belong to a remodel. The city permits its own work. We schedule the visit from our office in west Houston and treat the drive on I-10 east as its own trip.',
      },
    ],
  },
  'water-damage-restoration-bellaire-tx': {
    title: 'Bellaire Water Damage Restoration',
    description:
      'Bellaire water damage restoration: map the leak, dry the house, then rebuild drywall, floors, and trim. Call (713) 909-0034 today.',
    heroTitle: ['Water damage restoration', 'and rebuild in Bellaire, TX'],
    scopeHeading: 'Bellaire drying, then the rebuild.',
    notesHeading: 'Bayou water, slab leaks, and city permits.',
    extraParagraphs: [
      'Water damage restoration in Bellaire, TX, starts with where the water entered, then extraction, drying, and the rebuild you hire. Mid-century houses may be pier-and-beam or early slabs. A later rebuild on the same street is often a new slab. Brays Bayou water and a supply-line leak are different maps. We focus on restoration and rebuild work. See [Bellaire remodeling](/bellaire-tx), [water damage restoration](/water-damage-restoration), and [bathroom remodeling in Bellaire](/bathroom-remodeling-bellaire-tx) when the wet room is also the remodel.',
      'Searchers asking for water damage restoration or water restoration in Bellaire need the dry-out finished before new drywall or flooring goes back. Rebuild stays inside the existing house. We do not add a room as part of that repair. Photographs and a repair estimate can go to your insurer. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 if water is coming in. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Can you rebuild after the dry-out in Bellaire?',
        q: 'Can you rebuild Bellaire drywall and floors after water damage restoration?',
        a: 'Yes, after the readings support it. Rebuild is drywall, texture, flooring, trim, and the wet room if that is what you hire. We do not close a wall that is still wet. Bellaire permits its own addresses, which is a different counter from Houston next door.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you do water damage restoration in Bellaire?',
        q: 'Do you do water damage restoration in Bellaire, TX?',
        a: 'Yes. We map past the stain, extract standing water, and dry with air movers and dehumidifiers. Then we rebuild what you hire. A bath leak and bayou water that rose from outside are written down as different events.',
      },
    ],
  },
  'painting-drywall-repair-houston-tx': {
    title: 'Houston Drywall Texture Repair',
    description:
      'Houston drywall repair and painting: patches, texture match, primer, and interior paint after a leak or a remodel. Call (713) 909-0034.',
    heroTitle: ['Drywall repair and painting', 'in Houston, TX'],
    scopeHeading: 'Houston patches, texture, and paint.',
    notesHeading: 'Dry walls first, then the blend.',
    extraParagraphs: [
      'Houston drywall repair is a patch, a texture match, primer, and paint. Searchers asking for drywall texture repair in Houston, or drywall repair in Memorial or The Heights, still need this city page when the address is Houston. Neighborhood pages stay on those houses. A bungalow with plaster-era walls and a Beltway slab house do not take the same blend. See [painting and drywall repair](/painting-drywall-repair), [Houston remodeling](/houston-tx), [painting and drywall in The Heights](/painting-drywall-repair-the-heights-tx), and [painting and drywall in Memorial](/painting-drywall-repair-memorial-tx).',
      'If a wall was opened because of a leak, it is confirmed dry before it is closed. A small patch can stay local. A room that changed is usually painted as a whole so the sheen matches. Interior repair stays inside the existing rooms. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Can you match texture in an older Houston house?',
        q: 'Can you match drywall texture in Houston?',
        a: 'Yes, when the surrounding texture can still be read. We feather the patch, match the knockdown or orange peel that is there, then prime. A hard ridge shows at an angle, so the blend is part of the repair, not a last coat of paint.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you repair drywall in Houston?',
        q: 'Do you repair drywall and paint in Houston, TX?',
        a: 'Yes. Houston drywall repair covers patches, texture, primer, and interior paint. After a leak, meters come before primer. Memorial and Heights houses have their own pages when that is the address. This page is the city.',
      },
    ],
  },
};

const blocked =
  /77082|281[-.\s]?748[-.\s]?0227|free estimate|\bmold\b|\bcertified\b|\bauthorized\b|\bpreferred\b|\bpartner\b|\bdealer\b|\bguarantee|\bendorsed\b|\bofficial\b|\bInc\./i;

function replaceFaqs(
  faqs: readonly SlippingFaq[],
  replacements: readonly { from: string; q: string; a: string }[],
  label: string,
) {
  const next = faqs.map((faq) => ({ ...faq }));
  for (const replacement of replacements) {
    const index = next.findIndex((faq) => faq.q === replacement.from);
    if (index === -1) {
      throw new Error(`${label} is missing FAQ to replace: ${replacement.from}`);
    }
    next[index] = { q: replacement.q, a: replacement.a };
  }
  return next;
}

export function applySlippingAreaSeoNext<
  T extends {
    slug: string;
    path: string;
    title: string;
    description: string;
    lede: string;
    paragraphs: readonly string[];
    faqs: readonly SlippingFaq[];
    localFaqs: readonly SlippingFaq[];
  },
>(page: T): T & { heroTitle?: readonly string[]; scopeHeading?: string; notesHeading?: string } {
  const extra = slippingAreaSeoNext[page.slug];
  if (!extra) return page;
  const next = {
    ...page,
    title: extra.title,
    description: extra.description,
    lede: extra.lede ?? page.lede,
    paragraphs: [...page.paragraphs, ...extra.extraParagraphs],
    faqs: replaceFaqs(page.faqs, extra.faqReplacements, page.path),
    localFaqs: replaceFaqs(page.localFaqs, extra.localFaqReplacements, page.path),
    heroTitle: extra.heroTitle,
    scopeHeading: extra.scopeHeading,
    notesHeading: extra.notesHeading,
  };
  if (!titleFits(next.title)) {
    throw new Error(`Slipping title does not fit: ${next.title}`);
  }
  if (next.description.length > 155) {
    throw new Error(`Slipping description is ${next.description.length}: ${page.path}`);
  }
  const blob = [
    next.title,
    next.description,
    next.lede,
    ...next.paragraphs,
    ...next.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...next.localFaqs.flatMap((faq) => [faq.q, faq.a]),
    extra.scopeHeading,
    extra.notesHeading,
    ...extra.heroTitle,
  ].join('\n');
  if (blocked.test(blob)) {
    throw new Error(`${page.path} slipping copy uses a blocked phrase: ${blob.match(blocked)?.[0] ?? ''}`);
  }
  if (!blob.includes('(713) 909-0034')) {
    throw new Error(`${page.path} slipping copy is missing the phone`);
  }
  assertCopyAllowed(page.path, blob);
  if (documentTitle(next.title).length > 60) {
    throw new Error(`Slipping document title is long: ${documentTitle(next.title)}`);
  }
  return next;
}

export const slippingAreaNextSlugs = Object.keys(slippingAreaSeoNext);
