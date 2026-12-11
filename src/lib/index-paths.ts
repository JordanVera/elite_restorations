import { isLegacyRedirectPath } from '@/lib/legacy-redirects';
import { houstonPostSlugs, legacyArticleSlugs } from '@/lib/locale-paths';

/**
 * Public pages use the no-slash URL. The homepage is `/`.
 * `next.config.ts` redirects the slash form, and `www`, to this URL in one hop.
 */
export function canonicalPathname(path: string) {
  const hashAt = path.indexOf('#');
  const queryAt = path.indexOf('?');
  const cutAt = [hashAt, queryAt].filter((index) => index >= 0).sort((a, b) => a - b)[0] ?? path.length;
  const pathname = path.slice(0, cutAt);
  const suffix = path.slice(cutAt);
  const stripped = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';
  const normalized = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return `${normalized === '' ? '/' : normalized}${suffix}`;
}

/** Legacy blog guides that used to 404 at `/blog/:slug`. They now redirect. */
export const legacyBlogRedirects = legacyArticleSlugs.map((slug) => `/blog/${slug}`);

const exactRedirects = new Set<string>([
  '/portfolio',
  '/flooring-remodel',
  '/es/flooring-remodel',
  '/water-restoration',
  '/countertop',
  '/siding-services',
  '/refund-policy',
  '/privacy-policy',
  '/top-5-benefits-of-remodeling-your-kitchen-in-2025',
  ...houstonPostSlugs.map((slug) => `/blog/${slug}`),
  ...legacyBlogRedirects,
]);

/** True when `path` is a redirect source and must not be canonical or in the sitemap. */
export function isPublicRedirectSource(path: string) {
  const pathname = canonicalPathname(path).split('?')[0].split('#')[0];
  if (exactRedirects.has(pathname)) return true;
  if (isLegacyRedirectPath(pathname)) return true;
  if (/^\/services\/.+/.test(pathname)) return true;
  if (/^\/es\/services\/.+/.test(pathname)) return true;
  if (/^\/author(?:\/|$)/.test(pathname)) return true;
  if (/^\/search(?:\/|$)/.test(pathname)) return true;
  if (/(?:^|\/)feed(?:\/|$)/.test(pathname)) return true;
  if (/^\/(?:es\/)?category(?:\/|$)/.test(pathname)) return true;
  if (/^\/(?:es\/)?tag(?:\/|$)/.test(pathname)) return true;
  if (/^\/(?:es\/)?page\/\d+$/.test(pathname)) return true;
  if (/^\/(?:es\/)?blog\/page\/\d+$/.test(pathname)) return true;
  if (/^\/dt_team_category(?:\/|$)/.test(pathname)) return true;
  if (/^\/(?:es\/)?\d{4}\/\d{2}\/\d{2}(?:\/|$)/.test(pathname)) return true;
  return false;
}
