import { googleReviews } from '@/lib/google-listing';

/**
 * Live Facebook page. The slug is spelled eliterestorartions on purpose.
 * Do not swap it for a numeric page id.
 */
export const facebookUrl =
  'https://www.facebook.com/eliterestorartions' as const;

export const site = {
  name: 'Elite Restorations',
  tagline: 'Water damage restoration for Greater Houston',
  description:
    'Water damage restoration in Houston, then baths and flooring. Kitchens, storm work, and the other trades stay. Family-owned since 1993.',
  url: 'https://eliterestorations.com',
  founded: 1993,
  phone: {
    display: '(713) 909-0034',
    href: 'tel:+17139090034',
    sms: 'sms:+17139090034',
    e164: '+17139090034',
  },
  email: 'admin@eliterestorations.com',
  locality: 'Houston, TX',
  address: {
    streetAddress: '511 Crestwater Ct',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    postalCode: '77082',
    addressCountry: 'US',
  },
  geo: {
    latitude: 29.715333,
    longitude: -95.677575,
  },
  hours: [
    { days: 'Monday through Saturday', time: '8:00 AM to 6:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  sameAs: [
    facebookUrl,
    'https://www.linkedin.com/company/eliterestorations',
    'https://www.instagram.com/eliterestorationstx/',
    'https://www.tiktok.com/@eliterestorationstx',
    'https://www.youtube.com/@eliterestorationstx',
    'https://www.pinterest.com/eliterestorationstx/',
    'https://nextdoor.com/pages/elite-restorations-houston-tx/',
    'https://www.bbb.org/us/tx/houston/profile/general-contractor/elite-restorations-0915-58002706',
    googleReviews.href,
  ],
  social: [
    {
      label: 'Facebook',
      href: facebookUrl,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/eliterestorations',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/eliterestorationstx/',
    },
    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@eliterestorationstx',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@eliterestorationstx',
    },
    {
      label: 'Pinterest',
      href: 'https://www.pinterest.com/eliterestorationstx/',
    },
    {
      label: 'Nextdoor',
      href: 'https://nextdoor.com/pages/elite-restorations-houston-tx/',
    },
    {
      label: 'BBB',
      href: 'https://www.bbb.org/us/tx/houston/profile/general-contractor/elite-restorations-0915-58002706',
    },
  ],
  serviceArea: [
    'Houston',
    'Westchase',
    'Alief',
    'Energy Corridor',
    'Katy',
    'Sugar Land',
    'Bellaire',
    'Memorial',
    'Spring Branch',
    'The Heights',
    'River Oaks',
    'West University',
    'Galleria Area',
    'Upper Kirby',
    'Rice Village',
    'Medical Center',
    'Bunker Hill',
    'Piney Point',
    'Hunters Creek',
    'Bear Creek',
    'Cinco Ranch',
    'Stafford',
    'Richmond',
    'Pearland',
    'Clear Lake',
    'Baytown',
    'Galveston',
    'Texas City',
    'The Woodlands',
    'Magnolia',
    'Copperfield',
    'Rosenberg',
    'Jersey Village',
    'Towne Lake',
    'Bridgeland',
    'Sienna',
    'Cypress',
    'Spring',
    'Missouri City',
    'Fulshear',
    'Tomball',
    'Kingwood',
    'Humble',
    'Atascocita',
    'Friendswood',
    'League City',
    'Conroe',
    'Meyerland',
    'Montrose',
  ],
} as const;

export type NavLink = {
  href: string;
  label: string;
};

export type NavItem = NavLink & {
  children?: readonly NavLink[];
  /** Desktop bar from 1440px, where the label fits on one line. Mobile, the Emergency menu, and the footer always show it. */
  wideOnly?: boolean;
};

export const nav: readonly NavItem[] = [
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  {
    href: '/resources',
    label: 'Resources',
    children: [
      { href: '/resources/homeowners', label: 'Homeowners' },
      { href: '/resources/realtors', label: 'Realtors' },
    ],
  },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/emergency-water-damage', label: 'Water emergency', wideOnly: true },
  {
    href: '/emergency',
    label: 'Emergency',
    children: [
      { href: '/emergency-water-damage', label: 'Water emergency' },
      { href: '/emergency', label: 'Roof and water help' },
    ],
  },
];

/**
 * Resources menu and the mobile drawer. A top-level header item crowds the
 * bar at 1280px. The footer keeps its own material-selections portal link.
 */
export const customerPortalLink = {
  href: '/portal',
  label: 'Customer Portal',
  esHref: '/portal?lang=es',
  esLabel: 'Portal de clientes',
} as const;

/** Dropdown links that are not already their own item in the bar, footer, and mobile menu. */
export function navSubmenu(item: NavItem) {
  return (item.children ?? []).filter(
    (child) => !nav.some((entry) => entry !== item && entry.href === child.href),
  );
}

export const ctaHref = '/contact';
export const emergencyHref = '/emergency';
