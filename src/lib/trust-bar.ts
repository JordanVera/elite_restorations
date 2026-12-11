import { googleReviews } from '@/lib/google-listing';
import { site } from '@/lib/site';

export type TrustLocale = 'en' | 'es';

/**
 * Homepage trust-bar facts.
 *
 * Only verified facts are shown: years serving Houston, the Google review
 * score and count, and the work the company leads with. This site has no
 * verified contractor registration number. Texas does not issue a general
 * state residential remodeling or roofing license. `public/` has no crew
 * portrait. Do not invent either.
 */
export const trustBar = {
  founded: site.founded,
  reviewScore: googleReviews.score,
  reviewCount: googleReviews.count,
  reviewHref: googleReviews.href,
} as const;

export function yearsServingHouston(year = new Date().getFullYear()) {
  return year - trustBar.founded;
}

export function trustBarCopy(locale: TrustLocale, year = new Date().getFullYear()) {
  const years = yearsServingHouston(year);
  if (locale === 'es') {
    return {
      label: 'Datos de la empresa',
      familyKicker: 'Houston\ndesde 1993',
      familyTitle: 'Empresa familiar',
      familyDetail: `${years}+ años sirviendo a dueños de casa en Houston`,
      reviewsKicker: 'Reseñas de Google',
      reviewsTitle: String(trustBar.reviewScore),
      reviewsDetail: `${trustBar.reviewCount}+ reseñas de Google`,
      reviewsAria: `${trustBar.reviewScore} en Google, ${trustBar.reviewCount} o más reseñas. Abre las reseñas de Google en una pestaña nueva.`,
      workKicker: 'La remodelación\nva primero',
      workTitle: 'Remodelación, restauración y techos',
      workDetail: 'Cocinas, baños y pisos, luego el techo',
    };
  }

  return {
    label: 'Company facts',
    familyKicker: 'Serving Houston\nsince 1993',
    familyTitle: 'Family-owned',
    familyDetail: `${years}+ years serving Houston homeowners`,
    reviewsKicker: 'Google reviews',
    reviewsTitle: String(trustBar.reviewScore),
    reviewsDetail: `${trustBar.reviewCount}+ Google reviews`,
    reviewsAria: `${trustBar.reviewScore} on Google, ${trustBar.reviewCount} or more reviews. Opens Google reviews in a new tab.`,
    workKicker: 'Remodel first',
    workTitle: 'Remodeling, restoration & roofing',
    workDetail: 'Kitchens, baths, and floors, then the roof',
  };
}
