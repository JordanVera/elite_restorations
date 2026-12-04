import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ReviewCard } from '@/components/ui/infinite-review-cards';
import { esServiceNames } from '@/lib/i18n';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { getService } from '@/lib/services';
import { googleReviews, testimonials, type Testimonial } from '@/lib/testimonials';

const detailEs: Record<string, string> = {
  'Water damage and renovations': 'Daño de agua y renovaciones',
  'Bathroom remodel': 'Remodelación de baño',
  'Kitchen remodel': 'Remodelación de cocina',
  'Repeat home projects': 'Proyectos de casa repetidos',
  'Dining room to home office': 'Comedor convertido en oficina',
  'Repeat customer': 'Cliente que vuelve',
  'Finished remodel': 'Remodelación terminada',
  'Home project': 'Proyecto de casa',
  'June 2025': 'junio de 2025',
  'Water restoration · June 2025': 'Restauración por agua · junio de 2025',
};

function spanishItem(item: Testimonial): Testimonial {
  return { ...item, detail: detailEs[item.detail] ?? item.detail };
}

function linksFor(item: Testimonial) {
  return item.services.flatMap((slug) => {
    const service = getService(slug);
    if (!service) return [];
    const label =
      slug in esServiceNames
        ? esServiceNames[slug as keyof typeof esServiceNames]
        : service.name;
    return [{ href: `/es/${service.slug}`, label }];
  });
}

export const metadata: Metadata = pageMetadata({
  title: 'Reseñas de remodelación en Houston',
  description: `Reseñas de Google de Elite Restorations en Houston. ${googleReviews.score} estrellas en ${googleReviews.count} reseñas.`,
  path: '/es/testimonials',
  locale: 'es',
  image: '/images/projects/kitchens/coffered-ceiling-island.jpg',
  languages: languageAlternates('/testimonials', '/es/testimonials'),
});

export default function SpanishTestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reseñas"
        headingId="reviews-page-heading"
        title={['Cinco estrellas,', 'en sus palabras.']}
        lede={`${googleReviews.score} estrellas en ${googleReviews.count} reseñas de Google. Los dueños escribieron estas notas de cinco estrellas, de cocinas y baños a la noche en que reventaron los tubos.`}
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[{ name: 'Reseñas', path: '/es/testimonials' }]}
      >
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a
            href={googleReviews.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Ver las {googleReviews.count} en Google
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a
            href={googleReviews.reviewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Déjenos una reseña en Google
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </p>
      </PageHero>

      <section aria-label="Reseñas de cinco estrellas en Google" className="pb-24 md:pb-32">
        <div className="gutter mx-auto max-w-[120rem]">
          <ul className="columns-1 gap-4 md:columns-2 xl:columns-3">
            {testimonials.map((item) => (
              <li key={item.author} className="mb-4 break-inside-avoid">
                <ReviewCard
                  item={spanishItem(item)}
                  links={linksFor(item)}
                  starLabel={`${item.rating} de 5 estrellas`}
                />
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-muted-foreground">
            Estas son las {testimonials.length} reseñas de cinco estrellas. El listado
            de Google también tiene algunas calificaciones más bajas, y por eso la
            puntuación general es {googleReviews.score}.{' '}
            <Link
              href="/es/contact"
              className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
            >
              Empezar un proyecto
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Si esto se parece a su casa, llame."
        body="Cuéntenos qué pasó, o en qué quiere que se convierta la casa. La vemos con usted."
        href="/es/contact"
        buttonLabel="Pedir un estimado"
        textLabel="Envíanos un texto"
      />
    </>
  );
}
