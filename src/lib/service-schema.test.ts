import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { areaPages } from "./area-pages";
import { esAreaPages } from "./es/area-pages";
import { spanishServiceSlugs } from "./i18n";
import { isPublicRedirectSource } from "./index-paths";
import { plumbingGuideLinks } from "./plumbing-links";
import { breadcrumbSchema, businessSchemaNode } from "./seo";
import { servicePageJsonLd } from "./service-schema";
import { getService, services } from "./services";
import { site } from "./site";

const serviceSlugs = [
  "kitchen-remodeling",
  "bathroom-remodeling",
  "fire-damage-restoration",
  "water-damage-restoration",
  "wood-flooring",
  "tile-flooring",
  "vinyl-flooring",
  "laminate-flooring",
  "entire-home-repipe",
  "sewer-drain-line-replacement",
] as const;

const featuredHubs = [
  "bellaire-tx",
  "memorial-tx",
  "cinco-ranch-tx",
  "the-heights-tx",
  "spring-branch-tx",
  "sugar-land-tx",
  "west-university-tx",
  "river-oaks-tx",
  "energy-corridor-tx",
  "katy-tx",
  "the-woodlands-tx",
  "pearland-tx",
] as const;

const requiredHubLinks = [
  "/bathroom-remodeling",
  "/wood-flooring",
  "/tile-flooring",
  "/vinyl-flooring",
  "/laminate-flooring",
  "/kitchen-remodeling",
  "/water-damage-restoration",
  "/fire-damage-restoration",
  "/entire-home-repipe",
  "/sewer-drain-line-replacement",
] as const;

function walk(value: unknown, visit: (record: Record<string, unknown>) => void) {
  if (Array.isArray(value)) {
    for (const item of value) walk(item, visit);
    return;
  }
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  visit(record);
  for (const child of Object.values(record)) walk(child, visit);
}

describe("service page JSON-LD", () => {
  it("parses Service schema for each main service without review markup", () => {
    const business = businessSchemaNode();
    assert.equal(business.name, "Elite Restorations");
    assert.equal(String(business.name).includes("Inc"), false);
    assert.equal(business.telephone, "+17139090034");
    assert.equal(business.foundingDate, "1993");
    const address = business.address as Record<string, unknown>;
    assert.equal(address.streetAddress, "511 Crestwater Ct");
    assert.equal(address.addressLocality, "Houston");
    assert.equal(address.addressRegion, "TX");
    assert.equal(address.postalCode, "77082");
    const hours = business.openingHoursSpecification as Record<string, unknown>[];
    assert.equal(hours.length, 1);
    assert.deepEqual(hours[0]?.dayOfWeek, [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]);
    assert.equal(hours[0]?.opens, "08:00");
    assert.equal(hours[0]?.closes, "18:00");
    assert.equal(JSON.stringify(hours).includes("Sunday"), false);

    for (const slug of serviceSlugs) {
      const service = getService(slug);
      assert.ok(service, slug);
      const data = servicePageJsonLd({
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        path: `/${slug}`,
        image: service.image?.src,
        neighborhoods: service.local.neighborhoods,
      });
      const parsed = JSON.parse(JSON.stringify(data)) as Record<string, unknown>;
      assert.equal(parsed["@context"], "https://schema.org");
      assert.equal(parsed["@type"], "Service");
      assert.equal(parsed.serviceType, service.name);
      assert.equal((parsed.provider as Record<string, unknown>)["@id"], `${site.url}/#business`);
      const served = JSON.stringify(parsed.areaServed);
      assert.ok(served.includes("Houston, Texas"));
      assert.ok(served.includes("West Houston, Texas"));
      assert.equal(served.includes("77082"), false);
      for (const area of ["Bellaire", "Memorial", "Katy", "The Woodlands", "Pearland"]) {
        assert.ok(served.includes(area), `${slug} missing ${area}`);
      }
      let rating = false;
      walk(parsed, (record) => {
        if (record["@type"] === "AggregateRating" || "aggregateRating" in record || "review" in record) {
          rating = true;
        }
        if (record["@type"] === "LocalBusiness" || record["@type"] === "HomeAndConstructionBusiness") {
          throw new Error(`${slug} embeds a second business`);
        }
      });
      assert.equal(rating, false);

      const crumbs = breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: `/${slug}` },
      ]);
      const crumbParsed = JSON.parse(JSON.stringify(crumbs)) as Record<string, unknown>;
      assert.equal(crumbParsed["@type"], "BreadcrumbList");
      assert.equal(Array.isArray(crumbParsed.itemListElement), true);
    }
  });

  it("lists the twelve hubs with remodeling before kitchen and the recovery services", () => {
    for (const slug of featuredHubs) {
      const page = areaPages.find((item) => item.slug === slug);
      const spanish = esAreaPages.find((item) => item.slug === slug);
      assert.ok(page, slug);
      assert.ok(spanish, slug);
      const hrefs = page.also.map((link) => link.href);
      assert.equal(hrefs[0], "/bathroom-remodeling");
      assert.ok(hrefs.indexOf("/kitchen-remodeling") > 0);
      for (const href of requiredHubLinks) assert.ok(hrefs.includes(href), `${slug} missing ${href}`);
      assert.equal(hrefs.some((href) => /fire%20|\/fire-restoration/i.test(href)), false);
      assert.ok(page.services[0]?.cityHref.includes("bathroom-remodeling"));
      const esHrefs = spanish.also.map((link) => link.href);
      assert.equal(esHrefs[0], "/es/bathroom-remodeling");
      assert.ok(esHrefs.includes("/es/fire-damage-restoration"));
      assert.ok(esHrefs.includes("/es/entire-home-repipe"));
      assert.ok(esHrefs.includes("/es/sewer-drain-line-replacement"));
    }
  });

  it("links leak and burst guides to re-pipe and sewer without leading with kitchen", () => {
    for (const slug of [
      "burst-frozen-pipe-water-damage-houston",
      "water-heater-leak-damage-houston",
      "frozen-and-burst-pipes-in-houston",
      "slab-moisture-after-a-supply-line-break-houston",
      "houston-leaks-pipes-heater-dishwasher-toilet",
    ]) {
      const links = plumbingGuideLinks(slug, "en");
      assert.equal(links[0]?.href, "/bathroom-remodeling");
      assert.ok(links.some((link) => link.href === "/entire-home-repipe"));
      assert.ok(links.some((link) => link.href === "/sewer-drain-line-replacement"));
      assert.equal(links.some((link) => link.href.includes("kitchen")), false);
    }
  });

  it("feeds the sitemap the service pages and rejects the old fire URL", () => {
    const catalog = new Set(services.map((service) => service.slug));
    const spanish = new Set<string>(spanishServiceSlugs);
    for (const slug of serviceSlugs) {
      assert.equal(catalog.has(slug), true, slug);
    }
    for (const slug of ["entire-home-repipe", "sewer-drain-line-replacement", "fire-damage-restoration"]) {
      assert.equal(spanish.has(slug), true, slug);
    }
    const source = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
    assert.match(source, /services\.map\(\(s\) => entry\(servicePath\(s\.slug\)/);
    assert.match(source, /spanishServiceSlugs\.map\(\(slug\) => `\/es\/\$\{slug\}`\)/);
    assert.equal(source.includes("FIRE%20RESTORATION"), false);
    assert.equal(source.includes("/fire-restoration"), false);
    for (const path of [
      "/FIRE%20RESTORATION",
      "/fire%20restoration",
      "/fire-restoration",
      "/fire-restoration-houston",
      "/services/FIRE%20RESTORATION",
      "/services/Fire%20Restoration",
      "/es/FIRE%20RESTORATION",
      "/es/services/Fire%20Restoration",
    ]) {
      assert.equal(isPublicRedirectSource(path), true, path);
    }
    assert.equal(isPublicRedirectSource("/fire-damage-restoration"), false);
  });
});
