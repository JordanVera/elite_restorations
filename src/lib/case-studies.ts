import { getArticle } from '@/lib/articles';
import { getAreaPage } from '@/lib/area-pages';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { getCostGuide } from '@/lib/cost-guides';
import { img, type Img } from '@/lib/images';
import { parseLocalLandingSlug } from '@/lib/local-paths';
import { getProject, projectTransformations, type TransformationPhase } from '@/lib/projects';
import { absoluteUrl, documentTitle, fitDescription, titleFits } from '@/lib/seo';
import { getService, servicePath } from '@/lib/services';
import { site } from '@/lib/site';
import { spanishImageText } from '@/lib/es/image-text';

export type CasePhoto = {
  image: Img;
  /** TODO-GEORGE: these are existing project photos, not confirmed as this customer's house. */
  todo: 'TODO-GEORGE';
};

export type CaseLink = { href: string; label: string };

export type ShowcasePhase = TransformationPhase | 'finished';

export type ShowcaseGroup = {
  phase: ShowcasePhase;
  images: readonly Img[];
};

/** One before-and-after set, or a finished room when no before photo exists. */
export type ShowcaseSection = {
  heading: string;
  summary: string;
  groups: readonly ShowcaseGroup[];
};

/** A project showcase. Photographs come from the live project pages. No missing-fact list. */
export type ProjectShowcase = {
  projectHref: string;
  projectLabel: string;
  sections: readonly ShowcaseSection[];
  related: readonly CaseLink[];
};

export type CaseStudy = {
  slug: string;
  path: string;
  title: string;
  /** Document title lead, 60 characters or fewer once the business name is added. */
  metaTitle: string;
  description: string;
  lines: readonly string[];
  lede: string;
  serviceSlug: string;
  serviceLabel: string;
  /** Empty when the page is a project showcase rather than a Google review. */
  reviewer: string;
  /** Empty when the page has no customer quote. Never invent one. */
  quote: string;
  steps: readonly { title: string; body: string }[];
  /** Photos from the project pages. The first image is the social card. */
  jobPhotos: readonly Img[];
  examplePhotos: readonly CasePhoto[];
  showcase?: ProjectShowcase;
  /** Extra visible copy for thin showcase pages. Facts stay inside the project notes. */
  body?: readonly string[];
};

type TransformationId = (typeof projectTransformations)[number]['id'];

function transformationGroups(id: TransformationId): readonly ShowcaseGroup[] {
  const item = projectTransformations.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing project transformation: ${id}`);
  return item.groups.map((group) => ({ phase: group.phase, images: group.images }));
}

function finishedProject(slug: string): readonly ShowcaseGroup[] {
  const project = getProject(slug);
  if (!project || project.gallery.length === 0) {
    throw new Error(`Showcase is missing project photos: ${slug}`);
  }
  return [{ phase: 'finished', images: project.gallery }];
}

function withCover(sections: readonly ShowcaseSection[], coverFile: string): Img[] {
  const images = sections.flatMap((section) => section.groups.flatMap((group) => group.images));
  const index = images.findIndex((image) => image.src.endsWith(`/${coverFile}`));
  if (index < 0) throw new Error(`Showcase cover missing: ${coverFile}`);
  const cover = images[index];
  if (!cover) throw new Error(`Showcase cover missing: ${coverFile}`);
  return [cover, ...images.filter((_, imageIndex) => imageIndex !== index)];
}

/** Photos already on the Cypress project gallery. During shots are part of that gallery. */
const cypressFloorFiles = {
  before: ['01-before-floors-torn-out.jpg'],
  during: ['02-during-room-prepped.jpg', '03-during-self-leveler.jpg'],
  after: ['04-after-dining-room-flooring.jpg', '05-after-living-room-flooring.jpg'],
} as const;

function cypressFloorPhotos(files: readonly string[]) {
  const project = getProject('blackhorse-ranch-cypress');
  if (!project) throw new Error('Missing Cypress project');
  return files.map((file) => {
    const image = project.gallery.find((item) => item.src.endsWith(`/${file}`));
    if (!image) throw new Error(`Missing Cypress floor photo: ${file}`);
    return image;
  });
}

const cypressKitchenSections: readonly ShowcaseSection[] = [
  {
    heading: 'Kitchen',
    summary:
      'The sink wall and the refrigerator wall in a Cypress kitchen, before new shaker-style cabinets, quartz counters, a backsplash, and an undermount stainless sink. Finished October 2026 in BlackHorse Ranch.',
    groups: transformationGroups('kitchen'),
  },
  {
    heading: 'Downstairs floors',
    summary:
      'Downstairs in a Cypress home after the old flooring came out, down to the slab, then wood-look luxury vinyl plank in the dining room and the living room. Finished October 2026.',
    groups: transformationGroups('flooring'),
  },
];

const cypressFlooringSections: readonly ShowcaseSection[] = [
  {
    heading: 'Downstairs floors',
    summary:
      'Downstairs in a Cypress home after the old flooring came out, down to the slab. The rooms were prepped and contained, with air movers set out, and self-leveling compound was poured to flatten the slab. Wood-look luxury vinyl plank went into the dining room and the living room. Finished October 2026 in BlackHorse Ranch South.',
    groups: [
      { phase: 'before', images: cypressFloorPhotos(cypressFloorFiles.before) },
      { phase: 'during', images: cypressFloorPhotos(cypressFloorFiles.during) },
      { phase: 'after', images: cypressFloorPhotos(cypressFloorFiles.after) },
    ],
  },
];

const katyBathroomSections: readonly ShowcaseSection[] = [
  {
    heading: 'Finished bathroom',
    summary:
      'A frameless glass walk-in shower and a corner jetted tub in Katy, finished in February 2025. Large-format white and gray marble-look tile covers the shower walls. The shower has a pebble mosaic floor, a built-in bench, and glass-block windows.',
    groups: finishedProject('katy-marble-bathroom'),
  },
];

const crosbySections: readonly ShowcaseSection[] = [
  {
    heading: 'Kitchen and drying',
    summary:
      'A Crosby kitchen opened to a stained, water-damaged subfloor, with damaged rafters overhead. A dehumidifier and air movers dried the bathroom and the kitchen, and the kitchen was rebuilt with gray shaker cabinets, light granite, and wood-look flooring. Finished April 2025.',
    groups: transformationGroups('water-damage'),
  },
  {
    heading: 'Bathroom',
    summary:
      'A Crosby bathroom with the floor torn out to a stained subfloor, then a new vanity, a granite top, a tub, and a white marble-look wall. Finished April 2025.',
    groups: transformationGroups('bathroom'),
  },
];

const katyRoofSections: readonly ShowcaseSection[] = [
  {
    heading: 'Re-roof',
    summary:
      'A full re-roof on a two-story stone home in Katy. The crew tore the old roof off down to the decking, then installed brown architectural shingles. Finished in 2025. The last three photos show hail hits marked in chalk.',
    groups: transformationGroups('roofing'),
  },
];

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'water-heater-flood',
    path: '/water-heater-flood',
    title: 'Water Heater Flood: Drying, the Claim, and the Rebuild',
    metaTitle: 'Water Heater Flood in Houston',
    description:
      'Christopher B. wrote about a water heater flood, the drying, and the rebuild. His words, plus the usual steps. No address, date, or cost.',
    lines: ['A water heater', 'flooded the house.'],
    lede: 'Christopher B. described a water heater that gave out and flooded the home, then drying, and then a rebuild. This page uses his words and the usual sequence for that kind of loss. It does not add details he did not write.',
    serviceSlug: 'water-damage-restoration',
    serviceLabel: 'Water damage restoration',
    reviewer: 'Christopher B.',
    quote:
      'Outstanding service from start to finish! When our water heater gave out and flooded our home, we were completely overwhelmed... They handled our entire insurance claim from start to finish, communicating directly with the adjuster and taking a massive weight off our shoulders. Their mitigation crew worked quickly and thoroughly to dry out the house... When it came time for the reconstruction, the craftsmanship blew us away. They didn\'t just restore our home; they rebuilt everything better than it was before the leak... They turned a stressful disaster into a seamless, positive experience, and we couldn\'t be happier with the results!',
    steps: [
      {
        title: 'Stop the water',
        body: 'A failed water heater is a supply of water that does not stop on its own. The first job is to shut it off and keep people clear of wet electrical equipment.',
      },
      {
        title: 'Dry the structure',
        body: 'Christopher wrote that a crew dried the house. On this kind of loss that means finding where the water traveled, pulling up what is standing, and drying with air movers and dehumidifiers before anyone closes the walls.',
      },
      {
        title: 'A record for the insurer',
        body: 'He wrote that the team communicated with the adjuster. That is his account. Your insurer still decides what the policy pays. We photograph conditions and the work.',
      },
      {
        title: 'Rebuild after it is dry',
        body: 'He wrote that the reconstruction came after the drying, and that the finished work replaced what the leak had damaged. Drywall, flooring, and the water heater itself are typical of that kind of rebuild. His review does not list the pieces in this house, so this page stays with his words.',
      },
    ],
    jobPhotos: [],
    examplePhotos: [
      {
        todo: 'TODO-GEORGE',
        image: img(
          '/images/projects/restoration/air-movers-drying.jpg',
          'Water damage restoration in a Houston home, with air movers drying a room after the lower wall was opened',
        ),
      },
      {
        todo: 'TODO-GEORGE',
        image: img(
          '/images/services/water-damage-restoration.jpg',
          'Water damage restoration in a Houston home, with air movers drying a room after the lower wall was opened',
        ),
      },
    ],
  },
  {
    slug: 'kitchen-remodel-case-study',
    path: '/kitchen-remodel-case-study',
    title: 'Kitchen Remodel',
    metaTitle: 'Kitchen Remodel Case Study',
    description:
      'Shronda A. wrote about her kitchen remodel, from the quote to a room that looks different. No layout, cost, or address is added.',
    lines: ['A kitchen,', 'in her words.'],
    lede: 'Shronda A. wrote that the team remodeled her kitchen, from the quote to a room that does not look the same. She did not describe the layout or the materials. This page does not invent them.',
    serviceSlug: 'kitchen-remodeling',
    serviceLabel: 'Kitchen remodeling',
    reviewer: 'Shronda A.',
    quote:
      'I can\'t say enough about the great job that the Elite Restorations\' team did to my kitchen. Everyone from the beginning of the quote process to the completed job were phenomenal! Their customer service, communication, & promptness was by far the best experience I\'ve ever had during a home remodel job! I have other work down the line & I\'m looking forward to working with them again, very soon! My kitchen doesn\'t look the same, I love it!',
    steps: [
      {
        title: 'The quote',
        body: 'She wrote that the job started with the quote. On a kitchen that means measuring the room you have and talking through how you cook before anyone orders cabinets or stone.',
      },
      {
        title: 'One sequence',
        body: 'A kitchen can touch cabinets, counters, tile, flooring, electrical, and plumbing. Those are planned as one project. Shronda did not list which of those her kitchen included, so this page stays with what she wrote.',
      },
      {
        title: 'The walkthrough',
        body: 'She wrote that the completed kitchen does not look the same, and that she loves it. The usual close of a remodel is a walkthrough of the finished room. Her review is the record for this one.',
      },
    ],
    jobPhotos: [],
    examplePhotos: [
      {
        todo: 'TODO-GEORGE',
        image: img(
          '/images/services/kitchen-remodeling.jpg',
          'Kitchen remodeling in Houston with a coffered ceiling, white cabinets, marble counters, and two islands with upholstered stools',
        ),
      },
      {
        todo: 'TODO-GEORGE',
        image: img(
          '/images/projects/kitchens/coffered-ceiling-island.jpg',
          'Kitchen remodeling in Houston with a coffered ceiling, white cabinets, marble counters, and two islands with upholstered stools',
        ),
      },
    ],
  },
  {
    slug: 'cypress-kitchen-remodel',
    path: '/cypress-kitchen-remodel',
    title: 'Cypress Kitchen Remodel',
    metaTitle: 'Cypress Kitchen Remodel',
    description:
      'Before-and-after photos of a Cypress kitchen finished October 2026: shaker cabinets, quartz, a backsplash, and an undermount sink. Call (713) 909-0034.',
    lines: ['A Cypress kitchen,', 'before and after.'],
    lede: 'Finished in October 2026 in BlackHorse Ranch South, Cypress. The photographs show the kitchen before the new cabinets and counters, and the downstairs floors before and after the wood-look plank.',
    body: [
      'This page stays with one house: a kitchen and the downstairs floors in BlackHorse Ranch South, Cypress, TX 77433, finished in October 2026. The notes do not record the year the house was built, a client name, or a price, so those facts are not added here. Elite Restorations is family-owned and has been serving Houston since 1993. Visits are scheduled from our office in west Houston.',
      'The kitchen photographs show the sink wall and the refrigerator wall before the new work, with the cabinets removed, a worn double stainless sink, and a black refrigerator beside a bare counter. After the remodel, the kitchen has shaker-style cabinets, quartz countertops, a backsplash, and an undermount stainless sink. The downstairs floor photographs show the old flooring torn out to the slab, rooms prepped and contained with air movers, self-leveling compound on the slab, and wood-look luxury vinyl plank in the dining room and the living room. Stair treads on the related project page use the same wood-look finish.',
      'The sequence recorded for this house is tear-out, prep, slab leveling, then the finish floor and the kitchen. Cabinets and quartz were set as part of the kitchen scope named in the notes. A Houston slab that is out of flat will show through a stiff plank, which is why the self-leveling compound is in the photographs. Air movers on the prep photographs are part of containing the open rooms. The notes do not publish a start day or a day count, so this page does not invent one.',
      'The same house is written at more length on the Cypress project page, and the downstairs floors have their own before-and-after page. A kitchen or a floor in another Cypress house is measured on its own visit. The visit still looks at the slab, the door swings, and the rooms that stay in use while the work is underway. Call (713) 909-0034 to request an estimate. Monday through Saturday, 8:00 AM to 6:00 PM.',
    ],
    serviceSlug: 'kitchen-remodeling',
    serviceLabel: 'Kitchen remodeling',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: withCover(cypressKitchenSections, '08-after-kitchen-fridge-sink.jpg'),
    examplePhotos: [],
    showcase: {
      projectHref: '/projects/blackhorse-ranch-cypress',
      projectLabel: 'Cypress kitchen and downstairs floors',
      sections: cypressKitchenSections,
      related: [
        { href: '/projects/blackhorse-ranch-cypress', label: 'The Cypress project' },
        { href: '/cypress-flooring-remodel', label: 'The downstairs floors' },
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        { href: '/vinyl-flooring', label: 'Vinyl flooring' },
        { href: '/kitchen-remodeling-cypress-tx', label: 'Kitchen remodeling in Cypress' },
      ],
    },
  },
  {
    slug: 'cypress-flooring-remodel',
    path: '/cypress-flooring-remodel',
    title: 'Cypress Flooring Remodel',
    metaTitle: 'Cypress Flooring Remodel',
    description:
      'Before-and-after photos of downstairs wood-look luxury vinyl plank in Cypress, finished October 2026. Call (713) 909-0034.',
    lines: ['Downstairs floors,', 'before and after.'],
    lede: 'Finished in October 2026 in BlackHorse Ranch South, Cypress. The photographs show the downstairs floors torn out to the slab, the rooms prepped with air movers, self-leveling compound on the slab, and wood-look luxury vinyl plank in the dining room and the living room.',
    body: [
      'This flooring page is the downstairs of the same Cypress house in BlackHorse Ranch South, finished in October 2026. The notes record the neighborhood, the city, and Cypress, TX 77433. They do not record the home era or a client name. Elite Restorations is family-owned and has been serving Houston since 1993, from our office in west Houston.',
      'The before photograph shows the old flooring torn out and the slab exposed. The during photographs show a downstairs room prepped and contained, with air movers set out, and self-leveling compound poured on the slab. The after photographs show wood-look luxury vinyl plank in the dining room and the living room. The related project gallery also shows stair treads in the same wood-look finish. The kitchen on that house, with shaker cabinets, quartz, a backsplash, and an undermount sink, is the Cypress kitchen page.',
      'Luxury vinyl plank on a slab needs a dry, flat base. That is why the photographs include the open slab, the containment, and the leveling compound, not only the finished rooms. Doorways and stairs are part of the floor when the new plank has to meet them cleanly. Houston humidity is a reason to keep the slab dry before the floor is closed in. The notes do not publish a start day or a day count.',
      'A wood-look floor in another Cypress house is planned from the slab that is there, not from these photographs. Door swings, the stair, and any room that should stay in tile are part of that visit. Call (713) 909-0034 to request an estimate. Monday through Saturday, 8:00 AM to 6:00 PM.',
    ],
    serviceSlug: 'vinyl-flooring',
    serviceLabel: 'Vinyl flooring',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: withCover(cypressFlooringSections, '04-after-dining-room-flooring.jpg'),
    examplePhotos: [],
    showcase: {
      projectHref: '/projects/blackhorse-ranch-cypress',
      projectLabel: 'Cypress downstairs floors',
      sections: cypressFlooringSections,
      related: [
        { href: '/projects/blackhorse-ranch-cypress', label: 'The Cypress project' },
        { href: '/cypress-kitchen-remodel', label: 'The Cypress kitchen' },
        { href: '/vinyl-flooring', label: 'Vinyl flooring' },
        { href: '/vinyl-flooring-cypress-tx', label: 'Vinyl flooring in Cypress' },
      ],
    },
  },
  {
    slug: 'katy-bathroom-remodel',
    path: '/katy-bathroom-remodel',
    title: 'Katy Bathroom Remodel',
    metaTitle: 'Katy Bathroom Remodel',
    description:
      'Katy bathroom finished February 2025: frameless glass shower, marble-look tile, a pebble floor, and a corner jetted tub. Call (713) 909-0034.',
    lines: ['A Katy bathroom,', 'finished in 2025.'],
    lede: 'A marble-look walk-in shower and a corner jetted tub in Katy, finished in February 2025. These photographs are from that bathroom.',
    body: [
      'This bathroom is in Katy, Texas, and the project notes record that it was finished in February 2025. They do not record a subdivision, the year the house was built, or a client name. The photographs on this page are the finished room only. There is no before photograph on the project gallery, so this page does not invent a before condition. Elite Restorations is family-owned and has been serving Houston since 1993, from our office in west Houston.',
      'The room has a frameless glass walk-in shower and a corner jetted tub. Large-format white and gray marble-look tile covers the shower walls. The enclosure has a rain shower head and a handheld. Two recessed niches have pebble and hex mosaic backs. The shower floor is pebble mosaic with a square drain, and a built-in bench sits in the shower. Glass-block windows light the room. The corner jetted tub sits on a marble-look deck with a tiled apron. The jets are visible inside the tub, and a metal faucet sits on the deck.',
      'A glass enclosure holds spray inside the shower, which helps in Houston humidity, where the air is already damp. Large-format wall tile leaves fewer grout lines than a wall of small tile. The pebble floor has many joints, so it is rinsed after use. Glass-block windows bring daylight and stay closed. Waterproofing belongs behind the tile; the glass is not the waterproof layer. The notes do not publish a start day or a day count for this bath.',
      'The longer project page for this bathroom carries the same photographs and the care notes. A bath in another Katy house is planned from the room that is there. Call (713) 909-0034 to request an estimate. Monday through Saturday, 8:00 AM to 6:00 PM.',
    ],
    serviceSlug: 'bathroom-remodeling',
    serviceLabel: 'Bathroom remodeling',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: withCover(katyBathroomSections, 'katy-marble-bathroom-02.jpg'),
    examplePhotos: [],
    showcase: {
      projectHref: '/projects/katy-marble-bathroom',
      projectLabel: 'Katy marble-look bathroom',
      sections: katyBathroomSections,
      related: [
        { href: '/projects/katy-marble-bathroom', label: 'The Katy bathroom project' },
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
        { href: '/bathroom-remodeling-katy-tx', label: 'Bathroom remodeling in Katy' },
      ],
    },
  },
  {
    slug: 'crosby-water-damage-case',
    path: '/crosby-water-damage-case',
    title: 'Crosby Water Damage Repair',
    metaTitle: 'Crosby Water Damage Repair',
    description:
      'Crosby water damage found January 2025. Drying through March, kitchen and bath finished April 2025. Before-and-after photos. Call (713) 909-0034.',
    lines: ['Water damage', 'repaired in Crosby.'],
    lede: 'Water damage was found in January 2025 at a house in Crosby. Drying ran from February through March 2025. The kitchen and the bathroom were finished in April 2025.',
    body: [
      'This repair is a house in Crosby, TX 77532. The notes record that water damage was found in January 2025, that drying and repairs ran from February to March 2025, and that the kitchen and bath were finished in April 2025. They do not record the home era or a client name. Elite Restorations is family-owned and has been serving Houston since 1993, from our office in west Houston. We are not public adjusters. The insurer decides coverage and payment.',
      'The kitchen flooring was torn out down to a stained, water-damaged subfloor. The bathroom and hallway floors were stained and water-damaged. The wood framing overhead was badly water-stained and damaged. Dehumidifiers and air movers dried the bathroom and the kitchen. After drying, the kitchen was finished with gray shaker-style cabinets, light granite countertops, a white subway tile backsplash, a built-in microwave cabinet, and wood-look luxury vinyl plank flooring. The bathroom was finished with a new tub, a white marble-look wall surround, matte black shower fixtures, a new vanity with a granite top, and wood-look flooring.',
      'Drying comes before the rebuild. Closing a wet subfloor or a stained ceiling cavity would trap water. The photographs show the torn-out kitchen floor, the stained bathroom subfloor, the damaged rafters, the drying equipment, and the finished kitchen, shower, and bath. The notes give months, not a day count, so this page does not invent a number of days inside those months.',
      'A water call in another house starts with where the water entered that house. Drying equipment stays until the structure is dry enough to close. Call (713) 909-0034 if a room is wet. Monday through Saturday, 8:00 AM to 6:00 PM.',
    ],
    serviceSlug: 'water-damage-restoration',
    serviceLabel: 'Water damage restoration',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: withCover(crosbySections, '07-after-kitchen-wide.jpg'),
    examplePhotos: [],
    showcase: {
      projectHref: '/projects/crosby-water-damage',
      projectLabel: 'Crosby water-damage repair',
      sections: crosbySections,
      related: [
        { href: '/projects/crosby-water-damage', label: 'The Crosby project' },
        { href: '/water-damage-restoration', label: 'Water damage restoration' },
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
      ],
    },
  },
  {
    slug: 'katy-stone-home-roof',
    path: '/katy-stone-home-roof',
    title: 'Katy Stone Home Re-Roof',
    metaTitle: 'Katy Stone Home Re-Roof',
    description:
      'Katy re-roof finished in 2025 on a two-story stone home. Tear-off down to the decking, then brown architectural shingles. Call (713) 909-0034.',
    lines: ['A Katy re-roof,', 'finished in 2025.'],
    lede: 'A full re-roof on a two-story stone home in Katy, finished in 2025. The old roof came off down to the decking, and brown architectural shingles went on.',
    body: [
      'This re-roof is a two-story stone home in Katy, Texas, finished in 2025. The notes record the city, the stone exterior, and the year. They do not record a subdivision or the year the house was built. There is no before photograph of the old roof on the project gallery, so this page does not invent one. Elite Restorations is family-owned and has been serving Houston since 1993, from our office in west Houston.',
      'The crew tore off the old roof down to the decking and installed new brown architectural shingles. The photographs show a dumpster trailer in front of the stone home, the tear-off with a Ford F-250 and the trailer in the driveway, and the crew installing brown architectural shingles above a white pergola. The last photographs on this showcase are hail examples marked in chalk. Those hail photographs are examples of how hail is marked on a roof. They are not labeled as this Katy house.',
      'Tear-off is how the deck is seen before the new roof goes on. Soft decking, if found, is discussed before it is covered. Architectural shingles, underlayment, flashing, and vents belong to a full re-roof. The notes do not publish a start day or a day count inside 2025, so this page does not invent one. A roof is walked when it is safe. A street view is not the inspection.',
      'Other roof photographs are on the Roofs, Read From Above project page. A roof in another Katy house is inspected on its own visit, including the slopes, the flashing, and the deck if a replacement is the work. Call (713) 909-0034 to request an estimate. Monday through Saturday, 8:00 AM to 6:00 PM.',
    ],
    serviceSlug: 'roofing',
    serviceLabel: 'Roofing',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: withCover(katyRoofSections, 'brown-shingles-pergola.webp'),
    examplePhotos: [],
    showcase: {
      projectHref: '/projects/stone-home-re-roof-katy',
      projectLabel: 'Katy stone home re-roof',
      sections: katyRoofSections,
      related: [
        { href: '/projects/stone-home-re-roof-katy', label: 'The Katy re-roof project' },
        { href: '/projects/roofs-read-from-above', label: 'Other roofing project photos' },
        { href: '/roofing', label: 'Roofing' },
        { href: '/roof-replacement', label: 'Roof replacement' },
        { href: '/roofing-katy-tx', label: 'Roofing in Katy' },
        { href: '/roof-replacement-katy-tx', label: 'Roof replacement in Katy' },
      ],
    },
  },
];

const bySlug = new Map(caseStudies.map((study) => [study.slug, study]));

export function getCaseStudy(slug: string) {
  return bySlug.get(slug);
}

const blockedCaseCopy =
  /77082|281-748-0227|free estimate|free consultation|estimado gratis|consulta gratis|\bgratis\b|\bmold\b|\bmoho\b|George to confirm|\[George|terracotta|katy-deck|la marque|lamarque/i;

const forbiddenPhoto = /terracotta|katy-deck|la-marque|lamarque|la_marque/i;

function showcaseImages(showcase: ProjectShowcase) {
  return showcase.sections.flatMap((section) => section.groups.flatMap((group) => group.images));
}

function studyText(study: CaseStudy) {
  const showcase = study.showcase;
  return [
    study.title,
    study.metaTitle,
    study.description,
    study.lede,
    study.serviceLabel,
    study.reviewer,
    study.quote,
    ...study.lines,
    ...(study.body ?? []),
    ...study.steps.flatMap((step) => [step.title, step.body]),
    ...(showcase
      ? [
          showcase.projectLabel,
          ...showcase.sections.flatMap((section) => [section.heading, section.summary]),
          ...showcase.related.map((link) => link.label),
        ]
      : []),
    ...study.jobPhotos.map((image) => image.alt),
    ...study.examplePhotos.map((item) => item.image.alt),
  ].join('\n');
}

function transformationSrcs(...ids: TransformationId[]) {
  return ids.flatMap((id) => transformationGroups(id).flatMap((group) => group.images.map((image) => image.src)));
}

const livePhotoSrcs = new Set<string>([
  ...projectTransformations.flatMap((item) =>
    item.groups.flatMap((group) => group.images.map((image) => image.src)),
  ),
  ...(getProject('katy-marble-bathroom')?.gallery.map((image) => image.src) ?? []),
  ...(getProject('blackhorse-ranch-cypress')?.gallery.map((image) => image.src) ?? []),
]);

const showcasePhotoSets: Record<string, readonly string[]> = {
  'cypress-kitchen-remodel': transformationSrcs('kitchen', 'flooring'),
  'cypress-flooring-remodel': cypressFloorPhotos([
    ...cypressFloorFiles.before,
    ...cypressFloorFiles.during,
    ...cypressFloorFiles.after,
  ]).map((image) => image.src),
  'katy-bathroom-remodel': getProject('katy-marble-bathroom')?.gallery.map((image) => image.src) ?? [],
  'crosby-water-damage-case': transformationSrcs('water-damage', 'bathroom'),
  'katy-stone-home-roof': transformationSrcs('roofing'),
};

function samePhotos(actual: readonly string[], expected: readonly string[]) {
  const left = [...actual].sort();
  const right = [...expected].sort();
  return left.length === right.length && left.every((src, index) => src === right[index]);
}

export function showcaseJsonLd(study: CaseStudy, locale: 'en' | 'es') {
  const showcase = study.showcase;
  if (!showcase) throw new Error(`No project showcase: ${study.slug}`);
  const pageUrl = absoluteUrl(study.path);
  const serviceHref = locale === 'es' ? `/es/${study.serviceSlug}` : servicePath(study.serviceSlug);
  const crumbs = [
    { name: locale === 'es' ? 'Inicio' : 'Home', path: locale === 'es' ? '/es' : '/' },
    { name: locale === 'es' ? 'Servicios' : 'Services', path: locale === 'es' ? '/es/services' : '/services' },
    { name: study.serviceLabel, path: serviceHref },
    { name: study.title, path: study.path },
  ];
  const images = showcaseImages(showcase).map((image) => {
    const caption = locale === 'es' ? spanishImageText(image.alt) : image.alt;
    return {
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(image.src),
      caption,
    };
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: documentTitle(study.metaTitle),
        description: study.description,
        inLanguage: locale === 'es' ? 'es-US' : 'en-US',
        primaryImageOfPage: images[0],
        breadcrumb: { '@id': `${pageUrl}#breadcrumbs` },
        publisher: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'ImageGallery',
        '@id': `${pageUrl}#gallery`,
        url: pageUrl,
        name: study.title,
        description: study.lede,
        image: images,
        about: { '@id': `${site.url}/#business` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumbs`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      },
    ],
  };
}

for (const study of caseStudies) {
  if (!titleFits(study.metaTitle)) {
    throw new Error(`Case study meta title does not fit: ${study.metaTitle}`);
  }
  if (study.description.length > 155 || fitDescription(study.description) !== study.description) {
    throw new Error(
      `Case study description is ${study.description.length} characters: ${study.slug}`,
    );
  }
  if (
    getService(study.slug) ||
    getArticle(study.slug) ||
    getAreaPage(study.slug) ||
    getCostGuide(study.slug) ||
    parseLocalLandingSlug(study.slug)
  ) {
    throw new Error(`Case study slug collides: ${study.slug}`);
  }
  const blob = studyText(study);
  if (blockedCaseCopy.test(blob)) {
    throw new Error(`${study.path} includes a blocked phrase`);
  }
  assertCopyAllowed(study.path, blob);
  const showcase = study.showcase;
  if (showcase) {
    if (study.quote.trim() || study.reviewer.trim()) {
      throw new Error(`${study.slug} must not invent a reviewer or a quote`);
    }
    if (study.jobPhotos.length === 0 || showcase.sections.length === 0) {
      throw new Error(`${study.slug} is missing project photos`);
    }
    const srcs = showcaseImages(showcase).map((image) => image.src);
    const expected = showcasePhotoSets[study.slug];
    if (!expected || !samePhotos(srcs, expected)) {
      throw new Error(`${study.slug} photos drifted from the live project pages`);
    }
    for (const src of srcs) {
      if (!livePhotoSrcs.has(src) || forbiddenPhoto.test(src)) {
        throw new Error(`${study.slug} uses a photo that is not on the project pages: ${src}`);
      }
    }
    const phases = new Set(showcase.sections.flatMap((section) => section.groups.map((group) => group.phase)));
    if (study.slug === 'katy-bathroom-remodel' && (phases.size !== 1 || !phases.has('finished'))) {
      throw new Error('Katy bathroom showcase can only use the finished project photos');
    }
    if (
      study.slug === 'cypress-flooring-remodel' &&
      (!phases.has('before') || !phases.has('during') || !phases.has('after'))
    ) {
      throw new Error('Cypress flooring showcase is missing a before, during, or after photo');
    }
    if (study.slug === 'katy-stone-home-roof' && phases.has('before')) {
      throw new Error('Katy re-roof has no before photo on the project pages');
    }
    const graph = JSON.stringify(showcaseJsonLd(study, 'en'));
    if (blockedCaseCopy.test(graph) || /77082/.test(graph)) {
      throw new Error(`${study.path} JSON-LD includes a blocked phrase`);
    }
  } else if (study.jobPhotos.length > 0) {
    throw new Error(`${study.slug} job photos should stay empty until they are tied to that review.`);
  }
}
