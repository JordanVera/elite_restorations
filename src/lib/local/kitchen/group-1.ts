import type { KitchenBuilder, KitchenCityCopy } from '@/lib/local/kitchen/types';
import { areaMiles, getAreaProfile, type AreaProfile } from '@/lib/local/areas';
import { site } from '@/lib/site';

function neighbor(slug: string): string {
  const found = getAreaProfile(slug);
  if (!found) throw new Error(`Missing area ${slug}`);
  return found.name;
}

function houston(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const heights = neighbor('the-heights');
  const bellaire = neighbor('bellaire');
  const memorial = neighbor('memorial');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} starts with the building you cook in, because ${area.housingShort} share one map and almost no construction details. Bungalows inside Loop 610, postwar ranches, and newer slab subdivisions toward the Beltway need different drains and different cabinet orders. Elite sketches storage, lighting, and the path from sink to range before any box comes off the wall. The company has been serving Houston since 1993, and the scope is still set at the address.`,
      paragraphs: [
        `A ${area.name} kitchen might sit on pier-and-beam, on an early slab, or on post-tension cable poured from the mid-1980s outward. Inside the Loop, that crawlspace often lets a drain shift without sawing concrete. On a slab, moving the sink means opening the floor, and cable work waits until those lines are found. A bearing wall stays when it carries the house, even if a sketch shows one open room. Flat clay under these lots shrinks and swells, so a ridge already in older concrete will print through a new cabinet run. Gulf humidity moves wood all summer, and the boxes are specified so doors still latch in August.`,
        `Garden Oaks keeps older pier-and-beam rooms that are often out of square, which changes the cabinet order once the corners are measured. Oak Forest is mostly postwar brick ranches on slab, so that sheet is not a Garden Oaks bungalow and not a Beltway subdivision. A bungalow in ${heights}, a small-lot rebuild in ${bellaire}, and a large two-story house in ${memorial} are separate buildings. A drawing made for one of them stays there. The visit for this address reads the floor, the supply lines, and whether an addition somewhere else on the building changed the structure, and only then does the counter edge get chosen. Measure comes before demolition: corners that are out of square, the plumbing that can actually move, then boxes and surfaces. Rough openings, the cabinet set, the template, the counter, the backsplash, the floor where the kitchen meets the next room, and the paint that closes the work follow that drawing. A sample board is a conversation about materials. Demolition begins only after the orders are real. The container is placed for the lot this house has, a tight bungalow curb or a driveway toward the Beltway.`,
        `${area.name} has no citywide zoning (https://www.houstontx.gov/planning/developregs). Planning and Development is plain about that. Codes that govern how land is subdivided do not assign land use. Deed restrictions, on blocks where they were filed, are a separate layer, and they can still shape a street elevation. A historic-design rule shows up in a few districts. The paperwork follows the work itself. A neighborhood nickname does not issue it. Two streets can both carry the city name while one kitchen still has a crawlspace and the other hides cables in the pour.`,
        `Storm water runs to bayous across that clay. Streets flood when rain is heavy. Hail arrives with spring storms. Tropical systems add wind and rain driven against the walls. Before a floor finish is chosen, we ask whether water has stood in this kitchen. Crews leave our office in west Houston, in the Crestwater neighborhood near George Bush Park. ${area.landmark} is a cross-town drive on ${area.roads}, not a quick errand. Dial ${phone} and name the foundation under the kitchen.`,
        `A floor-plan change is a residential remodel with plan review, and flood review can be included. Published processing time for that remodel permit is 1-15 business days (https://www.houstonpermittingcenter.org/hpwcode1135). The permit and the plans stay on site for inspection. Those 1-15 business days are that permit's window. They do not measure the remodel. In zones A, AO, or AE, work costing at least half the appraised value is a substantial improvement (https://www.houstonpermittingcenter.org/hpwfmo1001). This does not say every house is in zone A, AO, or AE. An uneven or moving slab can telegraph into tile where flat clay has tipped the floor. A kitchen window or an exterior door that changes the street side may need deed-restriction or historic-design review, and we ask. An exterior kitchen opening here sits outside the Harris windstorm strip. TDI catastrophe areas include coastal counties, Brazoria, Chambers, and Galveston among them, plus only Harris cities east of Highway 146: La Porte, Morgan's Point, Pasadena, Seabrook, and Shoreacres. Inner neighborhoods are not those cities. Flood mapping is still by address.`,
      ],
      notes: [
        {
          title: 'Cables under newer pours',
          body: `From the mid-1980s outward, many slabs in ${area.name} hold post-tension cable. Those lines are located before a sink drain is drawn in a new spot. An older pier-and-beam kitchen in the same city has no cables to miss, and the crawlspace is the path we check instead.`,
        },
        {
          title: 'Ridges a cabinet line will show',
          body: 'Clay movement leaves high spots in older concrete. A fresh run of boxes will follow that ridge unless the floor is leveled while the layout is still a drawing. Flatness is part of the same visit as the sink.',
        },
        {
          title: 'Finish swaps and fixture rules',
          body: `Painting, tiling, carpet, and replacing cabinets and countertops do not by themselves require a building permit under ${area.name} Permitting Center repair guidance. Replacing plumbing fixtures or electrical fixtures does. A same-place refresh and a moved sink are different paperwork.`,
        },
      ],
      faqs: [
        {
          q: `Which ${area.name} kitchens can relocate a drain without cutting concrete?`,
          a: 'Pier-and-beam houses inside the Loop, including many bungalows, usually have a crawlspace under the cook room. That opening is how a drain can move without a slab saw. Beltway-era concrete does not offer the same path. When the pour contains cables, they are found before any cut is discussed. The visit says which floor this address has. The ZIP code does not.',
        },
        {
          q: `When does a cabinet and countertop replacement in ${area.name} stay outside the building permit?`,
          a: 'A straight box swap, new tops, paint, tile, or carpet can stay outside the building-permit requirement when nothing else changes. Change a faucet, a disposal, a light, or another plumbing or electrical fixture and the repair sheet says the permit applies. The scope is split along that line before boxes are ordered.',
        },
        {
          q: `When is a ${area.name} kitchen treated as a substantial improvement?`,
          a: `The permitting page uses that label in a specific case. If the house is in flood zone A, AO, or AE and the work costs at least half the structure's appraised value, the job is treated as a substantial improvement. Many houses in the city sit outside those zones. The address and the dollar figure have to match the rule. The city name alone does not.`,
        },
        {
          q: 'How can deed restrictions still shape a street in a city with no zoning ordinance?',
          a: 'Planning and Development states there is no citywide zoning ordinance, and subdivision codes are not a land-use map. Where deed restrictions were filed, they stand apart and may control the front elevation. Interior cabinets are usually outside that street question. Recorded limits on the block are read before an exterior change is promised. The kitchen layout is planned as its own scope.',
        },
        {
          q: 'Why do Oak Forest and Garden Oaks kitchens need a different cabinet order than a Beltway slab?',
          a: 'Garden Oaks still holds older houses on piers, and those rooms are often out of square. Oak Forest is mostly postwar brick ranches on slab. A factory rectangle gaps at the old Garden Oaks corners. Walls there also decide whether the cook room can open. A newer slab toward the Beltway is measured for cables and for a cut. That is a different order of work.',
        },
      ],
      facts: [
        { label: 'County', value: `This city lies ${area.county}.` },
        {
          label: 'Houses',
          value: `${area.housingShort} here means bungalows inside the Loop, postwar ranches, and newer slab subdivisions toward the Beltway.`,
        },
        {
          label: 'Weather',
          value:
            'Flat clay drains toward bayous, streets flood in heavy rain, spring storms bring hail, and tropical systems drive wind and rain.',
        },
        {
          label: 'From the office',
          value: `A straight line to ${area.landmark} covers ${miles} miles and runs off, ${area.direction}, on ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} empieza por el edificio donde usted cocina, porque las épocas de vivienda mezcladas comparten un mapa y casi ningún detalle de construcción. Los bungalows dentro del Loop 610, los ranchos de la posguerra y las subdivisiones más nuevas sobre losa, hacia el Beltway, piden drenajes distintos y pedidos de gabinetes distintos. Elite dibuja el almacenaje, la luz y el recorrido del fregadero a la estufa antes de quitar ninguna caja. La empresa lleva sirviendo a Houston desde 1993, y el alcance se fija en la dirección.`,
      paragraphs: [
        `Una cocina de ${area.name} puede estar sobre pilotes, una casa sobre pilotes con un hueco debajo, sobre una losa temprana, o sobre cables de postensado vaciados desde mediados de los ochenta hacia afuera. Dentro del Loop, ese hueco a menudo deja correr un drenaje sin cortar concreto. En una losa, mover el fregadero significa abrir el piso, y el trabajo con cables espera a que esas líneas se encuentren. Un muro de carga se queda cuando sostiene la casa, aunque un dibujo muestre un solo cuarto abierto. La arcilla plana bajo estos lotes se encoge y se hincha, así que una cresta ya presente en el concreto viejo se marca en una hilera nueva de gabinetes. La humedad del Golfo mueve la madera todo el verano, y las cajas se especifican para que las puertas sigan cerrando en agosto.`,
        `Garden Oaks conserva cuartos viejos sobre pilares y vigas que a menudo están fuera de escuadra, lo que cambia el pedido de gabinetes cuando ya se midieron las esquinas. Oak Forest es sobre todo ranchos de ladrillo de la posguerra sobre losa, así que esa lámina no es un bungalow de Garden Oaks ni una subdivisión del Beltway. Un bungalow en ${heights}, una reconstrucción de lote pequeño en ${bellaire} y una casa grande de dos pisos en ${memorial} son edificios distintos. Un dibujo hecho para uno de ellos se queda allá. La visita en esta dirección lee el piso, las líneas de alimentación y si una adición en otra parte del edificio cambió la estructura, y solo entonces se elige el canto de la cubierta. Se mide antes de demoler: las esquinas fuera de escuadra, la plomería que de verdad puede moverse, y después las cajas y las superficies. Las aperturas, el juego de gabinetes, la plantilla, la cubierta, el backsplash, el piso donde la cocina encuentra el cuarto de al lado y la pintura que cierra el trabajo siguen ese dibujo. Un tablero de muestras es una conversación sobre materiales. La demolición empieza solo cuando los pedidos ya son reales. El contenedor se coloca según el lote de esta casa, una banqueta estrecha de bungalow o una entrada hacia el Beltway.`,
        `${area.name} Planning and Development dice con claridad que la ciudad no mantiene una ordenanza de zonificación para toda la ciudad. Los códigos que rigen cómo se subdivide el terreno no asignan el uso del suelo. Las restricciones de la escritura, en las cuadras donde se presentaron, son una capa aparte, y todavía pueden formar la fachada hacia la calle. Una regla de diseño histórico aparece en unos pocos distritos. El papeleo sigue el trabajo mismo. El apodo de un vecindario no lo expide. Dos calles pueden llevar el nombre de la ciudad mientras una cocina sigue con hueco debajo y la otra esconde cables en el vaciado.`,
        `El agua de tormenta corre a los bayous sobre esa arcilla. Las calles se inundan cuando la lluvia es fuerte. El granizo llega con las tormentas de primavera. Los sistemas tropicales suman viento y lluvia empujada contra los muros. Antes de elegir el acabado del piso, preguntamos si el agua se ha quedado en esta cocina. Las cuadrillas salen de nuestra oficina en el oeste de Houston, en el vecindario Crestwater, cerca de George Bush Park. ${area.landmark} es un viaje de un lado al otro de la ciudad por ${area.roads}, no un mandado corto. Marque al ${phone} y nombre la cimentación bajo la cocina.`,
        `Un cambio de plano es una remodelación residencial con revisión de planos, y la revisión de inundación puede incluirse. El tiempo de trámite publicado para ese permiso de remodelación es de 1 a 15 días hábiles (https://www.houstonpermittingcenter.org/hpwcode1135). El permiso y los planos se quedan en el sitio para la inspección. Esos 1 a 15 días hábiles son la ventana de ese permiso. No miden la remodelación. En las zonas A, AO o AE, un trabajo que cuesta al menos la mitad del valor de avalúo es una mejora sustancial (https://www.houstonpermittingcenter.org/hpwfmo1001). Esto no dice que cada casa esté en la zona A, AO o AE. Una losa dispareja o que se mueve puede marcarse en la loseta donde la arcilla plana inclinó el piso. Una ventana de la cocina o una puerta exterior que cambia el lado de la calle puede necesitar revisión de restricciones o de diseño histórico, y preguntamos. Una abertura exterior de cocina aquí queda fuera de la franja de viento de Harris. Las áreas de catástrofe de TDI incluyen condados costeros, entre ellos Brazoria, Chambers y Galveston, más solo las ciudades de Harris al este de la Highway 146: La Porte, Morgan's Point, Pasadena, Seabrook y Shoreacres. Los vecindarios interiores no son esas ciudades. El mapa de inundación sigue siendo por dirección.`,
      ],
      notes: [
        {
          title: 'Cables bajo vaciados más nuevos',
          body: `Desde mediados de los ochenta hacia afuera, muchas losas de ${area.name} llevan cable postensado. Esas líneas se localizan antes de dibujar un drenaje de fregadero en un punto nuevo. Una cocina vieja sobre pilotes en la misma ciudad no tiene cables que esquivar, y el hueco debajo es el camino que revisamos.`,
        },
        {
          title: 'Crestas que verá la hilera de gabinetes',
          body: 'El movimiento de la arcilla deja puntos altos en el concreto viejo. Una hilera nueva de cajas seguirá esa cresta si el piso no se nivela mientras el plano todavía es un dibujo. La planicidad entra en la misma visita que el fregadero.',
        },
        {
          title: 'Acabados y reglas de accesorios',
          body: `Pintar, poner loseta, alfombra y reemplazar gabinetes y cubiertas no exigen, por sí solos, un permiso de construcción según la guía de reparaciones del ${area.name} Permitting Center. Reemplazar accesorios de plomería o accesorios eléctricos sí. Renovar en el mismo lugar y mover el fregadero son papeleos distintos.`,
        },
      ],
      faqs: [
        {
          q: `¿Qué cocinas de ${area.name} pueden reubicar un drenaje sin cortar concreto?`,
          a: 'Las casas sobre pilotes dentro del Loop, incluidos muchos bungalows, suelen tener un hueco debajo del cuarto de cocinar. Por ahí puede moverse un drenaje sin sierra en la losa. El concreto de la época del Beltway no ofrece el mismo camino. Cuando el vaciado lleva cables, se encuentran antes de hablar de un corte. La visita dice qué piso tiene esta dirección. El código postal no.',
        },
        {
          q: `¿Cuándo un cambio de gabinetes y cubiertas en ${area.name} se queda fuera del permiso de construcción?`,
          a: 'Un cambio directo de cajas, cubiertas nuevas, pintura, loseta o alfombra puede quedarse fuera del permiso de construcción cuando nada más cambia. Cambie una llave, un triturador, una luz u otro accesorio de plomería o eléctrico, y la hoja de reparaciones dice que el permiso aplica. El alcance se parte por esa línea antes de pedir las cajas.',
        },
        {
          q: `¿Cuándo se trata una cocina de ${area.name} como mejora sustancial?`,
          a: 'La página de permisos usa esa etiqueta en un caso concreto. Si la casa está en zona de inundación A, AO o AE y el trabajo cuesta al menos la mitad del valor de avalúo de la estructura, el trabajo se trata como mejora sustancial. Muchas casas de la ciudad están fuera de esas zonas. La dirección y la cifra tienen que coincidir con la regla. El nombre de la ciudad solo no basta.',
        },
        {
          q: '¿Cómo pueden las restricciones de la escritura formar una calle en una ciudad sin ordenanza de zonificación?',
          a: 'Planning and Development afirma que no hay una ordenanza de zonificación para toda la ciudad, y los códigos de subdivisión no son un mapa de uso de suelo. Donde se presentaron restricciones de la escritura, quedan aparte y pueden controlar la fachada frontal. Los gabinetes interiores suelen quedar fuera de esa pregunta de la calle. Los límites registrados en la cuadra se leen antes de prometer un cambio exterior. El plano de la cocina se arma como su propio alcance.',
        },
        {
          q: '¿Por qué las cocinas de Oak Forest y Garden Oaks piden un pedido de gabinetes distinto al de una losa del Beltway?',
          a: 'Garden Oaks todavía tiene casas viejas sobre pilares, y esos cuartos a menudo están fuera de escuadra. Oak Forest es sobre todo ranchos de ladrillo de la posguerra sobre losa. Un rectángulo de fábrica deja hueco en las esquinas viejas de Garden Oaks. Los muros también deciden si el cuarto de cocinar puede abrirse. Una losa más nueva hacia el Beltway se mide por los cables y por un corte. Es otro orden de trabajo.',
        },
      ],
      facts: [
        {
          label: 'Condado',
          value:
            'Esta ciudad queda sobre todo en el condado de Harris, y los límites municipales también llegan a los condados de Fort Bend y Montgomery.',
        },
        {
          label: 'Casas',
          value:
            'Las épocas mezcladas aquí significan bungalows dentro del Loop, ranchos de la posguerra y subdivisiones más nuevas sobre losa hacia el Beltway.',
        },
        {
          label: 'Clima',
          value:
            'La arcilla plana drena hacia los bayous, las calles se inundan con lluvia fuerte, las tormentas de primavera traen granizo y los sistemas tropicales empujan viento y lluvia.',
        },
        {
          label: 'Desde la oficina',
          value: `Una línea recta hasta ${area.landmark} cubre ${miles} millas y queda al este de la oficina, por ${area.roads}.`,
        },
      ],
    },
  };
}

function heights(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const springBranch = neighbor('spring-branch');
  const houston = neighbor('houston');
  const riverOaks = neighbor('river-oaks');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} begins on a bungalow floor, where ${area.housingShort} from the early twentieth century through the 1940s still line the blocks. Each house is raised on piers with room to work beneath the boards, and the cook spaces are too small for a borrowed open plan. Infill houses and townhomes have landed on some lots, and they are another building. Elite measures the lean in the walls and keeps original casing when that wood is staying, before any box is ordered.`,
      paragraphs: [
        `${area.name} cottages north of downtown usually stand on piers. The volume under the kitchen is where a drain can be shifted without sawing concrete. Joists, and the walls that already exist, still say if this kitchen is allowed to widen. Framing that holds the roof remains, however much one gathering space would simplify dinner. Rooms run small. Trim profiles are often the ones the house was built with, and new wood that ignores them looks applied after the fact. Boxes for heavy summer air are chosen so a door fitted in dry weather still closes when the Gulf is sticky.`,
        `Parts of ${area.name} sit inside a City of Houston historic district. On those blocks, changes the sidewalk can see follow the district rules. Interior built-ins usually do not. A cabinet run indoors is fitted to the casing you are keeping. A window, a porch, or the face toward the curb is the piece checked against the district before anything for the street is ordered. Whether this lot sits inside that district is confirmed before a street-facing drawing is treated as settled.`,
        `Opening a wall here is a floor-plan remodel, which is a different job from exchanging cabinet boxes. A residential remodel that changes the floor plan goes through plan review at the Houston Permitting Center. Flood review can be one of those reviews. Structural review joins the set when walls change. The reviewers see the altered layout. A refreshed door style, with the drains and the partitions left alone, is not that submittal.`,
        `Streets near White Oak Bayou have flooded. Much of the bungalow grid sits off the lowest bank, so high water on one block is not the story of the next. Tight streets change how a delivery reaches the curb and where a stack of material can wait. A ranch in ${springBranch} may already stand on an early slab, a different floor from these piers. A later house in ${houston} can be concrete farther from downtown. A large formal house in ${riverOaks} carries millwork this cottage does not. Those are separate buildings, each measured on its own day.`,
        `The haul from our office in west Houston crosses the city. Scheduling starts from our office in west Houston before the drive toward Yale is booked. ${area.landmark} lies ${miles} miles out, and the route is ${area.roads}. Ring ${phone} if a wall has to come out. The cottage on this block remains the scope, including the gap where a truck can stop and the trim that has to be scribed rather than forced.`,
        `Many blocks have no association. On a historic-district block, a window in the cook space or a street door can need that exterior review, and we ask which rules apply. The room is measured first. A filing is pulled when a wall or the pipes require one. Tear-out waits until the cabinet order and the counter order have actually been placed. Next comes rough-in, then the cabinets, a counter template, the counters, backsplash tile, the floor, and paint. A pier floor that has settled can show lippage in new tile. Gulf humidity still swells a wood door whether or not White Oak Bayou reached the block. A new exterior opening here is not among the Harris communities the TDI windstorm rules place past Highway 146. Flood mapping stays a lot-by-lot reading.`,
      ],
      notes: [
        {
          title: 'A wall opening needs drawings',
          body: 'Taking down a partition reworks how the rooms connect, so the layout is submitted for review. Water and structure can both land on that checklist when the street has seen bayou water or the partition holds the house up. A new door on an existing box is a smaller scope.',
        },
        {
          title: 'Reworking the line below the floor',
          body: 'Under these cottages the waste pipe can be rehung in the crawlspace. Joists, the slope of the pipe, and any later addition tied into the same floor get looked at first. The sink relocates on paper only after that path is real.',
        },
        {
          title: 'Casing the new work has to meet',
          body: 'Small rooms still carry the profiles they were built with. A cabinet end that ignores the casing reads as a piece brought in from somewhere else. End panels are scribed to the trim that stays, and the run is sized to corners that are not square.',
        },
      ],
      faqs: [
        {
          q: `Does opening a wall in ${area.name} count as a floor-plan remodel?`,
          a: 'Yes. Removing the partition changes how the rooms connect, and that layout is what plan review evaluates. Flood review can join the packet. Structural review is added when the wall itself changes. Leaving the boxes and the drains where they stand does not build the same packet. The difference is the floor plan, not the species of the door.',
        },
        {
          q: `Can the space under a ${area.name} cottage move the sink without a saw in the concrete?`,
          a: 'On the older houses, the crawlspace is the route. The pipe is reworked below the boards, and the joists are checked so the new run is carried. A townhome on concrete next door has no such opening. The bungalow path is promised only for the building that actually has piers and access underneath.',
        },
        {
          q: `Do historic-district rules in ${area.name} govern the kitchen cabinets?`,
          a: 'Interior built-ins usually sit outside those rules. On blocks inside a City of Houston historic district, exterior changes follow the district. Porches, windows, and the street face are the pieces to confirm. Indoors, the cabinet layout is fitted to the casing that remains. That fit is carpentry. The district question is for anything the sidewalk can see.',
        },
        {
          q: `How do small crooked rooms in ${area.name} change the cabinet order?`,
          a: 'Corners wander and the rooms were built tight. A catalog rectangle leaves gaps afternoon light finds at once. Each wall is measured, end panels are scribed to casing that stays, and the run is sized to the room you actually cook in. Infill on the next lot can be a straighter shell. This order belongs to the bungalow in front of us.',
        },
        {
          q: `What does flooding near White Oak Bayou change about review of a ${area.name} kitchen?`,
          a: 'Streets by the bayou have taken water, and flood review can sit in the stack when the layout changes. Houses up off the lowest bank did not all see the same event. The historic district and the bayou are separate facts. We ask what this lot did when the water was high. The review follows the changed rooms rather than a nickname for the grid.',
        },
      ],
      facts: [
        { label: 'County', value: `Bungalow deeds sit ${area.county}.` },
        {
          label: 'Houses',
          value: `These blocks are ${area.housingShort} from the early twentieth century through the 1940s, with newer infill on some lots.`,
        },
        {
          label: 'Weather',
          value: 'Streets near White Oak Bayou have flooded. Much of the bungalow grid sits off the lowest bank.',
        },
        {
          label: 'From the office',
          value: `${area.landmark} is ${miles} miles away. That corner lies ${area.direction} once you take ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} empieza en el piso de un bungalow, donde las casas sobre pilotes con un hueco debajo, de principios del siglo veinte a los años cuarenta, todavía llenan las cuadras. Cada casa está levantada sobre pilotes, con espacio para trabajar bajo las tablas, y los cuartos de cocinar son demasiado chicos para un plano abierto prestado. En algunos lotes hay casas nuevas y townhomes, y son otro edificio. Elite mide la inclinación de los muros y conserva los marcos originales cuando esa madera se queda, antes de pedir cualquier caja.`,
      paragraphs: [
        `Las cabañas de ${area.name}, al norte del centro, suelen estar sobre pilotes: una casa sobre pilotes con un hueco debajo. Ese volumen bajo la cocina es donde se puede rehacer el drenaje sin cortar concreto. Las viguetas, y los muros que ya existen, dicen si esta cocina puede ensancharse. La estructura que sostiene el techo se queda, por mucho que un solo espacio de reunión simplifique la cena. Los cuartos son chicos. Los perfiles de madera suelen ser los de origen, y una pieza nueva que los ignora se ve pegada después. Las cajas para el aire pesado del verano se eligen para que una puerta ajustada en tiempo seco siga cerrando cuando el Golfo está húmedo.`,
        `Partes de ${area.name} están dentro de un distrito histórico de la ciudad de Houston. En esas cuadras, los cambios que se ven desde la banqueta siguen las reglas del distrito. Los muebles empotrados interiores casi nunca entran. Una hilera de gabinetes adentro se ajusta a los marcos que usted conserva. Una ventana, un porche o la cara hacia la banqueta es la pieza que se coteja con el distrito antes de pedir algo para la calle. Se confirma si este lote está dentro del distrito antes de dar por cerrado un dibujo que mira a la calle.`,
        `Abrir un muro aquí es una remodelación que cambia el plano, un trabajo distinto de cambiar cajas de gabinetes. Una remodelación residencial que cambia el plano pasa por revisión de planos en el Houston Permitting Center. La revisión por inundación puede ser una de esas revisiones. La revisión estructural se suma cuando cambian los muros. Los revisores ven el plano alterado. Un estilo nuevo de puerta, con drenajes y divisiones en su sitio, no es ese trámite.`,
        `Las calles cerca de White Oak Bayou se han inundado. Gran parte de la retícula de bungalows queda fuera de la orilla más baja, así que el agua alta de una cuadra no es la historia de la siguiente. Las calles estrechas cambian cómo llega una entrega a la banqueta y dónde puede esperar un montón de material. Un rancho en ${springBranch} puede ya estar sobre una losa temprana, un piso distinto de estos pilotes. Una casa más nueva en ${houston} puede ser concreto más lejos del centro. Una casa grande y formal en ${riverOaks} lleva ebanistería que esta cabaña no tiene. Son edificios distintos, cada uno medido en su propio día.`,
        `El viaje desde la oficina en el oeste de Houston cruza la ciudad. La agenda empieza desde nuestra oficina en el oeste de Houston antes de reservar el camino hacia Yale. ${area.landmark} queda a ${miles} millas, y la ruta es ${area.roads}. Timbre al ${phone} si hay que quitar un muro. La cabaña de esta cuadra sigue siendo el alcance, incluido el hueco donde puede parar un camión y la madera que hay que calzar en lugar de forzar.`,
        `Muchas cuadras no tienen asociación. En una cuadra de distrito histórico, una ventana del cuarto de cocinar o una puerta de la calle puede necesitar esa revisión exterior, y preguntamos qué reglas aplican. Primero se mide el cuarto. Se saca un trámite cuando un muro o los tubos lo exigen. La demolición espera a que el pedido de gabinetes y el de la cubierta ya se hayan hecho. Luego viene la instalación en bruto, después los gabinetes, una plantilla de cubierta, las cubiertas, la loseta del backsplash, el piso y la pintura. Un piso de pilares que se asentó puede mostrar desnivel en la loseta nueva. La humedad del Golfo igual hincha una puerta de madera aunque White Oak Bayou no haya llegado a la cuadra. Una abertura exterior nueva aquí no está entre las comunidades de Harris que las reglas de viento de TDI colocan pasada la Highway 146. El mapa de inundación sigue siendo una lectura lote por lote.`,
      ],
      notes: [
        {
          title: 'Abrir un muro pide planos',
          body: 'Quitar una división cambia cómo se conectan los cuartos, así que el plano se entrega a revisión. El agua y la estructura pueden entrar en esa lista cuando la calle ha visto agua del bayou o la división sostiene la casa. Una puerta nueva en una caja que ya está es un alcance menor.',
        },
        {
          title: 'Rehacer la línea bajo el piso',
          body: 'Bajo estas cabañas el tubo de desagüe se puede volver a colgar en el hueco. Primero se ven las viguetas, la pendiente del tubo y cualquier adición posterior amarrada al mismo piso. El fregadero se corre en el papel solo cuando ese camino es real.',
        },
        {
          title: 'Marcos que la obra nueva tiene que encontrar',
          body: 'Los cuartos chicos todavía cargan los perfiles con los que se construyeron. Un extremo de gabinete que ignora el marco se lee como una pieza traída de otro lado. Los paneles de extremo se calzan a la madera que se queda, y la hilera se corta a esquinas que no están a escuadra.',
        },
      ],
      faqs: [
        {
          q: `¿Abrir un muro en ${area.name} cuenta como remodelación que cambia el plano?`,
          a: 'Sí. Quitar la división cambia cómo se conectan los cuartos, y ese plano es lo que evalúa la revisión de planos. La revisión por inundación puede entrar al paquete. La revisión estructural se agrega cuando el muro mismo cambia. Dejar las cajas y los drenajes donde están no arma el mismo paquete. La diferencia es el plano, no la especie de la puerta.',
        },
        {
          q: `¿El espacio bajo una cabaña de ${area.name} puede mover el fregadero sin sierra en el concreto?`,
          a: 'En las casas viejas, el hueco es el camino. El tubo se rehace bajo las tablas, y se revisan las viguetas para que la corrida nueva quede sostenida. Un townhome sobre concreto al lado no tiene esa abertura. El camino del bungalow se promete solo para el edificio que de verdad tiene pilotes y acceso debajo.',
        },
        {
          q: `¿Las reglas del distrito histórico en ${area.name} gobiernan los gabinetes de la cocina?`,
          a: 'Los empotrados interiores suelen quedar fuera de esas reglas. En las cuadras dentro de un distrito histórico de la ciudad de Houston, los cambios exteriores siguen al distrito. Porches, ventanas y la cara a la calle son las piezas por confirmar. Adentro, el plano de gabinetes se ajusta a los marcos que quedan. Ese ajuste es carpintería. La pregunta del distrito es para lo que se ve desde la banqueta.',
        },
        {
          q: `¿Cómo cambian el pedido de gabinetes los cuartos chicos y chuecos de ${area.name}?`,
          a: 'Las esquinas se van y los cuartos se construyeron apretados. Un rectángulo de catálogo deja huecos que la luz de la tarde encuentra enseguida. Se mide cada muro, los paneles de extremo se calzan al marco que se queda, y la hilera se corta al cuarto donde usted cocina. El relleno del lote de al lado puede ser una caja más derecha. Este pedido es del bungalow que tenemos enfrente.',
        },
        {
          q: `¿Qué cambia en la revisión de una cocina de ${area.name} la inundación cerca de White Oak Bayou?`,
          a: 'Las calles junto al bayou han recibido agua, y la revisión por inundación puede sentarse en el paquete cuando el plano cambia. Las casas fuera de la orilla más baja no todas vieron el mismo evento. El distrito histórico y el bayou son hechos separados. Preguntamos qué hizo este lote cuando el agua estaba alta. La revisión sigue los cuartos cambiados y no un apodo de la retícula.',
        },
      ],
      facts: [
        { label: 'Condado', value: 'Las escrituras de estos bungalows están en el condado de Harris.' },
        {
          label: 'Casas',
          value:
            'Estas cuadras son bungalows sobre pilotes, de principios del siglo veinte a los años cuarenta, con relleno nuevo en algunos lotes.',
        },
        {
          label: 'Clima',
          value:
            'Calles cerca de White Oak Bayou se han inundado. Gran parte de la retícula de bungalows queda fuera de la orilla más baja.',
        },
        {
          label: 'Desde la oficina',
          value: `${area.landmark} queda a ${miles} millas. Esa esquina está al este de la oficina si se toma ${area.roads}.`,
        },
      ],
    },
  };
}

function riverOaks(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const upperKirby = neighbor('upper-kirby');
  const houston = neighbor('houston');
  const galleria = neighbor('galleria-area');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} is millwork inside ${area.housingShort}. Deep lots hold formal rooms, older wings often stand on piers, and later additions are poured as slab. Elite copies panel profiles and the walk from the basin to the range before a run of boxes is released. What the curb is allowed to see, and the room where meals are made, are separate scopes.`,
      paragraphs: [
        `A ${area.name} lot can carry two floors at once. The older house is often pier-and-beam, so waste piping can be rehung underneath. A later wing may be slab, and relocating the basin there means sawing concrete. The cooking room might sit on either side of that joint. We name which floor this room uses before a drawing promises a new wet wall. When a formal space is meant to open, framing that carries load stays on the sheet until a real structural path exists. Humid months move wood against old casing, so box construction and finish are chosen to live with Gulf air. Counters are templated only after the boxes are set and leveled, because a ridge where an addition meets the older floor shows up in the doors and in the splash. The range, the refrigerator, and where people stand are drawn first, so an island in a room large enough to hold one does not choke the walk. A tight service kitchen in the same house gets its own drawing.`,
        `Planning staff describe a city without a citywide zoning ordinance. Rules for subdivision govern how parcels are split. They do not hand out land use. Private deed restrictions here are the separate layer, and they care about what the street sees. A replacement elevation, a front fence, or a roof the sidewalk notices is their subject. Cabinets behind the glass are interior work. If the list also changes something the curb can see, that street packet is sorted before millwork is released, so the inside calendar does not outrun the outside review.`,
        `Buffalo Bayou is the northern edge. Low sections beside that bank carry a flood history unlike lots sitting in the middle of the neighborhood. The kitchen conversation starts by asking which of those this address is. A house that stayed dry is written as a dry house. Deep lots give room to stage, until a narrow interior street and mature oaks make the last stretch the hard part. Where the container sits is measured under those limbs during the visit.`,
        `New casing either belongs to the house or it reads as a later insert. Door profiles, base, and panel rhythm are taken from what remains. Tall narrow rebuilds along ${upperKirby} do not match these formal rooms. Smaller older houses elsewhere in ${houston} were built to another scale. A wall-sharing townhome in the ${galleria} is a third building, with a party wall the estate lot does not have. None of those sheets is the formal room on this lot. Trucks exit our office in west Houston treating the oak canopy as a delivery problem. Telephone ${phone} to set the millwork walk.`,
        `Measurement of the existing trim comes before any filing. Where a permit is required, it is secured before demolition. Demolition starts once the orders are in hand. After that come rough-in, cabinet installation, a field template, the counters, the backsplash, the floor, and paint. When a cooking-area window or a street door would change the elevation, the deed packet may have to be checked, and we raise that question before the unit is purchased. On a later slab, movement in the concrete can show up as a crack line in new tile. A street-side kitchen door on these estates falls outside the Harris windstorm piece, the portion TDI limits to towns beyond Highway 146. Flood mapping remains a lookup on the lot.`,
      ],
      notes: [
        {
          title: 'Curb rules beside the cooking room',
          body: 'Deed limits here watch the elevation, the fence, and other work the sidewalk can see. The cabinet layout indoors is drawn to the millwork. When both are in the same job, the street packet is identified before wood is ordered.',
        },
        {
          title: 'Profiles already in the house',
          body: 'Formal rooms punish a casing profile that was chosen from a catalog page. We copy the standing trim, then build the cabinet ends to meet it. A mismatch reads as an insert from another decade.',
        },
        {
          title: 'Limbs over a narrow approach',
          body: 'Deep lots look easy until the interior street narrows under old oaks. The visit marks where a container and a material pile can sit without blocking the only way in.',
        },
      ],
      faqs: [
        {
          q: `Do deed restrictions in ${area.name} control a kitchen the sidewalk cannot see?`,
          a: 'They are aimed at what the street sees. A front elevation, a fence, or a visible roof is the usual subject. Cabinets, counters, and the walk inside the cooking room are planned as interior work. If a window or the face of the house is also on the list, that piece is separated and checked against the recorded limits before it is ordered.',
        },
        {
          q: `How does an older pier-built wing in ${area.name} differ from a later slab addition when the basin moves?`,
          a: 'Under the older wing the drain can be rehung below the floor. On the addition, a new basin location means cutting concrete. Some kitchens sit across the joint between those floors. We say which condition this room is before demolition. The estate name does not settle the cut.',
        },
        {
          q: `What has to be planned for a delivery on a narrow ${area.name} street under oaks?`,
          a: 'The lot may be deep and still end in a tight curb shaded by mature trees. Limb height, parked width, and the turn onto the interior street decide where the container goes. That measurement happens on site. A driveway sketch from a suburban lot does not answer it.',
        },
        {
          q: `Does the Buffalo Bayou edge describe every ${area.name} kitchen?`,
          a: 'No. Low ground along the northern edge has its own flood history. Houses toward the middle of the neighborhood did not all take the same water. We ask about this lot. The cabinet list is not written as if the bayou had stood in a room that stayed dry.',
        },
      ],
      facts: [
        { label: 'County', value: `Estate filings read ${area.county}.` },
        {
          label: 'Houses',
          value: `Count on ${area.housingShort}, formal rooms, deep lots, and more millwork than a suburban plan.`,
        },
        {
          label: 'Weather',
          value:
            'Buffalo Bayou is the northern edge. Low sections there have a flood history unlike houses in the middle of the neighborhood.',
        },
        {
          label: 'From the office',
          value: `Reach ${area.landmark} by traveling ${miles} miles. The boulevard remains ${area.direction} across ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} es ebanistería dentro de casas grandes y formales. Los lotes profundos tienen cuartos formales, las alas viejas suelen estar sobre pilotes y las adiciones posteriores se vaciaron como losa. Elite copia los perfiles de los paneles y el paso del fregadero a la estufa antes de soltar una hilera de cajas. Lo que la banqueta puede ver, y el cuarto donde se cocina, son alcances distintos.`,
      paragraphs: [
        `Un lote de ${area.name} puede cargar dos pisos a la vez. La casa vieja suele ser una casa sobre pilotes con un hueco debajo, así que el desagüe se puede volver a colgar por abajo. Un ala posterior puede ser losa, y reubicar el fregadero ahí significa cortar concreto. El cuarto de cocinar puede quedar a un lado u otro de esa junta. Nombramos qué piso usa este cuarto antes de que un dibujo prometa un muro húmedo nuevo. Si un espacio formal debe abrirse, la estructura que carga peso se queda en la lámina hasta que exista un camino estructural real. Los meses húmedos mueven la madera contra los marcos viejos, así que la construcción de la caja y el acabado se eligen para vivir con el aire del Golfo. Las cubiertas se plantillan solo después de que las cajas están puestas y niveladas, porque una cresta donde una adición encuentra el piso viejo se ve en las puertas y en el salpicadero. La estufa, el refrigerador y dónde se para la gente se dibujan primero, para que una isla en un cuarto lo bastante grande no ahogue el paso. Una cocina de servicio apretada en la misma casa lleva su propio dibujo.`,
        `El personal de planificación describe una ciudad sin una ordenanza de zonificación para toda la ciudad. Las reglas de subdivisión rigen cómo se parten los predios. No reparten el uso del suelo. Las restricciones privadas de la escritura aquí son la capa aparte, y les importa lo que ve la calle. Una fachada de reemplazo, una barda frontal o un techo que la banqueta nota es su tema. Los gabinetes detrás del vidrio son trabajo interior. Si la lista también cambia algo que la banqueta puede ver, ese paquete de la calle se ordena antes de soltar la ebanistería, para que el calendario de adentro no se adelante a la revisión de afuera.`,
        `Buffalo Bayou es el borde norte. Los tramos bajos junto a esa orilla tienen una historia de inundación distinta de los lotes en medio del vecindario. La conversación de la cocina empieza por preguntar cuál de esos es esta dirección. Una casa que se quedó seca se escribe como casa seca. Los lotes profundos dan lugar para acopio, hasta que una calle interior angosta y encinos maduros vuelven difícil el último tramo. Dónde se sienta el contenedor se mide bajo esas ramas durante la visita.`,
        `Un marco nuevo o pertenece a la casa o se lee como un inserto posterior. Se toman de lo que queda los perfiles de las puertas, el zoclo y el ritmo de los paneles. Las reconstrucciones altas y angostas a lo largo de ${upperKirby} no coinciden con estos cuartos formales. Las casas más chicas y más viejas en otra parte de ${houston} se construyeron a otra escala. Un townhome que comparte muro en ${galleria} es un tercer edificio, con un muro medianero que el lote de la finca no tiene. Ninguna de esas láminas es el cuarto formal de este lote. Los camiones salen de nuestra oficina en el oeste de Houston tratando el dosel de encinos como un problema de entrega. Telefonee al ${phone} para fijar la visita de ebanistería.`,
        `La medida de la moldura existente va antes de cualquier trámite. Donde hace falta un permiso, se asegura antes de la demolición. La demolición empieza cuando los pedidos ya están en mano. Después vienen la instalación en bruto, la colocación de gabinetes, una plantilla en el sitio, las cubiertas, el backsplash, el piso y la pintura. Cuando una ventana del área de cocinar o una puerta de la calle cambiaría la fachada, el paquete de la escritura puede tener que revisarse, y hacemos esa pregunta antes de comprar la pieza. En una losa posterior, el movimiento del concreto puede verse como una línea de grieta en la loseta nueva. Una puerta de cocina del lado de la calle en estas casas queda fuera del tramo de viento de Harris, la parte que TDI limita a los pueblos más allá de la Highway 146. El mapa de inundación sigue siendo una consulta del lote.`,
      ],
      notes: [
        {
          title: 'Reglas de la banqueta junto al cuarto de cocinar',
          body: 'Los límites de la escritura miran la fachada, la barda y otro trabajo que la banqueta puede ver. El plano de gabinetes adentro se dibuja a la ebanistería. Cuando los dos van en el mismo trabajo, el paquete de la calle se identifica antes de pedir la madera.',
        },
        {
          title: 'Perfiles que la casa ya tiene',
          body: 'Los cuartos formales castigan un perfil de marco elegido de una página de catálogo. Copiamos la madera que está en pie y luego armamos los extremos de gabinete para encontrarla. Un desajuste se lee como un inserto de otra década.',
        },
        {
          title: 'Ramas sobre un acceso angosto',
          body: 'Los lotes profundos parecen fáciles hasta que la calle interior se estrecha bajo encinos viejos. La visita marca dónde pueden sentarse un contenedor y un montón de material sin tapar la única entrada.',
        },
      ],
      faqs: [
        {
          q: `¿Las restricciones de la escritura en ${area.name} controlan una cocina que la banqueta no ve?`,
          a: 'Apuntan a lo que ve la calle. Una fachada frontal, una barda o un techo visible es el tema habitual. Gabinetes, cubiertas y el paso dentro del cuarto de cocinar se planean como trabajo interior. Si una ventana o la cara de la casa también está en la lista, esa pieza se separa y se coteja con los límites registrados antes de pedirla.',
        },
        {
          q: `¿En qué se distingue un ala vieja sobre pilotes en ${area.name} de una adición posterior en losa cuando se mueve el fregadero?`,
          a: 'Bajo el ala vieja la línea de desagüe se puede volver a colgar debajo del piso. En la adición, un lugar nuevo del fregadero significa cortar concreto. Algunas cocinas cruzan la junta entre esos pisos. Decimos cuál es la condición de este cuarto antes de demoler. El nombre del barrio no decide el corte.',
        },
        {
          q: `¿Qué hay que planear para una entrega en una calle angosta de ${area.name} bajo encinos?`,
          a: 'El lote puede ser profundo y aun así terminar en una banqueta justa a la sombra de árboles maduros. La altura de las ramas, el ancho con autos estacionados y la vuelta a la calle interior deciden dónde va el contenedor. Esa medida ocurre en el sitio. Un croquis de entrada de un lote suburbano no lo responde.',
        },
        {
          q: `¿El borde de Buffalo Bayou describe cada cocina de ${area.name}?`,
          a: 'No. El terreno bajo a lo largo del borde norte tiene su propia historia de inundación. Las casas hacia el medio del vecindario no todas recibieron la misma agua. Preguntamos por este lote. La lista de gabinetes no se escribe como si el bayou hubiera estado en un cuarto que se quedó seco.',
        },
      ],
      facts: [
        { label: 'Condado', value: 'Los expedientes de estas propiedades se leen en el condado de Harris.' },
        {
          label: 'Casas',
          value: 'Cuente con casas grandes y formales, cuartos formales, lotes profundos y más ebanistería que un plano suburbano.',
        },
        {
          label: 'Clima',
          value:
            'Buffalo Bayou es el borde norte. Los tramos bajos tienen una historia de inundación distinta de las casas en medio del vecindario.',
        },
        {
          label: 'Desde la oficina',
          value: `Llegue a ${area.landmark} recorriendo ${miles} millas. El bulevar queda al este de la oficina por ${area.roads}.`,
        },
      ],
    },
  };
}

function montrose(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const heightsName = neighbor('the-heights');
  const riverOaks = neighbor('river-oaks');
  const upperKirby = neighbor('upper-kirby');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} has to name the building, because ${area.housingShort} share Westheimer, Montrose Boulevard, and Richmond without sharing a floor. A cottage up on piers can stand beside a newer townhome poured on concrete. Elite plans the drain, the walking surface, and the casing for the one you cook in.`,
      paragraphs: [
        `${area.name} sets a bungalow on piers next to a townhome on a slab, and those are different buildings for waste piping and for the finish floor. Under the cottage, the line can be reached from below. On the townhome, a basin that changes walls means cutting concrete. Bungalow kitchens are small, the corners wander, and original trim stays in the plan when the rest of the casing is staying. A catalog square will announce every lean. The template follows the walls that are actually standing. Fillers are drawn where the plaster leans, and a scribe brings each end panel into the casing that remains. Original casing that stays sets the reveal at the ceiling and at the base. New wood is finished to sit beside that old profile. Summer air here swells a door fitted on a dry morning, so the box, the hinge, and the finish are named before the shop builds them. Boxes that cannot turn a bungalow stair are named at the visit, before the shop cuts them. A townhome stair has its own width, and that width is measured when the address is the townhome.`,
        `Fresh paint, new tile, carpet, and a swap of cabinets or countertops do not, on their own, pull a building permit at the permitting center. Changing out a faucet, a disposal, or a light is the step that does. A hand-carry from a gap down the block is labor we name before the delivery day.`,
        `Parked cars and a tight curb change how a material drop reaches a house here, so the stop is chosen for this curb. Westheimer, Montrose Boulevard, and Richmond are busy enough that the truck needs a real gap. Some blocks carry deed restrictions or a townhome association reviewing the street side. Cabinets indoors are a separate question from that street review. The address is inside Houston. Interior plumbing fixtures and lights follow the permit line in the previous paragraph when they are replaced.`,
        `Bungalow blocks in ${heightsName} keep another underside and another casing. Formal rooms in ${riverOaks} carry heavier millwork than these cottages. Townhomes along ${upperKirby} are usually slab and often taller than a one-story cottage. Those three are separate buildings with separate sheets. Measuring days are arranged at our office in west Houston once a curb gap is known. Reach staff at ${phone} before fixtures are swapped. The price follows this address after the corners are recorded.`,
        `The city does not use zoning on this address. The out-of-square room is drawn before paperwork. If plumbing, electrical, or a wall is changing, permitting is handled before the demo day. Demo is scheduled only after the orders exist. Rough-in is the next trade in the room, then the boxes, a template for the counters, the counters themselves, backsplash, floor, and the last coat of paint. On the townhome slab, concrete that is uneven or still shifting can print into the tile. An opening cut into a kitchen here is not inside the Harris cities on the TDI wind map's Highway 146 side. Flood mapping is read from the address rather than from the neighborhood label.`,
      ],
      notes: [
        {
          title: 'Paint and boxes versus a fixture',
          body: 'Color, tile, carpet, cabinets, and tops can be exchanged while the permit stays out of the picture. A new plumbing fixture or a new light pulls the permit. We mark which lines on your list are which before the order.',
        },
        {
          title: 'Piers on this lot, concrete next door',
          body: 'The cottage gives access under the floor. The townhome beside it does not. Sink moves, floor flatness, and how boxes get inside are planned for the building we were asked to visit.',
        },
        {
          title: 'A curb already full of cars',
          body: 'Westheimer, Montrose Boulevard, and Richmond rarely offer a quiet loading zone. The visit finds the gap, the walk from that gap to the kitchen, and whether the stack has to come in by hand.',
        },
      ],
      faqs: [
        {
          q: `Which ${area.name} kitchen updates stay outside a building permit?`,
          a: 'Paint, tile, carpet, and replacing cabinets or countertops can, by themselves, stay outside it. Replacing a plumbing fixture or an electrical fixture is the change that brings the permit in. A list that mixes both gets split. The boulevard name does not change that split.',
        },
        {
          q: `How is a kitchen planned when a ${area.name} cottage on piers sits beside a townhome on concrete?`,
          a: 'The cottage drain can be rebuilt from underneath. The townhome drain means a cut in the slab if the basin leaves its wall. Corners in the cottage wander, and casing stays when the rest of the trim is staying. The townhome is usually straighter and has an association on the street face. Each building gets its own sheet.',
        },
        {
          q: `How do parked cars on Westheimer, Montrose Boulevard, and Richmond change a ${area.name} delivery?`,
          a: 'The truck needs a gap that actually exists at the hour it arrives. We look at the curb, the walk to the kitchen door, and whether boxes have to be carried past parked cars. A quiet driveway is not the assumption on these three streets.',
        },
        {
          q: `Can a deed restriction or a townhome association in ${area.name} pick the cabinet doors?`,
          a: 'Those reviews, where they exist, look at the street side. Interior cabinets are a separate question. If a window, a stoop, or the face of a townhome is also changing, that piece is the one the recorded limit is likely to see. We ask before ordering that piece.',
        },
      ],
      facts: [
        {
          label: 'County',
          value: 'Recorded lots sit in Harris County, and the city limit of Houston includes them.',
        },
        {
          label: 'Houses',
          value: `Street after street shows ${area.housingShort}, piers beside slabs, along Westheimer, Montrose Boulevard, and Richmond.`,
        },
        {
          label: 'Weather',
          value: 'Spring hail and wind-driven tropical rain are the citywide pattern. This page does not assign a bayou line to every block.',
        },
        {
          label: 'From the office',
          value: `Heading out, ${area.landmark} stands ${miles} miles off and sits ${area.direction} where the drive uses ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} tiene que nombrar el edificio, porque bungalows y townhomes comparten Westheimer, Montrose Boulevard y Richmond sin compartir el piso. Una cabaña sobre pilotes puede estar junto a un townhome más nuevo vaciado en concreto. Elite planea el drenaje, la superficie por donde se camina y los marcos para la casa en la que usted cocina.`,
      paragraphs: [
        `${area.name} pone un bungalow sobre pilotes junto a un townhome en losa, y son edificios distintos para el desagüe y para el piso de acabado. Bajo la cabaña, la línea se alcanza desde abajo: es una casa sobre pilotes con un hueco debajo. En el townhome, un fregadero que cambia de muro significa cortar concreto. Las cocinas de bungalow son chicas, las esquinas se van, y la madera original se queda en el plano cuando el resto de los marcos se queda. Un cuadrado de catálogo va a anunciar cada inclinación. La plantilla sigue los muros que de verdad están en pie. Los rellenos se dibujan donde el yeso se inclina, y un calce mete cada panel de extremo en el marco que queda. Los marcos originales que se quedan fijan el encuentro con el cielo y con el zoclo. La madera nueva se acaba para sentarse junto a ese perfil viejo. El aire de verano hincha una puerta ajustada en una mañana seca, así que la caja, la bisagra y el acabado se nombran antes de que el taller las construya. Las cajas que no pueden dar la vuelta en una escalera de bungalow se nombran en la visita, antes de que el taller las corte. La escalera de un townhome tiene su propio ancho, y ese ancho se mide cuando la dirección es el townhome.`,
        `Pintura nueva, loseta nueva, alfombra y un cambio de gabinetes o cubiertas no jalan, por sí solos, un permiso de construcción en el centro de permisos. Cambiar una llave, un triturador o una luz es el paso que sí. Cargar a mano desde un hueco más abajo en la cuadra es trabajo que nombramos antes del día de la entrega.`,
        `Los autos estacionados y una banqueta justa cambian cómo llega una entrega de material a una casa de aquí, así que la parada se elige para esta banqueta. Westheimer, Montrose Boulevard y Richmond están lo bastante ocupados como para que el camión necesite un hueco real. Algunas cuadras tienen restricciones de la escritura o una asociación de townhomes que revisa el lado de la calle. Los gabinetes adentro son una pregunta distinta de esa revisión de la calle. La dirección está dentro de Houston. Los accesorios de plomería y las luces interiores siguen la línea de permiso del párrafo anterior cuando se reemplazan.`,
        `Las cuadras de bungalows en ${heightsName} conservan otro bajo y otros marcos. Los cuartos formales en ${riverOaks} cargan más ebanistería que estas cabañas. Los townhomes a lo largo de ${upperKirby} suelen ser de losa y a menudo más altos que una cabaña de un piso. Esos tres son edificios separados con láminas separadas. Los días de medición se arreglan en nuestra oficina en el oeste de Houston cuando ya se conoce un hueco en la banqueta. Comuníquese al ${phone} antes de cambiar accesorios. El precio sigue esta dirección después de registrar las esquinas.`,
        `La ciudad no usa zonificación en esta dirección. El cuarto fuera de escuadra se dibuja antes del papeleo. Si cambian la plomería, la electricidad o un muro, el permiso se atiende antes del día de la demolición. La demolición se agenda solo después de que los pedidos existen. La instalación en bruto es el siguiente oficio en el cuarto, luego las cajas, una plantilla para las cubiertas, las cubiertas mismas, el backsplash, el piso y la última mano de pintura. En la losa del townhome, un concreto disparejo o que todavía se mueve puede marcarse en la loseta. Una abertura cortada en una cocina aquí no está dentro de las ciudades de Harris del lado de la Highway 146 en el mapa de viento de TDI. El mapa de inundación se lee desde la dirección y no desde el nombre del vecindario.`,
      ],
      notes: [
        {
          title: 'Pintura y cajas contra un accesorio',
          body: 'El color, la loseta, la alfombra, los gabinetes y las cubiertas se pueden cambiar mientras el permiso se queda fuera. Un accesorio nuevo de plomería o una luz nueva jalan el permiso. Marcamos qué líneas de su lista son cuáles antes del pedido.',
        },
        {
          title: 'Pilotes en este lote, concreto en el de al lado',
          body: 'La cabaña da acceso bajo el piso. El townhome de al lado no. Los movimientos del fregadero, la planicidad del piso y cómo entran las cajas se planean para el edificio que nos pidieron visitar.',
        },
        {
          title: 'Una banqueta ya llena de autos',
          body: 'Westheimer, Montrose Boulevard y Richmond casi nunca ofrecen una zona de carga tranquila. La visita encuentra el hueco, el paso de ese hueco a la cocina y si el montón tiene que entrar a mano.',
        },
      ],
      faqs: [
        {
          q: `¿Qué actualizaciones de cocina en ${area.name} se quedan fuera de un permiso de construcción?`,
          a: 'Pintura, loseta, alfombra y reemplazar gabinetes o cubiertas pueden, por sí solos, quedarse fuera. Reemplazar un accesorio de plomería o un accesorio eléctrico es el cambio que mete el permiso. Una lista que mezcla las dos cosas se parte. El nombre del bulevar no cambia esa partición.',
        },
        {
          q: `¿Cómo se planea una cocina cuando una cabaña de ${area.name} sobre pilotes está junto a un townhome en concreto?`,
          a: 'El drenaje de la cabaña se puede rehacer desde abajo. El drenaje del townhome significa un corte en la losa si el fregadero deja su muro. Las esquinas de la cabaña se van, y los marcos se quedan cuando el resto de la madera se queda. El townhome suele ser más derecho y tiene una asociación en la cara a la calle. Cada edificio lleva su propia lámina.',
        },
        {
          q: `¿Cómo cambian una entrega en ${area.name} los autos estacionados en Westheimer, Montrose Boulevard y Richmond?`,
          a: 'El camión necesita un hueco que de verdad exista a la hora en que llega. Vemos la banqueta, el paso hasta la puerta de la cocina y si las cajas tienen que cargarse entre autos estacionados. Una entrada tranquila no es la suposición en estas tres calles.',
        },
        {
          q: `¿Una restricción de la escritura o una asociación de townhomes en ${area.name} puede elegir las puertas de los gabinetes?`,
          a: 'Esas revisiones, donde existen, miran el lado de la calle. Los gabinetes interiores son una pregunta aparte. Si también cambia una ventana, un descanso de entrada o la cara de un townhome, esa pieza es la que el límite registrado probablemente vea. Preguntamos antes de pedir esa pieza.',
        },
      ],
      facts: [
        {
          label: 'Condado',
          value: 'Los lotes registrados están en el condado de Harris, y el límite de la ciudad de Houston los incluye.',
        },
        {
          label: 'Casas',
          value: 'Calle tras calle muestra bungalows y townhomes, pilotes junto a losas, sobre Westheimer, Montrose Boulevard y Richmond.',
        },
        {
          label: 'Clima',
          value:
            'El granizo de primavera y la lluvia tropical empujada por el viento son el patrón de toda la ciudad. Esta página no asigna una línea de bayou a cada cuadra.',
        },
        {
          label: 'Desde la oficina',
          value: `De salida, ${area.landmark} queda a ${miles} millas y está al este de la oficina, por ${area.roads}.`,
        },
      ],
    },
  };
}

function meyerland(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const bellaire = neighbor('bellaire');
  const westU = neighbor('west-university');
  const medical = neighbor('medical-center');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} starts inside a closed ranch room. These are ${area.housingShort} on concrete slabs, one story, under low roofs, along Brays Bayou and North Braeswood. Elite reads the wall you hope to remove as structure, and reads a new basin spot as a cut in that slab. The brick front can repeat from lot to lot while the floor inside does not.`,
      paragraphs: [
        `A ${area.name} kitchen is often still the separate postwar room. Opening it toward the living area stops if that partition is holding the roof. Shifting the basin means sawing the slab, because these ranches have no crawlspace. A hump already in the pour will show in the new boxes if nobody flattens it while the drawing can still change. Some addresses on the same street were later rebuilt or lifted. The ranch next door may still be the original slab. Those two visits are not one scope.`,
        `Upper cabinets under a low ranch ceiling have less height than a two-story plan assumes. That clearance is measured before a hood, a tall pantry, or a stack of doors is promised. A brick opening toward the back yard, if you want more daylight, is its own structural question. Inside, the sequence is the tape, a decision on the basin, then boxes, then the floor once the slab is dry. Tear-out of the closed room waits on that sequence. A lifted house on the same block may already have a taller story. Its cabinet height stays on its own sheet.`,
        `Redrawing the closed layout sends drawings to Houston Permitting Center so plan review can start. Flood review belongs in that stack where Brays Bayou has put storm water on low ground. Structural review joins that submittal when a wall comes out. Low ground along the bayou has taken storm water in past tropical storms. Higher pads on those streets did not all see that water. The paperwork follows the lot in front of us, and a box swap that leaves the rooms as they are does not open that flood file.`,
        `Original hardwood, later tile, and sheet vinyl all show up on these slabs. Flooring waits until concrete that held storm water is actually dry. Some sections keep deed restrictions aimed at the sidewalk, which leaves the cabinet list indoors as its own page. Oaks drop limbs onto the low roofs. For the kitchen, the visit notes shade and leaf litter by the entry, plus whether the slab has stayed wet. Rebuilt lots in ${bellaire} carry another floor plan. Cottages and new houses in ${westU} answer to that city's own desk. Hospital-block houses in ${medical} stand apart from this ranch.`,
        `North Braeswood and the bayou set the grade more than the brick does. Ranch visits are dispatched through our office in west Houston ahead of the drive. Use ${phone} when the wall and the bayou both belong in the story. The scope is this ranch, including whether it was lifted and what the floor is made of today.`,
        `A window or a passage door on the street side of the kitchen can fall under those deed restrictions, so we ask the section before ordering it. A slab that has tipped or crept will print that line into new tile. Summer humidity off the Gulf can swell wood doors on a ranch cabinet run, so the box is specified before the order. The closed room is measured before paperwork. Demolition stays parked until those orders exist. Pipe and wire rough-in leads into cabinet setting, a template, counter installation, the backsplash, a floor on dry concrete, and paint. An exterior door added at the kitchen stands clear of the windstorm band TDI draws in Harris for cities past Highway 146. Flood history along Brays is a separate lookup, done for this address.`,
      ],
      notes: [
        {
          title: 'Bayou water inside the plan stack',
          body: 'A redrawn ranch layout is filed for plan review. Flood review belongs there because Brays Bayou has put storm water on low ground. Structural review enters when the wall between kitchen and living room comes out.',
        },
        {
          title: 'The partition a ranch still uses',
          body: 'The closed kitchen was built as its own room. The partition comes out only after we know it is not holding the roof. That load is on the drawing before tear-out.',
        },
        {
          title: 'Three finishes on one pour',
          body: 'Hardwood from the original house, tile from a later update, and sheet vinyl can share one slab. New flooring waits until any concrete that took bayou water is dry.',
        },
      ],
      faqs: [
        {
          q: `Why does flood review appear when a ${area.name} ranch changes its rooms?`,
          a: 'An altered layout is a remodel that goes to plan review. On streets that have taken Brays Bayou storm water, flood review is part of that stack. Structural review is added if a wall is removed. The question is this lot and this layout. A ranch that never took water is described as the dry house it is.',
        },
        {
          q: `What keeps a closed ${area.name} kitchen from losing the wall to the living room?`,
          a: 'That wall may be holding the roof. We trace the load before we agree the room can open. A partition that carries nothing can come out once that is clear. The brick house next door, if it was rebuilt or lifted, can have a different wall. We read the house we are standing in.',
        },
        {
          q: `What does a new basin spot mean on a 1950s ${area.name} slab?`,
          a: 'It means cutting concrete. These ranches have nowhere underneath to rehang a drain. Keeping the basin on its present waste line avoids the saw. A hump in the old pour is flattened so the box run does not follow it. The choice is written before tear-out.',
        },
        {
          q: `How should the plan treat a lifted ${area.name} house beside a ranch that stayed down?`,
          a: 'They are two buildings. The lifted or rebuilt house may have a new floor height and a new slab. The original ranch still has the low roof, the closed kitchen, and whatever hardwood, tile, or sheet vinyl is on the concrete. Each address is measured alone, including whether that concrete has dried after storm water.',
        },
      ],
      facts: [
        {
          label: 'County',
          value: 'These ranch streets are Harris County ground, and the municipal boundary of Houston covers them.',
        },
        {
          label: 'Houses',
          value: `Picture ${area.housingShort}: one-story brick on slabs, low roofs, deeper lots along North Braeswood.`,
        },
        {
          label: 'Weather',
          value:
            'Low ground along Brays Bayou has taken storm water in past tropical storms. Some houses were later rebuilt or lifted. The ranch next door may not have been.',
        },
        {
          label: 'From the office',
          value: `${area.landmark} falls ${miles} miles out and settles ${area.direction} beside a drive on ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} empieza dentro de un cuarto de rancho cerrado. Son ranchos de ladrillo de los años cincuenta sobre losa de concreto, de un piso, con techos bajos, a lo largo de Brays Bayou y North Braeswood. Elite lee el muro que usted espera quitar como estructura, y lee un fregadero en otro punto como un corte en esa losa. El frente de ladrillo puede repetirse de lote a lote mientras el piso de adentro no.`,
      paragraphs: [
        `Una cocina de ${area.name} a menudo sigue siendo el cuarto separado de la posguerra. Abrirla hacia la sala se detiene si esa división sostiene el techo. Correr el fregadero significa aserrar la losa, porque estos ranchos no tienen hueco debajo. Una joroba ya presente en el vaciado se verá en las cajas nuevas si nadie aplana el piso mientras el dibujo todavía puede cambiar. Algunas direcciones de la misma calle se reconstruyeron o se levantaron después. El rancho de al lado puede seguir en la losa original. Esas dos visitas no son un solo alcance.`,
        `Los gabinetes de arriba bajo un cielo bajo de rancho tienen menos altura de la que supone un plano de dos pisos. Esa holgura se mide antes de prometer una campana, una despensa alta o una pila de puertas. Una abertura de ladrillo hacia el patio, si usted quiere más luz, es su propia pregunta estructural. Adentro, la secuencia es la cinta, una decisión sobre el fregadero, luego las cajas y luego el piso cuando la losa está seca. El desmonte del cuarto cerrado espera esa secuencia. Una casa levantada en la misma cuadra puede ya tener un piso más alto. La altura de sus gabinetes se queda en su propia lámina.`,
        `Redibujar el plano cerrado manda los dibujos al Houston Permitting Center para que empiece la revisión de planos. La revisión por inundación corresponde en ese paquete donde Brays Bayou ha puesto agua de tormenta en el terreno bajo. La revisión estructural se suma a ese trámite cuando sale un muro. El terreno bajo a lo largo del bayou ha recibido agua de tormenta en tormentas tropicales pasadas. Los lotes más altos de esas calles no todos vieron esa agua. El papeleo sigue el lote que tenemos enfrente, y un cambio de cajas que deja los cuartos como están no abre ese expediente de inundación.`,
        `Duela original, loseta posterior y vinil en rollo aparecen en estas losas. El piso espera a que el concreto que guardó agua de tormenta esté de verdad seco. Algunas secciones conservan restricciones de la escritura apuntadas a la banqueta, y eso deja la lista de gabinetes adentro como su propia página. Los encinos tiran ramas sobre los techos bajos. Para la cocina, la visita anota la sombra y la hoja junto a la entrada, y si la losa se ha quedado mojada. Los lotes reconstruidos en ${bellaire} cargan otro plano. Las cabañas y las casas nuevas en ${westU} responden al escritorio de esa ciudad. Las casas de la cuadra de hospitales en ${medical} quedan aparte de este rancho.`,
        `North Braeswood y el bayou fijan el nivel más que el ladrillo. Las visitas a ranchos se despachan por nuestra oficina en el oeste de Houston antes del viaje. Use el ${phone} cuando el muro y el bayou entran los dos en la historia. El alcance es este rancho, incluido si se levantó y de qué es el piso hoy.`,
        `Una ventana o una puerta de paso del lado de la calle de la cocina puede caer bajo esas restricciones de la escritura, así que preguntamos a la sección antes de pedirla. Una losa que se inclinó o se fue corriendo va a marcar esa línea en la loseta nueva. La humedad de verano del Golfo puede hinchar las puertas de madera en una hilera de gabinetes de rancho, así que la caja se especifica antes del pedido. El cuarto cerrado se mide antes del papeleo. La demolición se queda detenida hasta que esos pedidos existen. La instalación en bruto de tubos y cables lleva a colocar gabinetes, una plantilla, la instalación de cubiertas, el backsplash, un piso sobre concreto seco y la pintura. Una puerta exterior agregada en la cocina queda fuera de la banda de viento que TDI traza en Harris para las ciudades pasada la Highway 146. La historia de inundación junto a Brays es una consulta aparte, hecha para esta dirección.`,
      ],
      notes: [
        {
          title: 'Agua del bayou dentro del paquete de planos',
          body: 'Un plano de rancho redibujado se presenta a revisión de planos, y la revisión por inundación corresponde porque Brays Bayou ha puesto agua de tormenta en el terreno bajo. La revisión estructural entra cuando sale el muro entre la cocina y la sala.',
        },
        {
          title: 'La división que un rancho todavía usa',
          body: 'La cocina cerrada se construyó como su propio cuarto. La división sale solo cuando sabemos que no sostiene el techo. Esa carga está en el dibujo antes del desmonte.',
        },
        {
          title: 'Tres acabados en un mismo vaciado',
          body: 'La duela de la casa original, la loseta de una actualización posterior y el vinil en rollo pueden compartir una losa. El piso nuevo espera a que cualquier concreto que recibió agua del bayou esté seco.',
        },
      ],
      faqs: [
        {
          q: `¿Por qué aparece la revisión por inundación cuando un rancho de ${area.name} cambia sus cuartos?`,
          a: 'Un plano alterado es una remodelación que va a revisión de planos. En las calles que han recibido agua de tormenta de Brays Bayou, la revisión por inundación es parte de ese paquete. La revisión estructural se agrega si se quita un muro. La pregunta es este lote y este plano. Un rancho que nunca recibió agua se describe como la casa seca que es.',
        },
        {
          q: `¿Qué impide que una cocina cerrada de ${area.name} pierda el muro hacia la sala?`,
          a: 'Ese muro puede estar sosteniendo el techo. Trazamos la carga antes de aceptar que el cuarto se abra. Una división que no carga nada puede salir cuando eso está claro. La casa de ladrillo de al lado, si se reconstruyó o se levantó, puede tener otro muro. Leemos la casa en la que estamos parados.',
        },
        {
          q: `¿Qué significa un fregadero en otro punto sobre una losa de los años cincuenta en ${area.name}?`,
          a: 'Significa cortar concreto. Estos ranchos no tienen un debajo donde volver a colgar un drenaje. Dejar el fregadero en su línea actual evita la sierra. Una joroba en el vaciado viejo se aplana para que la hilera de cajas no la siga. La decisión se escribe antes del desmonte.',
        },
        {
          q: `¿Cómo debe tratar el plano una casa levantada de ${area.name} junto a un rancho que se quedó abajo?`,
          a: 'Son dos edificios. La casa levantada o reconstruida puede tener una altura de piso nueva y una losa nueva. El rancho original sigue con el techo bajo, la cocina cerrada y la duela, la loseta o el vinil en rollo que haya sobre el concreto. Cada dirección se mide sola, incluido si ese concreto ya secó después del agua de tormenta.',
        },
      ],
      facts: [
        {
          label: 'Condado',
          value: 'Estas calles de ranchos son terreno del condado de Harris, y el límite municipal de Houston las cubre.',
        },
        {
          label: 'Casas',
          value:
            'Piense en ranchos de ladrillo de los años cincuenta: un piso sobre losa, techos bajos, lotes más profundos a lo largo de North Braeswood.',
        },
        {
          label: 'Clima',
          value:
            'El terreno bajo a lo largo de Brays Bayou ha recibido agua de tormenta en tormentas tropicales pasadas. Algunas casas se reconstruyeron o se levantaron después. El rancho de al lado puede no haberlo hecho.',
        },
        {
          label: 'Desde la oficina',
          value: `${area.landmark} queda a ${miles} millas y se asienta al este de la oficina, por ${area.roads}.`,
        },
      ],
    },
  };
}

function riceVillage(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const westU = neighbor('west-university');
  const upperKirby = neighbor('upper-kirby');
  const medical = neighbor('medical-center');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} is a small cottage job beside the shopping streets. Around Rice Boulevard and Kirby, ${area.housingShort} still have original trim and rooms that were never one open plan. A slab townhome may already stand next door. Elite fits the cabinets to the casing that stays and to the corners this cottage actually has.`,
      paragraphs: [
        `${area.name} cottages are commonly raised on piers, with space beneath the boards, so a waste line can shift below the floor instead of through concrete. The kitchens are often still small. Trim wants to be matched if it stays. A cabinet that ignores the casing looks delivered from another house. Infill next door may be a townhome on concrete, and that building's basin move is a saw cut. We name which building this address is before the box list is written. A cottage galley still has to hold a refrigerator swing, a dishwasher door, and a person at the sink at the same time. Those arcs are drawn before the boxes are ordered.`,
        `New boxes and a new counter, with paint or floor tile, can proceed while the fixtures stay put. A faucet change or a luminaire change is what brings the permit. That is the short permit line for this cottage, and it is the only permit statute on this page.`,
        `This is Houston, near ${westU} and still not that city hall. Many blocks have an older character without sitting in a formal historic district. We check before any street-facing piece is ordered. Brays Bayou is not far south, and flood exposure is uneven across these blocks. One cottage may have a water story. The next block may not. If bayou water reached this room, the new floor waits until the pour is dry. If it did not, the floor is specified for the room as it is. Original casing that remains gets a scribe at the end panel rather than a gap the shop hoped would vanish. Infill concrete next door does not lend its square corners to this cottage. The cabinet list follows the house.`,
        `Deliveries compete with Village traffic. The drop is timed for the cottage lot, not for a cul-de-sac, and the boxes are sized to come through the cottage door. Townhome rows over in ${upperKirby} are taller and normally on concrete. Hospital-block slabs over in ${medical} stand apart, with a different curb. The delivery window is chosen when the stores are less crowded, and the walk from curb to door is measured with shoppers in mind. Cottage appointments start via our office in west Houston, then thread toward the shops. Signal us on ${phone} about the drain under this floor. A morning drop is easier than a Saturday noon, and the cottage door width is part of that plan.`,
        `Cabinet and tile replacement alone is finish work under the Houston repair guidance. Plenty of blocks have no association. If the cottage's cooking-room window, or a door that also faces the street, will change the front, we ask who reviews that elevation. Tape the room before anyone talks about a filing. The existing kitchen stays until the replacement order is confirmed. Rough-in, cabinet set, templating, the counter fit, backsplash, flooring next, and paint follow. Damp Gulf air can push a wood door out of square. On an infill slab, concrete that shifts can read through the tile. A cottage window on these blocks sits clear of the Harris slice TDI marks for windstorm past Highway 146. Flood status is an address-level lookup.`,
      ],
      notes: [
        {
          title: 'A luminaire or a faucet brings paperwork',
          body: 'Cabinets, counters, paint, and tile can move ahead while faucets and lights stay. The permit arrives when a faucet or a luminaire is replaced. Those lines are separated on the cottage list.',
        },
        {
          title: 'Piers under this floor, concrete next door',
          body: 'The older cottage can shift a drain from below. The infill townhome on concrete cannot. The walkthrough names the floor under this kitchen before anyone promises a new basin wall.',
        },
        {
          title: 'Shoppers already using the curb',
          body: 'Village streets are full of people headed to the stores. The material stop is timed and sized for this lot. A cul-de-sac plan does not fit the shopping blocks.',
        },
      ],
      faqs: [
        {
          q: `When does a cabinet replacement in ${area.name} stay clear of the building permit?`,
          a: 'When the new boxes and counter, and any paint or tile, leave the fixtures alone. A new faucet or a new light is the change that needs the permit. Small cottages often want only the boxes. We still ask, because a casual fixture swap is enough to change the paperwork.',
        },
        {
          q: `How is a pier cottage kitchen in ${area.name} unlike the infill townhome beside it?`,
          a: 'The cottage has access under the floor, so the waste line can shift without sawing. The townhome is normally concrete, so a new basin spot means a cut. The cottage rooms are small and the casing is often original. The townhome is a newer shell. The two lists are written separately.',
        },
        {
          q: `What happens to original trim in a small ${area.name} kitchen?`,
          a: 'If the casing stays, the new cabinets are fitted to it. A box that ignores the profile looks stuck on. Corners in these cottages are rarely a perfect rectangle, so the order includes fillers and a scribe at the end panel. The shopping-street address does not make the room square.',
        },
        {
          q: `Why is a ${area.name} kitchen permitted in Houston, and how do the shops affect the truck?`,
          a: 'These blocks are Houston. The city hall next door is a different desk, and we confirm the address before naming it. Brays Bayou flood exposure is uneven, so the water question is this block. Deliveries share the curb with Village traffic, and the drop is planned for the cottage lot.',
        },
      ],
      facts: [
        { label: 'County', value: `Shop-street lots lie ${area.county}.` },
        {
          label: 'Houses',
          value: `Around the shops sit ${area.housingShort}, small kitchens, original trim, and some infill townhomes on concrete.`,
        },
        {
          label: 'Weather',
          value: 'Brays Bayou is not far south. Flood exposure is uneven. One block can have a water story while the next does not.',
        },
        {
          label: 'From the office',
          value: `${area.landmark} rests ${miles} miles out, ${area.direction}, following ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} es un trabajo de cabaña chica junto a las calles de tiendas. Alrededor de Rice Boulevard y Kirby, las cabañas viejas sobre pilotes todavía tienen marcos originales y cuartos que nunca fueron un solo plano abierto. Un townhome de losa puede ya estar al lado. Elite ajusta los gabinetes a los marcos que se quedan y a las esquinas que esta cabaña de verdad tiene.`,
      paragraphs: [
        `Las cabañas de ${area.name} suelen estar levantadas sobre pilotes, una casa sobre pilotes con un hueco debajo, así que un desagüe puede correrse bajo el piso en lugar de atravesar el concreto. Las cocinas a menudo siguen chicas. Los marcos quieren igualarse si se quedan. Un gabinete que ignora el marco parece entregado de otra casa. El relleno de al lado puede ser un townhome sobre concreto, y mover el fregadero de ese edificio es un corte con sierra. Nombramos qué edificio es esta dirección antes de escribir la lista de cajas. Un pasillo de cabaña todavía tiene que caber el giro del refrigerador, la puerta del lavavajillas y una persona en el fregadero al mismo tiempo. Esos arcos se dibujan antes de pedir las cajas.`,
        `Cajas nuevas y una cubierta nueva, con pintura o loseta de piso, pueden avanzar mientras los accesorios se quedan. Un cambio de llave o un cambio de luminaria es lo que trae el permiso. Esa es la línea corta de permiso para esta cabaña, y es el único estatuto de permiso en esta página.`,
        `Esto es Houston, cerca de ${westU} y no es ese ayuntamiento. Muchas cuadras tienen un carácter viejo sin estar en un distrito histórico formal. Revisamos antes de pedir cualquier pieza que mire a la calle. Brays Bayou no queda lejos al sur, y la exposición a inundación es dispareja entre estas cuadras. Una cabaña puede tener historia de agua. La cuadra siguiente puede no tenerla. Si el agua del bayou llegó a este cuarto, el piso nuevo espera a que el vaciado esté seco. Si no llegó, el piso se especifica para el cuarto tal como está. Los marcos originales que quedan reciben un calce en el panel de extremo, en lugar de un hueco que el taller esperaba que desapareciera. El concreto de relleno de al lado no presta sus esquinas rectas a esta cabaña. La lista de gabinetes sigue la casa.`,
        `Las entregas compiten con el tráfico del Village. La descarga se calcula para el lote de la cabaña, no para un retorno, y las cajas se miden para entrar por la puerta de la cabaña. Las hileras de townhomes hacia ${upperKirby} son más altas y normalmente de concreto. Las losas hacia la cuadra de hospitales en ${medical} quedan aparte, con otra banqueta. La ventana de entrega se elige cuando las tiendas están menos llenas, y el paso de la banqueta a la puerta se mide pensando en los compradores. Las citas de cabaña empiezan vía nuestra oficina en el oeste de Houston y luego enfilan hacia las tiendas. Avísenos en el ${phone} por el drenaje bajo este piso. Una descarga de mañana es más fácil que un sábado al mediodía, y el ancho de la puerta de la cabaña entra en ese plan.`,
        `El reemplazo de gabinetes y loseta, por sí solo, es trabajo de acabado bajo la guía de reparaciones de Houston. Una gran parte de las cuadras no tiene asociación. Si la ventana del cuarto de cocinar del cottage, o una puerta que también da a la calle, va a cambiar el frente, preguntamos quién revisa esa fachada. Se mide el cuarto antes de hablar de un trámite. La cocina existente se queda hasta que el pedido de reemplazo está confirmado. Siguen la instalación en bruto, la colocación de gabinetes, la plantilla, el ajuste de la cubierta, el backsplash, el piso y la pintura. El aire húmedo del Golfo puede sacar de escuadra una puerta de madera. En una losa de relleno, el concreto que se mueve puede leerse a través de la loseta. Una ventana de cottage aquí queda fuera de la rebanada de Harris que TDI marca para viento del lado lejano de la Highway 146. La zona de inundación es una consulta a nivel de dirección.`,
      ],
      notes: [
        {
          title: 'Una luminaria o una llave trae papeleo',
          body: 'Gabinetes, cubiertas, pintura y loseta pueden avanzar mientras las llaves y las luces se quedan. El permiso llega cuando se reemplaza una llave o una luminaria. Esas líneas se separan en la lista de la cabaña.',
        },
        {
          title: 'Pilotes bajo este piso, concreto al lado',
          body: 'La cabaña vieja puede correr un drenaje desde abajo. El townhome de relleno sobre concreto no. La visita nombra el piso bajo esta cocina antes de prometer un muro nuevo para el fregadero.',
        },
        {
          title: 'Compradores que ya usan la banqueta',
          body: 'Las calles del Village están llenas de gente que va a las tiendas. La parada del material se calcula y se mide para este lote. Un plan de retorno no cabe en las cuadras comerciales.',
        },
      ],
      faqs: [
        {
          q: `¿Cuándo un cambio de gabinetes en ${area.name} se mantiene lejos del permiso de construcción?`,
          a: 'Cuando las cajas y la cubierta nuevas, y cualquier pintura o loseta, dejan los accesorios quietos. Una llave nueva o una luz nueva es el cambio que necesita el permiso. Las cabañas chicas a menudo solo quieren las cajas. Igual preguntamos, porque un cambio casual de accesorio basta para cambiar el papeleo.',
        },
        {
          q: `¿En qué se distingue la cocina de una cabaña sobre pilotes en ${area.name} del townhome de relleno a su lado?`,
          a: 'La cabaña tiene acceso bajo el piso, así que el desagüe puede correrse sin sierra. El townhome normalmente es concreto, así que un lugar nuevo del fregadero significa un corte. Los cuartos de la cabaña son chicos y los marcos a menudo son originales. El townhome es una caja más nueva. Las dos listas se escriben por separado.',
        },
        {
          q: `¿Qué pasa con los marcos originales en una cocina chica de ${area.name}?`,
          a: 'Si los marcos se quedan, los gabinetes nuevos se ajustan a ellos. Una caja que ignora el perfil se ve pegada. Las esquinas de estas cabañas rara vez son un rectángulo perfecto, así que el pedido incluye rellenos y un calce en el panel de extremo. La dirección de la calle comercial no vuelve cuadrado el cuarto.',
        },
        {
          q: `¿Por qué una cocina de ${area.name} se permite en Houston, y cómo afectan las tiendas al camión?`,
          a: 'Estas cuadras son Houston. El ayuntamiento de al lado es otro escritorio, y confirmamos la dirección antes de nombrarlo. La exposición a inundación de Brays Bayou es dispareja, así que la pregunta del agua es esta cuadra. Las entregas comparten la banqueta con el tráfico del Village, y la descarga se planea para el lote de la cabaña.',
        },
      ],
      facts: [
        { label: 'Condado', value: 'Los lotes de las calles de tiendas están en el condado de Harris.' },
        {
          label: 'Casas',
          value:
            'Alrededor de las tiendas hay cabañas viejas sobre pilotes, cocinas chicas, marcos originales y algunos townhomes de relleno sobre concreto.',
        },
        {
          label: 'Clima',
          value:
            'Brays Bayou no queda lejos al sur. La exposición a inundación es dispareja. Una cuadra puede tener historia de agua y la siguiente no.',
        },
        {
          label: 'Desde la oficina',
          value: `${area.landmark} queda a ${miles} millas, al este de la oficina, siguiendo ${area.roads}.`,
        },
      ],
    },
  };
}

function upperKirby(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const riverOaks = neighbor('river-oaks');
  const rice = neighbor('rice-village');
  const galleria = neighbor('galleria-area');
  return {
    en: {
      lede: `Kitchen remodeling in ${area.name} follows the age of the building on Kirby Drive, where ${area.housingShort} share small lots between larger estates and the shops farther south. Older houses may stand on piers. Townhomes and rebuilds are usually slab. Elite measures the room you have, modest or tall, before a cabinet run is released.`,
      paragraphs: [
        `An address in ${area.name} does not tell us the floor. An older house may be pier-and-beam, so piping under the floor can be reworked. Townhomes and rebuilds normally sit on concrete, and a basin that leaves its wall means a cut. Those are different jobs even when they share a block. We identify the pour, or the piers, before the layout locks a new wet wall. Modest rooms in the older houses take a careful box order. New townhomes are tall and narrow, which is a stair problem and a trim problem of another kind. Older rooms often keep a short ceiling and a door swing that a tall pantry would block. The order lists fillers, a hood that fits, and a run that ends at the casing.`,
        `Kirby Drive is the City of Houston. Some streets carry deed restrictions. Townhome associations, where they exist, usually watch the elevation facing the curb. A kitchen behind that face is ordinarily outside the packet. Should a window or the street wall also change, we ask what that group or the recorded limit still needs to review, and we do that before ordering the street piece. The indoor layout proceeds from the measurement. The address is Houston, and the street rules are whatever is actually recorded for the block.`,
        `Trees and tight parking decide the material drop. There is often no suburban driveway to stage a stack. The stop is marked on the visit, under the limbs and between the cars. Westheimer carries the crew from our office in west Houston. Formal rooms over in ${riverOaks} carry heavier millwork and a deeper lot. Cottages over in ${rice} are smaller and usually on piers. Townhomes over in the ${galleria} share a wall and a busier commercial curb. Three sheets, three addresses. Older Kirby rooms also need the hood and the refrigerator door drawn against a short ceiling before the order is released.`,
        `Kirby measurements are queued by our office in west Houston where Westheimer is the crossing. The line ${phone} puts a day on the calendar for this building, on Kirby or on the street just off it. The scope stays the building, not the district nickname. A narrow townhome puts the appliances on a stair, so the boxes are specified to turn that stair and the trim is matched to the newer profiles upstairs. The stair width is written down before the shop cuts a tall pantry. Cars at the meter can erase the stop we marked, so the visit notes a second option.`,
        `The legal address is Houston, not West University. A permit follows plumbing work, electrical work, or a change to a wall. We record the room, including the path a tall narrow stair forces on a delivery. That permit, when the scope needs it, precedes demolition. Demolition follows confirmation that the orders have been placed. The crew then does rough-in, sets cabinets, templates and installs counters, tiles the backsplash, lays the floor, and paints. Humid air can leave a wood door rubbing by the end of summer. Where the building is a slab, a plane that has shifted can show in the tile. If the kitchen gains a street-facing opening, that opening is not in the Harris windstorm cities TDI keeps beside Highway 146. Floodplain mapping stays an address check.`,
      ],
      notes: [
        {
          title: 'Piers or concrete, named on site',
          body: 'Older Kirby houses may have a crawlspace. Townhomes and rebuilds usually do not. The sink plan follows whichever floor this kitchen actually has.',
        },
        {
          title: 'The elevation those groups watch',
          body: 'Deed limits and townhome associations, where they exist, usually watch the street face. Cabinet doors indoors stay outside that watch unless the street wall is also in the job.',
        },
        {
          title: 'Limbs, meters, and the drop',
          body: 'Tight parking and trees mean the truck stop is a measured fact. We mark it on the visit instead of assuming a driveway that these lots often lack.',
        },
      ],
      faqs: [
        {
          q: `How do pier houses and concrete townhomes in ${area.name} change a basin move?`,
          a: 'On piers, piping underneath can be reworked. On a concrete townhome or rebuild, moving the basin means a cut. The block can hold both. The address picks one. We name the floor ahead of tear-out, and the walking path is drawn around the drain that can stay. A short ceiling is measured before a pantry is drawn up to it.',
        },
        {
          q: `What do deed restrictions and townhome associations in ${area.name} usually review?`,
          a: 'The street elevation. Some streets have deed restrictions. Associations, where a townhome row has one, usually watch that face. An indoor cabinet choice is ordinarily yours. A new window or a change to the street wall is the piece we ask about before ordering it.',
        },
        {
          q: `In what way do modest older rooms in ${area.name} differ from tall narrow townhomes when boxes are ordered?`,
          a: 'The older room is small, and the order has to fit casing and a short run. The townhome is tall and narrow, so boxes come up a stair and the trim is a newer profile. Those are different orders. We measure the one on the work order.',
        },
        {
          q: `Where should a material stack go when trees and tight parking meet Kirby Drive?`,
          a: 'The visit finds a stop that exists, under the limbs and clear of the cars. Many lots have no driveway long enough to hold a stack. Westheimer is the drive from our office in west Houston. The drop is still solved at this curb.',
        },
      ],
      facts: [
        { label: 'County', value: `Kirby parcels fall ${area.county}.` },
        {
          label: 'Houses',
          value: `Kirby mixes ${area.housingShort} on small lots: older rooms that may be on piers, townhomes and rebuilds usually on slab.`,
        },
        {
          label: 'Weather',
          value: 'Spring hail and rain driven by tropical systems are the citywide conditions on these blocks.',
        },
        {
          label: 'From the office',
          value: `${area.landmark} stays ${miles} miles distant, ${area.direction}, during a crossing on ${area.roads}.`,
        },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en ${area.name} sigue la edad del edificio en Kirby Drive, donde casas y townhomes comparten lotes chicos entre fincas más grandes y las tiendas más al sur. Las casas viejas pueden estar sobre pilotes. Los townhomes y las reconstrucciones suelen ser losa. Elite mide el cuarto que usted tiene, modesto o alto, antes de soltar una hilera de gabinetes.`,
      paragraphs: [
        `Una dirección en ${area.name} no nos dice el piso. Una casa vieja puede ser una casa sobre pilotes con un hueco debajo, así que la tubería bajo el piso se puede rehacer. Los townhomes y las reconstrucciones normalmente están sobre concreto, y un fregadero que deja su muro significa un corte. Son trabajos distintos aunque compartan la cuadra. Identificamos el vaciado, o los pilotes, antes de que el plano cierre un muro húmedo nuevo. Los cuartos modestos de las casas viejas piden un pedido de cajas cuidadoso. Los townhomes nuevos son altos y angostos, y eso es un problema de escalera y de marcos de otro tipo. Los cuartos viejos a menudo conservan un cielo corto y un giro de puerta que una despensa alta taparía. El pedido lista rellenos, una campana que quepa y una hilera que termine en el marco.`,
        `Kirby Drive es la ciudad de Houston. Algunas calles tienen restricciones de la escritura. Las asociaciones de townhomes, donde existen, suelen mirar la fachada hacia la banqueta. Una cocina detrás de esa cara por lo general queda fuera del paquete. Si también cambia una ventana o el muro de la calle, preguntamos qué le falta revisar a ese grupo o al límite registrado, y lo hacemos antes de pedir la pieza de la calle. El plano interior sigue la medida. La dirección es Houston, y las reglas de la calle son las que de verdad están registradas para la cuadra.`,
        `Los árboles y el estacionamiento justo deciden la descarga del material. A menudo no hay una entrada suburbana para dejar un montón. La parada se marca en la visita, bajo las ramas y entre los autos. Westheimer trae a la cuadrilla desde la oficina en el oeste de Houston. Los cuartos formales hacia ${riverOaks} cargan más ebanistería y un lote más profundo. Las cabañas hacia ${rice} son más chicas y por lo general sobre pilotes. Los townhomes hacia ${galleria} comparten un muro y una banqueta comercial más ocupada. Tres láminas, tres direcciones. Los cuartos viejos de Kirby también necesitan la campana y la puerta del refrigerador dibujadas contra un cielo corto antes de soltar el pedido.`,
        `Las mediciones de Kirby se anotan en nuestra oficina en el oeste de Houston, donde Westheimer es el cruce. La línea ${phone} pone un día en el calendario para este edificio, en Kirby o en la calle justo al lado. El alcance sigue siendo el edificio, no el apodo del distrito. Un townhome angosto pone los aparatos en una escalera, así que las cajas se especifican para dar esa vuelta y los marcos se igualan a los perfiles más nuevos de arriba. El ancho de la escalera se anota antes de que el taller corte una despensa alta. Los autos en el medidor pueden borrar la parada que marcamos, así que la visita anota una segunda opción.`,
        `La dirección legal es Houston, no West University. Un permiso sigue al trabajo de plomería, al trabajo eléctrico o a un cambio de muro. Registramos el cuarto, incluido el camino que una escalera alta y angosta impone a una entrega. Ese permiso, cuando el alcance lo necesita, va antes de la demolición. La demolición sigue a la confirmación de que los pedidos se hicieron. La cuadrilla luego hace la instalación en bruto, asienta gabinetes, hace la plantilla e instala cubiertas, pone la loseta del backsplash, tiende el piso y pinta. El aire húmedo puede dejar una puerta de madera rozando al final del verano. Donde el edificio es losa, un plano que se movió puede verse en la loseta. Si la cocina gana una abertura hacia la calle, esa abertura no está en las ciudades de viento de Harris que TDI guarda junto a la Highway 146. El mapa de la zona de inundación sigue siendo una revisión de la dirección.`,
      ],
      notes: [
        {
          title: 'Pilotes o concreto, dichos en el sitio',
          body: 'Las casas viejas de Kirby pueden tener un hueco. Los townhomes y las reconstrucciones por lo general no. El plano del fregadero sigue el piso que esta cocina de verdad tiene.',
        },
        {
          title: 'La fachada que esos grupos miran',
          body: 'Los límites de la escritura y las asociaciones de townhomes, donde existen, suelen mirar la cara a la calle. Las puertas de gabinete adentro quedan fuera de esa mirada, salvo que el muro de la calle también esté en el trabajo.',
        },
        {
          title: 'Ramas, medidores y la descarga',
          body: 'El estacionamiento justo y los árboles hacen de la parada del camión un hecho medido. La marcamos en la visita en lugar de suponer una entrada que estos lotes a menudo no tienen.',
        },
      ],
      faqs: [
        {
          q: `¿Cómo cambian un movimiento de fregadero las casas sobre pilotes y los townhomes de concreto en ${area.name}?`,
          a: 'Sobre pilotes, la tubería de abajo se puede rehacer. En un townhome o una reconstrucción de concreto, mover el fregadero significa un corte. La cuadra puede tener los dos. La dirección elige uno. Nombramos el piso antes del desmonte, y el paso se dibuja alrededor del drenaje que puede quedarse. Un cielo corto se mide antes de dibujar una despensa hasta él.',
        },
        {
          q: `¿Qué suelen revisar las restricciones de la escritura y las asociaciones de townhomes en ${area.name}?`,
          a: 'La fachada a la calle. Algunas calles tienen restricciones de la escritura. Las asociaciones, donde una hilera de townhomes tiene una, suelen mirar esa cara. Elegir gabinetes adentro por lo general es suyo. Una ventana nueva o un cambio al muro de la calle es la pieza por la que preguntamos antes de pedirla.',
        },
        {
          q: `¿En qué se distinguen los cuartos viejos y modestos de ${area.name} de los townhomes altos y angostos cuando se piden las cajas?`,
          a: 'El cuarto viejo es chico, y el pedido tiene que caber en los marcos y en una hilera corta. El townhome es alto y angosto, así que las cajas suben una escalera y los marcos son un perfil más nuevo. Son pedidos distintos. Medimos el que está en la orden de trabajo.',
        },
        {
          q: `¿Dónde debe ir un montón de material cuando los árboles y el estacionamiento justo se encuentran con Kirby Drive?`,
          a: 'La visita encuentra una parada que exista, bajo las ramas y libre de los autos. Muchos lotes no tienen una entrada lo bastante larga para un montón. Westheimer es el viaje desde la oficina en el oeste de Houston. La descarga igual se resuelve en esta banqueta.',
        },
      ],
      facts: [
        { label: 'Condado', value: 'Los predios de Kirby están en el condado de Harris.' },
        {
          label: 'Casas',
          value:
            'Kirby mezcla casas y townhomes en lotes chicos: cuartos viejos que pueden estar sobre pilotes, townhomes y reconstrucciones por lo general en losa.',
        },
        {
          label: 'Clima',
          value:
            'El granizo de primavera y la lluvia empujada por sistemas tropicales son las condiciones de toda la ciudad en estas cuadras.',
        },
        {
          label: 'Desde la oficina',
          value: `${area.landmark} queda a ${miles} millas, al este de la oficina, en un cruce por ${area.roads}.`,
        },
      ],
    },
  };
}

function medicalCenter(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  const rice = neighbor('rice-village');
  const westU = neighbor('west-university');
  const bellaire = neighbor('bellaire');
  return {
    en: {
      lede: `A kitchen remodel for ${area.name} means slab work beside the hospitals, where ${area.housingShort} and later townhomes sit next to the Texas Medical Center. These are everyday family buildings with the campus as a backdrop. Elite plans the drain for concrete, the curb for a shift change, and the permit desk for Houston.`,
      paragraphs: [
        `Houses in ${area.name} are mid-century and later, and slab foundations are the norm. Moving a basin means cutting that concrete or leaving the waste line where it is. A ridge in an older pour will show up in a fresh row of boxes if the floor is ignored, so that row is leveled while it is still a drawing. These are family houses. The medical campus next door does not pick the cabinet species. Townhome rows from later years often have an association. A single-family ranch from the middle of the century usually has no design committee. We ask which one this address is. Mid-century slabs often keep the waste line in a straight run that a new island would abandon. We trace it and either keep the basin or price the saw cut and the patch.`,
        `Say this plainly: the permit counter for this kitchen is Houston's. It is not ${westU}'s counter. That city permits its own houses, and this block does not use that desk. A cottage in ${rice} is a separate building, often on piers, with a small room and older casing. A house in ${bellaire} is a separate building on a small lot, with that city's own rules. Neither sheet is this slab. Later townhome associations stay on the exterior. Cabinet choices indoors are a cooking question. The ranch from the middle of the century usually has no committee to consult.`,
        `The blocks sit near Brays Bayou. Some residential blocks have a flood history. Others are older slab houses with ordinary wear and no story of water in the kitchen. We ask which this block is before a floor is specified. If water has stood here, the floor specification waits until this pour is dry. Shift-change parking is written into the schedule the same day the container spot is chosen. Parking and tight lots near the hospitals decide where a container can sit. A shift change fills the curb. The truck stop is chosen at the house, rather than from a campus map.`,
        `Hospital-adjacent visits are placed with our office in west Houston using the tollway when Holcombe is the aim. The other way is US-59 toward Holcombe. Request a slot through ${phone}, mention the hospital block, and use ${area.landmark} as the drive's aim. The visit is the house, not the campus. Upper boxes on these houses meet a ceiling height from that era, and the order is written to that height.`,
        `When pipes, wiring, or a wall will change, the permit follows this Houston address. It is not ${westU}'s counter. Measuring the mid-century room is the start. Demolition waits on real orders. Rough-in, cabinet installation, the template, counters, backsplash, flooring, and paint come after, in that order. Gulf humidity can leave wood cabinet doors tight by late summer. A ridge in this concrete can read through new tile. Where a block near Brays Bayou has a flood history, finish flooring stays off until that slab is dry. A window at a kitchen beside the campus is outside those windstorm cities TDI lists in Harris past Highway 146, and flood status is confirmed per address.`,
      ],
      notes: [
        {
          title: 'Houston desk, campus next door',
          body: 'Permits for this kitchen are Houston’s. The city beside these blocks keeps a different counter for its own houses. We name Houston on this address and leave the other desk on the other side of the line.',
        },
        {
          title: 'Concrete under a mid-century basin',
          body: 'The sink stays on its drain, or the slab is cut and patched. The choice is locked on paper ahead of tear-out. Flatness is checked so a hump in the pour does not become a hump in the boxes.',
        },
        {
          title: 'Curbs that fill when shifts change',
          body: 'Hospital parking spills onto tight residential blocks. The container location is chosen for the hour the truck arrives, not for an empty curb in a photograph.',
        },
      ],
      faqs: [
        {
          q: `Which permit counter handles a kitchen in ${area.name}?`,
          a: 'Houston’s counter. The city next to these blocks keeps its own desk for its own houses, and this address does not use it. Later townhomes may also have an association watching the street. A mid-century ranch usually does not. The desk and the association are two questions.',
        },
        {
          q: `What does a mid-century slab mean for relocating a sink in ${area.name}?`,
          a: 'The waste line is under the concrete. Leaving the basin where it is avoids a cut. Moving it means sawing and patching the slab. We level the run the boxes have to sit on, because a ridge in the old pour prints through. The hospital next door does not change that concrete.',
        },
        {
          q: `How should flood history near Brays Bayou be read on blocks in ${area.name}?`,
          a: 'Some residential blocks have a flood history. Others are older slabs with ordinary wear. The bayou is near. It is not one story for every kitchen. We ask what this block did, and the floor specification waits on that answer plus a dry slab if water has stood here.',
        },
        {
          q: `How do townhome associations and hospital parking change a kitchen schedule in ${area.name}?`,
          a: 'Later townhomes often have an association on the exterior. Interior cabinets are a cooking decision on this page. The curb is the practical constraint: tight lots and shift-change parking decide where a container sits. We plan the drop at the house before the delivery day is promised.',
        },
      ],
      facts: [
        { label: 'County', value: `Hospital-side lots rest ${area.county}.` },
        {
          label: 'Houses',
          value: `Beside the campus are ${area.housingShort} and later townhomes, everyday family buildings on slabs.`,
        },
        {
          label: 'Weather',
          value: 'The blocks are near Brays Bayou. Some have a flood history. Others are older slab houses with ordinary wear.',
        },
        {
          label: 'From the office',
          value: `The campus marker keeps ${miles} miles of separation, ${area.direction}, along US-59 toward Holcombe or the tollway.`,
        },
      ],
    },
    es: {
      lede: `Una remodelación de cocina para ${area.name} significa trabajo de losa junto a los hospitales, donde hay casas de losa de mediados de siglo y townhomes posteriores junto al Texas Medical Center. Son edificios familiares de todos los días con el campus de fondo. Elite planea el drenaje para concreto, la banqueta para un cambio de turno y el escritorio de permisos para Houston.`,
      paragraphs: [
        `Las casas en ${area.name} son de mediados de siglo y posteriores, y la losa es la norma. Mover un fregadero significa cortar ese concreto o dejar la línea de desagüe donde está. Una cresta en un vaciado viejo se va a notar en una fila nueva de cajas si se ignora el piso, así que esa fila se nivela mientras todavía es un dibujo. Son casas familiares. El campus médico de al lado no elige la especie de los gabinetes. Las hileras de townhomes de años posteriores a menudo tienen una asociación. Un rancho unifamiliar de mediados de siglo por lo general no tiene comité de diseño. Preguntamos cuál es esta dirección. Las losas de mediados de siglo a menudo guardan el desagüe en una corrida recta que una isla nueva abandonaría. La trazamos y o dejamos el fregadero o cotizamos el corte y el parche.`,
        `Dígalo con claridad: el mostrador de permisos de esta cocina es el de Houston. No es el mostrador de ${westU}. Esa ciudad permite sus propias casas, y esta cuadra no usa ese escritorio. Una cabaña en ${rice} es un edificio aparte, a menudo sobre pilotes, con un cuarto chico y marcos más viejos. Una casa en ${bellaire} es un edificio aparte en un lote chico, con las reglas de esa ciudad. Ninguna de esas láminas es esta losa. Las asociaciones de townhomes posteriores se quedan en el exterior. Elegir gabinetes adentro es una pregunta de cocina. El rancho de mediados de siglo por lo general no tiene comité que consultar.`,
        `Las cuadras quedan cerca de Brays Bayou. Algunas cuadras residenciales tienen historia de inundación. Otras son casas viejas de losa con desgaste ordinario y sin historia de agua en la cocina. Preguntamos cuál es esta cuadra antes de especificar un piso. Si el agua se quedó aquí, la especificación del piso espera a que este vaciado esté seco. El estacionamiento del cambio de turno se escribe en el calendario el mismo día en que se elige el lugar del contenedor. El estacionamiento y los lotes justos cerca de los hospitales deciden dónde puede sentarse un contenedor. Un cambio de turno llena la banqueta. La parada del camión se elige en la casa, en lugar de un mapa del campus.`,
        `Las visitas junto a los hospitales se anotan con nuestra oficina en el oeste de Houston usando el peaje cuando Holcombe es la meta. El otro camino es la US-59 hacia Holcombe. Pida un lugar por el ${phone}, mencione la cuadra del hospital y use ${area.landmark} como meta del viaje. La visita es la casa, no el campus. Los gabinetes de arriba en estas casas encuentran una altura de cielo de esa época, y el pedido se escribe a esa altura.`,
        `Cuando los tubos, el cableado o un muro van a cambiar, el permiso sigue esta dirección de Houston. No es el mostrador de ${westU}. Medir el cuarto de mediados de siglo es el inicio. La demolición espera pedidos reales. La instalación en bruto, la colocación de gabinetes, la plantilla, las cubiertas, el backsplash, el piso y la pintura vienen luego, en ese orden. La humedad del Golfo puede dejar apretadas las puertas de madera de los gabinetes al final del verano. Una cresta en este concreto puede leerse en la loseta nueva. Donde una cuadra cerca de Brays Bayou tiene historia de inundación, el piso nuevo espera a que esa losa esté seca. Una ventana en una cocina junto al campus queda fuera de las ciudades de viento de Harris que TDI coloca más allá de la Highway 146. La zona de inundación se confirma por dirección.`,
      ],
      notes: [
        {
          title: 'Escritorio de Houston, campus al lado',
          body: 'Los permisos de esta cocina son de Houston. La ciudad junto a estas cuadras tiene otro mostrador para sus propias casas. Nombramos Houston en esta dirección y dejamos el otro escritorio del otro lado de la línea.',
        },
        {
          title: 'Concreto bajo un fregadero de mediados de siglo',
          body: 'El fregadero se queda en su drenaje, o la losa se corta y se parcha. La decisión se cierra en el papel antes del desmonte. Se revisa la planicidad para que una joroba del vaciado no se vuelva una joroba en las cajas.',
        },
        {
          title: 'Banquetas que se llenan cuando cambia el turno',
          body: 'El estacionamiento del hospital se derrama en cuadras residenciales justas. El lugar del contenedor se elige para la hora en que llega el camión, no para una banqueta vacía en una fotografía.',
        },
      ],
      faqs: [
        {
          q: `¿Qué mostrador de permisos atiende una cocina en ${area.name}?`,
          a: 'El mostrador de Houston. La ciudad junto a estas cuadras tiene su propio escritorio para sus propias casas, y esta dirección no lo usa. Los townhomes posteriores también pueden tener una asociación mirando la calle. Un rancho de mediados de siglo por lo general no. El escritorio y la asociación son dos preguntas.',
        },
        {
          q: `¿Qué significa una losa de mediados de siglo para reubicar un fregadero en ${area.name}?`,
          a: 'La línea de desagüe está bajo el concreto. Dejar el fregadero donde está evita un corte. Moverlo significa aserrar y parchar la losa. Nivelamos la hilera donde tienen que sentarse las cajas, porque una cresta del vaciado viejo se marca. El hospital de al lado no cambia ese concreto.',
        },
        {
          q: `¿Cómo se lee la historia de inundación cerca de Brays Bayou en las cuadras de ${area.name}?`,
          a: 'Algunas cuadras residenciales tienen historia de inundación. Otras son losas viejas con desgaste ordinario. El bayou está cerca. No es una sola historia para cada cocina. Preguntamos qué hizo esta cuadra, y la especificación del piso espera esa respuesta y una losa seca si el agua se quedó aquí.',
        },
        {
          q: `¿Cómo cambian el calendario de una cocina las asociaciones de townhomes y el estacionamiento de hospitales en ${area.name}?`,
          a: 'Los townhomes posteriores a menudo tienen una asociación en el exterior. Los gabinetes interiores son una decisión de cocina en esta página. La banqueta es el límite práctico: lotes justos y el estacionamiento del cambio de turno deciden dónde se sienta un contenedor. Planeamos la descarga en la casa antes de prometer el día de entrega.',
        },
      ],
      facts: [
        { label: 'Condado', value: 'Los lotes del lado de los hospitales están en el condado de Harris.' },
        {
          label: 'Casas',
          value:
            'Junto al campus hay casas de losa de mediados de siglo y townhomes posteriores, edificios familiares de todos los días sobre losa.',
        },
        {
          label: 'Clima',
          value:
            'Las cuadras están cerca de Brays Bayou. Algunas tienen historia de inundación. Otras son casas viejas de losa con desgaste ordinario.',
        },
        {
          label: 'Desde la oficina',
          value: `La referencia del campus guarda ${miles} millas de separación, al este de la oficina, por la US-59 hacia Holcombe o por el peaje.`,
        },
      ],
    },
  };
}

export const group1: Record<string, KitchenBuilder> = {
  houston,
  'the-heights': heights,
  'river-oaks': riverOaks,
  montrose,
  meyerland,
  'rice-village': riceVillage,
  'upper-kirby': upperKirby,
  'medical-center': medicalCenter,
};

const skippedSuppliers = { item: 6, why: 'Nearby suppliers are omitted. No store or brand is named.' };
const skippedPhotos = { item: 9, why: 'No photos are added.' };

function skippedJob(place: string) {
  return {
    item: 8,
    why: `No dated kitchen job in the repo is in ${place}. Crosby and the generic Houston kitchen galleries are not dated city jobs, and the Shronda case study has no address and no date.`,
  };
}

export const coverage1: Record<string, { included: number[]; skipped: { item: number; why: string }[] }> = {
  houston: { included: [1, 2, 3, 4, 5, 7], skipped: [skippedSuppliers, skippedJob('Houston'), skippedPhotos] },
  'the-heights': {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('The Heights'), skippedPhotos],
  },
  'river-oaks': {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('River Oaks'), skippedPhotos],
  },
  montrose: { included: [1, 2, 3, 4, 5, 7], skipped: [skippedSuppliers, skippedJob('Montrose'), skippedPhotos] },
  meyerland: {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('Meyerland'), skippedPhotos],
  },
  'rice-village': {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('Rice Village'), skippedPhotos],
  },
  'upper-kirby': {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('Upper Kirby'), skippedPhotos],
  },
  'medical-center': {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [skippedSuppliers, skippedJob('the Medical Center area'), skippedPhotos],
  },
};
