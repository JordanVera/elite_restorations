import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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
import { esGroupNames, esServiceNames } from '@/lib/i18n';
import { neighborhoods } from '@/lib/neighborhoods';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { discoverServicesEs, homeRestorationEs } from '@/lib/seo-sections';
import {
  serviceGroups,
  servicesInGroup,
  type ServiceGroup,
} from '@/lib/services';

const groupBlurbs: Record<ServiceGroup, string> = {
  Interiors:
    'Los cuartos donde viven: cocinas, baños y el acabado que los une.',
  Floors:
    'Madera, loseta, vinil y laminado, instalados sobre un contrapiso bien preparado.',
  'Roof & exterior':
    'Lo que deja el clima afuera: techos, siding, y los decks y patios junto a la casa.',
  Recovery:
    'Pintura y drywall que cierran una remodelación, restauración después de agua, fuego o una tormenta, y documentación para un reclamo de seguro.',
};

const ledeBySlug = new Map<string, string>(esHubs.map((hub) => [hub.slug, hub.lede]));

export const metadata: Metadata = pageMetadata({
  title: 'Servicios en Houston',
  description:
    'Restauración de casas en Houston, y remodelación: agua y tormenta, cocinas, baños, techos y pisos. Llame al (713) 909-0034.',
  path: '/es/services',
  locale: 'es',
  image: '/images/services/kitchen-remodeling.jpg',
  languages: languageAlternates('/services', '/es/services'),
});

export default function SpanishServicesPage() {
  const displayNumber = new Map(
    serviceGroups
      .flatMap((name) => servicesInGroup(name))
      .map((item, index) => [item.slug, index + 1]),
  );

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title={['Servicios en Houston.']}
        lede="Cocinas, baños, techos, restauración por agua y tormenta, y ayuda para anotar un reclamo de seguro. Empresa familiar desde 1993."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[{ name: 'Servicios', path: '/es/services' }]}
      >
        <Link
          href="/es/restoration"
          className="mt-8 inline-flex items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
        >
          Restauración en Houston
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </PageHero>

      {serviceGroups.map((group) => {
        const items = servicesInGroup(group);
        return (
          <section
            key={group}
            aria-labelledby={`group-${group}`}
            className="border-b border-border py-20 md:py-28"
          >
            <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Reveal>
                  <h2 id={`group-${group}`} className="font-display t-lg mt-4">
                    {esGroupNames[group] ?? group}
                  </h2>
                  <p className="mt-5 max-w-[32ch] leading-relaxed text-muted-foreground">
                    {groupBlurbs[group]}
                  </p>
                </Reveal>
              </div>

              <ul className="border-t border-border">
                {items.map((service) => {
                  const number = displayNumber.get(service.slug) ?? 0;
                  const name =
                    service.slug in esServiceNames
                      ? esServiceNames[service.slug as keyof typeof esServiceNames]
                      : service.name;
                  const summary = ledeBySlug.get(service.slug);
                  return (
                    <li key={service.slug} className="border-b border-border">
                      <Link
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
                            <ArrowUpRight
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
                        {service.image ? (
                          <ImageReveal className="relative hidden aspect-[4/3] sm:block">
                            <Photo
                              image={withSpanishImage(service.image)}
                              sizes="14rem"
                              className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                            />
                          </ImageReveal>
                        ) : (
                          <div className="relative hidden aspect-[4/3] items-end border border-border bg-surface p-4 sm:flex">
                            <p className="font-display text-2xl leading-none">{name}</p>
                          </div>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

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
          <p className="eyebrow text-accent-ink">77082</p>
          <h2 id="services-areas-heading" className="font-display t-lg mt-4 max-w-[14ch]">
            Áreas que atendemos
          </h2>
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            Las visitas se agendan desde nuestra oficina en el oeste de Houston (77082).
            Westchase, Alief y el Energy Corridor quedan al lado. Cada página de
            servicio también cubre el área de Houston.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {areaPages.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/es/${area.slug}`}
                  className="group inline-flex items-center gap-2 font-display text-4xl transition-colors hover:text-accent-ink"
                >
                  {area.name}
                  <ArrowUpRight className="size-5 text-accent-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {neighborhoods.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/es/${area.slug}`}
                  className="text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DiscoverLinks
        id="services-discover-heading"
        heading={discoverServicesEs.heading}
        intro={discoverServicesEs.intro}
        links={discoverServicesEs.links}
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
