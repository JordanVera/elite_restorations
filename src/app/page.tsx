import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

import { CaseStudyIntro } from '@/components/case-study-intro';
import { FaqSection } from '@/components/faq-section';
import { HomeFinalCta } from '@/components/home/home-final-cta';
import { HomeHero } from '@/components/home/home-hero';
import { HomeManifesto } from '@/components/home/home-manifesto';
import { HomeTrustBar } from '@/components/home/home-trust-bar';
import { HomeTestimonials } from '@/components/home/home-testimonials';
import { DiscoverLinks, HomeRestorationSection } from '@/components/seo-sections';
import type { IndexService } from '@/components/home/service-index';
import { homeFaqsEn } from '@/lib/faqs/home';
import { servicesInDisplayOrder } from '@/lib/services';
import { compareHomeServiceOrder } from '@/lib/service-nav';
import { approvedV2Meta } from '@/lib/approved-v2-meta';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { nearbyRemodelEn } from '@/lib/nearby-remodel-links';
import { discoverEn, homeRestorationEn } from '@/lib/seo-sections';

const HomeProcess = dynamic(() =>
  import('@/components/home/home-process').then((mod) => mod.HomeProcess),
);
const ServiceIndex = dynamic(() =>
  import('@/components/home/service-index').then((mod) => mod.ServiceIndex),
);

export const metadata: Metadata = pageMetadata({
  title: approvedV2Meta['/'].title,
  description: approvedV2Meta['/'].description,
  path: '/',
  image: '/images/projects/kitchens/coffered-ceiling-island.jpg',
  languages: languageAlternates('/', '/es'),
  absoluteTitle: true,
});

export default function HomePage() {
  const coreLinks = [
    { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
    { href: '/kitchen-remodeling-memorial-tx', label: 'Kitchen remodeling in Memorial' },
    { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
    { href: '/expo-stone-countertops-houston', label: 'Expo Stones countertops in Houston' },
    { href: '/backsplash', label: 'Backsplash remodeling' },
    { href: '/wood-flooring', label: 'Wood flooring' },
    { href: '/tile-flooring', label: 'Tile flooring' },
    { href: '/vinyl-flooring', label: 'Vinyl flooring' },
    { href: '/laminate-flooring', label: 'Laminate flooring' },
    { href: '/floor-and-decor-flooring-installation-houston', label: 'Floor & Decor flooring installation' },
    { href: '/restoration-vs-remodel', label: 'Restoration or a remodel' },
    { href: '/water-damage-restoration', label: 'Water damage restoration' },
    { href: '/emergency-water-damage', label: 'Emergency water damage' },
    { href: '/roofing', label: 'Roofing' },
    { href: '/restoration', label: 'Houston restoration services' },
    { href: '/restoration-company-houston', label: 'Houston restoration company' },
    { href: '/insurance-claims', label: 'Help with an insurance claim' },
    { href: '/houston-storm-damage', label: 'Houston storm damage help' },
    { href: '/commercial-storm-restoration', label: 'Emergencies at apartments and businesses' },
    { href: '/permits', label: 'Houston permit handling' },
  ];

  const indexServices: IndexService[] = servicesInDisplayOrder()
    .slice()
    .sort((a, b) => compareHomeServiceOrder(a.slug, b.slug))
    .map((s) => ({
    slug: s.slug,
    name: s.name,
    group: s.group,
    summary: s.summary,
    image: s.image,
    emergency: s.emergency,
  }));

  return (
    <>
      <HomeHero />
      <HomeTrustBar />
      <HomeManifesto />
      <ServiceIndex services={indexServices} coreLinks={coreLinks} />
      <CaseStudyIntro />
      <HomeRestorationSection
        id="home-restoration-heading"
        eyebrow={homeRestorationEn.eyebrow}
        title={homeRestorationEn.title}
        paragraphs={homeRestorationEn.paragraphs}
        links={homeRestorationEn.links}
      />
      <DiscoverLinks
        id="home-discover-heading"
        heading={discoverEn.heading}
        intro={discoverEn.intro}
        links={discoverEn.links}
      />
      <DiscoverLinks
        id="home-nearby-remodel-heading"
        heading={nearbyRemodelEn.heading}
        intro={nearbyRemodelEn.intro}
        links={nearbyRemodelEn.links}
      />
      <HomeProcess />
      <HomeTestimonials />
      <FaqSection
        id="home-faq-heading"
        title="Good to know."
        items={homeFaqsEn}
        inLanguage="en"
      />
      <HomeFinalCta />
    </>
  );
}
