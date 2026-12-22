import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { areaPageJsonLd, areaPostalCodes, postalCodesMentioned } from "./area-schema";
import { areaPages } from "./area-pages";
import { esAreaPages } from "./es/area-pages";
import { areaHubPlaceType } from "./place-labels";
import { absoluteUrl, businessSchemaNode } from "./seo";
import { site } from "./site";

const expectedZips: Record<string, readonly string[]> = {
  "westchase-tx": ["77042"],
  "alief-tx": [],
  "energy-corridor-tx": ["77077"],
  "houston-tx": [],
  "katy-tx": ["77494", "77493", "77450"],
  "sugar-land-tx": ["77479", "77478", "77498"],
  "atascocita-tx": ["77346"],
  "league-city-tx": ["77573"],
  "conroe-tx": ["77301", "77304"],
  "the-woodlands-tx": ["77380", "77381", "77382"],
  "bellaire-tx": ["77401"],
  "memorial-tx": ["77079", "77024"],
  "spring-branch-tx": ["77043", "77055", "77080", "77092"],
  "cinco-ranch-tx": ["77450", "77494"],
  "the-heights-tx": ["77008", "77009"],
  "west-university-tx": ["77005"],
  "river-oaks-tx": ["77019", "77027"],
  "pearland-tx": ["77581", "77584", "77588"],
  "rice-village-tx": ["77005"],
  "richmond-tx": ["77469", "77407", "77406"],
  "upper-kirby-tx": ["77098"],
  "fort-bend-county-tx": [],
};

const leadServiceTypes = [
  "Bathroom Remodeling",
  "Flooring",
  "Kitchen Remodeling",
  "Wood Flooring",
  "Tile Flooring",
  "Vinyl Flooring",
  "Laminate Flooring",
  "Water Damage Restoration",
  "Roofing",
];

function nodes(data: Record<string, unknown>) {
  const graph = data["@graph"];
  assert.ok(Array.isArray(graph));
  return graph as Record<string, unknown>[];
}

function nodeByType(data: Record<string, unknown>, type: string) {
  const found = nodes(data).find((node) => {
    const kind = node["@type"];
    return kind === type || (Array.isArray(kind) && kind.includes(type));
  });
  assert.ok(found, type);
  return found;
}

function definedIds(value: unknown, found: string[]) {
  if (Array.isArray(value)) {
    for (const item of value) definedIds(item, found);
    return;
  }
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  const reference = keys.length === 1 && keys[0] === "@id";
  if (!reference && typeof record["@id"] === "string") found.push(record["@id"]);
  for (const [key, child] of Object.entries(record)) {
    if (key === "@id") continue;
    definedIds(child, found);
  }
}

function servedPlaces(service: Record<string, unknown>) {
  const served = service.areaServed;
  assert.ok(served && typeof served === "object");
  return (Array.isArray(served) ? served : [served]) as Record<string, unknown>[];
}

function postalCodes(service: Record<string, unknown>) {
  return servedPlaces(service).flatMap((place) => {
    const address = place.address;
    if (!address || typeof address !== "object" || Array.isArray(address)) return [];
    const code = (address as Record<string, unknown>).postalCode;
    return typeof code === "string" ? [code] : [];
  });
}

describe("area hub JSON-LD", () => {
  it("covers every English and Spanish hub", () => {
    assert.deepEqual(
      areaPages.map((page) => page.slug).sort(),
      Object.keys(expectedZips).sort(),
    );
    assert.deepEqual(
      esAreaPages.map((page) => page.slug).sort(),
      areaPages.map((page) => page.slug).sort(),
    );
  });

  it("links every hub to the one sitewide business and lists the page ZIP codes", () => {
    const business = businessSchemaNode();
    assert.deepEqual(business["@type"], [
      "HomeAndConstructionBusiness",
      "GeneralContractor",
      "RoofingContractor",
    ]);
    const served = JSON.stringify(business.areaServed);
    assert.equal(served.includes("Fulshear"), false);
    assert.equal(served.includes("Fort Bend County, TX"), true);
    assert.equal(served.includes("Spring Branch, Houston, TX"), true);
    assert.equal(served.includes("Spring Branch West, Houston, TX"), true);
    assert.equal(business["@id"], `${site.url}/#business`);
    assert.equal(business.name, "Elite Restorations");
    assert.equal(business.telephone, "+17139090034");
    const address = business.address as Record<string, unknown>;
    assert.equal(address.streetAddress, "511 Crestwater Ct");
    assert.equal(address.addressLocality, "Houston");
    assert.equal(address.addressRegion, "TX");
    assert.equal(address.postalCode, "77082");
    const hours = business.openingHoursSpecification as Record<string, unknown>[];
    assert.deepEqual(hours[0]?.dayOfWeek, [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]);
    assert.equal(hours.length, 1);
    assert.equal(hours[0]?.opens, "08:00");
    assert.equal(hours[0]?.closes, "18:00");
    assert.equal(JSON.stringify(hours).includes("Sunday"), false);
    assert.equal("aggregateRating" in business, false);
    assert.equal("review" in business, false);

    for (const page of areaPages) {
      const spanish = esAreaPages.find((item) => item.slug === page.slug);
      assert.ok(spanish);
      const english = areaPageJsonLd(page, "en");
      const espanol = areaPageJsonLd(spanish, "es");
      for (const data of [english, espanol]) {
        assert.equal(data["@context"], "https://schema.org");
        assert.equal(nodes(data).length, 2);
        const ids: string[] = [];
        definedIds(data, ids);
        assert.equal(new Set(ids).size, ids.length);
        assert.equal(ids.includes(`${site.url}/#business`), false);
        const service = nodeByType(data, "Service");
        assert.deepEqual(
          (service.serviceType as string[]).slice(0, leadServiceTypes.length),
          leadServiceTypes,
        );
        assert.ok((service.serviceType as string[]).includes("Roof Replacement"));
        assert.equal((service.provider as Record<string, unknown>)["@id"], business["@id"]);
        const places = servedPlaces(service);
        const parent = places[0];
        assert.equal(parent?.["@type"], areaHubPlaceType(page.slug));
        assert.equal(parent?.["@id"], `${absoluteUrl(page.path)}#place`);
        assert.deepEqual(postalCodes(service), [...expectedZips[page.slug]!]);
        assert.equal(JSON.stringify(service.areaServed).includes("77082"), false);
        const webPage = nodeByType(data, "WebPage");
        assert.equal((webPage.about as Record<string, unknown>)["@id"], parent?.["@id"]);
        assert.equal((webPage.mainEntity as Record<string, unknown>)["@id"], service["@id"]);
        assert.equal((webPage.publisher as Record<string, unknown>)["@id"], business["@id"]);
      }
      const enService = nodeByType(english, "Service");
      const esService = nodeByType(espanol, "Service");
      assert.deepEqual(enService.serviceType, esService.serviceType);
      assert.deepEqual(enService.areaServed, esService.areaServed);
      assert.notEqual(enService["@id"], esService["@id"]);
      assert.equal(nodeByType(english, "WebPage").inLanguage, "en-US");
      assert.equal(nodeByType(espanol, "WebPage").inLanguage, "es-US");
      assert.equal(nodeByType(english, "WebPage").url, absoluteUrl(page.path));
      assert.equal(nodeByType(espanol, "WebPage").url, absoluteUrl(spanish.path));
      assert.deepEqual(areaPostalCodes(page), [...expectedZips[page.slug]!]);
      assert.deepEqual(areaPostalCodes(spanish), areaPostalCodes(page));
      assert.deepEqual(
        [...postalCodesMentioned(spanish)].sort(),
        [...postalCodesMentioned(page)].sort(),
      );
    }
  });

  it("names West University Place as the city and keeps Houston districts out of City", () => {
    const service = nodeByType(areaPageJsonLd(areaPages.find((page) => page.slug === "west-university-tx")!, "en"), "Service");
    const [place] = servedPlaces(service);
    assert.equal(place?.["@type"], "City");
    assert.equal(place?.name, "West University Place, TX");
    const memorial = nodeByType(
      areaPageJsonLd(areaPages.find((page) => page.slug === "memorial-tx")!, "en"),
      "Service",
    );
    const [district] = servedPlaces(memorial);
    assert.equal(district?.["@type"], "AdministrativeArea");
    assert.equal(district?.name, "Memorial, TX");
    const contained = district?.containedInPlace as Record<string, unknown>;
    assert.equal(contained["@type"], "City");
    assert.equal(contained.name, "Houston, TX");
    assert.equal(JSON.stringify(contained).includes("77082"), false);
  });
});
