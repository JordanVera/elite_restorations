import Image from 'next/image';
import dynamic from 'next/dynamic';

import { spanishImageText } from '@/lib/es/image-text';

const KitchenSlideshowMotion = dynamic(() =>
  import('./kitchen-slideshow-motion').then((mod) => mod.KitchenSlideshowMotion),
);

const slides = [
  {
    src: 'kitchens/vaulted-waterfall-island.jpg',
    position: '60% 50%',
    alt: 'Kitchen remodeling in Houston with a vaulted beamed ceiling and a waterfall quartz island',
  },
  {
    src: 'kitchens/crystal-pendants-marble-island.jpg',
    position: '55% 50%',
    alt: 'Kitchen remodeling in Houston with crystal pendants over a marble island, white cabinets, and a marble floor',
  },
  {
    src: 'fireplaces/linear-marble-wall.jpg',
    position: '55% 50%',
    alt: 'Tile fireplace in a Houston living room, a white marble wall with a linear gas fire',
  },
];

export function KitchenSlideshow({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const first = slides[0];
  const es = locale === 'es';

  return (
    <div className="kitchen-slideshow">
      <div className="kitchen-slide kitchen-slide-0">
        <div className="kitchen-slide-image">
          <Image
            src={`/images/projects/${first.src}`}
            alt={es ? spanishImageText(first.alt) : first.alt}
            fill
            sizes="100vw"
            quality={75}
            priority
            fetchPriority="high"
            style={{ objectFit: 'cover', objectPosition: first.position }}
          />
        </div>
      </div>
      <KitchenSlideshowMotion slides={slides.slice(1)} locale={locale} />
    </div>
  );
}
