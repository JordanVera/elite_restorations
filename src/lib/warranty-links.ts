/** Shared warranty URLs. Page copy stays out of this file so the client bundle stays small. */

export const warrantyPath = '/warranty';
export const warrantyPathEs = '/es/warranty';

/** Remodeling and water damage restoration: one-year workmanship warranty. */
export const oneYearWarrantySlugs = [
  'kitchen-remodeling',
  'bathroom-remodeling',
  'wood-flooring',
  'tile-flooring',
  'vinyl-flooring',
  'laminate-flooring',
  'water-damage-restoration',
] as const;

/** Roofing, including hail damage roofing: five-year workmanship warranty. */
export const fiveYearWarrantySlugs = [
  'roofing',
  'roof-replacement',
  'hail-damage-roof-repair',
] as const;

export const oneYearWarrantyLink = {
  href: warrantyPath,
  label: 'One-year workmanship warranty',
} as const;

export const fiveYearWarrantyLink = {
  href: warrantyPath,
  label: 'Five-year roofing workmanship warranty',
} as const;

export const oneYearWarrantyLinkEs = {
  href: warrantyPathEs,
  label: 'Garantía de mano de obra de un año',
} as const;

export const fiveYearWarrantyLinkEs = {
  href: warrantyPathEs,
  label: 'Garantía de cinco años en techos',
} as const;

const oneYear = new Set<string>(oneYearWarrantySlugs);
const fiveYear = new Set<string>(fiveYearWarrantySlugs);

export function warrantyRelatedEs(slug: string): { href: string; label: string }[] {
  if (oneYear.has(slug)) return [oneYearWarrantyLinkEs];
  if (fiveYear.has(slug)) return [fiveYearWarrantyLinkEs];
  return [];
}
