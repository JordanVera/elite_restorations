import { assertCopyAllowed } from '@/lib/copy-guards';

export type TextLink = { href: string; label: string };

export const homeRestorationEn = {
  eyebrow: 'Recovery',
  title: 'Home restoration in Houston',
  paragraphs: [
    'Home restoration is the work that follows water, a storm, or a roof that let rain in. The aim is a dry house you can use again. A remodel can wait until the structure is dry.',
    'Elite Restorations is a family-owned restoration company in Houston, Texas. We have been serving Houston since 1993. Restoration companies in Houston do not all do the same job. We dry water damage, cover an open roof, board up a broken opening, and repair what the water ruined. Our office is in west Houston. Call (713) 909-0034.',
    'A house in Crosby had water damage found in January 2025. The kitchen floor came out down to a stained subfloor, and dehumidifiers and air movers dried the kitchen and bathroom. Drying and repairs ran from February to March 2025, and the kitchen and bath were rebuilt by April 2025.',
  ],
  links: [
    { href: '/water-damage-restoration', label: 'Water damage restoration' },
    { href: '/bathroom-remodeling', label: 'Bathroom remodeling' },
    { href: '/wood-flooring', label: 'Wood flooring' },
    { href: '/tile-flooring', label: 'Tile flooring' },
    { href: '/vinyl-flooring', label: 'Vinyl flooring' },
    { href: '/laminate-flooring', label: 'Laminate flooring' },
    { href: '/kitchen-remodeling', label: 'Kitchen remodeling' },
    { href: '/restoration-company-houston', label: 'Houston restoration company' },
    { href: '/restoration', label: 'Houston restoration services' },
    { href: '/houston-storm-damage', label: 'Houston storm damage' },
    { href: '/water-damage-restoration-houston-tx', label: 'Water damage in Houston' },
    { href: '/water-damage-restoration-katy-tx', label: 'Water damage in Katy' },
    { href: '/roofing-houston-tx', label: 'Roofing in Houston' },
    { href: '/roofing-sugar-land-tx', label: 'Roofing in Sugar Land' },
    { href: '/missouri-city-tx', label: 'Missouri City' },
    { href: '/fulshear-tx', label: 'Fulshear' },
    { href: '/copperfield-tx', label: 'Copperfield' },
    { href: '/rosenberg-tx', label: 'Rosenberg' },
    { href: '/jersey-village-tx', label: 'Jersey Village' },
    { href: '/towne-lake-tx', label: 'Towne Lake' },
    { href: '/bridgeland-tx', label: 'Bridgeland' },
    { href: '/sienna-tx', label: 'Sienna' },
    { href: '/burst-frozen-pipe-water-damage-houston', label: 'Freeze and burst pipes' },
    { href: '/water-heater-leak-damage-houston', label: 'Water heater leaks' },
    { href: '/dishwasher-leak-water-damage-houston', label: 'Dishwasher leaks' },
    { href: '/toilet-overflow-water-damage-houston', label: 'Toilet overflow' },
    { href: '/emergency-board-up', label: 'Emergency board-up' },
    { href: '/fire-damage-restoration', label: 'Fire and smoke restoration' },
    { href: '/hail-damage-roof-repair', label: 'Hail and storm roof repair' },
    { href: '/roofing-emergency-tarp-repair', label: 'Emergency roof tarping' },
    { href: '/roofing', label: 'Roofing' },
    { href: '/roof-replacement', label: 'Roof replacement' },
    { href: '/projects/crosby-water-damage', label: 'Water damage repair in Crosby' },
  ] satisfies TextLink[],
};

export const homeRestorationEs = {
  eyebrow: 'Restauración',
  title: 'Restauración de casas en Houston',
  paragraphs: [
    'La restauración de una casa es el trabajo que sigue al agua, a una tormenta o a un techo que dejó pasar la lluvia. La meta es una casa seca que se pueda usar otra vez. Remodelar puede esperar a que la estructura esté seca.',
    'Elite Restorations es una empresa familiar en Houston desde 1993. Secamos el daño de agua, cubrimos un techo abierto, ponemos tablas en una ventana o una puerta rota, y reparamos lo que el agua dañó. Trabajamos desde nuestra oficina en el oeste de Houston. Llame al (713) 909-0034.',
    'En una casa de Crosby se encontró daño de agua en enero de 2025. El piso de la cocina salió hasta un contrapiso manchado, y deshumidificadores y ventiladores de secado secaron la cocina y el baño. El secado y la reparación fueron de febrero a marzo de 2025, y la cocina y el baño quedaron listos en abril de 2025.',
  ],
  links: [
    { href: '/es/water-damage-restoration', label: 'Restauración por daño de agua' },
    { href: '/es/bathroom-remodeling', label: 'Remodelación de baños' },
    { href: '/es/wood-flooring', label: 'Pisos de madera' },
    { href: '/es/tile-flooring', label: 'Pisos de loseta' },
    { href: '/es/vinyl-flooring', label: 'Pisos de vinil' },
    { href: '/es/laminate-flooring', label: 'Pisos laminados' },
    { href: '/es/kitchen-remodeling', label: 'Remodelación de cocinas' },
    { href: '/es/restoration-company-houston', label: 'Restauración de casas en Houston' },
    { href: '/es/houston-storm-damage', label: 'Daño por tormenta en Houston' },
    { href: '/es/burst-frozen-pipe-water-damage-houston', label: 'Tubos congelados y reventados' },
    { href: '/es/water-heater-leak-damage-houston', label: 'Fugas de calentador' },
    { href: '/es/dishwasher-leak-water-damage-houston', label: 'Fugas de lavavajillas' },
    { href: '/es/toilet-overflow-water-damage-houston', label: 'Desborde del inodoro' },
    { href: '/es/emergency-board-up', label: 'Tablas de emergencia' },
    { href: '/es/fire-damage-restoration', label: 'Restauración por fuego y humo' },
    { href: '/es/hail-damage-roof-repair', label: 'Reparación de techos por granizo' },
    { href: '/es/roofing-emergency-tarp-repair', label: 'Lona de emergencia para techos' },
    { href: '/es/roofing', label: 'Techos' },
    { href: '/es/roof-replacement', label: 'Reemplazo de techo' },
    { href: '/es/projects/crosby-water-damage', label: 'Reparación por agua en Crosby' },
  ] satisfies TextLink[],
};

export const discoverEn = {
  heading: 'City pages, insurance notes, and guides.',
  intro:
    'Neighborhood pages, city service pages, insurer notes, and job-site guides sit deeper on the site. These links are a short way in.',
  links: [
    { href: '/cypress-tx', label: 'Cypress' },
    { href: '/missouri-city-tx', label: 'Missouri City' },
    { href: '/fulshear-tx', label: 'Fulshear' },
    { href: '/copperfield-tx', label: 'Copperfield' },
    { href: '/rosenberg-tx', label: 'Rosenberg' },
    { href: '/jersey-village-tx', label: 'Jersey Village' },
    { href: '/towne-lake-tx', label: 'Towne Lake' },
    { href: '/bridgeland-tx', label: 'Bridgeland' },
    { href: '/sienna-tx', label: 'Sienna' },
    { href: '/kingwood-tx', label: 'Kingwood' },
    { href: '/spring-tx', label: 'Spring' },
    { href: '/humble-tx', label: 'Humble' },
    { href: '/friendswood-tx', label: 'Friendswood' },
    { href: '/tomball-tx', label: 'Tomball' },
    { href: '/meyerland-tx', label: 'Meyerland' },
    { href: '/montrose-tx', label: 'Montrose' },
    { href: '/houston-tx', label: 'Houston' },
    { href: '/katy-tx', label: 'Katy' },
    { href: '/sugar-land-tx', label: 'Sugar Land' },
    { href: '/bellaire-tx', label: 'Bellaire' },
    { href: '/memorial-tx', label: 'Memorial' },
    { href: '/spring-branch-tx', label: 'Spring Branch' },
    { href: '/cinco-ranch-tx', label: 'Cinco Ranch' },
    { href: '/the-heights-tx', label: 'The Heights' },
    { href: '/west-university-tx', label: 'West University' },
    { href: '/river-oaks-tx', label: 'River Oaks' },
    { href: '/pearland-tx', label: 'Pearland' },
    { href: '/rice-village-tx', label: 'Rice Village' },
    { href: '/richmond-tx', label: 'Richmond' },
    { href: '/upper-kirby-tx', label: 'Upper Kirby' },
    { href: '/fort-bend-county-tx', label: 'Fort Bend County' },
    { href: '/atascocita-tx', label: 'Atascocita' },
    { href: '/league-city-tx', label: 'League City' },
    { href: '/conroe-tx', label: 'Conroe' },
    { href: '/the-woodlands-tx', label: 'The Woodlands' },
    { href: '/water-damage-restoration-atascocita-tx', label: 'Water damage in Atascocita' },
    { href: '/water-damage-restoration-league-city-tx', label: 'Water damage in League City' },
    { href: '/water-damage-restoration-conroe-tx', label: 'Water damage in Conroe' },
    { href: '/westchase-tx', label: 'Westchase' },
    { href: '/laminate-flooring-katy-tx', label: 'Laminate flooring in Katy' },
    { href: '/water-damage-restoration-houston-tx', label: 'Water damage in Houston' },
    { href: '/roofing-the-woodlands-tx', label: 'Roofing in The Woodlands' },
    { href: '/insurance-claims/companies', label: 'Insurer guides' },
    { href: '/insurance-claims/companies/state-farm', label: 'State Farm claims notes' },
    { href: '/water-damage-insurance-claims-in-texas', label: 'Water-damage claim checklist' },
    { href: '/houston-flooring-for-humidity', label: 'Flooring and Houston humidity' },
    { href: '/first-24-hours-water-damage-houston', label: 'The first day after water damage' },
    { href: '/houston-flood-damage-repair', label: 'Flood damage repair' },
    { href: '/blog', label: 'All guides' },
  ] satisfies TextLink[],
};

/** Services hub already lists neighborhoods. These links reach pages that list does not. */
export const discoverServicesEn = {
  heading: 'Insurance notes, guides, and city service pages.',
  intro:
    'The neighborhood list above is the map. These links open insurer notes, job-site guides, and a service page for one city.',
  links: [
    { href: '/laminate-flooring-houston-tx', label: 'Laminate flooring in Houston' },
    { href: '/laminate-flooring-katy-tx', label: 'Laminate flooring in Katy' },
    { href: '/vinyl-flooring-pearland-tx', label: 'Vinyl flooring in Pearland' },
    { href: '/water-damage-restoration-houston-tx', label: 'Water damage in Houston' },
    { href: '/roofing-magnolia-tx', label: 'Roofing in Magnolia' },
    { href: '/kitchen-remodeling-the-heights-tx', label: 'Kitchens in The Heights' },
    { href: '/insurance-claims/companies', label: 'Insurer guides' },
    { href: '/insurance-claims/companies/allstate', label: 'Allstate claims notes' },
    { href: '/insurance-claims/companies/usaa', label: 'USAA claims notes' },
    { href: '/water-damage-insurance-claims-in-texas', label: 'Water-damage claim checklist' },
    { href: '/houston-flooring-for-humidity', label: 'Flooring and Houston humidity' },
    { href: '/houston-storm-damage', label: 'Houston storm damage' },
    { href: '/first-24-hours-water-damage-houston', label: 'The first day after water damage' },
    { href: '/blog', label: 'All guides' },
  ] satisfies TextLink[],
};

/** Spanish mirror of the services-hub discover list. Links use the Spanish page when one exists. */
export const discoverServicesEs = {
  heading: 'Notas de seguro, guías y páginas de servicio por ciudad.',
  intro:
    'La lista de vecindarios de arriba es el mapa. Estos enlaces abren notas de aseguradoras, guías del trabajo y la página de un servicio en una ciudad.',
  links: [
    { href: '/es/laminate-flooring-houston-tx', label: 'Pisos laminados en Houston' },
    { href: '/es/laminate-flooring-katy-tx', label: 'Pisos laminados en Katy' },
    { href: '/es/vinyl-flooring-pearland-tx', label: 'Pisos de vinil en Pearland' },
    { href: '/es/water-damage-restoration-houston-tx', label: 'Daño de agua en Houston' },
    { href: '/es/roofing-magnolia-tx', label: 'Techos en Magnolia' },
    { href: '/es/kitchen-remodeling-the-heights-tx', label: 'Cocinas en The Heights' },
    { href: '/es/insurance-claims/companies', label: 'Guías de aseguradoras' },
    { href: '/es/insurance-claims/companies/allstate', label: 'Notas de reclamos de Allstate' },
    { href: '/es/insurance-claims/companies/usaa', label: 'Notas de reclamos de USAA' },
    { href: '/es/blog/water-damage-insurance-claims-in-texas', label: 'Lista para un reclamo de agua' },
    { href: '/es/blog/houston-flooring-for-humidity', label: 'Pisos y la humedad de Houston' },
    { href: '/es/houston-storm-damage', label: 'Daño por tormenta en Houston' },
    { href: '/es/blog/first-24-hours-water-damage-houston', label: 'El primer día después del agua' },
    { href: '/es/blog', label: 'Todas las guías' },
  ] satisfies TextLink[],
};

export const discoverEs = {
  heading: 'Vecindarios, guías y notas de seguro.',
  intro:
    'Estas páginas van más adentro: vecindarios, guías del trabajo y notas sobre aseguradoras.',
  links: [
    { href: '/es/cypress-tx', label: 'Cypress' },
    { href: '/es/kingwood-tx', label: 'Kingwood' },
    { href: '/es/spring-tx', label: 'Spring' },
    { href: '/es/humble-tx', label: 'Humble' },
    { href: '/es/friendswood-tx', label: 'Friendswood' },
    { href: '/es/tomball-tx', label: 'Tomball' },
    { href: '/es/copperfield-tx', label: 'Copperfield' },
    { href: '/es/rosenberg-tx', label: 'Rosenberg' },
    { href: '/es/jersey-village-tx', label: 'Jersey Village' },
    { href: '/es/towne-lake-tx', label: 'Towne Lake' },
    { href: '/es/bridgeland-tx', label: 'Bridgeland' },
    { href: '/es/sienna-tx', label: 'Sienna' },
    { href: '/es/meyerland-tx', label: 'Meyerland' },
    { href: '/es/montrose-tx', label: 'Montrose' },
    { href: '/es/houston-tx', label: 'Houston' },
    { href: '/es/katy-tx', label: 'Katy' },
    { href: '/es/sugar-land-tx', label: 'Sugar Land' },
    { href: '/es/bellaire-tx', label: 'Bellaire' },
    { href: '/es/memorial-tx', label: 'Memorial' },
    { href: '/es/spring-branch-tx', label: 'Spring Branch' },
    { href: '/es/cinco-ranch-tx', label: 'Cinco Ranch' },
    { href: '/es/the-heights-tx', label: 'The Heights' },
    { href: '/es/west-university-tx', label: 'West University' },
    { href: '/es/river-oaks-tx', label: 'River Oaks' },
    { href: '/es/pearland-tx', label: 'Pearland' },
    { href: '/es/rice-village-tx', label: 'Rice Village' },
    { href: '/es/richmond-tx', label: 'Richmond' },
    { href: '/es/upper-kirby-tx', label: 'Upper Kirby' },
    { href: '/es/fort-bend-county-tx', label: 'Fort Bend County' },
    { href: '/es/atascocita-tx', label: 'Atascocita' },
    { href: '/es/league-city-tx', label: 'League City' },
    { href: '/es/conroe-tx', label: 'Conroe' },
    { href: '/es/the-woodlands-tx', label: 'The Woodlands' },
    { href: '/es/water-damage-restoration-atascocita-tx', label: 'Daño de agua en Atascocita' },
    { href: '/es/water-damage-restoration-league-city-tx', label: 'Daño de agua en League City' },
    { href: '/es/water-damage-restoration-conroe-tx', label: 'Daño de agua en Conroe' },
    { href: '/es/laminate-flooring', label: 'Pisos laminados' },
    { href: '/es/blog/houston-flooring-for-humidity', label: 'Pisos y humedad' },
    { href: '/es/blog/first-24-hours-water-damage-houston', label: 'Las primeras 24 horas con agua' },
    { href: '/es/blog/houston-flood-damage-repair', label: 'Reparación por inundación' },
    { href: '/es/blog', label: 'Guías en español' },
    { href: '/es/insurance-claims/companies', label: 'Guías de aseguradoras' },
    { href: '/es/blog/water-damage-insurance-claims-in-texas', label: 'Lista para un reclamo de agua' },
  ] satisfies TextLink[],
};

function blob(paragraphs: readonly string[], links: readonly TextLink[]) {
  return [...paragraphs, ...links.map((link) => link.label)].join('\n');
}

assertCopyAllowed(
  '/services#home-restoration',
  [homeRestorationEn.title, blob(homeRestorationEn.paragraphs, homeRestorationEn.links)].join('\n'),
);
assertCopyAllowed(
  '/es#home-restoration',
  [homeRestorationEs.title, blob(homeRestorationEs.paragraphs, homeRestorationEs.links)].join('\n'),
);
assertCopyAllowed(
  '/#discover',
  [discoverEn.heading, discoverEn.intro, blob([], discoverEn.links)].join('\n'),
);
assertCopyAllowed(
  '/services#discover',
  [discoverServicesEn.heading, discoverServicesEn.intro, blob([], discoverServicesEn.links)].join('\n'),
);
assertCopyAllowed(
  '/es/services#discover',
  [discoverServicesEs.heading, discoverServicesEs.intro, blob([], discoverServicesEs.links)].join('\n'),
);
assertCopyAllowed(
  '/es#discover',
  [discoverEs.heading, discoverEs.intro, blob([], discoverEs.links)].join('\n'),
);
