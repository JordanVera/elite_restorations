import type { KitchenBuilder } from '@/lib/local/kitchen/types';
import { areaMiles, type AreaProfile } from '@/lib/local/areas';
import { site } from '@/lib/site';

const westchase: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Westchase kitchen remodeling starts by naming the building you actually cook in. Along Westheimer, Richmond, and the Sam Houston Tollway, a slab townhome from the 1970s–1990s shares a wall and a short cabinet run, while a single-family ranch nearby may still be a closed postwar galley. Cabinets, the counter, and the walk from the sink to the range are drawn for that one address before any box comes out.`,
      paragraphs: [
        `Westchase is a district of offices, townhomes, and detached houses, not one floor plan with a neighborhood label. The townhome row and the ranch street can sit a few blocks apart and still ask for different drawings. We start the visit by walking the cook space you have, including the refrigerator door, the pantry that has to live on your side of the studs, and the place where groceries actually land. A cabinet order written for the ranch will not fit the townhome, and the reverse wastes the only long wall the townhome owns.`,
        `Most of those townhomes, and a great many of the houses, went up from the seventies into the nineties. On this side of town that era usually means a poured slab rather than a crawlspace under the sink. The drain either stays where the concrete already put it, or the slab is cut and patched before new boxes arrive. Sliding the sink across the room is a different job from refacing the cabinets around it. An older pad can also rock or ridge. New doors and a new floor will broadcast a hump that old vinyl hid. Flatness gets checked while the layout is still paper.`,
        `Drainage here runs toward Barker Reservoir and the local bayous. Hard rain ponds on flat pavement. Low ground near those reservoir pools has taken storm water in earlier tropical systems. Higher pads have not all seen the same water. We will not tell you every street flooded, because that is not what the ground shows. The visit asks what this lot did. August humidity that swells a wood door is a separate problem from water that entered off a low pad. One is a cabinet specification. The other is a floor and a wall that have to be understood before new finishes go down.`,
        `Exterior kitchen openings here are outside the windstorm catastrophe strip, which inside Harris is only cities situated east of Highway 146, such as La Porte and Seabrook. Changing the floor plan is a remodel with plan review. Houston publishes a processing range of 1 to 15 business days for that remodel permit. The range is the permit window, not the job length. A street-side kitchen window, or a door in that wall, may need the townhome review, and we ask. Measure, then the drain, then finishes, then demolition, rough-in, boxes, template, stone, backsplash, the floor joint, and paint.`,
        `Replacing cabinets, countertops, tile, or carpet in that slab townhome, or in the single-family ranch beside it, does not by itself require a Houston building permit, while replacing a plumbing fixture or an electrical fixture does.`,
        `Townhome groups here usually look at exterior color and fences. They do not pick the kitchen you cook in. Detached streets are less uniform, and some have no review group at all. A fence stain and a cabinet door are different approvals. We ask which one applies to this address so the calendar is not waiting on a letter that never covered the cook room.`,
        `A townhome cannot borrow the neighbor's square footage to gain a pantry. The ranch might open a wall into its own dining side, and it might not, once we see whether that wall is holding the roof. Lead times for the boxes are named before the old kitchen is an empty shell. The backsplash, the light locations, and the floor height where the kitchen meets the next room are chosen with those boxes, not after the stone is already templated.`,
      ],
      notes: [
        {
          title: `Townhome wall limit`,
          body: `A shared wall ends the plan. We measure the run you have, including the swing of the refrigerator and the corner the pantry has to accept. Opening into the next unit is not a layout option, and we do not draw it as if the studs were yours.`,
        },
        {
          title: `Ranch galley on slab`,
          body: `Closed postwar ranch kitchens are often galleys or rooms with a door. If this one is still that room, we either work inside it or we talk about the wall with the structure in view. The poured slab still decides whether the sink can leave its drain.`,
        },
        {
          title: `Color rules stop outside`,
          body: `Exterior color and fences are the usual review. Cabinet species, the counter edge, and the backsplash are chosen for the room, then ordered together so the height at the doorway is already decided. Interior paint in the cook space is part of that same list.`,
        },
      ],
      faqs: [
        {
          q: `Do townhome rules in this district reach the cabinets, or do they stop at color and fences?`,
          a: `They usually stop at exterior color and fences. A kitchen inside the townhome is not that review. A detached ranch nearby may have no review group at all. We still separate that question from the city permit, which cares about a plumbing fixture, an electrical fixture, and structure, not about a stain on the fence. Tell us if a letter is already in hand so the calendar matches the paper.`,
        },
        {
          q: `Did Barker Reservoir put water inside every house near these bayous?`,
          a: `No. Low ground near the reservoir pools and the local bayous has taken storm water in earlier tropical systems. Higher pads have not all seen the same water. Hard rain can pond on a flat street without that being the same event as water inside the cook room. We ask about this lot, and we will not read a district nickname as a flood map.`,
        },
        {
          q: `When the work is only new boxes on a seventies or nineties slab, what flips the permit?`,
          a: `A finish swap that leaves the plumbing fixture and the electrical fixture where they are stays on the finish side of Houston's rule. Replacing either fixture crosses it. Cutting the slab so the sink can move is no longer a finish swap, whether the building is the townhome or the ranch next door. We say which one this drawing is before demolition.`,
        },
        {
          q: `Why can't a townhome kitchen here grow the way a ranch kitchen can?`,
          a: `The townhome stops at the shared wall. It cannot take square footage from the next unit. A ranch on the following block might open into its own dining side if the wall allows it. Those are different houses, and we do not draw one as if it were the other. The concrete under either cook space still has to be cut if the sink leaves the drain.`,
        },
        {
          q: `What do you check first in a ranch that is still a closed galley?`,
          a: `The path you actually cook, the door swings, and whether the pad under that galley is flat enough for new boxes and a new floor. A ridge shows through both. We mark the drain so a pretty plan does not depend on a sink the concrete will not give you without a cut. Out-of-square corners get written down before the cabinet order, because a factory rectangle will not forgive them. For the measuring visit, call ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `District geography: Harris County, on the west side of the county.` },
        { label: `Houses`, value: `Housing here mixes slab townhomes with detached ranches.` },
        { label: `Weather`, value: `Barker-side weather: hard rain ponds on flat pavement, and low ground has taken storm water while higher pads have not all matched that history.` },
        { label: `From the office`, value: `A line to the Westchase core along Richmond measures ${miles} miles and points east. Trucks take Westheimer or Richmond. Richmond dispatch runs from our office in west Houston (77082) when a Westchase visit is set.` },
      ],
    },
    es: {
      lede: `La remodelación de cocina en Westchase empieza por nombrar el edificio donde usted cocina de verdad. Sobre Westheimer, Richmond y el Sam Houston Tollway, un townhome de losa de los años setenta a noventa comparte una pared y un tramo corto de gabinetes, mientras un rancho unifamiliar cercano puede seguir siendo una cocina de pasillo de posguerra, todavía cerrada. Gabinetes, cubierta y el paso del fregadero a la estufa se dibujan para esa dirección antes de sacar una sola caja.`,
      paragraphs: [
        `Westchase es un distrito de oficinas, townhomes y casas separadas, no un solo plano con la etiqueta del barrio. La hilera de townhomes y la calle de ranchos pueden quedar a pocas cuadras y pedir dibujos distintos. La visita empieza caminando el espacio donde usted cocina, incluida la puerta del refrigerador, la despensa que tiene que vivir de su lado de los postes, y el lugar donde de verdad aterrizan las compras. Un pedido de gabinetes escrito para el rancho no cabe en el townhome, y al revés se desperdicia la única pared larga que el townhome posee.`,
        `La mayoría de esos townhomes, y muchísimas de las casas, se levantaron desde los setenta hasta los noventa. De este lado de la ciudad esa época suele significar una losa vertida y no un espacio bajo el fregadero. El drenaje se queda donde el concreto ya lo puso, o la losa se corta y se parcha antes de que lleguen las cajas nuevas. Correr el fregadero al otro lado del cuarto es otro trabajo, distinto de renovar las puertas alrededor. Una losa vieja también puede ladearse o hacer lomo. Puertas nuevas y un piso nuevo van a anunciar el bulto que el vinil viejo escondía. La planitud se revisa mientras el dibujo todavía es papel.`,
        `El drenaje de aquí corre hacia Barker Reservoir y los bayous locales. La lluvia fuerte se encharca en el pavimento plano. El terreno bajo cerca de esas reservas ha recibido agua de tormenta en sistemas tropicales anteriores. Los pads elevados no han visto todos la misma agua. No le vamos a decir que cada calle se inundó, porque el suelo no muestra eso. La visita pregunta qué hizo este lote. La humedad de agosto, que hincha una puerta de madera, es un problema aparte del agua que entró desde un pad bajo. Uno es la ficha de los gabinetes. El otro es un piso y una pared que hay que entender antes de poner acabados nuevos.`,
        `Las aberturas exteriores de la cocina aquí están fuera de la franja de catástrofe por viento, que dentro de Harris son solo las ciudades situadas al este de la Highway 146, como La Porte y Seabrook. Cambiar el plano es una remodelación con revisión de planos. Houston publica un rango de trámite de 1 a 15 días hábiles para ese permiso de remodelación. El rango es la ventana del permiso, no la duración del trabajo. Una ventana de cocina del lado de la calle, o una puerta en ese muro, puede necesitar la revisión del townhome, y preguntamos. Se mide, luego el drenaje, luego los acabados, luego la demolición, el trabajo en bruto, las cajas, la plantilla, la piedra, el backsplash, la junta del piso y la pintura.`,
        `Reemplazar gabinetes, cubiertas, loseta o alfombra en ese townhome de losa, o en el rancho unifamiliar de al lado, no exige por sí solo un permiso de construcción de Houston, mientras que reemplazar un aparato de plomería o un aparato eléctrico sí lo exige.`,
        `Los grupos de townhomes aquí suelen mirar el color exterior y las cercas. No eligen la cocina donde usted cocina. Las calles de casas separadas son menos uniformes, y algunas no tienen grupo de revisión. Una mancha en la cerca y una puerta de gabinete son aprobaciones distintas. Preguntamos cuál aplica a esta dirección para que el calendario no espere una carta que nunca cubrió el cuarto de cocinar.`,
        `Un townhome no puede pedir los metros cuadrados del vecino para ganar una despensa. El rancho quizá abra una pared hacia su propio lado del comedor, y quizá no, cuando veamos si esa pared sostiene el techo. Los plazos de las cajas se nombran antes de que la cocina vieja sea un cascarón vacío. El backsplash, los puntos de luz y la altura del piso donde la cocina encuentra el cuarto siguiente se eligen con esas cajas, no después de que la piedra ya tenga plantilla.`,
      ],
      notes: [
        {
          title: `Límite del muro compartido`,
          body: `Una pared compartida termina el plano. Medimos el tramo que usted tiene, incluido el giro del refrigerador y la esquina que la despensa tiene que aceptar. Abrir hacia la vivienda contigua no es una opción de diseño, y no lo dibujamos como si los postes fueran suyos.`,
        },
        {
          title: `Pasillo de rancho en losa`,
          body: `Las cocinas de rancho de posguerra, cerradas, a menudo son pasillos o cuartos con puerta. Si esta sigue siendo ese cuarto, o trabajamos adentro o hablamos de la pared con la estructura a la vista. La losa vertida sigue decidiendo si el fregadero puede dejar su drenaje.`,
        },
        {
          title: `El color se queda afuera`,
          body: `El color exterior y las cercas son la revisión habitual. La especie del gabinete, el filo de la cubierta y el backsplash se eligen para el cuarto y se piden juntos, de modo que la altura en el vano ya esté decidida. La pintura interior del espacio de cocinar entra en esa misma lista.`,
        },
      ],
      faqs: [
        {
          q: `¿Las reglas de townhome en este distrito llegan a los gabinetes, o se quedan en el color y las cercas?`,
          a: `En general se quedan en el color exterior y las cercas. Una cocina dentro del townhome no es esa revisión. Un rancho separado cercano puede no tener grupo alguno. Igual separamos esa pregunta del permiso de la ciudad, que se fija en un aparato de plomería, un aparato eléctrico y la estructura, no en una mancha de la cerca. Díganos si ya hay una carta en la mano para que el calendario coincida con el papel.`,
        },
        {
          q: `¿Barker Reservoir metió agua en cada casa cerca de estos bayous?`,
          a: `No. El terreno bajo cerca de las reservas y de los bayous locales ha recibido agua de tormenta en sistemas tropicales anteriores. Los pads más altos no han visto todos la misma agua. Una lluvia fuerte puede encharcar una calle plana sin que eso sea lo mismo que agua en el interior de la cocina. Preguntamos por este lote, y no vamos a leer el apodo del distrito como si fuera un mapa de inundación.`,
        },
        {
          q: `Si el trabajo es solo cajas nuevas en una losa de los setenta o los noventa, ¿qué cambia el permiso?`,
          a: `Un cambio de acabado que deja el aparato de plomería y el aparato eléctrico donde están se queda del lado del acabado en la regla de Houston. Reemplazar cualquiera de los dos la cruza. Cortar la losa para que el fregadero se mueva ya no es un cambio de acabado, sea el edificio el townhome o el rancho de al lado. Decimos cuál es este dibujo antes de la demolición.`,
        },
        {
          q: `¿Por qué una cocina de townhome aquí no puede crecer como la de un rancho?`,
          a: `El townhome se detiene en la pared compartida. No puede tomar metros cuadrados de la unidad siguiente. Un rancho en la cuadra de atrás quizá abra hacia su propio comedor si la pared lo permite. Son casas distintas, y no dibujamos una como si fuera la otra. El concreto bajo cualquiera de los dos espacios todavía hay que cortarlo si el fregadero deja el drenaje.`,
        },
        {
          q: `¿Qué revisan primero en un rancho que sigue siendo un pasillo cerrado?`,
          a: `El camino por donde usted cocina de verdad, el giro de las puertas, y si el pad bajo ese pasillo guarda planitud suficiente para cajas nuevas y un piso nuevo. Un lomo se ve en los dos. Marcamos el drenaje para que un plano bonito no dependa de un fregadero que el concreto no va a dar sin un corte. Las esquinas descuadradas se anotan antes del pedido de gabinetes, porque un rectángulo de fábrica no las perdona. Para la visita de medición, llame al ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Geografía del distrito: el condado de Harris, del lado oeste de ese condado.` },
        { label: `Casas`, value: `La vivienda de aquí mezcla townhomes de losa con ranchos separados.` },
        { label: `Clima`, value: `Clima del lado de Barker: la lluvia fuerte se encharca en el pavimento plano, y el terreno bajo ha recibido agua de tormenta mientras los pads más altos no han igualado todos esa historia.` },
        { label: `Desde la oficina`, value: `Una línea hasta el núcleo de Westchase sobre Richmond mide ${miles} millas y apunta al este. Los camiones toman Westheimer o Richmond. El despacho de Richmond parte desde nuestra oficina en el oeste de Houston (77082) cuando se fija una visita de Westchase.` },
      ],
    },
  };
};

const alief: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Alief kitchen remodeling has to admit what the room already is. This southwest Houston community along Bellaire Boulevard is mostly ranch houses and two-story homes, and the cook space was often refreshed in separate campaigns. We measure the boxes, the worktop, and the flooring that may not belong to one decade before we promise one new look.`,
      paragraphs: [
        `Alief sits south of the shop, a community of ordinary suburban lots rather than a separate city hall. The houses largely date from the seventies and the nineties and rest on slabs. A ranch and a two-story on the next street are both common, and they do not hand you the same wall lengths. The visit starts in the kitchen already there, counting outlets that landed wherever the last refresh stopped, and door swings that a newer refrigerator may not clear.`,
        `Kitchens here were often improved one piece at a time, so one room can mix decades. The boxes may be from one era, the counter from another, and the floor from a third. We replace what you ask us to replace. We will not build a package that throws out a counter you meant to keep, and we do not pretend three decades will line up without a level check. Where a new floor meets an older threshold, the heights get decided with the cabinet order.`,
        `Keegans Bayou and the wider Brays Bayou drainage move water through this part of the southwest. Heavy rain floods streets. Some low blocks have had storm water in the house. A street that ponds for an hour is not the same report as a kitchen that received water, and we ask which one this address has seen. Humidity that lives in a Gulf summer is a third subject. It affects how cabinet boxes are specified. It is not proof that the bayou entered.`,
        `Lots are the ordinary suburban kind, with a driveway where a dumpster or a stack of boxes can sit. That is a practical difference from a curb that has no driveway at all. We still look at the drive before we assume a trailer fits, because cars, a tree, and a gate can shrink the useful length. Materials get staged for the lot we see, not for a cul-de-sac in a brochure.`,
        `Associations exist in some subdivisions and not in others. Where a group does review work, it is usually the street face. A cabinet layout inside is rarely their letter. We ask whether this subdivision has that group, and we will not presume the next subdivision answers the same way. Alief is part of Houston for the building permit, which is separate from an association letter.`,
        `A ridge in these slabs can crack tile or show through the new floor once the older surface is gone, especially where bayou water once stood on the concrete. Cabinet doors still swell in Gulf humidity on a block that stayed dry. Yard-facing openings in this kitchen are not inside that windstorm designation. Morgan's Point and Shoreacres are the Harris places set to the east of Highway 146. If this subdivision reviews the street face, the window aimed at the curb, or the entry next to it, may have to be submitted, and we ask. Record the mixed decades, lock the layout, demolish, rough-in, set the cabinets, template the counter, tile the wall, make the floor transition, and paint.`,
        `When the cook-space arrangement itself changes, Houston treats the work as a residential remodel and sends it through plan review. Flood review can join that submittal, and structural review can join it too, when the scope is what triggers those extra looks. Leaving the walls where they are, and leaving those fixtures in place, is a different conversation from opening the ranch into the next room.`,
      ],
      notes: [
        {
          title: `Decades in one room`,
          body: `Point to what stays. A counter you like can remain while the boxes leave, or the reverse, but the heights have to be drawn that way. We write the mix down so a later trade does not demolish the piece you meant to save.`,
        },
        {
          title: `Driveway and the bayous`,
          body: `Street flooding and a low block that has taken water are questions for this address, not for the whole community. The driveway is where we plan the dumpster. If the drive is short, the drop gets smaller or earlier in the day.`,
        },
        {
          title: `Layout change, then review`,
          body: `Opening a wall so the rooms connect is the moment plan review enters. A same-place cabinet swap that leaves structure and fixtures alone is not that submittal. We name which drawing you are actually buying.`,
        },
      ],
      faqs: [
        {
          q: `Why do so many cook rooms here look like several decades at once?`,
          a: `Because the house was often improved one piece at a time. Boxes, the worktop, and the flooring can come from three different eras. We take out only the pieces you list. Fresh flooring will expose a bump the old sheet vinyl hid, so flatness is part of the same visit. Keeping a decent counter is allowed. The drawing has to admit the seam where new work meets it.`,
        },
        {
          q: `Does street flooding along these bayous mean the cook room took water?`,
          a: `Not by itself. Heavy rain floods streets, and some low blocks have had storm water in the house. Many lots only see water at the curb. We ask what happened on your lot. A damp cabinet from a slow supply leak is yet another source, and we do not fold it into a bayou story you did not have.`,
        },
        {
          q: `What makes Houston send an Alief kitchen through plan review?`,
          a: `A change to how the rooms are arranged. Houston calls that a residential remodel. Plan review is how the submittal moves. A flood reviewer can enter the packet, and a structural reviewer can enter it, if this scope is what brings them in. New boxes in the same footprint, with the same fixture locations, are not that change. Moving the sink on a slab means cutting concrete, which we price before tear-out.`,
        },
        {
          q: `Do subdivision groups here approve cabinet doors?`,
          a: `Only in some subdivisions, and even there the letter is usually about the outside. Many streets have no group to write. We ask which street this is. The building permit, when the layout or a fixture changes, still belongs to Houston. An association letter does not replace it, and the absence of a letter does not erase it.`,
        },
        {
          q: `How is a ranch cook room here different from a two-story plan on the next street?`,
          a: `The ranch is often still a separate room, sometimes a galley, with the family sitting on the other side of a wall. The two-story may already have a wider opening and a longer run. We measure the one you own. Neither house gets the other's island sketched in by default. If the ranch wall comes out, that is the plan-review drawing, not a guess. The number for the measuring visit is ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `This southwest community is placed in Harris County.` },
        { label: `Houses`, value: `Ranch houses and two-story homes on seventies-to-nineties slabs fill these lots.` },
        { label: `Weather`, value: `Keegans and Brays carry storm runoff. Streets flood in heavy rain, and only some low blocks have had water inside.` },
        { label: `From the office`, value: `Bellaire Boulevard at Dairy Ashford lies ${miles} miles south. Bellaire Boulevard or Beechnut is the drive. The southwest calendar sits at our office in west Houston (77082) for Alief measuring days.` },
      ],
    },
    es: {
      lede: `Remodelar la cocina en Alief obliga a admitir lo que el cuarto ya es. Esta comunidad del suroeste de Houston, a lo largo de Bellaire Boulevard, es sobre todo ranchos y casas de dos pisos, y el espacio de cocinar se renovó a menudo en campañas separadas. Medimos las cajas, la superficie de trabajo y el piso, que pueden no pertenecer a una sola década, antes de prometer un solo aspecto nuevo.`,
      paragraphs: [
        `Alief queda al sur del taller, una comunidad de lotes suburbanos ordinarios y no un ayuntamiento aparte. Las casas datan sobre todo en los años setenta y de los años noventa y descansan sobre losas. Un rancho y un dos pisos en la calle siguiente son comunes, y no le entregan los mismos largos de pared. La visita empieza en la cocina presente, contando contactos que cayeron donde se detuvo el último arreglo, y el giro de puertas que un refrigerador más nuevo quizá no libre.`,
        `Las cocinas de aquí se mejoraron a menudo una pieza a la vez, así que un cuarto puede mezclar décadas. Las cajas pueden ser de una época, la cubierta de otra y el piso de una tercera. Reemplazamos lo que usted nos pide reemplazar. No vamos a armar un paquete que tire una cubierta que usted quería conservar, y no fingimos que tres décadas van a alinearse sin revisar el nivel. Donde un piso nuevo encuentra un umbral más viejo, las alturas se deciden con el pedido de gabinetes.`,
        `Keegans Bayou y el drenaje más amplio de Brays Bayou mueven el agua por esta parte del suroeste. La lluvia fuerte inunda calles. Algunas cuadras bajas han tenido agua de tormenta dentro de la casa. Una calle que se encharca una hora no es el mismo reporte que una cocina que recibió agua, y preguntamos cuál de las dos ha visto esta dirección. La humedad de un verano del Golfo es un tercer tema. Afecta cómo se especifican las cajas de los gabinetes. No prueba que el bayou haya entrado.`,
        `Los lotes son del tipo suburbano ordinario, con un driveway donde puede sentarse un contenedor o una pila de cajas. Esa es una diferencia práctica frente a una banqueta que no tiene entrada de auto. Igual miramos el driveway antes de suponer que cabe un tráiler, porque los carros, un árbol y un portón pueden acortar el largo útil. Los materiales se estacionan para el lote que vemos, no para un cul-de-sac de un folleto.`,
        `Hay asociaciones en algunas subdivisiones y en otras no. Donde un grupo sí revisa, suele ser la fachada hacia la calle. Un plano de gabinetes en el interior rara vez es su carta. Preguntamos si esta subdivisión tiene ese grupo, y no vamos a suponer que la subdivisión siguiente contesta igual. Alief es parte de Houston para el permiso de construcción, y eso va aparte de una carta de la asociación.`,
        `Una cresta en estas losas puede agrietar el azulejo o mostrarse en el piso nuevo cuando se va la superficie vieja, sobre todo si el agua del bayou se paró en el concreto. Las hojas igual se hinchan con la humedad del Golfo en una cuadra que se quedó seca. Las aberturas que dan al patio, en esta cocina, no entran en esa designación de viento. Morgan's Point y Shoreacres son los lugares de Harris puestos hacia el oriente de la Highway 146. Si esta subdivisión revisa la fachada, el vidrio apuntado a la banqueta, o la entrada junto a ese vidrio, puede tener que presentarse, y preguntamos. Se anotan las décadas mezcladas, se cierra el plano, se demuele, va el trabajo en bruto, se ponen los gabinetes, se hace la plantilla de la cubierta, el azulejo del muro, la transición del piso y el pintado.`,
        `Cuando el arreglo del espacio de cocinar cambia, Houston trata el trabajo como una remodelación residencial y lo manda a revisión de planos. La revisión de inundación puede sumarse a ese paquete, y la revisión estructural también, cuando el alcance es lo que dispara esas miradas extra. Dejar las paredes donde están, y dejar esos aparatos en su sitio, es otra conversación, distinta de abrir el rancho hacia el cuarto de al lado.`,
      ],
      notes: [
        {
          title: `Décadas en un cuarto`,
          body: `Señale lo que se queda. Una cubierta que le gusta puede quedarse mientras salen las cajas, o al revés, pero las alturas tienen que dibujarse así. Anotamos la mezcla para que un oficio posterior no demuela la pieza que usted quería salvar.`,
        },
        {
          title: `Driveway y los bayous`,
          body: `La inundación de la calle y una cuadra baja que ha recibido agua son preguntas de esta dirección, no de toda la comunidad. El driveway es donde planeamos el contenedor. Si la entrada es corta, la entrega se hace más chica o más temprano.`,
        },
        {
          title: `Cambio de plano, luego revisión`,
          body: `Abrir una pared para que los cuartos se conecten es el momento en que entra la revisión de planos. Un cambio de gabinetes en el mismo lugar, que deja la estructura y los aparatos quietos, no es ese paquete. Nombramos cuál dibujo está usted comprando de verdad.`,
        },
      ],
      faqs: [
        {
          q: `¿Por qué tantos cuartos de cocinar aquí parecen varias décadas a la vez?`,
          a: `Porque la casa se mejoró a menudo una pieza a la vez. Las cajas, la superficie de trabajo y el piso pueden venir de tres épocas. Quitamos solo las piezas que usted lista. Un piso fresco va a mostrar un abultamiento que el vinil viejo ocultaba, así que la planitud entra en la misma visita. Conservar una cubierta decente está permitido. El dibujo tiene que admitir la junta donde lo nuevo encuentra lo que se queda.`,
        },
        {
          q: `¿Que la calle se inunde junto a estos bayous significa que la cocina recibió agua?`,
          a: `No por sí solo. La lluvia fuerte inunda calles, y algunas cuadras bajas han tenido agua de tormenta en la casa. Muchos lotes solo ven agua en la banqueta. Preguntamos qué pasó en su lote. Un gabinete húmedo por una fuga lenta de alimentación es otra fuente, y no la metemos en una historia de bayou que usted no tuvo.`,
        },
        {
          q: `¿Qué hace que Houston mande una cocina de Alief a revisión de planos?`,
          a: `Un cambio en cómo se ordenan los cuartos. Houston llama a eso una remodelación residencial. La revisión de planos es como se mueve ese paquete. Quien revisa inundación puede entrar, y un revisor de estructura puede entrar, si este alcance es lo que los trae. Cajas nuevas en la misma huella, con los aparatos en los mismos puntos, no son ese cambio. Mover el fregadero en una losa significa cortar concreto, y ese corte se cotiza antes del desmonte.`,
        },
        {
          q: `¿Los grupos de la subdivisión aprueban las hojas de gabinete?`,
          a: `Solo en algunas subdivisiones, y aun ahí la carta suele ser del exterior. Muchas calles no tienen grupo que escriba. Preguntamos cuál calle es esta. El permiso municipal de obra, cuando cambia el plano o un aparato, sigue siendo de Houston. Un escrito de la asociación no lo sustituye, y la falta de carta no lo borra.`,
        },
        {
          q: `¿En qué se distingue aquí un rancho de un plano de dos pisos en la calle siguiente?`,
          a: `El rancho a menudo continúa como pieza separada, a veces un pasillo, con la familia del otro lado de una pared. El dos pisos puede tener ya una abertura más ancha y un tramo más largo. Medimos el que usted tiene. Ninguna de las dos casas recibe la isla de la otra dibujada de antemano. Si la pared del rancho sale, ese es el dibujo de revisión de planos, no una adivinanza. El número de la visita de medición es ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Esta comunidad del suroeste está asentada en el condado Harris.` },
        { label: `Casas`, value: `Ranchos y casas de dos pisos sobre losas de los setenta a los noventa llenan estos lotes.` },
        { label: `Clima`, value: `Keegans y Brays cargan el escurrimiento. Las calles se inundan con lluvia fuerte, y solo algunas cuadras bajas han tenido agua adentro.` },
        { label: `Desde la oficina`, value: `Bellaire Boulevard en Dairy Ashford queda a ${miles} millas al sur. El manejo es Bellaire Boulevard o Beechnut. El calendario del suroeste permanece en nuestra oficina en el oeste de Houston (77082) para los días de medición de Alief.` },
      ],
    },
  };
};

const energyCorridor: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Energy Corridor kitchen remodeling can land in a 1960s house, a later townhome, or an apartment between the office towers along I-10. Slabs are the normal foundation under those homes. We identify which building you cook in before anyone talks about taking a wall away, because a shared wall and a detached house do not offer the same plan.`,
      paragraphs: [
        `The Energy Corridor is the freeway district on the west side, with houses, townhomes, and apartments between the towers. Residential stock mixes 1960s and 1970s houses with later townhomes and newer infill. A kitchen in the older house may still be a contained room. A townhome kitchen is usually a single run against the party wall. An apartment kitchen is smaller again, and the building's rules about work inside a unit are not the same as a fee-simple house. We ask which key you have.`,
        `On a slab, the basin remains on the existing drain or the concrete is sawn and patched. A few inches of slide at the range can be simple. Crossing the room with the basin is another scope. We trace that before boxes are ordered. Flatness matters on these older pads, because a new floor and a cabinet run will telegraph a ridge the previous floor concealed. Summer humidity swells cabinet doors, so the spec is written for August, not for a dry delivery day.`,
        `Terry Hershey Park and Buffalo Bayou run through the district. Low ground along that bayou has flooded during past tropical storms, including times when upstream reservoirs released. A pad set a bit higher can have a different history from the lot closer to the bank. We do not assign one flood story to every block. Water that arrived from the bayou is also a different problem from summer dampness in the kitchen, and from a supply line that failed under the sink. The visit separates those sources.`,
        `Many townhome communities have a group that reviews exterior changes. A kitchen inside a house usually sits beyond that review. Paint on the street face and a cabinet color you see only from the stove are not the same request. We ask what the group actually signs, and we keep the building permit, when one is triggered, on its own line.`,
        `Crews are based south of the corridor, near George Bush Park. There is no separate showroom on the freeway. The drive is a short northbound trip, and the scope is still the unit or the house, not the tower next door. Apartment access, a townhome alley, and a house driveway are three staging problems. We plan the one you have before materials are promised for a date.`,
        `Pasadena lies on Highway 146's eastern flank, inside Harris windstorm catastrophe rules. A door or a window that leaves a kitchen here for the outdoors is outside that strip. Low ground on Buffalo Bayou is not every house between the towers. If the floor plan changes, the job is a remodel and the plans are checked. Cabinets and the counter alone are not that filing. The sequence is the tape, a yes or no on the sink, the material list, demolition, rough-in, boxes, a template, stone, the backsplash, the floor meeting the next room, and paint.`,
        `Houston does not treat new cabinet boxes, a replacement counter, fresh tile, or new carpet, taken by themselves, as the trigger for a building permit. Replacing a plumbing fixture does trigger it. Replacing an electrical fixture does too. That split is how a finish-only cook room stays different from a room where the sink or the lights actually move.`,
      ],
      notes: [
        {
          title: `Party wall, own floor`,
          body: `The next unit's floor area is not yours. Storage, the refrigerator, and a landing spot for groceries must live on your half of the studs. We draw that limit first so the drawing must not rely on space the neighbor owns.`,
        },
        {
          title: `Bayou release, then the pad`,
          body: `Low ground by the bayou has flooded when reservoirs upstream let water go, and in other tropical storms as well. A higher pad may not have that history. Tell us what this lot did. We will not invent a uniform waterline for the freeway.`,
        },
        {
          title: `Finish list versus fixtures`,
          body: `Boxes, a counter, tile, and carpet can be a finish scope. A new plumbing fixture or a new electrical fixture changes the permit question. We mark which list you are on before anyone opens the existing cook space.`,
        },
      ],
      faqs: [
        {
          q: `Is a corridor townhome kitchen the same job as a 1970s house a block away?`,
          a: `No. The townhome shares a wall and cannot claim the next unit's floor area. The detached house from the sixties or seventies may still have a closed cook room, or a later owner may have opened it. Apartments add house rules that neither of those buildings has. We measure the key you hold. The freeway label will not pick the layout.`,
        },
        {
          q: `Did every low lot by the bayou flood when the reservoirs released?`,
          a: `The bayou bank flooded in storms already on record, including during those releases. A house set higher can have missed that water. Your own pad is the one we ask about, rather than quoting the park as if it were your floor. Humidity and a drip beneath the basin stay separate from bayou water even on a lot that did flood once.`,
        },
        {
          q: `When does a corridor cook room need a building permit from Houston?`,
          a: `Not because the cabinets, the counter, the tile, or the carpet are new. Those finishes, by themselves, are not the trigger. A plumbing fixture that is replaced is a trigger. An electrical fixture that is replaced is a trigger. Moving the sink, which means cutting the slab, leaves the finish-only category. We say so before tear-out, not after the room is already gutted.`,
        },
        {
          q: `Do townhome groups along the freeway pick the cabinet doors?`,
          a: `They usually review exterior changes. The kitchen inside is commonly outside that packet. The glazing that faces the street, the entry in the same wall, or fresh paint on the front, is a different request from a backsplash. We read what your group actually controls. The city permit, if fixtures or structure change, is not handled by that group.`,
        },
        {
          q: `What should the drawing settle before boxes are ordered?`,
          a: `Where the basin stays or moves, whether the pad is flat enough for the new run, and how people stand between the refrigerator and the range. An island that chokes the only walking line is cheaper to erase on paper. Lead times get named before the existing kitchen comes apart. If the sink should move, say so when you use ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `Corridor addresses fall in Harris County.` },
        { label: `Houses`, value: `Expect 1960s and 1970s houses, later townhomes, infill, and apartments, on slabs.` },
        { label: `Weather`, value: `Buffalo Bayou and Terry Hershey Park mark the low ground that has flooded, including when upstream reservoirs released.` },
        { label: `From the office`, value: `Interstate 10 at Eldridge Parkway sits ${miles} miles north. Highway 6 north to I-10 is the drive. Corridor bookings pass through our office in west Houston (77082) before anyone drives north.` },
      ],
    },
    es: {
      lede: `Una cocina del Energy Corridor puede caer en una casa de los sesenta, en un townhome posterior o en un apartamento entre las torres de oficinas sobre la I-10. Las losas son la base normal bajo esas viviendas. Identificamos en qué edificio cocina usted antes de que alguien hable de quitar una pared, porque una pared compartida y una casa separada no ofrecen el mismo plano.`,
      paragraphs: [
        `El Energy Corridor es el distrito de la autopista en el lado oeste, con casas, townhomes y apartamentos entre las torres. El inventario mezcla casas de los sesenta y los setenta con townhomes posteriores y relleno más nuevo. Una cocina en la casa vieja puede seguir siendo un cuarto contenido. La de un townhome suele ser un solo tramo contra la pared medianera. La de un apartamento es más chica todavía, y las reglas del edificio sobre el trabajo dentro de una unidad no son las de una casa en propiedad plena. Preguntamos qué llave tiene usted.`,
        `En una losa, el lavabo se queda sobre el desagüe existente o el concreto se sierra y se parcha. Unos centímetros de corrimiento en la estufa pueden ser simples. Cruzar el cuarto con el lavabo es otro alcance. Eso se traza antes de pedir cajas. La planitud importa en estos pads viejos, porque un piso nuevo y un tramo de gabinetes van a copiar un lomo que el piso anterior escondía. La humedad del verano hincha las hojas, así que la ficha se escribe para agosto, no para un día seco de entrega.`,
        `Terry Hershey Park y Buffalo Bayou cruzan el distrito. El terreno bajo junto a ese bayou quedó bajo el agua en ciclones tropicales que ya constan, incluidas las veces en que los reservorios de aguas arriba soltaron agua. Un pad un poco más alto puede tener una historia distinta del lote más cerca de la orilla. No asignamos una sola historia de inundación a cada cuadra. El agua que llegó del bayou también es un problema distinto de la humedad de verano en la cocina, y de una línea de alimentación que falló bajo el fregadero. La visita separa esas fuentes.`,
        `Muchas comunidades de townhomes tienen un grupo que revisa cambios exteriores. Una cocina dentro de la casa suele quedar fuera de esa revisión. La pintura de la cara a la calle y un color de gabinete que usted solo ve desde la estufa no son el mismo pedido. Preguntamos qué documento firma en serio el grupo, y mantenemos el permiso de construcción, cuando se dispara, en su propia línea.`,
        `Las cuadrillas salen del sur del corredor, cerca de George Bush Park. No hay una sala de muestras aparte sobre la autopista. El manejo es un tramo corto hacia el norte, y el alcance sigue siendo la unidad o la casa, no la torre de al lado. El acceso de un apartamento, el callejón de un townhome y el driveway de una casa son tres problemas de acopio. Planeamos el que usted posee antes de prometer materiales para una fecha.`,
        `Pasadena queda en el flanco oriental de la Highway 146, dentro de las reglas de catástrofe por viento que aplica Harris. Una puerta o una ventana que sale de una cocina de aquí hacia el exterior queda fuera de esa zona. El terreno bajo de Buffalo Bayou no es cada casa entre las torres. Si el plano cambia, el trabajo es una remodelación y los planos se chequean. Los gabinetes y la cubierta solos no son ese trámite. La secuencia es la cinta, un sí o un no sobre el fregadero, la lista de materiales, la demolición, la instalación en bruto, las cajas, una plantilla, la piedra, el backsplash, el piso que encuentra el cuarto de al lado, y la pintura.`,
        `Houston no trata cajas de gabinete nuevas, una cubierta de reemplazo, loseta fresca o alfombra nueva, por sí solas, como el disparador de un permiso de obra. Sustituir la pieza de plomería sí lo dispara. Sustituir la pieza eléctrica también. Ese corte es lo que mantiene un cuarto limitado al acabado, distinto de un cuarto donde el fregadero o las luces de verdad se mueven.`,
      ],
      notes: [
        {
          title: `Pared medianera, piso propio`,
          body: `El metraje de la vivienda contigua no le pertenece. El almacenaje, el refrigerador y un rincón para dejar la bolsa del súper tienen que vivir en su mitad de los postes. Dibujamos ese límite primero para que el dibujo no se apoye en espacio que el vecino posee.`,
        },
        {
          title: `Soltura del bayou, luego el pad`,
          body: `El terreno bajo junto al bayou quedó anegado cuando los reservorios de aguas arriba soltaron agua, y también en otras tormentas tropicales. Un pad más alto puede no tener esa historia. Cuéntenos qué hizo este lote. No vamos a inventar una línea de agua uniforme para la autopista.`,
        },
        {
          title: `Lista de acabado frente a aparatos`,
          body: `Cajas, una cubierta, loseta y alfombra pueden ser un alcance de acabado. Un aparato de plomería nuevo o un aparato eléctrico nuevo cambia la pregunta del permiso. Marcamos en qué lista está usted antes de que alguien abra el espacio de cocinar que ya existe.`,
        },
      ],
      faqs: [
        {
          q: `¿Una cocina de townhome del corredor es el mismo trabajo que una casa de los setenta a una cuadra?`,
          a: `No. El townhome comparte una pared y no puede reclamar el metraje de la unidad que sigue. La casa separada de los sesenta o los setenta puede conservar todavía un espacio cerrado para cocinar, o un dueño posterior puede haberlo abierto. Los apartamentos agregan reglas de la casa que ninguno de esos dos edificios tiene. Medimos la llave que usted sostiene. La etiqueta de la autopista no va a escoger el plano.`,
        },
        {
          q: `¿Cada lote bajo junto al bayou se inundó cuando soltaron los reservorios?`,
          a: `La orilla del bayou se inundó en tormentas que ya están en el registro, incluidas esas solturas. Una casa puesta más alta puede haberse librado de esa agua. El pad de usted es el que preguntamos, en vez de citar el parque como si fuera su piso. La humedad y un goteo bajo el lavabo se quedan aparte del agua del bayou, incluso en un lote que sí se inundó una vez.`,
        },
        {
          q: `¿Cuándo necesita un cuarto de cocinar del corredor un permiso de obra de Houston?`,
          a: `No porque los gabinetes, la cubierta, la loseta o la alfombra sean nuevos. Esos acabados, por sí solos, no son el disparador. Un aparato de plomería que se reemplaza sí lo es. Un aparato eléctrico que se reemplaza también. Mover el fregadero, lo que significa cortar la losa, abandona la lista de puro acabado. Lo decimos antes del desmonte, no después de que el cuarto ya esté destripado.`,
        },
        {
          q: `¿Los grupos de townhomes a lo largo de la autopista escogen las puertas de los gabinetes?`,
          a: `Suelen revisar cambios exteriores. La cocina de adentro comúnmente queda fuera de ese paquete. Una ventana de cocina orientada al frente, o una puerta en ese muro, o un color nuevo en la fachada, es un pedido distinto de un backsplash. Leemos lo que su grupo controla de verdad. El permiso de la ciudad, si cambian aparatos o estructura, no lo maneja ese grupo.`,
        },
        {
          q: `¿Qué tiene que dejar asentado el dibujo antes de pedir las cajas?`,
          a: `Dónde se queda o se mueve el lavabo, si el pad tiene planitud suficiente para el tramo nuevo, y cómo se para la gente entre el refrigerador y la estufa. Una isla que ahoga la única línea de paso sale más barata si se borra en el papel. Los plazos se escriben antes de desarmar la cocina existente. Si el fregadero debe moverse, dígalo cuando use el ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Las direcciones del corredor corresponden al condado de Harris.` },
        { label: `Casas`, value: `Espere casas de los sesenta y los setenta, townhomes posteriores, relleno y apartamentos, sobre losas.` },
        { label: `Clima`, value: `Buffalo Bayou y Terry Hershey Park marcan el terreno bajo que se ha inundado, incluso cuando los reservorios de aguas arriba soltaron agua.` },
        { label: `Desde la oficina`, value: `La Interestatal 10 en Eldridge Parkway se sienta a ${miles} millas rumbo al norte. La vía es Highway 6 norte hasta la I-10 es el manejo. Las reservas del corredor cruzan por nuestra oficina en el oeste de Houston (77082) antes de que alguien maneje al norte.` },
      ],
    },
  };
};

const memorial: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Memorial kitchen remodeling is usually a large cook room that still answers to a formal dining room. The houses are mostly two-story plans on large lots along Memorial Drive, not bungalows. We draw the island so it works with that dining room instead of erasing it, and we measure the slab under the sink before anyone treats a wall as optional.`,
      paragraphs: [
        `Memorial houses commonly date from the 1950s through the 1980s, with renovations and some rebuilds since. Slab foundations are the usual construction. A renovated cook room and a rebuilt one are different measuring jobs even on the same street of oaks. The older slab may be out of level. Fresh box runs and the finish floor will reveal that. A rebuild may give you a flatter pad and a different drain. We identify which floor this kitchen sits on before the layout promises a sink can travel.`,
        `These kitchens are often large, and they are still tied to the formal dining room. The island has to leave a path into that room, a landing for platters, and a sightline you actually want during a meal. Defaulting to a wide-open family plan can wreck a house that was planned around a separate table. We ask how you entertain and how you cook on a weeknight. Those two answers can keep the dining room in the drawing.`,
        `Mature oaks shade a lot of these roofs and drop the yard into damp shade. That shade is not bayou water. It does change how long exterior wood stays wet, and it belongs in any talk about the yard and the roof. Inside, the cook room still has Gulf humidity, which is a cabinet-box question. We do not treat leaf litter in a valley and a sink that needs a new drain as one scope.`,
        `Low ground along Buffalo Bayou has flooded when the bayou rose. Houses set higher on the same street did not necessarily take water. We ask where this lot sits relative to that bank, and we do not paint one waterline across the whole drive. A kitchen that never took bayou water still gets a straight answer about the slab and the fixtures. Water that did enter is documented as this house, not as a nickname.`,
        `Some streets add private deed restrictions aimed at the elevation, the face the street sees. Interior work is not the same conversation as a new roof. A cabinet layout, a backsplash, and a floor inside the cook room are not an elevation. A street-facing change can be. We read the restriction that applies to this lot before we confuse a roof conversation with the kitchen.`,
        `Much of Memorial is in the City of Houston. On a Houston address, a floor-plan change is a remodel whose drawings are reviewed. Cabinet and countertop replacement alone is not a building permit. A replaced faucet or a replaced light is. Humid months swell the cabinet doors, and a ridge in the slab can break the tile or appear in the flooring. A window or door the street can see may fall under the elevation restriction, and we ask. Yard doors and windows on these large lots sit past Harris windstorm rules. Shoreacres is found along the eastern reach of Highway 146, with La Porte. Tape the room, settle the drains, name the finishes, open the walls only after that, then rough work, boxes, a template, the backsplash, the floor tie, and paint. Bunker Hill keeps its own permits for wooded-lot houses, Piney Point does the same for its large slabs, and Hunters Creek does the same again under its own city rules for shaded village houses. We read the legal address before we name the counter.`,
        `Moving the sink on one of these slabs means cutting concrete, unless the basin stays on the drain it has. We will tell you which case this room is before tear-out of the old boxes. Out-of-square corners in a renovated 1960s plan get recorded ahead of ordering boxes, since a large room can still be crooked. The counter edge, the light, and the floor joint at the dining room are chosen together.`,
      ],
      notes: [
        {
          title: `Dining room stays`,
          body: `The island is drawn with the formal table still in use. If you want that room to remain its own space, the opening stops where service works. We do not delete the dining room on a trend.`,
        },
        {
          title: `Same street, different water`,
          body: `Bayou rise reached low ground. Higher houses on that street did not necessarily take water. Give us this lot's own record. Shade from the oaks is moisture on the outside, not a substitute for that answer.`,
        },
        {
          title: `Address before the counter`,
          body: `Houston covers much of this area. Three village cities beside it issue their own permits. The mailing name does not choose the desk. We read the legal address first, then we say who reviews the work.`,
        },
      ],
      faqs: [
        {
          q: `How should a large cook room here relate to the formal dining room?`,
          a: `Keep the dining room in the plan unless you have decided otherwise. The island needs a path that still serves that table, not a layout that strands it. A weeknight for one cook and a seated meal are both real uses, and the drawing can respect both. We measure the opening you already have before we suggest making it wider.`,
        },
        {
          q: `If the bayou rose, did every house on the street take water?`,
          a: `No. Low ground flooded when the bayou rose. Houses set higher on the same street did not necessarily take water. We ask about your parcel. Oaks and damp shade are not the same event. A leaking supply beneath the basin is not that event either. The kitchen scope follows the source you actually had, or the remodel you want if the room stayed dry.`,
        },
        {
          q: `Which permit counter applies to a Memorial kitchen?`,
          a: `We read the legal address before we name it. Much of the area is Houston. The village cities beside it each keep a permit desk of their own. A mailing label that only says Memorial does not settle the desk. Interior cabinets are a different question from a new roof or a street elevation, and the counter still follows the legal city.`,
        },
        {
          q: `Do deed restrictions here govern the cabinets?`,
          a: `Some streets have private restrictions aimed at the elevation. That is the face the street sees. A kitchen inside is usually not the same conversation as a new roof. We read what the restriction actually says before we assume it is silent, and we refuse to confuse it with the building permit. The permit follows the legal city. The restriction follows the paper on the lot.`,
        },
        {
          q: `What is different about a 1950s slab that has already been renovated?`,
          a: `Someone may have moved a wall, added a bay, or left the original drain in a pad that is no longer flat. A later rebuild on the same street can be a cleaner slab with a different kitchen size. We measure the one we are in. Fresh boxes and the finish floor will reveal a ridge the last remodel covered. Ring ${phone} when you want that look on the calendar.`,
        },
      ],
      facts: [
        { label: `County`, value: `Large Memorial lots lie in Harris County, beside village cities that keep separate permit desks.` },
        { label: `Houses`, value: `Large two-story houses, mostly 1950s through 1980s slabs, with renovations and some rebuilds.` },
        { label: `Weather`, value: `When Buffalo Bayou rose, low ground flooded. Higher houses on the same street did not necessarily take water. Oaks add shade, not a flood map.` },
        { label: `From the office`, value: `Memorial City is ${miles} miles east. Memorial Drive or I-10 is the wheel path. Memorial City trips begin via our office in west Houston (77082) ahead of the eastbound drive.` },
      ],
    },
    es: {
      lede: `En Memorial, la remodelación de cocina suele ser un cuarto grande de cocinar que todavía responde a un comedor formal. Las casas son en su mayoría planos de dos pisos en lotes grandes a lo largo de Memorial Drive, no bungalows. Dibujamos la isla para que funcione con ese comedor en vez de borrarlo, y medimos la losa bajo el fregadero antes de que alguien trate una pared como opcional.`,
      paragraphs: [
        `Las casas de Memorial datan por lo común de los años cincuenta a los ochenta, con renovaciones y algunas reconstrucciones después. Las losas son la construcción habitual. Un cuarto de cocinar renovado y uno reconstruido son mediciones distintas aunque estén en la misma calle de encinos. La losa más vieja puede estar fuera de nivel. Tramos nuevos de cajas y el piso de acabado van a revelar eso. Una reconstrucción puede darle un pad más plano y un drenaje distinto. Identificamos sobre qué piso se sienta esta cocina antes de que el plano prometa que un fregadero puede viajar.`,
        `Estas cocinas a menudo son grandes, y siguen atadas al comedor formal. La isla tiene que dejar un paso hacia ese cuarto, un lugar para las charolas y una línea de vista que usted quiera de verdad durante la comida. Caer por defecto en un plano familiar totalmente abierto puede echar a perder una casa pensada alrededor de una mesa aparte. Preguntamos cómo recibe visitas y cómo cocina entre semana. Esas dos respuestas pueden mantener el comedor en el dibujo.`,
        `Los encinos maduros dan sombra a muchos de estos techos y dejan el jardín en una sombra húmeda. Esa sombra no es agua de bayou. Sí cambia cuánto tiempo se queda mojada la madera de afuera, y entra en cualquier plática del jardín y del techo. Adentro, el cuarto de cocinar sigue teniendo la humedad del Golfo, que es una pregunta de las cajas de gabinete. No tratamos la hojarasca en un valle y un fregadero que necesita un drenaje nuevo como un solo alcance.`,
        `El terreno bajo a lo largo de Buffalo Bayou se ha inundado cuando el bayou creció. Las casas puestas más alto en la misma calle no necesariamente recibieron agua. Preguntamos dónde se sienta este lote respecto de esa orilla, y no pintamos una marca única de agua a lo largo de todo el driveway. Una cocina que nunca recibió agua del bayou igual recibe una respuesta directa sobre la losa y los aparatos. El agua que alcanzó la casa se documenta como esta casa, no como un apodo.`,
        `Algunas calles agregan restricciones privadas de escritura dirigidas a la elevación, la cara que ve la calle. El trabajo interior no es la misma conversación que un techo nuevo. Un plano de gabinetes, un backsplash y un piso adentro de la cocina no cuentan como elevación. Un cambio visible desde la banqueta puede serlo. Leemos la restricción que aplica a este lote antes de confundir una conversación de techo con la cocina.`,
        `Gran parte de Memorial está en la Ciudad de Houston. En una dirección de Houston, un cambio de plano es una remodelación cuyos dibujos se revisan. El reemplazo de gabinetes y cubierta solo no es un permiso de construcción. Una llave reemplazada o una luz reemplazada sí. Los meses húmedos hinchan las hojas de los gabinetes, y una cresta en la losa puede romper el azulejo o aparecer en el piso. Una ventana o una puerta que la calle alcanza a ver puede caer bajo la restricción de fachada, y preguntamos. Las puertas y ventanas del patio, en estos lotes grandes, quedan más allá de las reglas de viento de Harris. Shoreacres se encuentra en el tramo oriental de la Highway 146, junto con La Porte. Se mide el cuarto, se fijan los drenajes, se nombran los acabados, las paredes se abren solo después, luego viene el trabajo en bruto, las cajas, una plantilla, el backsplash, el amarre del piso y el pintado final. Bunker Hill guarda sus propios permisos para casas de lote arbolado, Piney Point hace lo mismo para sus losas grandes, y Hunters Creek lo hace otra vez bajo sus propias reglas de ciudad para casas de village sombreadas. Leemos la dirección legal antes de nombrar el mostrador.`,
        `Desplazar el fregadero sobre una de estas losas significa cortar concreto, a menos que el lavabo se quede en el desagüe que ya tiene. Le diremos cuál es el caso de este cuarto antes del desmonte de las cajas viejas. Las esquinas que no están a escuadra en un plano renovado de los sesenta se anotan antes de pedir cajas, porque un cuarto grande igual puede estar chueco. El canto de la cubierta, la luz y la junta del piso en el comedor se eligen juntos.`,
      ],
      notes: [
        {
          title: `El comedor se queda`,
          body: `La isla se dibuja con la mesa formal todavía en uso. Si usted quiere que ese cuarto siga siendo su propio espacio, la abertura se detiene donde el servicio funciona. No borramos el comedor por una moda.`,
        },
        {
          title: `Misma calle, agua distinta`,
          body: `La crecida del bayou llegó al terreno bajo. Las casas más altas de esa calle no necesariamente recibieron agua. Denos el registro propio de este lote. La sombra de los encinos es humedad por fuera, no un sustituto de esa respuesta.`,
        },
        {
          title: `La dirección antes del mostrador`,
          body: `Houston cubre gran parte de esta zona. Tres ciudades tipo village a su lado emiten sus propios permisos. El nombre del correo no escoge el escritorio. Leemos la dirección legal primero, y luego decimos quién revisa el trabajo.`,
        },
      ],
      faqs: [
        {
          q: `¿Cómo debe relacionarse aquí un cuarto grande de cocinar con el comedor formal?`,
          a: `Mantenga el comedor en el plano a menos que usted haya decidido otra cosa. La isla necesita un paso que todavía sirva esa mesa, no un diseño que la deje aislada. Una noche de semana para un solo cocinero y una comida sentada son usos reales, y el dibujo puede respetar los dos. Medimos la abertura que usted ya tiene antes de sugerir ensancharla.`,
        },
        {
          q: `Si el bayou creció, ¿cada casa de la calle recibió agua?`,
          a: `No. El terreno bajo se inundó cuando el bayou creció. Las casas puestas más alto en la misma calle no necesariamente recibieron agua. Preguntamos por su predio. Los encinos y la sombra húmeda no son el mismo evento. Una alimentación que gotea por debajo del lavabo tampoco es ese evento. El alcance de la cocina sigue la fuente que usted tuvo de verdad, o la remodelación que quiere si el cuarto se quedó seco.`,
        },
        {
          q: `¿Qué mostrador de permisos aplica a una cocina de Memorial?`,
          a: `Leemos la dirección legal antes de nombrarlo. Gran parte de la zona es Houston. Las ciudades tipo village de al lado guardan cada una su propio escritorio de permisos. Una etiqueta de correo que solo dice Memorial no decide el escritorio. Los gabinetes interiores son una pregunta distinta de un techo nuevo o de una elevación a la calle, y el mostrador sigue la ciudad legal.`,
        },
        {
          q: `¿Las restricciones de escritura gobiernan aquí los gabinetes?`,
          a: `Algunas calles tienen restricciones privadas dirigidas a la elevación. Esa es la cara que ve la calle. Una cocina por dentro por lo general no es la misma conversación que un techo nuevo. Leemos lo que la restricción dice de verdad antes de suponer que calla, y nos negamos a confundirla con el permiso de construcción. El permiso sigue la ciudad legal. La restricción sigue el papel del lote.`,
        },
        {
          q: `¿Qué tiene de distinto una losa de los cincuenta que ya fue renovada?`,
          a: `Alguien puede haber movido una pared, agregado un cuerpo o dejado el drenaje original en un pad que ya no está plano. Una reconstrucción posterior en la misma calle puede ser una losa más limpia con otro tamaño de cocina. Medimos la que tenemos enfrente. Cajas nuevas y el piso de acabado van a revelar un lomo que la última remodelación cubrió. Marque al ${phone} cuando quiera esa mirada en el calendario.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Los lotes grandes de Memorial yacen en el condado Harris, junto a ciudades que guardan escritorios de permiso aparte.` },
        { label: `Casas`, value: `Casas grandes de dos pisos, sobre todo losas de los cincuenta a los ochenta, con renovaciones y algunas reconstrucciones.` },
        { label: `Clima`, value: `Cuando Buffalo Bayou creció, el terreno bajo se inundó. Las casas más altas de la misma calle no necesariamente recibieron agua. Los encinos agregan sombra, no un mapa de inundación.` },
        { label: `Desde la oficina`, value: `Memorial City está a ${miles} millas al este. Memorial Drive o la I-10 es el camino de las ruedas. Los viajes a Memorial City arrancan vía nuestra oficina en el oeste de Houston (77082) previo al manejo hacia el este.` },
      ],
    },
  };
};

const springBranch: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Spring Branch kitchen remodeling usually starts in a postwar ranch west of the Loop, or in a newer infill townhome that replaced a yard. Along Long Point the two buildings share a name and not a floor. We tape the kitchen that exists, noting whether it is still shut off from the house, before we talk about an opening.`,
      paragraphs: [
        `Spring Branch is inside Houston, west of the Loop, a mix of postwar ranches and newer infill townhomes. There is no single association for the whole area. A few subdivisions carry deed restrictions. Most streets do not hand you a design committee. We ask about this subdivision only, and we will not dream up a district-wide letter. The building rules are Houston's, which is separate from whatever private paper a subdivision kept.`,
        `The older ranches are a transition era. Some are pier-and-beam. Many are early slabs. Additions may not match the original foundation, so the cook room might sit on one system while a later family room sits on another. The joint is where a new floor likes to crack. Infill townhomes are usually slab. We identify the floor under this kitchen before we say a sink can move. On pier-and-beam, a drain can often be replumbed in the crawlspace. On a slab, moving it means cutting concrete. An addition that joined the two is a third drawing.`,
        `Ranch kitchens here are often still the shut postwar room, unless a later remodel opened them. That room is frequently a galley or a separate space with a door to the dining side. Working inside it is a real plan. Opening it is another scope, and that scope has to respect whatever wall is carrying the roof load. We refuse to treat the postwar room as an island-in-waiting simply because newer infill next door already has one.`,
        `Gulf humidity swells cabinet doors after they are set, on a pier house and on a slab house. Where the kitchen is an early slab, a ridge can crack the tile or read through the finished surface. For a remodel permit, Houston's published turnaround is 1-15 business days. Those days are the window for the permit, not the length of the job. Morgan's Point is kept eastward of Highway 146, where Harris places its windstorm catastrophe rules. A street-side kitchen opening here is not part of that strip. If a deed restriction covers the elevation, the window looking onto the roadway, or the doorway beside that window, might need to be shown, and we ask. The drawing comes first, then materials, demolition, rough-in, cabinets, a template, backsplash, the floor seam, and paint.`,
        `A wall move that changes the floor plan is residential remodel review, and flood or structural reviewers are added only if this scope triggers them. A cabinet replacement that leaves the rooms and the fixtures where they are does not become that review just because the doors are new.`,
        `Clay soil and flat grades are the regional condition. We look at the floor and at the grade against the house, because a slope you feel underfoot will show through new cabinets and a new floor. Staging follows the lot: an original ranch driveway and a tight infill pad are not the same drop. Materials are planned for the one the address is.`,
      ],
      notes: [
        {
          title: `Shut postwar room`,
          body: `If the cook space still has a door, we can keep that room and redo the inside of it. Opening the wall is optional, and it is structural only if the wall is. The drawing picks one before demolition of the boxes.`,
        },
        {
          title: `Foundation the addition changed`,
          body: `Piers, an early slab, and a later addition may all be on one ranch. We find the joint before tile or a wood floor crosses it. Infill next door on a continuous slab is not the model for that joint.`,
        },
        {
          title: `No district-wide letter`,
          body: `There is no single association to write the whole area. A few subdivisions have deed restrictions. We ask about yours. Houston's review, when the floor plan changes, is a separate track from that private paper.`,
        },
      ],
      faqs: [
        {
          q: `Are ranch kitchens here still separate rooms?`,
          a: `Often, yes, unless a later remodel already opened them. The shut postwar room is frequently a galley or its own space. Keeping it closed is a valid drawing. Opening it means knowing whether the wall carries load, and whether the floor under the new opening is one foundation or two. We do not copy an infill townhome's open run onto a ranch that was never built that way.`,
        },
        {
          q: `What if an addition sits on a different foundation from the original ranch?`,
          a: `Then the cook room might be pier-and-beam while the addition is slab, or the reverse. A sink move through a crawlspace is not the same cut as a sink move through concrete. The joint is also where a new floor fails if we ignore it. We identify the floor under this kitchen on the visit. Infill townhomes nearby are usually slab all the way through, which does not answer the ranch.`,
        },
        {
          q: `Who reviews a floor-plan change on these streets?`,
          a: `Houston does, as residential remodel review. Flood reviewers and structural reviewers join only when this scope triggers them. New cabinet doors in the same room, with fixtures left in place, are not that change. A few subdivisions add deed restrictions, and there is no single association for every street. We separate the private paper from the city review.`,
        },
        {
          q: `How does flat clay ground show up in the new cook room?`,
          a: `As a floor that is not level, and as grade that may pitch toward the house. The next cabinet run, together with the finished surface, will expose a hump the old sheet goods concealed. We check flatness and the grade at the visit so the box order is not fighting the slab or the pier heights. If the ranch is still a separate room, say that by calling ${phone} before the visit.`,
        },
      ],
      facts: [
        { label: `County`, value: `Postwar ranches and the infill sit inside Harris County limits.` },
        { label: `Houses`, value: `Postwar ranch houses, some pier-and-beam and many early slabs, plus newer infill townhomes.` },
        { label: `Weather`, value: `Clay soil and flat grades are the condition under these floors. We read the slab or the piers at the house.` },
        { label: `From the office`, value: `Long Point at Gessner is ${miles} miles northeast. The drive uses I-10 toward Gessner. Long Point appointments depart our office in west Houston (77082) toward Gessner.` },
      ],
    },
    es: {
      lede: `En Spring Branch la cocina que se remodela suele empezar en un rancho de posguerra al oeste del Loop, o en un townhome de relleno más nuevo que ocupó un jardín. A lo largo de Long Point los dos edificios comparten un nombre y no un piso. Medimos con cinta la cocina que existe, anotando si sigue cerrada respecto de la casa, antes de hablar de una abertura.`,
      paragraphs: [
        `Spring Branch está dentro de Houston, al oeste del Loop, una mezcla de ranchos de posguerra y townhomes de relleno más nuevos. No hay una sola asociación para toda la zona. Unas pocas subdivisiones cargan restricciones de escritura. La mayoría de las calles no le entrega un comité de diseño. Preguntamos solo por esta subdivisión, y no vamos a inventarnos una carta para todo el distrito. Las reglas de construcción son las de Houston, aparte del papel privado que una subdivisión haya guardado.`,
        `Los ranchos más viejos son una época de transición. Algunos son de pilotes. Muchos son losas tempranas. Las adiciones pueden no coincidir con la cimentación original, así que el espacio de cocina puede asentarse en un sistema mientras un family room posterior se sienta en otro. La junta es donde a un piso nuevo le gusta agrietarse. Los townhomes de relleno suelen ser de losa. Identificamos el piso bajo esta cocina antes de decir que un fregadero puede moverse. En pilotes, un drenaje a menudo se puede rehacer en el espacio de abajo. En losa, moverlo significa cortar concreto. Una adición que juntó los dos es un tercer dibujo.`,
        `Las cocinas de rancho aquí a menudo siguen siendo el cuarto de posguerra cerrado, a menos que una remodelación posterior las haya abierto. Ese cuarto con frecuencia es un pasillo o un espacio aparte con puerta hacia el comedor. Trabajar adentro es un plano real. Abrirlo es otro alcance, y ese alcance tiene que respetar la pared que esté cargando el techo. Nos negamos a tratar el cuarto de posguerra como una isla en espera solo porque el relleno nuevo de al lado ya tiene una.`,
        `La humedad del Golfo hincha las hojas después de instalarlas, en una casa de pilotes y en una casa de losa. Donde la cocina es una losa temprana, una cresta puede agrietar el azulejo o leerse a través de la superficie terminada. Para un permiso de remodelación, el plazo publicado de Houston es de 1-15 días hábiles. Esos días son la ventana del permiso, no la duración del trabajo. Morgan's Point queda hacia el oriente, pasada la Highway 146, donde Harris ubica sus normas de viento catastrófico. Una abertura de cocina del lado de la calle aquí no forma parte de esa zona. Si una restricción de escritura cubre la fachada, el vidrio que mira al camino, o el vano junto a ese vidrio, quizá tenga que mostrarse, y preguntamos. El dibujo va primero, luego los materiales, la demolición, el trabajo en bruto, los gabinetes, una plantilla, el backsplash, la costura del piso y el cierre con pintura.`,
        `Un movimiento de pared que cambia la distribución es revisión de remodelación residencial, y los revisores de inundación o de estructura se suman solo si este alcance los dispara. Un reemplazo de gabinetes que deja los cuartos y los aparatos donde están no se vuelve esa revisión solo porque las puertas son nuevas.`,
        `El suelo de arcilla y las pendientes planas son la condición regional. Miramos el piso y la pendiente contra la casa, porque una caída que usted siente bajo los pies se va a notar en gabinetes nuevos y en un piso nuevo. El acopio sigue el lote: el driveway original de un rancho y un pad apretado de relleno no son la misma entrega. Los materiales se planean para el que la dirección es.`,
      ],
      notes: [
        {
          title: `Cuarto de posguerra cerrado`,
          body: `Si el espacio de cocinar todavía tiene puerta, podemos conservar ese cuarto y rehacerle el interior. Abrir la pared es opcional, y es estructural solo si la pared lo es. El dibujo escoge uno antes de demoler las cajas.`,
        },
        {
          title: `La adición cambió la base`,
          body: `Pilotes, una losa temprana y una adición posterior pueden estar todos en un solo rancho. Encontramos la junta antes de que la loseta o un piso de madera la crucen. El relleno de al lado, sobre una losa continua, no es el modelo de esa junta.`,
        },
        {
          title: `No hay carta de todo el distrito`,
          body: `No hay una sola asociación que escriba por toda la zona. Unas pocas subdivisiones tienen restricciones de escritura. Preguntamos por la suya. La revisión de Houston, cuando cambia la distribución, es una vía aparte de ese papel privado.`,
        },
      ],
      faqs: [
        {
          q: `¿Las cocinas de rancho aquí siguen siendo cuartos separados?`,
          a: `A menudo sí, a menos que una remodelación posterior ya las haya abierto. El cuarto de posguerra cerrado con frecuencia es un pasillo o su propio espacio. Mantenerlo cerrado es un dibujo válido. Abrirlo significa saber si la pared carga, y si el piso bajo la abertura nueva es una cimentación o dos. No copiamos el tramo abierto de un townhome de relleno sobre un rancho que nunca se construyó así.`,
        },
        {
          q: `¿Qué pasa si una adición se sienta en otra cimentación que el rancho original?`,
          a: `Entonces el cuarto de cocinar puede ser de pilotes mientras la adición es losa, o al revés. Mover un fregadero por el espacio de abajo no es el mismo corte que moverlo por el concreto. La junta también es donde falla un piso nuevo si la ignoramos. Identificamos el piso bajo esta cocina en la visita. Los townhomes de relleno cercanos suelen ser losa de punta a punta, y eso no contesta el rancho.`,
        },
        {
          q: `¿Quién revisa un cambio de distribución en estas calles?`,
          a: `Houston, como revisión de remodelación residencial. Los revisores de inundación y los de estructura se suman solo cuando este alcance los dispara. Puertas nuevas de gabinete en el mismo cuarto, con los aparatos dejados en su sitio, no son ese cambio. Unas pocas subdivisiones agregan restricciones de escritura, y no hay una sola asociación para cada calle. Separamos el papel privado de la revisión de la ciudad.`,
        },
        {
          q: `¿Cómo se nota el suelo de arcilla plana en la cocina recién armada?`,
          a: `Como un piso que no está a nivel, y como una pendiente que puede caer hacia la casa. El tramo siguiente de gabinetes, junto con la superficie terminada, va a poner en evidencia un bulto que el recubrimiento viejo ocultaba. Revisamos la planitud y la pendiente en la visita para que el pedido de cajas no pelee con la losa o con la altura de los pilotes. Si el rancho permanece como pieza independiente, dígalo llamando al ${phone} antes de la visita.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Los ranchos de posguerra y el relleno se sientan dentro de los límites del condado de Harris.` },
        { label: `Casas`, value: `Ranchos de posguerra, algunos de pilotes y muchas losas tempranas, más townhomes de relleno más nuevos.` },
        { label: `Clima`, value: `La arcilla y las pendientes planas son la condición bajo estos pisos. Leemos la losa o los pilotes en la casa.` },
        { label: `Desde la oficina`, value: `Long Point en Gessner está a ${miles} millas al noreste. El manejo usa la I-10 hacia Gessner. Las citas de Long Point se programan tras nuestra oficina en el oeste de Houston (77082) rumbo a Gessner.` },
      ],
    },
  };
};

const galleriaArea: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Galleria Area kitchen remodeling is a townhome, an older house, or a high-rise street around Post Oak and Westheimer, and those are not one suburb. Most of the houses and townhomes are slab construction, from mid-century stock through later infill. We tape the room where meals get made, counting the party wall if there is one, before we talk about storage you cannot borrow.`,
      paragraphs: [
        `The Galleria Area mixes townhomes, older houses, and high-rise streets. It is not a suburb of one floor plan. A townhome kitchen is a narrow run. An older house may still have a separate cook room. A high-rise unit answers to the building, not to a subdivision map. We ask which of those you cook in, because the cabinet order cannot be copied from the building next door.`,
        `Galleria Area slabs run from mid-century houses through later infill. The basin holds to the drain already poured there, or the concrete is cut. A high-rise chase is a different plumbing path from a townhome slab, and we do not guess which one a Post Oak address uses. Flatness still matters on the older pads. New plank or tile will expose a ridge carpet hid. We check it while the drawing can still change.`,
        `A townhome association is common in the Galleria Area. A single-family street nearby may have only deed restrictions, or none you can see from the curb. The group, where it exists, usually watches the outside. Cabinet doors inside are rarely that packet. We ask what, if anything, this address has to submit, and we keep that separate from Houston's permit rules.`,
        `Galleria Area lots that still hold a house are smaller than Memorial lots. Staging a dumpster shares the street with a busy commercial district, and we plan the drop for that curb. Cabinet doors swell in the humid months. On these slabs a ridge can pop a tile or telegraph into the floor. Seabrook sits eastward of Highway 146 and belongs to Harris windstorm catastrophe rules. Openings that face a Galleria Area street are outside that strip. In a townhome, the glazing that looks onto the curb and the entry set in the same wall may sit in the association's review, and we ask before they are specified.`,
        `The Galleria Area is Houston. Cabinet swaps, counter swaps, tile, or carpet, by themselves, do not require a permit. A replaced plumbing fixture does, and so does a replaced electrical fixture.`,
        `In a Galleria Area townhome the plan cannot annex the next door's floor area. The refrigerator, the pantry, and a place to set groceries must stay inside your demising line. An older house on a nearby street might open a wall the townhome does not have. We draw solely what your key opens. People still have to pass one another while someone cooks, and a peninsula that seals the only passage is rejected on paper.`,
      ],
      notes: [
        {
          title: `Narrow plan, party wall`,
          body: `Everything past your half of the wall is off limits. We measure that run, including the door swing into the hall, before we promise a pantry. The adjoining cook space is not yours to annex.`,
        },
        {
          title: `Commercial curb staging`,
          body: `Deliveries compete with Post Oak traffic. A dumpster may need a short window or a smaller box. We decide that at the address, because a commercial street does not behave like a subdivision cul-de-sac.`,
        },
        {
          title: `Finish swap, then fixtures`,
          body: `New cabinets, a new counter, tile, or carpet can stay a finish scope. A plumbing fixture replacement, or an electrical fixture replacement, is the permit change. We name which one this Galleria Area job is before the room is stripped.`,
        },
      ],
      faqs: [
        {
          q: `Can a townhome kitchen around Post Oak take space from the next unit?`,
          a: `No. The party wall is the end of the plan. You cannot take over the adjoining unit's area to gain a pantry or a wider island. An older house on another Galleria Area street might have a wall of its own to open. That is a different house. We measure the one your key opens, including the tight turn from the garage or the elevator.`,
        },
        {
          q: `Which Galleria Area scopes stay finish work?`,
          a: `Cabinet swaps, counter swaps, tile, or carpet do not, by themselves, require a Houston permit. A plumbing-fixture replacement does. An electrical-fixture replacement does. A high-rise, a townhome, and an older house follow that split. Cutting a slab so the basin can relocate leaves the finish category. We say which side of that rule you occupy before tear-out.`,
        },
        {
          q: `Does every Galleria Area street have an association looking at the kitchen?`,
          a: `No. Townhome associations are common and usually watch the exterior. A single-family street may have deed restrictions only, or nothing you would notice from the curb. Interior cabinet choices are rarely the exterior review. Houston's permit, when fixtures or the plan change, is a separate yes. We ask what paperwork this building actually carries.`,
        },
        {
          q: `Why is staging harder here than on a large lot?`,
          a: `Because the curb is shared with a commercial district, and the lots that still hold a house are smaller than the wide-lot streets to the west. A dumpster, a carton of boxes, and a stone delivery have to fit a short window and a tight drive, if there is a drive at all. We plan that before we promise a delivery day. Name the building type when you dial ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `Post Oak and Westheimer addresses belong to Harris County.` },
        { label: `Houses`, value: `Townhomes, older houses, and high-rise streets, mostly slab from mid-century through later infill.` },
        { label: `Weather`, value: `Wind, hail, and hard rain are the pattern overhead. Ask where water entered this building before guessing a cause.` },
        { label: `From the office`, value: `The Galleria is ${miles} miles east by Westheimer. Galleria Area crews exit our office in west Houston (77082) onto Westheimer.` },
      ],
    },
    es: {
      lede: `Remodelar una cocina del Galleria Area es un townhome, una casa más vieja o una calle de torre alrededor de Post Oak y Westheimer, y eso no es un solo suburbio. La mayoría de las casas y los townhomes son construcción de losa, del inventario de mediados de siglo hasta el relleno posterior. Medimos el cuarto donde se hacen las comidas, contando la pared medianera si la hay, antes de hablar de almacenaje que usted no puede pedir prestado.`,
      paragraphs: [
        `El Galleria Area mezcla townhomes, casas más viejas y calles de torre. No es un suburbio de un solo plano. La cocina de un townhome es un tramo angosto. Una casa más vieja puede conservar un espacio aparte para cocinar. Una unidad de torre responde al edificio, no a un mapa de subdivisión. Preguntamos en cuál de esos cocina usted, porque el pedido de gabinetes no se puede copiar del edificio de al lado.`,
        `Las losas del Galleria Area van de casas de mediados de siglo hasta el relleno posterior. El lavabo se aferra al drenaje que ya se vació ahí, o el concreto se corta. El ducto de una torre es un camino de plomería distinto de la losa de un townhome, y no adivinamos cuál usa una dirección de Post Oak. La planitud sigue importando en los pads viejos. Tabla o loseta nueva va a exhibir un lomo que la alfombra escondía. Lo revisamos mientras el dibujo todavía puede cambiar.`,
        `Una asociación de townhome es común en el Galleria Area. Una calle unifamiliar cercana puede tener solo restricciones de escritura, o ninguna que se vea desde la banqueta. El grupo, donde existe, suele vigilar el exterior. Las puertas de gabinete por dentro rara vez son ese paquete. Preguntamos qué, si algo, tiene que entregar esta dirección, y lo mantenemos aparte de las reglas de permiso de Houston.`,
        `Los lotes del Galleria Area que todavía sostienen una casa son más chicos que los lotes de Memorial. Estacionar un contenedor comparte la calle con un distrito comercial ocupado, y planeamos la entrega para esa banqueta. Las hojas se hinchan en los meses húmedos. En estas losas una cresta puede saltar un azulejo o telegrafiarse en el piso. Seabrook se sienta del lado oriental respecto de la Highway 146 y pertenece a las normas de catástrofe eólica de Harris. Las aberturas que dan a una calle del Galleria Area quedan fuera de esa zona. En un townhome, el vidrio que mira a la banqueta y la entrada puesta en el mismo muro pueden entrar en la revisión de la asociación, y preguntamos antes de especificarlos.`,
        `El Galleria Area es Houston. Cambios de gabinetes, cambios de cubierta, loseta o alfombra, aislados, no exigen un permiso. Un aparato de plomería reemplazado sí lo exige, y un aparato eléctrico reemplazado también.`,
        `En un townhome del Galleria Area el plano no puede anexarse los metros de la vivienda contigua. El refrigerador, la despensa y un sitio para las bolsas de mandado debe quedarse dentro de su línea medianera. Una casa más vieja en una calle cercana quizá abra una pared que el townhome no tiene. Dibujamos solo lo que abre su llave. La gente igual tiene que cruzarse mientras alguien cocina, y una península que sella el único paso se rechaza en el papel.`,
      ],
      notes: [
        {
          title: `Plano angosto, pared medianera`,
          body: `Todo lo que pasa de su mitad de la pared está fuera de alcance. Medimos ese tramo, incluido el giro de la puerta hacia el pasillo, antes de prometer una despensa. El espacio de cocinar contiguo no es suyo para anexarlo.`,
        },
        {
          title: `Acopio en banqueta comercial`,
          body: `Las entregas compiten con el tráfico de Post Oak. Un contenedor puede necesitar una ventana corta o una caja más chica. Eso se decide en la dirección, porque una calle comercial no se porta como el cul-de-sac de una subdivisión.`,
        },
        {
          title: `Cambio de acabado, luego aparatos`,
          body: `Gabinetes nuevos, una cubierta nueva, loseta o alfombra pueden quedarse en un alcance de acabado. Mudar la pieza de plomería, o mudar la pieza eléctrica, es el cambio de permiso. Nombramos cuál es este trabajo del Galleria Area antes de dejar el cuarto vacío.`,
        },
      ],
      faqs: [
        {
          q: `¿Una cocina de townhome alrededor de Post Oak puede tomar espacio de la unidad siguiente?`,
          a: `No. La pared medianera es el fin del plano. Usted no puede adueñarse del área de la unidad contigua para ganar una despensa o una isla más ancha. Una casa más vieja en otra calle del Galleria Area quizá tenga una pared propia que abrir. Esa es otra casa. Medimos la que abre su llave, incluido el giro apretado desde el garaje o el elevador.`,
        },
        {
          q: `¿Cuál es la regla corta de permiso para un cuarto que solo cambia acabados, aquí?`,
          a: `Cambios de gabinetes, cambios de cubierta, loseta o alfombra no piden, tomados aparte, un permiso de Houston. Un reemplazo de aparato de plomería sí. Un reemplazo de aparato eléctrico sí. Una torre, un townhome y una casa más vieja siguen ese corte. Cortar una losa para que el lavabo se reubique deja la lista de acabado. Decimos de qué lado de esa regla está usted antes del desmonte.`,
        },
        {
          q: `¿Cada calle del Galleria Area tiene una asociación mirando la cocina?`,
          a: `No. Las asociaciones de townhome son comunes y suelen vigilar el exterior. Una calle unifamiliar puede tener solo restricciones de escritura, o nada que usted notaría desde la banqueta. Las elecciones de gabinete por dentro rara vez son la revisión exterior. El permiso de Houston, cuando cambian aparatos o el plano, es un sí aparte. Preguntamos qué papeles carga de verdad este edificio.`,
        },
        {
          q: `¿Por qué el acopio es más difícil aquí que en un lote grande?`,
          a: `Porque la banqueta se comparte con un distrito comercial, y los lotes que todavía sostienen una casa son más chicos que las calles de lote ancho hacia el oeste. Un contenedor, una caja de cartón de gabinetes y una entrega de piedra tienen que caber en una ventana corta y en una entrada apretada, si es que hay entrada. Eso se planea antes de prometer un día de entrega. Nombre el tipo de edificio cuando telefonee al ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Las direcciones de Post Oak y Westheimer pertenecen al condado Harris.` },
        { label: `Casas`, value: `Townhomes, casas más viejas y calles de torre, en su mayoría losa desde mediados de siglo hasta el relleno posterior.` },
        { label: `Clima`, value: `Viento, granizo y lluvia fuerte son el patrón de arriba. Pregunte por dónde entró el agua a este edificio antes de adivinar una causa.` },
        { label: `Desde la oficina`, value: `El Galleria está a ${miles} millas al este por Westheimer. Las cuadrillas del Galleria Area avanzan con nuestra oficina en el oeste de Houston (77082) sobre Westheimer.` },
      ],
    },
  };
};

const bearCreek: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Bear Creek kitchen remodeling is a suburban slab house, largely of seventies and nineties construction, beside Bear Creek Pioneers Park, Clay Road, and Highway 6. The cook room is an ordinary family kitchen until the lot's elevation says otherwise. We measure the cabinets and the drain you have before we talk about moving the sink.`,
      paragraphs: [
        `Bear Creek houses sit on ordinary lots with driveways, near Addicks and Barker reservoirs. One ranch and the next can share a roof shape and still differ in how the kitchen was redone. Some rooms are still separate from the family side. Others were opened later. We draw the room that is there, including appliance spots and how high the floor sits at the next doorway, rather than a model-home plan with the park's name on it.`,
        `In extreme storms those reservoir pools have risen into nearby subdivisions. Not every street was inside that pool. A water conversation starts with the elevation of this lot and with where the water came from, not with the neighborhood name. Hard rain on a flat street can pond at the curb and never enter the cook room. Water that did enter from a rising pool is a different history from humidity, and from a leaking supply under the basin. We ask which one you had.`,
        `Depending on the block, the address is in Houston or on the edge of unincorporated Harris County, and we confirm who permits it. We do not pick a desk from the subdivision name, and we refuse to treat two blocks as the same authority because they share a park. The kitchen drawing can proceed while that question is being answered, but the calendar for permitted work waits on the answer.`,
        `Associations are present in some sections only. Where a group exists, the review is usually the exterior. A cabinet color inside the cook room is rarely their subject. Hail, wind, and hard rain match the rest of the west side. The reservoir history is the local difference, and it still varies by street. We ask about the section and about the water as two separate questions.`,
        `Gulf humidity swells the doors on the cabinets whether or not a reservoir pool reached the block. Where water stood on the slab, a ridge can fracture tile or stay visible in the new floor. In a section that has an association, the window on the front of the kitchen, or the entry there, may be part of the review, and we inquire. Some sections have no association, and we do not invent one. We do not name one permit office for the neighborhood. If the confirmed jurisdiction is Houston, cabinets and a countertop alone are not a building-permit scope, plumbing or electrical fixtures are, and a changed floor plan is a reviewed remodel. The county edge is confirmed before that split is assumed. Pasadena is held eastward of Highway 146, under Harris windstorm catastrophe rules. Kitchen doors near these reservoirs are outside that strip.`,
        `On these conventional slabs, relocating the basin means sawing concrete. Leaving the basin where it is keeps the drain and simplifies the job. An uneven older pad will telegraph into the box run and into the visible floor, so we check flatness before the boxes are ordered. The driveway usually gives us a place to stage, which we confirm at the curb rather than assume from a map. Groceries, the refrigerator swing, and a path for two people still have to work in the room you cook in.`,
      ],
      notes: [
        {
          title: `Pool edge is uneven`,
          body: `Reservoir pools have reached nearby subdivisions in extreme storms. Other streets stayed outside that pool. Your elevation is the fact we need. The park's name does not supply it.`,
        },
        {
          title: `Block picks the authority`,
          body: `One block can be Houston. The next can sit on the unincorporated edge. We confirm who permits the address. A shared entrance road is not a shared desk.`,
        },
        {
          title: `Driveway, then the pad`,
          body: `Suburban driveways usually take a dumpster more easily than a tight urban curb. We still look. The pad under the cook room gets a flatness check so new boxes do not rock on a ridge the old floor hid.`,
        },
      ],
      faqs: [
        {
          q: `Did the reservoirs reach every street near the park?`,
          a: `No. In extreme storms the pools have risen into nearby subdivisions. Not every street was inside that pool. We start with this lot's elevation and with where any water came from. Curb ponding during hard rain is not the same record as water inside the kitchen. Give us the record for this house, not the biography of the reservoir.`,
        },
        {
          q: `Which desk permits a kitchen on these blocks?`,
          a: `It depends on the block. The address may be Houston, or it may sit on the edge of unincorporated Harris County. We confirm who permits it before we name a desk, and we do not announce one authority for the whole park. Finish work and a sink move can land in different reviews once that authority is known. The neighborhood nickname cannot answer it.`,
        },
        {
          q: `Are these seventies and nineties slabs all the same kitchen?`,
          a: `No. They are suburban slabs on ordinary lots, but the cook room may still be separate or may have been opened. Appliance layouts drifted as owners renovated. We measure your walls, including anything out of square. Moving the sink means a concrete cut. A same-place remodel leaves that cut out of the job. New cabinets will show a wavy pad if we skip the level check.`,
        },
        {
          q: `Do section groups control the cabinet layout?`,
          a: `In some sections only. Elsewhere there is no group. Where a review exists, it is usually the exterior, not the kitchen. We inquire about your section. That letter, if any, is not the same question as who permits the address. Give us the street at ${phone} so the authority and the house get confirmed together.`,
        },
      ],
      facts: [
        { label: `County`, value: `Park-side blocks are in Harris County, some inside Houston and some on the unincorporated edge.` },
        { label: `Houses`, value: `Suburban slab houses, largely seventies and nineties, on ordinary lots with driveways.` },
        { label: `Weather`, value: `In extreme storms, Addicks and Barker pools have risen into nearby subdivisions. Not every street was inside that pool.` },
        { label: `From the office`, value: `Bear Creek Pioneers Park is ${miles} miles north. Highway 6 toward Clay Road is the drive. Park-side arrangements leave our office in west Houston (77082) up Highway 6.` },
      ],
    },
    es: {
      lede: `La cocina que remodelamos en Bear Creek es una casa suburbana de losa, sobre todo de construcción de la década del setenta y de la del noventa, junto a Bear Creek Pioneers Park, Clay Road y Highway 6. El cuarto de cocinar es una cocina familiar ordinaria hasta que la elevación del lote dice otra cosa. Medimos los gabinetes y el drenaje que ya está instalado antes de hablar de mover el fregadero.`,
      paragraphs: [
        `Las casas de Bear Creek se sientan en lotes ordinarios con driveway, cerca de los reservorios Addicks y Barker. Un rancho y el siguiente pueden compartir la forma del techo y aun así diferir en cómo se rehízo la cocina. Algunos cuartos siguen separados del lado familiar. Otros se abrieron después. Dibujamos el cuarto que está, incluidos los puntos de los aparatos y qué tan alto se sienta el piso en el vano siguiente, en vez de un plano de casa modelo con el nombre del parque.`,
        `En tormentas extremas esas reservas han subido hacia subdivisiones cercanas. No cada calle estuvo dentro de esa reserva. Una conversación de agua empieza por la elevación de este lote y por de dónde vino el agua, no por el nombre del barrio. Una lluvia fuerte en una calle plana puede encharcarse en la banqueta y nunca entrar al cuarto de cocinar. El agua que alcanzó a entrar desde una reserva que subía es una historia distinta de la humedad, y de un suministro que gotea debajo del lavabo. Preguntamos cuál tuvo usted.`,
        `Según la cuadra, la dirección está en Houston o en el borde del condado de Harris no incorporado, y confirmamos quién lo permite. No escogemos un escritorio a partir del nombre de la subdivisión, y nos negamos a tratar dos cuadras como la misma autoridad porque comparten un parque. El dibujo de la cocina puede avanzar mientras esa pregunta se contesta, pero el calendario del trabajo que lleva permiso espera la respuesta.`,
        `Las asociaciones están presentes solo en algunas secciones. Donde hay un grupo, la revisión suele ser el exterior. Un color de gabinete en la cocina propiamente rara vez es su tema. Granizo, viento y lluvia fuerte coinciden con el resto del lado oeste. La historia de los reservorios es la diferencia local, y aun así cambia por calle. Preguntamos por la sección y por el agua como dos preguntas separadas.`,
        `La humedad del Golfo hincha las hojas aunque una poza del embalse no haya llegado a la cuadra. Donde el agua se paró en la losa, una cresta puede fracturar el azulejo o seguir visible en el piso nuevo. En una sección que tiene asociación, el vidrio del frente de la cocina, o la entrada de ese lado, puede formar parte de la revisión, y preguntamos. Algunas secciones no tienen asociación, y no inventamos una. No nombramos una sola oficina de permisos para el vecindario. Si la jurisdicción confirmada es Houston, los gabinetes y una cubierta solos no son un alcance de permiso de construcción, los accesorios de plomería o eléctricos sí, y un plano cambiado es una remodelación revisada. El borde del condado se confirma antes de suponer esa división. Pasadena se sostiene al oriente, desde la Highway 146, bajo las normas de viento de catástrofe de Harris. Las puertas de cocina cerca de estos embalses quedan fuera de esa zona.`,
        `En estas losas convencionales, reubicar el lavabo significa serrar concreto. Dejar el lavabo donde está conserva el drenaje y simplifica el trabajo. Un pad viejo disparejo se va a copiar en el tramo de cajas y en el piso visible, así que revisamos la planitud antes de encargar las cajas. El driveway por lo general nos da un lugar para acopiar, y eso lo confirmamos en la banqueta en vez de suponerlo desde un mapa. Las compras, el barrido del refrigerador y un paso para dos personas todavía tienen que funcionar en el cuarto donde usted cocina.`,
      ],
      notes: [
        {
          title: `El borde de la reserva no es parejo`,
          body: `Las reservas han llegado a subdivisiones cercanas en tormentas extremas. Otras calles se quedaron fuera de esa reserva. Su elevación es el dato que necesitamos. El nombre del parque no lo da.`,
        },
        {
          title: `La cuadra escoge la autoridad`,
          body: `Una cuadra puede ser Houston. La siguiente puede sentarse en el borde no incorporado. Confirmamos quién permite la dirección. Un camino de entrada compartido no es un escritorio compartido.`,
        },
        {
          title: `Driveway, y después el pad`,
          body: `Los driveways suburbanos suelen aceptar un contenedor con más facilidad que una banqueta urbana apretada. Igual miramos. El pad bajo el cuarto de cocinar recibe una revisión de planitud para que las cajas nuevas no se mecean sobre una cresta que el piso anterior ocultaba.`,
        },
      ],
      faqs: [
        {
          q: `¿Los reservorios llegaron a cada calle cerca del parque?`,
          a: `No. En tormentas extremas las reservas han subido hacia subdivisiones cercanas. No cada calle estuvo dentro de esa reserva. Empezamos por la elevación de este lote y por de dónde vino el agua. Un encharcamiento en la banqueta durante una lluvia fuerte no es el mismo registro que agua dentro de la cocina. Denos el registro de esta casa, no la biografía del reservorio.`,
        },
        {
          q: `¿Qué escritorio permite una cocina en estas cuadras?`,
          a: `Depende de la cuadra. La dirección puede ser Houston, o puede sentarse en el borde del condado de Harris no incorporado. Confirmamos quién lo permite antes de nombrar un escritorio, y no anunciamos una sola autoridad para todo el parque. El acabado y un movimiento de fregadero pueden caer en revisiones distintas una vez que esa autoridad se conoce. El apodo del barrio no puede contestarlo.`,
        },
        {
          q: `¿Estas losas de los setenta y los noventa son todas la misma cocina?`,
          a: `No. Son losas suburbanas en lotes ordinarios, pero la cocina puede continuar separada o puede haberse abierto. La distribución de aparatos se fue moviendo conforme los dueños renovaban. Medimos sus paredes, incluido lo que esté fuera de escuadra. Mover el fregadero significa un corte de concreto. Una remodelación en el mismo lugar deja ese corte fuera del trabajo. Gabinetes nuevos van a mostrar un pad ondulado si nos saltamos la revisión de nivel.`,
        },
        {
          q: `¿Los grupos de la sección controlan el plano de los gabinetes?`,
          a: `Solo en algunas secciones. En otras no hay grupo. Donde hay revisión, suele ser el exterior, no la cocina. Preguntamos por su sección. Esa carta, si existe, no es la misma pregunta que quién permite la dirección. Denos la calle en el ${phone} para que la autoridad y la casa se confirmen juntas.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Las cuadras junto al parque están en el condado de Harris, unas dentro de Houston y otras en el borde no incorporado.` },
        { label: `Casas`, value: `Casas suburbanas de losa, sobre todo de los setenta y los noventa, en lotes ordinarios con driveway.` },
        { label: `Clima`, value: `En tormentas extremas, las reservas de Addicks y Barker han subido hacia subdivisiones cercanas. No cada calle estuvo dentro de esa reserva.` },
        { label: `Desde la oficina`, value: `Bear Creek Pioneers Park está a ${miles} millas al norte. Highway 6 hacia Clay Road es el manejo. Los arreglos junto al parque despegan de nuestra oficina en el oeste de Houston (77082) subiendo por Highway 6.` },
      ],
    },
  };
};

const copperfield: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Copperfield kitchen remodeling is a brick one-story or two-story house from the late seventies and the eighties, on a conventional concrete slab. The cook room was often kept separate from the family room. We measure that room, and we treat the old concrete as concrete without cables, before we talk about a new cabinet run.`,
      paragraphs: [
        `Copperfield sits between Highway 6, Clay Road, FM 529, and Barker Cypress Road. The houses are brick, some low and some two stories, from the late 1970s and the 1980s. Many kitchens stayed walled off from the family room. A lot of them were refreshed in separate campaigns, so the cabinets, the top, and the floor covering may come from different decades. We touch only the items you list. We do not force a single package onto a room that was never remade all at once.`,
        `The slab is conventional concrete, not post-tension cable, so there is no cable to locate before a drain can be considered. The concrete is still old enough to be uneven. A ridge will print into the doors and into the floor laid over it. We check flatness on the visit and we level the run the boxes have to sit on. Moving the sink means cutting that concrete. Leaving the basin on its drain avoids the cut. Both choices are made before anyone dismantles the current kitchen.`,
        `Houston is the city on these streets, so a permit that the work requires is a Houston question. Fresh cabinet boxes, a new counter surface, ceramic tile, or a carpet, taken alone, do not create that permit. Replacing the plumbing fixture does. Replacing the electrical fixture does. A same-place refresh can stay on the finish side. A sink that crosses the room cannot.`,
        `Many streets have an association that reviews the exterior. The kitchen inside usually sits beyond that exterior packet. Not every street has the same group, and we ask about yours instead of assuming the entrance sign speaks for every block. A fence or a front color is their subject more often than a backsplash. We keep that letter off the cabinet order unless the paper actually reaches inside.`,
        `South of Clay Road, Bear Creek and the Addicks Reservoir pool sit lower than these brick streets. Lakes and greenbelts inside the neighborhood hold rain after a hard storm. Not every street has seen storm water. Trees along the greenbelts drop limbs, which matters to a roof more than to a cabinet layout, but shade and clay still affect how a slab dries before a floor goes down. We ask what your house itself has seen, and we refuse to read a lake as a flood map of your kitchen.`,
        `Summer moisture swells these doors and pushes them out of line. An uneven conventional slab can fracture the tile or print through the floor, and there is still no cable to find. Many streets have an association for the exterior, so a kitchen window the street sees, or the entry cut into the same wall, may need their look, and we check before it is bought. Redrawing the rooms is filed as a remodel and the drawings get a review. La Porte and Morgan's Point are Harris cities on Highway 146's east side for windstorm rules. An exterior opening between Highway 6 and Barker Cypress is outside that strip. Measure the separate room, decide whether it stays closed, feel the slab, then demolish.`,
      ],
      notes: [
        {
          title: `No cable to chase`,
          body: `This is ordinary reinforced concrete, not a cable slab. We do not spend the visit hunting tendons that are not there. We do spend it on flatness, because the age of the pour still shows up under new boxes.`,
        },
        {
          title: `Family room stays separate`,
          body: `Many of these kitchens were built with a wall or a door toward the family room. Keeping that separation is a real plan. Removing it is a separate scope, and the separation is the moment the room arrangement changes. We pick one with you before orders go in.`,
        },
        {
          title: `Greenbelt rain is not a map`,
          body: `Lakes and greenbelts hold ordinary rain. That does not mean every street took storm water. Trees along those greenbelts are a shade and a limb issue. Your cook room's history is what we write down.`,
        },
      ],
      faqs: [
        {
          q: `Do you have to locate cables before a sink moves in these brick houses?`,
          a: `No. The slab is conventional concrete, not post-tension cable, so there is no cable to locate. Moving the sink still means cutting concrete, and the concrete is old enough to be uneven. Those next boxes, and the surface underfoot, will expose that wave. Leaving the sink where it is avoids the cut and still needs a flat run for the boxes. We decide which job you want before the room is gutted.`,
        },
        {
          q: `What pushes a Copperfield cook room into a Houston permit?`,
          a: `Not a cabinet run, a counter surface, ceramic tile, or carpet by itself. Those can stay finish work. Replacing a plumbing fixture pushes it over. Replacing an electrical fixture pushes it over. So does a new room arrangement if walls move. The city is Houston. An association letter about the exterior does not answer the permit, and it usually does not govern the kitchen inside.`,
        },
        {
          q: `Have the lakes and the reservoir south of Clay put water on every street?`,
          a: `No. That creek corridor and the reservoir pool lie south of Clay Road. Many streets up here have not seen storm water. Lakes and greenbelts hold rain, which is not the same sentence as water inside your kitchen. We ask about this address. Shade from greenbelt trees and a slow drip beneath the basin stays apart from that reservoir pool.`,
        },
        {
          q: `Why are so many of these kitchens still closed off from the family room?`,
          a: `They were built that way in the late seventies and the eighties, and a lot of updates changed one surface and left the wall. You can keep the separate room and rebuild inside it. You can open it, and then the drawing includes the structure and the permit path that a door swap does not. We measure the closed room you have before we assume you want it gone. Book that visit through ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `Brick streets here are Harris County land, and Houston is the city around them.` },
        { label: `Houses`, value: `Brick houses from the late 1970s and the 1980s on conventional concrete slabs, without post-tension cable.` },
        { label: `Weather`, value: `Neighborhood lakes and greenbelts hold rain. Storm water has skipped many streets. The Addicks pool is south of Clay Road.` },
        { label: `From the office`, value: `Highway 6 at Clay Road measures ${miles} miles northward. The longer drive is Highway 6 north past Interstate 10 to Clay Road. Clay Road logs use our office in west Houston (77082) as their starting point.` },
      ],
    },
    es: {
      lede: `Copperfield remodela la cocina de una casa de ladrillo de un piso o de dos, de el cierre de los setenta y la década de los ochenta, sobre una losa de concreto convencional. El cuarto de cocinar a menudo se mantuvo separado del family room. Medimos ese cuarto, y tratamos el concreto viejo como concreto sin cables, antes de hablar de un tramo nuevo de gabinetes.`,
      paragraphs: [
        `Copperfield se sienta entre Highway 6, Clay Road, FM 529 y Barker Cypress Road. Las casas son de ladrillo, de una planta y de dos plantas, de finales de los setenta y de los ochenta. Muchas cocinas se quedaron tapiadas respecto del family room. Bastantes se renovaron en campañas separadas, así que los gabinetes, la cubierta y el recubrimiento del piso pueden venir de décadas distintas. Tocamos solo los artículos que usted lista. No forzamos un solo paquete sobre un cuarto que nunca se rehízo de una vez.`,
        `La losa es concreto convencional, no cable de postensado, así que no hay un cable que localizar antes de considerar un drenaje. El concreto igual tiene edad suficiente para estar disparejo. Un lomo se va a imprimir en las puertas y en el piso que se tiende encima. Revisamos la planitud en la visita y nivelamos el tramo donde tienen que sentarse las cajas. Mover el fregadero significa cortar ese concreto. Dejar el lavabo en su drenaje evita el corte. Las dos elecciones se hacen antes de que alguien desarme la cocina actual.`,
        `Houston es la ciudad en estas calles, así que un permiso que el trabajo exige es una pregunta de Houston. Módulos nuevos, una superficie de cubierta nueva, loseta de cerámica o una alfombra, por sí solas, no crean ese permiso. Reemplazar el aparato de plomería sí. Reemplazar el aparato eléctrico sí. Un refresco en el mismo lugar puede quedarse del lado del acabado. Un fregadero que cruza el cuarto no puede.`,
        `Muchas calles tienen una asociación que revisa el exterior. La cocina de adentro suele quedar más allá de ese paquete exterior. No cada calle tiene el mismo grupo, y preguntamos por el suyo en vez de suponer que el letrero de la entrada habla por cada cuadra. Una cerca o un color del frente es su tema más a menudo que un backsplash. Dejamos esa carta fuera del pedido de gabinetes a menos que el papel de verdad llegue adentro.`,
        `Al sur de Clay Road, Bear Creek y la reserva de Addicks se sientan más abajo que estas calles de ladrillo. Los lagos y los cinturones verdes del barrio guardan la lluvia después de una tormenta fuerte. No cada calle ha visto agua de tormenta. Los árboles a lo largo de los cinturones verdes tiran ramas, lo que importa más a un techo que a un plano de gabinetes, pero la umbría y la arcilla igual afectan cómo se seca una losa antes de que baje un piso. Preguntamos qué ha visto su casa, y nos negamos a leer un lago como mapa de inundación de su cocina.`,
        `La humedad del verano hincha estas puertas y las saca de línea. Una losa convencional dispareja puede fracturar el azulejo o imprimirse en el piso, y sigue sin haber un cable que buscar. Muchas calles tienen una asociación para el exterior, así que una ventana de cocina que la calle ve, o la entrada cortada en el mismo muro, puede necesitar su mirada, y consultamos antes de comprarla. Redibujar los cuartos se presenta como remodelación y los dibujos reciben una revisión. La Porte y Morgan's Point son ciudades de Harris en el lado oriental de la Highway 146 para las reglas de viento. Una abertura exterior entre la Highway 6 y Barker Cypress queda fuera de esa zona. Se mide el cuarto separado, se decide si sigue cerrado, se siente la losa y luego se demuele.`,
      ],
      notes: [
        {
          title: `No hay cable que buscar`,
          body: `Esto es concreto reforzado ordinario, no una losa de cables. No gastamos la visita cazando tendones que no están. Sí la gastamos en planitud, porque la edad del vaciado igual aparece bajo cajas nuevas.`,
        },
        {
          title: `El family room sigue aparte`,
          body: `Muchas de estas cocinas se construyeron con una pared o una puerta hacia el family room. Conservar esa separación es un plano real. Quitarla es un alcance aparte, y la separación es el instante en que cambia cómo se organizan los cuartos. Escogemos uno con usted antes de cursar los pedidos.`,
        },
        {
          title: `La lluvia del cinturón verde no es un mapa`,
          body: `Los lagos y los cinturones verdes guardan la lluvia ordinaria. Eso no significa que cada calle haya recibido agua de tormenta. Los árboles de esos cinturones son un tema de sombra y de ramas. La historia de su cuarto de cocinar es lo que anotamos.`,
        },
      ],
      faqs: [
        {
          q: `¿Hay que localizar cables antes de que se mueva un fregadero en estas casas de ladrillo?`,
          a: `No. La losa es concreto convencional, no cable de postensado, así que no hay cable que localizar. Mover el fregadero igual significa cortar concreto, y el concreto tiene edad suficiente para estar disparejo. Esas cajas siguientes, y la superficie bajo los pies, van a dejar ver esa onda. Dejar el fregadero donde está evita el corte y aun así necesita un tramo plano para las cajas. Decidimos qué trabajo quiere usted antes de vaciar por completo el cuarto.`,
        },
        {
          q: `¿Qué empuja un cuarto de cocinar de Copperfield a un permiso de Houston?`,
          a: `No un tramo de gabinetes, una superficie de cubierta, loseta de cerámica o alfombra por sí solos. Eso puede quedarse en trabajo de acabado. Cambiar la grifería y el desagüe lo cruza. Cambiar el aparato eléctrico lo cruza. También lo cruza un arreglo nuevo de cuartos si se mueven paredes. La ciudad es Houston. Un comunicado de la asociación sobre el exterior no contesta el permiso, y por lo general no gobierna la cocina de adentro.`,
        },
        {
          q: `¿Los lagos y el reservorio al sur de Clay pusieron agua en cada calle?`,
          a: `No. Ese corredor del arroyo y la reserva quedan al sur de Clay Road. Muchas calles de aquí arriba no han visto agua de tormenta. Los lagos y los cinturones verdes guardan la lluvia, y eso no es la misma frase que agua dentro de su cocina. Preguntamos por esta dirección. La sombra de los árboles del cinturón verde y un goteo lento debajo del lavabo quedan separados de esa reserva.`,
        },
        {
          q: `¿Por qué tantas de estas cocinas siguen cerradas respecto del family room?`,
          a: `Se construyeron así al cierre de los setenta y en el curso de los ochenta, y bastantes arreglos cambiaron una superficie y dejaron la pared. Usted puede conservar el cuarto separado y rehacerlo por dentro. Puede abrirlo, y entonces el dibujo incluye la estructura y el camino de permiso que un cambio de puerta no incluye. Medimos el cuarto cerrado que usted tiene antes de suponer que quiere que desaparezca. Reserve esa visita por el ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Las calles de ladrillo de aquí son terreno del condado Harris, y Houston es la ciudad alrededor.` },
        { label: `Casas`, value: `Casas de ladrillo de un piso y de dos, de finales de los setenta y de los ochenta, sobre losas de concreto convencional.` },
        { label: `Clima`, value: `Los lagos del barrio y los cinturones verdes guardan la lluvia. El agua de tormenta se ha saltado muchas calles. La reserva de Addicks queda al sur de Clay Road.` },
        { label: `Desde la oficina`, value: `Highway 6 en Clay Road mide ${miles} millas hacia el norte. El manejo más largo es Highway 6 norte, pasado la Interestatal 10, hasta Clay Road. Los registros de Clay Road consultan nuestra oficina en el oeste de Houston (77082) como punto de salida.` },
      ],
    },
  };
};

const kingwood: KitchenBuilder = (area: AreaProfile) => {
  const miles = areaMiles(area);
  const phone = site.phone.display;
  return {
    en: {
      lede: `Kingwood kitchen remodeling is a slab house under pines, dating across the seventies and on through the 2000s, in northeast Houston near Lake Houston. Two-story plans often hide a water heater or supply lines in the attic. We record the kitchen you actually use, and we keep attic moisture, shade, and river water as three different subjects.`,
      paragraphs: [
        `Kingwood is inside the City of Houston. The houses are slabs under a pine canopy, lower roofs and taller ones, raised from the late seventies onward through the 2000s. A later section and an earlier village do not share a cabinet layout just because both sit under pines. We draw the kitchen that is there: the run, the pantry, and whether the room already opens to the family side or still holds a partial wall. Clay under these lots moves with wet weeks and dry weeks. That movement is a reason to check flatness, not a slogan.`,
        `Low ground near the San Jacinto River and Lake Houston has gone under in tropical storms already on record. Higher pads in the same community did not all take that water. We ask which pad you are on. We will not describe every section as if it shared one waterline. A kitchen that never saw river water is a remodel. A kitchen reached by river water is a different starting point, and we do not blend those histories to make the scope sound larger.`,
        `Associations typically review roof color, paint, and fences. Cooking space indoors is rarely that review. You can usually choose cabinet doors without that packet, and you still may need the city's permit if the plan or the fixtures change. We ask what your association actually signs so a fence rule is not mistaken for a ban on a backsplash. The two reviews are written on different paper.`,
        `Two-story plans often put a water heater or supply lines in the attic. A stain on a ceiling can be smaller than the wet insulation above it. That attic problem is not the same thing as river water, and it is not the same thing as Gulf humidity next to the range. Humidity swells cabinet doors, which is why the boxes are specified for a long summer. An attic supply leak is a drying question before any new ceiling or cabinet goes back. We separate them on purpose.`,
        `Clay and shade under the pines hold moisture. A floor goes down only after the slab is dry. We do not cover a damp pad because the boxes arrived. Wood and other finishes need the concrete honestly dry, and shade makes that slower than a full-sun lot. The visit includes a moisture look where the new floor will live, especially if a leak or a wet season just ended. New cabinets also need a flat plane, because an old slab will telegraph through the doors.`,
        `Seabrook and Shoreacres lie eastward from Highway 146. Harris windstorm rules are what they fall under. A pane under the pines is outside those rules. A slab ridge can split tile or show in the floor. A road-facing kitchen window or door may need the association's question, and we ask. Lake flooding is a lot question, not that strip.`,
        `Changing how these rooms connect is handled as a residential remodel under plan review. A flood reviewer can be folded into that packet if the scope calls for it, and someone checking structure can be folded in on the same terms. A finish refresh that leaves walls untouched and fixtures unmoved is another filing. We state the difference before orders are placed.`,
      ],
      notes: [
        {
          title: `Attic line, not the river`,
          body: `A water heater or a supply line in the attic can wet a ceiling without any help from the lake. We find that source before we rebuild the cook room below it. River history, if you have it, stays a separate note.`,
        },
        {
          title: `Dry slab, then floor`,
          body: `Shade and clay hold moisture. The floor waits until the slab is dry. Cabinets wait on a flat plane. Covering a damp pad to keep a delivery date is how a new floor fails.`,
        },
        {
          title: `Roof, paint, fences`,
          body: `Those are the items associations here typically review. The kitchen inside is rarely on that list. A city permit, when the room arrangement or a fixture changes, is not the association packet.`,
        },
      ],
      faqs: [
        {
          q: `Did the river and the lake reach every pad under the pines?`,
          a: `No. Lower land beside the San Jacinto River and Lake Houston has flooded in past tropical storms. Higher pads did not all take that water. Your lot is the question we need. An attic leak from a water heater can stain a ceiling on a pad that never saw the river. Humidity in the cook room is a third issue. We do not merge the three into one story.`,
        },
        {
          q: `What kind of remodel here goes through plan review?`,
          a: `One that changes how the rooms connect. Houston files that as a residential remodel. The submittal goes through plan review. A flood reviewer may be added, and a structural reviewer may be added, if the scope calls for those eyes. New doors on the same boxes, or a counter on that same outline while fixtures stay put, are not that path. We say which drawing you are buying before the pines watch a dumpster arrive.`,
        },
        {
          q: `Will the association approve cabinet colors?`,
          a: `Usually that packet is roof color, paint, and fences. Cooking space indoors is rarely the review. We still ask, because a section can have a quirk, and we would rather read it than discover it after boxes are built. The city's permit is separate. It shows up for a plan change or a fixture change, not because you picked a door style the street cannot see.`,
        },
        {
          q: `Why can a floor wait even after the cabinets are chosen?`,
          a: `Because clay and shade hold moisture, and a floor goes down only after the slab is dry. An attic supply line or a water heater can be the reason the pad is damp. River water can be the reason on a low lot. Neither is cured by unrolling a floor on a wet Tuesday. We check, we dry what needs drying, and then we install. If an attic tank is in the house, mention it when you ring ${phone}.`,
        },
      ],
      facts: [
        { label: `County`, value: `These pine sections are Harris County land on the northeast side, inside Houston.` },
        { label: `Houses`, value: `Pines shade slab houses built from the seventies through the 2000s.` },
        { label: `Weather`, value: `River and lake low ground went under in tropical storms already recorded. Pads set higher did not all receive that water.` },
        { label: `From the office`, value: `Kingwood Town Center lies ${miles} miles northeast by Interstate 69 north. Pine-belt schedules reach our office in west Houston (77082) in advance of that haul.` },
      ],
    },
    es: {
      lede: `En Kingwood remodelamos una casa de losa bajo pinos, que va de los setenta y sigue por los años 2000, en el noreste de Houston cerca de Lake Houston. Los planos de dos pisos a menudo esconden un calentador de agua o líneas de alimentación en el ático. Registramos la cocina que usted usa de verdad, y mantenemos la humedad del ático, la sombra y el agua del río como tres temas distintos.`,
      paragraphs: [
        `Kingwood está dentro de la Ciudad de Houston. Las casas son losas bajo un dosel de pinos, de planta única y de dos plantas, levantadas desde el tramo final de los setenta y durante los años 2000. Una sección posterior y un barrio anterior no comparten un plano de gabinetes solo porque los dos se sientan bajo pinos. Dibujamos la cocina que está: el tramo, la despensa, y si el cuarto ya abre hacia el lado familiar o todavía guarda una pared parcial. La arcilla bajo estos lotes se mueve con semanas mojadas y semanas secas. Ese movimiento es una razón para revisar la planitud, no un lema.`,
        `El terreno bajo cerca del río San Jacinto y de Lake Houston se ha ido bajo el agua en temporales tropicales que ya figuran en el archivo. Los pads en terreno alto, dentro de la misma comunidad, no todos recibieron esa agua. Preguntamos en qué pad está usted. No vamos a describir cada sección como si compartiera una misma marca de agua. Una cocina que nunca vio agua del río es una remodelación. Una cocina alcanzada por el agua del río es un punto de partida distinto, y no mezclamos esas historias para que el alcance suene más grande.`,
        `Las asociaciones por lo general revisan el color del techo, la pintura y las cercas. El espacio de cocinar por dentro rara vez es esa revisión. Usted por lo general puede escoger las hojas de gabinete sin ese paquete, y aun así puede necesitar el permiso municipal si cambian el plano o los aparatos. Preguntamos qué papel suscribe en serio su asociación para que una regla de cerca no se confunda con una prohibición del backsplash. Las dos revisiones se escriben en papeles distintos.`,
        `Los planos de dos pisos a menudo ponen un calentador de agua o líneas de alimentación en el ático. Una mancha en el plafón puede ser más chica que el aislamiento mojado encima. Ese problema del ático no es lo mismo que el agua del río, y no es lo mismo que la humedad del Golfo junto a la estufa. La humedad es la razón de especificar las cajas de gabinete para un verano largo. Una fuga de alimentación en el ático es una pregunta de secado antes de que vuelva un plafón nuevo o un gabinete. Los separamos a propósito.`,
        `La arcilla y la sombra bajo los pinos guardan humedad. Un piso baja solo después de que la losa está seca. No cubrimos un pad húmedo porque las cajas llegaron. La madera y otros acabados necesitan el concreto honradamente seco, y la sombra hace eso más lento que en un lote a pleno sol. La visita incluye una mirada de humedad donde va a vivir el piso nuevo, sobre todo si acaba de terminar una fuga o una temporada mojada. Los gabinetes nuevos también necesitan un plano parejo, porque una losa vieja se va a copiar a través de las puertas.`,
        `Seabrook y Shoreacres quedan hacia el oriente, contados desde la Highway 146. Las reglas de viento de Harris son las que les corresponden. Un vidrio bajo los pinos está fuera de esas reglas. Una cresta de la losa puede partir el azulejo o mostrarse en el piso. Una ventana o puerta de cocina de cara al camino puede necesitar la pregunta de la asociación, y preguntamos. La inundación del lago es una pregunta del lote, no esa franja.`,
        `Cambiar cómo se conectan estos cuartos se maneja como una remodelación residencial bajo revisión de planos. Quien revisa inundación puede plegarse a ese paquete si el alcance lo pide, y alguien que revisa la estructura puede plegarse en los mismos términos. Un refresco de acabado que deja las paredes intactas y los aparatos sin mover es otro trámite. Declaramos la diferencia antes de que salgan los pedidos.`,
      ],
      notes: [
        {
          title: `Línea del ático, no el río`,
          body: `Un calentador de agua o una línea de alimentación en el ático puede mojar un plafón sin ayuda del lago. Encontramos esa fuente antes de reconstruir el cuarto de cocinar de abajo. La historia del río, si usted la tiene, se queda en una nota aparte.`,
        },
        {
          title: `Losa seca, y después el piso`,
          body: `La sombra y la arcilla guardan humedad. El piso espera hasta que la losa está seca. Los gabinetes esperan un plano parejo. Cubrir un pad húmedo para cumplir una fecha de entrega es como falla un piso nuevo.`,
        },
        {
          title: `Techo, pintura, cercas`,
          body: `Esos son los artículos que las asociaciones de aquí por lo general revisan. La cocina de adentro rara vez está en esa lista. Un permiso municipal, cuando cambia el arreglo de los cuartos o un aparato, no es el paquete de la asociación.`,
        },
      ],
      faqs: [
        {
          q: `¿El río y el lago llegaron a cada pad bajo los pinos?`,
          a: `No. La tierra más baja junto al río San Jacinto y a Lake Houston se ha inundado en temporales tropicales de años anteriores. No todos los pads en altura recibieron esa agua. Su lote es la pregunta que necesitamos. Una fuga de ático desde un calentador de agua puede manchar un plafón en un pad que nunca vio el río. La humedad junto a la estufa es un tercer asunto. No juntamos los tres en una sola historia.`,
        },
        {
          q: `¿Qué clase de remodelación aquí pasa por revisión de planos?`,
          a: `Una que cambia cómo se conectan los cuartos. Houston la archiva como remodelación residencial. El paquete pasa por revisión de planos. Puede sumarse un revisor de inundación, y puede sumarse un revisor de estructura, si el alcance pide esos ojos. Puertas nuevas en las mismas cajas, o una cubierta sobre ese mismo contorno mientras los aparatos se quedan, no son ese camino. Decimos qué dibujo está usted comprando antes de que los pinos vean llegar un contenedor.`,
        },
        {
          q: `¿La asociación va a aprobar los colores de los gabinetes?`,
          a: `Por lo general ese paquete es color de techo, pintura y cercas. El espacio de cocinar por dentro rara vez es la revisión. Igual preguntamos, porque una sección puede tener una rareza, y preferimos leerla a descubrirla después de que las cajas estén hechas. El permiso municipal va aparte. Aparece por un cambio de plano o un cambio de aparato, no porque usted escogió un estilo de puerta que la calle no puede ver.`,
        },
        {
          q: `¿Por qué un piso puede esperar aunque los gabinetes ya estén escogidos?`,
          a: `Porque la arcilla y la sombra guardan humedad, y un piso baja solo después de que la losa está seca. Una línea de alimentación del ático o un calentador de agua pueden ser la razón de que el pad esté húmedo. El agua del río puede ser la razón en un lote bajo. Ninguna de las dos se cura desenrollando un piso un martes mojado. Revisamos, secamos lo que hay que secar y después instalamos. Si hay un tanque en el ático, menciónelo cuando telefonee al ${phone}.`,
        },
      ],
      facts: [
        { label: `Condado`, value: `Estas secciones de pinos son terreno del condado de Harris en el lado noreste, dentro de Houston.` },
        { label: `Casas`, value: `Los pinos dan sombra a casas de losa construidas de los setenta hasta los años 2000, tanto de planta baja como de dos niveles.` },
        { label: `Clima`, value: `El terreno bajo del río y del lago se fue bajo el agua en tormentas tropicales ya registradas. No todos los pads en altura recibieron esa agua.` },
        { label: `Desde la oficina`, value: `Kingwood Town Center queda a ${miles} millas al noreste por la Interestatal 69 norte. Los calendarios del cinturón de pinos arriban a nuestra oficina en el oeste de Houston (77082) delante de ese trayecto.` },
      ],
    },
  };
};

export const group2: Record<string, KitchenBuilder> = {
  westchase,
  alief,
  'energy-corridor': energyCorridor,
  memorial,
  'spring-branch': springBranch,
  'galleria-area': galleriaArea,
  'bear-creek': bearCreek,
  copperfield,
  kingwood,
};

type CityCoverage = {
  included: readonly number[];
  skipped: readonly { item: number; why: string }[];
};

function cityCoverage(whyJob: string): CityCoverage {
  return {
    included: [1, 2, 3, 4, 5, 7],
    skipped: [
      { item: 6, why: 'No supplier brands or stores.' },
      { item: 8, why: whyJob },
      { item: 9, why: 'No photos.' },
    ],
  };
}

export const coverage2: Record<string, CityCoverage> = {
  westchase: cityCoverage('No dated kitchen remodel for Westchase is in the repo. Katy flooring and Crosby are not used.'),
  alief: cityCoverage('No dated kitchen remodel for Alief is in the repo. Katy flooring and Crosby are not used.'),
  'energy-corridor': cityCoverage('No dated kitchen remodel for the Energy Corridor is in the repo. Katy flooring and Crosby are not used.'),
  memorial: cityCoverage('No dated kitchen remodel for Memorial is in the repo. Katy flooring and Crosby are not used.'),
  'spring-branch': cityCoverage('No dated kitchen remodel for Spring Branch is in the repo. Katy flooring and Crosby are not used.'),
  'galleria-area': cityCoverage('No dated kitchen remodel for the Galleria Area is in the repo. Katy flooring and Crosby are not used.'),
  'bear-creek': cityCoverage('No dated kitchen remodel for Bear Creek is in the repo. Katy flooring and Crosby are not used.'),
  copperfield: cityCoverage('No dated kitchen remodel for Copperfield is in the repo. Katy flooring and Crosby are not used.'),
  kingwood: cityCoverage('No dated kitchen remodel for Kingwood is in the repo. Katy flooring and Crosby are not used.'),
};
