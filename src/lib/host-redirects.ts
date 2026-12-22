/** Canonical host redirects. Slash URLs on www must land on the no-slash URL in one hop. */

export const CANONICAL_HOST = 'eliterestorations.com';
export const WWW_HOST = 'www.eliterestorations.com';

export function stripTrailingSlash(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  const stripped = pathname.replace(/\/+$/, '');
  return stripped === '' ? '/' : stripped;
}

/** Absolute URL for a www (or http) request after host canonicalization. */
export function canonicalHostDestination(pathname: string) {
  const path = stripTrailingSlash(pathname.startsWith('/') ? pathname : `/${pathname}`);
  return path === '/' ? `https://${CANONICAL_HOST}/` : `https://${CANONICAL_HOST}${path}`;
}

export const wwwHostRedirects = [
  {
    source: '/',
    has: [{ type: 'host' as const, value: WWW_HOST }],
    destination: `https://${CANONICAL_HOST}/`,
    permanent: true as const,
  },
  {
    source: '/:path+/',
    has: [{ type: 'host' as const, value: WWW_HOST }],
    destination: `https://${CANONICAL_HOST}/:path+`,
    permanent: true as const,
  },
  {
    source: '/:path+',
    has: [{ type: 'host' as const, value: WWW_HOST }],
    destination: `https://${CANONICAL_HOST}/:path+`,
    permanent: true as const,
  },
];
