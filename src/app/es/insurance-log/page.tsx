import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';

import { InsuranceLog } from '@/components/insurance-log';
import { PageHero } from '@/components/page-hero';
import { languageAlternates, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Ayuda con el reclamo en Houston',
  description:
    'Lista de la primera noche para una fuga o un techo abierto, y un paquete del reclamo cuarto por cuarto. Sin costo, de Elite Restorations.',
  path: '/es/insurance-log',
  locale: 'es',
  image: '/images/services/water-damage-restoration.jpg',
  languages: languageAlternates('/insurance-log', '/es/insurance-log'),
});

export default function SpanishInsuranceLogPage() {
  return (
    <>
      <PageHero
        eyebrow="Paquete del reclamo"
        title={['Documente el daño,', 'cuarto por cuarto.']}
        lede="Una lista para la primera noche si hay una fuga activa o un techo abierto, y después un PDF que el ajustador puede llevarse. Las fotos siguen en una solicitud de restauración."
        homeCrumb={{ name: 'Inicio', path: '/es' }}
        crumbs={[
          { name: 'Emergencia', path: '/es/emergency' },
          { name: 'Paquete del reclamo', path: '/es/insurance-log' },
        ]}
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm">
          <a
            href={site.phone.href}
            className="inline-flex items-center gap-2 underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            <Phone className="size-4 text-accent-ink" aria-hidden />
            ¿Sigue entrando agua? Llame al {site.phone.display}
          </a>
          <Link
            href="/es/emergency"
            className="inline-flex items-center gap-2 underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Pedir ayuda en línea
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/es/insurance-claims"
            className="inline-flex items-center gap-2 underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink"
          >
            Ayuda con reclamos de seguro
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </PageHero>

      <section aria-label="Registro fotográfico" className="py-16 md:py-24">
        <div className="gutter mx-auto max-w-[80rem]">
          <InsuranceLog locale="es" />
        </div>
      </section>
    </>
  );
}
