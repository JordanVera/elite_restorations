import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";

import { ContactPathCards } from "@/components/contact-path-cards";
import { FaqSection } from "@/components/faq-section";
import { LeadForm } from "@/components/lead-form";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { homeownerEs } from "@/lib/faqs/homeowner";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contacto en Houston",
  description:
    "Llame al (713) 909-0034 para restauración o remodelación en Houston. Trabajamos desde nuestra oficina en el oeste de Houston, o pida un estimado.",
  path: "/es/contact",
  locale: "es",
  languages: languageAlternates("/contact", "/es/contact"),
});

type SearchParams = Promise<{
  service?: string | string[];
  note?: string | string[];
}>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function SpanishContactPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const service = first(params.service);
  const note = first(params.note)?.slice(0, 500);

  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={["Hablemos de su casa en Houston."]}
        lede="Llame, escriba o envíe la solicitud. Si está entrando agua o el techo está abierto, llame primero. El formulario es el mismo de la página en inglés y llega al mismo lugar."
        crumbs={[{ name: "Contacto", path: "/es/contact" }]}
        homeCrumb={{ name: "Inicio", path: "/es" }}
      />
      <ContactPathCards locale="es" />
      <section className="py-16 md:py-24">
        <div className="gutter mx-auto grid max-w-[120rem] gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-accent-ink">Teléfono</p>
            <a href={site.phone.href} className="tap-link font-display mt-4 flex text-5xl hover:text-accent-ink">
              {site.phone.display}
            </a>
            <a href={site.phone.sms} className="tap-link mt-4 text-sm underline underline-offset-4">
              Envíenos un texto
            </a>
            <dl className="mt-10 space-y-6 text-sm">
              <div className="flex gap-3">
                <Mail className="size-4 text-accent-ink" aria-hidden />
                <dd>
                  <a href={`mailto:${site.email}`} className="tap-link break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <Clock className="size-4 text-accent-ink" aria-hidden />
                <dd>
                  De lunes a sábado, de 8:00 AM a 6:00 PM. El domingo la oficina está cerrada. Si es una emergencia de agua o de tormenta, llame las 24 horas, los 7 días.
                </dd>
              </div>
              <div className="flex gap-3">
                <MapPin className="size-4 text-accent-ink" aria-hidden />
                <dd>
                  {site.name}
                  <br />
                  {site.address.streetAddress}
                  <br />
                  Houston, TX 77082
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Para la{" "}
              <Link
                href="/es/kitchen-remodeling"
                className="text-foreground underline decoration-foreground/30 underline-offset-4"
              >
                remodelación de cocinas
              </Link>{" "}
              o la{" "}
              <Link
                href="/es/bathroom-remodeling"
                className="text-foreground underline decoration-foreground/30 underline-offset-4"
              >
                remodelación de baños
              </Link>
              , llame y agendamos la visita. El aviso de{" "}
              <Link
                href="/es/privacy"
                className="text-foreground underline decoration-foreground/30 underline-offset-4"
              >
                privacidad
              </Link>{" "}
              y los{" "}
              <Link
                href="/es/terms"
                className="text-foreground underline decoration-foreground/30 underline-offset-4"
              >
                términos
              </Link>{" "}
              están en español.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-ink">Estimado</p>
            <h2 className="font-display mt-4 text-4xl">Cuéntenos qué necesita.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              El formulario está en inglés, el mismo de la página de contacto en inglés, y su solicitud llega al mismo lugar.
            </p>
            <div id="request" className="relative mt-8 scroll-mt-28">
              <LeadForm
                key={`${service ?? ""}|${note ?? ""}`}
                locale="es"
                defaultService={service}
                defaultMessage={note}
              />
            </div>
          </Reveal>
        </div>
      </section>
      <FaqSection
        id="contacto-faq-heading"
        eyebrow="Preguntas"
        title="Conviene saber."
        inLanguage="es"
        items={[
          homeownerEs.estimate,
          homeownerEs.spanish,
          homeownerEs.areas,
          homeownerEs.years,
        ]}
      />
    </>
  );
}
