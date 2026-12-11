'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';

import { IconArrowUpRight } from '@/components/icons';
import { buttonVariants } from '@/components/ui/button-variants';
import {
  CONSULTATION_DELAY_MS,
  consultationCopy,
  consultationHref,
  readDismissal,
  scrollPastThreshold,
  writeDismissal,
  type ConsultationLocale,
} from '@/lib/area-consultation';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function browserStores() {
  return { session: sessionStorage, local: localStorage };
}

export function AreaConsultationPopup({
  areaName,
  locale = 'en',
}: {
  areaName: string;
  locale?: ConsultationLocale;
}) {
  const [open, setOpen] = useState(false);
  const dismissed = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const feeId = useId();
  const copy = consultationCopy(locale, areaName);
  const href = consultationHref(locale, areaName);

  const dismiss = useCallback(() => {
    dismissed.current = true;
    writeDismissal(browserStores());
    setOpen(false);
  }, []);

  useEffect(() => {
    if (readDismissal(browserStores())) return;
    let opened = false;
    let timer = 0;
    const openOnce = () => {
      if (opened || dismissed.current) return;
      opened = true;
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      setOpen(true);
    };
    const onScroll = () => {
      const doc = document.documentElement;
      if (scrollPastThreshold(window.scrollY, doc.scrollHeight, window.innerHeight)) openOnce();
    };
    timer = window.setTimeout(openOnce, CONSULTATION_DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (item) => !item.hasAttribute('disabled'),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open, dismiss]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center px-4 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:items-center sm:p-6 sm:pb-6">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 cursor-default bg-[#16130f]/45 motion-safe:animate-in motion-safe:fade-in-0 motion-reduce:animate-none"
        onClick={dismiss}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={`${bodyId} ${feeId}`}
        tabIndex={-1}
        data-consultation-popup="open"
        className="relative z-[1] max-h-[min(100dvh-7rem,40rem)] w-full max-w-lg overflow-y-auto border border-border bg-background shadow-[0_24px_80px_-32px_rgba(22,19,15,0.45)] outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 motion-safe:duration-300 motion-safe:ease-out-expo motion-reduce:animate-none sm:max-w-xl"
      >
        <div className="h-1 bg-accent" aria-hidden />
        <div className="px-6 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-8">
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow text-accent-ink">{copy.eyebrow}</p>
            <button
              type="button"
              onClick={dismiss}
              aria-label={copy.close}
              className="inline-flex size-11 shrink-0 items-center justify-center text-foreground/70 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <h2 id={titleId} className="font-display t-md mt-4 max-w-[18ch] text-balance">
            {copy.title}
          </h2>
          <p id={bodyId} className="mt-4 max-w-[42ch] text-base leading-relaxed text-muted-foreground">
            {copy.body}
          </p>
          <p id={feeId} className="mt-5 text-sm font-medium tracking-wide text-accent-ink">
            {copy.fee}
          </p>
          <div className="mt-6 flex flex-col items-stretch gap-4">
            <Link
              href={href}
              onClick={dismiss}
              data-slot="button"
              data-variant="accent"
              data-size="lg"
              className={cn(buttonVariants({ variant: 'accent', size: 'lg' }), 'w-full')}
            >
              {copy.cta}
              <IconArrowUpRight className="arrow" />
            </Link>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={site.phone.href}
                className="text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
              >
                {copy.phone} {site.phone.display}
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="text-sm underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
              >
                {copy.dismiss}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
