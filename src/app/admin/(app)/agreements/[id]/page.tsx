import { notFound } from 'next/navigation';

import { AgreementForm } from '@/components/admin/agreements/agreement-form';
import { AgreementLinkCard, CountersignCard } from '@/components/admin/agreements/agreement-controls';
import { Badge, Card, CardHeader, PageHeader } from '@/components/admin/ui';
import { formatDateTime } from '@/lib/activity-labels';
import { signingStatusLabel } from '@/lib/signing/access';
import { requireAdmin } from '@/server/auth/session';
import { loadSigningRequest } from '@/server/signing/store';

export const metadata = { title: 'Agreement' };

export default async function AgreementDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin('manage_portals');
  const { id } = await params;
  const row = await loadSigningRequest(id);
  if (!row) notFound();
  const editable = row.status === 'DRAFT' || row.status === 'SENT' || row.status === 'VIEWED';
  const preview = row.hasSignedFile ? 'signed' : 'preview';

  return (
    <>
      <PageHeader
        title={row.fields.clientNames || 'Agreement'}
        description={row.fields.propertyAddress || 'Representation agreement'}
        actions={<Badge tone={row.status === 'SIGNED' ? 'success' : row.status === 'VOIDED' || row.status === 'EXPIRED' ? 'danger' : 'info'}>{signingStatusLabel(row.status)}</Badge>}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-6">
          <Card>
            <CardHeader title="Filled agreement" description="Preview uses the current job lines. After signing, this is the signed PDF." />
            <div className="p-5">
              <iframe title="Agreement preview" src={`/api/admin/agreements/${row.id}/file?which=${preview}`} className="h-[min(70dvh,640px)] min-h-72 w-full rounded-[10px] border border-border bg-white" />
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <a className="font-medium underline" href={`/api/admin/agreements/${row.id}/file?which=preview`} target="_blank" rel="noreferrer">
                  Preview filled PDF
                </a>
                {row.hasSignedFile ? (
                  <a className="font-medium underline" href={`/api/admin/agreements/${row.id}/file?which=signed&download=1`}>
                    Download signed PDF
                  </a>
                ) : null}
              </div>
            </div>
          </Card>
          {editable ? <AgreementForm id={row.id} initial={row.fields} /> : null}
          {row.status === 'SIGNED' ? <CountersignCard id={row.id} /> : null}
        </div>
        <div className="grid content-start gap-6">
          <AgreementLinkCard id={row.id} status={row.status} url={row.url} expiresLabel={formatDateTime(row.expiresAt)} />
          <Card>
            <CardHeader title="Record" />
            <dl className="grid gap-3 p-5 text-sm">
              <div>
                <dt className="text-muted-foreground">Expires</dt>
                <dd>{formatDateTime(row.expiresAt)}</dd>
              </div>
              {row.signedAt ? (
                <div>
                  <dt className="text-muted-foreground">Signed</dt>
                  <dd>
                    {formatDateTime(row.signedAt)}
                    {row.signerName ? ` · ${row.signerName}` : ''}
                  </dd>
                </div>
              ) : null}
              {row.signerIp ? (
                <div>
                  <dt className="text-muted-foreground">IP address</dt>
                  <dd className="break-all">{row.signerIp}</dd>
                </div>
              ) : null}
              {row.signedSha256 ? (
                <div>
                  <dt className="text-muted-foreground">Signed file hash</dt>
                  <dd className="font-mono text-xs break-all">{row.signedSha256}</dd>
                </div>
              ) : null}
              {row.eliteSignerName ? (
                <div>
                  <dt className="text-muted-foreground">Elite signature</dt>
                  <dd>
                    {row.eliteSignerName}
                    {row.eliteSignedAt ? ` · ${formatDateTime(row.eliteSignedAt)}` : ''}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-muted-foreground">Staff notice</dt>
                <dd>{row.notifiedAt ? `Sent ${formatDateTime(row.notifiedAt)}` : 'Not sent yet'}</dd>
              </div>
              {row.quote ? (
                <div>
                  <dt className="text-muted-foreground">Quote</dt>
                  <dd>#{row.quote.quoteNumber}</dd>
                </div>
              ) : null}
              {row.createdByName ? (
                <div>
                  <dt className="text-muted-foreground">Created by</dt>
                  <dd>{row.createdByName}</dd>
                </div>
              ) : null}
            </dl>
          </Card>
        </div>
      </div>
    </>
  );
}
