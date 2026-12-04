import { ImageReveal, Reveal } from '@/components/motion';
import { Photo } from '@/components/photo';
import { FocusCards } from '@/components/ui/focus-cards';
import { withSpanishImage } from '@/lib/es/image-text';
import { team } from '@/lib/team';
import { cn } from '@/lib/utils';

const roleEs: Record<string, string> = {
  Owner: 'Dueño',
  'Personal Assistant': 'Asistente personal',
  'Project Manager and Coordinator': 'Gerente y coordinadora de proyectos',
  'Sales Representative and Project Manager': 'Representante de ventas y gerente de proyecto',
};

const bodyEs: Record<string, string> = {
  'George Rodriguez Jr.':
    'Empezó en la construcción a los 17, trabajando junto a su padre, y tomó la empresa cuando su padre se retiró. Su hijo, George III, ahora trabaja a su lado.',
  'Daniela Morris':
    'Asistente personal de George. Atiende las llamadas, agenda las citas y recibe los depósitos iniciales.',
  'Norma Escalante':
    'Gerente y coordinadora de proyectos. Atiende el servicio al cliente y la coordinación del proyecto.',
};

export function TeamGrid({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const es = locale === 'es';
  return (
    <section aria-labelledby="team-heading" className="py-20 md:py-28">
      <div className="gutter mx-auto max-w-[120rem]">
        <Reveal className="max-w-[40rem]">
          <p className="eyebrow text-accent-ink">{es ? 'El equipo' : 'The team'}</p>
          <h2 id="team-heading" className="font-display t-lg mt-4">
            {es ? 'Con quién va a hablar.' : 'Who you will talk to.'}
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted-foreground">
            {es
              ? 'Una oficina pequeña y cuadrillas con experiencia, para que su proyecto tenga un nombre y un número desde la primera llamada hasta el recorrido final.'
              : 'A small office and experienced crews, so your project has a name and a number attached to it from the first call to the final walkthrough.'}
          </p>
        </Reveal>

        <FocusCards className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {team.map((person, index) => (
            <article key={person.name}>
              {person.photo ? (
                <ImageReveal
                  delay={index * 0.06}
                  className={cn(
                    'relative aspect-[3/4] bg-surface',
                    person.tall ? 'md:aspect-[3/4]' : 'md:aspect-[5/6]',
                  )}
                >
                  <Photo
                    image={es ? withSpanishImage(person.photo) : person.photo}
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className={person.imageClassName}
                  />
                </ImageReveal>
              ) : (
                <div
                  className={cn(
                    'relative aspect-[3/4] bg-surface',
                    person.tall ? 'md:aspect-[3/4]' : 'md:aspect-[5/6]',
                  )}
                  aria-hidden
                />
              )}
              <div className="mt-6 max-w-[42ch]">
                <h3 className="font-display text-4xl leading-tight md:text-5xl">
                  {person.name}
                </h3>
                <p className="eyebrow mt-3 text-accent-ink">
                  {es ? (roleEs[person.role] ?? person.role) : person.role}
                </p>
                {(es ? bodyEs[person.name] : person.body) ? (
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {es ? bodyEs[person.name] : person.body}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </FocusCards>
      </div>
    </section>
  );
}
