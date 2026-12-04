import { LeadForm } from '@/components/lead-form';

export function PartnerForm({
  submitLabel = 'Join the Realtor program',
  locale = 'en',
}: {
  submitLabel?: string;
  locale?: 'en' | 'es';
}) {
  return (
    <LeadForm
      intent="partner"
      locale={locale}
      idPrefix="partner"
      submitLabel={submitLabel}
      showPhotos={false}
    />
  );
}
