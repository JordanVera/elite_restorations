import { SiteLink } from '@/components/site-link';
import { notFound } from 'next/navigation';
import { IconArrowUpRight, IconCheck, IconPhone } from '@/components/icons';

import { CtaBand } from '@/components/cta-band';
import { Faq } from '@/components/faq';
import { JsonLd } from '@/components/json-ld';
import { ImageReveal, Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { bleedPhotoSizes, Photo } from '@/components/photo';
import { spanishCityPath } from '@/lib/city-landing-locales';
import { spanishPathFor } from '@/lib/i18n';
import { editedPhotoSet, usesEditedCityPhotos, type EditedShot } from '@/lib/edited-photos';
import { withSpanishImage } from '@/lib/es/image-text';
import { esGroupNames, esServiceNames } from '@/lib/i18n';
import { katyKitchenPhotos } from '@/lib/katy-kitchen-photos';
import { areaOverviewSlugs, neighborhoodSlugs } from '@/lib/locale-paths';
import { imagesForService, type ServiceGalleryItem } from '@/lib/projects';
import { cityHeroPools, pickFromPool } from '@/lib/topic-photos';
import {
  getArea,
  nearbyAreaLinks,
  relatedServiceLinks,
  type DiscoveryLink,
  type LocalLanding,
} from '@/lib/local-landings';
import { LinkedCopy } from '@/components/linked-copy';
import { CityRestorationLinks, InteriorCluster, interiorClusterId } from '@/components/interior-cluster';
import { tradeCaseStudyNote } from '@/lib/case-study-links';
import { isRestorationService, restorationSentence } from '@/lib/restoration-anchor';
import { postalPlaceLabel, servedPlace } from '@/lib/place-labels';
import {
  riverOaksHeading,
  riverOaksHub,
  riverOaksHubNote,
} from '@/lib/local/river-oaks-seo';
import { absoluteUrl } from '@/lib/seo';
import { getService, servicePath } from '@/lib/services';
import { emergencyHref, site } from '@/lib/site';

const areaOverview = new Set<string>(areaOverviewSlugs);

function overviewHref(areaSlug: string, locale: 'en' | 'es') {
  const slug = `${areaSlug}-tx`;
  const known =
    (neighborhoodSlugs as readonly string[]).includes(slug) || areaOverview.has(slug);
  if (!known) return null;
  return locale === 'es' ? `/es/${slug}` : `/${slug}`;
}

type ShownPhoto = { key: string; image: ServiceGalleryItem['image']; href?: string };

const galleryFallback: Record<string, readonly string[]> = {
  roofing: ['roof-replacement'],
  'insurance-claims': ['water-damage-restoration', 'roofing-emergency-tarp-repair'],
};

function rotate<T>(items: readonly T[], amount: number) {
  if (items.length === 0) return [];
  const start = amount % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

function landingPhotos(serviceSlug: string, heroSrc: string, shift: number) {
  const sources = [serviceSlug, ...(galleryFallback[serviceSlug] ?? [])];
  const seen = new Set<string>();
  const items: ServiceGalleryItem[] = [];
  for (const source of sources) {
    for (const item of imagesForService(source)) {
      if (item.image.placeholder || item.image.src === heroSrc || seen.has(item.image.src)) {
        continue;
      }
      seen.add(item.image.src);
      items.push(item);
    }
  }
  if (items.length === 0) return [];
  const start = shift % items.length;
  return [...items.slice(start), ...items.slice(0, start)].slice(0, 4);
}

export function LocalLandingView({
  landing,
  locale = 'en',
}: {
  landing: LocalLanding;
  locale?: 'en' | 'es';
}) {
  const service = getService(landing.serviceSlug);
  const area = getArea(landing.areaSlug);
  if (!service || !area) notFound();

  const es = locale === 'es';
  const path = landing.path;
  const placeLabel = postalPlaceLabel(area.name, area.slug);
  const hub = landing.areaSlug === 'river-oaks' ? riverOaksHub[es ? 'es' : 'en'] : null;
  const hubNote = es ? riverOaksHubNote.es : riverOaksHubNote.en;
  const serviceHref = es ? `/es/${service.slug}` : servicePath(service.slug);
  const serviceName =
    es && service.slug in esServiceNames
      ? esServiceNames[service.slug as keyof typeof esServiceNames]
      : service.name;
  const groupName = es ? (esGroupNames[service.group] ?? service.group) : service.group;
  const placeHref = overviewHref(landing.areaSlug, locale);
  const companyLine = restorationSentence(
    `${landing.serviceSlug}:${landing.areaSlug}`,
    locale,
    area.name,
    isRestorationService(landing.serviceSlug),
  );
  const nearby = nearbyAreaLinks(landing).map((item) => localizeDiscovery(item, es));
  const related = relatedServiceLinks(landing).map((item) => localizeDiscovery(item, es));
  const clusterId = interiorClusterId(landing.serviceSlug, landing.areaSlug);
  const useEdited = es || usesEditedCityPhotos(landing.areaSlug);
  const edited = useEdited ? editedPhotoSet(service.slug) : null;
  const galleryPool =
    cityHeroPools[service.slug] ??
    imagesForService(service.slug).map((item) => item.image);
  const hero =
    edited?.hero.image ??
    pickFromPool(
      galleryPool.length > 0
        ? galleryPool
        : service.image
          ? [service.image]
          : [],
      landing.photoShift,
      service.image,
    ) ??
    service.image;
  const katyKitchen =
    landing.serviceSlug === 'kitchen-remodeling' && landing.areaSlug === 'katy';
  const photos: ShownPhoto[] = katyKitchen
    ? katyKitchenPhotos.map((item) => ({
        key: item.en.src,
        image: es ? item.es : item.en,
      }))
    : edited
      ? edited.gallery.map((item: EditedShot) => ({
          key: item.image.src,
          image: item.image,
          href: item.href
            ? es
              ? (spanishPathFor(item.href) ?? item.href)
              : item.href
            : undefined,
        }))
      : landingPhotos(service.slug, hero?.src ?? '', landing.photoShift).map((item) => ({
          key: item.image.src,
          image: item.image,
          href: es ? `/es/projects/${item.project.slug}` : `/projects/${item.project.slug}`,
        }));
  const estimateHref = es
    ? service.emergency
      ? '/es/emergency'
      : `/es/contact?service=${encodeURIComponent(service.slug)}`
    : service.emergency
      ? emergencyHref
      : `/contact?service=${encodeURIComponent(service.slug)}`;
  const layout = landing.layout;
  const facts = rotate(landing.facts, layout);
  const scopeHeading =
    landing.scopeHeading ??
    (es
      ? [
          `Qué cambia en ${area.name}.`,
          `${serviceName} para una casa en ${area.name}.`,
          `La casa en ${area.name}, y después el trabajo.`,
          `${area.name}: la dirección, no el nombre.`,
        ]
      : [
          `What changes in ${area.name}.`,
          `${service.name} for a house in ${area.name}.`,
          `Houses in ${area.name}, then the job.`,
          `${area.name}: the address, not the city name.`,
        ])[layout];
  const notesHeading =
    landing.notesHeading ??
    (es
      ? [
          `Qué vemos en ${area.name}.`,
          `Revisado en la casa de ${area.name}.`,
          `Antes de pedir algo en ${area.name}.`,
          `Lo que el lote cambia en ${area.name}.`,
        ]
      : [
          `What we look at in ${area.name}.`,
          `Checked at the house in ${area.name}.`,
          `Before anything is ordered in ${area.name}.`,
          `What the lot changes in ${area.name}.`,
        ])[layout];
  const factHeading = (es
    ? [
        `Dónde queda ${area.name}.`,
        `Condado, clima y el camino.`,
        `El mapa alrededor de ${area.name}.`,
        `De la oficina de Houston a ${area.name}.`,
      ]
    : [
        `Where ${area.name} sits.`,
        `County, weather, and the drive.`,
        `The map around ${area.name}.`,
        `From the Houston office to ${area.name}.`,
      ])[layout];
  const splitAt = Math.max(3, Math.min(5, Math.ceil(landing.paragraphs.length / 2)));
  const leadParagraphs = layout === 2 ? landing.paragraphs.slice(0, splitAt) : landing.paragraphs;
  const restParagraphs = layout === 2 ? landing.paragraphs.slice(splitAt) : [];
  const story = landing.projectStory;
  const faqs = [...landing.faqs, ...landing.localFaqs];
  const tradeCase = tradeCaseStudyNote(landing.serviceSlug, area.name, es ? 'es' : 'en');

  return (
    <>
      <PageHero
        eyebrow={groupName}
        title={
          hub
            ? riverOaksHeading(landing.title, es ? 'es' : 'en')
            : !es && landing.areaSlug === 'memorial' && landing.serviceSlug === 'kitchen-remodeling'
              ? ['Memorial kitchen renovation', 'and cabinet replacement']
              : landing.heroTitle
                ? landing.heroTitle
                : es
                  ? [serviceName, `en ${placeLabel}`]
                  : [service.name, `in ${placeLabel}`]
        }
        lede={landing.lede}
        crumbs={
          hub
            ? [
                { name: es ? 'Servicios' : 'Services', path: es ? '/es/services' : '/services' },
                { name: hub.label, path: hub.href },
                {
                  name: es ? `${serviceName} en River Oaks` : `${service.name} in River Oaks`,
                  path,
                },
              ]
            : [
                { name: es ? 'Servicios' : 'Services', path: es ? '/es/services' : '/services' },
                { name: serviceName, path: serviceHref },
                { name: area.name, path },
              ]
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <SiteLink
            href={serviceHref}
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            {es ? `Página de ${serviceName.toLowerCase()}` : `Full ${service.name.toLowerCase()} page`}
            <IconArrowUpRight className="size-4" />
          </SiteLink>
          {placeHref ? (
            <SiteLink
              href={hub?.href ?? placeHref}
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
            >
              {hub?.label ?? area.name}
              <IconArrowUpRight className="size-4" />
            </SiteLink>
          ) : null}
          <SiteLink
            href={estimateHref}
            className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            {es
              ? service.emergency
                ? 'Pedir ayuda'
                : 'Solicite un presupuesto'
              : service.emergency
                ? 'Request help'
                : 'Request an estimate'}
            <IconArrowUpRight className="size-4" />
          </SiteLink>
          {landing.areaSlug === 'katy' && landing.serviceSlug === 'patios-decks' && (
            <SiteLink
              href={es ? '/es/projects/katy-composite-deck' : '/projects/katy-composite-deck'}
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
            >
              {es ? 'Deck de composite en Katy' : 'Composite deck in Katy'}
              <IconArrowUpRight className="size-4" />
            </SiteLink>
          )}
          {landing.areaSlug === 'katy' && landing.serviceSlug === 'bathroom-remodeling' && (
            <SiteLink
              href={es ? '/es/projects/katy-marble-bathroom' : '/projects/katy-marble-bathroom'}
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
            >
              {es ? 'Baño con aspecto de mármol en Katy' : 'Marble-look bathroom in Katy'}
              <IconArrowUpRight className="size-4" />
            </SiteLink>
          )}
        </div>
        {service.emergency && (
          <Reveal delay={0.2} className="mt-8">
            <a
              href={site.phone.href}
              className="group inline-flex max-w-full flex-wrap items-center gap-4 border border-accent-ink px-5 py-4 transition-colors hover:bg-accent hover:text-white"
            >
              <IconPhone className="size-4 shrink-0 text-accent-ink group-hover:text-white" />
              <span className="min-w-0 text-[0.75rem] font-medium uppercase tracking-[0.16em] md:text-[0.72rem] md:tracking-[0.2em]">
                {es
                  ? `¿Sigue entrando agua? Llame al ${site.phone.display}`
                  : `Active leak or storm damage? Call ${site.phone.display}`}
              </span>
            </a>
          </Reveal>
        )}
      </PageHero>

      {hero && (
        <div className="gutter mx-auto max-w-[120rem] pt-8 md:pt-12">
          <ImageReveal
            immediate
            className="relative aspect-[4/5] w-full sm:aspect-[16/10] md:aspect-[21/9]"
          >
            <Photo
              image={es ? withSpanishImage(hero) : hero}
              sizes={bleedPhotoSizes}
              priority
              quality={60}
            />
          </ImageReveal>
        </div>
      )}

      {layout === 1 && (
        <FactBand id="local-facts-heading" heading={factHeading} facts={facts} />
      )}

      <section aria-labelledby="local-scope-heading" className="py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[120rem] gap-14 lg:grid-cols-12 lg:gap-20">
          <div className={layout === 1 ? 'lg:col-span-10' : 'lg:col-span-7'}>
            <Reveal>
              <p className="eyebrow text-accent-ink">{area.name}</p>
              <h2 id="local-scope-heading" className="font-display t-lg mt-4 max-w-[16ch]">
                {scopeHeading}
              </h2>
            </Reveal>
            <div className="mt-6 space-y-7">
              {leadParagraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.06}>
                  <p
                    className={
                      index === 0
                        ? 'font-display text-3xl leading-snug md:text-4xl'
                        : 'measure text-lg leading-relaxed text-muted-foreground'
                    }
                  >
                    <LinkedCopy text={paragraph} />
                  </p>
                </Reveal>
              ))}
              {tradeCase ? (
                <p className="measure text-lg leading-relaxed text-muted-foreground">
                  <LinkedCopy text={tradeCase} />
                </p>
              ) : null}
            </div>
            <p className="measure mt-7 text-lg leading-relaxed text-muted-foreground">
              {companyLine.before}
              <SiteLink
                href={companyLine.href}
                className="underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {companyLine.label}
              </SiteLink>
              {companyLine.after}
            </p>
            {hub ? (
              <p className="measure mt-7 text-lg leading-relaxed text-muted-foreground">
                {hubNote.before}
                <SiteLink
                  href={hub.href}
                  className="underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                >
                  {hub.label}
                </SiteLink>
                {hubNote.after}
              </p>
            ) : null}
            {landing.serviceSlug === 'water-damage-restoration' ? (
              <CityRestorationLinks areaName={area.name} locale={es ? 'es' : 'en'} />
            ) : null}
          </div>
          {layout !== 1 && (
          <Reveal className="lg:col-span-5" delay={0.12}>
            {layout === 3 ? (
              <>
                <p className="eyebrow text-accent-ink">{es ? 'El lugar' : 'The place'}</p>
                <h2 className="font-display mt-4 text-3xl leading-snug">{factHeading}</h2>
                <FactList facts={facts} />
              </>
            ) : (
            <>
            <p className="eyebrow text-accent-ink">{es ? 'Qué incluye' : 'What is included'}</p>
            <ul className="mt-6 border-t border-border">
              {(es ? (landing.bullets ?? []) : service.includes).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-border py-4"
                >
                  <IconCheck className="mt-1 size-4 shrink-0 text-accent-ink" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            {!es && service.links && service.links.length > 0 && (
              <ul className="mt-8 space-y-3">
                {service.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink
                      href={link.href}
                      className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
                    >
                      {link.label}
                      <IconArrowUpRight className="size-4" />
                    </SiteLink>
                  </li>
                ))}
              </ul>
            )}
            {!es && landing.costGuide &&
              !(service.links ?? []).some((link) => link.href === landing.costGuide?.href) && (
                <ul className="mt-8 space-y-3">
                  <li>
                    <SiteLink
                      href={landing.costGuide.href}
                      className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
                    >
                      {landing.costGuide.label}
                      <IconArrowUpRight className="size-4" />
                    </SiteLink>
                  </li>
                </ul>
              )}
            </>
            )}
          </Reveal>
          )}
        </div>
      </section>

      {layout === 2 && restParagraphs.length > 0 && (
        <FactBand id="local-facts-mid-heading" heading={factHeading} facts={facts} />
      )}

      {restParagraphs.length > 0 && (
        <section aria-labelledby="local-rest-heading" className="pb-20 md:pb-28">
          <div className="gutter mx-auto max-w-[120rem] lg:max-w-[70rem]">
            <h2 id="local-rest-heading" className="font-display text-3xl leading-snug md:text-4xl">
              {es ? `El resto de la visita en ${area.name}.` : `The rest of the visit in ${area.name}.`}
            </h2>
            <div className="mt-6 space-y-7">
              {restParagraphs.map((paragraph) => (
                <p key={paragraph} className="measure text-lg leading-relaxed text-muted-foreground">
                  <LinkedCopy text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {layout === 0 && (
        <FactBand id="local-facts-heading" heading={factHeading} facts={facts} />
      )}

      <section
        aria-labelledby="local-notes-heading"
        className="border-y border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">
              {es
                ? layout === 1
                  ? 'En la dirección'
                  : layout === 3
                    ? 'Antes del pedido'
                    : 'En la visita'
                : layout === 1
                  ? 'At the address'
                  : layout === 3
                    ? 'Before the order'
                    : 'On the visit'}
            </p>
            <h2 id="local-notes-heading" className="font-display t-lg mt-4 max-w-[18ch]">
              {notesHeading}
            </h2>
          </Reveal>
          <ul
            className={
              layout === 1
                ? 'mt-12 grid gap-10'
                : layout === 2
                  ? 'mt-12 grid gap-8 md:grid-cols-2'
                  : 'mt-12 grid gap-8 md:grid-cols-3'
            }
          >
            {landing.notes.map((note, index) => (
              <li key={note.title} className="border-t border-border pt-5">
                <p className="eyebrow text-accent-ink">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="font-display mt-3 text-2xl leading-snug">{note.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {photos.length > 0 && (
        <section aria-labelledby="local-photos-heading" className="py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <Reveal>
              <p className="eyebrow text-accent-ink">{es ? 'Fotografías' : 'Project photographs'}</p>
              <h2 id="local-photos-heading" className="font-display t-lg mt-4">
                {es ? 'El tipo de trabajo.' : 'The kind of work.'}
              </h2>
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                {katyKitchen
                  ? es
                    ? 'Fotos de una remodelación de cocina en Katy, TX.'
                    : 'Photos from a kitchen remodel in Katy, TX.'
                  : es
                    ? `Fotos de trabajos terminados de ${serviceName.toLowerCase()} en el área de Houston.`
                    : `Photos from our past ${service.name.toLowerCase()} projects around Houston.`}
              </p>
              <p className="font-display mt-8 text-3xl leading-snug">{serviceName}</p>
            </Reveal>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {photos.map((item) => {
                const frame = katyKitchen ? (
                  <ImageReveal>
                    <Photo
                      intrinsic
                      image={item.image}
                      sizes="(min-width: 640px) 46vw, 92vw"
                    />
                  </ImageReveal>
                ) : (
                  <ImageReveal className="relative aspect-[4/3]">
                    <Photo
                      image={es ? withSpanishImage(item.image) : item.image}
                      sizes="(min-width: 640px) 46vw, 92vw"
                      className="transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.02]"
                    />
                  </ImageReveal>
                );
                return (
                  <li key={item.key}>
                    {item.href ? (
                      <SiteLink href={item.href} className="group block">
                        {frame}
                      </SiteLink>
                    ) : (
                      <div className="group block">{frame}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {clusterId ? <InteriorCluster id={clusterId} locale={locale} /> : null}

      {story && (
        <section
          aria-labelledby="recent-project-heading"
          className="border-t border-border py-20 md:py-28"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <Reveal>
              <p className="eyebrow text-accent-ink">{es ? 'Proyecto reciente' : 'Recent project'}</p>
              <h2 id="recent-project-heading" className="font-display t-lg mt-4 max-w-[18ch]">
                {story.heading}
              </h2>
            </Reveal>
            <div className="mt-6 max-w-3xl space-y-6">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {story.images.map((image) => (
                <li key={image.src}>
                  <SiteLink href={story.projectHref} className="group block">
                    <ImageReveal className="relative aspect-[4/3]">
                      <Photo
                        image={es ? withSpanishImage(image) : image}
                        sizes="(min-width: 640px) 46vw, 92vw"
                        className="transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.02]"
                      />
                    </ImageReveal>
                  </SiteLink>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {story.links.map((item) => (
                <li key={item.href}>
                  <SiteLink
                    href={item.href}
                    className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section
          aria-labelledby="local-faq-heading"
          className="border-t border-border py-20 md:py-28"
        >
          <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-accent-ink">{es ? 'Preguntas' : 'Questions'}</p>
              <h2 id="local-faq-heading" className="font-display t-lg mt-4">
                {es
                  ? layout === 1
                    ? `Preguntas sobre ${area.name}.`
                    : layout === 2
                      ? `Antes de la visita en ${area.name}.`
                      : layout === 3
                        ? `Preguntas de ${area.name}.`
                        : `En ${area.name}.`
                  : layout === 1
                    ? `Questions about ${area.name}.`
                    : layout === 2
                      ? `Before the visit in ${area.name}.`
                      : layout === 3
                        ? `${area.name} questions.`
                        : `In ${area.name}.`}
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Faq items={faqs} inLanguage={es ? 'es-US' : 'en-US'} />
            </div>
          </div>
        </section>
      )}

      <LinkRow
        id="city-services-heading"
        heading={es ? `También en ${area.name}` : `Also in ${area.name}`}
        links={landing.cityServiceLinks}
      />
      <LinkRow
        id="service-hubs-heading"
        heading={es ? 'Páginas de servicio' : 'Service pages'}
        links={landing.guideLinks}
      />

      {related.length > 0 && (
        <section
          aria-labelledby="local-related-heading"
          className="border-t border-border py-16 md:py-20"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="local-related-heading" className="eyebrow text-muted-foreground">
              {es ? 'Servicios relacionados' : 'Related services'}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              {related.map((item) => (
                <li key={item.href}>
                  <SiteLink
                    href={item.href}
                    className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section
          aria-labelledby="nearby-heading"
          className="border-t border-border py-16 md:py-20"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="nearby-heading" className="eyebrow text-muted-foreground">
              {es ? 'Zonas cercanas' : 'Nearby areas'}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              {nearby.map((item) => (
                <li key={item.href}>
                  <SiteLink
                    href={item.href}
                    className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title={
          es
            ? service.emergency
              ? `¿Necesita ${serviceName.toLowerCase()} en ${area.name}?`
              : `${serviceName} en ${area.name}`
            : service.emergency
              ? `Need ${service.name.toLowerCase()} in ${area.name}?`
              : `${service.name} in ${area.name}`
        }
        body={
          es
            ? service.emergency
              ? `Llame al ${site.phone.display} si sigue entrando agua. Este trabajo en ${area.name} se agenda desde nuestra oficina en el oeste de Houston.`
              : `Llame al ${site.phone.display} para hablar de ${serviceName.toLowerCase()} en ${area.name}. El alcance sale de la visita. Atendemos de lunes a sábado, de 8 AM a 6 PM.`
            : service.emergency
              ? `Call ${site.phone.display} if water is coming in. We schedule this work in ${area.name} from ${hub ? 'our office in west Houston' : 'our Houston office'}.`
              : `Call ${site.phone.display} to talk through ${service.name.toLowerCase()} in ${area.name}. The scope comes from a visit, not from the city name.`
        }
        service={es ? undefined : service.slug}
        emergency={service.emergency}
        href={es ? estimateHref : undefined}
        buttonLabel={
          es ? (service.emergency ? 'Pedir ayuda' : 'Solicite un presupuesto') : undefined
        }
        textLabel={es ? 'Envíanos un texto' : undefined}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: hub
            ? landing.title
            : !es && landing.areaSlug === 'memorial' && landing.serviceSlug === 'kitchen-remodeling'
              ? 'Memorial kitchen renovation and cabinet replacement'
              : landing.heroTitle
                ? landing.heroTitle.join(' ')
                : es
                  ? `${serviceName} en ${placeLabel}`
                  : `${service.name} in ${placeLabel}`,
          serviceType: es ? serviceName : service.name,
          description: landing.description,
          url: absoluteUrl(path),
          inLanguage: es ? 'es-US' : 'en-US',
          ...(hero ? { image: absoluteUrl(hero.src) } : {}),
          areaServed: servedPlace(area.name, area.slug),
          provider: { '@id': `${site.url}/#business` },
        }}
      />
    </>
  );
}

function LinkRow({
  id,
  heading,
  links,
}: {
  id: string;
  heading: string;
  links: readonly { href: string; label: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section aria-labelledby={id} className="border-t border-border py-16 md:py-20">
      <div className="gutter mx-auto max-w-[120rem]">
        <h2 id={id} className="eyebrow text-muted-foreground">
          {heading}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((item) => (
            <li key={item.href}>
              <SiteLink
                href={item.href}
                className="tap-link text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {item.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function localizeDiscovery(link: DiscoveryLink, es: boolean): DiscoveryLink {
  if (!es) return link;
  const name =
    link.serviceSlug in esServiceNames
      ? esServiceNames[link.serviceSlug as keyof typeof esServiceNames]
      : link.label;
  return {
    ...link,
    href: spanishCityPath(link.href) ?? link.href,
    label: `${name} en ${link.areaName}`,
  };
}

function FactList({ facts }: { facts: readonly { label: string; value: string }[] }) {
  return (
    <dl className="mt-6 border-t border-border">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="grid gap-1 border-b border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
        >
          <dt className="eyebrow text-accent-ink">{fact.label}</dt>
          <dd className="text-sm leading-relaxed">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FactBand({
  id,
  heading,
  facts,
}: {
  id: string;
  heading: string;
  facts: readonly { label: string; value: string }[];
}) {
  return (
    <section aria-labelledby={id} className="border-y border-border bg-surface py-16 md:py-20">
      <div className="gutter mx-auto grid max-w-[120rem] gap-10 lg:grid-cols-12">
        <h2 id={id} className="font-display text-3xl leading-snug md:text-4xl lg:col-span-4">
          {heading}
        </h2>
        <div className="lg:col-span-8">
          <FactList facts={facts} />
        </div>
      </div>
    </section>
  );
}
