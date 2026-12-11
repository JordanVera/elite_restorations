import type { Metadata } from 'next';

import { RestorationVsRemodelView } from '@/components/restoration-vs-remodel-view';
import { restorationVsRemodelEn, restorationVsRemodelEs } from '@/lib/restoration-vs-remodel';
import { languageAlternates, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: restorationVsRemodelEn.metaTitle,
  description: restorationVsRemodelEn.description,
  path: restorationVsRemodelEn.path,
  image: '/images/services/kitchen-remodeling.jpg',
  languages: languageAlternates(restorationVsRemodelEn.path, restorationVsRemodelEs.path),
});

export default function RestorationVsRemodelPage() {
  return <RestorationVsRemodelView copy={restorationVsRemodelEn} />;
}
