'use client';

import { useState } from 'react';

import { Button, Notice, TextInput } from '@/components/admin/ui';
import { SignaturePad, signatureScriptStyle } from '@/components/signing/signature-pad';
import { signingCopy, type SigningErrorCode } from '@/lib/signing/copy';
import { INITIAL_KEYS, INITIAL_LABELS, type InitialKey } from '@/lib/signing/draft';

type Mode = 'DRAW' | 'TYPE';

function SignatureChoice({
  legend,
  mode,
  typed,
  onMode,
  onTyped,
  onPng,
}: {
  legend: string;
  mode: Mode;
  typed: string;
  onMode: (mode: Mode) => void;
  onTyped: (value: string) => void;
  onPng: (png: string | null) => void;
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="inline-flex w-full rounded-[8px] border border-border bg-white p-0.5 text-sm sm:w-auto" role="group">
        {(['DRAW', 'TYPE'] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            className={`flex-1 rounded-[6px] px-3 py-2 sm:flex-none ${mode === option ? 'bg-foreground text-white' : 'text-muted-foreground'}`}
            onClick={() => onMode(option)}
          >
            {option === 'DRAW' ? signingCopy.draw : signingCopy.type}
          </button>
        ))}
      </div>
      {mode === 'DRAW' ? (
        <SignaturePad label={signingCopy.drawHint} clearLabel={signingCopy.clear} onChange={onPng} />
      ) : (
        <div className="grid gap-2">
          <label className="grid gap-1.5 text-sm" htmlFor={`${legend}-typed`}>
            {signingCopy.typeHint}
            <TextInput id={`${legend}-typed`} value={typed} maxLength={80} placeholder={signingCopy.typePlaceholder} onChange={(event) => onTyped(event.target.value)} />
          </label>
          <p aria-hidden={!typed} className="min-h-14 border-b border-foreground/30 px-1 text-3xl leading-tight" style={signatureScriptStyle}>
            {typed || ' '}
          </p>
        </div>
      )}
    </fieldset>
  );
}

export function SignForm({
  token,
  coOwnerEnabled,
  coOwnerName,
  transactionLabel,
  cancelLabel,
}: {
  token: string;
  coOwnerEnabled: boolean;
  coOwnerName: string;
  transactionLabel: string;
  cancelLabel: string;
}) {
  const [disclosure, setDisclosure] = useState(false);
  const [consent, setConsent] = useState(false);
  const [name, setName] = useState('');
  const [initials, setInitials] = useState<Record<InitialKey, string>>({ deductible: '', estimateFee: '', liquidated: '', disclosure: '' });
  const [mode, setMode] = useState<Mode>('DRAW');
  const [typed, setTyped] = useState('');
  const [png, setPng] = useState<string | null>(null);
  const [coName, setCoName] = useState(coOwnerName);
  const [coMode, setCoMode] = useState<Mode>('DRAW');
  const [coTyped, setCoTyped] = useState('');
  const [coPng, setCoPng] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ signedAt: string; signedSha256: string } | null>(null);

  const initialsReady = INITIAL_KEYS.every((key) => initials[key].trim().length > 0);
  const signatureReady = mode === 'DRAW' ? Boolean(png) : typed.trim().length > 1;
  const coReady = !coOwnerEnabled || (coName.trim().length > 1 && (coMode === 'DRAW' ? Boolean(coPng) : coTyped.trim().length > 1));
  const ready = disclosure && consent && name.trim().length > 1 && initialsReady && signatureReady && coReady;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready || pending) return;
    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/sign/${encodeURIComponent(token)}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          consentAccepted: consent,
          disclosureAccepted: disclosure,
          signerName: name,
          initials,
          signatureMode: mode,
          signaturePngBase64: mode === 'DRAW' ? (png ?? '') : '',
          signatureText: mode === 'TYPE' ? typed : '',
          coOwnerName: coOwnerEnabled ? coName : '',
          coOwnerSignatureMode: coOwnerEnabled ? coMode : '',
          coOwnerSignaturePngBase64: coOwnerEnabled && coMode === 'DRAW' ? (coPng ?? '') : '',
          coOwnerSignatureText: coOwnerEnabled && coMode === 'TYPE' ? coTyped : '',
        }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: SigningErrorCode; signedAt?: string; signedSha256?: string } | null;
      if (!response.ok || !data?.ok || !data.signedAt || !data.signedSha256) {
        const code = data?.error ?? (response.status === 429 ? 'rate' : 'generic');
        setError(signingCopy.errors[code] ?? signingCopy.errors.generic);
        return;
      }
      setDone({ signedAt: data.signedAt, signedSha256: data.signedSha256 });
    } catch {
      setError(signingCopy.errors.generic);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="mt-5 rounded-[10px] border border-emerald-700/15 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
        <p className="font-medium">{signingCopy.signedTitle}</p>
        <p className="mt-1">{signingCopy.signedBody}</p>
        <p className="mt-2 font-mono text-xs break-all">
          {signingCopy.hashLabel}: {done.signedSha256}
        </p>
        <a className="mt-3 inline-block font-medium underline" href={`/api/sign/${encodeURIComponent(token)}/pdf?download=1`}>
          {signingCopy.downloadSigned}
        </a>
      </div>
    );
  }

  const pdf = `/api/sign/${encodeURIComponent(token)}/pdf`;

  return (
    <form className="mt-6 grid gap-5" onSubmit={submit}>
      <section className="rounded-[12px] border border-border bg-white p-4" aria-labelledby="disclosure-heading">
        <h2 id="disclosure-heading" className="text-base font-semibold">
          {signingCopy.disclosureTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{signingCopy.disclosureBody}</p>
        <div className="mt-3 overflow-hidden rounded-[10px] border border-border">
          <iframe title={signingCopy.disclosureViewer} src={`${pdf}#page=6`} className="h-[min(70dvh,720px)] min-h-80 w-full bg-white" />
        </div>
        <a className="mt-2 inline-block text-sm font-medium underline" href={`${pdf}#page=6`} target="_blank" rel="noreferrer">
          {signingCopy.disclosureOpen}
        </a>
        <label className="mt-4 flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" className="mt-1 size-4 shrink-0 accent-foreground" checked={disclosure} onChange={(event) => setDisclosure(event.target.checked)} />
          <span>{signingCopy.disclosureCheck}</span>
        </label>
      </section>

      <section className="grid gap-3">
        <h2 className="text-base font-semibold">{signingCopy.initialsTitle}</h2>
        <p className="text-sm text-muted-foreground">{signingCopy.initialsHint}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {INITIAL_KEYS.map((key) => (
            <label key={key} className="grid gap-1.5 text-sm font-medium" htmlFor={`initial-${key}`}>
              {INITIAL_LABELS[key]}
              <TextInput
                id={`initial-${key}`}
                value={initials[key]}
                maxLength={8}
                autoCapitalize="characters"
                onChange={(event) => setInitials((current) => ({ ...current, [key]: event.target.value }))}
              />
            </label>
          ))}
        </div>
      </section>

      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" className="mt-1 size-4 shrink-0 accent-foreground" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        <span>
          {signingCopy.consent}
          <span className="mt-1 block text-xs text-muted-foreground">{signingCopy.consentVersion}</span>
        </span>
      </label>

      <label className="grid gap-1.5 text-sm font-medium" htmlFor="signer-name">
        {signingCopy.printedName}
        <TextInput id="signer-name" autoComplete="name" value={name} maxLength={120} onChange={(event) => setName(event.target.value)} />
        <span className="text-xs font-normal text-muted-foreground">{signingCopy.printedNameHint}</span>
      </label>
      <SignatureChoice
        legend="Your signature"
        mode={mode}
        typed={typed}
        onMode={(next) => {
          setMode(next);
          if (next === 'DRAW') setTyped('');
          else setPng(null);
        }}
        onTyped={setTyped}
        onPng={setPng}
      />

      {coOwnerEnabled ? (
        <section className="grid gap-3 rounded-[12px] border border-border bg-white p-4">
          <h2 className="text-base font-semibold">{signingCopy.coOwnerTitle}</h2>
          <p className="text-sm text-muted-foreground">{signingCopy.coOwnerBody}</p>
          <label className="grid gap-1.5 text-sm font-medium" htmlFor="co-owner-sign-name">
            {signingCopy.printedName}
            <TextInput id="co-owner-sign-name" value={coName} maxLength={120} onChange={(event) => setCoName(event.target.value)} />
          </label>
          <SignatureChoice
            legend={signingCopy.coOwnerTitle}
            mode={coMode}
            typed={coTyped}
            onMode={(next) => {
              setCoMode(next);
              if (next === 'DRAW') setCoTyped('');
              else setCoPng(null);
            }}
            onTyped={setCoTyped}
            onPng={setCoPng}
          />
        </section>
      ) : null}

      <p className="text-sm leading-relaxed text-muted-foreground">
        {signingCopy.cancelIntro} {transactionLabel}. {signingCopy.cancelMiddle} {cancelLabel}. {signingCopy.cancelEnd}
      </p>

      {error ? (
        <Notice tone="danger">
          <span role="alert">{error}</span>
        </Notice>
      ) : null}
      <Button type="submit" disabled={!ready || pending} className="w-full sm:w-auto">
        {pending ? signingCopy.signing : signingCopy.sign}
      </Button>
    </form>
  );
}
