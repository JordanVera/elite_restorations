import { LeadForm } from '@/components/lead-form';

export function PartnerForm({
  submitLabel = 'Join the Realtor program',
}: {
  submitLabel?: string;
}) {
  return (
    <LeadForm
      intent="partner"
      idPrefix="partner"
      submitLabel={submitLabel}
      showPhotos={false}
    />
  );
}
