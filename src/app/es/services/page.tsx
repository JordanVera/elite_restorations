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
import { esHubs } from '@/lib/es/hubs';
import { withSpanishImage } from '@/lib/es/image-text';
import { homeownerEsList } from '@/lib/faqs/homeowner';
import { esServiceNames } from '@/lib/i18n';
import { neighborhoods } from '@/lib/neighborhoods';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { nearbyRemodelEs } from '@/lib/nearby-remodel-links';
import { discoverServicesEs, homeRestorationEs } from '@/lib/seo-sections';
import { servicesInDisplayOrder } from '@/lib/services';
import { compareServicesPageOrder } from '@/lib/service-nav';
import { servicesIndexCardPhoto } from '@/lib/services-index-photos';

const ledeBySlug = new Map<string, string>(esHubs.map((hub) => [hub.slug, hub.lede]));

export const metadata: Metadata = pageMetadata({
  title: 'Remodelación y servicios',
  description:
    'Remodelación de cocinas, baños y pisos en Houston, luego daño de agua. Empresa familiar desde 1993. Llame al (713) 909-0034.',
  path: '/es/services',
  locale: 'es',
  image: '/images/services/kitchen-remodeling.jpg',
  languages: languageAlternates('/services', '/es/services'),
});

export default function SpanishServicesPage() {
  const ordered = servicesInDisplayOrder()
    .slice()
    .sort((a, b) => compareServicesPageOrder(a.slug, b.slug));
  const displayNumber = new Map(ordered.map((item, index) => [item.slug, index + 1]));

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title={['Primero la remodelación,', 'y los demás oficios.']}
        lede="La remodelación de cocinas, baños y pisos va primero: madera, loseta, vinil y laminado. Después, la restauración por daño de agua, y luego los demás oficios. Empresa familiar desde 1993."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[{ name: 'Servicios', path: '/es/services' }]}
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <SiteLink
            href="/es/restoration"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Restauración en Houston
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/es/restoration-vs-remodel"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Restauración o remodelación
            <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <SiteLink
            href="/es/permits"
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Permisos en Houston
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
                Primero la remodelación.
              </h2>
              <p className="mt-5 max-w-[32ch] leading-relaxed text-muted-foreground">
                Remodelación de cocinas, luego de baños, y después pisos de madera, loseta, vinil y laminado. Sigue la restauración por daño de agua. Los demás oficios se quedan en esta lista.
              </p>
            </Reveal>
          </div>

          <ul className="border-t border-border">
            {ordered.map((service, index) => {
                  const number = displayNumber.get(service.slug) ?? 0;
                  const leadCard = index === 0;
                  const name =
                    service.slug in esServiceNames
                      ? esServiceNames[service.slug as keyof typeof esServiceNames]
                      : service.name;
                  const summary = ledeBySlug.get(service.slug);
                  const cardImage = service.image ?? servicesIndexCardPhoto[service.slug];
                  return (
                    <li key={service.slug} className="border-b border-border">
                      <SiteLink
                        href={`/es/${service.slug}`}
                        className="group grid items-center gap-6 py-8 sm:grid-cols-[3rem_1fr_minmax(0,14rem)] md:py-10"
                      >
                        <span className="eyebrow text-muted-foreground">
                          {String(number).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="flex items-start gap-3">
                            <span className="font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-accent-ink md:text-4xl">
                              {name}
                            </span>
                            <IconArrowUpRight
                              aria-hidden
                              className="mt-2 size-5 shrink-0 -translate-x-2 text-accent-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                            />
                            {service.emergency && (
                              <span className="eyebrow mt-2 border border-accent-ink px-2 py-1 text-accent-ink">
                                Emergencia
                              </span>
                            )}
                          </span>
                          {summary ? (
                            <span className="mt-3 block max-w-[46ch] leading-relaxed text-muted-foreground">
                              {summary}
                            </span>
                          ) : null}
                        </span>
                        {cardImage ? (
                          <ImageReveal immediate={leadCard} className="relative hidden aspect-[4/3] sm:block">
                            <Photo
                              image={withSpanishImage(cardImage)}
                              sizes="14rem"
                              priority={leadCard}
                              className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                            />
                          </ImageReveal>
                        ) : (
                          <div className="relative hidden aspect-[4/3] items-end border border-border bg-surface p-4 sm:flex">
                            <p className="font-display text-2xl leading-none">{name}</p>
                          </div>
                        )}
                      </SiteLink>
                    </li>
                  );
                })}
          </ul>
        </div>
      </section>

      <CaseStudyIntro locale="es" />

      <HomeRestorationSection
        id="home-restoration-heading"
        eyebrow={homeRestorationEs.eyebrow}
        title={homeRestorationEs.title}
        paragraphs={homeRestorationEs.paragraphs}
        links={homeRestorationEs.links}
      />

      <section
        id="areas"
        aria-labelledby="services-areas-heading"
        className="scroll-mt-28 border-b border-border py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <p className="eyebrow text-accent-ink">Oeste de Houston</p>
          <h2 id="services-areas-heading" className="font-display t-lg mt-4 max-w-[14ch]">
            Áreas que atendemos
          </h2>
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            Las visitas se agendan desde nuestra oficina en el oeste de Houston.
            Westchase, Alief y el Energy Corridor quedan al lado. Cada página de
            servicio también cubre el área de Houston.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {areaPages.map((area) => (
              <li key={area.slug}>
                <SiteLink
                  href={`/es/${area.slug}`}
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
                  href={`/es/${area.slug}`}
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
        id="es-services-discover-heading"
        heading={discoverServicesEs.heading}
        intro={discoverServicesEs.intro}
        links={discoverServicesEs.links}
      />
      <DiscoverLinks
        id="es-services-nearby-remodel-heading"
        heading={nearbyRemodelEs.heading}
        intro={nearbyRemodelEs.intro}
        links={nearbyRemodelEs.links}
      />

      <FaqSection
        id="services-faq-heading"
        title="Conviene saber."
        items={homeownerEsList}
      />

      <CtaBand
        title="¿No sabe cuál necesita?"
        body="Cuéntenos qué está viendo, o qué quiere cambiar. Le ayudamos a encontrar por dónde empezar."
        href="/es/contact"
        buttonLabel="Pedir un estimado"
        textLabel="Envíanos un texto"
        service="not-sure"
      />
    </>
  );
}
