import { getCaseStudy, type CaseStudy } from '@/lib/case-studies';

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
