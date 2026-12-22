import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { canonicalHostDestination, stripTrailingSlash, wwwHostRedirects } from './host-redirects';
import { legacyRedirects } from './legacy-redirects';

type RedirectRule = {
  source: string;
  destination: string;
  has?: ReadonlyArray<{ type: string; value: string }>;
};

function compileSource(source: string) {
  let pattern = '^';
  let i = 0;
  while (i < source.length) {
    if (source[i] === ':') {
      const named = source.slice(i).match(/^:([A-Za-z0-9_]+)(?:\((.+)\))?(\+|\*)?/);
      if (!named) throw new Error(`Bad redirect source: ${source}`);
      const [, , custom, modifier] = named;
      if (custom) pattern += `(${custom})`;
      else if (modifier === '+') pattern += '(.+)';
      else if (modifier === '*') pattern += '(.*)';
      else pattern += '([^/]+)';
      i += named[0].length;
      continue;
    }
    pattern += source[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    i += 1;
  }
  return new RegExp(`${pattern}$`);
}

function interpolate(destination: string, source: string, pathname: string) {
  const match = compileSource(source).exec(pathname);
  if (!match) return null;
  let index = 1;
  return destination.replace(/:([A-Za-z0-9_]+)(?:\([^)]+\))?(\+|\*)?/g, () => match[index++] ?? '');
}

function firstRedirect(pathname: string, host: string, rules: RedirectRule[]) {
  for (const rule of rules) {
    if (rule.has?.some((condition) => condition.type === 'host' && condition.value !== host)) {
      continue;
    }
    const destination = interpolate(rule.destination, rule.source, pathname);
    if (destination) return destination;
  }
  return null;
}

const siteRules: RedirectRule[] = [
  ...wwwHostRedirects,
  ...legacyRedirects.beforeServicesSlug,
  { source: '/services/:slug', destination: '/:slug' },
  { source: '/services/:slug/', destination: '/:slug' },
  { source: '/es/services/:slug', destination: '/es/:slug' },
  { source: '/es/services/:slug/', destination: '/es/:slug' },
  ...legacyRedirects.rootMissingTx,
  {
    source: '/:path((?!wp-admin(?:/|$)|wp-[^/]*\\.php(?:/|$)|xmlrpc\\.php(?:/|$)).+)/',
    destination: '/:path',
  },
];

describe('host redirects', () => {
  it('strips a trailing slash on www in the same hop', () => {
    assert.equal(canonicalHostDestination('/'), 'https://eliterestorations.com/');
    assert.equal(canonicalHostDestination('/about'), 'https://eliterestorations.com/about');
    assert.equal(canonicalHostDestination('/about/'), 'https://eliterestorations.com/about');
    assert.equal(stripTrailingSlash('/about/'), '/about');
    assert.equal(
      firstRedirect('/about/', 'www.eliterestorations.com', siteRules),
      'https://eliterestorations.com/about',
    );
    assert.equal(
      firstRedirect('/about', 'www.eliterestorations.com', siteRules),
      'https://eliterestorations.com/about',
    );
    assert.equal(
      firstRedirect('/', 'www.eliterestorations.com', siteRules),
      'https://eliterestorations.com/',
    );
    assert.equal(firstRedirect('/about/', 'eliterestorations.com', siteRules), '/about');
  });

  it('sends mixed-case Fire Restoration to the fire page in one hop', () => {
    assert.equal(
      firstRedirect('/services/Fire%20Restoration', 'eliterestorations.com', siteRules),
      '/fire-damage-restoration',
    );
    assert.equal(
      firstRedirect('/es/services/Fire%20Restoration', 'eliterestorations.com', siteRules),
      '/es/fire-damage-restoration',
    );
    assert.equal(
      firstRedirect('/services/Fire%20Restoration/', 'eliterestorations.com', siteRules),
      '/fire-damage-restoration',
    );
    assert.equal(
      firstRedirect('/FIRE%20restoration', 'eliterestorations.com', siteRules),
      '/fire-damage-restoration',
    );
    assert.equal(
      firstRedirect('/hail-damage-roof-repair-atascocita-tx', 'eliterestorations.com', siteRules),
      '/roofing-atascocita-tx',
    );
    assert.equal(
      firstRedirect('/es/hail-damage-roof-repair-atascocita-tx', 'eliterestorations.com', siteRules),
      '/es/roofing-atascocita-tx',
    );
  });

  it('lists the www slash rule in vercel.json before the catch-all', () => {
    const vercel = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8')) as {
      redirects: Array<{ source: string; destination: string }>;
    };
    const sources = vercel.redirects.map((rule) => rule.source);
    assert.deepEqual(sources, ['/', '/:path+/', '/:path*']);
    assert.equal(vercel.redirects[1]?.destination, 'https://eliterestorations.com/:path+');
    const nextConfig = readFileSync(new URL('../../next.config.ts', import.meta.url), 'utf8');
    assert.match(nextConfig, /wwwHostRedirects/);
    const hostRedirects = readFileSync(new URL('./host-redirects.ts', import.meta.url), 'utf8');
    assert.match(hostRedirects, /source: '\/:path\+\/'/);
  });
});
