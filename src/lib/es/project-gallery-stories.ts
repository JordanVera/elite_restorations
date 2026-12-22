import { assertCopyAllowed } from "@/lib/copy-guards";
import { spanishImageText } from "@/lib/es/image-text";
import { getProject } from "@/lib/projects";
import type { GalleryStory } from "@/lib/project-gallery-stories";
import { thinProjectGallerySlugs } from "@/lib/project-gallery-stories";

const collectionPlace =
  "Esta página es una colección de fotografías terminadas del área de Houston, no una sola dirección registrada. Las notas del proyecto no nombran un solo barrio, un fraccionamiento ni el año en que se construyó la casa. Elite Restorations sale de nuestra oficina en el oeste de Houston y es una empresa familiar que sirve a Houston desde 1993. La visita sigue empezando por la casa que está enfrente: losa o pilotes, los cuartos que siguen en uso, y la humedad del Golfo, que no deja secar los materiales como en un clima seco.";

const stories: Record<string, Omit<GalleryStory, "slug" | "captions">> = {
  "coffered-ceilings-marble-islands": {
    place: collectionPlace,
    scope:
      "El alcance de estas cocinas es el plafón, la isla y la línea de gabinetes, no un ala nueva en la casa. Las retículas artesonadas, las islas de mármol, el backsplash de placa y la cornisa de los gabinetes a medida son el trabajo que se ve. La luz empotrada va en el artesonado para que el plafón sea un plano terminado. Los cuartos son para cocinar: luz en capas, una isla amplia y guardado que llega limpio al plafón. No agregamos cuartos ni vaciamos una losa nueva para este tipo de cocina. El cambio interior se queda en la huella que ya existe, y un muro solo se abre cuando sabemos si carga el techo.",
    materials:
      "El mármol de la isla y del backsplash se plantilla después de poner las cajas, porque un muro fuera de escuadra se nota en el canto. El artesonado es carpintería: trazo, refuerzo y pintura que esconde las juntas. La cornisa y las cajas se ajustan a la altura real del plafón. Los colgantes y la araña se colocan cuando la isla ya tiene lugar, para que la luz caiga en la superficie de trabajo. La humedad importa en la moldura pintada y en la piedra junto al fregadero. Hablamos del sellado y de la limpieza diaria antes de pedir la placa.",
    process:
      "Una cocina así empieza con una visita: medir el cuarto, el camino del fregadero a la estufa y la altura del piso en el cuarto de al lado. Los gabinetes se piden después de esa lista. El plafón y las cajas van antes de plantillar la piedra. Cubiertas, backsplash y luz siguen. El cierre es un recorrido de la cocina terminada. Estas fotografías no registran una fecha de inicio ni de fin, así que esta página no inventa un número de días. Llame al (713) 909-0034 para pedir un estimado de la cocina que usted tiene.",
  },
  "timber-and-lantern-light": {
    place: collectionPlace,
    scope:
      "Estas cocinas usan la madera como hilo: plafones con vigas, islas de madera, campanas de madera y colgantes de linterna. El alcance es moldura interior y el cuarto donde se cocina, no una ampliación. Un plafón con vigas cambia el cuarto sin mover los muros de afuera. Una campana de madera y una isla con listones son carpintería de acabado que tiene que alinearse con los gabinetes y la piedra. Los colgantes de linterna y el acento dorado van en el mismo plan, después de ubicar la isla y la campana.",
    materials:
      "La madera en una cocina de Houston tiene que vivir con humedad. Vigas, campanas e islas se acaban para poder limpiarlas, y la especie y el tinte se eligen contra los gabinetes. El frente de listones es un corte repetido; si no queda parejo, la isla se ve sin terminar desde el banco. Los faroles necesitan una caja en el plafón que caiga en una viga o en un artesonado. La piedra detrás de la estufa se plantilla después de colgar la campana. El metal de herrajes y colgantes se elige junto, para que el latón o el negro no peleen con la madera.",
    process:
      "La visita anota la altura del plafón, las vigas si ya existen, y si la campana puede salir al exterior. Siguen los dibujos de moldura. Las vigas o el plafón de duela van antes de la campana y los colgantes. Gabinetes e isla se colocan, y después la piedra. El recorrido revisa la campana, la luz sobre la isla y las juntas de la madera. Estas fotos no son un solo trabajo con fechas publicadas, así que no se afirma una duración. Llame al (713) 909-0034, de lunes a sábado, de 8:00 a. m. a 6:00 p. m. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "vaulted-rooms-waterfall-islands": {
    place: collectionPlace,
    scope:
      "Estos cuartos son planos abiertos bajo plafones altos, anclados por islas de borde en cascada, donde el material de la cubierta baja por los costados hasta el piso. El alcance es el volumen de cocina que ya existe: plafón, isla, colgantes y los acabados que retoman latón, negro y vidrio. Un cuarto alto enseña cada junta, así que la isla y la luz se planean juntas. Los colgantes de cúpula, globo y vidrio marcan la isla. Es remodelación interior en la huella actual. No subimos un techo ni agregamos un cuarto para crear el plafón alto.",
    materials:
      "El borde en cascada es un detalle de piedra o cuarzo: la tapa y los dos extremos se cortan para que el dibujo dé la vuelta. Ese corte se plantilla cuando el mueble de la isla ya está a nivel. En un cuarto alto, la caída del colgante se mide desde el plafón terminado. Latón, negro y vidrio pueden compartir el cuarto si la llave y las jaladeras coinciden con al menos uno de esos metales. El piso que llega a la isla tiene que estar plano, porque el panel en cascada enseña un hueco si la losa está dispareja.",
    process:
      "Empezamos de pie en el cuarto, mirando el plafón, las vigas si las hay, y dónde puede ir la isla sin tapar el paso. Se arma o se coloca el mueble, y después se plantilla la tapa. Los colgantes se cuelgan cuando la isla ya tiene lugar. El recorrido mira las esquinas en cascada, la altura de la luz y el piso. Estas fotos son una colección, no un trabajo con mes de inicio y de fin. Llame al (713) 909-0034 para pedir un estimado. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "hoods-ranges-and-cooking-walls": {
    place: collectionPlace,
    scope:
      "La pared donde se cocina es lo primero que se nota: una campana a medida, una tarja honda de granja y gabinetes azul marino o bajos oscuros. El alcance es esa pared y la isla que la enfrenta, con cubiertas de cuarzo, una llave de cuello de ganso y persianas tejidas donde las fotos las muestran. El color del gabinete tiene que aguantar grasa y humedad. Una tarja de granja cambia el gabinete de abajo y el alcance de la llave. El trabajo se queda en la cocina que ya existe. No agregamos un comedor ni vaciamos concreto nuevo para agrandar la pared.",
    materials:
      "Una campana a medida es carpintería y un camino de extracción. Tiene que alinearse con la estufa y con el backsplash, sea chevrón, subway o piedra. El cuarzo de la isla se plantilla con las cajas puestas, y el corte de la tarja va en esa plantilla. La llave de cuello de ganso necesita holgura. Los gabinetes oscuros muestran polvo y agua, así que el acabado se elige para limpiar. Las persianas se miden con la moldura ya puesta. El emboquillado y el sellador en la tarja y la estufa son parte de la pared de cocinar.",
    process:
      "La visita mide la estufa, el camino de la campana hacia afuera y el muro de la tarja. Gabinetes y campana se piden de esa lista. Se cuelga la campana, se pone el backsplash y después las cubiertas. La llave y las persianas van después de la piedra. El recorrido abre el agua en la tarja y revisa la campana. Estas fotos no publican una fecha de un solo trabajo, así que no se inventa un plazo en días. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "marble-showers-and-patterned-floors": {
    place: collectionPlace,
    scope:
      "Estos baños son duchas y tinas hechas para convivir con el agua: mármol, piedritas, espiga y loseta de gran formato, con nichos, regadera de mano, chorros, vidrio sin marco, bloques de vidrio y tinas independientes o negro mate. El alcance es el cuarto mojado dentro del baño que ya existe. Los pisos de patrón y de hexágono marcan el paso, y el vidrio deja el cuarto abierto. La impermeabilización va en muros y charola antes de la loseta. La loseta y el vidrio no impermeabilizan. En una losa de Houston el drenaje se queda, salvo que la visita muestre que hay que moverlo. No agregamos un baño a la casa.",
    materials:
      "La loseta grande con aspecto de mármol deja menos juntas en el muro. Un piso de piedritas o hexágono tiene muchas juntas, así que el trazo y la coladera se planean juntos. Los nichos se arman dentro de la capa impermeable, no se cortan después. El vidrio sin marco se mide con la loseta puesta. Una tina independiente pide un piso plano y una llave que la alcance. El metal dorado o negro mate se elige con el vidrio y la loseta. En la humedad de Houston, un extractor que sale de la casa importa tanto como la loseta.",
    process:
      "La visita mira la charola, la válvula, el drenaje y el giro de la puerta. La demolición abre los muros mojados. Siguen impermeabilización, charola y nichos. Luego loseta, vidrio y llaves. El recorrido abre la ducha y revisa el sardinel y el vidrio. Estas fotos son cuartos terminados de más de un baño y no registran una fecha de inicio, así que no se inventa una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "vanities-gold-and-glass": {
    place: collectionPlace,
    scope:
      "El tocador es lo primero que se ve: tocadores dobles en blanco, azul marino, taupe y madera clara, con espejos ovalados, de arco y con filete dorado. Cubiertas de mármol, pisos de mosaico y herrajes dorados o negro mate le dan carácter a cada cuarto. El alcance es el muro del tocador, la cubierta, los espejos y el piso que llega a ellos, dentro del baño que ya existe. Un gabinete de lino o un plafón de vigas, donde las fotos lo muestran, es parte del mismo cuarto. No agregamos un vestidor a la casa para alargar el tocador.",
    materials:
      "Un tocador doble tiene que caber en el muro, en el giro de la puerta y en la plomería que ya está. El mármol o la piedra se plantillan con el mueble puesto y a nivel. Los espejos se cuelgan cuando las luces ya tienen lugar. El piso de mosaico o mármol pide una base plana y una transición en la puerta. Las jaladeras doradas o negro mate muestran agua; el acabado se elige para un cuarto mojado. El gabinete pintado necesita un acabado que se pueda limpiar. La humedad de Houston es razón para sellar cantos y dejar el tocador fuera del agua del piso.",
    process:
      "La visita mide el muro del tocador, las válvulas y la altura del piso en la puerta. Se coloca el mueble, se plantilla la cubierta, y después van espejos y luces. El recorrido abre cada cajón y abre las dos llaves. Estas fotos son una colección, no un trabajo con fecha, así que no se afirma un número de días. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "charcoal-cream-and-wallpaper-baths": {
    place: collectionPlace,
    scope:
      "Estos medios baños y baños principales tienen un punto de vista claro: muros carbón, duchas de loseta con patrón, tocadores crema y cuartos con papel tapiz. El alcance es pintura o papel, el tocador y la loseta de la ducha, dentro de un cuarto chico que ya existe. Un medio baño puede cargar un muro de acento porque el cuarto es chico y hay pocas piezas. Una ducha con patrón junto a muros carbón pide que la junta y el metal coincidan. El papel tapiz en un baño tiene que vivir con humedad. Este trabajo no agrega un medio baño a la casa.",
    materials:
      "La pintura carbón enseña marcas de rodillo y salpicaduras, así que la preparación del muro y el brillo importan. La loseta con patrón se traza desde el centro del muro mojado. El papel en un baño de Houston pide un muro seco y un producto para cuarto húmedo; no se pone papel sobre un muro mojado. El tocador crema o de madera se coloca a nivel antes de la cubierta. El vidrio se mide después de la loseta. El extractor sigue teniendo que salir de la casa.",
    process:
      "La visita mira el tocador, el muro mojado y si el cuarto es medio baño o baño completo. Los muros se reparan y se secan antes de pintura o papel. La ducha se impermeabiliza y después se loseta. Siguen el tocador y el vidrio. El recorrido revisa el muro de acento, la ducha y el extractor. Estas fotos no registran un barrio ni una fecha de fin, así que no se inventa una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "floors-that-hold-the-room": {
    place: collectionPlace,
    scope:
      "Estos pisos son de madera, de aspecto de madera y de loseta, en acabados oscuros, claros y con patrón: pasillos, entradas, descansos de escalera y cuartos abiertos. El alcance es el plano del piso y las transiciones, incluida la loseta que sigue hacia la ducha. Tablón ancho, chevrón, madera, loseta con aspecto de piedra y loseta con patrón piden bases distintas. Escaleras y descansos son parte del piso cuando las fotos muestran huellas del mismo material. Una losa de Houston que no está plana se nota en loseta grande o en duela rígida. Este trabajo cambia pisos dentro de la casa. No agrega metros.",
    materials:
      "La madera y la duela con aspecto de madera piden una base seca y plana. En una losa se revisan humedad y lomos antes de pedir el piso. El chevrón es un trazo centrado para que el patrón llegue parejo a los muros. La loseta pide adhesivo, junta y juntas de movimiento. El piso de la ducha se impermeabiliza. Las transiciones en las puertas evitan que el piso nuevo roce una puerta. La humedad de Houston es razón para aclimatar madera y dejar los cuartos mojados en loseta.",
    process:
      "La visita mide los cuartos, el giro de las puertas y la losa o el contrapiso. La preparación va antes del piso de acabado. Si las escaleras entran, se planean con el piso. El recorrido revisa transiciones y la última puerta. Estas fotos no tienen una fecha de un solo trabajo. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "hearths-in-stone-and-marble": {
    place: collectionPlace,
    scope:
      "La chimenea es el ancla del cuarto: mármol a doble altura, muros de loseta lineal, marcos en espiga, chimeneas de piedra en la sala y algunos muros con repisas iluminadas. El alcance es el marco, la repisa y el muro alrededor de la caja que ya existe, dentro de la sala, la recámara o el gran salón. Una caja lineal en un muro alto de mármol es otro trazo que un marco en espiga con repisa blanca. Las repisas con luz son carpintería junto a la loseta. No agregamos un tiro ni un cuarto nuevo para crear el muro de la chimenea.",
    materials:
      "La loseta o la piedra junto a la caja se elige para el calor, aunque el fuego se use poco. Mármol, espiga y piedra apilada piden un muro plano y un trazo centrado en la abertura. La repisa es carpintería a la escala del cuarto. Las repisas con luz necesitan refuerzo y un camino de cable antes del acabado. El color de la junta cambia cómo se lee la espiga desde el sofá. Aquí importa más el calor y las grietas viejas del muro que la humedad; esas grietas se ven antes de cubrir.",
    process:
      "La visita mira la caja, el hogar y el muro. El trazo se dibuja con la repisa para que la escala quepa en el cuarto. Va la loseta o la piedra, y después la repisa y los entrepaños. El recorrido revisa la abertura, las juntas y el nivel de la repisa. Estas fotos son una colección, no un trabajo con fecha, así que no se inventa una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "tile-as-detail": {
    place: collectionPlace,
    scope:
      "Estos backsplash cargan un patrón que se lee desde la puerta: chevrón, espiga, geometría y cerámica más elaborada, detrás de la estufa y sobre la cubierta, con detalles como una llave dorada o una llave de llenado. El alcance es el muro entre la cubierta y los gabinetes altos o la campana, dentro de la cocina que ya existe. El patrón se centra en la estufa, la campana o la ventana que de verdad se ve. Un muro corto enseña cada corte. Este trabajo no pide un plano nuevo de cocina, salvo que la visita muestre que el muro tiene que cambiar.",
    materials:
      "Chevrón y espiga son trazos: el eje se marca antes del mortero. La loseta geométrica y la arabesca piden el mismo cuidado en los contactos, que tienen que caer dentro del patrón. La loseta de mármol junto a una cubierta de piedra se elige para que las dos piedras no peleen. La llave dorada o la de llenado se ubica antes de la loseta. La junta se elige para una cocina que se limpia todos los días. La cubierta se protege si se queda. La humedad de Houston es razón para dejar el muro seco y el sellador de la cubierta limpio.",
    process:
      "La visita mide el muro, los contactos y el canto de la cubierta. La loseta vieja sale si el muro está sano. Se centra el patrón, se coloca y se emboquilla. La llave se termina después de la loseta. El recorrido mira el eje, los cortes y el sellador. Estas fotos no tienen una fecha de un solo trabajo, así que no se afirma una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "stairs-beams-and-millwork": {
    place: collectionPlace,
    scope:
      "Esta carpintería se nota al pasarle la mano: moldura geométrica a lo largo de una escalera, huellas oscuras contra el panel y vigas a la vista sobre un plano abierto. El alcance es moldura interior en el muro de la escalera, las huellas y las vigas del plafón, dentro de la casa que ya existe. Un panel geométrico tiene que seguir la pendiente de la escalera. Las huellas oscuras contra panel blanco hacen visible cada junta. Las vigas sobre una cocina abierta y una chimenea de piedra cambian el plafón sin mover muros de afuera. No agregamos una torre de escalera ni un piso nuevo.",
    materials:
      "Las huellas se eligen por el desgaste y por el acabado del piso que encuentran. El panel se traza para que la geometría siga pareja al subir. Las vigas se dimensionan y se acaban para el cuarto; no son un adorno pegado al drywall sin refuerzo. La pintura o el tinte en Houston tiene que vivir con humedad y con las manos en el barandal. Los tornillos se hunden y se tapan para que el panel se lea como un solo plano. Si se abre un muro para dejar estructura a la vista, primero sabemos si ese muro carga.",
    process:
      "La visita mide la escalera, el perfil de la moldura y el plafón. La moldura se corta a esas medidas. Van paneles y huellas, y después las vigas si entran en el alcance. El recorrido se hace con la mano en el barandal y la vista en las vigas. Estas tres fotos son una colección, no un trabajo con fecha, así que no se inventa una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "roofs-read-from-above": {
    place:
      "Estas fotos de techo son una colección de casas del área de Houston con ladrillo, piedra y siding, no una sola dirección registrada. Las notas no nombran un solo barrio ni el año de cada casa. Un cambio de techo completo terminado en 2025, en una casa de piedra de dos pisos en Katy, Texas, está documentado en la página de ese proyecto. Elite Restorations sale de nuestra oficina en el oeste de Houston y es una empresa familiar desde 1993. El trabajo de techo empieza en el techo, cuando es seguro caminarlo, porque la vista desde la calle no enseña cada pendiente, valle o tabla blanda.",
    scope:
      "El alcance de esta galería es el techo: la capa bajo la teja, la teja terminada y el detalle del hastial en exteriores de ladrillo, piedra y siding. Una foto muestra una casa de ladrillo con las tejas viejas retiradas y la capa de abajo en instalación. Otras muestran techos terminados de varios hastiales, buhardillas, ventilas de ático y un techo sobre una alberca. Las tejas faltantes o gastadas son primero un problema de techo. El siding aparece donde el techo encuentra el muro. Es reparación o reemplazo del techo que está. No es un piso nuevo en la casa.",
    materials:
      "La capa bajo la teja va después de quitar el techo viejo y de ver el entablado. Si hay tablas blandas, se hablan antes de cubrirlas. Tejas arquitectónicas, goterón, tapajuntas y ventilas son parte de un techo terminado. Una ventila de hastial y el tapajuntas en un muro o una chimenea gotean si se saltan. El color se elige contra ladrillo, piedra o siding, y contra cualquier revisión que pida la dirección. Granizo y viento en techos de Houston se juzgan en el techo, con fotos, no desde la banqueta. La lona es protección temporal si el techo está abierto; no es el techo nuevo.",
    process:
      "La visita camina el techo cuando es seguro, fotografía las pendientes y dice si una reparación aguanta o si el trabajo es un reemplazo. El retiro deja ver el entablado. Siguen la capa, los tapajuntas y las tejas. El recorrido es el techo terminado y la limpieza. Las fotos de la colección no comparten una fecha de inicio. El cambio de techo de la casa de piedra en Katy está registrado como terminado en 2025. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "storm-and-water-response": {
    place: collectionPlace,
    scope:
      "La primera llamada es para detener el daño. Estas fotos muestran lonas sujetas sobre techos completos y parciales para que el agua se quede afuera, y ventiladores secando un cuarto después de que el agua entró. El alcance es protección de emergencia y secado, el trabajo práctico que va antes de cualquier reconstrucción. Una vista aérea de una lona azul en todo el techo es otro trabajo que una lona parcial con tramos descubiertos. Los ventiladores en un cuarto con la parte baja del muro abierta están secando la estructura. La reconstrucción de cocinas, baños y pisos viene cuando la estructura está seca. Esta página no describe una remodelación terminada.",
    materials:
      "La lona se sujeta para que el viento no la levante, y cubre la zona abierta y el camino que el agua tomaría hacia adentro. La cobertura parcial se usa cuando solo una parte del techo está abierta. Ventiladores y, cuando hace falta, deshumidificadores secan los cuartos mojados después de cortar el agua. El drywall bajo se abre cuando el agua subió por el muro, para que el hueco se seque. Fotografiamos las condiciones para el dueño y, cuando hay un reclamo, para la aseguradora. La aseguradora decide la cobertura y el pago. No somos ajustadores públicos. El trabajo de esta página es secado y reparación.",
    process:
      "El primer paso es que no entre más agua: lona en el techo, o cerrar una llave si el agua viene de adentro. Después se secan los cuartos, con el equipo donde viajó el agua. Se revisa la humedad antes de cerrar muros. La reconstrucción es otro alcance, escrito cuando la casa está seca. Estas fotos no registran una fecha de tormenta ni una duración de secado, así que no se inventa un número de días. Si el techo está abierto o la casa está mojada, llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "exteriors-renewed": {
    place: collectionPlace,
    scope:
      "Estos exteriores muestran tabla y listón de casa de campo, esquinas terminadas, detalle de soffit y de aplique, un deck trasero con puertas de vidrio, y una mejora tomada a mitad del trabajo con escaleras todavía en el muro. El alcance es el siding y la moldura de alrededor, en la casa que ya está. Tabla y listón sobre base de ladrillo es otro muro que una esquina terminada con detalle negro. Los faroles de la entrada son parte del mismo exterior cuando las fotos los muestran. Un porche de madera y puertas de vidrio quedan en el muro de siding. Es revestimiento y moldura de afuera. No es una ampliación.",
    materials:
      "La tabla y el listón son un trazo que tiene que quedar a plomo en esquinas y vanos. El tapajuntas en ventanas, puertas y el encuentro del techo con el muro saca el agua de la pared. Soffit y fascia cierran el alero. Los apliques necesitan caja y cable antes de cerrar el siding. Una base de ladrillo que se queda se tapa donde llega el siding nuevo. La pintura o el acabado de fábrica se elige para sol y humedad del Golfo. Las fotos a mitad del trabajo muestran el muro antes del último remate; la esquina terminada es la medida del recorrido.",
    process:
      "La visita mira el revestimiento, los vanos y los aleros. El siding viejo sale donde el alcance lo pide, y se ve el muro. Van siding, moldura y tapajuntas. Siguen los apliques y la última pintura. El recorrido revisa esquinas, vanos y el alero. Estas fotos no registran un barrio ni una fecha de fin, así que no se inventa una duración. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "blackhorse-ranch-cypress": {
    place:
      "Este trabajo es una casa en BlackHorse Ranch South, Cypress, TX 77433. Las notas registran el barrio, la ciudad y el código postal, y registran que el trabajo quedó terminado en octubre de 2026. No registran el año de construcción, así que esta página no inventa la época de la casa. Las fotos muestran los cuartos de la planta baja, la escalera y la cocina de esa casa. Elite Restorations terminó los pisos de abajo, las huellas y la cocina. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El piso viejo salió en toda la planta baja. Los cuartos quedaron preparados y contenidos, con ventiladores. Se vació compuesto autonivelante para emparejar la losa. El vinil de lujo con aspecto de madera quedó en el comedor y en la sala. La escalera recibió huellas nuevas en el mismo acabado. La cocina recibió gabinetes shaker, cubierta de cuarzo, backsplash y una tarja de acero empotrada. Las fotos de antes muestran los gabinetes retirados, una tarja gastada y un refrigerador junto a una cubierta desnuda. El alcance es ese piso, esa escalera y esa cocina, dentro de la casa que ya existe.",
    materials:
      "El compuesto autonivelante es preparación de losa, usado aquí porque la losa de abajo había que emparejarla antes del piso nuevo. El vinil de lujo con aspecto de madera es el acabado del comedor y de la sala, y las huellas coinciden para que la escalera no cambie de color en el descanso. Gabinetes shaker, cuarzo, backsplash y tarja de acero empotrada son los materiales de cocina que nombran las notas. Los ventiladores en las fotos de preparación son parte de contener y secar los cuartos con el piso abierto.",
    process:
      "La secuencia registrada es retiro del piso viejo de la planta baja, preparación y contención con ventiladores, compuesto autonivelante en la losa, vinil en comedor y sala, huellas a juego, y la cocina con gabinetes shaker, cuarzo, backsplash y tarja empotrada. El trabajo quedó terminado en octubre de 2026. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "katy-composite-deck": {
    place:
      "Este deck está en Katy, Texas. Las notas registran la ciudad y que el deck quedó terminado en octubre de 2024. No registran un fraccionamiento ni el año de la casa, así que esta página no inventa esos datos. Las fotos muestran una plataforma baja a lo largo de la parte de atrás, una tina de hidromasaje blanca en un extremo, piedra roja en la base, y árboles y una cerca negra en el patio. Elite Restorations construyó este deck nuevo de composite gris marrón. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El alcance es un deck nuevo de composite y una plataforma para tina de hidromasaje, no una remodelación del interior. El deck forma una plataforma baja a lo largo de la parte de atrás, con cenefa a juego, escalones integrados y una tina blanca en un extremo. Las fotos muestran la tina abierta y cerrada, la cenefa, los escalones y el largo del deck desde el patio. Hay piedra roja en la base. Es carpintería exterior en la casa que ya existe. No es una ampliación.",
    materials:
      "Las tablas son composite gris marrón, con cenefa a juego. El composite es aquí la superficie de paso y la plataforma de la tina. Los escalones integrados son parte del mismo deck, para que la subida desde el patio coincida con la plataforma. La cenefa cierra el canto. La piedra roja en la base es el acabado del suelo que muestran las fotos. Una tina sobre un deck pide una plataforma plana y armada para esa carga. El sol y la lluvia de Houston son razón para que la superficie y la cenefa saquen el agua y queden bien sujetas.",
    process:
      "Los hechos registrados son que Elite Restorations construyó este deck de composite gris marrón en Katy y que quedó terminado en octubre de 2024. Las fotos muestran la plataforma, los escalones, la cenefa y la tina. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Una visita de deck mira la parte de atrás, el patio y dónde deben caer los escalones. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "stone-home-re-roof-katy": {
    place:
      "Este cambio de techo es en una casa de piedra de dos pisos en Katy, Texas. Las notas registran la ciudad, el exterior de piedra de dos pisos y que el trabajo quedó terminado en 2025. No registran un fraccionamiento ni el año de la casa, así que esta página no inventa esos datos. Las fotos muestran un remolque de escombro frente a la casa, la cuadrilla retirando el techo viejo hasta el entablado, y la cuadrilla instalando tejas arquitectónicas marrones sobre una pérgola blanca. Elite Restorations es una empresa familiar y sirve a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El alcance es un cambio de techo completo. La cuadrilla retiró el techo viejo hasta el entablado e instaló tejas arquitectónicas marrones nuevas. Las fotos muestran el retiro, una Ford F-250 y el remolque en la entrada, y la cuadrilla en el techo durante la instalación. Un video vertical en esta página sigue el mismo trabajo desde el remolque y el retiro hasta las tejas marrones. Es el reemplazo del techo de la casa que ya existe. No es un piso nuevo.",
    materials:
      "El material de acabado que nombran las notas es teja arquitectónica marrón. El retiro hasta el entablado es cómo la cuadrilla ve la madera antes del techo nuevo. Si hay tablas blandas, forman parte de esa revisión. Capa bajo la teja, tapajuntas y ventilas pertenecen a un cambio completo aunque las fotos destaquen el retiro y la teja terminada. El exterior de piedra y la pérgola blanca son los detalles de la casa visibles en las fotos; el color del techo quedó en teja arquitectónica marrón.",
    process:
      "La secuencia registrada es el retiro del techo viejo hasta el entablado y después la instalación de tejas arquitectónicas marrones, terminado en 2025. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Una visita de techo lo camina cuando es seguro y dice si una reparación aguanta. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "little-woodrows-katy-freeway": {
    place:
      "Este es un trabajo comercial en Little Woodrow's en la Katy Freeway, un bar deportivo del área de Houston. Las notas registran el nombre del negocio, la ubicación en la Katy Freeway y que el trabajo quedó terminado en junio de 2024. No registran un barrio residencial ni la época de una casa, porque esto no es una casa. Las fotos muestran los baños y el piso del bar. Elite Restorations terminó los pisos, los paneles de muro y la loseta de los baños. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El alcance es pisos, paneles de muro y loseta de baños. Las fotos muestran loseta de muro con aspecto de madera, urinarios de pared, cubiertas de mármol con lavabos, duela gris y oscura en el piso del bar, paneles de madera bajo las pantallas, ladrillo y ductos a la vista. Un video en esta página muestra pisos, paneles y loseta. El trabajo es una renovación comercial de esos acabados. No es un edificio nuevo.",
    materials:
      "La duela con aspecto de madera es el piso de las áreas del bar, en tonos gris, oscuro y claro como muestran las fotos. Los paneles de madera quedan bajo las pantallas. Los muros de los baños usan loseta con aspecto de madera, con cubiertas de mármol, urinarios de pared y lavabos. El ladrillo que se queda es un acabado que el piso nuevo encuentra. Pisos comerciales y loseta de baño tienen que aguantar tráfico diario y limpieza. Las notas no nombran una marca de duela, así que esta página no inventa una.",
    process:
      "El hecho registrado es que los pisos, los paneles y la loseta de los baños quedaron terminados en junio de 2024. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Una visita comercial mira los cuartos que siguen abiertos, los baños y el piso que tiene que encontrar el ladrillo y las puertas. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "wood-look-flooring-katy": {
    place:
      "Este piso está en una casa de Katy, Texas. Las notas registran la ciudad y que los pisos quedaron terminados en 2026. No registran un fraccionamiento ni el año de la casa, así que esta página no inventa esos datos. Las fotos muestran la sala, la isla de la cocina, un descanso de arriba, un cuarto abierto con columnas, una recámara, una chimenea de piedra y puertas donde el piso nuevo encuentra alfombra o loseta. Elite Restorations instaló los pisos con aspecto de madera. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El alcance es piso con aspecto de madera en la sala, la cocina, el comedor y las recámaras, con una transición limpia en cada puerta. Las fotos muestran la duela que encuentra alfombra en una puerta y loseta en la siguiente, la sala frente a una chimenea de piedra, el piso junto a la isla, un descanso de arriba junto a una escalera con alfombra, un cuarto abierto con columnas y una recámara vista desde la puerta. Las escaleras en estas fotos se quedan con alfombra donde las imágenes muestran alfombra. Es un cambio de piso dentro de la casa que ya existe.",
    materials:
      "El acabado que nombran las notas es piso con aspecto de madera. Las fotos muestran una duela que se lee como madera en las áreas de estar. Las transiciones en las puertas son parte de la instalación, porque un piso nuevo que queda alto respecto de la alfombra o la loseta tropieza un pie y una puerta. La chimenea de piedra y la isla son los detalles que el piso tiene que encontrar limpio. Las notas no nombran vinil, laminado o madera sólida como el producto, así que esta página no inventa el tipo. Los enlaces de servicio cubren madera, vinil y laminado porque esos son los oficios de piso; la visita decide cuál cabe en la casa. La base tiene que estar seca y plana antes de cualquiera de esos productos.",
    process:
      "Los hechos registrados son que los pisos con aspecto de madera se instalaron en una casa de Katy en 2026, en sala, cocina, comedor y recámaras, con transición limpia en cada puerta. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Una visita de piso mide los cuartos, el giro de las puertas y la base. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
  "stairs-floors-refresh-the-woodlands": {
    place:
      "Este trabajo de piso y escalera está en The Woodlands, Texas. Las notas registran la ciudad y que el trabajo quedó terminado en 2026. No registran un nombre de villa ni el año de la casa, así que esta página no inventa esos datos. Las fotos muestran escaleras de arriba, descansos, sala de juegos, pasillo y recámaras. Elite Restorations instaló duela de madera preacabada nueva en el piso de arriba, con huellas y contrahuellas a juego, moldura blanca y barandales de hierro oscuro. Somos una empresa familiar y servimos a Houston desde 1993. Salimos de nuestra oficina en el oeste de Houston.",
    scope:
      "El alcance es el piso de arriba y las escaleras. La duela preacabada corre desde la escalera y el descanso por la sala de juegos, el pasillo y las recámaras. Huellas y contrahuellas coinciden con el piso nuevo. La moldura blanca y los barandales de hierro oscuro se quedan como los detalles de escalera que muestran las fotos. El trabajo es piso interior y acabado de escalera en la casa que ya existe. No es una torre de escalera nueva.",
    materials:
      "Las notas nombran duela de madera preacabada y huellas y contrahuellas a juego. La madera preacabada llega con el acabado ya en la tabla, así que la instalación es trazo, fijación y cortes limpios en la moldura. Huellas y contrahuellas a juego dejan la escalera del mismo color que el piso. La moldura blanca es el canto que el piso encuentra. Balaustres y barandales de hierro oscuro son el metal de escalera visible en las fotos. La madera de arriba en una casa del área de Houston igual pide una base seca y plana, y aclimatación antes de fijarse.",
    process:
      "Los hechos registrados son que los pisos de madera preacabada de arriba y las escaleras a juego quedaron terminados en The Woodlands en 2026, por la sala de juegos, el pasillo y las recámaras. Las notas no publican un día de inicio ni un número de días, así que esta página no inventa uno. Una visita mide los cuartos de arriba, la escalera y la moldura. Llame al (713) 909-0034. Salimos de nuestra oficina en el oeste de Houston.",
  },
};

function captionsFor(slug: string): string[] {
  const project = getProject(slug);
  if (!project) throw new Error(`Missing project for Spanish gallery story: ${slug}`);
  return project.gallery.map((image) => spanishImageText(image.alt));
}

export function getEsGalleryStory(slug: string): GalleryStory | undefined {
  const story = stories[slug];
  if (!story) return undefined;
  return { slug, ...story, captions: captionsFor(slug) };
}

for (const slug of thinProjectGallerySlugs) {
  const story = getEsGalleryStory(slug);
  if (!story) throw new Error(`Missing Spanish gallery story: ${slug}`);
  const project = getProject(slug);
  if (!project) throw new Error(`Missing project: ${slug}`);
  if (story.captions.length !== project.gallery.length) {
    throw new Error(`${slug} Spanish caption count drifted`);
  }
  const blob = [story.place, story.scope, story.materials, story.process, ...story.captions].join("\n");
  if (!blob.includes("nuestra oficina en el oeste de Houston")) {
    throw new Error(`${slug} Spanish gallery story is missing the office line`);
  }
  assertCopyAllowed(`/es/projects/${slug}#gallery-story`, blob);
}
