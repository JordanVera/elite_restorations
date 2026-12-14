import { assertCopyAllowed } from '@/lib/copy-guards';

type Locale = 'en' | 'es';

type Chunk = string | { href: string; label: string };

type Step = { title: string; body: string };

type ProjectWriteup = { href: string; label: string; note: string };

export type InteriorClusterCopy = {
  heading: string;
  paragraphs: Chunk[][];
  timeline?: { heading: string; intro: string; steps: readonly Step[] };
  cost?: { heading: string; intro: Chunk[]; factors: readonly Step[] };
  projectsHeading?: string;
  projectsIntro?: string;
  projects?: readonly ProjectWriteup[];
  /** Extra in-section links, remodeling trades before restoration. */
  links?: readonly { href: string; label: string }[];
};

export type InteriorClusterId =
  | 'hub-kitchen'
  | 'hub-bath'
  | 'houston-kitchen'
  | 'houston-bath'
  | 'copperfield-kitchen'
  | 'copperfield-bath'
  | 'copperfield-city';

const link = (locale: Locale, path: string, label: string): Chunk => ({
  href: locale === 'es' ? `/es${path}` : path,
  label,
});

function projectPath(locale: Locale, slug: string) {
  return locale === 'es' ? `/es/projects/${slug}` : `/projects/${slug}`;
}

const kitchenProjects = (locale: Locale): ProjectWriteup[] =>
  locale === 'es'
    ? [
        {
          href: projectPath(locale, 'blackhorse-ranch-cypress'),
          label: 'Cocina en BlackHorse Ranch, Cypress',
          note: 'En octubre de 2026 terminamos la planta baja de una casa en BlackHorse Ranch South, Cypress, TX 77433. La cocina quedó con gabinetes estilo shaker, cubiertas de cuarzo, backsplash y un fregadero de acero empotrado. Antes del piso nuevo se vació compuesto autonivelante para emparejar la losa.',
        },
        {
          href: projectPath(locale, 'crosby-water-damage'),
          label: 'Cocina en Crosby, después de un daño de agua',
          note: 'El daño de agua se encontró en enero de 2025 en una casa de Crosby, TX 77532. El piso de la cocina salió hasta un contrapiso manchado, y la cocina y el baño se secaron con deshumidificadores y ventiladores de febrero a marzo de 2025. La cocina se terminó en abril de 2025 con gabinetes shaker grises, cubiertas de granito claro, un backsplash de loseta subway blanca, un gabinete para microondas empotrado y duela de vinil de lujo con aspecto de madera.',
        },
        {
          href: projectPath(locale, 'coffered-ceilings-marble-islands'),
          label: 'Plafones artesonados e islas de mármol',
          note: 'Fotografías de cocinas con plafones artesonados e iluminación empotrada, islas de mármol y backsplash de losa, gabinetes a medida con cornisa, y lámparas de colgar y candiles. La página no nombra una sola dirección.',
        },
        {
          href: projectPath(locale, 'timber-and-lantern-light'),
          label: 'Vigas y lámparas de farol',
          note: 'Fotografías de cocinas con vigas expuestas, islas de madera, lámparas de farol y campanas de madera, incluido el detalle de isla con duelas. La página no nombra una sola dirección.',
        },
        {
          href: projectPath(locale, 'vaulted-rooms-waterfall-islands'),
          label: 'Cuartos altos e islas en cascada',
          note: 'Fotografías de cocinas abiertas bajo plafón alto, con islas de canto en cascada y lámparas de latón, negras y de vidrio. La página no nombra una sola dirección.',
        },
        {
          href: projectPath(locale, 'hoods-ranges-and-cooking-walls'),
          label: 'Campanas, estufas y muros de cocinar',
          note: 'Fotografías de muros de cocinar con campanas a medida, tarjas de granja, gabinetes de color y cubiertas de cuarzo. La página no nombra una sola dirección.',
        },
      ]
    : [
        {
          href: projectPath(locale, 'blackhorse-ranch-cypress'),
          label: 'Kitchen in BlackHorse Ranch, Cypress',
          note: 'In October 2026 we finished the downstairs of a house in the BlackHorse Ranch South neighborhood of Cypress, TX 77433. The kitchen was finished with shaker-style cabinets, quartz countertops and a backsplash, and an undermount stainless sink. Self-leveling compound flattened the slab before the new floor went down.',
        },
        {
          href: projectPath(locale, 'crosby-water-damage'),
          label: 'Kitchen in Crosby, after water damage',
          note: 'Water damage was found in January 2025 at a house in Crosby, TX 77532. The kitchen floor came out to a stained subfloor, and the kitchen and bathroom were dried with dehumidifiers and air movers from February to March 2025. The kitchen was finished in April 2025 with gray shaker-style cabinets, light granite countertops, a white subway tile backsplash, a built-in microwave cabinet, and wood-look luxury vinyl plank.',
        },
        {
          href: projectPath(locale, 'coffered-ceilings-marble-islands'),
          label: 'Coffered ceilings and marble islands',
          note: 'Photographs of kitchens with coffered ceilings and recessed lighting, marble islands and slab backsplashes, custom cabinetry with crown molding, and pendant and chandelier light. The page does not name a single address.',
        },
        {
          href: projectPath(locale, 'timber-and-lantern-light'),
          label: 'Timber and lantern light',
          note: 'Photographs of kitchens with exposed beams, wood islands, lantern pendants, and wood range hoods, including slatted island detail. The page does not name a single address.',
        },
        {
          href: projectPath(locale, 'vaulted-rooms-waterfall-islands'),
          label: 'Vaulted rooms and waterfall islands',
          note: 'Photographs of open kitchens under vaulted ceilings, with waterfall-edge islands and brass, black, and glass pendants. The page does not name a single address.',
        },
        {
          href: projectPath(locale, 'hoods-ranges-and-cooking-walls'),
          label: 'Hoods, ranges, and cooking walls',
          note: 'Photographs of cooking walls with custom range hoods, farmhouse sinks, colored cabinetry, and quartz counters. The page does not name a single address.',
        },
      ];

const bathProjects = (locale: Locale): ProjectWriteup[] =>
  locale === 'es'
    ? [
        {
          href: projectPath(locale, 'katy-marble-bathroom'),
          label: 'Baño con aspecto de mármol en Katy',
          note: 'Elite Restorations terminó este baño en Katy, Texas, en febrero de 2025. Tiene una regadera de vidrio sin marco y una tina de hidromasaje en esquina. Los muros de la regadera son loseta grande blanca y gris con aspecto de mármol, con regadera de techo, una de mano, dos nichos empotrados, piso de piedritas, un drenaje cuadrado y una banca. Ventanas de bloques de vidrio iluminan el cuarto. La tina se sienta en una cubierta con aspecto de mármol y un faldón de loseta.',
        },
        {
          href: projectPath(locale, 'crosby-water-damage'),
          label: 'Baño en Crosby, después de un daño de agua',
          note: 'La misma casa de Crosby, terminada en abril de 2025, tiene un baño con tina nueva, un muro con aspecto de mármol blanco, llaves de regadera negras mate, un lavabo nuevo con cubierta de granito y piso con aspecto de madera.',
        },
        {
          href: projectPath(locale, 'marble-showers-and-patterned-floors'),
          label: 'Regaderas de mármol y pisos con patrón',
          note: 'Fotografías de regaderas en mármol, piedritas, espiga y loseta grande, con nichos, llaves de mano y de cuerpo, tinas exentas y vidrio. La página no nombra una sola dirección.',
        },
        {
          href: projectPath(locale, 'vanities-gold-and-glass'),
          label: 'Lavabos en dorado y vidrio',
          note: 'Fotografías de lavabos dobles en blanco, azul marino, taupe y madera clara, con espejos ovalados, de arco y con marco dorado, cubiertas de mármol y pisos de mosaico. La página no nombra una sola dirección.',
        },
        {
          href: projectPath(locale, 'charcoal-cream-and-wallpaper-baths'),
          label: 'Baños en carbón, crema y papel tapiz',
          note: 'Fotografías de baños con muros carbón, loseta de regadera con patrón y papel tapiz, incluidos medios baños. La página no nombra una sola dirección.',
        },
      ]
    : [
        {
          href: projectPath(locale, 'katy-marble-bathroom'),
          label: 'Marble-look bathroom in Katy',
          note: 'Elite Restorations finished this bathroom in Katy, Texas, in February 2025. It has a frameless glass walk-in shower and a corner jetted tub. The shower walls are large-format white and gray marble-look tile, with a rain shower head, a handheld, two recessed niches, a pebble mosaic floor, a square drain, and a built-in bench. Glass-block windows light the room. The tub sits on a marble-look deck with a tiled apron.',
        },
        {
          href: projectPath(locale, 'crosby-water-damage'),
          label: 'Bathroom in Crosby, after water damage',
          note: 'The same Crosby house, finished in April 2025, has a bathroom with a new tub, a white marble-look wall surround, matte black shower fixtures, a new vanity with a granite top, and wood-look flooring.',
        },
        {
          href: projectPath(locale, 'marble-showers-and-patterned-floors'),
          label: 'Marble showers and patterned floors',
          note: 'Shower photographs in marble, pebble, herringbone, and large-format tile, with niches, handheld and body-jet fixtures, freestanding tubs, and glass. The page does not name a single address.',
        },
        {
          href: projectPath(locale, 'vanities-gold-and-glass'),
          label: 'Vanities in gold and glass',
          note: 'Photographs of double vanities in white, navy, taupe, and light wood, with oval, arched, and gold-trimmed mirrors, marble counters, and mosaic floors. The page does not name a single address.',
        },
        {
          href: projectPath(locale, 'charcoal-cream-and-wallpaper-baths'),
          label: 'Charcoal, cream, and wallpaper baths',
          note: 'Photographs of baths with charcoal walls, patterned shower tile, and wallpaper, including powder rooms. The page does not name a single address.',
        },
      ];

function kitchenTimeline(locale: Locale): NonNullable<InteriorClusterCopy['timeline']> {
  if (locale === 'es') {
    return {
      heading: 'Las etapas de una remodelación de cocina.',
      intro:
        'El orden es el mismo tipo de secuencia en una cocina cerrada de Copperfield y en un plano abierto de Houston. La casa decide qué puede cambiar cada etapa. Una nota de planeación que ya está en el sitio pone el diseño y las selecciones en a menudo 2 a 6 semanas, los permisos y la aprobación de la asociación en a menudo 2 a 6 semanas, los gabinetes a la medida y la loseta de pedido especial en 6 a 12 semanas, y la construcción en unas 6 a 12 semanas para una cocina típica. Esos rangos varían con el trabajo. El estimado nombra la secuencia de la casa que medimos.',
      steps: [
        {
          title: 'Medir el cuarto',
          body: 'Medimos el cuarto, las aberturas y los aparatos, y vemos los muros y el piso. Usted nos dice cómo cocina. Decimos si un muro o el fregadero se pueden mover antes de dibujar una isla que el cuarto no puede sostener.',
        },
        {
          title: 'Decidir y pedir',
          body: 'La distribución, los gabinetes, la piedra, la luz y el camino del fregadero a la estufa se cierran antes de demoler. Los materiales se piden de ese plano. La plomería, la electricidad o un cambio de estructura es cuando suele entrar un permiso, y la oficina sigue la dirección.',
        },
        {
          title: 'El cuarto sale del uso diario',
          body: 'Protegemos el resto de la casa y quitamos lo que el plano pide. La tarja no está parte del trabajo. Decimos esos días antes de empezar, para que las comidas se planeen alrededor.',
        },
        {
          title: 'Instalación oculta y luego las cajas',
          body: 'La plomería y la electricidad del plano nuevo van primero. Los gabinetes se asientan y se nivelan. La piedra se mide sobre esas cajas, también en cuartos que no están a escuadra.',
        },
        {
          title: 'Acabados y el recorrido',
          body: 'El backsplash, el piso, la ferretería y la luz cierran el cuarto. Recorremos puertas, cajones, la tarja y los encuentros de la cubierta con el muro mientras todavía estamos ahí.',
        },
      ],
    };
  }
  return {
    heading: 'The stages of a kitchen remodel.',
    intro:
      'The order is the same kind of sequence in a closed Copperfield kitchen and in an open Houston plan. The house decides what each stage can change. A planning note already on this site puts design and selections at often 2 to 6 weeks, permits and HOA approval at often 2 to 6 weeks, custom cabinets and special-order tile at 6 to 12 weeks, and construction at about 6 to 12 weeks for a typical kitchen. Those are typical planning ranges, and they vary by the job. The estimate names the sequence for the house we measured.',
    steps: [
      {
        title: 'Measure the room',
        body: 'We measure the room, the openings, and the appliances, and we look at the walls and the floor. You tell us how you cook. We say whether a wall or a sink can move before anyone draws an island the room cannot hold.',
      },
      {
        title: 'Decide, then order',
        body: 'Layout, cabinets, stone, lighting, and the path from the sink to the range are settled before demolition. Materials are ordered from that plan. Plumbing, electrical work, or a structural change is when a permit usually enters, and the office follows the address.',
      },
      {
        title: 'The room leaves daily use',
        body: 'We protect the rest of the house, then remove what the plan calls for. The sink is out for part of the job. We tell you those days before we start, so meals can be planned around them.',
      },
      {
        title: 'Rough-in, then the boxes',
        body: 'Plumbing and electrical for the new layout go in first. Cabinets are set and leveled. Stone is templated from those boxes, including rooms that are not square.',
      },
      {
        title: 'Surfaces, then the walk-through',
        body: 'The backsplash, the floor, the hardware, and the light close the room. We walk doors, drawers, the sink, and the places the counter meets the wall while we are still there.',
      },
    ],
  };
}

function kitchenCost(locale: Locale): NonNullable<InteriorClusterCopy['cost']> {
  if (locale === 'es') {
    return {
      heading: 'Qué cambia el costo de una cocina.',
      intro: [
        'Los rangos de esta página son para planear, no una cotización. La misma distribución con acabados nuevos anda, por lo general, entre $25,000 y $55,000. Un cambio de distribución anda, por lo general, entre $40,000 y $80,000. Un desarme completo anda, por lo general, entre $70,000 y $135,000. La ',
        link(locale, '/kitchen-remodel-cost-houston', 'guía de costo de una cocina'),
        ' explica cómo se enciman esas bandas. Cuatro cosas mueven una cocina de una banda a la siguiente.',
      ],
      factors: [
        {
          title: 'El tamaño',
          body: 'Importa el largo de gabinete y de piedra, no el nombre del vecindario. Una isla larga es su propio tramo.',
        },
        {
          title: 'Cambios de distribución',
          body: 'Dejar el fregadero y la estufa donde están es un trabajo más chico que mover un drenaje, un muro o el camino por el cuarto.',
        },
        {
          title: 'Los materiales',
          body: 'La caja del gabinete, la piedra, la loseta y los aparatos que nos pide instalar. Pintar una puerta no es la misma línea que la caja.',
        },
        {
          title: 'Plomería y electricidad',
          body: 'Un circuito nuevo para la estufa, una campana que tiene que salir al exterior, o un drenaje que se mueve. En una losa, mover el drenaje es cortar concreto.',
        },
      ],
    };
  }
  return {
    heading: 'What changes the cost of a kitchen remodel.',
    intro: [
      'The ranges already on this page are planning ranges, not a quote. A same-layout finish update is typically about $25,000 to $55,000. A layout change is typically about $40,000 to $80,000. A full gut is typically about $70,000 to $135,000. The ',
      link(locale, '/kitchen-remodel-cost-houston', 'kitchen remodel cost guide'),
      ' explains how those bands overlap. Four things move a kitchen from one band to the next.',
    ],
    factors: [
      {
        title: 'Size',
        body: 'Cabinet length and stone move the number, not the neighborhood name. A long island is its own run.',
      },
      {
        title: 'Layout changes',
        body: 'Leaving the sink and the range where they are is a smaller job than moving a drain, a wall, or the path through the room.',
      },
      {
        title: 'Materials',
        body: 'The cabinet box, the stone, the tile, and appliances you ask us to set. Paint on a door is not the same line as the box.',
      },
      {
        title: 'Plumbing and electrical moves',
        body: 'A new circuit for a range, a hood that has to vent outdoors, or a drain that moves. On a slab, a moved drain means cutting concrete.',
      },
    ],
  };
}

function bathTimeline(locale: Locale): NonNullable<InteriorClusterCopy['timeline']> {
  if (locale === 'es') {
    return {
      heading: 'Las etapas de una remodelación de baño.',
      intro:
        'La secuencia es distribución, impermeabilización y después el acabado que se ve. Una nota de planeación que ya está en el sitio pone el diseño y las selecciones en a menudo 2 a 6 semanas, los permisos y la aprobación de la asociación en a menudo 2 a 6 semanas, la loseta de pedido especial en 6 a 12 semanas, y la construcción en unas 3 a 6 semanas para un baño típico. Esos rangos varían con el trabajo. El estimado dice qué días el baño está fuera de servicio, y si la casa tiene otro baño que pueda usar.',
      steps: [
        {
          title: 'Medir el cuarto mojado',
          body: 'Medimos el baño, el giro de la puerta, la ventana y dónde están de verdad el drenaje y el ducto. Un medio baño y un baño principal no son el mismo tamaño de trabajo.',
        },
        {
          title: 'Elegir la regadera',
          body: 'Tina, regadera o las dos, el vidrio, el nicho, la válvula y la loseta se deciden juntos. La impermeabilización va en ese plano, antes de pedir la loseta.',
        },
        {
          title: 'El drenaje y el permiso',
          body: 'Dejar el drenaje es un trabajo más chico que moverlo. En una losa, mover el drenaje de la regadera es cortar concreto. El permiso, cuando hace falta, sigue la dirección.',
        },
        {
          title: 'Abrir y secar lo que se encuentre',
          body: 'Protegemos el pasillo y los cuartos de abajo. Si el muro detrás de la loseta está blando, lo mostramos antes de que el trabajo crezca. Un muro mojado no se cierra.',
        },
        {
          title: 'Impermeabilizar y terminar',
          body: 'La membrana y la pendiente del piso van antes de la loseta de acabado. Luego el lavabo, el vidrio, la luz y la pintura. Recorremos el baño con el agua corriendo.',
        },
      ],
    };
  }
  return {
    heading: 'The stages of a bathroom remodel.',
    intro:
      'The sequence is layout, waterproofing, then the finish you see. A planning note already on this site puts design and selections at often 2 to 6 weeks, permits and HOA approval at often 2 to 6 weeks, special-order tile at 6 to 12 weeks, and construction at about 3 to 6 weeks for a typical bath. Those are typical planning ranges, and they vary by the job. The estimate says which days the bath is out of service, and whether the house has another bath it can use.',
    steps: [
      {
        title: 'Measure the wet room',
        body: 'We measure the bath, the door swing, the window, and where the drain and the vent actually are. A powder room and a primary bath are not the same size of job.',
      },
      {
        title: 'Choose the shower',
        body: 'Tub, shower, or both, the glass, a niche, the valve, and the tile are decided together. Waterproofing is in that plan, before the tile is ordered.',
      },
      {
        title: 'The drain and the permit',
        body: 'Keeping the drain is a smaller job than moving it. On a slab, a moved shower drain means cutting concrete. The permit, when the work needs one, follows the address.',
      },
      {
        title: 'Open what the plan calls for',
        body: 'We protect the hall and the rooms below. If the wall behind the tile is soft, we show you before the work grows. A wet wall does not get closed.',
      },
      {
        title: 'Waterproof, then finish',
        body: 'The membrane and the slope of the shower floor go in before the finish tile. Then the vanity, the glass, the light, and the paint. We walk the bath with the water running.',
      },
    ],
  };
}

function bathCost(locale: Locale): NonNullable<InteriorClusterCopy['cost']> {
  if (locale === 'es') {
    return {
      heading: 'Qué cambia el costo de un baño.',
      intro: [
        'Los rangos de esta página son para planear, no una cotización. Un mueble y un cambio de acabados anda, por lo general, entre $6,000 y $15,000. Rehacer una regadera que conserva el drenaje anda, por lo general, entre $12,000 y $25,000. Una remodelación completa que mueve la plomería anda, por lo general, entre $30,000 y $65,000. La ',
        link(locale, '/bathroom-remodel-cost-houston', 'guía de costo de un baño'),
        ' usa las mismas bandas. Cuatro cosas mueven el cuarto.',
      ],
      factors: [
        {
          title: 'El tamaño',
          body: 'Un medio baño, un baño de pasillo y un baño principal no son la misma cantidad de loseta, vidrio y mueble. El muro mojado importa más que los pies cuadrados.',
        },
        {
          title: 'Cambios de distribución',
          body: 'Rehacer la regadera en el mismo lugar es más chico que mover la tina, el lavabo o el drenaje. En una losa, el lugar nuevo es un corte de concreto.',
        },
        {
          title: 'Los materiales',
          body: 'Un porcelanato sencillo y una puerta con marco no son la misma cuenta que piedra en losas y vidrio sin marco. Cotizamos lo que usted elige.',
        },
        {
          title: 'Plomería y electricidad',
          body: 'Mover un drenaje o agregar un circuito es el momento en que el permiso suele entrar. La impermeabilización va dentro del precio de la regadera. No es una línea que se salta.',
        },
      ],
    };
  }
  return {
    heading: 'What changes the cost of a bathroom remodel.',
    intro: [
      'The ranges already on this page are planning ranges, not a quote. A vanity and finish refresh is typically about $6,000 to $15,000. A shower rebuild that keeps the drain is typically about $12,000 to $25,000. A full remodel that moves plumbing is typically about $30,000 to $65,000. The ',
      link(locale, '/bathroom-remodel-cost-houston', 'bathroom remodel cost guide'),
      ' uses those same bands. Four things move the room.',
    ],
    factors: [
      {
        title: 'Size',
        body: 'A powder room, a hall bath, and a primary bath are not the same amount of tile, glass, and fixture. The wet wall matters more than the square footage.',
      },
      {
        title: 'Layout changes',
        body: 'Rebuilding the shower in the same place is smaller than moving the tub, the vanity, or the drain. On a slab, the new place is a concrete cut.',
      },
      {
        title: 'Materials',
        body: 'A simple porcelain field and a framed door are not the same material bill as stone slabs and frameless glass. We price the set you pick.',
      },
      {
        title: 'Plumbing and electrical moves',
        body: 'Moving a drain or adding a circuit is when a permit usually enters. Waterproofing sits inside the shower price. It is not a line you skip.',
      },
    ],
  };
}

function officeLine(locale: Locale) {
  return locale === 'es'
    ? ' Las visitas salen de nuestra oficina en el oeste de Houston. Elite Restorations es una empresa familiar y sirve a Houston desde 1993. Llame al (713) 909-0034, de lunes a sábado, de 8:00 AM a 6:00 PM.'
    : ' Visits are scheduled from our office in west Houston. Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM.';
}

function cabinetHref(locale: Locale) {
  return locale === 'es'
    ? '/es/blog/copperfield-kitchen-cabinet-countertop-replacement'
    : '/copperfield-kitchen-cabinet-countertop-replacement';
}

function primaryBathGuideHref(locale: Locale) {
  return locale === 'es'
    ? '/es/blog/copperfield-primary-bathroom-shower-vanity-floor'
    : '/copperfield-primary-bathroom-shower-vanity-floor';
}

function planHref(locale: Locale) {
  return locale === 'es' ? '/es/blog/plan-kitchen-bath-remodel-2027' : '/plan-kitchen-bath-remodel-2027';
}

/** The Copperfield cabinet guide and the primary-bath guide. Both already exist. */
function cabinetParagraph(locale: Locale): Chunk[] {
  const es = locale === 'es';
  return [
    es
      ? 'Cambiar gabinetes y cubiertas en una cocina de Copperfield, sin rehacer todo el cuarto, está en la '
      : 'Replacing cabinets and counters in a Copperfield kitchen, without rebuilding the whole room, is on the ',
    {
      href: cabinetHref(locale),
      label: es ? 'página de gabinetes y cubiertas' : 'cabinet and countertop page',
    },
    es ? '. El baño principal de esas casas está en la ' : '. The primary bath in those houses is on the ',
    {
      href: primaryBathGuideHref(locale),
      label: es ? 'página del baño principal' : 'primary bath page',
    },
    '.',
  ];
}

function planningLink(locale: Locale): { href: string; label: string } {
  return {
    href: planHref(locale),
    label: locale === 'es' ? 'Rangos para planear una remodelación de 2027' : 'Planning ranges for a 2027 remodel',
  };
}

const copperfieldNeighbors = [
  ['energy-corridor', 'the Energy Corridor'],
  ['jersey-village', 'Jersey Village'],
  ['bear-creek', 'Bear Creek'],
] as const;

/** Kitchen, then bath, then water damage, in the three areas next to Copperfield. */
function neighborLinks(locale: Locale): { href: string; label: string }[] {
  const es = locale === 'es';
  const prefix = es ? '/es' : '';
  const rows = [
    ['kitchen-remodeling', es ? 'Cocinas en' : 'Kitchens in'],
    ['bathroom-remodeling', es ? 'Baños en' : 'Baths in'],
    ['water-damage-restoration', es ? 'Daño de agua en' : 'Water damage in'],
  ] as const;
  return rows.flatMap(([service, label]) =>
    copperfieldNeighbors.map(([slug, name]) => ({
      href: `${prefix}/${service}-${slug}-tx`,
      label: `${label} ${name}`,
    })),
  );
}

function hubKitchen(locale: Locale): InteriorClusterCopy {
  const es = locale === 'es';
  return {
    heading: es
      ? 'Remodelación de cocinas en Houston y Copperfield.'
      : 'Kitchen remodeling in Houston and Copperfield.',
    paragraphs: [
      [
        es
          ? 'Una cocina de Houston y una cocina de Copperfield no son el mismo cuarto. Muchas casas de Copperfield son planos de ladrillo de finales de los setenta y de los ochenta, sobre una losa de concreto convencional, a menudo con la cocina todavía separada del family room. La página de '
          : 'A Houston kitchen and a Copperfield kitchen are not the same room. Many Copperfield houses are brick plans from the late 1970s and the 1980s, on a conventional concrete slab, often with the kitchen still separated from the family room. The ',
        link(
          locale,
          '/kitchen-remodeling-copperfield-tx',
          es ? 'remodelación de cocinas en Copperfield' : 'kitchen remodeling in Copperfield',
        ),
        es
          ? ' es esa casa. La página de '
          : ' page is that house. The ',
        link(
          locale,
          '/kitchen-remodeling-houston-tx',
          es ? 'remodelación de cocinas en Houston' : 'kitchen remodeling in Houston',
        ),
        es
          ? ' es la ciudad más amplia, incluidas casas sobre pilotes y losas más nuevas. Esta página es la vista de las dos.'
          : ' page is the wider city, including pier-and-beam houses and newer slabs. This page is the overview for both.',
      ],
      [
        es ? 'También remodelamos ' : 'We also remodel ',
        link(locale, '/bathroom-remodeling', es ? 'baños' : 'bathrooms'),
        es ? '. La ' : '. ',
        link(
          locale,
          '/bathroom-remodeling-houston-tx',
          es ? 'remodelación de baños en Houston' : 'Bathroom remodeling in Houston',
        ),
        es ? ' y la ' : ' and ',
        link(
          locale,
          '/bathroom-remodeling-copperfield-tx',
          es ? 'remodelación de baños en Copperfield' : 'bathroom remodeling in Copperfield',
        ),
        es
          ? ' son las versiones locales. '
          : ' are the local versions. ',
        link(locale, '/copperfield-tx', 'Copperfield'),
        es
          ? ' tiene su propia página de vecindario, con las calles, la losa y la oficina de permisos.'
          : ' has its own neighborhood page, with the streets, the slab, and the permit office.',
        officeLine(locale),
      ],
      cabinetParagraph(locale),
    ],
    links: [planningLink(locale)],
    timeline: kitchenTimeline(locale),
    cost: kitchenCost(locale),
    projectsHeading: es ? 'Cocinas que se pueden ver.' : 'Kitchens we can show.',
    projectsIntro: es
      ? 'Solo las que ya están en el sitio. Las dos primeras nombran la ciudad y la fecha. Las otras son fotografías, y la página no les pone una dirección.'
      : 'Only jobs and photographs already on this site. The first two name the city and the date. The others are photographs, and the page does not assign them an address.',
    projects: kitchenProjects(locale),
  };
}

function hubBath(locale: Locale): InteriorClusterCopy {
  const es = locale === 'es';
  return {
    heading: es
      ? 'Remodelación de baños en Houston y Copperfield.'
      : 'Bathroom remodeling in Houston and Copperfield.',
    paragraphs: [
      [
        es
          ? 'Un baño de Houston puede ser un medio baño chico o un baño principal. En Copperfield suele ser un baño principal y un baño de pasillo más chico, en una casa de ladrillo sobre losa convencional. La página de '
          : 'A Houston bath can be a small powder room or a primary suite. In Copperfield it is usually a primary bath and a smaller hall bath, in a brick house on a conventional slab. The ',
        link(
          locale,
          '/bathroom-remodeling-copperfield-tx',
          es ? 'remodelación de baños en Copperfield' : 'bathroom remodeling in Copperfield',
        ),
        es ? ' es esa casa. La página de ' : ' page is that house. The ',
        link(
          locale,
          '/bathroom-remodeling-houston-tx',
          es ? 'remodelación de baños en Houston' : 'bathroom remodeling in Houston',
        ),
        es
          ? ' es la ciudad. Esta página junta las dos.'
          : ' page is the city. This page is the overview for both.',
      ],
      [
        es ? 'También remodelamos ' : 'We also remodel ',
        link(locale, '/kitchen-remodeling', es ? 'cocinas' : 'kitchens'),
        es ? ', incluidas la ' : ', including ',
        link(
          locale,
          '/kitchen-remodeling-houston-tx',
          es ? 'remodelación de cocinas en Houston' : 'kitchen remodeling in Houston',
        ),
        es ? ' y la ' : ' and ',
        link(
          locale,
          '/kitchen-remodeling-copperfield-tx',
          es ? 'remodelación de cocinas en Copperfield' : 'kitchen remodeling in Copperfield',
        ),
        es ? '. ' : '. ',
        link(locale, '/copperfield-tx', 'Copperfield'),
        es
          ? ' explica las casas, la losa y quién da el permiso.'
          : ' explains the houses, the slab, and which office permits the work.',
        officeLine(locale),
      ],
      cabinetParagraph(locale),
    ],
    links: [planningLink(locale)],
    timeline: bathTimeline(locale),
    cost: bathCost(locale),
    projectsHeading: es ? 'Baños que se pueden ver.' : 'Bathrooms we can show.',
    projectsIntro: es
      ? 'Solo los que ya están en el sitio. Katy y Crosby nombran la ciudad y la fecha. Las otras páginas son fotografías, sin una sola dirección.'
      : 'Only jobs and photographs already on this site. Katy and Crosby name the city and the date. The other pages are photographs, without a single address.',
    projects: bathProjects(locale),
  };
}

function cityKitchen(locale: Locale, area: 'houston' | 'copperfield'): InteriorClusterCopy {
  const es = locale === 'es';
  const here =
    area === 'houston'
      ? es
        ? 'Esta página es la remodelación de cocinas en Houston.'
        : 'This page is kitchen remodeling in Houston.'
      : es
        ? 'Esta página es la remodelación de cocinas en Copperfield: casas de ladrillo de finales de los setenta y de los ochenta, sobre losa convencional, a menudo con la cocina todavía cerrada.'
        : 'This page is kitchen remodeling in Copperfield: brick houses from the late 1970s and the 1980s, on a conventional slab, often with the kitchen still closed off.';
  return {
    heading: es
      ? area === 'houston'
        ? 'Remodelación de cocinas en Houston.'
        : 'Remodelación de cocinas en Copperfield.'
      : area === 'houston'
        ? 'Kitchen remodeling in Houston.'
        : 'Kitchen remodeling in Copperfield.',
    paragraphs: [
      [
        here,
        es ? ' Las etapas y lo que cambia el costo están en la ' : ' The stages and what changes the cost are on the ',
        link(locale, '/kitchen-remodeling', es ? 'remodelación de cocinas' : 'kitchen remodeling'),
        es ? '. La página de la otra zona es la ' : ' page. The other area page is ',
        link(
          locale,
          area === 'houston' ? '/kitchen-remodeling-copperfield-tx' : '/kitchen-remodeling-houston-tx',
          area === 'houston'
            ? es
              ? 'remodelación de cocinas en Copperfield'
              : 'kitchen remodeling in Copperfield'
            : es
              ? 'remodelación de cocinas en Houston'
              : 'kitchen remodeling in Houston',
        ),
        '. ',
        link(locale, '/copperfield-tx', 'Copperfield'),
        es
          ? ' es la página del vecindario.'
          : ' is the neighborhood page.',
      ],
      [
        es ? 'También remodelamos ' : 'We also remodel ',
        link(
          locale,
          '/bathroom-remodeling-houston-tx',
          es ? 'baños en Houston' : 'bathrooms in Houston',
        ),
        es ? ' y ' : ' and ',
        link(
          locale,
          '/bathroom-remodeling-copperfield-tx',
          es ? 'baños en Copperfield' : 'bathrooms in Copperfield',
        ),
        es ? '. La página general de baños es la ' : '. The overview is ',
        link(locale, '/bathroom-remodeling', es ? 'remodelación de baños' : 'bathroom remodeling'),
        '.',
        officeLine(locale),
      ],
      cabinetParagraph(locale),
    ],
    links: area === 'copperfield' ? neighborLinks(locale) : undefined,
    projectsHeading: es ? 'Cocinas fechadas en el sitio.' : 'Dated kitchens on this site.',
    projectsIntro: es
      ? 'Ninguna de estas dos es una casa de Copperfield. Están en Cypress y en Crosby, y muestran gabinetes, cubiertas y backsplash que ya fotografiamos.'
      : 'Neither of these is a Copperfield house. They are in Cypress and Crosby, and they show cabinets, counters, and a backsplash we have already photographed.',
    projects: kitchenProjects(locale).slice(0, 2),
  };
}

function cityBath(locale: Locale, area: 'houston' | 'copperfield'): InteriorClusterCopy {
  const es = locale === 'es';
  const here =
    area === 'houston'
      ? es
        ? 'Esta página es la remodelación de baños en Houston.'
        : 'This page is bathroom remodeling in Houston.'
      : es
        ? 'Esta página es la remodelación de baños en Copperfield: un baño principal y un baño de pasillo, sobre losa convencional, con la impermeabilización antes de la loseta nueva.'
        : 'This page is bathroom remodeling in Copperfield: a primary bath and a hall bath, on a conventional slab, with waterproofing before the new tile.';
  return {
    heading: es
      ? area === 'houston'
        ? 'Remodelación de baños en Houston.'
        : 'Remodelación de baños en Copperfield.'
      : area === 'houston'
        ? 'Bathroom remodeling in Houston.'
        : 'Bathroom remodeling in Copperfield.',
    paragraphs: [
      [
        here,
        es ? ' Las etapas y lo que cambia el costo están en la ' : ' The stages and what changes the cost are on the ',
        link(locale, '/bathroom-remodeling', es ? 'remodelación de baños' : 'bathroom remodeling'),
        es ? '. La página de la otra zona es la ' : ' page. The other area page is ',
        link(
          locale,
          area === 'houston' ? '/bathroom-remodeling-copperfield-tx' : '/bathroom-remodeling-houston-tx',
          area === 'houston'
            ? es
              ? 'remodelación de baños en Copperfield'
              : 'bathroom remodeling in Copperfield'
            : es
              ? 'remodelación de baños en Houston'
              : 'bathroom remodeling in Houston',
        ),
        '. ',
        link(locale, '/copperfield-tx', 'Copperfield'),
        es ? ' es la página del vecindario.' : ' is the neighborhood page.',
      ],
      [
        es ? 'También remodelamos ' : 'We also remodel ',
        link(
          locale,
          '/kitchen-remodeling-houston-tx',
          es ? 'cocinas en Houston' : 'kitchens in Houston',
        ),
        es ? ' y ' : ' and ',
        link(
          locale,
          '/kitchen-remodeling-copperfield-tx',
          es ? 'cocinas en Copperfield' : 'kitchens in Copperfield',
        ),
        es ? '. La página general de cocinas es la ' : '. The overview is ',
        link(locale, '/kitchen-remodeling', es ? 'remodelación de cocinas' : 'kitchen remodeling'),
        '.',
        officeLine(locale),
      ],
      cabinetParagraph(locale),
    ],
    links: area === 'copperfield' ? neighborLinks(locale) : undefined,
    projectsHeading: es ? 'Baños fechados en el sitio.' : 'Dated bathrooms on this site.',
    projectsIntro: es
      ? 'Ninguno de estos dos es una casa de Copperfield. Están en Katy y en Crosby.'
      : 'Neither of these is a Copperfield house. They are in Katy and Crosby.',
    projects: bathProjects(locale).slice(0, 2),
  };
}

function copperfieldCity(locale: Locale): InteriorClusterCopy {
  const es = locale === 'es';
  return {
    heading: es
      ? 'Remodelación de cocinas y baños en Copperfield.'
      : 'Kitchen and bathroom remodeling in Copperfield.',
    paragraphs: [
      [
        es
          ? 'Las cocinas de Copperfield a menudo siguen siendo un cuarto aparte en una casa de ladrillo de finales de los setenta o de los ochenta, sobre una losa de concreto convencional. No hay cable de postensado que localizar antes de que un drenaje se pueda mover, y la losa tiene edad suficiente para no estar pareja. Abrir el muro hacia el family room es una pregunta de estructura. Un baño aquí suele ser un baño principal y un baño de pasillo más chico. La impermeabilización va antes de la loseta nueva. Una puerta de vidrio no hace que la regadera sea impermeable.'
          : 'Copperfield kitchens are often still a separate room in a brick house from the late 1970s or the 1980s, on a conventional concrete slab. There is no post-tension cable to locate before a drain can move, and the slab is old enough to be out of level. Opening the wall toward the family room is a structure question. A bath here is usually a primary bath and a smaller hall bath. Waterproofing goes in before the new tile. A glass door does not make a shower waterproof.',
      ],
      [
        es ? 'El detalle de la cocina está en la ' : 'The kitchen detail is on ',
        link(
          locale,
          '/kitchen-remodeling-copperfield-tx',
          es ? 'remodelación de cocinas en Copperfield' : 'kitchen remodeling in Copperfield',
        ),
        es ? '. El detalle del baño está en la ' : '. The bath detail is on ',
        link(
          locale,
          '/bathroom-remodeling-copperfield-tx',
          es ? 'remodelación de baños en Copperfield' : 'bathroom remodeling in Copperfield',
        ),
        es ? '. Las páginas de la ciudad son la ' : '. The city pages are ',
        link(
          locale,
          '/kitchen-remodeling-houston-tx',
          es ? 'remodelación de cocinas en Houston' : 'kitchen remodeling in Houston',
        ),
        es ? ' y la ' : ' and ',
        link(
          locale,
          '/bathroom-remodeling-houston-tx',
          es ? 'remodelación de baños en Houston' : 'bathroom remodeling in Houston',
        ),
        es ? '. Las vistas generales son la ' : '. The overviews are ',
        link(locale, '/kitchen-remodeling', es ? 'remodelación de cocinas' : 'kitchen remodeling'),
        es ? ' y la ' : ' and ',
        link(locale, '/bathroom-remodeling', es ? 'remodelación de baños' : 'bathroom remodeling'),
        '.',
        officeLine(locale),
      ],
      cabinetParagraph(locale),
    ],
    links: neighborLinks(locale),
    timeline: {
      heading: es ? 'Las etapas en estas casas.' : 'The stages in these houses.',
      intro: es
        ? 'Estas son las etapas habituales en una casa de Copperfield. No prometemos un número de días. El estimado nombra la secuencia después de medir esta casa. Copperfield está en la ciudad de Houston, así que un permiso, cuando el trabajo lo pide, sale de Houston. Una asociación en muchas calles revisa el exterior. Una cocina por dentro suele quedar fuera de esa revisión.'
        : 'These are the usual stages in a Copperfield house. We do not promise a number of days. The estimate names the sequence after we measure this house. Copperfield is in the City of Houston, so a permit, when the work needs one, comes from Houston. An association on many streets reviews the exterior. A kitchen inside the house is usually outside that review.',
      steps: es
        ? [
            {
              title: 'Medir la casa de ladrillo',
              body: 'Vemos la cocina, el baño principal y el baño de pasillo, y sentimos la losa. La alfombra ha escondido lomos durante décadas. No tratamos el plano como si fuera una casa nueva de Cypress.',
            },
            {
              title: 'Decidir qué se queda',
              body: 'La cocina puede seguir cerrada y rehacerse por dentro, o el muro hacia el family room puede ser parte del trabajo. El drenaje puede quedarse, o la losa se corta. Las dos elecciones se hacen antes de demoler.',
            },
            {
              title: 'Pedir y luego abrir',
              body: 'Gabinetes, cubiertas, loseta y muebles se piden del plano. Protegemos el resto de la casa. Si el muro o el piso está blando, lo mostramos antes de que el número crezca.',
            },
            {
              title: 'Acabar y recorrer',
              body: 'La piedra se mide después de que los gabinetes están nivelados. En el baño, la membrana va antes de la loseta. Recorremos la cocina y el baño con usted antes de llamar terminado el trabajo.',
            },
          ]
        : [
            {
              title: 'Measure the brick house',
              body: 'We look at the kitchen, the primary bath, and the hall bath, and we feel the slab. Carpet has hidden ridges for decades. We do not treat the plan as if it were a newer Cypress house.',
            },
            {
              title: 'Choose what stays',
              body: 'The kitchen can stay closed and be rebuilt inside that room, or the wall toward the family room can be part of the work. The drain can stay, or the slab is cut. Both choices are made before demolition.',
            },
            {
              title: 'Order, then open',
              body: 'Cabinets, counters, tile, and fixtures are ordered from the plan. We protect the rest of the house. If a wall or a floor is soft, we show you before the number grows.',
            },
            {
              title: 'Finish and walk the rooms',
              body: 'Stone is templated after the cabinets are level. In the bath, the membrane goes in before the tile. We walk the kitchen and the bath with you before we call the work finished.',
            },
          ],
    },
    cost: {
      heading: es ? 'Qué cambia el costo en una casa de Copperfield.' : 'What changes the cost in a Copperfield house.',
      intro: es
        ? [
            'No publicamos un precio de Copperfield. Los rangos de Houston que ya están en el sitio son para planear, no una cotización de esta casa. Una cocina con la misma distribución anda, por lo general, entre $25,000 y $55,000. Un cambio de distribución anda, por lo general, entre $40,000 y $80,000. Un desarme completo anda, por lo general, entre $70,000 y $135,000. Un baño de mueble y acabados anda, por lo general, entre $6,000 y $15,000. Una regadera que conserva el drenaje anda, por lo general, entre $12,000 y $25,000. Un baño que mueve la plomería anda, por lo general, entre $30,000 y $65,000. Lea la ',
            link(locale, '/kitchen-remodel-cost-houston', 'guía de costo de la cocina'),
            ' y la ',
            link(locale, '/bathroom-remodel-cost-houston', 'guía de costo del baño'),
            '. La visita ubica el cuarto.',
          ]
        : [
            'We do not publish a Copperfield price. The Houston ranges already on the site are for planning, not a quote for this house. A same-layout kitchen is typically about $25,000 to $55,000. A layout change is typically about $40,000 to $80,000. A full gut is typically about $70,000 to $135,000. A vanity and finish bath is typically about $6,000 to $15,000. A shower that keeps the drain is typically about $12,000 to $25,000. A bath that moves plumbing is typically about $30,000 to $65,000. Read the ',
            link(locale, '/kitchen-remodel-cost-houston', 'kitchen remodel cost guide'),
            ' and the ',
            link(locale, '/bathroom-remodel-cost-houston', 'bathroom remodel cost guide'),
            '. The visit places the room.',
          ],
      factors: es
        ? [
            {
              title: 'El tamaño',
              body: 'Un pasillo de cocina con dos muros de gabinetes no es una isla larga abierta a la sala. El baño de pasillo no es el baño principal. Cotizamos los cuartos que están.',
            },
            {
              title: 'Cambios de distribución',
              body: 'Dejar la cocina cerrada y el drenaje en su lugar es más chico que abrir el muro o mover el fregadero. Muchas de estas cocinas ya se rehicieron por partes, así que gabinetes, cubiertas y piso pueden ser de décadas distintas. Cotizamos la parte que cambia.',
            },
            {
              title: 'Los materiales',
              body: 'La caja del gabinete, la piedra, la loseta, el vidrio y el mueble son la cuenta visible. La humedad del verano hincha las puertas baratas. Esa elección va en el precio.',
            },
            {
              title: 'Plomería y electricidad',
              body: 'Mover un drenaje en esta losa es un corte de concreto, no una búsqueda de cables. Un circuito nuevo o una campana que sale al exterior es trabajo eléctrico. El permiso, cuando aplica, es de la ciudad de Houston.',
            },
          ]
        : [
            {
              title: 'Size',
              body: 'A galley with two walls of cabinets is not a long island open to the family room. The hall bath is not the primary bath. We price the rooms that are there.',
            },
            {
              title: 'Layout changes',
              body: 'Leaving the kitchen closed and the drain in place is smaller than opening the wall or moving the sink. A lot of these kitchens were redone in pieces, so the cabinets, the counters, and the floor can be from different decades. We price the part that is changing.',
            },
            {
              title: 'Materials',
              body: 'The cabinet box, the stone, the tile, the glass, and the vanity are the visible bill. Summer humidity swells cheap doors. That choice is part of the price.',
            },
            {
              title: 'Plumbing and electrical moves',
              body: 'Moving a drain on this slab is a concrete cut, not a search for cables. A new circuit or a hood that vents outdoors is electrical work. The permit, when it applies, is a City of Houston permit.',
            },
          ],
    },
    projectsHeading: es ? 'Cocinas y baños ya publicados.' : 'Kitchens and baths already on the site.',
    projectsIntro: es
      ? 'Estas páginas son de otras ciudades. Las enlazamos para que se vea el tipo de gabinete, cubierta y regadera, con la ciudad correcta en el nombre.'
      : 'These pages are other cities. We link them so the cabinet, counter, and shower work is visible, with the right city in the name.',
    projects: [kitchenProjects(locale)[0], kitchenProjects(locale)[1], bathProjects(locale)[0]],
  };
}

const byId: Record<InteriorClusterId, (locale: Locale) => InteriorClusterCopy> = {
  'hub-kitchen': hubKitchen,
  'hub-bath': hubBath,
  'houston-kitchen': (locale) => cityKitchen(locale, 'houston'),
  'houston-bath': (locale) => cityBath(locale, 'houston'),
  'copperfield-kitchen': (locale) => cityKitchen(locale, 'copperfield'),
  'copperfield-bath': (locale) => cityBath(locale, 'copperfield'),
  'copperfield-city': copperfieldCity,
};

export function interiorClusterId(serviceSlug: string, areaSlug?: string): InteriorClusterId | null {
  const trade =
    serviceSlug === 'kitchen-remodeling' ? 'kitchen' : serviceSlug === 'bathroom-remodeling' ? 'bath' : null;
  if (!trade) return null;
  if (!areaSlug) return trade === 'kitchen' ? 'hub-kitchen' : 'hub-bath';
  if (areaSlug === 'houston' || areaSlug === 'copperfield') {
    return `${areaSlug}-${trade}` as InteriorClusterId;
  }
  return null;
}

export function getInteriorCluster(id: InteriorClusterId, locale: Locale) {
  return byId[id](locale);
}

function textOf(chunks: Chunk[]) {
  return chunks.map((chunk) => (typeof chunk === 'string' ? chunk : chunk.label)).join('');
}

function clusterBlob(copy: InteriorClusterCopy) {
  return [
    copy.heading,
    ...copy.paragraphs.map(textOf),
    copy.timeline?.heading,
    copy.timeline?.intro,
    ...(copy.timeline?.steps.flatMap((step) => [step.title, step.body]) ?? []),
    copy.cost?.heading,
    copy.cost ? textOf(copy.cost.intro) : '',
    ...(copy.cost?.factors.flatMap((step) => [step.title, step.body]) ?? []),
    copy.projectsHeading,
    copy.projectsIntro,
    ...(copy.projects?.flatMap((project) => [project.label, project.note]) ?? []),
    ...(copy.links?.map((item) => item.label) ?? []),
  ]
    .filter(Boolean)
    .join('\n');
}

for (const id of Object.keys(byId) as InteriorClusterId[]) {
  for (const locale of ['en', 'es'] as const) {
    const blob = clusterBlob(byId[id](locale));
    assertCopyAllowed(locale === 'es' ? `es/${id}` : id, blob);
    if (/free estimate|estimado gratis|281-748-0227|Elite Restorations Inc/i.test(blob)) {
      throw new Error(`${locale}/${id} uses a banned company phrase`);
    }
  }
}
