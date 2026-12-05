import type { AreaProfile } from '@/lib/local/areas';
import { areaProfiles } from '@/lib/local/areas';
import type { LocalCopy } from '@/lib/local/engine';
import { group1 } from '@/lib/local/kitchen/group-1';
import { group2 } from '@/lib/local/kitchen/group-2';
import { group3 } from '@/lib/local/kitchen/group-3';
import { group4 } from '@/lib/local/kitchen/group-4';
import { group5 } from '@/lib/local/kitchen/group-5';
import type { KitchenBody, KitchenBuilder, KitchenCityCopy } from '@/lib/local/kitchen/types';

const builders: Record<string, KitchenBuilder> = {
  ...group1,
  ...group2,
  ...group3,
  ...group4,
  ...group5,
};

function cityCopy(area: AreaProfile): KitchenCityCopy {
  const build = builders[area.slug];
  if (!build) throw new Error(`Missing kitchen copy for ${area.slug}`);
  return build(area);
}

const enOffice = 'our office in west Houston (77082)';
const esOffice = 'nuestra oficina en el oeste de Houston (77082)';

function bodyText(body: KitchenBody) {
  return [
    body.lede,
    ...body.paragraphs,
    ...body.notes.flatMap((note) => [note.title, note.body]),
    ...body.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join('\n');
}

function withOffice(body: KitchenBody, sentence: string, needle: string): KitchenBody {
  if (bodyText(body).includes(needle)) return body;
  return { ...body, paragraphs: [...body.paragraphs, sentence] };
}

function asLocal(body: KitchenBody): LocalCopy {
  return {
    lede: body.lede,
    paragraphs: body.paragraphs,
    notes: body.notes,
    faqs: body.faqs,
  };
}

export function kitchenLocalCopy(area: AreaProfile): LocalCopy {
  return asLocal(
    withOffice(
      cityCopy(area).en,
      `Visits for this kitchen are set from ${enOffice}.`,
      enOffice,
    ),
  );
}

export function kitchenFacts(area: AreaProfile) {
  return cityCopy(area).en.facts;
}

export function kitchenSpanish(area: AreaProfile) {
  return withOffice(
    cityCopy(area).es,
    `Las visitas de esta cocina se fijan en ${esOffice}.`,
    esOffice,
  );
}

export function allKitchenCopies() {
  return areaProfiles.map((area) => ({ area, copy: cityCopy(area) }));
}
