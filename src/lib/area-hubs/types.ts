import type { Img } from '@/lib/images';

/** Expanded copy for 12 area hubs. Text cards keep empty image fields. */

export const expandedHubSlugs = [
  'bellaire',
  'memorial',
  'cinco-ranch',
  'the-heights',
  'spring-branch',
  'sugar-land',
  'west-university',
  'river-oaks',
  'energy-corridor',
  'katy',
  'the-woodlands',
  'pearland',
] as const;

export type ExpandedHubSlug = (typeof expandedHubSlugs)[number];

/** Placeholder image. `src` stays empty so the card renders as text. */
export type EmptyProjectImage = {
  src: '';
  alt: '';
};

export const emptyProjectImage: EmptyProjectImage = { src: '', alt: '' };

export type LocalProjectCard = {
  title: string;
  trade: string;
  summary: string;
  image: EmptyProjectImage;
};

export type AreaHubExpansion = {
  slug: ExpandedHubSlug;
  h1: readonly [string, string];
  title: string;
  description: string;
  lede: string;
  introHeading: string;
  intro: readonly string[];
  servicesHeading: string;
  servicesIntro: string;
  services: readonly { heading: string; paragraphs: readonly string[] }[];
  timelineHeading: string;
  timeline: readonly { heading: string; body: string }[];
  projectsHeading: string;
  projectsIntro: string;
  projects: readonly LocalProjectCard[];
  /** Real photographs for this hub. Absent on hubs that have no pictures yet. */
  photos?: readonly Img[];
  faqs: readonly { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  /** Proof and phone near the top of the page. */
  proof?: string;
  /** Kitchen, bath, flooring, and water-damage rebuild in one company. */
  fullRemodel?: string;
  streetsHeading?: string;
  streets?: readonly string[];
  issuesHeading?: string;
  issues?: readonly string[];
  /** Hubs without photographs point at nearby hubs that have them. */
  photoNote?: string;
};

export function hubPlainText(hub: AreaHubExpansion) {
  return [
    ...hub.h1,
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
    ...(hub.photos ?? []).map((photo) => photo.alt),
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
  ].join('\n');
}
