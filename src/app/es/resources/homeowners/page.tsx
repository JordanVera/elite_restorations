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

      <section aria-labelledby="notas-propietarios" className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[46rem] space-y-6">
          <h2 id="notas-propietarios" className="font-display text-3xl">
            Cómo avanza de verdad una remodelación en Houston
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Elite Restorations es una empresa familiar y sirve a Houston desde 1993. La visita de un dueño empieza en la casa. Miramos la cocina, el baño o los pisos que quiere cambiar, y escuchamos cómo usa el cuarto. La lista escrita del trabajo sale después de esa visita. No se escribe solo con una fotografía. Llame al (713) 909-0034 para pedir un estimado. De lunes a sábado, de 8:00 a. m. a 6:00 p. m. Salimos de nuestra oficina en el oeste de Houston.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            En una cocina, el camino del fregadero a la estufa, la luz de noche y cualquier muro que quiera abrir son parte de la visita. Los gabinetes se piden después de esa lista. Las cubiertas se plantillan cuando las cajas ya están puestas y a nivel. En un baño, la charola, la válvula, el drenaje y el extractor van antes del color de la loseta. La impermeabilización va en los muros mojados antes del acabado. En pisos, la losa o el contrapiso, el giro de las puertas y los cuartos que deben quedarse en loseta se miden antes de pedir un producto. La humedad de Houston es razón para secar los cuartos mojados y para aclimatar la madera antes de fijarla.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            La remodelación interior se queda en la huella que ya existe. Un muro solo se abre cuando sabemos si carga el techo. No agregamos un cuarto ni vaciamos una losa nueva como parte de ese trabajo. Si hay agua en la casa, el secado va antes de una remodelación de acabado. Si el techo está abierto, la lona va primero. Esos son pasos de restauración. No reemplazan el plan de remodelación de una cocina, un baño o un piso que simplemente está listo para trabajo nuevo.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Durante la construcción usted tiene una persona a quien llamar. El cierre es un recorrido del espacio terminado, después de limpiar. Las fotografías de trabajos terminados están en las páginas de proyectos. Esas páginas nombran la ciudad o el barrio solo cuando las notas del proyecto ya lo registran. Esta página no inventa un cliente, un precio ni un número de días para una casa que no hemos visto. Pida un estimado cuando quiera que midamos el cuarto.
          </p>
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
