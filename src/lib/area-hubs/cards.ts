import { emptyProjectImage, type LocalProjectCard } from '@/lib/area-hubs/types';

export function projectCard(title: string, trade: string, summary: string): LocalProjectCard {
  return { title, trade, summary, image: emptyProjectImage };
}
