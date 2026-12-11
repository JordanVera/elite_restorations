import { assertCopyAllowed } from '@/lib/copy-guards';
import {
  getCaseStudy,
  showcaseJsonLd,
  type CaseLink,
  type CaseStudy,
  type ProjectShowcase,
} from '@/lib/case-studies';
import { spanishImageText } from '@/lib/es/image-text';
import { spanishProjectTransformations } from '@/lib/es/project-stories';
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

function esSummary(id: (typeof spanishProjectTransformations)[number]['id']) {
  const item = spanishProjectTransformations.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing Spanish transformation: ${id}`);
  return item.summary;
}

function localizeShowcase(
  slug: string,
  fields: {
    projectHref: string;
    projectLabel: string;
    sections: readonly { heading: string; summary: string }[];
    related: readonly CaseLink[];
  },
): ProjectShowcase {
  const english = getCaseStudy(slug)?.showcase;
  if (!english) throw new Error(`Missing showcase: ${slug}`);
  if (english.sections.length !== fields.sections.length) {
    throw new Error(`Spanish showcase sections drifted: ${slug}`);
  }
  return {
    projectHref: fields.projectHref,
    projectLabel: fields.projectLabel,
    related: fields.related,
    sections: english.sections.map((section, index) => {
      const copy = fields.sections[index];
      if (!copy) throw new Error(`Missing Spanish section: ${slug}`);
      return { heading: copy.heading, summary: copy.summary, groups: section.groups };
    }),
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
  metaTitle: 'Remodelación de cocina en Cypress',
  description:
    'Fotos de antes y después de una cocina en Cypress, octubre de 2026: gabinetes shaker, cuarzo, backsplash y tarja de acero. Llame al (713) 909-0034.',
  lines: ['Una cocina en Cypress,', 'antes y después.'],
  lede: 'Terminada en octubre de 2026 en BlackHorse Ranch South, Cypress. Las fotografías muestran la cocina antes de los gabinetes y las cubiertas nuevas, y los pisos de la planta baja antes y después del vinil con aspecto de madera.',
  serviceLabel: 'Remodelación de cocinas',
  steps: [],
  showcase: localizeShowcase('cypress-kitchen-remodel', {
    projectHref: '/es/projects/blackhorse-ranch-cypress',
    projectLabel: 'Cocina y pisos de la planta baja en Cypress',
    sections: [
      { heading: 'Cocina', summary: esSummary('kitchen') },
      { heading: 'Pisos', summary: esSummary('flooring') },
    ],
    related: [
      { href: '/es/projects/blackhorse-ranch-cypress', label: 'El proyecto en Cypress' },
      { href: '/es/cypress-flooring-remodel', label: 'Los pisos de la planta baja' },
      { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
      { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
      { href: '/es/kitchen-remodeling-cypress-tx', label: 'Remodelación de cocinas en Cypress' },
    ],
  }),
});

export const cypressFlooringEs = spanishStudy('cypress-flooring-remodel', {
  path: '/es/cypress-flooring-remodel',
  title: 'Remodelación de pisos en Cypress',
  metaTitle: 'Remodelación de pisos en Cypress',
  description:
    'Fotos de antes y después de duela de vinil de lujo con aspecto de madera en Cypress, octubre de 2026. Llame al (713) 909-0034.',
  lines: ['Pisos en Cypress,', 'antes y después.'],
  lede: 'Terminada en octubre de 2026 en BlackHorse Ranch South, Cypress. Las fotografías muestran los pisos de la planta baja quitados hasta la losa, los cuartos preparados con ventiladores de secado, compuesto autonivelante sobre la losa, y duela de vinil de lujo con aspecto de madera en el comedor y en la sala.',
  serviceLabel: 'Pisos de vinil',
  steps: [],
  showcase: localizeShowcase('cypress-flooring-remodel', {
    projectHref: '/es/projects/blackhorse-ranch-cypress',
    projectLabel: 'Pisos de la planta baja en Cypress',
    sections: [
      {
        heading: 'Pisos de la planta baja',
        summary:
          'La planta baja de una casa en Cypress, con el piso viejo retirado hasta la losa. Los cuartos quedaron preparados y contenidos, con ventiladores de secado, y se vació compuesto autonivelante para emparejar la losa. Duela de vinil de lujo con aspecto de madera quedó en el comedor y en la sala. Terminado en octubre de 2026 en BlackHorse Ranch South.',
      },
    ],
    related: [
      { href: '/es/projects/blackhorse-ranch-cypress', label: 'El proyecto en Cypress' },
      { href: '/es/cypress-kitchen-remodel', label: 'La cocina en Cypress' },
      { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
      { href: '/es/vinyl-flooring-cypress-tx', label: 'Pisos de vinil en Cypress' },
    ],
  }),
});

export const katyBathroomEs = spanishStudy('katy-bathroom-remodel', {
  path: '/es/katy-bathroom-remodel',
  title: 'Remodelación de baño en Katy',
  metaTitle: 'Remodelación de baño en Katy',
  description:
    'Baño en Katy, febrero de 2025: ducha de vidrio sin marco, loseta con aspecto de mármol y tina de hidromasaje. Llame al (713) 909-0034.',
  lines: ['Un baño en Katy,', 'terminado en 2025.'],
  lede: 'Una ducha con aspecto de mármol y una tina de hidromasaje de esquina en Katy, terminada en febrero de 2025. Estas fotografías son de ese baño.',
  serviceLabel: 'Remodelación de baños',
  steps: [],
  showcase: localizeShowcase('katy-bathroom-remodel', {
    projectHref: '/es/projects/katy-marble-bathroom',
    projectLabel: 'Baño con aspecto de mármol en Katy',
    sections: [
      {
        heading: 'Baño terminado',
        summary:
          'Una ducha de vidrio sin marco y una tina de hidromasaje de esquina en Katy, terminada en febrero de 2025. Loseta de gran formato, blanca y gris con aspecto de mármol, cubre los muros. La ducha tiene piso de mosaico de piedritas, banca integrada y ventanas de bloques de vidrio.',
      },
    ],
    related: [
      { href: '/es/projects/katy-marble-bathroom', label: 'El proyecto del baño en Katy' },
      { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
      { href: '/es/bathroom-remodeling-katy-tx', label: 'Remodelación de baños en Katy' },
    ],
  }),
});

export const crosbyWaterEs = spanishStudy('crosby-water-damage-case', {
  path: '/es/crosby-water-damage-case',
  title: 'Reparación por agua en Crosby',
  metaTitle: 'Reparación por agua en Crosby',
  description:
    'Daño de agua en Crosby, hallado en enero de 2025. Secado hasta marzo. Cocina y baño terminados en abril de 2025. Fotos. Llame al (713) 909-0034.',
  lines: ['Daño de agua', 'reparado en Crosby.'],
  lede: 'El daño de agua se encontró en enero de 2025 en una casa de Crosby. El secado corrió de febrero a marzo de 2025. La cocina y el baño quedaron terminados en abril de 2025.',
  serviceLabel: 'Restauración por daño de agua',
  steps: [],
  showcase: localizeShowcase('crosby-water-damage-case', {
    projectHref: '/es/projects/crosby-water-damage',
    projectLabel: 'Reparación por daño de agua en Crosby',
    sections: [
      { heading: 'Cocina y secado', summary: esSummary('water-damage') },
      { heading: 'Baño', summary: esSummary('bathroom') },
    ],
    related: [
      { href: '/es/projects/crosby-water-damage', label: 'El proyecto en Crosby' },
      { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
      { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
      { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
    ],
  }),
});

export const katyRoofEs = spanishStudy('katy-stone-home-roof', {
  path: '/es/katy-stone-home-roof',
  title: 'Cambio de techo en Katy',
  metaTitle: 'Cambio de techo en Katy',
  description:
    'Cambio de techo en Katy, 2025, en una casa de piedra de dos pisos. Retiro hasta el entablado y tejas arquitectónicas marrones. Llame al (713) 909-0034.',
  lines: ['Un cambio de techo en Katy,', 'terminado en 2025.'],
  lede: 'Un cambio de techo completo en una casa de piedra de dos pisos en Katy, terminado en 2025. El techo viejo salió hasta el entablado y se pusieron tejas arquitectónicas marrones.',
  serviceLabel: 'Techos',
  steps: [],
  showcase: localizeShowcase('katy-stone-home-roof', {
    projectHref: '/es/projects/stone-home-re-roof-katy',
    projectLabel: 'Cambio de techo en una casa de piedra en Katy',
    sections: [{ heading: 'Cambio de techo', summary: esSummary('roofing') }],
    related: [
      { href: '/es/projects/stone-home-re-roof-katy', label: 'El proyecto del cambio de techo en Katy' },
      { href: '/es/projects/roofs-read-from-above', label: 'Otras fotos de proyectos de techo' },
      { href: '/es/roofing', label: 'Techos' },
      { href: '/es/roof-replacement', label: 'Reemplazo de techo' },
      { href: '/es/roofing-katy-tx', label: 'Techos en Katy' },
      { href: '/es/roof-replacement-katy-tx', label: 'Reemplazo de techo en Katy' },
    ],
  }),
});

const spanishStudies = [
  waterHeaterFloodEs,
  kitchenCaseStudyEs,
  cypressKitchenEs,
  cypressFlooringEs,
  katyBathroomEs,
  crosbyWaterEs,
  katyRoofEs,
];

const blockedSpanish =
  /77082|281-748-0227|free estimate|free consultation|estimado gratis|consulta gratis|\bgratis\b|\bmold\b|\bmoho\b|George to confirm|\[George|terracotta|katy-deck|la marque|lamarque/i;

for (const study of spanishStudies) {
  const showcase = study.showcase;
  if (!showcase) continue;
  if (!titleFits(study.metaTitle)) {
    throw new Error(`Spanish case title does not fit: ${study.metaTitle}`);
  }
  if (study.description.length > 155 || fitDescription(study.description) !== study.description) {
    throw new Error(
      `Spanish case description is ${study.description.length} characters: ${study.slug}`,
    );
  }
  const english = getCaseStudy(study.slug)?.showcase;
  if (!english) throw new Error(`Missing English showcase: ${study.slug}`);
  const blob = [
    study.title,
    study.metaTitle,
    study.description,
    study.lede,
    study.serviceLabel,
    ...study.lines,
    showcase.projectLabel,
    ...showcase.sections.flatMap((section) => [section.heading, section.summary]),
    ...showcase.related.map((link) => `${link.href} ${link.label}`),
  ].join('\n');
  if (blockedSpanish.test(blob)) throw new Error(`${study.path} includes a blocked phrase`);
  assertCopyAllowed(study.path, blob);
  if (!showcase.projectHref.startsWith('/es/projects/')) {
    throw new Error(`${study.path} project link is not Spanish`);
  }
  showcase.sections.forEach((section, index) => {
    const source = english.sections[index];
    if (!source || section.heading === source.heading || section.summary === source.summary) {
      throw new Error(`${study.path} is still using English showcase copy`);
    }
    if (section.groups.length !== source.groups.length) {
      throw new Error(`${study.path} photo groups drifted`);
    }
    section.groups.forEach((group, groupIndex) => {
      const photos = source.groups[groupIndex];
      if (!photos || group.phase !== photos.phase || group.images.length !== photos.images.length) {
        throw new Error(`${study.path} photos drifted`);
      }
      group.images.forEach((image) => {
        if (spanishImageText(image.alt) === image.alt) {
          throw new Error(`Missing Spanish alt for ${image.src}`);
        }
      });
    });
  });
  const graph = JSON.stringify(showcaseJsonLd(study, 'es'));
  if (blockedSpanish.test(graph)) throw new Error(`${study.path} JSON-LD includes a blocked phrase`);
}
