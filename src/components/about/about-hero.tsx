import Link from 'next/link';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { DriftPhoto } from '@/components/about/drift-photo';
import { Reveal, SplitLines } from '@/components/motion';
import { withSpanishImage } from '@/lib/es/image-text';
import { img } from '@/lib/images';

const family = img(
  '/images/about/george_family.jpeg',
  'The Rodriguez family at a graduation ceremony',
);
const harley = img(
  '/images/about/george_and_mayor.jpg',
  'George Rodriguez with Mayor Sylvester Turner',
);
const softball = img(
  '/images/about/george_softball.jpeg',
  'George Rodriguez with his softball team after a fall championship',
);

export function AboutHero({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const es = locale === 'es';
  const show = (image: typeof family) => (es ? withSpanishImage(image) : image);
  return (
    <section
      aria-labelledby="about-heading"
      className="pt-24 pb-16 sm:pt-28 md:pb-24"
    >
      <div className="gutter mx-auto max-w-[120rem]">
        <div className="border-b border-border pb-4">
          <Breadcrumbs
            home={es ? { name: 'Inicio', path: '/es' } : undefined}
            items={[{ name: es ? 'Nosotros' : 'About', path: es ? '/es/about' : '/about' }]}
          />
        </div>

        <div className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5 lg:pt-4">
            <SplitLines
              as="h1"
              id="about-heading"
              immediate
              stagger={0.08}
              lines={
                es
                  ? ['Una empresa familiar,', <em key="year">desde 1993.</em>]
                  : ['A family business,', <em key="year">since 1993.</em>]
              }
              className="font-display t-lg"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
                {es
                  ? 'Elite Restorations es una empresa familiar de restauración en Houston, Texas. Servimos a Houston desde 1993. Las personas que planean el trabajo son las mismas que contestan el teléfono al (713) 909-0034.'
                  : 'Elite Restorations is a family-owned restoration company in Houston, Texas. We have been serving Houston since 1993. The people who plan the work are the same people who pick up the phone at (713) 909-0034.'}
              </p>
              <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
                {es ? (
                  <>
                    El agua, la tormenta y la reconstrucción que sigue están en la página de{' '}
                    <Link href="/es/restoration" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      restauración en Houston
                    </Link>
                    . Una casa mojada empieza por la{' '}
                    <Link href="/es/water-damage-restoration" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      restauración por daño de agua
                    </Link>
                    , y los techos están en{' '}
                    <Link href="/es/roofing" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      techos
                    </Link>
                    . El mismo trabajo está escrito para{' '}
                    <Link href="/es/water-damage-restoration-houston-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Houston
                    </Link>
                    ,{' '}
                    <Link href="/es/water-damage-restoration-katy-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Katy
                    </Link>
                    ,{' '}
                    <Link href="/es/roofing-sugar-land-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Sugar Land
                    </Link>
                    {' y '}
                    <Link href="/es/cypress-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Cypress
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Water, storm, and the rebuild after them are on the{' '}
                    <Link href="/restoration" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Houston restoration
                    </Link>{' '}
                    page. A wet house starts with{' '}
                    <Link href="/water-damage-restoration" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      water damage restoration
                    </Link>
                    , and roofs are on{' '}
                    <Link href="/roofing" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      roofing
                    </Link>
                    . The same work is written up for{' '}
                    <Link href="/water-damage-restoration-houston-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Houston
                    </Link>
                    ,{' '}
                    <Link href="/water-damage-restoration-katy-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Katy
                    </Link>
                    ,{' '}
                    <Link href="/roofing-sugar-land-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Sugar Land
                    </Link>
                    , and{' '}
                    <Link href="/cypress-tx" className="underline decoration-foreground/30 underline-offset-[0.3em] hover:decoration-accent-ink">
                      Cypress
                    </Link>
                    .
                  </>
                )}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <DriftPhoto
                image={show(family)}
                offset={2.5}
                priority
                sizes="(min-width: 1024px) 22vw, 46vw"
                className="aspect-[3/4]"
              />
              <DriftPhoto
                image={show(harley)}
                offset={4}
                delay={0.12}
                priority
                sizes="(min-width: 1024px) 22vw, 46vw"
                className="mt-10 aspect-[3/4] md:mt-16 lg:mt-24"
              />
            </div>
            <DriftPhoto
              image={show(softball)}
              offset={2}
              delay={0.18}
              sizes="(min-width: 1024px) 48vw, 92vw"
              className="mt-3 aspect-[2/1] md:mt-4"
              imageClassName="object-[center_40%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
