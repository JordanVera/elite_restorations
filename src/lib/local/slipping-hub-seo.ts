import { assertCopyAllowed } from '@/lib/copy-guards';
import type { AreaPage } from '@/lib/area-pages';
import type { NeighborhoodLink, NeighborhoodPage } from '@/lib/neighborhood-types';
import { documentTitle, titleFits } from '@/lib/seo';

type Faq = { q: string; a: string };

type NeighborhoodOverride = {
  title: string;
  description: string;
  lede: string;
  heroTitle: readonly [string, string];
  aboutHeading: string;
  servicesHeading: string;
  faqHeading: string;
  paragraphs: readonly string[];
  faqs: readonly Faq[];
  alsoLead: readonly NeighborhoodLink[];
  ctaTitle: string;
  ctaBody: string;
};

type AreaOverride = {
  title: string;
  description: string;
  lede: string;
  heroTitle: readonly [string, string];
  aboutHeading: string;
  servicesHeading: string;
  servicesIntro: string;
  paragraphs: readonly string[];
  faqs: readonly Faq[];
  postalCodes: readonly string[];
};

const remodelFirst = [
  'Kitchen remodeling',
  'Bathroom remodeling',
  'Vinyl plank flooring',
  'Tile flooring',
  'Wood flooring',
  'Laminate flooring',
  'Water damage',
  'Storm damage',
  'Emergency tarping',
  'Roofing',
  'Roof replacement',
] as const;

/**
 * Dec 20–26, 2026 Search Console: these six area hubs lost impressions
 * week over week. English overrides only. Spanish hubs stay on their
 * existing copy. Remodeling leads: kitchens, baths, floors, then restoration.
 */
export const slippingNeighborhoodSeo: Record<string, NeighborhoodOverride> = {
  'missouri-city-tx': {
    title: 'Missouri City Kitchen & Bath Remodel',
    description:
      'Missouri City kitchen, bath, and floor remodeling for Quail Valley slabs and newer houses, then restoration. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in Missouri City is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, and floor remodeling', 'in Missouri City, TX'],
    aboutHeading: 'Quail Valley slabs and newer Missouri City plans.',
    servicesHeading: 'Kitchens, baths, and floors in Missouri City.',
    faqHeading: 'Missouri City remodeling questions.',
    paragraphs: [
      'Missouri City remodeling starts with the kitchen, the bathroom, the floors, and the cabinets in those rooms. Restoration and water damage come second, after a leak or storm water. Quail Valley is the older suburban fabric, much of it from the 1960s through the 1980s, on concrete slabs. Later sections, including houses toward Sienna, are larger two-story plans. A lot of that newer concrete is post-tension. Cutting one of those slabs to move a drain is not the same job as cutting an older Quail Valley slab.',
      'Missouri City sits mostly in Fort Bend County, with a portion in Harris County. It is not Sugar Land and it is not Houston. The city permits work inside Missouri City. The address, not the neighborhood nickname, picks the counter. An association in a planned section usually reviews roof color, paint, and fences. A kitchen or a bathroom inside the house is usually outside that review. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that remodel.',
      'Kitchens in the newer houses were built open, with an island and a family room in the same view. The remodel is cabinets, counters, light, and a floor that crosses into the next room. Kitchens in the older ranches are often still more closed, and the walls are not square. Baths follow the same split. Waterproofing goes in before the tile. Floors on these slabs show every ridge once carpet comes out. Tile is the floor for a wet room. Vinyl, wood, and laminate wait until the slab is dry and flat enough.',
      'The ground is the flat clay of this part of Fort Bend. Heavy rain sits on flat streets. A house that took water from outside and a house with a burst supply line need different drying. We document the damage and work with your insurance company on the scope of repairs as your contractor. We are not public adjusters. Your insurer makes the final coverage decision. Gulf humidity is why a dry-out here uses dehumidifiers with the air movers.',
      'See [kitchen remodeling in Missouri City](/kitchen-remodeling-missouri-city-tx), [bathroom remodeling in Missouri City](/bathroom-remodeling-missouri-city-tx), [tile flooring in Missouri City](/tile-flooring-missouri-city-tx), [Sienna](/sienna-tx), [kitchen remodeling](/kitchen-remodeling), and [bathroom remodeling](/bathroom-remodeling). The drive from our office in west Houston is south, on Highway 6 or the Fort Bend Tollway. Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. There is no separate office in Missouri City.',
    ],
    faqs: [
      {
        q: 'Do you remodel kitchens, baths, and floors in Missouri City?',
        a: 'Yes. Those rooms lead the work: cabinets and counters, showers and vanities, and tile, vinyl, wood, and laminate. Water damage restoration is the next call when the house is wet. The visit is at the address.',
      },
      {
        q: 'Is Missouri City the same permit office as Houston or Sugar Land?',
        a: 'No. Missouri City issues its own permits. Most of the city is in Fort Bend County, and a portion is in Harris County. We confirm the address before we pull a permit.',
      },
      {
        q: 'Are newer Missouri City slabs post-tension?',
        a: 'Many of the newer ones are. Cables run through the concrete, and that changes whether a shower or a sink can move. Older slabs in Quail Valley are a different kind of concrete. We look at your house before we say a layout will work.',
      },
      {
        q: 'Does Missouri City flood?',
        a: 'Flat streets hold water in a hard rain, and some lots near bayous have taken storm water. Many houses have not. We look at your lot. Water from outside and a supply leak are different events. We are not public adjusters. Your insurer decides coverage.',
      },
    ],
    alsoLead: [
      { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
      { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
      { href: '/tile-flooring', label: 'Tile flooring' },
      { href: '/kitchen-remodeling-missouri-city-tx', label: 'Kitchen remodeling in Missouri City' },
      { href: '/bathroom-remodeling-missouri-city-tx', label: 'Bathroom remodeling in Missouri City' },
    ],
    ctaTitle: 'Planning a Missouri City remodel?',
    ctaBody: 'Call (713) 909-0034 to request an estimate. We schedule from our office in west Houston.',
  },
  'copperfield-tx': {
    title: 'Copperfield Kitchen & Bath Remodel',
    description:
      'Copperfield kitchen, bath, and floor remodeling for late-1970s brick houses on conventional slabs. Call (713) 909-0034 today.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in Copperfield is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the job.',
    heroTitle: ['Kitchen, bath, and floor remodeling', 'in Copperfield, Houston'],
    aboutHeading: 'Late-1970s brick houses on conventional slabs.',
    servicesHeading: 'Kitchens, baths, floors, and decks in Copperfield.',
    faqHeading: 'Copperfield remodeling questions.',
    paragraphs: [
      'Copperfield remodeling starts with the kitchen, the bathroom, the floors, and the cabinets in those brick houses. Restoration and water damage come second. Copperfield was planned at the end of the 1970s, and most of the houses went up through the 1980s. They sit on conventional concrete slabs, not the post-tension pour used in newer Cypress sections. There are no cables to locate before a drain moves, and the slab is still old enough to be out of level. Carpet has hidden ridges for decades.',
      'Kitchens in these plans were often still separate from the family room. Opening that wall is a structure question. A lot of these kitchens have already been redone once, so the cabinets, the counters, and the floor can be three different decades. Baths are a primary bath and a smaller hall bath. Waterproofing goes in before the new tile. Searchers asking about a Copperfield bathroom remodel or a Copperfield shower remodel are asking about that wet wall. Interior remodeling stays inside the existing footprint.',
      'Copperfield deck remodeling is exterior carpentry on the yard the house already has: a deck, a cover, or a repair that sends water away from the slab. It is not a room addition. Highway 6 is the east side. Clay Road is the south side, FM 529 is the north, and Barker Cypress Road is the west. Bear Creek sits south of Clay Road. A water call on a low lot closer to that creek is not the same visit as a house set farther into the neighborhood.',
      'Copperfield is in the City of Houston. An association reviews the exterior on many of these streets. A kitchen inside the house is usually outside that review. When the work needs a permit, it is a City of Houston permit. We document water damage and work with your insurance company as your contractor. We are not public adjusters. Your insurer decides coverage.',
      'See [kitchen remodeling in Copperfield](/kitchen-remodeling-copperfield-tx), [bathroom remodeling in Copperfield](/bathroom-remodeling-copperfield-tx), [patios and decks in Copperfield](/patios-decks-copperfield-tx), [kitchen remodeling](/kitchen-remodeling), and [bathroom remodeling](/bathroom-remodeling). The drive from our office in west Houston is north on Highway 6, past Interstate 10, to Clay Road. Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993.',
    ],
    faqs: [
      {
        q: 'Do you remodel Copperfield kitchens, baths, and floors?',
        a: 'Yes. Late-1970s brick kitchens, hall baths, and floors that carpet used to hide are the usual remodel. Cabinets are ordered to the openings we measure. Water damage restoration follows when a leak is the reason for the call.',
      },
      {
        q: 'Can you remodel a Copperfield deck?',
        a: 'Yes, as exterior carpentry on the existing yard. We look at the ledger, the slope, and where water already goes. A deck is not a room addition and not a new house slab. Many streets also have an association that reviews exterior work.',
      },
      {
        q: 'Are Copperfield slabs the same as newer Cypress slabs?',
        a: 'Usually not. Copperfield houses from the late 1970s and the 1980s sit on conventional concrete. Newer Cypress slabs are often post-tension. Moving a drain is a different job in each one.',
      },
      {
        q: 'Who permits work in Copperfield?',
        a: 'Copperfield is in the City of Houston, so a permit, when the work needs one, comes from Houston. An association on many of these streets reviews the exterior. We confirm the address.',
      },
      {
        q: 'Does Copperfield flood?',
        a: 'Bear Creek and the Addicks Reservoir pool are south of Clay Road. Low ground closer to that water has taken storm water. Many streets inside Copperfield have not. We start with where water entered this house. We are not public adjusters. Your insurer decides coverage.',
      },
    ],
    alsoLead: [
      { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
      { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
      { href: '/kitchen-remodeling-copperfield-tx', label: 'Kitchen remodeling in Copperfield' },
      { href: '/bathroom-remodeling-copperfield-tx', label: 'Bathroom remodeling in Copperfield' },
      { href: '/patios-decks-copperfield-tx', label: 'Patios and decks in Copperfield' },
    ],
    ctaTitle: 'Planning a Copperfield remodel?',
    ctaBody: 'Call (713) 909-0034 to request an estimate. We schedule from our office in west Houston.',
  },
  'sienna-tx': {
    title: 'Sienna Kitchen & Bath Remodel',
    description:
      'Sienna kitchen, bath, and floor remodeling along Sienna Parkway, then restoration. Missouri City permits. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in Sienna is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, and floor remodeling', 'in Sienna, TX'],
    aboutHeading: 'Sienna houses along the lakes and Sienna Parkway.',
    servicesHeading: 'Kitchens, baths, and floors in Sienna.',
    faqHeading: 'Sienna remodeling questions.',
    paragraphs: [
      'Sienna remodeling starts with the kitchen, the bathroom, the floors, and the cabinets in those rooms. Restoration and water damage come second. Sienna, the community once called Sienna Plantation, sits in Missouri City in Fort Bend County. It is not Quail Valley. Sienna started in the 1990s and kept building. Earlier sections closer to Highway 6 are a different size of house from the later sections farther south. A lot of the newer concrete is post-tension. The earlier slabs are often a different pour.',
      'Kitchens in the later houses were built open, with an island. The remodel is cabinets, counters, light, and a floor that meets the next room. Kitchens in the earlier sections can be more closed. Baths are primary suites and smaller hall baths. Waterproofing comes before the tile. A tub that becomes a shower still needs a pan and a slope. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that remodel.',
      'The ground is Fort Bend clay, flat and full of lakes that double as detention. Steep Bank Creek drains the southern part of the community. Many houses have never taken water. Some low streets have. Water from outside and a supply leak are different events. We document the damage and work with your insurance company as your contractor. We are not public adjusters. Your insurer makes the final coverage decision.',
      'Sienna is in the City of Missouri City, not in Houston and not in Sugar Land. Missouri City issues the permit. An association here reviews roof color, paint, and fences. A kitchen inside the house is usually outside that review. The drive from our office in west Houston is south, longer than the drive to Sugar Land.',
      'See [kitchen remodeling in Sienna](/kitchen-remodeling-sienna-tx), [bathroom remodeling in Sienna](/bathroom-remodeling-sienna-tx), [Missouri City](/missouri-city-tx), [kitchen remodeling](/kitchen-remodeling), and [bathroom remodeling](/bathroom-remodeling). Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. There is no second office in Sienna.',
    ],
    faqs: [
      {
        q: 'Do you remodel kitchens, baths, and floors in Sienna?',
        a: 'Yes. Open kitchens in later sections, earlier rooms closer to Highway 6, primary baths, and slab floors are the remodel work. Water damage restoration is the next call when the house is wet.',
      },
      {
        q: 'Is Sienna permitted by Houston or by Sugar Land?',
        a: 'Neither. Sienna is in Missouri City, and Missouri City issues the permit. Sugar Land is nearby and has its own pages. We confirm the address.',
      },
      {
        q: 'Are Sienna slabs post-tension?',
        a: 'Many of the later ones are. Cables in the concrete change whether a shower or a sink can move. Earlier sections, closer to Highway 6, are often a different pour. We look at your house before we say a layout will work.',
      },
      {
        q: 'Is Sienna the same as Quail Valley?',
        a: 'No. Quail Valley is the older Missouri City area. Sienna is the master-planned community along Sienna Parkway. Both are scheduled from our office in west Houston. The houses are not the same. We are not public adjusters.',
      },
    ],
    alsoLead: [
      { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
      { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
      { href: '/kitchen-remodeling-sienna-tx', label: 'Kitchen remodeling in Sienna' },
      { href: '/bathroom-remodeling-sienna-tx', label: 'Bathroom remodeling in Sienna' },
      { href: '/missouri-city-tx', label: 'Missouri City remodeling' },
    ],
    ctaTitle: 'Planning a Sienna remodel?',
    ctaBody: 'Call (713) 909-0034 to request an estimate. We schedule from our office in west Houston.',
  },
};

export const slippingAreaHubSeo: Record<string, AreaOverride> = {
  'river-oaks-tx': {
    title: 'River Oaks Kitchen & Bath Remodel',
    description:
      'River Oaks kitchen, bath, and wood floor remodeling for formal rooms, then water damage restoration. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in River Oaks, including 77019 and 77027, is scheduled from our office in west Houston. Water damage restoration is next when a leak or storm water is the job.',
    heroTitle: ['Kitchen, bath, and wood floors', 'in River Oaks, TX'],
    aboutHeading: 'Formal rooms, cabinets, and wood floors.',
    servicesHeading: 'River Oaks kitchens, baths, and floors.',
    servicesIntro:
      'Kitchens, baths, cabinets, and wood floors lead. Water damage restoration is the work that starts with drying, not with a finish selection.',
    paragraphs: [
      'River Oaks remodeling starts with the kitchen, the bathroom, the wood floors, and the cabinets in those formal rooms. Restoration and water damage come second. River Oaks is a Houston neighborhood inside the Loop, east of our office in west Houston. The houses are large custom homes and older estate houses. Kitchen remodeling in River Oaks is often a long cabinet run, a pantry, and a dining room the kitchen still has to respect. Searchers asking for a River Oaks kitchen remodel or cabinet repair in River Oaks are asking about that millwork, not a suburban island plan copied onto this house.',
      'Foundations are not one type. Older houses may stand on piers. Later work may be a slab. We identify the structure before a drain is drawn in a new place. Flooring in the public rooms is often hardwood that has been refinished more than once. Searchers asking for wood floor repairs or wood floor refinishing in River Oaks need thickness checked before another sanding. Grout repair in a gallery or a bath is a different visit from a full floor replacement. Interior remodeling stays inside the existing footprint.',
      'The neighborhood is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. Some properties also have a deed restriction for what the street sees. A kitchen or a bathroom inside the house is usually outside that review. Buffalo Bayou runs nearby. Low ground along the bayou has taken water when the bayou rose. A supply leak and water from outside can be different insurance questions. We are not public adjusters. Your insurer decides coverage.',
      'See [kitchen remodeling in River Oaks](/kitchen-remodeling-river-oaks-tx), [bathroom remodeling in River Oaks](/bathroom-remodeling-river-oaks-tx), [wood flooring in River Oaks](/wood-flooring-river-oaks-tx), [kitchen remodeling](/kitchen-remodeling), and [wood flooring](/wood-flooring). Nearby houses are different plans: [Memorial](/memorial-tx), [West University](/west-university-tx), and [Bellaire](/bellaire-tx). Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Visits are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Do you remodel River Oaks kitchens, baths, and wood floors?',
        a: 'Yes. Cabinet runs, formal dining rooms, primary baths, and hardwood in the public rooms are the remodel work. Water damage restoration follows when a leak is the job. 77019 and 77027 are the ZIP codes named on this page.',
      },
      {
        q: 'Can you repair or refinish wood floors in River Oaks?',
        a: 'When the boards are thick enough and the floor is sound. We measure wear, cups, and the step at a sunroom before we recommend another sanding. A floor sanded too thin is a replacement, planned with the rooms it meets.',
      },
      {
        q: 'Can you repair cabinets or grout in a River Oaks house?',
        a: 'Yes, when the boxes or the joints are the problem. Cabinet repair is measured against the millwork that is staying. Grout repair is not a substitute for waterproofing behind a wet wall. We say which job this room needs.',
      },
      {
        q: 'Who permits a River Oaks job?',
        a: 'The City of Houston, when the work needs a permit. Some properties also have a deed restriction for the exterior. A kitchen inside the house is usually outside that review. We read the address.',
      },
      {
        q: 'What comes after a leak in River Oaks?',
        a: 'Drying is first. Buffalo Bayou is the drainage question for low ground, and an interior supply leak is a different map. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate.',
      },
    ],
    postalCodes: ['77019', '77027'],
  },
  'the-heights-tx': {
    title: 'Heights Kitchen & Floor Remodel',
    description:
      'The Heights kitchen, bath, and wood floor remodeling for bungalows and infill, then restoration. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in The Heights, including 77008 and 77009, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, and wood floors', 'in The Heights, TX'],
    aboutHeading: 'Bungalow kitchens and wood floors over a crawl space.',
    servicesHeading: 'Heights kitchens, baths, and floors.',
    servicesIntro:
      'Kitchens, baths, and wood floors lead. Water damage restoration is the call when the house is wet and has to dry before anything is finished.',
    paragraphs: [
      'The Heights remodeling starts with the kitchen, the bathroom, the wood floors, and the cabinets in those rooms. Restoration and water damage come second. The Heights is an inner-loop neighborhood north of downtown. The street mixes bungalows and newer two-story houses, and they do not share a kitchen. A bungalow room is often small, out of square, and sitting on pier-and-beam. A new two-story house on the next lot is often a slab with an open first floor. Searchers asking for a Heights kitchen renovation are asking which of those buildings this is.',
      'On a pier-and-beam bungalow the crawl space is the reason a drain can sometimes move without a concrete saw. The floor still has to stay level when a wall comes out. Searchers asking for wood floor repairs in The Heights need soft boards and humps at piers checked before anyone talks about sanding. A bungalow floor is often not flat until it is sistered or leveled. Interior remodeling stays inside the existing footprint. We do not add a room as part of that kitchen or floor.',
      'The Heights is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. Designated blocks also have a historic-district review, mostly for what the street sees. A kitchen or a bathroom inside the house is usually outside that review. White Oak Bayou runs nearby. Low ground nearer the bayou has taken storm water. A supply line in an old wall and water that rose outside are different visits. We are not public adjusters. Your insurer decides coverage.',
      'See [kitchen remodeling in The Heights](/kitchen-remodeling-the-heights-tx), [bathroom remodeling in The Heights](/bathroom-remodeling-the-heights-tx), [wood flooring in The Heights](/wood-flooring-the-heights-tx), [kitchen remodeling](/kitchen-remodeling), and [wood flooring](/wood-flooring). Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Visits are scheduled from our office in west Houston. There is no storefront in The Heights.',
    ],
    faqs: [
      {
        q: 'Do you remodel Heights kitchens, baths, and wood floors?',
        a: 'Yes. Bungalow kitchens, crawl-space baths, and wood floors over joists are the remodel work. A new two-story house on the same block is scoped separately. 77008 and 77009 are the ZIP codes named on this page.',
      },
      {
        q: 'Can you repair wood floors in The Heights?',
        a: 'Yes, after we see the boards and the joists. Soft spots at piers, later layers over original pine, and a floor that moves with the season are different repairs. Sanding is the plan only when the boards are sound.',
      },
      {
        q: 'Can you renovate a closed bungalow kitchen in The Heights?',
        a: 'Yes. A small pier-and-beam kitchen, a sink that may still sit on an outside wall, and corners that are not square are measured before cabinets are ordered. Opening the wall is structure, not paint.',
      },
      {
        q: 'Who permits work in The Heights?',
        a: 'The City of Houston, when the work needs a permit. Some blocks also have a historic-district review for the exterior. We confirm the block before exterior materials are ordered.',
      },
      {
        q: 'How do you treat water near White Oak Bayou?',
        a: 'We start with this house. Low ground nearer the bayou has taken storm water in past tropical storms. A supply leak under a bungalow is a different visit. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate.',
      },
    ],
    postalCodes: ['77008', '77009'],
  },
  'conroe-tx': {
    title: 'Conroe Kitchen & Bath Remodels',
    description:
      'Conroe kitchen and bathroom remodels plus floors in 77301 and 77304, then water damage restoration. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in Conroe, including 77301 and 77304, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is what you are calling about.',
    heroTitle: ['Kitchen and bathroom remodeling', 'in Conroe, TX'],
    aboutHeading: 'Conroe kitchens, baths, and floors.',
    servicesHeading: 'Kitchen and bathroom remodels in Conroe.',
    servicesIntro:
      'These links open each Conroe service. Kitchens, baths, and floors come first, then water damage and roofing. The visit is still one address.',
    paragraphs: [
      'Conroe remodeling leads with kitchens, bathrooms, floors, and the cabinets in those rooms. Water damage restoration is second, for a leak or for water that came in from outside. Searchers asking for kitchen and bathroom remodels near Conroe are asking about those rooms, not a generic contractor page. A kitchen is planned before anything is ordered: cabinets, counters, and the floor. A bathroom gets its waterproofing before the tile you see. Interior remodeling stays inside the existing footprint.',
      'Conroe is the Montgomery County seat, north of The Woodlands on Interstate 45. 77301 and 77304 are the ZIP codes for this page. The City of Conroe permits work inside the city. A lot in unincorporated Montgomery County uses the county counter. We read the address. The drive from our office in west Houston is Interstate 45 north. There is no Conroe showroom.',
      'Lake Conroe is west of town. Low ground near the creeks has taken storm water in past tropical storms. Many lots only pond in a hard rain. We look at this house. A pipe leak is a different job from creek water. We are not public adjusters. Your insurer decides which policy applies if you file a claim.',
      'See [kitchen remodeling in Conroe](/kitchen-remodeling-conroe-tx), [bathroom remodeling in Conroe](/bathroom-remodeling-conroe-tx), [kitchen remodeling](/kitchen-remodeling), [bathroom remodeling](/bathroom-remodeling), and [The Woodlands](/the-woodlands-tx). Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Do you remodel kitchens and bathrooms in Conroe?',
        a: 'Yes. Kitchen and bathroom remodels, plus wood, tile, vinyl, and laminate, are the first links. Cabinets and counters are planned with the room. Water damage restoration follows when the house is wet.',
      },
      {
        q: 'Which Conroe ZIP codes are listed here?',
        a: '77301 and 77304. Conroe is in Montgomery County, north of The Woodlands. If the address is just outside those ZIP codes, call and we will confirm the visit from our office in west Houston.',
      },
      {
        q: 'Who permits a Conroe job?',
        a: 'The City of Conroe permits work inside the city. An address in unincorporated Montgomery County is a county permit. We read the address before we schedule work that needs one.',
      },
      {
        q: 'How do you treat water near Lake Conroe?',
        a: 'We ask whether water entered this house. Low ground near the creeks has taken storm water in past tropical storms. A pipe leak is a different job. We are not public adjusters. Your insurer decides coverage.',
      },
    ],
    postalCodes: ['77301', '77304'],
  },
  'league-city-tx': {
    title: 'League City Kitchen & Bath Remodel',
    description:
      'League City kitchen, bath, and floor remodeling in 77573, then home restoration. Call (713) 909-0034 today.',
    lede:
      'Kitchen, bathroom, and flooring remodeling in League City, in 77573, is scheduled from our office in west Houston. Home restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, and floor remodeling', 'in League City, TX'],
    aboutHeading: 'League City kitchens, baths, and interior renovations.',
    servicesHeading: 'League City kitchens, baths, floors, and restoration.',
    servicesIntro:
      'Kitchens, baths, and floors lead. Home restoration is the work that starts with drying, not with a finish selection.',
    paragraphs: [
      'League City remodeling starts with the kitchen, the bathroom, the floors, and the interior renovations in those rooms. Restoration comes second, after a leak or storm water. Searchers asking for home restoration or home restoration near League City still need the remodel pages first when the house is dry. Searchers asking for bathroom mirror installation in League City, TX, are usually in a bath remodel: the vanity, the light, and the mirror are planned with that wet room. See [kitchen remodeling in League City](/kitchen-remodeling-league-city-tx), [bathroom remodeling in League City](/bathroom-remodeling-league-city-tx), [wood flooring in League City](/wood-flooring-league-city-tx), [vinyl flooring in League City](/vinyl-flooring-league-city-tx), [kitchen remodeling](/kitchen-remodeling), and [bathroom remodeling](/bathroom-remodeling).',
      'League City is its own city along Interstate 45, mostly in Galveston County, with a portion in Harris County. 77573 is the ZIP code on this page. The older town sits near Main Street and FM 518. Later sections, including houses nearer Clear Lake, are larger two-story slabs, many of them post-tension. League City issues its own permits. Interior remodeling stays inside the existing footprint. We do not add a room or pour a new slab as part of that remodel.',
      'Kitchens in the newer houses were built open to the family room. An older house near FM 518 can still be a separate cook room on a conventional slab. Baths are waterproofed before tile. Floors are wood, tile, vinyl, or laminate, after we see whether the slab is flat enough. The drive from our office in west Houston is Interstate 45 south. There is no League City office. The crew comes to the property.',
      'Clear Creek and the bay are the water geography. Low ground near the creek has taken storm water in past tropical storms. Wind off Galveston Bay is a roof and exterior question, and it sits behind the remodel on this page. A remodel and a water-damage dry-out are different visits. We document the damage and work with your insurance company as your contractor. We are not public adjusters. Your insurer decides coverage.',
      'See [water damage restoration in League City](/water-damage-restoration-league-city-tx), [water damage restoration](/water-damage-restoration), and [Friendswood](/friendswood-tx) when the address is the next city south. Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Do you remodel League City kitchens, baths, and floors?',
        a: 'Yes. Those rooms lead the work: cabinets and counters, showers and vanities, and wood, tile, vinyl, and laminate. Home restoration is the next call when the house is wet. 77573 is the ZIP code named on this page.',
      },
      {
        q: 'Can you install a bathroom mirror in League City, TX?',
        a: 'Yes, as part of the bathroom remodel. The mirror, the vanity, and the light are measured to the room after the wet wall is planned. A mirror hung on a wall that is still open is a finish item, not a separate construction trade.',
      },
      {
        q: 'Who permits work in League City?',
        a: 'League City issues its own permits. Most of the city is in Galveston County, and a portion is in Harris County. We confirm the address before we pull a permit.',
      },
      {
        q: 'What should a home restoration call in League City include?',
        a: 'Where the water entered this house. Low ground near Clear Creek has taken storm water in past tropical storms. A supply leak is a different visit. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate.',
      },
    ],
    postalCodes: ['77573'],
  },
  'upper-kirby-tx': {
    title: 'Upper Kirby Kitchen & Bath Remodel',
    description:
      'Upper Kirby kitchen, bath, floor, and finish carpentry remodeling in 77098, then restoration. Call (713) 909-0034.',
    lede:
      'Kitchen, bathroom, flooring, and finish carpentry remodeling in Upper Kirby, in 77098, is scheduled from our office in west Houston. Restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, floors, and trim', 'in Upper Kirby, TX'],
    aboutHeading: 'Upper Kirby houses, townhomes, and interior updates.',
    servicesHeading: 'Upper Kirby kitchens, baths, floors, and carpentry.',
    servicesIntro:
      'Kitchens, baths, floors, and finish carpentry lead. Restoration is the call when the house is wet and has to dry before anything is finished.',
    paragraphs: [
      'Upper Kirby remodeling starts with the kitchen, the bathroom, the floors, the finish carpentry, and the interior updates in those rooms. Restoration comes second. Searchers asking for a handyman in Upper Kirby are often asking about trim, a sticking interior door, or a small repair that belongs with a remodel. Searchers asking for roofers in Upper Kirby still have roofing linked below, after the remodel work. See [kitchen remodeling in Upper Kirby](/kitchen-remodeling-upper-kirby-tx), [bathroom remodeling in Upper Kirby](/bathroom-remodeling-upper-kirby-tx), [wood flooring in Upper Kirby](/wood-flooring-upper-kirby-tx), [carpentry in Upper Kirby](/carpentry-upper-kirby-tx), [kitchen remodeling](/kitchen-remodeling), and [carpentry](/carpentry).',
      'Upper Kirby runs along Kirby Drive inside the Loop, in Harris County, east of our office in west Houston. Greenway sits on the north side of this same area, and 77098 is the ZIP code for this page. The houses and townhomes here are in Houston. West University Place is the city farther south and issues its own permits. Older houses may stand on piers. Townhomes and rebuilds are usually slab, and many of them are tall and narrow. Interior remodeling stays inside the existing footprint.',
      'Rooms in the older houses are modest, and the walls are not always square. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Finish carpentry matches the casing and the stair that the house already has. The drive is Westheimer from our office in west Houston. Streets are tight, and trees shade the curb. There is no Upper Kirby storefront.',
      'Some streets have deed restrictions. Townhome associations, where they exist, usually watch the street side. A kitchen or a bathroom inside the house is usually outside that review. A permit, when the work needs one, is a City of Houston permit. Spring hail and hard rain are the weather on these blocks. A leak under a pier house and water that came in from outside are different visits. We are not public adjusters. Your insurer decides coverage.',
      'See [River Oaks](/river-oaks-tx), [Rice Village](/rice-village-tx), and [roofing in Upper Kirby](/roofing-upper-kirby-tx) when the roof is the job. Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Do you remodel Upper Kirby kitchens, baths, floors, and trim?',
        a: 'Yes. Kitchen, bathroom, flooring, and finish carpentry lead. Interior updates in older houses and tall townhomes are measured at the address. Restoration follows when a leak is the reason for the call. 77098 is the ZIP code named on this page.',
      },
      {
        q: 'Do you handle handyman-style carpentry in Upper Kirby?',
        a: 'Finish carpentry is the work: trim, interior doors, stairs, and built-ins cut to the house. A small repair can sit with a remodel. We do not treat Upper Kirby as a general handyman list. The visit names the rooms.',
      },
      {
        q: 'Who permits work in Upper Kirby?',
        a: 'The City of Houston, when the work needs a permit. West University Place farther south issues its own permits. Some streets have deed restrictions. A townhome association, where one exists, usually watches the street side.',
      },
      {
        q: 'How do you handle water damage in Upper Kirby?',
        a: 'We start with where the water entered this house. A leak under a pier house and water from outside can be different policies. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate.',
      },
    ],
    postalCodes: ['77098'],
  },
  'west-university-tx': {
    title: 'West University Kitchen Remodel',
    description:
      'West University Place kitchen remodel and wood floor repairs in 77005, then restoration. Call (713) 909-0034 today.',
    lede:
      'Kitchen, bathroom, wood flooring, and interior remodeling in West University Place, in 77005, is scheduled from our office in west Houston. Restoration follows when a leak or storm water is the reason for the call.',
    heroTitle: ['Kitchen, bath, and wood floor remodeling', 'in West University Place, TX'],
    aboutHeading: 'West University kitchens, baths, and wood floor repairs.',
    servicesHeading: 'West University kitchens, baths, and wood floors.',
    servicesIntro:
      'Kitchens, baths, and wood floors lead. Restoration is the path when the house has to dry first.',
    paragraphs: [
      'West University remodeling starts with the kitchen, the bathroom, the wood floors, the floor repairs, and the interior renovations in those compact rooms. Restoration comes second. Searchers asking for a West University kitchen remodel are asking about a cottage kitchen under one window, or a later house built to the setbacks. Searchers asking for wood floor repairs in West University need thickness, soft boards, and the step at a later addition checked before anyone talks about sanding. See [kitchen remodeling in West University](/kitchen-remodeling-west-university-tx), [bathroom remodeling in West University](/bathroom-remodeling-west-university-tx), [wood flooring in West University](/wood-flooring-west-university-tx), [kitchen remodeling](/kitchen-remodeling), and [wood flooring](/wood-flooring).',
      'West University Place is its own city in Harris County, inside the Loop, near Rice Village and Bellaire, east of our office in west Houston. 77005 is the ZIP code for this page. Original houses may be pier-and-beam. Rebuilds are commonly slab. Older walls are not always square, and plaster does not patch like drywall. West University Place issues its own permits. That desk is not the City of Houston counter. Interior remodeling stays inside the existing footprint. We do not add a room as part of that kitchen or floor.',
      'A cottage kitchen starts with out-of-square corners and a sink that may still sit under a single window. Opening the room to the dining space is a beam and a floor question. Cabinets are scribed to plaster that is not flat. Wood floors in the older houses are a conversation about which boards are thick enough to sand, which are soft over a pier, and how the floor meets a later addition. Door swings on a small lot are already tight, so a thicker floor is checked against every door we are keeping.',
      'The drive is the Westpark Tollway east from our office in west Houston. Streets are tight. There is no West University storefront. Brays Bayou is the drainage corridor. Low ground nearer the bayou has taken storm water in past tropical storms. A leak under a cottage and water that rose outside are different visits. We are not public adjusters. Your insurer decides coverage.',
      'Nearby houses are different plans: [Bellaire](/bellaire-tx), [River Oaks](/river-oaks-tx), and [Rice Village](/rice-village-tx). Call (713) 909-0034 to request an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Do you remodel West University kitchens, baths, and wood floors?',
        a: 'Yes. Compact cottage kitchens, later rebuilt rooms, primary baths, and wood floor repairs are the remodel work. Restoration follows when a leak is the job. 77005 is the ZIP code named on this page.',
      },
      {
        q: 'Can you repair wood floors in West University Place?',
        a: 'Yes, after we see the boards and the joists or the slab. Soft spots over a pier, a floor sanded thin, and a step at a later addition are different repairs. Sanding is the plan only when the boards are sound.',
      },
      {
        q: 'Can you remodel a West University kitchen?',
        a: 'Yes. A cottage kitchen under one window and a taller rebuilt kitchen on the next lot are different drawings. Cabinets are scribed to the walls that are there. Opening a dining wall is structure, not paint.',
      },
      {
        q: 'Who permits work in West University Place?',
        a: 'West University Place issues its own permits when the work needs one. That desk is separate from Houston and from Bellaire. We confirm the address.',
      },
      {
        q: 'How do you handle water damage in West University?',
        a: 'We start with where the water entered this house. A leak under a cottage and water from Brays Bayou can be different policies. We are not public adjusters. Your insurer decides coverage. Call (713) 909-0034 to request an estimate.',
      },
    ],
    postalCodes: ['77005'],
  },
};

const blocked =
  /77082|281[-.\s]?748[-.\s]?0227|free estimate|\bmold\b|\bcertified\b|\bauthorized\b|\bpreferred\b|\bpartner\b|\bdealer\b|\bguarantee|\bendorsed\b|\bofficial\b|\bInc\./i;

function reorderServices(services: NeighborhoodPage['services']) {
  const rank = new Map<string, number>(remodelFirst.map((label, index) => [label, index]));
  return [...services].sort(
    (a, b) => (rank.get(a.label) ?? 50) - (rank.get(b.label) ?? 50),
  );
}

function mergeAlso(
  lead: readonly NeighborhoodLink[],
  existing: readonly NeighborhoodLink[],
): NeighborhoodLink[] {
  const seen = new Set<string>();
  const next: NeighborhoodLink[] = [];
  for (const link of [...lead, ...existing]) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    next.push(link);
  }
  return next;
}

function assertHubCopy(path: string, title: string, description: string, blob: string) {
  if (!titleFits(title)) throw new Error(`Slipping hub title does not fit: ${title}`);
  if (description.length > 155) {
    throw new Error(`Slipping hub description is ${description.length}: ${path}`);
  }
  if (blocked.test(blob)) {
    throw new Error(`${path} slipping hub copy uses a blocked phrase: ${blob.match(blocked)?.[0] ?? ''}`);
  }
  if (!blob.includes('(713) 909-0034')) {
    throw new Error(`${path} slipping hub copy is missing the phone`);
  }
  if (!blob.includes('our office in west Houston')) {
    throw new Error(`${path} slipping hub copy is missing the office line`);
  }
  if (!blob.includes('We are not public adjusters.')) {
    throw new Error(`${path} slipping hub copy is missing the allowed insurance phrase`);
  }
  assertCopyAllowed(path, blob);
  if (documentTitle(title).length > 60) {
    throw new Error(`Slipping hub document title is long: ${documentTitle(title)}`);
  }
}

export function applySlippingNeighborhoodSeo(page: NeighborhoodPage): NeighborhoodPage {
  const extra = slippingNeighborhoodSeo[page.slug];
  if (!extra) return page;
  const next: NeighborhoodPage = {
    ...page,
    title: extra.title,
    description: extra.description,
    lede: extra.lede,
    paragraphs: extra.paragraphs,
    faqs: extra.faqs,
    services: reorderServices(page.services),
    also: mergeAlso(extra.alsoLead, page.also),
    ctaTitle: extra.ctaTitle,
    ctaBody: extra.ctaBody,
    heroTitle: extra.heroTitle,
    aboutHeading: extra.aboutHeading,
    servicesHeading: extra.servicesHeading,
    faqHeading: extra.faqHeading,
  };
  const blob = [
    next.title,
    next.description,
    next.lede,
    next.ctaBody,
    ...next.paragraphs,
    ...next.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...next.heroTitle!,
    next.aboutHeading ?? '',
    next.servicesHeading ?? '',
    next.faqHeading ?? '',
  ].join('\n');
  assertHubCopy(page.path, next.title, next.description, blob);
  return next;
}

export function applySlippingAreaHubSeo(page: AreaPage): AreaPage {
  const extra = slippingAreaHubSeo[page.slug];
  if (!extra) return page;
  const next: AreaPage = {
    ...page,
    title: extra.title,
    description: extra.description,
    lede: extra.lede,
    paragraphs: extra.paragraphs,
    faqs: extra.faqs,
    heroTitle: extra.heroTitle,
    aboutHeading: extra.aboutHeading,
    servicesHeading: extra.servicesHeading,
    servicesIntro: extra.servicesIntro,
    postalCodes: extra.postalCodes,
  };
  const blob = [
    next.title,
    next.description,
    next.lede,
    next.servicesIntro ?? '',
    ...next.paragraphs,
    ...next.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...extra.heroTitle,
    extra.aboutHeading,
    extra.servicesHeading,
  ].join('\n');
  assertHubCopy(page.path, next.title, next.description, blob);
  return next;
}

export const slippingHubSlugs = [
  ...Object.keys(slippingNeighborhoodSeo),
  ...Object.keys(slippingAreaHubSeo),
];
