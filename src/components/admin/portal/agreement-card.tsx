'use client';

import { FileText, LoaderCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

import { ActionButton } from '@/components/admin/action-button';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge, Card, CardHeader, Field, Notice, TextInput, buttonClass } from '@/components/admin/ui';
import { formatDateTime } from '@/lib/activity-labels';
import { MAX_AGREEMENT_BYTES, agreementOriginalPath } from '@/lib/agreements/constants';
import type { AdminAgreementSummary } from '@/lib/agreements/types';
import { formatBytes } from '@/lib/selections/uploads';
import { registerAgreementAction, voidAgreementAction } from '@/server/portal/agreement-actions';

type Storage = 'blob' | 'server' | 'none';

function fileId(): string {
  return crypto.randomUUID().replace(/-/g, '');
}

export function AgreementCard({
  portalId,
  editable,
  storage,
  agreement,
}: {
  portalId: string;
  editable: boolean;
  storage: Storage;
  agreement: AdminAgreementSummary | null;
}) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(agreement?.title ?? 'Representation Agreement');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmFile, setConfirmFile] = useState<File | null>(null);
  const signed = agreement?.status === 'SIGNED';

  async function upload(file: File) {
    setConfirmFile(null);
    setPending(true);
    setError(null);
    try {
      if (file.size <= 0 || file.size > MAX_AGREEMENT_BYTES) {
        setError('The PDF must be 10 MB or smaller.');
        return;
      }
      if (storage === 'blob') {
        const pathname = agreementOriginalPath(portalId, fileId());
        const { upload: blobUpload } = await import('@vercel/blob/client');
        const stored = await blobUpload(pathname, file, {
          access: 'private',
          handleUploadUrl: `/api/admin/portals/${portalId}/agreement`,
          contentType: 'application/pdf',
        });
        const result = await registerAgreementAction(portalId, stored.pathname, file.name, title);
        if (!result.ok) {
          setError(result.message);
          return;
        }
      } else {
        const body = new FormData();
        body.set('file', file);
        body.set('title', title);
        const response = await fetch(`/api/admin/portals/${portalId}/agreement`, { method: 'POST', body });
        const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
        if (!response.ok || !data?.ok) {
          setError(data?.message ?? 'The upload failed. Try again.');
          return;
        }
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The upload failed. Try again.');
    } finally {
      setPending(false);
      setConfirmFile(null);
      if (input.current) input.current.value = '';
    }
  }

  function choose(file: File | undefined) {
    if (!file) return;
    if (agreement?.status === 'PENDING') setConfirmFile(file);
    else void upload(file);
  }

  return (
    <Card>
      <CardHeader
        title="Representation Agreement"
        description="Upload the PDF the customer signs in the portal. A signed agreement stays on the record."
        action={
          agreement ? (
            <Badge tone={signed ? 'success' : 'warning'}>{signed ? 'Signed' : 'Pending signature'}</Badge>
          ) : (
            <Badge>Not uploaded</Badge>
          )
        }
      />
      <div className="grid gap-4 p-5">
        {agreement ? <AgreementFacts agreement={agreement} /> : null}
        {signed ? (
          <p className="text-sm text-muted-foreground">A signed agreement cannot be replaced or overwritten.</p>
        ) : null}
        {editable && !signed ? (
          storage === 'none' ? (
            <Notice tone="warning">File uploads are not configured, so an agreement cannot be added on this server.</Notice>
          ) : (
            <form
              className="grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                const file = input.current?.files?.[0];
                if (file) choose(file);
              }}
            >
              <Field label="Title" htmlFor="agreement-title" hint="Shown to the customer above the PDF.">
                <TextInput id="agreement-title" value={title} maxLength={140} onChange={(event) => setTitle(event.target.value)} />
              </Field>
              <Field label={agreement ? 'Replacement PDF' : 'Agreement PDF'} htmlFor="agreement-file" hint="PDF only, up to 10 MB.">
                <input
                  ref={input}
                  id="agreement-file"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="block w-full text-sm file:mr-3 file:rounded-[8px] file:border file:border-input file:bg-white file:px-3 file:py-2 file:text-sm file:font-medium"
                  onChange={(event) => choose(event.target.files?.[0])}
                />
              </Field>
              {agreement?.status === 'PENDING' ? (
                <ActionButton
                  action={() => voidAgreementAction(portalId)}
                  variant="danger-outline"
                  size="sm"
                  confirm={{
                    title: 'Remove the unsigned agreement?',
                    description: 'The customer will no longer see this PDF. You can upload a different one afterward.',
                    confirmLabel: 'Remove',
                    danger: true,
                  }}
                >
                  Remove unsigned agreement
                </ActionButton>
              ) : null}
            </form>
          )
        ) : null}
        {pending ? (
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" /> Uploading the PDF
          </p>
        ) : null}
        {error ? <Notice tone="danger">{error}</Notice> : null}
      </div>
      <ConfirmDialog
        open={Boolean(confirmFile)}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmFile(null);
            if (input.current) input.current.value = '';
          }
        }}
        title="Replace the unsigned agreement?"
        description="The current PDF will be marked void. The customer will see the new file instead. A signed agreement cannot be replaced this way."
        confirmLabel="Replace"
        danger
        onConfirm={() => {
          const file = confirmFile;
          if (file) void upload(file);
        }}
      />
    </Card>
  );
}

function AgreementFacts({ agreement }: { agreement: AdminAgreementSummary }) {
  const originalHref = `/api/admin/agreements/${agreement.id}?which=original&download=1`;
  const signedHref = `/api/admin/agreements/${agreement.id}?which=signed&download=1`;
  return (
    <div className="grid gap-3 text-sm">
      <p className="font-medium">{agreement.title}</p>
      <dl className="grid gap-2 sm:grid-cols-2">
        <Fact label="File" value={`${agreement.originalFilename} · ${formatBytes(agreement.originalSizeBytes)}`} />
        <Fact label="Original SHA-256" value={agreement.originalSha256} mono />
        {agreement.status === 'SIGNED' ? (
          <>
            <Fact label="Signer" value={agreement.signerName || '—'} />
            <Fact label="Signed" value={agreement.signedAt ? formatDateTime(new Date(agreement.signedAt)) : '—'} />
            <Fact label="IP address" value={agreement.signerIp || '—'} />
            <Fact label="Signature" value={agreement.signatureMode === 'DRAW' ? 'Drawn' : agreement.signatureMode === 'TYPE' ? 'Typed' : '—'} />
            {agreement.signerEmail ? <Fact label="Email" value={agreement.signerEmail} /> : null}
            <Fact label="Signed SHA-256" value={agreement.signedSha256 || '—'} mono />
          </>
        ) : null}
      </dl>
      <div className="flex flex-wrap gap-2">
        <a className={buttonClass('secondary', 'sm')} href={originalHref}>
          <FileText /> Unsigned PDF
        </a>
        {agreement.status === 'SIGNED' ? (
          <a className={buttonClass('primary', 'sm')} href={signedHref}>
            <FileText /> Signed PDF
          </a>
        ) : null}
      </div>
    </div>
  );
}

function Fact({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.75rem] text-muted-foreground">{label}</dt>
      <dd className={mono ? 'mt-0.5 font-mono text-[0.72rem] break-all' : 'mt-0.5 break-words'}>{value}</dd>
    </div>
  );
}
