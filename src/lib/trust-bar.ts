import { googleReviews } from '@/lib/google-listing';
import { site } from '@/lib/site';

export type TrustLocale = 'en' | 'es';

/**
 * Homepage trust-bar facts.
 *
 * Registration: this repository has no Texas contractor license number and
 * no registration number. Texas does not issue a general state residential
 * remodeling or roofing license. `registrationNumber` stays null until George
 * supplies a verified number. Do not invent one.
 *
 * Crew photo: `public/` has no crew or team portrait. Photos in
 * `public/images/about/` are family pictures, and project photos (including
 * any vanity photo) are not a crew photo. `crewPhotoSrc` stays null until
 * George supplies a real crew photo. Do not generate one.
 */
export const trustBar = {
  founded: site.founded,
  reviewScore: googleReviews.score,
  reviewCount: googleReviews.count,
  reviewHref: googleReviews.href,
  registrationNumber: null,
  crewPhotoSrc: null,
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
      registrationKicker: 'Registro',
      registrationTitle: 'Número pendiente',
      registrationDetail: 'Marcador para George',
      registrationNote:
        'No hay un número de licencia ni de registro verificado en el sitio. Texas no expide una licencia general estatal para remodelación residencial o techos.',
      crewLabel: 'Foto del equipo',
      crewDetail: 'Marcador para George',
      crewNote:
        'Espacio para una foto real del equipo. George todavía tiene que enviarla. Esto no es una fotografía de personas.',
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
    registrationKicker: 'Registration',
    registrationTitle: 'Number pending',
    registrationDetail: 'Placeholder for George',
    registrationNote:
      'No verified contractor license or registration number is on this site. Texas does not issue a general state residential remodeling or roofing license.',
    crewLabel: 'Crew photo',
    crewDetail: 'Placeholder for George',
    crewNote:
      'Open slot for a real crew photo. George still needs to supply one. This is not a photograph of people.',
  };
}
