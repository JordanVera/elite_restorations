'use client';

import { useActionState } from 'react';

import type { PortalLookupFormState } from '@/lib/selections/portal-access';
import { portalCopy, type PortalLocale } from '@/lib/selections/portal-copy';
import { portalLookupAction } from '@/server/portal/access-actions';

const fieldClass =
  'h-12 w-full rounded-[8px] border border-input bg-white px-3 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 disabled:opacity-60';

export function PortalLookupForm({ locale, linkInvalid }: { locale: PortalLocale; linkInvalid: boolean }) {
  const initial: PortalLookupFormState = {
    phase: 'form',
    locale,
    email: '',
    quoteNumber: '',
    message: '',
    error: '',
  };
  const [state, action, pending] = useActionState(portalLookupAction, initial);
  const active = portalCopy(state.locale).lookup;
  const showLinkError = linkInvalid && state.phase === 'form' && !state.error;

  return (
    <form action={action} className="grid gap-4" noValidate={state.phase === 'code'}>
      <input type="hidden" name="lang" value={state.locale || locale} />
      <input type="hidden" name="step" value={state.phase === 'code' ? 'code' : 'lookup'} />
      {state.phase === 'code' ? <input type="hidden" name="quoteNumber" value={state.quoteNumber} /> : null}

      {state.message ? (
        <p role="status" className="text-sm leading-relaxed text-foreground">
          {state.message}
        </p>
      ) : null}
      {state.error ? (
        <p id="portal-lookup-error" role="alert" className="text-sm leading-relaxed text-accent-ink">
          {state.error}
        </p>
      ) : null}
      {showLinkError ? (
        <p role="alert" className="text-sm leading-relaxed text-accent-ink">
          {active.linkInvalid}
        </p>
      ) : null}

      {state.phase === 'code' ? (
        <>
          <input type="hidden" name="email" value={state.email} />
          <p className="text-sm text-muted-foreground">{state.email}</p>
          <div className="grid gap-1.5">
            <label htmlFor="portal-code" className="text-sm font-medium">
              {active.codeLabel}
            </label>
            <input
              id="portal-code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoCapitalize="none"
              spellCheck={false}
              pattern="[0-9]{6}"
              maxLength={6}
              required
              aria-invalid={state.error ? true : undefined}
              aria-describedby={state.error ? 'portal-lookup-error portal-code-hint' : 'portal-code-hint'}
              className={fieldClass}
            />
            <p id="portal-code-hint" className="text-xs leading-relaxed text-muted-foreground">
              {active.codeHint}
            </p>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 w-full items-center justify-center rounded-[8px] bg-foreground px-4 text-base font-medium text-white disabled:opacity-60"
          >
            {pending ? active.checking : active.codeSubmit}
          </button>
          <a href={locale === 'es' ? '/portal?lang=es' : '/portal'} className="text-center text-sm font-medium underline-offset-4 hover:underline">
            {active.differentEmail}
          </a>
        </>
      ) : (
        <>
          <div className="grid gap-1.5">
            <label htmlFor="portal-email" className="text-sm font-medium">
              {active.emailLabel}
            </label>
            <input
              id="portal-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={254}
              required
              defaultValue={state.email}
              aria-invalid={state.error ? true : undefined}
              aria-describedby={state.error ? 'portal-lookup-error' : undefined}
              className={fieldClass}
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="portal-quote" className="text-sm font-medium">
              {active.quoteLabel}
            </label>
            <input
              id="portal-quote"
              name="quoteNumber"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={40}
              defaultValue={state.quoteNumber}
              aria-describedby="portal-quote-hint"
              className={fieldClass}
            />
            <p id="portal-quote-hint" className="text-xs leading-relaxed text-muted-foreground">
              {active.quoteHint}
            </p>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 w-full items-center justify-center rounded-[8px] bg-foreground px-4 text-base font-medium text-white disabled:opacity-60"
          >
            {pending ? active.sending : active.submit}
          </button>
        </>
      )}
    </form>
  );
}
