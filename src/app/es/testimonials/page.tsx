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
        eyebrow="Reseñas de clientes"
        headingId="reviews-page-heading"
        title={['Lo que escribieron', 'los dueños de casa.']}
        lede={`Elite Restorations tiene ${googleReviews.score} estrellas en ${googleReviews.count} reseñas de Google. Esta página reúne notas de cinco estrellas sobre cocinas, baños, pisos y la noche en que reventaron los tubos. Salimos de nuestra oficina en el oeste de Houston.`}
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

      <section aria-labelledby="reviews-intro-heading" className="border-t border-border py-12 md:py-16">
        <div className="gutter mx-auto max-w-[46rem] space-y-5">
          <h2 id="reviews-intro-heading" className="font-display text-3xl">
            Reseñas auténticas, citadas como se publicaron
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Los dueños escribieron estas reseñas en Google. Conservamos el texto original, en inglés, para no cambiar lo que cada persona dijo. Los títulos, esta introducción y el resumen de la página están en español, para que se lea con claridad qué trabajo describe cada nota.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Cada tarjeta muestra el nombre de quien escribió, el tipo de trabajo y el enlace al servicio en español cuando la reseña nombra una cocina, un baño o una restauración por agua. La remodelación de cocinas, baños y pisos sigue primero. El daño de agua y el techo aparecen cuando esa fue la llamada.
          </p>
        </div>
      </section>

      <section aria-label="Reseñas de cinco estrellas en Google" className="pb-24 md:pb-32">
        <div className="gutter mx-auto max-w-[120rem]">
          <h2 className="font-display t-lg mb-10">Notas de cinco estrellas</h2>
          <ul className="columns-1 gap-4 md:columns-2 xl:columns-3">
            {testimonials.map((item) => (
              <li key={item.author} className="mb-4 break-inside-avoid">
                <ReviewCard
                  item={spanishItem(item)}
                  links={linksFor(item)}
                  starLabel={`${item.rating} de 5 estrellas`}
                  quoteLang="en"
                />
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-[46rem] space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Estas son las {testimonials.length} reseñas de cinco estrellas que publicamos aquí. El listado de Google también tiene algunas calificaciones más bajas, y por eso la puntuación general es {googleReviews.score}. El texto citado arriba es el de cada autor. No lo reescribimos.
            </p>
            <p>
              Si quiere hablar de su casa, llame al (713) 909-0034 o{' '}
              <Link
                href="/es/contact"
                className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink"
              >
                empiece un proyecto
              </Link>
              . De lunes a sábado, de 8:00 a. m. a 6:00 p. m.
            </p>
          </div>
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
