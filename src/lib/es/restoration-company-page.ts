import { assertHubCopy } from '@/lib/restoration-company-copy';
import type { RestorationCompanyCopy } from '@/lib/restoration-company-types';

export const restorationCompanyEs: RestorationCompanyCopy = {
  locale: 'es',
  path: '/es/restoration-company-houston',
  metaTitle: 'Empresa de restauración en Houston',
  description:
    'Empresa de restauración en Houston por agua, tormenta y fuego, y remodelación. Familiar desde 1993. Oeste de Houston. Llame al (713) 909-0034.',
  eyebrow: 'Houston',
  title: ['Empresa de restauración', 'en Houston, TX'],
  h1: 'Empresa de restauración en Houston, TX',
  lede:
    'Elite Restorations es una empresa familiar de restauración en Houston. Atendemos Houston desde 1993. El agua, la tormenta y el fuego van primero. Remodelar es el trabajo que se planea cuando la casa ya está seca, o cuando nada está roto y un cuarto todavía necesita cambiar.',
  crumb: 'Empresa de restauración',
  callLabel: 'Llamar al (713) 909-0034',
  textLabel: 'Envíenos un texto',
  imageAlt:
    'Restauración por daño de agua en una casa de Houston, con ventiladores de secado en un cuarto después de abrir la parte baja del muro',
  sections: [
    {
      id: 'company',
      eyebrow: 'La empresa',
      heading: 'Una oficina para el daño y para la remodelación.',
      paragraphs: [
        'Buscar una empresa de restauración en Houston suele empezar con agua, una mancha después de la tormenta, o un techo abierto. Las empresas de restauración en Houston no hacen el mismo trabajo. Una empresa que también remodela puede seguir desde el secado hasta los cuartos que vuelven a usarse.',
        'Las dos cosas se programan desde nuestra oficina en el oeste de Houston. La visita es en la propiedad. No hay un segundo local en cada vecindario. De lunes a sábado la oficina abre de 8:00 a. m. a 6:00 p. m. Si sigue entrando agua, o el techo está abierto, llame al (713) 909-0034. Puede enviar un texto al mismo número cuando no pueda hablar.',
        'La dirección es 511 Crestwater Ct, Houston, TX 77082. El nombre de la empresa es Elite Restorations. El sitio es https://eliterestorations.com. Empresa familiar, en Houston desde 1993. El domingo la oficina está cerrada. La visita sigue siendo en la casa, el apartamento o el edificio.',
      ],
    },
    {
      id: 'order',
      eyebrow: 'El orden',
      heading: 'Seco y cerrado antes de los acabados nuevos.',
      paragraphs: [
        'Restaurar es dejar otra vez usable una casa dañada. Agua, viento, granizo, humo, y el agua que se usó para apagar un fuego son las causas más comunes. La meta es un espacio seco en el que se pueda vivir. Remodelar es otra decisión, como un baño nuevo o una cocina nueva. Nada tiene que estar roto para que esa decisión tenga sentido.',
        'Si el daño y una lista de deseos llegan la misma semana, el orden se mantiene. Sacar el agua. Secar la estructura. Impedir la siguiente lluvia. Después se habla de lo que vale la pena cambiar. Una losa mojada se nota debajo del vinil. Una pared cerrada sobre aislante húmedo sigue siendo un problema. Medimos la humedad, sacamos el agua estancada y secamos con ventiladores y deshumidificadores. La reparación y cualquier acabado nuevo empiezan cuando la estructura está seca.',
        'El fuego sigue el mismo orden. No entre hasta que el departamento de bomberos diga que el edificio es seguro. El hollín no debe quedarse sobre metal, piedra o madera terminada. El agua con la que apagaron el fuego tiene que secarse. Poner tablas en una abertura rota puede ocurrir antes de elegir gabinetes.',
      ],
      links: [
        { href: '/what-to-do-after-a-fire-your-first-5-steps', label: 'Qué hacer después de un fuego' },
        { href: '/es/fire-damage-restoration', label: 'Fuego y humo' },
        { href: '/es/hail-damage-roof-repair', label: 'Techos por granizo' },
        { href: '/es/restoration', label: 'Restauración en Houston' },
      ],
    },
    {
      id: 'insurance',
      eyebrow: 'Seguro',
      heading: 'Cómo funciona trabajar con el seguro',
      paragraphs: [
        'Cuando la pérdida puede estar cubierta, Elite trabaja con su compañía de seguros como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago.',
        'Negociar el alcance es caminar el daño con el ajustador y alinear la reparación con la casa que tenemos enfrente. No podemos prometer una aprobación ni una cantidad. Lea la póliza, o pregunte a la aseguradora cómo quiere el aviso. No damos consejo legal.',
        'Detener más agua no espera esa decisión. Una lona, unas tablas y el secado pueden empezar mientras el reclamo sigue abierto. El registro de fotos de este sitio es suyo aunque no nos contrate. Su aseguradora sigue decidiendo el reclamo.',
      ],
      links: [
        { href: '/es/insurance-claims', label: 'Ayuda con reclamos de seguro' },
        { href: '/insurance-log', label: 'Registro de fotos para el seguro' },
        { href: '/insurance-claims/companies', label: 'Guías de aseguradoras' },
        { href: '/water-damage-insurance-claims-in-texas', label: 'Lista para un reclamo de agua' },
      ],
    },
  ],
  servicesEyebrow: 'Servicios',
  servicesHeading: 'Primero el daño de agua, luego los demás oficios.',
  servicesIntro:
    'Estos son los servicios que el sitio ya ofrece. Cada enlace abre ese trabajo. Una restauración y una remodelación pueden compartir la casa, y no comparten una sola línea en el alcance.',
  groupIntros: {
    Interiors:
      'Baños, cocinas, cubiertas y el acabado interior, para una remodelación planeada o un cuarto que se reconstruye después de secarse.',
    Plumbing: 'La tubería de suministro por la casa, y la línea de drenaje hacia la calle.',
    Floors: 'El piso nuevo espera a que la losa o el contrapiso estén secos y planos.',
    'Roof & exterior':
      'Techo, siding, canaletas, bardas y el patio. Un techo abierto se cubre, cuando es seguro, antes de una cocina nueva.',
    Recovery: 'Primero el secado por daño de agua, luego tablas, pintura y las notas del reclamo.',
  },
  serviceLabels: {
    'kitchen-remodeling': 'Remodelación de cocinas',
    'bathroom-remodeling': 'Remodelación de baños',
    'entire-home-repipe': 'Reemplazo de tubería de toda la casa',
    'sewer-drain-line-replacement': 'Reemplazo de la línea de drenaje',
    backsplash: 'Backsplash',
    countertops: 'Cubiertas de cocina',
    'wood-flooring': 'Pisos de madera',
    'tile-flooring': 'Pisos de loseta',
    'vinyl-flooring': 'Pisos de vinil',
    'laminate-flooring': 'Pisos laminados',
    carpentry: 'Carpintería',
    'tile-fireplaces': 'Chimeneas de loseta',
    roofing: 'Techos',
    'roof-replacement': 'Reemplazo de techo',
    'roofing-emergency-tarp-repair': 'Lona de emergencia para techos',
    siding: 'Siding',
    'patios-decks': 'Patios y decks',
    patios: 'Patios',
    decks: 'Decks',
    gazebos: 'Gazebos',
    gutters: 'Canaletas',
    'fence-installation-repair': 'Instalación y reparación de bardas',
    'water-damage-restoration': 'Restauración por daño de agua',
    'painting-drywall-repair': 'Pintura y reparación de drywall',
    'emergency-board-up': 'Tablas de emergencia',
    'commercial-storm-restoration': 'Restauración de comercios y multifamiliares',
    'insurance-claims': 'Ayuda con reclamos de seguro',
    'fire-damage-restoration': 'Restauración por fuego y humo',
    'hail-damage-roof-repair': 'Reparación de techos por granizo',
  },
  serviceBlurbs: {
    'kitchen-remodeling':
      'Distribución, gabinetes, cubiertas e iluminación como una sola cocina, incluso si un muro o un desagüe no se pueden mover.',
    'bathroom-remodeling':
      'Regaderas, lavabos y loseta, con la impermeabilización puesta antes del acabado.',
    'entire-home-repipe': 'Líneas de suministro reemplazadas por la casa.',
    'sewer-drain-line-replacement': 'El drenaje principal de la casa hacia la calle.',
    backsplash: 'Loseta entre la cubierta y los gabinetes de arriba.',
    countertops: 'La superficie que usted eligió, cortada a la medida de los gabinetes que sí están en el cuarto.',
    'wood-flooring': 'Madera que se aclimata en la casa, sobre un sustrato plano y seco.',
    'tile-flooring':
      'Loseta para cocinas, baños y cuartos principales, sobre una superficie lo bastante plana.',
    'vinyl-flooring':
      'Un piso práctico cuando la losa mojada ya está seca. Muestra el desnivel que la alfombra escondía.',
    'laminate-flooring': 'Apariencia de madera para cuartos secos. No es piso para un cuarto que siguió mojado.',
    carpentry: 'Molduras, puertas y muebles empotrados, incluso en muros que ya no están a escuadra.',
    'tile-fireplaces': 'Un marco nuevo de loseta cuando el muro de atrás está sano y seco.',
    roofing:
      'Reparaciones, y una revisión de la capa de abajo, los vierteaguas y las ventilaciones, no solo las tejas que se ven desde la calle.',
    'roof-replacement': 'El techo viejo sale y entra uno nuevo cuando un parche no va a aguantar.',
    'roofing-emergency-tarp-repair':
      'Una cubierta temporal en un techo abierto, puesta cuando es seguro estar arriba.',
    siding: 'Las piezas que se llevó el viento, igualadas a los muros que siguen en su lugar.',
    'patios-decks': 'Pisos exteriores junto a la casa.',
    patios: 'Un patio con pendiente para que el agua se aleje del muro y de la losa.',
    decks: 'Un deck a la medida del lote, pensado para la humedad de Houston.',
    gazebos: 'Una estructura de sombra independiente, planeada según el patio y el drenaje.',
    gutters: 'Canaletas y bajantes para una lluvia fuerte de Houston.',
    'fence-installation-repair': 'Una barda dañada por una tormenta, o un tramo nuevo en la línea que usted tiene.',
    'water-damage-restoration':
      'Encontrar el agua, sacarla, secar lo que alcanzó y reconstruir los acabados que usted contrate.',
    'painting-drywall-repair':
      'Muros abiertos para secar, cerrados y pintados solo cuando la estructura está seca.',
    'emergency-board-up': 'Madera sobre una ventana rota o una puerta que no cierra el cuarto.',
    'commercial-storm-restoration':
      'Apartamentos, asociaciones y edificios comerciales, con fotos marcadas por unidad y por cuarto.',
    'insurance-claims':
      'Fotos, un alcance por escrito y una reunión en el lugar con su ajustador cuando usted lo pida.',
    'fire-damage-restoration':
      'Tablas, limpieza de hollín y olor, secado del agua de los bomberos y la reconstrucción que usted contrate.',
    'hail-damage-roof-repair':
      'Inspección, fotos para un reclamo, y reparación o cambio después del granizo, con canaletas y siding.',
  },
  processEyebrow: 'Proceso',
  processHeading: 'Cómo avanza un trabajo.',
  processIntro:
    'Una llamada de restauración y una de remodelación tienen la misma forma. Cambia lo que hay que detener y lo que usted quiere cambiar.',
  steps: [
    {
      index: '01',
      title: 'Llamar',
      body: 'Llame al (713) 909-0034 o envíe un texto a ese número. Diga si sigue entrando agua o si el techo está abierto. De lunes a sábado, de 8:00 a. m. a 6:00 p. m., es cuando programamos una visita que no es una fuga activa.',
    },
    {
      index: '02',
      title: 'Ver la propiedad',
      body: 'Vamos a la casa, al apartamento o al edificio. Vemos por dónde entró el agua, cómo está el techo y qué cuartos quiere cambiar. Medimos y fotografiamos lo que vemos.',
    },
    {
      index: '03',
      title: 'Separar los alcances',
      body: 'Una mancha de tormenta y una cocina que usted ya quería cambiar son líneas de trabajo distintas. Escribimos la reparación y, si usted la quiere, la remodelación. Las líneas separadas dejan las fotos claras.',
    },
    {
      index: '04',
      title: 'El reclamo, cuando existe',
      body: 'Si usted abrió un reclamo, enviamos nuestro estimado a su compañía de seguros y lo revisamos con el ajustador. Elite trabaja con su compañía de seguros como su contratista y negocia el alcance del reclamo. Su aseguradora decide el pago.',
    },
    {
      index: '05',
      title: 'Secar y construir',
      body: 'El agua estancada sale. Los ventiladores y los deshumidificadores trabajan hasta que la estructura está seca. Después reparamos el daño o construimos la remodelación que usted contrató. Nuestro equipo hace el trabajo. Usted llama a una oficina mientras sigue.',
    },
    {
      index: '06',
      title: 'Recorrido final',
      body: 'Limpiamos y recorremos el trabajo terminado con usted. Puede ver lo que se reemplazó, preguntar por lo que todavía se ve abierto y guardar las fotos con sus registros.',
    },
  ],
  areasEyebrow: 'Dónde trabajamos',
  areasHeading: 'Ciudades, vecindarios y zonas de servicio.',
  areasIntro:
    'Abajo está cada página de ciudad y de vecindario. Esas páginas describen las casas. La lista de zonas reúne las comunidades que cubrimos desde nuestra oficina en el oeste de Houston. Westchase, Alief y el Energy Corridor tienen su propia página de zona, porque quedan junto a la oficina. Las demás comunidades enlazan a su página de daño de agua, que es la visita de restauración que programamos ahí.',
  citiesLabel: 'Páginas de ciudades y vecindarios',
  areasLabel: 'Zonas de servicio',
  faqEyebrow: 'Preguntas',
  faqHeading: 'Conviene saberlo.',
  faqs: [
    {
      q: '¿Qué hace una empresa de restauración en Houston?',
      a: 'Daño de agua, tormenta y granizo, limpieza de fuego y humo, y la reparación que sigue. La misma empresa también remodela cocinas, baños, pisos y los otros trabajos de esta página. Remodelar puede esperar a que la casa esté seca.',
    },
    {
      q: '¿Trabajan con el seguro?',
      a: 'Sí. Elite trabaja con su compañía de seguros como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. Su aseguradora decide la cobertura y el pago.',
    },
    {
      q: '¿Dónde está la oficina y a qué hora abre?',
      a: 'Nuestra oficina en el oeste de Houston está en 511 Crestwater Ct, Houston, TX 77082. Llame al (713) 909-0034. De lunes a sábado, de 8:00 a. m. a 6:00 p. m. El domingo la oficina está cerrada. La visita es en su propiedad.',
    },
    {
      q: '¿Solo trabajan cerca de la oficina?',
      a: 'No. La oficina está en el oeste de Houston. Las páginas de ciudad y los enlaces de zona de esta página cubren el área de Houston, incluso Katy, Sugar Land, Pearland, Baytown y The Woodlands. Acordamos una ventana de visita cuando hablamos.',
    },
    {
      q: '¿Pueden ayudar en un edificio de apartamentos o en un negocio?',
      a: 'Sí. Dueños y administradores pueden llamar por un techo abierto, un vidrio roto o agua adentro. Las fotos de un edificio de varias unidades se marcan por unidad. Una casa es otro alcance, escrito aparte.',
    },
    {
      q: '¿Los acabados nuevos pueden ir mientras la casa está mojada?',
      a: 'No. Pisos, drywall y gabinetes entran cuando la estructura está seca. Podemos hablar de una distribución nueva durante el secado. No cerramos acabados sobre material húmedo.',
    },
  ],
  relatedHeading: 'También en este sitio',
  related: [
    { href: '/es/restoration-vs-remodel', label: 'Restauración o remodelación' },
    { href: '/es/houston-storm-damage', label: 'Daño por tormenta en Houston' },
    { href: '/es/emergency', label: 'Emergencia' },
    { href: '/es/emergency-water-damage', label: 'Emergencia de agua' },
    { href: '/es/contact', label: 'Contacto' },
    { href: '/es/services', label: 'Todos los servicios' },
  ],
  ctaTitle: 'Cuéntenos qué necesita la casa.',
  ctaBody:
    'Llame al (713) 909-0034. Si sigue entrando agua, use la página de emergencia. Para un baño, una cocina o un techo que está planeando, pida un estimado y describa el cuarto.',
  ctaButton: 'Pedir un estimado',
  ctaHref: '/es/contact',
  catalogName: 'Restauración y remodelación en Houston',
};

assertHubCopy(restorationCompanyEs, {
  min: 1100,
  max: 2200,
  officePhrase: 'nuestra oficina en el oeste de Houston',
  adjusterPhrase: 'No somos ajustadores públicos.',
  negotiates: /negocia el alcance del reclamo/,
});
