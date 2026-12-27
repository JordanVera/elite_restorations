import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconArrowRight, IconArrowUpRight, IconCheck, IconPhone } from '@/components/icons';

import { AreaPageView } from '@/components/area-page';
import { AreasWeServe } from '@/components/areas-we-serve';
import { ArticleView } from '@/components/article-view';
import { CtaBand } from '@/components/cta-band';
import { CaseStudyView } from '@/components/case-study';
import { CostGuideView } from '@/components/cost-guide';
import { ServiceReviews } from '@/components/service-reviews';
import { LocalLandingView } from '@/components/local-landing';
import { Faq } from '@/components/faq';
import { InteriorCluster, interiorClusterId } from '@/components/interior-cluster';
import { HoustonFactors, ServiceGuide } from '@/components/service-depth-sections';
import { InsuranceClaimHelp } from '@/components/insurance-claim-help';
import { PropertyScopeNote } from '@/components/property-scope-note';
import { WaterCauseSections } from '@/components/water-cause-sections';
import { LinkedCopy } from '@/components/linked-copy';
import { ProseSections } from '@/components/prose-sections';
import { JsonLd } from '@/components/json-ld';
import { ImageReveal, Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { PageLeadPhoto } from '@/components/page-lead-photo';
import { bleedPhotoSizes, galleryPhotoSizes, Photo } from '@/components/photo';
import { areaPages, getAreaPage } from '@/lib/area-pages';
import { articlePath, articles, getArticle } from '@/lib/articles';
import { permitPaths, permitServiceSlugSet } from '@/lib/permit-handling';
import { readingForService } from '@/lib/related-reading';
import { getNeighborhood, neighborhoods } from '@/lib/neighborhoods';
import { caseStudies, getCaseStudy } from '@/lib/case-studies';
import { costGuides, getCostGuide } from '@/lib/cost-guides';
import { editedPhotoSet, usesEditedCityPhotos } from '@/lib/edited-photos';
import { spanishCityPath } from '@/lib/city-landing-locales';
import { getLocalLanding, localLandings } from '@/lib/local-landings';
import { processSteps } from '@/lib/process';
import { imagesForService, storyItemsForService } from '@/lib/projects';
import { getServiceDepth } from '@/lib/service-depth';
import { compareServiceOrder } from '@/lib/service-nav';
import { cityHeroPools, hailStormLead, pickFromPool } from '@/lib/topic-photos';
import { claimHelpFaqs } from '@/lib/claim-help';
import { spanishPathFor } from '@/lib/i18n';
import { NeighborhoodPageView } from '@/components/neighborhood-page';
import { approvedV2PageMeta } from '@/lib/approved-v2-meta';
import { languageAlternates, pageMetadata, servicePageTitle } from '@/lib/seo';
import { servicePageJsonLd } from '@/lib/service-schema';
import {
  getService,
  servicePath,
  services,
  type Service,
} from '@/lib/services';
import { emergencyHref, site } from '@/lib/site';

type Params = { slug: string };

export const dynamicParams = false;

const galleryShift: Record<string, number> = {
  'tile-flooring': 3,
  'vinyl-flooring': 6,
  'laminate-flooring': 9,
};

/** In-progress Cypress floor photos. Kept on the project page and on non-flooring services. */
const hiddenOnFlooringPages = new Set([
  '/images/projects/cypress/01-before-floors-torn-out.jpg',
  '/images/projects/cypress/02-during-room-prepped.jpg',
  '/images/projects/cypress/03-during-self-leveler.jpg',
]);

function photographsFor(service: Service) {
  const all = imagesForService(service.slug);
  const count = all.length;
  const shift = count === 0 ? 0 : (galleryShift[service.slug] ?? 0) % count;
  const rotated =
    shift === 0 ? all : [...all.slice(shift), ...all.slice(0, shift)];
  const heroSrc = service.image?.src;
  const rest = rotated.filter((item) => item.image.src !== heroSrc);
  const localPhoto = rest[0];
  const used = new Set(
    [heroSrc, localPhoto?.image.src].filter((src): src is string => Boolean(src)),
  );
  const masonry = rest.filter((item) => !used.has(item.image.src)).slice(0, 6);
  const shown = new Set(masonry.map((item) => item.image.src));
  const stories = storyItemsForService(service.slug).filter((item) => {
    if (shown.has(item.image.src) || used.has(item.image.src)) return false;
    return !(service.group === 'Floors' && hiddenOnFlooringPages.has(item.image.src));
  });
  return { localPhoto, masonry: [...masonry, ...stories] };
}

export function generateStaticParams(): Params[] {
  return [
    ...services.map((s) => ({ slug: s.slug })),
    ...articles.map((article) => ({ slug: article.slug })),
    ...localLandings.map((page) => ({ slug: page.slug })),
    ...areaPages.map((page) => ({ slug: page.slug })),
    ...neighborhoods.map((page) => ({ slug: page.slug })),
    ...costGuides.map((guide) => ({ slug: guide.slug })),
    ...caseStudies.map((study) => ({ slug: study.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const landing = getLocalLanding(slug);
  if (landing) {
    const service = getService(landing.serviceSlug);
    const pool =
      cityHeroPools[landing.serviceSlug] ??
      (service?.image ? [service.image] : []);
    const hero = usesEditedCityPhotos(landing.areaSlug)
      ? editedPhotoSet(landing.serviceSlug).hero.image
      : pickFromPool(pool, landing.photoShift, service?.image);
    const esPath = spanishCityPath(landing.path);
    const approved = approvedV2PageMeta(landing.path);
    return pageMetadata({
      title: approved?.title ?? landing.title,
      description: approved?.description ?? landing.description,
      path: landing.path,
      image: hero?.src ?? service?.image?.src,
      languages: esPath ? languageAlternates(landing.path, esPath) : undefined,
      absoluteTitle: Boolean(approved),
    });
  }
  const area = getAreaPage(slug);
  if (area) {
    const esPath = spanishPathFor(area.path);
    return pageMetadata({
      title: area.title,
      description: area.description,
      path: area.path,
      languages: esPath ? languageAlternates(area.path, esPath) : undefined,
    });
  }
  const neighborhood = getNeighborhood(slug);
  if (neighborhood) {
    const esPath = spanishPathFor(neighborhood.path);
    return pageMetadata({
      title: neighborhood.title,
      description: neighborhood.description,
      path: neighborhood.path,
      languages: esPath ? languageAlternates(neighborhood.path, esPath) : undefined,
    });
  }
  const guide = getCostGuide(slug);
  if (guide) {
    const service = getService(guide.serviceSlug);
    const esPath = spanishPathFor(guide.path);
    return pageMetadata({
      title: guide.title,
      description: guide.description,
      path: guide.path,
      image: service?.image?.src,
      languages: esPath ? languageAlternates(guide.path, esPath) : undefined,
    });
  }
  const study = getCaseStudy(slug);
  if (study) {
    const esPath = spanishPathFor(study.path);
    return pageMetadata({
      title: study.metaTitle,
      description: study.description,
      path: study.path,
      image: study.jobPhotos[0]?.src ?? study.examplePhotos[0]?.image.src,
      languages: esPath ? languageAlternates(study.path, esPath) : undefined,
    });
  }
  const article = getArticle(slug);
  if (article) {
    const path = articlePath(article.slug);
    const esPath = spanishPathFor(path);
    return pageMetadata({
      title: article.metaTitle,
      description: article.description,
      path,
      image: article.image,
      imageAlt: article.imageAlt,
      languages: esPath ? languageAlternates(path, esPath) : undefined,
    });
  }
  const service = getService(slug);
  if (!service) return {};
  const path = servicePath(service.slug);
  const esPath = spanishPathFor(path);
  return pageMetadata({
    title: servicePageTitle(service),
    description: service.metaDescription,
    path,
    image: service.image?.src,
    languages: esPath ? languageAlternates(path, esPath) : undefined,
  });
}

const claimHelpSlugs = new Set([
  'water-damage-restoration',
  'roofing',
  'roofing-emergency-tarp-repair',
  'commercial-storm-restoration',
  'hail-damage-roof-repair',
]);

const propertyScopeSlugs = new Set([
  'water-damage-restoration',
  'roofing',
  'roofing-emergency-tarp-repair',
  'hail-damage-roof-repair',
]);

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const landing = getLocalLanding(slug);
  if (landing) return <LocalLandingView landing={landing} />;

  const area = getAreaPage(slug);
  if (area) return <AreaPageView page={area} />;

  const neighborhood = getNeighborhood(slug);
  if (neighborhood) {
    return (
      <NeighborhoodPageView
        page={neighborhood}
        others={neighborhoods.filter((item) => item.slug !== neighborhood.slug)}
        locale="en"
      />
    );
  }

  const article = getArticle(slug);
  if (article) return <ArticleView article={article} />;

  const guide = getCostGuide(slug);
  if (guide) return <CostGuideView guide={guide} />;

  const study = getCaseStudy(slug);
  if (study) return <CaseStudyView study={study} />;

  const service = getService(slug);
  if (!service) notFound();

  const depth = getServiceDepth(service.slug);
  const intro = depth ? [...service.intro, ...depth.moreIntro] : service.intro;
  const localBody = depth ? [...service.local.body, ...depth.moreLocal] : service.local.body;
  const steps =
    service.process ??
    service.guide.process ??
    processSteps.map((step) => ({
      title: step.title,
      body: `${step.lead} ${step.body}`,
    }));
  const seenQuestions = new Set<string>();
  const clusterId = interiorClusterId(service.slug);
  const faqs = [
    ...service.faqs,
    ...service.guide.faqs,
    ...(depth?.faqs ?? []),
    ...(claimHelpSlugs.has(service.slug) ? claimHelpFaqs('en') : []),
  ].filter((item) => {
    if (seenQuestions.has(item.q)) return false;
    seenQuestions.add(item.q);
    return true;
  });
  const costLinks = (service.links ?? []).filter((link) => link.href.includes('cost'));
  const related = service.related
    .map((s) => getService(s))
    .filter((s): s is Service => !!s)
    .sort((a, b) => compareServiceOrder(a.slug, b.slug));
  const reading = readingForService(service.slug);
  const { localPhoto, masonry } = photographsFor(service);
  const path = servicePath(service.slug);

  return (
    <>
      <PageHero
        eyebrow={service.group}
        // "Houston {service}" stays distinct from the city-page H1, "{service} in {city}, TX".
        title={
          service.slug === 'laminate-flooring'
            ? ['Houston Laminate Flooring']
            : service.slug === 'painting-drywall-repair'
              ? ['Houston Drywall Repair & Painting']
              : service.slug === 'roofing'
                ? ['Houston Roofing & Storm Damage Repair']
                : ['Houston', service.name]
        }
        lede={service.tagline}
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: service.name, path },
        ]}
      >
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
          {service.emergency
            ? `Family-owned in Houston since ${site.founded}. If water is still coming in, call ${site.phone.display}.`
            : `Family-owned in Houston since ${site.founded}. Call ${site.phone.display} to schedule an estimate.`}
        </p>
        {service.emergency && (
          <Reveal
            delay={0.5}
            className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5"
          >
            <a
              href={site.phone.href}
              className="group inline-flex max-w-full flex-wrap items-center gap-4 border border-accent-ink px-5 py-4 transition-colors hover:bg-accent hover:text-white"
            >
              <IconPhone className="size-4 shrink-0 text-accent-ink group-hover:text-white" />
              <span className="min-w-0 text-[0.75rem] font-medium uppercase tracking-[0.16em] md:text-[0.72rem] md:tracking-[0.2em]">
                Active leak or storm damage? Call {site.phone.display}
              </span>
            </a>
            <Link
              href={emergencyHref}
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
            >
              Request help online
              <IconArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/insurance-log"
              className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
            >
              Insurance photo log
              <IconArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        )}
      </PageHero>

      {service.slug === 'hail-damage-roof-repair' ? (
        <PageLeadPhoto image={hailStormLead.image} caption={hailStormLead.caption} />
      ) : null}

      {propertyScopeSlugs.has(service.slug) ? <PropertyScopeNote /> : null}
      {claimHelpSlugs.has(service.slug) ? <InsuranceClaimHelp /> : null}
      {service.slug === 'water-damage-restoration' ? <WaterCauseSections /> : null}

      {service.image && (
        <div className="gutter mx-auto max-w-[120rem] pt-8 md:pt-12">
          <ImageReveal
            immediate
            className="relative aspect-[4/5] w-full sm:aspect-[16/10] md:aspect-[21/9]"
          >
            <Photo
              image={service.image}
              sizes={bleedPhotoSizes}
              priority
            />
          </ImageReveal>
        </div>
      )}

      <section aria-labelledby="scope-heading" className="py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[120rem] gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-accent-ink">The work</p>
              <h2
                id="scope-heading"
                className={
                  service.slug === 'water-damage-restoration' ||
                  service.slug === 'roofing' ||
                  service.slug === 'painting-drywall-repair'
                    ? 'font-display t-lg mt-4 max-w-[18ch]'
                    : 'sr-only'
                }
              >
                {service.slug === 'water-damage-restoration'
                  ? 'Emergency water extraction and structural dry-out'
                  : service.slug === 'roofing'
                    ? 'Houston roof replacement and storm damage repair'
                    : service.slug === 'painting-drywall-repair'
                      ? 'Houston drywall repair and interior painting'
                      : `About ${service.name}`}
              </h2>
            </Reveal>
            <div className="mt-6 space-y-7">
              {intro.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p
                    className={
                      i === 0
                        ? 'font-display text-3xl leading-snug md:text-4xl'
                        : 'measure text-lg leading-relaxed text-muted-foreground'
                    }
                  >
                    <LinkedCopy text={p} />
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="eyebrow text-accent-ink">What is included</p>
            <ul className="mt-6 border-t border-border">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-border py-4"
                >
                  <IconCheck className="mt-1 size-4 shrink-0 text-accent-ink" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            {service.materials && (
              <div className="mt-10">
                <p className="eyebrow text-accent-ink">
                  {service.materials.label}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {service.materials.items.join(' · ')}
                </p>
              </div>
            )}
            {(permitServiceSlugSet.has(service.slug) || (service.links && service.links.length > 0)) && (
              <div className="mt-10">
                <p className="eyebrow text-muted-foreground">Related guides</p>
                <ul className="mt-4 space-y-3">
                  {[
                    ...(permitServiceSlugSet.has(service.slug)
                      ? [{ href: permitPaths.en, label: 'Houston permit handling' }]
                      : []),
                    ...(service.links ?? []),
                    ...(service.slug === 'commercial-storm-restoration'
                      ? [{ href: '/projects/little-woodrows-katy-freeway', label: "Little Woodrow's flooring and tile" }]
                      : []),
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="tap-link items-center gap-2 text-sm underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
                      >
                        {link.label}
                        <IconArrowUpRight className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="houston-heading"
        className="border-y border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto grid max-w-[120rem] items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {localPhoto && (
            <ImageReveal className="relative aspect-[16/10] lg:col-span-5 lg:mt-16 lg:aspect-[4/5]">
              <Photo
                image={localPhoto.image}
                sizes="(min-width: 1024px) 38vw, 92vw"
              />
            </ImageReveal>
          )}
          <div className={localPhoto ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <Reveal>
              <p className="eyebrow text-accent-ink">Built for Houston</p>
              <h2
                id="houston-heading"
                className="font-display t-lg mt-4 max-w-[16ch]"
              >
                {service.local.heading}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-6">
              {localBody.map((paragraph) => (
                <p
                  key={paragraph}
                  className="measure text-lg leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-12 grid gap-8 sm:grid-cols-3">
              {service.local.conditions.map((condition, i) => (
                <li
                  key={condition.title}
                  className="border-t border-border pt-5"
                >
                  <p className="eyebrow text-accent-ink">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display mt-3 text-2xl leading-snug">
                    {condition.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {condition.body}
                  </p>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-12 text-muted-foreground">In and around</p>
            <p className="mt-3 max-w-[48ch] text-lg leading-relaxed">
              {service.local.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {depth ? <HoustonFactors depth={depth} /> : null}

      <section
        aria-labelledby="steps-heading"
        className="border-b border-border py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-accent-ink">How it goes</p>
            <h2
              id="steps-heading"
              className="font-display t-lg mt-4 max-w-[16ch]"
            >
              What to expect, step by step.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Reveal
                  delay={(i % 3) * 0.08}
                  className="border-t border-border pt-6"
                >
                  <span className="font-display text-5xl text-accent-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display mt-4 text-3xl">{step.title}</h3>
                  <p className="mt-3 max-w-[42ch] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {depth ? <ServiceGuide depth={depth} costLinks={costLinks} /> : null}
      <ProseSections sections={service.guide.sections} />

      {masonry.length > 0 && (
        <section aria-labelledby="projects-heading" className="py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <p className="eyebrow text-accent-ink">Related work</p>
                <h2 id="projects-heading" className="font-display t-lg mt-4">
                  Seen in the field.
                </h2>
              </Reveal>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.2em]"
              >
                All projects
                <IconArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="mt-12 gap-x-6 sm:columns-2 xl:columns-3">
              {masonry.map((item, i) => (
                <li key={item.image.src} className="mb-8 break-inside-avoid">
                  <Link
                    href={`/projects/${item.project.slug}`}
                    className="group block"
                  >
                    <ImageReveal delay={(i % 3) * 0.08}>
                      <Photo
                        image={item.image}
                        intrinsic
                        sizes={galleryPhotoSizes}
                        className="transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.02]"
                      />
                    </ImageReveal>
                    <p className="font-display mt-4 text-2xl leading-snug transition-colors group-hover:text-accent-ink">
                      {item.project.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {clusterId ? <InteriorCluster id={clusterId} /> : null}

      {faqs.length > 0 && (
        <section
          aria-labelledby="faq-heading"
          className="border-t border-border py-20 md:py-28"
        >
          <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-accent-ink">Questions</p>
              <h2 id="faq-heading" className="font-display t-lg mt-4">
                Good to know.
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Faq items={faqs} />
            </div>
          </div>
        </section>
      )}

      {reading.length > 0 && (
        <section
          aria-labelledby="reading-heading"
          className="border-t border-border py-16 md:py-20"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="reading-heading" className="eyebrow text-muted-foreground">
              From the blog
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {reading.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-lg transition-colors hover:text-accent-ink"
                  >
                    {item.label}
                    <IconArrowUpRight className="size-4 text-accent-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="border-t border-border py-16 md:py-20"
        >
          <div className="gutter mx-auto max-w-[120rem]">
            <h2 id="related-heading" className="eyebrow text-muted-foreground">
              Often paired with
            </h2>
            <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={servicePath(r.slug)}
                    className="group inline-flex items-center gap-2 font-display text-3xl transition-colors hover:text-accent-ink"
                  >
                    {r.name}
                    <IconArrowUpRight className="size-5 text-accent-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ServiceReviews serviceSlug={service.slug} />

      <AreasWeServe serviceSlug={service.slug} />

      <CtaBand
        title={
          service.emergency
            ? 'Water coming in or a roof open?'
            : `Planning ${service.name.toLowerCase()}?`
        }
        body={
          service.emergency
            ? `Serving Houston since ${site.founded}. Call ${site.phone.display} if water is coming in or the roof is open.`
            : `Serving Houston since ${site.founded}. Call ${site.phone.display} to schedule an estimate.`
        }
        service={service.slug}
        emergency={service.emergency}
      />

      <JsonLd
        data={servicePageJsonLd({
          name: service.name,
          serviceType: service.name,
          description: service.metaDescription,
          path,
          image: service.image?.src,
          neighborhoods: service.local.neighborhoods,
        })}
      />
    </>
  );
}
