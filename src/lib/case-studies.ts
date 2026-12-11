import { getArticle } from '@/lib/articles';
import { getAreaPage } from '@/lib/area-pages';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { getCostGuide } from '@/lib/cost-guides';
import { img, type Img } from '@/lib/images';
import { parseLocalLandingSlug } from '@/lib/local-paths';
import { getProject } from '@/lib/projects';
import { fitDescription, titleFits } from '@/lib/seo';
import { getService } from '@/lib/services';

export type CasePhoto = {
  image: Img;
  /** TODO-GEORGE: these are existing project photos, not confirmed as this customer's house. */
  todo: 'TODO-GEORGE';
};

export type CaseLink = { href: string; label: string };

/** A finished job taken from the project record. Missing facts stay in `confirm`. */
export type CaseRecord = {
  projectHref: string;
  projectLabel: string;
  scope: string;
  problem: string;
  fix: string;
  /** What the record actually says about the result. No invented price or quote. */
  outcome: string;
  /** Dates the record names. */
  timeline: string;
  materials: readonly string[];
  /** Item text inside `[George to confirm: ...]`. */
  confirm: readonly string[];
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
  /** Empty when the page is a project record rather than a Google review. */
  reviewer: string;
  /** Empty when the record has no customer quote. Never invent one. */
  quote: string;
  steps: readonly { title: string; body: string }[];
  /** Photos from the project record for this job. */
  jobPhotos: readonly Img[];
  examplePhotos: readonly CasePhoto[];
  record?: CaseRecord;
};

function jobGallery(slug: string) {
  const project = getProject(slug);
  if (!project || project.gallery.length === 0) {
    throw new Error(`Case study is missing project photos: ${slug}`);
  }
  return project.gallery;
}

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
    metaTitle: 'Cypress Kitchen Remodel Case',
    description:
      'Cypress kitchen finished October 2026: shaker cabinets, quartz counters, a backsplash, and an undermount sink. No cost is recorded. Call (713) 909-0034.',
    lines: ['A Cypress kitchen,', 'finished in 2026.'],
    lede: 'In October 2026 the downstairs of a house in BlackHorse Ranch South, Cypress, TX 77433, was finished, including the kitchen. This page uses that project record. It does not add a price, a day count, or a quote the record does not have.',
    serviceSlug: 'kitchen-remodeling',
    serviceLabel: 'Kitchen remodeling',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: jobGallery('blackhorse-ranch-cypress'),
    examplePhotos: [],
    record: {
      projectHref: '/projects/blackhorse-ranch-cypress',
      projectLabel: 'Downstairs flooring, stairs, and kitchen in BlackHorse Ranch',
      scope:
        'The job covered the downstairs of the house. The old flooring came out. The rooms were prepped and contained, with air movers set out, and self-leveling compound was poured to flatten the slab. Wood-look luxury vinyl plank went into the dining room and the living room. The stairs got new treads in the same wood-look finish. The kitchen got shaker-style cabinets, quartz countertops, a backsplash, and an undermount stainless sink.',
      problem:
        'The project record does not say what the homeowner wanted changed, or what was wrong before the work. It records what came out and what went in. A separate article, [Replacing cabinets and countertops in a Copperfield kitchen](/copperfield-kitchen-cabinet-countertop-replacement), describes the order of cabinet and counter work in Copperfield houses from the late 1970s and the 1980s, on conventional concrete slabs. That article is not this Cypress job. It does not name a finished kitchen, a cost, or a count of days.',
      fix:
        'The old flooring came out before the new floor. The slab was flattened with self-leveling compound where the new floor needed it. The kitchen was finished with shaker-style cabinets, quartz countertops, a backsplash, and an undermount stainless sink. The record does not say that the sink moved or that a wall came out.',
      outcome:
        'The downstairs work, including the kitchen, was finished in October 2026. The materials named in the record are listed below. The record does not include a price, a number of days on site, a cabinet brand, a quartz color, or a customer quote.',
      timeline:
        'Finished in October 2026. The record does not say which day the work started or how many days the crew was in the house.',
      materials: [
        'Shaker-style cabinets',
        'Quartz countertops',
        'Backsplash',
        'Undermount stainless sink',
        'Self-leveling compound on the slab',
        'Wood-look luxury vinyl plank in the dining room and living room',
        'Stair treads in the same wood-look finish',
        'Air movers while the rooms were prepped and contained',
      ],
      confirm: [
        'why the homeowner started this kitchen',
        'cost range for this job',
        'how many days or weeks the crew was on site',
        'cabinet brand or door line',
        'quartz color or slab name',
        'kitchen square footage',
        'a customer quote from this homeowner',
      ],
      related: [
        { href: '/projects/blackhorse-ranch-cypress', label: 'The Cypress project record' },
        {
          href: '/copperfield-kitchen-cabinet-countertop-replacement',
          label: 'Cabinets and counters in a Copperfield kitchen',
        },
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        { href: '/kitchen-remodeling-cypress-tx', label: 'Kitchen remodeling in Cypress' },
      ],
    },
  },
  {
    slug: 'katy-bathroom-remodel',
    path: '/katy-bathroom-remodel',
    title: 'Katy Bathroom Remodel',
    metaTitle: 'Katy Bathroom Remodel Case',
    description:
      'Katy bathroom finished February 2025: frameless glass shower, marble-look tile, and a corner jetted tub. No cost is in the record. Call (713) 909-0034.',
    lines: ['A Katy bathroom,', 'finished in 2025.'],
    lede: 'Elite Restorations finished a marble-look bathroom in Katy, Texas, in February 2025. The record describes the shower and the tub. It does not name a price, a day count, or why the room was opened.',
    serviceSlug: 'bathroom-remodeling',
    serviceLabel: 'Bathroom remodeling',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: jobGallery('katy-marble-bathroom'),
    examplePhotos: [],
    record: {
      projectHref: '/projects/katy-marble-bathroom',
      projectLabel: 'Marble-look walk-in shower and jetted tub in Katy',
      scope:
        'The finished room has a frameless glass walk-in shower and a corner jetted tub. Large-format white and gray marble-look tile covers the shower walls. The enclosure has a rain shower head and a handheld. Two recessed niches have pebble and hex mosaic backs. The shower floor is pebble mosaic with a square drain, and a built-in bench sits in the shower. Glass-block windows light the room. The tub sits on a marble-look deck with a tiled apron.',
      problem:
        'The project record does not say what was there before, or why the homeowner remodeled the bathroom. It describes the finished shower and tub. It does not name a street or a subdivision in Katy, and it does not describe a vanity.',
      fix:
        'The shower was built as a frameless glass walk-in with marble-look wall tile, a pebble mosaic floor, a square drain, a built-in bench, and two recessed niches. A corner jetted tub was set on a marble-look deck with a tiled apron. The record does not name the waterproofing product behind the tile.',
      outcome:
        'The bathroom was finished in February 2025. The materials named in the record are listed below. The record does not include a price, a number of days on site, or a customer quote.',
      timeline:
        'Finished in February 2025. The record does not say when the work started or how many days it took.',
      materials: [
        'Large-format white and gray marble-look wall tile',
        'Frameless glass walk-in shower',
        'Rain shower head and handheld',
        'Two recessed niches with pebble and hex mosaic backs',
        'Pebble mosaic shower floor with a square drain',
        'Built-in shower bench',
        'Glass-block windows',
        'Corner jetted tub on a marble-look deck with a tiled apron',
      ],
      confirm: [
        'why the homeowner remodeled this bathroom',
        'cost range for this job',
        'how many days or weeks the crew was on site',
        'waterproofing product behind the tile',
        'whether a vanity was part of this room',
        'street or subdivision in Katy',
        'a customer quote from this homeowner',
      ],
      related: [
        { href: '/projects/katy-marble-bathroom', label: 'The Katy bathroom project record' },
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
        { href: '/bathroom-remodeling-katy-tx', label: 'Bathroom remodeling in Katy' },
      ],
    },
  },
  {
    slug: 'crosby-water-damage-case',
    path: '/crosby-water-damage-case',
    title: 'Crosby Water Damage Repair',
    metaTitle: 'Crosby Water Damage Case',
    description:
      'Crosby water damage found January 2025, dried February to March, kitchen and bath rebuilt by April 2025. No source or cost is named. Call (713) 909-0034.',
    lines: ['Water damage', 'in Crosby.'],
    lede: 'Water damage was found in January 2025 at a house in Crosby, TX 77532. Drying and repairs ran from February to March 2025, and the kitchen and bathroom were finished in April 2025. The record does not name where the water came from.',
    serviceSlug: 'water-damage-restoration',
    serviceLabel: 'Water damage restoration',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: jobGallery('crosby-water-damage'),
    examplePhotos: [],
    record: {
      projectHref: '/projects/crosby-water-damage',
      projectLabel: 'Water damage repair and rebuilt kitchen and bath in Crosby',
      scope:
        'The kitchen flooring was torn out down to a stained, water-damaged subfloor. The bathroom and hallway floors were stained and water-damaged. The wood framing overhead was badly water-stained and damaged. Drying used dehumidifiers and air movers in the bathroom and the kitchen. The rebuild finished the kitchen and the bathroom.',
      problem:
        'The record says water damage was found. It does not say whether the water came from a supply line, a roof, a fixture, or water from outside. A separate article, [Protecting pipes under a pier-and-beam house in the Heights](/heights-pier-and-beam-freeze-burst-pipes), is preparation written from the December 11, 2026 forecast for crawl-space pipes. That article is not a finished restoration, and it is not this Crosby house.',
      fix:
        'Damaged kitchen flooring came out down to the subfloor. Dehumidifiers and air movers dried the bathroom and the kitchen from February to March 2025. The kitchen was then finished with gray shaker-style cabinets, a built-in microwave cabinet, light granite countertops, a white subway tile backsplash, and wood-look luxury vinyl plank flooring. The bathroom was finished with a new tub, a white marble-look wall surround, matte black shower fixtures, a new vanity with a granite top, and wood-look flooring.',
      outcome:
        'The work was finished in April 2025. The materials named in the record are listed below. The record does not include a price, a customer quote, or the source of the water.',
      timeline:
        'Found in January 2025. Drying and repairs ran from February to March 2025. Finished in April 2025. The record does not give a count of days inside those months.',
      materials: [
        'Dehumidifiers and air movers',
        'Gray shaker-style cabinets',
        'Built-in microwave cabinet',
        'Light granite countertops',
        'White subway tile backsplash',
        'Wood-look luxury vinyl plank flooring',
        'New tub',
        'White marble-look wall surround',
        'Matte black shower fixtures',
        'New vanity with a granite top',
      ],
      confirm: [
        'what caused the water in this Crosby house',
        'cost range for the drying and the rebuild',
        'a count of days on site inside those months',
        'whether an insurance claim was part of this job',
        'a customer quote from this homeowner',
      ],
      related: [
        { href: '/projects/crosby-water-damage', label: 'The Crosby project record' },
        {
          href: '/heights-pier-and-beam-freeze-burst-pipes',
          label: 'Crawl-space pipes in the Heights before a possible freeze',
        },
        { href: '/water-damage-restoration', label: 'Water damage restoration' },
        { href: '/water-heater-flood', label: 'A water heater flood, in the homeowner’s words' },
      ],
    },
  },
  {
    slug: 'katy-stone-home-roof',
    path: '/katy-stone-home-roof',
    title: 'Katy Stone Home Re-Roof',
    metaTitle: 'Katy Stone Home Roof Case',
    description:
      'Katy re-roof finished in 2025: two-story stone home, tear-off to the decking, brown architectural shingles. No cost recorded. Call (713) 909-0034.',
    lines: ['A Katy re-roof,', 'finished in 2025.'],
    lede: 'The crew finished a full re-roof in 2025 on a two-story stone home in Katy, Texas. The old roof came off down to the decking, and new brown architectural shingles went on. The record does not say why the roof was replaced or what it cost.',
    serviceSlug: 'roofing',
    serviceLabel: 'Roofing',
    reviewer: '',
    quote: '',
    steps: [],
    jobPhotos: jobGallery('stone-home-re-roof-katy'),
    examplePhotos: [],
    record: {
      projectHref: '/projects/stone-home-re-roof-katy',
      projectLabel: 'Stone home re-roof in Katy',
      scope:
        'This was a full re-roof on a two-story stone home in Katy, Texas. The crew tore the old roof off down to the decking and installed new brown architectural shingles. The project record also includes a video of that tear-off and install.',
      problem:
        'The project record does not say why the roof was replaced. It does not say whether the cause was hail, wind, age, or a leak, and it does not name a storm date. It shows the tear-off and the new shingles.',
      fix:
        'The old roof was torn off down to the decking. New brown architectural shingles were installed. The record does not name the shingle product, and it does not say whether any of the decking was replaced after it was exposed.',
      outcome:
        'The re-roof was finished in 2025. The materials named in the record are listed below. The record does not include a price, a count of days on the roof, a square count, or a customer quote.',
      timeline:
        'Finished in 2025. The record does not name the month, the start date, or how many days the crew was on the roof.',
      materials: [
        'Tear-off of the old roof down to the decking',
        'New brown architectural shingles',
        'Two-story stone home',
      ],
      confirm: [
        'why this roof was replaced',
        'cost range for this re-roof',
        'how many days the crew was on the roof',
        'shingle product name',
        'whether any decking was replaced after the tear-off',
        'roofing square count',
        'street address in Katy',
        'a customer quote from this homeowner',
      ],
      related: [
        { href: '/projects/stone-home-re-roof-katy', label: 'The Katy re-roof project record' },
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

const blockedCaseCopy = /77082|281-748-0227|free estimate|\bmold\b/i;

function studyText(study: CaseStudy) {
  const record = study.record;
  return [
    study.title,
    study.metaTitle,
    study.description,
    study.lede,
    study.serviceLabel,
    study.reviewer,
    study.quote,
    ...study.lines,
    ...study.steps.flatMap((step) => [step.title, step.body]),
    ...(record
      ? [
          record.projectLabel,
          record.scope,
          record.problem,
          record.fix,
          record.outcome,
          record.timeline,
          ...record.materials,
          ...record.confirm,
          ...record.related.map((link) => link.label),
        ]
      : []),
    ...study.jobPhotos.map((image) => image.alt),
    ...study.examplePhotos.map((item) => item.image.alt),
  ].join('\n');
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
  if (study.record) {
    if (study.quote.trim() || study.reviewer.trim()) {
      throw new Error(`${study.slug} must not invent a reviewer or a quote`);
    }
    if (study.jobPhotos.length === 0) {
      throw new Error(`${study.slug} is missing project photos`);
    }
    if (study.record.confirm.length === 0) {
      throw new Error(`${study.slug} needs a confirm list for facts the record does not have`);
    }
    if (!study.record.confirm.some((item) => /cost/i.test(item))) {
      throw new Error(`${study.slug} needs a cost placeholder`);
    }
  } else if (study.jobPhotos.length > 0) {
    throw new Error(`TODO-GEORGE: ${study.slug} job photos should stay empty until George supplies them.`);
  }
}
