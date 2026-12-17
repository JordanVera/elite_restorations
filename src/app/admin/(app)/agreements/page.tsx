import Link from 'next/link';

import { ListToolbar } from '@/components/admin/list-toolbar';
import { Pagination } from '@/components/admin/records';
import { Badge, ButtonLink, Card, EmptyState, PageHeader, Table, Td, Th } from '@/components/admin/ui';
import { relativeTime } from '@/lib/activity-labels';
import { signingStatusLabel, type SigningStatus } from '@/lib/signing/access';
import { requireAdmin } from '@/server/auth/session';
import { listSigningRequests } from '@/server/signing/store';

export const metadata = { title: 'Agreements' };

function one(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

function tone(status: SigningStatus) {
  if (status === 'SIGNED') return 'success' as const;
  if (status === 'VOIDED' || status === 'EXPIRED') return 'danger' as const;
  if (status === 'VIEWED' || status === 'SENT') return 'info' as const;
  return 'warning' as const;
}

export default async function AgreementsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin('manage_portals');
  const raw = await searchParams;
  const q = one(raw.q).slice(0, 100);
  const status = one(raw.status);
  const page = Math.max(1, Number.parseInt(one(raw.page), 10) || 1);
  const { total, rows } = await listSigningRequests({ q, status, page });
  const href = (next: number) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    if (next > 1) params.set('page', String(next));
    const query = params.toString();
    return query ? `/admin/agreements?${query}` : '/admin/agreements';
  };

  return (
    <>
      <PageHeader
        title="Agreements"
        description="Private signing links for the insurance claim representation agreement."
        actions={
          <ButtonLink href="/admin/agreements/new">New agreement</ButtonLink>
        }
      />
      <Card>
        <ListToolbar
          placeholder="Search client, property, claim, or quote"
          query={q}
          selects={[
            {
              name: 'status',
              label: 'Status',
              value: status,
              options: [
                { value: '', label: 'All statuses' },
                { value: 'DRAFT', label: 'Draft' },
                { value: 'SENT', label: 'Sent' },
                { value: 'VIEWED', label: 'Opened' },
                { value: 'SIGNED', label: 'Signed' },
                { value: 'VOIDED', label: 'Voided' },
                { value: 'EXPIRED', label: 'Expired' },
              ],
            },
          ]}
        />
        {rows.length === 0 ? (
          <EmptyState
            title={q || status ? 'No agreements match' : 'No agreements yet'}
            description="Create a signing link, fill the job lines, and send it to the customer."
            action={
              <ButtonLink href="/admin/agreements/new" variant="secondary">
                New agreement
              </ButtonLink>
            }
          />
        ) : (
          <>
            <Table>
              <thead>
                <tr>
                  <Th>Client</Th>
                  <Th className="hidden md:table-cell">Property</Th>
                  <Th>Status</Th>
                  <Th className="hidden lg:table-cell">Updated</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <Td>
                      <Link href={`/admin/agreements/${row.id}`} className="font-medium hover:underline">
                        {row.clientNames || 'Untitled'}
                      </Link>
                      <p className="text-xs text-muted-foreground">{row.claimNumber || row.quoteNumber || 'No claim number'}</p>
                    </Td>
                    <Td className="hidden md:table-cell">{row.propertyAddress}</Td>
                    <Td>
                      <Badge tone={tone(row.status)}>{signingStatusLabel(row.status)}</Badge>
                    </Td>
                    <Td className="hidden lg:table-cell text-muted-foreground">{relativeTime(row.updatedAt)}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Pagination page={page} total={total} href={href} />
          </>
        )}
      </Card>
    </>
  );
}
