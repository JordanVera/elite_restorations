import type { Metadata } from 'next';

import { RestorationCompanyView } from '@/components/restoration-company-view';
import { restorationCompanyEs } from '@/lib/es/restoration-company-page';
import { restorationCompanyEn } from '@/lib/restoration-company-page';
import { approvedV2Meta } from '@/lib/approved-v2-meta';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: approvedV2Meta['/restoration-company-houston'].title,
  description: approvedV2Meta['/restoration-company-houston'].description,
  path: restorationCompanyEn.path,
  image: '/images/projects/restoration/air-movers-drying.jpg',
  languages: languageAlternates(restorationCompanyEn.path, restorationCompanyEs.path),
  absoluteTitle: true,
});

export default function RestorationCompanyHoustonPage() {
  return <RestorationCompanyView copy={restorationCompanyEn} />;
}
