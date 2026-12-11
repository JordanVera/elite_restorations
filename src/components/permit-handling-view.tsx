import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import type { PermitPageCopy } from "@/lib/permit-handling";

function Cards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="bg-background p-8 md:p-10">
          <h3 className="font-display text-3xl leading-snug">{item.title}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function PermitHandlingView({ page }: { page: PermitPageCopy }) {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lede={page.lede}
        crumbs={[{ name: page.crumb, path: page.path }]}
        homeCrumb={page.homeCrumb}
      />

      {page.sections.map((section, index) => (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={
            index % 2 === 0
              ? "border-t border-border py-20 md:py-28"
              : "border-t border-border bg-surface py-20 md:py-28"
          }
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <Reveal>
              <p className="eyebrow text-accent-ink">{section.eyebrow}</p>
              <h2 id={`${section.id}-heading`} className="font-display t-lg mt-4 max-w-[22ch]">
                {section.heading}
              </h2>
              {section.intro ? (
                <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                  {section.intro}
                </p>
              ) : null}
            </Reveal>
            {section.cards ? <Cards items={section.cards} /> : null}
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            {section.notes ? (
              <ul className="mt-10 grid gap-8 md:grid-cols-3">
                {section.notes.map((note) => (
                  <li key={note.slice(0, 40)} className="border-t border-border pt-5 leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}

      <section aria-labelledby="permit-sources-heading" className="border-t border-border py-20 md:py-28">
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">{page.locale === "es" ? "Fuentes" : "Sources"}</p>
            <h2 id="permit-sources-heading" className="font-display t-lg mt-4 max-w-[18ch]">
              {page.sourcesHeading}
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">{page.sourcesIntro}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-baseline gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {source.label}
                  <span className="text-muted-foreground">
                    {page.locale === "es" ? "(sitio de la ciudad)" : "(city site)"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="permit-related-heading"
        className="border-t border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 id="permit-related-heading" className="font-display t-lg max-w-[18ch]">
            {page.relatedHeading}
          </h2>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {page.related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="permit-faq-heading" className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 id="permit-faq-heading" className="font-display t-lg max-w-[16ch]">
            {page.locale === "es" ? "Preguntas de permiso" : "Permit questions"}
          </h2>
          <div className="mt-10">
            <Faq items={page.faqs} inLanguage={page.locale === "es" ? "es" : "en"} />
          </div>
        </div>
      </section>

      <CtaBand
        title={page.ctaTitle}
        body={page.ctaBody}
        href={page.ctaHref}
        buttonLabel={page.ctaButton}
        textLabel={page.ctaText}
        sectionLabel={page.ctaButton}
      />
    </>
  );
}
