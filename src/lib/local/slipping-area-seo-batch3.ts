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
 * Dec 20–26, 2026 Search Console: these seven area-service pages lost
 * impressions week over week. Same override shape as the prior slipping
 * batches: short title lead, Houston-area description, local H1/H2s, FAQs,
 * and hub plus core-service links. Spanish landings are not in this map.
 */
export const slippingAreaSeoBatch3: Record<string, SlippingAreaPage> = {
  'kitchen-remodeling-copperfield-tx': {
    title: 'Copperfield Kitchen Remodel',
    description:
      'Copperfield kitchen remodel, cabinet replacement, and countertop replacement in late-1970s brick houses. Call (713) 909-0034.',
    heroTitle: ['Kitchen remodel, cabinets,', 'and counters in Copperfield'],
    scopeHeading: 'Copperfield cabinets, counters, and the family-room wall.',
    notesHeading: 'The conventional slab and the Houston permit.',
    lede:
      'Copperfield kitchen remodeling is a late-1970s or 1980s brick house on a conventional slab, often with the cook room still closed off from the family room. Cabinet replacement and countertop replacement are the usual first calls.',
    extraParagraphs: [
      'Searchers asking for a Copperfield kitchen renovation, a Copperfield kitchen remodel, Copperfield kitchen cabinet replacement, or Copperfield kitchen countertop replacement are asking about this brick house between Highway 6, Clay Road, FM 529, and Barker Cypress Road. The cabinets, the counters, and the floor were often updated in separate decades. We measure the run, level the boxes, and template the top after the cabinets are set. See [Copperfield remodeling](/copperfield-tx), [kitchen remodeling](/kitchen-remodeling), [countertops in Copperfield](/countertops-copperfield-tx), and [bathroom remodeling in Copperfield](/bathroom-remodeling-copperfield-tx).',
      'This page is Copperfield, in the City of Houston. Jersey Village is a separate city on US 290, with its own city hall and older ranch kitchens. A Copperfield cabinet order is not a Jersey Village drawing. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that kitchen. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Why are so many of these kitchens still closed off from the family room?',
        q: 'Can you replace Copperfield cabinets and countertops without opening the family room?',
        a: 'Yes. Cabinet replacement and countertop replacement can stay inside the closed cook room these brick houses were built with. Opening the family-room wall is a structure question and a Houston permit path. We measure the room you have before we assume you want that wall gone.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you replace cabinets in a kitchen in Copperfield?',
        q: 'Do you replace cabinets and countertops in a Copperfield kitchen?',
        a: 'Yes. Cabinet boxes are ordered to the openings we measure. The counter is templated after those boxes are set and level. A same-place cabinet and counter swap is a different scope from moving a sink on this conventional slab.',
      },
    ],
  },
  'kitchen-remodeling-jersey-village-tx': {
    title: 'Jersey Village Kitchen Remodel',
    description:
      'Jersey Village kitchen remodel and cabinet replacement for 1960s ranch galleys. City hall permits. Call (713) 909-0034 today.',
    heroTitle: ['Kitchen remodeling', 'and cabinet replacement in Jersey Village, TX'],
    scopeHeading: 'Jersey Village ranch kitchens and cabinet runs.',
    notesHeading: 'City hall, White Oak Bayou, and the closed galley.',
    lede:
      'Jersey Village kitchen remodeling starts with a 1960s brick ranch galley on a conventional slab. The living room is often still on the far side of a wall, and cabinet replacement is measured to that closed room.',
    extraParagraphs: [
      'Searchers asking for a Jersey Village kitchen remodel, a Jersey Village kitchen renovation, Jersey Village kitchen remodeling, or Jersey Village kitchen cabinet replacement are asking about this city on US 290, between Jones Road and the Sam Houston Tollway. White Oak Bayou runs through the middle. Permits come from Jersey Village City Hall, not from Houston. See [Jersey Village](/jersey-village-tx), [kitchen remodeling](/kitchen-remodeling), [bathroom remodeling in Jersey Village](/bathroom-remodeling-jersey-village-tx), and [countertops in Jersey Village](/countertops-jersey-village-tx).',
      'Copperfield kitchens are a later brick plan inside Houston, a few miles south. Hedwig Village kitchens sit in a Memorial village with a different permit desk. This page stays on the Jersey Village ranch. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that kitchen. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Will the original cooking room stay separate?',
        q: 'Can you remodel a closed Jersey Village ranch kitchen?',
        a: 'Yes. Many of these 1960s galleys are still partly closed off from the living room. You can rebuild inside that room, or open the wall after we check whether it carries load. The drawing is written for this Jersey Village address before anything is torn out.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you replace cabinets in a kitchen in Jersey Village?',
        q: 'Do you replace cabinets in a Jersey Village kitchen?',
        a: 'Yes. Cabinet replacement is sized to the ranch galley, including a door swing and a soffit that a later update left in place. The counter is templated after the boxes are set. Moving the sink still means cutting this conventional slab.',
      },
    ],
  },
  'carpentry-sugar-land-tx': {
    title: 'Sugar Land Carpentry & Trim',
    description:
      'Sugar Land finish carpentry: trim, baseboard repair, built-ins, and interior doors on two-story slabs. Call (713) 909-0034.',
    heroTitle: ['Finish carpentry, trim,', 'and baseboard repair in Sugar Land, TX'],
    scopeHeading: 'Sugar Land trim, baseboards, built-ins, and doors.',
    notesHeading: 'Profiles, openings, and the city permit.',
    lede:
      'Sugar Land carpentry is finish work on the house that is there: trim, baseboard repair, built-ins, and interior doors cut to a two-story slab plan.',
    extraParagraphs: [
      'Searchers looking for carpenters near Sugar Land, or for baseboard repair near Sugar Land, are often matching casing after a remodel, replacing a split baseboard, or hanging an interior door that no longer sits square. We measure the profile you want to keep. New wood acclimates in the house. See [Sugar Land remodeling](/sugar-land-tx), [carpentry](/carpentry), [carpentry in Houston](/carpentry-houston-tx), and [kitchen remodeling in Sugar Land](/kitchen-remodeling-sugar-land-tx).',
      'First Colony and a later section are both Sugar Land. The city permits its own work. An association usually reviews what the street sees. Interior trim, baseboards, and doors are usually outside that review. Interior carpentry stays inside the existing footprint. We do not add a room as part of trim or a built-in. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Can you match old trim in Sugar Land?',
        q: 'Can a Sugar Land carpenter repair baseboards and match trim?',
        a: 'Yes, when the profile can still be measured. Baseboard repair is a splice or a replacement stick, scribed to a wall that may be out of square. Bring a loose piece if the casing is hard to see in a photo. Paint-grade and stain-grade are different orders.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you have carpenters for houses in Sugar Land?',
        q: 'Do you send carpenters for trim, doors, and built-ins in Sugar Land?',
        a: 'Yes. Sugar Land finish carpentry covers trim, baseboard repair, interior doors, stairs, and built-ins. The city permits its own work. We schedule the visit from our office in west Houston.',
      },
    ],
  },
  'roofing-emergency-tarp-repair-copperfield-tx': {
    title: 'Copperfield Roof Repair & Tarp',
    description:
      'Copperfield roof repair and emergency tarping for late-1970s brick houses after wind, hail, or a limb. Call (713) 909-0034.',
    heroTitle: ['Roof repair and emergency tarping', 'in Copperfield, Houston'],
    scopeHeading: 'Copperfield roof repair, then a temporary cover.',
    notesHeading: 'Photos first, then the tarp, then the repair.',
    lede:
      'Copperfield roof repair starts with the opening: a lifted shingle, a failed valley, or a limb through the deck. Emergency tarping keeps the next rain out until the permanent repair is planned.',
    extraParagraphs: [
      'Searchers looking for a roofing contractor in Copperfield still need this page when the roof is open and water is coming in. We photograph the damage, anchor a tarp when it is safe to climb, and then say whether a repair will hold. Kitchen and bathroom remodeling stay a separate visit once the house is closed. See [Copperfield remodeling](/copperfield-tx), [roofing in Copperfield](/roofing-copperfield-tx), [emergency roof tarping](/roofing-emergency-tarp-repair), and [roofing](/roofing).',
      'Copperfield is in the City of Houston, between Highway 6, Clay Road, FM 529, and Barker Cypress Road. Trees along the greenbelts drop limbs into valleys. A tarp is temporary protection. It is not a finished roof. We document the damage and work with your insurance company as your contractor. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 if water is coming in. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'Is a tarp a roof repair in Copperfield?',
        q: 'Is emergency tarping the same as Copperfield roof repair?',
        a: 'No. A tarp is temporary protection after the roof opens. Copperfield roof repair is the shingle, flashing, or deck work that follows, once we have photographed the damage. Leaving the tarp as the roof is how the next storm gets in at the edges.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Can you tarp a roof in Copperfield?',
        q: 'Do you repair and tarp roofs in Copperfield, TX?',
        a: 'Yes, when it is safe to be up there. We photograph the opening, cover it so the next rain stays out, and then plan the repair. Kitchen and bathroom remodeling are scheduled as a separate visit once the house is closed.',
      },
    ],
  },
  'patios-decks-piney-point-tx': {
    title: 'Piney Point Patios & Decks',
    description:
      'Piney Point Village patios, decks, and covered outdoor living on large lots. Village permits apply. Call (713) 909-0034.',
    heroTitle: ['Patios, decks, and covered', 'outdoor living in Piney Point Village'],
    scopeHeading: 'Piney Point decks, patio covers, and the yard.',
    notesHeading: 'Village permits, drainage, and the ledger.',
    lede:
      'Piney Point Village patios and decks are exterior carpentry on the yard the house already has: a deck rebuild, a patio cover, or a repair that sends water away from the wall.',
    paragraphReplacements: [
      {
        from: 'More roof planes and more penetrations mean more flashing to inspect. The sky is the same sky as Memorial. The roof is bigger.',
        to: 'Large lots and mature trees change how a deck or a patio cover is staged. The yard is the job.',
      },
      {
        from: 'Homes are large, often with long roof planes and big primary baths, on slabs typical of this part of the west side.',
        to: 'Homes are large, often with deep yards and a back door that opens onto a patio or a deck, on slabs typical of this part of the west side.',
      },
      {
        from: 'The scope is the house on that lot, including the length of the ridge.',
        to: 'The scope is the yard on that lot, including the path from the back door to the deck or the patio.',
      },
      {
        from: 'A roof crew and a stone delivery both have to fit the lot we see.',
        to: 'A lumber delivery and a stone delivery both have to fit the lot we see.',
      },
      {
        from: 'Roof color, siding, paint, fences, and anything the street sees are the items an association or a historic district is most likely to review.',
        to: 'A deck, a patio cover, a fence, and anything the street sees are the items an association or a historic district is most likely to review.',
      },
    ],
    extraParagraphs: [
      'Searchers asking for Piney Point patios, decks, or covered outdoor living are asking about the yard behind the house. A ground-level patio has to slope away from the slab. An elevated deck needs sound footings, a ledger, and rails. A cover is a separate structure over that outdoor room. This is not a room addition and not a new house slab. See [patios and decks](/patios-decks), [patios and decks in Memorial](/patios-decks-memorial-tx), and [Memorial remodeling](/memorial-tx). Piney Point Village has no separate area hub.',
      'Permits come from Piney Point Village, not from Houston. Some properties add private restrictions on top of the village code. Mature trees and long driveways change staging. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston. The drive is Memorial Drive.',
    ],
    faqReplacements: [
      {
        from: 'Do associations review decks in Piney Point?',
        q: 'Does Piney Point Village review a deck or a patio cover?',
        a: 'The village permits the work. Some properties also have private restrictions for what the street or the yard sees. We ask before lumber is ordered. The structural inspection does not wait on a color chip.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you build or remodel decks in Piney Point?',
        q: 'Do you build decks and patio covers in Piney Point Village?',
        a: 'Yes. Decks, patio covers, and repairs that send water away from the wall are scoped at the house. A deck is not a room addition and not a new house slab. Piney Point Village permits its own lots.',
      },
      {
        from: 'Which office permits a deck or a patio in Piney Point?',
        q: 'Which office permits a deck or a patio in Piney Point Village?',
        a: 'Piney Point Village permits its own lots. A deck, a patio cover, a fence, and anything the street sees are the items a private restriction is most likely to review. We confirm the village address before materials are ordered.',
      },
    ],
  },
  'bathroom-remodeling-energy-corridor-tx': {
    title: 'Energy Corridor Bath Remodel',
    description:
      'Energy Corridor bathroom remodeler: walk-in showers, vanities, tile, and wet rooms on I-10 slabs. Call (713) 909-0034.',
    heroTitle: ['Bathroom remodeler', 'for Energy Corridor showers and vanities'],
    scopeHeading: 'Energy Corridor walk-in showers, vanities, and tile.',
    notesHeading: 'The wet wall, the slab, and the townhome stack.',
    lede:
      'An Energy Corridor bathroom remodel starts at the wet wall: a walk-in shower, a vanity that fits the door swing, tile, and a wet room that is waterproofed before the finish.',
    extraParagraphs: [
      'Searchers asking for a bathroom remodeler in the Energy Corridor are asking about houses and townhomes along Interstate 10, between the office towers. A 1970s hall bath, a later primary bath, and a townhome wet room that shares a stack are different drawings. Waterproofing goes in before the tile. A walk-in shower that stays on its drain does not cut the slab. See [Energy Corridor remodeling](/energy-corridor-tx), [bathroom remodeling](/bathroom-remodeling), and [bathroom remodeling in Copperfield](/bathroom-remodeling-copperfield-tx) for the brick houses just north of here.',
      'The office is south of the corridor, in west Houston, near George Bush Park. There is no separate corridor showroom. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that bath. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston.',
    ],
    faqReplacements: [
      {
        from: 'What should I decide before an Energy Corridor bath visit?',
        q: 'What should I decide before an Energy Corridor bathroom remodel?',
        a: 'Name the rooms, whether the walk-in shower stays on its drain, and whether a second bath can stay in use. A townhome wet room and a single-family primary bath are different drawings. We measure the door swing, the vanity width, and the slab before tile is chosen.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you remodel bathrooms in Energy Corridor?',
        q: 'Are you a bathroom remodeler for Energy Corridor showers and vanities?',
        a: 'Yes. Energy Corridor bathroom remodeling covers walk-in showers, vanities, tile, and wet rooms. Waterproofing goes in before the finish. A glass door does not make the wall waterproof. We look at this house before we say a layout can change.',
      },
    ],
  },
  'roofing-bridgeland-tx': {
    title: 'Bridgeland Roof Repair',
    description:
      'Bridgeland roof repair and storm damage restoration for newer village roofs along Fry Road. Call (713) 909-0034 today.',
    heroTitle: ['Roof repair and storm damage', 'restoration in Bridgeland, TX'],
    scopeHeading: 'Bridgeland roof repair after wind, hail, or a leak.',
    notesHeading: 'Village roofs, association color, and the county permit.',
    lede:
      'Bridgeland roof repair is the flashing, the vent, or the slope that is actually failing on a newer village house. Storm damage restoration follows when wind or hail opened the roof.',
    extraParagraphs: [
      'Searchers asking for Bridgeland roof repair services need this page. Creekland sits nearer Cypress Creek, Lakeland around the lakes, and Parkland and Prairieland on more open prairie. The roofs are large and cut up, with dormers and garage planes the front elevation hides. A repair is the detail that is failing. A replacement is tear-off, wood, underlayment, flashing, and vents. See [Bridgeland](/bridgeland-tx), [roofing](/roofing), [emergency tarping in Bridgeland](/roofing-emergency-tarp-repair-bridgeland-tx), and [roof replacement in Bridgeland](/roof-replacement-bridgeland-tx).',
      'Bridgeland is not a city. Most addresses are in unincorporated Harris County, so the permit follows the legal lot. The association usually reviews roof color before materials are ordered. We document storm damage and work with your insurance company as your contractor. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate. Visits are set from our office in west Houston. The drive is US 290 northwest to Fry Road.',
    ],
    faqReplacements: [
      {
        from: 'Do you repair roofs in Bridgeland, or only replace them?',
        q: 'Do you offer Bridgeland roof repair services, or only replacement?',
        a: 'Repair is a real job in Bridgeland. We will not talk you into a tear-off to fix one vent collar, and we will not patch wood that is soft and call it maintained. Storm damage restoration starts with photographs of every slope.',
      },
    ],
    localFaqReplacements: [
      {
        from: 'Do you repair roofs in Bridgeland?',
        q: 'Do you repair roofs and storm damage in Bridgeland, TX?',
        a: 'Yes. We get on the roof when it is safe, photograph what we see, and say whether a repair will hold. South and west slopes age faster. Kitchen and bathroom remodeling are scheduled from the same office.',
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

export function applySlippingAreaSeoBatch3<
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
  const extra = slippingAreaSeoBatch3[page.slug];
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

export const slippingAreaBatch3Slugs = Object.keys(slippingAreaSeoBatch3);
