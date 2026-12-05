import type { AreaProfile } from '@/lib/local/areas';

export type KitchenNote = { title: string; body: string };
export type KitchenFaq = { q: string; a: string };
export type KitchenFact = { label: string; value: string };

/** Counted copy: lede, paragraphs, notes, and FAQs. Facts are extra and are not in the word-count band. */
export type KitchenBody = {
  lede: string;
  paragraphs: readonly string[];
  notes: readonly KitchenNote[];
  faqs: readonly KitchenFaq[];
  facts: readonly KitchenFact[];
};

export type KitchenCityCopy = {
  en: KitchenBody;
  es: KitchenBody;
};

export type KitchenBuilder = (area: AreaProfile) => KitchenCityCopy;

export const enFactLabels = ['County', 'Houses', 'Weather', 'From the office'] as const;
export const esFactLabels = ['Condado', 'Casas', 'Clima', 'Desde la oficina'] as const;
