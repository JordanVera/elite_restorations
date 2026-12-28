import { assertCopyAllowed } from '@/lib/copy-guards';
import { esServiceNames, serviceHref } from '@/lib/i18n';
import { isSpanishCityArea } from '@/lib/city-landing-locales';
import type { Img } from '@/lib/images';
import { spanishRoads } from '@/lib/es/place-facts';
import { areaMiles, getAreaProfile, type AreaProfile, type Foundation } from '@/lib/local/areas';
import { permitSentence } from '@/lib/local/speak';
import { localLandingSlug, parseLocalLandingSlug } from '@/lib/local-paths';
import { spanishProjectSlugs } from '@/lib/locale-paths';
import { getProject } from '@/lib/projects';
import { cityIndexedServiceSlugs, getService, isCityIndexedService } from '@/lib/services';
import { site } from '@/lib/site';

/**
 * Extra city-page copy. FAQ questions follow Search Console query + page
 * rows for Sep 1–Dec 3, 2026 (wood-floor repair, laminate, vinyl/LVP, tile,
 * kitchen remodel, cabinet replacement, countertop repair, backsplash,
 * carpenters, bathroom and tub remodel, decks, water and flood restoration,
 * drywall repair, roofing, and hail). Answers use area profiles, the permit
 * notes in kitchen/sources.ts, and Elite facts already on the site.
 * Stories use only finished projects that name a city or neighborhood.
 */

export type CityLink = { href: string; label: string };

export type CityProjectStory = {
  heading: string;
  paragraphs: readonly string[];
  projectSlug: string;
  projectHref: string;
  images: readonly Img[];
  links: readonly CityLink[];
};

export type CityPageExtra = {
  faqs: readonly { q: string; a: string }[];
  guideLinks: readonly CityLink[];
  cityServiceLinks: readonly CityLink[];
  story: CityProjectStory | null;
};

const cityServiceOrder = [
  'water-damage-restoration',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'kitchen-remodeling',
  'backsplash',
  'countertops',
  'carpentry',
  'tile-fireplaces',
  'painting-drywall-repair',
  'patios-decks',
  'siding',
  'roofing',
  'roof-replacement',
  'roofing-emergency-tarp-repair',
  'insurance-claims',
] as const;

const guideOrder = [
  'water-damage-restoration',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'kitchen-remodeling',
  'roofing',
  'hail-damage-roof-repair',
] as const;

const storyCities = new Set(['katy', 'cypress']);

const foundationServices = new Set([
  'kitchen-remodeling',
  'bathroom-remodeling',
  'backsplash',
  'countertops',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'carpentry',
  'tile-fireplaces',
  'patios-decks',
  'water-damage-restoration',
]);

const directionEs: Record<string, string> = {
  'east of the office': 'al este de la oficina',
  'west of the office': 'al oeste de la oficina',
  'north of the office': 'al norte de la oficina',
  'south of the office': 'al sur de la oficina',
  'northeast of the office': 'al noreste de la oficina',
  'northwest of the office': 'al noroeste de la oficina',
  'southeast of the office': 'al sureste de la oficina',
  'southwest of the office': 'al suroeste de la oficina',
};

const countyEsByName: Record<string, string> = {
  Houston:
    'sobre todo en el condado de Harris, y los límites de la ciudad también llegan a Fort Bend y Montgomery',
  Westchase: 'en el condado de Harris',
  Alief: 'en el condado de Harris',
  'Energy Corridor': 'en el condado de Harris',
  Katy: 'entre los condados de Harris, Fort Bend y Waller',
  'Sugar Land': 'en el condado de Fort Bend',
  Bellaire: 'en el condado de Harris',
  Memorial: 'en el condado de Harris',
  'Spring Branch': 'en el condado de Harris',
  'The Heights': 'en el condado de Harris',
  'River Oaks': 'en el condado de Harris',
  'West University': 'en el condado de Harris',
  'Galleria Area': 'en el condado de Harris',
  'Upper Kirby': 'en el condado de Harris',
  'Rice Village': 'en el condado de Harris',
  'Medical Center': 'en el condado de Harris',
  'Bunker Hill': 'en el condado de Harris',
  'Piney Point': 'en el condado de Harris',
  'Hunters Creek': 'en el condado de Harris',
  'Bear Creek': 'en el condado de Harris',
  'Cinco Ranch': 'sobre todo en el condado de Fort Bend, con una parte en el condado de Harris',
  Stafford: 'en los condados de Fort Bend y Harris',
  Richmond: 'en el condado de Fort Bend',
  Pearland: 'sobre todo en el condado de Brazoria, con partes en Harris y Fort Bend',
  'Clear Lake': 'en el condado de Harris',
  Baytown: 'en los condados de Harris y Chambers',
  Galveston: 'en el condado de Galveston',
  'Texas City': 'en el condado de Galveston',
  'The Woodlands':
    'sobre todo en el condado de Montgomery, con una parte sur en el condado de Harris',
  Magnolia: 'en el condado de Montgomery',
  Copperfield: 'en el condado de Harris, dentro de la ciudad de Houston',
  Rosenberg: 'en el condado de Fort Bend, junto a Richmond',
  'Jersey Village': 'en el condado de Harris, como ciudad propia',
  'Towne Lake': 'en el condado de Harris no incorporado, al norte de la US 290',
  Bridgeland: 'en el condado de Harris no incorporado, al norte de Cypress Creek',
  Sienna: 'en Missouri City, en el condado de Fort Bend',
  Cypress:
    'en el condado de Harris, con direcciones en la ciudad de Houston y en el condado de Harris no incorporado',
  Spring:
    'en el condado de Harris, con direcciones en la ciudad de Houston, en el condado de Harris no incorporado, y cerca de otros límites de ciudad',
  'Missouri City': 'sobre todo en el condado de Fort Bend, con una parte en el condado de Harris',
  Fulshear: 'en el condado de Fort Bend',
  Tomball: 'en el condado de Harris',
  Kingwood: 'en el condado de Harris, dentro de la ciudad de Houston',
  Humble: 'en el condado de Harris, como ciudad propia',
  Atascocita:
    'en el condado de Harris no incorporado, sobre la FM 1960, entre Humble y Lake Houston',
  Friendswood: 'sobre todo en el condado de Galveston, con una parte norte en el condado de Harris',
  'League City': 'sobre todo en el condado de Galveston, con una parte en el condado de Harris',
  Conroe: 'en el condado de Montgomery',
  Meyerland: 'en el condado de Harris, dentro de la ciudad de Houston',
  Montrose: 'en el condado de Harris, dentro de la ciudad de Houston',
};

const housingEsByShort: Record<string, string> = {
  'mixed housing eras': 'casas de varias épocas',
  'slab townhomes and houses': 'townhomes y casas sobre losa',
  '1970s and 1990s slabs': 'losas de los años 1970 y 1990',
  'corridor slab houses': 'casas sobre losa del corredor',
  'newer post-tension houses': 'casas nuevas con losa postensada',
  'two-story slab houses': 'casas de dos pisos sobre losa',
  'rebuilds on small lots': 'reconstrucciones en lotes chicos',
  'large two-story houses': 'casas grandes de dos pisos',
  'ranch houses and infill': 'casas ranch y construcción nueva entre ellas',
  'pier-and-beam bungalows': 'bungalows sobre pilotes',
  'large formal houses': 'casas grandes y formales',
  'cottages and rebuilds': 'cottages y reconstrucciones',
  'townhomes and houses': 'townhomes y casas',
  'houses and townhomes': 'casas y townhomes',
  'older pier-and-beam cottages': 'cottages viejos sobre pilotes',
  'mid-century slab houses': 'casas de mediados de siglo sobre losa',
  'large wooded-lot houses': 'casas grandes en lotes arbolados',
  'large-lot slab houses': 'casas sobre losa en lotes grandes',
  'wooded village houses': 'casas entre árboles',
  'suburban slab houses': 'casas suburbanas sobre losa',
  'master-planned slab houses': 'casas sobre losa en comunidades planificadas',
  'mixed-age slab houses': 'casas sobre losa de varias épocas',
  'old and new houses': 'casas viejas y nuevas',
  'newer slab subdivisions': 'subdivisiones nuevas sobre losa',
  'bay-side slab houses': 'casas sobre losa junto a la bahía',
  'east-side slab houses': 'casas sobre losa del lado este',
  'raised coastal houses': 'casas costeras elevadas',
  'everyday bay houses': 'casas de bahía',
  'canopied village houses': 'casas bajo copas de árboles',
  'larger-lot slab houses': 'casas sobre losa en lotes más grandes',
  '1970s brick slab houses': 'casas de ladrillo sobre losa de los años 1970',
  'older town and slabs': 'un pueblo más viejo y casas sobre losa',
  '1960s brick slab ranches': 'casas ranch de ladrillo sobre losa de los años 1960',
  'newer lake-community houses': 'casas nuevas junto a un lago',
  'newer village slab houses': 'casas nuevas sobre losa',
  '1990s master-planned houses': 'casas de una comunidad planificada de los años 1990',
  'old town and slabs': 'un pueblo viejo y casas sobre losa',
  'older and newer slabs': 'losas viejas y nuevas',
  'newer two-story slabs': 'losas nuevas de dos pisos',
  'pine-shaded slab houses': 'casas sobre losa bajo pinos',
  '1970s pine slab houses': 'casas sobre losa bajo pinos, de los años 1970',
  '1960s brick slab houses': 'casas de ladrillo sobre losa de los años 1960',
  'downtown and newer slabs': 'el centro y losas más nuevas',
  '1950s brick ranches': 'casas ranch de ladrillo de los años 1950',
  'bungalows and townhomes': 'bungalows y townhomes',
};

const workEn: Record<string, string> = {
  'kitchen-remodeling': 'kitchen remodeling',
  'bathroom-remodeling': 'bathroom remodeling',
  backsplash: 'a backsplash',
  countertops: 'countertops',
  'wood-flooring': 'wood flooring',
  'tile-flooring': 'tile flooring',
  'vinyl-flooring': 'vinyl flooring',
  'laminate-flooring': 'laminate flooring',
  carpentry: 'carpentry',
  'tile-fireplaces': 'a tile fireplace',
  roofing: 'roofing',
  'roof-replacement': 'a roof replacement',
  'roofing-emergency-tarp-repair': 'emergency roof tarping',
  siding: 'siding',
  'patios-decks': 'a deck or a patio',
  'water-damage-restoration': 'water damage restoration',
  'insurance-claims': 'help with an insurance claim',
  'painting-drywall-repair': 'painting and drywall repair',
};

const workEs: Record<string, string> = {
  'kitchen-remodeling': 'la remodelación de la cocina',
  'bathroom-remodeling': 'la remodelación del baño',
  backsplash: 'el backsplash',
  countertops: 'las cubiertas',
  'wood-flooring': 'el piso de madera',
  'tile-flooring': 'el piso de loseta',
  'vinyl-flooring': 'el piso de vinil',
  'laminate-flooring': 'el piso laminado',
  carpentry: 'la carpintería',
  'tile-fireplaces': 'la chimenea de loseta',
  roofing: 'el techo',
  'roof-replacement': 'el reemplazo del techo',
  'roofing-emergency-tarp-repair': 'la lona de emergencia',
  siding: 'el siding',
  'patios-decks': 'el deck o el patio',
  'water-damage-restoration': 'la restauración por daño de agua',
  'insurance-claims': 'la ayuda con el reclamo',
  'painting-drywall-repair': 'la pintura y el drywall',
};

type Qa = { q: string; a: string };

const serviceFaqs: Record<string, { en: readonly [Qa, Qa]; es: readonly [Qa, Qa] }> = {
  'kitchen-remodeling': {
    en: [
      {
        q: 'Do you remodel kitchens in {name}?',
        a: 'Yes. The layout, the cabinets, the counters, and the lighting are planned as one kitchen project, and those choices are settled before demolition.',
      },
      {
        q: 'Can you replace cabinets in a kitchen in {name}?',
        a: 'Yes. Cabinet boxes for a humid Gulf Coast summer are chosen before demolition. The counter is templated after the cabinets are set and level. Replacing cabinets is a different scope from moving a wall or a drain.',
      },
    ],
    es: [
      {
        q: '¿Hacen remodelación de cocinas en {name}?',
        a: 'Sí. El plano, los gabinetes, las cubiertas y la luz se planean como un solo proyecto, y eso se decide antes de demoler.',
      },
      {
        q: '¿Pueden cambiar los gabinetes de una cocina en {name}?',
        a: 'Sí. Los gabinetes para un verano húmedo del Golfo se eligen antes de la demolición. La cubierta se plantilla cuando los gabinetes ya están puestos y nivelados. Cambiar gabinetes no es lo mismo que mover un muro o un drenaje.',
      },
    ],
  },
  'bathroom-remodeling': {
    en: [
      {
        q: 'Do you remodel bathrooms in {name}?',
        a: 'Yes. The shower, the vanity, the tile, and the light are one project. Waterproofing goes in before the finish tile. A glass door does not make the wall waterproof.',
      },
      {
        q: 'Can you remodel a bathtub or a shower in {name}?',
        a: 'Often. Keeping the drain is a smaller job than cutting concrete. We look at the pan, the valve, and the way the door swings before we say the layout can change.',
      },
    ],
    es: [
      {
        q: '¿Hacen remodelación de baños en {name}?',
        a: 'Sí. La regadera, el tocador, la loseta y la luz son un solo proyecto. La impermeabilización va antes de la loseta de acabado. Una puerta de vidrio no impermeabiliza el muro.',
      },
      {
        q: '¿Pueden remodelar una tina o una regadera en {name}?',
        a: 'A menudo. Dejar el drenaje en su lugar es un trabajo menor que cortar el concreto. Vemos la charola, la válvula y hacia dónde abre la puerta antes de decir que el plano puede cambiar.',
      },
    ],
  },
  backsplash: {
    en: [
      {
        q: 'Do you install a kitchen backsplash in {name}?',
        a: 'Yes. The pattern is centered on the range, the hood, or the window before the tile goes into the mortar.',
      },
      {
        q: 'Does a backsplash in {name} mean the counters have to come out?',
        a: 'Usually the old tile can come off while the counters stay protected, if the wall behind the tile is sound. We look at that wall before we promise the counters can stay.',
      },
    ],
    es: [
      {
        q: '¿Instalan backsplash de cocina en {name}?',
        a: 'Sí. El patrón se centra en la estufa, la campana o la ventana antes de que la loseta entre en el mortero.',
      },
      {
        q: '¿Hay que sacar las cubiertas para el backsplash en {name}?',
        a: 'Casi siempre se puede quitar la loseta vieja con las cubiertas protegidas, si el muro de atrás está sano. Vemos ese muro antes de decir que las cubiertas se quedan.',
      },
    ],
  },
  countertops: {
    en: [
      {
        q: 'Do you replace kitchen countertops in {name}?',
        a: 'Yes. Quartz, granite, marble, and solid surface are templated from the cabinets that are set, not from a guess. Edges, seams, and the sink cutout are marked in the room.',
      },
      {
        q: 'Can you repair a countertop in {name}?',
        a: 'Sometimes. We look at the chip or the seam first and say whether a repair or a replacement fits that counter.',
      },
    ],
    es: [
      {
        q: '¿Cambian cubiertas de cocina en {name}?',
        a: 'Sí. Cuarzo, granito, mármol y superficie sólida se plantillan con los gabinetes ya puestos, no con un cálculo. El canto, las uniones y el corte del fregadero se marcan en el cuarto.',
      },
      {
        q: '¿Pueden reparar una cubierta en {name}?',
        a: 'A veces. Vemos primero la astilla o la unión y decimos si conviene una reparación o un cambio de esa cubierta.',
      },
    ],
  },
  'wood-flooring': {
    en: [
      {
        q: 'Do you repair wood floors in {name}?',
        a: 'We look at whether the boards can be refinished or need to be replaced. Sound boards that are thick enough to sand can be stained and sealed. Worn-through floors are better replaced. New wood acclimates in the house before it is fastened.',
      },
      {
        q: 'Do you refinish wood floors in {name}?',
        a: 'When the existing floor is worth keeping. Dustless sanding is available so the rest of the house stays cleaner. The stain and the sealer are chosen for the light in the room.',
      },
    ],
    es: [
      {
        q: '¿Reparan pisos de madera en {name}?',
        a: 'Vemos si las tablas se pueden restaurar o si hay que cambiarlas. Las tablas sanas y con espesor para lijar se pueden teñir y sellar. Un piso gastado hasta el fondo conviene cambiarlo. La madera nueva se aclimata en la casa antes de fijarla.',
      },
      {
        q: '¿Restauran el acabado de pisos de madera en {name}?',
        a: 'Cuando el piso que está vale la pena conservarlo. Hay lijado con menos polvo para que el resto de la casa se mantenga más limpio. El tinte y el sellador se eligen según la luz del cuarto.',
      },
    ],
  },
  'tile-flooring': {
    en: [
      {
        q: 'Do you install tile floors in {name}?',
        a: 'Yes. Large porcelain needs a flat substrate. The layout is centered on the room or the doorway so the pattern does not die in a sliver at the wall.',
      },
      {
        q: 'Can you repair tile in {name}?',
        a: 'Sometimes. We look at whether the crack is in one tile or follows a joint in the slab. One tile and a floor that has to be rebuilt are different jobs.',
      },
    ],
    es: [
      {
        q: '¿Instalan pisos de loseta en {name}?',
        a: 'Sí. El porcelanato grande necesita una base pareja. El tendido se centra en el cuarto o en la puerta para que el patrón no muera en una tira contra el muro.',
      },
      {
        q: '¿Reparan loseta en {name}?',
        a: 'A veces. Vemos si la grieta está en una pieza o si sigue una junta de la losa. Una loseta y un piso que hay que rehacer son trabajos distintos.',
      },
    ],
  },
  'vinyl-flooring': {
    en: [
      {
        q: 'Do you install vinyl or LVP flooring in {name}?',
        a: 'Yes. Click-lock, glue-down, or a floating floor is chosen for the product and the subfloor, not as a default. Vinyl shows ridges that carpet hid, so the slab has to be flat enough.',
      },
      {
        q: 'Can vinyl flooring go in a kitchen in {name}?',
        a: 'Often, once the subfloor is dry and flat. Kitchens, playrooms, and first floors are common rooms for a wood look or a stone look. We match the product to the room.',
      },
    ],
    es: [
      {
        q: '¿Instalan piso de vinil o LVP en {name}?',
        a: 'Sí. El sistema de clic, el pegado o el piso flotante se elige según el producto y el contrapiso, no como un solo método. El vinil enseña los lomos que la alfombra escondía, así que la losa tiene que estar bastante pareja.',
      },
      {
        q: '¿El vinil puede ir en una cocina en {name}?',
        a: 'A menudo, cuando el contrapiso está seco y parejo. Cocinas, cuartos de juego y plantas bajas son lugares comunes para un aspecto de madera o de piedra. El producto se escoge para el cuarto.',
      },
    ],
  },
  'laminate-flooring': {
    en: [
      {
        q: 'Do you install laminate flooring in {name}?',
        a: 'Yes, in dry bedrooms, halls, and living rooms. Laminate is not the floor we put in a bathroom, and it is not a cover for a slab that is still damp.',
      },
      {
        q: 'Is laminate flooring the same as wood flooring in {name}?',
        a: 'No. Laminate is a wood-look product with a different core. Solid wood can be sanded. Laminate that got wet is replaced. We say which one fits after we see the subfloor.',
      },
    ],
    es: [
      {
        q: '¿Instalan piso laminado en {name}?',
        a: 'Sí, en recámaras, pasillos y salas que se quedan secos. El laminado no es el piso que ponemos en un baño, y no tapa una losa que sigue húmeda.',
      },
      {
        q: '¿El piso laminado es lo mismo que la madera en {name}?',
        a: 'No. El laminado tiene aspecto de madera y un núcleo distinto. La madera sólida se puede lijar. El laminado que se mojó se cambia. Decimos cuál corresponde después de ver el contrapiso.',
      },
    ],
  },
  carpentry: {
    en: [
      {
        q: 'Do you have carpenters for houses in {name}?',
        a: 'Yes. Trim, stairs, and built-ins are on the same crew as the kitchens and the bathrooms. Wood acclimates in the house before the finish, because Gulf humidity moves it.',
      },
      {
        q: 'Can you build a closet or built-ins in {name}?',
        a: 'Yes. A walk-in closet, shelves, and stair parts are carpentry. The scope comes from the room, including whether the walls are square.',
      },
    ],
    es: [
      {
        q: '¿Tienen carpinteros para casas en {name}?',
        a: 'Sí. Los zoclos, las escaleras y los muebles empotrados van con el mismo equipo de las cocinas y los baños. La madera se aclimata en la casa antes del acabado, porque la humedad del Golfo la mueve.',
      },
      {
        q: '¿Pueden hacer un clóset o muebles empotrados en {name}?',
        a: 'Sí. Un clóset vestidor, entrepaños y partes de escalera son carpintería. El alcance sale del cuarto, incluido si los muros están a escuadra.',
      },
    ],
  },
  'tile-fireplaces': {
    en: [
      {
        q: 'Do you tile fireplaces in {name}?',
        a: 'Yes. Marble, stone, and tile surrounds go on after we look at the hearth, so the tile does not cover a problem in the firebox.',
      },
      {
        q: 'Can you tile a fireplace that is not used in {name}?',
        a: 'Yes. If the fireplace is decorative, say so. We still look at the hearth before any tile goes on.',
      },
    ],
    es: [
      {
        q: '¿Enlosan chimeneas en {name}?',
        a: 'Sí. Los marcos de mármol, piedra o loseta se ponen después de ver el hogar, para no tapar un problema en la caja de fuego.',
      },
      {
        q: '¿Pueden enlosar una chimenea que no se usa en {name}?',
        a: 'Sí. Si la chimenea es decorativa, dígalo. Igual vemos el hogar antes de poner loseta.',
      },
    ],
  },
  roofing: {
    en: [
      {
        q: 'Do you repair roofs in {name}?',
        a: 'Yes. We get on the roof when it is safe, photograph what we see, and say whether a repair will hold. South and west slopes age faster in this sun. Kitchen and bathroom remodeling are scheduled from the same office.',
      },
      {
        q: 'Do you repair hail damage on a roof in {name}?',
        a: 'We inspect the slopes and the metal, then repair or replace based on what the roof shows. Hail marks do not always show from the street. We are not public adjusters. Your insurer decides any claim.',
      },
    ],
    es: [
      {
        q: '¿Reparan techos en {name}?',
        a: 'Sí. Subimos al techo cuando es seguro, fotografiamos lo que vemos y decimos si una reparación aguanta. Las pendientes sur y oeste envejecen más rápido con este sol. La remodelación de cocinas y de baños se agenda en la misma oficina.',
      },
      {
        q: '¿Reparan daño de granizo en un techo en {name}?',
        a: 'Revisamos las pendientes y el metal, y reparamos o cambiamos según lo que enseña el techo. Las marcas del granizo no siempre se ven desde la calle. No somos ajustadores públicos. Su aseguradora decide el reclamo.',
      },
    ],
  },
  'roof-replacement': {
    en: [
      {
        q: 'When does a roof in {name} need replacement?',
        a: 'When the shingles are tired across the roof, not on one lifted edge. We say which after the walk. A full replacement includes the layer under the shingles. Kitchen and bathroom remodeling stay on the same crew when the house needs them.',
      },
      {
        q: 'Do you replace a roof after hail in {name}?',
        a: 'If the inspection shows the field is done. A few bruises can still be a repair. We do not call for a replacement from the curb. We are not public adjusters. Your insurer decides any claim.',
      },
    ],
    es: [
      {
        q: '¿Cuándo un techo en {name} se cambia y no se repara?',
        a: 'Cuando las tejas están cansadas en todo el techo, no en un borde levantado. Lo decimos después de caminarlo. Un cambio completo incluye la capa bajo las tejas. La remodelación de cocinas y de baños sigue con el mismo equipo cuando la casa la necesita.',
      },
      {
        q: '¿Cambian un techo después del granizo en {name}?',
        a: 'Si la revisión muestra que el campo ya no sirve. Unos golpes todavía pueden ser una reparación. No pedimos un cambio desde la banqueta. No somos ajustadores públicos. Su aseguradora decide el reclamo.',
      },
    ],
  },
  'roofing-emergency-tarp-repair': {
    en: [
      {
        q: 'Can you tarp a roof in {name}?',
        a: 'Yes, when it is safe to be up there. A tarp covers an opening so the next rain stays out. The tarp is not the new roof. Kitchen and bathroom remodeling are scheduled as a separate visit once the house is closed.',
      },
      {
        q: 'What should I do if water is coming into a house in {name}?',
        a: 'Call (713) 909-0034. Stopping the water comes before a conversation about shingles. If the ceiling is already wet, say that when you call.',
      },
    ],
    es: [
      {
        q: '¿Pueden poner una lona en un techo en {name}?',
        a: 'Sí, cuando es seguro estar arriba. La lona cubre una abertura para que la siguiente lluvia se quede afuera. La lona no es el techo nuevo. La remodelación de cocinas y de baños se agenda como otra visita cuando la casa ya está cerrada.',
      },
      {
        q: '¿Qué hago si está entrando agua en una casa en {name}?',
        a: 'Llame al (713) 909-0034. Detener el agua va antes de hablar de tejas. Si el techo interior ya está mojado, dígalo al llamar.',
      },
    ],
  },
  siding: {
    en: [
      {
        q: 'Do you replace siding in {name}?',
        a: 'Yes. We look at the wall behind the siding. If that wall is wet, it dries before it is closed. Gulf humidity does not finish that drying. Kitchens and bathrooms are scheduled from the same office.',
      },
      {
        q: 'Does new siding in {name} need an association review?',
        a: 'An association, where one applies, usually cares about what the street sees. We ask before materials are ordered. The permit follows the legal address, and it is a separate step.',
      },
    ],
    es: [
      {
        q: '¿Cambian el siding en {name}?',
        a: 'Sí. Vemos el muro detrás del siding. Si ese muro está mojado, se seca antes de cerrarlo. La humedad del Golfo no termina ese secado. Las cocinas y los baños se agendan en la misma oficina.',
      },
      {
        q: '¿El siding nuevo en {name} necesita revisión de la asociación?',
        a: 'Una asociación, donde existe, suele fijarse en lo que se ve desde la calle. Preguntamos antes de pedir el material. El permiso sigue la dirección legal, y es un paso aparte.',
      },
    ],
  },
  'patios-decks': {
    en: [
      {
        q: 'Do you build or remodel decks in {name}?',
        a: 'Yes. Decks and covers are scoped at the house. Water has to drain away from the wall, and an association may need to see a deck or a cover before lumber is ordered.',
      },
      {
        q: 'Do you build patios in {name}?',
        a: 'Yes. The base and the slope are part of the job, especially on clay that holds water. A patio that pitches back toward the house is the problem we correct.',
      },
    ],
    es: [
      {
        q: '¿Construyen o remodelan decks en {name}?',
        a: 'Sí. Los decks y las cubiertas se definen en la casa. El agua tiene que alejarse del muro, y una asociación puede tener que ver el deck o la cubierta antes de pedir la madera.',
      },
      {
        q: '¿Construyen patios en {name}?',
        a: 'Sí. La base y la caída son parte del trabajo, sobre todo en arcilla que guarda agua. Un patio inclinado hacia la casa es el problema que corregimos.',
      },
    ],
  },
  'water-damage-restoration': {
    en: [
      {
        q: 'Do you do water damage restoration in {name}?',
        a: 'Yes. We find the wet edge with a meter, take out what we can, and dry the structure before anyone closes the wall. A supply-line break and water that came in from outside are written up as different events. Kitchen and bathroom remodeling can follow once the house is dry.',
      },
      {
        q: 'Do you handle flood restoration in {name}?',
        a: 'We dry and repair what you hire. Rising water and a pipe leak are not the same job, and they can be different policies. We are not public adjusters. Your insurer decides coverage.',
      },
    ],
    es: [
      {
        q: '¿Hacen restauración por daño de agua en {name}?',
        a: 'Sí. Encontramos el borde húmedo con un medidor, sacamos lo que se puede y secamos la estructura antes de cerrar el muro. Un tubo de alimentación roto y el agua que entró de afuera se anotan como eventos distintos. La remodelación de cocinas y de baños puede seguir cuando la casa está seca.',
      },
      {
        q: '¿Atienden restauración por inundación en {name}?',
        a: 'Secamos y reparamos lo que usted contrata. El agua que sube y una fuga de tubo no son el mismo trabajo, y pueden ser pólizas distintas. No somos ajustadores públicos. Su aseguradora decide la cobertura.',
      },
    ],
  },
  'insurance-claims': {
    en: [
      {
        q: 'Can you help with an insurance claim in {name}?',
        a: 'Elite works with your insurance company as your contractor, documents the damage, and gives your insurer a repair estimate. We are not public adjusters. Your insurer decides coverage.',
      },
      {
        q: 'Should I wait for a claim decision before calling about a house in {name}?',
        a: 'Not if water is still spreading or a room is wet. Call (713) 909-0034. Drying starts while the coverage decision is still with your insurer. Remodeling, if you want it, is a separate scope after the house is dry.',
      },
    ],
    es: [
      {
        q: '¿Pueden ayudar con un reclamo de seguro en {name}?',
        a: 'Elite trabaja con su aseguradora como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. No somos ajustadores públicos. Su aseguradora decide la cobertura.',
      },
      {
        q: '¿Espero la decisión del reclamo antes de llamar por una casa en {name}?',
        a: 'No, si el agua se sigue extendiendo o un cuarto está mojado. Llame al (713) 909-0034. El secado empieza mientras la decisión de cobertura sigue con su aseguradora. La remodelación, si la quiere, es otro alcance cuando la casa está seca.',
      },
    ],
  },
  'painting-drywall-repair': {
    en: [
      {
        q: 'Do you repair drywall in {name}?',
        a: 'Yes. We feather, prime, and paint so a patch blends, including on a textured wall where a hard edge would show. If a wall was opened because of a leak, it is confirmed dry before it is closed.',
      },
      {
        q: 'Do you paint the whole room after a patch in {name}?',
        a: 'A small patch is feathered so it disappears. A room that changed is usually painted as a whole so the sheen matches.',
      },
    ],
    es: [
      {
        q: '¿Reparan drywall en {name}?',
        a: 'Sí. Emparejamos, imprimamos y pintamos para que el parche se funda, también en un muro con textura donde un borde duro se notaría. Si un muro se abrió por una fuga, se confirma seco antes de cerrarlo.',
      },
      {
        q: '¿Pintan todo el cuarto después de un parche en {name}?',
        a: 'Un parche chico se empareja para que desaparezca. Un cuarto que cambió normalmente se pinta completo para que el brillo coincida.',
      },
    ],
  },
};

if (new Set(cityServiceOrder).size !== cityServiceOrder.length) {
  throw new Error('City service order has a duplicate');
}

function requireServiceName(slug: string) {
  const service = getService(slug);
  if (!service) throw new Error(`Missing service ${slug}`);
  return service.name;
}

function esName(slug: string) {
  if (!(slug in esServiceNames)) throw new Error(`Missing Spanish service name ${slug}`);
  return esServiceNames[slug as keyof typeof esServiceNames];
}

function fill(text: string, name: string) {
  return text.replaceAll('{name}', name);
}

function exteriorService(slug: string) {
  return (
    slug === 'roofing' ||
    slug === 'roof-replacement' ||
    slug === 'roofing-emergency-tarp-repair' ||
    slug === 'siding' ||
    slug === 'patios-decks'
  );
}

function foundationSentence(area: AreaProfile, locale: 'en' | 'es') {
  const key: Foundation = area.foundation;
  if (locale === 'es') {
    switch (key) {
      case 'pier':
        return 'Muchas de las casas viejas están sobre pilotes, y una fuga lenta puede quedarse debajo del piso. Vemos abajo cuando hay acceso.';
      case 'slab':
        return 'Muchas casas están sobre una losa de concreto. Mover un drenaje implica cortar esa losa, y lo vemos antes de decir que el plano puede cambiar.';
      case 'mixed':
        return 'Hay casas sobre pilotes y casas sobre losa. Confirmamos cuál es la de esta dirección antes de hablar de mover un drenaje.';
      case 'post-tension':
        return 'Las losas más nuevas aquí a menudo son postensadas, con cables en el vaciado. Mover un drenaje empieza por encontrar esos cables.';
      case 'raised':
        return 'Muchas de estas casas están elevadas. Medimos la de la dirección antes de cotizar el trabajo.';
      default:
        return 'Confirmamos la cimentación en la dirección antes de cotizar el trabajo.';
    }
  }
  switch (key) {
    case 'pier':
      return 'Many of the older houses are pier-and-beam, so a slow leak can sit under the floor. We look underneath when there is access.';
    case 'slab':
      return 'Many houses are on a concrete slab. Moving a drain means cutting that slab, and we look before we say the layout can change.';
    case 'mixed':
      return 'Pier-and-beam houses and slab houses both show up here. We confirm which one is at the address before anyone talks about moving a drain.';
    case 'post-tension':
      return 'Newer slabs here are often post-tension, with cables in the pour. Moving a drain starts with finding those cables.';
    case 'raised':
      return 'A lot of these houses are raised. We measure the one at the address before we price the work.';
    default:
      return 'We confirm the foundation at the address before we price the work.';
  }
}

function placeSentence(area: AreaProfile, locale: 'en' | 'es') {
  if (locale === 'es') {
    const county = countyEsByName[area.name];
    const housing = housingEsByShort[area.housingShort];
    if (!county) throw new Error(`Missing Spanish county for ${area.name}`);
    if (!housing) throw new Error(`Missing Spanish housing label for ${area.housingShort}`);
    return `${area.name} queda ${county}. En la zona hay ${housing}. Eso no describe una sola dirección.`;
  }
  return `${area.name} is ${area.county}. In the area there are ${area.housingShort}. That shorthand is not one address.`;
}

function hoaLine(area: AreaProfile, exterior: boolean, locale: 'en' | 'es') {
  if (locale === 'es') {
    const review = exterior
      ? 'El color del techo, el siding, la pintura, las cercas y lo que se ve desde la calle son lo que una asociación suele revisar.'
      : 'Una asociación, donde existe, suele revisar la fachada. El trabajo dentro de la casa a menudo queda fuera de esa revisión. El permiso es otra pregunta cuando cambian la plomería, la electricidad o la estructura.';
    const hoa =
      area.hoa === 'usual'
        ? 'En muchas secciones hay una asociación además del permiso.'
        : area.hoa === 'mixed'
          ? 'Algunas secciones tienen asociación y otras no.'
          : 'La asociación es la excepción, no la regla.';
    return `${hoa} ${review}`;
  }
  return '';
}

function permitSentenceEs(area: AreaProfile, exterior: boolean) {
  const tail = hoaLine(area, exterior, 'es');
  switch (area.authority) {
    case 'houston':
      return `Esta dirección está en Houston, que no usa zonificación. ${
        area.hoa === 'usual'
          ? 'Muchas subdivisiones igual tienen restricciones o una asociación.'
          : area.hoa === 'mixed'
            ? 'Algunas calles tienen restricciones o una asociación de townhomes, y otras no.'
            : 'Muchas cuadras no tienen asociación.'
      } ${exterior ? 'El color del techo, el siding, la pintura, las cercas y lo que se ve desde la calle son lo que una asociación o un distrito histórico suele revisar.' : 'Una asociación o un distrito histórico, donde existe, suele revisar la fachada. El trabajo dentro de la casa a menudo queda fuera de esa revisión, y el permiso es otra pregunta cuando cambian la plomería, la electricidad o la estructura.'} Cuando hace falta un permiso, es un permiso de la ciudad de Houston, salvo que el mapa diga otra cosa. Confirmamos la dirección.`;
    case 'zoned-city':
      return `${area.name} emite sus propios permisos. Esa oficina no es la de la ciudad de Houston. ${tail}`;
    case 'village':
      return `${area.name} es su propia ciudad. Los permisos salen de esa ciudad, no de Houston. ${exterior ? 'El color del techo, el siding, la pintura, las cercas y lo que se ve desde la calle son lo que una asociación suele revisar.' : 'Una asociación, donde existe, suele revisar la fachada. El trabajo dentro de la casa a menudo queda fuera de esa revisión.'} Confirmamos qué ciudad permite este lote.`;
    case 'township':
      return `The Woodlands es un township, no un barrio de Houston y no un solo ayuntamiento. Las asociaciones de cada village y las restricciones revisan mucho del trabajo exterior. ${exterior ? 'El color del techo, el siding, la pintura, las cercas y lo que se ve desde la calle entran en esa revisión.' : 'El trabajo dentro de la casa a menudo queda fuera de esa revisión, y el permiso es otra pregunta cuando cambian la plomería, la electricidad o la estructura.'} Preguntamos qué village y qué revisión cubren la dirección antes de pedir material exterior.`;
    case 'mixed-cities':
      return `${area.name} está donde es fácil confundir los límites. ${exterior ? 'El color del techo, el siding, la pintura, las cercas y lo que se ve desde la calle son lo que una asociación suele revisar.' : 'Una asociación, donde existe, suele revisar la fachada. El trabajo dentro de la casa a menudo queda fuera de esa revisión.'} Confirmamos qué ciudad permite la dirección antes de tratarla como Houston, una ciudad pequeña o un camino del condado.`;
    case 'county':
      return `${area.name} no tiene su propio ayuntamiento. La mayoría de las direcciones están en el condado de Harris no incorporado, así que el permiso sigue la dirección legal y no un mostrador del vecindario ni un permiso automático de la ciudad de Houston. ${tail}`;
    case 'hosted': {
      if (!area.permitCity) throw new Error(`Missing permit city for ${area.slug}`);
      const city =
        area.permitCity === 'The City of Missouri City'
          ? 'la ciudad de Missouri City'
          : area.permitCity;
      return `${area.name} no emite sus propios permisos. Los emite ${city}. ${tail}`;
    }
    default:
      return tail;
  }
}

function houstonPermit(service: string, locale: 'en' | 'es') {
  const finish =
    service === 'backsplash' ||
    service === 'countertops' ||
    service === 'tile-flooring' ||
    service === 'painting-drywall-repair';
  const kitchen = service === 'kitchen-remodeling';
  const bath = service === 'bathroom-remodeling';
  if (locale === 'es') {
    const zoning =
      'Houston no tiene una ordenanza de zonificación para toda la ciudad. Las restricciones de la escritura son aparte. Confirmamos la dirección.';
    if (finish) {
      return `Pintar, poner loseta, alfombra, y cambiar gabinetes y cubiertas, por sí solos, no piden un permiso de construcción de Houston. Cambiar accesorios de plomería o de electricidad, sí. Una remodelación que cambia el plano la revisa el Houston Permitting Center. ${zoning}`;
    }
    if (kitchen) {
      return `Cambiar gabinetes y cubiertas, por sí solo, no pide un permiso de construcción de Houston. Cambiar accesorios de plomería o de electricidad, sí. Una remodelación que cambia el plano la revisa el Houston Permitting Center. ${zoning}`;
    }
    if (bath) {
      return `Cambiar accesorios de plomería o de electricidad sí pide un permiso de construcción de Houston. Una remodelación que cambia el plano la revisa el Houston Permitting Center. ${zoning}`;
    }
    return `Cuando este trabajo necesita permiso, es un permiso de la ciudad de Houston. ${zoning}`;
  }
  const zoning =
    'Houston does not have a citywide zoning ordinance. Deed restrictions are separate. We confirm the address.';
  if (finish) {
    return `Painting, tiling, carpet, and replacing cabinets and countertops do not by themselves require a Houston building permit. Replacing plumbing or electrical fixtures does. A residential remodel that changes the floor plan is reviewed by the Houston Permitting Center. ${zoning}`;
  }
  if (kitchen) {
    return `Replacing cabinets and countertops does not by itself require a Houston building permit. Replacing plumbing or electrical fixtures does. A residential remodel that changes the floor plan is reviewed by the Houston Permitting Center. ${zoning}`;
  }
  if (bath) {
    return `Replacing plumbing or electrical fixtures does require a Houston building permit. A residential remodel that changes the floor plan is reviewed by the Houston Permitting Center. ${zoning}`;
  }
  return `When this work needs a permit, it is a City of Houston permit. ${zoning}`;
}

function specificPermit(area: AreaProfile, service: string, locale: 'en' | 'es') {
  const es = locale === 'es';
  const finish =
    service === 'kitchen-remodeling' ||
    service === 'backsplash' ||
    service === 'countertops' ||
    service === 'painting-drywall-repair' ||
    service === 'tile-flooring';
  if (area.slug === 'katy') {
    return es
      ? 'Dentro de la ciudad de Katy se pide permiso para remodelar, para electricidad, para plomería, y para agregar o quitar muros. La ciudad adoptó los códigos internacionales de 2021. Katy también cruza los condados de Harris, Fort Bend y Waller, así que un área postal de Katy no es automáticamente ese mostrador. Confirmamos la dirección legal.'
      : 'Inside the City of Katy, permits are required for remodeling, electrical, plumbing, and adding or removing walls. The city has adopted the 2021 International Building Codes. Katy also reaches Harris, Fort Bend, and Waller counties, so a Katy mailing area is not automatically that city counter. We confirm the legal address.';
  }
  if (area.slug === 'pearland') {
    return es
      ? 'Pearland pide permiso para remodelar una estructura que ya existe y para trabajo mecánico, eléctrico o de plomería. Esa oficina no es la de Houston.'
      : 'Pearland requires a permit to remodel an existing structure and for mechanical, electrical, or plumbing work. That office is not Houston’s.';
  }
  if (area.slug === 'sugar-land') {
    return es
      ? 'Un remodelado de vivienda en Sugar Land se entrega como una descripción del trabajo y un plano que muestra los cambios eléctricos, de plomería y mecánicos. La ciudad adoptó los códigos internacionales de 2024, incluido el residencial. El permiso no sale de Houston.'
      : 'A Sugar Land dwelling remodel is submitted as a description of the work and a floor plan showing electrical, plumbing, and mechanical changes. The city has adopted the 2024 International codes, including the residential code. The permit does not come from Houston.';
  }
  if (area.slug === 'bellaire') {
    return es
      ? 'Bellaire Development Services aplica los códigos de construcción y la zonificación. Las solicitudes de remodelación residencial pasan por el portal de la ciudad. Esa oficina no es la de Houston.'
      : 'Bellaire Development Services enforces building codes and zoning. Residential remodel applications go through the city portal. That office is not Houston’s.';
  }
  if (area.slug === 'west-university') {
    return es
      ? 'West University Place pide un permiso antes de alterar, reparar o mejorar un edificio. El permiso puede incluir construcción, plomería, mecánico, eléctrico, agua pluvial y zona inundable. La ciudad adoptó los códigos internacionales de 2021.'
      : 'West University Place requires a permit before altering, repairing, or improving a building. Permits can include building, plumbing, mechanical, electrical, stormwater, and floodplain. The city has adopted the 2021 International codes.';
  }
  if (area.slug === 'richmond') {
    return es
      ? 'El departamento de construcción de Richmond emite los permisos dentro de la ciudad y adoptó el código residencial internacional de 2024.'
      : 'The Richmond Building Department issues permits inside the city and has adopted the 2024 International Residential Code.';
  }
  if (area.slug === 'rosenberg') {
    return es
      ? finish
        ? 'Rosenberg pide permiso para alterar o reparar un edificio. Los gabinetes, las cubiertas, la pintura y la loseta están listados como acabado que no pide permiso. La electricidad y la plomería son permisos aparte. Los códigos adoptados incluyen el residencial internacional de 2018.'
        : 'Rosenberg pide permiso para alterar o reparar un edificio. La electricidad y la plomería son permisos aparte. Los códigos adoptados incluyen el residencial internacional de 2018.'
      : finish
        ? 'Rosenberg requires a permit to alter or repair a building. Cabinets, countertops, painting, and tiling are listed as finish work that does not require a permit. Electrical and plumbing are separate permits. Adopted codes include the 2018 International Residential Code.'
        : 'Rosenberg requires a permit to alter or repair a building. Electrical and plumbing are separate permits. Adopted codes include the 2018 International Residential Code.';
  }
  if (area.slug === 'fulshear') {
    return es
      ? finish
        ? 'Fulshear pide permiso para alterar un edificio o para cambiar sistemas eléctricos o de plomería, también en el ETJ. Los gabinetes, las cubiertas, la loseta, la alfombra y la pintura están listados como acabado exento.'
        : 'Fulshear pide permiso para alterar un edificio o para cambiar sistemas eléctricos o de plomería, también en el ETJ. Confirmamos la dirección antes de tratar un lote del ETJ como si fuera otro mostrador.'
      : finish
        ? 'Fulshear requires a permit to alter a building or to replace electrical or plumbing systems, including in the ETJ. Cabinets, countertops, tiling, carpet, and painting are listed as exempt finish work.'
        : 'Fulshear requires a permit to alter a building or to replace electrical or plumbing systems, including in the ETJ. We confirm the address before treating an ETJ lot as another counter.';
  }
  if (area.slug === 'galveston') {
    return es
      ? 'Las solicitudes de construcción de Galveston Development Services incluyen la remodelación como alcance y se entregan en electrónico. Galveston emite sus propios permisos, no los de Houston.'
      : 'Galveston Development Services building applications include remodel as a project scope and are submitted electronically. Galveston issues its own permits, not Houston’s.';
  }
  if (area.slug === 'the-woodlands') {
    return es
      ? exteriorService(service)
        ? 'La administración de restricciones de The Woodlands Township pide aprobación escrita antes de una mejora exterior. Los criterios del vecindario varían. Esa página describe proyectos exteriores, no un permiso de construcción del condado.'
        : 'La página de The Woodlands Township sobre mejoras exteriores no es un permiso de construcción del condado, y describe proyectos exteriores. Confirmamos qué revisión aplica al trabajo dentro de la casa antes de pedir material.'
      : exteriorService(service)
        ? 'The Woodlands Township Covenant Administration requires prior written approval for exterior improvements. Neighborhood criteria vary. That page describes exterior projects, not a county building permit.'
        : 'The Woodlands Township page on exterior improvements is not a county building permit, and it describes exterior projects. We confirm which review applies to work inside the house before materials are ordered.';
  }
  if (area.authority === 'houston') return houstonPermit(service, locale);
  return null;
}

function permitAnswer(area: AreaProfile, service: string, locale: 'en' | 'es') {
  return (
    specificPermit(area, service, locale) ??
    (locale === 'es'
      ? permitSentenceEs(area, exteriorService(service))
      : permitSentence(area, exteriorService(service)))
  );
}

function projectNote(areaSlug: string, service: string, locale: 'en' | 'es') {
  const es = locale === 'es';
  if (areaSlug === 'katy' && service === 'bathroom-remodeling') {
    return es
      ? 'En febrero de 2025 terminamos un baño en Katy con una regadera de vidrio sin marco y una tina de hidromasaje en esquina.'
      : 'In February 2025 we finished a bathroom in Katy with a frameless glass walk-in shower and a corner jetted tub.';
  }
  if (areaSlug === 'katy' && service === 'patios-decks') {
    return es
      ? 'En octubre de 2024 construimos un deck de composite gris-café en Katy, con una tina de hidromasaje blanca en un extremo.'
      : 'In October 2024 we built a gray-brown composite deck in Katy, with a white hot tub at one end.';
  }
  if (areaSlug === 'katy' && service === 'carpentry') {
    return es
      ? 'En 2026 hicimos un clóset vestidor a medida en una casa de Katy, con muebles empotrados en acabado espresso y un tocador de doce cajones.'
      : 'In 2026 we built a custom walk-in closet in a Katy home, with espresso built-ins and a twelve-drawer dresser.';
  }
  if (
    areaSlug === 'katy' &&
    (service === 'roofing' || service === 'roof-replacement' || service === 'roofing-emergency-tarp-repair')
  ) {
    return es
      ? 'En 2025 el equipo terminó un cambio completo de techo en una casa de piedra de dos pisos en Katy. Quitaron el techo viejo hasta la madera y pusieron tejas arquitectónicas cafés.'
      : 'In 2025 the crew finished a full re-roof on a two-story stone home in Katy. They tore the old roof off down to the decking and installed brown architectural shingles.';
  }
  if (
    areaSlug === 'katy' &&
    (service === 'wood-flooring' || service === 'vinyl-flooring' || service === 'laminate-flooring')
  ) {
    return es
      ? 'En 2026 instalamos pisos con aspecto de madera en una casa de Katy, en la sala, la cocina, el comedor y las recámaras.'
      : 'In 2026 we installed wood-look floors in a Katy home, through the living room, the kitchen, the dining area, and the bedrooms.';
  }
  if (areaSlug === 'cypress' && service === 'vinyl-flooring') {
    return es
      ? 'En octubre de 2026 pusimos duela de vinil de lujo con aspecto de madera en el comedor y la sala de una casa en BlackHorse Ranch South, en Cypress, después de vaciar compuesto autonivelante para emparejar la losa.'
      : 'In October 2026 we installed wood-look luxury vinyl plank in the dining room and living room of a house in the BlackHorse Ranch South neighborhood of Cypress, after self-leveling compound flattened the slab.';
  }
  if (areaSlug === 'cypress' && service === 'kitchen-remodeling') {
    return es
      ? 'En octubre de 2026 la cocina de una casa en BlackHorse Ranch South, en Cypress, quedó con gabinetes estilo shaker, cubiertas de cuarzo, backsplash y un fregadero de acero empotrado.'
      : 'In October 2026 the kitchen in a house in the BlackHorse Ranch South neighborhood of Cypress was finished with shaker-style cabinets, quartz countertops, a backsplash, and an undermount stainless sink.';
  }
  if (areaSlug === 'cypress' && service === 'countertops') {
    return es
      ? 'En esa cocina de BlackHorse Ranch South, en Cypress, las cubiertas son de cuarzo, con un fregadero de acero empotrado. El trabajo se terminó en octubre de 2026.'
      : 'In that BlackHorse Ranch South kitchen in Cypress, the counters are quartz, with an undermount stainless sink. The work was finished in October 2026.';
  }
  if (areaSlug === 'cypress' && service === 'backsplash') {
    return es
      ? 'El backsplash de esa cocina en BlackHorse Ranch South, en Cypress, se terminó en octubre de 2026 junto con los gabinetes estilo shaker y las cubiertas de cuarzo.'
      : 'The backsplash in that BlackHorse Ranch South kitchen in Cypress was finished in October 2026 with the shaker-style cabinets and the quartz countertops.';
  }
  return '';
}

function scheduleAnswer(area: AreaProfile, service: string, locale: 'en' | 'es') {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const emergency = Boolean(getService(service)?.emergency);
  if (locale === 'es') {
    const dir = directionEs[area.direction];
    if (!dir) throw new Error(`Missing Spanish direction for ${area.direction}`);
    const urgent = emergency
      ? `Si sigue entrando agua, llame al ${phone} antes de hacer otra cosa. `
      : '';
    return `${urgent}Las visitas en ${area.name} se fijan en nuestra oficina en el oeste de Houston. La línea recta hasta ${area.landmark} es de unas ${miles} millas ${dir}. El camino habitual es ${spanishRoads(area.roads)}. Llame al ${phone}, de lunes a sábado, de 8 AM a 6 PM. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Solicite un presupuesto.`;
  }
  const urgent = emergency
    ? `If water is still coming in, call ${phone} before you do anything else. `
    : '';
  return `${urgent}Visits in ${area.name} are set from our office in west Houston. A straight line to ${area.landmark} is about ${miles} miles ${area.direction}. The usual route is ${area.roads}. Call ${phone}, Monday through Saturday, 8 AM to 6 PM. Elite Restorations is family-owned and has been serving Houston since 1993.`;
}

function housesAnswer(area: AreaProfile, locale: 'en' | 'es') {
  if (locale === 'es') {
    return `${placeSentence(area, 'es')} ${foundationSentence(area, 'es')} Medimos la casa de la dirección antes de escribir el alcance.`;
  }
  return `${area.lines[0]} ${foundationSentence(area, 'en')}`;
}

function buildFaqs(area: AreaProfile, service: string, locale: 'en' | 'es') {
  const pack = serviceFaqs[service];
  if (!pack) throw new Error(`Missing local FAQs for ${service}`);
  const pair = pack[locale];
  const name = area.name;
  const note = projectNote(area.slug, service, locale);
  const first: Qa = {
    q: fill(pair[0].q, name),
    a: [pair[0].a, note, placeSentence(area, locale)].filter(Boolean).join(' '),
  };
  const second: Qa = {
    q: fill(pair[1].q, name),
    a: foundationServices.has(service)
      ? `${pair[1].a} ${foundationSentence(area, locale)}`
      : pair[1].a,
  };
  const work = locale === 'es' ? workEs[service] : workEn[service];
  if (!work) throw new Error(`Missing work label for ${service}`);
  const permit: Qa = {
    q:
      locale === 'es'
        ? `¿Qué oficina da el permiso para ${work} en ${name}?`
        : `Which office permits ${work} in ${name}?`,
    a: permitAnswer(area, service, locale),
  };
  const schedule: Qa = {
    q:
      locale === 'es'
        ? `¿Cómo agendo ${work} en ${name}?`
        : `How do I schedule ${work} in ${name}?`,
    a: scheduleAnswer(area, service, locale),
  };
  const faqs = [first, second, permit, schedule];
  if (area.priority) {
    faqs.push({
      q: locale === 'es' ? `¿Cómo son las casas en ${name}?` : `What are the houses like in ${name}?`,
      a: housesAnswer(area, locale),
    });
  }
  return faqs;
}

function cityHref(service: string, area: AreaProfile, locale: 'en' | 'es'): CityLink {
  const slug = localLandingSlug(service, area.slug);
  const href = locale === 'es' ? `/es/${slug}` : `/${slug}`;
  const name = locale === 'es' ? esName(service) : requireServiceName(service);
  return {
    href,
    label: locale === 'es' ? `${name} en ${area.name}` : `${name} in ${area.name}`,
  };
}

function hubHref(service: string, locale: 'en' | 'es'): CityLink {
  return {
    href: serviceHref(service, locale),
    label: locale === 'es' ? esName(service) : requireServiceName(service),
  };
}

function projectHref(slug: string, locale: 'en' | 'es'): CityLink {
  return {
    href: locale === 'es' ? `/es/projects/${slug}` : `/projects/${slug}`,
    label: locale === 'es' ? 'Ver el proyecto' : 'See the project',
  };
}

function guideLinks(locale: 'en' | 'es'): CityLink[] {
  const restoration: CityLink =
    locale === 'es'
      ? { href: '/es/restoration', label: 'Restauración' }
      : { href: '/restoration', label: 'Restoration' };
  return [...guideOrder.map((slug) => hubHref(slug, locale)), restoration];
}

function cityServiceLinks(area: AreaProfile, service: string, locale: 'en' | 'es') {
  return cityServiceOrder
    .filter((slug) => slug !== service)
    .map((slug) => cityHref(slug, area, locale));
}

const closerEn =
  'Elite Restorations is family-owned and has been serving Houston since 1993. Bathroom remodeling and kitchen remodeling are scheduled from the same office in west Houston.';
const closerEs =
  'Elite Restorations es una empresa familiar y atiende Houston desde 1993. La remodelación de baños y de cocinas se agenda en la misma oficina, nuestra oficina en el oeste de Houston.';

function photos(projectSlug: string, srcs: readonly string[]) {
  const project = getProject(projectSlug);
  if (!project) throw new Error(`Missing project ${projectSlug}`);
  const all = [project.cover, ...project.gallery];
  return srcs.map((src) => {
    const image = all.find((item) => item.src === src);
    if (!image) throw new Error(`Missing photo ${src} on ${projectSlug}`);
    return image;
  });
}

function withoutSelf(links: readonly CityLink[], area: AreaProfile, service: string, locale: 'en' | 'es') {
  const self =
    locale === 'es'
      ? `/es/${localLandingSlug(service, area.slug)}`
      : `/${localLandingSlug(service, area.slug)}`;
  return links.filter((link) => link.href !== self);
}

function storyFor(area: AreaProfile, service: string, locale: 'en' | 'es'): CityProjectStory | null {
  if (!storyCities.has(area.slug)) return null;
  const es = locale === 'es';
  const heading = es ? `Proyecto reciente en ${area.name}` : `Recent project in ${area.name}`;
  const closer = es ? closerEs : closerEn;

  if (area.slug === 'cypress') {
    const projectSlug = 'blackhorse-ranch-cypress';
    return {
      heading,
      projectSlug,
      projectHref: projectHref(projectSlug, locale).href,
      images: photos(projectSlug, [
        '/images/projects/cypress/06-after-kitchen.jpg',
        '/images/projects/cypress/04-after-dining-room-flooring.jpg',
      ]),
      paragraphs: es
        ? [
            'En octubre de 2026 terminamos la planta baja de una casa en el vecindario BlackHorse Ranch South, en Cypress.',
            'Salió el piso viejo. Los cuartos se prepararon y se contuvieron, con ventiladores de secado, y se vació compuesto autonivelante para emparejar la losa.',
            'La duela de vinil de lujo con aspecto de madera quedó en el comedor y en la sala. Las escaleras llevaron huellas nuevas con el mismo aspecto de madera. La cocina quedó con gabinetes estilo shaker, cubiertas de cuarzo, backsplash y un fregadero de acero empotrado.',
            closer,
          ]
        : [
            'In October 2026 we finished the downstairs of a house in the BlackHorse Ranch South neighborhood of Cypress.',
            'The old flooring came out. The rooms were prepped and contained, with air movers set out, and self-leveling compound was poured to flatten the slab.',
            'Wood-look luxury vinyl plank went into the dining room and the living room. The stairs got new treads in the same wood-look finish. The kitchen was finished with shaker-style cabinets, quartz countertops, a backsplash, and an undermount stainless sink.',
            closer,
          ],
      links: withoutSelf(
        [
          projectHref(projectSlug, locale),
          hubHref('kitchen-remodeling', locale),
          cityHref('kitchen-remodeling', area, locale),
          hubHref('vinyl-flooring', locale),
          cityHref('vinyl-flooring', area, locale),
          hubHref('countertops', locale),
          cityHref('countertops', area, locale),
          hubHref('backsplash', locale),
          cityHref('backsplash', area, locale),
        ],
        area,
        service,
        locale,
      ),
    };
  }

  let projectSlug = 'wood-look-flooring-katy';
  let paragraphs: string[];
  let images: Img[];
  let links: CityLink[];

  if (service === 'bathroom-remodeling') {
    projectSlug = 'katy-marble-bathroom';
    paragraphs = es
      ? [
          'En febrero de 2025 terminamos un baño en Katy con una regadera de vidrio sin marco y una tina de hidromasaje en esquina.',
          'Loseta grande con aspecto de mármol, blanca y gris, cubre los muros de la regadera. El cancel tiene una regadera de lluvia y una de mano. Dos nichos empotrados llevan fondo de mosaico de piedras y de hexágono. El piso de la regadera es mosaico de piedras con un drenaje cuadrado, y hay una banca integrada. Unos bloques de vidrio dan luz al cuarto.',
          'La tina de hidromasaje en esquina queda sobre una base con aspecto de mármol, con un faldón de loseta al frente.',
          closer,
        ]
      : [
          'In February 2025 we finished a bathroom in Katy with a frameless glass walk-in shower and a corner jetted tub.',
          'Large-format white and gray marble-look tile covers the shower walls. The enclosure has a rain shower head and a handheld. Two recessed niches have pebble and hex mosaic backs. The shower floor is pebble mosaic with a square drain, and a built-in bench sits in the shower. Glass-block windows light the room.',
          'The corner jetted tub sits on a marble-look deck, with a tiled apron on the front.',
          closer,
        ];
    images = photos(projectSlug, [
      '/images/projects/katy-bathroom/katy-marble-bathroom-02.jpg',
      '/images/projects/katy-bathroom/katy-marble-bathroom-05.jpg',
    ]);
    links = withoutSelf(
      [
        projectHref(projectSlug, locale),
        hubHref('bathroom-remodeling', locale),
        cityHref('bathroom-remodeling', area, locale),
      ],
      area,
      service,
      locale,
    );
  } else if (service === 'patios-decks') {
    projectSlug = 'katy-composite-deck';
    paragraphs = es
      ? [
          'En octubre de 2024 construimos un deck de composite gris-café en Katy.',
          'Es una plataforma baja a lo largo de la parte de atrás de la casa, con fascia del mismo material, escalones integrados y una tina de hidromasaje blanca en un extremo. Hay roca roja en la base, y árboles y una cerca negra a lo largo del patio.',
          closer,
        ]
      : [
          'In October 2024 we built a gray-brown composite deck in Katy.',
          'It is a low platform along the back of the house, with matching fascia, built-in steps, and a white hot tub at one end. Red rock sits at the base, and trees and a black fence run along the yard.',
          closer,
        ];
    images = photos(projectSlug, [
      '/images/projects/katy-deck/katy-composite-deck-01.jpg',
      '/images/projects/katy-deck/katy-composite-deck-06.jpg',
    ]);
    links = withoutSelf(
      [
        projectHref(projectSlug, locale),
        hubHref('patios-decks', locale),
        cityHref('patios-decks', area, locale),
        hubHref('kitchen-remodeling', locale),
      ],
      area,
      service,
      locale,
    );
  } else if (service === 'carpentry') {
    projectSlug = 'custom-walk-in-closet-katy';
    paragraphs = es
      ? [
          'En 2026 hicimos un clóset vestidor a medida en una casa de Katy.',
          'Los muebles empotrados en acabado espresso recorren el cuarto, contra muros blancos y un piso claro de tablón ancho. Un módulo de colgado doble tiene un tubo corto arriba de un tubo más largo, con un entrepaño en medio, y un elevador de ropa arriba de ese módulo.',
          'Un tocador empotrado tiene doce cajones en dos columnas, con frentes de tablero remetido y jaladeras de barra en níquel cepillado. Los cajones de abajo son un poco más altos. Un torreón de zapatos va del piso al techo en un nicho angosto, y un espacio de colgado en la esquina usa el muro que queda.',
          closer,
        ]
      : [
          'In 2026 we built a custom walk-in closet in a home in Katy.',
          'Espresso-finish built-ins wrap the room, against white walls and light wide-plank floors. A double-hanging bay has a shorter rod above a longer rod, with a mid-shelf between them, and a pull-down wardrobe lift above that bay.',
          'A built-in dresser has twelve drawers in two columns, with recessed panel fronts and brushed nickel bar pulls. The lowest drawers are slightly taller. Floor-to-ceiling shoe shelving fills a narrow bay, and a corner hanging space with a rod and hooks uses the remaining wall.',
          closer,
        ];
    images = photos(projectSlug, [
      '/images/projects/katy-closet/katy-custom-walk-in-closet-hanging-rods.webp',
      '/images/projects/katy-closet/katy-custom-walk-in-closet-dresser.webp',
    ]);
    links = withoutSelf(
      [
        projectHref(projectSlug, locale),
        hubHref('carpentry', locale),
        cityHref('carpentry', area, locale),
      ],
      area,
      service,
      locale,
    );
  } else if (
    service === 'roofing' ||
    service === 'roof-replacement' ||
    service === 'roofing-emergency-tarp-repair'
  ) {
    projectSlug = 'stone-home-re-roof-katy';
    const tarp = service === 'roofing-emergency-tarp-repair';
    paragraphs = es
      ? [
          'En 2025 el equipo terminó un cambio completo de techo en una casa de piedra de dos pisos en Katy. Quitaron el techo viejo hasta la madera y pusieron tejas arquitectónicas cafés.',
          ...(tarp
            ? [
                'Ese trabajo publicado es un cambio de techo, no una lona de emergencia. Si un techo en Katy está abierto al clima, llame al (713) 909-0034.',
              ]
            : []),
          closer,
        ]
      : [
          'In 2025 the crew finished a full re-roof on a two-story stone home in Katy. They tore the old roof off down to the decking and installed new brown architectural shingles.',
          ...(tarp
            ? [
                'That published job is a re-roof, not an emergency tarp. If a roof in Katy is open to the weather, call (713) 909-0034.',
              ]
            : []),
          closer,
        ];
    images = photos(projectSlug, [
      '/images/projects/stone-home-re-roof-katy/trailer-stone-home.webp',
      '/images/projects/stone-home-re-roof-katy/brown-shingles-pergola.webp',
    ]);
    links = withoutSelf(
      [
        projectHref(projectSlug, locale),
        hubHref('roofing', locale),
        hubHref('roof-replacement', locale),
        cityHref('roofing', area, locale),
        cityHref('roof-replacement', area, locale),
        hubHref('kitchen-remodeling', locale),
        cityHref('bathroom-remodeling', area, locale),
      ],
      area,
      service,
      locale,
    );
  } else {
    paragraphs = es
      ? [
          'En 2026 instalamos pisos con aspecto de madera en una casa de Katy.',
          'Los pisos recorren la sala, la cocina, el comedor y las recámaras, con un cambio limpio en cada puerta.',
          closer,
        ]
      : [
          'In 2026 we installed wood-look floors in a home in Katy.',
          'The floors run through the living room, the kitchen, the dining area, and the bedrooms, with a clean transition at every doorway.',
          closer,
        ];
    images = photos(projectSlug, [
      '/images/projects/wood-look-flooring-katy/katy-wood-look-flooring-2.jpg',
      '/images/projects/wood-look-flooring-katy/katy-wood-look-flooring-3.jpg',
    ]);
    links = withoutSelf(
      [
        projectHref(projectSlug, locale),
        hubHref('wood-flooring', locale),
        hubHref('vinyl-flooring', locale),
        hubHref('laminate-flooring', locale),
        cityHref('wood-flooring', area, locale),
        cityHref('kitchen-remodeling', area, locale),
      ],
      area,
      service,
      locale,
    );
  }

  return {
    heading,
    projectSlug,
    projectHref: projectHref(projectSlug, locale).href,
    images,
    paragraphs,
    links,
  };
}

const extraBanned = [
  /281[-.\s]?748[-.\s]?0227/,
  /free estimate/i,
  /estimado gratis/i,
  /\bInc\./,
  /\bmold\b/i,
  /\bmoho\b/i,
  /percent of (the |your )?settlement/i,
  /porcentaje del (acuerdo|arreglo|reclamo)/i,
  /better than/i,
  /unlike other/i,
  /a diferencia de otras/i,
  /woodrow/i,
  /\bjobs in\b/i,
  /\bprojects in\b/i,
];

function guideHrefOk(href: string) {
  if (href === '/restoration' || href === '/es/restoration') return true;
  const slug = href.replace(/^\/es\//, '').replace(/^\//, '');
  return Boolean(getService(slug));
}

function review(extra: CityPageExtra, area: AreaProfile, service: string, locale: 'en' | 'es') {
  const errors: string[] = [];
  const label = `${locale}/${service}/${area.slug}`;
  const expected = area.priority ? 5 : 4;
  if (extra.faqs.length !== expected) errors.push(`${label} faqs ${extra.faqs.length}`);
  const questions = extra.faqs.map((faq) => faq.q);
  if (new Set(questions).size !== questions.length) errors.push(`${label} duplicate question`);
  const visible = [
    ...extra.faqs.flatMap((faq) => [faq.q, faq.a]),
    extra.story?.heading ?? '',
    ...(extra.story?.paragraphs ?? []),
    ...(extra.story?.links.map((link) => link.label) ?? []),
    ...(extra.story?.images.map((image) => image.alt) ?? []),
    ...extra.guideLinks.map((link) => link.label),
    ...extra.cityServiceLinks.map((link) => link.label),
  ].join('\n');
  for (const pattern of extraBanned) {
    if (pattern.test(visible)) errors.push(`${label} banned ${pattern}`);
  }
  try {
    assertCopyAllowed(locale === 'es' ? `es/${label}` : label, visible);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }
  const office =
    locale === 'es'
      ? 'nuestra oficina en el oeste de Houston'
      : 'our office in west Houston';
  const hours =
    locale === 'es' ? 'de lunes a sábado, de 8 AM a 6 PM' : 'Monday through Saturday, 8 AM to 6 PM';
  if (!visible.includes(office)) errors.push(`${label} missing office`);
  if (!visible.includes('(713) 909-0034')) errors.push(`${label} missing phone`);
  if (!visible.includes(hours)) errors.push(`${label} missing hours`);
  if (!visible.includes('1993')) errors.push(`${label} missing 1993`);
  const self =
    locale === 'es'
      ? `/es/${localLandingSlug(service, area.slug)}`
      : `/${localLandingSlug(service, area.slug)}`;
  if (extra.cityServiceLinks.some((link) => link.href === self)) errors.push(`${label} self link`);
  if (extra.story?.links.some((link) => link.href === self)) errors.push(`${label} story self link`);
  if (extra.cityServiceLinks.length !== cityServiceOrder.length - 1) {
    errors.push(`${label} city link count ${extra.cityServiceLinks.length}`);
  }
  if (new Set(extra.cityServiceLinks.map((link) => link.href)).size !== extra.cityServiceLinks.length) {
    errors.push(`${label} duplicate city link`);
  }
  for (const link of [...extra.cityServiceLinks, ...extra.guideLinks, ...(extra.story?.links ?? [])]) {
    if (!link.href.startsWith('/')) errors.push(`${label} bad href ${link.href}`);
    if (!link.label.trim()) errors.push(`${label} empty label`);
    if (locale === 'es' && !link.href.startsWith('/es/')) errors.push(`${label} es href ${link.href}`);
    if (locale === 'en' && link.href.startsWith('/es/')) errors.push(`${label} en href ${link.href}`);
    if (/woodrow/i.test(link.label)) errors.push(`${label} customer name in ${link.label}`);
  }
  for (const link of extra.cityServiceLinks) {
    const slug = link.href.replace(/^\/es\//, '').replace(/^\//, '');
    const parsed = parseLocalLandingSlug(slug);
    if (!parsed || parsed.areaSlug !== area.slug || !isCityIndexedService(parsed.serviceSlug)) {
      errors.push(`${label} bad city href ${link.href}`);
    }
    if (locale === 'es' && parsed && !isSpanishCityArea(parsed.areaSlug)) {
      errors.push(`${label} no Spanish city ${link.href}`);
    }
  }
  for (const link of extra.guideLinks) {
    if (!guideHrefOk(link.href)) errors.push(`${label} bad guide ${link.href}`);
  }
  for (const link of extra.story?.links ?? []) {
    if (link.href.includes('/projects/')) {
      const slug = link.href.split('/').pop() ?? '';
      if (!getProject(slug)) errors.push(`${label} missing project ${link.href}`);
      if (
        link.href.startsWith('/es/') &&
        !(spanishProjectSlugs as readonly string[]).includes(slug)
      ) {
        errors.push(`${label} project has no Spanish page ${slug}`);
      }
      continue;
    }
    const bare = link.href.replace(/^\/es\//, '').replace(/^\//, '');
    if (!guideHrefOk(link.href) && !parseLocalLandingSlug(bare)) {
      errors.push(`${label} bad story link ${link.href}`);
    }
  }
  if (extra.story) {
    if (!storyCities.has(area.slug)) errors.push(`${label} unexpected story`);
    const project = getProject(extra.story.projectSlug);
    if (!project?.story) errors.push(`${label} story project ${extra.story.projectSlug}`);
    else {
      const srcs = new Set([project.cover.src, ...project.gallery.map((image) => image.src)]);
      for (const image of extra.story.images) {
        if (!srcs.has(image.src)) errors.push(`${label} photo not on project ${image.src}`);
      }
      if (extra.story.images.length !== 2) errors.push(`${label} photo count`);
    }
    const expectedHeading = locale === 'es' ? `Proyecto reciente en ${area.name}` : `Recent project in ${area.name}`;
    if (extra.story.heading !== expectedHeading) errors.push(`${label} heading ${extra.story.heading}`);
  } else if (storyCities.has(area.slug)) {
    errors.push(`${label} missing story`);
  }
  if (errors.length) throw new Error(errors.join('\n'));
}

export function cityPageExtra(
  areaSlug: string,
  serviceSlug: string,
  locale: 'en' | 'es',
): CityPageExtra {
  const area = getAreaProfile(areaSlug);
  if (!area) throw new Error(`Missing area ${areaSlug}`);
  if (!isCityIndexedService(serviceSlug)) throw new Error(`Not a city service ${serviceSlug}`);
  const extra: CityPageExtra = {
    faqs: buildFaqs(area, serviceSlug, locale),
    guideLinks: guideLinks(locale),
    cityServiceLinks: cityServiceLinks(area, serviceSlug, locale),
    story: storyFor(area, serviceSlug, locale),
  };
  review(extra, area, serviceSlug, locale);
  return extra;
}

export function assertCityServiceOrder(slugs: Iterable<string>) {
  const fromSite = [...slugs].sort().join('|');
  const local = [...cityServiceOrder].sort().join('|');
  if (fromSite !== local) {
    throw new Error(`City service order does not match the catalog: ${local} vs ${fromSite}`);
  }
}

assertCityServiceOrder(cityIndexedServiceSlugs);

for (const slug of cityServiceOrder) {
  if (!serviceFaqs[slug]) throw new Error(`Missing local FAQ pack for ${slug}`);
  if (!workEn[slug] || !workEs[slug]) throw new Error(`Missing work label for ${slug}`);
}
