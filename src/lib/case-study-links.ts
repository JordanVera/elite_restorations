import { assertCopyAllowed } from '@/lib/copy-guards';

const blocked = /77082|281-748-0227|free estimate|\bmold\b/i;

/** One in-content paragraph for the homepage and the services hubs. */
export function caseStudyIndexNote(locale: 'en' | 'es') {
  if (locale === 'es') {
    return 'La remodelación va primero. Cuatro trabajos terminados salen del registro del proyecto: una [remodelación de cocina en Cypress](/es/cypress-kitchen-remodel), una [remodelación de baño en Katy](/es/katy-bathroom-remodel), una [reparación por daño de agua en Crosby](/es/crosby-water-damage-case) y un [cambio de techo en una casa de piedra en Katy](/es/katy-stone-home-roof). Cada página se queda con las fechas y los materiales que el registro sí tiene, y marca lo que falta.';
  }
  return 'Remodeling comes first. Four finished jobs are written from the project record: a [kitchen remodel in Cypress](/cypress-kitchen-remodel), a [bathroom remodel in Katy](/katy-bathroom-remodel), a [water-damage repair in Crosby](/crosby-water-damage-case), and a [re-roof on a stone home in Katy](/katy-stone-home-roof). Each page keeps the dates and materials that are in the record, and it marks anything still missing.';
}

/** In the area-page essay, not a link list under the services. */
export function areaCaseStudyNote(areaName: string, locale: 'en' | 'es') {
  if (locale === 'es') {
    return `Una visita en ${areaName} sigue empezando por esa casa. Los trabajos terminados que el registro sí describe son una [remodelación de cocina en Cypress](/es/cypress-kitchen-remodel), una [remodelación de baño en Katy](/es/katy-bathroom-remodel), una [reparación por daño de agua en Crosby](/es/crosby-water-damage-case) y un [cambio de techo en una casa de piedra en Katy](/es/katy-stone-home-roof).`;
  }
  return `A visit in ${areaName} still starts with that house. Finished jobs the record can describe are a [kitchen remodel in Cypress](/cypress-kitchen-remodel), a [bathroom remodel in Katy](/katy-bathroom-remodel), a [water-damage repair in Crosby](/crosby-water-damage-case), and a [re-roof on a stone home in Katy](/katy-stone-home-roof).`;
}

const tradeNotes: Record<string, { en: (area: string) => string; es: (area: string) => string }> = {
  'kitchen-remodeling': {
    en: (area) =>
      `A kitchen the record can describe is the [Cypress kitchen remodel](/cypress-kitchen-remodel): shaker-style cabinets, quartz counters and a backsplash, and an undermount stainless sink, finished in October 2026. ${area} is measured on its own visit.`,
    es: (area) =>
      `Una cocina que el registro puede describir es la [remodelación de cocina en Cypress](/es/cypress-kitchen-remodel): gabinetes shaker, cubiertas de cuarzo y backsplash, y una tarja de acero empotrada, terminada en octubre de 2026. ${area} se mide en su propia visita.`,
  },
  'bathroom-remodeling': {
    en: (area) =>
      `A bathroom the record can describe is the [Katy bathroom remodel](/katy-bathroom-remodel): a frameless glass shower, marble-look tile, and a corner jetted tub, finished in February 2025. The bath in ${area} is planned from the room that is there.`,
    es: (area) =>
      `Un baño que el registro puede describir es la [remodelación de baño en Katy](/es/katy-bathroom-remodel): ducha de vidrio sin marco, loseta con aspecto de mármol y una tina de hidromasaje en la esquina, terminada en febrero de 2025. El baño en ${area} se planea desde el cuarto que está.`,
  },
  'water-damage-restoration': {
    en: (area) =>
      `A water-damage repair the record can describe is the [Crosby repair](/crosby-water-damage-case): damage found in January 2025, drying from February through March, and the kitchen and bath rebuilt by April 2025. The record does not name the source of that water. A call in ${area} starts with where the water entered this house.`,
    es: (area) =>
      `Una reparación por agua que el registro puede describir es la [reparación en Crosby](/es/crosby-water-damage-case): el daño se halló en enero de 2025, el secado fue de febrero a marzo, y la cocina y el baño quedaron rehechos en abril de 2025. El registro no nombra la fuente de esa agua. Una llamada en ${area} empieza por dónde entró el agua en esta casa.`,
  },
  roofing: {
    en: (area) =>
      `A re-roof the record can describe is the [stone home in Katy](/katy-stone-home-roof): the old roof came off down to the decking, and brown architectural shingles went on, finished in 2025. The roof in ${area} is inspected before anyone says what it needs.`,
    es: (area) =>
      `Un cambio de techo que el registro puede describir es la [casa de piedra en Katy](/es/katy-stone-home-roof): el techo viejo salió hasta el entablado y se pusieron tejas arquitectónicas marrones, terminado en 2025. El techo en ${area} se inspecciona antes de decir qué necesita.`,
  },
  'roof-replacement': {
    en: (area) =>
      `A full re-roof the record can describe is the [stone home in Katy](/katy-stone-home-roof): the old roof came off down to the decking, and brown architectural shingles went on, finished in 2025. A replacement in ${area} still starts with the roof on that house.`,
    es: (area) =>
      `Un cambio de techo completo que el registro puede describir es la [casa de piedra en Katy](/es/katy-stone-home-roof): el techo viejo salió hasta el entablado y se pusieron tejas arquitectónicas marrones, terminado en 2025. Un reemplazo en ${area} sigue empezando por el techo de esa casa.`,
  },
};

/** In the city-page body for the matching trade. Null for other trades. */
export function tradeCaseStudyNote(serviceSlug: string, areaName: string, locale: 'en' | 'es') {
  const trade = tradeNotes[serviceSlug];
  if (!trade) return null;
  return trade[locale](areaName);
}

const samples = ['Bellaire', 'The Heights', 'River Oaks', 'Katy', 'West University'];

for (const area of samples) {
  for (const locale of ['en', 'es'] as const) {
    const areaNote = areaCaseStudyNote(area, locale);
    const label = locale === 'es' ? `/es/area-case-note/${area}` : `/area-case-note/${area}`;
    if (blocked.test(areaNote)) throw new Error(`${label} includes a blocked phrase`);
    assertCopyAllowed(label, areaNote);
    for (const slug of Object.keys(tradeNotes)) {
      const note = tradeCaseStudyNote(slug, area, locale);
      if (!note) throw new Error(`Missing trade note for ${slug}`);
      const tradeLabel = locale === 'es' ? `/es/${slug}-${area}` : `/${slug}-${area}`;
      if (blocked.test(note)) throw new Error(`${tradeLabel} includes a blocked phrase`);
      assertCopyAllowed(tradeLabel, note);
    }
  }
}

for (const locale of ['en', 'es'] as const) {
  const note = caseStudyIndexNote(locale);
  const label = locale === 'es' ? '/es/case-study-index' : '/case-study-index';
  if (blocked.test(note)) throw new Error(`${label} includes a blocked phrase`);
  assertCopyAllowed(label, note);
}
