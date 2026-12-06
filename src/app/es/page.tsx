import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";

import type { IndexService } from "@/components/home/service-index";
import { KitchenSlideshow } from "@/components/home/kitchen-slideshow";
import { DiscoverLinks, HomeRestorationSection } from "@/components/seo-sections";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { esHubs } from "@/lib/es/hubs";
import { withSpanishImage } from "@/lib/es/image-text";
import { servicesInDisplayOrder } from "@/lib/services";
import { discoverEs, homeRestorationEs } from "@/lib/seo-sections";
import { site } from "@/lib/site";

import "@/components/home/kitchen-hero.css";

const ServiceIndex = dynamic(() =>
  import("@/components/home/service-index").then((mod) => mod.ServiceIndex),
);

export const metadata: Metadata = pageMetadata({
  title: "Restauración por agua en Houston",
  description:
    "Restauración por daño de agua en Houston, luego baños y pisos. Empresa familiar desde 1993. Llame al (713) 909-0034.",
  path: "/es",
  locale: "es",
  languages: languageAlternates("/", "/es"),
  image: "/images/projects/kitchens/coffered-ceiling-island.jpg",
});

export default function SpanishHomePage() {
  const names = new Map(esHubs.map((hub) => [hub.slug, hub.name]));
  const indexServices: IndexService[] = servicesInDisplayOrder().map((service) => ({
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
        <div className="kitchen-copy gutter">
          <p className="kitchen-eyebrow">
            <span />
            Restauración por daño de agua · Houston
          </p>
          <h1 id="hero-heading">
            Restauración por daño de agua <br />
            <em>en Houston.</em>
          </h1>
          <p className="kitchen-description">
            La{" "}
            <Link href="/es/water-damage-restoration">restauración por daño de agua</Link>{" "}
            va primero. Después, la{" "}
            <Link href="/es/bathroom-remodeling">remodelación de baños</Link> y los pisos.
            La{" "}
            <Link href="/es/kitchen-remodeling">remodelación de cocinas</Link> sigue.
            Elite Restorations es una{" "}
            <Link href="/es/restoration-company-houston">empresa de restauración en Houston</Link>{" "}
            familiar desde {site.founded}. La tormenta, el fuego y el reclamo están en{" "}
            <Link href="/es/restoration">restauración en Houston</Link>.
            Después de un huracán, granizo o helada, vea{" "}
            <Link href="/es/houston-storm-damage">ayuda por tormenta</Link>.
          </p>
          <div className="kitchen-actions">
            <Link className="kitchen-primary" href="/es/contact">
              Estimado por daño de agua
            </Link>
            <Link className="kitchen-secondary" href="/es/bathroom-remodeling">
              Remodelación de baños
            </Link>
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
      <ServiceIndex
        services={indexServices}
        heading={["Primero el agua.", "Un solo equipo."]}
        intro="La restauración por daño de agua va primero. Después, baños y pisos. La remodelación de cocinas sigue, con el resto de los oficios."
        indexLabel="Servicios"
        exploreLabel="Ver"
        lessLabel="Ver menos"
        moreLabel="Ver más"
        locale="es"
        coreLinks={[
          { href: "/es/water-damage-restoration", label: "Daño de agua" },
          { href: "/es/bathroom-remodeling", label: "Baños" },
          { href: "/es/wood-flooring", label: "Pisos de madera" },
          { href: "/es/tile-flooring", label: "Pisos de loseta" },
          { href: "/es/vinyl-flooring", label: "Pisos de vinil" },
          { href: "/es/laminate-flooring", label: "Pisos laminados" },
          { href: "/es/kitchen-remodeling", label: "Cocinas" },
          { href: "/es/roofing", label: "Techos" },
          { href: "/es/insurance-claims", label: "Reclamos de seguro" },
          { href: "/es/houston-storm-damage", label: "Tormenta en Houston" },
          { href: "/es/commercial-storm-restoration", label: "Comercios y apartamentos" },
        ]}
      />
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
    </>
  );
}

function getEsHubSummary(slug: string) {
  return esHubs.find((hub) => hub.slug === slug)?.lede;
}
