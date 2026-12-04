import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { CtaBand } from '@/components/cta-band';
import { Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { VideoPortal } from '@/components/resources/video-portal';
import { Button } from '@/components/ui/button';
import { hasRealVideos } from '@/lib/resource-videos';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Ayuda de remodelación para dueños',
  description:
    'Cómo avanza un baño, una cocina o una remodelación de toda la casa en Houston, paso a paso, y cómo pedir un estimado.',
  path: '/es/resources/homeowners',
  locale: 'es',
  languages: languageAlternates('/resources/homeowners', '/es/resources/homeowners'),
});

const howWeWork = [
  {
    index: '01',
    title: 'Visita',
    body: 'Vamos a la casa, miramos con atención y escuchamos qué quiere que haga el cuarto.',
  },
  {
    index: '02',
    title: 'Plan',
    body: 'Los materiales, el presupuesto y la lista del trabajo se acuerdan antes de quitar nada.',
  },
  {
    index: '03',
    title: 'Construcción',
    body: 'Nuestra cuadrilla hace el trabajo. Usted tiene una persona a quien llamar cuando surja una pregunta.',
  },
  {
    index: '04',
    title: 'Recorrido',
    body: 'Limpiamos y recorremos el espacio terminado con usted antes de dar el trabajo por hecho.',
  },
];

export default function SpanishHomeownersResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Para propietarios"
        title={['Vea cómo va el trabajo', 'antes de contratarnos.']}
        lede="Cómo avanza un baño, una cocina o una remodelación de toda la casa en Houston, paso a paso, antes de pedir un estimado."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[
          { name: 'Recursos', path: '/es/resources' },
          { name: 'Propietarios', path: '/es/resources/homeowners' },
        ]}
      >
        <Reveal delay={0.45} className="mt-10">
          <Button asChild size="xl" variant="accent">
            <Link href="/es/contact">
              Pedir un estimado
              <ArrowUpRight className="arrow" aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </PageHero>

      {hasRealVideos() ? (
        <section aria-labelledby="library-heading" className="py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <Reveal>
              <p className="eyebrow text-accent-ink">Biblioteca de proyectos</p>
              <h2 id="library-heading" className="font-display t-lg mt-4 max-w-[16ch]">
                Vea cómo va el trabajo <span className="italic">de verdad</span>.
              </h2>
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                Elija una categoría y después un tipo de proyecto. Cada paso es el orden
                que siguen nuestras cuadrillas en ese tipo de trabajo.
              </p>
            </Reveal>
            <Suspense
              fallback={
                <p className="mt-12 text-muted-foreground" aria-live="polite">
                  Cargando la biblioteca de proyectos…
                </p>
              }
            >
              <VideoPortal basePath="/es/resources/homeowners" audience="homeowner" />
            </Suspense>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="process-heading"
        className="border-t border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Cómo trabajamos</p>
            <h2 id="process-heading" className="font-display t-lg mt-4 max-w-[14ch]">
              Cuatro pasos. Después lo recorremos con usted.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step) => (
              <li key={step.index} className="bg-background p-8 md:p-10">
                <p className="eyebrow text-accent-ink">{step.index}</p>
                <h3 className="font-display mt-6 text-3xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="¿Listo para un estimado?"
        body="Díganos qué proyecto tiene en mente, o describa el cuarto como está hoy. De ahí seguimos nosotros."
        href="/es/contact"
        buttonLabel="Pedir un estimado"
        textLabel="Envíanos un texto"
      />
    </>
  );
}
