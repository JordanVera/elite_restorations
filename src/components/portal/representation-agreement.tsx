'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button, Notice, TextInput } from '@/components/admin/ui';
import { hashSnippet } from '@/lib/agreements/constants';
import { agreementCopy, type AgreementSignError } from '@/lib/agreements/copy';
import type { CustomerAgreementSummary } from '@/lib/agreements/types';
import type { PortalLocale } from '@/lib/selections/portal-copy';
import { formatDateTime } from '@/lib/activity-labels';

const scriptStyle = {
  fontFamily: '"Segoe Script", "Brush Script MT", "Apple Chancery", "Snell Roundhand", cursive',
} as const;

type Point = { x: number; y: number };

export function RepresentationAgreement({
  token,
  locale,
  agreement,
}: {
  token: string;
  locale: PortalLocale;
  agreement: CustomerAgreementSummary;
}) {
  const copy = agreementCopy(locale);
  const router = useRouter();
  const [signed, setSigned] = useState<CustomerAgreementSummary | null>(agreement.status === 'SIGNED' ? agreement : null);
  const active = signed ?? agreement;
  const which = active.status === 'SIGNED' ? 'signed' : 'original';
  const pdfHref = `/api/portal/${encodeURIComponent(token)}/agreement?which=${which}`;

  return (
    <section aria-labelledby="representation-agreement-heading" className="mt-8 rounded-[12px] border border-border bg-white p-4 sm:p-5">
      <h2 id="representation-agreement-heading" className="text-lg font-semibold tracking-tight">
        {copy.heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-foreground/85">{agreement.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{signed ? copy.signedBody : copy.intro}</p>
      <p className="mt-2 text-sm leading-relaxed text-foreground/80">{copy.legal}</p>
      <div className="mt-4 overflow-hidden rounded-[10px] border border-border bg-surface-2/40">
        <iframe title={copy.viewerTitle} src={pdfHref} className="h-[min(70dvh,640px)] min-h-72 w-full bg-white" />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <a href={pdfHref} target="_blank" rel="noreferrer" className="font-medium underline">
          {copy.openPdf}
        </a>
        {signed ? (
          <a href={`${pdfHref}&download=1`} className="font-medium underline">
            {copy.downloadSigned}
          </a>
        ) : (
          <a href={`${pdfHref}&download=1`} className="font-medium underline">
            {copy.downloadOriginal}
          </a>
        )}
      </div>
      {signed ? (
        <div className="mt-5 rounded-[10px] border border-emerald-700/15 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          <p className="font-medium">{copy.signedTitle}</p>
          <p className="mt-1">
            {copy.signedAt}: {signed.signedAt ? formatDateTime(new Date(signed.signedAt)) : ''}
            {signed.signerName ? ` · ${signed.signerName}` : ''}
          </p>
          {signed.signedSha256 ? (
            <p className="mt-1 font-mono text-xs break-all">
              {copy.hashLabel}: {hashSnippet(signed.signedSha256)}
            </p>
          ) : null}
        </div>
      ) : (
        <SignForm
          token={token}
          locale={locale}
          onSigned={(next) => {
            setSigned({ ...next, title: agreement.title, originalFilename: agreement.originalFilename });
            router.refresh();
          }}
        />
      )}
    </section>
  );
}

function SignForm({
  token,
  locale,
  onSigned,
}: {
  token: string;
  locale: PortalLocale;
  onSigned: (agreement: CustomerAgreementSummary) => void;
}) {
  const copy = agreementCopy(locale);
  const [consent, setConsent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<'DRAW' | 'TYPE'>('DRAW');
  const [typed, setTyped] = useState('');
  const [png, setPng] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ready = consent && name.trim().length > 1 && (mode === 'DRAW' ? Boolean(png) : typed.trim().length > 1);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready || pending) return;
    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/portal/${encodeURIComponent(token)}/agreement/sign`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          consentAccepted: consent,
          signerName: name,
          signerEmail: email,
          signatureMode: mode,
          signaturePngBase64: mode === 'DRAW' ? (png ?? '') : '',
          signatureText: mode === 'TYPE' ? typed : '',
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: AgreementSignError;
        agreementId?: string;
        signedAt?: string;
        signedSha256?: string;
      } | null;
      if (!response.ok || !data?.ok || !data.agreementId || !data.signedAt || !data.signedSha256) {
        const code = data?.error ?? (response.status === 429 ? 'rate' : 'generic');
        setError(copy.errors[code] ?? copy.errors.generic);
        return;
      }
      onSigned({
        id: data.agreementId,
        title: '',
        status: 'SIGNED',
        originalFilename: '',
        signerName: name.trim(),
        signedAt: data.signedAt,
        signedSha256: data.signedSha256,
      });
    } catch {
      setError(copy.errors.generic);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-5 grid gap-4" onSubmit={submit}>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          className="mt-1 size-4 shrink-0 accent-foreground"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        <span>
          {copy.consent}
          <span className="mt-1 block text-xs text-muted-foreground">{copy.consentVersion}</span>
        </span>
      </label>
      <label className="grid gap-1.5 text-sm font-medium" htmlFor="agreement-printed-name">
        {copy.printedName}
        <TextInput
          id="agreement-printed-name"
          name="name"
          autoComplete="name"
          value={name}
          maxLength={120}
          onChange={(event) => setName(event.target.value)}
        />
        <span className="text-xs font-normal text-muted-foreground">{copy.printedNameHint}</span>
      </label>
      <label className="grid gap-1.5 text-sm font-medium" htmlFor="agreement-email">
        {copy.email}
        <TextInput
          id="agreement-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          maxLength={200}
          onChange={(event) => setEmail(event.target.value)}
        />
        <span className="text-xs font-normal text-muted-foreground">{copy.emailHint}</span>
      </label>
      <div className="grid gap-2">
        <div className="inline-flex w-full rounded-[8px] border border-border bg-white p-0.5 text-sm sm:w-auto" role="group" aria-label={copy.heading}>
          {(['DRAW', 'TYPE'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              className={`flex-1 rounded-[6px] px-3 py-2 sm:flex-none ${mode === option ? 'bg-foreground text-white' : 'text-muted-foreground'}`}
              onClick={() => {
                setMode(option);
                if (option === 'DRAW') setTyped('');
                else setPng(null);
              }}
            >
              {option === 'DRAW' ? copy.draw : copy.type}
            </button>
          ))}
        </div>
        {mode === 'DRAW' ? (
          <SignaturePad label={copy.drawHint} clearLabel={copy.clear} onChange={setPng} />
        ) : (
          <div className="grid gap-2">
            <label className="grid gap-1.5 text-sm" htmlFor="agreement-typed-signature">
              {copy.typeHint}
              <TextInput
                id="agreement-typed-signature"
                value={typed}
                maxLength={80}
                placeholder={copy.typePlaceholder}
                onChange={(event) => setTyped(event.target.value)}
              />
            </label>
            <p aria-hidden={!typed} className="min-h-14 border-b border-foreground/30 px-1 text-3xl leading-tight text-foreground" style={scriptStyle}>
              {typed || ' '}
            </p>
          </div>
        )}
      </div>
      {error ? (
        <Notice tone="danger">
          <span role="alert">{error}</span>
        </Notice>
      ) : null}
      <Button type="submit" disabled={!ready || pending} className="w-full sm:w-auto">
        {pending ? copy.signing : copy.sign}
      </Button>
    </form>
  );
}

function SignaturePad({
  label,
  clearLabel,
  onChange,
}: {
  label: string;
  clearLabel: string;
  onChange: (png: string | null) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Point[][]>([]);
  const current = useRef<Point[]>([]);
  const drawing = useRef(false);

  function paint() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2.25;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#241c16';
    const all = current.current.length ? [...strokes.current, current.current] : strokes.current;
    for (const stroke of all) {
      if (!stroke.length) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) ctx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
      for (const point of stroke.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.stroke();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      paint();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function point(event: React.PointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function publish() {
    const canvas = canvasRef.current;
    onChange(strokes.current.length && canvas ? canvas.toDataURL('image/png') : null);
  }

  return (
    <div className="grid gap-2">
      <p className="text-sm text-muted-foreground">{label}</p>
      <canvas
        ref={canvasRef}
        aria-label={label}
        className="h-40 w-full touch-none rounded-[10px] border border-input bg-white"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drawing.current = true;
          current.current = [point(event)];
          paint();
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return;
          current.current = [...current.current, point(event)];
          paint();
        }}
        onPointerUp={(event) => {
          if (!drawing.current) return;
          drawing.current = false;
          const stroke = [...current.current, point(event)];
          current.current = [];
          if (stroke.length) strokes.current = [...strokes.current, stroke];
          paint();
          publish();
        }}
        onPointerCancel={() => {
          drawing.current = false;
          current.current = [];
          paint();
        }}
      />
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="w-full sm:w-auto"
        onClick={() => {
          strokes.current = [];
          current.current = [];
          drawing.current = false;
          paint();
          onChange(null);
        }}
      >
        {clearLabel}
      </Button>
    </div>
  );
}
