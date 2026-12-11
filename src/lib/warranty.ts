import { assertCopyAllowed } from '@/lib/copy-guards';
import type { LegalSection } from '@/lib/legal';
import { site } from '@/lib/site';

export const warrantyPublishedDate = 'December 11, 2026';

export const warrantyTitle = 'Workmanship warranty';

export const warrantyDescription =
  'One-year workmanship warranty on kitchen, bathroom, and flooring remodeling and on water damage restoration. Five years on roofing, including hail damage.';

export const warrantyLede =
  'Kitchen, bathroom, and flooring remodeling, and water damage restoration, carry a one-year workmanship warranty. Roofing, including hail damage roofing, carries five years. Family-owned in Houston since 1993.';

const address = `${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}`;

export const warrantySections: LegalSection[] = [
  {
    heading: 'Two workmanship warranties',
    paragraphs: [
      `${site.name} is a family-owned remodeling and restoration company, serving Houston since ${site.founded}. Roofing is part of the work as well. The workmanship warranty depends on the kind of work.`,
      'Kitchen remodeling, bathroom remodeling, flooring, and water damage restoration carry a one-year workmanship warranty. Roofing, including hail damage roofing, carries a five-year workmanship warranty.',
      'This page says what those two periods cover, in plain language. The agreement for a job is the one we make with you for that project. It names the work you hired us to do.',
      `Published ${warrantyPublishedDate}.`,
    ],
  },
  {
    heading: 'One year: remodeling and water damage restoration',
    paragraphs: [
      'The one-year workmanship warranty applies to remodeling and to water damage restoration. Remodeling, on this page, means kitchen remodeling, bathroom remodeling, and flooring. Restoration, on this page, means water damage restoration.',
      'The year starts the day we finish that work. It covers our workmanship: the way we built, installed, or rebuilt the work you hired us to do.',
      'A job that also includes roofing keeps the five-year period on the roofing and the one-year period on the remodeling or the restoration.',
    ],
    links: [
      { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
      { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
      { href: '/wood-flooring', label: 'Wood flooring' },
      { href: '/tile-flooring', label: 'Tile flooring' },
      { href: '/vinyl-flooring', label: 'Vinyl flooring' },
      { href: '/laminate-flooring', label: 'Laminate flooring' },
      { href: '/water-damage-restoration', label: 'Water damage restoration' },
    ],
  },
  {
    heading: 'Five years: roofing, including hail damage',
    paragraphs: [
      'The five-year workmanship warranty applies to roofing. That includes hail damage roofing work.',
      'The five years start the day we finish that roofing work. It covers our workmanship on the roofing you hired us to do.',
      'A tarp is temporary cover. It is not a finished roof, and this five-year warranty does not apply to the tarp. The roofing pages say what the permanent work is.',
    ],
    links: [
      { href: '/roofing', label: 'Roofing' },
      { href: '/roof-replacement', label: 'Roof replacement' },
      { href: '/hail-damage-roof-repair', label: 'Hail damage roof repair' },
    ],
  },
  {
    heading: 'Workmanship and a manufacturer warranty on materials',
    paragraphs: [
      'Our warranty is on workmanship. It is the labor and the way the work was put together.',
      'Shingles, flooring, cabinets, counters, fixtures, and other products may carry a separate warranty from the company that made them. That warranty belongs to the manufacturer. We install the product. We do not rewrite that warranty, and we do not lengthen it.',
    ],
  },
  {
    heading: 'What this warranty does not cover',
    paragraphs: [
      'These limits are stated in plain language. This page is not a full legal contract.',
    ],
    items: [
      'Ordinary wear from daily use.',
      'A later storm, flood, or other act of nature, after the work is finished.',
      'Changes or repairs someone else makes after we finish, including work by another company or by the homeowner.',
      'Damage from skipping ordinary maintenance.',
      'Parts of the house we were not hired to do, and conditions that were already there and were left out of the job.',
      'A manufacturer warranty on a material. That warranty stays with the manufacturer.',
    ],
  },
  {
    heading: 'How to ask us to look at the work',
    paragraphs: [
      `Call ${site.phone.display} or email ${site.email}. Tell us the address of the job and what you are seeing. We will look at the work we did.`,
      `Our office in west Houston is at ${address}. Office hours are ${site.hours[0].days}, ${site.hours[0].time}. ${site.hours[1].days}: ${site.hours[1].time}.`,
      `${site.name} is family-owned and has been serving Houston since ${site.founded}.`,
    ],
  },
];

const extraBanned =
  /\bmoho\b|\bmold\b|\bfree estimate\b|\bestimado gratis\b|281-748-0227|\bInc\./i;

/** Allows the noun garantía. Rejects guarantee, garantizar, and the other standing bans. */
export function assertWarrantyCopy(label: string, text: string) {
  const withoutAddress = text.replaceAll(address, '');
  if (withoutAddress.includes(site.address.postalCode)) {
    throw new Error(`${label} markets ${site.address.postalCode}`);
  }
  if (extraBanned.test(text)) {
    throw new Error(`${label} uses a banned phrase: ${text.match(extraBanned)?.[0] ?? ''}`);
  }
  const stripped = text.replace(/\bgarant[ií]as?\b/gi, '');
  assertCopyAllowed(label, stripped);
}

function warrantyBlob() {
  return [
    warrantyTitle,
    warrantyDescription,
    warrantyLede,
    ...warrantySections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.items ?? []),
      ...(section.links ?? []).map((link) => link.label),
    ]),
  ].join('\n');
}

const titleWithBrand = `${warrantyTitle} | Elite Restorations`;
if (titleWithBrand.length > 60) {
  throw new Error(`Warranty title is ${titleWithBrand.length} characters`);
}
if (warrantyDescription.length > 155) {
  throw new Error(`Warranty description is ${warrantyDescription.length} characters`);
}
assertWarrantyCopy('/warranty', warrantyBlob());
