import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Recursos de remodelación en Houston',
  description:
    'Notas paso a paso para dueños de casa en Houston, y una página para agentes inmobiliarios que envían trabajo a Elite Restorations.',
  path: '/es/resources',
  locale: 'es',
  languages: languageAlternates('/resources', '/es/resources'),
});

const portals = [
  {
    index: '01',
    href: '/es/resources/homeowners',
    eyebrow: 'Propietarios',
    title: 'Vea el proyecto.',
    body: 'Cómo avanza una remodelación, desde la primera visita hasta el recorrido final, y cómo pedir un estimado.',
  },
  {
    index: '02',
    href: '/es/resources/realtors',
    eyebrow: 'Agentes inmobiliarios',
    title: 'Envíe el trabajo.',
    body: 'Los mismos pasos del proyecto, más una forma directa de enviar una renovación para venta o presentar a un cliente.',
  },
];

export default function SpanishResourcesPage() {
  return (
    <PageHero
      eyebrow="Recursos"
      title={['Dos lugares para empezar.']}
      lede="Dueños de casa que están viendo una remodelación, y agentes inmobiliarios que nos envían el trabajo. Las mismas cuadrillas. Usted empieza en otro lugar."
      homeCrumb={{ name: 'Inicio', path: '/es' }}
      crumbs={[{ name: 'Recursos', path: '/es/resources' }]}
      className="pb-20 md:pb-28"
    >
      <ul className="mt-14 grid gap-px bg-border md:grid-cols-2">
        {portals.map((portal) => (
          <li key={portal.href} className="bg-background">
            <Reveal>
              <Link
                href={portal.href}
                className="group flex h-full flex-col p-8 transition-colors hover:bg-surface md:p-10"
              >
                <span className="eyebrow text-muted-foreground">{portal.index}</span>
                <span className="eyebrow mt-8 text-accent-ink">{portal.eyebrow}</span>
                <span className="mt-4 flex items-start justify-between gap-4">
                  <span className="font-display t-md transition-colors duration-500 group-hover:text-accent-ink">
                    {portal.title}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-2 size-5 shrink-0 text-accent-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
                <span className="mt-4 max-w-[36ch] leading-relaxed text-muted-foreground">
                  {portal.body}
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <section aria-labelledby="recursos-notas" className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[46rem] space-y-6">
          <h2 id="recursos-notas" className="font-display text-3xl">
            Para qué son estas páginas
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Elite Restorations es una empresa familiar de remodelación y restauración que sirve a Houston desde 1993. Estas páginas de recursos son para dos lectores: un dueño de casa que está viendo una cocina, un baño, un piso o una reparación, y un agente inmobiliario que necesita una forma clara de enviar trabajo. Las cuadrillas son las mismas. La página de inicio es distinta. La remodelación va primero en el camino del dueño. El agua, la tormenta y el techo siguen disponibles cuando la casa los necesita. Salimos de nuestra oficina en el oeste de Houston.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Una remodelación en Houston empieza por la casa, no por un catálogo. Miramos los cuartos que siguen en uso, la losa o los pilotes, el giro de las puertas y la humedad que no deja secar un muro cerrado como en un clima seco. Los materiales, la lista escrita del trabajo y el precio se acuerdan antes de quitar nada. El trabajo interior se queda en la huella que ya existe, y un muro solo se abre cuando sabemos si carga el techo. No agregamos cuartos ni vaciamos una losa nueva como parte de esa remodelación.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            La página de propietarios recorre los cuatro pasos de un baño, una cocina o una remodelación más amplia: la visita, el plan, la construcción y el recorrido. También dice cómo pedir un estimado. La página de agentes usa los mismos pasos y agrega una forma directa de enviar una renovación para venta o presentar a un cliente. Ninguna de las dos páginas es una cotización. El precio sale de ver la casa. Llame al (713) 909-0034, de lunes a sábado, de 8:00 a. m. a 6:00 p. m.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Si está entrando agua o el techo está abierto, dígalo primero. El secado y la lona van antes de una remodelación de acabado. Las fotografías de cocinas, baños, pisos y techos terminados están en las páginas de proyectos. Esas galerías son el registro del trabajo que podemos mostrar. Una página de recursos no reemplaza una visita.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            También puede leer{" "}
            <Link href="/es/about" className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink">quiénes somos</Link>
            , las{" "}
            <Link href="/es/testimonials" className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink">reseñas</Link>
            , la{" "}
            <Link href="/es/privacy" className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink">privacidad</Link>
            {" "}y los{" "}
            <Link href="/es/terms" className="underline decoration-foreground/30 underline-offset-[0.4em] hover:decoration-accent-ink">términos</Link>.
          </p>
        </div>
      </section>
    </PageHero>
  );
}
