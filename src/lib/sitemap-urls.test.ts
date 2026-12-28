import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { areaPages } from './area-pages';
import { brandPages } from './brand-pages';
import { caseStudies } from './case-studies';
import { costGuides } from './cost-guides';
import { esAreaPages } from './es/area-pages';
import { esCityLandings } from './es/city-landings';
import { esNeighborhoods } from './es/neighborhoods';
import { isPublicRedirectSource } from './index-paths';
import { localLandings } from './local-landings';
import { neighborhoods } from './neighborhoods';
import { servicePath, services } from './services';

describe('sitemap URLs', () => {
  it('refuses redirect sources and keeps the live Memorial and Expo Stone pages', () => {
    const source = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8');
    assert.match(source, /Sitemap refused a redirect URL/);
    assert.match(source, /localLandings\.map/);
    assert.match(source, /brandPages\.map/);

    const paths = [
      ...services.map((service) => servicePath(service.slug)),
      ...localLandings.map((page) => page.path),
      ...esCityLandings.map((page) => page.path),
      ...areaPages.map((page) => page.path),
      ...esAreaPages.map((page) => page.path),
      ...neighborhoods.map((page) => page.path),
      ...esNeighborhoods.map((page) => page.path),
      ...brandPages.map((page) => page.path),
      ...costGuides.map((guide) => guide.path),
      ...caseStudies.map((study) => study.path),
    ];

    assert.equal(new Set(paths).size, paths.length);
    for (const path of paths) {
      assert.equal(path.endsWith('/') && path !== '/', false, path);
      assert.equal(isPublicRedirectSource(path), false, path);
    }

    assert.equal(paths.includes('/kitchen-remodeling-memorial-tx'), true);
    assert.equal(paths.includes('/expo-stone-countertops-houston'), true);
    assert.equal(paths.includes('/memorial-tx'), true);
    assert.equal(isPublicRedirectSource('/portfolio'), true);
    assert.equal(isPublicRedirectSource('/clear-lake-tx'), true);
    assert.equal(paths.includes('/portfolio'), false);
    assert.equal(paths.includes('/clear-lake-tx'), false);
  });
});
