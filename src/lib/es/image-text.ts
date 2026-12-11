import type { Img } from '@/lib/images';
import { photoAltSpanish } from '@/lib/project-photo-alts';

/** Spanish alt text for photographs shown on Spanish pages. English alts stay on English pages. */
const sentences: Record<string, string> = {
  ...photoAltSpanish,
  'Houston kitchen remodel with a coffered ceiling, twin marble islands and pendant lighting':
    'Remodelación de cocina en Houston con plafón artesonado, dos islas de mármol y luz de colgantes',
  'Houston bathroom remodel with a white double vanity, marble wall and oval mirrors':
    'Remodelación de baño en Houston con tocador doble blanco, muro de mármol y espejos ovalados',
  'Dark wood-look plank floor in a Houston home, running toward black-framed French doors':
    'Piso de tablón con aspecto de madera oscura en una casa de Houston, hacia puertas francesas de marco negro',
  'Example of hail damage on roof ridge caps, hits circled in chalk':
    'Ejemplo de daño por granizo en las tejas de la cumbrera, con los golpes marcados con tiza',
  'Hail bruise on a Houston shingle roof':
    'Golpe de granizo en un techo de tejas de Houston',
  'Example hail test squares chalked on a shingle roof':
    'Ejemplo de cuadros de prueba de granizo marcados con tiza en un techo de tejas',
  'Roofer repairing shingles on a brick Houston home':
    'Techador reparando tejas en una casa de ladrillo en Houston',
  'Roofer on a ladder installing the layer under the shingles on a Houston roof':
    'Techador en una escalera instalando la capa bajo las tejas en un techo de Houston',
  'Aerial view of an emergency tarp covering a Houston roof':
    'Vista aérea de una lona de emergencia cubriendo un techo de Houston',
  'Air movers drying a water-damaged room in a Houston home':
    'Ventiladores de secado en un cuarto de Houston dañado por agua',
  'Downstairs in a Cypress home with the old flooring torn out and the slab exposed':
    'Planta baja de una casa en Cypress con el piso viejo quitado y la losa a la vista',
  'Downstairs room in a Cypress home, prepped and contained, with air movers set out':
    'Cuarto de la planta baja en una casa de Cypress, preparado y contenido, con ventiladores de secado',
  'Self-leveling compound poured on a Cypress slab to flatten it':
    'Compuesto autonivelante vaciado sobre una losa de Cypress para emparejarla',
  'Dining room in a Cypress home with new wood-look luxury vinyl plank flooring':
    'Comedor de una casa en Cypress con piso nuevo de duela de vinil de lujo con aspecto de madera',
  'Living room in a Cypress home with new wood-look luxury vinyl plank flooring':
    'Sala de una casa en Cypress con piso nuevo de duela de vinil de lujo con aspecto de madera',
  'Cypress kitchen sink wall before the remodel, with the cabinets removed, a worn double stainless sink, and the tile floor still in place':
    'Muro de la tarja en una cocina de Cypress antes de la remodelación, con los gabinetes retirados, una tarja doble de acero gastada y la loseta todavía en el piso',
  'Cypress kitchen before the remodel, with a black refrigerator beside a bare counter and the cabinets removed':
    'Cocina en Cypress antes de la remodelación, con un refrigerador negro junto a una cubierta pelada y los gabinetes retirados',
  'Cypress kitchen after the remodel, with shaker-style cabinets, a stainless refrigerator, quartz counters, and an undermount sink by the window':
    'Cocina en Cypress después de la remodelación, con gabinetes estilo shaker, un refrigerador de acero, cubiertas de cuarzo y una tarja empotrada junto a la ventana',
  'Cypress kitchen with new shaker-style cabinets, quartz countertops, and a backsplash':
    'Cocina en Cypress con gabinetes nuevos estilo shaker, cubiertas de cuarzo y backsplash',
  'Cypress kitchen counter with quartz, an undermount stainless sink, and shaker-style cabinets':
    'Cubierta de cocina en Cypress con cuarzo, fregadero de acero empotrado y gabinetes estilo shaker',
  'Stair treads in a Cypress home, finished in the same wood-look as the new flooring':
    'Huellas de escalera en una casa de Cypress, con el mismo aspecto de madera del piso nuevo',
  'Kitchen in a Crosby home with the flooring torn out down to a stained, water-damaged subfloor':
    'Cocina de una casa en Crosby con el piso quitado hasta un contrapiso manchado y dañado por agua',
  'Bathroom in a Crosby home with the floor torn out to a stained, water-damaged subfloor, and a stained hallway floor':
    'Baño de una casa en Crosby con el piso quitado hasta un contrapiso manchado y dañado por agua, y un pasillo manchado',
  'Badly water-stained, damaged wood rafters overhead in a Crosby home':
    'Vigas de madera dañadas y muy manchadas por agua en el techo de una casa en Crosby',
  'A dehumidifier and an air mover drying the bathroom in a Crosby home':
    'Un deshumidificador y un ventilador de secado secando el baño de una casa en Crosby',
  'A dehumidifier drying the kitchen in a Crosby home':
    'Un deshumidificador secando la cocina de una casa en Crosby',
  'Crosby kitchen with new gray shaker-style cabinets, a built-in microwave cabinet, light granite countertops, and a white subway tile backsplash':
    'Cocina en Crosby con gabinetes nuevos estilo shaker grises, un gabinete de microondas empotrado, cubiertas de granito claro y backsplash de loseta subway blanca',
  'Crosby kitchen with gray shaker-style cabinets, light granite countertops, a white subway tile backsplash, and wood-look flooring':
    'Cocina en Crosby con gabinetes estilo shaker grises, cubiertas de granito claro, backsplash de loseta subway blanca y piso con aspecto de madera',
  'New tub in a Crosby bathroom with a white marble-look wall surround and matte black shower fixtures':
    'Tina nueva en un baño de Crosby con muro de aspecto mármol blanco y grifería de regadera negro mate',
  'Crosby bathroom with a new vanity, a granite top, wood-look flooring, a new tub, and a white marble-look wall surround':
    'Baño en Crosby con tocador nuevo, cubierta de granito, piso con aspecto de madera, tina nueva y muro de aspecto mármol blanco',
  'Open hot tub on a gray composite deck built by Elite Restorations in Katy, TX, with trees beyond a black fence.':
    'Tina de hidromasaje abierta sobre un deck de composite gris construido por Elite Restorations en Katy, TX, con árboles más allá de una cerca negra.',
  'Finished composite deck and closed hot tub platform with dark fascia and red rock, built by Elite Restorations in Katy, TX.':
    'Deck de composite terminado y plataforma con la tina de hidromasaje cerrada, con cenefa oscura y piedra roja, construido por Elite Restorations en Katy, TX.',
  'Angled view of an open hot tub on composite deck boards built by Elite Restorations in Katy, TX.':
    'Vista en ángulo de una tina de hidromasaje abierta sobre tablas de deck de composite construidas por Elite Restorations en Katy, TX.',
  'Composite deck with built-in steps and an open hot tub, seen from the yard, built by Elite Restorations in Katy, TX.':
    'Deck de composite con escalones integrados y una tina de hidromasaje abierta, visto desde el patio, construido por Elite Restorations en Katy, TX.',
  'Close-up of the composite deck corner, dark fascia, and built-in steps built by Elite Restorations in Katy, TX.':
    'Detalle de la esquina del deck de composite, la cenefa oscura y los escalones integrados construidos por Elite Restorations en Katy, TX.',
  'Full-length view of a composite deck and closed hot tub along the back of a house in Katy, TX, built by Elite Restorations.':
    'Vista a lo largo de un deck de composite y una tina de hidromasaje cerrada en la parte de atrás de una casa en Katy, TX, construido por Elite Restorations.',
  'Custom walk-in closet in Katy, TX with double hanging rods and a pull-down wardrobe lift in an espresso finish':
    'Clóset a medida en Katy, TX, con dos barras de colgado y un elevador de ropa en acabado espresso',
  'Built-in espresso dresser with twelve drawers and brushed nickel bar pulls, plus open shelves above, in a Katy, TX walk-in closet':
    'Cómoda empotrada espresso de doce cajones y jaladeras de níquel cepillado, con entrepaños abiertos arriba, en un clóset de Katy, TX',
  'Floor-to-ceiling espresso shoe shelving beside a built-in dresser in a custom walk-in closet in Katy, TX':
    'Zapatera espresso de piso a techo junto a una cómoda empotrada en un clóset a medida de Katy, TX',
  'Square rain shower head over large white and gray marble-look tile, with a recessed niche lined in hex mosaic, in a Katy bathroom finished by Elite Restorations.':
    'Regadera cuadrada de lluvia sobre loseta grande blanca y gris con aspecto de mármol, con un nicho empotrado de mosaico hexagonal, en un baño de Katy terminado por Elite Restorations.',
  'Frameless glass walk-in shower in Katy, TX, with marble-look walls, a rain shower head, a handheld, two mosaic niches, a pebble floor, a built-in bench, and a glass-block window, finished by Elite Restorations.':
    'Ducha de vidrio sin marco en Katy, TX, con paredes de aspecto mármol, regadera de lluvia, regadera de mano, dos nichos de mosaico, piso de piedritas, banca integrada y una ventana de bloques de vidrio, terminada por Elite Restorations.',
  'Walk-in shower in Katy with a rain shower head, a handheld, a built-in bench, and a glass-block window, lined in large marble-look tile, finished by Elite Restorations.':
    'Ducha en Katy con regadera de lluvia, regadera de mano, banca integrada y una ventana de bloques de vidrio, revestida de loseta grande con aspecto de mármol, terminada por Elite Restorations.',
  'Frameless glass shower in Katy, TX, with marble-look walls, two recessed mosaic niches, a built-in bench, a pebble mosaic floor, and a square drain, finished by Elite Restorations.':
    'Ducha de vidrio sin marco en Katy, TX, con paredes de aspecto mármol, dos nichos de mosaico, banca integrada, piso de piedritas y coladera cuadrada, terminada por Elite Restorations.',
  'Corner jetted tub with a marble-look deck and tiled apron beside a glass-block window, next to a pebble mosaic shower floor, in a Katy bathroom by Elite Restorations.':
    'Tina de hidromasaje de esquina con cubierta de aspecto mármol y frente de loseta, junto a una ventana de bloques de vidrio y el piso de piedritas de la ducha, en un baño de Katy hecho por Elite Restorations.',
  'White corner jetted tub on a marble-look deck with a tiled apron, a glass-block window, and large floor tile, in a Katy, TX bathroom finished by Elite Restorations.':
    'Tina de hidromasaje blanca de esquina sobre una cubierta de aspecto mármol, con frente de loseta, una ventana de bloques de vidrio y loseta grande en el piso, en un baño de Katy, TX, terminado por Elite Restorations.',
  'Elite Restorations dumpster trailer parked in front of a two-story stone home in Katy, TX, with the crew on the brown shingle roof':
    'Remolque de escombro de Elite Restorations frente a una casa de piedra de dos pisos en Katy, TX, con la cuadrilla sobre un techo de tejas marrones',
  'Elite Restorations crew tearing the old roof off down to the decking on a two-story stone home in Katy, TX, with a Ford F-250 and dumpster trailer in the driveway':
    'Cuadrilla de Elite Restorations retirando el techo viejo hasta el entablado de una casa de piedra de dos pisos en Katy, TX, con una pickup Ford F-250 y el remolque en la entrada',
  'Elite Restorations crew installing brown architectural shingles on a stone home in Katy, TX, above a white pergola':
    'Cuadrilla de Elite Restorations instalando tejas arquitectónicas marrones en una casa de piedra en Katy, TX, sobre una pérgola blanca',
  "Restroom tile and wall-mounted urinals at Little Woodrow's on the Katy Freeway":
    "Loseta de baño y urinarios de pared en Little Woodrow's en la Katy Freeway",
  "Restroom tile and sinks at Little Woodrow's on the Katy Freeway":
    "Loseta de baño y lavabos en Little Woodrow's en la Katy Freeway",
  "New flooring in the bar area at Little Woodrow's on the Katy Freeway":
    "Piso nuevo en el área del bar de Little Woodrow's en la Katy Freeway",
  "New flooring and wall paneling in the bar area at Little Woodrow's on the Katy Freeway":
    "Piso nuevo y paneles de muro en el área del bar de Little Woodrow's en la Katy Freeway",
  'Wood-look plank flooring meeting carpet at a doorway in a Katy, Texas home, with another doorway opening to a tiled room':
    'Piso de tablón con aspecto de madera que encuentra la alfombra en una puerta, en una casa de Katy, Texas, con otra puerta hacia un cuarto de loseta',
  'Wood-look flooring in a living room in Katy, Texas, in front of a stone fireplace with a wood mantel':
    'Piso con aspecto de madera en la sala de una casa de Katy, Texas, frente a una chimenea de piedra con repisa de madera',
  'Wood-look flooring in a living room in Katy, Texas, beside a kitchen island, with windows and a tiled floor beyond':
    'Piso con aspecto de madera en la sala de una casa de Katy, Texas, junto a la isla de la cocina, con ventanas y loseta más allá',
  'Wood-look flooring on an upstairs landing in a Katy, Texas home, next to carpeted stairs':
    'Piso con aspecto de madera en el descanso de arriba de una casa de Katy, Texas, junto a una escalera con alfombra',
  'Wood-look flooring through an open room with columns in a Katy, Texas home':
    'Piso con aspecto de madera en un cuarto abierto con columnas, en una casa de Katy, Texas',
  'Wood-look flooring in a bedroom, seen through a doorway, in a Katy, Texas home':
    'Piso con aspecto de madera en una recámara, visto desde la puerta, en una casa de Katy, Texas',
  'Wood-look flooring in a living room in Katy, Texas, beside carpeted stairs and a stone fireplace':
    'Piso con aspecto de madera en la sala de una casa de Katy, Texas, junto a una escalera con alfombra y una chimenea de piedra',
  'Finished kitchen with a navy island, white cabinets, and a farmhouse sink':
    'Cocina terminada con isla azul marino, gabinetes blancos y un fregadero de granja',
  'White kitchen with a quartz island and a tile backsplash':
    'Cocina blanca con isla de cuarzo y backsplash de loseta',
  'Arabesque tile backsplash above a light stone counter':
    'Backsplash de loseta arabesca sobre una cubierta de piedra clara',
  'Marble shower with a frameless glass door':
    'Regadera de mármol con puerta de vidrio sin marco',
  'Marble shower wall with a rain head and a tiled niche':
    'Muro de regadera de mármol con regadera de lluvia y un nicho de loseta',
  'Painted navy vanity with gold pulls and a vessel sink':
    'Tocador azul marino pintado con jaladeras doradas y lavabo de vaso',
  'Light wood plank flooring in an empty finished room':
    'Piso de tablón de madera clara en un cuarto terminado y vacío',
  'Patterned tile floor seen through a doorway':
    'Piso de loseta con patrón visto desde una puerta',
  'Wood-look plank flooring in a bright finished room':
    'Piso de tablón con aspecto de madera en un cuarto terminado y luminoso',
  'Wood plank flooring across a stair landing':
    'Piso de tablón de madera en un descanso de escalera',
  'Stair rail and geometric wall paneling':
    'Barandal de escalera y paneles geométricos de muro',
  'Marble fireplace wall in a finished living room':
    'Muro de chimenea de mármol en una sala terminada',
  'Finished architectural shingles on a stone-veneer gable':
    'Tejas arquitectónicas terminadas en un hastial de revestimiento de piedra',
  'Finished multi-gable shingle roof on a brick house':
    'Techo de teja terminado, de varios hastiales, en una casa de ladrillo',
  'Emergency tarp secured across a residential roof':
    'Lona de emergencia sujeta sobre un techo de casa',
  'Finished board-and-batten siding and brick at a house corner':
    'Siding de tabla y listón terminado y ladrillo en la esquina de una casa',
  'Composite deck boards': 'Tablas de deck de composite',
  'Finished kitchen with white cabinets, a lantern-tile backsplash, and a marble floor':
    'Cocina terminada con gabinetes blancos, backsplash de loseta de farol y piso de mármol',
  'Finished shingle roof on a brick Houston home':
    'Techo de teja terminado en una casa de ladrillo en Houston',
  'Brick Houston home with a multi-gable shingle roof':
    'Casa de ladrillo en Houston con un techo de teja de varios hastiales',
  'Gabled shingle roof and attic vent on a brick Houston home':
    'Techo de teja a dos aguas y ventila de ático en una casa de ladrillo en Houston',
  'Brick Houston house with missing roof shingles':
    'Casa de ladrillo en Houston con tejas faltantes',
  'Roofer on a ladder installing underlayment on a Houston roof':
    'Techador en una escalera instalando la capa bajo las tejas en un techo de Houston',
  'Roofers installing white underlayment on a Houston house, one on a ladder at the eave and another standing on the roof':
    'Techadores instalando la capa blanca bajo las tejas en una casa de Houston, uno en una escalera en el alero y otro de pie sobre el techo',
  'Stone-veneer Houston home with a gabled shingle roof':
    'Casa de Houston con revestimiento de piedra y techo de teja a dos aguas',
  'Two-story stone Houston home with a shingle roof':
    'Casa de piedra de dos pisos en Houston con techo de teja',
  'Shingle roof meeting white siding on a Houston home':
    'Techo de teja encontrando siding blanco en una casa de Houston',
  'Shingle roof above a backyard pool at a Houston home':
    'Techo de teja sobre una alberca de patio en una casa de Houston',
  'Aerial view of a tarp on a complex Houston roof':
    'Vista aérea de una lona en un techo complejo de Houston',
  'Tarp covering part of a Houston roof':
    'Lona cubriendo parte de un techo de Houston',
  'Board-and-batten siding on a Houston home':
    'Siding de tabla y listón en una casa de Houston',
  'Finished exterior corner and trim on a Houston home':
    'Esquina exterior terminada y moldura en una casa de Houston',
  'Exterior siding work in progress on a Houston home':
    'Trabajo de siding exterior en proceso en una casa de Houston',
  'Soffit and exterior light at the eave of a Houston home':
    'Sofito y luz exterior en el alero de una casa de Houston',
  'Rear deck and glass doors on a Houston home':
    'Deck trasero y puertas de vidrio en una casa de Houston',
  'Kitchen island and farmhouse sink in a Houston kitchen remodel':
    'Isla de cocina y fregadero de granja en una remodelación de cocina en Houston',
  'Bathroom vanity and marble floor in a Houston bathroom remodel':
    'Tocador de baño y piso de mármol en una remodelación de baño en Houston',
  'Painted charcoal walls in a Houston powder room':
    'Muros carbón pintados en un baño de visitas en Houston',
  'Air movers drying a Houston property during water damage restoration':
    'Ventiladores de secado en una propiedad de Houston durante una restauración por daño de agua',
  'Houston kitchen remodel with a coffered ceiling, marble island and pendant lighting':
    'Remodelación de cocina en Houston con plafón artesonado, isla de mármol y luz de colgantes',
  'Houston bathroom remodel with a marble shower and frameless glass door':
    'Remodelación de baño en Houston con regadera de mármol y puerta de vidrio sin marco',
  'Ceramic tile backsplash above a marble counter in a Houston kitchen':
    'Backsplash de loseta cerámica sobre una cubierta de mármol en una cocina de Houston',
  'Quartz kitchen island in a Houston kitchen remodel':
    'Isla de cocina de cuarzo en una remodelación de cocina en Houston',
  'Light wood plank flooring in a Houston home':
    'Piso de tablón de madera clara en una casa de Houston',
  'Patterned tile floor in a Houston home':
    'Piso de loseta con patrón en una casa de Houston',
  'Wood-look vinyl plank flooring in a Houston home':
    'Piso de duela de vinil con aspecto de madera en una casa de Houston',
  'Chevron laminate flooring in a Houston home':
    'Piso laminado en chevrón en una casa de Houston',
  'Staircase millwork in a Houston home':
    'Moldura de escalera en una casa de Houston',
  'Tile fireplace surround in a Houston living room':
    'Marco de chimenea de loseta en una sala de Houston',
  'Finished roof on a brick home in Houston':
    'Techo terminado en una casa de ladrillo en Houston',
  'Emergency roof tarp secured on a Houston home after storm damage':
    'Lona de emergencia en el techo de una casa de Houston después de daño por tormenta',
  'Air movers drying a Houston home during water damage restoration':
    'Ventiladores de secado en una casa de Houston durante una restauración por daño de agua',
  'Painted powder room in a Houston home after drywall repair':
    'Baño de visitas pintado en una casa de Houston después de reparar el drywall',
  'George Rodriguez with Wendy': 'George Rodriguez con Wendy',
  'Peaches, cherry tomatoes, and blackberries on a kitchen counter':
    'Duraznos, tomates cherry y zarzamoras sobre una cubierta de cocina',
  'A basket of peaches, blackberries, and cherry tomatoes':
    'Una canasta de duraznos, zarzamoras y tomates cherry',
  'George Rodriguez with Tilman Fertitta': 'George Rodriguez con Tilman Fertitta',
  'The Rodriguez family at a graduation ceremony':
    'La familia Rodriguez en una ceremonia de graduación',
  'George Rodriguez with Mayor Sylvester Turner':
    'George Rodriguez con el alcalde Sylvester Turner',
  'George Rodriguez with his softball team after a fall championship':
    'George Rodriguez con su equipo de softball después de un campeonato de otoño',
  'George Rodriguez with a teammate at a softball field':
    'George Rodriguez con un compañero de equipo en un campo de softball',
  'Daniela Morris, personal assistant': 'Daniela Morris, asistente personal',
  'Norma Escalante, project manager and project coordinator':
    'Norma Escalante, gerente y coordinadora de proyectos',
  'Michael Hanson, sales representative and project manager':
    'Michael Hanson, representante de ventas y gerente de proyecto',
  'Kitchen remodel in Houston with a vaulted ceiling and a waterfall island':
    'Remodelación de cocina en Houston con plafón abovedado y una isla en cascada',
  'Houston kitchen remodel with a marble island and crystal pendants':
    'Remodelación de cocina en Houston con isla de mármol y colgantes de cristal',
  'Linear marble fireplace wall in a Houston living room':
    'Muro de chimenea de mármol lineal en una sala de Houston',
  'Roofer working on a brick and cream-siding home on a sunny day':
    'Techador trabajando en una casa de ladrillo y siding crema en un día soleado',
  'Close detail of dark espresso wood plank flooring':
    'Detalle cercano de un piso de tablón de madera espresso oscura',
  'Home exterior mid-project with ladders and new siding going up':
    'Exterior de una casa a media obra, con escaleras y siding nuevo',
  'Roofer on a ladder laying the felt on the wood under the shingles':
    'Techador en una escalera poniendo el fieltro sobre la madera bajo las tejas',
  'Detail of a gold faucet against tile in a finished kitchen':
    'Detalle de una llave dorada contra la loseta en una cocina terminada',
  'Finished bathroom with a freestanding tub beside a window':
    'Baño terminado con una tina independiente junto a una ventana',
  'Freestanding tub, marble walls, and a glass shower in a Houston bathroom remodel':
    'Tina independiente, muros de mármol y una regadera de vidrio en una remodelación de baño en Houston',
  'Exterior work in progress on a Houston home':
    'Trabajo exterior en proceso en una casa de Houston',
  'Finished exterior corner of a Houston home':
    'Esquina exterior terminada de una casa de Houston',
  'Houston home exterior with board-and-batten siding':
    'Exterior de una casa de Houston con siding de tabla y listón',
};

const labels: Record<string, string> = {
  'Kitchen remodel': 'Remodelación de cocina',
  'Bathroom remodel': 'Remodelación de baño',
  Flooring: 'Piso',
  'Tile fireplace': 'Chimenea de loseta',
  Backsplash: 'Backsplash',
  Carpentry: 'Carpintería',
  Roofing: 'Techo',
  'Emergency roofing': 'Techo de emergencia',
  'Water damage restoration': 'Restauración por daño de agua',
  'Cypress project': 'Proyecto en Cypress',
  'Katy re-roof': 'Cambio de techo en Katy',
  "Little Woodrow's": "Little Woodrow's",
  'Katy closet': 'Clóset en Katy',
  'Katy bathroom': 'Baño en Katy',
  'Katy deck': 'Deck en Katy',
  'Crosby project': 'Proyecto en Crosby',
  Siding: 'Siding',
};

const words: Record<string, string> = {
  coffered: 'artesonado',
  ceiling: 'plafón',
  island: 'isla',
  shaker: 'shaker',
  kitchen: 'cocina',
  lantern: 'farol',
  chandelier: 'araña',
  crystal: 'cristal',
  pendants: 'colgantes',
  pendant: 'colgante',
  marble: 'mármol',
  dark: 'oscuro',
  white: 'blanco',
  cabinets: 'gabinetes',
  gray: 'gris',
  backsplash: 'backsplash',
  diagonal: 'diagonal',
  tile: 'loseta',
  floor: 'piso',
  beamed: 'con vigas',
  wide: 'amplio',
  square: 'cuadrado',
  slat: 'listón',
  detail: 'detalle',
  wood: 'madera',
  hood: 'campana',
  light: 'claro',
  gold: 'dorado',
  vaulted: 'abovedado',
  waterfall: 'cascada',
  open: 'abierto',
  plan: 'plano',
  brass: 'latón',
  dome: 'cúpula',
  black: 'negro',
  lit: 'iluminado',
  glass: 'vidrio',
  globe: 'globo',
  range: 'estufa',
  cooking: 'de cocina',
  wall: 'muro',
  gooseneck: 'cuello de ganso',
  faucet: 'llave',
  navy: 'azul marino',
  farmhouse: 'de granja',
  sink: 'fregadero',
  lower: 'inferiores',
  hallway: 'pasillo',
  quartz: 'cuarzo',
  woven: 'tejidas',
  shades: 'persianas',
  shower: 'regadera',
  frameless: 'sin marco',
  door: 'puerta',
  patterned: 'con patrón',
  block: 'bloque',
  pebble: 'piedritas',
  niches: 'nichos',
  herringbone: 'en espiga',
  niche: 'nicho',
  large: 'grande',
  format: 'formato',
  handheld: 'de mano',
  body: 'cuerpo',
  jets: 'chorros',
  matte: 'mate',
  tub: 'tina',
  and: 'y',
  primary: 'principal',
  bath: 'baño',
  teal: 'verde azulado',
  freestanding: 'independiente',
  window: 'ventana',
  vanity: 'tocador',
  oval: 'ovalados',
  mirrors: 'espejos',
  classic: 'clásico',
  double: 'doble',
  arched: 'arqueados',
  view: 'vista',
  pulls: 'jaladeras',
  taupe: 'taupe',
  linen: 'lino',
  cabinet: 'gabinete',
  mosaic: 'mosaico',
  fixtures: 'grifería',
  hex: 'hexagonal',
  accent: 'acento',
  charcoal: 'carbón',
  doorway: 'entrada',
  powder: 'de visitas',
  room: 'cuarto',
  walls: 'muros',
  cream: 'crema',
  wallpaper: 'papel tapiz',
  floors: 'pisos',
  french: 'francesas',
  doors: 'puertas',
  encaustic: 'encáustico',
  style: 'estilo',
  plank: 'tablón',
  empty: 'vacío',
  windows: 'ventanas',
  chevron: 'chevrón',
  espresso: 'espresso',
  closeup: 'de cerca',
  bright: 'luminoso',
  stair: 'escalera',
  landing: 'descanso',
  hardwood: 'madera dura',
  entry: 'entrada',
  arch: 'arco',
  stone: 'piedra',
  look: 'aspecto',
  into: 'hacia',
  linear: 'lineal',
  surround: 'marco',
  mantel: 'repisa',
  garland: 'guirnalda',
  tall: 'alto',
  great: 'gran',
  shelving: 'entrepaños',
  ornate: 'ornamentada',
  ceramic: 'cerámica',
  counter: 'cubierta',
  behind: 'detrás',
  geometric: 'geométrico',
  oven: 'horno',
  millwork: 'moldura',
  treads: 'huellas',
  paneling: 'paneles',
  exposed: 'expuestas',
  beams: 'vigas',
  brick: 'ladrillo',
  home: 'casa',
  gable: 'hastial',
  attic: 'ático',
  vent: 'ventila',
  missing: 'faltantes',
  shingles: 'tejas',
  roofer: 'techador',
  ladder: 'escalera',
  underlayment: 'capa bajo las tejas',
  veneer: 'revestimiento',
  two: 'dos',
  story: 'pisos',
  siding: 'siding',
  backyard: 'patio',
  pool: 'alberca',
  aerial: 'aérea',
  tarp: 'lona',
  complex: 'complejo',
  partial: 'parcial',
  full: 'completo',
  air: 'aire',
  movers: 'ventiladores',
  drying: 'secado',
  board: 'tabla',
  batten: 'listón',
  finished: 'terminado',
  exterior: 'exterior',
  corner: 'esquina',
  progress: 'en proceso',
  upgrade: 'mejora',
  soffit: 'sofito',
  sconce: 'lámpara',
  rear: 'trasero',
  deck: 'deck',
  in: 'en',
  over: 'sobre',
  showerheads: 'regaderas',
  terracotta: 'terracota',
  height: 'altura',
  multi: 'varios',
  house: 'casa',
};

export function spanishImageText(english: string) {
  const known = sentences[english];
  if (known) return known;
  const match = /^(.*) in Houston: (.*)$/.exec(english);
  if (!match) return english;
  const label = labels[match[1]];
  if (!label) return english;
  const rest = match[2]
    .split(' ')
    .map((word) => words[word] ?? word)
    .join(' ');
  return `${label} en Houston: ${rest}`;
}

export function withSpanishImage<T extends Img>(image: T): T {
  const alt = spanishImageText(image.alt);
  if (alt === image.alt) return image;
  return { ...image, alt };
}
