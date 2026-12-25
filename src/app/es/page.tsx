import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SiteLink } from "@/components/site-link";

import { CaseStudyIntro } from "@/components/case-study-intro";
import { FaqSection } from "@/components/faq-section";
import { HomeTrustBar } from "@/components/home/home-trust-bar";
import type { IndexService } from "@/components/home/service-index";
import { KitchenSlideshow } from "@/components/home/kitchen-slideshow";
import { WinterPipeBanner } from "@/components/home/winter-pipe-banner";
import { DiscoverLinks, HomeRestorationSection } from "@/components/seo-sections";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { esHubs } from "@/lib/es/hubs";
import { withSpanishImage } from "@/lib/es/image-text";
import { servicesInDisplayOrder } from "@/lib/services";
import { compareHomeServiceOrder } from "@/lib/service-nav";
import { homeFaqsEs } from "@/lib/faqs/home";
import { nearbyRemodelEs } from "@/lib/nearby-remodel-links";
import { discoverEs, homeRestorationEs } from "@/lib/seo-sections";
import { site } from "@/lib/site";

import "@/components/home/kitchen-hero.css";

const ServiceIndex = dynamic(() =>
  import("@/components/home/service-index").then((mod) => mod.ServiceIndex),
);

export const metadata: Metadata = pageMetadata({
  title: "Cocinas, baños y pisos, y restauración",
  description:
    "Remodelación de cocinas, baños y pisos en el oeste de Houston, luego restauración por daño de agua. Empresa familiar desde 1993. Llame al (713) 909-0034.",
  path: "/es",
  locale: "es",
  languages: languageAlternates("/", "/es"),
  image: "/images/projects/kitchens/coffered-ceiling-island.jpg",
});

export default function SpanishHomePage() {
  const names = new Map(esHubs.map((hub) => [hub.slug, hub.name]));
  const indexServices: IndexService[] = servicesInDisplayOrder()
    .slice()
    .sort((a, b) => compareHomeServiceOrder(a.slug, b.slug))
    .map((service) => ({
    slug: service.slug,
    name: names.get(service.slug as (typeof esHubs)[number]["slug"]) ?? service.name,
    group: names.has(service.slug as (typeof esHubs)[number]["slug"]) ? "Servicio" : service.group,
    summary: getEsHubSummary(service.slug) ?? service.summary,
    image: service.image ? withSpanishImage(service.image) : undefined,
    emergency: service.emergency,
  }));

  return (
    <>
      <section aria-labelledby="hero-heading" className="kitchen-hero">
        <KitchenSlideshow locale="es" />
        <div className="kitchen-shade" />
        <WinterPipeBanner locale="es" />
        <div className="kitchen-copy gutter">
          <p className="kitchen-eyebrow">
            <span />
            Remodelación y restauración · Houston
          </p>
          <h1 id="hero-heading">
            Cocinas, baños y pisos
            <br />
            en el oeste de Houston,
            <br />
            luego restauración.
            <br />
            <em>Para vivir en ella.</em>
          </h1>
          <p className="kitchen-description">
            Remodelamos cocinas, baños y pisos en el área de Houston, luego
            la restauración si está entrando agua. Empiece por la{" "}
            <SiteLink href="/es/water-damage-restoration">restauración por daño de agua</SiteLink>.
            {" "}
            También están la{" "}
            <SiteLink href="/es/kitchen-remodeling">remodelación de cocinas</SiteLink>, la{" "}
            <SiteLink href="/es/bathroom-remodeling">remodelación de baños</SiteLink> y los pisos de{" "}
            <SiteLink href="/es/wood-flooring">madera</SiteLink>,{" "}
            <SiteLink href="/es/tile-flooring">loseta</SiteLink>,{" "}
            <SiteLink href="/es/vinyl-flooring">vinil</SiteLink> y{" "}
            <SiteLink href="/es/laminate-flooring">laminado</SiteLink>.
            La tormenta, el fuego y el reclamo están en{" "}
            <SiteLink href="/es/restoration">servicios de restauración en Houston</SiteLink>.
            Elite Restorations es una{" "}
            <SiteLink href="/es/restoration-company-houston">empresa de restauración en Houston</SiteLink>.
            Después de un huracán, granizo o helada, vea{" "}
            <SiteLink href="/es/houston-storm-damage">ayuda por tormenta</SiteLink>.
            {" "}¿No sabe qué necesita esta noche? Lea{" "}
            <SiteLink href="/es/restoration-vs-remodel">restauración o remodelación</SiteLink>.
            Las fotos de trabajos están en{" "}
            <SiteLink href="/es/projects">proyectos</SiteLink>, las notas de clientes en{" "}
            <SiteLink href="/es/testimonials">reseñas</SiteLink>, y quiénes somos en{" "}
            <SiteLink href="/es/about">nosotros</SiteLink>.
          </p>
          <div className="kitchen-actions">
            <SiteLink className="kitchen-primary" href="/es/contact">
              Pedir un estimado
            </SiteLink>
            <a className="kitchen-secondary" href={site.phone.href}>
              Llamar {site.phone.display}
            </a>
          </div>
        </div>
        <div className="kitchen-footer gutter">
          <p>
            Empresa familiar <span> / </span> Desde {site.founded}
            <br />
            <small>{site.locality}</small>
          </p>
        </div>
      </section>
      <HomeTrustBar locale="es" />
      <ServiceIndex
        services={indexServices}
        heading={["Cocinas, baños y pisos.", "Un solo equipo."]}
        intro="La remodelación de cocinas, baños y pisos va primero. Después, la restauración por daño de agua, con tormenta, techos y el resto."
        indexLabel="Servicios"
        exploreLabel="Ver"
        lessLabel="Ver menos"
        moreLabel="Ver más"
        locale="es"
        coreLinks={[
          { href: "/es/kitchen-remodeling", label: "Cocinas" },
          { href: "/es/bathroom-remodeling", label: "Baños" },
          { href: "/es/wood-flooring", label: "Pisos de madera" },
          { href: "/es/tile-flooring", label: "Pisos de loseta" },
          { href: "/es/vinyl-flooring", label: "Pisos de vinil" },
          { href: "/es/laminate-flooring", label: "Pisos laminados" },
          { href: "/es/restoration-vs-remodel", label: "Restauración o remodelación" },
          { href: "/es/water-damage-restoration", label: "Daño de agua" },
          { href: "/es/restoration", label: "Servicios de restauración en Houston" },
          { href: "/es/restoration-company-houston", label: "Empresa de restauración en Houston" },
          { href: "/es/emergency-water-damage", label: "Emergencia de agua" },
          { href: "/es/roofing", label: "Techos" },
          { href: "/es/insurance-claims", label: "Reclamos de seguro" },
          { href: "/es/houston-storm-damage", label: "Tormenta en Houston" },
          { href: "/es/commercial-storm-restoration", label: "Comercios y apartamentos" },
          { href: "/es/permits", label: "Permisos en Houston" },
        ]}
      />
      <CaseStudyIntro locale="es" />
      <HomeRestorationSection
        id="es-home-restoration-heading"
        eyebrow={homeRestorationEs.eyebrow}
        title={homeRestorationEs.title}
        paragraphs={homeRestorationEs.paragraphs}
        links={homeRestorationEs.links}
      />
      <DiscoverLinks
        id="es-discover-heading"
        heading={discoverEs.heading}
        intro={discoverEs.intro}
        links={discoverEs.links}
      />
      <DiscoverLinks
        id="es-nearby-remodel-heading"
        heading={nearbyRemodelEs.heading}
        intro={nearbyRemodelEs.intro}
        links={nearbyRemodelEs.links}
      />
      <FaqSection
        id="es-home-faq-heading"
        eyebrow="Preguntas"
        title="Conviene saber."
        items={homeFaqsEs}
        inLanguage="es"
      />
    </>
  );
}

function getEsHubSummary(slug: string) {
  return esHubs.find((hub) => hub.slug === slug)?.lede;
}
