import { withAreaPhotos } from '@/lib/area-hubs/attach-photos';
import { withLocal } from '@/lib/area-hubs/local-blocks';
import { areaHubsEn } from '@/lib/area-hubs/en';
import { assertHubParity, assertHubSet } from '@/lib/area-hubs/guard';
import type { AreaHubExpansion } from '@/lib/area-hubs/types';

import { bellaireHubEs } from '@/lib/area-hubs/es/bellaire';
import { cincoRanchHubEs } from '@/lib/area-hubs/es/cinco-ranch';
import { energyCorridorHubEs } from '@/lib/area-hubs/es/energy-corridor';
import { heightsHubEs } from '@/lib/area-hubs/es/heights';
import { katyHubEs } from '@/lib/area-hubs/es/katy';
import { memorialHubEs } from '@/lib/area-hubs/es/memorial';
import { pearlandHubEs } from '@/lib/area-hubs/es/pearland';
import { riverOaksHubEs } from '@/lib/area-hubs/es/river-oaks';
import { springBranchHubEs } from '@/lib/area-hubs/es/spring-branch';
import { sugarLandHubEs } from '@/lib/area-hubs/es/sugar-land';
import { westUniversityHubEs } from '@/lib/area-hubs/es/west-university';
import { woodlandsHubEs } from '@/lib/area-hubs/es/woodlands';

export const areaHubsEs: readonly AreaHubExpansion[] = [
  bellaireHubEs,
  memorialHubEs,
  cincoRanchHubEs,
  heightsHubEs,
  springBranchHubEs,
  sugarLandHubEs,
  westUniversityHubEs,
  riverOaksHubEs,
  energyCorridorHubEs,
  katyHubEs,
  woodlandsHubEs,
  pearlandHubEs,
].map((hub) => withLocal(withAreaPhotos(hub, 'es'), 'es'));

assertHubSet('es', areaHubsEs);
assertHubParity(areaHubsEn, areaHubsEs);

const bySlug = new Map(areaHubsEs.map((hub) => [hub.slug, hub]));

export function getAreaHubEs(slug: string) {
  return bySlug.get(slug as AreaHubExpansion['slug']);
}
