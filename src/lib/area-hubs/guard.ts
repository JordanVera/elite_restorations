import { assertCopyAllowed } from '@/lib/copy-guards';
import { parseLocalLandingSlug } from '@/lib/local-paths';
import { titleFits } from '@/lib/seo';
import { wordCount } from '@/lib/words';

import {
  expandedHubSlugs,
  hubPlainText,
  type AreaHubExpansion,
  type ExpandedHubSlug,
} from '@/lib/area-hubs/types';

const expectedZips: Record<ExpandedHubSlug, readonly string[]> = {
  bellaire: ['77401'],
  memorial: ['77079', '77024'],
  'cinco-ranch': ['77450', '77494'],
  'the-heights': ['77008', '77009'],
  'spring-branch': ['77043', '77055', '77080', '77092'],
  'sugar-land': ['77479', '77478', '77498'],
  'west-university': ['77005'],
  'river-oaks': ['77019', '77027'],
  'energy-corridor': ['77077'],
  katy: ['77494', '77493', '77450'],
  'the-woodlands': ['77380', '77381', '77382'],
  pearland: ['77581', '77584', '77588'],
};

const photoCounts: Partial<Record<ExpandedHubSlug, number>> = {
  bellaire: 8,
  memorial: 8,
  'cinco-ranch': 8,
  'the-heights': 8,
  katy: 8,
  'the-woodlands': 8,
  'river-oaks': 1,
};

const bannedExtra =
  /\b(?:gratis|free estimate|moho|mold)\b|281-748-0227|\b77082\b|\bInc\./i;

function zipsIn(text: string) {
  return [...text.matchAll(/\b(7\d{4})\b/g)].map((match) => match[1] ?? '').filter(Boolean);
}

function scannedText(hub: AreaHubExpansion) {
  return [hub.title, hub.description, hub.lede, ...hub.intro, ...hub.faqs.flatMap((faq) => [faq.q, faq.a])].join(
    '\n',
  );
}

function bodyParts(hub: AreaHubExpansion) {
  return [
    hub.lede,
    hub.introHeading,
    ...hub.intro,
    hub.servicesHeading,
    hub.servicesIntro,
    ...hub.services.flatMap((section) => [section.heading, ...section.paragraphs]),
    hub.timelineHeading,
    ...hub.timeline.flatMap((item) => [item.heading, item.body]),
    hub.projectsHeading,
    hub.projectsIntro,
    ...hub.projects.flatMap((project) => [project.title, project.trade, project.summary]),
    hub.proof ?? '',
    hub.fullRemodel ?? '',
    hub.streetsHeading ?? '',
    ...(hub.streets ?? []),
    hub.issuesHeading ?? '',
    ...(hub.issues ?? []),
    hub.photoNote ?? '',
    ...hub.faqs.flatMap((faq) => [faq.q, faq.a]),
    hub.ctaTitle,
    hub.ctaBody,
  ];
}

export function hubBodyWords(hub: AreaHubExpansion) {
  return wordCount(bodyParts(hub));
}

function paragraphsOf(hub: AreaHubExpansion) {
  return [
    ...hub.intro,
    ...hub.services.flatMap((section) => section.paragraphs),
    ...hub.timeline.map((item) => item.body),
    hub.projectsIntro,
    ...hub.projects.map((project) => project.summary),
    hub.proof ?? '',
    hub.fullRemodel ?? '',
    ...(hub.streets ?? []),
    ...(hub.issues ?? []),
    hub.photoNote ?? '',
    ...hub.faqs.map((faq) => faq.a),
    hub.ctaBody,
  ];
}

function linksIn(text: string) {
  return [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((match) => match[1] ?? '').filter(Boolean);
}

function assertLinks(hub: AreaHubExpansion, locale: 'en' | 'es', errors: string[]) {
  const text = hubPlainText(hub);
  for (const href of linksIn(text)) {
    const path = locale === 'es' ? href.replace(/^\/es/, '') : href;
    if (path === '/warranty' || path === '/contact') continue;
    const slug = path.replace(/^\//, '');
    const areaBare = slug.endsWith('-tx') ? slug.slice(0, -3) : '';
    if ((expandedHubSlugs as readonly string[]).includes(areaBare)) continue;
    if (!parseLocalLandingSlug(slug)) {
      errors.push(`${locale} ${hub.slug} links an unknown path: ${href}`);
    }
  }
}

function keywordPhrases(hub: AreaHubExpansion, locale: 'en' | 'es') {
  const area = areaKeyword(hub.slug, locale);
  if (locale === 'es') {
    const place = hub.slug === 'energy-corridor' ? 'el Energy Corridor' : area;
    return [
      `remodelación de cocinas en ${area}, TX`,
      `remodelación de baños en ${area}, TX`,
      `pisos en ${area}, TX`,
      `restauración por daño de agua en ${area}, TX`,
      `remodelación de cocina en ${place}`,
      `remodelación de baño en ${place}`,
      `pisos en ${place}`,
      `restauración por daño de agua en ${place}`,
    ];
  }
  const short = slugShortName(hub.slug);
  return [
    `kitchen remodeling in ${area}, TX`,
    `bathroom remodeling in ${area}, TX`,
    `flooring in ${area}, TX`,
    `water damage restoration in ${area}, TX`,
    `${short} kitchen remodel`,
    `${short} bathroom remodel`,
    `${short} flooring`,
    `${short} water damage restoration`,
  ];
}

function slugShortName(slug: ExpandedHubSlug) {
  if (slug === 'energy-corridor') return 'Energy Corridor';
  const names: Record<ExpandedHubSlug, string> = {
    bellaire: 'Bellaire',
    memorial: 'Memorial',
    'cinco-ranch': 'Cinco Ranch',
    'the-heights': 'The Heights',
    'spring-branch': 'Spring Branch',
    'sugar-land': 'Sugar Land',
    'west-university': 'West University',
    'river-oaks': 'River Oaks',
    'energy-corridor': 'Energy Corridor',
    katy: 'Katy',
    'the-woodlands': 'The Woodlands',
    pearland: 'Pearland',
  };
  return names[slug];
}

function areaKeyword(slug: ExpandedHubSlug, locale: 'en' | 'es') {
  if (locale === 'es' && slug === 'energy-corridor') return 'el Energy Corridor';
  const names: Record<ExpandedHubSlug, string> = {
    bellaire: 'Bellaire',
    memorial: 'Memorial',
    'cinco-ranch': 'Cinco Ranch',
    'the-heights': 'The Heights',
    'spring-branch': 'Spring Branch',
    'sugar-land': 'Sugar Land',
    'west-university': 'West University',
    'river-oaks': 'River Oaks',
    'energy-corridor': 'the Energy Corridor',
    katy: 'Katy',
    'the-woodlands': 'The Woodlands',
    pearland: 'Pearland',
  };
  return names[slug];
}

export function assertHubSet(locale: 'en' | 'es', hubs: readonly AreaHubExpansion[]) {
  const errors: string[] = [];
  if (hubs.length !== expandedHubSlugs.length) {
    errors.push(`${locale} hub count is ${hubs.length}`);
  }
  const seen = new Set<string>();
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const h1s = new Set<string>();
  const ledes = new Set<string>();
  const paragraphs = new Set<string>();
  for (const slug of expandedHubSlugs) {
    if (!hubs.some((hub) => hub.slug === slug)) errors.push(`${locale} missing ${slug}`);
  }
  for (const hub of hubs) {
    if (seen.has(hub.slug)) errors.push(`${locale} duplicate slug ${hub.slug}`);
    seen.add(hub.slug);
    const h1 = hub.h1.join(' ');
    if (h1s.has(h1)) errors.push(`${locale} duplicate H1 ${hub.slug}`);
    h1s.add(h1);
    if (!titleFits(hub.title)) errors.push(`${locale} title does not fit (${hub.title.length}): ${hub.title}`);
    if (titles.has(hub.title)) errors.push(`${locale} duplicate title ${hub.slug}`);
    titles.add(hub.title);
    if (hub.description.length > 155) {
      errors.push(`${locale} description is ${hub.description.length}: ${hub.slug}`);
    }
    if (descriptions.has(hub.description)) errors.push(`${locale} duplicate description ${hub.slug}`);
    descriptions.add(hub.description);
    if (ledes.has(hub.lede)) errors.push(`${locale} duplicate lede ${hub.slug}`);
    ledes.add(hub.lede);
    if (hub.faqs.length < 5 || hub.faqs.length > 8) {
      errors.push(`${locale} ${hub.slug} has ${hub.faqs.length} FAQs`);
    }
    if (hub.projects.length < 3) errors.push(`${locale} ${hub.slug} needs project cards`);
    for (const project of hub.projects) {
      if (project.image.src !== '' || project.image.alt !== '') {
        errors.push(`${locale} ${hub.slug} project image is not empty: ${project.title}`);
      }
    }
    const expectedPhotos = photoCounts[hub.slug] ?? 0;
    const photos = hub.photos ?? [];
    if (photos.length !== expectedPhotos) {
      errors.push(`${locale} ${hub.slug} has ${photos.length} photos, expected ${expectedPhotos}`);
    }
    for (const photo of photos) {
      if (!photo.src.startsWith(`/images/areas/${hub.slug}/`)) {
        errors.push(`${locale} ${hub.slug} photo is outside its folder: ${photo.src}`);
      }
      if (!photo.width || !photo.height) {
        errors.push(`${locale} ${hub.slug} photo is missing dimensions: ${photo.src}`);
      }
      if (/\b\d{2,}\b/.test(photo.alt)) {
        errors.push(`${locale} ${hub.slug} photo alt has a number: ${photo.alt}`);
      }
    }
    const words = hubBodyWords(hub);
    if (words < 1500) errors.push(`${locale} ${hub.slug} is ${words} words`);
    const plain = hubPlainText(hub);
    const label = locale === 'es' ? `/es/${hub.slug}-tx` : `/${hub.slug}-tx`;
    if (bannedExtra.test(plain)) {
      errors.push(`${label} uses a banned phrase: ${plain.match(bannedExtra)?.[0] ?? ''}`);
    }
    if (!plain.includes('(713) 909-0034')) errors.push(`${label} missing phone`);
    const office =
      locale === 'es' ? 'nuestra oficina en el oeste de Houston' : 'our office in west Houston';
    if (!plain.toLowerCase().includes(office.toLowerCase())) errors.push(`${label} missing office line`);
    if (!hub.proof) errors.push(`${label} missing the top proof line`);
    if (!hub.fullRemodel) errors.push(`${label} missing the full-remodel line`);
    if (!hub.streets || hub.streets.length < 2) errors.push(`${label} missing streets and ZIP codes`);
    if (!hub.issues || hub.issues.length < 2) errors.push(`${label} missing common home issues`);
    const photoHubs = new Set([
      'bellaire',
      'memorial',
      'cinco-ranch',
      'the-heights',
      'katy',
      'the-woodlands',
      'river-oaks',
    ]);
    if (photoHubs.has(hub.slug)) {
      if (hub.photoNote) errors.push(`${label} should not point away from its own photographs`);
    } else if (!hub.photoNote) {
      errors.push(`${label} missing links to photographed neighbors`);
    }
    const neighborTokens: Partial<Record<ExpandedHubSlug, readonly string[]>> = {
      'spring-branch': ['memorial-tx'],
      'energy-corridor': ['memorial-tx'],
      'sugar-land': ['cinco-ranch-tx', 'katy-tx'],
      pearland: ['cinco-ranch-tx', 'katy-tx'],
      'west-university': ['bellaire-tx', 'river-oaks-tx'],
    };
    for (const token of neighborTokens[hub.slug] ?? []) {
      if (!hub.photoNote?.includes(token)) errors.push(`${label} photo note missing ${token}`);
    }
    if (locale === 'en' && !/one company/i.test(hub.fullRemodel ?? '')) {
      errors.push(`${label} does not say the work is one company`);
    }
    if (locale === 'es' && !/una empresa/i.test(hub.fullRemodel ?? '')) {
      errors.push(`${label} does not say the work is one company`);
    }
    if (locale === 'en') {
      if (!hub.proof?.includes('Family-owned in Houston since 1993')) {
        errors.push(`${label} missing the family line`);
      }
      if (!hub.proof?.includes('4.8 stars from 91 Google reviews')) {
        errors.push(`${label} missing the review line`);
      }
      if (!/request an estimate/i.test(hub.ctaBody)) errors.push(`${label} CTA does not request an estimate`);
    } else {
      if (!hub.proof?.includes('Empresa familiar en Houston desde 1993')) {
        errors.push(`${label} missing the Spanish family line`);
      }
      if (!hub.proof?.includes('4.8 estrellas de 91 reseñas de Google')) {
        errors.push(`${label} missing the Spanish review line`);
      }
      if (!/solicite un presupuesto/i.test(hub.ctaBody)) {
        errors.push(`${label} CTA does not request an estimate`);
      }
    }
    if (!hub.ctaBody.includes('(713) 909-0034')) errors.push(`${label} CTA is missing the phone`);
    const adjuster = locale === 'es' ? 'No somos ajustadores públicos.' : 'We are not public adjusters.';
    const adjusterCount = plain.split(adjuster).length - 1;
    if (adjusterCount !== 1) errors.push(`${label} insurance sentence count is ${adjusterCount}`);
    if (locale === 'en') {
      if (!/one-year workmanship warranty/i.test(plain) || !/five years/i.test(plain)) {
        errors.push(`${label} missing warranty periods`);
      }
      if (!/do not warranty the materials/i.test(plain)) {
        errors.push(`${label} missing materials line`);
      }
    } else if (!/no cubrimos los materiales/i.test(plain) || !/un año de mano de obra/i.test(plain)) {
      errors.push(`${label} missing Spanish warranty line`);
    }
    if (locale === 'es' && !/cinco años/i.test(plain)) errors.push(`${label} missing five-year line`);
    for (const phrase of keywordPhrases(hub, locale)) {
      if (!plain.toLowerCase().includes(phrase.toLowerCase())) {
        errors.push(`${label} missing keyword: ${phrase}`);
      }
    }
    const found = [...new Set(zipsIn(scannedText(hub)))].sort();
    const expected = [...expectedZips[hub.slug]].sort();
    if (found.join() !== expected.join()) {
      errors.push(`${label} ZIP codes ${found.join(', ') || '(none)'} != ${expected.join(', ')}`);
    }
    try {
      assertCopyAllowed(label, plain);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
    assertLinks(hub, locale, errors);
    for (const paragraph of paragraphsOf(hub)) {
      const key = paragraph.replace(/\s+/g, ' ').trim();
      if (!key) continue;
      if (paragraphs.has(key)) errors.push(`${label} reuses a paragraph: ${key.slice(0, 140)}`);
      paragraphs.add(key);
    }
  }
  if (errors.length > 0) {
    throw new Error(errors.join('\n'));
  }
}

export function assertHubParity(english: readonly AreaHubExpansion[], spanish: readonly AreaHubExpansion[]) {
  const errors: string[] = [];
  for (const slug of expandedHubSlugs) {
    const en = english.find((hub) => hub.slug === slug);
    const es = spanish.find((hub) => hub.slug === slug);
    if (!en || !es) continue;
    if (en.faqs.length !== es.faqs.length) errors.push(`${slug} FAQ count differs`);
    if (en.projects.length !== es.projects.length) errors.push(`${slug} project count differs`);
    const enSrc = (en.photos ?? []).map((photo) => photo.src).join('|');
    const esSrc = (es.photos ?? []).map((photo) => photo.src).join('|');
    if (enSrc !== esSrc) errors.push(`${slug} photo files differ between languages`);
    const enZips = [...new Set(zipsIn(scannedText(en)))].sort().join();
    const esZips = [...new Set(zipsIn(scannedText(es)))].sort().join();
    if (enZips !== esZips) errors.push(`${slug} ZIP parity ${enZips} != ${esZips}`);
  }
  if (errors.length > 0) throw new Error(errors.join('\n'));
}
