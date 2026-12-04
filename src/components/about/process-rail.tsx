'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

import { Reveal } from '@/components/motion';
import { processSteps } from '@/lib/process';

const stepsEs = [
  {
    index: '01',
    title: 'Consulta',
    lead: 'Vamos a la casa, miramos de cerca y escuchamos.',
    body: 'Recorremos el espacio, lo medimos, vemos qué hay detrás de las superficies y hablamos de lo que usted quiere y de lo que es realista.',
  },
  {
    index: '02',
    title: 'Plan',
    lead: 'Acordamos los materiales y el presupuesto antes de empezar.',
    body: 'Le ayudamos a elegir materiales y acabados, revisamos el presupuesto juntos y escribimos el trabajo para que después haya pocas sorpresas.',
  },
  {
    index: '03',
    title: 'Preparar',
    lead: 'El trabajo que no se ve se hace con cuidado.',
    body: 'Protegemos su casa y después hacemos la demolición y la capa bajo el piso terminado, porque un buen acabado depende de lo que está debajo.',
  },
  {
    index: '04',
    title: 'Construir',
    lead: 'Nuestra cuadrilla hace el trabajo.',
    body: 'Nuestro equipo hace la instalación o la restauración, y usted tiene una persona a quien llamar si surge una pregunta.',
  },
  {
    index: '05',
    title: 'Terminar',
    lead: 'Revisamos los detalles dos veces.',
    body: 'Revisamos el sellado, la moldura, la junta y los retoques, para que lo pequeño se vea tan bien como lo grande.',
  },
  {
    index: '06',
    title: 'Recorrido',
    lead: 'Limpiamos y después recorremos el trabajo terminado con usted.',
    body: 'Después de la limpieza recorremos el trabajo terminado con usted, para que lo vea, haga preguntas y quede conforme con lo que está mirando.',
  },
];

export function ProcessRail({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const es = locale === 'es';
  const steps = es ? stepsEs : processSteps;
  const ref = React.useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  });
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const scaleY = reduce ? scrollYProgress : spring;

  return (
    <section
      aria-labelledby="process-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="gutter mx-auto max-w-[120rem]">
        <Reveal>
          <p className="eyebrow text-accent-ink">{es ? 'Proceso' : 'Process'}</p>
          <h2 id="process-heading" className="font-display t-lg mt-4">
            {es ? 'Los mismos seis pasos, cada vez.' : 'The same six steps, every time.'}
          </h2>
        </Reveal>

        <div className="relative mt-12">
          <div aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-border">
            <motion.div style={{ scaleY }} className="size-full origin-top bg-accent" />
          </div>
          <ol ref={ref} className="pl-8">
            {steps.map((step) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-border py-7 md:grid-cols-[4rem_14rem_1fr] md:items-baseline md:gap-8"
              >
                <span className="eyebrow text-muted-foreground">{step.index}</span>
                <h3 className="font-display text-3xl md:text-4xl">{step.title}</h3>
                <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
                  {step.lead} {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
