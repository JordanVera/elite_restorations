import path from 'node:path';
import type { NextConfig } from 'next';

import { legacyRedirects } from './src/lib/legacy-redirects';
import { houstonPostSlugs, legacyArticleSlugs } from './src/lib/locale-paths';

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  // Airo's sandbox denies the loopback port Turbopack uses for PostCSS child
  // processes, which crashes compilation of globals.css. Worker threads stay
  // inside this process. Requires Next.js 16.4+.
  outputFileTracingIncludes: {
    '/sign/[token]': ['./private/templates/**/*'],
    '/api/sign/[token]': ['./private/templates/**/*'],
    '/api/sign/[token]/pdf': ['./private/templates/**/*'],
    '/admin/agreements/[id]': ['./private/templates/**/*'],
    '/api/admin/agreements/[id]/file': ['./private/templates/**/*'],
    '/api/admin/agreements/[id]/countersign': ['./private/templates/**/*'],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
    // Tailwind CSS is one render-blocking request. Inlining it removes that
    // round trip for a first visit. Returning visitors still get <link> tags
    // on client navigations. Next also copies the stylesheet into the RSC
    // flight payload; scripts/strip-flight-css.mjs drops that duplicate
    // after the production build.
    inlineCss: true,
  },
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      // Next always imports polyfill-module into the main app chunk (the
      // numbered chunk Lighthouse calls out). package.json browserslist
      // matches Next's own modern target, which already has these APIs.
      // URL.canParse is only called from dev and server helpers, not this
      // client chunk.
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /[\\/]next[\\/]dist[\\/]build[\\/]polyfills[\\/]polyfill-module(?:\.js)?$/,
          path.join(__dirname, 'src/lib/empty-polyfill.js'),
        ),
      );
      // Next also copies a nomodule core-js bundle. The browsers in
      // package.json (Chrome/Edge/Firefox 111+, Safari 16.4+) already have
      // those features, so the file is dead weight on every page.
      const stage = webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT;
      config.plugins.push({
        apply(compiler: {
          hooks: {
            thisCompilation: {
              tap: (
                name: string,
                fn: (compilation: {
                  hooks: {
                    processAssets: {
                      tap: (
                        options: { name: string; stage: number },
                        callback: () => void,
                      ) => void;
                    };
                  };
                  getAssets: () => { name: string }[];
                  updateAsset: (name: string, source: unknown) => void;
                }) => void,
              ) => void;
            };
          };
        }) {
          compiler.hooks.thisCompilation.tap('ModernBrowsersPolyfill', (compilation) => {
            const source = new webpack.sources.RawSource(
              '/* Legacy core-js polyfill omitted: browserslist targets already support these APIs. */\n',
            );
            compilation.hooks.processAssets.tap(
              { name: 'ModernBrowsersPolyfill', stage },
              () => {
                for (const asset of compilation.getAssets()) {
                  if (/static\/chunks\/polyfills(?:-|\.)/.test(asset.name)) {
                    compilation.updateAsset(asset.name, source);
                  }
                }
              },
            );
          });
        },
      });
    }
    return config;
  },
  // Preview is served from *.preview.c36.airoapp.ai, not localhost.
  allowedDevOrigins: ['**.airoapp.ai'],
  agentRules: false,
  trailingSlash: false,
  // Own the slash redirect so legacy paths can jump straight to the new address.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Host rule: www.eliterestorations.com → https://eliterestorations.com
    // with the path kept. proxy.ts answers this with a 301 when the request
    // reaches the app. These next.config rules stay as a fallback and use
    // Next's permanent redirect (308). Vercel still upgrades http:// to
    // https:// on the same host first, so http://www is two hops until the
    // domain dashboard sends http and www straight to https://eliterestorations.com.
    //
    // Each legacy URL, with and without a trailing slash, points at the final
    // page. The slash form is listed here so it does not stop at the
    // slash-stripping rule and then redirect again.
    const permanent = (source: string, destination: string) => ({
      source,
      destination,
      permanent: true as const,
    });
    const both = (source: string, destination: string) => [
      permanent(source, destination),
      permanent(`${source}/`, destination),
    ];

    return [
      {
        source: '/',
        has: [{ type: 'host', value: 'www.eliterestorations.com' }],
        destination: 'https://eliterestorations.com',
        permanent: true,
      },
      {
        source: '/:path+',
        has: [{ type: 'host', value: 'www.eliterestorations.com' }],
        destination: 'https://eliterestorations.com/:path+',
        permanent: true,
      },
      ...both('/portfolio', '/projects'),
      // Short URLs with no page of their own. The Cypress flooring showcase is the page.
      ...both('/flooring-remodel', '/cypress-flooring-remodel'),
      ...both('/es/flooring-remodel', '/es/cypress-flooring-remodel'),
      ...both('/water-restoration', '/water-damage-restoration'),
      ...both('/countertop', '/countertops'),
      ...both('/siding-services', '/siding'),
      ...both('/refund-policy', '/privacy'),
      ...both('/privacy-policy', '/privacy'),
      ...both(
        '/top-5-benefits-of-remodeling-your-kitchen-in-2025',
        '/kitchen-remodel-benefits',
      ),
      // Old service names and area URLs that omit `-tx`. These sit ahead of
      // `/services/:slug` so `/services/kitchens` and
      // `/services/bathroom-remodeling-houston` reach the final page in one hop.
      ...legacyRedirects.beforeServicesSlug,
      permanent('/services/:slug', '/:slug'),
      permanent('/services/:slug/', '/:slug'),
      permanent('/es/services/:slug', '/es/:slug'),
      permanent('/es/services/:slug/', '/es/:slug'),
      // English guides live at /:slug. Old /blog/:slug addresses jump there.
      // Spanish guides stay at /es/blog/:slug.
      ...[...houstonPostSlugs, ...legacyArticleSlugs].flatMap((slug) =>
        both(`/blog/${slug}`, `/${slug}`),
      ),
      // WordPress author archives, search, and feeds.
      permanent('/author/:slug*', '/about'),
      permanent('/author/:slug*/', '/about'),
      permanent('/search/:rest*', '/'),
      permanent('/search/:rest*/', '/'),
      permanent('/feed/:rest*', '/'),
      permanent('/feed/:rest*/', '/'),
      permanent('/:prefix+/feed/:rest*', '/'),
      permanent('/:prefix+/feed/:rest*/', '/'),
      // Category, tag, date, and team archives, plus `/feed` with nothing after it.
      ...legacyRedirects.archives,
      // `/{area}` and `/{service}-{area}` (and `/es/...`) without the `-tx` suffix.
      ...legacyRedirects.rootMissingTx,
      // One-hop slash strip. wp-admin, wp-*.php, and xmlrpc.php are excluded
      // so proxy.ts can answer 410 without a redirect in front of it.
      {
        source:
          '/:path((?!wp-admin(?:/|$)|wp-[^/]*\\.php(?:/|$)|xmlrpc\\.php(?:/|$)).+)/',
        destination: '/:path',
        permanent: true,
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 1080 and 1200 stop a phone at ~2.6x (about 1080px) from jumping
    // 1024 → 1440. 1200 also covers a full-bleed 100vw hero.
    deviceSizes: [480, 640, 768, 1024, 1080, 1200, 1440, 1920, 2560],
    qualities: [60, 70, 75, 78, 80, 85],
    minimumCacheTTL: 2678400,
  },
  poweredByHeader: false,
  async headers() {
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://vercel.live",
      "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://*.blob.vercel-storage.com https://*.vercel-storage.com https://vercel.com https://vercel.live",
      "worker-src 'self' blob:",
      "frame-src 'self' https://vercel.live",
    ].join('; ');
    const security = [
      { key: 'Content-Security-Policy', value: csp },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ];
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      { source: '/admin', headers: security },
      { source: '/admin/:path*', headers: security },
      { source: '/portal', headers: security },
      { source: '/portal/:path*', headers: security },
      { source: '/sign', headers: security },
      { source: '/sign/:path*', headers: security },
    ];
  },
};

export default nextConfig;
