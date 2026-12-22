import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { stripTrailingSlash } from '@/lib/host-redirects';

/**
 * WordPress leftovers. Next.js 16 runs this file as proxy (the renamed
 * middleware). Redirects in next.config run first, so those paths are
 * excluded from the trailing-slash redirect and answered here in one hop.
 * On Vercel production, the platform firewall often denies the same paths
 * with 403 before this code runs. See the pull request notes.
 */
/**
 * The old "/FIRE RESTORATION" URL 404s when the space is encoded, because a
 * redirect source with a literal space does not match. Any casing of that
 * phrase, including the Spanish and /services copies, goes to the fire page.
 * next.config lists the encoded forms too. This catches a casing those rules miss.
 */
function fireRestorationDestination(pathname: string) {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const key = (decoded.replace(/\/+$/, '') || '/').toLowerCase();
  const table: Record<string, string> = {
    '/fire restoration': '/fire-damage-restoration',
    '/es/fire restoration': '/es/fire-damage-restoration',
    '/services/fire restoration': '/fire-damage-restoration',
    '/es/services/fire restoration': '/es/fire-damage-restoration',
  };
  return table[key] ?? null;
}

function isWordPressJunk(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (/^\/wp-admin(?:\/|$)/i.test(pathname)) return true;
  if (/^\/wp-[^/]*\.php$/i.test(path)) return true;
  if (/^\/xmlrpc\.php$/i.test(path)) return true;
  return false;
}

const ADMIN_COOKIES = ['__Host-er_admin', 'er_admin'];

function isUnder(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** Private areas are never indexed, cached, or leaked through the Referer header. */
function privateResponse(response: NextResponse, frame: 'DENY' | 'SAMEORIGIN' = 'DENY') {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Referrer-Policy', 'no-referrer');
  response.headers.set('X-Frame-Options', frame);
  return response;
}

/** Send www, and http when the app can see it, to https://eliterestorations.com. */
function canonicalHostRedirect(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0]?.toLowerCase();
  const forwarded = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  const proto = forwarded || request.nextUrl.protocol.replace(':', '');
  const www = host === 'www.eliterestorations.com';
  const insecure = proto === 'http' && (host === 'eliterestorations.com' || www);
  if (!www && !insecure) return null;
  const url = request.nextUrl.clone();
  url.protocol = 'https:';
  url.hostname = 'eliterestorations.com';
  url.port = '';
  url.pathname = stripTrailingSlash(url.pathname);
  return NextResponse.redirect(url, 301);
}

export async function proxy(request: NextRequest) {
  const canonical = canonicalHostRedirect(request);
  if (canonical) return canonical;

  const { pathname, searchParams } = request.nextUrl;

  // Cookie presence only. Every admin page, action, and route still checks the
  // session and role in the database.
  if (isUnder(pathname, '/admin')) {
    const signedIn = ADMIN_COOKIES.some((name) => request.cookies.get(name)?.value);
    if (!signedIn && !isUnder(pathname, '/admin/login')) {
      const login = request.nextUrl.clone();
      login.pathname = '/admin/login';
      login.search = '';
      login.searchParams.set('next', `${pathname}${request.nextUrl.search}`);
      return privateResponse(NextResponse.redirect(login));
    }
    return privateResponse(NextResponse.next());
  }

  if (isUnder(pathname, '/sign') || isUnder(pathname, '/api/sign')) {
    const frame = /^\/api\/sign\/[^/]+\/pdf\/?$/.test(pathname) ? 'SAMEORIGIN' : 'DENY';
    return privateResponse(NextResponse.next(), frame);
  }

  if (/^\/api\/admin\/agreements\/[^/]+\/file\/?$/.test(pathname)) {
    return privateResponse(NextResponse.next(), 'SAMEORIGIN');
  }

  if (isUnder(pathname, '/portal') || isUnder(pathname, '/api/portal') || isUnder(pathname, '/api/admin')) {
    const token = pathname.startsWith('/portal/') ? pathname.slice('/portal/'.length).split('/')[0] : '';
    if (/^[A-Za-z0-9_-]{43}$/.test(token)) {
      try {
        const { lookupPortalAccess } = await import('@/server/portal/http-access');
        const lookedUp = await lookupPortalAccess(token);
        if (lookedUp && lookedUp.access !== 'open') {
          const closed = request.nextUrl.clone();
          closed.pathname = '/portal/closed';
          closed.search = '';
          closed.searchParams.set('reason', lookedUp.access);
          closed.searchParams.set('lang', lookedUp.locale);
          return privateResponse(NextResponse.rewrite(closed));
        }
      } catch (error) {
        console.error('[portal] access check skipped', error instanceof Error ? error.name : 'error');
      }
    }
    // The agreement PDF is framed by the portal page. Every other private response stays unframeable.
    const frame = /^\/api\/portal\/[^/]+\/agreement\/?$/.test(pathname) ? 'SAMEORIGIN' : 'DENY';
    return privateResponse(NextResponse.next(), frame);
  }

  const fireDestination = fireRestorationDestination(pathname);
  if (fireDestination) {
    const url = request.nextUrl.clone();
    url.pathname = fireDestination;
    url.search = '';
    return NextResponse.redirect(url, 308);
  }

  if (isWordPressJunk(pathname)) {
    return new NextResponse('Gone', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  // Old WordPress search URLs were /?s=query. Keep the homepage working and
  // tell crawlers not to index the query variant.
  if (pathname === '/' && searchParams.has('s')) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next internals and dotted static files. Pages stay in the proxy
    // for the WordPress 410 and the old search noindex.
    '/((?!_next/static|_next/image|images/|favicon.ico|.*\\..*).*)',
    // wp-*.php and xmlrpc.php contain a dot, so the rule above skips them
    // and Next would 404. They still need the 410 from isWordPressJunk.
    '/wp-:name.php',
    '/xmlrpc.php',
  ],
};
