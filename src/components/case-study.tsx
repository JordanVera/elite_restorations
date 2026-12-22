import Link from 'next/link';
import { IconArrowUpRight } from '@/components/icons';

import { CtaBand } from '@/components/cta-band';
import { JsonLd } from '@/components/json-ld';
import { ImageReveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { Photo } from '@/components/photo';
import { ProjectGallery, ProjectPhotoButton } from '@/components/project-gallery';
import { withSpanishImage } from '@/lib/es/image-text';
import { showcaseJsonLd, type CaseStudy, type ShowcaseGroup, type ShowcasePhase } from '@/lib/case-studies';
import { servicePath } from '@/lib/services';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const phaseLabels: Record<'en' | 'es', Record<ShowcasePhase, string>> = {
  en: {
    before: 'Before',
    during: 'During',
    after: 'After',
    inspection: 'Inspection',
    finished: 'Finished',
  },
  es: {
    before: 'Antes',
    during: 'Durante',
    after: 'Después',
    inspection: 'Inspección',
    finished: 'Terminado',
  },
};

export function CaseStudyView({
  study,
  locale = 'en',
}: {
  study: CaseStudy;
  locale?: 'en' | 'es';
}) {
  if (study.showcase) return <ProjectShowcaseView study={study} locale={locale} />;
  return <ReviewCaseView study={study} locale={locale} />;
}

function ProjectShowcaseView({ study, locale }: { study: CaseStudy; locale: 'en' | 'es' }) {
  const showcase = study.showcase;
  if (!showcase) return null;
  const es = locale === 'es';
  const serviceHref = es ? `/es/${study.serviceSlug}` : servicePath(study.serviceSlug);

  return (
    <>
      <JsonLd data={showcaseJsonLd(study, locale)} />
      <PageHero
        eyebrow={es ? 'Proyecto' : 'Project'}
        title={study.lines}
        lede={study.lede}
        homeCrumb={es ? { name: 'Inicio', path: '/es' } : undefined}
        crumbs={[
          { name: es ? 'Servicios' : 'Services', path: es ? '/es/services' : '/services' },
          { name: study.serviceLabel, path: serviceHref },
          { name: study.title, path: study.path },
        ]}
      >
        <p className="mt-8 text-sm text-muted-foreground">
          <Link
            href={showcase.projectHref}
            className="tap-link text-foreground underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
          >
            {showcase.projectLabel}
          </Link>
        </p>
      </PageHero>

      {study.body && study.body.length > 0 ? (
        <section aria-label={es ? 'Notas del trabajo' : 'Job notes'} className="border-t border-border py-16 md:py-24">
          <div className="gutter mx-auto max-w-[46rem] space-y-6">
            {study.body.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {showcase.sections.map((section, index) => (
        <section
          key={section.heading}
          aria-labelledby={`${study.slug}-${index}`}
          className="border-t border-border py-16 md:py-24"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id={`${study.slug}-${index}`} className="font-display t-lg max-w-[16ch]">
              {section.heading}
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">{section.summary}</p>
            <ShowcaseFrames groups={section.groups} locale={locale} priority={index === 0} />
          </div>
        </section>
      ))}

      <section aria-labelledby={`${study.slug}-related`} className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[46rem]">
          <h2 id={`${study.slug}-related`} className="font-display text-3xl">
            {es ? 'Más sobre este trabajo' : 'More on this work'}
          </h2>
          <ul className="mt-6 space-y-3">
            {showcase.related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-link items-center gap-2 underline decoration-foreground/30 underline-offset-[0.45em] hover:decoration-accent-ink"
                >
                  {link.label}
                  <IconArrowUpRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={es ? '¿Un proyecto como este?' : 'A project like this one?'}
        body={
          es
            ? `Llame al ${site.phone.display}. Vemos la casa que usted tiene antes de describir el alcance.`
            : `Call ${site.phone.display}. We look at the house you have before we describe the scope.`
        }
        href={es ? '/es/contact' : undefined}
        buttonLabel={es ? 'Pedir un estimado' : undefined}
        textLabel={es ? 'Envíanos un texto' : undefined}
        service={study.serviceSlug}
      />
    </>
  );
}

function ShowcaseFrames({
  groups,
  locale,
  priority,
}: {
  groups: readonly ShowcaseGroup[];
  locale: 'en' | 'es';
  priority: boolean;
}) {
  const es = locale === 'es';
  const labels = phaseLabels[locale];
  const zoomPrefix = es ? 'Ver la foto más grande' : 'View larger photo';
  const localized = groups.map((group) => ({
    phase: group.phase,
    images: group.images.map((image) => (es ? withSpanishImage(image) : image)),
  }));
  const placed = localized.map((group, index) => ({
    ...group,
    start: localized.slice(0, index).reduce((sum, item) => sum + item.images.length, 0),
  }));
  const flat = placed.flatMap((group) => group.images);
  const main = placed.filter((group) => group.phase !== 'inspection');
  const inspection = placed.find((group) => group.phase === 'inspection');

  return (
    <ProjectGallery images={flat}>
      <div className={cn('mt-10 grid gap-8 md:gap-10', main.length > 1 && 'md:grid-cols-2')}>
        {main.map((group) => (
          <div key={group.phase}>
            <h3 className="eyebrow text-muted-foreground">{labels[group.phase]}</h3>
            <ul className={cn('mt-4 grid gap-2', group.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
              {group.images.map((image, photoIndex) => {
                const span = group.images.length === 3 && photoIndex === group.images.length - 1;
                return (
                  <li key={image.src} className={span ? 'col-span-2' : undefined}>
                    <ProjectPhotoButton
                      index={group.start + photoIndex}
                      alt={image.alt}
                      zoomPrefix={zoomPrefix}
                      className="overflow-hidden bg-surface-2"
                    >
                      <div className="relative aspect-[4/3]">
                        <Photo
                          image={image}
                          sizes="(min-width: 768px) 40vw, 92vw"
                          priority={priority && group.start + photoIndex === 0}
                        />
                      </div>
                    </ProjectPhotoButton>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {inspection ? (
        <div className="mt-10">
          <h3 className="eyebrow text-muted-foreground">{labels.inspection}</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-3">
            {inspection.images.map((image, photoIndex) => (
              <li key={image.src}>
                <ProjectPhotoButton
                  index={inspection.start + photoIndex}
                  alt={image.alt}
                  zoomPrefix={zoomPrefix}
                  className="overflow-hidden bg-surface-2"
                >
                  <div className="relative aspect-[4/3]">
                    <Photo image={image} sizes="(min-width: 640px) 30vw, 92vw" />
                  </div>
                </ProjectPhotoButton>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </ProjectGallery>
  );
}

function ReviewCaseView({ study, locale }: { study: CaseStudy; locale: 'en' | 'es' }) {
  const es = locale === 'es';
  const serviceHref = es ? `/es/${study.serviceSlug}` : servicePath(study.serviceSlug);
  const photos = (study.jobPhotos.length > 0 ? study.jobPhotos : study.examplePhotos.map((item) => item.image)).map(
    (image) => (es ? withSpanishImage(image) : image),
  );
  const usingExamples = study.jobPhotos.length === 0;
  const copy = es
    ? {
        photos: 'Fotografías',
        job: 'El trabajo.',
        kind: 'El tipo de trabajo.',
        example: `Estas son fotografías de proyectos que ya existen. No están marcadas como la casa de ${study.reviewer}.`,
        jobCaption: 'Estas fotografías son del registro de este trabajo.',
      }
    : {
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
          {es ? `Reseña de Google de ${study.reviewer}.` : `Google review by ${study.reviewer}.`}{' '}
          <Link
            href={serviceHref}
            className="tap-link text-foreground underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
          >
            {study.serviceLabel}
          </Link>
        </p>
      </PageHero>

      {study.quote ? (
        <section aria-labelledby="case-quote-heading" className="py-16 md:py-24">
          <div className="gutter mx-auto max-w-[46rem]">
            <p className="eyebrow text-accent-ink">{es ? 'Reseña de Google' : 'Google review'}</p>
            <h2 id="case-quote-heading" className="sr-only">
              {es ? `Reseña de ${study.reviewer}` : `${study.reviewer}'s review`}
            </h2>
            <blockquote className="font-display mt-6 text-3xl leading-snug md:text-4xl">{study.quote}</blockquote>
            <p className="mt-6 text-sm text-muted-foreground">
              {es
                ? `${study.reviewer}. Reseña de Google. 5 estrellas.`
                : `${study.reviewer}. Google review. 5 stars.`}
            </p>
          </div>
        </section>
      ) : null}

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
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] hover:decoration-accent-ink"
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
