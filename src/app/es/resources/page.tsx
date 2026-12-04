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
    </PageHero>
  );
}
