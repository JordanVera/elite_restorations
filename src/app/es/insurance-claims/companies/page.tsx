import type { Metadata } from "next";

import { InsurerIndex } from "@/components/insurer-view";
import { PageHero } from "@/components/page-hero";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Guías de aseguradoras en Houston",
  description:
    "Guías en Houston para dueños asegurados por compañías grandes. Elite Restorations no está afiliado a ellas. Llame al (713) 909-0034.",
  path: "/es/insurance-claims/companies",
  locale: "es",
  languages: languageAlternates("/insurance-claims/companies", "/es/insurance-claims/companies"),
});

export default function SpanishInsurerHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguro"
        title={["Guías de Houston", "para aseguradoras grandes."]}
        lede="Estas páginas son para dueños de casa, administradores y dueños de edificios que ya tienen una póliza con una de estas compañías. Elite Restorations es un contratista independiente y no está afiliado a ninguna de ellas. Salimos de nuestra oficina en el oeste de Houston."
        homeCrumb={{ name: "Inicio", path: "/es" }}
        crumbs={[
          { name: "Reclamos", path: "/es/insurance-claims" },
          { name: "Aseguradoras", path: "/es/insurance-claims/companies" },
        ]}
      />
      <section className="gutter mx-auto max-w-[120rem] py-16">
        <div className="measure space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Ayudamos a documentar daño de agua, de tormenta y de techo, y reparamos lo que usted nos contrata. La aseguradora decide la cobertura y el pago. No usamos sus logotipos. No somos ajustadores públicos. Llame al {site.phone.display} o envíe un texto si el edificio está abierto o mojado.
          </p>
          <p>
            Elite Restorations es una empresa familiar y sirve a Houston desde 1993. Estas páginas de aseguradoras son guías para un dueño, un administrador o un dueño de edificio que ya tiene una póliza. No dicen que alguna compañía nos envíe trabajo, y no prometen lo que una póliza va a pagar. Trabajamos como el contratista: vemos el daño, fotografiamos las condiciones y escribimos la reparación que nos contratan. Salimos de nuestra oficina en el oeste de Houston.
          </p>
          <p>
            Si el techo está abierto, la lona es el primer paso para que la siguiente lluvia se quede afuera. Si hay agua adentro, el secado va antes de cerrar muros. Ventiladores y deshumidificadores secan la estructura. La reconstrucción de drywall, pisos, una cocina o un baño viene cuando los cuartos están secos. Una remodelación que no viene de una pérdida es otra visita: cocinas, baños y pisos se planean desde los cuartos que usted tiene. La remodelación interior se queda en la huella que ya existe.
          </p>
          <p>
            Elija la compañía que nombra su póliza si quiere las notas escritas para esa aseguradora. Si su compañía no está en la lista, la página de reclamos igual explica cómo documentamos el daño y cómo se pide un estimado. Llame al {site.phone.display}, de lunes a sábado, de 8:00 a. m. a 6:00 p. m.
          </p>
        </div>
        <div className="mt-12">
          <InsurerIndex locale="es" />
        </div>
      </section>
    </>
  );
}
