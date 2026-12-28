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
  paragraphReplacements?: readonly { from: string; to: string }[];
};

/**
 * Dec 20–26, 2026 Search Console: these eight area-service pages lost
 * impressions week over week. Titles follow the Memorial / Copperfield
 * pattern: a short lead, then the brand suffix, with a Houston-area
 * description that names the work and the phone.
 */
export const slippingAreaSeo: Record<string, SlippingAreaPage> = {
  'laminate-flooring-the-woodlands-tx': {
    title: 'Woodlands Laminate Flooring',
    description:
      'The Woodlands laminate flooring for bedrooms, halls, and living rooms, on a flat dry slab. Family-owned since 1993. Call (713) 909-0034.',
    heroTitle: ['Laminate flooring', 'in The Woodlands, TX'],
    scopeHeading: 'Laminate for Woodlands bedrooms and halls.',
    notesHeading: 'What the slab and the doors decide.',
    lede:
      'Laminate flooring in The Woodlands, TX, is the wood look for upstairs bedrooms, halls, and living rooms when the slab is flat and dry. Baths stay tile. A kitchen can take laminate only when the product allows it, and we say which.',
    extraParagraphs: [
      'The Woodlands houses sit under pines, from Grogan’s Mill outward, mostly in Montgomery County. Newer slabs are often post-tension. Laminate goes on that slab. We do not cut cables to lay a plank. Shade does not dry a damp pad. After a leak or a wet season, the floor waits until the concrete is dry. See [The Woodlands remodeling](/the-woodlands-tx), [laminate flooring](/laminate-flooring), and [wood flooring in The Woodlands](/wood-flooring-the-woodlands-tx) when the room wants real boards instead.',
      'Village covenants usually review the outside of the house. An interior laminate floor is rarely that packet. Door undercuts, the stair nose, and the joint at tile still decide whether the new floor catches. We measure those before boxes are ordered. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Where does laminate make sense in The Woodlands?',
        q: 'Where does laminate flooring make sense in The Woodlands?',
        a: 'Bedrooms, halls, and living rooms that stay dry. Upstairs rooms in these village plans are the usual job. Baths stay tile. A kitchen is only a laminate room when the product is rated for it, and we say so before the floor is ordered.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you install laminate flooring in The Woodlands?',
        q: 'Do you install laminate flooring in The Woodlands, TX?',
        a: 'Yes. We check flatness and moisture, specify underlayment for that plank, and set transitions at doors and stairs. The Woodlands is mostly Montgomery County, with a southern portion in Harris County. The village name does not describe one slab.',
      },
    ],
  },
  'bathroom-remodeling-jersey-village-tx': {
    title: 'Jersey Village Bathroom Remodel',
    description:
      'Jersey Village bathroom remodel: showers, tubs, and custom vanities on 1960s slabs, waterproofed before tile. Call (713) 909-0034 today.',
    heroTitle: ['Bathroom remodeling', 'in Jersey Village, TX'],
    scopeHeading: 'Showers, tubs, and vanities in Jersey Village.',
    notesHeading: 'The wet wall comes before the finish.',
    extraParagraphs: [
      'Jersey Village is its own city on US 290, with White Oak Bayou through the middle. Most baths sit in brick ranches and two-story plans from the 1960s through the 1980s, on concrete slabs. A custom vanity has to fit that room: the door swing, the linen closet, and the light. A tub-to-shower conversion that keeps the drain does not cut the slab. Moving the drain does. See [Jersey Village](/jersey-village-tx), [bathroom remodeling](/bathroom-remodeling), and [bathroom remodeling in Houston](/bathroom-remodeling-houston-tx).',
      'Low streets along the bayou have flooded, including in 2016 and 2017. A bath that took that water is dried before new tile goes on. A hall bath that never saw the bayou is a remodel. Permits come from Jersey Village City Hall, not from Houston. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'What should I decide before a Jersey Village bath visit?',
        q: 'Can you build a custom vanity in a Jersey Village bathroom?',
        a: 'Yes. The vanity is sized to the room you have, including a 1960s hall bath where the door and the closet set the width. We measure before the cabinet is ordered. The top, the sink, and the light are planned with that box, not after it arrives.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you remodel a bathtub or a shower in Jersey Village?',
        q: 'Do you remodel tubs and showers in Jersey Village?',
        a: 'Yes. A tub that stays on its drain is a smaller job than a shower that has to move. We look at the pan, the valve, and the door swing first. Many of these houses are on a concrete slab. Moving a drain means cutting that slab, and we look before we say the layout can change.',
      },
    ],
  },
  'kitchen-remodeling-houston-tx': {
    title: 'Houston Kitchen Remodeling',
    description:
      'Houston kitchen remodeling: cabinets, counters, and a layout drawn for the house you cook in. Family-owned since 1993. Call (713) 909-0034.',
    heroTitle: ['Kitchen remodeling', 'in Houston, TX'],
    scopeHeading: 'Houston kitchens, from bungalow rooms to Beltway slabs.',
    notesHeading: 'What the floor and the permit change.',
    extraParagraphs: [
      'Houston kitchen remodeling is not one room. A Garden Oaks bungalow on piers, an Oak Forest ranch on slab, and a newer Beltway house with post-tension cables need different drains and different cabinet orders. We measure the kitchen at the address. Neighborhood pages such as [kitchen remodeling in Memorial](/kitchen-remodeling-memorial-tx) and [kitchen remodeling in Copperfield](/kitchen-remodeling-copperfield-tx) stay on those houses. This page is the city. The [Houston remodeling](/houston-tx) hub and [kitchen remodeling](/kitchen-remodeling) sit beside it.',
      'Cabinet and counter replacement can stay finish work when fixtures and walls stay put. A moved sink, a new light, or a wall that opens is a different Houston permit path. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that kitchen. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Why do Oak Forest and Garden Oaks kitchens need a different cabinet order than a Beltway slab?',
        q: 'How is Houston kitchen remodeling different from a Memorial or Copperfield kitchen?',
        a: 'The city page covers Houston as a whole: pier-and-beam bungalows, postwar ranches, and newer slabs. Memorial kitchens are often large rooms tied to a dining room. Copperfield kitchens are late-1970s brick rooms that often stayed closed. We keep those drawings on their own pages and measure the Houston address in front of us.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you remodel kitchens in Houston?',
        q: 'Do you remodel kitchens in Houston, TX?',
        a: 'Yes. Layout, cabinets, counters, and lighting are planned as one kitchen, and those choices are settled before demolition. A closed bungalow room and an open island kitchen are different drawings. The visit decides which one this house is.',
      },
    ],
  },
  'laminate-flooring-katy-tx': {
    title: 'Katy Laminate Flooring',
    description:
      'Katy laminate flooring for bedrooms and halls, after a flatness check on the slab. Door heights measured first. Call (713) 909-0034 today.',
    heroTitle: ['Laminate flooring', 'in Katy, TX'],
    scopeHeading: 'Laminate on Katy slabs, upstairs and down.',
    notesHeading: 'Flatness, stairs, and the rooms that stay dry.',
    extraParagraphs: [
      'Katy laminate flooring is often the upstairs bedrooms while the first floor takes vinyl, tile, or wood. Newer sections sit on slabs that are often post-tension. Laminate does not cut those cables. A ridge in the pour will print through the plank. Underlayment quiets the floor. It does not hide a hump. See [Katy remodeling](/katy-tx), [laminate flooring](/laminate-flooring), and the 2026 Katy wood-look floor project notes on the [Katy](/katy-tx) hub.',
      'Inside the City of Katy, a permit follows that counter. A Katy mailing address in Harris, Fort Bend, or Waller County is not automatically that city. We confirm the legal address. Associations in master-planned sections rarely govern an interior floor. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Where does laminate make sense in Katy?',
        q: 'Is laminate a good floor for Katy bedrooms and halls?',
        a: 'Yes, when the rooms stay dry and the slab is flat. Upstairs bedrooms are the common Katy laminate job. We check the stair nose and the door heights so the new surface does not catch. Baths stay tile.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you install laminate flooring in Katy?',
        q: 'Do you install laminate flooring in Katy, TX?',
        a: 'Yes. We check the slab, specify underlayment, and plan transitions at stairs and doorways. In 2026 we installed wood-look floors in a Katy home through the living room, kitchen, dining area, and bedrooms. Laminate is one of those wood-look options when the room stays dry.',
      },
    ],
  },
  'kitchen-remodeling-spring-branch-tx': {
    title: 'Spring Branch Kitchen Remodel',
    description:
      'Spring Branch kitchen remodel for postwar ranches and infill townhomes: cabinets, layout, and the back wall. Call (713) 909-0034 today.',
    heroTitle: ['Kitchen remodeling', 'in Spring Branch, Houston'],
    scopeHeading: 'Ranch kitchens and townhome kitchens in Spring Branch.',
    notesHeading: 'The closed room, the slab, and the permit.',
    extraParagraphs: [
      'Spring Branch kitchen remodeling usually starts in a postwar ranch west of the Loop, or in an infill townhome that replaced a yard. Searchers asking about cabinet replacement in Spring Branch are often in that ranch room: boxes that were swapped once, in a size that does not match a current cabinet. We measure the openings that stay. Opening the back wall is structure and a header, not a weekend of paint. See [Spring Branch remodeling](/spring-branch-tx), [kitchen remodeling](/kitchen-remodeling), and [kitchen remodeling in Houston](/kitchen-remodeling-houston-tx).',
      'A townhome kitchen is the shorter run, with a shared wall and a stack. We do not copy that plan onto a ranch that is still a closed room. Interior remodeling stays inside the existing footprint. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Are ranch kitchens here still separate rooms?',
        q: 'Can you replace kitchen cabinets in Spring Branch without opening the room?',
        a: 'Yes. Cabinet replacement inside a closed ranch kitchen is a real project. We measure the openings, level the run, and template the counter after the new boxes are set. Opening the wall is a separate scope, and only after we know whether that wall carries the roof.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you replace cabinets in a kitchen in Spring Branch?',
        q: 'Do you replace cabinets in a Spring Branch kitchen?',
        a: 'Yes. Cabinet boxes for a humid Gulf Coast summer are chosen before demolition. The counter is templated after the cabinets are set and level. Replacing cabinets is a different scope from moving a wall or a drain.',
      },
    ],
  },
  'patios-decks-spring-branch-tx': {
    title: 'Spring Branch Patios & Decks',
    description:
      'Spring Branch patios and decks: rebuilds, covers, and paver repair on the yard you have, sloped away from the house. Call (713) 909-0034.',
    heroTitle: ['Patios and decks', 'in Spring Branch, Houston'],
    scopeHeading: 'Decks, covers, and patios behind Spring Branch houses.',
    notesHeading: 'Ledger, drainage, and what this work is not.',
    lede:
      'Patio and deck work in Spring Branch, Houston, TX, starts with the framing, the ledger, and the footings on the yard you have, then the surface, the rails, and how the work meets the back door. This is exterior carpentry on the existing house. It is not a room addition, and it is not a new house slab.',
    extraParagraphs: [
      'Spring Branch yards belong to postwar ranches and to tighter townhome pads. A ranch often opens to a covered patio. A townhome may have only a small slab or a short deck. We measure that yard. Patio cover installation, a deck rebuild, and paver repair are different jobs. Settled pavers and a patio that pitches toward the house are drainage problems we look at on the visit. See [Spring Branch remodeling](/spring-branch-tx), [patios and decks](/patios-decks), and the [Katy composite deck](/projects/katy-composite-deck) for the kind of exterior platform we build.',
      'There is no single Spring Branch association. A few subdivisions have deed restrictions, and we ask about this address before exterior materials are ordered. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new house slab as part of patio or deck work. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    paragraphReplacements: [
      {
        from: 'A Spring Branch association often looks at decks, covers, and fences.',
        to: 'There is no single Spring Branch association. A few subdivisions have deed restrictions, and we ask about this address.',
      },
    ],
    faqReplacements: [
      {
        from: 'Do associations review decks in Spring Branch?',
        q: 'Does a Spring Branch association review a deck or a patio cover?',
        a: 'Only when that subdivision has a review. There is no single Spring Branch association. A few blocks have deed restrictions. We ask about this address before lumber or a cover is ordered. The City of Houston permit, when the work needs one, is a separate step.',
      },
      {
        from: 'How do you keep a Spring Branch patio from flooding the house?',
        q: 'Can you repair settled pavers or a patio that drains toward a Spring Branch house?',
        a: 'Yes, when the patio or the pavers are the problem. We look at the door, the yard slope, and where water already goes. The repair has to send water away from the wall. A patio that pitches back toward the house is the condition we correct.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you build patios in Spring Branch?',
        q: 'Do you install patio covers in Spring Branch?',
        a: 'Yes. A cover is planned with the patio or deck under it, so rain sheds away from the wall. Posts, beams, and the roof are set for that yard. Interior remodeling stays inside the existing footprint. A cover is not a room addition.',
      },
    ],
  },
  'bathroom-remodeling-katy-tx': {
    title: 'Katy Bathroom Remodeling',
    description:
      'Katy bathroom remodeling: showers, tubs, and leaking pans on post-tension slabs, waterproofed before tile. Call (713) 909-0034 today.',
    heroTitle: ['Bathroom remodeling', 'in Katy, TX'],
    scopeHeading: 'Katy showers, tubs, and the slab under them.',
    notesHeading: 'Cables, pans, and the hall bath that was skipped.',
    extraParagraphs: [
      'Katy bathroom remodeling in newer sections is often a large primary bath on a post-tension slab, with a tub and a shower that owners now want as one shower. The cables decide whether the drain can move. A same-place shower does not cut the slab. A leaking shower is a pan and waterproofing job, not a new coat of grout. See [Katy remodeling](/katy-tx), [bathroom remodeling](/bathroom-remodeling), and the February 2025 [Katy marble-look bathroom](/projects/katy-marble-bathroom).',
      'Inside the City of Katy, permits for plumbing and a changed layout come from that city. A Katy mailing address is not automatically that counter. Hall baths in the same plan are smaller and often left until you name them. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Can you move a shower in a Katy bathroom?',
        q: 'Can you remodel a leaking shower in Katy without moving the drain?',
        a: 'Yes. A leaking shower is opened, the pan and the waterproofing are rebuilt, and the drain can stay where it is. Moving the drain on a post-tension slab starts with locating the cables. We say which job you have before demolition.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you remodel a bathtub or a shower in Katy?',
        q: 'Do you replace showers and tubs in Katy, TX?',
        a: 'Yes. In February 2025 we finished a Katy bathroom with a frameless glass walk-in shower and a corner jetted tub. Keeping the drain is a smaller job than cutting the slab. We look at the pan, the valve, and the door swing first.',
      },
    ],
  },
  'wood-flooring-bunker-hill-tx': {
    title: 'Bunker Hill Wood Flooring',
    description:
      'Bunker Hill wood flooring: refinish sound boards or install new planks on a dry, flat slab. Village permits apply. Call (713) 909-0034.',
    heroTitle: ['Wood flooring', 'in Bunker Hill, TX'],
    scopeHeading: 'Refinish or new wood in Bunker Hill Village.',
    notesHeading: 'Thickness, moisture, and the village address.',
    extraParagraphs: [
      'Bunker Hill Village is one of the Memorial villages, an independent city of larger houses on wooded lots. Wood flooring here is often a refinish of boards that still have thickness, or new planks on a slab that has to be dry and flat. Shade from oaks does not replace acclimation inside the house. Searchers comparing this work with Memorial refinishing should use the village address: Bunker Hill permits its own houses. See [wood flooring](/wood-flooring), [wood flooring in Memorial](/wood-flooring-memorial-tx), and [Memorial remodeling](/memorial-tx).',
      'This page is residential wood flooring for the house. A commercial floor is a different visit, and we say so if that is the building. Interior remodeling stays inside the existing footprint. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Can you refinish wood floors in Bunker Hill?',
        q: 'Can you refinish wood floors in Bunker Hill Village?',
        a: 'When the boards are thick enough and the subfloor is sound. We measure the wear instead of assuming every older floor is a candidate. Dust-managed sanding is available when the floor is worth keeping. A floor sanded to the tongue is a replacement.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you refinish wood floors in Bunker Hill?',
        q: 'Do you refinish or replace wood floors in Bunker Hill, TX?',
        a: 'Yes. Sound boards that are thick enough can be sanded, stained, and sealed. Worn-through floors are replaced after the new wood acclimates in the house. Many of these houses are on a concrete slab. We check moisture and flatness before planks are fastened.',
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

export function applySlippingAreaSeo<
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
  const extra = slippingAreaSeo[page.slug];
  if (!extra) return page;
  let paragraphs = [...page.paragraphs];
  for (const replacement of extra.paragraphReplacements ?? []) {
    const index = paragraphs.findIndex((paragraph) => paragraph.includes(replacement.from));
    if (index === -1) {
      throw new Error(`${page.path} is missing paragraph text: ${replacement.from}`);
    }
    paragraphs[index] = paragraphs[index]!.replace(replacement.from, replacement.to);
  }
  paragraphs = [...paragraphs, ...extra.extraParagraphs];
  const next = {
    ...page,
    title: extra.title,
    description: extra.description,
    lede: extra.lede ?? page.lede,
    paragraphs,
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

export const slippingAreaSlugs = Object.keys(slippingAreaSeo);
