import { isNewCityArea } from '@/lib/city-landing-locales';
import { img, type Img } from '@/lib/images';

export type EditedShot = {
  image: Img;
  href?: string;
  caption: string;
};

function shot(src: string, alt: string, href?: string, caption?: string): EditedShot {
  return {
    image: img(src, alt),
    href,
    caption: caption ?? alt,
  };
}

const kitchenNavy = shot(
  '/images/edited/kitchen-navy.webp',
  'Kitchen remodeling in Houston with a navy island, white cabinets, and a farmhouse sink',
  '/projects/hoods-ranges-and-cooking-walls',
  'Finished kitchen with a navy island, white cabinets, and a farmhouse sink',
);
const kitchenQuartz = shot(
  '/images/edited/kitchen-quartz.webp',
  'Kitchen remodeling in Houston with a white quartz island and a tile backsplash',
  '/projects/hoods-ranges-and-cooking-walls',
  'White kitchen with a quartz island and a tile backsplash',
);
const backsplash = shot(
  '/images/edited/backsplash-arabesque.webp',
  'Kitchen remodeling in Houston with an arabesque tile backsplash above a light stone counter',
  undefined,
  'Arabesque tile backsplash above a light stone counter',
);
const bathMarble = shot(
  '/images/edited/bath-marble.webp',
  'Bathroom remodeling in Houston with a marble shower and a frameless glass door',
  undefined,
  'Marble shower with a frameless glass door',
);
const bathKaty = shot(
  '/images/edited/bath-katy.webp',
  'Bathroom remodeling in Katy, TX, a marble shower wall with a rain head and a tiled niche',
  '/projects/katy-marble-bathroom',
  'Marble shower wall with a rain head and a tiled niche',
);
const powder = shot(
  '/images/projects/bathrooms/navy-vanity-gold-pulls.webp',
  'Bathroom remodeling in Houston with a navy vanity, gold pulls, and white vessel sinks',
  '/projects/vanities-gold-and-glass',
  'Painted navy vanity with gold pulls and a vessel sink',
);
const woodLight = shot(
  '/images/edited/wood-light.webp',
  'Wood flooring in a Houston home, light planks in an empty finished room',
  undefined,
  'Light wood plank flooring in an empty finished room',
);
const tilePattern = shot(
  '/images/edited/tile-pattern.webp',
  'Tile flooring in a Houston home, patterned tile seen through a doorway',
  undefined,
  'Patterned tile floor seen through a doorway',
);
const vinylRoom = shot(
  '/images/edited/vinyl-room.webp',
  'Flooring in a Houston home, wood-look planks in a bright finished room',
  undefined,
  'Wood-look plank flooring in a bright finished room',
);
const plankGray = shot(
  '/images/projects/flooring/stair-landing-hardwood.jpg',
  'Wood flooring in a Houston home, planks across a stair landing with a dark rail',
  '/projects/floors-that-hold-the-room',
  'Wood plank flooring across a stair landing',
);
const stair = shot(
  '/images/edited/stair-millwork.webp',
  'Carpentry in a Houston home, a stair rail and geometric wall panels',
  '/projects/stairs-beams-and-millwork',
  'Stair rail and geometric wall paneling',
);
const fireplace = shot(
  '/images/edited/fireplace-marble.webp',
  'Tile fireplace in a Houston living room, a marble wall in the finished room',
  undefined,
  'Marble fireplace wall in a finished living room',
);
const roofStone = shot(
  '/images/edited/roof-stone.webp',
  'Roofing in Houston, finished architectural shingles on a stone-veneer gable',
  '/projects/roofs-read-from-above',
  'Finished architectural shingles on a stone-veneer gable',
);
const roofBrick = shot(
  '/images/edited/roof-brick.webp',
  'Roofing in Houston, a finished multi-gable shingle roof on a brick house',
  '/projects/roofs-read-from-above',
  'Finished multi-gable shingle roof on a brick house',
);
const tarp = shot(
  '/images/edited/tarp-aerial.webp',
  'Emergency roofing in Houston, a tarp secured across a residential roof',
  '/projects/storm-and-water-response',
  'Emergency tarp secured across a residential roof',
);
const siding = shot(
  '/images/edited/siding-corner.webp',
  'Siding on a Houston home, finished board-and-batten and brick at the corner',
  '/projects/exteriors-renewed',
  'Finished board-and-batten siding and brick at a house corner',
);
const deck = shot(
  '/images/edited/deck-surface.webp',
  'Deck remodeling in Katy, TX, a close view of the composite deck boards',
  '/projects/katy-composite-deck',
  'Composite deck boards',
);
const waterKitchen = shot(
  '/images/projects/kitchens/shaker-diagonal-tile-floor.jpg',
  'Kitchen remodeling in Houston with white shaker cabinets, a lantern-pattern tile backsplash, and a marble floor laid on the diagonal',
  '/projects/coffered-ceilings-marble-islands',
  'Finished kitchen with white cabinets, a lantern-tile backsplash, and a marble floor',
);

const sets: Record<string, { hero: EditedShot; gallery: readonly EditedShot[] }> = {
  'kitchen-remodeling': { hero: kitchenNavy, gallery: [kitchenQuartz, backsplash] },
  'bathroom-remodeling': { hero: bathMarble, gallery: [bathKaty, powder] },
  backsplash: { hero: backsplash, gallery: [kitchenQuartz, kitchenNavy] },
  countertops: { hero: kitchenQuartz, gallery: [kitchenNavy, backsplash] },
  'wood-flooring': { hero: woodLight, gallery: [vinylRoom, plankGray] },
  'tile-flooring': { hero: tilePattern, gallery: [bathMarble, vinylRoom] },
  'vinyl-flooring': { hero: vinylRoom, gallery: [plankGray, woodLight] },
  'laminate-flooring': { hero: plankGray, gallery: [woodLight, vinylRoom] },
  carpentry: { hero: stair, gallery: [fireplace, powder] },
  'tile-fireplaces': { hero: fireplace, gallery: [stair] },
  roofing: { hero: roofStone, gallery: [roofBrick] },
  'roof-replacement': { hero: roofBrick, gallery: [roofStone] },
  'roofing-emergency-tarp-repair': { hero: tarp, gallery: [roofStone] },
  siding: { hero: siding, gallery: [roofStone] },
  'patios-decks': { hero: deck, gallery: [siding] },
  'water-damage-restoration': { hero: waterKitchen, gallery: [plankGray] },
  'insurance-claims': { hero: roofBrick, gallery: [tarp] },
  'painting-drywall-repair': { hero: powder, gallery: [stair] },
};

export function usesEditedCityPhotos(areaSlug: string) {
  return isNewCityArea(areaSlug);
}

export function editedPhotoSet(serviceSlug: string) {
  const set = sets[serviceSlug];
  if (!set) throw new Error(`No edited photos for ${serviceSlug}`);
  return set;
}

/** Every edited file, for the manifest check and the review list. */
export const editedPhotoFiles = [
  kitchenNavy,
  kitchenQuartz,
  backsplash,
  bathMarble,
  bathKaty,
  powder,
  woodLight,
  tilePattern,
  vinylRoom,
  plankGray,
  stair,
  fireplace,
  roofStone,
  roofBrick,
  tarp,
  siding,
  deck,
  waterKitchen,
] as const;
