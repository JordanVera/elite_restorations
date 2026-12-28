/** Copy for area pages outside Westchase and Alief. */

export const generalAreaSlugs = [
  'energy-corridor',
  'houston',
  'katy',
  'sugar-land',
  'atascocita',
  'league-city',
  'conroe',
  'the-woodlands',
  'bellaire',
  'memorial',
  'spring-branch',
  'cinco-ranch',
  'the-heights',
  'west-university',
  'river-oaks',
  'pearland',
  'rice-village',
  'richmond',
  'upper-kirby',
  'fort-bend-county',
] as const;

export type GeneralAreaSlug = (typeof generalAreaSlugs)[number];

export type GeneralAreaNote = {
  lede: string;
  description: string;
  paragraphs: readonly string[];
  faqs: readonly { q: string; a: string }[];
};

export const generalAreaNotes: Record<GeneralAreaSlug, GeneralAreaNote> = {
  houston: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Houston is scheduled from our office in west Houston. Water damage restoration follows when a leak or a storm is the reason for the call.',
    description:
      'Houston remodeling for kitchens, baths, and floors, then water damage restoration. Family-owned, serving Houston since 1993. Call (713) 909-0034.',
    paragraphs: [
      'Houston remodeling starts with the kitchen, the bathroom, and the floors. Those rooms are the work we plan first. Restoration and water damage come next, when the house needs to be dried before a room is rebuilt.',
      'Houston covers neighborhoods inside the Loop, districts along the tollways, and addresses in Harris County, with city limits that also reach Fort Bend and Montgomery counties. This page is the city. The visit is one address.',
      'A kitchen remodel is cabinets, counters, and the floor that meets them, planned as one room. Houston kitchen remodeling is on the city kitchen page. A bathroom is the shower, the vanity, and the tile, waterproofed before the finish. Flooring is wood, tile, vinyl, or laminate, chosen for the room after we measure the foundation on the visit.',
      'This page does not publish a ZIP list. A Houston address carries its own ZIP code, and that code is the one on the house. The floor plan is whatever is at that address.',
      'Water damage is the restoration work: a supply leak, an appliance, or water that came in during a storm. We find where it went, dry the structure, and repair what you hire. If insurance is part of the loss, we document the damage and give your insurer a repair estimate. Your insurer decides coverage.',
      'Visits are scheduled from our office in west Houston. There is no separate showroom. Call (713) 909-0034. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open each Houston service, with kitchens, baths, and floors first.',
    ],
    faqs: [
      {
        q: 'What remodeling do you schedule in Houston?',
        a: 'Kitchens, bathrooms, and floors lead the list: cabinets and counters, showers and vanities, and wood, tile, vinyl, and laminate. Water damage restoration and the other trades are on the same list, each with a Houston page. The scope comes from the visit.',
      },
      {
        q: 'Why is there no ZIP list on the Houston page?',
        a: 'Houston addresses use many ZIP codes. The one that matters is the one on your house. Tell us the address and we schedule the visit from our office in west Houston.',
      },
      {
        q: 'How is a water-damage visit different from a remodel?',
        a: 'A remodel starts with the room you want to change. A water visit starts with where the water entered and stays on drying until the structure is dry. The rebuild, if you hire it, comes after that. Your insurer decides any claim.',
      },
      {
        q: 'Where do you schedule Houston work from?',
        a: 'From our office in west Houston. The visit is at the property. Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  katy: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Katy, including 77494, 77493, and 77450, is scheduled from our office in west Houston. Water damage restoration is the next call when a leak or storm water is the problem.',
    description:
      'Katy remodeling for kitchens, baths, and floors in 77494, 77493, and 77450, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Katy remodeling leads with the kitchen, the bathroom, and the floors. Restoration and water damage are the work that follows a leak or a storm.',
      'Katy sits west of our office in west Houston, along Interstate 10 and the Grand Parkway, across Harris, Fort Bend, and Waller counties. 77494, 77493, and 77450 are ZIP codes we use for this area. Katy is its own city, so a permit, when the work needs one, comes from the city on the address.',
      'A kitchen here is planned as one room: layout, cabinets, counters, and the floor that meets them. A bathroom is waterproofed before the tile. Wood, tile, vinyl, and laminate each need a flat substrate, and we measure that on the visit.',
      'The drive from the office is Interstate 10 or the Westpark Tollway. There is no Katy storefront. The visit is at the house.',
      'Water damage in Katy is usually a supply line, an appliance, or rain that found a way in. We map the wet area, dry it, and repair what you hire. Creek-side streets can hold storm water. We look at this address. Your insurer decides coverage.',
      'Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034 to schedule an estimate. The service links below start with kitchens, baths, and floors in Katy, then water damage and the rest of the trades.',
    ],
    faqs: [
      {
        q: 'Which Katy ZIP codes does this page cover?',
        a: '77494, 77493, and 77450. If your Katy address uses another ZIP code, call with the address anyway. We schedule the visit from our office in west Houston and confirm the house.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in Katy?',
        a: 'Yes. Those three lead the work: kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate floors. Each has a Katy page linked below, and the Houston service page is linked beside them.',
      },
      {
        q: 'What about water damage in Katy?',
        a: 'That visit starts with where the water entered. We dry the structure and repair what you hire. A supply leak and storm water can be different insurance policies. Your insurer decides coverage.',
      },
      {
        q: 'Is there a Katy office?',
        a: 'No. Visits are scheduled from our office in west Houston. The drive is Interstate 10 or the Westpark Tollway. Call (713) 909-0034 to schedule an estimate. Family-owned, serving Houston since 1993.',
      },
    ],
  },
  'sugar-land': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Sugar Land, including 77479, 77478, and 77498, is scheduled from our office in west Houston. Water damage restoration comes next when the call is a leak or storm water.',
    description:
      'Sugar Land remodeling for kitchens, baths, and floors in 77479, 77478, and 77498, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Sugar Land remodeling starts in the kitchen, the bathroom, and the floors. Those are the rooms we plan first. Restoration and water damage are scheduled when water is the reason for the visit.',
      'Sugar Land is a city in Fort Bend County, south of our office in west Houston. The usual drive is Highway 6 or the Fort Bend Tollway. 77479, 77478, and 77498 are the ZIP codes for this page. Sugar Land issues its own permits.',
      'Kitchen work is cabinets, counters, and the flooring that ties the room together. Bathroom work is the shower or tub, the vanity, and tile over a waterproof layer. Flooring is wood, tile, vinyl, or laminate, installed after we check the slab.',
      'Drainage in this part of Fort Bend runs toward Oyster Creek and, farther west, the Brazos. Some streets sit lower than others. We ask what happened at this house. A supply leak and water that rose outside are different visits.',
      'If insurance is involved, we photograph the damage and give your insurer a repair estimate. Your insurer decides what the policy pays. We repair what you hire.',
      'There is no Sugar Land showroom. Call (713) 909-0034. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Which Sugar Land ZIP codes are on this page?',
        a: '77479, 77478, and 77498. Bring the address if the ZIP is different. The visit is still scheduled from our office in west Houston.',
      },
      {
        q: 'Can you remodel a Sugar Land kitchen, bath, and floors?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and the flooring trades are the first links below, each on its own Sugar Land page. Water damage restoration follows those links.',
      },
      {
        q: 'Who permits work in Sugar Land?',
        a: 'Sugar Land issues its own permits when the work needs one. We confirm the address before we treat the job as a Houston permit. Interior remodeling is still measured at the house.',
      },
      {
        q: 'How do you handle water damage in Sugar Land?',
        a: 'We start with where the water entered this house. Oyster Creek and the Brazos are the drainage around the city. A leak inside and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  atascocita: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Atascocita, in 77346, is scheduled from our office in west Houston. Water damage restoration is next when a leak or storm water near Lake Houston is the job.',
    description:
      'Atascocita remodeling for kitchens, baths, and floors in 77346, then water damage restoration. Family-owned since 1993. Call (713) 909-0034.',
    paragraphs: [
      'Atascocita remodeling leads with kitchens, bathrooms, and floors. Water damage restoration follows when the house is wet and has to dry before a room is rebuilt.',
      'Atascocita is in unincorporated Harris County, along FM 1960 between Humble and Lake Houston. 77346 is the ZIP code for this page. A permit follows the Harris County address.',
      'The drive from our office in west Houston is Interstate 69 to FM 1960. There is no Atascocita storefront. The visit is at the property.',
      'A kitchen is cabinets, counters, and the floor, planned together. A bathroom is waterproofed before the finish tile. Wood, tile, vinyl, and laminate are the flooring choices, and the substrate decides which one will lie flat.',
      'Lake Houston is the east edge. Low ground nearer the lake has taken storm water in past tropical storms. Streets farther west have not all seen the same water. We start with this address. A pipe leak and water from outside can be different insurance policies. Your insurer decides.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open kitchens, baths, and floors in Atascocita first, then water damage and the other trades.',
    ],
    faqs: [
      {
        q: 'What ZIP code is this Atascocita page for?',
        a: '77346. Atascocita is in unincorporated Harris County along FM 1960, between Humble and Lake Houston. We schedule the visit from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens and baths in Atascocita?',
        a: 'Yes, and flooring with them. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have an Atascocita page. Water damage restoration is on the list after those.',
      },
      {
        q: 'Does Lake Houston change a water-damage visit?',
        a: 'It changes the question we ask. Low ground nearer the lake has taken storm water in past tropical storms. A street farther west may only have a pipe leak. We look at this house. Your insurer decides coverage.',
      },
      {
        q: 'Who issues a permit in Atascocita?',
        a: 'The permit follows the unincorporated Harris County address. We confirm that on the visit before any work that needs one. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  'league-city': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in League City, in 77573, is scheduled from our office in west Houston. Water damage restoration is the follow-up when a leak or storm water is the call.',
    description:
      'League City remodeling for kitchens, baths, and floors in 77573, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'League City remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage are the next part of the work when water has to be dried and the room rebuilt.',
      'League City is its own city along Interstate 45, mostly in Galveston County, with a portion in Harris County. 77573 is the ZIP code on this page. League City issues its own permits.',
      'The drive from our office in west Houston is Interstate 45 south. There is no League City office. The crew comes to the property.',
      'Kitchens are laid out before cabinets and counters are ordered. Bathrooms are waterproofed before tile. Floors are wood, tile, vinyl, or laminate, after we see whether the slab is flat enough for the material you want.',
      'Clear Creek and the bay are the water geography. Low ground near the creek has taken storm water in past tropical storms. Wind off Galveston Bay is a roof and exterior question, and it sits behind the remodel on this page. A remodel and a water-damage dry-out are different visits.',
      'Call (713) 909-0034. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Which ZIP code does the League City page use?',
        a: '77573. League City is its own city along Interstate 45, mostly in Galveston County, with a portion in Harris County. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Will you remodel a League City kitchen, bath, or floor?',
        a: 'Yes. Those pages are linked first: kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate. Water damage restoration is linked after them.',
      },
      {
        q: 'What should a water call in League City include?',
        a: 'Where the water entered this house. Low ground near Clear Creek has taken storm water in past tropical storms. A supply leak is a different visit. Your insurer decides any claim. We dry and repair what you hire.',
      },
      {
        q: 'How far is the drive from the office?',
        a: 'The usual road is Interstate 45 south from our office in west Houston. There is no League City storefront. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  conroe: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Conroe, including 77301 and 77304, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is what you are calling about.',
    description:
      'Conroe remodeling for kitchens, baths, and floors in 77301 and 77304, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Conroe remodeling leads with kitchens, bathrooms, and floors. Water damage restoration is second, for a leak or for water that came in from outside.',
      'Conroe is the Montgomery County seat, north of The Woodlands on Interstate 45. 77301 and 77304 are the ZIP codes for this page. The City of Conroe permits work inside the city. A lot in unincorporated Montgomery County uses the county counter. We read the address.',
      'The drive from our office in west Houston is Interstate 45 north. There is no Conroe showroom.',
      'A kitchen is planned before anything is ordered: cabinets, counters, and the floor. A bathroom gets its waterproofing before the tile you see. Wood, tile, vinyl, and laminate are installed for the room, after we measure the house.',
      'Lake Conroe is west of town. Low ground near the creeks has taken storm water in past tropical storms. Many lots only pond in a hard rain. We look at this house. Your insurer decides which policy applies if you file a claim.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993.',
    ],
    faqs: [
      {
        q: 'Which Conroe ZIP codes are listed here?',
        a: '77301 and 77304. Conroe is in Montgomery County, north of The Woodlands. If the address is just outside those ZIP codes, call and we will confirm the visit from our office in west Houston.',
      },
      {
        q: 'Do kitchens, baths, and floors come before restoration?',
        a: 'On this page, yes. Kitchen remodeling, bathroom remodeling, and the flooring pages are the first links. Water damage restoration is the next group, then roofing and the other trades. The visit still follows what you called about.',
      },
      {
        q: 'Who permits a Conroe job?',
        a: 'The City of Conroe permits work inside the city. An address in unincorporated Montgomery County is a county permit. We read the address before we schedule work that needs one.',
      },
      {
        q: 'How do you treat water near Lake Conroe?',
        a: 'We ask whether water entered this house. Low ground near the creeks has taken storm water in past tropical storms. A pipe leak is a different job. Your insurer decides coverage. We dry and repair what you hire.',
      },
    ],
  },
  'the-woodlands': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in The Woodlands, including 77380, 77381, and 77382, is scheduled from our office in west Houston. Water damage restoration is next when a leak or storm water is the job.',
    description:
      'The Woodlands remodeling for kitchens, baths, and floors in 77380, 77381, and 77382, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Remodeling in The Woodlands starts with the kitchen, the bathroom, and the floors. Restoration and water damage come after that, when the structure has to be dried before a room is finished.',
      'The Woodlands is mostly in Montgomery County, with a southern portion in Harris County, north of our office in west Houston. 77380, 77381, and 77382 are the ZIP codes for this page. The drive is the Beltway to Interstate 45, or the Grand Parkway.',
      'Village sections can require a review for exterior color, roofing, and fences. A kitchen or a bathroom inside the house is usually outside that review. We ask before exterior materials are ordered. Interior remodeling is measured at the house.',
      'Pines over the roof drop limbs and hold shade. That belongs in a roof conversation after a storm. The kitchen is planned on its own visit. Roofing is one trade in the list below. Kitchens, baths, and floors lead.',
      'Creeks such as Panther Branch and Spring Creek touch parts of the community. We ask whether water entered at this address. A supply leak and creek water are different jobs, and your insurer decides coverage.',
      'There is no showroom in The Woodlands. Call (713) 909-0034. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Which Woodlands ZIP codes does this page name?',
        a: '77380, 77381, and 77382. The Woodlands is mostly in Montgomery County, with a southern portion in Harris County. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Can you remodel a Woodlands kitchen, bath, and floors?',
        a: 'Yes. Those are the first service links: kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate, each with a Woodlands page. Water damage restoration is linked after them.',
      },
      {
        q: 'Do village rules cover a kitchen remodel?',
        a: 'A review is common for exterior color, roofing, and fences. A kitchen or a bathroom inside the house is usually outside that review. We ask before exterior materials are ordered, and we still measure the room.',
      },
      {
        q: 'What comes after the remodel on this page?',
        a: 'Water damage restoration: where the water entered, drying, and the repair you hire. Roofing, siding, and the other trades are linked further down. Your insurer decides any claim. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  bellaire: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Bellaire, in 77401, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'Bellaire remodeling for kitchens, baths, and floors in 77401, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Bellaire remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'Bellaire is its own city in Harris County, on both sides of the West Loop, east of our office in west Houston. 77401 is the ZIP code for this page. Bellaire issues its own permits. We confirm the address before we treat the job as a Houston permit.',
      'Lots are smaller than a suburban section farther west. Older rooms are not always square, and a later rebuild on the same street can be a different plan. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive is the Westpark Tollway or Bellaire Boulevard, toward Bellaire City Hall. There is no Bellaire storefront. The visit is at the property.',
      'Brays Bayou runs along the area. Parts of Bellaire have taken storm water in past tropical storms. Blocks farther from the bayou did not all see the same water. A supply leak and water that rose outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open kitchens, baths, and floors in Bellaire first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'What ZIP code is this Bellaire page for?',
        a: '77401. Bellaire is its own city in Harris County, on both sides of the West Loop. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in Bellaire?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have a Bellaire page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in Bellaire?',
        a: 'Bellaire issues its own permits when the work needs one. That desk is not the City of Houston counter next door. We confirm the address. Interior remodeling is still measured at the house.',
      },
      {
        q: 'How do you handle water damage in Bellaire?',
        a: 'We start with where the water entered this house. Brays Bayou is the drainage along the city. A leak inside and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  memorial: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Memorial, including 77079 and 77024, is scheduled from our office in west Houston. Water damage restoration is next when a leak or storm water is the job.',
    description:
      'Memorial remodeling for kitchens, baths, and floors in 77079 and 77024, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Memorial remodeling leads with the kitchen, the bathroom, and the floors. Water damage restoration follows when the structure has to dry before a room is finished.',
      'Memorial is the large-lot area in Harris County along Memorial Drive, between the Energy Corridor and the Loop, east of our office in west Houston. 77079 and 77024 are the ZIP codes for this page. The drive is Memorial Drive or Interstate 10, toward Memorial City. There is no Memorial showroom.',
      'Houses here are mostly two-story, on slabs, with kitchens and primary baths larger than on a one-story ranch. We measure the room before we plan cabinets, counters, or a shower. Flooring is wood, tile, vinyl, or laminate, after we check whether the slab is flat enough for the material you want.',
      'Much of Memorial is in the City of Houston. Bunker Hill, Piney Point, and Hunters Creek are separate cities beside it, and each permits its own addresses. We read the address. Some streets add a review for the exterior. A kitchen or a bathroom inside the house is usually outside that review.',
      'Mature oaks shade many of these roofs. Limbs and leaves in the valleys belong in a roof conversation, which is a separate visit from the kitchen. Low ground along Buffalo Bayou has taken water when the bayou rose. Houses set higher on the same street did not all see the same water. Your insurer decides which policy applies.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston.',
    ],
    faqs: [
      {
        q: 'Which Memorial ZIP codes does this page name?',
        a: '77079 and 77024. Memorial sits along Memorial Drive between the Energy Corridor and the Loop. If the address uses another ZIP code, call and we will confirm the visit from our office in west Houston.',
      },
      {
        q: 'Can you remodel a Memorial kitchen, bath, and floors?',
        a: 'Yes. Those are the first links: kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate, each with a Memorial page. Water damage restoration and roofing are linked after them. The Houston service pages are listed beside the city pages.',
      },
      {
        q: 'Who permits a Memorial job?',
        a: 'Much of Memorial is in the City of Houston, so the permit is a Houston permit when the work needs one. Bunker Hill, Piney Point, and Hunters Creek are separate cities with their own counters. We read the address before we schedule work that needs a permit.',
      },
      {
        q: 'What comes after the remodel on a Memorial visit?',
        a: 'Water damage restoration: where the water entered, drying, and the repair you hire. Buffalo Bayou is the drainage question for low ground. Roofing is one of the trades linked further down. Your insurer decides any claim. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  'spring-branch': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Spring Branch, including 77043, 77055, 77080, and 77092, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the call.',
    description:
      'Spring Branch remodeling for kitchens, baths, and floors in 77043, 77055, 77080, and 77092, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Spring Branch remodeling starts in the kitchen, the bathroom, and the floors. Restoration and water damage are scheduled when water is the reason for the visit.',
      'Spring Branch sits in Harris County, west of the Loop along Long Point, northeast of our office in west Houston. 77043, 77055, 77080, and 77092 are the ZIP codes for this page. It is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. We confirm the address.',
      'The street mixes ranch houses and newer infill townhomes, much of it on concrete slabs. A ranch kitchen is often still a closed room. A townhome shares a wall and a stack. We look at this house before we plan cabinets, a shower that has to move, or a new floor. Wood, tile, vinyl, and laminate wait until we see the substrate.',
      'The drive is Interstate 10 toward Gessner, then Long Point. There is no Spring Branch office. The visit is at the property. A few subdivisions have deed restrictions. There is no single Spring Branch association. Interior remodeling is usually outside that review.',
      'Clay soil and flat streets pond in a hard rain. We look at the floor and the grade at this address. A supply leak and water that came in from outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open kitchens, baths, and floors in Spring Branch first, then water damage, roofing, and the rest of the trades.',
    ],
    faqs: [
      {
        q: 'Which Spring Branch ZIP codes are on this page?',
        a: '77043, 77055, 77080, and 77092. Spring Branch is inside the City of Houston, west of the Loop along Long Point. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do kitchens, baths, and floors come before restoration in Spring Branch?',
        a: 'On this page, yes. Kitchen remodeling, bathroom remodeling, and the flooring pages are the first links, each for Spring Branch, with the Houston service page beside them. Water damage restoration is the next group, then roofing and the other trades. The visit still follows what you called about.',
      },
      {
        q: 'Who permits work in Spring Branch?',
        a: 'The City of Houston, when the work needs a permit. A few subdivisions have deed restrictions. There is no single Spring Branch association. We confirm the address and ask about a restriction before exterior materials are ordered.',
      },
      {
        q: 'What should a water call in Spring Branch include?',
        a: 'Where the water entered this house. Flat streets pond in a hard rain. A supply leak under a slab and water that came from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'cinco-ranch': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Cinco Ranch, including 77450 and 77494, is scheduled from our office in west Houston. Water damage restoration is the next call when a leak or storm water is the problem.',
    description:
      'Cinco Ranch remodeling for kitchens, baths, and floors in 77450 and 77494, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Cinco Ranch remodeling leads with kitchens, bathrooms, and floors. Water damage restoration is second, for a leak or for water that came in from outside.',
      'Cinco Ranch is a master-planned community on the Katy side, mostly in Fort Bend County, with a portion in Harris County, west of our office in west Houston. 77450 and 77494 are the ZIP codes for this page. The drive is Westheimer Parkway or Fry Road. Cinco Ranch is closer to the office in west Houston than downtown Katy is. There is no storefront in the community.',
      'The houses are two-story plans with open kitchens, on slabs that are often post-tension. A shower or a sink that has to move starts with locating the cables before concrete is cut. If the fixture stays on its drain, the slab can stay as it is. Flooring is wood, tile, vinyl, or laminate, after we check the slab on the visit.',
      'Association rules cover a lot of the exterior: roof color, paint, fences, and often a patio or a deck. A kitchen or a bathroom inside the house is usually outside that review. The permit follows the address, in Fort Bend County or in Harris County. We read the address before we schedule work that needs one.',
      'Detention ponds and curbs take ordinary rain. They do not make one lot flood-proof. We ask what this house has seen. A supply leak and water from outside can be different insurance policies. Your insurer decides coverage.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The service links start with kitchens, baths, and floors in Cinco Ranch.',
    ],
    faqs: [
      {
        q: 'Which Cinco Ranch ZIP codes does this page use?',
        a: '77450 and 77494. Cinco Ranch is the master-planned community on the Katy side, mostly in Fort Bend County, with a portion in Harris County. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Will you remodel a Cinco Ranch kitchen, bath, or floor?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate are the first links, each on its own Cinco Ranch page. The Houston service pages are linked with them. Water damage restoration follows.',
      },
      {
        q: 'Do association rules cover a Cinco Ranch kitchen?',
        a: 'A review is common for roof color, paint, fences, and often a patio or a deck. A kitchen or a bathroom inside the house is usually outside that review. We ask before exterior materials are ordered, and we still measure the room.',
      },
      {
        q: 'What about water damage in Cinco Ranch?',
        a: 'That visit starts with where the water entered. Detention ponds handle ordinary rain. They do not tell us what this house has seen. A supply leak and water from outside can be different policies. Your insurer decides coverage. We dry and repair what you hire.',
      },
    ],
  },
  'the-heights': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in The Heights, including 77008 and 77009, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'The Heights remodeling for kitchens, baths, and floors in 77008 and 77009, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Remodeling in The Heights starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'The Heights is an inner-loop Houston neighborhood, north of downtown and east of our office in west Houston. 77008 and 77009 are the ZIP codes for this page. It is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. Designated blocks also have a historic-district review. We confirm the address and ask which block this house is on before exterior materials are ordered.',
      'The street mixes bungalows and newer two-story houses. A bungalow room is often small and not square. A newer two-story house on the same block is a different plan. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive from our office in west Houston is Interstate 10 across town, then north of downtown toward 19th Street and Yale. There is no storefront in The Heights. The visit is at the property. A kitchen or a bathroom inside the house is usually outside a historic-district review.',
      'White Oak Bayou runs nearby. Low ground nearer the bayou has taken storm water in past tropical storms. Blocks farther from the bayou did not all see the same water. A supply leak and water that rose outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open kitchens, baths, and floors in The Heights first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'Which Heights ZIP codes does this page name?',
        a: '77008 and 77009. The Heights is an inner-loop Houston neighborhood north of downtown. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in The Heights?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have a Heights page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in The Heights?',
        a: 'The City of Houston, when the work needs a permit. Designated blocks also have a historic-district review, mostly for the exterior. A kitchen or a bathroom inside the house is usually outside that review. We confirm the address before exterior materials are ordered.',
      },
      {
        q: 'How do you handle water damage in The Heights?',
        a: 'We start with where the water entered this house. White Oak Bayou is the drainage nearby. A leak inside and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'west-university': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in West University, in 77005, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'West University remodeling for kitchens, baths, and floors in 77005, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'West University remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'West University Place is its own city in Harris County, inside the Loop, near Rice Village and Bellaire, east of our office in west Houston. 77005 is the ZIP code for this page. West University Place issues its own permits. That desk is not the City of Houston counter. We confirm the address before we treat the job as a Houston permit.',
      'The blocks are established residential streets on smaller lots. An older house and a later house on the next lot are different plans. Rooms are often compact, and older walls are not always square. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive is the Westpark Tollway east from our office in west Houston. Streets are tight. There is no West University storefront. The visit is at the property. Interior remodeling is still measured at the house. The city permit, when the work needs one, follows this address.',
      'Brays Bayou is the drainage corridor. Low ground nearer the bayou has taken storm water in past tropical storms. Blocks farther from the bayou did not all see the same water. A supply leak and water that rose outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. The links below open kitchens, baths, and floors in West University first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'What ZIP code is this West University page for?',
        a: '77005. West University Place is its own city inside the Loop, near Rice Village and Bellaire. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in West University?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have a West University page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in West University Place?',
        a: 'West University Place issues its own permits when the work needs one. That desk is separate from the City of Houston. We confirm the address. Interior remodeling is still measured at the house.',
      },
      {
        q: 'How do you handle water damage in West University?',
        a: 'We start with where the water entered this house. Brays Bayou is the drainage corridor. A leak inside and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'river-oaks': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in River Oaks, including 77019 and 77027, is scheduled from our office in west Houston. Water damage restoration is next when a leak or storm water is the job.',
    description:
      'River Oaks remodeling for kitchens, baths, and floors in 77019 and 77027, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'River Oaks remodeling leads with the kitchen, the bathroom, and the floors. Water damage restoration follows when the structure has to dry before a room is finished.',
      'River Oaks is a Houston neighborhood inside the Loop, east of our office in west Houston. 77019 and 77027 are the ZIP codes for this page. It is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. Some properties also have a deed restriction or a property-owner architectural review. We read the address and ask before exterior materials are ordered.',
      'Houses here are large custom homes and older estate houses, with formal rooms and more wood trim than a typical suburban plan. We measure the room before we plan cabinets, counters, or a shower. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Flooring is wood, tile, vinyl, or laminate, after we check the floor that is there now.',
      'The drive is Westheimer or San Felipe, toward River Oaks Boulevard. There is no River Oaks showroom. The visit is at the property. A kitchen or a bathroom inside the house is usually outside that review.',
      'Buffalo Bayou runs nearby. Low ground along the bayou has taken water when the bayou rose. Houses set farther from the bayou did not all see the same water. A supply leak and water from outside can be different insurance policies. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The links below open kitchens, baths, and floors in River Oaks first, then water damage and roofing.',
    ],
    faqs: [
      {
        q: 'Which River Oaks ZIP codes does this page name?',
        a: '77019 and 77027. River Oaks is a Houston neighborhood inside the Loop. If the address uses another ZIP code, call and we will confirm the visit from our office in west Houston.',
      },
      {
        q: 'Can you remodel a River Oaks kitchen, bath, and floors?',
        a: 'Yes. Those are the first links: kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate, each with a River Oaks page. Water damage restoration and roofing are linked after them. The Houston service pages are listed beside the city pages.',
      },
      {
        q: 'Who permits a River Oaks job?',
        a: 'The City of Houston, when the work needs a permit. Some properties also have a deed restriction or a property-owner architectural review, mostly for what the street sees. A kitchen or a bathroom inside the house is usually outside that review. We read the address before exterior materials are ordered.',
      },
      {
        q: 'What comes after the remodel on a River Oaks visit?',
        a: 'Water damage restoration: where the water entered, drying, and the repair you hire. Buffalo Bayou is the drainage nearby. Roofing is one of the trades linked further down. Your insurer decides any claim. Call (713) 909-0034 to schedule an estimate.',
      },
    ],
  },
  pearland: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Pearland, including 77581, 77584, and 77588, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the call.',
    description:
      'Pearland remodeling for kitchens, baths, and floors in 77581, 77584, and 77588, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Pearland remodeling starts in the kitchen, the bathroom, and the floors. Restoration and water damage are scheduled when water is the reason for the visit.',
      'Pearland is its own city south of Houston, and south of our office in west Houston. It sits mainly in Brazoria County, with parts in Fort Bend County and Harris County. 77581, 77584, and 77588 are the ZIP codes for this page. Pearland issues its own permits. We confirm the address and the county before we treat the job as a Houston permit.',
      'Many of the houses are newer slab homes with open first floors. A kitchen is cabinets, counters, and the floor, planned together. A bathroom is waterproofed before the finish tile. Wood, tile, vinyl, and laminate are the flooring choices, and the slab decides which one will lie flat.',
      'The drive from our office in west Houston is longer than the drive to Sugar Land, on Beltway 8 and the south freeways. There is no Pearland storefront. The visit is at the property. Some planned sections review exterior color, roofing, and fences. A kitchen or a bathroom inside the house is usually outside that review.',
      'Clear Creek is the drainage corridor. Low ground nearer the creek has taken storm water in past tropical storms. Blocks farther from the creek did not all see the same water. A supply leak and water from outside can be different insurance policies. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The service links start with kitchens, baths, and floors in Pearland, then water damage and the rest of the trades.',
    ],
    faqs: [
      {
        q: 'Which Pearland ZIP codes are on this page?',
        a: '77581, 77584, and 77588. Pearland is its own city, mainly in Brazoria County, with parts in Fort Bend County and Harris County. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do kitchens, baths, and floors come before restoration in Pearland?',
        a: 'On this page, yes. Kitchen remodeling, bathroom remodeling, and the flooring pages are the first links, each for Pearland, with the Houston service page beside them. Water damage restoration is the next group, then roofing and the other trades. The visit still follows what you called about.',
      },
      {
        q: 'Who permits work in Pearland?',
        a: 'The City of Pearland, when the work needs a permit. That desk is not the City of Houston counter. We confirm the address and the county. Interior remodeling is still measured at the house.',
      },
      {
        q: 'What should a water call in Pearland include?',
        a: 'Where the water entered this house. Clear Creek is the drainage corridor. A supply leak and water that came from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'energy-corridor': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in the Energy Corridor, in 77077, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'Energy Corridor remodeling for kitchens, baths, and floors in 77077, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Remodeling in the Energy Corridor starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'The Energy Corridor is the west Houston district along Interstate 10, in Harris County, north of our office in west Houston. 77077 is the ZIP code for this page. Houses, townhomes, and apartments sit between the office parks, from Eldridge toward Highway 6. It is inside the City of Houston. A permit, when the work needs one, is a City of Houston permit. We confirm the address.',
      'The blocks mix single-family houses, townhomes, and apartments. Many of the houses date from the 1960s and 1970s, with later townhomes and newer houses on older lots. Slabs are the usual foundation. A townhome shares a wall. A single-family house on the next block does not. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive from our office in west Houston is Highway 6 north to Interstate 10. Interstate 10 at Eldridge Parkway is the landmark for this district. There is no storefront in the Energy Corridor. The visit is at the property. Many townhome communities have an association that reviews exterior color, fences, and sometimes a roof. A kitchen or a bathroom inside the house is usually outside that review.',
      'Terry Hershey Park and Buffalo Bayou run through the district. Low ground along the bayou has taken storm water in past tropical storms. Houses and apartments on higher ground did not all see the same water. A supply leak and water that rose outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The links below open kitchens, baths, and floors in the Energy Corridor first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'Which Energy Corridor ZIP code does this page name?',
        a: '77077. The Energy Corridor is the west Houston district along Interstate 10, north of our office in west Houston. If the address uses another ZIP code, call and we will confirm the visit from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in the Energy Corridor?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have an Energy Corridor page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in the Energy Corridor?',
        a: 'The City of Houston, when the work needs a permit. Many townhome communities also have an association that reviews the exterior. A kitchen or a bathroom inside the house is usually outside that review. We confirm the address before exterior materials are ordered.',
      },
      {
        q: 'How do you handle water damage in the Energy Corridor?',
        a: 'We start with where the water entered this house. Buffalo Bayou is the drainage through the district. A leak inside and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'rice-village': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Rice Village, in 77005, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'Rice Village remodeling for kitchens, baths, and floors in 77005, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Rice Village remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'Rice Village is the shopping streets near Rice Boulevard and Kirby, in Harris County, east of our office in west Houston. 77005 is the ZIP code for this page. The houses around those shops are in Houston. West University Place is the city next door and issues its own permits. We confirm the address before we treat the job as a Houston permit.',
      'Older houses here are commonly pier-and-beam cottages and bungalows, with original trim and rooms that were not built as one open plan. Newer infill next door may be a slab townhome. Kitchens are often still small, and older walls are not always square. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive is the Westpark Tollway or US-59 from our office in west Houston. Village streets are busy with shoppers. There is no Rice Village storefront. The visit is at the property. A material drop is planned for the cottage lot, not for a cul-de-sac. Many blocks have an older character without sitting in a formal historic district. We check the block before exterior materials are ordered.',
      'Brays Bayou is not far south. Low ground nearer the bayou has taken storm water in past tropical storms. Blocks farther from the bayou did not all see the same water. A leak under a pier cottage and water that rose outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The links below open kitchens, baths, and floors in Rice Village first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'What ZIP code is this Rice Village page for?',
        a: '77005. Rice Village is the shopping streets near Rice Boulevard and Kirby, in Houston, beside West University Place. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in Rice Village?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have a Rice Village page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in Rice Village?',
        a: 'The City of Houston, when the work needs a permit. West University Place next door issues its own permits, and that desk is not this address. Many blocks have an older character without sitting in a formal historic district. We check the block before exterior materials are ordered.',
      },
      {
        q: 'How do you handle water damage in Rice Village?',
        a: 'We start with where the water entered this house. A leak under a pier cottage and water from Brays Bayou can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  richmond: {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Richmond, including 77469, 77407, and 77406, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the call.',
    description:
      'Richmond remodeling for kitchens, baths, and floors in 77469, 77407, and 77406, then restoration. Call (713) 909-0034.',
    paragraphs: [
      'Richmond remodeling starts in the kitchen, the bathroom, and the floors. Restoration and water damage are scheduled when water is the reason for the visit.',
      'Richmond is the Fort Bend County seat, southwest of our office in west Houston. The historic center sits by the courthouse. Newer subdivisions run toward the Grand Parkway. 77469, 77407, and 77406 are the ZIP codes for this page. The city permits work inside its limits. A mailing ZIP is not the same thing as those limits. We confirm the address.',
      'A kitchen near the courthouse can still be a closed room, and the walls are not always square. A newer section is often already open, on a slab that may be post-tension. A bathroom in a new section can be a large primary suite. A bath near downtown is smaller, and the plumbing is wherever the last remodel left it. Flooring is wood, tile, vinyl, or laminate, after we see the floor that is there now. We measure before we order cabinets, counters, or tile.',
      'The drive from our office in west Houston is US-90A or the Grand Parkway. There is no Richmond storefront. The visit is at the property. Master-planned sections review the exterior. The historic center is not an association street. A kitchen or a bathroom inside the house is usually outside that review.',
      'The Brazos River is the western geography. Floodplain questions are real on some tracts and not on others. Fort Bend clay moves with moisture. A supply leak and water that came in from outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The links below open kitchens, baths, and floors in Richmond first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'Which Richmond ZIP codes are on this page?',
        a: '77469, 77407, and 77406. Richmond is the Fort Bend County seat. A mailing ZIP is not the city limit. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do kitchens, baths, and floors come before restoration in Richmond?',
        a: 'On this page, yes. Kitchen remodeling, bathroom remodeling, and the flooring pages are the first links, each for Richmond, with the Houston service page beside them. Water damage restoration is the next group, then roofing and the other trades. The visit still follows what you called about.',
      },
      {
        q: 'Who permits work in Richmond?',
        a: 'The City of Richmond, when the work needs a permit and the address is inside the city. That desk is not the City of Houston counter. An address outside the limits uses the jurisdiction on the deed. Interior remodeling is still measured at the house.',
      },
      {
        q: 'What should a water call in Richmond include?',
        a: 'Where the water entered this house. The Brazos is west of town, and floodplain questions are real on some tracts only. A supply leak and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'upper-kirby': {
    lede:
      'Kitchen, bathroom, and flooring remodeling in Upper Kirby, in 77098, is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'Upper Kirby remodeling for kitchens, baths, and floors in 77098, then water damage restoration. Call (713) 909-0034.',
    paragraphs: [
      'Upper Kirby remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when the house has to dry before a room is rebuilt.',
      'Upper Kirby runs along Kirby Drive inside the Loop, in Harris County, east of our office in west Houston. Greenway sits on the north side of this same area, and 77098 is the ZIP code for this page. The houses and townhomes here are in Houston. West University Place is the city farther south and issues its own permits. We confirm the address before we treat the job as a Houston permit.',
      'Older houses may stand on piers. Townhomes and rebuilds are usually slab, and many of them are tall and narrow. Rooms in the older houses are modest, and the walls are not always square. We measure before we order cabinets, counters, or tile. A kitchen is planned as one room. A bathroom is waterproofed before the finish. Wood, tile, vinyl, and laminate each wait until we see the floor that is there now.',
      'The drive is Westheimer from our office in west Houston. Streets are tight, and trees shade the curb. There is no Upper Kirby storefront. The visit is at the property. A material drop is planned for the curb that is there, not for a long driveway. Some streets have deed restrictions. Townhome associations, where they exist, usually watch the street side. A kitchen or a bathroom inside the house is usually outside that review.',
      'Spring hail and hard rain are the weather on these blocks. That is not one story for every house. A leak under a pier house and water that came in from outside are different visits. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The links below open kitchens, baths, and floors in Upper Kirby first, then water damage, roofing, and the other trades.',
    ],
    faqs: [
      {
        q: 'What ZIP code is this Upper Kirby page for?',
        a: '77098. Upper Kirby is the Kirby Drive district inside the Loop, with Greenway on the north side of this page. The houses are in Houston. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do you remodel kitchens, baths, and floors in Upper Kirby?',
        a: 'Yes. Kitchen remodeling, bathroom remodeling, and wood, tile, vinyl, and laminate each have an Upper Kirby page, linked first below. The Houston service page sits beside them. Water damage restoration and roofing follow those links.',
      },
      {
        q: 'Who permits work in Upper Kirby?',
        a: 'The City of Houston, when the work needs a permit. West University Place farther south issues its own permits, and that desk is not this address. Some streets have deed restrictions. A townhome association, where one exists, usually watches the street side. A kitchen inside the house is usually outside that review.',
      },
      {
        q: 'How do you handle water damage in Upper Kirby?',
        a: 'We start with where the water entered this house. A leak under a pier house and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
  'fort-bend-county': {
    lede:
      'Kitchen, bathroom, and flooring remodeling across Fort Bend County is scheduled from our office in west Houston. Water damage restoration follows when a leak or storm water is the reason for the call.',
    description:
      'Fort Bend County remodeling for kitchens, baths, and floors, then water damage and roofing. Call (713) 909-0034.',
    paragraphs: [
      'Fort Bend County remodeling starts with the kitchen, the bathroom, and the floors. Restoration and water damage come next, when a house has to dry before a room is rebuilt. This page is the county. The visit is one address, in one city.',
      'Fort Bend County sits southwest of our office in west Houston. Sugar Land, Richmond, Fulshear, Cinco Ranch, Missouri City, Rosenberg, and Sienna each have a page. Those pages are the cities. This page does not repeat their trade lists. A permit follows the city on the address, or the county when the lot is unincorporated. We read the address before we treat the job as a Houston permit.',
      'A kitchen is cabinets, counters, and the floor, planned as one room. A bathroom is waterproofed before the finish. Flooring is wood, tile, vinyl, or laminate, after we see the slab or the older floor that is there now. Newer sections are often open plans on slabs. An older house in Richmond or Rosenberg can still be a closed room. We measure this house.',
      'The drive depends on the city. Highway 6 and the Fort Bend Tollway lead toward Sugar Land. US-90A or the Grand Parkway leads toward Richmond and Rosenberg. Westheimer Parkway leads toward Cinco Ranch. There is no county storefront. The visit is at the property.',
      'The Brazos River and the creeks are the drainage. Low ground has taken storm water on some tracts. Houses set higher in the same city did not all see the same water. A supply leak and water from outside can be different insurance policies. Your insurer decides coverage. We dry and repair what you hire.',
      'Call (713) 909-0034 to schedule an estimate. Elite Restorations is family-owned and has been serving Houston since 1993. Estimates are scheduled from our office in west Houston. The service links open the Houston pages, with kitchens, baths, and floors first, then water damage and roofing. The city links open Sugar Land, Richmond, Fulshear, Cinco Ranch, Missouri City, Rosenberg, and Sienna.',
    ],
    faqs: [
      {
        q: 'Is this page a Fort Bend city?',
        a: 'No. This page is the county. Sugar Land, Richmond, Fulshear, Cinco Ranch, Missouri City, Rosenberg, and Sienna each have their own page, linked below. There is no separate trade URL for the county. Visits are scheduled from our office in west Houston.',
      },
      {
        q: 'Do kitchens, baths, and floors come before restoration in Fort Bend County?',
        a: 'On this page, yes. The first links are the Houston pages for kitchen remodeling, bathroom remodeling, and flooring. Water damage restoration and roofing follow those. Each Fort Bend city page has its own trade links. The visit still follows what you called about.',
      },
      {
        q: 'Who permits work in Fort Bend County?',
        a: 'The city on the address, when the house is inside a city. An unincorporated lot uses the county. We read the address before we schedule work that needs a permit. Interior remodeling is still measured at the house.',
      },
      {
        q: 'What should a water call in Fort Bend County include?',
        a: 'Where the water entered this house. The Brazos and the creeks are the drainage, and low ground is not every lot. A supply leak and water from outside can be different policies. Your insurer decides. We dry and repair what you hire.',
      },
    ],
  },
};
