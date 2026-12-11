import { assertCopyAllowed } from '@/lib/copy-guards';
import { getCaseStudy, type CaseStudy } from '@/lib/case-studies';
import { fitDescription, titleFits } from '@/lib/seo';

function spanishStudy(
  slug: string,
  fields: Omit<CaseStudy, 'slug' | 'quote' | 'reviewer' | 'jobPhotos' | 'examplePhotos' | 'serviceSlug'>,
): CaseStudy {
  const english = getCaseStudy(slug);
  if (!english) throw new Error(`Missing English case study: ${slug}`);
  return {
    ...english,
    ...fields,
    slug,
    quote: english.quote,
    reviewer: english.reviewer,
    serviceSlug: english.serviceSlug,
    jobPhotos: english.jobPhotos,
    examplePhotos: english.examplePhotos,
  };
}

export const waterHeaterFloodEs = spanishStudy('water-heater-flood', {
  path: '/es/water-heater-flood',
  title: 'Inundación por calentador: secado, el reclamo y la reconstrucción',
  metaTitle: 'Inundación por calentador',
  description:
    'Christopher B. escribió de la inundación por calentador, el secado y la reconstrucción. Sus palabras y los pasos habituales. Sin dirección, fecha o costo.',
  lines: ['Un calentador', 'inundó la casa.'],
  lede: 'Christopher B. describió un calentador que falló e inundó la casa, después el secado y después una reconstrucción. Esta página usa sus palabras y la secuencia habitual de ese tipo de pérdida. No agrega detalles que él no escribió.',
  serviceLabel: 'Restauración por daño de agua',
  steps: [
    {
      title: 'Detener el agua',
      body: 'Un calentador que falló es un suministro de agua que no se detiene solo. El primer trabajo es cerrarlo y mantener a la gente lejos del equipo eléctrico mojado.',
    },
    {
      title: 'Secar la estructura',
      body: 'Christopher escribió que una cuadrilla secó la casa. En este tipo de pérdida eso significa encontrar por dónde corrió el agua, sacar la que está estancada y secar con ventiladores y deshumidificadores antes de cerrar los muros.',
    },
    {
      title: 'Un registro para la aseguradora',
      body: 'Él escribió que el equipo se comunicó con el ajustador. Ese es su relato. Su aseguradora sigue decidiendo qué paga la póliza. Nosotros fotografiamos las condiciones y el trabajo.',
    },
    {
      title: 'Reconstruir cuando está seco',
      body: 'Él escribió que la reconstrucción vino después del secado, y que el trabajo terminado reemplazó lo que la fuga había dañado. El drywall, el piso y el calentador mismo son típicos de ese tipo de reconstrucción. Su reseña no lista las piezas de esta casa, así que esta página se queda con sus palabras.',
    },
  ],
});

export const kitchenCaseStudyEs = spanishStudy('kitchen-remodel-case-study', {
  path: '/es/kitchen-remodel-case-study',
  title: 'Remodelación de cocina',
  metaTitle: 'Caso de remodelación de cocina',
  description:
    'Shronda A. escribió sobre su remodelación de cocina, del estimado a un cuarto que se ve distinto. No se agrega distribución, costo ni dirección.',
  lines: ['Una cocina,', 'en sus palabras.'],
  lede: 'Shronda A. escribió que el equipo remodeló su cocina, del estimado a un cuarto que no se ve igual. Ella no describió la distribución ni los materiales. Esta página no los inventa.',
  serviceLabel: 'Remodelación de cocinas',
  steps: [
    {
      title: 'El estimado',
      body: 'Ella escribió que el trabajo empezó con el estimado. En una cocina eso significa medir el cuarto que hay y hablar de cómo cocinan antes de pedir gabinetes o piedra.',
    },
    {
      title: 'Una sola secuencia',
      body: 'Una cocina puede tocar gabinetes, cubiertas, loseta, piso, electricidad y plomería. Eso se planea como un solo proyecto. Shronda no listó cuáles de esos tenía su cocina, así que esta página se queda con lo que ella escribió.',
    },
    {
      title: 'El recorrido',
      body: 'Ella escribió que la cocina terminada no se ve igual, y que le encanta. El cierre habitual de una remodelación es un recorrido del cuarto terminado. Su reseña es el registro de esta.',
    },
  ],
});

export const cypressKitchenEs = spanishStudy('cypress-kitchen-remodel', {
  path: '/es/cypress-kitchen-remodel',
  title: 'Remodelación de cocina en Cypress',
  metaTitle: 'Caso de cocina en Cypress',
  description:
    'Cocina en Cypress terminada en octubre de 2026: gabinetes shaker, cuarzo, backsplash y tarja de acero. Sin costo en el registro. Llame al (713) 909-0034.',
  lines: ['Una cocina en Cypress,', 'terminada en 2026.'],
  lede: 'En octubre de 2026 se terminó la planta baja de una casa en BlackHorse Ranch South, Cypress, TX 77433, incluida la cocina. Esta página usa ese registro. No agrega un precio, un conteo de días ni una cita que el registro no tiene.',
  serviceLabel: 'Remodelación de cocinas',
  steps: [],
  record: {
    projectHref: '/es/projects/blackhorse-ranch-cypress',
    projectLabel: 'Pisos de abajo, escalera y cocina en BlackHorse Ranch',
    scope:
      'El trabajo cubrió la planta baja. Salió el piso viejo. Los cuartos se prepararon y se contuvieron, con ventiladores, y se vació un compuesto autonivelante para emparejar la losa. El vinil de lujo con aspecto de madera quedó en el comedor y en la sala. La escalera recibió huellas nuevas en el mismo acabado. La cocina recibió gabinetes shaker, cubiertas de cuarzo, backsplash y una tarja de acero empotrada.',
    problem:
      'El registro no dice qué quería cambiar el propietario, ni qué fallaba antes del trabajo. Anota lo que salió y lo que entró. Un artículo aparte, [Cambiar gabinetes y cubiertas en una cocina de Copperfield](/es/blog/copperfield-kitchen-cabinet-countertop-replacement), describe el orden de gabinetes y cubiertas en casas de Copperfield de finales de los setenta y de los ochenta, sobre losas de concreto convencionales. Ese artículo no es este trabajo de Cypress. No nombra una cocina terminada, un costo ni un conteo de días.',
    fix:
      'El piso viejo salió antes del piso nuevo. La losa se emparejó con compuesto autonivelante donde el piso nuevo lo necesitaba. La cocina se terminó con gabinetes shaker, cubiertas de cuarzo, backsplash y una tarja de acero empotrada. El registro no dice que el fregadero se haya movido ni que haya salido un muro.',
    outcome:
      'El trabajo de la planta baja, incluida la cocina, quedó terminado en octubre de 2026. Los materiales que el registro nombra están abajo. El registro no incluye un precio, un número de días en la casa, una marca de gabinete, un color de cuarzo ni una cita del cliente.',
    timeline:
      'Terminado en octubre de 2026. El registro no dice qué día empezó el trabajo ni cuántos días estuvo la cuadrilla en la casa.',
    materials: [
      'Gabinetes shaker',
      'Cubiertas de cuarzo',
      'Backsplash',
      'Tarja de acero empotrada',
      'Compuesto autonivelante en la losa',
      'Vinil de lujo con aspecto de madera en el comedor y la sala',
      'Huellas de escalera en el mismo acabado',
      'Ventiladores mientras los cuartos estaban preparados y contenidos',
    ],
    confirm: [
      'por qué el propietario empezó esta cocina',
      'rango de costo de este trabajo',
      'cuántos días o semanas estuvo la cuadrilla',
      'marca o línea de los gabinetes',
      'color del cuarzo o nombre de la losa',
      'pies cuadrados de la cocina',
      'una cita de este propietario',
    ],
    related: [
      { href: '/es/projects/blackhorse-ranch-cypress', label: 'El registro del proyecto en Cypress' },
      {
        href: '/es/blog/copperfield-kitchen-cabinet-countertop-replacement',
        label: 'Gabinetes y cubiertas en una cocina de Copperfield',
      },
      { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
      { href: '/es/kitchen-remodeling-cypress-tx', label: 'Remodelación de cocinas en Cypress' },
    ],
  },
});

export const katyBathroomEs = spanishStudy('katy-bathroom-remodel', {
  path: '/es/katy-bathroom-remodel',
  title: 'Remodelación de baño en Katy',
  metaTitle: 'Caso de baño en Katy',
  description:
    'Baño en Katy, febrero de 2025: ducha de vidrio sin marco, loseta de aspecto mármol y tina de hidromasaje. Sin costo registrado. Llame al (713) 909-0034.',
  lines: ['Un baño en Katy,', 'terminado en 2025.'],
  lede: 'Elite Restorations terminó un baño de aspecto mármol en Katy, Texas, en febrero de 2025. El registro describe la ducha y la tina. No nombra un precio, un conteo de días ni por qué se abrió el cuarto.',
  serviceLabel: 'Remodelación de baños',
  steps: [],
  record: {
    projectHref: '/es/projects/katy-marble-bathroom',
    projectLabel: 'Ducha de aspecto mármol y tina de hidromasaje en Katy',
    scope:
      'El cuarto terminado tiene una ducha de vidrio sin marco y una tina de hidromasaje en la esquina. Loseta de gran formato, blanca y gris con aspecto de mármol, cubre las paredes de la ducha. El cancel tiene una regadera de lluvia y una regadera de mano. Dos nichos empotrados tienen fondo de mosaico de piedritas y hexágonos. El piso de la ducha es mosaico de piedritas con una coladera cuadrada, y hay una banca integrada. Unas ventanas de bloques de vidrio dan luz al cuarto. La tina queda sobre una cubierta de aspecto mármol, con un frente de loseta.',
    problem:
      'El registro no dice qué había antes, ni por qué el propietario remodeló el baño. Describe la ducha y la tina terminadas. No nombra una calle ni una sección de Katy, y no describe un tocador.',
    fix:
      'La ducha se construyó de vidrio sin marco, con loseta de aspecto mármol en los muros, piso de mosaico de piedritas, coladera cuadrada, banca integrada y dos nichos empotrados. La tina de hidromasaje de esquina quedó sobre una cubierta de aspecto mármol, con frente de loseta. El registro no nombra el producto de impermeabilización detrás de la loseta.',
    outcome:
      'El baño quedó terminado en febrero de 2025. Los materiales que el registro nombra están abajo. El registro no incluye un precio, un número de días en la casa ni una cita del cliente.',
    timeline:
      'Terminado en febrero de 2025. El registro no dice cuándo empezó el trabajo ni cuántos días tomó.',
    materials: [
      'Loseta de gran formato blanca y gris con aspecto de mármol',
      'Ducha de vidrio sin marco',
      'Regadera de lluvia y regadera de mano',
      'Dos nichos empotrados con mosaico de piedritas y hexágonos',
      'Piso de mosaico de piedritas con coladera cuadrada',
      'Banca integrada en la ducha',
      'Ventanas de bloques de vidrio',
      'Tina de hidromasaje de esquina sobre cubierta de aspecto mármol y frente de loseta',
    ],
    confirm: [
      'por qué el propietario remodeló este baño',
      'rango de costo de este trabajo',
      'cuántos días o semanas estuvo la cuadrilla',
      'producto de impermeabilización detrás de la loseta',
      'si un tocador formó parte de este cuarto',
      'calle o sección en Katy',
      'una cita de este propietario',
    ],
    related: [
      { href: '/es/projects/katy-marble-bathroom', label: 'El registro del baño en Katy' },
      { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
      { href: '/es/bathroom-remodeling-katy-tx', label: 'Remodelación de baños en Katy' },
    ],
  },
});

export const crosbyWaterEs = spanishStudy('crosby-water-damage-case', {
  path: '/es/crosby-water-damage-case',
  title: 'Reparación por agua en Crosby',
  metaTitle: 'Caso de agua en Crosby',
  description:
    'Daño de agua en Crosby: hallado en enero de 2025, secado de febrero a marzo, listo en abril de 2025. Sin causa ni costo. Llame al (713) 909-0034.',
  lines: ['Daño de agua', 'en Crosby.'],
  lede: 'El daño de agua se encontró en enero de 2025 en una casa de Crosby, TX 77532. El secado y las reparaciones corrieron de febrero a marzo de 2025, y la cocina y el baño quedaron terminados en abril de 2025. El registro no dice de dónde vino el agua.',
  serviceLabel: 'Restauración por daño de agua',
  steps: [],
  record: {
    projectHref: '/es/projects/crosby-water-damage',
    projectLabel: 'Reparación por daño de agua, con cocina y baño rehechos, en Crosby',
    scope:
      'El piso de la cocina se retiró hasta un contrapiso manchado y dañado por el agua. Los pisos del baño y del pasillo estaban manchados. La estructura de madera de arriba estaba muy manchada y dañada. El secado usó deshumidificadores y ventiladores en el baño y en la cocina. La reconstrucción terminó la cocina y el baño.',
    problem:
      'El registro dice que se encontró daño de agua. No dice si el agua vino de una línea de suministro, de un techo, de un accesorio o de afuera. Un artículo aparte, [Proteger los tubos bajo una casa de pilotes en The Heights](/es/blog/heights-pier-and-beam-freeze-burst-pipes), es preparación escrita con el pronóstico del 11 de diciembre de 2026 para tubos en el hueco bajo el piso. Ese artículo no es una restauración terminada, y no es esta casa de Crosby.',
    fix:
      'El piso dañado de la cocina salió hasta el contrapiso. Deshumidificadores y ventiladores secaron el baño y la cocina de febrero a marzo de 2025. La cocina quedó con gabinetes shaker grises, un gabinete para el microondas, cubierta de granito claro, backsplash de loseta subway blanca y piso de vinil con aspecto de madera. El baño quedó con tina nueva, muro con aspecto de mármol blanco, llaves negro mate, tocador nuevo con cubierta de granito y el mismo piso.',
    outcome:
      'El trabajo quedó terminado en abril de 2025. Los materiales que el registro nombra están abajo. El registro no incluye un precio, una cita del cliente ni la fuente del agua.',
    timeline:
      'Hallado en enero de 2025. El secado y las reparaciones corrieron de febrero a marzo de 2025. Terminado en abril de 2025. El registro no da un conteo de días dentro de esos meses.',
    materials: [
      'Deshumidificadores y ventiladores',
      'Gabinetes shaker grises',
      'Gabinete para el microondas',
      'Cubierta de granito claro',
      'Backsplash de loseta subway blanca',
      'Piso de vinil con aspecto de madera',
      'Tina nueva',
      'Muro con aspecto de mármol blanco',
      'Llaves de regadera negro mate',
      'Tocador nuevo con cubierta de granito',
    ],
    confirm: [
      'qué causó el agua en esta casa de Crosby',
      'rango de costo del secado y de la reconstrucción',
      'un conteo de días en la casa dentro de esos meses',
      'si un reclamo de seguro formó parte de este trabajo',
      'una cita de este propietario',
    ],
    related: [
      { href: '/es/projects/crosby-water-damage', label: 'El registro del proyecto en Crosby' },
      {
        href: '/es/blog/heights-pier-and-beam-freeze-burst-pipes',
        label: 'Tubos bajo el piso en The Heights antes de una posible helada',
      },
      { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
      { href: '/es/water-heater-flood', label: 'Una inundación por calentador, en palabras del propietario' },
    ],
  },
});

export const katyRoofEs = spanishStudy('katy-stone-home-roof', {
  path: '/es/katy-stone-home-roof',
  title: 'Cambio de techo en Katy',
  metaTitle: 'Caso de techo en Katy',
  description:
    'Techo en Katy, 2025: casa de piedra de dos pisos, retiro hasta el entablado y tejas marrones. Sin costo registrado. Llame al (713) 909-0034.',
  lines: ['Un cambio de techo en Katy,', 'terminado en 2025.'],
  lede: 'La cuadrilla terminó un cambio de techo completo en 2025, en una casa de piedra de dos pisos en Katy, Texas. El techo viejo salió hasta el entablado y se instalaron tejas arquitectónicas marrones. El registro no dice por qué se cambió el techo ni cuánto costó.',
  serviceLabel: 'Techos',
  steps: [],
  record: {
    projectHref: '/es/projects/stone-home-re-roof-katy',
    projectLabel: 'Cambio de techo en una casa de piedra en Katy',
    scope:
      'Fue un cambio de techo completo en una casa de piedra de dos pisos en Katy, Texas. La cuadrilla retiró el techo viejo hasta el entablado e instaló tejas arquitectónicas marrones nuevas. El registro del proyecto también incluye un video de ese retiro y de la instalación.',
    problem:
      'El registro no dice por qué se cambió el techo. No dice si la causa fue granizo, viento, edad o una gotera, y no nombra la fecha de una tormenta. Muestra el retiro y las tejas nuevas.',
    fix:
      'El techo viejo se retiró hasta el entablado. Se instalaron tejas arquitectónicas marrones nuevas. El registro no nombra el producto de las tejas, y no dice si alguna tabla del entablado se reemplazó después de quedar a la vista.',
    outcome:
      'El cambio de techo quedó terminado en 2025. Los materiales que el registro nombra están abajo. El registro no incluye un precio, un conteo de días en el techo, un conteo de squares ni una cita del cliente.',
    timeline:
      'Terminado en 2025. El registro no nombra el mes, la fecha de inicio ni cuántos días estuvo la cuadrilla en el techo.',
    materials: [
      'Retiro del techo viejo hasta el entablado',
      'Tejas arquitectónicas marrones nuevas',
      'Casa de piedra de dos pisos',
    ],
    confirm: [
      'por qué se cambió este techo',
      'rango de costo de este cambio de techo',
      'cuántos días estuvo la cuadrilla en el techo',
      'nombre del producto de las tejas',
      'si se reemplazó alguna tabla del entablado después del retiro',
      'conteo de squares del techo',
      'dirección en Katy',
      'una cita de este propietario',
    ],
    related: [
      { href: '/es/projects/stone-home-re-roof-katy', label: 'El registro del cambio de techo en Katy' },
      { href: '/es/projects/roofs-read-from-above', label: 'Otras fotos de proyectos de techo' },
      { href: '/es/roofing', label: 'Techos' },
      { href: '/es/roof-replacement', label: 'Reemplazo de techo' },
      { href: '/es/roofing-katy-tx', label: 'Techos en Katy' },
      { href: '/es/roof-replacement-katy-tx', label: 'Reemplazo de techo en Katy' },
    ],
  },
});

const spanishStudies = [waterHeaterFloodEs, kitchenCaseStudyEs, cypressKitchenEs, katyBathroomEs, crosbyWaterEs, katyRoofEs];

for (const study of spanishStudies) {
  if (!study.record) continue;
  if (!titleFits(study.metaTitle)) {
    throw new Error(`Spanish case title does not fit: ${study.metaTitle}`);
  }
  if (study.description.length > 155 || fitDescription(study.description) !== study.description) {
    throw new Error(
      `Spanish case description is ${study.description.length} characters: ${study.slug}`,
    );
  }
  const record = study.record;
  assertCopyAllowed(
    study.path,
    [
      study.title,
      study.metaTitle,
      study.description,
      study.lede,
      study.serviceLabel,
      ...study.lines,
      record.projectLabel,
      record.scope,
      record.problem,
      record.fix,
      record.outcome,
      record.timeline,
      ...record.materials,
      ...record.confirm,
      ...record.related.map((link) => link.label),
    ].join('\n'),
  );
}
