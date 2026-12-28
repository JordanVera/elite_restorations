import { hubPlainText } from '@/lib/area-hubs/types';
import { getAreaHubEs } from '@/lib/area-hubs/es';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { esAreaCopy } from '@/lib/es/city-area-copy';
import { generalAreaNotesEs } from '@/lib/es/general-area-notes';
import { generalAreaSlugs } from '@/lib/general-area-notes';
import { esServiceNames, spanishServiceSlugs } from '@/lib/i18n';
import { featuredAreaHubSlugs, generalAreaServiceOrder, type AreaPage } from '@/lib/area-pages';
import { getAreaProfile } from '@/lib/local/areas';
import { localLandingSlug } from '@/lib/local-paths';
import { composeMeta, zipListPhrase } from '@/lib/meta-fit';
import { titleFits } from '@/lib/seo';
import { isCityIndexedService } from '@/lib/services';

const office = 'nuestra oficina en el oeste de Houston';

function areaTitleEs(name: string) {
  const candidates = [
    `Remodelación, techos y agua, ${name}`,
    `Techos y remodelación en ${name}`,
    `Remodelación en ${name}`,
    name,
  ];
  return candidates.find((candidate) => titleFits(candidate)) ?? name;
}

function servicesFor(areaSlug: string): AreaPage['services'] {
  return spanishServiceSlugs.filter((slug) => isCityIndexedService(slug)).map((slug) => ({
    href: `/es/${slug}`,
    label: esServiceNames[slug],
    cityHref: `/es/${localLandingSlug(slug, areaSlug)}`,
  }));
}

function remodelingTitleEs(name: string) {
  const candidates = [
    `Remodelación de cocinas en ${name}`,
    `Remodelación en ${name}, TX`,
    `${name}: cocinas, baños y pisos`,
    `${name}: remodelación`,
    name,
  ];
  const title = candidates.find((candidate) => titleFits(candidate));
  if (!title) throw new Error(`No Spanish remodeling title fits: ${name}`);
  return title;
}

const spanishHubMeta: Record<string, { title: string; description: string }> = {
  conroe: {
    title: 'Remodelación de cocinas en Conroe',
    description:
      'Remodelación de cocinas, baños y pisos en Conroe, TX, 77301 y 77304. Centro viejo y casas nuevas hacia el lago. Solicite un presupuesto: (713) 909-0034.',
  },
  'rice-village': {
    title: 'Remodelación en Rice Village',
    description:
      'Remodelación de cocinas, baños y pisos en Rice Village, Houston, 77005. Cottages sobre pilotes junto a Kirby. Solicite un presupuesto: (713) 909-0034.',
  },
};

const nearbyAlsoEs: Record<string, readonly { href: string; label: string }[]> = {
  conroe: [
    { href: '/es/the-woodlands-tx', label: 'The Woodlands' },
    { href: '/es/kitchen-remodeling-conroe-tx', label: 'Cocinas en Conroe' },
    { href: '/es/bathroom-remodeling-conroe-tx', label: 'Baños en Conroe' },
    { href: '/es/painting-drywall-repair-conroe-tx', label: 'Pintura y drywall en Conroe' },
  ],
  'rice-village': [
    { href: '/es/west-university-tx', label: 'West University' },
    { href: '/es/river-oaks-tx', label: 'River Oaks' },
    { href: '/es/the-heights-tx', label: 'The Heights' },
    { href: '/es/kitchen-remodeling-rice-village-tx', label: 'Cocinas en Rice Village' },
    { href: '/es/bathroom-remodeling-rice-village-tx', label: 'Baños en Rice Village' },
  ],
};

const esServiceRank = new Map<string, number>(
  generalAreaServiceOrder.map((slug, index) => [slug, index]),
);

function servicesForOrdered(areaSlug: string): AreaPage['services'] {
  const county = areaSlug === 'fort-bend-county';
  return spanishServiceSlugs
    .filter((slug) => isCityIndexedService(slug))
    .slice()
    .sort((a, b) => (esServiceRank.get(a) ?? 100) - (esServiceRank.get(b) ?? 100))
    .map((slug) => ({
      href: `/es/${slug}`,
      label: esServiceNames[slug],
      cityHref: county ? `/es/${slug}` : `/es/${localLandingSlug(slug, areaSlug)}`,
    }));
}

const coreAlsoEs = [
  { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
  { href: '/es/wood-flooring', label: 'Pisos de madera' },
  { href: '/es/tile-flooring', label: 'Pisos de loseta' },
  { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
  { href: '/es/laminate-flooring', label: 'Pisos laminados' },
  { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
  { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
  { href: '/es/fire-damage-restoration', label: 'Restauración por fuego y humo' },
  { href: '/es/entire-home-repipe', label: 'Reemplazo de tubería de toda la casa' },
  { href: '/es/sewer-drain-line-replacement', label: 'Reemplazo de la línea de drenaje' },
] as const;

const fortBendCityLinksEs = [
  { href: '/es/sugar-land-tx', label: 'Sugar Land' },
  { href: '/es/richmond-tx', label: 'Richmond' },
  { href: '/es/fulshear-tx', label: 'Fulshear' },
  { href: '/es/cinco-ranch-tx', label: 'Cinco Ranch' },
  { href: '/es/missouri-city-tx', label: 'Missouri City' },
  { href: '/es/rosenberg-tx', label: 'Rosenberg' },
  { href: '/es/sienna-tx', label: 'Sienna' },
] as const;

function hubDescriptionEs(name: string, slug: string, current: string) {
  const area = esAreaCopy[slug];
  const profile = getAreaProfile(slug);
  const detail =
    area?.housesNote ??
    (slug === 'fort-bend-county'
      ? 'Cocinas, baños y pisos en las ciudades del condado, y después el daño de agua.'
      : '');
  if (!detail) throw new Error(`Missing Spanish area clause for ${slug}`);
  const codes = zipListPhrase(current, { inWord: 'en', andWord: 'y' }).replace(/^ en /, '');
  const place = codes ? `${name}, ${codes}` : name;
  const near = profile ? `Cerca de ${profile.landmark}.` : '';
  const text = composeMeta(
    `Remodelación de cocinas, baños y pisos en ${place}.`,
    detail,
    ['Luego, la restauración por daño de agua.', near, 'Empresa familiar desde 1993.', 'Desde 1993.'],
    ' Llame al (713) 909-0034.',
  );
  if (text.includes('77082')) throw new Error(`${slug} Spanish area description markets 77082`);
  return text;
}

function generalEsPages(): readonly AreaPage[] {
  return generalAreaNotesEs.map((note) => {
    const county = note.areaSlug === 'fort-bend-county';
    const hub = getAreaHubEs(note.areaSlug);
    return {
      slug: `${note.areaSlug}-tx`,
      path: `/es/${note.areaSlug}-tx`,
      name: note.name,
      title: hub?.title ?? spanishHubMeta[note.areaSlug]?.title ?? remodelingTitleEs(note.name),
      description:
        hub?.description ??
        spanishHubMeta[note.areaSlug]?.description ??
        hubDescriptionEs(note.name, note.areaSlug, note.description),
      lede: hub?.lede ?? note.lede,
      paragraphs: hub?.intro ?? note.paragraphs,
      faqs: hub?.faqs ?? note.faqs,
      services: servicesForOrdered(note.areaSlug),
      also: county
        ? [...coreAlsoEs, ...fortBendCityLinksEs]
        : [...coreAlsoEs, ...(nearbyAlsoEs[note.areaSlug] ?? [])],
      heroEyebrow: 'Zona de servicio',
      heroTitle: hub?.h1 ?? [`Remodelación en ${note.name}`, 'Cocinas, baños y pisos'],
      aboutEyebrow: 'Remodelación',
      schemaName: note.schemaName,
      ...(hub ? { servicesIntro: hub.servicesIntro, hub } : {}),
      ...(county
        ? {
            servicesIntro:
              'Estos enlaces abren las páginas de servicio en Houston. Cocinas, baños y pisos van primero, y después el daño de agua y los techos. Las ciudades de Fort Bend están debajo. La visita sigue siendo una dirección.',
            serviceCaption: 'Página en Houston',
          }
        : {}),
    };
  });
}

const nearOfficeEsPages: readonly AreaPage[] = [
  {
    slug: 'westchase-tx',
    path: '/es/westchase-tx',
    name: 'Westchase',
    title: 'Westchase 77042, oeste de Houston',
    description: hubDescriptionEs(
      'Westchase',
      'westchase',
      'Westchase 77042, Houston. Remodelación de cocinas, baños y pisos, luego restauración, cerca de nuestra oficina en el oeste de Houston.',
    ),
    lede: 'Las visitas se agendan desde nuestra oficina en el oeste de Houston, en Crestwater, cerca de George Bush Park, un corto camino al oeste del distrito de Westchase. La remodelación, los techos y la restauración de Westchase salen de esa dirección.',
    paragraphs: [
      'Westchase es el distrito de oficinas, townhomes y casas unifamiliares a lo largo de Westheimer, Richmond y el Sam Houston Tollway. No es un solo plano. Un townhome con pared compartida y una casa de finales de los setenta pueden estar a unas cuadras, y el trabajo sigue el edificio.',
      'La mayor parte de esas casas se levantó de los setenta a los noventa. De este lado de Houston eso suele ser losa de concreto, no un hueco bajo el piso. Las cocinas y los baños a menudo ya se actualizaron una vez. Vemos lo que está antes de suponer que los drenajes, el piso o el techo coinciden con el año de afuera.',
      'En las secciones de townhomes suele haber una asociación que revisa el color exterior, las cercas y a veces el techo. Las calles de casas solas son menos uniformes. Una cocina o un baño por dentro suele quedar fuera de esa revisión. El permiso, cuando el trabajo lo pide, es de la ciudad de Houston. Confirmamos la dirección.',
      `La oficina no está en medio del distrito. ${office.charAt(0).toUpperCase()}${office.slice(1)} queda cerca de George Bush Park y del lado este del embalse Barker, unas 7 millas al oeste del centro de Westchase por Richmond, en línea recta. El camino es Westheimer o Richmond. El tráfico del tollway cambia la hora, así que acordamos una ventana cuando hablamos.`,
      'Este lado de la ciudad drena hacia el embalse y los bayous de la zona. La lluvia fuerte se encharca en calles planas. El terreno bajo cerca de las pozas del embalse ha recibido agua de tormenta en ciclones pasados. Los pads más altos no todos vieron la misma agua. Una fuga de calentador y el agua que subió de afuera son visitas distintas, y a veces pólizas distintas. Su aseguradora decide la cobertura. Nosotros documentamos y, si usted nos contrata, secamos y reparamos.',
      'El granizo y el viento son el mismo clima del oeste de Houston. Los techos aquí suelen ser de asfalto, en uno o dos pisos. Inspeccionamos antes de decir que una reparación aguanta. Los muros del sur y del oeste se destiñen primero cuando hay siding. Los patios suelen ser modestos, así que un deck o un patio se mide al lote y escurre lejos de la losa.',
      'No hay un local aparte en Westchase. La visita es en la propiedad. Los enlaces de abajo abren cada servicio como aplica en Westchase, de cocinas y baños a techos, daño de agua y las notas que van con un reclamo.',
    ],
    faqs: [
      {
        q: '¿La oficina de Elite Restorations está en el distrito de Westchase?',
        a: 'Las visitas se agendan desde nuestra oficina en el oeste de Houston, en Crestwater, cerca de George Bush Park. Es un corto camino al oeste del centro de Westchase por Richmond y Westheimer, unas 7 millas en línea recta. El trabajo de Westchase sale de esa dirección. No hay un segundo local en el distrito.',
      },
      {
        q: '¿Qué casas son comunes en Westchase?',
        a: 'Townhomes y casas unifamiliares, muchas de los setenta a los noventa, por lo general sobre losa. Unas secciones tienen una asociación que revisa cambios exteriores. Otras no. Preguntamos, y igual medimos la casa, porque una losa de esa época no siempre está pareja y el techo no siempre está listo para una reparación sencilla.',
      },
      {
        q: '¿Westchase se inunda?',
        a: 'Un terreno bajo cerca del embalse Barker y del drenaje de los bayous ha recibido agua de tormenta en ciclones pasados. Muchas calles solo se encharcan con lluvia fuerte. Vemos esta casa, no el distrito como una sola altura. Una visita de agua empieza por dónde entró el agua a esta casa. El viento y el granizo van aparte del agua que sube, y su aseguradora decide qué póliza aplica.',
      },
      {
        q: '¿Qué servicios agendan en Westchase?',
        a: 'La misma lista del resto del trabajo en Houston: cocinas, baños, cubiertas, backsplash, pisos, carpintería, chimeneas, techos, lonas, siding, decks y patios, pintura y drywall, daño de agua y documentación del reclamo. Cada uno tiene su página de Westchase. El trabajo igual sale de la visita.',
      },
    ],
    services: servicesFor('westchase'),
    also: [
      { href: '/es/laminate-flooring', label: 'Pisos laminados en Houston' },
      { href: '/es/entire-home-repipe', label: 'Reemplazo de tubería de toda la casa' },
      { href: '/es/sewer-drain-line-replacement', label: 'Reemplazo de la línea de drenaje' },
      { href: '/es/alief-tx', label: 'Alief' },
      { href: '/es/energy-corridor-tx', label: 'Energy Corridor' },
    ],
  },
  {
    slug: 'alief-tx',
    path: '/es/alief-tx',
    name: 'Alief',
    title: areaTitleEs('Alief'),
    description: hubDescriptionEs(
      'Alief',
      'alief',
      'Alief, Houston, TX, justo al sur de nuestra oficina en el oeste de Houston. Remodelación, techos y restauración.',
    ),
    lede: 'Alief es la comunidad del suroeste de Houston, justo al sur de la oficina en el oeste de Houston. Agendamos el trabajo desde nuestra oficina en el oeste de Houston.',
    paragraphs: [
      'Alief corre a lo largo de Bellaire Boulevard, al sur de la oficina: ranchos y casas de dos pisos, no un distrito de torres. La mayoría de las casas data de los setenta a los noventa y está sobre losa. Las cocinas y los baños a menudo se actualizaron por partes, así que un cuarto puede mezclar décadas. Vemos lo que usted quiere cambiar.',
      'Bellaire Boulevard con Dairy Ashford queda a unas 4 millas al sur de nuestra oficina en el oeste de Houston, en línea recta. Beechnut y Bellaire son los caminos de siempre. No hay una oficina en Alief. La visita es en la propiedad.',
      'Alief es parte de Houston, no una alcaldía aparte. Hay asociación en unas subdivisiones y en otras no. Cuando hace falta permiso, por lo general es de la ciudad de Houston. Una remodelación interior casi nunca es revisión de la asociación. El techo, la pintura y las cercas son lo que una asociación suele mirar, y solo donde existe.',
      'Keegans Bayou y el drenaje más amplio de Brays Bayou cruzan este suroeste. La lluvia fuerte inunda calles. Unas cuadras bajas han recibido agua de tormenta. Una fuga de suministro sobre la losa sigue siendo la llamada más ordinaria, y se ve al pie del drywall. Medimos antes de secar, y un muro se queda abierto hasta que está seco. La humedad es la razón de usar deshumidificadores en un secado de aquí.',
      'Los techos suelen ser de asfalto, en uno y dos pisos. Las pendientes del sur y del oeste envejecen más rápido. Las vemos todas antes de recomendar una reparación. El exterior a menudo es ladrillo, con algo de siding y moldura. Una reparación de siding se empata con la tabla desteñida, no con una muestra del año en que se construyó la casa. Los lotes son de suburbio, así que el acopio es más fácil que en una calle dentro del Loop, y un patio igual tiene que escurrir lejos de la losa.',
      'Los lotes tienen entrada. Eso importa para un contenedor, una entrega de piedra o quitar un techo. No pone la casa a escuadra, y no nos dice si la losa está lo bastante pareja para un piso nuevo. El vinil y el laminado enseñan un lomo que la alfombra escondía. La madera se aclimata en la casa. La loseta pide una base plana, y una regadera se impermeabiliza antes del acabado.',
      'La lista de abajo es todo lo que agendamos en Alief, cada enlace a la página de ese oficio en esta comunidad. El nombre del lugar no elige el trabajo.',
    ],
    faqs: [
      {
        q: '¿Qué tan lejos queda Alief de la oficina?',
        a: 'Las visitas se agendan desde nuestra oficina en el oeste de Houston, justo al norte de Alief. Bellaire Boulevard con Dairy Ashford queda a unas 4 millas al sur, en línea recta. El camino es Bellaire Boulevard o Beechnut. El trabajo en Alief sale de la oficina en el oeste de Houston, y el tráfico cambia la hora.',
      },
      {
        q: '¿Las casas de Alief suelen estar sobre pilotes?',
        a: 'Por lo general son losas. La casa común es un rancho o un dos pisos de los setenta a los noventa. Eso importa cuando un fregadero o una regadera tiene que moverse, porque el drenaje está bajo el concreto. Confirmamos esta casa antes de prometer un plano. Puede haber una excepción más vieja. Miramos, en lugar de discutir desde la década.',
      },
      {
        q: '¿Qué debe cubrir una inspección de techo en Alief?',
        a: 'Todas las pendientes, no solo el frente. El sur y el oeste envejecen más rápido. Los collares de hule, los valles y las uniones de metal fallan mientras el techo principal se ve tranquilo desde la calle. Fotografiamos el techo y decimos si una reparación aguanta. Elite trabaja con su aseguradora como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. No somos ajustadores públicos. Su aseguradora decide la cobertura.',
      },
      {
        q: '¿Solo remodelan cocinas en Alief?',
        a: 'No. Las cocinas son un oficio. Baños, pisos, carpintería, techos, siding, decks, pintura, daño de agua y la documentación del reclamo están en la lista de abajo, cada uno con una página de Alief. Una cocina actualizada por partes es un punto de partida común. No es el único.',
      },
    ],
    services: servicesFor('alief'),
    also: [
      { href: '/es/laminate-flooring', label: 'Pisos laminados en Houston' },
      { href: '/es/entire-home-repipe', label: 'Reemplazo de tubería de toda la casa' },
      { href: '/es/sewer-drain-line-replacement', label: 'Reemplazo de la línea de drenaje' },
      { href: '/es/westchase-tx', label: 'Westchase' },
      { href: '/es/energy-corridor-tx', label: 'Energy Corridor' },
    ],
  },
];

export const esAreaPages: readonly AreaPage[] = [...nearOfficeEsPages, ...generalEsPages()];

const bySlug = new Map(esAreaPages.map((page) => [page.slug, page]));

export function getEsAreaPage(slug: string) {
  return bySlug.get(slug);
}

const esAreaSlugs = new Set(generalAreaNotesEs.map((note) => note.areaSlug));
for (const slug of generalAreaSlugs) {
  if (!esAreaSlugs.has(slug)) throw new Error(`Missing Spanish area note: ${slug}`);
}

for (const page of esAreaPages) {
  if (!titleFits(page.title)) throw new Error(`Spanish area title does not fit: ${page.title}`);
  if (page.description.length > 155) {
    throw new Error(`${page.slug} description is ${page.description.length}`);
  }
  const blob = [
    page.lede,
    page.description,
    page.servicesIntro ?? '',
    page.serviceCaption ?? '',
    ...page.paragraphs,
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
    page.hub ? hubPlainText(page.hub) : '',
  ].join('\n');
  if (!blob.includes(office)) throw new Error(`${page.slug} missing office line`);
  const featuredHub = new Set(featuredAreaHubSlugs.map((slug) => `${slug}-tx`));
  if (featuredHub.has(page.slug)) {
    const hrefs = page.also.map((link) => link.href);
    const at = (href: string) => hrefs.indexOf(href);
    if (hrefs[0] !== '/es/bathroom-remodeling') {
      throw new Error(`${page.path} leads with kitchen`);
    }
    const remodel = [
      '/es/bathroom-remodeling',
      '/es/wood-flooring',
      '/es/tile-flooring',
      '/es/vinyl-flooring',
      '/es/laminate-flooring',
      '/es/kitchen-remodeling',
    ];
    const recovery = [
      '/es/water-damage-restoration',
      '/es/fire-damage-restoration',
      '/es/entire-home-repipe',
      '/es/sewer-drain-line-replacement',
    ];
    for (const href of recovery) {
      if (at(href) < 0) throw new Error(`${page.path} missing ${href}`);
    }
    const firstRecovery = Math.min(...recovery.map((href) => at(href)));
    for (const href of remodel) {
      if (at(href) > firstRecovery) throw new Error(`${page.path} puts ${href} after restoration`);
    }
    const leadCard = page.services[0]?.cityHref ?? '';
    if (!leadCard.includes('bathroom-remodeling')) {
      throw new Error(`${page.path} service cards lead with ${leadCard}`);
    }
  }
  if (page.slug === 'fort-bend-county-tx') {
    const invented = [...page.services.map((link) => link.cityHref), ...page.also.map((link) => link.href)].filter(
      (href) => href.includes('fort-bend-county'),
    );
    if (invented.length > 0) {
      throw new Error(`${page.path} invented a county trade URL: ${invented.join(', ')}`);
    }
    for (const city of fortBendCityLinksEs) {
      if (!page.also.some((link) => link.href === city.href)) {
        throw new Error(`${page.path} missing ${city.href}`);
      }
    }
  }
  assertCopyAllowed(page.path, blob);
}
