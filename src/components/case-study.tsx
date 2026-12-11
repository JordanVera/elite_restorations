import Link from 'next/link';
import { IconArrowUpRight } from '@/components/icons';

import { CtaBand } from '@/components/cta-band';
import { LinkedCopy } from '@/components/linked-copy';
import { ImageReveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { withSpanishImage } from '@/lib/es/image-text';
import type { CaseStudy } from '@/lib/case-studies';
import { servicePath } from '@/lib/services';
import { site } from '@/lib/site';

export function CaseStudyView({
  study,
  locale = 'en',
}: {
  study: CaseStudy;
  locale?: 'en' | 'es';
}) {
  const es = locale === 'es';
  const serviceHref = es ? `/es/${study.serviceSlug}` : servicePath(study.serviceSlug);
  const photos = (study.jobPhotos.length > 0 ? study.jobPhotos : study.examplePhotos.map((item) => item.image)).map(
    (image) => (es ? withSpanishImage(image) : image),
  );
  const usingExamples = study.jobPhotos.length === 0;
  const record = study.record;
  const copy = es
    ? {
        scope: 'Alcance del trabajo',
        problem: 'El problema en la casa',
        fix: 'Lo que se hizo',
        outcome: 'Resultado',
        timeline: 'Tiempo',
        materials: 'Materiales',
        missing: 'Lo que el registro no incluye',
        missingLede:
          'Estos datos no están en el registro del proyecto. No se inventan aquí.',
        related: 'El registro',
        photos: 'Fotografías',
        job: 'El trabajo.',
        kind: 'El tipo de trabajo.',
        example: `Estas son fotografías de proyectos que ya existen. No están marcadas como la casa de ${study.reviewer}.`,
        jobCaption: 'Estas fotografías son del registro de este trabajo.',
      }
    : {
        scope: 'Job scope',
        problem: 'Homeowner problem',
        fix: 'Fix applied',
        outcome: 'Outcome and results',
        timeline: 'Timeline',
        materials: 'Materials used',
        missing: 'What the record does not include',
        missingLede: 'These facts are not in the project record. They are not invented on this page.',
        related: 'The record',
        photos: 'Photographs',
        job: 'The job.',
        kind: 'The kind of work.',
        example: `These are existing project photographs. They are not labeled as ${study.reviewer}'s house.`,
        jobCaption: 'These photographs are from the project record for this job.',
      };

  return (
    <>
      <PageHero
        eyebrow={es ? 'Caso' : 'Case study'}
        title={study.lines}
        lede={study.lede}
        homeCrumb={es ? { name: 'Inicio', path: '/es' } : undefined}
        crumbs={[
          { name: es ? 'Servicios' : 'Services', path: es ? '/es/services' : '/services' },
          { name: study.serviceLabel, path: serviceHref },
          { name: es ? 'Caso' : 'Case study', path: study.path },
        ]}
      >
        <p className="mt-8 text-sm text-muted-foreground">
          {record ? (
            <>
              {es ? 'Registro del proyecto. ' : 'Project record. '}
              <Link
                href={record.projectHref}
                className="text-foreground underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
              >
                {record.projectLabel}
              </Link>
            </>
          ) : (
            <>
              {es ? `Reseña de Google de ${study.reviewer}.` : `Google review by ${study.reviewer}.`}{' '}
              <Link
                href={serviceHref}
                className="text-foreground underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
              >
                {study.serviceLabel}
              </Link>
            </>
          )}
        </p>
      </PageHero>

      {study.quote ? (
        <section aria-labelledby="case-quote-heading" className="py-16 md:py-24">
          <div className="gutter mx-auto max-w-[46rem]">
            <p className="eyebrow text-accent-ink">{es ? 'Reseña de Google' : 'Google review'}</p>
            <h2 id="case-quote-heading" className="sr-only">
              {es ? `Reseña de ${study.reviewer}` : `${study.reviewer}'s review`}
            </h2>
            <blockquote className="font-display mt-6 text-3xl leading-snug md:text-4xl">
              {study.quote}
            </blockquote>
            <p className="mt-6 text-sm text-muted-foreground">
              {es
                ? `${study.reviewer}. Reseña de Google. 5 estrellas.`
                : `${study.reviewer}. Google review. 5 stars.`}
            </p>
          </div>
        </section>
      ) : null}

      {record ? (
        <section aria-labelledby="case-record-heading" className="border-t border-border py-20 md:py-28">
          <div className="gutter mx-auto max-w-[46rem]">
            <p className="eyebrow text-accent-ink">{study.serviceLabel}</p>
            <h2 id="case-record-heading" className="sr-only">
              {copy.scope}
            </h2>
            <RecordBlock title={copy.scope} body={record.scope} first />
            <RecordBlock title={copy.problem} body={record.problem} />
            <RecordBlock title={copy.fix} body={record.fix} />
            <RecordBlock title={copy.outcome} body={record.outcome} />
            <div className="mt-12 border-t border-border pt-8">
              <h3 className="font-display text-3xl">{copy.timeline}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{record.timeline}</p>
            </div>
            <div className="mt-12 border-t border-border pt-8">
              <h3 className="font-display text-3xl">{copy.materials}</h3>
              <ul className="mt-6 space-y-3">
                {record.materials.map((item) => (
                  <li key={item} className="leading-relaxed text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 border border-foreground/15 bg-surface p-6 md:p-8">
              <h3 className="font-display text-3xl">{copy.missing}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{copy.missingLede}</p>
              <ul className="mt-6 space-y-3">
                {record.confirm.map((item) => (
                  <li key={item} className="font-mono text-sm leading-relaxed">
                    {`[George to confirm: ${item}]`}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 border-t border-border pt-8">
              <h3 className="font-display text-3xl">{copy.related}</h3>
              <ul className="mt-6 space-y-3">
                {record.related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
                    >
                      {link.label}
                      <IconArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : (
        <section aria-labelledby="case-steps-heading" className="border-t border-border bg-surface py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <p className="eyebrow text-accent-ink">{es ? 'La secuencia habitual' : 'The usual sequence'}</p>
            <h2 id="case-steps-heading" className="font-display t-lg mt-4 max-w-[18ch]">
              {es ? 'Qué implica este tipo de trabajo.' : 'What this kind of job involves.'}
            </h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-2">
              {study.steps.map((step, index) => (
                <li key={step.title} className="border-t border-border pt-6">
                  <p className="eyebrow text-accent-ink">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="font-display mt-3 text-3xl">{step.title}</h3>
                  <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section aria-labelledby="case-photos-heading" className="border-t border-border py-20 md:py-28">
        <div className="gutter mx-auto max-w-[120rem]">
          <p className="eyebrow text-accent-ink">{copy.photos}</p>
          <h2 id="case-photos-heading" className="font-display t-lg mt-4">
            {usingExamples ? copy.kind : copy.job}
          </h2>
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            {usingExamples ? copy.example : copy.jobCaption}
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {photos.map((image) => (
              <li key={image.src}>
                <ImageReveal className="relative aspect-[4/3]">
                  <Photo image={image} sizes="(min-width: 640px) 46vw, 92vw" />
                </ImageReveal>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link
              href={`${es ? '/es/contact' : '/contact'}?service=${encodeURIComponent(study.serviceSlug)}`}
              className="inline-flex items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] hover:decoration-accent-ink"
            >
              {es ? 'Pedir un estimado' : 'Request an estimate'}
              <IconArrowUpRight className="size-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={es ? '¿Un trabajo como este?' : 'A job like this one?'}
        body={
          es
            ? `Llame al ${site.phone.display}. Vemos la casa que usted tiene antes de describir el alcance.`
            : `Call ${site.phone.display}. We look at the house you have before we describe the scope.`
        }
        href={es ? '/es/contact' : undefined}
        buttonLabel={es ? 'Pedir un estimado' : undefined}
        textLabel={es ? 'Envíanos un texto' : undefined}
        service={study.serviceSlug}
        emergency={study.slug === 'water-heater-flood'}
      />
    </>
  );
}

function RecordBlock({ title, body, first = false }: { title: string; body: string; first?: boolean }) {
  return (
    <div className={first ? 'border-t border-border pt-8' : 'mt-12 border-t border-border pt-8'}>
      <h3 className="font-display text-3xl">{title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        <LinkedCopy text={body} />
      </p>
    </div>
  );
}
