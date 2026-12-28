import type { AreaHubExpansion, ExpandedHubSlug } from '@/lib/area-hubs/types';

type Block = {
  proof: string;
  fullRemodel: string;
  streetsHeading: string;
  streets: readonly string[];
  issuesHeading: string;
  issues: readonly string[];
  photoNote?: string;
  ctaTitle: string;
  ctaBody: string;
};

const enStreets = 'Streets, subdivisions, and ZIP codes we serve';
const enIssues = 'Common home issues here';
const esStreets = 'Calles, subdivisiones y códigos postales';
const esIssues = 'Problemas comunes de las casas aquí';

const en: Record<ExpandedHubSlug, Block> = {
  bellaire: {
    proof:
      'A Bellaire visit is one lot inside the city, not a west-side package. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Bellaire kitchen remodel, a Bellaire bathroom remodel, and Bellaire flooring, and the same company does Bellaire water damage restoration and the rebuild after the structure is dry. The remodel is planned first. Restoration is the call when water is already in the walls.',
    streetsHeading: enStreets,
    streets: [
      'This page is 77401, the Bellaire city limit on both sides of the West Loop. Bellaire Boulevard and Bissonnet are the long east-west streets. Chimney Rock, Newcastle, South Rice, and Avenue B are the north-south cuts people use to say which block they mean.',
      'The lots stay small from Evergreen and the streets north of Bellaire Boulevard down toward the bayou side. A ranch on one of those blocks and a later house built out to the setbacks are both 77401, and they are not the same plan.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Older Bellaire houses are often pier-and-beam, so a supply leak can travel under the floor and show up in a room that is not under the fitting. Rebuilds on the same streets are often slabs, and a sink that moves means cutting concrete.',
      'Brays Bayou is the drainage along the south side of the city. Some blocks have taken storm water. Blocks farther from the bayou did not all see the same water. A closed kitchen and a tight hall bath are the ordinary remodel, separate from a wet-wall call.',
    ],
    ctaTitle: 'Estimate the Bellaire room you mean',
    ctaBody:
      'Request an estimate for the Bellaire kitchen, bath, floors, or a wet wall, or call (713) 909-0034.',
  },
  memorial: {
    proof:
      'Memorial houses are large, and the visit is still one of them. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Memorial kitchen remodel, a Memorial bathroom remodel, and Memorial flooring on that long first floor. Memorial water damage restoration and the rebuild after drying are the same company when an attic heater or a supply line is the start. Remodeling leads. Restoration follows when water is the reason.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes on this page are 77079 and 77024, along Memorial Drive between the Energy Corridor and the Loop. Memorial Drive, San Felipe, Briar Forest, Gessner, and Voss are the roads people use to place the house.',
      '77079 is the west end: Nottingham, Westchester, Memorial Bend, Walnut Bend, Wilchester, and the streets around Memorial City. 77024 is closer in, including Frostwood and the Memorial Drive blocks toward Voss. Bunker Hill, Piney Point, and Hunters Creek are separate cities beside this map, and they permit their own addresses.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Most of these houses are two-story slabs, and later ones are often post-tension. A shower that stays on its drain does not cut the concrete. A shower that moves has to wait on the cables. Attic water heaters are common, and the stain on a ceiling can sit off to the side of the tank because the water ran along a rafter.',
      'Oaks shade the roofs and drop limbs into valleys. Low ground along Buffalo Bayou has taken water when the bayou rose. Higher pads on the same street did not all see it. The ordinary remodel is a long kitchen and a large primary bath, not a one-room swap.',
    ],
    ctaTitle: 'Estimate the Memorial rooms together',
    ctaBody:
      'Request an estimate for the Memorial kitchen, primary bath, or floors, or call (713) 909-0034 if a ceiling is already wet.',
  },
  'cinco-ranch': {
    proof:
      'Cinco Ranch is closer to our west Houston office than old-town Katy, and the section still matters. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Cinco Ranch kitchen remodel, a Cinco Ranch bathroom remodel, and Cinco Ranch flooring through the open first floor. Cinco Ranch water damage restoration and the rebuild after the readings drop are the same company. The open kitchen is the usual remodel. A wet ceiling under an upstairs bath is the restoration start.',
    streetsHeading: enStreets,
    streets: [
      'This page uses 77450 and 77494. Cinco Ranch Boulevard, Fry Road, Westheimer Parkway, Spring Green, and Peek Road are the ways around the sections. The community sits mostly in Fort Bend County, with a portion in Harris County.',
      'North Lake and the earlier streets are not the same slab era as the later sections toward the Grand Parkway. Association rules watch roof color, paint, and fences. A kitchen inside the house is usually outside that review. The permit still follows the county on the address.',
    ],
    issuesHeading: enIssues,
    issues: [
      'These are two-story production houses with the kitchen already open to the family room. Later slabs are often post-tension, so a new shower location waits on the cables. A shower that keeps the drain does not.',
      'The first floor was often carpet in the family room and a different surface in the kitchen. That joint is the flooring job. Detention ponds take ordinary rain and do not describe what one lot has seen. An upstairs supply leak shows on the ceiling below and is a different visit from water that came in from outside.',
    ],
    ctaTitle: 'Estimate the Cinco Ranch first floor',
    ctaBody:
      'Request an estimate for the open kitchen, the primary bath, or the floors, or call (713) 909-0034.',
  },
  'the-heights': {
    proof:
      'A Heights bungalow and the new house next door are different buildings. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for The Heights kitchen remodel, The Heights bathroom remodel, and The Heights flooring, including wood over a crawl space. The Heights water damage restoration and the rebuild after the joists are dry are the same company. Remodeling is first. Restoration is the start when the plaster is already wet.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77008 and 77009. 19th Street, Yale, Heights Boulevard, Studewood, White Oak, and Shepherd are the names people use. 77008 is the Houston Heights side. 77009 reaches Woodland Heights and the blocks toward the bayou.',
      'Norhill, the Brooke Smith streets, and the bungalow blocks off Heights Boulevard are not the infill on a scraped lot. Some designated blocks have a historic-district review for what the street sees. A kitchen inside the house is usually outside that review. There is often no driveway, so a delivery uses the curb.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Bungalows sit on pier-and-beam. Corners are often out of square, and a drain can sometimes move from the crawl space. A newer two-story house on the next lot is often a slab, and that drain does not move the same way.',
      'White Oak Bayou is the nearby drainage. Low ground closer to it has taken storm water. A supply line in an old wall is the more ordinary wet call, and it can travel under the floor before it stains the plaster. The study, the one full bath, and the porch are separate scopes.',
    ],
    ctaTitle: 'Estimate the Heights house, not the block',
    ctaBody:
      'Request an estimate for the bungalow kitchen, the bath, or the floors, or call (713) 909-0034.',
  },
  'spring-branch': {
    proof:
      'Spring Branch is a ranch on one block and a townhome on the next. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Spring Branch kitchen remodel, a Spring Branch bathroom remodel, and Spring Branch flooring on these slabs. Spring Branch water damage restoration and the rebuild after the slab edge is dry are the same company. The ranch kitchen is the usual remodel. A leak that crossed a hallway is the restoration start.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77043, 77055, 77080, and 77092, inside Houston along Long Point. Long Point, Hammerly, Kempwood, Wirt, Blalock, and Gessner are the drives. Hillendahl, Campbell, and Spring Branch Drive fill in the blocks between them.',
      'Spring Shadows, Shadow Oaks, and the ranch streets north of Long Point are not the townhome rows closer to the Loop. There is no single Spring Branch association. A few subdivisions have deed restrictions that matter for the exterior. The permit, when the work needs one, is a City of Houston permit.',
    ],
    issuesHeading: enIssues,
    issues: [
      'The common house is a one-story ranch on a slab from the 1960s or 1970s, with a closed kitchen and a patio door on the back wall. Townhomes share a wall and a stack. An island that fits the ranch can block the only path in the townhome.',
      'Flat streets and clay soil pond in a hard rain. A supply leak under the slab shows at the base of the drywall and can cross a hallway before the far bedroom is noticed. That is a different visit from water that came in from the yard.',
    ],
    photoNote:
      'Photographs of a composite deck, kitchen counters, a cooktop, living-room beams, a bath vanity, and a wood floor are on the [Memorial page](/memorial-tx). Those pictures are Memorial. They are not Spring Branch jobs.',
    ctaTitle: 'Estimate the Spring Branch building you have',
    ctaBody:
      'Request an estimate for the ranch or the townhome, or call (713) 909-0034 if the slab is already wet.',
  },
  'sugar-land': {
    proof:
      'Sugar Land is several housing eras inside one city, and the section is the first question. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Sugar Land kitchen remodel, a Sugar Land bathroom remodel, and Sugar Land flooring. Sugar Land water damage restoration and the rebuild after drying are the same company, not a handoff to someone else. The open two-story kitchen is the remodel we plan first. A ceiling stain under an upstairs bath is the restoration that comes second.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77479, 77478, and 77498. Highway 6, US-59, University Boulevard, Williams Trace, and Sweetwater Boulevard are the landmarks drivers use. Sugar Land Town Square, the Imperial site, Smart Financial Centre, and Constellation Field sit in this city, and none of them is a floor plan.',
      '77478 is the older side: Sugar Creek and Commonwealth, houses from the 1960s and 1970s on conventional slabs, often still a more separated kitchen than the later sections. 77479 is First Colony and New Territory, master-planned streets from the 1980s through the 2000s, with the kitchen already open to the family room. 77498 reaches Telfair and the newer University Boulevard blocks, where the slabs are often post-tension.',
      'Oyster Creek threads the city, and the Brazos is the western geography. A street in Sugar Creek does not sit at the same elevation as a later pad in Telfair. We ask what this lot has seen. We do not treat Town Square, First Colony, and Telfair as one house.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Sugar Creek kitchens were built earlier and are more likely to still have a wall worth talking about. First Colony and New Territory were drawn open, so the remodel is the island, the long cabinet run, the light, and the floor that has to cross into the family room. Telfair primary baths are large, and a shower that moves waits on the cables in the slab.',
      'Hall baths in all three eras are smaller than the primary bath and are not included just because the primary bath is. Association rules in the planned sections watch paint, fences, and roofs. An interior kitchen is usually outside that review. Sugar Land issues its own permits.',
      'A supply leak upstairs shows on the ceiling below. Low ground nearer Oyster Creek has taken storm water on some streets and not on others. We do not publish a Sugar Land job list from these names. The visit is the address.',
    ],
    photoNote:
      'The nearest published photographs are on the [Cinco Ranch page](/cinco-ranch-tx), vinyl plank rooms and stairs in progress, and on the [Katy page](/katy-tx), kitchens, a marble tub, and a wood-look floor. Those are not Sugar Land projects.',
    ctaTitle: 'Estimate the Sugar Land section you live in',
    ctaBody:
      'Request an estimate for a Sugar Creek, First Colony, or Telfair house, or call (713) 909-0034.',
  },
  'west-university': {
    proof:
      'West University Place permits its own work, and the cottage is not the tall house next door. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a West University kitchen remodel, a West University bathroom remodel, and West University flooring in a compact plan. West University water damage restoration and the rebuild after the crawl space or the slab is dry are the same company. The remodel comes first. Restoration is the start when the plaster or the baseboard is already wet.',
    streetsHeading: enStreets,
    streets: [
      'This page is 77005, the city of West University Place. University Boulevard, Rice Boulevard, Bissonnet, Buffalo Speedway, Edloe, and Kirby are the edges and the crossings. Wakeforest, Arnold, and Cason are the kind of interior streets where the lots stay short.',
      'Rice Village is the shopping streets at the north side, and Bellaire is the city to the west. Southside Place is a separate city tucked at the edge. A cottage on a pier-and-beam block and a later house built to the setbacks can share a fence and still need two scopes.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Older walls are often plaster, and a thick patch that shows its rectangle is not the goal. The kitchen in a cottage is small and often out of square. The later house is taller, with a stair that takes part of the first floor, and the kitchen is open without being wide.',
      'Brays Bayou is the drainage corridor. Low ground nearer it has taken storm water. A leak under a cottage runs along joists. A leak in a slab house shows at the baseboard. Streets are tight, so the dumpster and the stone delivery are planned for the short drive that is actually there.',
    ],
    photoNote:
      'Photographs of demolition, drying, framing, cabinets, a laundry, and a hall are on the [Bellaire page](/bellaire-tx). A home office is on the [River Oaks page](/river-oaks-tx). Neither set is a West University job.',
    ctaTitle: 'Estimate the West U cottage or the tall house',
    ctaBody:
      'Request an estimate for the kitchen, the bath, or the floors on this lot, or call (713) 909-0034.',
  },
  'river-oaks': {
    proof:
      'River Oaks work is the rooms that touch, not a curb guess. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a River Oaks kitchen remodel, a River Oaks bathroom remodel, and River Oaks flooring through the public rooms. River Oaks water damage restoration and the rebuild of the finishes you hire after drying are the same company. Remodeling leads. Restoration is second when a bath wing has already wet the ceiling below.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77019 and 77027. River Oaks Boulevard, Kirby Drive, San Felipe, Westheimer, Inwood, and Lazy Lane are the names on this map. Del Monte and the interior drives off River Oaks Boulevard are houses, not a shopping street.',
      'The neighborhood is inside Houston. Some properties have a deed restriction or a property-owner review for what the street sees. A kitchen inside the house is usually outside that review. A landscaped drive is not a promise that a stone slab can be staged the way a suburban driveway can.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Older estate houses may stand on piers. Later wings may be slab, including an addition that left a step a rug used to hide. Millwork at the openings is measured if you want it kept. A long cabinet run and a formal dining room are planned together.',
      'Buffalo Bayou is nearby. Low ground along it has taken water when the bayou rose. A supply leak in a bath wing can stain a ceiling and a closet that looked fine from the hall. Those are mapped before any paneling goes back.',
    ],
    ctaTitle: 'Estimate the River Oaks rooms that touch',
    ctaBody:
      'Request an estimate for the kitchen, the bath wing, or the floors, or call (713) 909-0034.',
  },
  'energy-corridor': {
    proof:
      'Say whether the Energy Corridor address is a house or a townhome before anyone draws an island. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for an Energy Corridor kitchen remodel, an Energy Corridor bathroom remodel, and Energy Corridor flooring. Energy Corridor water damage restoration and the rebuild after drying are the same company. The house and the townhome are both on this page, and the remodel is planned first. Restoration is the start when the bayou side or a supply line is why you called.',
    streetsHeading: enStreets,
    streets: [
      'This page is 77077, along Interstate 10 from Eldridge toward Highway 6. Eldridge Parkway, Dairy Ashford, Park Row, Enclave Parkway, and Briar Forest are the crossings. Memorial Drive is the south edge of the district, not the Memorial streets farther south.',
      'The Enclave and the townhome rows along Eldridge sit between office parks. A 1970s single-family slab and a later townhome with a shared stack are both in this ZIP code. Many townhome communities review exterior color and fences. A kitchen inside is usually outside that review. The permit is a City of Houston permit when the work needs one.',
    ],
    issuesHeading: enIssues,
    issues: [
      'House kitchens from the 1960s and 1970s were often updated once, so the cabinets, the tile, and the floor can be three decades. Townhome kitchens are short, and an island often does not fit. Stone has to be carried in, which changes the seam plan.',
      'Terry Hershey Park and Buffalo Bayou run through the district. Low ground along the bayou has taken storm water, including when the upstream reservoirs released. Higher pads did not all see the same water. A stack leak in a townhome stops at the unit we were asked to open.',
    ],
    photoNote:
      'The nearest finished photographs are on the [Memorial page](/memorial-tx): a composite deck, a pergola at night, kitchen counters, a cooktop, beams, a bath vanity, and a wood floor. They stay Memorial photographs.',
    ctaTitle: 'Estimate the corridor house or the townhome',
    ctaBody:
      'Request an estimate and say which building it is, or call (713) 909-0034.',
  },
  katy: {
    proof:
      'Katy covers three counties and more than one slab era. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Katy kitchen remodel, a Katy bathroom remodel, and Katy flooring. Katy water damage restoration and the rebuild after the ceiling below is dry are the same company. Older Katy and a Grand Parkway section are both here, and the remodel is planned first. Restoration is second when the call is a leak.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77494, 77493, and 77450, across Harris, Fort Bend, and Waller counties. Interstate 10, the Grand Parkway, Mason Road, Fry Road, and Pin Oak are the long drives. Old-town Katy near the railroad is not a Cinco Ranch section, and Cinco Ranch has its own page.',
      '77493 reaches the north side and older subdivisions such as Memorial Parkway and Nottingham Country. 77494 is the south and west growth, including Cross Creek Ranch, Seven Meadows, and Firethorne. 77450 sits between them. Inside the City of Katy, the city permits the work. Outside it, the county on the deed does.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Newer slabs are often post-tension, so a moved shower waits on the cables. Older Katy slabs may not have cables and can still be out of flat. Open kitchens already hold the first floor. An older house nearer the railroad may still have a separated kitchen.',
      'Creek-side lots can hold storm water. Many streets only pond in a hard rain. On two stories a supply leak shows on the ceiling under the failure. Driveways usually take a dumpster, which does not make the corners square.',
    ],
    ctaTitle: 'Estimate the Katy house, then the county',
    ctaBody:
      'Request an estimate with the address so we know the city or the county, or call (713) 909-0034.',
  },
  'the-woodlands': {
    proof:
      'The Woodlands is villages and counties, not a city hall. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for The Woodlands kitchen remodel, The Woodlands bathroom remodel, and The Woodlands flooring on the open first floor. The Woodlands water damage restoration and the rebuild after drying are the same company. The kitchen you already live in is the remodel we plan first. A wet ceiling under a bath is the restoration.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77380, 77381, and 77382. Grogan’s Mill, Panther Creek, and the streets off Research Forest sit in the earlier villages. Cochran’s Crossing, Indian Springs, Alden Bridge, Sterling Ridge, and Creekside Park are later villages with their own streets and their own slab eras.',
      'The Woodlands Mall and the Waterway are landmarks, not floor plans. The community is mostly Montgomery County, with a southern portion in Harris County. Village rules watch exterior color, roofs, and fences. A kitchen inside the house is usually outside that review. The permit is the county on the address.',
    ],
    issuesHeading: enIssues,
    issues: [
      'Kitchens were built open to the family room. Earlier villages and a later Sterling Ridge house do not share the same cabinet height or the same slab. Newer slabs are often post-tension. A sink that stays does not need a cable check. A sink that moves to the island does.',
      'Pines drop limbs on roofs and hold shade on the north walls. Panther Branch and Spring Creek touch parts of the community. A supply leak and creek water are different jobs. The photographs on this page are stairs, showers, a vanity, and floors, and they are not a stand-in for every village.',
    ],
    ctaTitle: 'Estimate the Woodlands village you are in',
    ctaBody:
      'Request an estimate and name the village, or call (713) 909-0034.',
  },
  pearland: {
    proof:
      'Pearland’s older Broadway streets and Shadow Creek Ranch are not one remodel. Family-owned in Houston since 1993. 4.8 stars from 91 Google reviews.',
    fullRemodel:
      'Elite Restorations is one company for a Pearland kitchen remodel, a Pearland bathroom remodel, and Pearland flooring. Pearland water damage restoration and the rebuild after the ceiling or the slab edge is dry are the same company. We plan the remodel first. Restoration is second, and only for the house that is actually wet. We do not invent a finished Pearland project from a neighboring city’s photographs.',
    streetsHeading: enStreets,
    streets: [
      'The ZIP codes are 77581, 77584, and 77588. Broadway and FM 518, Highway 288, Cullen Boulevard, McHard Road, and Beltway 8 are how you place the house. Pearland Town Center sits at 288 and 518. Independence Park and Clear Creek are landmarks, not a scope of work.',
      '77581 is the older Pearland side along Broadway: mid-century and later ranch streets, Southdown among them, with kitchens that are more often still separated. 77584 is the west and southwest growth, Silverlake from the 1990s and Shadow Creek Ranch from the 2000s, open first floors on slabs that are often post-tension in the later sections. 77588 is the east side of 288, toward Friendswood, a mix of older lots and newer streets.',
      'The city is mainly in Brazoria County, with parts in Harris County and Fort Bend County. Pearland issues its own permits. Some planned sections review exterior color and fences. An interior kitchen is usually outside that review. The drive from our office in west Houston is the longer one, on the south freeways.',
    ],
    issuesHeading: enIssues,
    issues: [
      'An older Broadway kitchen may still have a wall to discuss. A Shadow Creek or Silverlake kitchen was built open, so the work is the island, the cabinets, and the floor that has to leave the carpet line behind. Primary baths in the newer sections are large. A shower that keeps its drain avoids a cut in a post-tension slab.',
      'Clear Creek is the drainage corridor. Low ground nearer the creek has taken storm water. Blocks farther from the creek did not all see the same water. A two-story leak starts upstairs and stains the ceiling below. A one-story slab leak shows at the baseboard. Neither story is a job we are claiming from a photo on another city’s page.',
      'Hall baths and the powder room are separate from the primary bath. Stairs are separate from a first-floor floor. We measure the era in front of us, Broadway or Shadow Creek, and we write that era into the estimate.',
    ],
    photoNote:
      'Published photographs of vinyl plank rooms and stairs are on the [Cinco Ranch page](/cinco-ranch-tx). Kitchens, a marble tub, and a wood-look floor are on the [Katy page](/katy-tx). They are the closest pages with pictures. They are not Pearland work.',
    ctaTitle: 'Estimate the Pearland era on your street',
    ctaBody:
      'Request an estimate for a Broadway, Silverlake, or Shadow Creek house, or call (713) 909-0034.',
  },
};

const es: Record<ExpandedHubSlug, Block> = {
  bellaire: {
    proof:
      'Una visita en Bellaire es un lote dentro de la ciudad, no un paquete del oeste. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Bellaire, la remodelación de baño en Bellaire y los pisos en Bellaire, y la misma empresa hace la restauración por daño de agua en Bellaire y la reconstrucción cuando la estructura ya está seca. La remodelación se planea primero. La restauración es la llamada cuando el agua ya está en los muros.',
    streetsHeading: esStreets,
    streets: [
      'Esta página es 77401, el límite de la ciudad de Bellaire a ambos lados del West Loop. Bellaire Boulevard y Bissonnet son las calles largas de este a oeste. Chimney Rock, Newcastle, South Rice y Avenue B son los cortes norte-sur con los que la gente dice en qué cuadra está.',
      'Los lotes siguen cortos desde Evergreen y las calles al norte de Bellaire Boulevard hasta el lado del bayou. Un rancho en una de esas cuadras y una casa posterior construida hasta los retiros son 77401, y no son el mismo plano.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las casas viejas de Bellaire suelen estar sobre pilares y vigas, así que una fuga de suministro puede viajar bajo el piso y aparecer en un cuarto que no está bajo la conexión. Las reconstrucciones de las mismas calles suelen ser losa, y un fregadero que se mueve es cortar concreto.',
      'Brays Bayou es el drenaje del lado sur de la ciudad. Unas cuadras han recibido agua de tormenta. Las cuadras más lejos del bayou no todas vieron la misma agua. Una cocina cerrada y un baño de pasillo estrecho son la remodelación ordinaria, aparte de una llamada con el muro ya mojado.',
    ],
    ctaTitle: 'Pida el estimado del cuarto de Bellaire',
    ctaBody:
      'Solicite un presupuesto de la cocina, el baño, los pisos o un muro mojado en Bellaire, o llame al (713) 909-0034.',
  },
  memorial: {
    proof:
      'Las casas de Memorial son grandes, y la visita sigue siendo una de ellas. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Memorial, la remodelación de baño en Memorial y los pisos en Memorial en esa planta baja larga. La restauración por daño de agua en Memorial y la reconstrucción después del secado son la misma empresa cuando el inicio es un calentador de ático o una línea de suministro. La remodelación va primero. La restauración sigue cuando el agua es la razón.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos de esta página son 77079 y 77024, sobre Memorial Drive entre el Energy Corridor y el Loop. Memorial Drive, San Felipe, Briar Forest, Gessner y Voss son los caminos con los que se ubica la casa.',
      '77079 es el extremo oeste: Nottingham, Westchester, Memorial Bend, Walnut Bend, Wilchester y las calles alrededor de Memorial City. 77024 queda más adentro, incluido Frostwood y las cuadras de Memorial Drive hacia Voss. Bunker Hill, Piney Point y Hunters Creek son ciudades aparte, al lado, y permiten sus propias direcciones.',
    ],
    issuesHeading: esIssues,
    issues: [
      'La mayoría de estas casas son de dos pisos sobre losa, y las posteriores a menudo son postensadas. Una regadera que se queda en su drenaje no corta el concreto. Una que se mueve tiene que esperar a los cables. Los calentadores de ático son comunes, y la mancha del techo puede quedar corrida respecto al tanque porque el agua corrió por un cabio.',
      'Los encinos dan sombra a los techos y tiran ramas a los valles. El terreno bajo junto a Buffalo Bayou ha recibido agua cuando el bayou subió. Los lotes más altos de la misma calle no todos la vieron. La remodelación ordinaria es una cocina larga y un baño principal grande, no un cambio de un solo cuarto.',
    ],
    ctaTitle: 'Estime juntos los cuartos de Memorial',
    ctaBody:
      'Solicite un presupuesto de la cocina, el baño principal o los pisos de Memorial, o llame al (713) 909-0034 si un techo ya está mojado.',
  },
  'cinco-ranch': {
    proof:
      'Cinco Ranch queda más cerca de la oficina del oeste que el Katy viejo, y la sección igual importa. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Cinco Ranch, la remodelación de baño en Cinco Ranch y los pisos en Cinco Ranch en la planta baja abierta. La restauración por daño de agua en Cinco Ranch y la reconstrucción cuando bajan las lecturas son la misma empresa. La cocina abierta es la remodelación habitual. Un techo mojado bajo un baño de arriba es el inicio de la restauración.',
    streetsHeading: esStreets,
    streets: [
      'Esta página usa 77450 y 77494. Cinco Ranch Boulevard, Fry Road, Westheimer Parkway, Spring Green y Peek Road son las vueltas entre secciones. La comunidad está sobre todo en el condado de Fort Bend, con una porción en Harris.',
      'North Lake y las calles anteriores no son la misma época de losa que las secciones posteriores hacia el Grand Parkway. Las reglas de la asociación miran el color del techo, la pintura y las cercas. Una cocina por dentro suele quedar fuera de esa revisión. El permiso sigue el condado de la dirección.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Son casas de producción de dos pisos, con la cocina ya abierta a la sala familiar. Las losas posteriores a menudo son postensadas, así que una regadera nueva espera a los cables. Una regadera que conserva el drenaje no.',
      'La planta baja a menudo tenía alfombra en la sala familiar y otra superficie en la cocina. Esa junta es el trabajo de pisos. Los estanques de detención toman la lluvia ordinaria y no describen lo que vio un lote. Una fuga de suministro de arriba se ve en el techo de abajo y es otra visita que el agua que entró de afuera.',
    ],
    ctaTitle: 'Estime la planta baja de Cinco Ranch',
    ctaBody:
      'Solicite un presupuesto de la cocina abierta, el baño principal o los pisos, o llame al (713) 909-0034.',
  },
  'the-heights': {
    proof:
      'Un bungalow de The Heights y la casa nueva de al lado son edificios distintos. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en The Heights, la remodelación de baño en The Heights y los pisos en The Heights, incluida la madera sobre un hueco. La restauración por daño de agua en The Heights y la reconstrucción cuando las vigas están secas son la misma empresa. La remodelación va primero. La restauración es el inicio cuando el yeso ya está mojado.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77008 y 77009. La 19th Street, Yale, Heights Boulevard, Studewood, White Oak y Shepherd son los nombres que la gente usa. 77008 es el lado de Houston Heights. 77009 llega a Woodland Heights y a las cuadras hacia el bayou.',
      'Norhill, las calles de Brooke Smith y las cuadras de bungalows fuera de Heights Boulevard no son el relleno de un lote raspado. Unas cuadras designadas tienen revisión de distrito histórico para lo que ve la calle. Una cocina por dentro suele quedar fuera de esa revisión. A menudo no hay entrada de auto, así que la entrega usa la banqueta.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Los bungalows están sobre pilares y vigas. Las esquinas a menudo están fuera de escuadra, y un drenaje a veces se mueve desde el hueco. Una casa nueva de dos pisos en el lote de al lado suele ser losa, y ese drenaje no se mueve igual.',
      'White Oak Bayou es el drenaje cercano. El terreno bajo más cerca ha recibido agua de tormenta. Una línea de suministro en un muro viejo es la llamada húmeda más ordinaria, y puede viajar bajo el piso antes de manchar el yeso. El estudio, el baño completo y el porche son alcances aparte.',
    ],
    ctaTitle: 'Estime la casa de The Heights, no la cuadra',
    ctaBody:
      'Solicite un presupuesto de la cocina del bungalow, el baño o los pisos, o llame al (713) 909-0034.',
  },
  'spring-branch': {
    proof:
      'Spring Branch es un rancho en una cuadra y un townhome en la siguiente. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Spring Branch, la remodelación de baño en Spring Branch y los pisos en Spring Branch sobre estas losas. La restauración por daño de agua en Spring Branch y la reconstrucción cuando el borde de la losa está seco son la misma empresa. La cocina del rancho es la remodelación habitual. Una fuga que cruzó un pasillo es el inicio de la restauración.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77043, 77055, 77080 y 77092, dentro de Houston a lo largo de Long Point. Long Point, Hammerly, Kempwood, Wirt, Blalock y Gessner son los recorridos. Hillendahl, Campbell y Spring Branch Drive completan las cuadras entre ellos.',
      'Spring Shadows, Shadow Oaks y las calles de ranchos al norte de Long Point no son las filas de townhomes más cerca del Loop. No hay una sola asociación de Spring Branch. Unas subdivisiones tienen restricciones de escritura que importan en el exterior. El permiso, cuando el trabajo lo necesita, es de la Ciudad de Houston.',
    ],
    issuesHeading: esIssues,
    issues: [
      'La casa común es un rancho de un piso sobre losa de los sesenta o setenta, con la cocina cerrada y una puerta de patio en el muro de atrás. Los townhomes comparten un muro y una bajante. Una isla que cabe en el rancho puede bloquear el único paso del townhome.',
      'Las calles planas y la arcilla se encharcan con lluvia fuerte. Una fuga de suministro bajo la losa se ve al pie del drywall y puede cruzar un pasillo antes de que se note la recámara del fondo. Eso es otra visita que el agua que entró desde el patio.',
    ],
    photoNote:
      'Las fotografías de un deck compuesto, cubiertas de cocina, una parrilla, vigas de sala, un lavabo y un piso de madera están en la [página de Memorial](/es/memorial-tx). Esas imágenes son de Memorial. No son trabajos de Spring Branch.',
    ctaTitle: 'Estime el edificio de Spring Branch que tiene',
    ctaBody:
      'Solicite un presupuesto del rancho o del townhome, o llame al (713) 909-0034 si la losa ya está mojada.',
  },
  'sugar-land': {
    proof:
      'Sugar Land son varias épocas de casas dentro de una ciudad, y la sección es la primera pregunta. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Sugar Land, la remodelación de baño en Sugar Land y los pisos en Sugar Land. La restauración por daño de agua en Sugar Land y la reconstrucción después del secado son la misma empresa, no un pase a otra. La cocina abierta de dos pisos es la remodelación que planeamos primero. Una mancha de techo bajo un baño de arriba es la restauración que viene después.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77479, 77478 y 77498. La Highway 6, la US-59, University Boulevard, Williams Trace y Sweetwater Boulevard son las referencias. Sugar Land Town Square, el predio Imperial, el Smart Financial Centre y Constellation Field están en esta ciudad, y ninguno es un plano de casa.',
      '77478 es el lado más viejo: Sugar Creek y Commonwealth, casas de los sesenta y setenta sobre losas convencionales, a menudo con una cocina más separada que las secciones posteriores. 77479 es First Colony y New Territory, calles de plan maestro de los ochenta a los dos mil, con la cocina ya abierta a la sala familiar. 77498 llega a Telfair y a las cuadras más nuevas de University Boulevard, donde las losas a menudo son postensadas.',
      'Oyster Creek cruza la ciudad, y el Brazos es la geografía del oeste. Una calle de Sugar Creek no está a la misma altura que un pad posterior de Telfair. Preguntamos qué ha visto este lote. No tratamos Town Square, First Colony y Telfair como una sola casa.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las cocinas de Sugar Creek se construyeron antes y es más probable que todavía tengan un muro del que hay que hablar. First Colony y New Territory se dibujaron abiertas, así que la remodelación es la isla, el tramo largo de gabinetes, la luz y el piso que tiene que cruzar a la sala familiar. Los baños principales de Telfair son grandes, y una regadera que se mueve espera a los cables de la losa.',
      'Los baños de pasillo de las tres épocas son más chicos que el baño principal y no van incluidos solo porque el principal sí. Las reglas de las secciones planeadas miran pintura, cercas y techos. Una cocina interior suele quedar fuera de esa revisión. Sugar Land da sus propios permisos.',
      'Una fuga de suministro de arriba se ve en el techo de abajo. El terreno bajo más cerca de Oyster Creek ha recibido agua de tormenta en unas calles y no en otras. No publicamos una lista de trabajos de Sugar Land a partir de estos nombres. La visita es la dirección.',
    ],
    photoNote:
      'Las fotografías publicadas más cercanas están en la [página de Cinco Ranch](/es/cinco-ranch-tx), cuartos de vinil y una escalera en proceso, y en la [página de Katy](/es/katy-tx), cocinas, una tina con mármol y un piso con aspecto de madera. Esos no son proyectos de Sugar Land.',
    ctaTitle: 'Estime la sección de Sugar Land donde vive',
    ctaBody:
      'Solicite un presupuesto de una casa en Sugar Creek, First Colony o Telfair, o llame al (713) 909-0034.',
  },
  'west-university': {
    proof:
      'West University Place permite su propio trabajo, y el cottage no es la casa alta de al lado. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en West University, la remodelación de baño en West University y los pisos en West University en un plano compacto. La restauración por daño de agua en West University y la reconstrucción cuando el hueco o la losa están secos son la misma empresa. La remodelación va primero. La restauración es el inicio cuando el yeso o el zoclo ya está mojado.',
    streetsHeading: esStreets,
    streets: [
      'Esta página es 77005, la ciudad de West University Place. University Boulevard, Rice Boulevard, Bissonnet, Buffalo Speedway, Edloe y Kirby son los bordes y los cruces. Wakeforest, Arnold y Cason son el tipo de calles interiores donde los lotes siguen cortos.',
      'Rice Village son las calles de tiendas al norte, y Bellaire es la ciudad al oeste. Southside Place es una ciudad aparte en el borde. Un cottage sobre pilares y una casa posterior construida hasta los retiros pueden compartir la cerca y aun así necesitar dos alcances.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Los muros viejos a menudo son de yeso, y un parche grueso que enseña su rectángulo no es la meta. La cocina de un cottage es chica y a menudo está fuera de escuadra. La casa posterior es más alta, con una escalera que se lleva parte de la planta baja, y la cocina está abierta sin ser ancha.',
      'Brays Bayou es el corredor de drenaje. El terreno bajo más cerca ha recibido agua de tormenta. Una fuga bajo un cottage corre por los joists. Una fuga en una casa de losa se ve en el zoclo. Las calles son estrechas, así que el contenedor y la entrega de piedra se planean para el acceso corto que de verdad hay.',
    ],
    photoNote:
      'Las fotografías de demolición, secado, estructura, gabinetes, una lavandería y un pasillo están en la [página de Bellaire](/es/bellaire-tx). Una oficina en casa está en la [página de River Oaks](/es/river-oaks-tx). Ninguno de los dos conjuntos es un trabajo de West University.',
    ctaTitle: 'Estime el cottage de West U o la casa alta',
    ctaBody:
      'Solicite un presupuesto de la cocina, el baño o los pisos de este lote, o llame al (713) 909-0034.',
  },
  'river-oaks': {
    proof:
      'El trabajo en River Oaks son los cuartos que se tocan, no una suposición desde la banqueta. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en River Oaks, la remodelación de baño en River Oaks y los pisos en River Oaks en los cuartos de recibo. La restauración por daño de agua en River Oaks y la reconstrucción de los acabados que usted contrata después del secado son la misma empresa. La remodelación va primero. La restauración es la segunda cuando un ala de baños ya mojó el techo de abajo.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77019 y 77027. River Oaks Boulevard, Kirby Drive, San Felipe, Westheimer, Inwood y Lazy Lane son los nombres de este mapa. Del Monte y los accesos interiores fuera de River Oaks Boulevard son casas, no una calle de tiendas.',
      'El vecindario está dentro de Houston. Unas propiedades tienen una restricción de escritura o una revisión de propietarios para lo que ve la calle. Una cocina por dentro suele quedar fuera de esa revisión. Un acceso con jardín no promete que una losa de piedra se pueda dejar como en una entrada de suburbio.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las casas de predio más viejas pueden estar sobre pilares. Las alas posteriores pueden ser losa, incluida una adición que dejó un escalón que una alfombra tapaba. La madera de las aperturas se mide si usted quiere conservarla. Un tramo largo de gabinetes y un comedor formal se planean juntos.',
      'Buffalo Bayou queda cerca. El terreno bajo junto a él ha recibido agua cuando el bayou subió. Una fuga de suministro en un ala de baños puede manchar un techo y un clóset que se veía bien desde el pasillo. Eso se mapea antes de que vuelva cualquier lambrín.',
    ],
    ctaTitle: 'Estime los cuartos de River Oaks que se tocan',
    ctaBody:
      'Solicite un presupuesto de la cocina, el ala de baños o los pisos, o llame al (713) 909-0034.',
  },
  'energy-corridor': {
    proof:
      'Diga si la dirección del Energy Corridor es una casa o un townhome antes de dibujar una isla. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en el Energy Corridor, la remodelación de baño en el Energy Corridor y los pisos en el Energy Corridor. La restauración por daño de agua en el Energy Corridor y la reconstrucción después del secado son la misma empresa. La casa y el townhome están en esta página, y la remodelación se planea primero. La restauración es el inicio cuando el lado del bayou o una línea de suministro es la razón de la llamada.',
    streetsHeading: esStreets,
    streets: [
      'Esta página es 77077, a lo largo de la Interestatal 10 desde Eldridge hacia la Highway 6. Eldridge Parkway, Dairy Ashford, Park Row, Enclave Parkway y Briar Forest son los cruces. Memorial Drive es el borde sur del distrito, no las calles de Memorial más al sur.',
      'The Enclave y las filas de townhomes sobre Eldridge quedan entre parques de oficinas. Una losa unifamiliar de los setenta y un townhome posterior con bajante compartida están en este código. Muchas comunidades de townhomes revisan el color exterior y las cercas. Una cocina por dentro suele quedar fuera de esa revisión. El permiso es de la Ciudad de Houston cuando el trabajo lo necesita.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las cocinas de casa de los sesenta y setenta a menudo se actualizaron una vez, así que los gabinetes, la loseta y el piso pueden ser tres décadas. Las cocinas de townhome son cortas, y una isla a menudo no cabe. La piedra hay que acarrearla, y eso cambia el trazo de las uniones.',
      'Terry Hershey Park y Buffalo Bayou cruzan el distrito. El terreno bajo junto al bayou ha recibido agua de tormenta, incluso cuando los embalses de aguas arriba soltaron. Los pads más altos no todos vieron la misma agua. Una fuga de bajante en un townhome se detiene en la unidad que nos pidieron abrir.',
    ],
    photoNote:
      'Las fotografías terminadas más cercanas están en la [página de Memorial](/es/memorial-tx): un deck compuesto, una pérgola de noche, cubiertas, una parrilla, vigas, un lavabo y un piso de madera. Siguen siendo fotografías de Memorial.',
    ctaTitle: 'Estime la casa del corredor o el townhome',
    ctaBody:
      'Solicite un presupuesto y diga qué edificio es, o llame al (713) 909-0034.',
  },
  katy: {
    proof:
      'Katy cubre tres condados y más de una época de losa. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Katy, la remodelación de baño en Katy y los pisos en Katy. La restauración por daño de agua en Katy y la reconstrucción cuando el techo de abajo está seco son la misma empresa. El Katy viejo y una sección del Grand Parkway están aquí, y la remodelación se planea primero. La restauración es la segunda cuando la llamada es una fuga.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77494, 77493 y 77450, entre los condados de Harris, Fort Bend y Waller. La Interestatal 10, el Grand Parkway, Mason Road, Fry Road y Pin Oak son los recorridos largos. El Katy viejo cerca del ferrocarril no es una sección de Cinco Ranch, y Cinco Ranch tiene su propia página.',
      '77493 llega al lado norte y a subdivisiones más viejas como Memorial Parkway y Nottingham Country. 77494 es el crecimiento del sur y del oeste, incluidos Cross Creek Ranch, Seven Meadows y Firethorne. 77450 queda entre ellos. Dentro de la ciudad de Katy, la ciudad permite el trabajo. Fuera de ella, lo hace el condado de la escritura.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las losas nuevas a menudo son postensadas, así que una regadera que se mueve espera a los cables. Las losas viejas de Katy pueden no tener cables y aun así no estar planas. Las cocinas abiertas ya ocupan la planta baja. Una casa más vieja cerca del ferrocarril puede tener todavía una cocina separada.',
      'Los lotes junto a un arroyo pueden guardar agua de tormenta. Muchas calles solo se encharcan con lluvia fuerte. En dos pisos una fuga de suministro se ve en el techo bajo la falla. Las entradas suelen aceptar un contenedor, y eso no pone las esquinas a escuadra.',
    ],
    ctaTitle: 'Estime la casa de Katy y después el condado',
    ctaBody:
      'Solicite un presupuesto con la dirección para saber si es la ciudad o el condado, o llame al (713) 909-0034.',
  },
  'the-woodlands': {
    proof:
      'The Woodlands son villas y condados, no un ayuntamiento. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en The Woodlands, la remodelación de baño en The Woodlands y los pisos en The Woodlands en la planta baja abierta. La restauración por daño de agua en The Woodlands y la reconstrucción después del secado son la misma empresa. La cocina en la que usted ya vive es la remodelación que planeamos primero. Un techo mojado bajo un baño es la restauración.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77380, 77381 y 77382. Grogan’s Mill, Panther Creek y las calles fuera de Research Forest están en las villas anteriores. Cochran’s Crossing, Indian Springs, Alden Bridge, Sterling Ridge y Creekside Park son villas posteriores, con sus calles y su época de losa.',
      'The Woodlands Mall y el Waterway son referencias, no planos. La comunidad está sobre todo en el condado de Montgomery, con una porción sur en Harris. Las reglas de la villa miran el color exterior, los techos y las cercas. Una cocina por dentro suele quedar fuera de esa revisión. El permiso es el condado de la dirección.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Las cocinas se construyeron abiertas a la sala familiar. Las villas anteriores y una casa posterior de Sterling Ridge no comparten la misma altura de gabinete ni la misma losa. Las losas nuevas a menudo son postensadas. Un fregadero que se queda no necesita revisión de cables. Un fregadero que se mueve a la isla sí.',
      'Los pinos tiran ramas a los techos y guardan sombra en los muros del norte. Panther Branch y Spring Creek tocan partes de la comunidad. Una fuga de suministro y el agua del arroyo son trabajos distintos. Las fotografías de esta página son escaleras, regaderas, un lavabo y pisos, y no reemplazan a cada villa.',
    ],
    ctaTitle: 'Estime la villa de The Woodlands en la que está',
    ctaBody:
      'Solicite un presupuesto y nombre la villa, o llame al (713) 909-0034.',
  },
  pearland: {
    proof:
      'Las calles viejas de Broadway en Pearland y Shadow Creek Ranch no son una sola remodelación. Empresa familiar en Houston desde 1993. 4.8 estrellas de 91 reseñas de Google.',
    fullRemodel:
      'Elite Restorations es una empresa para la remodelación de cocina en Pearland, la remodelación de baño en Pearland y los pisos en Pearland. La restauración por daño de agua en Pearland y la reconstrucción cuando el techo o el borde de la losa están secos son la misma empresa. Planeamos la remodelación primero. La restauración es la segunda, y solo para la casa que de verdad está mojada. No inventamos un proyecto terminado en Pearland a partir de fotografías de una ciudad vecina.',
    streetsHeading: esStreets,
    streets: [
      'Los códigos son 77581, 77584 y 77588. Broadway y la FM 518, la Highway 288, Cullen Boulevard, McHard Road y el Beltway 8 son la forma de ubicar la casa. Pearland Town Center queda en la 288 y la 518. Independence Park y Clear Creek son referencias, no un alcance de trabajo.',
      '77581 es el Pearland más viejo a lo largo de Broadway: calles de mediados de siglo y ranchos posteriores, Southdown entre ellas, con cocinas que más a menudo siguen separadas. 77584 es el crecimiento del oeste y suroeste, Silverlake desde los noventa y Shadow Creek Ranch desde los dos mil, plantas bajas abiertas sobre losas que en las secciones posteriores a menudo son postensadas. 77588 es el lado este de la 288, hacia Friendswood, una mezcla de lotes viejos y calles nuevas.',
      'La ciudad está sobre todo en el condado de Brazoria, con partes en Harris y en Fort Bend. Pearland da sus propios permisos. Unas secciones planeadas revisan el color exterior y las cercas. Una cocina interior suele quedar fuera de esa revisión. El camino desde la oficina del oeste de Houston es el más largo, por las autopistas del sur.',
    ],
    issuesHeading: esIssues,
    issues: [
      'Una cocina vieja de Broadway puede tener todavía un muro del que hablar. Una cocina de Shadow Creek o de Silverlake se construyó abierta, así que el trabajo es la isla, los gabinetes y el piso que tiene que dejar atrás la línea de la alfombra. Los baños principales de las secciones nuevas son grandes. Una regadera que conserva su drenaje evita un corte en una losa postensada.',
      'Clear Creek es el corredor de drenaje. El terreno bajo más cerca del arroyo ha recibido agua de tormenta. Las cuadras más lejos del arroyo no todas vieron la misma agua. Una fuga de dos pisos empieza arriba y mancha el techo de abajo. Una fuga de losa de un piso se ve en el zoclo. Ninguna de las dos es un trabajo que estemos reclamando desde una foto de la página de otra ciudad.',
      'Los baños de pasillo y el medio baño van aparte del baño principal. La escalera va aparte de un piso de la planta baja. Medimos la época que tenemos enfrente, Broadway o Shadow Creek, y esa época entra en el estimado.',
    ],
    photoNote:
      'Las fotografías publicadas de cuartos de vinil y escaleras están en la [página de Cinco Ranch](/es/cinco-ranch-tx). Cocinas, una tina con mármol y un piso con aspecto de madera están en la [página de Katy](/es/katy-tx). Son las páginas más cercanas con imágenes. No son trabajo de Pearland.',
    ctaTitle: 'Estime la época de Pearland de su calle',
    ctaBody:
      'Solicite un presupuesto de una casa en Broadway, Silverlake o Shadow Creek, o llame al (713) 909-0034.',
  },
};

export function withLocal(hub: AreaHubExpansion, locale: 'en' | 'es'): AreaHubExpansion {
  const block = (locale === 'es' ? es : en)[hub.slug];
  return {
    ...hub,
    proof: block.proof,
    fullRemodel: block.fullRemodel,
    streetsHeading: block.streetsHeading,
    streets: block.streets,
    issuesHeading: block.issuesHeading,
    issues: block.issues,
    photoNote: block.photoNote,
    ctaTitle: block.ctaTitle,
    ctaBody: block.ctaBody,
  };
}
