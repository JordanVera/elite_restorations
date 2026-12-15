import type { GuideFigure } from "@/lib/guides/types";
import { img, type Img } from "@/lib/images";

/** Existing photographs, grouped so a page can use a topic match instead of the dry-out photo. */

export const dryOut = img(
  "/images/services/water-damage-restoration.jpg",
  "Water damage restoration in a Houston home, with air movers drying a room after the lower wall was opened",
);

export const roofs = {
  finishedBrick: img(
    "/images/projects/roofing/brick-home-shingles.jpg",
    "Roofing in Houston, brown architectural shingles on a brick home with dormers",
  ),
  multiGable: img(
    "/images/projects/roofing/brick-home-multi-gable.webp",
    "Roofing in Houston, a finished multi-gable architectural shingle roof on a brick home",
  ),
  atticVent: img(
    "/images/projects/roofing/brick-gable-attic-vent.jpg",
    "Roofing in Houston, a shingle gable and round attic vent on a brick home",
  ),
  missingShingles: img(
    "/images/projects/roofing/brick-house-missing-shingles.webp",
    "Roofing in Houston, a brick home with the old shingles off and underlayment going on",
  ),
  underlayment: img(
    "/images/projects/roofing/roofer-ladder-underlayment.webp",
    "Roofing in Houston, white underlayment on a brick house and a roofer on a ladder at the eave",
  ),
  stoneGable: img(
    "/images/projects/roofing/gable-stone-veneer.jpg",
    "Roofing in Houston, architectural shingles on a gable above stone veneer",
  ),
  twoStoryStone: img(
    "/images/projects/roofing/two-story-stone-home.jpg",
    "Roofing in Houston, a multi-gable shingle roof on a two-story stone home",
  ),
  whiteSiding: img(
    "/images/projects/roofing/shingles-white-siding.jpg",
    "Roofing in Houston, architectural shingles meeting white siding and black shutters",
  ),
  overPool: img(
    "/images/projects/roofing/roof-over-backyard-pool.webp",
    "Roofing in Houston, dark shingles and a gutter above a backyard pool",
  ),
  serviceReplacement: img(
    "/images/services/roof-replacement.webp",
    "Roofing in Houston, a finished multi-gable architectural shingle roof on a brick home",
  ),
};

export const tarps = {
  full: img(
    "/images/services/roofing-emergency-tarp-repair.jpg",
    "Emergency roofing in Houston, an aerial view of a blue tarp covering a whole residential roof",
  ),
  complex: img(
    "/images/projects/roofing/tarp-aerial-complex-roof.jpg",
    "Emergency roofing in Houston, an aerial view of blue and silver tarps on a complex roof",
  ),
  partial: img(
    "/images/projects/roofing/tarp-partial-roof.jpg",
    "Emergency roofing in Houston, a blue tarp on part of a shingle roof with bare patches nearby",
  ),
};

export const exteriors = {
  boardAndBatten: img(
    "/images/projects/siding/farmhouse-board-and-batten.jpg",
    "Siding on a Houston home, white board-and-batten over a brick base during exterior work",
  ),
  corner: img(
    "/images/projects/siding/finished-exterior-corner.jpg",
    "Siding on a Houston home, a finished board-and-batten corner with black trim over brick",
  ),
  inProgress: img(
    "/images/projects/siding/siding-upgrade-in-progress.jpg",
    "Siding on a Houston home, board-and-batten underway with ladders still on the wall",
  ),
  soffit: img(
    "/images/projects/siding/soffit-and-sconce-detail.jpg",
    "Siding on a Houston home, white board-and-batten, a black metal roof, and lantern sconces at the entry",
  ),
  deck: img(
    "/images/projects/siding/rear-deck-glass-doors.jpg",
    "Siding on a Houston home, a wood porch and glass doors in a white board-and-batten wall",
  ),
  serviceSiding: img(
    "/images/services/siding.jpg",
    "Siding on a Houston home, white board-and-batten over a brick base during exterior work",
  ),
};

export const rooms = {
  farmhouseSink: img(
    "/images/projects/kitchens/navy-island-farmhouse-sink.jpg",
    "Kitchen remodeling in Houston with a navy island, a white farmhouse sink, and marble counters",
  ),
  bathVanity: img(
    "/images/projects/bathrooms/taupe-vanity-marble-floor.jpg",
    "Bathroom remodeling in Houston with a taupe double vanity, gold-framed mirrors, and a marble floor",
  ),
  paintedPowder: img(
    "/images/projects/bathrooms/powder-room-charcoal-walls.jpg",
    "Bathroom remodeling in Houston, a powder room with charcoal walls, a dark wood vanity, and a marble floor",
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
  "Example of hail damage on roof ridge caps, with the hits circled in chalk",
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
  "Hail damage on a Houston shingle roof, with the bruise circled in chalk",
);

export const hailRidgeExampleEs: Img = {
  ...hailRidgeExample,
  alt: "Daño por granizo en un techo de tejas de Houston, con el golpe marcado con tiza",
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
  "Example of hail damage test squares chalked on a shingle roof",
);

const hailTestSquareEs: Img = {
  ...hailTestSquare,
  alt: "Ejemplo de cuadros de prueba de daño por granizo marcados con tiza en un techo de tejas",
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
 * Side-by-side hail and tornado damage, shown under the hail-page hero only.
 * Not a project photo, and not used as the page share image.
 */
export const hailStormLead = {
  image: img(
    "/images/projects/roofing/hail-tornado-damage-composite.jpg",
    "Hail damage on roof shingles and a tree fallen through a roof after a storm.",
  ),
  caption:
    "Left: golf-ball-size hail on cracked shingles. Right: a fallen tree through a roof with exposed rafters.",
};

export const hailStormLeadEs = {
  image: {
    ...hailStormLead.image,
    alt: "Daño por granizo en las tejas del techo y un árbol caído sobre un techo después de una tormenta.",
  },
  caption:
    "Izquierda: granizo del tamaño de una pelota de golf sobre tejas agrietadas. Derecha: un árbol caído sobre un techo con las vigas expuestas.",
};

/**
 * Real roof photographs of wind damage on a brown 3-tab shingle roof in the
 * Houston area. No address or customer is named.
 */
const windCloseup = img(
  "/images/wind-damage/wind-damage-torn-shingle-tabs-closeup.webp",
  "Roofing after wind damage in the Houston area, with shingle tabs torn off in close view",
);
const windRidge = img(
  "/images/wind-damage/wind-damage-roof-ridge-wide.webp",
  "Roofing after wind damage in the Houston area, a wide view of torn shingle tabs along the ridge",
);
const windSlope = img(
  "/images/wind-damage/wind-damage-roof-slope-pipe-boot.webp",
  "Roofing after wind damage in the Houston area, torn shingle tabs down a slope beside a pipe boot",
);
const ceilingStain = img(
  "/images/wind-damage/wind-damage-ceiling-water-stain.webp",
  "Water damage restoration in the Houston area, a stained ceiling around a light after a wind-damaged roof leaked",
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
    image: { ...windCloseup, alt: "Techo después de daño por viento en el área de Houston, con lengüetas de teja arrancadas en detalle" },
    caption: "Daño por viento en un techo del área de Houston",
  },
  {
    image: { ...windRidge, alt: "Techo después de daño por viento en el área de Houston, una vista amplia de lengüetas arrancadas a lo largo de la cumbrera" },
    caption: "Daño por viento a lo largo de la cumbrera",
  },
  {
    image: { ...windSlope, alt: "Techo después de daño por viento en el área de Houston, lengüetas de teja arrancadas en la pendiente junto a una base de ventilación" },
    caption: "Lengüetas de teja arrancadas en la pendiente del techo",
  },
  {
    image: {
      ...ceilingStain,
      alt: "Restauración por daño de agua en el área de Houston, un techo interior manchado alrededor de una lámpara tras una filtración por viento",
    },
    caption: "Mancha de agua en el techo por una filtración tras daño de viento",
  },
];

/** Only the lead wind photo, for the roofing page. */
export const windDamageLeadFigure: readonly GuideFigure[] = [windDamageFigures[0]];
