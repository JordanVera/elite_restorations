import { Reveal } from '@/components/motion';
import { TiltCard } from '@/components/ui/tilt-card';

const valuesEn = [
  {
    title: 'Show up.',
    body: 'A first call that gets answered, a walkthrough that happens when we said, and a crew that arrives ready to work.',
  },
  {
    title: 'Say it plainly.',
    body: 'Clear scopes, straightforward pricing conversations and honest advice, including when the answer is to repair rather than replace.',
  },
  {
    title: 'Finish properly.',
    body: 'Grout lines, trim joints, cleanup. The details people notice last are the ones we check first.',
  },
];

const valuesEs = [
  {
    title: 'Presentarse.',
    body: 'Una primera llamada que se contesta, un recorrido que ocurre cuando dijimos, y una cuadrilla que llega lista para trabajar.',
  },
  {
    title: 'Decirlo claro.',
    body: 'Alcances claros, conversaciones directas del precio y un consejo honesto, incluso cuando la respuesta es reparar en lugar de reemplazar.',
  },
  {
    title: 'Terminar bien.',
    body: 'Las líneas de la junta, las uniones de la moldura, la limpieza. Los detalles que la gente nota al final son los que revisamos primero.',
  },
];

export function HabitCards({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const es = locale === 'es';
  const values = es ? valuesEs : valuesEn;
  return (
    <section
      aria-labelledby="values-heading"
      className="border-y border-border bg-surface py-20 md:py-28"
    >
      <div className="gutter mx-auto max-w-[120rem]">
        <Reveal>
          <p className="eyebrow text-accent-ink">{es ? 'Cómo trabajamos' : 'How we work'}</p>
          <h2 id="values-heading" className="font-display t-lg mt-4">
            {es ? 'Tres hábitos que conservamos.' : 'Three habits we hold onto.'}
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {values.map((value, index) => (
            <li key={value.title} className="min-h-full">
              <TiltCard className="h-full p-8 md:p-10">
                <span className="font-display text-6xl text-accent-ink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display mt-12 text-4xl md:text-5xl">{value.title}</h3>
                <p className="mt-4 max-w-[32ch] text-lg leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </TiltCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
