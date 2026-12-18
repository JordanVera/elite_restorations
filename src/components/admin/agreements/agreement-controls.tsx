'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { ActionButton } from '@/components/admin/action-button';
import { Button, Card, CardHeader, Field, Notice, TextInput } from '@/components/admin/ui';
import { SignaturePad, signatureScriptStyle } from '@/components/signing/signature-pad';
import { extendAgreementLinkAction, rotateAgreementLinkAction, sendAgreementAction, voidAgreementLinkAction } from '@/server/signing/actions';

export function AgreementLinkCard({
  id,
  status,
  url,
  expiresLabel,
}: {
  id: string;
  status: string;
  url: string | null;
  expiresLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (!url) return;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  const voided = status === 'VOIDED';
  return (
    <Card>
      <CardHeader
        title="Customer link"
        description={
          voided
            ? 'This link is void. The customer cannot open it.'
            : status === 'DRAFT'
              ? 'Save is done. Send the link before the customer can open it.'
              : `The link expires ${expiresLabel}. Send it only to the customer.`
        }
      />
      <div className="grid gap-3 p-5">
        {url && !voided ? (
          <input readOnly value={url} onFocus={(event) => event.currentTarget.select()} aria-label="Signing link" className="h-10 w-full rounded-[8px] border border-input bg-surface-2/50 px-3 font-mono text-xs" />
        ) : null}
        <div className="flex flex-wrap gap-2">
          {url && !voided ? (
            <Button type="button" variant="secondary" onClick={copy}>
              {copied ? <Check /> : <Copy />}
              {copied ? 'Copied' : 'Copy link'}
            </Button>
          ) : null}
          {status === 'DRAFT' || status === 'SENT' || status === 'VIEWED' ? (
            <ActionButton action={() => sendAgreementAction(id)} variant="primary" pendingLabel="Sending">
              {status === 'DRAFT' ? 'Send link' : 'Mark as sent'}
            </ActionButton>
          ) : null}
          {!voided ? (
            <ActionButton action={() => rotateAgreementLinkAction(id)} pendingLabel="Rotating">
              Rotate link
            </ActionButton>
          ) : null}
          {status !== 'SIGNED' && status !== 'VOIDED' ? (
            <ActionButton action={() => extendAgreementLinkAction(id)} pendingLabel="Extending">
              Extend 30 days
            </ActionButton>
          ) : null}
          {!voided ? (
            <ActionButton
              action={() => voidAgreementLinkAction(id)}
              variant="danger-outline"
              pendingLabel="Voiding"
              confirm={{
                title: 'Void this link?',
                description: 'The customer will no longer be able to open it. The record and any signed PDF stay in this dashboard.',
                confirmLabel: 'Void link',
                danger: true,
              }}
            >
              Void link
            </ActionButton>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export function CountersignCard({ id }: { id: string }) {
  const [mode, setMode] = useState<'DRAW' | 'TYPE'>('DRAW');
  const [typed, setTyped] = useState('');
  const [png, setPng] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const ready = name.trim().length > 1 && (mode === 'DRAW' ? Boolean(png) : typed.trim().length > 1);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready || pending) return;
    setPending(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/agreements/${id}/countersign`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          signerName: name,
          signatureMode: mode,
          signaturePngBase64: mode === 'DRAW' ? (png ?? '') : '',
          signatureText: mode === 'TYPE' ? typed : '',
        }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      setMessage({ ok: Boolean(data?.ok), text: data?.message || 'The countersignature could not be saved.' });
      if (data?.ok) window.location.reload();
    } catch {
      setMessage({ ok: false, text: 'The countersignature could not be saved.' });
    } finally {
      setPending(false);
    }
  }

  return (
    <Card>
      <CardHeader title="Countersign" description="Add the Elite Restorations signature after the customer has signed. The customer is not emailed." />
      <form className="grid gap-3 p-5" onSubmit={submit}>
        <Field label="Your name" htmlFor="elite-name">
          <TextInput id="elite-name" value={name} onChange={(event) => setName(event.target.value)} />
        </Field>
        <div className="inline-flex w-full rounded-[8px] border border-border bg-white p-0.5 text-sm sm:w-auto">
          {(['DRAW', 'TYPE'] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={`flex-1 rounded-[6px] px-3 py-2 sm:flex-none ${mode === option ? 'bg-foreground text-white' : 'text-muted-foreground'}`}
              onClick={() => setMode(option)}
            >
              {option === 'DRAW' ? 'Draw signature' : 'Type signature'}
            </button>
          ))}
        </div>
        {mode === 'DRAW' ? (
          <SignaturePad label="Sign with a finger or a mouse." clearLabel="Clear" onChange={setPng} />
        ) : (
          <div className="grid gap-2">
            <TextInput value={typed} maxLength={80} placeholder="Your signature" onChange={(event) => setTyped(event.target.value)} aria-label="Typed signature" />
            <p className="min-h-14 border-b border-foreground/30 px-1 text-3xl" style={signatureScriptStyle}>
              {typed || ' '}
            </p>
          </div>
        )}
        {message ? <Notice tone={message.ok ? 'success' : 'danger'}>{message.text}</Notice> : null}
        <Button type="submit" disabled={!ready || pending}>
          {pending ? 'Saving' : 'Countersign'}
        </Button>
      </form>
    </Card>
  );
}
