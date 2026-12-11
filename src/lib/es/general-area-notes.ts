/** Spanish copy for the general area pages. */

export type GeneralAreaNoteEs = {
  areaSlug: string;
  name: string;
  schemaName: string;
  description: string;
  lede: string;
  paragraphs: readonly string[];
  faqs: readonly { q: string; a: string }[];
};

export const generalAreaNotesEs: readonly GeneralAreaNoteEs[] = [
  {
    areaSlug: 'houston',
    name: 'Houston',
    schemaName: 'Houston, TX',
    description:
      'Remodelación en Houston: cocinas, baños y pisos, luego daño de agua. Empresa familiar desde 1993. Llame al (713) 909-0034 para pedir un estimado.',
    lede: 'La remodelación de cocinas, baños y pisos en Houston se agenda desde nuestra oficina en el oeste de Houston. La restauración por daño de agua sigue cuando la llamada es una fuga o una tormenta.',
    paragraphs: [
      'La remodelación en Houston empieza por la cocina, el baño y los pisos. Esos cuartos se planean primero. La restauración y el daño de agua vienen después, cuando la casa tiene que secarse antes de reconstruir un cuarto.',
      'Houston abarca vecindarios dentro del Loop, distritos junto a los tollways y direcciones en el condado de Harris, con límites que también llegan a Fort Bend y Montgomery. Esta página es la ciudad. La visita es una dirección.',
      'Una cocina son gabinetes, cubiertas y el piso que las encuentra, planeados como un cuarto. Un baño es la regadera, el lavabo y la loseta, con la impermeabilización antes del acabado. El piso es madera, loseta, vinil o laminado, después de medir la casa.',
      'Esta página no trae una lista de códigos postales. La dirección de Houston trae el suyo, y ese es el de la casa. El plano es el de esa dirección.',
      'El daño de agua es la restauración: una fuga de suministro, un aparato o el agua que entró en una tormenta. Vemos por dónde se fue, secamos la estructura y reparamos lo que usted contrata. Si hay seguro, documentamos el daño y le damos a su aseguradora un estimado de reparación. Su aseguradora decide la cobertura.',
      'Las visitas salen de nuestra oficina en el oeste de Houston. No hay un showroom aparte. Llame al (713) 909-0034. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Los enlaces de abajo abren cada servicio en Houston, con cocinas, baños y pisos primero.',
    ],
    faqs: [
      {
        q: '¿Qué remodelación agendan en Houston?',
        a: 'Cocinas, baños y pisos van primero: gabinetes y cubiertas, regaderas y lavabos, y madera, loseta, vinil y laminado. La restauración por daño de agua y los otros oficios están en la misma lista, cada uno con su página de Houston.',
      },
      {
        q: '¿Por qué esta página no lista códigos postales?',
        a: 'Las direcciones de Houston usan muchos códigos. El que importa es el de su casa. Díganos la dirección y agendamos la visita desde nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿En qué se distingue una visita de agua de una remodelación?',
        a: 'La remodelación empieza por el cuarto que usted quiere cambiar. La visita de agua empieza por dónde entró el agua y sigue en el secado hasta que la estructura está seca. La reconstrucción, si usted la contrata, va después. Su aseguradora decide el reclamo.',
      },
      {
        q: '¿Desde dónde agendan el trabajo en Houston?',
        a: 'Desde nuestra oficina en el oeste de Houston. La visita es en la propiedad. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Llame al (713) 909-0034 para pedir un estimado.',
      },
    ],
  },
  {
    areaSlug: 'katy',
    name: 'Katy',
    schemaName: 'Katy, TX',
    description:
      'Remodelación en Katy: cocinas, baños y pisos en 77494, 77493 y 77450, luego daño de agua. Llame al (713) 909-0034.',
    lede: 'La remodelación de cocinas, baños y pisos en Katy, incluidos 77494, 77493 y 77450, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando hay una fuga o agua de tormenta.',
    paragraphs: [
      'La remodelación en Katy empieza por la cocina, el baño y los pisos. La restauración y el daño de agua son el trabajo que sigue a una fuga o a una tormenta.',
      'Katy queda al oeste de nuestra oficina en el oeste de Houston, sobre la Interestatal 10 y el Grand Parkway, entre los condados de Harris, Fort Bend y Waller. 77494, 77493 y 77450 son los códigos de esta página. Katy es su propia ciudad, así que el permiso, cuando el trabajo lo pide, sale de la ciudad que dice la dirección.',
      'Una cocina se planea como un cuarto: distribución, gabinetes, cubiertas y el piso. Un baño se impermeabiliza antes de la loseta. La madera, la loseta, el vinil y el laminado piden una base pareja, y eso se mide en la visita.',
      'El camino desde la oficina es la Interestatal 10 o el Westpark Tollway. No hay un local en Katy. La visita es en la casa.',
      'El daño de agua en Katy suele ser una línea de suministro, un aparato o lluvia que encontró por dónde entrar. Mapeamos lo mojado, secamos y reparamos lo que usted contrata. Las calles junto a un arroyo pueden guardar agua de tormenta. Vemos esta dirección. Su aseguradora decide la cobertura.',
      'Elite Restorations es una empresa familiar y atiende Houston desde 1993. Llame al (713) 909-0034 para pedir un estimado. Los enlaces empiezan por cocinas, baños y pisos en Katy, y después el daño de agua y el resto.',
    ],
    faqs: [
      {
        q: '¿Qué códigos postales cubre esta página de Katy?',
        a: '77494, 77493 y 77450. Si su dirección de Katy usa otro código, llame igual con la dirección. Agendamos la visita desde nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Remodelan cocinas, baños y pisos en Katy?',
        a: 'Sí. Esos tres van primero: remodelación de cocinas, remodelación de baños, y pisos de madera, loseta, vinil y laminado. Cada uno tiene su página de Katy, y la página del servicio en Houston está al lado.',
      },
      {
        q: '¿Qué pasa con el daño de agua en Katy?',
        a: 'Esa visita empieza por dónde entró el agua. Secamos la estructura y reparamos lo que usted contrata. Una fuga y el agua de tormenta pueden ser pólizas distintas. Su aseguradora decide la cobertura.',
      },
      {
        q: '¿Hay una oficina en Katy?',
        a: 'No. Las visitas salen de nuestra oficina en el oeste de Houston. El camino es la Interestatal 10 o el Westpark Tollway. Llame al (713) 909-0034 para pedir un estimado. Empresa familiar, en Houston desde 1993.',
      },
    ],
  },
  {
    areaSlug: 'sugar-land',
    name: 'Sugar Land',
    schemaName: 'Sugar Land, TX',
    description:
      'Remodelación en Sugar Land: cocinas, baños y pisos en 77479, 77478 y 77498, luego restauración. Llame al (713) 909-0034.',
    lede: 'La remodelación de cocinas, baños y pisos en Sugar Land, incluidos 77479, 77478 y 77498, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando la llamada es una fuga o agua de tormenta.',
    paragraphs: [
      'La remodelación en Sugar Land empieza en la cocina, el baño y los pisos. Esos son los cuartos que planeamos primero. La restauración y el daño de agua se agendan cuando el agua es el motivo de la visita.',
      'Sugar Land es una ciudad del condado de Fort Bend, al sur de nuestra oficina en el oeste de Houston. El camino habitual es la Highway 6 o el Fort Bend Tollway. 77479, 77478 y 77498 son los códigos de esta página. Sugar Land da sus propios permisos.',
      'El trabajo de cocina son gabinetes, cubiertas y el piso que une el cuarto. El baño es la regadera o la tina, el lavabo y la loseta sobre una capa impermeable. El piso es madera, loseta, vinil o laminado, después de ver la losa.',
      'El drenaje de este lado de Fort Bend va hacia Oyster Creek y, más al oeste, el Brazos. Unas calles quedan más bajas que otras. Preguntamos qué pasó en esta casa. Una fuga de suministro y el agua que subió de afuera son visitas distintas.',
      'Si hay seguro, fotografiamos el daño y le damos a su aseguradora un estimado de reparación. Su aseguradora decide qué paga la póliza. Reparamos lo que usted contrata.',
      'No hay un showroom en Sugar Land. Llame al (713) 909-0034. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Los estimados se agendan desde nuestra oficina en el oeste de Houston.',
    ],
    faqs: [
      {
        q: '¿Qué códigos de Sugar Land usa esta página?',
        a: '77479, 77478 y 77498. Si el código es otro, traiga la dirección. La visita igual sale de nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Pueden remodelar cocina, baño y pisos en Sugar Land?',
        a: 'Sí. Remodelación de cocinas, remodelación de baños y los oficios de piso son los primeros enlaces, cada uno en su página de Sugar Land. La restauración por daño de agua va después.',
      },
      {
        q: '¿Quién da el permiso en Sugar Land?',
        a: 'Sugar Land da sus propios permisos cuando el trabajo los pide. Confirmamos la dirección antes de tratar el trabajo como un permiso de Houston. La remodelación interior igual se mide en la casa.',
      },
      {
        q: '¿Cómo atienden el daño de agua en Sugar Land?',
        a: 'Empezamos por dónde entró el agua a esta casa. Oyster Creek y el Brazos son el drenaje alrededor de la ciudad. Una fuga de adentro y el agua de afuera pueden ser pólizas distintas. Su aseguradora decide. Secamos y reparamos lo que usted contrata.',
      },
    ],
  },
  {
    areaSlug: 'atascocita',
    name: 'Atascocita',
    schemaName: 'Atascocita, TX',
    description:
      'Remodelación en Atascocita: cocinas, baños y pisos en 77346, luego daño de agua. Empresa familiar desde 1993. Llame al (713) 909-0034.',
    lede: 'La remodelación de cocinas, baños y pisos en Atascocita, en 77346, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando hay una fuga o agua de tormenta cerca de Lake Houston.',
    paragraphs: [
      'La remodelación en Atascocita empieza por cocinas, baños y pisos. La restauración por daño de agua sigue cuando la casa está mojada y tiene que secarse antes de reconstruir un cuarto.',
      'Atascocita está en el condado de Harris no incorporado, sobre FM 1960, entre Humble y Lake Houston. 77346 es el código de esta página. El permiso sigue la dirección del condado de Harris.',
      'El camino desde nuestra oficina en el oeste de Houston es la Interestatal 69 hasta FM 1960. No hay un local en Atascocita. La visita es en la propiedad.',
      'Una cocina son gabinetes, cubiertas y el piso, planeados juntos. Un baño se impermeabiliza antes de la loseta de acabado. Madera, loseta, vinil y laminado son las opciones de piso, y la base decide cuál queda parejo.',
      'Lake Houston es el borde del este. El terreno bajo más cerca del lago ha recibido agua de tormenta en ciclones pasados. Las calles más al oeste no todas vieron la misma agua. Empezamos por esta dirección. Una fuga de tubo y el agua de afuera pueden ser pólizas distintas. Su aseguradora decide.',
      'Llame al (713) 909-0034 para pedir un estimado. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Los enlaces abren primero cocinas, baños y pisos en Atascocita, y después el daño de agua y los otros oficios.',
    ],
    faqs: [
      {
        q: '¿Qué código postal usa esta página de Atascocita?',
        a: '77346. Atascocita está en el condado de Harris no incorporado, sobre FM 1960, entre Humble y Lake Houston. La visita sale de nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Remodelan cocinas y baños en Atascocita?',
        a: 'Sí, y los pisos con ellos. Remodelación de cocinas, remodelación de baños, y madera, loseta, vinil y laminado tienen cada uno una página de Atascocita. La restauración por daño de agua va después en la lista.',
      },
      {
        q: '¿Lake Houston cambia una visita de agua?',
        a: 'Cambia la pregunta. El terreno bajo más cerca del lago ha recibido agua de tormenta en ciclones pasados. Una calle más al oeste puede tener solo una fuga. Vemos esta casa. Su aseguradora decide la cobertura.',
      },
      {
        q: '¿Quién da el permiso en Atascocita?',
        a: 'El permiso sigue la dirección del condado de Harris no incorporado. Lo confirmamos en la visita antes de un trabajo que lo pida. Llame al (713) 909-0034 para pedir un estimado.',
      },
    ],
  },
  {
    areaSlug: 'league-city',
    name: 'League City',
    schemaName: 'League City, TX',
    description:
      'Remodelación en League City: cocinas, baños y pisos en 77573, luego daño de agua. Llame al (713) 909-0034 para pedir un estimado.',
    lede: 'La remodelación de cocinas, baños y pisos en League City, en 77573, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando la llamada es una fuga o agua de tormenta.',
    paragraphs: [
      'La remodelación en League City empieza por la cocina, el baño y los pisos. La restauración y el daño de agua son el paso siguiente cuando hay que secar y reconstruir el cuarto.',
      'League City es su propia ciudad sobre la Interestatal 45, en su mayor parte en el condado de Galveston, con una porción en Harris. 77573 es el código de esta página. League City da sus propios permisos.',
      'El camino desde nuestra oficina en el oeste de Houston es la Interestatal 45 al sur. No hay una oficina en League City. La cuadrilla va a la propiedad.',
      'Las cocinas se trazan antes de pedir gabinetes y cubiertas. Los baños se impermeabilizan antes de la loseta. Los pisos son madera, loseta, vinil o laminado, después de ver si la losa está lo bastante pareja.',
      'Clear Creek y la bahía son la geografía del agua. El terreno bajo cerca del arroyo ha recibido agua de tormenta en ciclones pasados. El viento de Galveston Bay es una pregunta de techo y de exterior, y en esta página va detrás de la remodelación. Una remodelación y un secado por agua son visitas distintas.',
      'Llame al (713) 909-0034. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Los estimados se agendan desde nuestra oficina en el oeste de Houston.',
    ],
    faqs: [
      {
        q: '¿Qué código usa la página de League City?',
        a: '77573. League City es su propia ciudad sobre la Interestatal 45, en su mayor parte en el condado de Galveston, con una porción en Harris. Las visitas salen de nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Remodelan una cocina, un baño o un piso en League City?',
        a: 'Sí. Esas páginas van primero: remodelación de cocinas, remodelación de baños, y madera, loseta, vinil y laminado. La restauración por daño de agua va enlazada después.',
      },
      {
        q: '¿Qué debe incluir una llamada de agua en League City?',
        a: 'Por dónde entró el agua a esta casa. El terreno bajo cerca de Clear Creek ha recibido agua de tormenta en ciclones pasados. Una fuga de suministro es otra visita. Su aseguradora decide el reclamo. Secamos y reparamos lo que usted contrata.',
      },
      {
        q: '¿Qué tan largo es el camino desde la oficina?',
        a: 'El camino habitual es la Interestatal 45 al sur desde nuestra oficina en el oeste de Houston. No hay un local en League City. Llame al (713) 909-0034 para pedir un estimado.',
      },
    ],
  },
  {
    areaSlug: 'conroe',
    name: 'Conroe',
    schemaName: 'Conroe, TX',
    description:
      'Remodelación en Conroe: cocinas, baños y pisos en 77301 y 77304, luego daño de agua. Llame al (713) 909-0034.',
    lede: 'La remodelación de cocinas, baños y pisos en Conroe, incluidos 77301 y 77304, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando usted llama por una fuga o por agua de tormenta.',
    paragraphs: [
      'La remodelación en Conroe empieza por cocinas, baños y pisos. La restauración por daño de agua va en segundo lugar, por una fuga o por agua que entró de afuera.',
      'Conroe es la sede del condado de Montgomery, al norte de The Woodlands sobre la Interestatal 45. 77301 y 77304 son los códigos de esta página. La ciudad de Conroe da el permiso dentro de la ciudad. Un lote en el condado de Montgomery no incorporado usa el mostrador del condado. Leemos la dirección.',
      'El camino desde nuestra oficina en el oeste de Houston es la Interestatal 45 al norte. No hay un showroom en Conroe.',
      'Una cocina se planea antes de pedir nada: gabinetes, cubiertas y el piso. Un baño recibe la impermeabilización antes de la loseta que se ve. Madera, loseta, vinil y laminado se instalan para el cuarto, después de medir la casa.',
      'Lake Conroe queda al oeste del pueblo. El terreno bajo cerca de los arroyos ha recibido agua de tormenta en ciclones pasados. Muchos lotes solo se encharcan con una lluvia fuerte. Vemos esta casa. Su aseguradora decide qué póliza aplica si usted presenta un reclamo.',
      'Llame al (713) 909-0034 para pedir un estimado. Elite Restorations es una empresa familiar y atiende Houston desde 1993.',
    ],
    faqs: [
      {
        q: '¿Qué códigos de Conroe aparecen aquí?',
        a: '77301 y 77304. Conroe está en el condado de Montgomery, al norte de The Woodlands. Si la dirección queda justo afuera de esos códigos, llame y confirmamos la visita desde nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Cocinas, baños y pisos van antes que la restauración?',
        a: 'En esta página, sí. Remodelación de cocinas, remodelación de baños y las páginas de piso son los primeros enlaces. La restauración por daño de agua es el grupo siguiente, y después los techos y los otros oficios. La visita igual sigue lo que usted pidió.',
      },
      {
        q: '¿Quién da el permiso de un trabajo en Conroe?',
        a: 'La ciudad de Conroe da el permiso dentro de la ciudad. Una dirección en el condado de Montgomery no incorporado es un permiso del condado. Leemos la dirección antes de agendar un trabajo que lo pida.',
      },
      {
        q: '¿Cómo tratan el agua cerca de Lake Conroe?',
        a: 'Preguntamos si el agua entró a esta casa. El terreno bajo cerca de los arroyos ha recibido agua de tormenta en ciclones pasados. Una fuga de tubo es otro trabajo. Su aseguradora decide la cobertura. Secamos y reparamos lo que usted contrata.',
      },
    ],
  },
  {
    areaSlug: 'the-woodlands',
    name: 'The Woodlands',
    schemaName: 'The Woodlands, TX',
    description:
      'Remodelación en The Woodlands: cocinas, baños y pisos en 77380, 77381 y 77382. Llame al (713) 909-0034.',
    lede: 'La remodelación de cocinas, baños y pisos en The Woodlands, incluidos 77380, 77381 y 77382, se agenda desde nuestra oficina en el oeste de Houston. La restauración por agua sigue cuando el trabajo es una fuga o agua de tormenta.',
    paragraphs: [
      'La remodelación en The Woodlands empieza por la cocina, el baño y los pisos. La restauración y el daño de agua vienen después, cuando la estructura tiene que secarse antes de terminar un cuarto.',
      'The Woodlands está en su mayor parte en el condado de Montgomery, con una porción al sur en Harris, al norte de nuestra oficina en el oeste de Houston. 77380, 77381 y 77382 son los códigos de esta página. El camino es el Beltway hasta la Interestatal 45, o el Grand Parkway.',
      'Las secciones de las villas pueden pedir una revisión del color exterior, del techo y de las cercas. Una cocina o un baño por dentro suele quedar fuera de esa revisión. Preguntamos antes de pedir materiales de exterior. La remodelación interior se mide en la casa.',
      'Los pinos sobre el techo sueltan ramas y guardan sombra. Eso entra en una conversación de techo después de una tormenta. La cocina se planea en su propia visita. El techo es un oficio de la lista de abajo. Cocinas, baños y pisos van primero.',
      'Arroyos como Panther Branch y Spring Creek tocan partes de la comunidad. Preguntamos si el agua entró en esta dirección. Una fuga de suministro y el agua del arroyo son trabajos distintos, y su aseguradora decide la cobertura.',
      'No hay un showroom en The Woodlands. Llame al (713) 909-0034. Elite Restorations es una empresa familiar y atiende Houston desde 1993. Los estimados se agendan desde nuestra oficina en el oeste de Houston.',
    ],
    faqs: [
      {
        q: '¿Qué códigos de The Woodlands nombra esta página?',
        a: '77380, 77381 y 77382. The Woodlands está en su mayor parte en el condado de Montgomery, con una porción al sur en Harris. Las visitas salen de nuestra oficina en el oeste de Houston.',
      },
      {
        q: '¿Pueden remodelar cocina, baño y pisos en The Woodlands?',
        a: 'Sí. Esos son los primeros enlaces: remodelación de cocinas, remodelación de baños, y madera, loseta, vinil y laminado, cada uno con una página de The Woodlands. La restauración por daño de agua va después.',
      },
      {
        q: '¿Las reglas de la villa cubren una cocina?',
        a: 'La revisión es común para el color exterior, el techo y las cercas. Una cocina o un baño por dentro suele quedar fuera de esa revisión. Preguntamos antes de pedir materiales de exterior, y igual medimos el cuarto.',
      },
      {
        q: '¿Qué sigue a la remodelación en esta página?',
        a: 'La restauración por daño de agua: por dónde entró, el secado y la reparación que usted contrata. Techos, siding y los otros oficios van más abajo. Su aseguradora decide el reclamo. Llame al (713) 909-0034 para pedir un estimado.',
      },
    ],
  },
];
