import { areaProfiles } from '@/lib/local/areas';
import { allKitchenCopies } from '@/lib/local/kitchen';
import { assertCopyAllowed } from '@/lib/copy-guards';
import { wordCount } from '@/lib/words';

const priority = new Set([
  'houston',
  'katy',
  'memorial',
  'energy-corridor',
  'westchase',
  'alief',
  'sugar-land',
  'bellaire',
  'the-heights',
  'the-woodlands',
  'pearland',
  'richmond',
]);

function blob(body: { lede: string; paragraphs: readonly string[]; notes: readonly { title: string; body: string }[]; faqs: readonly { q: string; a: string }[]; facts?: readonly { label: string; value: string }[] }) {
  return [
    body.lede,
    ...body.paragraphs,
    ...body.notes.flatMap((note) => [note.title, note.body]),
    ...body.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...(body.facts ?? []).flatMap((fact) => [fact.label, fact.value]),
  ].join('\n');
}

function counted(body: { lede: string; paragraphs: readonly string[]; notes: readonly { title: string; body: string }[]; faqs: readonly { q: string; a: string }[] }) {
  return wordCount([
    body.lede,
    ...body.paragraphs,
    ...body.notes.flatMap((note) => [note.title, note.body]),
    ...body.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]);
}

function normalize(text: string) {
  let out = text.toLowerCase();
  const names = [...areaProfiles.map((area) => area.name)].sort((a, b) => b.length - a.length);
  for (const name of names) {
    out = out.replaceAll(name.toLowerCase(), ' ');
    if (name.startsWith('The ')) out = out.replaceAll(name.slice(4).toLowerCase(), ' ');
  }
  return out.replace(/[^a-z0-9áéíóúüñ]+/gi, ' ').replace(/\s+/g, ' ').trim();
}

function shingles(text: string, n = 5) {
  const words = text.split(' ').filter(Boolean);
  const set = new Set<string>();
  for (let i = 0; i <= words.length - n; i += 1) set.add(words.slice(i, i + n).join(' '));
  return set;
}

function containment(a: Set<string>, b: Set<string>) {
  let inter = 0;
  for (const item of a) if (b.has(item)) inter += 1;
  return inter / (Math.min(a.size, b.size) || 1);
}

const pages = allKitchenCopies();
const errors: string[] = [];
const seen = new Set<string>();

for (const { area, copy } of pages) {
  seen.add(area.slug);
  const words = counted(copy.en);
  const faqCount = copy.en.faqs.length;
  const min = priority.has(area.slug) ? 900 : 750;
  const max = priority.has(area.slug) ? 1700 : 1550;
  const expectedFaqs = priority.has(area.slug) ? 5 : 4;
  if (words < min || words > max) errors.push(`${area.slug} en ${words} words`);
  if (faqCount !== expectedFaqs) errors.push(`${area.slug} en faqs ${faqCount}`);
  if (copy.es.faqs.length !== faqCount) errors.push(`${area.slug} es faqs ${copy.es.faqs.length}`);
  if (counted(copy.es) < 650) errors.push(`${area.slug} es thin ${counted(copy.es)}`);
  if (!copy.en.paragraphs.some((p) => p.includes(area.name) || (area.name === 'Galleria Area' && /Galleria area/i.test(p)))) {
    errors.push(`${area.slug} missing city name`);
  }
  if (!copy.en.lede.includes('our office in west Houston (77082)') && !copy.en.paragraphs.join(' ').includes('our office in west Houston (77082)') && !blob(copy.en).includes('our office in west Houston (77082)')) {
    errors.push(`${area.slug} missing office`);
  }
  if (!blob(copy.es).includes('nuestra oficina en el oeste de Houston (77082)')) errors.push(`${area.slug} missing es office`);
  if (!blob(copy.en).includes('(713) 909-0034')) errors.push(`${area.slug} missing phone`);
  if (!blob(copy.es).includes('(713) 909-0034')) errors.push(`${area.slug} missing es phone`);
  try {
    assertCopyAllowed(area.slug, blob(copy.en));
    assertCopyAllowed(`es/${area.slug}`, blob(copy.es));
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }
}

for (const area of areaProfiles) {
  if (!seen.has(area.slug)) errors.push(`missing ${area.slug}`);
}

const enNorm = pages.map((page) => ({
  slug: page.area.slug,
  set: shingles(normalize(blob(page.copy.en))),
}));
let worst = { pair: '', score: 0 };
const focusPairs = [
  ['katy', 'pearland'],
  ['katy', 'river-oaks'],
  ['the-woodlands', 'river-oaks'],
  ['houston', 'copperfield'],
  ['sugar-land', 'cinco-ranch'],
];
const focus: Record<string, number> = {};
for (let i = 0; i < enNorm.length; i += 1) {
  for (let j = i + 1; j < enNorm.length; j += 1) {
    const score = containment(enNorm[i].set, enNorm[j].set);
    if (score > worst.score) worst = { pair: `${enNorm[i].slug} vs ${enNorm[j].slug}`, score };
    if (score > 0.35) errors.push(`similar ${enNorm[i].slug} vs ${enNorm[j].slug} ${(score * 100).toFixed(1)}%`);
    for (const [a, b] of focusPairs) {
      if (
        (enNorm[i].slug === a && enNorm[j].slug === b) ||
        (enNorm[i].slug === b && enNorm[j].slug === a)
      ) {
        focus[`${a} vs ${b}`] = score;
      }
    }
  }
}

console.log(JSON.stringify({ pages: pages.length, worst, focus, errors: errors.slice(0, 40), errorCount: errors.length }, null, 2));
if (errors.length) process.exit(1);
