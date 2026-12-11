import Image from 'next/image';

import { ScrollWords } from '@/components/home/scroll-words';
import { ImageReveal, Reveal } from '@/components/motion';
import { Photo } from '@/components/photo';
import { img } from '@/lib/images';

const tile = img(
  '/images/projects/bathrooms/freestanding-tub-window.jpg',
  'Bathroom remodeling in Houston with a freestanding tub by a window, marble walls, and a glass shower',
);

const principles = [
  {
    n: 'i.',
    title: 'Restore first.',
    body: 'If it can be saved, we save it. After water damage, we dry the structure, repair the roof, and keep what is sound. Replacement is the last answer, not the first.',
    offset: 'lg:mt-0',
  },
  {
    n: 'ii.',
    title: 'Rebuild honestly.',
    body: 'You get a written list of the work, a clear price, and a team that picks up the phone, from the first visit to the last.',
    offset: 'lg:mt-24',
  },
  {
    n: 'iii.',
    title: 'Remodel with intent.',
    body: 'A kitchen, a bath, a floor. Every material, every joint, and every piece of trim is a choice. We help you make those choices, then we build them cleanly.',
    offset: 'lg:mt-10',
  },
];

export function HomeManifesto() {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="relative scroll-mt-20 overflow-clip py-32 md:py-48"
    >
      <div className="gutter mx-auto max-w-[120rem]">
        <div className="grid gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <Reveal>
              <p className="eyebrow text-muted-foreground">How we work</p>
              <div className="mt-6">
                <p className="sr-only">Elite Restorations</p>
                <Image
                  src="/images/logo/logo-main.png"
                  alt=""
                  width={743}
                  height={336}
                  sizes="12rem"
                  aria-hidden
                  className="h-24 w-auto dark:hidden"
                  style={{ width: 'auto', height: '6rem' }}
                />
                <Image
                  src="/images/logo/logo-white.png"
                  alt=""
                  width={880}
                  height={398}
                  sizes="12rem"
                  aria-hidden
                  className="hidden h-24 w-auto dark:block"
                  style={{ width: 'auto', height: '6rem' }}
                />
              </div>
              {/* <p aria-hidden className="font-display mt-6 text-[7rem] leading-none text-accent-ink/80">
                &sect;
              </p> */}
            </Reveal>
          </div>

          <div className="relative lg:col-span-9 lg:col-start-4">
            <ScrollWords
              as="h2"
              id="manifesto-heading"
              className="relative z-30 t-lg font-normal text-[clamp(2rem,4.9vw,4.9rem)]! leading-[1.04]!"
              segments={[
                {
                  text: 'Kitchens, baths, and floors are the remodeling we plan. Water and storm damage are what we put back when the house needs it. The same family comes to the house. We',
                },
                { text: 'restore', emphasis: true },
                { text: 'what should stay,' },
                { text: 'rebuild', emphasis: true },
                { text: 'what cannot, and' },
                { text: 'remodel', emphasis: true },
                {
                  text: 'what deserves better, and we stay until the last drawer closes.',
                },
              ]}
            />
          </div>
        </div>

        <div className="relative mt-24 grid items-start gap-16 lg:mt-40 lg:grid-cols-12">
          <div className="relative z-10 hidden lg:col-span-3 lg:col-start-1 lg:block">
            <ImageReveal from="left" className="aspect-[4/5]">
              <div className="relative size-full">
                <Photo image={tile} sizes="24vw" />
              </div>
            </ImageReveal>
            <p className="eyebrow mt-4 text-muted-foreground">
              Freestanding tub and marble shower
            </p>
          </div>

          <ul className="relative z-30 grid gap-x-10 gap-y-16 lg:col-span-9 lg:col-start-4 lg:grid-cols-3">
            {principles.map((item, i) => (
              <li key={item.title} className={item.offset}>
                <Reveal delay={i * 0.12}>
                  <div className="border-t border-foreground/40 pt-6">
                    <p className="font-display text-5xl italic text-accent-ink">
                      {item.n}
                    </p>
                    <h3 className="t-md mt-6">{item.title}</h3>
                    <p className="mt-4 text-muted-foreground">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
