import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/faq";
import { GuideFigureView } from "@/components/guide-figure";
import { esRestorationFaqs } from "@/lib/faqs/es";
import { homeownerEs, homeownerEsList } from "@/lib/faqs/homeowner";
import { PageHero } from "@/components/page-hero";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { esNeighborhoods } from "@/lib/es/neighborhoods";
import { site } from "@/lib/site";
import { hailRidgeFigureEs } from "@/lib/topic-photos";

export const metadata: Metadata = pageMetadata({
  title: "Restauración en Houston, TX",
  description:
    "Restauración en Houston por agua, tormenta, granizo y fuego, y ayuda con su reclamo. Empresa familiar desde 1993. Llame al (713) 909-0034.",
  path: "/es/restoration",
  locale: "es",
  languages: languageAlternates("/restoration", "/es/restoration"),
  image: "/images/services/water-damage-restoration.jpg",
});

const links = [
  { href: "/es/emergency-water-damage", label: "Emergencia de agua" },
  { href: "/es/water-damage-restoration", label: "Daño de agua" },
  { href: "/es/restoration-vs-remodel", label: "Restauración o remodelación" },
  { href: "/es/fire-damage-restoration", label: "Fuego y humo" },
  { href: "/es/hail-damage-roof-repair", label: "Techos por granizo" },
  { href: "/es/roofing-emergency-tarp-repair", label: "Lona de emergencia" },
  { href: "/es/roofing", label: "Techos" },
  { href: "/es/insurance-claims", label: "Reclamos de seguro" },
  { href: "/es/houston-storm-damage", label: "Ayuda por tormenta" },
  { href: "/commercial-storm-restoration", label: "Comercios y apartamentos" },
  { href: "/emergency-board-up", label: "Tablas en ventanas y puertas" },
  { href: "/es/permits", label: "Permisos en Houston" },
];

export default function SpanishRestorationPage() {
  return (
    <>
      <PageHero
        eyebrow="Restauración"
        title={["Restauración en Houston, TX"]}
        lede="Agua, viento, granizo y fuego, y después la reparación. Empresa familiar en Houston desde 1993. Atendemos casas, comercios y apartamentos."
        crumbs={[{ name: "Restauración", path: "/es/restoration" }]}
        homeCrumb={{ name: "Inicio", path: "/es" }}
      >
        <a href={site.phone.href} className="mt-8 inline-flex border border-accent-ink px-4 py-3 text-sm">
          Llamar {site.phone.display}
        </a>
      </PageHero>
      <section className="gutter mx-auto max-w-[120rem] py-16">
        <p className="measure text-lg leading-relaxed text-muted-foreground">
          Restaurar es dejar el edificio seco y listo para usarse otra vez. Un tubo de agua, un techo que dejó pasar la tormenta, granizo, humo, o el agua que usaron para apagar un fuego. Remodelar es otra decisión, y puede esperar a que la casa esté seca. Trabajamos desde nuestra oficina en el oeste de Houston. La visita es en la propiedad.
        </p>
        <GuideFigureView figure={hailRidgeFigureEs} />
        <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
          Los servicios y las zonas están en la página de la{' '}
          <Link href="/es/restoration-company-houston" className="underline underline-offset-4">
            empresa familiar de restauración en Houston
          </Link>
          .
        </p>
        <ul className="mt-10 flex flex-wrap gap-6">
          {esNeighborhoods.map((area) => (
            <li key={area.path}>
              <Link href={area.path} className="tap-link underline underline-offset-4">
                {area.name}
              </Link>
            </li>
          ))}
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="tap-link underline underline-offset-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <Faq
            inLanguage="es"
            items={[
              ...homeownerEsList.filter((item) => item.q !== homeownerEs.waterSpeed.q),
              {
                q: "¿Qué hace una empresa de restauración en Houston?",
                a: "Daño de agua, tormenta, viento, granizo, y la reparación que sigue. También ponemos tablas en ventanas y una lona cuando el edificio está abierto. La aseguradora decide la cobertura.",
              },
              {
                q: "¿Atienden apartamentos y comercios?",
                a: "Sí. Administradores, la asociación de propietarios y los dueños pueden llamar al (713) 909-0034, las 24 horas, los 7 días, si la emergencia de agua o tormenta sigue. La oficina y las visitas programadas son de lunes a sábado, de 8 a.m. a 6 p.m. El domingo la oficina está cerrada.",
              },
              {
                q: "¿Hablan por la aseguradora?",
                a: "Fotografiamos y reparamos lo que usted contrata. La aseguradora decide el pago. No somos ajustadores públicos. No lo prometemos.",
              },
              ...esRestorationFaqs,
            ]}
          />
        </div>
      </section>
    </>
  );
}
