import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';

import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq-section';
import { ImageReveal, Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { buttonVariants } from '@/components/ui/button-variants';
import type { RestorationVsRemodelCopy, TextLink } from '@/lib/restoration-vs-remodel';
import { site } from '@/lib/site';

const textLink =
  'inline-flex items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink';

function Action({
  link,
  prominent,
}: {
  link: TextLink & { phone?: boolean };
  prominent?: boolean;
}) {
  const className = buttonVariants({
    variant: link.phone ? 'accent' : prominent ? 'default' : 'outline',
    size: 'default',
  });
  if (link.phone) {
    return (
      <a href={link.href} className={className}>
        <Phone aria-hidden />
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
      <ArrowUpRight className="arrow" aria-hidden />
    </Link>
  );
}

export function RestorationVsRemodelView({ copy }: { copy: RestorationVsRemodelCopy }) {
  const es = copy.locale === 'es';
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        crumbs={[
          { name: copy.parentCrumb.label, path: copy.parentCrumb.href },
          { name: copy.crumb, path: copy.path },
        ]}
        homeCrumb={
          copy.homeCrumb ? { name: copy.homeCrumb.label, path: copy.homeCrumb.href } : undefined
        }
      >
        <p className="mt-8 max-w-[42ch] text-sm leading-relaxed text-foreground">{copy.callLabel}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Action link={{ href: copy.estimateHref, label: copy.estimateLabel }} prominent />
          <Action link={{ href: site.phone.href, label: copy.cards[1].action.label, phone: true }} />
        </div>
      </PageHero>

      <section
        aria-labelledby="which-service-heading"
        className="border-b border-border py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">{copy.decisionEyebrow}</p>
            <h2 id="which-service-heading" className="font-display t-lg mt-4 max-w-[16ch]">
              {copy.decisionHeading}
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
              {copy.decisionIntro}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {copy.cards.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className={
                  card.id === 'restoration'
                    ? 'flex scroll-mt-28 flex-col border border-accent-ink bg-surface p-6 md:p-8'
                    : 'flex scroll-mt-28 flex-col border border-border p-6 md:p-8'
                }
              >
                <p className="eyebrow text-accent-ink">{card.eyebrow}</p>
                <h3 className="font-display mt-4 text-3xl leading-tight md:text-4xl">{card.title}</h3>
                <p className="mt-6 text-sm leading-relaxed">
                  <span className="eyebrow mr-2 text-foreground">{card.ifLabel}</span>{' '}
                  {card.ifLine}
                </p>
                <p className="mt-4 text-sm leading-relaxed">
                  <span className="eyebrow mr-2 text-foreground">{card.thenLabel}</span>{' '}
                  {card.thenLine}
                </p>
                <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">{card.body}</p>
                <div className="mt-8">
                  <Action link={card.action} prominent={card.id === 'remodel'} />
                </div>
                <ul className="mt-6 space-y-3">
                  {card.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={textLink}>
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="compare-heading" className="border-b border-border py-20 md:py-28">
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">{copy.gridEyebrow}</p>
            <h2 id="compare-heading" className="font-display t-lg mt-4 max-w-[18ch]">
              {copy.gridHeading}
            </h2>
          </Reveal>
          <p className="mt-6 text-sm text-muted-foreground lg:hidden">{copy.gridHint}</p>
          <div className="mt-4 overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink lg:mt-10" tabIndex={0}>
            <table className="w-full min-w-[52rem] border-collapse text-left text-sm leading-relaxed">
              <caption className="sr-only">{copy.gridCaption}</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="w-[14%] py-4 pr-6 font-normal">
                    <span className="sr-only">{es ? 'Tema' : 'Topic'}</span>
                  </th>
                  {copy.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-4 py-4 font-display text-2xl font-normal leading-tight"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.rows.map((row) => (
                  <tr key={row.label} className="border-b border-border align-top">
                    <th scope="row" className="py-5 pr-6 font-medium">
                      {row.label}
                    </th>
                    <td className="px-4 py-5 text-muted-foreground">{row.remodel}</td>
                    <td className="px-4 py-5 text-muted-foreground">{row.restoration}</td>
                    <td className="px-4 py-5 text-muted-foreground">{row.both}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="examples-heading" className="border-b border-border py-20 md:py-28">
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">{copy.examplesEyebrow}</p>
            <h2 id="examples-heading" className="font-display t-lg mt-4 max-w-[16ch]">
              {copy.examplesHeading}
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">{copy.examplesIntro}</p>
          </Reveal>
          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {copy.examples.map((example) => (
              <article key={example.href} className="flex flex-col">
                <ImageReveal className="relative aspect-[4/3]">
                  <Photo image={example.image} sizes="(min-width: 64rem) 26rem, 100vw" />
                </ImageReveal>
                <p className="eyebrow mt-6 text-accent-ink">{example.eyebrow}</p>
                <h3 className="font-display mt-3 text-3xl leading-tight">{example.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{example.body}</p>
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  <Link href={example.href} className={textLink}>
                    {example.linkLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                  {example.also ? (
                    <Link href={example.also.href} className={textLink}>
                      {example.also.label}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  ) : null}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="insurance-heading" className="border-b border-border bg-surface py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-ink">{copy.insuranceEyebrow}</p>
            <h2 id="insurance-heading" className="font-display t-lg mt-4 max-w-[14ch]">
              {copy.insuranceHeading}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              {copy.insuranceParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {copy.insuranceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={textLink}>
                    {link.label}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection
        id="restoration-vs-remodel-faq"
        eyebrow={copy.faqEyebrow}
        title={copy.faqHeading}
        items={copy.faqs}
        inLanguage={es ? 'es' : 'en'}
      />

      <section aria-labelledby="next-heading" className="border-b border-border py-16 md:py-20">
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 id="next-heading" className="font-display text-3xl leading-tight md:text-4xl">
            {copy.relatedHeading}
          </h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {copy.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLink}>
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={copy.ctaTitle}
        body={copy.ctaBody}
        href={copy.ctaHref}
        buttonLabel={copy.ctaButton}
        textLabel={copy.textLabel}
        sectionLabel={copy.ctaButton}
      />
    </>
  );
}
