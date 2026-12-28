import type { Metadata } from 'next';
import { SiteLink } from '@/components/site-link';
import { IconArrowUpRight } from '@/components/icons';

import { CaseStudyIntro } from '@/components/case-study-intro';
import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq-section';
import { ImageReveal, Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { DiscoverLinks, HomeRestorationSection } from '@/components/seo-sections';
import { areaPages } from '@/lib/area-pages';
import { neighborhoods } from '@/lib/neighborhoods';
import { approvedV2Meta } from '@/lib/approved-v2-meta';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { servicePath, servicesInDisplayOrder } from '@/lib/services';
import { compareServicesPageOrder } from '@/lib/service-nav';
import { servicesIndexCardPhoto } from '@/lib/services-index-photos';
import { homeownerEnList } from '@/lib/faqs/homeowner';
import { nearbyRemodelEn } from '@/lib/nearby-remodel-links';
import { discoverServicesEn, homeRestorationEn } from '@/lib/seo-sections';

export const metadata: Metadata = pageMetadata({
  title: approvedV2Meta['/services'].title,
  description: approvedV2Meta['/services'].description,
  path: '/services',
  image: '/images/services/kitchen-remodeling.jpg',
  languages: languageAlternates('/services', '/es/services'),
  absoluteTitle: true,
});

export default function ServicesPage() {
  const ordered = servicesInDisplayOrder()
    .slice()
    .sort((a, b) => compareServicesPageOrder(a.slug, b.slug));
  const displayNumber = new Map(ordered.map((item, index) => [item.slug, index + 1]));

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={['Remodeling first,', 'and the other trades.']}
        lede="Kitchen remodeling, bathroom remodeling, and flooring come first: wood, tile, vinyl, and laminate. Water damage restoration follows, then every other trade. Family-owned since 1993."
        crumbs={[{ name: 'Services', path: '/services' }]}
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <SiteLink
            href="/restoration"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Houston restoration services
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/restoration-vs-remodel"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Restoration or a remodel
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/permits"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Houston permit handling
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/kitchen-remodeling-memorial-tx"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Kitchen remodeling in Memorial
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/expo-stone-countertops-houston"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Expo Stones countertops in Houston
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
        </div>
      </PageHero>

      <section
        aria-labelledby="service-order-heading"
        className="border-b border-border py-20 md:py-28"
      >
        <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <h2 id="service-order-heading" className="font-display t-lg mt-4">
                Remodeling first.
              </h2>
              <p className="mt-5 max-w-[32ch] leading-relaxed text-muted-foreground">
                Kitchen remodeling, bathroom remodeling, then wood, tile, vinyl, and laminate flooring. Water damage restoration follows. Every other trade stays on this list.
              </p>
            </Reveal>
          </div>

          <ul className="border-t border-border">
            {ordered.map((service, index) => {
                  const number = displayNumber.get(service.slug) ?? 0;
                  const cardImage = service.image ?? servicesIndexCardPhoto[service.slug];
                  const leadCard = index === 0;
                  return (
                    <li key={service.slug} className="border-b border-border">
                      <SiteLink
                        href={servicePath(service.slug)}
                        className="group grid items-center gap-6 py-8 sm:grid-cols-[3rem_1fr_minmax(0,14rem)] md:py-10"
                      >
                        <span className="eyebrow text-muted-foreground">
                          {String(number).padStart(2, '0')}
                          <span className="mt-2 block normal-case tracking-normal">{service.group}</span>
                        </span>
                        <span>
                          <span className="flex items-start gap-3">
                            <span className="font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-accent-ink md:text-4xl">
                              {service.name}
                            </span>
                            <IconArrowUpRight
                              aria-hidden
                              className="mt-2 size-5 shrink-0 -translate-x-2 text-accent-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                            />
                            {service.emergency && (
                              <span className="eyebrow mt-2 border border-accent-ink px-2 py-1 text-accent-ink">
                                Emergency
                              </span>
                            )}
                          </span>
                          <span className="mt-3 block max-w-[46ch] leading-relaxed text-muted-foreground">
                            {service.summary}
                          </span>
                        </span>
                        {cardImage ? (
                          <ImageReveal immediate={leadCard} className="relative hidden aspect-[4/3] sm:block">
                            <Photo
                              image={cardImage}
                              sizes="14rem"
                              priority={leadCard}
                              className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                            />
                          </ImageReveal>
                        ) : (
                          <div className="relative hidden aspect-[4/3] items-end border border-border bg-surface p-4 sm:flex">
                            <p className="font-display text-2xl leading-none">
                              {service.name}
                            </p>
                          </div>
                        )}
                      </SiteLink>
                    </li>
                  );
                })}
          </ul>
        </div>
      </section>

      <CaseStudyIntro />

      <HomeRestorationSection
        id="home-restoration-heading"
        eyebrow={homeRestorationEn.eyebrow}
        title={homeRestorationEn.title}
        paragraphs={homeRestorationEn.paragraphs}
        links={homeRestorationEn.links}
      />

      <section
        id="areas"
        aria-labelledby="services-areas-heading"
        className="scroll-mt-28 border-b border-border py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <p className="eyebrow text-accent-ink">West Houston</p>
          <h2 id="services-areas-heading" className="font-display t-lg mt-4 max-w-[14ch]">
            Areas we serve
          </h2>
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            Visits are scheduled from our office in west Houston. Westchase,
            Alief, and the Energy Corridor are next door. Each service page
            also covers the wider Houston area.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {areaPages.map((area) => (
              <li key={area.slug}>
                <SiteLink
                  href={area.path}
                  className="group inline-flex items-center gap-2 font-display text-4xl transition-colors hover:text-accent-ink"
                >
                  {area.name}
                  <IconArrowUpRight className="size-5 text-accent-ink" aria-hidden />
                </SiteLink>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {neighborhoods.map((area) => (
              <li key={area.slug}>
                <SiteLink
                  href={area.path}
                  className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {area.name}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DiscoverLinks
        id="services-discover-heading"
        heading={discoverServicesEn.heading}
        intro={discoverServicesEn.intro}
        links={discoverServicesEn.links}
      />
      <DiscoverLinks
        id="services-nearby-remodel-heading"
        heading={nearbyRemodelEn.heading}
        intro={nearbyRemodelEn.intro}
        links={nearbyRemodelEn.links}
      />

      <FaqSection
        id="services-faq-heading"
        title="Good to know."
        items={homeownerEnList}
      />

      <CtaBand
        title="Not sure which one you need?"
        body="Describe what you are seeing, or what you want to change. We will help you find the right place to start."
        service="not-sure"
      />
    </>
  );
}
