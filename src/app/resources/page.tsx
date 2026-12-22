import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/motion';
import { PageHero } from '@/components/page-hero';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Houston Remodeling Resources',
  description:
    'Step-by-step remodel notes for Houston homeowners, and a page for realtors who send work to Elite Restorations.',
  path: '/resources',
  languages: languageAlternates('/resources', '/es/resources'),
});

const portals = [
  {
    index: '01',
    href: '/resources/homeowners',
    eyebrow: 'Homeowners',
    title: 'Look at the project.',
    body: 'How a remodel moves, from the first visit through the walkthrough, and how to ask for an estimate.',
  },
  {
    index: '02',
    href: '/resources/realtors',
    eyebrow: 'Realtors',
    title: 'Send the work.',
    body: 'The same project steps, plus a direct way to send a flip or introduce a client.',
  },
];

export default function ResourcesPage() {
  return (
    <PageHero
      eyebrow="Resources"
      title={['Two places to start.']}
      lede="Homeowners looking at a remodel, and realtors who send us the work. The same crews. You just start in a different place."
      crumbs={[{ name: 'Resources', path: '/resources' }]}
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
      <section aria-labelledby="resources-notes" className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[46rem] space-y-6">
          <h2 id="resources-notes" className="font-display text-3xl">
            What these pages are for
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Elite Restorations is a family-owned remodeling and restoration company serving Houston since 1993. These resource pages are for two readers: a homeowner looking at a kitchen, a bath, a floor, or a repair, and a realtor who needs a clear way to send work. The crews are the same. The starting page is different. Remodeling comes first on the homeowner path. Water, storm, and roof work stay available when the house needs them.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A remodel in Houston starts with the house, not with a catalog. We look at the rooms that stay occupied, the slab or the pier-and-beam, the door swings, and the humidity that keeps a closed wall from drying the way a dry climate would. Materials, the written list of work, and the price are settled before anything comes out. Interior work stays inside the existing footprint, including a wall that can come out only after we know whether it carries the roof. We do not add rooms or pour a new slab as part of that remodeling.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            The homeowner page walks the four steps we use on a bathroom, a kitchen, or a larger remodel: the visit, the plan, the build, and the walkthrough. It also says how to ask for an estimate. The realtor page uses the same steps and adds a direct way to send a flip or introduce a client. Neither page is a quote. The price comes from seeing the house. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. Visits are scheduled from our office in west Houston.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            If water is entering the house or a roof is open, say that first. Drying and a tarp come before a finish remodel. Photographs of finished kitchens, baths, floors, and roofs are on the project pages. Those galleries are the record of the work we can show. A resource page does not replace a visit.
          </p>
        </div>
      </section>
    </PageHero>
  );
}
