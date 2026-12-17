'use client';

import { unstable_rethrow } from 'next/navigation';
import { useState, useTransition } from 'react';

import { Button, Card, CardHeader, Field, Notice, TextInput } from '@/components/admin/ui';
import {
  SERVICE_KEYS,
  SERVICE_LABELS,
  emptyDraft,
  type AgreementDraft,
  type ServiceKey,
} from '@/lib/signing/draft';
import { createAgreementAction, updateAgreementAction } from '@/server/signing/actions';

type QuoteHit = {
  id: string;
  quoteNumber: string;
  title: string | null;
  clientName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  cityZip: string;
};

export function AgreementForm({ id, initial }: { id?: string; initial?: AgreementDraft }) {
  const [draft, setDraft] = useState<AgreementDraft>(initial ?? emptyDraft());
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<QuoteHit[]>([]);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  const patch = (next: Partial<AgreementDraft>) => setDraft((current) => ({ ...current, ...next }));
  const toggle = (key: ServiceKey) =>
    setDraft((current) => ({ ...current, services: { ...current.services, [key]: !current.services[key] } }));

  const lookup = (value: string) => {
    setQuery(value);
    const term = value.trim();
    if (term.length < 1) {
      setHits([]);
      return;
    }
    void fetch(`/api/admin/signing/quotes?q=${encodeURIComponent(term)}`)
      .then((response) => (response.ok ? response.json() : []))
      .then((rows: QuoteHit[]) => setHits(Array.isArray(rows) ? rows : []))
      .catch(() => setHits([]));
  };

  const applyQuote = (hit: QuoteHit) => {
    patch({
      jobberQuoteId: hit.id,
      clientNames: hit.clientName || draft.clientNames,
      phone: hit.phone || draft.phone,
      email: hit.email || draft.email,
      propertyAddress: hit.propertyAddress || draft.propertyAddress,
      cityZip: hit.cityZip || draft.cityZip,
    });
    setHits([]);
    setQuery(`${hit.quoteNumber} · ${hit.clientName}`);
  };

  const submit = () => {
    setError(null);
    setSaved(null);
    start(async () => {
      try {
        const result = id ? await updateAgreementAction(id, draft) : await createAgreementAction(draft);
        if (result && !result.ok) setError(result.message);
        else if (result && result.ok) setSaved(result.message);
      } catch (err) {
        unstable_rethrow(err);
        setError(err instanceof Error ? err.message : 'Could not save the agreement.');
      }
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader
          title="Jobber quote"
          description="Optional. A synced quote can fill the client and property lines. You can type them instead."
        />
        <div className="grid gap-3 p-5">
          <Field label="Look up a quote" htmlFor="quote-lookup">
            <TextInput
              id="quote-lookup"
              value={query}
              placeholder="Quote number, client, or address"
              onChange={(event) => lookup(event.target.value)}
            />
          </Field>
          {hits.length ? (
            <ul className="divide-y divide-border rounded-[10px] border border-border">
              {hits.map((hit) => (
                <li key={hit.id}>
                  <button type="button" className="w-full px-3 py-2 text-left text-sm hover:bg-surface-2" onClick={() => applyQuote(hit)}>
                    <span className="font-medium">#{hit.quoteNumber}</span> {hit.clientName}
                    <span className="mt-0.5 block text-muted-foreground">{hit.propertyAddress || hit.title || 'No property on the quote'}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Card>

      <Card>
        <CardHeader title="Agreement lines" description="These values are placed on the blank lines. The agreement text itself stays as written." />
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <Field label="Agreement date" htmlFor="agreement-date" hint="Leave blank to use the date the customer signs.">
            <TextInput id="agreement-date" type="date" value={draft.agreementDate} onChange={(event) => patch({ agreementDate: event.target.value })} />
          </Field>
          <Field label="Date of loss" htmlFor="date-of-loss">
            <TextInput id="date-of-loss" type="date" value={draft.dateOfLoss} onChange={(event) => patch({ dateOfLoss: event.target.value })} />
          </Field>
          <Field label="Client names" htmlFor="client-names" className="sm:col-span-2">
            <TextInput id="client-names" value={draft.clientNames} onChange={(event) => patch({ clientNames: event.target.value })} />
          </Field>
          <Field label="Phone" htmlFor="client-phone">
            <TextInput id="client-phone" value={draft.phone} onChange={(event) => patch({ phone: event.target.value })} />
          </Field>
          <Field label="Email" htmlFor="client-email">
            <TextInput id="client-email" type="email" value={draft.email} onChange={(event) => patch({ email: event.target.value })} />
          </Field>
          <Field label="Property address" htmlFor="property-address" className="sm:col-span-2">
            <TextInput id="property-address" value={draft.propertyAddress} onChange={(event) => patch({ propertyAddress: event.target.value })} />
          </Field>
          <Field label="City and ZIP" htmlFor="city-zip">
            <TextInput id="city-zip" value={draft.cityZip} onChange={(event) => patch({ cityZip: event.target.value })} />
          </Field>
          <Field label="Mortgage company" htmlFor="mortgage">
            <TextInput id="mortgage" value={draft.mortgageCompany} onChange={(event) => patch({ mortgageCompany: event.target.value })} />
          </Field>
          <Field label="Insurance carrier" htmlFor="carrier">
            <TextInput id="carrier" value={draft.insuranceCarrier} onChange={(event) => patch({ insuranceCarrier: event.target.value })} />
          </Field>
          <Field label="Claim number" htmlFor="claim">
            <TextInput id="claim" value={draft.claimNumber} onChange={(event) => patch({ claimNumber: event.target.value })} />
          </Field>
          <Field label="Policy deductible" htmlFor="deductible" hint="Numbers only. The dollar sign is already on the form.">
            <TextInput id="deductible" inputMode="decimal" value={draft.policyDeductible} onChange={(event) => patch({ policyDeductible: event.target.value })} />
          </Field>
          <Field label="Deposit amount" htmlFor="deposit" hint="Leave blank when the deposit is the policy deductible.">
            <TextInput id="deposit" inputMode="decimal" value={draft.depositOverride} onChange={(event) => patch({ depositOverride: event.target.value })} />
          </Field>
        </div>
      </Card>

      <Card>
        <CardHeader title="Services" description="Check every service this agreement covers." />
        <fieldset className="grid gap-2 p-5 sm:grid-cols-2">
          <legend className="sr-only">Services</legend>
          {SERVICE_KEYS.map((key) => (
            <label key={key} className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1 size-4 accent-foreground" checked={draft.services[key]} onChange={() => toggle(key)} />
              <span>{SERVICE_LABELS[key]}</span>
            </label>
          ))}
          {draft.services.other ? (
            <Field label="Other service" htmlFor="other-service" className="sm:col-span-2">
              <TextInput id="other-service" value={draft.servicesOther} onChange={(event) => patch({ servicesOther: event.target.value })} />
            </Field>
          ) : null}
        </fieldset>
      </Card>

      <Card>
        <CardHeader title="Spouse or co-owner" description="Turn this on when a second owner will sign on the same link." />
        <div className="grid gap-4 p-5">
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1 size-4 accent-foreground"
              checked={draft.coOwnerEnabled}
              onChange={(event) => patch({ coOwnerEnabled: event.target.checked })}
            />
            <span>A spouse or co-owner will also sign</span>
          </label>
          {draft.coOwnerEnabled ? (
            <Field label="Co-owner name" htmlFor="co-owner-name">
              <TextInput id="co-owner-name" value={draft.coOwnerName} onChange={(event) => patch({ coOwnerName: event.target.value })} />
            </Field>
          ) : null}
        </div>
      </Card>

      {error ? <Notice tone="danger">{error}</Notice> : null}
      {saved ? <Notice tone="success">{saved}</Notice> : null}
      <div>
        <Button type="button" onClick={submit} disabled={pending}>
          {pending ? 'Saving' : id ? 'Save changes' : 'Save draft'}
        </Button>
      </div>
    </div>
  );
}
