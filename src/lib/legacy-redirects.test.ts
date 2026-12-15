import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isPublicRedirectSource } from './index-paths';
import { legacyRedirects } from './legacy-redirects';

describe('legacy redirects', () => {
  it('sends renamed services and area hubs to a live page', () => {
    const { paths } = legacyRedirects;
    assert.equal(paths.get('/tarp-my-roof'), '/roofing-emergency-tarp-repair');
    assert.equal(paths.get('/es/tarp-my-roof'), '/es/roofing-emergency-tarp-repair');
    assert.equal(paths.get('/kitchens'), '/kitchen-remodeling');
    assert.equal(paths.get('/services/kitchens'), '/kitchen-remodeling');
    assert.equal(paths.get('/es/services/kitchens'), '/es/kitchen-remodeling');
    assert.equal(paths.get('/flooring-installation-houston'), '/wood-flooring');
    assert.equal(paths.get('/fire-restoration-houston'), '/fire-damage-restoration');
    assert.equal(paths.get('/FIRE%20RESTORATION'), '/fire-damage-restoration');
    assert.equal(paths.get('/fire%20restoration'), '/fire-damage-restoration');
    assert.equal(paths.get('/services/FIRE%20RESTORATION'), '/fire-damage-restoration');
    assert.equal(paths.get('/es/FIRE%20RESTORATION'), '/es/fire-damage-restoration');
    assert.equal(paths.get('/es/services/fire%20restoration'), '/es/fire-damage-restoration');
    assert.equal(paths.get('/water-damage-mediation'), '/water-damage-restoration');
    assert.equal(paths.get('/about-elite-restorations'), '/about');
    assert.equal(paths.get('/remodeling-houston'), '/houston-tx');
    assert.equal(paths.get('/the-heights'), '/the-heights-tx');
    assert.equal(paths.get('/es/the-heights'), '/es/the-heights-tx');
    assert.equal(paths.get('/heights'), '/the-heights-tx');
    assert.equal(paths.get('/west-university'), '/west-university-tx');
    assert.equal(paths.get('/es/west-university'), '/es/west-university-tx');
    assert.equal(paths.get('/river-oaks'), '/river-oaks-tx');
    assert.equal(paths.get('/pearland'), '/pearland-tx');
    assert.equal(paths.get('/bellaire'), '/bellaire-tx');
    assert.equal(paths.get('/memorial'), '/memorial-tx');
    assert.equal(paths.get('/spring-branch'), '/spring-branch-tx');
    assert.equal(paths.get('/cinco-ranch'), '/cinco-ranch-tx');
    assert.equal(paths.get('/es/cinco-ranch'), '/es/cinco-ranch-tx');
    assert.equal(
      paths.get('/bathroom-remodeling-houston'),
      '/bathroom-remodeling-houston-tx',
    );
    assert.equal(
      paths.get('/services/bathroom-remodeling-houston'),
      '/bathroom-remodeling-houston-tx',
    );
    assert.equal(
      paths.get('/es/services/kitchen-remodeling-the-heights'),
      '/es/kitchen-remodeling-the-heights-tx',
    );
    assert.equal(
      paths.get('/es/kitchen-remodeling-pearland'),
      '/es/kitchen-remodeling-pearland-tx',
    );
  });

  it('does not redirect a live page', () => {
    const { paths } = legacyRedirects;
    for (const path of [
      '/',
      '/es',
      '/services',
      '/es/services',
      '/kitchen-remodeling',
      '/es/kitchen-remodeling',
      '/the-heights-tx',
      '/es/the-heights-tx',
      '/west-university-tx',
      '/river-oaks-tx',
      '/pearland-tx',
      '/bellaire-tx',
      '/memorial-tx',
      '/spring-branch-tx',
      '/cinco-ranch-tx',
      '/kitchen-remodeling-the-heights-tx',
      '/es/bathroom-remodeling-houston-tx',
      '/wood-flooring',
      '/blog',
      '/projects',
      '/warranty',
      '/es/warranty',
      '/restoration-vs-remodel',
      '/es/restoration-vs-remodel',
      '/rice-village-tx',
    ]) {
      assert.equal(paths.has(path), false, path);
      assert.equal(isPublicRedirectSource(path), false, path);
    }
  });

  it('hides legacy paths from the sitemap', () => {
    assert.equal(isPublicRedirectSource('/the-heights'), true);
    assert.equal(isPublicRedirectSource('/the-heights/'), true);
    assert.equal(isPublicRedirectSource('/portfolio'), true);
    assert.equal(isPublicRedirectSource('/flooring-remodel'), true);
    assert.equal(isPublicRedirectSource('/flooring-remodel/'), true);
    assert.equal(isPublicRedirectSource('/es/flooring-remodel'), true);
    assert.equal(isPublicRedirectSource('/cypress-flooring-remodel'), false);
    assert.equal(isPublicRedirectSource('/es/cypress-flooring-remodel'), false);
    assert.equal(isPublicRedirectSource('/blog/kitchen-remodel-benefits'), true);
    assert.equal(isPublicRedirectSource('/category/services'), true);
    assert.equal(isPublicRedirectSource('/tag/art'), true);
    assert.equal(isPublicRedirectSource('/es/services/kitchen-remodeling'), true);
    assert.equal(isPublicRedirectSource('/2017/07/16/hello-world'), true);
    assert.equal(isPublicRedirectSource('/es/services'), false);
  });

  it('keeps every redirect source inside the platform limit', () => {
    const rules = [
      ...legacyRedirects.beforeServicesSlug,
      ...legacyRedirects.archives,
      ...legacyRedirects.rootMissingTx,
    ];
    assert.equal(rules.length, legacyRedirects.stats.rules);
    assert.ok(legacyRedirects.stats.paths > 1000);
    for (const rule of rules) {
      assert.equal(rule.permanent, true);
      assert.ok(rule.source.length <= 4096, String(rule.source.length));
      assert.ok(rule.destination.length <= 4096);
    }
  });
});
