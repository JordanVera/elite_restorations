import { assertCopyAllowed } from '@/lib/copy-guards';
import { img, type Img } from '@/lib/images';
import { fitDescription, titleFits } from '@/lib/seo';
import { site } from '@/lib/site';

const phone = site.phone.display;

export type TextLink = { href: string; label: string };

export type DecisionCard = {
  id: string;
  eyebrow: string;
  title: string;
  ifLabel: string;
  ifLine: string;
  thenLabel: string;
  thenLine: string;
  body: string;
  action: TextLink & { phone?: boolean };
  links: readonly TextLink[];
};

export type CompareRow = {
  label: string;
  remodel: string;
  restoration: string;
  both: string;
};

export type ExampleCard = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  also?: TextLink;
  image: Img;
};

export type RestorationVsRemodelCopy = {
  locale: 'en' | 'es';
  path: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: readonly [string, string];
  lede: string;
  crumb: string;
  parentCrumb: TextLink;
  homeCrumb?: TextLink;
  callLabel: string;
  estimateLabel: string;
  estimateHref: string;
  decisionEyebrow: string;
  decisionHeading: string;
  decisionIntro: string;
  cards: readonly [DecisionCard, DecisionCard, DecisionCard];
  gridEyebrow: string;
  gridHeading: string;
  gridCaption: string;
  gridHint: string;
  columns: readonly [string, string, string];
  rows: readonly CompareRow[];
  examplesEyebrow: string;
  examplesHeading: string;
  examplesIntro: string;
  examples: readonly ExampleCard[];
  insuranceEyebrow: string;
  insuranceHeading: string;
  insuranceParagraphs: readonly string[];
  insuranceLinks: readonly TextLink[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: readonly { q: string; a: string }[];
  relatedHeading: string;
  related: readonly TextLink[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  ctaHref: string;
  textLabel: string;
};

const kitchenCypress = '/images/projects/cypress/06-after-kitchen.jpg';
const airMovers = '/images/projects/restoration/air-movers-drying.jpg';
const crosbyKitchen = '/images/projects/crosby/06-after-kitchen.jpg';

export const restorationVsRemodelEn: RestorationVsRemodelCopy = {
  locale: 'en',
  path: '/restoration-vs-remodel',
  metaTitle: 'Restoration vs. Remodel',
  description:
    'Kitchen, bath, and floor remodeling in Houston comes first. Water damage restoration is for water in the house now. Call (713) 909-0034.',
  eyebrow: 'Remodeling first',
  title: ['Restoration,', 'or a remodel?'],
  lede:
    'Kitchen, bathroom, and flooring remodeling is the work you plan while the house is dry. Water damage restoration is the work that starts because water is already in the house. This page is how to tell them apart, and what to do when a loss and a new room show up together.',
  crumb: 'Restoration or a remodel',
  parentCrumb: { href: '/services', label: 'Services' },
  callLabel: `Water in the house? Call ${phone}`,
  estimateLabel: 'Request an estimate',
  estimateHref: '/contact',
  decisionEyebrow: 'Start here',
  decisionHeading: 'Which service do you need right now?',
  decisionIntro: `Pick the card that matches the house tonight. A dry kitchen, bathroom, or floor you want to change is a remodel. Water on the floor is restoration. A wet house you also want rebuilt differently is both, and drying comes first. Visits are scheduled from our office in west Houston. Call ${phone}. Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed.`,
  cards: [
    {
      id: 'remodel',
      eyebrow: 'Planned',
      title: 'Remodeling',
      ifLabel: 'If',
      ifLine: 'The kitchen, bathroom, or floors are dry, and you want them changed.',
      thenLabel: 'Then',
      thenLine:
        'Request an estimate and describe the rooms. Nothing has to be broken for a remodel to make sense.',
      body: 'Kitchens, bathrooms, and flooring lead the work: wood, tile, vinyl, and laminate. Layout, cabinets, a shower, and the floor you want to live with. We schedule that visit from our office in west Houston.',
      action: { href: '/contact', label: 'Request an estimate' },
      links: [
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
        { href: '/wood-flooring', label: 'Wood flooring' },
        { href: '/tile-flooring', label: 'Tile flooring' },
        { href: '/vinyl-flooring', label: 'Vinyl flooring' },
        { href: '/laminate-flooring', label: 'Laminate flooring' },
        { href: '/services', label: 'All services' },
      ],
    },
    {
      id: 'restoration',
      eyebrow: 'Emergency',
      title: 'Water damage restoration',
      ifLabel: 'If',
      ifLine:
        'Water is on the floor, a pipe burst, an appliance leaked, or rain is coming through the roof.',
      thenLabel: 'Then',
      thenLine: `Call ${phone}. Stop more water only if you can do it safely. Stay out of standing water near outlets and the breaker panel.`,
      body: 'The first job is rapid mitigation: find the water, get standing water out, and dry the structure with air movers and dehumidifiers. Repairs wait until it is dry. A claim is often open. We document the damage and give your insurer a repair estimate. We are not public adjusters. Your insurer decides coverage and payment.',
      action: { href: site.phone.href, label: `Call ${phone}`, phone: true },
      links: [
        { href: '/water-damage-restoration', label: 'Water damage restoration' },
        { href: '/emergency', label: 'Emergency help' },
      ],
    },
    {
      id: 'both',
      eyebrow: 'In this order',
      title: 'Restoration, then a remodel',
      ifLabel: 'If',
      ifLine: 'The house is wet, and you also want the rooms rebuilt differently.',
      thenLabel: 'Then',
      thenLine:
        'Stabilize and dry first. Talk about the new kitchen, bathroom, or floors while drying is underway. New finishes go in after the structure is dry.',
      body: 'A wet slab will show through a new floor. A wall closed over damp material stays a problem. We measure moisture, remove standing water, and dry what the water reached. The rebuild can then be better than the room that got wet: different cabinets, a different shower, a different floor. The loss and the upgrades stay on separate lines.',
      action: { href: site.phone.href, label: `Call ${phone}`, phone: true },
      links: [
        { href: '/water-damage-restoration', label: 'Start with water damage restoration' },
        { href: '/kitchen-remodeling', label: 'Kitchen remodeling after it is dry' },
        { href: '/bathroom-remodeling', label: 'Bathroom remodeling after it is dry' },
        { href: '/contact', label: 'Request an estimate for the remodel' },
      ],
    },
  ],
  gridEyebrow: 'Side by side',
  gridHeading: 'The same house, three different starts.',
  gridCaption: 'Compare remodeling, water damage restoration, and doing both in order.',
  gridHint: 'On a phone, swipe sideways to compare the three columns.',
  columns: ['Remodeling', 'Water damage restoration', 'Both'],
  rows: [
    {
      label: 'When',
      remodel: 'You plan it. The rooms are dry.',
      restoration: 'Water is in the house now, or it just was.',
      both: 'A loss happened, and you want the rooms to come back different.',
    },
    {
      label: 'What the work is',
      remodel: 'Kitchens, bathrooms, and floors you choose: wood, tile, vinyl, or laminate.',
      restoration:
        'Stop more water, extract what is standing, and dry the structure before any new finish.',
      both: 'Dry-out and stabilization first. The remodel is the part you add on purpose.',
    },
    {
      label: 'Pace',
      remodel: 'A scheduled visit. We look at the rooms and write the work you want.',
      restoration: `As soon as we can get there. Call ${phone} if water is still coming in.`,
      both: 'Drying does not wait on cabinet samples. The remodel is scheduled after the structure is dry.',
    },
    {
      label: 'How it is hired',
      remodel: 'You hire the construction. A planned remodel is not a claim.',
      restoration:
        'Often insurance is involved. We send our estimate to your insurance company for approval and work through it with the adjuster. We are not public adjusters. Your insurer decides coverage and payment.',
      both: 'The dry-out can go with a claim. Upgrades beyond the damaged finishes are a remodel you hire. We are not public adjusters.',
    },
    {
      label: 'First step',
      remodel: 'Describe the kitchen, bathroom, or floors and request an estimate.',
      restoration: `Call ${phone}, or open the water damage restoration page.`,
      both: `Call ${phone} for the water. Request an estimate for the rooms once drying has started.`,
    },
  ],
  examplesEyebrow: 'On real houses',
  examplesHeading: 'What each path looked like.',
  examplesIntro:
    'These are jobs already on this site. They are not a tally, and they are not a promise about the next house.',
  examples: [
    {
      eyebrow: 'A remodel',
      title: 'A kitchen and floors in Cypress, and a bath in Katy',
      body: 'In October 2026 we finished the downstairs of a house in BlackHorse Ranch, Cypress. The old flooring came out, the rooms were contained while the slab was flattened with self-leveling compound, and wood-look luxury vinyl went into the dining room and living room. The stairs got new treads in that same finish. The kitchen got shaker cabinets, quartz countertops, a backsplash, and an undermount stainless sink. That house was not a dry-out after a loss. In February 2025 we also finished a marble-look bathroom in Katy: a frameless glass walk-in shower and a corner jetted tub. That was a bath someone planned.',
      href: '/projects/blackhorse-ranch-cypress',
      linkLabel: 'Cypress kitchen and floors',
      also: { href: '/projects/katy-marble-bathroom', label: 'Katy bathroom' },
      image: img(
        kitchenCypress,
        'Shaker kitchen with quartz counters in a Cypress house, finished October 2026',
      ),
    },
    {
      eyebrow: 'Restoration',
      title: 'Tarps and drying, before any rebuild',
      body: 'The storm and water project on this site is the first part of a loss: tarps secured over full and partial roofs so the next rain stays out, and air movers drying a room after water got in. That work is practical and time-sensitive. It comes before cabinets, tile, or a new floor. If this is the house tonight, call. The rebuild is a later conversation.',
      href: '/projects/storm-and-water-response',
      linkLabel: 'Storm and water response',
      image: img(airMovers, 'Air movers drying a room after water got in'),
    },
    {
      eyebrow: 'Both, in order',
      title: 'Crosby: dry the house, then the kitchen and bath',
      body: 'Water damage was found in January 2025 at a house in Crosby. The kitchen flooring came out down to a stained, water-damaged subfloor. The bathroom and hallway floors were stained. The wood framing overhead was badly water-stained. Drying and repairs ran from February to March 2025. Dehumidifiers and air movers dried the bathroom and the kitchen. The work was finished in April 2025. The kitchen came back with gray shaker cabinets, light granite countertops, a white subway tile backsplash, a built-in microwave cabinet, and wood-look luxury vinyl. The bathroom came back with a new tub, a white marble-look wall surround, matte black shower fixtures, a new vanity with a granite top, and the same wood-look floor. Drying first. The rooms after that.',
      href: '/projects/crosby-water-damage',
      linkLabel: 'Crosby water damage and rebuild',
      image: img(
        crosbyKitchen,
        'Gray shaker kitchen in Crosby after drying and a rebuild, finished April 2025',
      ),
    },
  ],
  insuranceEyebrow: 'Insurance',
  insuranceHeading: 'A claim is not a remodel.',
  insuranceParagraphs: [
    'When a loss may be covered, Elite works with your insurance company as your contractor, documents the damage, and gives your insurer a repair estimate. We send our estimate to your insurance company for approval and work through it with the adjuster. We are not public adjusters. Your insurer decides coverage and payment. We do not promise an approval or a dollar amount.',
    'A kitchen, bathroom, or floor you are planning while the house is dry is construction. It is not a claim. If the same house needs both, the dry-out and the upgrades stay written as separate work. Stopping more water does not wait on that paperwork.',
  ],
  insuranceLinks: [
    { href: '/insurance-claims', label: 'Insurance claims help' },
    { href: '/water-damage-restoration', label: 'Water damage restoration' },
    { href: '/contact', label: 'Request an estimate' },
  ],
  faqEyebrow: 'Questions',
  faqHeading: 'Good to know before you call.',
  faqs: [
    {
      q: 'What is the difference between restoration and a remodel?',
      a: 'A remodel changes a kitchen, a bathroom, or the floors because you want them changed. Water damage restoration starts because water is already in the house. The first job is to stop more water and dry the structure. New finishes come after that.',
    },
    {
      q: 'Which one do I need tonight?',
      a: `If water is on the floor, a pipe burst, or rain is coming in, call ${phone} and open water damage restoration. If the house is dry and you want a new kitchen, bathroom, or floor, request an estimate and describe the room. If both are true, call first.`,
    },
    {
      q: 'Can the remodel start while the house is still wet?',
      a: 'No. Cabinets, tile, and new floors wait until the structure is dry. We can talk about the new layout while the air movers are running. We do not close finishes over damp material.',
    },
    {
      q: 'Do you handle the insurance claim?',
      a: 'We document the damage and give your insurer a repair estimate. We send our estimate to your insurance company for approval and work through it with the adjuster. We are not public adjusters. Your insurer decides coverage and payment. A planned remodel is construction you hire. It stays separate from the claim.',
    },
    {
      q: 'Where do I start a kitchen, bathroom, or floor?',
      a: 'Open kitchen remodeling, bathroom remodeling, or the services page for wood, tile, vinyl, and laminate flooring. Request an estimate and say which rooms you want to change. Visits are scheduled from our office in west Houston.',
    },
  ],
  relatedHeading: 'Where to go next',
  related: [
    { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
    { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
    { href: '/wood-flooring', label: 'Wood flooring' },
    { href: '/tile-flooring', label: 'Tile flooring' },
    { href: '/vinyl-flooring', label: 'Vinyl flooring' },
    { href: '/laminate-flooring', label: 'Laminate flooring' },
    { href: '/services', label: 'All services' },
    { href: '/water-damage-restoration', label: 'Water damage restoration' },
    { href: '/emergency', label: 'Emergency help' },
    { href: '/contact', label: 'Request an estimate' },
    { href: '/projects/katy-marble-bathroom', label: 'Katy bathroom remodel' },
    { href: '/restoration-company-houston', label: 'Houston restoration company' },
  ],
  ctaTitle: 'Tell us which room, and whether it is wet.',
  ctaBody: `For water in the house, call ${phone}. For a kitchen, a bathroom, or floors you are planning, request an estimate and describe the room.`,
  ctaButton: 'Request an estimate',
  ctaHref: '/contact',
  textLabel: 'Text us',
};

export const restorationVsRemodelEs: RestorationVsRemodelCopy = {
  locale: 'es',
  path: '/es/restoration-vs-remodel',
  metaTitle: 'Restauración o remodelación',
  description:
    'Primero, cocinas, baños y pisos en Houston. Si hay agua ahora, es restauración por daño de agua. Llame al (713) 909-0034.',
  eyebrow: 'Primero la remodelación',
  title: ['¿Restauración', 'o remodelación?'],
  lede:
    'La remodelación de cocinas, baños y pisos es el trabajo que se planea con la casa seca. La restauración por daño de agua empieza porque el agua ya está en la casa. Esta página explica la diferencia, y qué hacer cuando una pérdida y un cuarto nuevo llegan juntos.',
  crumb: 'Restauración o remodelación',
  parentCrumb: { href: '/es/services', label: 'Servicios' },
  homeCrumb: { href: '/es', label: 'Inicio' },
  callLabel: `¿Hay agua en la casa? Llame al ${phone}`,
  estimateLabel: 'Pedir un estimado',
  estimateHref: '/es/contact',
  decisionEyebrow: 'Empiece aquí',
  decisionHeading: '¿Qué servicio necesita ahora?',
  decisionIntro: `Elija la tarjeta que describe la casa esta noche. Una cocina, un baño o un piso seco que quiere cambiar es remodelación. Agua en el piso es restauración. Si la casa está mojada y también quiere los cuartos rehechos de otra forma, necesita las dos cosas, y el secado va primero. Las visitas se agendan desde nuestra oficina en el oeste de Houston. Llame al ${phone}. De lunes a sábado, de 8:00 a. m. a 6:00 p. m. El domingo la oficina está cerrada.`,
  cards: [
    {
      id: 'remodel',
      eyebrow: 'Planeado',
      title: 'Remodelación',
      ifLabel: 'Si',
      ifLine: 'La cocina, el baño o los pisos están secos, y quiere cambiarlos.',
      thenLabel: 'Entonces',
      thenLine:
        'Pida un estimado y describa los cuartos. Nada tiene que estar roto para que una remodelación tenga sentido.',
      body: 'Cocinas, baños y pisos van primero: madera, loseta, vinil y laminado. La distribución, los gabinetes, una regadera y el piso con el que quiere vivir. Esa visita se agenda desde nuestra oficina en el oeste de Houston.',
      action: { href: '/es/contact', label: 'Pedir un estimado' },
      links: [
        { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
        { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
        { href: '/es/wood-flooring', label: 'Pisos de madera' },
        { href: '/es/tile-flooring', label: 'Pisos de loseta' },
        { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
        { href: '/es/laminate-flooring', label: 'Pisos laminados' },
        { href: '/es/services', label: 'Todos los servicios' },
      ],
    },
    {
      id: 'restoration',
      eyebrow: 'Emergencia',
      title: 'Restauración por daño de agua',
      ifLabel: 'Si',
      ifLine:
        'Hay agua en el piso, se reventó un tubo, falló un aparato o está entrando lluvia por el techo.',
      thenLabel: 'Entonces',
      thenLine: `Llame al ${phone}. Detenga más agua solo si puede hacerlo con seguridad. No se quede en agua estancada cerca de contactos ni del tablero eléctrico.`,
      body: 'El primer trabajo es mitigar rápido: encontrar el agua, sacar la que está estancada y secar la estructura con ventiladores y deshumidificadores. La reparación espera a que esté seco. A menudo hay un reclamo abierto. Documentamos el daño y le entregamos a su aseguradora un presupuesto de reparación. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago.',
      action: { href: site.phone.href, label: `Llamar al ${phone}`, phone: true },
      links: [
        { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
        { href: '/es/emergency', label: 'Ayuda de emergencia' },
      ],
    },
    {
      id: 'both',
      eyebrow: 'En este orden',
      title: 'Primero restaurar, luego remodelar',
      ifLabel: 'Si',
      ifLine: 'La casa está mojada, y también quiere los cuartos distintos.',
      thenLabel: 'Entonces',
      thenLine:
        'Primero estabilizar y secar. Hable de la cocina, el baño o los pisos nuevos mientras corre el secado. Los acabados nuevos entran cuando la estructura está seca.',
      body: 'Una losa mojada se nota bajo un piso nuevo. Un muro cerrado sobre material húmedo sigue siendo un problema. Medimos la humedad, sacamos el agua estancada y secamos lo que el agua alcanzó. Después, la reconstrucción puede quedar mejor que el cuarto que se mojó: otros gabinetes, otra regadera, otro piso. La pérdida y las mejoras se escriben por separado.',
      action: { href: site.phone.href, label: `Llamar al ${phone}`, phone: true },
      links: [
        { href: '/es/water-damage-restoration', label: 'Empiece por el daño de agua' },
        { href: '/es/kitchen-remodeling', label: 'Cocinas, cuando ya está seco' },
        { href: '/es/bathroom-remodeling', label: 'Baños, cuando ya está seco' },
        { href: '/es/contact', label: 'Pedir un estimado de la remodelación' },
      ],
    },
  ],
  gridEyebrow: 'Lado a lado',
  gridHeading: 'La misma casa, tres puntos de partida.',
  gridCaption: 'Compare remodelación, restauración por daño de agua, y hacer las dos en orden.',
  gridHint: 'En el teléfono, deslice hacia un lado para comparar las tres columnas.',
  columns: ['Remodelación', 'Restauración por daño de agua', 'Las dos'],
  rows: [
    {
      label: 'Cuándo',
      remodel: 'Usted lo planea. Los cuartos están secos.',
      restoration: 'Hay agua en la casa ahora, o acaba de haberla.',
      both: 'Hubo una pérdida, y quiere que los cuartos vuelvan distintos.',
    },
    {
      label: 'Qué es el trabajo',
      remodel: 'Cocinas, baños y pisos que usted elige: madera, loseta, vinil o laminado.',
      restoration:
        'Detener más agua, sacar la que está estancada y secar la estructura antes de cualquier acabado nuevo.',
      both: 'Primero el secado y la estabilización. La remodelación es lo que usted agrega a propósito.',
    },
    {
      label: 'El ritmo',
      remodel: 'Una visita agendada. Vemos los cuartos y escribimos el trabajo que usted quiere.',
      restoration: `En cuanto podamos llegar. Llame al ${phone} si sigue entrando agua.`,
      both: 'El secado no espera a las muestras de gabinetes. La remodelación se agenda cuando la estructura está seca.',
    },
    {
      label: 'Cómo se contrata',
      remodel: 'Usted contrata la construcción. Una remodelación planeada no es un reclamo.',
      restoration:
        'A menudo hay seguro de por medio. Enviamos nuestro estimado a su aseguradora para que lo apruebe y lo trabajamos con el ajustador. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago.',
      both: 'El secado puede ir con un reclamo. Las mejoras más allá de lo dañado son una remodelación que usted contrata. No somos ajustadores públicos.',
    },
    {
      label: 'Primer paso',
      remodel: 'Describa la cocina, el baño o los pisos y pida un estimado.',
      restoration: `Llame al ${phone}, o abra la página de restauración por daño de agua.`,
      both: `Llame al ${phone} por el agua. Pida un estimado de los cuartos cuando el secado ya empezó.`,
    },
  ],
  examplesEyebrow: 'En casas reales',
  examplesHeading: 'Cómo se vio cada camino.',
  examplesIntro:
    'Estos trabajos ya están en el sitio. No son un conteo de proyectos, ni una promesa sobre la próxima casa.',
  examples: [
    {
      eyebrow: 'Una remodelación',
      title: 'Cocina y pisos en Cypress, y un baño en Katy',
      body: 'En octubre de 2026 terminamos la planta baja de una casa en BlackHorse Ranch, Cypress. Salió el piso viejo, los cuartos se contuvieron mientras se emparejaba la losa con compuesto autonivelante, y el vinil de lujo con aspecto de madera quedó en el comedor y en la sala. La escalera recibió huellas nuevas en el mismo acabado. La cocina recibió gabinetes shaker, cubierta de cuarzo, backsplash y una tarja de acero empotrada. Esa casa no era un secado después de una pérdida. En febrero de 2025 también terminamos un baño con aspecto de mármol en Katy: una regadera caminable de vidrio sin marco y una tina de hidromasaje en la esquina. Fue un baño que alguien planeó.',
      href: '/es/projects/blackhorse-ranch-cypress',
      linkLabel: 'Cocina y pisos en Cypress',
      also: { href: '/es/projects/katy-marble-bathroom', label: 'Baño en Katy' },
      image: img(
        kitchenCypress,
        'Cocina shaker con cubierta de cuarzo en una casa de Cypress, terminada en octubre de 2026',
      ),
    },
    {
      eyebrow: 'Restauración',
      title: 'Lonas y secado, antes de reconstruir',
      body: 'El proyecto de tormenta y agua en este sitio es la primera parte de una pérdida: lonas sujetas sobre techos completos y parciales para que la siguiente lluvia se quede afuera, y ventiladores secando un cuarto después de que el agua entró. Ese trabajo es práctico y de tiempo. Va antes de gabinetes, loseta o un piso nuevo. Si esta es la casa esta noche, llame. La reconstrucción es una conversación después.',
      href: '/es/projects/storm-and-water-response',
      linkLabel: 'Respuesta a tormenta y a agua',
      image: img(airMovers, 'Ventiladores secando un cuarto después de que el agua entró'),
    },
    {
      eyebrow: 'Las dos, en orden',
      title: 'Crosby: secar la casa, y después la cocina y el baño',
      body: 'El daño de agua se encontró en enero de 2025 en una casa de Crosby. El piso de la cocina salió hasta un contrapiso manchado y dañado por el agua. Los pisos del baño y del pasillo estaban manchados. La estructura de madera de arriba estaba muy manchada. El secado y las reparaciones corrieron de febrero a marzo de 2025. Deshumidificadores y ventiladores secaron el baño y la cocina. El trabajo quedó terminado en abril de 2025. La cocina volvió con gabinetes shaker grises, cubierta de granito claro, backsplash de loseta subway blanca, un gabinete para el microondas y vinil con aspecto de madera. El baño volvió con tina nueva, muro con aspecto de mármol blanco, llaves negro mate, tocador nuevo con cubierta de granito y el mismo piso. Primero el secado. Después los cuartos.',
      href: '/es/projects/crosby-water-damage',
      linkLabel: 'Daño de agua y reconstrucción en Crosby',
      image: img(
        crosbyKitchen,
        'Cocina shaker gris en Crosby después del secado y la reconstrucción, terminada en abril de 2025',
      ),
    },
  ],
  insuranceEyebrow: 'Seguro',
  insuranceHeading: 'Un reclamo no es una remodelación.',
  insuranceParagraphs: [
    'Cuando una pérdida puede estar cubierta, Elite trabaja con su compañía de seguros como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. Enviamos nuestro estimado a su aseguradora para que lo apruebe y lo trabajamos con el ajustador. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago. No prometemos una aprobación ni una cantidad.',
    'Una cocina, un baño o un piso que está planeando con la casa seca es construcción. No es un reclamo. Si la misma casa necesita las dos cosas, el secado y las mejoras se escriben como trabajos separados. Detener más agua no espera a ese papeleo.',
  ],
  insuranceLinks: [
    { href: '/es/insurance-claims', label: 'Ayuda con reclamos de seguro' },
    { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
    { href: '/es/contact', label: 'Pedir un estimado' },
  ],
  faqEyebrow: 'Preguntas',
  faqHeading: 'Conviene saberlo antes de llamar.',
  faqs: [
    {
      q: '¿Cuál es la diferencia entre restauración y remodelación?',
      a: 'Una remodelación cambia una cocina, un baño o los pisos porque usted quiere cambiarlos. La restauración por daño de agua empieza porque el agua ya está en la casa. El primer trabajo es detener más agua y secar la estructura. Los acabados nuevos vienen después.',
    },
    {
      q: '¿Cuál necesito esta noche?',
      a: `Si hay agua en el piso, se reventó un tubo o está entrando lluvia, llame al ${phone} y abra restauración por daño de agua. Si la casa está seca y quiere una cocina, un baño o un piso nuevo, pida un estimado y describa el cuarto. Si las dos son ciertas, llame primero.`,
    },
    {
      q: '¿La remodelación puede empezar con la casa todavía mojada?',
      a: 'No. Gabinetes, loseta y pisos nuevos esperan a que la estructura esté seca. Podemos hablar de la distribución nueva mientras corren los ventiladores. No cerramos acabados sobre material húmedo.',
    },
    {
      q: '¿Ustedes manejan el reclamo del seguro?',
      a: 'Documentamos el daño y le entregamos a su aseguradora un presupuesto de reparación. Enviamos nuestro estimado a su aseguradora para que lo apruebe y lo trabajamos con el ajustador. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago. Una remodelación planeada es construcción que usted contrata. Se queda aparte del reclamo.',
    },
    {
      q: '¿Por dónde empiezo una cocina, un baño o un piso?',
      a: 'Abra remodelación de cocinas, remodelación de baños, o la página de servicios para pisos de madera, loseta, vinil y laminado. Pida un estimado y diga qué cuartos quiere cambiar. Las visitas se agendan desde nuestra oficina en el oeste de Houston.',
    },
  ],
  relatedHeading: 'A dónde seguir',
  related: [
    { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
    { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
    { href: '/es/wood-flooring', label: 'Pisos de madera' },
    { href: '/es/tile-flooring', label: 'Pisos de loseta' },
    { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
    { href: '/es/laminate-flooring', label: 'Pisos laminados' },
    { href: '/es/services', label: 'Todos los servicios' },
    { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
    { href: '/es/emergency', label: 'Emergencia' },
    { href: '/es/contact', label: 'Pedir un estimado' },
    { href: '/es/projects/katy-marble-bathroom', label: 'Baño remodelado en Katy' },
    { href: '/es/restoration-company-houston', label: 'Empresa de restauración en Houston' },
  ],
  ctaTitle: 'Díganos qué cuarto, y si está mojado.',
  ctaBody: `Si hay agua en la casa, llame al ${phone}. Si está planeando una cocina, un baño o pisos, pida un estimado y describa el cuarto.`,
  ctaButton: 'Pedir un estimado',
  ctaHref: '/es/contact',
  textLabel: 'Envíanos un texto',
};

const extraBanned =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|endorsed|official|mold)\b|free estimate|estimado gratis|77082|281-748-0227|2817480227|\bInc\./i;

const settlementTalk = /%|\bpercent\b|\bporcentaje\b|\bsettlement\b|\bliquidaci[oó]n\b/i;

function visibleStrings(value: unknown, out: string[], skip: ReadonlySet<string>) {
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) visibleStrings(item, out, skip);
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (skip.has(key)) continue;
      visibleStrings(child, out, skip);
    }
  }
}

function assertPage(copy: RestorationVsRemodelCopy) {
  if (!titleFits(copy.metaTitle)) {
    throw new Error(`${copy.path} title does not fit: ${copy.metaTitle}`);
  }
  if (copy.description.length > 155) {
    throw new Error(`${copy.path} description is ${copy.description.length} characters`);
  }
  if (fitDescription(copy.description) !== copy.description) {
    throw new Error(`${copy.path} description would be rewritten`);
  }
  const parts: string[] = [];
  visibleStrings(copy, parts, new Set(['href', 'src', 'path', 'locale', 'phone', 'id']));
  const blob = parts.join('\n');
  assertCopyAllowed(copy.path, blob);
  if (extraBanned.test(blob)) {
    throw new Error(`${copy.path} uses a blocked marketing phrase: ${blob.match(extraBanned)?.[0] ?? ''}`);
  }
  if (settlementTalk.test(blob)) {
    throw new Error(`${copy.path} mentions a settlement percentage`);
  }
  const office =
    copy.locale === 'es' ? 'nuestra oficina en el oeste de Houston' : 'our office in west Houston';
  const adjuster =
    copy.locale === 'es' ? 'No somos ajustadores públicos.' : 'We are not public adjusters.';
  if (!blob.includes(office)) throw new Error(`${copy.path} is missing the office phrase`);
  if (!blob.includes(adjuster)) throw new Error(`${copy.path} is missing the adjuster sentence`);
  if (!blob.includes(phone)) throw new Error(`${copy.path} is missing the phone number`);
  if (copy.cards[0].id !== 'remodel' || copy.cards[1].id !== 'restoration' || copy.cards[2].id !== 'both') {
    throw new Error(`${copy.path} cards are out of order`);
  }
}

assertPage(restorationVsRemodelEn);
assertPage(restorationVsRemodelEs);
