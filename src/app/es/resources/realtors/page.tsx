import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { PartnerForm } from '@/components/resources/partner-form';
import { VideoPortal } from '@/components/resources/video-portal';
import { Button } from '@/components/ui/button';
import { hasRealVideos } from '@/lib/resource-videos';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Programa para agentes en Houston',
  description:
    'Cómo los agentes e inversionistas de Houston pueden enviar trabajo de remodelación a Elite Restorations, y los pasos de un proyecto típico.',
  path: '/es/resources/realtors',
  locale: 'es',
  languages: languageAlternates('/resources/realtors', '/es/resources/realtors'),
});

const benefits = [
  {
    index: '01',
    title: 'El mismo estándar',
    body: 'El mismo estándar de cuadrilla en una actualización rápida para listar y en una remodelación completa, para que el trabajo que envía se vea como el que vio.',
  },
  {
    index: '02',
    title: 'Un calendario real',
    body: 'El trabajo se planea alrededor de la fecha que de verdad tiene una venta o una renovación para venta, no de un inicio sin fecha.',
  },
  {
    index: '03',
    title: 'Alguien que contesta',
    body: 'Una persona para usted y su cliente, con novedades que no tiene que perseguir.',
  },
  {
    index: '04',
    title: 'Una línea directa',
    body: 'Los agentes del programa llegan a la oficina directamente. No empieza de cero como un desconocido cada vez.',
  },
  {
    index: '05',
    title: 'Una fecha real de cierre',
    body: 'Díganos la fecha. La agendamos cuando la cuadrilla puede.',
  },
  {
    index: '06',
    title: 'Una persona en el trabajo',
    body: 'Una persona lleva el calendario, las otras cuadrillas y el recorrido final.',
  },
];

export default function SpanishRealtorsResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Para agentes inmobiliarios"
        title={['Un programa para agentes', 'por el trabajo que refiere.']}
        lede="Envíe una renovación para venta, o presente a un cliente. Una cuadrilla, una línea directa y un formulario que llega a la oficina."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[
          { name: 'Recursos', path: '/es/resources' },
          { name: 'Agentes inmobiliarios', path: '/es/resources/realtors' },
        ]}
      >
        <Reveal delay={0.45} className="mt-10">
          <Button asChild size="xl" variant="accent">
            <Link href="#partner-form">
              Unirse al programa de agentes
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
              <h2 id="library-heading" className="font-display t-lg mt-4 max-w-[18ch]">
                Muéstrele a un cliente la secuencia.
              </h2>
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                El mismo orden paso a paso que ven los dueños de casa, para que pueda
                recorrer el trabajo con un cliente.
              </p>
            </Reveal>
            <Suspense
              fallback={
                <p className="mt-12 text-muted-foreground" aria-live="polite">
                  Cargando la biblioteca de proyectos…
                </p>
              }
            >
              <VideoPortal basePath="/es/resources/realtors" audience="realtor" />
            </Suspense>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="benefits-heading"
        className="border-t border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto max-w-[120rem]">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Beneficios del programa</p>
            <h2 id="benefits-heading" className="font-display t-lg mt-4 max-w-[16ch]">
              Qué obtiene cuando nos envía el trabajo.
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <li key={benefit.index} className="bg-background p-8 md:p-10">
                <p className="eyebrow text-accent-ink">{benefit.index}</p>
                <h3 className="font-display mt-6 text-3xl">{benefit.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{benefit.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="partner-form"
        aria-labelledby="partner-heading"
        className="scroll-mt-28 border-t border-border bg-surface py-20 md:py-28"
      >
        <div className="gutter mx-auto grid max-w-[120rem] gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-accent-ink">Programa para agentes</p>
            <h2 id="partner-heading" className="font-display t-lg mt-4">
              Refiera un proyecto.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Díganos quién es usted y qué tipo de trabajo envía. Le devolvemos la llamada y
              le explicamos cómo funciona el programa para agentes. Los honorarios son parte
              de esa conversación. No publicamos una tarifa.
            </p>
          </Reveal>
          <div className="lg:col-span-7">
            <PartnerForm locale="es" submitLabel="Unirse al programa de agentes" />
          </div>
        </div>
      </section>
    </>
  );
}
