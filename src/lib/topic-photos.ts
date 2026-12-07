import type { GuideFigure } from "@/lib/guides/types";
import { img, type Img } from "@/lib/images";

/** Existing photographs, grouped so a page can use a topic match instead of the dry-out photo. */

export const dryOut = img(
  "/images/services/water-damage-restoration.jpg",
  "Air movers drying a water-damaged room in a Houston home",
);

export const roofs = {
  finishedBrick: img(
    "/images/projects/roofing/brick-home-shingles.jpg",
    "Finished shingle roof on a brick Houston home",
  ),
  multiGable: img(
    "/images/projects/roofing/brick-home-multi-gable.webp",
    "Brick Houston home with a multi-gable shingle roof",
  ),
  atticVent: img(
    "/images/projects/roofing/brick-gable-attic-vent.jpg",
    "Gabled shingle roof and attic vent on a brick Houston home",
  ),
  missingShingles: img(
    "/images/projects/roofing/brick-house-missing-shingles.webp",
    "Brick Houston house with missing roof shingles",
  ),
  underlayment: img(
    "/images/projects/roofing/roofer-ladder-underlayment.webp",
    "Roofer on a ladder installing underlayment on a Houston roof",
  ),
  stoneGable: img(
    "/images/projects/roofing/gable-stone-veneer.jpg",
    "Stone-veneer Houston home with a gabled shingle roof",
  ),
  twoStoryStone: img(
    "/images/projects/roofing/two-story-stone-home.jpg",
    "Two-story stone Houston home with a shingle roof",
  ),
  whiteSiding: img(
    "/images/projects/roofing/shingles-white-siding.jpg",
    "Shingle roof meeting white siding on a Houston home",
  ),
  overPool: img(
    "/images/projects/roofing/roof-over-backyard-pool.webp",
    "Shingle roof above a backyard pool at a Houston home",
  ),
  serviceReplacement: img(
    "/images/services/roof-replacement.webp",
    "Finished shingle roof on a brick Houston home",
  ),
};

export const tarps = {
  full: img(
    "/images/services/roofing-emergency-tarp-repair.jpg",
    "Aerial view of an emergency tarp covering a Houston roof",
  ),
  complex: img(
    "/images/projects/roofing/tarp-aerial-complex-roof.jpg",
    "Aerial view of a tarp on a complex Houston roof",
  ),
  partial: img(
    "/images/projects/roofing/tarp-partial-roof.jpg",
    "Tarp covering part of a Houston roof",
  ),
};

export const exteriors = {
  boardAndBatten: img(
    "/images/projects/siding/farmhouse-board-and-batten.jpg",
    "Board-and-batten siding on a Houston home",
  ),
  corner: img(
    "/images/projects/siding/finished-exterior-corner.jpg",
    "Finished exterior corner and trim on a Houston home",
  ),
  inProgress: img(
    "/images/projects/siding/siding-upgrade-in-progress.jpg",
    "Exterior siding work in progress on a Houston home",
  ),
  soffit: img(
    "/images/projects/siding/soffit-and-sconce-detail.jpg",
    "Soffit and exterior light at the eave of a Houston home",
  ),
  deck: img(
    "/images/projects/siding/rear-deck-glass-doors.jpg",
    "Rear deck and glass doors on a Houston home",
  ),
  serviceSiding: img(
    "/images/services/siding.jpg",
    "Board-and-batten siding on a Houston home",
  ),
};

export const rooms = {
  farmhouseSink: img(
    "/images/projects/kitchens/navy-island-farmhouse-sink.jpg",
    "Kitchen island and farmhouse sink in a Houston kitchen remodel",
  ),
  bathVanity: img(
    "/images/projects/bathrooms/taupe-vanity-marble-floor.jpg",
    "Bathroom vanity and marble floor in a Houston bathroom remodel",
  ),
  paintedPowder: img(
    "/images/projects/bathrooms/powder-room-charcoal-walls.jpg",
    "Painted charcoal walls in a Houston powder room",
  ),
};

/**
 * Hero rotation for city pages. Water stays on the only drying photo.
 * Roof, storm, and exterior services rotate real roof and exterior shots.
 */
export const cityHeroPools: Record<string, readonly Img[]> = {
  roofing: [
    roofs.multiGable,
    roofs.finishedBrick,
    roofs.atticVent,
    roofs.stoneGable,
    roofs.twoStoryStone,
    roofs.whiteSiding,
  ],
  "roof-replacement": [
    roofs.serviceReplacement,
    roofs.underlayment,
    roofs.missingShingles,
    roofs.finishedBrick,
  ],
  "roofing-emergency-tarp-repair": [tarps.full, tarps.complex, tarps.partial],
  "water-damage-restoration": [dryOut],
  "insurance-claims": [
    roofs.missingShingles,
    tarps.partial,
    roofs.underlayment,
    roofs.multiGable,
  ],
  siding: [
    exteriors.serviceSiding,
    exteriors.boardAndBatten,
    exteriors.corner,
    exteriors.inProgress,
  ],
  "patios-decks": [exteriors.deck, roofs.overPool],
  "emergency-board-up": [exteriors.inProgress, exteriors.corner],
  "fence-installation-repair": [exteriors.corner, exteriors.boardAndBatten],
  gutters: [roofs.whiteSiding, exteriors.soffit],
  patios: [roofs.overPool, exteriors.deck],
  gazebos: [roofs.overPool, exteriors.boardAndBatten],
  decks: [exteriors.deck, roofs.overPool],
  "commercial-storm-restoration": [tarps.complex, roofs.missingShingles, tarps.partial],
};

export function pickFromPool(pool: readonly Img[], shift: number, fallback?: Img) {
  if (pool.length === 0) return fallback;
  const index = ((shift % pool.length) + pool.length) % pool.length;
  return pool[index];
}

/**
 * Example of hail on ridge caps, with the hits circled in chalk.
 * Not an Elite Restorations job, and not part of any city-page or project gallery.
 */
const hailRidgeStock = img(
  "/images/hail-ridge-chalk-yellow.jpg",
  "Example of hail damage on roof ridge caps, hits circled in chalk",
);

const hailRidgeStockEs: Img = {
  ...hailRidgeStock,
  alt: "Ejemplo de daño por granizo en las tejas de la cumbrera, con los golpes marcados con tiza",
};

const hailRidgeStockFigure: GuideFigure = {
  image: hailRidgeStock,
  caption: "Example of hail damage on roof ridge caps, hits circled in chalk",
};

const hailRidgeStockFigureEs: GuideFigure = {
  image: hailRidgeStockEs,
  caption: "Ejemplo de daño por granizo en las tejas de la cumbrera, con los golpes marcados con tiza",
};

/** George's close-up of a hail bruise on a Houston shingle roof, with the hit circled in chalk. */
export const hailRidgeExample = img(
  "/images/hail-bruise-closeup-chalk-yellow.jpg",
  "Hail bruise on a Houston shingle roof",
);

export const hailRidgeExampleEs: Img = {
  ...hailRidgeExample,
  alt: "Golpe de granizo en un techo de tejas de Houston",
};

export const hailRidgeFigure: GuideFigure = {
  image: hailRidgeExample,
  caption: "Hail bruise on a Houston shingle roof",
  supporting: hailRidgeStockFigure,
};

export const hailRidgeFigureEs: GuideFigure = {
  image: hailRidgeExampleEs,
  caption: "Golpe de granizo en un techo de tejas de Houston",
  supporting: hailRidgeStockFigureEs,
};

/**
 * Example of hail test squares chalked on a shingle roof.
 * Not an Elite Restorations job, and not part of any city-page or project gallery.
 */
const hailTestSquare = img(
  "/images/hail-test-square-chalk-yellow.jpg",
  "Example hail test squares chalked on a shingle roof",
);

const hailTestSquareEs: Img = {
  ...hailTestSquare,
  alt: "Ejemplo de cuadros de prueba de granizo marcados con tiza en un techo de tejas",
};

export const hailTestSquareFigure: GuideFigure = {
  image: hailTestSquare,
  caption: "Example hail test squares chalked on a shingle roof",
};

export const hailTestSquareFigureEs: GuideFigure = {
  image: hailTestSquareEs,
  caption: "Ejemplo de cuadros de prueba de granizo marcados con tiza en un techo de tejas",
};

/**
 * Real roof photographs of wind damage on a brown 3-tab shingle roof in the
 * Houston area. No address or customer is named.
 */
const windCloseup = img(
  "/images/wind-damage/wind-damage-torn-shingle-tabs-closeup.webp",
  "Wind-damaged shingle roof with torn-off tabs in the Houston area",
);
const windRidge = img(
  "/images/wind-damage/wind-damage-roof-ridge-wide.webp",
  "Wide view of a wind-damaged shingle roof with torn-off tabs along the ridge in the Houston area",
);
const windSlope = img(
  "/images/wind-damage/wind-damage-roof-slope-pipe-boot.webp",
  "Angled view down a wind-damaged roof slope with torn shingle tabs and a pipe boot in the Houston area",
);
const ceilingStain = img(
  "/images/wind-damage/wind-damage-ceiling-water-stain.webp",
  "Water-stained ceiling around a light fixture after a wind-damaged roof leaked, Houston area",
);

/** Lead roof photo, the two supporting roof photos, then the interior ceiling stain. */
export const windDamageFigures: readonly GuideFigure[] = [
  { image: windCloseup, caption: "Wind damage on a Houston-area roof" },
  { image: windRidge, caption: "Wind damage along a roof ridge" },
  { image: windSlope, caption: "Torn shingle tabs on a roof slope" },
  { image: ceilingStain, caption: "Ceiling water stain from a roof leak after wind damage" },
];

export const windDamageFiguresEs: readonly GuideFigure[] = [
  {
    image: { ...windCloseup, alt: "Techo de tejas dañado por el viento, con lengüetas arrancadas, en el área de Houston" },
    caption: "Daño por viento en un techo del área de Houston",
  },
  {
    image: { ...windRidge, alt: "Vista amplia de un techo de tejas dañado por el viento, con lengüetas arrancadas a lo largo de la cumbrera, en el área de Houston" },
    caption: "Daño por viento a lo largo de la cumbrera",
  },
  {
    image: { ...windSlope, alt: "Vista en ángulo de una pendiente de techo dañada por el viento, con lengüetas de teja arrancadas y una base de tubo de ventilación, en el área de Houston" },
    caption: "Lengüetas de teja arrancadas en la pendiente del techo",
  },
  {
    image: {
      ...ceilingStain,
      alt: "Techo interior manchado por agua alrededor de una lámpara tras una filtración por daño de viento en el techo, área de Houston",
    },
    caption: "Mancha de agua en el techo por una filtración tras daño de viento",
  },
];

/** Only the lead wind photo, for the roofing page. */
export const windDamageLeadFigure: readonly GuideFigure[] = [windDamageFigures[0]];
