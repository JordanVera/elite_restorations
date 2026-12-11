import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { ImageReveal, Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { bleedPhotoSizes, Photo } from "@/components/photo";
import {
  type EmergencyWaterCopy,
  emergencyWaterEn,
  emergencyWaterEs,
} from "@/lib/emergency-water";
import { dryOut } from "@/lib/topic-photos";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export function EmergencyWaterView({ locale }: { locale: "en" | "es" }) {
  const copy = locale === "es" ? emergencyWaterEs : emergencyWaterEn;
  const es = locale === "es";
  const photo = es ? { ...dryOut, alt: copy.photoAlt } : dryOut;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.crumb, path: copy.path }]}
        homeCrumb={es ? { name: "Inicio", path: "/es" } : undefined}
      >
        <Reveal className="mt-8 max-w-[62rem]">
          <p className="max-w-[48ch] text-lg leading-relaxed text-foreground">{copy.availability}</p>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-stretch">
            <a
              href={site.phone.href}
              className="inline-flex items-center gap-4 bg-accent px-6 py-5 text-white transition-colors hover:bg-foreground"
            >
              <Phone className="size-5 shrink-0" aria-hidden />
              <span>
                <span className="block text-[0.68rem] font-medium uppercase tracking-[0.18em]">
                  {copy.callNow}
                </span>
                <span className="font-display text-4xl leading-none sm:text-5xl">{site.phone.display}</span>
              </span>
            </a>
            <Link
              href="#request"
              className="inline-flex items-center justify-center gap-2 border border-foreground px-6 py-5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              {copy.estimate}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <a
            href={site.phone.sms}
            className="mt-4 inline-flex text-sm underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
          >
            {copy.text}
          </a>
        </Reveal>
      </PageHero>

      <section aria-labelledby="water-steps-heading" className="border-b border-border py-14 md:py-20">
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 id="water-steps-heading" className="font-display text-4xl">
            {copy.stepsHeading}
          </h2>
          <ol className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="bg-background p-6 md:p-8">
                <span className="eyebrow text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-4 text-3xl leading-tight">{step.title}</h3>
                <p className="mt-3 max-w-[36ch] leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="gutter mx-auto max-w-[120rem] py-8 md:py-10">
        <ImageReveal immediate className="relative aspect-[4/5] w-full sm:aspect-[16/10] md:aspect-[21/9]">
          <Photo image={photo} sizes={bleedPhotoSizes} />
        </ImageReveal>
      </div>

      <section className="border-b border-border py-16 md:py-24">
        <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-accent-ink">{copy.warrantyEyebrow}</p>
            <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">{copy.warrantyTitle}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">{copy.warrantyBody}</p>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <h2 className="font-display text-4xl leading-tight">{copy.remodelTitle}</h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{copy.remodelBody}</p>
            <p className="mt-5 max-w-[48ch] leading-relaxed text-muted-foreground">{copy.scope}</p>
          </Reveal>
        </div>
      </section>

      <section id="request" aria-labelledby="water-estimate-heading" className="scroll-mt-28 py-16 md:py-24">
        <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-ink">{copy.formEyebrow}</p>
            <h2 id="water-estimate-heading" className="font-display mt-4 text-4xl md:text-5xl">
              {copy.formTitle}
            </h2>
            <div className="mt-8 border border-border p-6">
              <h3 className="font-display text-3xl">{copy.claimTitle}</h3>
              <p className="mt-3 max-w-[42ch] leading-relaxed text-muted-foreground">{copy.claimBody}</p>
              <Link
                href={es ? "/es/insurance-claims" : "/insurance-claims"}
                className="mt-4 inline-flex items-center gap-2 underline decoration-foreground/30 underline-offset-[0.5em] hover:decoration-accent-ink"
              >
                {es ? "Ayuda con el reclamo" : "Insurance claims help"}
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm
              locale={locale}
              idPrefix={es ? "es-water-emergency" : "water-emergency"}
              defaultService="water-damage"
              submitLabel={copy.estimate}
              callbackNote={copy.formNote}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-12">
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 className="eyebrow text-muted-foreground">{copy.relatedHeading}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {copy.related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto grid max-w-[120rem] gap-10 lg:grid-cols-12">
          <h2 className="font-display text-4xl lg:col-span-4">{es ? "Preguntas" : "Questions"}</h2>
          <div className="lg:col-span-8">
            <Faq items={[...copy.faqs]} inLanguage={es ? "es" : "en"} />
          </div>
        </div>
      </section>

      <CtaBand
        title={copy.ctaTitle}
        body={copy.ctaBody}
        href={es ? "/es/contact?service=water-damage" : "/contact?service=water-damage"}
        buttonLabel={copy.estimate}
        textLabel={copy.text}
        sectionLabel={copy.estimate}
      />
      <ServiceSchema copy={copy} />
    </>
  );
}

function ServiceSchema({ copy }: { copy: EmergencyWaterCopy }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: copy.serviceName,
        serviceType: copy.serviceName,
        description: copy.description,
        url: absoluteUrl(copy.path),
        inLanguage: copy.path.startsWith("/es") ? "es" : "en",
        image: absoluteUrl(dryOut.src),
        telephone: site.phone.e164,
        provider: { "@id": `${site.url}/#business` },
        areaServed: { "@type": "AdministrativeArea", name: "Houston, Texas" },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      }}
    />
  );
}
