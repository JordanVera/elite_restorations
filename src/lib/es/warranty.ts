import type { LegalSection } from '@/lib/legal';
import { site } from '@/lib/site';
import { assertWarrantyCopy, warrantyPublishedDate } from '@/lib/warranty';

export const warrantyPublishedDateEs = '11 de diciembre de 2026';

export const warrantyTitleEs = 'Garantía de mano de obra';

export const warrantyDescriptionEs =
  'Garantía de mano de obra de un año en cocinas, baños, pisos y restauración por daño de agua. Cinco años en techos, incluido el granizo.';

export const warrantyLedeEs =
  'La remodelación de cocinas, baños y pisos, y la restauración por daño de agua, tienen una garantía de mano de obra de un año. Los techos, incluido el trabajo por granizo, tienen cinco años. Empresa familiar en Houston desde 1993.';

const address = `${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}`;

export const warrantySectionsEs: LegalSection[] = [
  {
    heading: 'Dos garantías de mano de obra',
    paragraphs: [
      `${site.name} es una empresa familiar de remodelación y restauración, en Houston desde ${site.founded}. Los techos también forman parte del trabajo. La garantía de mano de obra depende del tipo de trabajo.`,
      'La remodelación de cocinas, la remodelación de baños, los pisos y la restauración por daño de agua tienen una garantía de mano de obra de un año. Los techos, incluido el trabajo de techos por granizo, tienen una garantía de mano de obra de cinco años.',
      'Esta página dice, en lenguaje claro, qué cubren esos dos plazos. El acuerdo de un trabajo es el que hacemos con usted para ese proyecto. Nombra el trabajo que usted nos contrató a hacer.',
      `Publicada el ${warrantyPublishedDateEs}.`,
    ],
  },
  {
    heading: 'Un año: remodelación y restauración por daño de agua',
    paragraphs: [
      'La garantía de mano de obra de un año aplica a la remodelación y a la restauración por daño de agua. Remodelación, en esta página, es remodelación de cocinas, remodelación de baños y pisos. Restauración, en esta página, es restauración por daño de agua.',
      'El año empieza el día en que terminamos ese trabajo. Cubre nuestra mano de obra: la forma en que construimos, instalamos o reconstruimos el trabajo que usted nos contrató a hacer.',
      'Un trabajo que también incluye techos conserva los cinco años en la parte de techos y el año en la parte de remodelación o de restauración.',
    ],
    links: [
      { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
      { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
      { href: '/es/wood-flooring', label: 'Pisos de madera' },
      { href: '/es/tile-flooring', label: 'Pisos de loseta' },
      { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
      { href: '/es/laminate-flooring', label: 'Pisos laminados' },
      { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
    ],
  },
  {
    heading: 'Cinco años: techos, incluido el granizo',
    paragraphs: [
      'La garantía de mano de obra de cinco años aplica a los techos. Incluye el trabajo de techos por granizo.',
      'Los cinco años empiezan el día en que terminamos ese trabajo de techo. Cubre nuestra mano de obra en el techo que usted nos contrató a hacer.',
      'Una lona es una cubierta temporal. No es un techo terminado, y esta garantía de cinco años no aplica a la lona. Las páginas de techos dicen cuál es el trabajo permanente.',
    ],
    links: [
      { href: '/es/roofing', label: 'Techos' },
      { href: '/es/roof-replacement', label: 'Reemplazo de techo' },
      { href: '/es/hail-damage-roof-repair', label: 'Reparación de techos por granizo' },
    ],
  },
  {
    heading: 'La mano de obra y la garantía del fabricante sobre los materiales',
    paragraphs: [
      'Nuestra garantía es de mano de obra. Es el trabajo y la forma en que quedó armado.',
      'Las tejas, los pisos, los gabinetes, las cubiertas, las llaves y otros productos pueden traer una garantía aparte de la empresa que los fabricó. Esa garantía es del fabricante. Nosotros instalamos el producto. No reescribimos esa garantía, y no la alargamos.',
    ],
  },
  {
    heading: 'Lo que esta garantía no cubre',
    paragraphs: [
      'Estos límites están dichos en lenguaje claro. Esta página no es un contrato legal completo.',
    ],
    items: [
      'El desgaste normal del uso diario.',
      'Una tormenta, una inundación u otro hecho de la naturaleza, después de terminado el trabajo.',
      'Cambios o reparaciones que haga otra persona después de que terminamos, incluida otra empresa o el propietario.',
      'El daño por saltarse el mantenimiento ordinario.',
      'Partes de la casa que no nos contrataron a hacer, y condiciones que ya estaban y quedaron fuera del trabajo.',
      'La garantía del fabricante sobre un material. Esa garantía se queda con el fabricante.',
    ],
  },
  {
    heading: 'Cómo pedirnos que veamos el trabajo',
    paragraphs: [
      `Llame al ${site.phone.display} o escriba a ${site.email}. Díganos la dirección del trabajo y lo que está viendo. Veremos el trabajo que hicimos.`,
      `Nuestra oficina en el oeste de Houston está en ${address}. El horario de la oficina es de lunes a sábado, de 8:00 AM a 6:00 PM. Domingo: cerrado.`,
      `${site.name} es una empresa familiar y atiende el área de Houston desde ${site.founded}.`,
    ],
  },
];

function warrantyBlobEs() {
  return [
    warrantyTitleEs,
    warrantyDescriptionEs,
    warrantyLedeEs,
    warrantyPublishedDate,
    ...warrantySectionsEs.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.items ?? []),
      ...(section.links ?? []).map((link) => link.label),
    ]),
  ].join('\n');
}

const titleWithBrand = `${warrantyTitleEs} | Elite Restorations`;
if (titleWithBrand.length > 60) {
  throw new Error(`Spanish warranty title is ${titleWithBrand.length} characters`);
}
if (warrantyDescriptionEs.length > 155) {
  throw new Error(`Spanish warranty description is ${warrantyDescriptionEs.length} characters`);
}
assertWarrantyCopy('es/warranty', warrantyBlobEs());
