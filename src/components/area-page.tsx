import Link from 'next/link';
import { IconArrowUpRight } from '@/components/icons';

import { AreaConsultationPopup } from '@/components/area-consultation-popup';
import { CtaBand } from '@/components/cta-band';
import { Faq } from '@/components/faq';
import { LinkedCopy } from '@/components/linked-copy';
import { LocalProjectShowcase } from '@/components/local-project-showcase';
import { JsonLd } from '@/components/json-ld';
import { Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { areaPageJsonLd } from '@/lib/area-schema';
import { areaPages, type AreaPage } from '@/lib/area-pages';
import { areaCaseStudyNote } from '@/lib/case-study-links';
import { restorationCompanyLink } from '@/lib/restoration-anchor';
import { site } from '@/lib/site';

export function AreaPageView({
  page,
  locale = 'en',
  others,
}: {
  page: AreaPage;
  locale?: 'en' | 'es';
  others?: readonly AreaPage[];
}) {
  const es = locale === 'es';
  const company = restorationCompanyLink(page.slug, locale);
  const besideOffice = new Set(['westchase-tx', 'alief-tx']);
  const source = others ?? areaPages;
  const nearby = (
    besideOffice.has(page.slug)
      ? source.filter((item) => besideOffice.has(item.slug) || item.slug === 'energy-corridor-tx')
      : source
  ).filter((item) => item.slug !== page.slug);
  const nearbyHeading = besideOffice.has(page.slug)
    ? es
      ? 'También junto a la oficina'
      : 'Also beside the office'
    : es
      ? 'Otras zonas'
      : 'Other areas';
  const copy = es
    ? {
        eyebrow: 'Cerca de la oficina',
        services: 'Servicios',
        areas: 'Zonas',
        working: `El trabajo en ${page.name}`,
        office: 'La oficina',
        servicesEyebrow: 'Servicios',
        servicesTitle: `Trabajo que agendamos en ${page.name}.`,
        servicesBody: `Cada enlace abre la página de ese servicio en ${page.name}. El alcance sale de la visita, no del nombre del lugar.`,
        inName: `En ${page.name}`,
        questions: 'Preguntas',
        about: `Sobre ${page.name}.`,
        also: nearbyHeading,
        companyBody: 'lista cada servicio y las páginas de ciudad fuera de este distrito.',
        ctaTitle: `¿Planea un trabajo en ${page.name}?`,
        ctaBody: `Llame al ${site.phone.display} y solicite un presupuesto. Trabajamos desde nuestra oficina en el oeste de Houston.`,
        servicesPath: '/es/services',
        areasPath: '/es/services#areas',
        home: { name: 'Inicio', path: '/es' } as const,
      }
    : {
        eyebrow: 'Near the office',
        services: 'Services',
        areas: 'Areas we serve',
        working: `Working in ${page.name}`,
        office: 'The office',
        servicesEyebrow: 'Services',
        servicesTitle: `Work we schedule in ${page.name}.`,
        servicesBody: `Each link opens the page for that service in ${page.name}. The scope still comes from a visit, not from the neighborhood name.`,
        inName: `In ${page.name}`,
        questions: 'Questions',
        about: `About ${page.name}.`,
        also: nearbyHeading,
        companyBody: 'lists every service and the city pages outside this district.',
        ctaTitle: `Planning work in ${page.name}?`,
        ctaBody: `Call ${site.phone.display} to schedule an estimate. We work from our office in west Houston.`,
        servicesPath: '/services',
        areasPath: '/services#areas',
        home: undefined,
      };

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow ?? copy.eyebrow}
        title={
          page.heroTitle ??
          (es
            ? ['Remodelación y restauración', `en ${page.name}, Houston`]
            : [`${page.name},`, 'Houston, TX'])
        }
        lede={page.lede}
        homeCrumb={copy.home}
        crumbs={[
          { name: copy.services, path: copy.servicesPath },
          { name: copy.areas, path: copy.areasPath },
          { name: page.name, path: page.path },
        ]}
      />

      {page.hub?.proof ? (
        <section aria-label={es ? 'Solicite un presupuesto' : 'Request an estimate'} className="border-t border-border">
          <div className="gutter mx-auto flex max-w-[120rem] flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
            <p className="measure text-lg leading-relaxed">{page.hub.proof}</p>
            <div className="flex flex-col items-start gap-3">
              <Link
                href={es ? '/es/contact' : '/contact'}
                className="tap-link underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
              >
                {es ? 'Solicite un presupuesto' : 'Request an estimate'}
              </Link>
              <a
                href={site.phone.href}
                className="tap-link text-lg tracking-wide underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
              >
                {site.phone.display}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="area-about-heading" className="py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[120rem] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-accent-ink">
                {page.aboutEyebrow ?? (es ? 'Oeste de Houston' : 'West Houston')}
              </p>
              {page.aboutHeading || page.hub ? (
                <h2 id="area-about-heading" className="font-display t-lg mt-4 max-w-[22ch]">
                  {page.aboutHeading ?? page.hub?.introHeading}
                </h2>
              ) : (
                <h2 id="area-about-heading" className="sr-only">
                  {copy.working}
                </h2>
              )}
            </Reveal>
            <div className="mt-6 space-y-7">
              {page.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'font-display text-3xl leading-snug md:text-4xl'
                      : 'measure text-lg leading-relaxed text-muted-foreground'
                  }
                >
                  <LinkedCopy text={paragraph} />
                </p>
              ))}
              {page.hub ? null : (
                <p className="measure text-lg leading-relaxed text-muted-foreground">
                  <LinkedCopy text={areaCaseStudyNote(page.name, es ? 'es' : 'en')} />
                </p>
              )}
            </div>
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="eyebrow text-accent-ink">{copy.office}</p>
            <address className="mt-6 text-lg not-italic leading-relaxed">
              <p>{site.name}</p>
              <p className="text-muted-foreground">{site.address.streetAddress}</p>
              <p className="text-muted-foreground">
                {site.address.addressLocality}, {site.address.addressRegion}{' '}
                {site.address.postalCode}
              </p>
              <a
                href={site.phone.href}
                className="tap-link mt-4 underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
              >
                {site.phone.display}
              </a>
            </address>
          </Reveal>
        </div>
      </section>

      {page.hub?.streets && page.hub.streetsHeading ? (
        <section aria-labelledby="area-streets-heading" className="border-t border-border py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="area-streets-heading" className="font-display t-lg max-w-[22ch]">
              {page.hub.streetsHeading}
            </h2>
            <div className="mt-8 max-w-3xl space-y-6">
              {page.hub.streets.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.hub?.issues && page.hub.issuesHeading ? (
        <section aria-labelledby="area-issues-heading" className="border-t border-border bg-surface py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="area-issues-heading" className="font-display t-lg max-w-[18ch]">
              {page.hub.issuesHeading}
            </h2>
            <div className="mt-8 max-w-3xl space-y-6">
              {page.hub.issues.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.hub ? (
        <section aria-labelledby="area-scope-heading" className="border-t border-border py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="area-scope-heading" className="font-display t-lg max-w-[18ch]">
              {page.servicesHeading ?? page.hub.servicesHeading}
            </h2>
            {page.hub.fullRemodel ? (
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">{page.hub.fullRemodel}</p>
            ) : null}
            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              {page.hub.services.map((section) => (
                <article key={section.heading}>
                  <h3 className="font-display text-3xl leading-tight">{section.heading}</h3>
                  <div className="mt-4 space-y-5">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="measure text-lg leading-relaxed text-muted-foreground">
                        <LinkedCopy text={paragraph} />
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="area-services-heading"
        className="border-t border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">{copy.servicesEyebrow}</p>
            <h2 id="area-services-heading" className="font-display t-lg mt-4 max-w-[18ch]">
              {page.hub ? copy.servicesTitle : (page.servicesHeading ?? copy.servicesTitle)}
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
              {page.servicesIntro ?? copy.servicesBody}
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {page.services.map((service) => (
              <li key={service.cityHref} className="bg-background">
                <Link
                  href={service.cityHref}
                  className="group flex h-full items-start justify-between gap-4 p-6 transition-colors hover:bg-surface"
                >
                  <span>
                    <span className="font-display text-2xl leading-tight transition-colors group-hover:text-accent-ink">
                      {service.label}
                    </span>
                    <span className="mt-2 block text-sm text-muted-foreground">
                      {page.serviceCaption ?? copy.inName}
                    </span>
                  </span>
                  <IconArrowUpRight className="mt-1 size-4 shrink-0 text-accent-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {page.also.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {link.label}
                  <IconArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.hub ? (
        <section aria-labelledby="area-timeline-heading" className="border-t border-border py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="area-timeline-heading" className="font-display t-lg max-w-[16ch]">
              {page.hub.timelineHeading}
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-2">
              {page.hub.timeline.map((item, index) => (
                <li key={item.heading}>
                  <p className="eyebrow text-accent-ink">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="font-display mt-3 text-2xl leading-tight">{item.heading}</h3>
                  <p className="measure mt-4 leading-relaxed text-muted-foreground">
                    <LinkedCopy text={item.body} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {page.hub ? (
        <LocalProjectShowcase
          headingId="local-projects-heading"
          heading={page.hub.projectsHeading}
          intro={page.hub.projectsIntro}
          projects={page.hub.projects}
          photos={page.hub.photos}
          photoNote={page.hub.photoNote}
          emptyLabel={es ? 'Sin fotografía' : 'No photograph yet'}
        />
      ) : null}

      {page.faqs.length > 0 && (
        <section aria-labelledby="area-faq-heading" className="border-t border-border py-20 md:py-28">
          <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-accent-ink">{copy.questions}</p>
              <h2 id="area-faq-heading" className="font-display t-lg mt-4">
                {copy.about}
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Faq items={[...page.faqs]} inLanguage={es ? 'es-US' : 'en-US'} />
            </div>
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section aria-labelledby="nearby-office-heading" className="border-t border-border py-16 md:py-20">
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="nearby-office-heading" className="eyebrow text-muted-foreground">
              {copy.also}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              {nearby.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.path}
                    className="tap-link font-display text-3xl transition-colors hover:text-accent-ink"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              <Link
                href={company.href}
                className="tap-link underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {company.label}
              </Link>{' '}
              {copy.companyBody}
            </p>
          </div>
        </section>
      )}

      <CtaBand
        title={page.hub?.ctaTitle ?? copy.ctaTitle}
        body={page.hub?.ctaBody ?? copy.ctaBody}
        href={es ? '/es/contact' : undefined}
        buttonLabel={es ? 'Solicite un presupuesto' : undefined}
        textLabel={es ? 'Envíanos un texto' : undefined}
        sectionLabel={es ? 'Solicite un presupuesto' : 'Request an estimate'}
      />

      <JsonLd data={areaPageJsonLd(page, locale)} />
      <AreaConsultationPopup areaName={page.name} locale={locale} />
    </>
  );
}
