import { AgreementForm } from '@/components/admin/agreements/agreement-form';
import { PageHeader } from '@/components/admin/ui';
import { requireAdmin } from '@/server/auth/session';

export const metadata = { title: 'New agreement' };

export default async function NewAgreementPage() {
  await requireAdmin('manage_portals');
  return (
    <>
      <PageHeader title="New agreement" description="Fill the job lines, save a draft, then preview and send the private signing link." />
      <AgreementForm />
    </>
  );
}
