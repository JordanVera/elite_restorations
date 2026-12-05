import { areaMiles, type AreaProfile } from '@/lib/local/areas';
import type { KitchenBuilder, KitchenCityCopy } from '@/lib/local/kitchen/types';
import { site } from '@/lib/site';

/**
 * Beats: 1 housing, 2 foundation, 3 flood and climate, 4 permits,
 * 5 humidity and materials, 6 suppliers, 7 street-facing glass where
 * the profile has an association, 8 finished kitchen, 9 photos,
 * 10 sequence, 11 wind, 12 miles, office, and phone.
 */
function jerseyVillage(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Jersey Village starts with a brick ranch that was built as a closed cooking room. The sink, the range, and the refrigerator often still sit in one line on a slab from the 1960s or 1970s, and the living room is on the far side of a wall that may stay or may come out.`,
      paragraphs: [
        `Jersey Village is its own city along US 290, between Jones Road and the Sam Houston Tollway. Houses are mostly brick ranches and two-story plans from the 1960s through the 1980s, on concrete slabs and slightly larger lots. Copperfield, the Energy Corridor, and Houston are the nearby communities, and a kitchen on those streets is a different house. Many original ranch kitchens here were updated in pieces and remain partly closed off from the living room. A new dishwasher or a later counter did not always change the walls.`,
        `Those slabs are conventional pours. There is no post-tension cable to locate before a drain cut. Moving the sink still means sawing concrete and patching it, and the old surface is often not flat. A ridge the old floor hid will show up in a new cabinet run and in the finished floor. Leaving the basin on the plumbing already in the pour avoids the saw. That choice is made while the galley walls are still standing, because an island changes where people stand between the refrigerator and the range.`,
        `A Houston permit does not cover an address inside the Jersey Village city limit. The paperwork goes to this city hall, which is a different counter from a Houston address a few blocks outside the limit on Senate Avenue or Jones Road. Plumbing, a new circuit, or a wall that comes out is what brings the city counter into the schedule.`,
        `White Oak Bayou runs through the middle of the city. Low streets along that bayou have flooded more than once, including in 2016 and 2017. That pair of years is the history we repeat, and it does not mean every lot took water. Limbs from the trees along the bayou land in roof valleys. Those limbs are an exterior fact. Inside, the kitchen problem is still the drain, humidity on the cabinet boxes, and whether the slab is level enough for a long run of doors.`,
        `Measuring comes before any box leaves the room. We record corners that wandered off a right angle, door swings, appliance widths, and the floor height where a new opening would meet the living room. Storage, a place to set groceries, and how many people actually cook belong on the same drawing. Demolition waits until the cabinet order and the real lead times are known. August heat is the test the doors are designed against, and that choice is locked before the order. Edge profile, wall tile, task lighting, and the finish that steps across the threshold are settled while the old room can still make breakfast. Exterior openings on these ranches sit outside the Gulf-county windstorm map and outside the Harris cities east of Highway 146.`,
        `The straight-line distance to Jersey Village City Hall is about ${miles} miles, northeast from the west side. Highway 6 or the Beltway carries the drive until it meets US 290. Traffic makes arrival a window. Work is queued beside our office in west Houston (77082). Ring ${phone} early to set a measuring morning, and say whether the hope is an opening or a galley that stays.`,
      ],
      notes: [
        {
          title: `Closed ranch galley`,
          body: `A ranch kitchen from this era is often still a galley or a room with a door. Partial updates left the partitions. We draw the walk from the sink to the range before anyone prices the removal of those walls.`,
        },
        {
          title: `Slab without cables`,
          body: `When a drain has to move, the cut is ordinary concrete. No cables need to be found first. Flatness is the harder item, because a hump in the pour becomes a hump in the new floor and in the toe kicks.`,
        },
        {
          title: `Bayou and valleys`,
          body: `Limbs in the valleys are a roof item. They do not set the cabinet layout. If water from a low street reached this house in 2016 or 2017, say so at the visit so the floor assembly matches a slab that has been wet. Other blocks are not assumed to match.`,
        },
      ],
      faqs: [
        {
          q: `Will the original cooking room stay separate?`,
          a: `It can. Plenty of these kitchens are still partly closed off from the living room, and some households want the door to remain. Others want the range to face people in the next room. We look at whether the wall carries load, where the duct runs, and whether the drain already in the pour can carry the new triangle. The decision is written for this address before anything is torn out.`,
        },
        {
          q: `Which counter reviews a kitchen inside the city limit?`,
          a: `This city hall does. Outside paperwork stops at the limit, even when the next block on Senate Avenue or Jones Road feels like the same street. We read the legal address before rough plumbing or a new circuit is drawn.`,
        },
        {
          q: `What changes if the sink moves into an island?`,
          a: `The new drain has to reach the plumbing that is already under the slab. On these conventional pours we cut, patch, and level the patch so plank or tile does not rock. Cable stories from newer communities are not the typical ranch here. We still look, because an addition can differ from the original pour. If the move is the costly part and you do not need it, the sink stays and the boxes are designed around that drain.`,
        },
        {
          q: `How should humidity and bayou trees enter the plan?`,
          a: `Gulf humidity is why door gaps are chosen before the order, so the first hot month is not the morning a rub appears. Limbs in the valleys sit outside the cooking room. They matter if the roof has been letting water into a ceiling we are about to close. Mention a stain or a soft spot when you set the visit. What we rebuild indoors is the runs, the work surface, illumination, and the joint in the floor.`,
        },
      ],
      facts: [
        { label: `County`, value: `Incorporated Harris County ground with a hall of its own.` },
        { label: `Houses`, value: `Mid-century brick, ranch and two-story, on plain slabs and roomier lots.` },
        { label: `Weather`, value: `Bayou low streets took water in 2016 and 2017. Tree limbs reach the valleys.` },
        { label: `From the office`, value: `Measured to the hall: ${miles} miles, northeast bearing, Highway 6 or the Beltway out to US 290.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Jersey Village empieza con un rancho de ladrillo que se construyó como un cuarto de cocina cerrado. El fregadero, la estufa y el refrigerador a menudo siguen en una sola línea sobre una losa de los años 1960 o 1970, y la sala queda al otro lado de un muro que puede quedarse o puede salir.`,
      paragraphs: [
        `Jersey Village es su propia ciudad a lo largo de US 290, entre Jones Road y el Sam Houston Tollway. Las casas son sobre todo ranchos de ladrillo y plantas de dos pisos de los años 1960 a los 1980, sobre losas de concreto y lotes un poco más grandes. Copperfield, el Energy Corridor y Houston son las comunidades cercanas, y una cocina en esas calles es otra casa. Muchas cocinas originales de rancho aquí se actualizaron por partes y siguen en parte cerradas respecto a la sala. Un lavavajillas nuevo o una cubierta posterior no siempre cambió los muros.`,
        `Esas losas son colados convencionales. No hay cable postensado que localizar antes de un corte de desagüe. Mover el fregadero sigue significando cortar concreto y parcharlo, y la superficie vieja a menudo no está plana. Una cresta que el piso viejo ocultaba se notará en una corrida nueva de gabinetes y en el piso terminado. Dejar la tarja sobre la plomería que ya está en el colado evita la sierra. Esa decisión se toma mientras los muros del pasillo de cocina siguen en pie, porque una isla cambia dónde se para la gente entre el refrigerador y la estufa.`,
        `Un permiso de Houston no cubre una dirección dentro del límite de la ciudad de Jersey Village. El papeleo va a este ayuntamiento, que es un mostrador distinto del de una dirección de Houston a unas cuadras fuera del límite en Senate Avenue o Jones Road. La plomería, un circuito nuevo o un muro que sale es lo que mete el mostrador de la ciudad en el calendario.`,
        `White Oak Bayou cruza por el medio de la ciudad. Las calles bajas a lo largo de ese bayou se han inundado más de una vez, incluso en 2016 y 2017. Ese par de años es la historia que repetimos, y no significa que cada lote tomó agua. Ramas de los árboles a lo largo del bayou caen en los valles del techo. Esas ramas son un hecho exterior. Adentro, el problema de la cocina sigue siendo el desagüe, la humedad en las cajas de los gabinetes y si la losa está lo bastante nivelada para una corrida larga de puertas.`,
        `Medir viene antes de que cualquier caja salga del cuarto. Registramos esquinas que se desviaron de un ángulo recto, el giro de las puertas, los anchos de los aparatos y la altura del piso donde una abertura nueva encontraría la sala. El almacenamiento, un lugar para dejar las compras y cuántas personas cocinan de verdad van en el mismo dibujo. La demolición espera hasta que se conocen el pedido de gabinetes y los plazos reales. El calor de agosto es la prueba contra la que se diseñan las puertas, y esa elección queda fija antes del pedido. El perfil del canto, el azulejo de pared, la luz de trabajo y el acabado que cruza el umbral se resuelven mientras el cuarto viejo todavía puede preparar el desayuno. Las aberturas exteriores de estos ranchos quedan fuera del mapa de viento de los condados del Golfo y fuera de las ciudades de Harris al este de Highway 146.`,
        `La distancia en línea recta hasta Jersey Village City Hall es de unos ${miles} millas, al noreste desde el lado oeste. Highway 6 o el Beltway llevan el trayecto hasta que se encuentra con US 290. El tráfico hace de la llegada una ventana. El trabajo se agenda junto a nuestra oficina en el oeste de Houston (77082). Llame ${phone} temprano para fijar una mañana de medición, y diga si la esperanza es una abertura o un pasillo de cocina que se queda.`,
      ],
      notes: [
        {
          title: `Pasillo de rancho cerrado`,
          body: `Una cocina de rancho de esta época a menudo sigue siendo un pasillo o un cuarto con puerta. Las actualizaciones parciales dejaron los tabiques. Dibujamos el recorrido del fregadero a la estufa antes de que alguien ponga precio a quitar esos muros.`,
        },
        {
          title: `Losa sin cables`,
          body: `Cuando un desagüe tiene que moverse, el corte es concreto ordinario. No hay cables que encontrar primero. La planitud es lo más difícil, porque un lomo en el colado se vuelve un lomo en el piso nuevo y en los zócalos.`,
        },
        {
          title: `Bayou y valles`,
          body: `Las ramas en los valles son un asunto del techo. No fijan la distribución de los gabinetes. Si el agua de una calle baja llegó a esta casa en 2016 o 2017, dígalo en la visita para que el ensamble del piso coincida con una losa que se mojó. No se supone que las otras cuadras coincidan.`,
        },
      ],
      faqs: [
        {
          q: `¿El cuarto de cocina original se queda separado?`,
          a: `Puede quedarse. Muchas de estas cocinas siguen en parte cerradas respecto a la sala, y algunos hogares quieren que la puerta permanezca. Otros quieren que la estufa mire a la gente del cuarto de al lado. Vemos si el muro carga, por dónde corre el ducto y si el desagüe que ya está en el colado puede servir al triángulo nuevo. La decisión se escribe para esta dirección antes de demoler nada.`,
        },
        {
          q: `¿Qué mostrador revisa una cocina dentro del límite de la ciudad?`,
          a: `Este ayuntamiento. El papeleo de afuera se detiene en el límite, aunque la cuadra siguiente en Senate Avenue o Jones Road parezca la misma calle. Leemos la dirección legal antes de dibujar la plomería en bruto o un circuito nuevo.`,
        },
        {
          q: `¿Qué cambia si el fregadero se muda a una isla?`,
          a: `El desagüe nuevo tiene que alcanzar la plomería que ya está bajo la losa. En estos colados convencionales cortamos, parchamos y nivelamos el parche para que la duela o el azulejo no se balancee. Las historias de cables de comunidades más nuevas no son el rancho típico de aquí. Aun así miramos, porque una ampliación puede diferir del colado original. Si el traslado es la parte costosa y usted no lo necesita, el fregadero se queda y las cajas se diseñan alrededor de ese desagüe.`,
        },
        {
          q: `¿Cómo deben entrar la humedad y los árboles del bayou en el plan?`,
          a: `La humedad del Golfo es la razón de elegir las holguras de las puertas antes del pedido, para que el primer mes caliente no sea la mañana en que aparece un roce. Las ramas en los valles quedan fuera del cuarto de cocina. Importan si el techo ha estado dejando pasar agua a un plafón que estamos por cerrar. Mencione una mancha o un punto blando cuando fije la visita. Lo que reconstruimos adentro son las corridas, la superficie de trabajo, la iluminación y la junta del piso.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Terreno incorporado del condado de Harris, con un ayuntamiento propio.` },
        { label: `Casas`, value: `Ladrillo de mediados de siglo, rancho y dos pisos, sobre losas sencillas y lotes más amplios.` },
        { label: `Clima`, value: `Las calles bajas del bayou tomaron agua en 2016 y 2017. Las ramas de los árboles llegan a los valles.` },
        { label: `Desde la oficina`, value: `Medido hasta el ayuntamiento: ${miles} millas, rumbo noreste, Highway 6 o el Beltway hasta US 290.` },
      ],
    },
  };
}

function towneLake(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Towne Lake covers a house that already opens the cooking area toward the people standing nearby. Two-story plans began rising around 2008 on the north side of US 290, beside the water that sits between Tuckerton Road and Mueschke Road.`,
      paragraphs: [
        `Towne Lake is a master-planned community, not a city. Most addresses fall in unincorporated Harris County, so the permit follows the legal lot rather than a community desk or an automatic City of Houston approval. Bridgeland, Copperfield, and Jersey Village are the nearby names on our map, and none of them shares this lake layout. Kitchens here were built open. The work is usually a new run of cabinets, a different island, or a drain that someone hopes to slide, not the removal of a ranch wall that was never there.`,
        `Many of the slabs around the water are post-tension, with cables buried in the concrete. That is a different plate from a conventional 1980s pour. Cutting a cable is dangerous and it damages the slab. We locate the cables before a sink drain is drawn in a new spot. If a cable owns the place you wanted, the drawing changes on paper. A shower or a sink that stays on its present drain does not need the slab cut at all. That option stays available, and it is often the cleaner one.`,
        `Harris County requires a permit when development happens in the county. Work that actually sits in the floodplain also needs a floodplain development permit. Ordinary rain collects in the lake and the detention around it, which is a different water story from Cypress Creek south of US 290. Holding rain in the lake is not the same claim as saying every homesite is floodplain. We ask about the lot.`,
        `If an HOA is on the section, ask about glazing the street can see, and leave indoor cabinet faces off that form. A building permit shows up when plumbing, wiring, or structure changes. We sort those two tracks after the walkthrough, so the calendar carries a permit solely when the scope triggers one. Large cut-up roofs, including planes over the garage that Tuckerton Road does not reveal, are outside the cooking-room drawing except where a leak has already reached the ceiling.`,
        `Summer moisture still reaches the boxes. We specify cabinet construction for a humid August before the order is placed, so doors are not tuned only for a dry installation morning. Stone thickness, the splash joint, and the finish at the threshold into the next room are chosen together. An island that blocks the refrigerator is cheaper to erase on the drawing than to discover after the boxes arrive. A window or door through an outside wall beside the water falls beyond the coastal counties in that windstorm program and beyond the Highway 146 list.`,
        `The pin for distance is the lake itself, ${miles} miles north of our west-side desk, counted in a straight line. The drive takes US 290 northwest and then Tuckerton Road. Mileage does not decide whether a cable can be avoided. Scheduling lives alongside our office in west Houston (77082). Phone ${phone} naming the section beside the water so the walkthrough lands on the right street.`,
      ],
      notes: [
        {
          title: `Cables under the pour`,
          body: `A relocated basin means the cables are found before anyone cuts. Spray paint on a guess is not a location method we will use. If the cables occupy the island footprint, the footprint shifts on the plan and the drain stays put.`,
        },
        {
          title: `Open since the build`,
          body: `These kitchens did not start as closed galleys. The path from the refrigerator to the range is already a social room. We redraw storage and the landing space for groceries without pretending a wall has to come down first.`,
        },
        {
          title: `Lake and detention`,
          body: `Ordinary storms sit in the lake and the ponds built with it. That is not Cypress Creek. Bring any history of water at the threshold or in the garage. We will not treat a dry cul-de-sac as if it were the water's edge.`,
        },
      ],
      faqs: [
        {
          q: `Can the island drain move without cutting cable?`,
          a: `Only when the existing drain already serves the new spot, or when a mapped gap in the cables lets a short cut stay clear. We trace the present plumbing on site and say which case this slab is. Keeping the sink where it was originally set remains a sound layout when the slide is the expensive part and the walk still works.`,
        },
        {
          q: `Does the association approve cabinet choices?`,
          a: `Glazing the street can see is the general HOA question. Indoor cabinet faces are not that form. A permit is the county question, and it follows the address because this community is not a city. We name the track, association or county, after we see whether pipes or wires move.`,
        },
        {
          q: `What should be measured before orders go in?`,
          a: `Walls that miss a right angle, the real appliance openings, door swings into the island, and the floor height at the family-room joint. Those numbers become the cabinet order. Lead times are spoken out loud before the old run is hauled off. A sample door is not a schedule.`,
        },
        {
          q: `Why specify boxes for August heat?`,
          a: `Wood moves in Gulf humidity. A box that was tight on a dry morning can rub by late summer if the spec ignored that. We also talk through how stone and grout are cleaned, as care, not as a promise that a kitchen never needs a wipe or a hinge adjustment. The walkthrough is where this room's materials get named.`,
        },
      ],
      facts: [
        { label: `County`, value: `Master-planned tracts in unincorporated Harris County, north of US 290, without a city hall.` },
        { label: `Houses`, value: `Two-story builds from about 2008, cables in many lakeside slabs.` },
        { label: `Weather`, value: `Ordinary rain sits in the lake and the detention. That is not the creek story south of US 290.` },
        { label: `From the office`, value: `Plotted to the water: ${miles} miles north, US 290 northwest, then Tuckerton Road.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Towne Lake cubre una casa que ya abre el área de cocinar hacia las personas que están cerca. Las plantas de dos pisos empezaron a levantarse alrededor de 2008 en el lado norte de US 290, junto al agua que queda entre Tuckerton Road y Mueschke Road.`,
      paragraphs: [
        `Towne Lake es una comunidad planeada, no una ciudad. La mayoría de las direcciones caen en el condado de Harris no incorporado, así que el permiso sigue al lote legal y no a un escritorio de la comunidad ni a una aprobación automática de la Ciudad de Houston. Bridgeland, Copperfield y Jersey Village son los nombres cercanos en nuestro mapa, y ninguno comparte esta disposición del lago. Las cocinas de aquí se construyeron abiertas. El trabajo suele ser una corrida nueva de gabinetes, una isla distinta o un desagüe que alguien espera deslizar, no quitar un muro de rancho que nunca estuvo.`,
        `Muchas de las losas alrededor del agua son postensadas, con cables enterrados en el concreto. Esa es una placa distinta de un colado convencional de los años 1980. Cortar un cable es peligroso y daña la losa. Localizamos los cables antes de dibujar el desagüe del fregadero en un sitio nuevo. Si un cable ocupa el lugar que usted quería, el dibujo cambia en el papel. Una regadera o un fregadero que se queda en su desagüe actual no necesita que se corte la losa. Esa opción sigue disponible, y a menudo es la más limpia.`,
        `El condado de Harris exige un permiso cuando hay desarrollo en el condado. El trabajo que de verdad está en la llanura de inundación también necesita un permiso de desarrollo en llanura de inundación. La lluvia ordinaria se junta en el lago y en la detención que lo rodea, y esa es una historia de agua distinta de Cypress Creek al sur de US 290. Retener la lluvia en el lago no es lo mismo que decir que cada lote es llanura de inundación. Preguntamos por el lote.`,
        `Si hay una HOA en la sección, pregunte por el vidrio que la calle puede ver, y deje las caras interiores de los gabinetes fuera de ese formulario. Un permiso de construcción aparece cuando cambian la plomería, el cableado o la estructura. Separamos esas dos vías después del recorrido, para que el calendario lleve un permiso solo cuando el alcance lo dispara. Los techos grandes y recortados, incluso los planos sobre el garaje que Tuckerton Road no revela, quedan fuera del dibujo del cuarto de cocina, salvo donde una fuga ya llegó al plafón.`,
        `La humedad del verano todavía llega a las cajas. Especificamos la construcción de los gabinetes para un agosto húmedo antes de hacer el pedido, para que las puertas no se ajusten solo para una mañana de instalación seca. El espesor de la piedra, la junta del salpicadero y el acabado en el umbral hacia el cuarto de al lado se eligen juntos. Una isla que bloquea el refrigerador es más barata de borrar en el dibujo que de descubrir después de que llegan las cajas. Una ventana o una puerta a través de un muro exterior junto al agua cae más allá de los condados costeros de ese programa de viento y más allá de la lista de Highway 146.`,
        `El punto de la distancia es el lago mismo, ${miles} millas al norte de nuestro escritorio del lado oeste, contadas en línea recta. El trayecto toma US 290 hacia el noroeste y luego Tuckerton Road. El kilometraje no decide si un cable se puede evitar. La agenda vive al lado de nuestra oficina en el oeste de Houston (77082). El teléfono ${phone} sirve para nombrar la sección junto al agua, de modo que el recorrido caiga en la calle correcta.`,
      ],
      notes: [
        {
          title: `Cables bajo el colado`,
          body: `Una tarja reubicada significa que los cables se encuentran antes de que alguien corte. Pintura en aerosol sobre una suposición no es un método de localización que vayamos a usar. Si los cables ocupan la huella de la isla, la huella se mueve en el plano y el desagüe se queda.`,
        },
        {
          title: `Abierta desde la obra`,
          body: `Estas cocinas no empezaron como pasillos cerrados. El camino del refrigerador a la estufa ya es un cuarto social. Redibujamos el almacenamiento y el espacio para dejar las compras sin fingir que primero hay que tumbar un muro.`,
        },
        {
          title: `Lago y detención`,
          body: `Las tormentas ordinarias se quedan en el lago y en los estanques construidos con él. Eso no es Cypress Creek. Traiga cualquier historia de agua en el umbral o en el garaje. No trataremos un retorno seco como si fuera la orilla del agua.`,
        },
      ],
      faqs: [
        {
          q: `¿El desagüe de la isla puede moverse sin cortar un cable?`,
          a: `Solo cuando el desagüe existente ya sirve al sitio nuevo, o cuando un hueco mapeado en los cables deja libre un corte corto. Trazamos la plomería actual en el sitio y decimos cuál es el caso de esta losa. Dejar el fregadero donde se colocó al principio sigue siendo una distribución sensata cuando el deslizamiento es la parte cara y el recorrido todavía funciona.`,
        },
        {
          q: `¿La asociación aprueba las elecciones de gabinetes?`,
          a: `El vidrio que la calle puede ver es la pregunta general de la HOA. Las caras interiores de los gabinetes no son ese formulario. El permiso es la pregunta del condado, y sigue a la dirección porque esta comunidad no es una ciudad. Nombramos la vía, asociación o condado, después de ver si se mueven tubos o cables.`,
        },
        {
          q: `¿Qué hay que medir antes de que entren los pedidos?`,
          a: `Muros que no dan un ángulo recto, las aberturas reales de los aparatos, el giro de las puertas hacia la isla y la altura del piso en la junta con el family room. Esos números se vuelven el pedido de gabinetes. Los plazos se dicen en voz alta antes de llevarse la corrida vieja. Una puerta de muestra no es un calendario.`,
        },
        {
          q: `¿Por qué especificar las cajas para el calor de agosto?`,
          a: `La madera se mueve con la humedad del Golfo. Una caja que estaba justa en una mañana seca puede rozar a finales del verano si la especificación ignoró eso. También hablamos de cómo se limpian la piedra y la junta, como cuidado, no como una promesa de que una cocina nunca necesita un trapo o un ajuste de bisagra. El recorrido es donde se nombran los materiales de este cuarto.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Fraccionamientos planeados en el condado de Harris no incorporado, al norte de US 290, sin ayuntamiento.` },
        { label: `Casas`, value: `Construcciones de dos pisos desde cerca de 2008, con cables en muchas losas junto al lago.` },
        { label: `Clima`, value: `La lluvia ordinaria se queda en el lago y en la detención. Esa no es la historia del arroyo al sur de US 290.` },
        { label: `Desde la oficina`, value: `Trazado hasta el agua: ${miles} millas al norte, US 290 hacia el noroeste y luego Tuckerton Road.` },
      ],
    },
  };
}

function bridgeland(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Bridgeland depends on which village the house is in, because the ground and the floor plan are not one product with a single name on the gate. The community sits north of US 290, along Fry Road and Mason Road, with several villages rather than one shared slab.`,
      paragraphs: [
        `Bridgeland places Creekland nearer Cypress Creek, Lakeland around the lakes, and Parkland and Prairieland on more open prairie. Newer slabs are often post-tension. Towne Lake, Katy, and Copperfield are the other areas written up beside this one, and a kitchen written for one of them does not transfer to a lot beside this creek. The houses are recent two-story plans. Cooking areas were built open onto the gathering room, so the job is usually cabinets, the island, light, and a drain question, not a closed ranch waiting to be discovered.`,
        `Cables in a post-tension pour have to be located before a sink is slid across the room. Cutting one is dangerous and it harms the slab. A layout that keeps the drain where the original plumbing sits does not need that cut. If those cables sit under the island you sketched, the sketch yields while it is still paper. An older conventional pour is not the usual Bridgeland house, and we do not assume a cable pattern until we see this foundation.`,
        `This is not a city. Addresses are commonly in unincorporated Harris County, and the permit is the county or whichever city actually contains the lot. Harris County expects a permit for development out in the county. A distinct floodplain development permit is pulled if this particular job sits in mapped floodplain. Creekland lots nearer the creek are where that question is worth asking. A house on the open prairie is not automatically the same case, and detention lakes take ordinary rain without putting every village in the floodplain.`,
        `Village associations, where they exist, care about glass on the public side, not the cooking layout. South and west roof slopes age faster on the large cut-up roofs, with dormers and garage planes the front elevation hides. That is roofing context. It enters the kitchen only if water has already stained the ceiling we would close up.`,
        `We field-measure the open room you cook in: where people stand, where the refrigerator door swings toward the island, and whether a pantry steals the landing for groceries. Out-of-square corners get written down even in a young house. Cabinet boxes are chosen for humid months before demolition is on the calendar. Splash tile, counter thickness, and the floor joint into the gathering room are chosen together, before install morning. Village glass that faces the weather is not in the Gulf counties covered by that windstorm program, and it is not in the Highway 146 set.`,
        `Lake Bridgeland is the distance pin, ${miles} miles north of the desk on the west side, counted as a straight line. US 290 toward Fry Road is the drive people actually make. The line understates a rush-hour evening. We keep the calendar within our office in west Houston (77082). Dial ${phone} prior to ordering anything the street would see, and name the village so the visit starts on the right ground.`,
      ],
      notes: [
        {
          title: `Four village grounds`,
          body: `Creekland, Lakeland, Parkland, and Prairieland do not share one soil story. The creek edge, the lake lots, and the prairie pads drain differently. We ask which village and what the lot did in a hard rain before we talk about a floor that can go down.`,
        },
        {
          title: `Street-facing glass`,
          body: `Public-side glass is the association question in a village that has one. Decisions inside the cooking space stay on another list. Mixing the lists is how the room waits on an exterior comment.`,
        },
        {
          title: `Cables before a slide`,
          body: `Post-tension steel is mapped before a drain is promised in a new place. If the map says no, the sink remains and the island is drawn around the present plumbing. Paper is the cheap place to lose an idea.`,
        },
      ],
      faqs: [
        {
          q: `How do the villages change a kitchen drawing?`,
          a: `They change the water question and sometimes the slab generation, not the brand of hinge. A lot next to the Cypress Creek greenway is different ground from a pad in the middle of a village. We still measure the room itself. Open plans can hide an out-of-square wall, and an island that crowds the refrigerator is a drawing error we would rather erase early.`,
        },
        {
          q: `Who permits work when there is no city hall here?`,
          a: `The legal address does. Many lots are unincorporated Harris County. Some edges can fall inside a city, which is why we read the jurisdiction before materials are ordered. Paper for floodplain development is attached only if the lot under this scope is mapped that way. The community name does not issue a permit of its own.`,
        },
        {
          q: `What does the association actually want to see?`,
          a: `What the street sees in the glass is the general association item. The cooking room rarely rides on that review. A permit is separate and appears when plumbing, electrical, or a structural wall changes. We say which of those this plan triggers after the site look.`,
        },
        {
          q: `When is demolition allowed to start?`,
          a: `After the layout, the cable decision, and the true shop durations are known. We do not pull boxes out to see what the slab thinks. The dumpster has to fit the lot, and the other trades need a sequence they can follow. Measure first, decide what plumbing can move, choose the surfaces, then open the room.`,
        },
      ],
      facts: [
        { label: `County`, value: `Village tracts, commonly unincorporated Harris County, above the creek.` },
        { label: `Houses`, value: `Recent two-story slabs, cables common, in Creekland, Lakeland, Parkland, and Prairieland.` },
        { label: `Weather`, value: `Creek along the south. Lakes take daily rain. Prairie pads are a different question, and not every lot is floodplain.` },
        { label: `From the office`, value: `Pinned on the lake: ${miles} miles northward by US 290 toward Fry Road.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Bridgeland depende de en qué villa está la casa, porque el suelo y la planta no son un solo producto con un solo nombre en la entrada. La comunidad queda al norte de US 290, a lo largo de Fry Road y Mason Road, con varias villas en lugar de una sola losa compartida.`,
      paragraphs: [
        `Bridgeland coloca Creekland más cerca de Cypress Creek, Lakeland alrededor de los lagos, y Parkland y Prairieland en una pradera más abierta. Las losas más nuevas a menudo son postensadas. Towne Lake, Katy y Copperfield son las otras áreas escritas junto a esta, y una cocina escrita para una de ellas no se transfiere a un lote junto a este arroyo. Las casas son plantas recientes de dos pisos. Las áreas de cocinar se construyeron abiertas hacia el cuarto de reunión, así que el trabajo suele ser gabinetes, la isla, la luz y una pregunta de desagüe, no un rancho cerrado que hay que descubrir.`,
        `Los cables de un colado postensado tienen que localizarse antes de deslizar un fregadero al otro lado del cuarto. Cortar uno es peligroso y daña la losa. Una distribución que deja el desagüe donde está la plomería original no necesita ese corte. Si esos cables quedan bajo la isla que usted bosquejó, el bosquejo cede mientras sigue siendo papel. Un colado convencional más viejo no es la casa usual de Bridgeland, y no suponemos un patrón de cables hasta ver esta cimentación.`,
        `Esto no es una ciudad. Las direcciones suelen estar en el condado de Harris no incorporado, y el permiso es del condado o de la ciudad que de verdad contiene el lote. El condado de Harris espera un permiso para el desarrollo en el condado. Se saca un permiso distinto de desarrollo en llanura de inundación si este trabajo en particular está en llanura de inundación mapeada. Los lotes de Creekland más cerca del arroyo son donde vale la pena hacer esa pregunta. Una casa en la pradera abierta no es automáticamente el mismo caso, y los lagos de detención toman la lluvia ordinaria sin meter a cada villa en la llanura de inundación.`,
        `Las asociaciones de las villas, donde existen, se ocupan del vidrio del lado público, no de la distribución de la cocina. Las pendientes sur y oeste del techo envejecen más rápido en los techos grandes y recortados, con buhardillas y planos de garaje que la fachada esconde. Eso es contexto de techado. Entra en la cocina solo si el agua ya manchó el plafón que cerraríamos.`,
        `Medimos en el sitio el cuarto abierto donde usted cocina: dónde se para la gente, hacia dónde gira la puerta del refrigerador respecto a la isla y si una despensa le quita el lugar de dejar las compras. Las esquinas fuera de escuadra se anotan incluso en una casa joven. Las cajas de los gabinetes se eligen para los meses húmedos antes de que la demolición esté en el calendario. El azulejo del salpicadero, el espesor de la cubierta y la junta del piso hacia el cuarto de reunión se eligen juntos, antes de la mañana de instalación. El vidrio de la villa que da al clima no está en los condados del Golfo cubiertos por ese programa de viento, y no está en el conjunto de Highway 146.`,
        `Lake Bridgeland es el punto de la distancia, ${miles} millas al norte del escritorio del lado oeste, contadas en línea recta. US 290 hacia Fry Road es el trayecto que la gente hace de verdad. La línea subestima una tarde de hora pico. Guardamos el calendario dentro de nuestra oficina en el oeste de Houston (77082). Marque ${phone} antes de pedir cualquier cosa que la calle vería, y nombre la villa para que la visita empiece en el terreno correcto.`,
      ],
      notes: [
        {
          title: `Cuatro suelos de villa`,
          body: `Creekland, Lakeland, Parkland y Prairieland no comparten una sola historia de suelo. El borde del arroyo, los lotes del lago y las plataformas de la pradera drenan de modo distinto. Preguntamos qué villa es y qué hizo el lote en una lluvia fuerte antes de hablar de un piso que pueda irse.`,
        },
        {
          title: `Vidrio hacia la calle`,
          body: `El vidrio del lado público es la pregunta de la asociación en una villa que la tiene. Las decisiones dentro del espacio de cocinar se quedan en otra lista. Mezclar las listas es como el cuarto espera un comentario exterior.`,
        },
        {
          title: `Cables antes de un desliz`,
          body: `El acero postensado se mapea antes de prometer un desagüe en un lugar nuevo. Si el mapa dice que no, el fregadero se queda y la isla se dibuja alrededor de la plomería actual. El papel es el lugar barato para perder una idea.`,
        },
      ],
      faqs: [
        {
          q: `¿Cómo cambian las villas un dibujo de cocina?`,
          a: `Cambian la pregunta del agua y a veces la generación de la losa, no la marca de la bisagra. Un lote junto al corredor verde de Cypress Creek es un terreno distinto de una plataforma en medio de una villa. Aun así medimos el cuarto. Los planos abiertos pueden esconder un muro fuera de escuadra, y una isla que aprieta el refrigerador es un error de dibujo que preferimos borrar pronto.`,
        },
        {
          q: `¿Quién permite el trabajo cuando aquí no hay ayuntamiento?`,
          a: `La dirección legal. Muchos lotes son del condado de Harris no incorporado. Algunos bordes pueden caer dentro de una ciudad, y por eso leemos la jurisdicción antes de pedir materiales. El papel de desarrollo en llanura de inundación se adjunta solo si el lote de este alcance está mapeado así. El nombre de la comunidad no expide un permiso propio.`,
        },
        {
          q: `¿Qué quiere ver de verdad la asociación?`,
          a: `Lo que la calle ve en el vidrio es el punto general de la asociación. El cuarto de cocina rara vez viaja en esa revisión. Un permiso es aparte y aparece cuando cambian la plomería, lo eléctrico o un muro estructural. Decimos cuáles de esos dispara este plan después de ver el sitio.`,
        },
        {
          q: `¿Cuándo se permite que empiece la demolición?`,
          a: `Después de que se conocen la distribución, la decisión de los cables y las duraciones reales del taller. No sacamos las cajas para ver qué piensa la losa. El contenedor tiene que caber en el lote, y los otros oficios necesitan una secuencia que puedan seguir. Primero se mide, se decide qué plomería puede moverse, se eligen las superficies y luego se abre el cuarto.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Fraccionamientos de villas, por lo común en el condado de Harris no incorporado, arriba del arroyo.` },
        { label: `Casas`, value: `Losas recientes de dos pisos, cables frecuentes, en Creekland, Lakeland, Parkland y Prairieland.` },
        { label: `Clima`, value: `Arroyo a lo largo del sur. Los lagos toman la lluvia diaria. Las plataformas de la pradera son otra pregunta, y no cada lote es llanura de inundación.` },
        { label: `Desde la oficina`, value: `Fijado en el lago: ${miles} millas hacia el norte por US 290 hacia Fry Road.` },
      ],
    },
  };
}

function cypress(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Cypress opens by asking which Cypress you mean, because the housing stock splits by era and by which government actually contains the address. Older slab ranches sit nearer Cypress Creek. Newer two-story houses stand toward the Grand Parkway, and many of those newer slabs are post-tension.`,
      paragraphs: [
        `Cypress addresses fall in the City of Houston or in unincorporated Harris County. Paperwork follows the legal address rather than the place name people use at the grocery store. Bridgeland, Katy, and Tomball each have their own page because the houses are not interchangeable with a street off US 290 or FM 1960. Newer kitchens here are already open to the next room. Older streets may still keep the cooking room shut away from the sofa, with a door or a half wall that the last update never removed.`,
        `In October 2026 Elite finished a kitchen in the BlackHorse Ranch neighborhood of Cypress. The kitchen work was shaker-style cabinets, a backsplash, and an undermount stainless sink, and Elite installed quartz countertops on that job. Self-leveling compound was also poured to flatten the downstairs slab before new flooring.`,
        `On a conventional ranch slab, a sink move is a cut with no cables to chase, yet the surface can roll. Doors and a long cabinet run will advertise any ridge you skip. On a newer post-tension slab, the cables are located before a drain is designed to move. If they block the spot, the layout changes on paper. Keeping the wet wall where it is remains a valid plan when the walk from the range to the refrigerator already works.`,
        `Where the lot is outside any city, Harris County is who says a permit has to be pulled for development. Should that lot lie in floodplain, the floodplain development permit joins the paperwork. Low sections along the creek have taken storm water. A lot of newer streets only pond in a hard rain, and a supply leak inside the house is a different event from creek water. Clay swells when it is wet and shrinks when it dries, which is why a door can stick even when the pavement looks level. We do not call every tract floodplain. When the legal address is inside Houston, replacing cabinets by themselves is not a building permit, while replacing a plumbing fixture or an electrical fixture is.`,
        `Streets with an HOA should be asked about curb-facing glass before it is purchased, and the indoor cabinet list stays separate. We confirm the authority, city or county, before rough-in is promised, and we confirm whether anyone besides that authority has to bless an exterior change tied to the job.`,
        `The field tape covers out-of-square corners, appliance gaps, and the height change into the adjoining room. Older closed kitchens need a decision about the wall before demolition is scheduled. Newer open kitchens need a decision about the island and the pantry. Either way, the shop ticket describes how the runs should behave in Gulf damp, and it is written before they are ordered. Work surface, wall tile, and illumination share that ticket. The finish that meets the next room is on it too, so the heights are decided together. Replacing a cooking-room opening on an exterior wall still leaves the house outside those Gulf-county windstorm lines and outside the Highway 146 cities.`,
        `US 290 at FM 1960 is the pin, ${miles} miles northwest along US 290 from the west-side desk. The Grand Parkway side of the area can add time the straight line never shows. A date is set through our office in west Houston (77082). Reach ${phone} once the era is known, ranch near the creek or two-story toward the parkway.`,
      ],
      notes: [
        {
          title: `Two house eras`,
          body: `Ranches by the creek and later two-story plans do not share a foundation habit. One may be a plain slab. The next may carry cables. We identify this pour before a drain is redrawn, and we identify whether the cooking room is still shut off from the sofa.`,
        },
        {
          title: `Creek sections and ponding`,
          body: `Storm water has reached low ground by the creek. Many newer blocks only hold puddles after a downpour. Tell us which one this lot is. A sticky door from clay movement is useful history, and that report differs from water that entered from the street.`,
        },
        {
          title: `Materials before tear-out`,
          body: `Runs, the front edge of the stone, wall tile, and the floor transition are chosen while you can still cook a meal in the old room. Lead times are named then. We do not empty the kitchen to discover that a hinge rubs in August or that the island blocks the refrigerator.`,
        },
      ],
      faqs: [
        {
          q: `Is a Cypress permit always a Houston permit?`,
          a: `No. Some addresses are inside Houston and some are unincorporated Harris County. The place name on a listing does not pick the counter. We read the jurisdiction first. On the county side, development needs a permit, and floodplain paperwork comes in solely if the scope sits in floodplain. A street that ponds in a storm is not proof that every lot is mapped that way.`,
        },
        {
          q: `What is different about a kitchen in BlackHorse Ranch?`,
          a: `BlackHorse Ranch is one neighborhood on this map, and the October 2026 kitchen there is already told on this page. A different address still gets its own measure of the foundation, the drains, and the humid summer. The written price follows that visit.`,
        },
        {
          q: `Why can an older ranch still feel closed off?`,
          a: `Because many of those streets kept the cooking room apart from the living room. Updates often swapped a surface and left the partitions. If you want the wall to stay, we design storage for a separate room. If you want it gone, we check structure and the drain before we treat the opening as buildable.`,
        },
        {
          q: `How does clay under the slab affect the cabinets?`,
          a: `Seasonal swell and shrink can leave a door sticking and a floor that is not the flat plane a new run expects. We check flatness while we talk about box dimensions. Leveling is part of the job when the pour needs it. Ignoring a ridge is how a new door binds on the first long wall.`,
        },
      ],
      facts: [
        { label: `County`, value: `Split Harris County map: Houston on some addresses, unincorporated county on others.` },
        { label: `Houses`, value: `Creek-side ranch slabs, and later two-story cable slabs toward the Grand Parkway.` },
        { label: `Weather`, value: `Low creek sections have taken storm water. Many new streets only pond. Wet clay moves.` },
        { label: `From the office`, value: `Anchored at the FM 1960 crossing: ${miles} miles northwest on US 290.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Cypress empieza por preguntar a qué Cypress se refiere, porque el parque de casas se parte por época y por qué gobierno contiene de verdad la dirección. Los ranchos de losa más viejos quedan más cerca de Cypress Creek. Las casas más nuevas de dos pisos se levantan hacia el Grand Parkway, y muchas de esas losas nuevas son postensadas.`,
      paragraphs: [
        `Las direcciones de Cypress caen en la Ciudad de Houston o en el condado de Harris no incorporado. El papeleo sigue a la dirección legal y no al nombre del lugar que la gente usa en el supermercado. Bridgeland, Katy y Tomball tienen cada uno su propia página porque las casas no son intercambiables con una calle fuera de US 290 o FM 1960. Las cocinas más nuevas de aquí ya están abiertas al cuarto de al lado. Las calles más viejas pueden seguir guardando el cuarto de cocina apartado del sofá, con una puerta o un medio muro que la última actualización nunca quitó.`,
        `En octubre de 2026 Elite terminó una cocina en el vecindario BlackHorse Ranch de Cypress. El trabajo de cocina fue gabinetes estilo shaker, un salpicadero y un fregadero de acero inoxidable bajo cubierta, y Elite instaló cubiertas de cuarzo en ese trabajo. También se vertió compuesto autonivelante para aplanar la losa de la planta baja antes del piso nuevo.`,
        `En una losa convencional de rancho, mover el fregadero es un corte sin cables que perseguir, pero la superficie puede ondularse. Las puertas y una corrida larga de gabinetes anunciarán cualquier cresta que usted se salte. En una losa postensada más nueva, los cables se localizan antes de diseñar que un desagüe se mueva. Si bloquean el sitio, la distribución cambia en el papel. Dejar el muro húmedo donde está sigue siendo un plan válido cuando el recorrido de la estufa al refrigerador ya funciona.`,
        `Donde el lote está fuera de cualquier ciudad, el condado de Harris es quien dice que hay que sacar un permiso para el desarrollo. Si ese lote está en llanura de inundación, el permiso de desarrollo en llanura de inundación se suma al papeleo. Las secciones bajas a lo largo del arroyo han tomado agua de tormenta. Muchas calles más nuevas solo se encharcan en una lluvia fuerte, y una fuga de suministro dentro de la casa es un evento distinto del agua del arroyo. La arcilla se hincha cuando está mojada y se contrae cuando se seca, y por eso una puerta puede atascarse aunque el pavimento parezca nivelado. No llamamos llanura de inundación a cada fraccionamiento. Cuando la dirección legal está dentro de Houston, cambiar los gabinetes por sí solos no es un permiso de construcción, mientras que cambiar un accesorio de plomería o un accesorio eléctrico sí lo es.`,
        `En las calles con una HOA hay que preguntar por el vidrio que da a la banqueta antes de comprarlo, y la lista interior de gabinetes se queda aparte. Confirmamos la autoridad, ciudad o condado, antes de comprometer la instalación en bruto, y confirmamos si alguien además de esa autoridad tiene que ver un cambio exterior ligado al trabajo.`,
        `La cinta de campo cubre esquinas fuera de escuadra, holguras de aparatos y el cambio de altura hacia el cuarto contiguo. Las cocinas cerradas más viejas necesitan una decisión sobre el muro antes de programar la demolición. Las cocinas abiertas más nuevas necesitan una decisión sobre la isla y la despensa. De cualquier modo, la orden del taller describe cómo deben comportarse las corridas con la humedad del Golfo, y se escribe antes de pedirlas. La superficie de trabajo, el azulejo de pared y la iluminación comparten esa orden. El acabado que encuentra el cuarto de al lado también va en ella, para que las alturas se decidan juntas. Reemplazar una abertura del cuarto de cocina en un muro exterior deja la casa fuera de esas líneas de viento de los condados del Golfo y fuera de las ciudades de Highway 146.`,
        `US 290 en FM 1960 es el punto, ${miles} millas al noroeste a lo largo de US 290 desde el escritorio del lado oeste. El lado del Grand Parkway del área puede sumar tiempo que la línea recta nunca muestra. Una fecha se fija por medio de nuestra oficina en el oeste de Houston (77082). Comuníquese al ${phone} una vez que se conozca la época, rancho cerca del arroyo o dos pisos hacia el parkway.`,
      ],
      notes: [
        {
          title: `Dos épocas de casa`,
          body: `Los ranchos junto al arroyo y las plantas posteriores de dos pisos no comparten un hábito de cimentación. Una puede ser una losa sencilla. La siguiente puede llevar cables. Identificamos este colado antes de redibujar un desagüe, e identificamos si el cuarto de cocina sigue apartado del sofá.`,
        },
        {
          title: `Secciones del arroyo y encharcamiento`,
          body: `El agua de tormenta ha llegado al terreno bajo junto al arroyo. Muchas cuadras más nuevas solo retienen charcos después de un aguacero. Díganos cuál es este lote. Una puerta que se pega por el movimiento de la arcilla es una historia útil, y ese reporte difiere del agua que entró desde la calle.`,
        },
        {
          title: `Materiales antes del desmonte`,
          body: `Las corridas, el canto frontal de la piedra, el azulejo de pared y la transición del piso se eligen mientras usted todavía puede cocinar en el cuarto viejo. Entonces se nombran los plazos. No vaciamos la cocina para descubrir que una bisagra roza en agosto o que la isla bloquea el refrigerador.`,
        },
      ],
      faqs: [
        {
          q: `¿Un permiso de Cypress es siempre un permiso de Houston?`,
          a: `No. Algunas direcciones están dentro de Houston y otras son del condado de Harris no incorporado. El nombre del lugar en un listado no elige el mostrador. Leemos primero la jurisdicción. Del lado del condado, el desarrollo necesita un permiso, y el papeleo de llanura de inundación entra solo si el alcance está en llanura de inundación. Una calle que se encharca en una tormenta no prueba que cada lote esté mapeado así.`,
        },
        {
          q: `¿Qué tiene de distinto una cocina en BlackHorse Ranch?`,
          a: `BlackHorse Ranch es un vecindario de este mapa, y la cocina de octubre de 2026 que está allí ya se cuenta en esta página. Una dirección distinta recibe su propia medida de la cimentación, los desagües y el verano húmedo. El precio escrito sigue a esa visita.`,
        },
        {
          q: `¿Por qué un rancho más viejo todavía puede sentirse cerrado?`,
          a: `Porque muchas de esas calles mantuvieron el cuarto de cocina aparte de la sala. Las actualizaciones a menudo cambiaron una superficie y dejaron los tabiques. Si usted quiere que el muro se quede, diseñamos almacenamiento para un cuarto separado. Si quiere que se vaya, revisamos la estructura y el desagüe antes de tratar la abertura como construible.`,
        },
        {
          q: `¿Cómo afecta la arcilla bajo la losa a los gabinetes?`,
          a: `El hinchamiento y la contracción de temporada pueden dejar una puerta atascada y un piso que no es el plano que espera una corrida nueva. Revisamos la planitud mientras hablamos de las dimensiones de las cajas. Nivelar es parte del trabajo cuando el colado lo necesita. Ignorar una cresta es como una puerta nueva se traba en el primer muro largo.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Mapa partido del condado de Harris: Houston en algunas direcciones, condado no incorporado en otras.` },
        { label: `Casas`, value: `Losas de rancho junto al arroyo, y losas posteriores de dos pisos con cables hacia el Grand Parkway.` },
        { label: `Clima`, value: `Las secciones bajas del arroyo han tomado agua de tormenta. Muchas calles nuevas solo se encharcan. La arcilla mojada se mueve.` },
        { label: `Desde la oficina`, value: `Anclado en el cruce de FM 1960: ${miles} millas al noroeste por US 290.` },
      ],
    },
  };
}

function humble(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Humble splits between a smaller downtown of mostly one-story slabs and later subdivisions toward FM 1960 and Lake Houston, where the houses are often two stories under pines. Humble governs itself in northeast Harris County, along Interstate 69.`,
      paragraphs: [
        `Humble issues permits inside the city. A Houston address, including Kingwood, is a different counter, so the legal address decides before any rough-in is scheduled. Atascocita and The Woodlands sit nearby as well, and a kitchen described for those pines or that township is not a downtown Humble ranch. Kitchens near downtown are often still separate rooms. Later subdivisions already open the cooking area to the family room. We ask which of those you have before we talk about removing a wall that might not exist.`,
        `Older one-story slabs near downtown are conventional concrete more often than cable slabs. A sink relocation there is a cut and a patch, and the patch has to be brought flat or the new floor will telegraph the scar. Newer two-story sections can be a different pour. We do not assign a cable map to a 1970s ranch, and we do not assign a simple cut to a house we have not seen. The drain that stays put is still a respectable layout when the cook's path already works.`,
        `Pads near the San Jacinto River and Lake Houston have been under water in earlier tropical events. Streets set higher did not all see that water. We ask about the address rather than the city name. Pine debris collects in the valleys on the lake side, and hail still marks slopes the yard does not show. Those are roof facts. They enter the kitchen discussion only when a ceiling stain means the roof should be quiet before new drywall goes up. Interior moisture control for the cabinets is its own spec: boxes chosen so doors keep working through a damp summer.`,
        `Later blocks sometimes have an HOA. Older blocks often do not. The general question is glass toward the roadway, not paint on indoor cabinets. The city permit is the item that shows up for moved plumbing, new circuits, or a structural opening. We keep those lists apart so an exterior comment does not get confused with a drain.`,
        `The walkthrough records how you cook, not only the length of the walls. A household with one cook has a different path from a room where people stand and talk. Out-of-square corners, the pantry depth, and the step down or up into the next floor finish are measured before any order. Demolition has a plan, a place for the dumpster that fits the driveway, and a sequence the trades can follow. We do not start by tearing out boxes to see what happens. Yard glass, on an older block or nearer the lake, is outside the windstorm counties along the Gulf and not among cities lined up on Highway 146.`,
        `The distance pin is downtown Humble, ${miles} miles northeast, with Interstate 69 as the road from the west side. Subdivisions by the lake can sit farther along FM 1960 than the downtown pin suggests, so we schedule the address. Crews are sent by our office in west Houston (77082). Contact ${phone} stating whether you are in the older downtown fabric or on a later street toward the lake.`,
      ],
      notes: [
        {
          title: `Separate downtown rooms`,
          body: `A cooking room that still has a door is designed as a room. Storage, the light, and the landing for groceries have to work without borrowing the family-room wall. If the hope is to open it, structure and the drain are checked before that hope becomes a drawing.`,
        },
        {
          title: `Lake-side pines`,
          body: `Needles and limbs sit in valleys on the lake side of town. Hail can still bruise shingles under that canopy. Neither item selects your cabinet door. Both matter if water has been entering above the kitchen you want to finish.`,
        },
        {
          title: `Two counters, two cities`,
          body: `Permits for this city are issued here. A nearby Houston address is not this counter, which is why a map is easy to blur. Bring the legal address to the first call so the paperwork starts in the right place.`,
        },
      ],
      faqs: [
        {
          q: `Do downtown kitchens have to be opened up?`,
          a: `No. Many are still separate rooms, and a separate room can be a good kitchen if the storage and the light are rebuilt for the way you cook. Opening the wall is a structural question plus a plumbing question. We will say if the wall can go and what the drain allows. Keeping the room closed is a finished design, not a compromise we talk you out of.`,
        },
        {
          q: `How do river and lake flooding relate to a cabinet order?`,
          a: `Only at the lots that took water. Higher pads in the same city stayed dry in storms that reached ground near the San Jacinto River and Lake Houston. Tell us the house history. A supply leak beneath the basin is another kind of visit than water that rose outdoors. The cabinet spec still answers humidity either way, because summer damp is citywide even on a high pad.`,
        },
        {
          q: `What gets taped before the old kitchen comes apart?`,
          a: `Corners, appliance locations, swings of doors, and the floor elevation at the family room or the hall. Those figures are the order. We also confirm the foundation so the drawing does not depend on a drain the slab cannot give you. Shop durations are named while you still have a working sink.`,
        },
        {
          q: `Who reviews paint if the subdivision has an association?`,
          a: `Glass toward the roadway is the general question when an HOA is actually on that block. Interior cabinet color is typically outside that packet. The city still cares when pipes, wires, or structure change. We separate those on the visit so the schedule includes a permit only when the work requires one, and an association step only when the exterior is actually in the scope.`,
        },
      ],
      facts: [
        { label: `County`, value: `Municipal Harris County ground along Interstate 69, with a desk separate from Houston.` },
        { label: `Houses`, value: `One-story slabs near downtown, and later two-story houses under pines toward the lake.` },
        { label: `Weather`, value: `River and lake edges have taken tropical-storm water. Higher pads did not all see it.` },
        { label: `From the office`, value: `Marked at downtown: ${miles} miles northeast along Interstate 69.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Humble se parte entre un centro más pequeño de losas de un piso en su mayoría y fraccionamientos posteriores hacia FM 1960 y Lake Houston, donde las casas a menudo son de dos pisos bajo pinos. Humble se gobierna solo en el noreste del condado de Harris, a lo largo de la Interstate 69.`,
      paragraphs: [
        `Humble expide permisos dentro de la ciudad. Una dirección de Houston, incluso Kingwood, es otro mostrador, así que la dirección legal decide antes de programar cualquier instalación en bruto. Atascocita y The Woodlands también quedan cerca, y una cocina descrita para esos pinos o ese municipio no es un rancho del centro de Humble. Las cocinas cerca del centro a menudo siguen siendo cuartos separados. Los fraccionamientos posteriores ya abren el área de cocinar al family room. Preguntamos cuál de esos tiene usted antes de hablar de quitar un muro que quizá no existe.`,
        `Las losas más viejas de un piso cerca del centro son concreto convencional más a menudo que losas con cables. Reubicar el fregadero allí es un corte y un parche, y el parche tiene que quedar plano o el piso nuevo telegrafiará la cicatriz. Las secciones más nuevas de dos pisos pueden ser otro colado. No asignamos un mapa de cables a un rancho de los años 1970, y no asignamos un corte simple a una casa que no hemos visto. El desagüe que se queda sigue siendo una distribución respetable cuando el camino de quien cocina ya funciona.`,
        `Las plataformas cerca del río San Jacinto y de Lake Houston han estado bajo el agua en eventos tropicales anteriores. Las calles más altas no todas vieron esa agua. Preguntamos por la dirección y no por el nombre de la ciudad. Los restos de pino se juntan en los valles del lado del lago, y el granizo todavía marca pendientes que el patio no muestra. Esos son hechos del techo. Entran en la conversación de la cocina solo cuando una mancha en el plafón significa que el techo debe estar quieto antes de que suba el tablaroca nuevo. El control de humedad interior de los gabinetes es su propia especificación: cajas elegidas para que las puertas sigan funcionando durante un verano húmedo.`,
        `Las cuadras posteriores a veces tienen una HOA. Las cuadras más viejas a menudo no. La pregunta general es el vidrio hacia la calzada, no la pintura de los gabinetes interiores. El permiso de la ciudad es el punto que aparece por plomería movida, circuitos nuevos o una abertura estructural. Mantenemos esas listas aparte para que un comentario exterior no se confunda con un desagüe.`,
        `El recorrido registra cómo cocina usted, no solo el largo de los muros. Un hogar con una persona que cocina tiene un camino distinto de un cuarto donde la gente se para y habla. Las esquinas fuera de escuadra, la profundidad de la despensa y el escalón hacia abajo o hacia arriba al acabado del piso siguiente se miden antes de cualquier pedido. La demolición tiene un plan, un lugar para el contenedor que quepa en la entrada y una secuencia que los oficios puedan seguir. No empezamos por arrancar cajas para ver qué pasa. El vidrio del patio, en una cuadra más vieja o más cerca del lago, está fuera de los condados de viento a lo largo del Golfo y no está entre las ciudades alineadas en Highway 146.`,
        `El punto de la distancia es el centro de Humble, ${miles} millas al noreste, con la Interstate 69 como camino desde el lado oeste. Los fraccionamientos junto al lago pueden quedar más lejos por FM 1960 de lo que sugiere el punto del centro, así que agendamos la dirección. Las cuadrillas salen cerca de nuestra oficina en el oeste de Houston (77082). Contacte al ${phone} diciendo si está en el tejido más viejo del centro o en una calle posterior hacia el lago.`,
      ],
      notes: [
        {
          title: `Cuartos separados del centro`,
          body: `Un cuarto de cocina que todavía tiene puerta se diseña como un cuarto. El almacenamiento, la luz y el lugar para dejar las compras tienen que funcionar sin tomar prestado el muro del family room. Si la esperanza es abrirlo, la estructura y el desagüe se revisan antes de que esa esperanza se vuelva un dibujo.`,
        },
        {
          title: `Pinos del lado del lago`,
          body: `Agujas y ramas se quedan en los valles del lado del lago del pueblo. El granizo todavía puede magullar las tejas bajo ese dosel. Ninguno de los dos elige la puerta de su gabinete. Ambos importan si el agua ha estado entrando por encima de la cocina que usted quiere terminar.`,
        },
        {
          title: `Dos mostradores, dos ciudades`,
          body: `Los permisos de esta ciudad se expiden aquí. Una dirección cercana de Houston no es este mostrador, y por eso un mapa es fácil de confundir. Traiga la dirección legal a la primera llamada para que el papeleo empiece en el lugar correcto.`,
        },
      ],
      faqs: [
        {
          q: `¿Las cocinas del centro tienen que abrirse?`,
          a: `No. Muchas siguen siendo cuartos separados, y un cuarto separado puede ser una buena cocina si el almacenamiento y la luz se reconstruyen para la manera en que usted cocina. Abrir el muro es una pregunta estructural más una pregunta de plomería. Diremos si el muro puede irse y qué permite el desagüe. Mantener el cuarto cerrado es un diseño terminado, no un arreglo del que tratemos de sacarlo.`,
        },
        {
          q: `¿Cómo se relacionan las inundaciones del río y del lago con un pedido de gabinetes?`,
          a: `Solo en los lotes que tomaron agua. Las plataformas más altas de la misma ciudad se quedaron secas en tormentas que alcanzaron el terreno cerca del río San Jacinto y de Lake Houston. Cuéntenos la historia de la casa. Una fuga de suministro bajo la tarja es otro tipo de visita que el agua que subió afuera. La especificación de los gabinetes igual responde a la humedad, porque la humedad del verano es de toda la ciudad incluso en una plataforma alta.`,
        },
        {
          q: `¿Qué se mide con cinta antes de que la cocina vieja se desarme?`,
          a: `Esquinas, ubicación de aparatos, giro de puertas y la elevación del piso en el family room o el pasillo. Esas cifras son el pedido. También confirmamos la cimentación para que el dibujo no dependa de un desagüe que la losa no puede darle. Las duraciones del taller se nombran mientras usted todavía tiene un fregadero que funciona.`,
        },
        {
          q: `¿Quién revisa la pintura si el fraccionamiento tiene una asociación?`,
          a: `El vidrio hacia la calzada es la pregunta general cuando una HOA está de verdad en esa cuadra. El color interior de los gabinetes por lo común queda fuera de ese paquete. A la ciudad todavía le importa cuando cambian tubos, cables o estructura. Los separamos en la visita para que el calendario incluya un permiso solo cuando el trabajo lo requiere, y un paso de asociación solo cuando el exterior está de verdad en el alcance.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Terreno municipal del condado de Harris a lo largo de la Interstate 69, con un escritorio aparte de Houston.` },
        { label: `Casas`, value: `Losas de un piso cerca del centro, y casas posteriores de dos pisos bajo pinos hacia el lago.` },
        { label: `Clima`, value: `Los bordes del río y del lago han tomado agua de tormenta tropical. Las plataformas más altas no todas la vieron.` },
        { label: `Desde la oficina`, value: `Marcado en el centro: ${miles} millas al noreste a lo largo de la Interstate 69.` },
      ],
    },
  };
}

function atascocita(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Atascocita starts from an unincorporated address, not from a city hall with the community name on the door. Brick slabs from the 1970s onward line FM 1960, one story and two stories, many of them under pines, with Lake Houston along the east edge.`,
      paragraphs: [
        `Atascocita is not a city. A permit follows the unincorporated Harris County address. It is not a City of Houston permit, and it is not a desk this place name can offer. Humble, Kingwood, and Houston are nearby, and each can send you to a different desk if the legal lot is actually there. Later sections can be post-tension. Earlier brick houses are often a conventional slab. We identify which pour this kitchen sits on before anyone promises a basin can cross the room.`,
        `On an ordinary slab, moving the sink is a saw cut without cables to locate, yet the concrete may wave enough that cabinets need a leveled plane. On a later post-tension section, cables are located before that cut is designed. If a cable claims that island area, the drawing yields. Leaving the drain at its original spot avoids the cut on either kind of pour, and it is a legitimate layout when the walk to the range already feels right.`,
        `Because the lot is unincorporated, the county rule is the one we follow. Harris County says development needs a permit. Floodplain development paperwork is attached only when this scope actually lies in floodplain. Lake Houston is the east edge. Pads closer to that water have been inundated in earlier tropical events, while many streets farther west merely hold puddles. Do not treat the whole community as floodplain. We ask what this pad did.`,
        `A section that has an HOA is asked about panes on the public face, not about the boxes inside. Name the section before those panes are purchased on a guess. Long asphalt planes under the pines collect needles in the valleys, and spring hail still bruises shingles the driveway does not show. That is the roof. The cooking room cares when a stain on the ceiling says the roof should be settled before new finishes go up.`,
        `Cabinet boxes for these houses are specified around Gulf damp, shade, and the way clay holds moisture under the pines. A floor goes down only after the slab is actually dry. We measure out-of-square walls, the pantry, and the joint where the kitchen floor meets the next finish. People who gather while someone cooks need a path that does not dead-end at the refrigerator. Those notes become the order. Tear-out waits until lead times are known and the dumpster has a place on a suburban driveway. Openings in the exterior walls under these pines are clear of the coastal windstorm counties and clear of the Highway 146 cities.`,
        `The distance pin is FM 1960 at West Lake Houston Parkway, ${miles} miles to the northeast. Interstate 69 and then FM 1960 is the route from the west side, and it takes longer than the line. Measurement requests collect under our office in west Houston (77082). Ask ${phone} about a morning along that parkway once you know the section name.`,
      ],
      notes: [
        {
          title: `No community counter`,
          body: `This place name has no municipal hall. The county address is the permit path, not Houston and not a desk invented for the subdivision sign. Bring a document that shows the jurisdiction if you have one. We confirm it before rough plumbing is put on the calendar.`,
        },
        {
          title: `Pines and hail`,
          body: `Needles sit in the valleys. Hail still marks the asphalt under the canopy. Both are exterior. They join the kitchen conversation only if water has reached the ceiling or the wall we would close. Shade and clay are why we wait for a dry slab before a floor finish.`,
        },
        {
          title: `Two generations of slab`,
          body: `A 1970s brick house and a later post-tension section do not share a cutting plan. One is concrete without cables, checked for flatness. The other is cables first, cut only where the map allows. We will say which one this room is after we are on the property.`,
        },
      ],
      faqs: [
        {
          q: `Where does the permit actually come from?`,
          a: `From the authority on the legal lot, which for a true Atascocita address is unincorporated Harris County. It is not a Houston permit pulled because the roads feel suburban. The cities next door use other desks when the lot actually sits in them. That extra floodplain file is opened only if this scope lies in the mapped area. Nearness to Lake Houston does not write every street into that map.`,
        },
        {
          q: `Do section associations pick the cabinets?`,
          a: `Panes on the public face are the general item. Interior cabinet faces sit outside that packet. Ask the section before those panes are bought. The county permit is a separate step, triggered when plumbing, electrical, or structure changes. We name the trigger after the walk-through, not from the community reputation.`,
        },
        {
          q: `What should you tell us about water at the lot?`,
          a: `Whether low ground nearer Lake Houston ever sent storm water to the house, or whether the street only ponds in a hard rain. A past flood and a never-wet pad produce different floor decisions. Water escaping a supply line beneath the basin is a third story, smaller and interior. Summer humidity still sets the cabinet spec on all three.`,
        },
        {
          q: `Why can a later kitchen still need a full measure?`,
          a: `Because open rooms in the newer sections still run out of square, and an island can block the refrigerator even when the original layout looked wide in a listing image. We tape the cooking space itself, including door swings and a spot to set groceries. The order follows those numbers. A listing image is only a start, never the measure.`,
        },
      ],
      facts: [
        { label: `County`, value: `Address-level unincorporated Harris County on FM 1960, and no hall wearing the community name.` },
        { label: `Houses`, value: `Brick slab houses from the 1970s forward, one and two stories under pines, later cables possible.` },
        { label: `Weather`, value: `Lake Houston forms the east edge. Nearer pads have flooded. Farther west, streets often only pond.` },
        { label: `From the office`, value: `Set on the parkway: ${miles} miles northeast, Interstate 69 and then FM 1960.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Atascocita parte de una dirección no incorporada, no de un ayuntamiento con el nombre de la comunidad en la puerta. Losas de ladrillo desde los años 1970 en adelante bordean FM 1960, de un piso y de dos, muchas bajo pinos, con Lake Houston a lo largo del borde este.`,
      paragraphs: [
        `Atascocita no es una ciudad. Un permiso sigue a la dirección no incorporada del condado de Harris. No es un permiso de la Ciudad de Houston, y no es un escritorio que este nombre de lugar pueda ofrecer. Humble, Kingwood y Houston están cerca, y cada uno puede mandarlo a un escritorio distinto si el lote legal está de verdad allí. Las secciones posteriores pueden ser postensadas. Las casas de ladrillo anteriores a menudo son una losa convencional. Identificamos sobre qué colado está esta cocina antes de que alguien diga que una tarja puede cruzar el cuarto.`,
        `En una losa ordinaria, mover el fregadero es un corte de sierra sin cables que localizar, pero el concreto puede ondularse lo bastante como para que los gabinetes necesiten un plano nivelado. En una sección postensada posterior, los cables se localizan antes de diseñar ese corte. Si un cable reclama esa zona de la isla, el dibujo cede. Dejar el desagüe en su sitio original evita el corte en cualquiera de los dos colados, y es una distribución legítima cuando el recorrido a la estufa ya se siente bien.`,
        `Como el lote no está incorporado, la regla del condado es la que seguimos. El condado de Harris dice que el desarrollo necesita un permiso. El papeleo de desarrollo en llanura de inundación se adjunta solo cuando este alcance está de verdad en llanura de inundación. Lake Houston es el borde este. Las plataformas más cerca de esa agua se han inundado en eventos tropicales anteriores, mientras que muchas calles más al oeste solo retienen charcos. No trate a toda la comunidad como llanura de inundación. Preguntamos qué hizo esta plataforma.`,
        `A una sección que tiene una HOA se le pregunta por los vidrios de la cara pública, no por las cajas de adentro. Nombre la sección antes de comprar esos vidrios por una suposición. Los planos largos de asfalto bajo los pinos juntan agujas en los valles, y el granizo de primavera todavía magulla tejas que la entrada no muestra. Eso es el techo. Al cuarto de cocina le importa cuando una mancha en el plafón dice que el techo debe quedar resuelto antes de que suban los acabados nuevos.`,
        `Las cajas de los gabinetes de estas casas se especifican alrededor de la humedad del Golfo, la sombra y la manera en que la arcilla retiene humedad bajo los pinos. Un piso se coloca solo después de que la losa está de verdad seca. Medimos muros fuera de escuadra, la despensa y la junta donde el piso de la cocina encuentra el acabado siguiente. La gente que se reúne mientras alguien cocina necesita un camino que no termine en un callejón sin salida en el refrigerador. Esas notas se vuelven el pedido. El desmonte espera hasta que se conocen los plazos y el contenedor tiene un lugar en una entrada suburbana. Las aberturas de los muros exteriores bajo estos pinos están libres de los condados costeros de viento y libres de las ciudades de Highway 146.`,
        `El punto de la distancia es FM 1960 en West Lake Houston Parkway, ${miles} millas al noreste. La Interstate 69 y luego FM 1960 es la ruta desde el lado oeste, y tarda más que la línea. Las solicitudes de medición se reúnen bajo nuestra oficina en el oeste de Houston (77082). Pregunte al ${phone} por una mañana a lo largo de ese parkway una vez que conozca el nombre de la sección.`,
      ],
      notes: [
        {
          title: `Sin mostrador de la comunidad`,
          body: `Este nombre de lugar no tiene un salón municipal. La dirección del condado es la vía del permiso, no Houston y no un escritorio inventado para el letrero del fraccionamiento. Traiga un documento que muestre la jurisdicción si lo tiene. Lo confirmamos antes de poner la plomería en bruto en el calendario.`,
        },
        {
          title: `Pinos y granizo`,
          body: `Las agujas se quedan en los valles. El granizo todavía marca el asfalto bajo el dosel. Ambos son exteriores. Se unen a la conversación de la cocina solo si el agua llegó al plafón o al muro que cerraríamos. La sombra y la arcilla son la razón de esperar una losa seca antes de un acabado de piso.`,
        },
        {
          title: `Dos generaciones de losa`,
          body: `Una casa de ladrillo de los años 1970 y una sección postensada posterior no comparten un plan de corte. Una es concreto sin cables, revisada por planitud. La otra es cables primero, y se corta solo donde el mapa lo permite. Diremos cuál es este cuarto después de estar en la propiedad.`,
        },
      ],
      faqs: [
        {
          q: `¿De dónde sale de verdad el permiso?`,
          a: `De la autoridad del lote legal, que para una dirección verdadera de Atascocita es el condado de Harris no incorporado. No es un permiso de Houston sacado porque las calles se sienten suburbanas. Las ciudades de al lado usan otros escritorios cuando el lote está de verdad en ellas. Ese expediente extra de llanura de inundación se abre solo si este alcance está en el área mapeada. La cercanía a Lake Houston no escribe cada calle en ese mapa.`,
        },
        {
          q: `¿Las asociaciones de sección eligen los gabinetes?`,
          a: `Los vidrios de la cara pública son el punto general. Las caras interiores de los gabinetes quedan fuera de ese paquete. Pregunte a la sección antes de comprar esos vidrios. El permiso del condado es un paso aparte, que se dispara cuando cambian la plomería, lo eléctrico o la estructura. Nombramos el disparador después del recorrido, no por la reputación de la comunidad.`,
        },
        {
          q: `¿Qué debe contarnos sobre el agua en el lote?`,
          a: `Si el terreno bajo más cerca de Lake Houston alguna vez mandó agua de tormenta a la casa, o si la calle solo se encharca en una lluvia fuerte. Una inundación pasada y una plataforma que nunca se mojó producen decisiones de piso distintas. El agua que escapa de una línea de suministro bajo la tarja es una tercera historia, más pequeña e interior. La humedad del verano igual fija la especificación de los gabinetes en las tres.`,
        },
        {
          q: `¿Por qué una cocina posterior todavía puede necesitar una medida completa?`,
          a: `Porque los cuartos abiertos de las secciones más nuevas todavía se salen de escuadra, y una isla puede bloquear el refrigerador aunque la distribución original se viera amplia en una imagen de listado. Medimos con cinta el espacio de cocinar, incluso el giro de las puertas y un sitio para dejar las compras. El pedido sigue a esos números. Una imagen de listado es solo un inicio, nunca la medida.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Condado de Harris no incorporado a nivel de dirección sobre FM 1960, y ningún salón que lleve el nombre de la comunidad.` },
        { label: `Casas`, value: `Casas de losa de ladrillo desde los años 1970 en adelante, de uno y dos pisos bajo pinos, con cables posteriores posibles.` },
        { label: `Clima`, value: `Lake Houston forma el borde este. Las plataformas más cercanas se han inundado. Más al oeste, las calles a menudo solo se encharcan.` },
        { label: `Desde la oficina`, value: `Puesto en el parkway: ${miles} millas al noreste, Interstate 69 y luego FM 1960.` },
      ],
    },
  };
}

function friendswood(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Friendswood often means finishing a house that has already been updated one room at a time. Most houses are brick, a ranch or a two-story, put up from the sixties into the nineties on concrete slabs. Interstate 45 and Clear Creek bound the town, and FM 518 runs through the middle.`,
      paragraphs: [
        `Friendswood is its own city, mostly in Galveston County, with a northern portion in Harris County. Permits are issued here, and a Houston address a few minutes north uses another desk. League City, Pearland, and Clear Lake each have a separate page, and a permit or a slab habit copied from one of them is not automatically this address. A few subdivisions keep an HOA. Curb-side glass, not the sink, is the practical question. We ask which section applies instead of assuming a committee.`,
        `Closed ranch kitchens and later kitchens already open to a den both show up on these streets. A cooking room from the sixties can remain a narrow enclosed workspace even after a counter was swapped. Shifting the basin means sawing the slab. These are conventional pours, so no cable has to be found, yet the surface can hump. The patch and the cabinet base have to share a flat line or the doors will announce every high spot.`,
        `Wind off the Gulf reaches these roofs more than it does a northwest Harris County subdivision, and the humidity hangs on because Galveston Bay is not far. That mark is unlike hail damage on a northwest roof. Salt and damp are harder on exterior paint and metal than on a cabinet run inside a closed house. After the shell holds weather back, what remains indoors is the drain, moisture in the air, and the runs. Those runs are specified for damp air before fabrication, so August is part of the order and not a surprise. Only the Galveston County portion sits inside the catastrophe designation for that county. The Harris portion does not. Wind design is read for the structure, and wind can throw debris there.`,
        `Ground sitting low beside the creek has gone under in earlier tropical weather. Blocks farther from the creek did not all go under. The question is this lot. Water in the street and a drip on the supply beneath the basin are different events, and only the house history tells them apart. The floor finish waits until the slab is ready, especially where an older ranch has been opened one room at a time and the levels between rooms no longer match.`,
        `The measuring visit records the room you have: walls out of square, the den opening if it already exists, appliance sizes, and the height where new flooring will meet the hall. Storage and a place to drop groceries are drawn with the way the household cooks. Demolition is scheduled only after the layout and the honest shop durations are known. Work surface, the splash pattern, illumination, and the floor joint are selected as a set so the heights agree before anyone orders.`,
        `FM 518 in Friendswood is the pin, ${miles} miles southeast of the west-side desk. Beltway 8 toward Interstate 45 is the usual drive, and it runs longer than the line. Friendswood measuring days originate at our office in west Houston (77082). Try ${phone} when the room list is clear, including whether the den is already open.`,
      ],
      notes: [
        {
          title: `One room at a time`,
          body: `Many of these houses gained a bath, then a floor, then a counter, years apart. The kitchen we inherit may not match the den. We measure the joints instead of trusting that earlier work left a level plane. That mismatch is ordinary, and it belongs in the price.`,
        },
        {
          title: `Gulf wind, not hail country`,
          body: `Roofs here take wind off the Gulf more than a northwest subdivision takes a hail bruise. Exterior paint and metal feel that air. Cabinet boxes inside are specified for humidity. A coastal wind scar is not labeled an inland bruise, and neither scar becomes a cabinet problem unless water came through.`,
        },
        {
          title: `Slab cut, no cables`,
          body: `Relocating the sink means cutting concrete that does not have post-tension cables to find. Flatness is the risk. We say so before demolition. If the present drain supports the layout you want, the saw stays in the truck and the runs are drawn around the wet wall.`,
        },
      ],
      faqs: [
        {
          q: `Are Friendswood permits the same as Houston's?`,
          a: `No. This city issues its own. An address in Houston a few minutes north is another desk, even when the drive feels short. The northern portion of the city lies in Harris County and the rest is mostly Galveston County, but the permit desk is the city's. Interior cabinet work usually sits outside that review. Plumbing, wiring, or a wall that changes can still require the city permit.`,
        },
        {
          q: `Can a closed ranch kitchen open to the den?`,
          a: `Sometimes. Later kitchens on these streets are already open to a den, and older ranch kitchens are not. We inspect the partition and the plumbing before calling an opening buildable. A galley that stays a galley can still be rebuilt with better storage and light. The household's cooking pattern decides which drawing we are in, and the tape decides whether the house can build it.`,
        },
        {
          q: `What does coastal air change inside the room?`,
          a: `Less than people fear, once the shell keeps weather out. Humidity is the real interior force. Wood moves, so the wood order accounts for that movement. Stone and grout get a plain care talk at the same time. Wind and salt remain exterior maintenance. If a window or a roof leak has been wetting the room, that leak is stopped before new finishes close it in. The visit is where we separate those scopes.`,
        },
        {
          q: `How should an older floor joint be handled?`,
          a: `By measuring it. Rooms updated years apart often meet at a lip or a slope. New cabinets and a new floor will show that lip if we pretend it is flat. Leveling, a transition, or a layout that respects the step is chosen before materials are ordered. Clear Creek's low ground is a separate question about storm water, asked at the same visit, answered for this lot only.`,
        },
      ],
      facts: [
        { label: `County`, value: `Dual-county city: Galveston County for most of it, Harris County on the north side, own permits.` },
        { label: `Houses`, value: `Brick ranch forms and upstairs plans from the sixties through the nineties, slabs updated in single rooms.` },
        { label: `Weather`, value: `Creek flooding on low ground. More Gulf wind than a northwest subdivision, with the bay close enough to hold humidity.` },
        { label: `From the office`, value: `Tied to FM 518: ${miles} miles southeast, Beltway 8 aimed at Interstate 45.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Friendswood a menudo significa terminar una casa que ya se actualizó un cuarto a la vez. La mayoría de las casas son de ladrillo, un rancho o dos pisos, levantadas desde los sesenta hasta los noventa sobre losas de concreto. La Interstate 45 y Clear Creek bordean el pueblo, y FM 518 corre por el medio.`,
      paragraphs: [
        `Friendswood es su propia ciudad, en su mayor parte en el condado de Galveston, con una porción norte en el condado de Harris. Los permisos se expiden aquí, y una dirección de Houston a unos minutos al norte usa otro escritorio. League City, Pearland y Clear Lake tienen cada uno una página aparte, y un permiso o un hábito de losa copiado de uno de ellos no es automáticamente esta dirección. Unos pocos fraccionamientos mantienen una HOA. El vidrio del lado de la banqueta, no el fregadero, es la pregunta práctica. Preguntamos qué sección aplica en lugar de suponer un comité.`,
        `En estas calles aparecen cocinas de rancho cerradas y cocinas posteriores ya abiertas a un den. Un cuarto de cocina de los sesenta puede seguir siendo un espacio de trabajo estrecho y cerrado incluso después de que se cambió una cubierta. Mover la tarja significa aserrar la losa. Estos son colados convencionales, así que no hay un cable que encontrar, pero la superficie puede tener un lomo. El parche y la base del gabinete tienen que compartir una línea plana o las puertas anunciarán cada punto alto.`,
        `El viento del Golfo llega a estos techos más de lo que llega a un fraccionamiento del noroeste del condado de Harris, y la humedad se queda porque Galveston Bay no está lejos. Esa marca no se parece al daño de granizo en un techo del noroeste. La sal y la humedad son más duras con la pintura exterior y el metal que con una corrida de gabinetes dentro de una casa cerrada. Después de que la envolvente detiene el clima, lo que queda adentro es el desagüe, la humedad en el aire y las corridas. Esas corridas se especifican para aire húmedo antes de fabricarlas, de modo que agosto es parte del pedido y no una sorpresa. Solo la porción del condado de Galveston queda dentro de la designación de catástrofe de ese condado. La porción de Harris no. El diseño de viento se lee para la estructura, y el viento puede lanzar escombros allí.`,
        `El terreno bajo junto al arroyo se ha ido bajo el agua en clima tropical anterior. Las cuadras más lejos del arroyo no todas se fueron bajo el agua. La pregunta es este lote. El agua en la calle y un goteo en el suministro bajo la tarja son eventos distintos, y solo la historia de la casa los separa. El acabado del piso espera hasta que la losa está lista, sobre todo donde un rancho más viejo se abrió un cuarto a la vez y los niveles entre cuartos ya no coinciden.`,
        `La visita de medición registra el cuarto que usted tiene: muros fuera de escuadra, la abertura del den si ya existe, tamaños de aparatos y la altura donde el piso nuevo encontrará el pasillo. El almacenamiento y un lugar para soltar las compras se dibujan con la manera en que cocina el hogar. La demolición se programa solo después de que se conocen la distribución y las duraciones honestas del taller. La superficie de trabajo, el patrón del salpicadero, la iluminación y la junta del piso se eligen como un conjunto para que las alturas coincidan antes de que alguien pida.`,
        `FM 518 en Friendswood es el punto, ${miles} millas al sureste del escritorio del lado oeste. El Beltway 8 hacia la Interstate 45 es el trayecto usual, y corre más largo que la línea. Los días de medición de Friendswood se originan en nuestra oficina en el oeste de Houston (77082). Intente el ${phone} cuando la lista del cuarto esté clara, incluso si el den ya está abierto.`,
      ],
      notes: [
        {
          title: `Un cuarto a la vez`,
          body: `Muchas de estas casas ganaron un baño, luego un piso, luego una cubierta, con años de diferencia. La cocina que heredamos puede no coincidir con el den. Medimos las juntas en lugar de confiar en que el trabajo anterior dejó un plano nivelado. Ese desajuste es ordinario, y pertenece al precio.`,
        },
        {
          title: `Viento del Golfo, no país de granizo`,
          body: `Los techos de aquí toman viento del Golfo más de lo que un fraccionamiento del noroeste toma un golpe de granizo. La pintura exterior y el metal sienten ese aire. Las cajas de los gabinetes de adentro se especifican para la humedad. Una cicatriz de viento costero no se etiqueta como un golpe del interior, y ninguna de las dos cicatrices se vuelve un problema de gabinetes a menos que el agua haya entrado.`,
        },
        {
          title: `Corte de losa, sin cables`,
          body: `Reubicar el fregadero significa cortar concreto que no tiene cables postensados que encontrar. La planitud es el riesgo. Lo decimos antes de la demolición. Si el desagüe actual sostiene la distribución que usted quiere, la sierra se queda en la camioneta y las corridas se dibujan alrededor del muro húmedo.`,
        },
      ],
      faqs: [
        {
          q: `¿Los permisos de Friendswood son los mismos que los de Houston?`,
          a: `No. Esta ciudad expide los suyos. Una dirección en Houston a unos minutos al norte es otro escritorio, aunque el trayecto se sienta corto. La porción norte de la ciudad está en el condado de Harris y el resto es en su mayor parte el condado de Galveston, pero el escritorio del permiso es el de la ciudad. El trabajo interior de gabinetes por lo común queda fuera de esa revisión. La plomería, el cableado o un muro que cambia todavía pueden requerir el permiso de la ciudad.`,
        },
        {
          q: `¿Una cocina de rancho cerrada puede abrirse al den?`,
          a: `A veces. Las cocinas posteriores de estas calles ya están abiertas a un den, y las cocinas de rancho más viejas no. Inspeccionamos el tabique y la plomería antes de llamar construible a una abertura. Un pasillo que sigue siendo un pasillo todavía puede reconstruirse con mejor almacenamiento y luz. El patrón de cocina del hogar decide en qué dibujo estamos, y la cinta decide si la casa puede construirlo.`,
        },
        {
          q: `¿Qué cambia el aire costero dentro del cuarto?`,
          a: `Menos de lo que la gente teme, una vez que la envolvente mantiene el clima afuera. La humedad es la fuerza interior real. La madera se mueve, así que el pedido de madera cuenta con ese movimiento. La piedra y la junta reciben al mismo tiempo una charla sencilla de cuidado. El viento y la sal siguen siendo mantenimiento exterior. Si una ventana o una fuga del techo ha estado mojando el cuarto, esa fuga se detiene antes de que los acabados nuevos la cierren. La visita es donde separamos esos alcances.`,
        },
        {
          q: `¿Cómo debe manejarse una junta vieja del piso?`,
          a: `Midiéndola. Los cuartos actualizados con años de diferencia a menudo se encuentran en un labio o una pendiente. Los gabinetes nuevos y un piso nuevo mostrarán ese labio si fingimos que está plano. Nivelar, una transición o una distribución que respete el escalón se elige antes de pedir materiales. El terreno bajo de Clear Creek es una pregunta aparte sobre el agua de tormenta, hecha en la misma visita y respondida solo para este lote.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Ciudad de dos condados: condado de Galveston en la mayor parte, condado de Harris en el lado norte, permisos propios.` },
        { label: `Casas`, value: `Formas de rancho de ladrillo y plantas de arriba desde los sesenta hasta los noventa, losas actualizadas cuarto por cuarto.` },
        { label: `Clima`, value: `Inundación del arroyo en terreno bajo. Más viento del Golfo que un fraccionamiento del noroeste, con la bahía lo bastante cerca para retener humedad.` },
        { label: `Desde la oficina`, value: `Atado a FM 518: ${miles} millas al sureste, Beltway 8 dirigido a la Interstate 45.` },
      ],
    },
  };
}

function leagueCity(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in League City has two common starting points: an older house near Main Street and FM 518 that can still be a separate room, and a later two-story slab, including homes toward the lake, where the cooking area was built open. League City governs itself along Interstate 45. Galveston County covers most addresses and Harris County covers a share, between Clear Creek and the subdivisions nearer Galveston Bay.`,
      paragraphs: [
        `League City issues its own permits. Friendswood, Clear Lake, and Pearland are nearby, later houses include streets along that lake, and their counters are not this one. Master-planned blocks often have an HOA, so glass toward the curb is worth a question, while the indoor run is not that packet. We still name the section, because an exterior comment and a cabinet order should not share a single assumed yes.`,
        `Older houses near FM 518 can sit on a conventional slab. Moving a basin there means cutting concrete with no cables to hunt, then leveling a patch that may not match the rest of the pour. Later sections are often post-tension. Cables get charted prior to moving a drain anywhere else. If the cables refuse the spot, the sheet changes before anyone cuts. Newer cooking rooms already face the family room, so the work is storage, the island, and the path a cook walks, not the discovery of a hidden galley.`,
        `Coastal wind off Galveston Bay wears on roofs, metal, and paint, especially closer to the lake, in hurricane season and in a hard spring storm. That wear is unlike hail damage miles inland. Damp here comes off the Gulf and the bay. That damp is named before the runs are built. Salt and wind stay on the exterior. Inside, after the shell is sound, the job is the drain, airborne moisture, and the runs. A ceiling stain from a tired roof is fixed as its own item before we close new finishes under it. Galveston County addresses here are under that county's catastrophe designation. A Harris address is not. Storm debris is why that portion is treated more carefully, and wind design is checked per structure.`,
        `Low ground near Clear Creek has taken storm water in past tropical storms. Many newer pads merely puddle when the rain is hard. We ask which story this lot tells. A supply-line leak in a slab house is another visit entirely. The floor and the boxes do not get ordered as if those histories were identical.`,
        `We record the room at the house: corners that wandered, appliance openings, the swing of every door that meets the island, and the elevation where flooring crosses into the family room. How you cook matters as much as the wall length. One cook needs a tight path. A crowd needs a place to stand that is not in front of the oven. Those notes become the shop drawings. Strip-out starts only after lead times are honest and the dumpster fits the driveway.`,
        `The pin is Interstate 45 at FM 518, ${miles} miles southeast, using Interstate 45 south as it leaves the west office. Closer to the bay, the drive can run past what the line suggests. League City appointments are entered via our office in west Houston (77082). Use ${phone} before exterior colors get chosen or cabinet orders are placed, and say whether the house is the older town or a later section.`,
      ],
      notes: [
        {
          title: `Older town, separate room`,
          body: `A house near FM 518 can still keep the kitchen as its own room on a conventional slab. Rebuilding that room does not require erasing the wall. Should the partition go, we test structure and the drain first. A separate room with new storage and better light is a complete project when that is the goal.`,
        },
        {
          title: `Cables in later sections`,
          body: `Post-tension pours in the newer areas, including streets toward the lake, need a cable locate before any drain cut. A conventional slab nearer the old town does not. We refuse to use one method for both. The visit says which foundation is under this floor.`,
        },
        {
          title: `Wind on metal and paint`,
          body: `Coastal wind works on roofs, metal, and paint closer to the water. It is a different mark from hail inland. Curb-side glass is what to settle with the association before it is purchased. Cabinet faces indoors ride a different list.`,
        },
      ],
      faqs: [
        {
          q: `Does an older League City kitchen have to become open?`,
          a: `No. An older house near FM 518 can remain a separate room. Later houses, including many along the lake, are already open, and forcing an old ranch into that picture is a structural choice, not a style requirement. We will say whether the wall can move and whether the slab drain can support the new triangle. Keeping the cook in a defined room is allowed.`,
        },
        {
          q: `How are master-planned reviews different from the city permit?`,
          a: `The association item, when there is one, is glass facing the curb, settled before purchase. The city permit is League City's own, and it shows up when pipes, wiring, or a bearing wall changes. Interior cabinets rarely need an HOA. We schedule the permit when the scope needs it and the association step when the exterior needs it. They are not one signature.`,
        },
        {
          q: `What does bay wind change about the cabinet spec?`,
          a: `The boxes are built for humid air, the same force that hangs over this part of the coast. Wind, salt, and tired paint are outside. They matter to the kitchen if they have let water in. They do not pick the hinge if the room has stayed dry. We talk through cleaning stone and grout as ordinary care. That talk is not a claim the room will never need a tweak after a Gulf summer.`,
        },
        {
          q: `Why measure a newer open plan at all?`,
          a: `Because the original open room can still miss a right angle, and a peninsula that looked generous can block the refrigerator once real appliances are drawn. Post-tension cables may also veto a sink you hoped to slide. We tape the path, the landing for groceries, and the floor joint. Orders follow the tape. A listing image does not.`,
        },
      ],
      facts: [
        { label: `County`, value: `Coastal city hall. Galveston County holds most addresses. Harris County holds a share.` },
        { label: `Houses`, value: `Separate rooms near Main Street and FM 518. Later open two-story slabs, many with cables, toward the water.` },
        { label: `Weather`, value: `Creek storm water on low lots. Wind off the bay works on roofs, metal, and paint.` },
        { label: `From the office`, value: `Fixed at the interchange: ${miles} miles southeast along Interstate 45.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en League City tiene dos puntos de partida comunes: una casa más vieja cerca de Main Street y FM 518 que todavía puede ser un cuarto separado, y una losa posterior de dos pisos, incluso casas hacia el lago, donde el área de cocinar se construyó abierta. League City se gobierna solo a lo largo de la Interstate 45. El condado de Galveston cubre la mayoría de las direcciones y el condado de Harris cubre una parte, entre Clear Creek y los fraccionamientos más cerca de Galveston Bay.`,
      paragraphs: [
        `League City expide sus propios permisos. Friendswood, Clear Lake y Pearland están cerca; las casas posteriores incluyen calles a lo largo de ese lago, y sus mostradores no son este. Las cuadras planeadas a menudo tienen una HOA, así que el vidrio hacia la banqueta vale una pregunta, mientras que la corrida interior no es ese paquete. Aun así nombramos la sección, porque un comentario exterior y un pedido de gabinetes no deben compartir un sí supuesto.`,
        `Las casas más viejas cerca de FM 518 pueden estar sobre una losa convencional. Mover una tarja allí significa cortar concreto sin cables que buscar, y luego nivelar un parche que puede no coincidir con el resto del colado. Las secciones posteriores a menudo son postensadas. Los cables se trazan antes de mover un desagüe a cualquier otro sitio. Si los cables rechazan el sitio, la hoja cambia antes de que alguien corte. Los cuartos de cocina más nuevos ya miran al family room, así que el trabajo es almacenamiento, la isla y el camino que camina quien cocina, no el descubrimiento de un pasillo escondido.`,
        `El viento costero que sale de Galveston Bay desgasta techos, metal y pintura, sobre todo más cerca del lago, en temporada de huracanes y en una tormenta fuerte de primavera. Ese desgaste no se parece al daño de granizo millas tierra adentro. La humedad de aquí viene del Golfo y de la bahía. Esa humedad se nombra antes de que se construyan las corridas. La sal y el viento se quedan en el exterior. Adentro, después de que la envolvente está sana, el trabajo es el desagüe, la humedad en el aire y las corridas. Una mancha de plafón de un techo cansado se arregla como su propio punto antes de cerrar acabados nuevos debajo. Las direcciones del condado de Galveston de aquí están bajo la designación de catástrofe de ese condado. Una dirección de Harris no. Los escombros de tormenta son la razón de tratar esa porción con más cuidado, y el diseño de viento se revisa por estructura.`,
        `El terreno bajo cerca de Clear Creek ha tomado agua de tormenta en tormentas tropicales pasadas. Muchas plataformas más nuevas solo se encharcan cuando la lluvia es fuerte. Preguntamos qué historia cuenta este lote. Una fuga de la línea de suministro en una casa de losa es otra visita por completo. El piso y las cajas no se piden como si esas historias fueran idénticas.`,
        `Registramos el cuarto en la casa: esquinas que se desviaron, aberturas de aparatos, el giro de cada puerta que encuentra la isla y la elevación donde el piso cruza al family room. Cómo cocina usted importa tanto como el largo del muro. Una persona que cocina necesita un camino corto. Un grupo necesita un lugar para pararse que no esté frente al horno. Esas notas se vuelven los dibujos del taller. El desmonte empieza solo después de que los plazos son honestos y el contenedor cabe en la entrada.`,
        `El punto es la Interstate 45 en FM 518, ${miles} millas al sureste, usando la Interstate 45 sur al salir de la oficina del oeste. Más cerca de la bahía, el trayecto puede pasar de lo que sugiere la línea. Las citas de League City se anotan vía nuestra oficina en el oeste de Houston (77082). Use el ${phone} antes de que se elijan colores exteriores o se hagan pedidos de gabinetes, y diga si la casa es el pueblo más viejo o una sección posterior.`,
      ],
      notes: [
        {
          title: `Pueblo viejo, cuarto separado`,
          body: `Una casa cerca de FM 518 puede seguir guardando la cocina como su propio cuarto sobre una losa convencional. Reconstruir ese cuarto no exige borrar el muro. Si el tabique se va, probamos primero la estructura y el desagüe. Un cuarto separado con almacenamiento nuevo y mejor luz es un proyecto completo cuando esa es la meta.`,
        },
        {
          title: `Cables en secciones posteriores`,
          body: `Los colados postensados de las áreas más nuevas, incluso las calles hacia el lago, necesitan localizar cables antes de cualquier corte de desagüe. Una losa convencional más cerca del pueblo viejo no. Nos negamos a usar un método para las dos. La visita dice qué cimentación está bajo este piso.`,
        },
        {
          title: `Viento en metal y pintura`,
          body: `El viento costero trabaja sobre techos, metal y pintura más cerca del agua. Es una marca distinta del granizo tierra adentro. El vidrio del lado de la banqueta es lo que hay que resolver con la asociación antes de comprarlo. Las caras de los gabinetes de adentro viajan en otra lista.`,
        },
      ],
      faqs: [
        {
          q: `¿Una cocina más vieja de League City tiene que volverse abierta?`,
          a: `No. Una casa más vieja cerca de FM 518 puede seguir siendo un cuarto separado. Las casas posteriores, incluso muchas a lo largo del lago, ya están abiertas, y forzar un rancho viejo a esa imagen es una elección estructural, no un requisito de estilo. Diremos si el muro puede moverse y si el desagüe de la losa puede sostener el triángulo nuevo. Se permite que quien cocina se quede en un cuarto definido.`,
        },
        {
          q: `¿En qué difieren las revisiones de un fraccionamiento planeado del permiso de la ciudad?`,
          a: `El punto de la asociación, cuando lo hay, es el vidrio que da a la banqueta, resuelto antes de la compra. El permiso de la ciudad es el propio de League City, y aparece cuando cambian tubos, cableado o un muro de carga. Los gabinetes interiores rara vez necesitan una HOA. Programamos el permiso cuando el alcance lo necesita y el paso de la asociación cuando el exterior lo necesita. No son una sola firma.`,
        },
        {
          q: `¿Qué cambia el viento de la bahía en la especificación de los gabinetes?`,
          a: `Las cajas se construyen para aire húmedo, la misma fuerza que cuelga sobre esta parte de la costa. El viento, la sal y la pintura cansada están afuera. Le importan a la cocina si han dejado entrar agua. No eligen la bisagra si el cuarto se ha quedado seco. Hablamos de limpiar piedra y junta como cuidado ordinario. Esa charla no es una afirmación de que el cuarto nunca necesitará un ajuste después de un verano del Golfo.`,
        },
        {
          q: `¿Por qué medir un plano abierto más nuevo?`,
          a: `Porque el cuarto abierto original todavía puede fallar un ángulo recto, y una península que se veía generosa puede bloquear el refrigerador una vez que se dibujan los aparatos reales. Los cables postensados también pueden vetar un fregadero que usted esperaba deslizar. Medimos con cinta el camino, el lugar para dejar las compras y la junta del piso. Los pedidos siguen a la cinta. Una imagen de listado no.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Ayuntamiento costero. El condado de Galveston tiene la mayoría de las direcciones. El condado de Harris tiene una parte.` },
        { label: `Casas`, value: `Cuartos separados cerca de Main Street y FM 518. Losas posteriores abiertas de dos pisos, muchas con cables, hacia el agua.` },
        { label: `Clima`, value: `Agua de tormenta del arroyo en lotes bajos. El viento de la bahía trabaja sobre techos, metal y pintura.` },
        { label: `Desde la oficina`, value: `Fijado en el intercambio: ${miles} millas al sureste a lo largo de la Interstate 45.` },
      ],
    },
  };
}

function clearLake(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Clear Lake means planning a cooking room in the communities around the lake and near Johnson Space Center, where most houses are suburban slabs from the NASA years onward. One-story and two-story plans both appear, and the foundation under the kitchen is a slab until a visit proves otherwise.`,
      paragraphs: [
        `Clear Lake does not give every roof the same city hall. Much of the area sits inside Houston, with smaller cities beside it. We confirm which city permits the address. This page does not name a single counter, because the wrong city on the paperwork is a real way to stall a job. Pearland, Texas City, and Galveston are written up on separate pages. A layout borrowed from one of those pages ignores the slab and the permit sitting under this roof. Some subdivisions have an HOA and some never did. Public-facing glass is what to confirm prior to purchase. Indoor cabinet work is often outside that review, and we still ask.`,
        `The air here is Gulf moisture plus weather off the bay. Orders leave already matched to that air, so August is the month the doors were built around, rather than only the morning they are hung. Bay flooding and wind are the coastal risk, different from a street flood in Katy. This Harris County shore is not the Highway 146 windstorm strip. Thunderstorms still happen. Wind matters more here than it does inland, and an inland hail bruise is not the scar we are describing. Exterior metal, fasteners, and paint live in bay air. Indoors, after the shell stops the weather, the work is the room and the slab.`,
        `Moving a sink on these slabs means cutting concrete or keeping the drain. We do not promise the move until the pour is identified. Some houses from the NASA years are conventional slabs, flatness unknown until we check. Later houses can differ. If cables are present we locate them before a cut. If they are not, the cut is still a patch that has to be leveled, because a ridge becomes a ridge in the new floor. Salt air does not rewrite that plumbing. It weathers the outside. What remains to solve indoors is the drain, damp air, and the runs.`,
        `Roads out of the west office follow Beltway 8 and I-45, and this is one of the longer trips we schedule. The straight-line distance understates the drive. Johnson Space Center is the pin, ${miles} miles southeast, and the odometer will not match that figure on a weekday afternoon. We plan the visit as a trip. Access for a dumpster and a cabinet delivery is judged at the driveway we actually reach, not from the mileage.`,
        `We measure the cooking path, the place people stand, storage, and the joint into the next room. Out-of-square walls show up in houses of every decade. Appliance locations and door swings are recorded before a box is cut. Demolition follows a drawing and a lead time, not a hope that the slab will cooperate. Worktop, splash, illumination, and the floor change are selected as one scope so the heights agree.`,
        `Clear Lake mileage is why the date is confirmed near our office in west Houston (77082). Telephone ${phone} after you know which city issued the address, and mention whether the kitchen is a one-story slab or a two-story plan.`,
      ],
      notes: [
        {
          title: `NASA-year pours`,
          body: `Houses from the space-center decades are slabs, one story or two. The plate under the cooking room is identified on site before anyone promises the basin can shift. An uneven early pour and a later pour that may hide steel are not handed the same saw plan.`,
        },
        {
          title: `Bay air on metal`,
          body: `Wind and water off the bay are the risk along this shore, unlike flooding on a western street. Fasteners and paint live in that air. Runs go in after the shell is holding weather outside, on a plate we have checked for flatness.`,
        },
        {
          title: `Look up the lot`,
          body: `A large share of these streets sit inside Houston, while smaller cities sit beside them. The legal lot picks the desk. This page will not pretend one desk covers every address around the water. Where a subdivision reviews anything, the packet usually concerns the curb view rather than indoor runs.`,
        },
      ],
      faqs: [
        {
          q: `Which city permits this lot?`,
          a: `Whichever city the legal address falls in. A large share of the area is inside Houston, and smaller cities sit beside it. We look up the lot before we talk as if one counter covered the lake. An HOA, where the subdivision has one, usually cares about public-facing glass. The permit question is separate and turns on plumbing, electrical, or structure. The housing era does not decide the permit.`,
        },
        {
          q: `How is bay flooding unlike a flood on a western street?`,
          a: `Water and wind off the bay are the coastal pattern, not the ditch-and-street pattern people know from Katy. Some houses have seen bay water. Others stayed dry. This address is the one to describe. A leak from a supply line is interior and smaller. Exterior fasteners and paint take salt air either way. New cabinets go in after the shell is keeping weather out, on a slab we have checked for flatness.`,
        },
        {
          q: `What does a longer drive change about the work?`,
          a: `The sequence, not the standard. Beltway 8 and I-45 make this one of the longer days leaving the west office, and the straight line to Johnson Space Center understates the afternoon drive. Material drops are planned for that. The kitchen itself is still measured on site: drains, walls, humidity, and the way you cook. Mileage never sets the island.`,
        },
        {
          q: `Why can two Clear Lake slabs need different cuts?`,
          a: `Because the area spans decades of suburban building. An earlier slab may be conventional concrete with no cables and an uneven surface. A later pour may hide cables that have to be found before a saw comes out. We will not guess from the roof pitch. The visit identifies the plate. If the existing drain supports the layout, neither cut is required, and the runs follow the wet wall you already have.`,
        },
      ],
      facts: [
        { label: `County`, value: `Mixed jurisdiction in Harris County around the lake. Confirm which city the lot uses.` },
        { label: `Houses`, value: `NASA-era suburban slabs, both one-story and two-story plans.` },
        { label: `Weather`, value: `Bay wind and flood risk, plus Gulf humidity. Not the street-flood pattern known in Katy.` },
        { label: `From the office`, value: `Laid to Johnson Space Center: ${miles} miles southeast, Beltway 8 plus I-45, and the drive is longer.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Clear Lake significa planear un cuarto de cocina en las comunidades alrededor del lago y cerca de Johnson Space Center, donde la mayoría de las casas son losas suburbanas desde los años de la NASA en adelante. Aparecen plantas de un piso y de dos, y la cimentación bajo la cocina es una losa hasta que una visita demuestre otra cosa.`,
      paragraphs: [
        `Clear Lake no le da a cada techo el mismo ayuntamiento. Gran parte del área está dentro de Houston, con ciudades más pequeñas al lado. Confirmamos qué ciudad permite la dirección. Esta página no nombra un solo mostrador, porque la ciudad equivocada en el papeleo es una manera real de frenar un trabajo. Pearland, Texas City y Galveston están escritos en páginas aparte. Una distribución tomada de una de esas páginas ignora la losa y el permiso que están bajo este techo. Algunos fraccionamientos tienen una HOA y otros nunca la tuvieron. El vidrio de cara al público es lo que hay que confirmar antes de la compra. El trabajo interior de gabinetes a menudo queda fuera de esa revisión, y aun así preguntamos.`,
        `El aire de aquí es humedad del Golfo más clima de la bahía. Los pedidos salen ya emparejados con ese aire, de modo que agosto es el mes alrededor del cual se construyeron las puertas, y no solo la mañana en que se cuelgan. La inundación de la bahía y el viento son el riesgo costero, distinto de una inundación de calle en Katy. Esta orilla del condado de Harris no es la franja de viento de Highway 146. Las tormentas eléctricas todavía ocurren. El viento importa más aquí que tierra adentro, y un golpe de granizo del interior no es la cicatriz que estamos describiendo. El metal exterior, los sujetadores y la pintura viven en el aire de la bahía. Adentro, después de que la envolvente detiene el clima, el trabajo es el cuarto y la losa.`,
        `Mover un fregadero en estas losas significa cortar concreto o conservar el desagüe. No afirmamos el traslado hasta identificar el colado. Algunas casas de los años de la NASA son losas convencionales, con planitud desconocida hasta que la revisamos. Las casas posteriores pueden diferir. Si hay cables, los localizamos antes de un corte. Si no los hay, el corte sigue siendo un parche que hay que nivelar, porque una cresta se vuelve una cresta en el piso nuevo. El aire salado no reescribe esa plomería. Desgasta el exterior. Lo que queda por resolver adentro es el desagüe, el aire húmedo y las corridas.`,
        `Los caminos que salen de la oficina del oeste siguen el Beltway 8 y la I-45, y este es uno de los viajes más largos que agendamos. La distancia en línea recta subestima el trayecto. Johnson Space Center es el punto, ${miles} millas al sureste, y el odómetro no coincidirá con esa cifra en una tarde de día de semana. Planeamos la visita como un viaje. El acceso para un contenedor y una entrega de gabinetes se juzga en la entrada a la que de verdad llegamos, no por el kilometraje.`,
        `Medimos el camino de cocinar, el lugar donde se para la gente, el almacenamiento y la junta hacia el cuarto de al lado. Los muros fuera de escuadra aparecen en casas de cada década. Las ubicaciones de los aparatos y el giro de las puertas se registran antes de que se corte una caja. La demolición sigue a un dibujo y a un plazo, no a una esperanza de que la losa coopere. La cubierta, el salpicadero, la iluminación y el cambio de piso se eligen como un solo alcance para que las alturas coincidan.`,
        `El kilometraje de Clear Lake es la razón de que la fecha se confirme próximo a nuestra oficina en el oeste de Houston (77082). El teléfono ${phone} se usa después de que usted sepa qué ciudad expidió la dirección, y mencione si la cocina es una losa de un piso o una planta de dos pisos.`,
      ],
      notes: [
        {
          title: `Colados de los años de la NASA`,
          body: `Las casas de las décadas del centro espacial son losas, de un piso o de dos. La placa bajo el cuarto de cocina se identifica en el sitio antes de que alguien afirme que la tarja puede moverse. Un colado temprano disparejo y un colado posterior que puede esconder acero no reciben el mismo plan de sierra.`,
        },
        {
          title: `Aire de bahía sobre el metal`,
          body: `El viento y el agua de la bahía son el riesgo a lo largo de esta orilla, a diferencia de la inundación en una calle del oeste. Los sujetadores y la pintura viven en ese aire. Las corridas entran después de que la envolvente mantiene el clima afuera, sobre una placa que hemos revisado por planitud.`,
        },
        {
          title: `Busque el lote`,
          body: `Una parte grande de estas calles está dentro de Houston, mientras ciudades más pequeñas se sientan al lado. El lote legal elige el escritorio. Esta página no fingirá que un escritorio cubre cada dirección alrededor del agua. Donde un fraccionamiento revisa algo, el paquete por lo común concierne la vista de la banqueta y no las corridas interiores.`,
        },
      ],
      faqs: [
        {
          q: `¿Qué ciudad permite este lote?`,
          a: `La ciudad en la que cae la dirección legal. Una parte grande del área está dentro de Houston, y ciudades más pequeñas se sientan al lado. Buscamos el lote antes de hablar como si un mostrador cubriera el lago. Una HOA, donde el fraccionamiento la tiene, por lo común se ocupa del vidrio de cara al público. La pregunta del permiso es aparte y gira sobre plomería, electricidad o estructura. La época de la casa no decide el permiso.`,
        },
        {
          q: `¿En qué se diferencia la inundación de la bahía de una inundación en una calle del oeste?`,
          a: `El agua y el viento de la bahía son el patrón costero, no el patrón de zanja y calle que la gente conoce de Katy. Algunas casas han visto agua de la bahía. Otras se quedaron secas. Esta dirección es la que hay que describir. Una fuga de una línea de suministro es interior y más pequeña. Los sujetadores exteriores y la pintura toman aire salado de cualquier modo. Los gabinetes nuevos entran después de que la envolvente mantiene el clima afuera, sobre una losa que hemos revisado por planitud.`,
        },
        {
          q: `¿Qué cambia un trayecto más largo en el trabajo?`,
          a: `La secuencia, no el estándar. El Beltway 8 y la I-45 hacen de este uno de los días más largos al salir de la oficina del oeste, y la línea recta a Johnson Space Center subestima el trayecto de la tarde. Las entregas de material se planean para eso. La cocina misma todavía se mide en el sitio: desagües, muros, humedad y la manera en que usted cocina. El kilometraje nunca fija la isla.`,
        },
        {
          q: `¿Por qué dos losas de Clear Lake pueden necesitar cortes distintos?`,
          a: `Porque el área abarca décadas de construcción suburbana. Una losa anterior puede ser concreto convencional sin cables y con una superficie dispareja. Un colado posterior puede esconder cables que hay que encontrar antes de que salga una sierra. No adivinaremos por la pendiente del techo. La visita identifica la placa. Si el desagüe existente sostiene la distribución, ninguno de los dos cortes hace falta, y las corridas siguen el muro húmedo que usted ya tiene.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Jurisdicción mixta en el condado de Harris alrededor del lago. Confirme qué ciudad usa el lote.` },
        { label: `Casas`, value: `Losas suburbanas de la era de la NASA, plantas de un piso y de dos.` },
        { label: `Clima`, value: `Viento de bahía y riesgo de inundación, más humedad del Golfo. No el patrón de inundación de calle conocido en Katy.` },
        { label: `Desde la oficina`, value: `Trazado a Johnson Space Center: ${miles} millas al sureste, Beltway 8 más I-45, y el trayecto es más largo.` },
      ],
    },
  };
}

function baytown(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Baytown is planned for a city east of Houston along the Ship Channel, where older neighborhoods and newer subdivisions share a name and do not share a single floor plan. Foundations in the subdivisions are mostly slab. Older streets can mix eras, so we look before we describe the house as new construction.`,
      paragraphs: [
        `Baytown permits its own work. Texas City, Houston, and Clear Lake are nearby on a map and are not this counter. Newer sections sometimes include an HOA, while plenty of the older blocks never did, and glass the roadway sees is the general ask. Cabinets inside an older house without an HOA are just the kitchen. We confirm the block before we tell you to wait on a committee that may not be there.`,
        `A sink that moves on a slab house means cutting the concrete and patching it level, unless the drain already sits where the new layout needs it. Mixed eras mean we do not assume cables. A newer section might be post-tension, and then those cables are mapped prior to any cut. An older pour is more often plain concrete, which can still sit out of level. On either pour the indoor puzzle is the drain, summer damp, and the wood. Hurricane wind is outside that list.`,
        `I-10 east is the drive, and it is a long one from the west side. We schedule Baytown as a trip, not as a stop on the way to a nearer street on the west. Baytown City Hall is the pin, ${miles} miles east. The straight line is not the afternoon you will spend on the freeway. Dumpster placement and the path for cabinet delivery are checked for the driveway on that street, because older blocks and newer subdivisions do not offer the same room to stage.`,
        `Hurricane wind, heavy rain, and the channel's drainage are the context. Cedar Bayou country floods on a pattern unlike streets farther west. Some lots have seen that water and plenty stayed dry, so the lot has to be described. A drip at the supply is not the same event as water that rose in the yard. We look at the room, the slab, and what has to be dry before new finishes go down. Door action after a sticky month is designed into the run before it is purchased. Chambers County is designated a catastrophe area. Baytown also extends into Harris County, and this page does not treat the whole city as that designation. We read the county on the legal address. Hurricane wind can lift debris across the Chambers County portion, and wind design follows the structure.`,
        `The drawing starts with how this household cooks. Older closed rooms need storage that works inside four walls. Newer open plans need an island that does not block the refrigerator. Out-of-square corners are written down in both. Appliance widths, door swings, and the step from this finish into the adjoining room become the shop ticket. Opening the room waits for honest durations. The stone, the tile splash, the fixtures, and the step in the floor are locked while dinner can still be cooked in the old room.`,
        `Baytown gets its slot out of our office in west Houston (77082), reached on ${phone} while you reserve the long eastbound day. Tell us the era of the house and whether a wall is part of the hope.`,
      ],
      notes: [
        {
          title: `Channel blocks and new sections`,
          body: `Older streets can mix construction years on the same block. Newer subdivisions read more like a single campaign of slabs. We identify this foundation before a drain is relocated. An HOA is likely only in some of the newer sections, so an older block is not given a review it does not have.`,
        },
        {
          title: `Cedar Bayou water`,
          body: `Flooding in that country does not behave like a street west of town. Heavy rain and hurricane wind belong in the history you tell us. They do not, by themselves, select a cabinet color. If water entered the house, the slab and the walls have to be ready before boxes are set. If it did not, we still detail the boxes for humidity.`,
        },
        {
          title: `Long eastbound day`,
          body: `I-10 east leaving the west office is a genuine trip. Arrival is a window. We plan material delivery for the access the property actually has, a narrow older drive or a wider subdivision street. The mileage to city hall does not describe your cul-de-sac.`,
        },
      ],
      faqs: [
        {
          q: `Does every Baytown block have an association?`,
          a: `No. An HOA turns up in some newer sections and is missing on many older blocks. Glass the roadway sees is the general ask when one exists. Interior cabinets in a house without an HOA are not waiting on that approval. The city still permits its own building work. Moved plumbing, new electrical, or a structural change is what pulls that permit into the job. We sort the block on the visit.`,
        },
        {
          q: `How should hurricane wind affect the kitchen scope?`,
          a: `As a reason to know the shell is sound, not as a style. Wind, heavy rain, and water from Cedar Bayou country are the local weather story. They differ from flooding on western streets. Exterior repairs that keep weather out come before new interior finishes if the room has been opened to the weather. The cabinet spec itself answers humidity.`,
        },
        {
          q: `What is measured in a mixed-era kitchen?`,
          a: `The room that is there, not the subdivision average. A closed older kitchen and an open newer one produce different drawings. We tape corners, appliances, swings, and the step into the next floor. We also identify the slab so a drain promise matches the concrete. Lead times are stated before the old cabinets leave. A wish to add an island is checked against the walk you need to cook.`,
        },
        {
          q: `Why is the freeway part of the plan?`,
          a: `Because the drive is I-10 east and it is long. A missed measurement means another trip, so the first visit collects the foundation, the access, and the cooking pattern together. You get a price for this kitchen after that, not a citywide average. Call with the street and the era so the day is long enough to see both.`,
        },
      ],
      facts: [
        { label: `County`, value: `Channel city covering Harris and Chambers counties, with its own permits.` },
        { label: `Houses`, value: `Era-mixed older blocks and mostly slab subdivision houses.` },
        { label: `Weather`, value: `Hurricane wind, heavy rain, and Cedar Bayou water, behaving unlike western streets.` },
        { label: `From the office`, value: `Counted east to city hall: ${miles} miles on I-10, long enough to treat as its own day.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Baytown se planea para una ciudad al este de Houston a lo largo del Ship Channel, donde los vecindarios más viejos y los fraccionamientos más nuevos comparten un nombre y no comparten una sola planta. Las cimentaciones de los fraccionamientos son sobre todo losa. Las calles más viejas pueden mezclar épocas, así que miramos antes de describir la casa como construcción nueva.`,
      paragraphs: [
        `Baytown permite su propio trabajo. Texas City, Houston y Clear Lake están cerca en un mapa y no son este mostrador. Las secciones más nuevas a veces incluyen una HOA, mientras que muchas de las cuadras más viejas nunca la tuvieron, y el vidrio que ve la calzada es la pregunta general. Los gabinetes dentro de una casa más vieja sin una HOA son solo la cocina. Confirmamos la cuadra antes de decirle que espere a un comité que puede no estar.`,
        `Un fregadero que se mueve en una casa de losa significa cortar el concreto y parcharlo a nivel, a menos que el desagüe ya esté donde lo necesita la distribución nueva. Las épocas mezcladas significan que no suponemos cables. Una sección más nueva podría ser postensada, y entonces esos cables se mapean antes de cualquier corte. Un colado más viejo es más a menudo concreto sencillo, que todavía puede estar fuera de nivel. En cualquiera de los dos colados el acertijo interior es el desagüe, la humedad del verano y la madera. El viento de huracán está fuera de esa lista.`,
        `La I-10 este es el trayecto, y es largo desde el lado oeste. Agendamos Baytown como un viaje, no como una parada de camino a una calle más cercana del oeste. Baytown City Hall es el punto, ${miles} millas al este. La línea recta no es la tarde que usted pasará en la autopista. La colocación del contenedor y el camino para la entrega de gabinetes se revisan para la entrada de esa calle, porque las cuadras más viejas y los fraccionamientos más nuevos no ofrecen el mismo espacio para preparar el trabajo.`,
        `El viento de huracán, la lluvia fuerte y el drenaje del canal son el contexto. El país de Cedar Bayou se inunda con un patrón distinto de las calles más al oeste. Algunos lotes han visto esa agua y muchos se quedaron secos, así que el lote tiene que describirse. Un goteo en el suministro no es el mismo evento que el agua que subió en el patio. Miramos el cuarto, la losa y lo que tiene que estar seco antes de que bajen los acabados nuevos. La acción de las puertas después de un mes pegajoso se diseña en la corrida antes de comprarla. El condado de Chambers está designado como área de catástrofe. Baytown también se extiende al condado de Harris, y esta página no trata a toda la ciudad como esa designación. Leemos el condado en la dirección legal. El viento de huracán puede levantar escombros a través de la porción del condado de Chambers, y el diseño de viento sigue a la estructura.`,
        `El dibujo empieza con cómo cocina este hogar. Los cuartos cerrados más viejos necesitan almacenamiento que funcione dentro de cuatro muros. Los planos abiertos más nuevos necesitan una isla que no bloquee el refrigerador. Las esquinas fuera de escuadra se anotan en ambos. Los anchos de los aparatos, el giro de las puertas y el escalón de este acabado al cuarto contiguo se vuelven la orden del taller. Abrir el cuarto espera duraciones honestas. La piedra, el salpicadero de azulejo, los accesorios y el escalón del piso se fijan mientras todavía se puede cocinar la cena en el cuarto viejo.`,
        `Baytown recibe su turno fuera de nuestra oficina en el oeste de Houston (77082), y se alcanza en el ${phone} mientras usted reserva el día largo hacia el este. Díganos la época de la casa y si un muro es parte de la esperanza.`,
      ],
      notes: [
        {
          title: `Cuadras del canal y secciones nuevas`,
          body: `Las calles más viejas pueden mezclar años de construcción en la misma cuadra. Los fraccionamientos más nuevos se leen más como una sola campaña de losas. Identificamos esta cimentación antes de reubicar un desagüe. Una HOA es probable solo en algunas de las secciones más nuevas, así que a una cuadra más vieja no se le da una revisión que no tiene.`,
        },
        {
          title: `Agua de Cedar Bayou`,
          body: `La inundación en ese país no se comporta como una calle al oeste del pueblo. La lluvia fuerte y el viento de huracán pertenecen a la historia que usted nos cuenta. Ellos, por sí solos, no eligen un color de gabinete. Si el agua entró a la casa, la losa y los muros tienen que estar listos antes de colocar las cajas. Si no entró, igual detallamos las cajas para la humedad.`,
        },
        {
          title: `Día largo hacia el este`,
          body: `La I-10 este al salir de la oficina del oeste es un viaje de verdad. La llegada es una ventana. Planeamos la entrega de material para el acceso que la propiedad tiene de verdad, una entrada vieja estrecha o una calle más ancha de fraccionamiento. El kilometraje al ayuntamiento no describe su retorno.`,
        },
      ],
      faqs: [
        {
          q: `¿Cada cuadra de Baytown tiene una asociación?`,
          a: `No. Una HOA aparece en algunas secciones más nuevas y falta en muchas cuadras más viejas. El vidrio que ve la calzada es la pregunta general cuando existe una. Los gabinetes interiores de una casa sin una HOA no están esperando esa aprobación. La ciudad igual permite su propio trabajo de construcción. La plomería movida, lo eléctrico nuevo o un cambio estructural es lo que mete ese permiso en el trabajo. Ordenamos la cuadra en la visita.`,
        },
        {
          q: `¿Cómo debe afectar el viento de huracán al alcance de la cocina?`,
          a: `Como una razón para saber que la envolvente está sana, no como un estilo. El viento, la lluvia fuerte y el agua del país de Cedar Bayou son la historia local del clima. Difieren de la inundación en calles del oeste. Las reparaciones exteriores que mantienen el clima afuera vienen antes de los acabados interiores nuevos si el cuarto se ha abierto al clima. La especificación de los gabinetes responde a la humedad.`,
        },
        {
          q: `¿Qué se mide en una cocina de épocas mezcladas?`,
          a: `El cuarto que está, no el promedio del fraccionamiento. Una cocina cerrada más vieja y una abierta más nueva producen dibujos distintos. Medimos con cinta esquinas, aparatos, giros y el escalón al piso siguiente. También identificamos la losa para que un acuerdo sobre el desagüe coincida con el concreto. Los plazos se dicen antes de que salgan los gabinetes viejos. Un deseo de añadir una isla se revisa contra el recorrido que usted necesita para cocinar.`,
        },
        {
          q: `¿Por qué la autopista es parte del plan?`,
          a: `Porque el trayecto es la I-10 este y es largo. Una medición fallida significa otro viaje, así que la primera visita junta la cimentación, el acceso y el patrón de cocina. Usted recibe un precio de esta cocina después de eso, no un promedio de toda la ciudad. Llame con la calle y la época para que el día alcance a ver las dos.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Ciudad del canal que cubre los condados de Harris y Chambers, con permisos propios.` },
        { label: `Casas`, value: `Cuadras más viejas de épocas mezcladas y casas de fraccionamiento sobre todo de losa.` },
        { label: `Clima`, value: `Viento de huracán, lluvia fuerte y agua de Cedar Bayou, con un comportamiento distinto del de las calles del oeste.` },
        { label: `Desde la oficina`, value: `Contado al este hasta el ayuntamiento: ${miles} millas por la I-10, lo bastante largo para tratarlo como su propio día.` },
      ],
    },
  };
}

function galveston(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Galveston is a room planned inside a house that is raised for surge and wind on a barrier island. Nineteenth-century buildings on piers, beach houses, and later construction built for wind and water all appear here. The place you cook is still a kitchen. The way you reach it is part of the plan.`,
      paragraphs: [
        `A Heights bungalow on pier-and-beam and a Galveston house on piers are both raised, and they are not the same structure. Island houses are elevated for surge and wind. The walk from the street to the door changes, and so does the way cabinets are carried up. We plan the layout for the cooking space, and we plan the carry. A long plumbing drop is not the short drain of a mainland slab. Salt air is an exterior problem. Fasteners and exterior metals live in that air. Inside, the work is still the drains, damp air, and the wood.`,
        `The city permits island work. The building application at City of Galveston Development Services includes remodel as a scope of work, and applications are submitted electronically. Parts of the island, including blocks near the Strand and the East End, sit in historic districts. Exterior changes there follow those rules. A kitchen behind the wall is planned on its own once the street-facing limits are clear. Should an HOA also cover the block, public-side glass is a separate question from the historic-district rules. We do not treat a historic facade as a cabinet choice, nor do we ignore it when the scope touches the outside.`,
        `Texas City, Clear Lake, and Baytown are the nearby pages. None of them is this island. A slab kitchen in one of those cities does not teach us how boxes will climb a Galveston stair. We look at access, the length of the drain run, and whether this block limits what the street sees. Then we draw storage, the appliances, and where people stand.`,
        `Humidity in Gulf air still moves wood. The climb those pieces must make is written into the order before fabrication. A box that fits the stair and the landing is a different order from a box that only fits the wall. We acclimate wood in the house. Worktop, splash, illumination, and flooring are chosen before demolition, with the haul path written down. If a historic district rule affects a window or the exterior trim, that approval is on the schedule before those pieces are touched. Faces on interior cabinets fall outside that rule. An exterior kitchen window, or a door, on this island sits in Galveston County, which puts the opening in that county-wide catastrophe area. Wind design has to be checked for the structure. Much of the designated coastal ground is also in the windborne debris region.`,
        `The drive is I-45 south and it is the far end of the area we schedule. Distance is pinned to the Galveston Seawall, ${miles} miles southeast, and the line is shorter than the road. We treat the day as travel, not a local errand. Elevation changes the unload. A crew that can park at a suburban driveway cannot assume the same staging on a raised island lot.`,
        `Cabinet carries for the island are discussed around our office in west Houston (77082). Only ${phone} sets that appointment. Tell us about the stairs, the historic district if you are in one, and whether the drain has to move.`,
      ],
      notes: [
        {
          title: `Stairs and the boxes`,
          body: `Delivery is part of the kitchen plan. Risers, landings, and turns decide which cabinet sizes can go up and which have to be built to pass. We measure that path on the visit. A beautiful run that cannot be carried is not a plan.`,
        },
        {
          title: `Strand and East End`,
          body: `Blocks near the Strand and in the East End can sit in historic districts. Exterior changes follow those district rules. Cooking in that room is drawn for how you use it. If the scope never touches the outside, the district rule and the cabinet order stay on separate tracks. We confirm which track this address is on.`,
        },
        {
          title: `Salt air, interior drains`,
          body: `Salt works on exterior metals and fasteners. It does not choose the sink location. The drain line on a raised house is longer than a slab stub downstairs on the mainland. We trace it before we agree a sink can move. Humidity is why the coast changes the wood order, not because salt sits on the hinge.`,
        },
      ],
      faqs: [
        {
          q: `How is a pier house unlike a bungalow on piers?`,
          a: `Both are raised. The island house is elevated for surge and wind, with a different structure, a different stair, and a different exposure to salt air. A bungalow on pier-and-beam in the Heights is not the template we copy. We look at this building's access and its drain drop. The kitchen drawing starts after that, in the room where you cook.`,
        },
        {
          q: `What may the city application include?`,
          a: `Remodel is a scope of work on the City of Galveston Development Services building application, and the application is submitted electronically. We do not expand that into a tutorial on the form. Historic districts, including areas by the Strand and the East End, add rules for exterior changes. Interior work still needs a clear scope. We sort the application path for this address after we know whether the outside is involved.`,
        },
        {
          q: `Why does elevation change the cabinet order?`,
          a: `Because the boxes have to travel from the truck to the kitchen. Stairs, turns, and the height above the street are measured, not guessed from a listing. Sizes that will not pass are redesigned before they are built. The plumbing drop is planned in the same visit. Salt air remains an exterior maintenance fact while the interior spec answers humidity and the drain.`,
        },
        {
          q: `What should you have ready before the trip down?`,
          a: `The story of the stairs, any historic-district constraint you already know, and what you want the kitchen to do. The Seawall pin is ${miles} miles off in a straight line, and I-45 south is farther. One visit should collect access, structure, and the cooking layout so we are not guessing from the mainland. The price is this kitchen after that visit.`,
        },
      ],
      facts: [
        { label: `County`, value: `Island city in Galveston County. Development Services takes the building application.` },
        { label: `Houses`, value: `Pier buildings from the nineteenth century, beach houses, and later wind-and-water construction.` },
        { label: `Weather`, value: `Surge, wind, salt on exterior metals.` },
        { label: `From the office`, value: `Run toward the Seawall: ${miles} miles southeast, with I-45 south as the long road.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Galveston es un cuarto planeado dentro de una casa levantada para la marejada y el viento en una isla barrera. Aquí aparecen edificios del siglo XIX sobre pilotes, casas de playa y construcción posterior hecha para el viento y el agua. El lugar donde usted cocina sigue siendo una cocina. La manera de llegar a ella es parte del plan.`,
      paragraphs: [
        `Un bungalow de Heights sobre pilotes y viga y una casa de Galveston sobre pilotes están ambos elevados, y no son la misma estructura. Las casas de la isla están elevadas para la marejada y el viento. Cambia el recorrido de la calle a la puerta, y también cambia la manera de subir los gabinetes. Planeamos la distribución del espacio de cocinar, y planeamos el acarreo. Una caída larga de plomería no es el desagüe corto de una losa continental. El aire salado es un problema exterior. Los sujetadores y los metales exteriores viven en ese aire. Adentro, el trabajo sigue siendo los desagües, el aire húmedo y la madera.`,
        `La ciudad permite el trabajo de la isla. La solicitud de construcción en Development Services de la Ciudad de Galveston incluye la remodelación como un alcance de trabajo, y las solicitudes se presentan de forma electrónica. Partes de la isla, incluso cuadras cerca del Strand y del East End, están en distritos históricos. Los cambios exteriores allí siguen esas reglas. Una cocina detrás del muro se planea por su cuenta una vez que están claros los límites de lo que da a la calle. Si una HOA también cubre la cuadra, el vidrio del lado público es una pregunta aparte de las reglas del distrito histórico. No tratamos una fachada histórica como una elección de gabinete, ni la ignoramos cuando el alcance toca el exterior.`,
        `Texas City, Clear Lake y Baytown son las páginas cercanas. Ninguna de ellas es esta isla. Una cocina de losa en una de esas ciudades no nos enseña cómo subirán las cajas por una escalera de Galveston. Miramos el acceso, el largo del recorrido del desagüe y si esta cuadra limita lo que ve la calle. Luego dibujamos el almacenamiento, los aparatos y dónde se para la gente.`,
        `La humedad del aire del Golfo todavía mueve la madera. La subida que esas piezas tienen que hacer se escribe en el pedido antes de fabricarlas. Una caja que cabe en la escalera y en el descanso es un pedido distinto de una caja que solo cabe en el muro. Aclimatamos la madera en la casa. La cubierta, el salpicadero, la iluminación y el piso se eligen antes de la demolición, con el camino de acarreo escrito. Si una regla de distrito histórico afecta una ventana o el remate exterior, esa aprobación va en el calendario antes de tocar esas piezas. Las caras de los gabinetes interiores quedan fuera de esa regla. Una ventana exterior de cocina, o una puerta, en esta isla está en el condado de Galveston, lo que pone la abertura en esa área de catástrofe de todo el condado. El diseño de viento tiene que revisarse para la estructura. Gran parte del terreno costero designado también está en la región de escombros arrastrados por el viento.`,
        `El trayecto es la I-45 sur y es el extremo lejano del área que agendamos. La distancia se fija en el Galveston Seawall, ${miles} millas al sureste, y la línea es más corta que el camino. Tratamos el día como viaje, no como un mandado local. La elevación cambia la descarga. Una cuadrilla que puede estacionarse en una entrada suburbana no puede suponer el mismo montaje en un lote elevado de la isla.`,
        `Los acarreos de gabinetes para la isla se hablan alrededor de nuestra oficina en el oeste de Houston (77082). Solo el ${phone} fija esa cita. Cuéntenos de las escaleras, del distrito histórico si usted está en uno, y de si el desagüe tiene que moverse.`,
      ],
      notes: [
        {
          title: `Escaleras y las cajas`,
          body: `La entrega es parte del plan de la cocina. Los peraltes, los descansos y los giros deciden qué tamaños de gabinete pueden subir y cuáles tienen que construirse para pasar. Medimos ese camino en la visita. Una corrida hermosa que no se puede acarrear no es un plan.`,
        },
        {
          title: `Strand y East End`,
          body: `Las cuadras cerca del Strand y en el East End pueden estar en distritos históricos. Los cambios exteriores siguen las reglas de esos distritos. Cocinar en ese cuarto se dibuja para cómo usted lo usa. Si el alcance nunca toca el exterior, la regla del distrito y el pedido de gabinetes se quedan en vías separadas. Confirmamos en qué vía está esta dirección.`,
        },
        {
          title: `Aire salado, desagües interiores`,
          body: `La sal trabaja sobre metales exteriores y sujetadores. No elige la ubicación del fregadero. La línea de desagüe de una casa elevada es más larga que un muñón de losa abajo en el continente. La trazamos antes de aceptar que un fregadero pueda moverse. La humedad es la razón de que la costa cambie el pedido de madera, no porque la sal se siente en la bisagra.`,
        },
      ],
      faqs: [
        {
          q: `¿En qué se diferencia una casa sobre pilotes de un bungalow sobre pilotes?`,
          a: `Ambos están elevados. La casa de la isla está elevada para la marejada y el viento, con una estructura distinta, una escalera distinta y una exposición distinta al aire salado. Un bungalow sobre pilotes y viga en Heights no es la plantilla que copiamos. Miramos el acceso de este edificio y la caída de su desagüe. El dibujo de la cocina empieza después de eso, en el cuarto donde usted cocina.`,
        },
        {
          q: `¿Qué puede incluir la solicitud de la ciudad?`,
          a: `La remodelación es un alcance de trabajo en la solicitud de construcción de Development Services de la Ciudad de Galveston, y la solicitud se presenta de forma electrónica. No ampliamos eso a un tutorial del formulario. Los distritos históricos, incluso áreas junto al Strand y el East End, añaden reglas para los cambios exteriores. El trabajo interior igual necesita un alcance claro. Ordenamos la vía de la solicitud para esta dirección después de saber si el exterior está involucrado.`,
        },
        {
          q: `¿Por qué la elevación cambia el pedido de gabinetes?`,
          a: `Porque las cajas tienen que viajar del camión a la cocina. Las escaleras, los giros y la altura sobre la calle se miden, no se adivinan desde un listado. Los tamaños que no pasarán se rediseñan antes de construirlos. La caída de la plomería se planea en la misma visita. El aire salado sigue siendo un hecho de mantenimiento exterior mientras la especificación interior responde a la humedad y al desagüe.`,
        },
        {
          q: `¿Qué debe tener listo antes del viaje hacia abajo?`,
          a: `La historia de las escaleras, cualquier límite de distrito histórico que usted ya conozca y lo que quiere que haga la cocina. El punto del Seawall está a ${miles} millas en línea recta, y la I-45 sur es más lejos. Una visita debe juntar el acceso, la estructura y la distribución de la cocina para que no estemos adivinando desde el continente. El precio es esta cocina después de esa visita.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Ciudad isleña en el condado de Galveston. Development Services recibe la solicitud de construcción.` },
        { label: `Casas`, value: `Edificios sobre pilotes del siglo XIX, casas de playa y construcción posterior para viento y agua.` },
        { label: `Clima`, value: `Marejada, viento y sal sobre metales exteriores.` },
        { label: `Desde la oficina`, value: `Recorrido hacia el Seawall: ${miles} millas al sureste, con la I-45 sur como el camino largo.` },
      ],
    },
  };
}

function texasCity(area: AreaProfile): KitchenCityCopy {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kitchen remodeling in Texas City is interior work in a mostly slab suburban house on Galveston Bay, with the dike and the refineries as the setting and not as a cabinet style. These are everyday slabs. They are not Galveston houses on historic piers, though elevation rules can still apply near the water. We repeat that idea without inventing a code edition or a rule number.`,
      paragraphs: [
        `Texas City has its own permits. An HOA shows up on only some subdivisions. When it does, roadway glass is the general item. Galveston, Clear Lake, and Baytown are nearby and do not lend this address their counters or their foundations. A pier house on the island is a different building. A Texas City kitchen is the slab and the room after weather stays outside. If an elevation rule reaches a lot near the water, we follow what applies to that lot and we do not pretend the whole town is a historic pier district.`,
        `Moving a sink means cutting the slab or respecting the drain that is already there. Most of these pours are conventional suburban concrete. A cut has no cable to find unless the house is one of the later ones that used them, which is why we look instead of announcing a method from the dike road. The concrete may not be flat. Cabinet runs and the new floor will show a ridge that the old floor concealed. Keeping the sink is a sound plan when the cook's triangle already works.`,
        `Surge and bay flooding are the water story outside. A supply-line leak inside a slab house is a different visit from storm water that rose from the street. We ask which one you have had, if either. Humidity and salt influence exterior fasteners and paint. Inside, once weather stays outdoors, the runs are still detailed for damp coastal air so wood behaves in summer. Wind off the bay is not hail from inland counties. Because the city lies in Galveston County, a door or an exterior kitchen window is inside the catastrophe designation that covers the whole county. Wind design gets checked on this structure before that opening is specified. Wind can lift debris along this bay shoreline.`,
        `I-45 south is the road down from the west office, longer than the straight line to downtown Texas City. The pin is that downtown, ${miles} miles southeast. We book the day as travel. Older residential streets and newer subdivision drives do not stage a dumpster the same way, so access is part of the first look. The refinery skyline is not a measurement. The room is.`,
        `We tape the kitchen you cook in. Corners, appliance slots, door swings, and the height where the floor meets the next room go on the sheet that becomes the order. Storage and a landing for groceries are drawn for the number of people who actually stand there. Strip-out comes once layout and shop durations are known. Worktop edge, splash, task lights, and the seam where finishes meet get chosen together. A sample chip is not a sequence.`,
        `Texas City stays on the route map below our office in west Houston (77082). Request the day through ${phone} solely by naming the street and whether the lot feels the bay. Say if a supply leak or street water is part of the history.`,
      ],
      notes: [
        {
          title: `Slab, not island piers`,
          body: `The houses are suburban slabs. Historic pier construction on the island is a different structure, even though a lot near the water here can still face an elevation rule. We do not borrow a pier detail, and we do not invent a section number. The kitchen drawing is the slab drain and the room.`,
        },
        {
          title: `Surge versus a leak`,
          body: `Water that rose from the bay or the street is not a pinhole on a supply line. Both can affect a floor. They are not planned the same way. Tell us which history the house has. New finishes go in when the slab is ready, and the boxes are still detailed for humidity on a house that stayed dry.`,
        },
        {
          title: `Fasteners and paint outside`,
          body: `Salt works on exterior fasteners and paint. That maintenance sits outside the cooking room. It becomes a kitchen fact only if the shell has let weather in. Once the room is closed to the weather, the remaining work is the slab, the drain, and the cabinets. Coastal wind is recorded as coastal wind.`,
        },
      ],
      faqs: [
        {
          q: `Who permits a kitchen here?`,
          a: `This city does. We do not quote a code edition from memory on this page. The permit follows the city's process for the scope you actually build. An HOA touches only some subdivisions, so many streets have no exterior committee at all. Moved plumbing or electrical work is what typically brings the permit in. We confirm the scope against the address before orders are placed.`,
        },
        {
          q: `How is this different from an island house on piers?`,
          a: `Those island houses are raised on piers, often with historic-district rules in certain blocks. Texas City residential streets are mostly slab houses behind the dike. Elevation rules can still matter near the water. They are not a reason to pretend the kitchen is up a nineteenth-century stair. Cabinet delivery is a driveway question here, unless the specific lot says otherwise. We look.`,
        },
        {
          q: `What should the first visit settle?`,
          a: `Whether the slab is flat enough for the new run, whether the drain should stay, and how you cook. Surge history and any supply leak are separated in that conversation. Salt on exterior fasteners is noted if it has opened the shell to weather. The order for boxes, counter, backsplash, and floor follows those facts. That downtown pin is ${miles} miles off by line, so the visit is built to gather them in one trip down I-45.`,
        },
        {
          q: `Why specify cabinets for coastal air if the salt is outside?`,
          a: `Because humidity is inside. Wood moves in bay air even when the fasteners taking salt are on the siding. We specify the boxes for that movement before they are built. Salt remains an exterior problem. The drain remains a slab problem. Keeping those three ideas apart is how the scope stays honest: fasteners and paint outdoors, humidity in the boxes, plumbing in the concrete.`,
        },
      ],
      facts: [
        { label: `County`, value: `Bayfront city in Galveston County, permitting its own work.` },
        { label: `Houses`, value: `Everyday slab suburbia behind the dike. Elevation can still matter near the water. Not historic island piers.` },
        { label: `Weather`, value: `Surge, bay water, and salt on outside fasteners and paint. An indoor supply leak is another visit.` },
        { label: `From the office`, value: `Dropped on downtown: ${miles} miles southeast, I-45 south, road time beyond the line.` },
      ],
    },
    es: {
      lede: `La remodelación de cocinas en Texas City es trabajo interior en una casa suburbana de losa en su mayor parte sobre Galveston Bay, con el dique y las refinerías como escenario y no como un estilo de gabinete. Estas son losas de todos los días. No son casas de Galveston sobre pilotes históricos, aunque las reglas de elevación todavía pueden aplicar cerca del agua. Repetimos esa idea sin inventar una edición de código ni un número de regla.`,
      paragraphs: [
        `Texas City tiene sus propios permisos. Una HOA aparece solo en algunos fraccionamientos. Cuando aparece, el vidrio de la calzada es el punto general. Galveston, Clear Lake y Baytown están cerca y no prestan a esta dirección sus mostradores ni sus cimentaciones. Una casa sobre pilotes en la isla es otro edificio. Una cocina de Texas City es la losa y el cuarto después de que el clima se queda afuera. Si una regla de elevación alcanza un lote cerca del agua, seguimos lo que aplica a ese lote y no fingimos que todo el pueblo es un distrito histórico de pilotes.`,
        `Mover un fregadero significa cortar la losa o respetar el desagüe que ya está. La mayoría de estos colados son concreto suburbano convencional. Un corte no tiene un cable que encontrar a menos que la casa sea de las posteriores que los usaron, y por eso miramos en lugar de anunciar un método desde el camino del dique. El concreto puede no estar plano. Las corridas de gabinetes y el piso nuevo mostrarán una cresta que el piso viejo ocultaba. Dejar el fregadero es un plan sensato cuando el triángulo de quien cocina ya funciona.`,
        `La marejada y la inundación de la bahía son la historia de agua de afuera. Una fuga de la línea de suministro dentro de una casa de losa es una visita distinta del agua de tormenta que subió desde la calle. Preguntamos cuál de las dos ha tenido, si alguna. La humedad y la sal influyen en los sujetadores exteriores y en la pintura. Adentro, una vez que el clima se queda afuera, las corridas igual se detallan para el aire costero húmedo de modo que la madera se comporte en verano. El viento de la bahía no es granizo de condados del interior. Como la ciudad está en el condado de Galveston, una puerta o una ventana exterior de cocina está dentro de la designación de catástrofe que cubre todo el condado. El diseño de viento se revisa en esta estructura antes de especificar esa abertura. El viento puede levantar escombros a lo largo de esta orilla de la bahía.`,
        `La I-45 sur es el camino hacia abajo desde la oficina del oeste, más largo que la línea recta al centro de Texas City. El punto es ese centro, ${miles} millas al sureste. Reservamos el día como viaje. Las calles residenciales más viejas y las entradas de fraccionamientos más nuevos no montan un contenedor de la misma manera, así que el acceso es parte de la primera mirada. El horizonte de las refinerías no es una medición. El cuarto sí.`,
        `Medimos con cinta la cocina en la que usted cocina. Las esquinas, los huecos de los aparatos, el giro de las puertas y la altura donde el piso encuentra el cuarto de al lado van en la hoja que se vuelve el pedido. El almacenamiento y un lugar para las compras se dibujan para el número de personas que de verdad se paran allí. El desmonte llega una vez que se conocen la distribución y las duraciones del taller. El canto de la cubierta, el salpicadero, las luces de trabajo y la costura donde se encuentran los acabados se eligen juntos. Una muestra de color no es una secuencia.`,
        `Texas City se queda en el mapa de rutas debajo de nuestra oficina en el oeste de Houston (77082). Solicite el día por el ${phone} solo nombrando la calle y si el lote siente la bahía. Diga si una fuga de suministro o el agua de la calle es parte de la historia.`,
      ],
      notes: [
        {
          title: `Losa, no pilotes de isla`,
          body: `Las casas son losas suburbanas. La construcción histórica sobre pilotes en la isla es otra estructura, aunque un lote cerca del agua aquí todavía puede enfrentar una regla de elevación. No tomamos prestado un detalle de pilote, y no inventamos un número de sección. El dibujo de la cocina es el desagüe de la losa y el cuarto.`,
        },
        {
          title: `Marejada frente a una fuga`,
          body: `El agua que subió de la bahía o de la calle no es un agujero de alfiler en una línea de suministro. Las dos pueden afectar un piso. No se planean de la misma manera. Díganos qué historia tiene la casa. Los acabados nuevos entran cuando la losa está lista, y las cajas igual se detallan para la humedad en una casa que se quedó seca.`,
        },
        {
          title: `Sujetadores y pintura afuera`,
          body: `La sal trabaja sobre sujetadores exteriores y pintura. Ese mantenimiento se sienta fuera del cuarto de cocina. Se vuelve un hecho de la cocina solo si la envolvente ha dejado entrar el clima. Una vez que el cuarto está cerrado al clima, el trabajo que queda es la losa, el desagüe y los gabinetes. El viento costero se registra como viento costero.`,
        },
      ],
      faqs: [
        {
          q: `¿Quién permite una cocina aquí?`,
          a: `Esta ciudad. No citamos de memoria una edición de código en esta página. El permiso sigue el proceso de la ciudad para el alcance que usted construye de verdad. Una HOA toca solo algunos fraccionamientos, así que muchas calles no tienen ningún comité exterior. La plomería o el trabajo eléctrico movidos son lo que por lo común mete el permiso. Confirmamos el alcance contra la dirección antes de hacer pedidos.`,
        },
        {
          q: `¿En qué se diferencia esto de una casa de isla sobre pilotes?`,
          a: `Esas casas de la isla están elevadas sobre pilotes, a menudo con reglas de distrito histórico en ciertas cuadras. Las calles residenciales de Texas City son sobre todo casas de losa detrás del dique. Las reglas de elevación todavía pueden importar cerca del agua. No son una razón para fingir que la cocina está arriba de una escalera del siglo XIX. La entrega de gabinetes aquí es una pregunta de la entrada, a menos que el lote específico diga otra cosa. Miramos.`,
        },
        {
          q: `¿Qué debe resolver la primera visita?`,
          a: `Si la losa está lo bastante plana para la corrida nueva, si el desagüe debe quedarse y cómo cocina usted. La historia de marejada y cualquier fuga de suministro se separan en esa conversación. La sal en los sujetadores exteriores se anota si ha abierto la envolvente al clima. El pedido de cajas, cubierta, salpicadero y piso sigue a esos hechos. Ese punto del centro está a ${miles} millas en línea, así que la visita se arma para juntarlos en un solo viaje por la I-45.`,
        },
        {
          q: `¿Por qué especificar gabinetes para el aire costero si la sal está afuera?`,
          a: `Porque la humedad está adentro. La madera se mueve en el aire de la bahía incluso cuando los sujetadores que toman la sal están en el revestimiento. Especificamos las cajas para ese movimiento antes de construirlas. La sal sigue siendo un problema exterior. El desagüe sigue siendo un problema de la losa. Mantener esas tres ideas aparte es como el alcance se queda honesto: sujetadores y pintura afuera, humedad en las cajas, plomería en el concreto.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Ciudad frente a la bahía en el condado de Galveston, que permite su propio trabajo.` },
        { label: `Casas`, value: `Suburbio cotidiano de losa detrás del dique. La elevación todavía puede importar cerca del agua. No son pilotes históricos de la isla.` },
        { label: `Clima`, value: `Marejada, agua de bahía y sal sobre sujetadores y pintura de afuera. Una fuga interior de suministro es otra visita.` },
        { label: `Desde la oficina`, value: `Puesto en el centro: ${miles} millas al sureste, I-45 sur, tiempo de camino más allá de la línea.` },
      ],
    },
  };
}

export const group5: Record<string, KitchenBuilder> = {
  'jersey-village': jerseyVillage,
  'towne-lake': towneLake,
  'bridgeland': bridgeland,
  'cypress': cypress,
  'humble': humble,
  'atascocita': atascocita,
  'friendswood': friendswood,
  'league-city': leagueCity,
  'clear-lake': clearLake,
  'baytown': baytown,
  'galveston': galveston,
  'texas-city': texasCity,
};

export const coverage5: Record<string, { included: readonly number[]; skipped: readonly number[] }> = {
  'jersey-village': { included: [1, 3, 4, 5, 7], skipped: [2, 6, 8, 9] },
  'towne-lake': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'bridgeland': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'cypress': { included: [1, 2, 3, 4, 5, 7, 8], skipped: [6, 9] },
  'humble': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'atascocita': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'friendswood': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'league-city': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'clear-lake': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'baytown': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'galveston': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
  'texas-city': { included: [1, 2, 3, 4, 5, 7], skipped: [6, 8, 9] },
};
