import { areaHubPhotos } from '@/lib/area-hubs/area-photos';
import type { AreaHubExpansion } from '@/lib/area-hubs/types';

export function withAreaPhotos(hub: AreaHubExpansion, locale: 'en' | 'es'): AreaHubExpansion {
  const photos = areaHubPhotos(hub.slug, locale);
  if (photos.length === 0) return hub;
  return { ...hub, photos };
}
