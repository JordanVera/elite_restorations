import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin', '/portal', '/portal/', '/sign$', '/sign/', '/estimate-request', '/es/estimate-request'] },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
