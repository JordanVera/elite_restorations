import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

import { HomeFinalCta } from '@/components/home/home-final-cta';
import { HomeHero } from '@/components/home/home-hero';
import { HomeManifesto } from '@/components/home/home-manifesto';
import { HomeTestimonials } from '@/components/home/home-testimonials';
import { DiscoverLinks, HomeRestorationSection } from '@/components/seo-sections';
import type { IndexService } from '@/components/home/service-index';
import { services } from '@/lib/services';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { discoverEn, homeRestorationEn } from '@/lib/seo-sections';

const HomeProcess = dynamic(() =>
  import('@/components/home/home-process').then((mod) => mod.HomeProcess),
);
const ServiceIndex = dynamic(() =>
  import('@/components/home/service-index').then((mod) => mod.ServiceIndex),
);

export const metadata: Metadata = pageMetadata({
  title: 'Kitchen & Bathroom Remodeling, Houston',
  description:
    'Kitchen and bathroom remodeling in Houston. Water damage and storm restoration. Family-owned, serving Houston since 1993. Call (713) 909-0034.',
  path: '/',
  image: '/images/projects/kitchens/coffered-ceiling-island.jpg',
  languages: languageAlternates('/', '/es'),
});

export default function HomePage() {
  const coreLinks = [
    { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
    { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
    { href: '/roofing', label: 'Roofing' },
    { href: '/restoration', label: 'Houston restoration services' },
    { href: '/restoration-company-houston', label: 'Houston restoration company' },
    { href: '/water-damage-restoration', label: 'Water damage restoration' },
    { href: '/insurance-claims', label: 'Help with an insurance claim' },
    { href: '/houston-storm-damage', label: 'Houston storm damage help' },
    { href: '/commercial-storm-restoration', label: 'Emergencies at apartments and businesses' },
  ];

  const indexServices: IndexService[] = services.map((s) => ({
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
      <HomeManifesto />
      <HomeRestorationSection
        id="home-restoration-heading"
        eyebrow={homeRestorationEn.eyebrow}
        title={homeRestorationEn.title}
        paragraphs={homeRestorationEn.paragraphs}
        links={homeRestorationEn.links}
      />
      <ServiceIndex services={indexServices} coreLinks={coreLinks} />
      <DiscoverLinks
        id="home-discover-heading"
        heading={discoverEn.heading}
        intro={discoverEn.intro}
        links={discoverEn.links}
      />
      <HomeProcess />
      <HomeTestimonials />
      <HomeFinalCta />
    </>
  );
}
