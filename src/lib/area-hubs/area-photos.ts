import { img, type Img } from '@/lib/images';
import type { ExpandedHubSlug } from '@/lib/area-hubs/types';

type Shot = { file: string; en: string; es: string };

/**
 * Captions stay with the filename. They do not add a customer, an address,
 * or a story the file name does not already say.
 */
const shots: Partial<Record<ExpandedHubSlug, readonly Shot[]>> = {
  bellaire: [
    { file: 'bellaire-01-wall-demo.jpg', en: 'Wall demolition in Bellaire, TX', es: 'Demolición de un muro en Bellaire, TX' },
    { file: 'bellaire-02-drying-equipment.jpg', en: 'Drying equipment in Bellaire, TX', es: 'Equipo de secado en Bellaire, TX' },
    { file: 'bellaire-03-drying-fans.jpg', en: 'Drying fans in Bellaire, TX', es: 'Ventiladores de secado en Bellaire, TX' },
    { file: 'bellaire-04-framing-open.jpg', en: 'Open framing in Bellaire, TX', es: 'Estructura abierta en Bellaire, TX' },
    { file: 'bellaire-05-cabinets-install.jpg', en: 'Cabinet installation in Bellaire, TX', es: 'Instalación de gabinetes en Bellaire, TX' },
    { file: 'bellaire-06-cabinets-rebuilt.jpg', en: 'Rebuilt cabinets in Bellaire, TX', es: 'Gabinetes reconstruidos en Bellaire, TX' },
    { file: 'bellaire-07-laundry-finished.jpg', en: 'Finished laundry in Bellaire, TX', es: 'Lavandería terminada en Bellaire, TX' },
    { file: 'bellaire-08-hall-finished.jpg', en: 'Finished hall in Bellaire, TX', es: 'Pasillo terminado en Bellaire, TX' },
  ],
  memorial: [
    { file: 'memorial-01-composite-deck.jpg', en: 'Composite deck in Memorial, TX', es: 'Deck de material compuesto en Memorial, TX' },
    { file: 'memorial-02-led-pergola-night.jpg', en: 'Pergola with LED lights at night in Memorial, TX', es: 'Pérgola con luces LED de noche en Memorial, TX' },
    { file: 'memorial-03-kitchen-counters.jpg', en: 'Kitchen counters in Memorial, TX', es: 'Cubiertas de cocina en Memorial, TX' },
    { file: 'memorial-04-kitchen-cooktop.jpg', en: 'Kitchen cooktop in Memorial, TX', es: 'Parrilla de cocina en Memorial, TX' },
    { file: 'memorial-05-living-beams.jpg', en: 'Living room beams in Memorial, TX', es: 'Vigas en la sala en Memorial, TX' },
    { file: 'memorial-06-kitchen-marble.jpg', en: 'Kitchen marble in Memorial, TX', es: 'Mármol en la cocina en Memorial, TX' },
    { file: 'memorial-07-bath-vanity.jpg', en: 'Bath vanity in Memorial, TX', es: 'Lavabo de baño en Memorial, TX' },
    { file: 'memorial-08-wood-floor.jpg', en: 'Wood floor in Memorial, TX', es: 'Piso de madera en Memorial, TX' },
  ],
  'cinco-ranch': [
    { file: 'cinco-ranch-01-lvp-living.jpg', en: 'Vinyl plank living room in Cinco Ranch, TX', es: 'Sala con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-02-lvp-kitchen.jpg', en: 'Vinyl plank kitchen in Cinco Ranch, TX', es: 'Cocina con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-03-lvp-family-room.jpg', en: 'Vinyl plank family room in Cinco Ranch, TX', es: 'Sala familiar con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-04-lvp-entry-hall.jpg', en: 'Vinyl plank entry hall in Cinco Ranch, TX', es: 'Vestíbulo con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-05-lvp-long-hall.jpg', en: 'Vinyl plank long hall in Cinco Ranch, TX', es: 'Pasillo largo con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-06-lvp-dining.jpg', en: 'Vinyl plank dining room in Cinco Ranch, TX', es: 'Comedor con piso de vinil en Cinco Ranch, TX' },
    { file: 'cinco-ranch-07-lvp-front-door.jpg', en: 'Vinyl plank at a front door in Cinco Ranch, TX', es: 'Piso de vinil junto a una puerta principal en Cinco Ranch, TX' },
    { file: 'cinco-ranch-08-stairs-in-progress.jpg', en: 'Stairs in progress in Cinco Ranch, TX', es: 'Escalera en proceso en Cinco Ranch, TX' },
  ],
  'the-heights': [
    { file: 'the-heights-01-study-finished.jpg', en: 'Finished study in The Heights, TX', es: 'Estudio terminado en The Heights, TX' },
    { file: 'the-heights-02-study-ladder.jpg', en: 'Ladder in a study in The Heights, TX', es: 'Escalera en un estudio en The Heights, TX' },
    { file: 'the-heights-03-study-wide.jpg', en: 'Wide view of a study in The Heights, TX', es: 'Vista amplia de un estudio en The Heights, TX' },
    { file: 'the-heights-04-built-ins-day.jpg', en: 'Built-ins in daylight in The Heights, TX', es: 'Muebles empotrados de día en The Heights, TX' },
    { file: 'the-heights-05-bath-clawfoot.jpg', en: 'Clawfoot bath in The Heights, TX', es: 'Tina con patas en The Heights, TX' },
    { file: 'the-heights-06-pergola-deck.jpg', en: 'Pergola and deck in The Heights, TX', es: 'Pérgola y deck en The Heights, TX' },
    { file: 'the-heights-07-porch-deck-finished.jpg', en: 'Finished porch deck in The Heights, TX', es: 'Deck de porche terminado en The Heights, TX' },
    { file: 'the-heights-08-porch-framing.jpg', en: 'Porch framing in The Heights, TX', es: 'Estructura de porche en The Heights, TX' },
  ],
  katy: [
    { file: 'katy-01-kitchen-wide.jpg', en: 'Wide view of a kitchen in Katy, TX', es: 'Vista amplia de una cocina en Katy, TX' },
    { file: 'katy-02-kitchen-range.jpg', en: 'Kitchen range in Katy, TX', es: 'Estufa de cocina en Katy, TX' },
    { file: 'katy-03-kitchen-sink.jpg', en: 'Kitchen sink in Katy, TX', es: 'Fregadero de cocina en Katy, TX' },
    { file: 'katy-04-kitchen-cabinets.jpg', en: 'Kitchen cabinets in Katy, TX', es: 'Gabinetes de cocina en Katy, TX' },
    { file: 'katy-05-tub-marble-1.jpg', en: 'Marble tub in Katy, TX', es: 'Tina con mármol en Katy, TX' },
    { file: 'katy-06-tub-marble-2.jpg', en: 'Marble tub, second view, in Katy, TX', es: 'Tina con mármol, segunda vista, en Katy, TX' },
    { file: 'katy-07-kitchen-cabinets-light.jpg', en: 'Light kitchen cabinets in Katy, TX', es: 'Gabinetes de cocina claros en Katy, TX' },
    { file: 'katy-08-wood-look-floor.jpg', en: 'Wood-look floor in Katy, TX', es: 'Piso con aspecto de madera en Katy, TX' },
  ],
  'the-woodlands': [
    { file: 'the-woodlands-01-stairs-landing.jpg', en: 'Stair landing in The Woodlands, TX', es: 'Descanso de escalera en The Woodlands, TX' },
    { file: 'the-woodlands-02-stairs-treads.jpg', en: 'Stair treads in The Woodlands, TX', es: 'Huellas de escalera en The Woodlands, TX' },
    { file: 'the-woodlands-03-floor-room.jpg', en: 'Floor in a room in The Woodlands, TX', es: 'Piso de un cuarto en The Woodlands, TX' },
    { file: 'the-woodlands-04-stairs-floor-landing.jpg', en: 'Floor and stair landing in The Woodlands, TX', es: 'Piso y descanso de escalera en The Woodlands, TX' },
    { file: 'the-woodlands-05-bath-shower-glass.jpg', en: 'Glass shower in a bath in The Woodlands, TX', es: 'Regadera de vidrio en un baño en The Woodlands, TX' },
    { file: 'the-woodlands-06-glass-shower-marble.jpg', en: 'Glass shower with marble in The Woodlands, TX', es: 'Regadera de vidrio con mármol en The Woodlands, TX' },
    { file: 'the-woodlands-07-bath-vanity-dark.jpg', en: 'Dark bath vanity in The Woodlands, TX', es: 'Lavabo oscuro de baño en The Woodlands, TX' },
    { file: 'the-woodlands-08-wood-look-floor.jpg', en: 'Wood-look floor in The Woodlands, TX', es: 'Piso con aspecto de madera en The Woodlands, TX' },
  ],
  'river-oaks': [
    { file: 'river-oaks-01-home-office.jpg', en: 'Home office in River Oaks, TX', es: 'Oficina en casa en River Oaks, TX' },
  ],
};

export function areaHubPhotos(slug: string, locale: 'en' | 'es'): readonly Img[] {
  const list = shots[slug as ExpandedHubSlug];
  if (!list) return [];
  return list.map((shot) => img(`/images/areas/${slug}/${shot.file}`, locale === 'es' ? shot.es : shot.en));
}
