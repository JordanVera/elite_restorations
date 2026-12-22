import type { ReactNode } from 'react';
import { IconStar } from '@/components/icons';

import { trustBar, trustBarCopy, type TrustLocale } from '@/lib/trust-bar';

function Fact({
  kicker,
  title,
  detail,
  children,
}: {
  kicker: string;
  title: string;
  detail: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex h-full min-w-0 flex-col gap-2">
      <p className="whitespace-pre-line text-[0.75rem] font-medium uppercase leading-[1.35] tracking-[0.18em] text-muted-foreground sm:min-h-[2.7em] md:text-[0.68rem]">
        {kicker}
      </p>
      <p className="font-display text-[1.65rem] leading-none tracking-[-0.03em] text-balance">
        {children ?? title}
      </p>
      <p className="text-sm leading-snug text-balance text-muted-foreground">{detail}</p>
    </div>
  );
}

export function HomeTrustBar({ locale = 'en' }: { locale?: TrustLocale }) {
  const copy = trustBarCopy(locale);

  return (
    <section aria-label={copy.label} className="border-b border-border bg-surface text-foreground">
      <div className="h-0.5 bg-accent" aria-hidden />
      <div className="gutter mx-auto max-w-[120rem] py-6 sm:py-7 lg:py-8">
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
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
                  <IconStar className="size-4 fill-accent text-accent" aria-hidden />
                  {copy.reviewsTitle}
                </span>
              </Fact>
            </a>
          </li>
          <li>
            <Fact kicker={copy.workKicker} title={copy.workTitle} detail={copy.workDetail} />
          </li>
        </ul>
      </div>
    </section>
  );
}
