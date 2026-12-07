import type { Img } from "@/lib/images";

export type GuidePoint = {
  title: string;
  body: string;
};

export type GuideFigure = {
  image: Img;
  caption?: string;
  /** Second photo shown beside the lead image. Stacks when the column is narrow. */
  supporting?: GuideFigure;
};

export type GuideSection = {
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  points?: readonly GuidePoint[];
  /** Optional illustration under the heading. Does not replace other photos. */
  figure?: GuideFigure;
  /** Optional extra photos shown after the paragraphs. First is the lead image, the next two sit beside each other, and any after that sit full width underneath. */
  moreFigures?: readonly GuideFigure[];
};

export type GuideStep = {
  title: string;
  body: string;
};

export type ServiceGuide = {
  sections: readonly GuideSection[];
  faqs: readonly { q: string; a: string }[];
  /** Used when the service does not already define its own steps. */
  process?: readonly GuideStep[];
};
