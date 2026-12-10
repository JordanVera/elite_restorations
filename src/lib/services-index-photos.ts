import { img, type Img } from '@/lib/images';

/**
 * Photos for services-index cards that have no catalog image.
 * Kept off the service record so service-page heroes and metadata stay unchanged.
 * Fire damage has no fitting unused restoration or board-up photo in public/images.
 */
export const servicesIndexCardPhoto: Partial<Record<string, Img>> = {
  'hail-damage-roof-repair': img(
    '/images/projects/roofing/roofer-ladder-underlayment.webp',
    'Roofers installing white underlayment on a Houston house, one on a ladder at the eave and another standing on the roof',
  ),
};
