import type { ReactNode } from 'react';
import { Star } from 'lucide-react';

import { trustBar, trustBarCopy, type TrustLocale } from '@/lib/trust-bar';
import { cn } from '@/lib/utils';

function PhotoMark() {
  return (
    <svg viewBox="0 0 64 84" className="h-14 w-11" aria-hidden>
      <path
        d="M8 22V8h14M42 8h14v14M56 62v14H42M22 76H8V62"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Fact({
  kicker,
  title,
  detail,
  note,
  placeholder = false,
  children,
}: {
  kicker: string;
  title: string;
  detail: string;
  note?: string;
  placeholder?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex h-full min-w-0 flex-col gap-2',
        placeholder && 'border border-dashed border-accent-ink/55 bg-background px-4 py-3',
      )}
      {...(placeholder ? { 'data-george-placeholder': 'registration' } : {})}
    >
      <p className="whitespace-pre-line text-[0.68rem] font-medium uppercase leading-[1.35] tracking-[0.18em] text-muted-foreground xl:min-h-[2.7em]">
        {kicker}
      </p>
      <p className="font-display text-[1.65rem] leading-none tracking-[-0.03em] text-balance">
        {children ?? title}
      </p>
      <p className={cn('text-sm leading-snug text-balance', placeholder ? 'text-accent-ink' : 'text-muted-foreground')}>
        {detail}
      </p>
      {note ? <p className="sr-only">{note}</p> : null}
    </div>
  );
}

export function HomeTrustBar({ locale = 'en' }: { locale?: TrustLocale }) {
  const copy = trustBarCopy(locale);

  return (
    <section aria-label={copy.label} className="border-b border-border bg-surface text-foreground">
      <div className="h-0.5 bg-accent" aria-hidden />
      <div className="gutter mx-auto grid max-w-[120rem] items-center gap-6 py-6 sm:py-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-10 lg:py-8">
        <figure
          data-george-placeholder="crew-photo"
          className="flex items-center gap-4"
        >
          <div
            aria-hidden
            className="grid h-[6.75rem] w-[5.25rem] shrink-0 place-items-center border border-dashed border-foreground/35 bg-background text-muted-foreground"
          >
            <PhotoMark />
          </div>
          <figcaption className="min-w-[9.5rem]">
            <p className="eyebrow text-muted-foreground">{copy.crewLabel}</p>
            <p className="mt-2 text-sm leading-snug text-accent-ink">{copy.crewDetail}</p>
            <p className="sr-only">{copy.crewNote}</p>
          </figcaption>
        </figure>

        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          <li>
            <Fact kicker={copy.familyKicker} title={copy.familyTitle} detail={copy.familyDetail} />
          </li>
          <li>
            <a
              href={trustBar.reviewHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.reviewsAria}
              className="group block h-full rounded-sm transition-colors hover:text-accent-ink"
            >
              <Fact
                kicker={copy.reviewsKicker}
                title={copy.reviewsTitle}
                detail={copy.reviewsDetail}
              >
                <span className="inline-flex items-center gap-2">
                  <Star className="size-4 fill-accent text-accent" aria-hidden />
                  {copy.reviewsTitle}
                </span>
              </Fact>
            </a>
          </li>
          <li>
            <Fact kicker={copy.workKicker} title={copy.workTitle} detail={copy.workDetail} />
          </li>
          <li>
            <Fact
              placeholder
              kicker={copy.registrationKicker}
              title={copy.registrationTitle}
              detail={copy.registrationDetail}
              note={copy.registrationNote}
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
