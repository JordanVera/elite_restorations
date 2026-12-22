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
import { ctaHref } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Homeowner Remodel Help in Houston',
  description:
    'How a bathroom, kitchen, or whole-home remodel in Houston moves, step by step, and how to request an estimate.',
  path: '/resources/homeowners',
  languages: languageAlternates('/resources/homeowners', '/es/resources/homeowners'),
});

const howWeWork = [
  {
    index: '01',
    title: 'Visit',
    body: 'We come to the house, look closely, and listen to what you want the room to do.',
  },
  {
    index: '02',
    title: 'Plan',
    body: 'Materials, budget, and the list of work are settled before anything comes out.',
  },
  {
    index: '03',
    title: 'Build',
    body: 'Our crew does the work. You have one person to call when a question comes up.',
  },
  {
    index: '04',
    title: 'Walk through',
    body: 'We clean up and walk the finished space with you before we call the job done.',
  },
];

export default function HomeownersResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="For homeowners"
        title={['See how the work goes', 'before you hire.']}
        lede="How a bathroom, kitchen, or whole-home remodel in Houston moves, step by step, before you ask for an estimate."
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Homeowners', path: '/resources/homeowners' },
        ]}
      >
        <Reveal delay={0.45} className="mt-10">
          <Button asChild size="xl" variant="accent">
            <Link href={ctaHref}>
              Request an estimate
              <ArrowUpRight className="arrow" aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </PageHero>

      {hasRealVideos() ? (
        <section aria-labelledby="library-heading" className="py-20 md:py-28">
          <div className="gutter mx-auto max-w-[120rem]">
            <Reveal>
              <p className="eyebrow text-accent-ink">Project library</p>
              <h2
                id="library-heading"
                className="font-display t-lg mt-4 max-w-[16ch]"
              >
                See how the work <span className="italic">actually</span> goes.
              </h2>
              <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
                Choose a category, then a kind of project. Each step is the order
                our crews follow on that kind of work.
              </p>
            </Reveal>
            <Suspense
              fallback={
                <p className="mt-12 text-muted-foreground" aria-live="polite">
                  Loading the project library…
                </p>
              }
            >
              <VideoPortal
                basePath="/resources/homeowners"
                audience="homeowner"
              />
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
            <p className="eyebrow text-muted-foreground">How we work</p>
            <h2
              id="process-heading"
              className="font-display t-lg mt-4 max-w-[14ch]"
            >
              Four steps. Then we walk it with you.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step) => (
              <li key={step.index} className="bg-background p-8 md:p-10">
                <p className="eyebrow text-accent-ink">{step.index}</p>
                <h3 className="font-display mt-6 text-3xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="homeowner-notes" className="border-t border-border py-16 md:py-24">
        <div className="gutter mx-auto max-w-[46rem] space-y-6">
          <h2 id="homeowner-notes" className="font-display text-3xl">
            How a Houston remodel actually moves
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Elite Restorations is family-owned and has been serving Houston since 1993. A homeowner visit starts at the house. We look at the kitchen, the bath, or the floors you want to change, and we listen to how you use the room. The written list of work comes after that visit. It is not written from a photograph alone. Call (713) 909-0034 to request an estimate. Monday through Saturday, 8:00 AM to 6:00 PM. Visits are scheduled from our office in west Houston.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            On a kitchen, the path from the sink to the range, the light at night, and any wall you want opened are part of the visit. Cabinets are ordered after that list is written. Counters are templated after the boxes are set and level. On a bathroom, the pan, the valve, the drain, and the fan come before the tile color. Waterproofing goes on the wet walls before the finish. On floors, the slab or the subfloor, the door swings, and the rooms that should stay in tile are measured before a product is ordered. Houston humidity is a reason to keep wet rooms dry and to acclimate wood before it is fastened.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Interior remodeling stays inside the existing footprint. A wall can come out only after we know whether it carries the roof. We do not add a room or pour a new slab as part of that work. If water is in the house, drying comes before a finish remodel. If a roof is open, a tarp comes first. Those are restoration steps. They do not replace the remodeling plan for a kitchen, a bath, or a floor that is simply ready for new work.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            During the build you have one person to call. The close is a walkthrough of the finished space, after cleanup. Photographs of finished jobs are on the project pages. Those pages name the city or the neighborhood only when the project notes already record it. This homeowner page does not invent a client, a price, or a day count for a house we have not seen. Ask for an estimate when you are ready to have the room measured.
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready for an estimate?"
        body="Tell us which project you have in mind, or describe the room as it is today. We will take it from there."
      />
    </>
  );
}
