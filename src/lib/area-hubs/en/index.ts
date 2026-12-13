import { withAreaPhotos } from '@/lib/area-hubs/attach-photos';
import { withLocal } from '@/lib/area-hubs/local-blocks';
import { assertHubSet } from '@/lib/area-hubs/guard';
import type { AreaHubExpansion } from '@/lib/area-hubs/types';

import { bellaireHub } from '@/lib/area-hubs/en/bellaire';
import { cincoRanchHub } from '@/lib/area-hubs/en/cinco-ranch';
import { energyCorridorHub } from '@/lib/area-hubs/en/energy-corridor';
import { heightsHub } from '@/lib/area-hubs/en/heights';
import { katyHub } from '@/lib/area-hubs/en/katy';
import { memorialHub } from '@/lib/area-hubs/en/memorial';
import { pearlandHub } from '@/lib/area-hubs/en/pearland';
import { riverOaksHub } from '@/lib/area-hubs/en/river-oaks';
import { springBranchHub } from '@/lib/area-hubs/en/spring-branch';
import { sugarLandHub } from '@/lib/area-hubs/en/sugar-land';
import { westUniversityHub } from '@/lib/area-hubs/en/west-university';
import { woodlandsHub } from '@/lib/area-hubs/en/woodlands';

export const areaHubsEn: readonly AreaHubExpansion[] = [
  bellaireHub,
  memorialHub,
  cincoRanchHub,
  heightsHub,
  springBranchHub,
  sugarLandHub,
  westUniversityHub,
  riverOaksHub,
  energyCorridorHub,
  katyHub,
  woodlandsHub,
  pearlandHub,
].map((hub) => withLocal(withAreaPhotos(hub, 'en'), 'en'));

assertHubSet('en', areaHubsEn);

const bySlug = new Map(areaHubsEn.map((hub) => [hub.slug, hub]));

export function getAreaHubEn(slug: string) {
  return bySlug.get(slug as AreaHubExpansion['slug']);
}
