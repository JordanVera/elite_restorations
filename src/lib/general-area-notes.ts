/** Copy for area pages outside the three neighborhoods beside the office. */

export const generalAreaSlugs = [
  'houston',
  'katy',
  'sugar-land',
  'atascocita',
  'league-city',
  'conroe',
  'the-woodlands',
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
      'A kitchen remodel is cabinets, counters, and the floor that meets them, planned as one room. A bathroom is the shower, the vanity, and the tile, waterproofed before the finish. Flooring is wood, tile, vinyl, or laminate, chosen for the room after we measure the foundation on the visit.',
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
};
