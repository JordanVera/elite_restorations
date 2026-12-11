import { LinkedCopy } from '@/components/linked-copy';
import { caseStudyIndexNote } from '@/lib/case-study-links';

export function CaseStudyIntro({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const es = locale === 'es';
  return (
    <section
      aria-labelledby={es ? 'proyectos-terminados' : 'finished-jobs-heading'}
      className="border-b border-border py-20 md:py-28"
    >
      <div className="gutter mx-auto grid max-w-[120rem] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-accent-ink">{es ? 'Proyectos' : 'Projects'}</p>
          <h2 id={es ? 'proyectos-terminados' : 'finished-jobs-heading'} className="font-display t-lg mt-4 max-w-[12ch]">
            {es ? 'Cuatro trabajos terminados.' : 'Four finished jobs.'}
          </h2>
        </div>
        <p className="measure text-lg leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
          <LinkedCopy text={caseStudyIndexNote(locale)} />
        </p>
      </div>
    </section>
  );
}
